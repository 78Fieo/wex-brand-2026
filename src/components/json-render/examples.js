import { flatToTree } from "@json-render/react";

const cardDeclinedElements = [
  {
    key: "card_declined_root",
    type: "Card",
    props: {
      title: "Card declined",
      subtitle: "Let's resolve this quickly",
      tone: "danger",
      badge: "RX-04",
    },
    parentKey: null,
  },
  {
    key: "card_declined_status",
    type: "StatusPill",
    props: { label: "Needs verification", tone: "warning" },
    parentKey: "card_declined_root",
  },
  {
    key: "card_declined_summary",
    type: "Text",
    props: {
      text:
        "We detected a decline at Walgreens for $42.50. Most declines are due to category restrictions or missing documentation.",
      variant: "body",
    },
    parentKey: "card_declined_root",
  },
  {
    key: "card_declined_divider",
    type: "Divider",
    props: {},
    parentKey: "card_declined_root",
  },
  {
    key: "card_declined_details",
    type: "Section",
    props: { title: "Decline details" },
    parentKey: "card_declined_root",
  },
  {
    key: "card_declined_merchant",
    type: "KeyValue",
    props: { label: "Merchant", value: "Walgreens #1421" },
    parentKey: "card_declined_details",
  },
  {
    key: "card_declined_amount",
    type: "KeyValue",
    props: { label: "Amount", value: "$42.50" },
    parentKey: "card_declined_details",
  },
  {
    key: "card_declined_date",
    type: "KeyValue",
    props: { label: "Date", value: "Jan 12, 2026" },
    parentKey: "card_declined_details",
  },
  {
    key: "card_declined_account",
    type: "KeyValue",
    props: { label: "Account", value: "Health FSA" },
    parentKey: "card_declined_details",
  },
  {
    key: "card_declined_next",
    type: "Section",
    props: { title: "Recommended next steps" },
    parentKey: "card_declined_root",
  },
  {
    key: "card_declined_step_1",
    type: "Text",
    props: { text: "1) Verify you have enough balance.", variant: "muted" },
    parentKey: "card_declined_next",
  },
  {
    key: "card_declined_step_2",
    type: "Text",
    props: { text: "2) Confirm the item is eligible.", variant: "muted" },
    parentKey: "card_declined_next",
  },
  {
    key: "card_declined_step_3",
    type: "Text",
    props: { text: "3) File a claim if needed.", variant: "muted" },
    parentKey: "card_declined_next",
  },
  {
    key: "card_declined_actions",
    type: "Section",
    props: { title: "Quick actions" },
    parentKey: "card_declined_root",
  },
  {
    key: "card_declined_action_balance",
    type: "Button",
    props: {
      label: "Check balance",
      variant: "primary",
      action: {
        name: "open_details",
        params: { target: "balances", summary: "Opened balance breakdown" },
      },
    },
    parentKey: "card_declined_actions",
  },
  {
    key: "card_declined_action_eligibility",
    type: "Button",
    props: {
      label: "Eligibility check",
      variant: "secondary",
      action: {
        name: "open_details",
        params: { target: "eligibility", summary: "Started eligibility check" },
      },
    },
    parentKey: "card_declined_actions",
  },
  {
    key: "card_declined_action_claim",
    type: "Button",
    props: {
      label: "File claim",
      variant: "ghost",
      action: {
        name: "submit_form",
        params: { flow: "file_claim", summary: "Started claim filing" },
      },
    },
    parentKey: "card_declined_actions",
  },
];

const claimDeniedElements = [
  {
    key: "claim_denied_root",
    type: "Card",
    props: {
      title: "Claim denied",
      subtitle: "We need more documentation to review",
      tone: "warning",
      badge: "RX-01",
    },
    parentKey: null,
  },
  {
    key: "claim_denied_status",
    type: "StatusPill",
    props: { label: "Awaiting receipt", tone: "warning" },
    parentKey: "claim_denied_root",
  },
  {
    key: "claim_denied_summary",
    type: "Text",
    props: {
      text: "Claim #9471 for Dental Excellence was denied because an itemized receipt is missing.",
      variant: "body",
    },
    parentKey: "claim_denied_root",
  },
  {
    key: "claim_denied_divider",
    type: "Divider",
    props: {},
    parentKey: "claim_denied_root",
  },
  {
    key: "claim_denied_details",
    type: "Section",
    props: { title: "Claim details" },
    parentKey: "claim_denied_root",
  },
  {
    key: "claim_denied_amount",
    type: "KeyValue",
    props: { label: "Amount", value: "$340.00" },
    parentKey: "claim_denied_details",
  },
  {
    key: "claim_denied_date",
    type: "KeyValue",
    props: { label: "Service date", value: "Dec 18, 2025" },
    parentKey: "claim_denied_details",
  },
  {
    key: "claim_denied_reason",
    type: "Section",
    props: { title: "Why it was denied" },
    parentKey: "claim_denied_root",
  },
  {
    key: "claim_denied_reason_1",
    type: "Text",
    props: { text: "• Receipt is not itemized.", variant: "muted" },
    parentKey: "claim_denied_reason",
  },
  {
    key: "claim_denied_reason_2",
    type: "Text",
    props: { text: "• Provider name is missing.", variant: "muted" },
    parentKey: "claim_denied_reason",
  },
  {
    key: "claim_denied_upload",
    type: "Section",
    props: { title: "Upload documentation" },
    parentKey: "claim_denied_root",
  },
  {
    key: "claim_denied_note",
    type: "Text",
    props: { text: "Submit an itemized receipt or insurance EOB to continue.", variant: "muted" },
    parentKey: "claim_denied_upload",
  },
  {
    key: "claim_denied_action_upload",
    type: "Button",
    props: {
      label: "Upload receipt",
      variant: "primary",
      action: {
        name: "submit_form",
        params: { flow: "upload_receipt", summary: "Receipt upload started" },
      },
    },
    parentKey: "claim_denied_upload",
  },
  {
    key: "claim_denied_action_appeal",
    type: "Button",
    props: {
      label: "Start appeal",
      variant: "secondary",
      action: {
        name: "submit_form",
        params: { flow: "appeal_claim", summary: "Appeal flow started" },
      },
    },
    parentKey: "claim_denied_upload",
  },
];

