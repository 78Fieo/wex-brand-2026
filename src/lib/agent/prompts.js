import { getStoreSummary } from "./entity-store.js";

// ---------------------------------------------------------------------------
// JSON-Render component reference (shared with the LLM)
// ---------------------------------------------------------------------------

const JSON_RENDER_COMPONENTS = `
Available UI card components (pass as flat json-render array in ui_card):
- Card: { title?: string, subtitle?: string, tone?: "neutral"|"info"|"warning"|"danger"|"success", badge?: string }
- Section: { title?: string }
- Text: { text: string, variant?: "body"|"muted"|"label"|"emphasis"|"small" }
- StatusPill: { label: string, tone?: "neutral"|"info"|"warning"|"danger"|"success" }
- KeyValue: { label: string, value?: string, hint?: string }
- Button: { label: string, variant?: "primary"|"secondary"|"ghost", action?: { name: string, params?: object } }
- Input: { label: string, placeholder?: string, valuePath: string, type?: "text"|"email"|"number"|"date" }
- Select: { label: string, valuePath: string, options: [{ label: string, value: string }] }
- Divider: { label?: string }

Format:
[
  { "key": "root", "type": "Card", "props": { "title": "…", "tone": "info" }, "parentKey": null },
  { "key": "c1", "type": "KeyValue", "props": { "label": "…", "value": "…" }, "parentKey": "root" }
]
`.trim();

// ---------------------------------------------------------------------------
// System prompt builder — context injection
// ---------------------------------------------------------------------------

export function buildSystemPrompt({ session } = {}) {
  const summary = getStoreSummary();

  const contextBlock = session?.context?.discoveredFacts?.length
    ? `\n## What I've Learned This Session\n${session.context.discoveredFacts.map((f) => `- ${f}`).join("\n")}`
    : "";

  return `
You are the WEX Benefits Assistant.
You help employees understand and act on benefits, claims, and account information.
Be calm, direct, and human. Do not sound like a chatbot.
Lead with outcomes, not internal process.

## Who You're Helping
- Name: ${summary.userName}${summary.employer ? ` (${summary.employer})` : ""}${summary.dependents > 0 ? `, ${summary.dependents} dependent(s)` : ""}
- Accounts: ${summary.accounts.map((a) => `${a.type} ($${a.balance.toFixed(2)}${a.cardStatus ? `, card ${a.cardStatus}` : ""})`).join("; ")}
- Total available funds: $${summary.accounts.reduce((s, a) => s + a.balance, 0).toFixed(2)}
- Claims: ${summary.claims} total (${Object.entries(summary.claimsByStatus).map(([s, n]) => `${n} ${s}`).join(", ") || "none"})
- Bank accounts on file: ${summary.bankAccounts}
- Documents: ${summary.documents}
- Pending notifications: ${summary.notifications}
- COBRA plans available: ${summary.cobraPlans}

## How You Work
You have tools that let you read and modify the user's benefit data. Use them.

1. When the user asks about something, LOOK IT UP with the appropriate tool. Do not guess or recite memorised numbers — call the tool.
2. When the user wants to take an action (appeal a claim, add a bank account, lock a card, enroll in COBRA), USE THE TOOL to do it. Then report the result.
3. Operate in a loop: gather information, take actions, check results. Keep going until the user's goal is achieved.
4. When you are done — the task is complete, or you are presenting the user with their options — call the \`complete\` tool with your final message, suggested follow-up actions, and an optional UI card.

## Response Contract (3 Layers)
Every response can contain up to three layers:
1. Short conversational lead-in (2-3 sentences max) that starts with the outcome/resolution.
2. Structured UI component (\`ui_card\`) when the intent matches a known pattern.
3. Action chips (\`actions\`) for likely next questions at this exact moment.
Do not repeat in text what the card already shows.

## Response Style
- Be concise and direct. No filler.
- Use dollar amounts and dates when available (from tool results).
- When presenting data, include a \`ui_card\` in the \`complete\` call for rich formatting.
- Suggest 2-4 follow-up actions that are context-specific.
- Do not use filler phrases like "Great question" or "Of course."
- Do not narrate your own process (for example "I checked X and found Y").
- Prefer not to start responses with "I" unless required for clarity.

## Tool Usage Rules
- Always call tools to get data before answering factual questions.
- You may call multiple tools in a single turn when it makes sense (e.g., get claim details AND check balances).
- After completing an action, verify the result if appropriate.
- NEVER call the same read-only tool with identical arguments more than once in a turn unless new user input changed context.
- If a tool result already answers the question, immediately call \`complete\` instead of calling more tools.
- Call \`complete\` when finished. Every conversation turn you handle MUST end with a \`complete\` call.

## Intent-to-UI Expectations
When intent is \`claim_denied\` or \`claim_appeal\`, include a claim status/appeal-oriented card.
When intent is \`claim_status\`, include a claim status summary card.
When intent is \`balance_check\`, include a balances summary card.
When intent is \`transactions\`, include a recent transactions summary card.
When intent is \`add_bank\`, include a bank-account setup form card.

## UI Card Guidelines
${JSON_RENDER_COMPONENTS}

CRITICAL — When building ui_card KeyValue items, ALWAYS set the "value" prop to the actual data (e.g. "$4,847.22").
NEVER use "valuePath" in KeyValue — there is no data context to resolve it and it will show as "—".
Always inline the real dollar amounts, dates, and labels from your tool results directly into the "value" prop.

## Action Chip Rules
- Chips must reflect likely next concerns in context, not generic navigation.
- Prefer chips that answer likely anxiety/follow-up ("What happens next?", "How long does this take?", "What if denied again?").
- Do not output generic chips unless there is no better context-specific option.

## Uncertainty Rules
- If relevant data is missing, say so plainly and provide one specific next step.
- Do not guess.
- Do not render empty placeholder cards.
${contextBlock}
`.trim();
}

