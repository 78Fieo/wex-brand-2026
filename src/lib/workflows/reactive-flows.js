/**
 * Reactive Workflow Registry
 * Scripted multi-turn conversation flows for user testing.
 * Based on reactive-chat-workflows.md spec.
 */

// ============================================================================
// RX-01: Claim Denied → Appeal/Resubmit
// ============================================================================
export const CLAIM_DENIED_FLOW = {
  id: "claim_denied",
  name: "Claim Denied",
  description: "Appeal a denied claim",
  triggerKeywords: ["denied", "appeal", "reconsider", "rejected", "not approved", "dispute claim"],
  
  // Mock data for the flow
  mockData: {
    claimId: "9471",
    claimAmount: 340.00,
    provider: "Dental Excellence",
    denialReason: "Documentation insufficient",
    denialCode: "DOC_INSUFF",
    reversalProbability: 73,
    suggestedDocument: "itemized_statement",
    providerContact: {
      email: "billing@dentalexcellence.com",
      phone: "(555) 123-4567",
    },
  },

  steps: [
    {
      id: "entry",
      assistant: {
        text: `I see claim #9471 ($340.00 - Dental Excellence) was denied.\n\nReason: "Documentation insufficient"\n\n📊 73% of similar denials are reversed when users upload an itemized statement instead of just a receipt.\n\nWant me to help you appeal?`,
        actions: [
          { id: "upload", label: "Upload itemized statement" },
          { id: "request", label: "Request from provider" },
          { id: "appeal", label: "Start appeal" },
          { id: "details", label: "View denial details" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Claim #9471", subtitle: "Dental Excellence", tone: "warning", badge: "Denied" },
          children: [
            { type: "KeyValue", props: { label: "Amount", value: "$340.00" } },
            { type: "KeyValue", props: { label: "Reason", value: "Documentation insufficient" } },
            { type: "StatusPill", props: { label: "73% reversal rate", tone: "info" } },
          ],
        },
      },
      transitions: {
        upload: "upload_doc",
        request: "request_doc",
        appeal: "start_appeal",
        details: "show_details",
      },
    },
    {
      id: "upload_doc",
      assistant: {
        text: `Great — upload the itemized statement and I'll attach it to claim #9471.\n\nMake sure it shows:\n• Provider name and address\n• Date of service\n• Itemized charges (not just a total)\n• Patient name`,
        actions: [
          { id: "what_counts", label: "What counts as itemized?" },
          { id: "no_doc", label: "I don't have this" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Upload Document", tone: "info" },
          children: [
            { type: "Text", props: { text: "Drag and drop or click to upload", variant: "muted" } },
            { type: "Button", props: { label: "📎 Choose file", variant: "primary", action: { name: "upload_file" } } },
          ],
        },
      },
      transitions: {
        what_counts: "explain_itemized",
        no_doc: "request_doc",
        _submit: "success",
      },
    },
    {
      id: "request_doc",
      assistant: {
        text: `I can help you request the right document from Dental Excellence.\n\nHere's a draft email you can send:\n\n---\n**Subject:** Request for Itemized Statement - Dec 28, 2024\n\nHi,\n\nI'm requesting an itemized statement for my visit on Dec 28 for insurance reimbursement. Please include procedure codes, individual charges, and provider NPI if possible.\n\nPatient: Sarah Jenkins\nDOB: [on file]\n\nThank you!\n---`,
        actions: [
          { id: "copy", label: "Copy to clipboard" },
          { id: "email_me", label: "Email this to me" },
          { id: "have_doc", label: "I already have the doc" },
        ],
      },
      transitions: {
        copy: "copied_confirm",
        email_me: "email_sent",
        have_doc: "upload_doc",
      },
    },
    {
      id: "success",
      assistant: {
        text: `✅ Document received! I've submitted it for reconsideration.\n\n**Claim #9471** — Status: Reconsideration in progress\nExpected decision: 3-5 business days\n\nI'll notify you when there's an update.`,
        actions: [
          { id: "notify", label: "Notify me when resolved" },
          { id: "view_claims", label: "View all pending claims" },
          { id: "done", label: "Done" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Claim #9471", subtitle: "Reconsideration submitted", tone: "success", badge: "In Review" },
          children: [
            { type: "KeyValue", props: { label: "Amount", value: "$340.00" } },
            { type: "KeyValue", props: { label: "Expected decision", value: "3-5 business days" } },
          ],
        },
      },
      transitions: {
        notify: "notification_set",
        view_claims: "_exit",
        done: "_exit",
      },
    },
  ],
};

// ============================================================================
// RX-02: Add Bank Account
// ============================================================================
export const ADD_BANK_FLOW = {
  id: "add_bank",
  name: "Add Bank Account",
  description: "Set up direct deposit for reimbursements",
  triggerKeywords: ["direct deposit", "add bank", "bank account", "reimbursement method", "routing number"],
  
  mockData: {
    pendingReimbursement: { amount: 340.00, claimId: "9471" },
  },

  steps: [
    {
      id: "entry",
      assistant: {
        text: `You have a $340.00 reimbursement ready, but no bank account on file.\n\nWant to add one now for direct deposit? It's faster than waiting for a check.`,
        actions: [
          { id: "instant", label: "Connect bank instantly" },
          { id: "manual", label: "Enter manually" },
          { id: "check", label: "Mail me a check instead" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Reimbursement Ready", tone: "info", badge: "$340.00" },
          children: [
            { type: "Text", props: { text: "No bank account on file", variant: "muted" } },
            { type: "Text", props: { text: "Add one for faster deposits", variant: "body" } },
          ],
        },
      },
      transitions: {
        instant: "plaid_connect",
        manual: "manual_entry",
        check: "check_confirm",
      },
    },
    {
      id: "plaid_connect",
      assistant: {
        text: `I'll open a secure connection to verify your bank. This uses Plaid — your login credentials are never stored by WEX.\n\nThis typically takes 30 seconds.`,
        actions: [
          { id: "connect", label: "🔐 Connect with Plaid" },
          { id: "what_plaid", label: "What is Plaid?" },
          { id: "manual", label: "Enter manually instead" },
        ],
      },
      transitions: {
        connect: "confirm_bank",
        what_plaid: "explain_plaid",
        manual: "manual_entry",
      },
    },
    {
      id: "manual_entry",
      assistant: {
        text: `No problem. I'll need:\n• Routing number (9 digits)\n• Account number\n• Account type (checking or savings)\n\nYou can find these at the bottom of a check or in your bank's app.`,
        actions: [
          { id: "help", label: "Where do I find this?" },
          { id: "instant", label: "Use instant connect instead" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Enter Bank Details", tone: "neutral" },
          children: [
            { type: "Input", props: { label: "Routing Number", placeholder: "9 digits", valuePath: "routingNumber" } },
            { type: "Input", props: { label: "Account Number", placeholder: "Your account number", valuePath: "accountNumber" } },
            { type: "Select", props: { label: "Account Type", valuePath: "accountType", options: [{ label: "Checking", value: "checking" }, { label: "Savings", value: "savings" }] } },
            { type: "Button", props: { label: "Continue", variant: "primary", action: { name: "submit_form", params: { flow: "add_bank" } } } },
          ],
        },
      },
      transitions: {
        help: "show_check_diagram",
        instant: "plaid_connect",
        _submit: "confirm_bank",
      },
    },
    {
      id: "confirm_bank",
      assistant: {
        text: `Got it! I'm adding:\n\n🏦 Chase Bank ••••4821 (Checking)\n\nShould I make this your default for all future reimbursements?`,
        actions: [
          { id: "yes_default", label: "Yes, set as default" },
          { id: "no_once", label: "No, just this time" },
          { id: "edit", label: "Edit details" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Confirm Bank Account", tone: "info" },
          children: [
            { type: "KeyValue", props: { label: "Bank", value: "Chase Bank" } },
            { type: "KeyValue", props: { label: "Account", value: "••••4821" } },
            { type: "KeyValue", props: { label: "Type", value: "Checking" } },
          ],
        },
      },
      transitions: {
        yes_default: "success",
        no_once: "success",
        edit: "manual_entry",
      },
    },
    {
      id: "success",
      assistant: {
        text: `✅ Bank account added and set as default!\n\nYour $340.00 reimbursement will be deposited in 1-2 business days.\n\nI'll send you a notification when it posts.`,
        actions: [
          { id: "view", label: "View pending reimbursements" },
          { id: "done", label: "Done" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Bank Added", tone: "success", badge: "Complete" },
          children: [
            { type: "KeyValue", props: { label: "Reimbursement", value: "$340.00" } },
            { type: "KeyValue", props: { label: "Expected", value: "1-2 business days" } },
          ],
        },
      },
      transitions: {
        view: "_exit",
        done: "_exit",
      },
    },
  ],
};

// ============================================================================
// RX-04: Card Declined
// ============================================================================
export const CARD_DECLINED_FLOW = {
  id: "card_declined",
  name: "Card Declined",
  description: "Resolve a declined transaction",
  triggerKeywords: ["declined", "card declined", "didn't work", "transaction failed", "card rejected", "couldn't pay"],
  
  mockData: {
    merchant: "CVS Pharmacy",
    amount: 127.50,
    time: "Today 2:34 PM",
    declineReason: "Insufficient funds (FSA)",
    fsaBalance: 89.00,
    hsaBalance: 4847.00,
  },

  steps: [
    {
      id: "entry",
      assistant: {
        text: `Sorry to hear that. Let me help figure out why.\n\nWhere did the decline happen, and which account were you using?`,
        actions: [
          { id: "pharmacy", label: "Pharmacy/drugstore" },
          { id: "doctor", label: "Doctor/hospital" },
          { id: "online", label: "Online purchase" },
          { id: "grocery", label: "Grocery store" },
          { id: "other", label: "Other" },
        ],
      },
      transitions: {
        pharmacy: "diagnosis_insufficient",
        doctor: "diagnosis_insufficient",
        online: "diagnosis_ineligible",
        grocery: "diagnosis_ineligible",
        other: "diagnosis_other",
      },
    },
    {
      id: "diagnosis_insufficient",
      assistant: {
        text: `I found a declined transaction:\n\n🚫 CVS Pharmacy — $127.50 — Today 2:34 PM\nDecline reason: Insufficient funds (FSA)\n\nYour FSA balance is $89.00, which is less than the purchase.\n\n**Options:**\n• Split the purchase: Pay $89 with FSA, rest with personal card\n• Use your HSA instead: $4,847 available\n• Check if the item is eligible for HSA/FSA`,
        actions: [
          { id: "try_hsa", label: "Try HSA instead" },
          { id: "split", label: "How do I split payment?" },
          { id: "check_eligible", label: "Check item eligibility" },
          { id: "fraud", label: "This wasn't me (fraud)" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Transaction Declined", tone: "danger", badge: "FSA" },
          children: [
            { type: "KeyValue", props: { label: "Merchant", value: "CVS Pharmacy" } },
            { type: "KeyValue", props: { label: "Amount", value: "$127.50" } },
            { type: "KeyValue", props: { label: "Reason", value: "Insufficient funds" } },
            { type: "Divider", props: {} },
            { type: "KeyValue", props: { label: "FSA Balance", value: "$89.00" } },
            { type: "KeyValue", props: { label: "HSA Balance", value: "$4,847.00" } },
          ],
        },
      },
      transitions: {
        try_hsa: "hsa_instructions",
        split: "split_instructions",
        check_eligible: "eligibility_check",
        fraud: "fraud_flow",
      },
    },
    {
      id: "diagnosis_ineligible",
      assistant: {
        text: `I found a declined transaction:\n\n🚫 Target — $67.23 — Today 3:15 PM\nDecline reason: Transaction not eligible\n\nGrocery stores often mix eligible and ineligible items. The card can only auto-approve at merchants coded as medical/pharmacy.\n\nYou can still get reimbursed if eligible items were in the purchase — just file a claim with the receipt.`,
        actions: [
          { id: "file_claim", label: "File a claim for this" },
          { id: "what_eligible", label: "What's eligible at grocery stores?" },
          { id: "fraud", label: "This wasn't me (fraud)" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Transaction Declined", tone: "warning", badge: "Ineligible" },
          children: [
            { type: "KeyValue", props: { label: "Merchant", value: "Target" } },
            { type: "KeyValue", props: { label: "Amount", value: "$67.23" } },
            { type: "KeyValue", props: { label: "Reason", value: "Transaction not eligible" } },
          ],
        },
      },
      transitions: {
        file_claim: "file_claim_flow",
        what_eligible: "eligibility_info",
        fraud: "fraud_flow",
      },
    },
    {
      id: "fraud_flow",
      assistant: {
        text: `I'll flag this as potential fraud and temporarily lock your card.\n\n⚠️ Card ending in 4821 is now **LOCKED**\n\n**Next steps:**\n1. I'll report this to our fraud team\n2. You'll receive a new card in 5-7 business days\n3. Any pending legitimate transactions will still process\n\nNeed to talk to someone? Call 1-866-451-3399 (24/7).`,
        actions: [
          { id: "unlock", label: "Unlock card (false alarm)" },
          { id: "expedite", label: "Request expedited replacement" },
          { id: "view_txns", label: "View recent transactions" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Card Locked", tone: "danger", badge: "Security" },
          children: [
            { type: "KeyValue", props: { label: "Card", value: "••••4821" } },
            { type: "KeyValue", props: { label: "Status", value: "Locked" } },
            { type: "KeyValue", props: { label: "New card ETA", value: "5-7 business days" } },
          ],
        },
      },
      transitions: {
        unlock: "unlock_confirm",
        expedite: "expedite_success",
        view_txns: "_exit",
      },
    },
    {
      id: "hsa_instructions",
      assistant: {
        text: `Great choice! Your HSA card ending in ••••8192 has $4,847.00 available.\n\n**At the register:**\n1. Ask to try your purchase again\n2. Use your HSA card (dark blue with "HSA" label)\n3. Run it as credit\n\nIf the same item declines on HSA, it may not be eligible. Let me know and I can help check.`,
        actions: [
          { id: "worked", label: "It worked!" },
          { id: "still_declined", label: "Still declined" },
          { id: "check_eligible", label: "Check eligibility first" },
        ],
      },
      transitions: {
        worked: "success",
        still_declined: "escalate",
        check_eligible: "eligibility_check",
      },
    },
    {
      id: "success",
      assistant: {
        text: `✅ Glad I could help!\n\nYour remaining balances:\n• FSA: $89.00\n• HSA: $4,719.50\n\nAnything else I can help with?`,
        actions: [
          { id: "done", label: "Done" },
          { id: "more_help", label: "I have another question" },
        ],
      },
      transitions: {
        done: "_exit",
        more_help: "entry",
      },
    },
  ],
};

// ============================================================================
// RX-05: COBRA Enrollment
// ============================================================================
export const COBRA_ENROLL_FLOW = {
  id: "cobra_enroll",
  name: "COBRA Enrollment",
  description: "Continue your health coverage after a qualifying event",
  triggerKeywords: ["cobra", "continue coverage", "lost job", "left employer", "health insurance after", "termination", "keep my insurance"],
  
  mockData: {
    medicalPlan: { name: "Blue Cross PPO", premium: 847.00 },
    dentalPlan: { name: "Delta Dental", premium: 62.00 },
    visionPlan: { name: "VSP", premium: 18.00 },
    enrollmentDeadline: "February 15, 2026",
    eventDate: null,
  },

  steps: [
    {
      id: "entry",
      assistant: {
        text: `I can help you continue your health coverage through COBRA.\n\nFirst, what was the qualifying event?`,
        actions: [
          { id: "job_change", label: "Job change / layoff" },
          { id: "reduced_hours", label: "Reduced hours" },
          { id: "divorce", label: "Divorce" },
          { id: "dependent_aging", label: "Dependent aging out" },
          { id: "other", label: "Other" },
        ],
      },
      transitions: {
        job_change: "event_date",
        reduced_hours: "event_date",
        divorce: "event_date",
        dependent_aging: "event_date",
        other: "event_date",
      },
    },
    {
      id: "event_date",
      assistant: {
        text: `Got it. When did this happen (or when will it happen)?\n\nThis helps me calculate your enrollment deadline — you typically have 60 days from the event to elect COBRA.`,
        actions: [
          { id: "miss_deadline", label: "What if I miss the deadline?" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Event Date", tone: "info" },
          children: [
            { type: "Input", props: { label: "Date of event", type: "date", valuePath: "eventDate" } },
            { type: "Text", props: { text: "60-day enrollment window starts from this date", variant: "muted" } },
            { type: "Button", props: { label: "Continue", variant: "primary", action: { name: "submit_form", params: { flow: "cobra_enroll" } } } },
          ],
        },
      },
      transitions: {
        miss_deadline: "deadline_info",
        _submit: "coverage_selection",
      },
    },
    {
      id: "coverage_selection",
      assistant: {
        text: `Based on your previous coverage, here are your COBRA options:\n\n| Plan | Monthly Cost |\n|------|-------------|\n| Medical (Blue Cross PPO) | $847.00 |\n| Dental (Delta Dental) | $62.00 |\n| Vision (VSP) | $18.00 |\n| **TOTAL if all selected** | **$927.00/month** |\n\nYou can choose all, some, or none. Coverage is retroactive to your termination date.`,
        actions: [
          { id: "select_all", label: "Select all" },
          { id: "why_expensive", label: "Why is it so expensive?" },
          { id: "marketplace", label: "Explore alternatives (Marketplace)" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "COBRA Coverage Options", tone: "neutral" },
          children: [
            { type: "KeyValue", props: { label: "Medical (Blue Cross PPO)", value: "$847.00/mo" } },
            { type: "KeyValue", props: { label: "Dental (Delta Dental)", value: "$62.00/mo" } },
            { type: "KeyValue", props: { label: "Vision (VSP)", value: "$18.00/mo" } },
            { type: "Divider", props: { label: "Total" } },
            { type: "KeyValue", props: { label: "If all selected", value: "$927.00/mo" } },
          ],
        },
      },
      transitions: {
        select_all: "confirm_enrollment",
        why_expensive: "explain_cost",
        marketplace: "marketplace_info",
      },
    },
    {
      id: "confirm_enrollment",
      assistant: {
        text: `Ready to submit your COBRA enrollment:\n\n**Coverage:** Medical + Dental + Vision\n**Monthly premium:** $927.00\n**Effective date:** January 1, 2026 (retroactive)\n**First payment due:** January 15, 2026\n\nDoes this look correct?`,
        actions: [
          { id: "confirm", label: "Confirm enrollment" },
          { id: "change", label: "Change selections" },
          { id: "cancel", label: "Cancel" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "Confirm COBRA Enrollment", tone: "info" },
          children: [
            { type: "KeyValue", props: { label: "Coverage", value: "Medical + Dental + Vision" } },
            { type: "KeyValue", props: { label: "Monthly premium", value: "$927.00" } },
            { type: "KeyValue", props: { label: "Effective date", value: "January 1, 2026" } },
            { type: "KeyValue", props: { label: "First payment due", value: "January 15, 2026" } },
            { type: "Button", props: { label: "Confirm Enrollment", variant: "primary", action: { name: "confirm_action", params: { actionId: "cobra_confirm" } } } },
          ],
        },
      },
      transitions: {
        confirm: "success",
        change: "coverage_selection",
        cancel: "_exit",
      },
    },
    {
      id: "success",
      assistant: {
        text: `✅ COBRA enrollment submitted!\n\n**Coverage:** Medical + Dental + Vision\n**Effective date:** January 1, 2026 (retroactive)\n**Monthly premium:** $927.00\n**First payment due:** January 15, 2026\n\n⚠️ Your first payment must be received by Jan 15 to avoid a coverage gap.\n\nWant me to set up autopay?`,
        actions: [
          { id: "autopay", label: "Set up autopay" },
          { id: "pay_now", label: "Pay now" },
          { id: "remind", label: "Remind me before deadline" },
          { id: "download", label: "Download confirmation" },
        ],
        uiCard: {
          type: "Card",
          props: { title: "COBRA Enrolled", tone: "success", badge: "Complete" },
          children: [
            { type: "KeyValue", props: { label: "Coverage", value: "Medical + Dental + Vision" } },
            { type: "KeyValue", props: { label: "Effective", value: "January 1, 2026" } },
            { type: "KeyValue", props: { label: "Premium", value: "$927.00/month" } },
            { type: "StatusPill", props: { label: "First payment due Jan 15", tone: "warning" } },
          ],
        },
      },
      transitions: {
        autopay: "autopay_setup",
        pay_now: "payment_flow",
        remind: "reminder_set",
        download: "_exit",
      },
    },
  ],
};

// ============================================================================
// Workflow Registry & Helpers
// ============================================================================

export const WORKFLOW_REGISTRY = {
  claim_denied: CLAIM_DENIED_FLOW,
  add_bank: ADD_BANK_FLOW,
  card_declined: CARD_DECLINED_FLOW,
  cobra_enroll: COBRA_ENROLL_FLOW,
};

/**
 * Get the current step data for a workflow
 */
export function getWorkflowStep(workflowId, stepId) {
  const flow = WORKFLOW_REGISTRY[workflowId];
  if (!flow) return null;
  return flow.steps.find((s) => s.id === stepId) || null;
}

/**
 * Get the next step based on user action
 */
export function getNextStep(workflowId, currentStepId, actionId) {
  const step = getWorkflowStep(workflowId, currentStepId);
  if (!step || !step.transitions) return null;
  
  const nextStepId = step.transitions[actionId];
  if (!nextStepId || nextStepId === "_exit") return null;
  
  return getWorkflowStep(workflowId, nextStepId) || null;
}

/**
 * Get workflow metadata
 */
export function getWorkflowMeta(workflowId) {
  const flow = WORKFLOW_REGISTRY[workflowId];
  if (!flow) return null;
  return {
    id: flow.id,
    name: flow.name,
    description: flow.description,
    stepCount: flow.steps.length,
  };
}

/**
 * Detect workflow from user input
 */
export function detectWorkflowFromInput(text) {
  const normalized = text.toLowerCase();
  for (const [id, flow] of Object.entries(WORKFLOW_REGISTRY)) {
    if (flow.triggerKeywords.some((kw) => normalized.includes(kw))) {
      return id;
    }
  }
  return null;
}
