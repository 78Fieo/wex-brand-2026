# WEX Assistant Tool — Project Brief

## 1) What This Is

The WEX Assistant Tool is a conversational product experience that helps users complete benefits tasks (claims, appeals, balances, card issues, reimbursement setup) inside a single fullscreen assistant surface.

It is designed to feel like:

- a helpful human assistant for complex guidance
- a task engine for high-confidence actions
- a UI-driven workflow when forms and structured decisions are needed

## 2) Product Vision

Deliver an assistant that is:

- **fast** enough to feel responsive in day-to-day use
- **smart** enough to handle nuanced follow-up questions
- **reliable** enough to complete high-intent tasks without UI or logic drift
- **consistent** in how key workflows are presented

The target experience is "agent-native": conversational by default, action-oriented when needed, and able to move from text to structured UI seamlessly.

## 3) User Problems We Are Solving

Users currently struggle with:

- uncertainty about claim status and next steps
- confusion during denied-claim appeals
- friction in setup tasks like adding bank accounts
- fragmented benefits information spread across multiple views

The assistant reduces cognitive load by:

- answering questions in plain language
- pulling relevant account/claim data on demand
- surfacing structured cards/forms for critical actions
- providing immediate next-step options

## 4) Experience Principles

### A) Clarity Over Cleverness

The assistant should prioritize clear, actionable guidance over verbose explanations.

### B) Progressive Structure

Start conversational, then introduce structured UI where it improves completion.

### C) Consistency In Key Flows

High-value intents should render predictably (same pattern each time).

### D) Speed With Trust

Optimize for low-latency interaction while maintaining answer quality and stable behavior.

### E) Human-Controlled Automation

The assistant can suggest and prepare actions, but the user remains in control of decisions.

## 5) Core Jobs-To-Be-Done

1. Check whether claims are denied/pending/approved and what to do next.
2. Appeal denied claims with clear document guidance.
3. Add or update reimbursement bank account information.
4. Understand account balances and spending status.
5. Resolve card/transaction concerns quickly.

## 6) Interaction Model

The assistant supports three response modes:

1. **Text guidance**
- For explanation, clarification, or low-structure discussion.

2. **UI card summary**
- For structured data snapshots (claims, balances, recent activity).

3. **UI form/action card**
- For task completion (example: add bank account).

The intended behavior is hybrid:

- model-generated flexibility for open-ended turns
- deterministic UI patterns for key workflows

## 7) Deterministic UX Policy (Product-Level)

To reduce unpredictability in high-value flows, selected intents are policy-controlled:

- `add_bank` -> always show form card
- `claim_denied` -> always show claim summary/next-step card
- `claim_status` -> always show claim status card
- `balance_check` -> always show balances card
- `transactions` -> always show transaction summary card

This policy ensures core flows do not randomly degrade to text-only.

## 8) Current State (Snapshot)

What is working:

- noticeably faster response experience
- improved loop safety during tool use
- deterministic UI for major user intents

What is still being refined:

- handling ambiguous follow-up prompts while preserving deterministic UX
- ensuring richer card/action quality across all non-core intents
- improving consistency between "smart" conversational behavior and structured task UI

## 9) Success Metrics

### UX/Behavior

- Card render rate for policy intents (target: ~100%)
- Action-chip consistency for policy intents
- Reduction in "text-only when card expected" incidents

### Task Outcomes

- Time to complete high-intent tasks (appeal, add bank)
- Step completion rate per workflow
- User drop-off rate during multi-turn tasks

### Quality/Trust

- Follow-up comprehension quality ("assistant understands context")
- Repeated/looping response frequency
- User-reported confidence in assistant guidance

## 10) Risks & Tradeoffs

### Tradeoff: Speed vs Richness

Faster model/routing can reduce quality and structure reliability.  
Mitigation: deterministic UI policy for critical intents.

### Tradeoff: Flexibility vs Consistency

Full model freedom creates delightful moments but can feel inconsistent.  
Mitigation: hybrid model (deterministic core + flexible edge cases).

### Risk: Intent Misclassification

If intent detection is wrong, users may see mismatched card patterns.  
Mitigation: policy telemetry + iterative prompt/routing tuning.

## 11) Product Roadmap (Suggested)

### Phase A (Complete)

- fast-path reliability and loop guardrails
- deterministic cards for top intents

### Phase B (In Progress)

- deterministic action-chip policy for top intents
- improved consistency for follow-up turns in same task thread

### Phase C (Next)

- expand deterministic UX to additional high-frequency intents
- intent carryover/state model for contextual follow-ups
- product analytics dashboard for policy compliance and task conversion

## 12) Design Implications

Design should treat the assistant as both:

- a chat surface (narrative, tone, reassurance)
- and a workflow surface (stateful cards/forms with clear next actions)

Design priorities:

- strong visual distinction between "info cards" and "action cards"
- compact, reusable card templates for common jobs
- clear call-to-action hierarchy in chips/buttons
- graceful fallback states when model output is low-confidence

## 13) Summary

The WEX Assistant Tool is moving toward a stable hybrid model:

- conversational intelligence for nuanced guidance
- deterministic UI for mission-critical flows

This gives users the best of both:

- speed + consistency for common tasks
- flexible assistant behavior when conversation needs it
