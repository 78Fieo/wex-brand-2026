import { callGatewayWithTools } from "../wex-ai-gateway.js";
import { TOOL_DEFINITIONS, executeTool } from "./tools.js";
import { buildSystemPrompt, detectIntent } from "./prompts.js";
import { createAgentEventBus } from "./events.js";
import {
  createSession,
  addMessage,
  addToolCall,
  getMessagesForLLM,
  saveSession,
  completeSession,
  pauseSession,
} from "./session.js";
import {
  claims,
  accounts,
  transactions,
  bankAccounts,
  cobraPlans,
  getStoreSummary,
} from "./entity-store.js";

const MAX_ITERATIONS = 4;
const API_KEY = () =>
  import.meta.env.VITE_GEMINI_API_KEY ||
  import.meta.env.VITE_WEX_AI_GATEWAY_KEY ||
  "";
const ENABLE_FAST_LOCAL_READS = () =>
  !["0", "false", "no"].includes(
    String(import.meta.env.VITE_AGENT_FAST_LOCAL_READS ?? "true").toLowerCase().trim()
  );

const FAST_LOCAL_INTENTS = new Set([
  "balance_check",
  "transactions",
  "claim_status",
]);

const UI_POLICY = {
  add_bank: { card: "required", actions: "deterministic" },
  claim_denied: { card: "required", actions: "deterministic" },
  claim_status: { card: "required", actions: "deterministic" },
  balance_check: { card: "required", actions: "deterministic" },
  transactions: { card: "required", actions: "deterministic" },
};

// ---------------------------------------------------------------------------
// Agent instance factory
// ---------------------------------------------------------------------------

