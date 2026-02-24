# Agent UI Policy

This file documents the UI policy decisions for agent responses in the fullscreen assistant.

## Source Of Truth

- Runtime behavior is implemented in:
  - `src/lib/agent/runtime.js`
- This document is the design/operational reference for those runtime rules.

## Policy Goals

- Keep the agent-native tool loop.
- Make key user journeys deterministic and reliable.
- Preserve fast responses where possible.
- Avoid regressions where rich UI cards randomly disappear.

## Intent Policy Matrix

Defined via `UI_POLICY` in `runtime.js`:

- `add_bank`: `card=required`, `actions=deterministic`
- `claim_denied`: `card=required`, `actions=deterministic`
- `claim_status`: `card=required`, `actions=deterministic`
- `balance_check`: `card=required`, `actions=deterministic`
- `transactions`: `card=required`, `actions=deterministic`
- all others: `card=optional`, `actions=optional`

## Deterministic Card Templates

Current deterministic templates:

- `add_bank_form_card`
  - Always shown for `add_bank` intent.
  - Uses `Input`, `Select`, and `Button` nodes.
- `denied_claim_summary_card`
  - Fallback for `claim_denied` when model card is missing.
- `claim_status_summary_card`
  - Fallback for `claim_status`.
- `balances_summary_card`
  - Fallback for `balance_check`.
- `transactions_summary_card`
  - Fallback for `transactions`.

## Deterministic Actions

Current deterministic action-chip sets:

- `add_bank`
  - `Connect bank instantly`
  - `Enter manually`
  - `Not now`
- `claim_denied`
  - with denied claims: appeal-focused actions
  - without denied claims: view/check-pending actions
- `claim_status`
  - `View all claims`
  - `I'm all set`
- `balance_check`
  - `View recent transactions`
  - `Check my claims`
  - `I'm all set`
- `transactions`
  - `View my balances`
  - conditional declined-transaction support action
  - `Thanks!`

## Fast-Path Routing

- Fast local reads are controlled by:
  - `VITE_AGENT_FAST_LOCAL_READS` (default true)
- Local fast-path intents:
  - `balance_check`, `transactions`, `claim_status`
- High-judgment/action intents stay in the LLM loop by default.

## Loop Safety

LLM loop guardrails:

- `MAX_ITERATIONS=4`
- Repeated identical tool-call detection:
  - stops loop if same signature repeats too many times

## Telemetry

Per completion event, runtime records into:

- `session.context.uiPolicyEvents[]`

Fields:

- `intent`
- `card_required`
- `card_emitted`
- `action_mode`
- `action_count`
- `template_id`
- `timestamp`

In development, events are also logged as:

- `[UI_POLICY] ...` in browser console.

## Add-New-Intent Checklist

When adding a new intent:

1. Decide policy:
   - required or optional card
   - deterministic or optional actions
2. Add deterministic template builder if card is required.
3. Add deterministic actions if required.
4. Ensure fallback path and model path both pass through `applyUiPolicy`.
5. Verify telemetry includes the new intent and template id.
6. Test:
   - model returns card
   - model returns text only
   - local fast-path (if enabled)