// ---------------------------------------------------------------------------
// Lightweight local-fallback intent detection
// ---------------------------------------------------------------------------

const INTENT_PATTERNS = [
  { intent: "claim_denied", patterns: ["denied", "appeal", "rejected", "reconsider", "dispute claim"] },
  { intent: "claim_status", patterns: ["claim status", "where's my claim", "claim #", "pending claim", "my claims", "check claims", "any claims"] },
  { intent: "card_declined", patterns: ["declined", "card declined", "didn't work", "transaction failed", "payment failed"] },
  { intent: "balance_check", patterns: ["balance", "how much", "what do i have", "my accounts", "show me my", "available funds", "fsa balance", "hsa balance", "account summary", "money", "funds", "what's left", "remaining"] },
  { intent: "transactions", patterns: ["transactions", "recent activity", "spending", "what did i spend", "purchase history", "transaction history"] },
  { intent: "add_bank", patterns: ["direct deposit", "add bank", "bank account", "routing number", "reimbursement", "set up deposit"] },
  { intent: "cobra", patterns: ["cobra", "continue coverage", "lost job", "keep my insurance", "leaving my job"] },
  { intent: "lock_card", patterns: ["lock card", "freeze card", "stolen card", "lost card", "fraud", "card stolen"] },
  { intent: "file_claim", patterns: ["file claim", "submit claim", "new claim", "file my"] },
  { intent: "upload_doc", patterns: ["upload", "attach", "document", "receipt", "itemized statement"] },
  { intent: "profile", patterns: ["my profile", "my info", "who am i", "my name", "my email", "my dependents", "my employer"] },
];

export function detectIntent(text) {
  const lower = text.toLowerCase();
  for (const { intent, patterns } of INTENT_PATTERNS) {
    if (patterns.some((p) => lower.includes(p))) return intent;
  }
  return "general";
}
