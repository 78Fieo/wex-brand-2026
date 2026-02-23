import {
  claims,
  accounts,
  transactions,
  bankAccounts,
  documents,
  cobraPlans,
  notifications,
  userProfile,
} from "./entity-store.js";

// ---------------------------------------------------------------------------
// Tool definitions — OpenAI function-calling format
// ---------------------------------------------------------------------------

export const TOOL_DEFINITIONS = [
  // ---- Claims ----
  {
    type: "function",
    function: {
      name: "list_claims",
      description:
        "List the user's benefit claims, optionally filtered by status.",
      parameters: {
        type: "object",
        properties: {
          status: {
            type: "string",
            enum: ["approved", "denied", "pending", "in_review"],
            description: "Filter claims by status.",
          },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "get_claim",
      description: "Retrieve details of a specific claim by its ID.",
      parameters: {
        type: "object",
        properties: {
          claim_id: { type: "string", description: "The claim ID." },
        },
        required: ["claim_id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "submit_appeal",
      description:
        "Submit an appeal for a denied claim. Optionally attach a document.",
      parameters: {
        type: "object",
        properties: {
          claim_id: { type: "string", description: "The claim ID to appeal." },
          document_id: {
            type: "string",
            description: "Optional document ID to attach.",
          },
          reason: {
            type: "string",
            description: "Reason or notes for the appeal.",
          },
        },
        required: ["claim_id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "update_claim_status",
      description: "Update the status of a claim (e.g. after appeal).",
      parameters: {
        type: "object",
        properties: {
          claim_id: { type: "string" },
          status: {
            type: "string",
            enum: ["approved", "denied", "pending", "in_review"],
          },
        },
        required: ["claim_id", "status"],
      },
    },
  },

  // ---- Accounts ----
  {
    type: "function",
    function: {
      name: "get_account_balances",
      description:
        "Get balances for all benefit accounts (FSA, HSA, HRA, etc.).",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "get_account_details",
      description: "Get full details for a specific benefit account.",
      parameters: {
        type: "object",
        properties: {
          account_id: { type: "string", description: "The account ID." },
        },
        required: ["account_id"],
      },
    },
  },

  // ---- Transactions ----
  {
    type: "function",
    function: {
      name: "list_transactions",
      description:
        "List recent transactions, optionally filtered by account or status.",
      parameters: {
        type: "object",
        properties: {
          account_id: {
            type: "string",
            description: "Filter by account ID.",
          },
          status: {
            type: "string",
            enum: ["approved", "declined"],
            description: "Filter by status.",
          },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "get_transaction",
      description: "Get details of a specific transaction.",
      parameters: {
        type: "object",
        properties: {
          transaction_id: { type: "string" },
        },
        required: ["transaction_id"],
      },
    },
  },

  // ---- Bank Accounts ----
  {
    type: "function",
    function: {
      name: "list_bank_accounts",
      description:
        "List the user's linked bank accounts for reimbursement deposits.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "add_bank_account",
      description: "Add a new bank account for direct deposit.",
      parameters: {
        type: "object",
        properties: {
          bank_name: { type: "string", description: "Name of the bank." },
          routing_number: { type: "string", description: "9-digit routing number." },
          account_last4: {
            type: "string",
            description: "Last 4 digits of account number.",
          },
          account_type: {
            type: "string",
            enum: ["checking", "savings"],
          },
        },
        required: ["bank_name", "account_last4", "account_type"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "set_default_bank",
      description: "Set a bank account as the default for reimbursements.",
      parameters: {
        type: "object",
        properties: {
          bank_account_id: { type: "string" },
        },
        required: ["bank_account_id"],
      },
    },
  },

  // ---- Documents ----
  {
    type: "function",
    function: {
      name: "upload_document",
      description: "Record a document upload for a claim.",
      parameters: {
        type: "object",
        properties: {
          claim_id: { type: "string" },
          file_name: { type: "string" },
          document_type: {
            type: "string",
            enum: ["receipt", "itemized_statement", "eob", "other"],
          },
        },
        required: ["claim_id", "file_name", "document_type"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "list_documents",
      description: "List documents, optionally filtered by claim.",
      parameters: {
        type: "object",
        properties: {
          claim_id: { type: "string", description: "Filter by claim." },
        },
      },
    },
  },

  // ---- Cards ----
  {
    type: "function",
    function: {
      name: "lock_card",
      description:
        "Lock a benefit card (e.g. for fraud). Identified by account ID.",
      parameters: {
        type: "object",
        properties: {
          account_id: { type: "string" },
        },
        required: ["account_id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "unlock_card",
      description: "Unlock a previously locked benefit card.",
      parameters: {
        type: "object",
        properties: {
          account_id: { type: "string" },
        },
        required: ["account_id"],
      },
    },
  },

  // ---- COBRA ----
  {
    type: "function",
    function: {
      name: "get_cobra_options",
      description:
        "Get available COBRA continuation coverage plans and pricing.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "enroll_cobra",
      description: "Enroll in one or more COBRA plans.",
      parameters: {
        type: "object",
        properties: {
          plan_ids: {
            type: "array",
            items: { type: "string" },
            description: "IDs of COBRA plans to enroll in.",
          },
          qualifying_event: {
            type: "string",
            enum: [
              "job_change",
              "reduced_hours",
              "divorce",
              "dependent_aging",
              "other",
            ],
          },
          event_date: {
            type: "string",
            description: "Date of the qualifying event (ISO 8601).",
          },
        },
        required: ["plan_ids", "qualifying_event"],
      },
    },
  },

  // ---- Notifications ----
  {
    type: "function",
    function: {
      name: "set_notification",
      description:
        "Set a notification/reminder for the user about an event.",
      parameters: {
        type: "object",
        properties: {
          event: {
            type: "string",
            description: "What to notify about, e.g. 'claim_resolved'.",
          },
          related_id: {
            type: "string",
            description: "ID of the related entity (claim, enrollment, etc.).",
          },
          channel: {
            type: "string",
            enum: ["email", "push", "sms"],
            description: "Notification channel.",
          },
        },
        required: ["event"],
      },
    },
  },

  // ---- Completion ----
  {
    type: "function",
    function: {
      name: "complete",
      description:
        "Signal that the agent has finished handling the user's request. Call this when the task is done or when you are presenting the final response and action options to the user. Include the final message text and optional suggested actions and UI card.",
      parameters: {
        type: "object",
        properties: {
          message: {
            type: "string",
            description: "The final message to show the user.",
          },
          actions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                label: { type: "string" },
              },
              required: ["id", "label"],
            },
            description: "Suggested follow-up actions for the user.",
          },
          ui_card: {
            description:
              "Optional JSON-render flat element array for a rich UI card.",
          },
        },
        required: ["message"],
      },
    },
  },
];

// ---------------------------------------------------------------------------
// Tool executor — maps tool call names to entity-store operations
// ---------------------------------------------------------------------------

const executors = {
  list_claims({ status } = {}) {
    return claims.list(status ? { status } : undefined);
  },

  get_claim({ claim_id }) {
    const claim = claims.get(claim_id);
    if (!claim) return { error: `Claim ${claim_id} not found.` };
    const docs = documents.list({ claimId: claim_id });
    return { ...claim, documents: docs };
  },

  submit_appeal({ claim_id, document_id, reason }) {
    const claim = claims.get(claim_id);
    if (!claim) return { error: `Claim ${claim_id} not found.` };
    if (claim.status !== "denied")
      return { error: `Claim ${claim_id} is not denied (status: ${claim.status}).` };

    claims.update(claim_id, {
      status: "in_review",
      appealReason: reason || "User-initiated appeal",
      appealDate: new Date().toISOString(),
      appealDocumentId: document_id || null,
    });

    return {
      success: true,
      claim_id,
      new_status: "in_review",
      message: `Appeal submitted for claim #${claim_id}. Expected decision in 3-5 business days.`,
    };
  },

  update_claim_status({ claim_id, status }) {
    const updated = claims.update(claim_id, { status });
    if (!updated) return { error: `Claim ${claim_id} not found.` };
    return { success: true, claim_id, new_status: status };
  },

  get_account_balances() {
    return accounts.list().map((a) => ({
      id: a.id,
      type: a.type,
      label: a.label,
      balance: a.balance,
      annualElection: a.annualElection || null,
      ytdSpent: a.ytdSpent || null,
      ytdContributions: a.ytdContributions || null,
      employerContribution: a.employerContribution || null,
      investmentBalance: a.investmentBalance || null,
      planYearEnd: a.planYearEnd || null,
      cardLast4: a.cardLast4,
      cardStatus: a.cardStatus,
      hint: a.hint || null,
    }));
  },

  get_account_details({ account_id }) {
    const acct = accounts.get(account_id);
    if (!acct) return { error: `Account ${account_id} not found.` };
    return acct;
  },

  list_transactions({ account_id, status } = {}) {
    const filter = {};
    if (account_id) filter.accountId = account_id;
    if (status) filter.status = status;
    return transactions.list(Object.keys(filter).length ? filter : undefined);
  },

  get_transaction({ transaction_id }) {
    const txn = transactions.get(transaction_id);
    if (!txn) return { error: `Transaction ${transaction_id} not found.` };
    return txn;
  },

  list_bank_accounts() {
    return bankAccounts.list();
  },

  add_bank_account({ bank_name, routing_number, account_last4, account_type }) {
    const existing = bankAccounts.list();
    const record = bankAccounts.create({
      bankName: bank_name,
      routingNumber: routing_number || "XXXXXXXXX",
      last4: account_last4,
      type: account_type,
      isDefault: existing.length === 0,
      status: "active",
      addedAt: new Date().toISOString(),
    });
    return { success: true, bank_account: record };
  },

  set_default_bank({ bank_account_id }) {
    const all = bankAccounts.list();
    for (const ba of all) {
      bankAccounts.update(ba.id, { isDefault: ba.id === bank_account_id });
    }
    const updated = bankAccounts.get(bank_account_id);
    if (!updated) return { error: `Bank account ${bank_account_id} not found.` };
    return { success: true, default_bank: updated };
  },

  upload_document({ claim_id, file_name, document_type }) {
    const claim = claims.get(claim_id);
    if (!claim) return { error: `Claim ${claim_id} not found.` };

    const doc = documents.create({
      claimId: claim_id,
      type: document_type,
      fileName: file_name,
      uploadedAt: new Date().toISOString(),
    });
    return { success: true, document: doc };
  },

  list_documents({ claim_id } = {}) {
    return documents.list(claim_id ? { claimId: claim_id } : undefined);
  },

  lock_card({ account_id }) {
    const updated = accounts.update(account_id, { cardStatus: "locked" });
    if (!updated) return { error: `Account ${account_id} not found.` };
    return {
      success: true,
      account_id,
      cardLast4: updated.cardLast4,
      cardStatus: "locked",
    };
  },

  unlock_card({ account_id }) {
    const updated = accounts.update(account_id, { cardStatus: "active" });
    if (!updated) return { error: `Account ${account_id} not found.` };
    return {
      success: true,
      account_id,
      cardLast4: updated.cardLast4,
      cardStatus: "active",
    };
  },

  get_cobra_options() {
    const plans = cobraPlans.list();
    const total = plans.reduce((sum, p) => sum + p.premium, 0);
    return {
      plans,
      totalMonthlyPremium: total,
      enrollmentDeadline: userProfile.get().enrollmentDeadline,
    };
  },

  enroll_cobra({ plan_ids, qualifying_event, event_date }) {
    const effectiveDate = event_date || new Date().toISOString().slice(0, 10);
    const enrolled = [];
    for (const pid of plan_ids) {
      const updated = cobraPlans.update(pid, {
        enrolled: true,
        effectiveDate,
        qualifyingEvent: qualifying_event,
      });
      if (updated) enrolled.push(updated);
    }
    if (enrolled.length === 0) return { error: "No valid plan IDs provided." };

    const totalPremium = enrolled.reduce((s, p) => s + p.premium, 0);
    return {
      success: true,
      enrolled,
      totalMonthlyPremium: totalPremium,
      effectiveDate,
      firstPaymentDue: effectiveDate,
    };
  },

  set_notification({ event, related_id, channel }) {
    const notif = notifications.create({
      event,
      relatedId: related_id || null,
      channel: channel || "email",
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    return { success: true, notification: notif };
  },

  complete({ message, actions, ui_card }) {
    return { __complete: true, message, actions, ui_card };
  },
};

export function executeTool(name, args) {
  const fn = executors[name];
  if (!fn) return { error: `Unknown tool: ${name}` };
  try {
    return fn(args || {});
  } catch (err) {
    return { error: `Tool ${name} failed: ${err.message}` };
  }
}
