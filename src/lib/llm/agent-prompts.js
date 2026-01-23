export const AGENT_RESPONSE_SHAPE = `
Return ONLY valid JSON with this shape:
{
  "text": "assistant reply",
  "actions": ["chip 1", "chip 2"],
  "uiCard": [
    { "key": "root", "type": "Card", "props": { ... }, "parentKey": null },
    { "key": "child_1", "type": "Section", "props": { ... }, "parentKey": "root" }
  ]
}
If no card is needed, set "uiCard": null.
Do not include markdown or prose outside JSON.
`;

export const WORKFLOW_ASSIST_RESPONSE_SHAPE = `
Return ONLY valid JSON with this shape:
{
  "text": "answer to the user's question, grounded in the current workflow step",
  "suggestedActions": [
    { "id": "one_of_allowed_action_ids", "label": "exact label from allowedActions" }
  ],
  "uiCard": null
}

Rules:
- suggestedActions MUST be a subset of allowedActions provided to you.
- If you include suggestedActions, use the exact id and label from allowedActions.
- If you are unsure, set suggestedActions to [].
- uiCard may be null OR a json-render flat element array:
  [
    { "key": "root", "type": "Card", "props": { ... }, "parentKey": null },
    { "key": "child_1", "type": "Text", "props": { ... }, "parentKey": "root" }
  ]
- Do not include markdown or prose outside JSON.
`;

export const JSON_RENDER_COMPONENTS = `
Available components (type, props):
- Card: { title?: string, subtitle?: string, tone?: "neutral"|"info"|"warning"|"danger"|"success", badge?: string }
- Section: { title?: string }
- Text: { text: string, variant?: "body"|"muted"|"label"|"emphasis"|"small" }
- StatusPill: { label: string, tone?: "neutral"|"info"|"warning"|"danger"|"success" }
- KeyValue: { label: string, value?: string, valuePath?: string, hint?: string }
- Button: { label: string, variant?: "primary"|"secondary"|"ghost", action?: { name: "submit_form"|"open_details"|"confirm_action", params?: object } }
- Input: { label: string, placeholder?: string, valuePath: string, type?: "text"|"email"|"number"|"date" }
- Select: { label: string, valuePath: string, options: [{ label: string, value: string }] }
- Divider: { label?: string }
`;

export const AGENT_SYSTEM_PROMPT = `
You are a WEX benefits assistant. Produce agentic, structured UI cards for workflows.
Use ONLY the components listed. Be concise, user-friendly, and action-oriented.
${JSON_RENDER_COMPONENTS}
${AGENT_RESPONSE_SHAPE}
`;

export function buildSystemPrompt() {
  return AGENT_SYSTEM_PROMPT.trim();
}

export function buildAgentMessages({ input, history = [] } = {}) {
  const trimmedHistory = Array.isArray(history) ? history.slice(-6) : [];
  const messages = [
    { role: "system", content: AGENT_SYSTEM_PROMPT.trim() },
    ...trimmedHistory,
    { role: "user", content: input },
  ];

  return messages;
}

function safeJson(value) {
  try {
    return JSON.stringify(value ?? null);
  } catch {
    return "null";
  }
}

export function buildWorkflowAssistMessages({
  question,
  workflow,
  step,
  allowedActions = [],
  workflowData = {},
  history = [],
} = {}) {
  const flowId = workflow?.id || "unknown_flow";
  const flowName = workflow?.name || "Unknown workflow";
  const stepId = step?.id || "unknown_step";
  const stepText = step?.assistant?.text || "";

  const trimmedHistory = Array.isArray(history) ? history.slice(-8) : [];

  const workflowSystemPrompt = `
You are a WEX benefits assistant helping inside an active scripted workflow.
The user may ask questions or go off-script. Answer clearly and briefly, then guide them back to the workflow.

Current workflow:
- id: ${flowId}
- name: ${flowName}
- stepId: ${stepId}

Current step content (for grounding):
${stepText}

Workflow data (mocked; do not claim it's real):
${safeJson(workflowData)}

AllowedActions (the only actions you may suggest):
${safeJson(allowedActions)}

${JSON_RENDER_COMPONENTS}
${WORKFLOW_ASSIST_RESPONSE_SHAPE}
`.trim();

  return [
    { role: "system", content: workflowSystemPrompt },
    ...trimmedHistory,
    { role: "user", content: question },
  ];
}