export function createAgent(existingSession) {
  const bus = createAgentEventBus();
  let session = existingSession || createSession();
  let abortController = null;
  let running = false;

  // ------- public API -------

  function getSession() {
    return session;
  }

  function getEventBus() {
    return bus;
  }

  async function send(userMessage, { fileAttachment } = {}) {
    if (running) return;
    running = true;

    const userMsg = {
      role: "user",
      content: userMessage,
    };
    if (fileAttachment) {
      userMsg.fileAttachment = fileAttachment;
    }
    addMessage(session, userMsg);

    abortController = new AbortController();

    try {
      const intent = detectIntent(userMessage || "");
      const shouldFastLocal =
        ENABLE_FAST_LOCAL_READS() &&
        FAST_LOCAL_INTENTS.has(intent) &&
        shouldUseFastLocalPath(userMessage);

      if (API_KEY() && !shouldFastLocal) {
        await runLLMLoop(abortController.signal);
      } else {
        await runLocalFallback(userMessage);
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        bus.emit("error", { message: err.message });
      }
    } finally {
      running = false;
      abortController = null;
      saveSession(session);
    }
  }

  function cancel() {
    abortController?.abort();
    running = false;
  }

  function pause() {
    pauseSession(session);
  }

  function reset() {
    cancel();
    session = createSession();
    bus.emit("reset", {});
  }

  // ------- LLM loop -------

  async function runLLMLoop(signal) {
    const systemPrompt = buildSystemPrompt({ session });
    const toolCallCounts = new Map();
    let lastToolSignature = null;
    let repeatedConsecutiveCalls = 0;
    let lastToolResultPreview = null;
    const recentToolResults = new Map();
    const latestIntent = detectIntent(getLatestUserMessage(session));

    for (let i = 0; i < MAX_ITERATIONS; i++) {
      bus.emit("thinking", {});

      const llmMessages = [
        { role: "system", content: systemPrompt },
        ...getMessagesForLLM(session),
      ];

      const streamId = `asst_stream_${Date.now()}_${i}`;
      let streamedAnyText = false;
      const emittedProvisionalSignatures = new Set();
      const { toolCalls, content, finishReason } =
        await callGatewayWithTools({
          messages: llmMessages,
          tools: TOOL_DEFINITIONS,
          onDelta: ({ content: partialContent }) => {
            streamedAnyText = true;
            bus.emit("text", {
              content: partialContent,
              streamId,
              done: false,
            });
          },
          onToolCallsDelta: ({ toolCalls: partialToolCalls }) => {
            if (!Array.isArray(partialToolCalls)) return;
            partialToolCalls.forEach((ptc, idx) => {
              const fnName = ptc?.function?.name;
              if (!fnName) return;
              let args = {};
              try {
                args = JSON.parse(ptc?.function?.arguments || "{}");
              } catch {
                args = {};
              }
              const sig = `${fnName}:${stableStringify(args)}`;
              if (emittedProvisionalSignatures.has(sig)) return;
              emittedProvisionalSignatures.add(sig);
              bus.emit("tool_call", {
                name: fnName,
                args,
                id: ptc?.id || `${streamId}_tc_${idx}`,
              });
            });
          },
          signal,
        });

      if (toolCalls && toolCalls.length > 0) {
        if (streamedAnyText && content) {
          bus.emit("text", { content, streamId, done: true });
        }
        addMessage(session, {
          role: "assistant",
          content: content || null,
          tool_calls: toolCalls,
        });

        for (const tc of toolCalls) {
          const fnName = tc.function.name;
          let fnArgs = {};
          try {
            fnArgs = JSON.parse(tc.function.arguments || "{}");
          } catch {
            fnArgs = {};
          }

          const signature = `${fnName}:${stableStringify(fnArgs)}`;
          const seenCount = (toolCallCounts.get(signature) || 0) + 1;
          toolCallCounts.set(signature, seenCount);
          repeatedConsecutiveCalls =
            signature === lastToolSignature ? repeatedConsecutiveCalls + 1 : 1;
          lastToolSignature = signature;

          if (seenCount >= 4 || repeatedConsecutiveCalls >= 3) {
            const loopMsg = lastToolResultPreview
              ? `I’m stopping an internal loop. Latest ${fnName} result: ${lastToolResultPreview}`
              : `I’m stopping an internal loop on ${fnName}.`;

            bus.emit("complete", {
              message: `${loopMsg}\n\nI can keep going if you choose a next action below.`,
              actions: [
                { id: "show_options", label: "Show next options" },
                { id: "try_once", label: "Try one more time" },
              ],
              ui_card: null,
              streamId,
            });
            completeSession(session);
            return;
          }

          const finalSig = `${fnName}:${stableStringify(fnArgs)}`;
          if (!emittedProvisionalSignatures.has(finalSig)) {
            bus.emit("tool_call", { name: fnName, args: fnArgs, id: tc.id });
          }
          addToolCall(session, { name: fnName, args: fnArgs, id: tc.id });

          const result = executeTool(fnName, fnArgs);
          recentToolResults.set(fnName, result);

          if (result?.__complete) {
            const completionPayload = applyUiPolicy({
              intent: latestIntent,
              message: result.message,
              actions: result.actions || [],
              currentCard: result.ui_card || null,
              recentToolResults,
              session,
            });

            // Emit tool_result so the sidebar clears the spinner before completing
            bus.emit("tool_result", { name: fnName, result, id: tc.id });

            bus.emit("complete", {
              ...completionPayload,
              streamId,
            });

            addMessage(session, {
              role: "tool",
              tool_call_id: tc.id,
              content: JSON.stringify(result),
            });
            completeSession(session);
            return;
          }

          bus.emit("tool_result", { name: fnName, result, id: tc.id });
          lastToolResultPreview = summarizeToolResult(result);

          addMessage(session, {
            role: "tool",
            tool_call_id: tc.id,
            content: JSON.stringify(result),
          });
        }

        continue;
      }

      if (content) {
        // Some models return a JSON blob that looks like a complete tool call
        // instead of invoking the complete tool. Detect and handle that gracefully.
        const completeFallback = tryParseCompletePayload(content);
        if (completeFallback) {
          const completionPayload = applyUiPolicy({
            intent: latestIntent,
            message: completeFallback.message,
            actions: completeFallback.actions || [],
            currentCard: completeFallback.ui_card || null,
            recentToolResults,
            session,
          });
          addMessage(session, { role: "assistant", content });
          bus.emit("complete", {
            ...completionPayload,
            streamId,
          });
          completeSession(session);
          return;
        }

        if (!streamedAnyText) {
          bus.emit("text", { content, streamId, done: false });
        }
        addMessage(session, { role: "assistant", content });
      }

      if (finishReason === "stop") {
        const completionPayload = applyUiPolicy({
          intent: latestIntent,
          message: content || "",
          actions: [],
          currentCard: null,
          recentToolResults,
          session,
        });
        bus.emit("complete", {
          ...completionPayload,
          streamId,
        });
        completeSession(session);
        return;
      }
    }

    bus.emit("error", {
      message: "Reached maximum iterations. Please try again.",
    });
  }

  // ------- Local fallback (no API key) -------

  async function runLocalFallback(userMessage) {
    await delay(80);
    bus.emit("thinking", {});

    const intent = detectIntent(userMessage);
    const localRecentToolResults = new Map();
    await delay(60);

    switch (intent) {
      case "claim_denied":
      case "claim_status": {
        bus.emit("tool_call", { name: "list_claims", args: {} });
        await delay(200);
        const allClaims = claims.list();
        bus.emit("tool_result", { name: "list_claims", result: allClaims });
        localRecentToolResults.set("list_claims", allClaims);
        addToolCall(session, { name: "list_claims", args: {} });

        const denied = allClaims.filter((c) => c.status === "denied");
        const pending = allClaims.filter((c) => c.status === "pending");

        bus.emit("tool_call", { name: "get_account_balances", args: {} });
        await delay(150);
        const balances = accounts.list().map((a) => ({
          type: a.type,
          balance: a.balance,
        }));
        bus.emit("tool_result", { name: "get_account_balances", result: balances });
        localRecentToolResults.set("get_account_balances", balances);
        addToolCall(session, { name: "get_account_balances", args: {} });

        if (intent === "claim_denied" && denied.length === 0) {
          const latestPending = pending[0];
          const msg = latestPending
            ? `I’m not seeing any denied claims right now. Your latest claim is #${latestPending.id} for $${latestPending.amount.toFixed(2)} (${latestPending.provider}) and it is ${latestPending.status.replace("_", " ")}.`
            : "I’m not seeing any denied claims right now.";
          emitComplete(msg, [
            { id: "view_all", label: "View all claims" },
            { id: "check_pending", label: "Check pending claims" },
            { id: "done", label: "I'm all set" },
          ]);
          return;
        }

        const claim = denied[0] || pending[0] || allClaims[0];
        if (!claim) {
          emitComplete("You have no claims on file. Would you like to file a new one?", [
            { id: "file_claim", label: "File a new claim" },
            { id: "done", label: "No thanks" },
          ]);
          return;
        }

        const uiCard = buildClaimCard(claim);
        const actions = [];
        if (claim.status === "denied") {
          actions.push(
            { id: "appeal", label: "Upload document & appeal" },
            { id: "request_doc", label: "Request from provider" },
          );
        }
        actions.push(
          { id: "view_all", label: "View all claims" },
          { id: "done", label: "I'm all set" },
        );

        const msg =
          claim.status === "denied"
            ? `I found claim #${claim.id} ($${claim.amount.toFixed(2)} — ${claim.provider}) which was denied.\n\nReason: "${claim.denialReason}"\n\n${claim.reversalProbability}% of similar denials are reversed when users upload an itemized statement.\n\nWould you like to appeal?`
            : `Here's claim #${claim.id} ($${claim.amount.toFixed(2)} — ${claim.provider}). Status: ${claim.status}.`;

        emitComplete(msg, actions, uiCard);
        return;
      }

      case "card_declined": {
        bus.emit("tool_call", { name: "list_transactions", args: { status: "declined" } });
        await delay(250);
        const declined = transactions.list({ status: "declined" });
        bus.emit("tool_result", { name: "list_transactions", result: declined });
        localRecentToolResults.set("list_transactions", declined);
        addToolCall(session, { name: "list_transactions", args: { status: "declined" } });

        bus.emit("tool_call", { name: "get_account_balances", args: {} });
        await delay(150);
        const accts = accounts.list();
        bus.emit("tool_result", { name: "get_account_balances", result: accts });
        localRecentToolResults.set("get_account_balances", accts);
        addToolCall(session, { name: "get_account_balances", args: {} });

        if (declined.length === 0) {
          emitComplete("I don't see any recent declined transactions. Can you tell me more about what happened?", [
            { id: "retry", label: "Try checking again" },
            { id: "done", label: "Never mind" },
          ]);
          return;
        }

        const txn = declined[0];
        const acct = accts.find((a) => a.id === txn.accountId);
        const hsa = accts.find((a) => a.type === "HSA");

        const uiCard = [
          { key: "root", type: "Card", props: { title: "Transaction Declined", tone: "danger", badge: acct?.type || "Card" }, parentKey: null },
          { key: "c1", type: "KeyValue", props: { label: "Merchant", value: txn.merchant }, parentKey: "root" },
          { key: "c2", type: "KeyValue", props: { label: "Amount", value: `$${txn.amount.toFixed(2)}` }, parentKey: "root" },
          { key: "c3", type: "KeyValue", props: { label: "Reason", value: txn.declineReason }, parentKey: "root" },
          { key: "c4", type: "Divider", props: {}, parentKey: "root" },
          ...(acct ? [{ key: "c5", type: "KeyValue", props: { label: `${acct.type} Balance`, value: `$${acct.balance.toFixed(2)}` }, parentKey: "root" }] : []),
          ...(hsa ? [{ key: "c6", type: "KeyValue", props: { label: "HSA Balance", value: `$${hsa.balance.toFixed(2)}` }, parentKey: "root" }] : []),
        ];

        const actions = [];
        if (hsa && hsa.balance >= txn.amount) {
          actions.push({ id: "try_hsa", label: "Try HSA instead" });
        }
        actions.push(
          { id: "split", label: "How do I split payment?" },
          { id: "fraud", label: "This wasn't me (fraud)" },
          { id: "done", label: "I'm all set" },
        );

        emitComplete(
          `I found a declined transaction:\n\n${txn.merchant} — $${txn.amount.toFixed(2)} — ${new Date(txn.timestamp).toLocaleString()}\nReason: ${txn.declineReason}\n\n${acct ? `Your ${acct.type} balance is $${acct.balance.toFixed(2)}` : ""}${hsa ? `, and your HSA has $${hsa.balance.toFixed(2)} available.` : "."}`,
          actions,
          uiCard,
        );
        return;
      }

      case "balance_check": {
        bus.emit("tool_call", { name: "get_account_balances", args: {} });
        await delay(250);
        const accts = accounts.list();
        bus.emit("tool_result", { name: "get_account_balances", result: accts });
        localRecentToolResults.set("get_account_balances", accts);
        addToolCall(session, { name: "get_account_balances", args: {} });

        const totalBalance = accts.reduce((s, a) => s + a.balance, 0);
        const cardChildren = [];
        accts.forEach((a, i) => {
          const sectionKey = `sec_${i}`;
          cardChildren.push({
            key: sectionKey,
            type: "Section",
            props: { title: a.label.toUpperCase() },
            parentKey: "root",
          });
          cardChildren.push({
            key: `bal_${i}`,
            type: "KeyValue",
            props: { label: "Available Balance", value: `$${a.balance.toFixed(2)}`, hint: a.hint || null },
            parentKey: sectionKey,
          });
          if (a.annualElection) {
            cardChildren.push({
              key: `elec_${i}`,
              type: "KeyValue",
              props: { label: "Annual Election", value: `$${a.annualElection.toFixed(2)}` },
              parentKey: sectionKey,
            });
          }
          if (a.investmentBalance) {
            cardChildren.push({
              key: `inv_${i}`,
              type: "KeyValue",
              props: { label: "Investment Balance", value: `$${a.investmentBalance.toFixed(2)}` },
              parentKey: sectionKey,
            });
          }
          if (i < accts.length - 1) {
            cardChildren.push({ key: `div_${i}`, type: "Divider", props: {}, parentKey: "root" });
          }
        });

        const uiCard = [
          { key: "root", type: "Card", props: { title: "Account Balances", subtitle: "Current available funds", tone: "info" }, parentKey: null },
          ...cardChildren,
        ];

        emitComplete(
          `Here are your current balances:\n\n${accts.map((a) => `• **${a.label}** (${a.type}): **$${a.balance.toFixed(2)}**`).join("\n")}\n\nTotal across all accounts: **$${totalBalance.toFixed(2)}**`,
          [
            { id: "transactions", label: "View recent transactions" },
            { id: "claims", label: "Check my claims" },
            { id: "done", label: "Thanks!" },
          ],
          uiCard,
        );
        return;
      }

      case "add_bank": {
        bus.emit("tool_call", { name: "list_bank_accounts", args: {} });
        await delay(200);
        const banks = bankAccounts.list();
        bus.emit("tool_result", { name: "list_bank_accounts", result: banks });
        localRecentToolResults.set("list_bank_accounts", banks);
        addToolCall(session, { name: "list_bank_accounts", args: {} });

        const pendingClaims = claims.list({ status: "approved" });
        const pendingAmount = pendingClaims.reduce((s, c) => s + c.amount, 0);

        const msg = banks.length > 0
          ? `You have ${banks.length} bank account(s) on file. Would you like to add another or change your default?`
          : `You don't have a bank account on file for reimbursements.${pendingAmount > 0 ? ` You have $${pendingAmount.toFixed(2)} ready for deposit.` : ""}\n\nWould you like to add one now?`;

        const uiCard = buildAddBankFormCard();
        emitComplete(msg, [
          { id: "add_instant", label: "Connect bank instantly" },
          { id: "add_manual", label: "Enter manually" },
          { id: "done", label: "Not now" },
        ], uiCard);
        return;
      }

      case "cobra": {
        bus.emit("tool_call", { name: "get_cobra_options", args: {} });
        await delay(300);
        const opts = executeTool("get_cobra_options", {});
        bus.emit("tool_result", { name: "get_cobra_options", result: opts });
        localRecentToolResults.set("get_cobra_options", opts);
        addToolCall(session, { name: "get_cobra_options", args: {} });

        const uiCard = [
          { key: "root", type: "Card", props: { title: "COBRA Coverage Options", tone: "neutral" }, parentKey: null },
          ...opts.plans.map((p, i) => ({
            key: `p${i}`,
            type: "KeyValue",
            props: { label: `${p.planName} (${p.type})`, value: `$${p.premium.toFixed(2)}/mo` },
            parentKey: "root",
          })),
          { key: "div", type: "Divider", props: { label: "Total" }, parentKey: "root" },
          { key: "total", type: "KeyValue", props: { label: "All plans", value: `$${opts.totalMonthlyPremium.toFixed(2)}/mo` }, parentKey: "root" },
        ];

        emitComplete(
          `Here are your COBRA continuation options:\n\n${opts.plans.map((p) => `• ${p.planName} (${p.type}): $${p.premium.toFixed(2)}/mo`).join("\n")}\n\nTotal if all selected: $${opts.totalMonthlyPremium.toFixed(2)}/mo\n\nWould you like to enroll?`,
          [
            { id: "enroll_all", label: "Enroll in all plans" },
            { id: "choose", label: "Choose specific plans" },
            { id: "marketplace", label: "Explore marketplace alternatives" },
            { id: "done", label: "Not now" },
          ],
          uiCard,
        );
        return;
      }

      case "lock_card": {
        bus.emit("tool_call", { name: "get_account_balances", args: {} });
        await delay(200);
        const accts = accounts.list();
        bus.emit("tool_result", { name: "get_account_balances", result: accts });
        localRecentToolResults.set("get_account_balances", accts);
        addToolCall(session, { name: "get_account_balances", args: {} });

        const active = accts.filter((a) => a.cardStatus === "active");
        if (active.length === 0) {
          emitComplete("All your cards are already locked. Would you like to unlock one?", [
            { id: "unlock", label: "Unlock a card" },
            { id: "done", label: "No thanks" },
          ]);
          return;
        }

        emitComplete(
          `Which card would you like to lock?\n\n${active.map((a) => `• ${a.type} ending in ${a.cardLast4}`).join("\n")}`,
          active.map((a) => ({ id: `lock_${a.id}`, label: `Lock ${a.type} (••••${a.cardLast4})` })).concat([{ id: "done", label: "Cancel" }]),
        );
        return;
      }

      case "transactions": {
        bus.emit("tool_call", { name: "list_transactions", args: {} });
        await delay(200);
        const txns = transactions.list();
        bus.emit("tool_result", { name: "list_transactions", result: txns });
        localRecentToolResults.set("list_transactions", txns);
        addToolCall(session, { name: "list_transactions", args: {} });

        const recent = txns.slice(0, 6);
        const uiCard = [
          { key: "root", type: "Card", props: { title: "Recent Transactions", subtitle: `Last ${recent.length} transactions`, tone: "neutral" }, parentKey: null },
          ...recent.map((t, i) => ({
            key: `t${i}`,
            type: "KeyValue",
            props: {
              label: `${t.merchant}`,
              value: `${t.status === "declined" ? "✗ " : ""}$${t.amount.toFixed(2)}`,
              hint: `${t.category || t.status} · ${new Date(t.timestamp).toLocaleDateString()}`,
            },
            parentKey: "root",
          })),
        ];

        const declinedCount = txns.filter((t) => t.status === "declined").length;
        emitComplete(
          `Here are your recent transactions:\n\n${recent.map((t) => `• ${t.merchant} — $${t.amount.toFixed(2)} (${t.status})${t.category ? ` · ${t.category}` : ""}`).join("\n")}${declinedCount > 0 ? `\n\n⚠️ ${declinedCount} declined transaction${declinedCount > 1 ? "s" : ""}` : ""}`,
          [
            { id: "balances", label: "View my balances" },
            ...(declinedCount > 0 ? [{ id: "card_issue", label: "Help with declined transaction" }] : []),
            { id: "done", label: "Thanks!" },
          ],
          uiCard,
        );
        return;
      }

      case "profile": {
        bus.emit("tool_call", { name: "get_user_profile", args: {} });
        await delay(200);
        const profile = getStoreSummary();
        const accts = accounts.list();
        const allClaims = claims.list();
        bus.emit("tool_result", { name: "get_user_profile", result: profile });

        const uiCard = [
          { key: "root", type: "Card", props: { title: "Your Benefits Profile", tone: "info" }, parentKey: null },
          { key: "name", type: "KeyValue", props: { label: "Name", value: profile.userName }, parentKey: "root" },
          { key: "emp", type: "KeyValue", props: { label: "Employer", value: profile.employer || "—" }, parentKey: "root" },
          { key: "div1", type: "Divider", props: { label: "Accounts" }, parentKey: "root" },
          ...accts.map((a, i) => ({
            key: `pa${i}`,
            type: "KeyValue",
            props: { label: a.label, value: `$${a.balance.toFixed(2)}` },
            parentKey: "root",
          })),
          { key: "div2", type: "Divider", props: { label: "Claims" }, parentKey: "root" },
          { key: "cl", type: "KeyValue", props: { label: "Total Claims", value: String(allClaims.length) }, parentKey: "root" },
        ];

        emitComplete(
          `Here's an overview of your benefits, ${profile.userName.split(" ")[0]}:\n\n• **${accts.length}** benefit accounts totaling **$${accts.reduce((s, a) => s + a.balance, 0).toFixed(2)}**\n• **${allClaims.length}** claims on file`,
          [
            { id: "balances", label: "View detailed balances" },
            { id: "claims", label: "Check my claims" },
            { id: "done", label: "Thanks!" },
          ],
          uiCard,
        );
        return;
      }

      case "file_claim":
      case "upload_doc": {
        emitComplete(
          "I can help you file a claim or upload a document. Which would you like to do?",
          [
            { id: "new_claim", label: "File a new claim" },
            { id: "upload_existing", label: "Upload document for existing claim" },
            { id: "done", label: "Never mind" },
          ],
        );
        return;
      }

      default: {
        const summary = getStoreSummary();
        const accts = accounts.list();
        const totalBalance = accts.reduce((s, a) => s + a.balance, 0);
        const pendingClaims = claims.list({ status: "pending" });
        const declinedTxns = transactions.list({ status: "declined" });

        const uiCard = [
          { key: "root", type: "Card", props: { title: `Hi ${summary.userName.split(" ")[0]}`, subtitle: "Here's a snapshot of your benefits", tone: "info" }, parentKey: null },
          ...accts.map((a, i) => ({
            key: `a${i}`,
            type: "KeyValue",
            props: { label: `${a.type}`, value: `$${a.balance.toFixed(2)}` },
            parentKey: "root",
          })),
          { key: "div", type: "Divider", props: {}, parentKey: "root" },
          { key: "total", type: "KeyValue", props: { label: "Total Available", value: `$${totalBalance.toFixed(2)}` }, parentKey: "root" },
        ];

        let msg = `Hi ${summary.userName.split(" ")[0]}! Here's a quick look at your benefits:\n\n`;
        msg += accts.map((a) => `• **${a.type}**: $${a.balance.toFixed(2)}`).join("\n");
        msg += `\n\n**Total: $${totalBalance.toFixed(2)}**`;
        if (pendingClaims.length > 0) {
          msg += `\n\nYou have **${pendingClaims.length}** pending claim${pendingClaims.length > 1 ? "s" : ""}.`;
        }
        if (declinedTxns.length > 0) {
          msg += `\n⚠️ **${declinedTxns.length}** declined transaction${declinedTxns.length > 1 ? "s" : ""} that may need attention.`;
        }
        msg += "\n\nHow can I help?";

        emitComplete(msg,
          [
            { id: "balances", label: "View full balances" },
            { id: "claims", label: "Check my claims" },
            ...(declinedTxns.length > 0 ? [{ id: "card_issue", label: "Help with declined transaction" }] : []),
            { id: "cobra", label: "COBRA enrollment" },
          ],
          uiCard,
        );
        return;
      }
    }

    function emitComplete(message, actions = [], uiCard = null) {
      const completionPayload = applyUiPolicy({
        intent,
        message,
        actions,
        currentCard: uiCard,
        recentToolResults: localRecentToolResults,
        session,
      });

      addMessage(session, {
        role: "assistant",
        content: completionPayload.message,
        __actions: completionPayload.actions,
        __uiCard: completionPayload.ui_card,
      });
      bus.emit("complete", completionPayload);
      completeSession(session);
    }
  }

  // ------- Follow-up action handler -------

  async function handleAction(actionId, actionLabel) {
    session.status = "active";
    await send(actionLabel || actionId);
  }

  return {
    send,
    cancel,
    pause,
    reset,
    handleAction,
    getSession,
    getEventBus,
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Some models return a JSON text payload that looks like a complete tool call
 * instead of invoking the `complete` tool via function calling.
 * Accepts both field names: `message`/`text` and `ui_card`/`uiCard`.
 */
function tryParseCompletePayload(content) {
  if (!content || !content.trim().startsWith("{")) return null;
  try {
    let text = content.trim();
    // Strip markdown fences if present
    const fenced = text.match(/```(?:json)?\s*\n?([\s\S]*?)```/);
    if (fenced) text = fenced[1].trim();

    const parsed = JSON.parse(text);
    const message = parsed.message || parsed.text;
    if (typeof message !== "string" || !message.trim()) return null;

    const actions = Array.isArray(parsed.actions) ? parsed.actions : [];
    const ui_card = parsed.ui_card || parsed.uiCard || null;
    return { message: message.trim(), actions, ui_card };
  } catch {
    return null;
  }
}

function buildClaimCard(claim) {
  const toneMap = { denied: "warning", approved: "success", pending: "info", in_review: "info" };
  return [
    { key: "root", type: "Card", props: { title: `Claim #${claim.id}`, subtitle: claim.provider, tone: toneMap[claim.status] || "neutral", badge: claim.status.replace("_", " ") }, parentKey: null },
    { key: "c1", type: "KeyValue", props: { label: "Amount", value: `$${claim.amount.toFixed(2)}` }, parentKey: "root" },
    ...(claim.denialReason ? [{ key: "c2", type: "KeyValue", props: { label: "Reason", value: claim.denialReason }, parentKey: "root" }] : []),
    ...(claim.reversalProbability ? [{ key: "c3", type: "StatusPill", props: { label: `${claim.reversalProbability}% reversal rate`, tone: "info" }, parentKey: "root" }] : []),
  ];
}

function stableStringify(value) {
  if (Array.isArray(value)) {
    return `[${value.map((v) => stableStringify(v)).join(",")}]`;
  }
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

function summarizeToolResult(result) {
  if (result == null) return "no result";
  if (typeof result === "string") {
    return result.length > 180 ? `${result.slice(0, 180)}…` : result;
  }
  try {
    const json = JSON.stringify(result);
    return json.length > 180 ? `${json.slice(0, 180)}…` : json;
  } catch {
    const text = String(result);
    return text.length > 180 ? `${text.slice(0, 180)}…` : text;
  }
}

function shouldUseFastLocalPath(userMessage = "") {
  const text = String(userMessage || "").trim().toLowerCase();
  if (!text) return false;

  // Keep fast-local to straightforward, low-ambiguity asks only.
  const pureInfoPatterns = [
    /\b(balance|balances)\b/,
    /\btransactions?\b/,
    /\bclaim status\b/,
    /\bmy claims?\b/,
    /\bview all claims?\b/,
  ];

  if (text.length > 100) return false;
  return pureInfoPatterns.some((re) => re.test(text));
}

function getLatestUserMessage(session) {
  for (let i = session.messages.length - 1; i >= 0; i -= 1) {
    if (session.messages[i]?.role === "user") {
      return session.messages[i].content || "";
    }
  }
  return "";
}

function applyUiPolicy({ intent, message, actions, currentCard, recentToolResults, session }) {
  const policy = UI_POLICY[intent] || { card: "optional", actions: "optional" };
  const deterministicCard = buildDeterministicUiCard({
    intent,
    currentCard,
    recentToolResults,
    session,
  });

  let resolvedCard = currentCard;
  if (policy.card === "required") {
    resolvedCard = deterministicCard;
  } else if (!isRenderableUiCard(resolvedCard)) {
    resolvedCard = deterministicCard;
  }

  let resolvedActions = Array.isArray(actions) ? actions : [];
  if (policy.actions === "deterministic") {
    resolvedActions = buildDeterministicActions(intent, {
      currentActions: resolvedActions,
      recentToolResults,
      session,
    });
  }

  recordUiPolicyEvent(session, {
    intent,
    card_required: policy.card === "required",
    card_emitted: isRenderableUiCard(resolvedCard),
    action_mode: policy.actions,
    action_count: resolvedActions.length,
    template_id: getUiTemplateId(intent, resolvedCard),
  });

  return {
    message: message || "",
    actions: resolvedActions,
    ui_card: resolvedCard || null,
  };
}

function buildDeterministicUiCard({ intent, currentCard, recentToolResults, session }) {
  if (intent === "add_bank") {
    // Product decision: always show the bank form for add-bank flows.
    return buildAddBankFormCard();
  }

  if (isRenderableUiCard(currentCard)) return currentCard;

  if (intent === "claim_denied") {
    const claimsResult =
      recentToolResults.get("list_claims") ||
      getLastToolResultByName(session, "list_claims");
    if (Array.isArray(claimsResult)) {
      return buildDeniedClaimSummaryCard(claimsResult);
    }
  }

  if (intent === "claim_status") {
    const claimsResult =
      recentToolResults.get("list_claims") ||
      getLastToolResultByName(session, "list_claims");
    if (Array.isArray(claimsResult) && claimsResult.length > 0) {
      return buildClaimStatusSummaryCard(claimsResult);
    }
  }

  if (intent === "balance_check") {
    const balancesResult =
      recentToolResults.get("get_account_balances") ||
      getLastToolResultByName(session, "get_account_balances");
    if (Array.isArray(balancesResult) && balancesResult.length > 0) {
      return buildBalancesSummaryCard(balancesResult);
    }
  }

  if (intent === "transactions") {
    const txnsResult =
      recentToolResults.get("list_transactions") ||
      getLastToolResultByName(session, "list_transactions");
    if (Array.isArray(txnsResult) && txnsResult.length > 0) {
      return buildTransactionsSummaryCard(txnsResult);
    }
  }

  return null;
}

function buildDeterministicActions(intent, { currentActions, recentToolResults, session }) {
  if (intent === "add_bank") {
    return [
      { id: "add_instant", label: "Connect bank instantly" },
      { id: "add_manual", label: "Enter manually" },
      { id: "done", label: "Not now" },
    ];
  }

  if (intent === "balance_check") {
    return [
      { id: "transactions", label: "View recent transactions" },
      { id: "claims", label: "Check my claims" },
      { id: "done", label: "I'm all set" },
    ];
  }

  if (intent === "transactions") {
    const txns =
      recentToolResults.get("list_transactions") ||
      getLastToolResultByName(session, "list_transactions") ||
      [];
    const declinedCount = Array.isArray(txns)
      ? txns.filter((t) => t?.status === "declined").length
      : 0;

    return [
      { id: "balances", label: "View my balances" },
      ...(declinedCount > 0 ? [{ id: "card_issue", label: "Help with declined transaction" }] : []),
      { id: "done", label: "Thanks!" },
    ];
  }

  if (intent === "claim_status") {
    return [
      { id: "view_all", label: "View all claims" },
      { id: "done", label: "I'm all set" },
    ];
  }

  if (intent === "claim_denied") {
    const claimsList =
      recentToolResults.get("list_claims") ||
      getLastToolResultByName(session, "list_claims") ||
      [];
    const hasDenied = Array.isArray(claimsList)
      ? claimsList.some((c) => c?.status === "denied")
      : false;

    if (hasDenied) {
      return [
        { id: "appeal", label: "Upload document & appeal" },
        { id: "request_doc", label: "Request from provider" },
        { id: "view_all", label: "View all claims" },
      ];
    }
    return [
      { id: "view_all", label: "View all claims" },
      { id: "check_pending", label: "Check pending claims" },
      { id: "done", label: "I'm all set" },
    ];
  }

  return currentActions;
}

function getUiTemplateId(intent, card) {
  if (!isRenderableUiCard(card)) return "none";
  if (intent === "add_bank") return "add_bank_form_card";
  if (intent === "claim_denied") return "denied_claim_summary_card";
  if (intent === "claim_status") return "claim_status_summary_card";
  if (intent === "balance_check") return "balances_summary_card";
  if (intent === "transactions") return "transactions_summary_card";
  return "model_generated_card";
}

function recordUiPolicyEvent(session, event) {
  if (!session?.context) session.context = {};
  const list = Array.isArray(session.context.uiPolicyEvents)
    ? session.context.uiPolicyEvents
    : [];
  list.push({
    timestamp: new Date().toISOString(),
    ...event,
  });
  session.context.uiPolicyEvents = list.slice(-100);

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug("[UI_POLICY]", event);
  }
}

function getLastToolResultByName(session, toolName) {
  if (!session?.messages?.length || !session?.toolCalls?.length) return null;
  const idToName = new Map();
  session.toolCalls.forEach((tc) => {
    if (tc?.id && tc?.name) idToName.set(tc.id, tc.name);
  });

  for (let i = session.messages.length - 1; i >= 0; i -= 1) {
    const msg = session.messages[i];
    if (msg?.role !== "tool" || !msg.tool_call_id) continue;
    if (idToName.get(msg.tool_call_id) !== toolName) continue;
    try {
      return JSON.parse(msg.content);
    } catch {
      return null;
    }
  }
  return null;
}

function buildDeniedClaimSummaryCard(claimsList) {
  const denied = claimsList.filter((c) => c.status === "denied");
  const target = denied[0] || claimsList[0];
  if (!target) return null;

  const toneMap = { denied: "warning", approved: "success", pending: "info", in_review: "info" };
  const card = [
    {
      key: "root",
      type: "Card",
      props: {
        title: `Claim #${target.id}`,
        subtitle: target.provider,
        tone: toneMap[target.status] || "neutral",
        badge: String(target.status || "unknown").replace("_", " "),
      },
      parentKey: null,
    },
    {
      key: "amount",
      type: "KeyValue",
      props: { label: "Amount", value: `$${Number(target.amount || 0).toFixed(2)}` },
      parentKey: "root",
    },
  ];

  if (target.denialReason) {
    card.push({
      key: "reason",
      type: "KeyValue",
      props: { label: "Denial reason", value: target.denialReason },
      parentKey: "root",
    });
  }

  if (typeof target.reversalProbability === "number") {
    card.push({
      key: "rev",
      type: "StatusPill",
      props: { label: `${target.reversalProbability}% reversal rate`, tone: "info" },
      parentKey: "root",
    });
  }

  return card;
}

function buildAddBankFormCard() {
  return [
    {
      key: "root",
      type: "Card",
      props: { title: "Add Bank Account", subtitle: "Direct-deposit reimbursements", tone: "info" },
      parentKey: null,
    },
    {
      key: "bank_name",
      type: "Input",
      props: { label: "Bank name", placeholder: "Example Bank", valuePath: "bank.bank_name", type: "text" },
      parentKey: "root",
    },
    {
      key: "acct_type",
      type: "Select",
      props: {
        label: "Account type",
        valuePath: "bank.account_type",
        options: [
          { label: "Checking", value: "checking" },
          { label: "Savings", value: "savings" },
        ],
      },
      parentKey: "root",
    },
    {
      key: "last4",
      type: "Input",
      props: { label: "Last 4 of account number", placeholder: "1234", valuePath: "bank.account_last4", type: "text" },
      parentKey: "root",
    },
    {
      key: "routing",
      type: "Input",
      props: { label: "Routing number (9 digits)", placeholder: "021000021", valuePath: "bank.routing_number", type: "text" },
      parentKey: "root",
    },
    {
      key: "submit",
      type: "Button",
      props: {
        label: "Add account",
        variant: "primary",
        action: { name: "submit_form", params: { form: "bank" } },
      },
      parentKey: "root",
    },
  ];
}

function isRenderableUiCard(card) {
  if (!Array.isArray(card) || card.length === 0) return false;
  return card.some((n) => n && n.key === "root" && n.parentKey === null && typeof n.type === "string");
}

function buildClaimStatusSummaryCard(claimsList) {
  const sorted = [...claimsList].sort((a, b) => {
    const aTs = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const bTs = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return bTs - aTs;
  });
  const claim = sorted[0];
  if (!claim) return null;

  const toneMap = { denied: "warning", approved: "success", pending: "info", in_review: "info" };
  return [
    {
      key: "root",
      type: "Card",
      props: {
        title: `Claim #${claim.id}`,
        subtitle: claim.provider,
        tone: toneMap[claim.status] || "neutral",
        badge: String(claim.status || "unknown").replace("_", " "),
      },
      parentKey: null,
    },
    {
      key: "amount",
      type: "KeyValue",
      props: { label: "Amount", value: `$${Number(claim.amount || 0).toFixed(2)}` },
      parentKey: "root",
    },
    ...(claim.denialReason
      ? [
          {
            key: "reason",
            type: "KeyValue",
            props: { label: "Denial reason", value: claim.denialReason },
            parentKey: "root",
          },
        ]
      : []),
  ];
}

function buildBalancesSummaryCard(accountsList) {
  const total = accountsList.reduce((sum, a) => sum + Number(a.balance || 0), 0);
  const card = [
    {
      key: "root",
      type: "Card",
      props: { title: "Account Balances", subtitle: "Current available funds", tone: "info" },
      parentKey: null,
    },
  ];

  accountsList.forEach((a, idx) => {
    card.push({
      key: `bal_${idx}`,
      type: "KeyValue",
      props: {
        label: a.label || a.type || `Account ${idx + 1}`,
        value: `$${Number(a.balance || 0).toFixed(2)}`,
      },
      parentKey: "root",
    });
  });

  card.push({ key: "div_total", type: "Divider", props: {}, parentKey: "root" });
  card.push({
    key: "total",
    type: "KeyValue",
    props: { label: "Total Available", value: `$${total.toFixed(2)}` },
    parentKey: "root",
  });

  return card;
}

function buildTransactionsSummaryCard(txnsList) {
  const recent = txnsList.slice(0, 6);
  return [
    {
      key: "root",
      type: "Card",
      props: { title: "Recent Transactions", subtitle: `Last ${recent.length} transactions`, tone: "neutral" },
      parentKey: null,
    },
    ...recent.map((t, i) => ({
      key: `txn_${i}`,
      type: "KeyValue",
      props: {
        label: t.merchant || t.description || `Transaction ${i + 1}`,
        value: `${t.status === "declined" ? "✗ " : ""}$${Number(t.amount || 0).toFixed(2)}`,
        hint: `${t.category || t.status || ""}${t.timestamp ? ` · ${new Date(t.timestamp).toLocaleDateString()}` : ""}`.trim(),
      },
      parentKey: "root",
    })),
  ];
}