const cobraEnrollmentElements = [
  {
    key: "cobra_root",
    type: "Card",
    props: {
      title: "COBRA enrollment",
      subtitle: "Continue coverage after a qualifying event",
      tone: "info",
      badge: "RX-05",
    },
    parentKey: null,
  },
  {
    key: "cobra_status",
    type: "StatusPill",
    props: { label: "Enrollment window open", tone: "success" },
    parentKey: "cobra_root",
  },
  {
    key: "cobra_summary",
    type: "Text",
    props: {
      text: "You have 42 days to enroll. Choose a plan and confirm your coverage dates.",
      variant: "body",
    },
    parentKey: "cobra_root",
  },
  {
    key: "cobra_divider",
    type: "Divider",
    props: {},
    parentKey: "cobra_root",
  },
  {
    key: "cobra_plan_section",
    type: "Section",
    props: { title: "Select a plan" },
    parentKey: "cobra_root",
  },
  {
    key: "cobra_plan_select",
    type: "Select",
    props: {
      label: "Plan",
      valuePath: "/cobra/plan",
      options: [
        { label: "Standard PPO - $612/mo", value: "ppo_standard" },
        { label: "High Deductible - $428/mo", value: "hsa_hd" },
        { label: "Family PPO - $986/mo", value: "ppo_family" },
      ],
    },
    parentKey: "cobra_plan_section",
  },
  {
    key: "cobra_effective_date",
    type: "Input",
    props: {
      label: "Coverage start date",
      type: "date",
      valuePath: "/cobra/effectiveDate",
    },
    parentKey: "cobra_plan_section",
  },
  {
    key: "cobra_reason",
    type: "Input",
    props: {
      label: "Qualifying event",
      placeholder: "Job loss, reduction in hours, divorce...",
      valuePath: "/cobra/eventReason",
    },
    parentKey: "cobra_plan_section",
  },
  {
    key: "cobra_actions",
    type: "Section",
    props: { title: "Next" },
    parentKey: "cobra_root",
  },
  {
    key: "cobra_review_button",
    type: "Button",
    props: {
      label: "Review & submit",
      variant: "primary",
      action: {
        name: "submit_form",
        params: { flow: "cobra_enrollment", summary: "COBRA enrollment submitted" },
      },
    },
    parentKey: "cobra_actions",
  },
  {
    key: "cobra_support_button",
    type: "Button",
    props: {
      label: "Schedule a call",
      variant: "ghost",
      action: {
        name: "open_details",
        params: { target: "cobra_support", summary: "Scheduling a COBRA call" },
      },
    },
    parentKey: "cobra_actions",
  },
];

export const UI_CARD_EXAMPLES = {
  card_declined: flatToTree(cardDeclinedElements),
  claim_denied: flatToTree(claimDeniedElements),
  cobra_enrollment: flatToTree(cobraEnrollmentElements),
};

const UI_CARD_RULES = [
  {
    id: "card_declined",
    match: (text) => text.includes("declined") && text.includes("card"),
  },
  {
    id: "claim_denied",
    match: (text) => text.includes("claim") && (text.includes("denied") || text.includes("denial")),
  },
  {
    id: "cobra_enrollment",
    match: (text) => text.includes("cobra") || (text.includes("coverage") && text.includes("continuation")),
  },
];

export function getUiCardId(text, intent) {
  const normalized = (text || "").toLowerCase();
  const matched = UI_CARD_RULES.find((rule) => rule.match(normalized, intent));
  return matched ? matched.id : null;
}
