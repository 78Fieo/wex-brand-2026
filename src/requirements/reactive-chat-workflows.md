# Reactive Chat Workflows — Implementation Spec

> **Scope**: Conversational flows triggered by system events, notifications, or user-initiated reactive tasks.  
> **Target Component**: `WexAIComposer.jsx` (Adaptive Flow / V5.1)  
> **Last Updated**: January 2026

---

## Overview

The **Adaptive Flow** prototype positions the chat interface as the primary interaction surface. While proactive tasks (file claim, check balance) are well-covered, this spec defines **reactive workflows** — tasks triggered by notifications, eligibility changes, or external events.

Each workflow is designed as a **multi-turn conversation** with:
- Clear entry points (chips, notifications, free-text triggers)
- Progressive disclosure (collect info step-by-step)
- Inline actions (no page navigation required)
- Explicit success states with next-best-actions

---

## Workflow Index

| ID | Workflow | Trigger |
|----|----------|---------|
| RX-01 | [Claim Denied → Appeal/Resubmit](#rx-01-claim-denied) | Claim status change |
| RX-02 | [Add Bank Account](#rx-02-add-bank-account) | Reimbursement pending / profile incomplete |
| RX-03 | [Debit Card Activation](#rx-03-debit-card-activation) | Card shipped / first login |
| RX-04 | [Card Declined](#rx-04-card-declined) | Transaction declined event |
| RX-05 | [COBRA Enrollment](#rx-05-cobra-enrollment) | Employment termination event |
| RX-06 | [COBRA Payment](#rx-06-cobra-payment) | Bill due / payment reminder |
| RX-07 | [Dependent Verification](#rx-07-dependent-verification) | Verification deadline approaching |
| RX-08 | [Life Event Update](#rx-08-life-event-update) | User-reported or detected life change |
| RX-09 | [Missing Documentation](#rx-09-missing-documentation) | Claim requires additional docs |
| RX-10 | [FSA Deadline Warning](#rx-10-fsa-deadline-warning) | Funds expiring soon |

---

## RX-01: Claim Denied

### Trigger
- Claim status changes to `DENIED`
- User searches: "my claim was denied", "appeal", "reconsider", "denied claim"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I see claim #9471 ($340.00 - Dental Excellence) was denied.                │
│  Reason: 'Documentation insufficient'                                       │
│                                                                             │
│  📊 73% of similar denials are reversed when users upload an itemized       │
│  statement instead of just a receipt.                                       │
│                                                                             │
│  Want me to help you appeal?"                                               │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Upload itemized statement ]  [ Request from provider ]                    │
│ [ Start appeal ]  [ View denial details ]                                   │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2A: User clicks "Upload itemized statement"                            │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Great — upload the itemized statement and I'll attach it to claim #9471.   │
│  Make sure it shows:                                                        │
│  • Provider name and address                                                │
│  • Date of service                                                          │
│  • Itemized charges (not just a total)                                      │
│  • Patient name"                                                            │
│                                                                             │
│ [📎 Upload document]                                                        │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ What counts as itemized? ]  [ I don't have this ]                         │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2B: User clicks "Request from provider"                                │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I can help you request the right document from Dental Excellence.          │
│  Here's a draft email you can send:                                         │
│                                                                             │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │ Subject: Request for Itemized Statement - [Date of Service]           │ │
│  │                                                                        │ │
│  │ Hi,                                                                    │ │
│  │ I'm requesting an itemized statement for my visit on [DATE] for       │ │
│  │ insurance reimbursement. Please include procedure codes, individual   │ │
│  │ charges, and provider NPI if possible.                                │ │
│  │                                                                        │ │
│  │ Patient: Sarah Jenkins                                                │ │
│  │ DOB: [on file]                                                        │ │
│  │                                                                        │ │
│  │ Thank you!                                                            │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Copy to clipboard ]  [ Email this to me ]  [ I already have the doc ]     │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Success (after upload)                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "✅ Document received! I've submitted it for reconsideration.               │
│                                                                             │
│  Claim #9471 — Status: Reconsideration in progress                          │
│  Expected decision: 3-5 business days                                       │
│                                                                             │
│  I'll notify you when there's an update."                                   │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Notify me when resolved ]  [ View all pending claims ]  [ Done ]          │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Data Model
```typescript
interface ClaimDeniedFlow {
  claimId: string;
  claimAmount: number;
  provider: string;
  denialReason: string;
  denialCode: string;
  reversalProbability: number; // ML-derived
  suggestedDocument: 'itemized_statement' | 'eob' | 'lmn' | 'receipt';
  providerContact?: {
    email?: string;
    phone?: string;
    fax?: string;
  };
}
```

### Intent Detection Keywords
```
"denied", "appeal", "reconsider", "rejected", "not approved", 
"claim denied", "why was my claim", "dispute claim"
```

---

## RX-02: Add Bank Account

### Trigger
- Reimbursement approved but no bank on file
- Profile completion prompt
- User searches: "direct deposit", "add bank", "reimbursement method"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "You have a $340.00 reimbursement ready, but no bank account on file.       │
│  Want to add one now for direct deposit? It's faster than waiting for       │
│  a check."                                                                  │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Connect bank instantly ]  [ Enter manually ]                              │
│ [ Mail me a check instead ]                                                 │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2A: User clicks "Connect bank instantly" (Plaid flow)                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I'll open a secure connection to verify your bank. This uses Plaid —       │
│  your login credentials are never stored by WEX.                            │
│                                                                             │
│  [🔐 Connect with Plaid]                                                    │
│                                                                             │
│  This typically takes 30 seconds."                                          │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ What is Plaid? ]  [ Enter manually instead ]                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2B: User clicks "Enter manually"                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "No problem. I'll need:                                                     │
│  • Routing number (9 digits)                                                │
│  • Account number                                                           │
│  • Account type (checking or savings)                                       │
│                                                                             │
│  You can find these at the bottom of a check or in your bank's app."        │
│                                                                             │
│ [Form: Routing # / Account # / Type dropdown]                               │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Where do I find this? ]  [ Use instant connect instead ]                  │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Confirmation                                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Got it! I'm adding:                                                        │
│                                                                             │
│  🏦 Chase Bank ••••4821 (Checking)                                          │
│                                                                             │
│  Should I make this your default for all future reimbursements?"            │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Yes, set as default ]  [ No, just this time ]  [ Edit details ]           │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 4: Success                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "✅ Bank account added and set as default!                                  │
│                                                                             │
│  Your $340.00 reimbursement will be deposited in 1-2 business days.         │
│  I'll send you a notification when it posts."                               │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ View pending reimbursements ]  [ Done ]                                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Data Model
```typescript
interface AddBankFlow {
  pendingReimbursement?: { amount: number; claimId: string };
  connectionMethod: 'plaid' | 'manual' | 'skip';
  bankDetails?: {
    routingNumber: string;
    accountNumber: string; // masked after entry
    accountType: 'checking' | 'savings';
    bankName: string; // auto-detected from routing
  };
  setAsDefault: boolean;
  verificationStatus: 'instant' | 'micro_deposits_pending' | 'verified';
}
```

### Intent Detection Keywords
```
"direct deposit", "add bank", "bank account", "reimbursement method",
"ach", "routing number", "how do i get paid", "set up deposit"
```

---

## RX-03: Debit Card Activation

### Trigger
- Card shipped notification
- First login after card mailed
- User searches: "activate card", "new card", "card activation"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I see your new benefits debit card was mailed on Dec 28.                   │
│  Is the card with you? I can activate it in about 30 seconds."              │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Yes, activate now ]  [ I haven't received it ]                            │
│ [ Where was it sent? ]                                                      │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2: Activation (user clicks "Yes, activate now")                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Perfect. To activate, I need:                                              │
│                                                                             │
│  1. Last 4 digits of the card                                               │
│  2. ZIP code on file (for verification)                                     │
│                                                                             │
│ [Form: Last 4 digits / ZIP code]                                            │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ What ZIP is on file? ]                                                    │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Success                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "✅ Your card ending in 4821 is now active!                                 │
│                                                                             │
│  💡 Tip: Try a small purchase (like a $0 authorization at a pharmacy)       │
│  to make sure it's working before you need it for a bigger expense.         │
│                                                                             │
│  Your card works at:                                                        │
│  • Pharmacies (CVS, Walgreens, etc.)                                        │
│  • Doctor's offices and hospitals                                           │
│  • Vision and dental providers                                              │
│  • Online FSA/HSA stores"                                                   │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Set a PIN ]  [ Add to Apple/Google Wallet ]                               │
│ [ What's covered? ]  [ Done ]                                               │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2B: Card not received                                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Your card was mailed to:                                                   │
│  123 Main St, Apt 4B, Boston MA 02101                                       │
│                                                                             │
│  It typically arrives 5-7 business days after mailing (by Jan 6).           │
│                                                                             │
│  If it doesn't arrive by then, I can request a replacement."                │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Request replacement now ]  [ Update my address ]                          │
│ [ Remind me on Jan 6 ]                                                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Intent Detection Keywords
```
"activate", "activate card", "new card", "card activation",
"set up card", "benefits card", "debit card"
```

---

## RX-04: Card Declined

### Trigger
- Real-time decline notification
- User searches: "card declined", "card didn't work", "transaction failed"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Sorry to hear that. Let me help figure out why.                            │
│                                                                             │
│  Where did the decline happen, and which account were you using?"           │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Pharmacy/drugstore ]  [ Doctor/hospital ]  [ Online purchase ]            │
│ [ Grocery store ]  [ Other ]                                                │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2: Diagnosis (user clicks "Pharmacy/drugstore")                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I found a declined transaction:                                            │
│                                                                             │
│  🚫 CVS Pharmacy — $127.50 — Today 2:34 PM                                  │
│  Decline reason: Insufficient funds (FSA)                                   │
│                                                                             │
│  Your FSA balance is $89.00, which is less than the purchase.               │
│                                                                             │
│  Options:                                                                   │
│  • Split the purchase: Pay $89 with FSA, rest with personal card            │
│  • Use your HSA instead: $4,847 available                                   │
│  • Check if the item is eligible for HSA/FSA"                               │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Try HSA instead ]  [ How do I split payment? ]                            │
│ [ Check item eligibility ]  [ This wasn't me (fraud) ]                      │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2B: Decline reason = Not eligible                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I found a declined transaction:                                            │
│                                                                             │
│  🚫 Target — $67.23 — Today 3:15 PM                                         │
│  Decline reason: Transaction not eligible                                   │
│                                                                             │
│  Grocery stores often mix eligible and ineligible items. The card           │
│  can only auto-approve at merchants coded as medical/pharmacy.              │
│                                                                             │
│  You can still get reimbursed if eligible items were in the purchase —      │
│  just file a claim with the receipt."                                       │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ File a claim for this ]  [ What's eligible at grocery stores? ]           │
│ [ This wasn't me (fraud) ]                                                  │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Fraud flow                                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I'll flag this as potential fraud and temporarily lock your card.          │
│                                                                             │
│  ⚠️ Card ending in 4821 is now LOCKED                                       │
│                                                                             │
│  Next steps:                                                                │
│  1. I'll report this to our fraud team                                      │
│  2. You'll receive a new card in 5-7 business days                          │
│  3. Any pending legitimate transactions will still process                  │
│                                                                             │
│  Need to talk to someone? Call 1-866-451-3399 (24/7)."                      │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Unlock card (false alarm) ]  [ Request expedited replacement ]            │
│ [ View recent transactions ]                                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Intent Detection Keywords
```
"declined", "card declined", "didn't work", "transaction failed",
"card rejected", "couldn't pay", "card blocked", "fraud"
```

---

## RX-05: COBRA Enrollment

### Trigger
- Employment termination event from employer feed
- User searches: "COBRA", "continue coverage", "lost job", "left employer"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "I can help you continue your health coverage through COBRA.                │
│                                                                             │
│  First, what was the qualifying event?                                      │
│  • Job change / layoff                                                      │
│  • Reduced hours                                                            │
│  • Divorce / legal separation                                               │
│  • Dependent aging out"                                                     │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Job change / layoff ]  [ Reduced hours ]                                  │
│ [ Divorce ]  [ Dependent aging out ]  [ Other ]                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2: Event details                                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Got it. When did this happen (or when will it happen)?                     │
│                                                                             │
│  📅 [Date picker]                                                           │
│                                                                             │
│  This helps me calculate your enrollment deadline — you typically have      │
│  60 days from the event to elect COBRA."                                    │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ What if I miss the deadline? ]                                            │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Coverage selection                                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Based on your previous coverage, here are your COBRA options:              │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ Medical (Blue Cross PPO)              $847.00/month                 │   │
│  │ Dental (Delta Dental)                 $62.00/month                  │   │
│  │ Vision (VSP)                          $18.00/month                  │   │
│  │ ───────────────────────────────────────────────────────────────     │   │
│  │ TOTAL if all selected:                $927.00/month                 │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  You can choose all, some, or none. Coverage is retroactive to your         │
│  termination date."                                                         │
│                                                                             │
│ [Checkboxes for each plan]                                                  │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Select all ]  [ Why is it so expensive? ]                                 │
│ [ Explore alternatives (Marketplace) ]                                      │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 4: Success                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "✅ COBRA enrollment submitted!                                             │
│                                                                             │
│  Coverage: Medical + Dental                                                 │
│  Effective date: January 1, 2026 (retroactive)                              │
│  Monthly premium: $909.00                                                   │
│  First payment due: January 15, 2026                                        │
│                                                                             │
│  ⚠️ Your first payment must be received by Jan 15 to avoid a coverage gap.  │
│  Want me to set up autopay?"                                                │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Set up autopay ]  [ Pay now ]  [ Remind me before deadline ]              │
│ [ Download confirmation ]                                                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Intent Detection Keywords
```
"cobra", "continue coverage", "lost job", "left employer",
"health insurance after", "termination", "keep my insurance"
```

---

## RX-06: COBRA Payment

### Trigger
- Payment due reminder
- User searches: "COBRA payment", "pay my COBRA", "COBRA bill"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Your COBRA payment is due soon:                                            │
│                                                                             │
│  📅 Due date: January 15, 2026                                              │
│  💵 Amount: $909.00 (Medical + Dental)                                      │
│  ⏰ Days remaining: 6                                                       │
│                                                                             │
│  Missing this deadline could cause a gap in your coverage."                 │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Pay now ]  [ Set up autopay ]  [ View invoice ]                           │
│ [ I already paid ]                                                          │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2: Payment method                                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "How would you like to pay?                                                 │
│                                                                             │
│  • Bank account (ACH) — No fee, posts in 1-2 days                           │
│  • Debit card — No fee, posts immediately                                   │
│  • Credit card — 2.5% fee ($22.73), posts immediately"                      │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Bank account ]  [ Debit card ]  [ Credit card ]                           │
│ [ Add new payment method ]                                                  │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Confirmation                                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Ready to submit:                                                           │
│                                                                             │
│  Amount: $909.00                                                            │
│  From: Chase Bank ••••4821                                                  │
│  For: January 2026 COBRA premium                                            │
│                                                                             │
│  [Confirm payment]"                                                         │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Confirm payment ]  [ Change amount ]  [ Change method ]                   │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 4: Success                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "✅ Payment submitted!                                                      │
│                                                                             │
│  Confirmation #: COB-2026-01-9847                                           │
│  Amount: $909.00                                                            │
│  Expected posting: January 11, 2026                                         │
│                                                                             │
│  Your coverage remains active. Next payment due: February 15, 2026.         │
│                                                                             │
│  Want to set up autopay so you never miss a deadline?"                      │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Set up autopay ]  [ Download receipt ]  [ Done ]                          │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## RX-07: Dependent Verification

### Trigger
- Verification deadline notification
- User searches: "verify dependent", "dependent documents", "proof of dependent"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Your employer requires verification for dependents on your plan.           │
│                                                                             │
│  ⚠️ Action needed for:                                                      │
│  • Emma Jenkins (Spouse) — Due: January 31, 2026                            │
│  • Jake Jenkins (Child) — Due: January 31, 2026                             │
│                                                                             │
│  If not verified by the deadline, they may be removed from coverage."       │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Upload documents ]  [ What documents do I need? ]                         │
│ [ Request extension ]                                                       │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2: Document requirements                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Here's what's accepted for each dependent:                                 │
│                                                                             │
│  👩 Emma Jenkins (Spouse):                                                  │
│  • Marriage certificate, OR                                                 │
│  • First page of most recent tax return showing filing status               │
│                                                                             │
│  👦 Jake Jenkins (Child):                                                   │
│  • Birth certificate, OR                                                    │
│  • Adoption papers, OR                                                      │
│  • Court custody order                                                      │
│                                                                             │
│  Documents should show full names and relationship clearly."                │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Upload for Emma ]  [ Upload for Jake ]  [ Upload for both ]               │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Upload                                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Upload verification for Emma Jenkins (Spouse):                             │
│                                                                             │
│  [📎 Upload document]                                                       │
│                                                                             │
│  Accepted formats: PDF, JPG, PNG (max 10MB)                                 │
│  Make sure the document is legible and shows both names."                   │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ I don't have this document ]  [ Skip to Jake ]                            │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 4: Success                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "✅ Documents received for both dependents!                                 │
│                                                                             │
│  Emma Jenkins — Status: Under review (1-3 business days)                    │
│  Jake Jenkins — Status: Under review (1-3 business days)                    │
│                                                                             │
│  I'll notify you when verification is complete. Their coverage              │
│  remains active during review."                                             │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Notify me when complete ]  [ View verification status ]  [ Done ]         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## RX-08: Life Event Update

### Trigger  
- User reports life change
- User searches: "life event", "got married", "had a baby", "moved"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Life events can change your benefits. What happened?                       │
│                                                                             │
│  • 👶 Had a baby / adopting                                                 │
│  • 💍 Got married / domestic partnership                                    │
│  • 💔 Divorced / separated                                                  │
│  • 🏠 Moved to a new address                                                │
│  • 👨‍👩‍👧 Adding or removing a dependent                                       │
│  • 💼 Spouse lost/gained job coverage"                                      │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Had a baby ]  [ Got married ]  [ Divorced ]                               │
│ [ Moved ]  [ Dependent change ]  [ Spouse coverage change ]                 │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2A: Baby flow                                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Congratulations! 🎉 Adding a new child to your benefits is time-sensitive. │
│                                                                             │
│  When was the birth/adoption date?                                          │
│  📅 [Date picker]                                                           │
│                                                                             │
│  You have 30 days from this date to make changes without waiting for        │
│  open enrollment."                                                          │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ What changes can I make? ]  [ What documents do I need? ]                 │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 3: Actions available                                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Based on your event, here's what you can do:                               │
│                                                                             │
│  ✅ Add baby to medical, dental, and vision (recommended)                   │
│  ✅ Increase FSA contribution for the year                                  │
│  ✅ Add baby as HSA beneficiary                                             │
│  ✅ Update dependent care FSA election                                      │
│                                                                             │
│  Deadline: February 15, 2026 (30 days from event)                           │
│                                                                             │
│  Want me to start the enrollment changes?"                                  │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Yes, add to all plans ]  [ Let me choose which plans ]                    │
│ [ Estimate cost impact first ]                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## RX-09: Missing Documentation

### Trigger
- Claim status = "Needs Receipt" or "Documentation Required"
- User searches: "upload receipt", "missing receipt", "claim needs docs"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "You have 1 transaction that needs documentation:                           │
│                                                                             │
│  📋 Dental Excellence — $340.00 — Dec 28                                    │
│  Status: Needs receipt                                                      │
│  Due: January 28, 2026                                                      │
│                                                                             │
│  If not submitted by the deadline, you may need to repay from your          │
│  personal funds."                                                           │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Upload receipt ]  [ Request from provider ]                               │
│ [ This wasn't eligible ]  [ I need more time ]                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

*(Full flow similar to RX-01 claim denied documentation)*

---

## RX-10: FSA Deadline Warning

### Trigger
- FSA balance > $0 within 30/60/90 days of deadline
- User searches: "FSA deadline", "use it or lose it", "FSA expires"

### Conversation Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 1: Entry                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "⏰ Your Health FSA has $1,200.00 that expires December 31.                 │
│  That's 22 days away!                                                       │
│                                                                             │
│  If you don't spend or file claims for this amount, you'll lose it.         │
│                                                                             │
│  Want help planning how to use it?"                                         │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Show spending ideas ]  [ What's eligible? ]                               │
│ [ File a claim ]  [ Schedule a reminder ]                                   │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ TURN 2: Spending suggestions                                                │
├─────────────────────────────────────────────────────────────────────────────┤
│ ASSISTANT:                                                                  │
│ "Here are smart ways to use your $1,200:                                    │
│                                                                             │
│  💊 STOCK UP (eligible OTC items):                                          │
│  • First aid supplies, bandages, thermometers                               │
│  • Pain relievers, allergy meds, cold medicine                              │
│  • Sunscreen (SPF 15+), reading glasses                                     │
│                                                                             │
│  🏥 SCHEDULE APPOINTMENTS:                                                  │
│  • Eye exam + new glasses/contacts                                          │
│  • Dental cleaning or work                                                  │
│  • Physical therapy sessions                                                │
│                                                                             │
│  📝 DON'T FORGET PAST EXPENSES:                                             │
│  • Any 2026 medical expenses you paid out of pocket                         │
│  • Mileage to medical appointments (67¢/mile)"                              │
│                                                                             │
│ ACTIONS:                                                                    │
│ [ Shop FSA Store ]  [ Find in-network providers ]                           │
│ [ File a claim for past expense ]  [ Calculate my mileage ]                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Implementation Notes

### Intent Detection Updates for `WexAIComposer.jsx`

Add these patterns to `detectIntent()`:

```javascript
function detectIntent(text) {
  const t = text.toLowerCase();

  // RX-01: Claim Denied
  if (t.match(/denied|appeal|reconsider|rejected|not approved|dispute claim/)) return "claim_denied";
  
  // RX-02: Add Bank
  if (t.match(/direct deposit|add bank|bank account|reimbursement method|routing number/)) return "add_bank";
  
  // RX-03: Card Activation
  if (t.match(/activate.*(card|debit)|card.*activ|new.*card.*ready/)) return "card_activate";
  
  // RX-04: Card Declined
  if (t.match(/declined|didn.t work|transaction failed|card rejected|couldn.t pay/)) return "card_declined";
  
  // RX-05: COBRA Enroll
  if (t.match(/cobra.*(enroll|sign up|start)|continue.*coverage|lost.*job.*insurance/)) return "cobra_enroll";
  
  // RX-06: COBRA Payment
  if (t.match(/cobra.*(pay|bill|premium)|pay.*cobra/)) return "cobra_payment";
  
  // RX-07: Dependent Verification
  if (t.match(/verify.*dependent|dependent.*verif|proof.*dependent|dependent.*document/)) return "dependent_verify";
  
  // RX-08: Life Event
  if (t.match(/life.*event|got married|had a baby|divorced|moved|new address/)) return "life_event";
  
  // RX-09: Missing Docs
  if (t.match(/upload.*receipt|missing.*receipt|needs.*receipt|claim.*needs.*doc/)) return "missing_docs";
  
  // RX-10: FSA Deadline
  if (t.match(/fsa.*(deadline|expir|lose)|use.*or.*lose|spend.*fsa/)) return "fsa_deadline";

  // ... existing intents ...
}
```

### Suggested Chip Updates

Replace or augment the existing chips array:

```javascript
const chips = useMemo(() => [
  // Proactive (existing)
  "File my dental claim",
  "How much FSA do I have left?",
  "Show recent transactions",
  
  // Reactive (new)
  "My claim was denied",
  "Activate my debit card", 
  "My card was declined",
  "Add bank for direct deposit",
  "Verify my dependent",
  "Report a life event",
], []);
```

### State Machine Approach

For multi-turn flows, consider a state machine pattern:

```javascript
const [flowState, setFlowState] = useState({
  activeFlow: null, // 'claim_denied' | 'add_bank' | etc.
  step: 0,
  data: {},
});

// Each flow has defined steps
const FLOW_STEPS = {
  claim_denied: ['identify_claim', 'show_options', 'upload_doc', 'success'],
  add_bank: ['entry', 'method_select', 'details', 'confirm', 'success'],
  // ...
};
```

---

## Success Metrics

| Workflow | Target Completion Rate | Avg. Turns to Complete |
|----------|----------------------|------------------------|
| Claim Denied | 60% (upload docs) | 3 turns |
| Add Bank | 80% | 3 turns |
| Card Activation | 95% | 2 turns |
| Card Declined | 70% (resolved) | 2-3 turns |
| COBRA Enroll | 50% | 4 turns |
| COBRA Payment | 90% | 3 turns |
| Dependent Verify | 75% | 3 turns |
| Life Event | 65% | 4 turns |
| Missing Docs | 70% | 2 turns |
| FSA Deadline | 40% (take action) | 2 turns |

---

## Next Steps

1. **Phase 1**: Implement intent detection + single-turn replies for all 10 workflows
2. **Phase 2**: Add multi-turn state machine for top 3 (Claim Denied, Card Declined, Add Bank)
3. **Phase 3**: Connect to mock data/API stubs for realistic flow testing
4. **Phase 4**: Add notification triggers that auto-surface these flows

---

*Document maintained by WEX Design System Team*
