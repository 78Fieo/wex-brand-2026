import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, AlertTriangle, Search, CheckCircle2, 
  ArrowRight, Sparkles, DollarSign, ShieldAlert,
  ChevronRight, ArrowLeft, Zap, Clock, Upload,
  Building, Shield, Wallet, FileText, Mail, Copy, 
  Check, RefreshCw, X, ChevronDown, Smartphone, Lock, 
  AlertCircle, Ban, Eye, EyeOff, Image, File, Calendar,
  Heart, Users, Receipt, Timer, ShoppingCart, MapPin, Send
} from 'lucide-react';
import wexLogo from '../../assets/wex_logo_white.svg';
import wexLogoRed from '../../assets/wex_logo_red.svg';

/** Theme for light (homepage overlay) vs dark (standalone explorations) */
const TimelineThemeContext = React.createContext('dark');

/**
 * ConceptTimeline - Interactive Multi-Workflow Timeline
 * All 10 reactive workflows from the requirements doc (RX-01 through RX-10)
 * Props: theme ('dark'|'light'), initialWorkflow (id), onClose (fn), embedded (bool)
 */

// =============================================================================
// WORKFLOW DEFINITIONS
// =============================================================================

const WORKFLOWS = {
  card_declined: {
    id: 'card_declined',
    label: 'Card Declined',
    code: 'RX-04',
    description: 'Help diagnose why your card was declined',
    icon: Ban,
    color: '#DC2626',
    initialMessage: "My card was declined",
  },
  card_activation: {
    id: 'card_activation', 
    label: 'Activate Card',
    code: 'RX-03',
    description: 'Activate your new benefits debit card',
    icon: CreditCard,
    color: '#059669',
    initialMessage: "I need to activate my card",
  },
  add_bank: {
    id: 'add_bank',
    label: 'Add Bank Account',
    code: 'RX-02', 
    description: 'Set up direct deposit for reimbursements',
    icon: Building,
    color: '#1C6EFF',
    initialMessage: "I want to add my bank account",
  },
  claim_denied: {
    id: 'claim_denied',
    label: 'Claim Denied',
    code: 'RX-01',
    description: 'Get your denied claim paid',
    icon: FileText,
    color: '#F59E0B',
    initialMessage: "My claim was denied",
  },
  cobra_enroll: {
    id: 'cobra_enroll',
    label: 'COBRA Enrollment',
    code: 'RX-05',
    description: 'Continue health coverage after job change',
    icon: Shield,
    color: '#7C3AED',
    initialMessage: "I need to enroll in COBRA",
  },
  cobra_payment: {
    id: 'cobra_payment',
    label: 'COBRA Payment',
    code: 'RX-06',
    description: 'Pay your COBRA premium',
    icon: DollarSign,
    color: '#0891B2',
    initialMessage: "I need to pay my COBRA bill",
  },
  dependent_verify: {
    id: 'dependent_verify',
    label: 'Verify Dependent',
    code: 'RX-07',
    description: 'Submit documents to verify dependents',
    icon: Users,
    color: '#EA580C',
    initialMessage: "I need to verify my dependent",
  },
  life_event: {
    id: 'life_event',
    label: 'Life Event',
    code: 'RX-08',
    description: 'Report a qualifying life event',
    icon: Heart,
    color: '#DB2777',
    initialMessage: "I had a life event",
  },
  missing_docs: {
    id: 'missing_docs',
    label: 'Missing Receipt',
    code: 'RX-09',
    description: 'Send your receipt for a purchase',
    icon: Receipt,
    color: '#65A30D',
    initialMessage: "I need to upload a receipt",
  },
  fsa_deadline: {
    id: 'fsa_deadline',
    label: 'FSA Deadline',
    code: 'RX-10',
    description: 'Use your expiring FSA funds',
    icon: Timer,
    color: '#E11D48',
    initialMessage: "My FSA is expiring",
  },
  approve_eob: {
    id: 'approve_eob',
    label: 'Approve document',
    code: 'RX-11',
    description: 'Say yes to the document we attached to your claim',
    icon: CheckCircle2,
    color: '#059669',
    initialMessage: "Approve the document for my claim",
  },
};

// =============================================================================
// FLOW STATE MACHINES
// Each workflow defines its conversation states and transitions
// =============================================================================

const FLOW_STATES = {
  // -------------------------------------------------------------------------
  // RX-04: Card Declined
  // -------------------------------------------------------------------------
  card_declined: {
    entry: {
      status: 'searching',
      text: "Sorry to hear that. Let me help figure out why.\n\nWhere did the decline happen?",
      actions: [
        { id: 'pharmacy', label: 'Pharmacy/drugstore', primary: true, next: 'diagnosis_insufficient' },
        { id: 'doctor', label: 'Doctor/hospital', next: 'diagnosis_insufficient' },
        { id: 'grocery', label: 'Grocery store', next: 'diagnosis_ineligible' },
        { id: 'online', label: 'Online purchase', next: 'diagnosis_insufficient' },
      ],
    },
    diagnosis_insufficient: {
      status: 'found',
      text: null, // Will use card component
      card: {
        type: 'decline',
        merchant: 'CVS Pharmacy',
        amount: '$127.50',
        time: 'Today 2:34 PM',
        reason: 'Insufficient funds (FSA)',
        accountType: 'FSA',
        balance: '$89.00',
      },
      followUp: "Your FSA balance is $89.00, which is less than the $127.50 purchase.\n\nOptions:\n• Split the purchase: Pay $89 with FSA, rest with personal card\n• Use your HSA instead: $4,847 available",
      actions: [
        { id: 'use_hsa', label: 'Try HSA instead', icon: Wallet, primary: true, next: 'resolution_hsa' },
        { id: 'split', label: 'How do I split payment?', icon: CreditCard, next: 'split_explanation' },
        { id: 'fraud', label: "This wasn't me (fraud)", icon: ShieldAlert, next: 'fraud_flow' },
      ],
    },
    diagnosis_ineligible: {
      status: 'found',
      text: null,
      card: {
        type: 'decline',
        merchant: 'Target',
        amount: '$67.23',
        time: 'Today 3:15 PM',
        reason: 'Transaction not eligible',
        accountType: 'FSA',
        balance: '$1,200.00',
      },
      followUp: "Grocery stores often mix eligible and ineligible items. The card can only auto-approve at merchants coded as medical/pharmacy.\n\nYou can still get reimbursed if eligible items were in the purchase — just file a claim with the receipt.",
      actions: [
        { id: 'file_claim', label: 'File a claim for this', icon: FileText, primary: true, next: 'file_claim_prompt' },
        { id: 'eligible', label: "What's eligible at grocery stores?", next: 'eligibility_info' },
        { id: 'fraud', label: "This wasn't me (fraud)", icon: ShieldAlert, next: 'fraud_flow' },
      ],
    },
    resolution_hsa: {
      status: 'resolved',
      text: "✅ I've updated your default payment account to HSA for pharmacy purchases.\n\nYour HSA has $4,847 available — more than enough for the $127.50 purchase.\n\n💡 Tip: Go back to CVS and try swiping again. It should work now!",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
        { id: 'view_accounts', label: 'View all my accounts', next: 'complete' },
      ],
    },
    split_explanation: {
      status: 'resolved',
      text: "To split the payment at checkout:\n\n1. Ask the cashier to charge $89.00 to your benefits card\n2. Pay the remaining $38.50 with your personal card or cash\n\nMost pharmacies can easily split transactions. Just let them know the exact amount for each card.",
      actions: [
        { id: 'try_again', label: 'Got it, I\'ll try again', primary: true, next: 'complete' },
        { id: 'use_hsa', label: 'Actually, use HSA instead', next: 'resolution_hsa' },
      ],
    },
    fraud_flow: {
      status: 'error',
      text: "I'll flag this as potential fraud and temporarily lock your card.\n\n⚠️ Card ending in 4821 is now LOCKED\n\nNext steps:\n1. I'll report this to our fraud team\n2. You'll receive a new card in 5-7 business days\n3. Any pending legitimate transactions will still process\n\nNeed to talk to someone? Call 1-866-451-3399 (24/7).",
      actions: [
        { id: 'unlock', label: 'Unlock card (false alarm)', icon: Lock, next: 'unlock_card' },
        { id: 'expedite', label: 'Request expedited replacement', primary: true, next: 'complete' },
      ],
    },
    unlock_card: {
      status: 'resolved',
      text: "✅ Card unlocked! Your card ending in 4821 is active again.\n\nIf you're still having issues at checkout, try these tips:\n• Make sure you're using the correct PIN\n• Ensure the merchant accepts FSA/HSA cards\n• Check your balance before large purchases",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    file_claim_prompt: {
      status: 'resolved', 
      text: "I can help you get reimbursed for the covered items in your Target purchase (like first aid, pain relievers, sunscreen).\n\nYou'll need:\n• A receipt that shows those items\n• The date you bought them\n\nReady to upload your receipt?",
      actions: [
        { id: 'upload', label: 'Upload receipt', icon: Upload, primary: true, next: 'complete' },
        { id: 'later', label: 'I\'ll do this later', next: 'complete' },
      ],
    },
    eligibility_info: {
      status: 'resolved',
      text: "At grocery stores, these are usually covered:\n\n✅ First aid (bandages, antiseptic)\n✅ Pain relievers and allergy meds\n✅ Sunscreen SPF 15+\n✅ Reading glasses\n✅ Contact solution\n✅ Thermometers\n\n❌ Not covered: vitamins, cosmetics, regular groceries",
      actions: [
        { id: 'file_claim', label: 'Get reimbursed for covered items', primary: true, next: 'file_claim_prompt' },
        { id: 'done', label: 'Got it', next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-03: Card Activation
  // -------------------------------------------------------------------------
  card_activation: {
    entry: {
      status: 'searching',
      text: "I see your new benefits debit card was mailed on Dec 28.\n\nIs the card with you? I can activate it in about 30 seconds.",
      actions: [
        { id: 'yes', label: 'Yes, activate now', primary: true, next: 'enter_details' },
        { id: 'not_received', label: "I haven't received it", next: 'not_received' },
        { id: 'where_sent', label: 'Where was it sent?', next: 'address_check' },
      ],
    },
    enter_details: {
      status: 'found',
      text: "Perfect. To activate, I need the last 4 digits of your card and your ZIP code on file.",
      showForm: 'card_activation',
      formActions: [
        { id: 'zip_help', label: 'What ZIP is on file?', next: 'zip_info' },
      ],
    },
    zip_info: {
      status: 'found',
      text: "The ZIP code on file is: **02101** (Boston, MA)\n\nThis is the billing address we have for you. If this is incorrect, you can update your address after activation.",
      actions: [
        { id: 'continue', label: 'Continue activation', primary: true, next: 'success' },
        { id: 'wrong_zip', label: 'This ZIP is wrong', next: 'update_address' },
      ],
    },
    update_address: {
      status: 'found',
      text: "No problem! I can help you update your address.\n\nFor security, address changes require verification. Would you like to:\n• Update online (takes 1-2 business days)\n• Call to update immediately: 1-866-451-3399",
      actions: [
        { id: 'online', label: 'Update online', primary: true, next: 'success' },
        { id: 'call', label: 'I\'ll call', next: 'complete' },
      ],
    },
    not_received: {
      status: 'found',
      text: "Your card was mailed to:\n📍 123 Main St, Apt 4B, Boston MA 02101\n\nIt typically arrives 5-7 business days after mailing (expected by Jan 6).\n\nIf it doesn't arrive by then, I can request a replacement.",
      actions: [
        { id: 'replace', label: 'Request replacement now', primary: true, next: 'replacement_requested' },
        { id: 'update_address', label: 'Update my address', next: 'update_address' },
        { id: 'remind', label: 'Remind me on Jan 6', next: 'reminder_set' },
      ],
    },
    address_check: {
      status: 'found',
      text: "Your card was mailed to:\n\n📍 123 Main St, Apt 4B\n   Boston, MA 02101\n\nIs this address correct?",
      actions: [
        { id: 'correct', label: 'Yes, this is correct', primary: true, next: 'entry' },
        { id: 'wrong', label: 'No, this is wrong', next: 'update_address' },
      ],
    },
    replacement_requested: {
      status: 'resolved',
      text: "✅ Replacement card requested!\n\nYour new card will be mailed within 1-2 business days. The old card has been deactivated for security.\n\nExpected arrival: January 12-14, 2026",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    reminder_set: {
      status: 'resolved',
      text: "✅ Reminder set for January 6!\n\nI'll send you a notification to check if your card arrived. If it hasn't, we can request a replacement then.",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    success: {
      status: 'resolved',
      text: "✅ Your card ending in 4821 is now active!\n\n💡 Tip: Try a small purchase (like a $0 authorization at a pharmacy) to make sure it's working.\n\nYour card works at:\n• Pharmacies (CVS, Walgreens, etc.)\n• Doctor's offices and hospitals\n• Vision and dental providers\n• Online FSA/HSA stores",
      success: true,
      actions: [
        { id: 'pin', label: 'Set a PIN', icon: Lock, next: 'complete' },
        { id: 'wallet', label: 'Add to Apple/Google Wallet', icon: Smartphone, primary: true, next: 'complete' },
        { id: 'done', label: 'Done', next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-02: Add Bank Account
  // -------------------------------------------------------------------------
  add_bank: {
    entry: {
      status: 'searching',
      text: "You have a $340.00 reimbursement ready, but no bank account on file.\n\nWant to add one now for direct deposit? It's faster than waiting for a check.",
      actions: [
        { id: 'instant', label: 'Connect bank instantly', icon: Zap, primary: true, next: 'plaid_connect' },
        { id: 'manual', label: 'Enter manually', next: 'manual_entry' },
        { id: 'check', label: 'Mail me a check instead', next: 'check_option' },
      ],
    },
    plaid_connect: {
      status: 'found',
      text: "I'll open a secure connection to verify your bank. This uses Plaid — your login credentials are never stored by WEX.",
      showPlaidConnect: true,
      formActions: [
        { id: 'what_plaid', label: 'What is Plaid?', next: 'plaid_info' },
        { id: 'manual', label: 'Enter manually instead', next: 'manual_entry' },
      ],
    },
    plaid_info: {
      status: 'found',
      text: "Plaid is a secure service used by thousands of financial apps (Venmo, Robinhood, etc.) to connect to your bank.\n\n✅ Your credentials go directly to your bank\n✅ WEX never sees or stores your password\n✅ You can revoke access anytime\n\nIt's the fastest way to verify your account.",
      actions: [
        { id: 'connect', label: 'Connect with Plaid', icon: Lock, primary: true, next: 'bank_connected' },
        { id: 'manual', label: 'I\'d rather enter manually', next: 'manual_entry' },
      ],
    },
    manual_entry: {
      status: 'found',
      text: "No problem. Enter your bank details below. You can find these at the bottom of a check or in your bank's app.",
      showForm: 'bank_details',
      formActions: [
        { id: 'help', label: 'Where do I find this?', next: 'routing_help' },
        { id: 'plaid', label: 'Use instant connect instead', next: 'plaid_connect' },
      ],
    },
    routing_help: {
      status: 'found',
      text: "Here's where to find your bank details:\n\n**On a check:**\n• Routing number: first 9 digits at bottom left\n• Account number: middle set of numbers\n\n**In your bank app:**\n• Look for \"Account Details\" or \"Direct Deposit Info\"\n• Or search \"routing number\" in the app",
      actions: [
        { id: 'got_it', label: 'Got it, continue', primary: true, next: 'manual_entry' },
        { id: 'plaid', label: 'Just use instant connect', next: 'plaid_connect' },
      ],
    },
    bank_connected: {
      status: 'found',
      text: "Got it! I'm adding:\n\n🏦 Chase Bank ••••4821 (Checking)\n\nShould I make this your default for all future reimbursements?",
      actions: [
        { id: 'default', label: 'Yes, set as default', primary: true, next: 'success' },
        { id: 'once', label: 'No, just this time', next: 'success_once' },
        { id: 'edit', label: 'Edit details', next: 'manual_entry' },
      ],
    },
    bank_confirm: {
      status: 'found',
      text: "I found your bank:\n\n🏦 Chase Bank ••••4821 (Checking)\n\nShould I make this your default for all future reimbursements?",
      actions: [
        { id: 'default', label: 'Yes, set as default', primary: true, next: 'success' },
        { id: 'once', label: 'No, just this time', next: 'success_once' },
      ],
    },
    check_option: {
      status: 'found',
      text: "I can mail you a check instead. It typically takes 7-10 business days to arrive.\n\nWe'll send it to:\n📍 123 Main St, Apt 4B, Boston MA 02101\n\nDirect deposit is faster (1-2 days). Want to reconsider?",
      actions: [
        { id: 'add_bank', label: 'Add bank for faster deposit', primary: true, next: 'entry' },
        { id: 'mail_check', label: 'Mail the check', next: 'check_sent' },
      ],
    },
    check_sent: {
      status: 'resolved',
      text: "✅ Check requested!\n\nYour $340.00 reimbursement check will be mailed within 1-2 business days.\n\nExpected arrival: January 15-20, 2026",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    success: {
      status: 'resolved',
      text: "✅ Bank account added and set as default!\n\nYour $340.00 reimbursement will be deposited in 1-2 business days.\n\nI'll send you a notification when it posts.",
      success: true,
      actions: [
        { id: 'view', label: 'View pending reimbursements', next: 'complete' },
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    success_once: {
      status: 'resolved',
      text: "✅ Bank account added for this reimbursement!\n\nYour $340.00 will be deposited in 1-2 business days.\n\nNext time, you'll be asked how you want to receive funds.",
      success: true,
      actions: [
        { id: 'make_default', label: 'Actually, make it default', next: 'success' },
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-01: Claim Denied
  // -------------------------------------------------------------------------
  claim_denied: {
    entry: {
      status: 'searching',
      text: "Claim #9471 ($340 at Dental Excellence) was denied because we didn't have enough detail.\n\nMost people get paid when they send a detailed bill — one that lists each charge, not just the total.\n\nWant help sending the right document?",
      actions: [
        { id: 'upload', label: 'Upload detailed bill', icon: Upload, primary: true, next: 'upload_prompt' },
        { id: 'request', label: 'Get it from my dentist', icon: Mail, next: 'email_template' },
        { id: 'details', label: 'See why it was denied', next: 'denial_details' },
      ],
    },
    upload_prompt: {
      status: 'found',
      text: "Upload the detailed bill and I'll attach it to claim #9471.\n\nIt should show:\n• Who you paid (dentist or doctor name and address)\n• Date of the visit\n• Each charge listed (not just a total)\n• Your name",
      showFileUpload: true,
      formActions: [
        { id: 'help', label: "What's a detailed bill?", next: 'itemized_help' },
        { id: 'no_doc', label: "I don't have this", next: 'email_template' },
      ],
    },
    itemized_help: {
      status: 'found',
      text: "A detailed bill from your doctor or dentist shows each service and its cost. A simple receipt with just a total usually isn't enough.\n\nAsk the office for a \"detailed bill\" or say you need it \"for insurance.\" Most offices can give you one.",
      actions: [
        { id: 'upload', label: 'Upload my bill', icon: Upload, primary: true, next: 'processing' },
        { id: 'request', label: 'Get it from my dentist', next: 'email_template' },
      ],
    },
    email_template: {
      status: 'found',
      text: "I can help you ask Dental Excellence for the right document.\n\nHere's a short message you can send:",
      showEmailTemplate: true,
      actions: [
        { id: 'copy', label: 'Copy to clipboard', icon: Copy, primary: true, next: 'email_copied' },
        { id: 'send', label: 'Email this to me', icon: Mail, next: 'email_sent' },
        { id: 'have_doc', label: "I already have it", next: 'upload_prompt' },
      ],
    },
    email_copied: {
      status: 'found',
      text: "✅ Copied!\n\nWhen you get the detailed bill from your dentist, come back here and upload it.\n\nClaim #9471 will stay in line until we get it.",
      actions: [
        { id: 'upload', label: 'Upload now', icon: Upload, primary: true, next: 'processing' },
        { id: 'remind', label: 'Remind me in 3 days', next: 'reminder_set' },
        { id: 'done', label: 'Done for now', next: 'complete' },
      ],
    },
    email_sent: {
      status: 'found',
      text: "✅ Sent to your inbox!\n\nOpen the draft, send it to your dentist, and when you get the bill back, come here to upload it.",
      actions: [
        { id: 'remind', label: 'Remind me in 3 days', primary: true, next: 'reminder_set' },
        { id: 'done', label: 'Done for now', next: 'complete' },
      ],
    },
    reminder_set: {
      status: 'resolved',
      text: "✅ Reminder set!\n\nI'll check in with you in 3 days about claim #9471. If you get the document sooner, just come back and upload it.",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    denial_details: {
      status: 'found',
      text: "**Claim #9471**\n\n• Where: Dental Excellence\n• Date of visit: December 15, 2025\n• Amount: $340.00\n• We got it: December 28, 2025\n• Denied: January 5, 2026\n\n**Why:** We need a bill that lists each charge, not just the total. The receipt you sent didn't have enough detail.",
      actions: [
        { id: 'upload', label: 'Upload detailed bill', icon: Upload, primary: true, next: 'upload_prompt' },
        { id: 'request', label: 'Get it from my dentist', icon: Mail, next: 'email_template' },
      ],
    },
    processing: {
      status: 'searching',
      text: "Sending your document...",
      autoAdvance: { delay: 2000, next: 'success' },
    },
    success: {
      status: 'resolved',
      text: "✅ Got it! I sent your document in for a second look.\n\n**Claim #9471** — We're reviewing it\nYou'll hear back in 3-5 business days.\n\nI'll let you know when there's an update.",
      success: true,
      actions: [
        { id: 'notify', label: "Tell me when it's done", primary: true, next: 'complete' },
        { id: 'view', label: 'See all my claims', next: 'complete' },
        { id: 'done', label: 'Done', next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-05: COBRA Enrollment
  // -------------------------------------------------------------------------
  cobra_enroll: {
    entry: {
      status: 'searching',
      text: "I can help you continue your health coverage through COBRA.\n\nFirst, what was the qualifying event?",
      actions: [
        { id: 'job_change', label: 'Job change / layoff', primary: true, next: 'event_date' },
        { id: 'reduced_hours', label: 'Reduced hours', next: 'event_date' },
        { id: 'divorce', label: 'Divorce / separation', next: 'event_date' },
        { id: 'dependent_aging', label: 'Dependent aging out', next: 'event_date' },
      ],
    },
    event_date: {
      status: 'found',
      text: "Got it. When did this happen (or when will it happen)?\n\nThis helps me calculate your enrollment deadline — you typically have 60 days from the event to elect COBRA.",
      showForm: 'date_picker',
      formActions: [
        { id: 'deadline_info', label: 'What if I miss the deadline?', next: 'deadline_info' },
      ],
    },
    deadline_info: {
      status: 'found',
      text: "If you miss the 60-day deadline, you may lose your right to COBRA coverage entirely.\n\n⚠️ Important: The deadline is strict. Even mailing your election form one day late can disqualify you.\n\nThere are very limited exceptions (like mail delays or employer errors). If you're close to the deadline, I recommend acting today.",
      actions: [
        { id: 'continue', label: 'Continue enrollment', primary: true, next: 'coverage_selection' },
        { id: 'help', label: 'I need to talk to someone', next: 'complete' },
      ],
    },
    coverage_selection: {
      status: 'found',
      text: "Based on your previous coverage, here are your COBRA options:",
      showCobraPlans: true,
      actions: [
        { id: 'select_all', label: 'Select all plans', primary: true, next: 'review' },
        { id: 'why_expensive', label: 'Why is it so expensive?', next: 'cost_explanation' },
        { id: 'marketplace', label: 'Explore alternatives (Marketplace)', next: 'marketplace_info' },
      ],
    },
    cost_explanation: {
      status: 'found',
      text: "COBRA costs include:\n\n• **102% of total premium** — you now pay the full cost your employer used to subsidize, plus a 2% admin fee\n• **No employer contribution** — when employed, your company typically paid 70-80% of the premium\n\n💡 COBRA is expensive but provides:\n• Same exact coverage you had before\n• No gap in coverage (retroactive)\n• No new deductibles to meet",
      actions: [
        { id: 'continue', label: 'Continue with COBRA', primary: true, next: 'review' },
        { id: 'marketplace', label: 'Check Marketplace instead', next: 'marketplace_info' },
      ],
    },
    marketplace_info: {
      status: 'found',
      text: "Healthcare.gov Marketplace could be a good alternative if:\n\n• You qualify for subsidies (based on income)\n• You're okay with potentially different doctors/network\n• You don't have ongoing treatment requiring your current plan\n\n📅 Special enrollment period: You have 60 days from your job loss to enroll.\n\nWant me to help you estimate Marketplace costs?",
      actions: [
        { id: 'cobra', label: 'Continue with COBRA instead', primary: true, next: 'review' },
        { id: 'marketplace_link', label: 'Go to Healthcare.gov', next: 'complete' },
      ],
    },
    review: {
      status: 'found',
      text: "Ready to submit your COBRA enrollment:\n\n✅ Medical (Blue Cross PPO) — $847.00/mo\n✅ Dental (Delta Dental) — $62.00/mo\n\n**Total monthly premium: $909.00**\n\nCoverage effective: January 1, 2026 (retroactive)\nFirst payment due: January 15, 2026",
      actions: [
        { id: 'submit', label: 'Submit enrollment', primary: true, next: 'success' },
        { id: 'edit', label: 'Edit selections', next: 'coverage_selection' },
      ],
    },
    success: {
      status: 'resolved',
      text: "✅ COBRA enrollment submitted!\n\n**Coverage:** Medical + Dental\n**Effective date:** January 1, 2026 (retroactive)\n**Monthly premium:** $909.00\n**First payment due:** January 15, 2026\n\n⚠️ Your first payment must be received by Jan 15 to avoid a coverage gap.",
      success: true,
      actions: [
        { id: 'autopay', label: 'Set up autopay', primary: true, next: 'complete' },
        { id: 'pay_now', label: 'Pay now', next: 'complete' },
        { id: 'remind', label: 'Remind me before deadline', next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-06: COBRA Payment
  // -------------------------------------------------------------------------
  cobra_payment: {
    entry: {
      status: 'searching',
      text: "Your COBRA payment is due soon:\n\n📅 **Due date:** January 15, 2026\n💵 **Amount:** $909.00 (Medical + Dental)\n⏰ **Days remaining:** 6\n\nMissing this deadline could cause a gap in your coverage.",
      actions: [
        { id: 'pay', label: 'Pay now', icon: DollarSign, primary: true, next: 'payment_method' },
        { id: 'autopay', label: 'Set up autopay', next: 'autopay_setup' },
        { id: 'invoice', label: 'View invoice', next: 'view_invoice' },
        { id: 'already_paid', label: 'I already paid', next: 'check_payment' },
      ],
    },
    payment_method: {
      status: 'found',
      text: "How would you like to pay?\n\n• **Bank account (ACH)** — No fee, posts in 1-2 days\n• **Debit card** — No fee, posts immediately\n• **Credit card** — 2.5% fee ($22.73), posts immediately",
      actions: [
        { id: 'bank', label: 'Bank account', icon: Building, primary: true, next: 'confirm_payment' },
        { id: 'debit', label: 'Debit card', icon: CreditCard, next: 'confirm_payment' },
        { id: 'credit', label: 'Credit card (+$22.73)', next: 'confirm_payment' },
        { id: 'add_method', label: 'Add new payment method', next: 'add_payment_method' },
      ],
    },
    add_payment_method: {
      status: 'found',
      text: "Add a payment method to continue.",
      showForm: 'bank_details',
      formActions: [
        { id: 'back', label: 'Use existing method', next: 'payment_method' },
      ],
    },
    confirm_payment: {
      status: 'found',
      text: "Ready to submit:\n\n**Amount:** $909.00\n**From:** Chase Bank ••••4821\n**For:** January 2026 COBRA premium",
      actions: [
        { id: 'confirm', label: 'Confirm payment', primary: true, next: 'processing_payment' },
        { id: 'change_amount', label: 'Change amount', next: 'payment_method' },
        { id: 'change_method', label: 'Change method', next: 'payment_method' },
      ],
    },
    processing_payment: {
      status: 'searching',
      text: "Processing payment...",
      autoAdvance: { delay: 2000, next: 'success' },
    },
    autopay_setup: {
      status: 'found',
      text: "Set up autopay to never miss a payment:\n\n• Payments withdrawn on the 1st of each month\n• 14 days before the due date\n• You'll get an email reminder 3 days before\n\nWhich account should I use?",
      actions: [
        { id: 'use_chase', label: 'Use Chase ••••4821', primary: true, next: 'autopay_success' },
        { id: 'add_new', label: 'Add new account', next: 'add_payment_method' },
      ],
    },
    autopay_success: {
      status: 'resolved',
      text: "✅ Autopay enabled!\n\nYour COBRA payments will be automatically withdrawn from Chase ••••4821 on the 1st of each month.\n\nNext automatic payment: February 1, 2026 for $909.00",
      success: true,
      actions: [
        { id: 'pay_now', label: 'Also pay January now', primary: true, next: 'confirm_payment' },
        { id: 'done', label: 'Done', next: 'complete' },
      ],
    },
    view_invoice: {
      status: 'found',
      text: "**COBRA Invoice — January 2026**\n\n| Coverage | Premium |\n|----------|--------|\n| Medical (Blue Cross PPO) | $847.00 |\n| Dental (Delta Dental) | $62.00 |\n| **Total Due** | **$909.00** |\n\nDue date: January 15, 2026\nCoverage period: Jan 1 - Jan 31, 2026",
      actions: [
        { id: 'pay', label: 'Pay now', primary: true, next: 'payment_method' },
        { id: 'download', label: 'Download PDF', next: 'entry' },
      ],
    },
    check_payment: {
      status: 'searching',
      text: "Let me check our records...",
      autoAdvance: { delay: 1500, next: 'no_payment_found' },
    },
    no_payment_found: {
      status: 'found',
      text: "I don't see a recent payment for January 2026.\n\nPayments can take 1-3 business days to post. If you paid in the last few days, it may still be processing.\n\nWhen did you make the payment?",
      actions: [
        { id: 'today', label: 'Today or yesterday', next: 'payment_pending' },
        { id: 'last_week', label: 'More than 3 days ago', next: 'payment_investigation' },
        { id: 'pay_now', label: 'Let me pay now to be safe', primary: true, next: 'payment_method' },
      ],
    },
    payment_pending: {
      status: 'resolved',
      text: "Your payment is likely still processing. Bank transfers typically take 1-2 business days.\n\n✅ Your coverage will remain active while the payment processes.\n\nI'll send you a confirmation email once it posts.",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    payment_investigation: {
      status: 'found',
      text: "If you paid more than 3 days ago and it hasn't posted, there may be an issue.\n\nI recommend:\n1. Check your bank statement to confirm the payment went through\n2. If you see the withdrawal, call us at 1-866-451-3399 with your confirmation number\n3. If you don't see it, the payment may have failed — pay again to ensure coverage",
      actions: [
        { id: 'pay_again', label: 'Pay again to be safe', primary: true, next: 'payment_method' },
        { id: 'call', label: 'I\'ll call with my confirmation', next: 'complete' },
      ],
    },
    success: {
      status: 'resolved',
      text: "✅ Payment submitted!\n\n**Confirmation #:** COB-2026-01-9847\n**Amount:** $909.00\n**Expected posting:** January 11, 2026\n\nYour coverage remains active. Next payment due: February 15, 2026.",
      success: true,
      actions: [
        { id: 'autopay', label: 'Set up autopay', primary: true, next: 'autopay_setup' },
        { id: 'receipt', label: 'Download receipt', next: 'complete' },
        { id: 'done', label: 'Done', next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-07: Dependent Verification
  // -------------------------------------------------------------------------
  dependent_verify: {
    entry: {
      status: 'searching',
      text: "Your employer requires verification for dependents on your plan.\n\n⚠️ **Action needed for:**\n• Emma Jenkins (Spouse) — Due: January 31, 2026\n• Jake Jenkins (Child) — Due: January 31, 2026\n\nIf not verified by the deadline, they may be removed from coverage.",
      actions: [
        { id: 'upload', label: 'Upload documents', icon: Upload, primary: true, next: 'select_dependent' },
        { id: 'what_docs', label: 'What documents do I need?', next: 'doc_requirements' },
        { id: 'extension', label: 'Request extension', next: 'extension_request' },
      ],
    },
    doc_requirements: {
      status: 'found',
      text: "Here's what's accepted for each dependent:\n\n👩 **Emma Jenkins (Spouse):**\n• Marriage certificate, OR\n• First page of most recent tax return showing filing status\n\n👦 **Jake Jenkins (Child):**\n• Birth certificate, OR\n• Adoption papers, OR\n• Court custody order\n\nDocuments should show full names and relationship clearly.",
      actions: [
        { id: 'upload_emma', label: 'Upload for Emma', primary: true, next: 'upload_emma' },
        { id: 'upload_jake', label: 'Upload for Jake', next: 'upload_jake' },
        { id: 'upload_both', label: 'Upload for both', next: 'upload_emma' },
      ],
    },
    select_dependent: {
      status: 'found',
      text: "Which dependent would you like to verify first?",
      actions: [
        { id: 'emma', label: 'Emma Jenkins (Spouse)', primary: true, next: 'upload_emma' },
        { id: 'jake', label: 'Jake Jenkins (Child)', next: 'upload_jake' },
      ],
    },
    upload_emma: {
      status: 'found',
      text: "Upload verification for **Emma Jenkins (Spouse)**:\n\nAccepted documents:\n• Marriage certificate\n• Tax return (first page showing filing status)\n\nFormats: PDF, JPG, PNG (max 10MB)",
      showFileUpload: true,
      formActions: [
        { id: 'no_doc', label: "I don't have this document", next: 'help_getting_doc' },
        { id: 'skip', label: 'Skip to Jake', next: 'upload_jake' },
      ],
    },
    upload_jake: {
      status: 'found',
      text: "Upload verification for **Jake Jenkins (Child)**:\n\nAccepted documents:\n• Birth certificate\n• Adoption papers\n• Court custody order\n\nFormats: PDF, JPG, PNG (max 10MB)",
      showFileUpload: true,
      formActions: [
        { id: 'no_doc', label: "I don't have this document", next: 'help_getting_doc' },
        { id: 'skip', label: 'Skip for now', next: 'partial_success' },
      ],
    },
    help_getting_doc: {
      status: 'found',
      text: "Here's how to get the documents you need:\n\n**Marriage certificate:**\n• Request from your county clerk's office\n• Many states offer online ordering\n• Typically $10-25, arrives in 1-2 weeks\n\n**Birth certificate:**\n• Order from VitalChek.com or your state's vital records office\n• Typically $15-30, arrives in 1-2 weeks\n\n**Tax return:**\n• Log into IRS.gov to download previous returns\n• Or use your tax software (TurboTax, H&R Block)",
      actions: [
        { id: 'extension', label: 'Request more time', primary: true, next: 'extension_request' },
        { id: 'continue', label: 'I\'ll get the document', next: 'entry' },
      ],
    },
    extension_request: {
      status: 'found',
      text: "I can request a 30-day extension for your dependent verification.\n\nNew deadline would be: **February 28, 2026**\n\n⚠️ Note: Extensions are granted once per year. After this, you'll need to contact HR directly.",
      actions: [
        { id: 'request', label: 'Request 30-day extension', primary: true, next: 'extension_success' },
        { id: 'upload', label: 'I\'ll upload now instead', next: 'select_dependent' },
      ],
    },
    extension_success: {
      status: 'resolved',
      text: "✅ Extension approved!\n\n**New deadline:** February 28, 2026\n\nBoth Emma and Jake now have until Feb 28 to be verified. I'll remind you 2 weeks before the new deadline.",
      success: true,
      actions: [
        { id: 'upload_now', label: 'Upload documents now anyway', next: 'select_dependent' },
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    partial_success: {
      status: 'resolved',
      text: "✅ Document received for Emma Jenkins!\n\n**Emma Jenkins** — Status: Under review (1-3 business days)\n**Jake Jenkins** — Status: Still needs verification\n\nRemember to upload Jake's document before January 31.",
      success: true,
      actions: [
        { id: 'upload_jake', label: 'Upload for Jake now', primary: true, next: 'upload_jake' },
        { id: 'remind', label: 'Remind me later', next: 'complete' },
      ],
    },
    success: {
      status: 'resolved',
      text: "✅ Documents received for both dependents!\n\n**Emma Jenkins** — Status: Under review (1-3 business days)\n**Jake Jenkins** — Status: Under review (1-3 business days)\n\nI'll notify you when verification is complete. Their coverage remains active during review.",
      success: true,
      actions: [
        { id: 'notify', label: 'Notify me when complete', primary: true, next: 'complete' },
        { id: 'status', label: 'View verification status', next: 'complete' },
        { id: 'done', label: 'Done', next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-08: Life Event Update
  // -------------------------------------------------------------------------
  life_event: {
    entry: {
      status: 'searching',
      text: "Life events can change your benefits. What happened?",
      actions: [
        { id: 'baby', label: '👶 Had a baby / adopting', primary: true, next: 'baby_flow' },
        { id: 'married', label: '💍 Got married', next: 'married_flow' },
        { id: 'divorced', label: '💔 Divorced / separated', next: 'divorced_flow' },
        { id: 'moved', label: '🏠 Moved to new address', next: 'moved_flow' },
        { id: 'spouse_coverage', label: '💼 Spouse lost/gained coverage', next: 'spouse_coverage_flow' },
      ],
    },
    baby_flow: {
      status: 'found',
      text: "Congratulations! 🎉 Adding a new child to your benefits is time-sensitive.\n\nWhen was the birth/adoption date?\n\nYou have **30 days** from this date to make changes without waiting for open enrollment.",
      showForm: 'date_picker',
      formActions: [
        { id: 'what_changes', label: 'What changes can I make?', next: 'baby_changes' },
        { id: 'what_docs', label: 'What documents do I need?', next: 'baby_docs' },
      ],
    },
    baby_changes: {
      status: 'found',
      text: "Based on a new baby, here's what you can do:\n\n✅ Add baby to medical, dental, and vision (recommended)\n✅ Increase FSA contribution for the year\n✅ Add baby as HSA beneficiary\n✅ Update dependent care FSA election\n\n**Deadline:** 30 days from birth/adoption date",
      actions: [
        { id: 'add_all', label: 'Add to all plans', primary: true, next: 'baby_enrollment' },
        { id: 'choose', label: 'Let me choose which plans', next: 'baby_enrollment' },
        { id: 'cost', label: 'Estimate cost impact first', next: 'baby_cost' },
      ],
    },
    baby_docs: {
      status: 'found',
      text: "To add your new child, you'll need:\n\n• **Birth certificate** (can submit hospital certificate initially)\n• **Social Security number** (can add later if pending)\n\nFor adoption:\n• **Adoption papers** or placement letter\n• **Legal documentation** showing custody",
      actions: [
        { id: 'continue', label: 'Continue enrollment', primary: true, next: 'baby_enrollment' },
        { id: 'later', label: 'I\'ll come back with documents', next: 'complete' },
      ],
    },
    baby_cost: {
      status: 'found',
      text: "**Estimated cost impact:**\n\nAdding a child typically increases your premium by:\n• Medical: +$180-$350/month\n• Dental: +$15-$30/month\n• Vision: +$5-$10/month\n\n💡 Your exact cost depends on your employer's contribution and the plan tier.",
      actions: [
        { id: 'continue', label: 'Continue with enrollment', primary: true, next: 'baby_enrollment' },
        { id: 'calc', label: 'Get exact quote', next: 'baby_enrollment' },
      ],
    },
    baby_enrollment: {
      status: 'found',
      text: "I'll need some information about your new child:\n\n• Child's full name\n• Date of birth\n• Gender\n• Relationship (biological child, adopted child, stepchild)",
      showForm: 'dependent_info',
      formActions: [
        { id: 'help', label: 'I need help', next: 'baby_changes' },
      ],
    },
    married_flow: {
      status: 'found',
      text: "Congratulations on your marriage! 💍\n\nWhen did you get married?\n\nYou have **30 days** from your marriage date to make changes.",
      showForm: 'date_picker',
      formActions: [
        { id: 'what_changes', label: 'What changes can I make?', next: 'married_changes' },
      ],
    },
    married_changes: {
      status: 'found',
      text: "After getting married, you can:\n\n✅ Add spouse to your health, dental, vision plans\n✅ Change your coverage tier (employee → employee + spouse)\n✅ Update your beneficiaries\n✅ Coordinate benefits if spouse has coverage\n\nWould you like to add your spouse to your plans?",
      actions: [
        { id: 'add_spouse', label: 'Yes, add my spouse', primary: true, next: 'success_life_event' },
        { id: 'coordinate', label: 'Compare with spouse\'s coverage', next: 'coverage_comparison' },
        { id: 'later', label: 'I\'ll decide later', next: 'complete' },
      ],
    },
    divorced_flow: {
      status: 'found',
      text: "I'm sorry to hear that. I can help you update your benefits.\n\nWhen was your divorce/separation finalized?\n\n⚠️ **Important:** You typically have 30 days to remove your ex-spouse from coverage. After that, you may be responsible for their claims.",
      showForm: 'date_picker',
      formActions: [
        { id: 'what_changes', label: 'What do I need to do?', next: 'divorce_changes' },
      ],
    },
    divorce_changes: {
      status: 'found',
      text: "After divorce/separation, you should:\n\n⚠️ **Required actions:**\n• Remove ex-spouse from medical/dental/vision\n• Update beneficiaries (life insurance, HSA, etc.)\n\n✅ **Optional:**\n• Change coverage tier (may reduce premium)\n• Update emergency contacts\n• Update your address if you moved",
      actions: [
        { id: 'remove_spouse', label: 'Remove ex-spouse from plans', primary: true, next: 'success_life_event' },
        { id: 'update_beneficiary', label: 'Update beneficiaries', next: 'success_life_event' },
      ],
    },
    moved_flow: {
      status: 'found',
      text: "Let's update your address. This ensures your mail, cards, and important documents reach you.\n\nWhat's your new address?",
      showForm: 'address_input',
      formActions: [
        { id: 'why_matters', label: 'Why does this matter?', next: 'address_importance' },
      ],
    },
    address_importance: {
      status: 'found',
      text: "Keeping your address updated is important because:\n\n• Benefits cards are mailed to your address\n• Tax documents (1095-B, etc.) are mailed annually\n• Claim checks (if not using direct deposit) are mailed\n• Some plans have service area restrictions\n\n⚠️ If you moved to a different state, your plan options may change.",
      actions: [
        { id: 'update', label: 'Update my address', primary: true, next: 'moved_flow' },
        { id: 'same_state', label: 'Same state, just moved', next: 'success_life_event' },
      ],
    },
    spouse_coverage_flow: {
      status: 'found',
      text: "Did your spouse **lose** or **gain** coverage?",
      actions: [
        { id: 'lost', label: 'Lost coverage', primary: true, next: 'spouse_lost_coverage' },
        { id: 'gained', label: 'Gained coverage', next: 'spouse_gained_coverage' },
      ],
    },
    spouse_lost_coverage: {
      status: 'found',
      text: "If your spouse lost their coverage, you can add them to yours.\n\nWhen did they lose coverage?\n\nYou have **30 days** from the loss date to add them.",
      showForm: 'date_picker',
      formActions: [
        { id: 'add', label: 'Add spouse to my plan', next: 'success_life_event' },
      ],
    },
    spouse_gained_coverage: {
      status: 'found',
      text: "If your spouse gained coverage through their job, you may be able to:\n\n• Drop your spouse from your plan (save on premiums)\n• Coordinate benefits (use both plans)\n• Keep your spouse on your plan anyway\n\nWhen did their new coverage start?",
      showForm: 'date_picker',
      formActions: [
        { id: 'drop', label: 'Drop spouse from my plan', next: 'success_life_event' },
        { id: 'keep', label: 'Keep spouse on my plan', next: 'complete' },
      ],
    },
    coverage_comparison: {
      status: 'found',
      text: "To help you decide, compare:\n\n**Your plan:**\n• Premium: $180/mo for spouse\n• Deductible: $500 individual\n• Network: Blue Cross PPO\n\n**Questions to ask about spouse's plan:**\n• What's the premium for employee + spouse?\n• What's the deductible?\n• Is their preferred doctor in-network?",
      actions: [
        { id: 'add_mine', label: 'Add to my plan', primary: true, next: 'success_life_event' },
        { id: 'use_theirs', label: 'Use spouse\'s plan', next: 'complete' },
        { id: 'both', label: 'Keep both (coordinate benefits)', next: 'success_life_event' },
      ],
    },
    success_life_event: {
      status: 'resolved',
      text: "✅ Life event update submitted!\n\nYour changes are being processed and will take effect within 1-2 business days.\n\nYou'll receive a confirmation email with your updated coverage details and any new premium amounts.",
      success: true,
      actions: [
        { id: 'view', label: 'View updated coverage', next: 'complete' },
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-09: Missing Documentation
  // -------------------------------------------------------------------------
  missing_docs: {
    entry: {
      status: 'searching',
      text: "We need a receipt for this purchase:\n\n📋 **Dental Excellence** — $340 — Dec 28\n**Due:** January 28, 2026\n\nIf we don't get it by then, you may need to pay it back.",
      actions: [
        { id: 'upload', label: 'Upload receipt', icon: Upload, primary: true, next: 'upload_receipt' },
        { id: 'request', label: 'Get it from my dentist', icon: Mail, next: 'request_receipt' },
        { id: 'not_eligible', label: "This wasn't a covered expense", next: 'not_eligible' },
        { id: 'more_time', label: 'I need more time', next: 'extension' },
      ],
    },
    upload_receipt: {
      status: 'found',
      text: "Upload your receipt for **Dental Excellence — $340**\n\nIt should show:\n• Who you paid (dentist name)\n• Date of the visit\n• Amount paid\n• What it was for",
      showFileUpload: true,
      formActions: [
        { id: 'what_counts', label: 'What receipt is OK?', next: 'receipt_requirements' },
        { id: 'no_receipt', label: "I don't have my receipt", next: 'request_receipt' },
      ],
    },
    receipt_requirements: {
      status: 'found',
      text: "A good receipt has:\n\n✅ Who you paid (name and address)\n✅ Date (around Dec 28)\n✅ Amount ($340)\n✅ Your name (or your family member's)\n\n❌ Not enough by itself:\n• Credit card statement only\n• Handwritten note\n• Estimate or quote",
      actions: [
        { id: 'upload', label: 'Upload my receipt', primary: true, next: 'upload_receipt' },
        { id: 'request', label: 'Get it from my dentist', next: 'request_receipt' },
      ],
    },
    request_receipt: {
      status: 'found',
      text: "I can help you ask Dental Excellence for a receipt.\n\nHere's a short message you can send:",
      showEmailTemplate: true,
      actions: [
        { id: 'copy', label: 'Copy to clipboard', icon: Copy, primary: true, next: 'receipt_requested' },
        { id: 'email', label: 'Email this to me', icon: Mail, next: 'receipt_requested' },
        { id: 'have_receipt', label: 'I found my receipt', next: 'upload_receipt' },
      ],
    },
    receipt_requested: {
      status: 'found',
      text: "✅ Got it! When you get the receipt from Dental Excellence, come back and upload it.\n\n**Due by:** January 28, 2026\n\nWant a reminder?",
      actions: [
        { id: 'remind_3', label: 'Remind me in 3 days', primary: true, next: 'reminder_set' },
        { id: 'remind_week', label: 'Remind me in 1 week', next: 'reminder_set' },
        { id: 'done', label: 'Done for now', next: 'complete' },
      ],
    },
    reminder_set: {
      status: 'resolved',
      text: "✅ Reminder set!\n\nI'll check in with you about the Dental Excellence receipt. Come back anytime if you get it sooner.",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    not_eligible: {
      status: 'found',
      text: "If this wasn't a covered expense, you'll need to pay back the $340.\n\nYou can:\n• **Pay now** — We take it from your next refund or paycheck\n• **Payment plan** — Spread it over 2-3 months\n\nIf it *was* covered, upload a receipt to show that.",
      actions: [
        { id: 'repay', label: 'Pay now', primary: true, next: 'repay_flow' },
        { id: 'plan', label: 'Set up payment plan', next: 'payment_plan' },
        { id: 'actually_eligible', label: "Wait, it was covered", next: 'upload_receipt' },
      ],
    },
    repay_flow: {
      status: 'found',
      text: "How do you want to pay back the $340?\n\n**Option 1:** Take it from your next refund\n**Option 2:** Take it from your next paycheck\n**Option 3:** Pay by card or bank\n\nWhich do you want?",
      actions: [
        { id: 'reimbursement', label: 'From my next refund', primary: true, next: 'repay_success' },
        { id: 'payroll', label: 'From my next paycheck', next: 'repay_success' },
        { id: 'pay_now', label: 'Pay now', next: 'repay_success' },
      ],
    },
    payment_plan: {
      status: 'found',
      text: "Pay the $340 over 3 months:\n\n• About $113 per month\n• Taken from your paycheck\n• No extra fees\n\nWant me to set that up?",
      actions: [
        { id: 'setup', label: 'Yes, set it up', primary: true, next: 'repay_success' },
        { id: 'pay_full', label: 'Pay it all now instead', next: 'repay_flow' },
      ],
    },
    repay_success: {
      status: 'resolved',
      text: "✅ You're set!\n\nWe'll handle the $340 the way you chose. You'll get an email to confirm.",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    extension: {
      status: 'found',
      text: "I can give you 14 more days to send the receipt.\n\n**Current deadline:** January 28, 2026\n**New deadline:** February 11, 2026\n\nThis is the only extension for this one.",
      actions: [
        { id: 'request', label: 'Give me the extension', primary: true, next: 'extension_success' },
        { id: 'upload', label: "I'll upload now instead", next: 'upload_receipt' },
      ],
    },
    extension_success: {
      status: 'resolved',
      text: "✅ Done!\n\n**New deadline:** February 11, 2026\n\nI'll remind you a week before.",
      success: true,
      actions: [
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    success: {
      status: 'resolved',
      text: "✅ Receipt received!\n\n**Dental Excellence — $340** — All set.\n\nNo more steps needed.",
      success: true,
      actions: [
        { id: 'view_all', label: 'See all my items', next: 'complete' },
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-10: FSA Deadline Warning
  // -------------------------------------------------------------------------
  fsa_deadline: {
    entry: {
      status: 'error',
      text: "⏰ Your Health FSA has **$1,200.00** that expires **December 31**.\n\nThat's **22 days** away!\n\nIf you don't spend or file claims for this amount, you'll lose it.\n\nWant help planning how to use it?",
      actions: [
        { id: 'ideas', label: 'Show spending ideas', primary: true, next: 'spending_ideas' },
        { id: 'eligible', label: "What's eligible?", next: 'eligibility_list' },
        { id: 'file_claim', label: 'File a claim', icon: FileText, next: 'file_claim' },
        { id: 'remind', label: 'Schedule a reminder', next: 'set_reminder' },
      ],
    },
    spending_ideas: {
      status: 'found',
      text: "Here are smart ways to use your $1,200:\n\n💊 **STOCK UP (eligible OTC items):**\n• First aid supplies, bandages, thermometers\n• Pain relievers, allergy meds, cold medicine\n• Sunscreen (SPF 15+), reading glasses\n\n🏥 **SCHEDULE APPOINTMENTS:**\n• Eye exam + new glasses/contacts\n• Dental cleaning or work\n• Physical therapy sessions\n\n📝 **DON'T FORGET PAST EXPENSES:**\n• Any 2025 medical expenses you paid out of pocket\n• Mileage to medical appointments (67¢/mile)",
      actions: [
        { id: 'fsa_store', label: 'Shop FSA Store', icon: ShoppingCart, primary: true, next: 'fsa_store' },
        { id: 'providers', label: 'Find in-network providers', next: 'find_providers' },
        { id: 'file_claim', label: 'File a claim for past expense', icon: FileText, next: 'file_claim' },
        { id: 'mileage', label: 'Calculate my mileage', next: 'mileage_calc' },
      ],
    },
    eligibility_list: {
      status: 'found',
      text: "**FSA-Eligible Expenses:**\n\n✅ **Medical**\nCopays, deductibles, prescriptions, lab tests, X-rays\n\n✅ **Dental**\nCleanings, fillings, braces, dentures\n\n✅ **Vision**\nExam, glasses, contacts, LASIK\n\n✅ **OTC (no prescription needed)**\nPain relievers, allergy meds, first aid, sunscreen SPF 15+\n\n❌ **Not Eligible**\nCosmetic procedures, gym memberships, vitamins (most), toiletries",
      actions: [
        { id: 'search', label: 'Search for specific item', next: 'eligibility_search' },
        { id: 'ideas', label: 'Show spending ideas', primary: true, next: 'spending_ideas' },
        { id: 'file', label: 'File a claim', next: 'file_claim' },
      ],
    },
    eligibility_search: {
      status: 'found',
      text: "What expense would you like to check?\n\nType the item or service name, and I'll tell you if it's FSA-eligible.",
      showForm: 'text_input',
      formActions: [
        { id: 'common', label: 'Show common eligible items', next: 'eligibility_list' },
      ],
    },
    fsa_store: {
      status: 'found',
      text: "The FSA Store (fsastore.com) only sells FSA-eligible items, so everything there works with your card!\n\n**Popular categories:**\n• First Aid & Medical Supplies\n• Pain & Fever Relief\n• Allergy & Sinus\n• Eye Care (contacts, solution)\n• Skincare (SPF products)\n\n💡 **Tip:** Many items are cheaper on Amazon or at Target/Walgreens. The FSA Store is convenient but not always the best price.",
      actions: [
        { id: 'go_store', label: 'Open FSA Store', primary: true, next: 'store_opened' },
        { id: 'amazon', label: 'FSA-eligible on Amazon', next: 'amazon_info' },
        { id: 'back', label: 'Other options', next: 'spending_ideas' },
      ],
    },
    amazon_info: {
      status: 'found',
      text: "Amazon has an **FSA/HSA Eligible** filter you can use!\n\n**How to use it:**\n1. Go to Amazon.com\n2. Search for what you need (e.g., \"bandages\")\n3. Check the \"FSA or HSA Eligible\" filter in the left sidebar\n4. Pay with your FSA debit card at checkout\n\n⚠️ Make sure \"FSA or HSA Eligible\" badge appears on the item page.",
      actions: [
        { id: 'amazon_link', label: 'Go to Amazon', primary: true, next: 'store_opened' },
        { id: 'back', label: 'Other options', next: 'spending_ideas' },
      ],
    },
    store_opened: {
      status: 'resolved',
      text: "Great! When shopping:\n\n✅ Use your WEX Benefits Card ending in **4821**\n✅ Your available FSA balance is **$1,200.00**\n✅ Deadline: **December 31, 2025**\n\nNeed help with anything else before you shop?",
      success: true,
      actions: [
        { id: 'file_claim', label: 'File a claim instead', next: 'file_claim' },
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    find_providers: {
      status: 'found',
      text: "What type of provider are you looking for?\n\nI can help you find in-network options for appointments before year-end.",
      actions: [
        { id: 'eye', label: 'Eye doctor / optometrist', primary: true, next: 'provider_search' },
        { id: 'dental', label: 'Dentist', next: 'provider_search' },
        { id: 'medical', label: 'Primary care / specialist', next: 'provider_search' },
        { id: 'pt', label: 'Physical therapy', next: 'provider_search' },
      ],
    },
    provider_search: {
      status: 'found',
      text: "I found 12 in-network providers near **Boston, MA 02101** with appointments before Dec 31:\n\n👁️ **Vision:**\n• LensCrafters at Prudential (Dec 23 available)\n• MyEyeDr Downtown (Dec 22, 28 available)\n\n🦷 **Dental:**\n• Gentle Dental Boston (Dec 21 available)\n• Boston Dental Group (Dec 27 available)\n\n📞 Would you like me to show contact info?",
      actions: [
        { id: 'contact', label: 'Show contact info', primary: true, next: 'provider_details' },
        { id: 'different', label: 'Different location', next: 'find_providers' },
        { id: 'done', label: 'Done browsing', next: 'complete' },
      ],
    },
    provider_details: {
      status: 'found',
      text: "**LensCrafters at Prudential Center**\n📍 800 Boylston St, Boston MA\n📞 (617) 236-8111\n🕐 Next available: Dec 23, 10:30 AM\n\n**Gentle Dental Boston**\n📍 75 State St, Boston MA\n📞 (617) 426-4247\n🕐 Next available: Dec 21, 2:00 PM\n\n💡 Remember: You have **$1,200** to use before Dec 31!",
      actions: [
        { id: 'remind', label: 'Remind me to book', primary: true, next: 'set_reminder' },
        { id: 'more', label: 'More providers', next: 'provider_search' },
        { id: 'done', label: 'Done', next: 'complete' },
      ],
    },
    mileage_calc: {
      status: 'found',
      text: "Medical mileage is reimbursable at **67¢/mile** for 2025.\n\nTo calculate your mileage reimbursement:\n\n1. List all medical appointments this year\n2. Calculate round-trip miles to each\n3. Multiply total miles by $0.67\n\n**Example:** 10 doctor visits × 12 miles round-trip = 120 miles × $0.67 = **$80.40**\n\nWant to file a mileage claim?",
      actions: [
        { id: 'file', label: 'File mileage claim', primary: true, next: 'file_claim' },
        { id: 'back', label: 'Other options', next: 'spending_ideas' },
      ],
    },
    file_claim: {
      status: 'found',
      text: "To file a claim for a past expense:\n\n1. **What's the expense?** (e.g., doctor copay, pharmacy, glasses)\n2. **When was it?** (must be in 2025)\n3. **Upload your receipt** (showing amount, date, provider)\n\nReady to upload your receipt?",
      showFileUpload: true,
      formActions: [
        { id: 'no_receipt', label: "I don't have my receipt", next: 'no_receipt_help' },
      ],
    },
    no_receipt_help: {
      status: 'found',
      text: "No receipt? Here's how to get one:\n\n**From a doctor or dentist:**\nCall the billing office or get it from their patient website\n\n**From a pharmacy:**\nUse the store's app or ask at the counter\n\n**From your insurance:**\nThe paper or letter that says what your insurance paid (explanation of benefits) works too.\n\nCredit card statements by themselves usually aren't enough.",
      actions: [
        { id: 'got_it', label: 'I\'ll get my receipt', primary: true, next: 'spending_ideas' },
        { id: 'upload', label: 'I found my receipt', next: 'file_claim' },
      ],
    },
    set_reminder: {
      status: 'found',
      text: "When should I remind you?\n\n⏰ Your FSA expires December 31, 2025",
      actions: [
        { id: '1_week', label: 'In 1 week', primary: true, next: 'reminder_success' },
        { id: '2_weeks', label: 'In 2 weeks', next: 'reminder_success' },
        { id: 'dec_26', label: 'December 26 (final warning)', next: 'reminder_success' },
      ],
    },
    reminder_success: {
      status: 'resolved',
      text: "✅ Reminder set!\n\nI'll send you a notification to use your remaining **$1,200** FSA balance before it expires.\n\n💡 Don't wait until the last minute — many stores and providers get busy at year-end!",
      success: true,
      actions: [
        { id: 'ideas', label: 'Show spending ideas now', next: 'spending_ideas' },
        { id: 'done', label: 'Done', primary: true, next: 'complete' },
      ],
    },
    complete: {
      status: 'resolved',
      text: "Is there anything else I can help you with?",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // RX-11: Approve EOB (agent attached document — user confirms)
  // -------------------------------------------------------------------------
  approve_eob: {
    entry: {
      status: 'found',
      text: "I added the document from Dr. Miller's office to your claim. It's the summary that shows what your insurance paid (sometimes called an explanation of benefits).\n\n**Claim #9471** — Ready when you are.\n\nTap Approve and we'll send it in.",
      actions: [
        { id: 'approve', label: 'Approve', icon: CheckCircle2, primary: true, next: 'success' },
        { id: 'review', label: 'Review first', next: 'entry' },
      ],
    },
    success: {
      status: 'resolved',
      text: "You're all set. We'll update claim #9471 and let you know when it's done.",
      success: true,
      isComplete: true,
      actions: [
        { id: 'restart', label: 'Start a new request', icon: RefreshCw, next: 'restart' },
      ],
    },
  },
};

// =============================================================================
// FORM COMPONENTS
// =============================================================================

// Card activation form
const CardActivationForm = ({ onSubmit, disabled }) => {
  const [last4, setLast4] = useState('');
  const [zip, setZip] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!/^\d{4}$/.test(last4)) newErrors.last4 = 'Enter exactly 4 digits';
    if (!/^\d{5}$/.test(zip)) newErrors.zip = 'Enter 5-digit ZIP';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit({ last4, zip });
    }
  };

  return (
    <motion.div 
      className="p-5 rounded-2xl bg-white/10 border border-white/20 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <CreditCard size={16} className="text-[#1C6EFF]" />
        <span className="text-sm font-bold text-white">Card Details</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            Last 4 digits
          </label>
          <input
            type="text"
            maxLength={4}
            value={last4}
            onChange={(e) => setLast4(e.target.value.replace(/\D/g, ''))}
            placeholder="4821"
            disabled={disabled}
            className={`
              w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-white/30 
              font-mono text-lg tracking-widest text-center focus:outline-none focus:ring-2 
              ${errors.last4 ? 'border-red-400 focus:ring-red-400' : 'border-white/20 focus:ring-[#1C6EFF] focus:border-[#1C6EFF]'}
            `}
          />
          {errors.last4 && <p className="text-red-400 text-xs mt-1">{errors.last4}</p>}
        </div>
        
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            ZIP code
          </label>
          <input
            type="text"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))}
            placeholder="02101"
            disabled={disabled}
            className={`
              w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-white/30 
              font-mono text-lg tracking-widest text-center focus:outline-none focus:ring-2 
              ${errors.zip ? 'border-red-400 focus:ring-red-400' : 'border-white/20 focus:ring-[#1C6EFF] focus:border-[#1C6EFF]'}
            `}
          />
          {errors.zip && <p className="text-red-400 text-xs mt-1">{errors.zip}</p>}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={disabled || !last4 || !zip}
        className="w-full py-3 rounded-xl bg-[#059669] text-white font-bold text-sm hover:bg-[#047857] 
          disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        <Check size={16} />
        Activate Card
      </button>
    </motion.div>
  );
};

// Bank details form
const BankDetailsForm = ({ onSubmit, disabled }) => {
  const [routing, setRouting] = useState('');
  const [account, setAccount] = useState('');
  const [accountType, setAccountType] = useState('checking');
  const [showAccount, setShowAccount] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!/^\d{9}$/.test(routing)) newErrors.routing = 'Routing number must be 9 digits';
    if (account.length < 4) newErrors.account = 'Enter a valid account number';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit({ routing, account, accountType });
    }
  };

  // Auto-detect bank name from routing (mock)
  const bankName = routing.length === 9 ? 'Chase Bank' : null;

  return (
    <motion.div 
      className="p-5 rounded-2xl bg-white/10 border border-white/20 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Building size={16} className="text-[#1C6EFF]" />
        <span className="text-sm font-bold text-white">Bank Account Details</span>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            Routing number (9 digits)
          </label>
          <div className="relative">
            <input
              type="text"
              maxLength={9}
              value={routing}
              onChange={(e) => setRouting(e.target.value.replace(/\D/g, ''))}
              placeholder="021000021"
              disabled={disabled}
              className={`
                w-full px-4 py-3 rounded-xl bg-white/10 border text-white placeholder:text-white/30 
                font-mono text-lg tracking-wider focus:outline-none focus:ring-2 
                ${errors.routing ? 'border-red-400 focus:ring-red-400' : 'border-white/20 focus:ring-[#1C6EFF] focus:border-[#1C6EFF]'}
              `}
            />
            {bankName && (
              <motion.div 
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="w-6 h-6 rounded-full bg-[#0B4EA2] flex items-center justify-center">
                  <Building size={12} className="text-white" />
                </div>
                <span className="text-xs font-medium text-white/80">{bankName}</span>
              </motion.div>
            )}
          </div>
          {errors.routing && <p className="text-red-400 text-xs mt-1">{errors.routing}</p>}
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            Account number
          </label>
          <div className="relative">
            <input
              type={showAccount ? 'text' : 'password'}
              value={account}
              onChange={(e) => setAccount(e.target.value.replace(/\D/g, ''))}
              placeholder="••••••••••"
              disabled={disabled}
              className={`
                w-full px-4 py-3 pr-12 rounded-xl bg-white/10 border text-white placeholder:text-white/30 
                font-mono text-lg tracking-wider focus:outline-none focus:ring-2 
                ${errors.account ? 'border-red-400 focus:ring-red-400' : 'border-white/20 focus:ring-[#1C6EFF] focus:border-[#1C6EFF]'}
              `}
            />
            <button
              type="button"
              onClick={() => setShowAccount(!showAccount)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors"
            >
              {showAccount ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.account && <p className="text-red-400 text-xs mt-1">{errors.account}</p>}
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            Account type
          </label>
          <div className="grid grid-cols-2 gap-2">
            {['checking', 'savings'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setAccountType(type)}
                disabled={disabled}
                className={`
                  py-3 px-4 rounded-xl text-sm font-medium capitalize transition-all
                  ${accountType === type 
                    ? 'bg-[#1C6EFF] text-white border-2 border-[#1C6EFF]' 
                    : 'bg-white/5 text-white/70 border-2 border-white/10 hover:border-white/30'
                  }
                `}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={disabled || !routing || !account}
        className="w-full py-3 rounded-xl bg-[#1C6EFF] text-white font-bold text-sm hover:bg-[#172DA1] 
          disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        <Check size={16} />
        Add Bank Account
      </button>
    </motion.div>
  );
};

// File upload component
const FileUploadZone = ({ onUpload, disabled, accept = "image/*,.pdf" }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const theme = React.useContext(TimelineThemeContext);
  const light = theme === 'light';

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const processFile = async (file) => {
    setIsUploading(true);
    // Simulate upload delay
    await new Promise(r => setTimeout(r, 1500));
    setUploadedFile(file);
    setIsUploading(false);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleConfirmUpload = () => {
    if (uploadedFile) {
      onUpload(uploadedFile);
    }
  };

  if (uploadedFile) {
    return (
      <motion.div 
        className="p-5 rounded-2xl bg-white/10 border border-[#059669]/50 space-y-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#059669]/20 flex items-center justify-center">
            {uploadedFile.type.startsWith('image/') ? (
              <Image size={20} className="text-[#059669]" />
            ) : (
              <File size={20} className="text-[#059669]" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{uploadedFile.name}</p>
            <p className="text-xs text-white/50">
              {(uploadedFile.size / 1024).toFixed(1)} KB • Ready to submit
            </p>
          </div>
          <button
            onClick={() => setUploadedFile(null)}
            className="p-2 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        
        <button
          onClick={handleConfirmUpload}
          disabled={disabled}
          className="w-full py-3 rounded-xl bg-[#059669] text-white font-bold text-sm hover:bg-[#047857] 
            disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          <Check size={16} />
          Submit Document
        </button>
      </motion.div>
    );
  }

  if (isUploading) {
    return (
      <motion.div 
        className={`p-8 rounded-2xl border flex flex-col items-center justify-center ${light ? 'bg-[#F5F7FF] border-[#E1E8FF]' : 'bg-white/10 border-white/20'}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div 
          className="w-12 h-12 rounded-full border-2 border-[#1C6EFF] border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <p className={`text-sm mt-4 ${light ? 'text-[#5D688C]' : 'text-white/70'}`}>Uploading document...</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className={`
        p-8 rounded-2xl border-2 border-dashed transition-all cursor-pointer
        ${isDragging 
          ? 'bg-[#1C6EFF]/20 border-[#1C6EFF]' 
          : light 
            ? 'bg-[#F5F7FF] border-[#E1E8FF] hover:border-[#172DA1]/40 hover:bg-[#EDF1FF]'
            : 'bg-white/5 border-white/20 hover:border-white/40 hover:bg-white/10'
        }
      `}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div className="flex flex-col items-center text-center">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${light ? 'bg-white border border-[#E1E8FF]' : 'bg-white/10'}`}>
          <Upload size={24} className={light ? 'text-[#7A87B2]' : 'text-white/60'} />
        </div>
        <p className={`text-sm font-medium mb-1 ${light ? 'text-[#172DA1]' : 'text-white'}`}>
          {isDragging ? 'Drop your file here' : 'Drop file here or click to browse'}
        </p>
        <p className={`text-xs ${light ? 'text-[#7A87B2]' : 'text-white/50'}`}>
          PDF, JPG, PNG up to 10MB
        </p>
      </div>
    </motion.div>
  );
};

// Plaid connect button (simulated)
const PlaidConnectButton = ({ onConnect, disabled }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [showBankList, setShowBankList] = useState(false);

  const banks = [
    { id: 'chase', name: 'Chase', color: '#0B4EA2' },
    { id: 'bofa', name: 'Bank of America', color: '#E31837' },
    { id: 'wells', name: 'Wells Fargo', color: '#CC0000' },
    { id: 'citi', name: 'Citibank', color: '#003B70' },
  ];

  const handleConnect = async (bank) => {
    setIsConnecting(true);
    // Simulate Plaid connection
    await new Promise(r => setTimeout(r, 2000));
    setIsConnecting(false);
    setShowBankList(false);
    onConnect({ bank: bank.name, last4: '4821' });
  };

  if (isConnecting) {
    return (
      <motion.div 
        className="p-8 rounded-2xl bg-white/10 border border-white/20 flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div 
          className="w-16 h-16 rounded-2xl bg-[#00D632] flex items-center justify-center mb-4"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Lock size={24} className="text-white" />
        </motion.div>
        <p className="text-sm font-medium text-white mb-1">Connecting securely...</p>
        <p className="text-xs text-white/50">This usually takes a few seconds</p>
      </motion.div>
    );
  }

  if (showBankList) {
    return (
      <motion.div 
        className="p-4 rounded-2xl bg-white/10 border border-white/20 space-y-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00D632] flex items-center justify-center">
              <Lock size={14} className="text-white" />
            </div>
            <span className="text-sm font-bold text-white">Select your bank</span>
          </div>
          <button 
            onClick={() => setShowBankList(false)}
            className="text-white/50 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {banks.map((bank) => (
            <button
              key={bank.id}
              onClick={() => handleConnect(bank)}
              disabled={disabled}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 
                hover:bg-white/10 hover:border-white/20 transition-all text-left"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: bank.color }}
              >
                <Building size={16} className="text-white" />
              </div>
              <span className="text-sm font-medium text-white">{bank.name}</span>
            </button>
          ))}
        </div>
        
        <p className="text-[10px] text-white/40 text-center mt-3">
          Secured by Plaid • Your credentials are never stored
        </p>
      </motion.div>
    );
  }

  return (
    <motion.button
      onClick={() => setShowBankList(true)}
      disabled={disabled}
      className="w-full p-5 rounded-2xl bg-gradient-to-r from-[#00D632] to-[#00B82E] 
        hover:from-[#00C72E] hover:to-[#00A528] transition-all text-white flex items-center justify-center gap-3
        disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#00D632]/20"
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Lock size={20} />
      <span className="font-bold text-lg">Connect with Plaid</span>
    </motion.button>
  );
};

// Date picker form
const DatePickerForm = ({ onSubmit, disabled, label = "Select date" }) => {
  const [date, setDate] = useState('');

  const handleSubmit = () => {
    if (date) {
      onSubmit({ date });
    }
  };

  // Get today's date in YYYY-MM-DD format for max
  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.div 
      className="p-5 rounded-2xl bg-white/10 border border-white/20 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Calendar size={16} className="text-[#1C6EFF]" />
        <span className="text-sm font-bold text-white">{label}</span>
      </div>
      
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        max={today}
        disabled={disabled}
        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
          focus:outline-none focus:ring-2 focus:ring-[#1C6EFF] focus:border-[#1C6EFF]
          [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
      />

      <button
        onClick={handleSubmit}
        disabled={disabled || !date}
        className="w-full py-3 rounded-xl bg-[#1C6EFF] text-white font-bold text-sm hover:bg-[#172DA1] 
          disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        <Check size={16} />
        Continue
      </button>
    </motion.div>
  );
};

// Dependent info form
const DependentInfoForm = ({ onSubmit, disabled }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [relationship, setRelationship] = useState('');

  const handleSubmit = () => {
    if (firstName && lastName && dob && relationship) {
      onSubmit({ firstName, lastName, dob, gender, relationship });
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.div 
      className="p-5 rounded-2xl bg-white/10 border border-white/20 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Users size={16} className="text-[#1C6EFF]" />
        <span className="text-sm font-bold text-white">Dependent Information</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            First Name
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            disabled={disabled}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
              placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            Last Name
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name"
            disabled={disabled}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
              placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
          Date of Birth
        </label>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          max={today}
          disabled={disabled}
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
            focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]
            [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
        />
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
          Relationship
        </label>
        <div className="grid grid-cols-3 gap-2">
          {['Child', 'Stepchild', 'Adopted'].map((rel) => (
            <button
              key={rel}
              type="button"
              onClick={() => setRelationship(rel.toLowerCase())}
              disabled={disabled}
              className={`
                py-2 px-3 rounded-lg text-sm font-medium transition-all
                ${relationship === rel.toLowerCase() 
                  ? 'bg-[#1C6EFF] text-white' 
                  : 'bg-white/5 text-white/70 border border-white/10 hover:border-white/30'
                }
              `}
            >
              {rel}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={disabled || !firstName || !lastName || !dob || !relationship}
        className="w-full py-3 rounded-xl bg-[#1C6EFF] text-white font-bold text-sm hover:bg-[#172DA1] 
          disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        <Check size={16} />
        Add Dependent
      </button>
    </motion.div>
  );
};

// Address input form
const AddressInputForm = ({ onSubmit, disabled }) => {
  const [street, setStreet] = useState('');
  const [apt, setApt] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');

  const handleSubmit = () => {
    if (street && city && state && zip) {
      onSubmit({ street, apt, city, state, zip });
    }
  };

  return (
    <motion.div 
      className="p-5 rounded-2xl bg-white/10 border border-white/20 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <MapPin size={16} className="text-[#1C6EFF]" />
        <span className="text-sm font-bold text-white">New Address</span>
      </div>
      
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
          Street Address
        </label>
        <input
          type="text"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          placeholder="123 Main Street"
          disabled={disabled}
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
            placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]"
        />
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
          Apt/Suite (optional)
        </label>
        <input
          type="text"
          value={apt}
          onChange={(e) => setApt(e.target.value)}
          placeholder="Apt 4B"
          disabled={disabled}
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
            placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]"
        />
      </div>

      <div className="grid grid-cols-5 gap-3">
        <div className="col-span-2">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            City
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Boston"
            disabled={disabled}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
              placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]"
          />
        </div>
        <div className="col-span-1">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            State
          </label>
          <input
            type="text"
            maxLength={2}
            value={state}
            onChange={(e) => setState(e.target.value.toUpperCase())}
            placeholder="MA"
            disabled={disabled}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
              placeholder:text-white/30 text-center focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">
            ZIP
          </label>
          <input
            type="text"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))}
            placeholder="02101"
            disabled={disabled}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white 
              placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]"
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={disabled || !street || !city || !state || !zip}
        className="w-full py-3 rounded-xl bg-[#1C6EFF] text-white font-bold text-sm hover:bg-[#172DA1] 
          disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        <Check size={16} />
        Update Address
      </button>
    </motion.div>
  );
};

// COBRA plans selector
const CobraPlansSelector = ({ onSubmit, disabled }) => {
  const [selectedPlans, setSelectedPlans] = useState(['medical', 'dental']);

  const plans = [
    { id: 'medical', name: 'Medical', provider: 'Blue Cross PPO', premium: 847 },
    { id: 'dental', name: 'Dental', provider: 'Delta Dental', premium: 62 },
    { id: 'vision', name: 'Vision', provider: 'VSP', premium: 18 },
  ];

  const totalPremium = plans
    .filter(p => selectedPlans.includes(p.id))
    .reduce((sum, p) => sum + p.premium, 0);

  const togglePlan = (planId) => {
    setSelectedPlans(prev => 
      prev.includes(planId) 
        ? prev.filter(p => p !== planId)
        : [...prev, planId]
    );
  };

  return (
    <motion.div 
      className="p-5 rounded-2xl bg-white/10 border border-white/20 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Shield size={16} className="text-[#7C3AED]" />
        <span className="text-sm font-bold text-white">Select Coverage</span>
      </div>

      <div className="space-y-2">
        {plans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => togglePlan(plan.id)}
            disabled={disabled}
            className={`
              w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between
              ${selectedPlans.includes(plan.id)
                ? 'border-[#7C3AED] bg-[#7C3AED]/20'
                : 'border-white/20 bg-white/5 hover:border-white/40'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <div className={`
                w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                ${selectedPlans.includes(plan.id) ? 'border-[#7C3AED] bg-[#7C3AED]' : 'border-white/30'}
              `}>
                {selectedPlans.includes(plan.id) && <Check size={12} className="text-white" />}
              </div>
              <div>
                <p className="text-sm font-bold text-white">{plan.name}</p>
                <p className="text-[10px] text-white/60">{plan.provider}</p>
              </div>
            </div>
            <p className="text-lg font-bold text-white">${plan.premium}/mo</p>
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/30">
        <div className="flex items-center justify-between">
          <p className="text-sm text-white/80">Monthly Total:</p>
          <p className="text-2xl font-bold text-white">${totalPremium.toFixed(2)}</p>
        </div>
      </div>

      <button
        onClick={() => onSubmit({ selectedPlans, totalPremium })}
        disabled={disabled || selectedPlans.length === 0}
        className="w-full py-3 rounded-xl bg-[#7C3AED] text-white font-bold text-sm hover:bg-[#6D28D9] 
          disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        <Check size={16} />
        Continue with Selected Plans
      </button>
    </motion.div>
  );
};

// Text input form (for eligibility search, etc.)
const TextInputForm = ({ onSubmit, disabled, placeholder = "Type here...", buttonLabel = "Search" }) => {
  const [value, setValue] = useState('');
  const theme = React.useContext(TimelineThemeContext);
  const light = theme === 'light';

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit({ text: value.trim() });
    }
  };

  return (
    <motion.div 
      className={`p-5 rounded-2xl border space-y-4 ${light ? 'bg-[#F5F7FF] border-[#E1E8FF]' : 'bg-white/10 border-white/20'}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder={placeholder}
          disabled={disabled}
          className={`flex-1 px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#1C6EFF] ${
            light ? 'bg-white border-[#E1E8FF] text-[#172DA1] placeholder:text-[#9AA3C2]' : 'bg-white/10 border-white/20 text-white placeholder:text-white/30'
          }`}
        />
        <button
          onClick={handleSubmit}
          disabled={disabled || !value.trim()}
          className="px-6 py-3 rounded-xl bg-[#1C6EFF] text-white font-bold text-sm hover:bg-[#172DA1] 
            disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {buttonLabel}
        </button>
      </div>
    </motion.div>
  );
};

// =============================================================================
// COMPONENTS
// =============================================================================

// Status configurations
const STATUS_CONFIG = {
  pending: { color: '#9AA3C2', bg: '#F5F7FF', label: 'Pending' },
  searching: { color: '#1C6EFF', bg: '#EDF1FF', label: 'Searching...' },
  found: { color: '#7C3AED', bg: '#F3E8FF', label: 'Found' },
  resolved: { color: '#059669', bg: '#ECFDF5', label: 'Resolved' },
  error: { color: '#DC2626', bg: '#FEF2F2', label: 'Alert' },
};

// Timeline node component
const TimelineNode = ({ status, isActive, isLast, children, delay = 0 }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  
  return (
    <motion.div 
      className="relative flex gap-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="flex flex-col items-center">
        <motion.div 
          className="relative z-10 w-4 h-4 rounded-full border-2 flex items-center justify-center"
          style={{ 
            borderColor: config.color,
            backgroundColor: isActive ? config.color : 'white'
          }}
          animate={isActive ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
        >
          {isActive && (
            <motion.div 
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: config.color }}
              animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </motion.div>
        
        {!isLast && (
          <div className="relative w-0.5 flex-1 min-h-[40px]">
            <div className="absolute inset-0 bg-gradient-to-b from-[#E1E8FF] to-[#E1E8FF]/50" />
            {isActive && (
              <motion.div 
                className="absolute top-0 left-0 right-0 h-8"
                style={{ background: `linear-gradient(to bottom, ${config.color}, transparent)` }}
                animate={{ y: [0, 40], opacity: [1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            )}
          </div>
        )}
      </div>
      
      <div className="flex-1 pb-6">
        <motion.div 
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
          style={{ backgroundColor: config.bg, color: config.color }}
          animate={isActive ? { opacity: [1, 0.7, 1] } : {}}
          transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
        >
          {status === 'searching' && (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
              <Search size={10} />
            </motion.div>
          )}
          {status === 'found' && <Zap size={10} />}
          {status === 'resolved' && <CheckCircle2 size={10} />}
          {status === 'error' && <AlertTriangle size={10} />}
          {config.label}
        </motion.div>
        
        {children}
      </div>
    </motion.div>
  );
};

// Decline card component
const DeclineCard = ({ card }) => {
  return (
    <motion.div 
      className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden shadow-lg shadow-[#172DA1]/5 mb-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="p-4 flex items-center justify-between border-b border-[#E1E8FF]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FEF2F2] to-[#FECACA] flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-[#DC2626]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#172DA1]">{card.merchant}</p>
            <p className="text-xs text-[#7A87B2]">{card.time}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-[#DC2626]">{card.amount}</p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626]">Declined</p>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA]">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] mb-1">Decline Reason</p>
          <p className="text-sm font-medium text-[#991B1B]">{card.reason}</p>
        </div>
        
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#F5F7FF]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2] mb-1">{card.accountType} Balance</p>
            <p className="text-lg font-bold text-[#172DA1]">{card.balance}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2] mb-1">Attempted</p>
            <p className="text-lg font-bold text-[#DC2626]">{card.amount}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Email template component
const EmailTemplate = () => {
  return (
    <motion.div 
      className="bg-white rounded-xl border border-[#E1E8FF] overflow-hidden mt-3 mb-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="px-4 py-2 bg-[#F5F7FF] border-b border-[#E1E8FF] flex items-center gap-2">
        <Mail size={12} className="text-[#7A87B2]" />
        <span className="text-xs font-bold text-[#5D688C]">Draft Email</span>
      </div>
      <div className="p-4 font-mono text-xs text-[#5D688C] space-y-2">
        <p><span className="text-[#9AA3C2]">Subject:</span> Request for detailed bill - Dec 15 visit</p>
        <div className="h-px bg-[#E1E8FF]" />
        <p>Hi,</p>
        <p>I need a detailed bill for my visit on December 15, 2025 so I can get reimbursed. Please send one that lists each charge, not just the total.</p>
        <p className="pt-2">Patient: Sarah Jenkins<br/>DOB: [on file]</p>
        <p>Thank you!</p>
      </div>
    </motion.div>
  );
};

// Action chip component
const ActionChip = ({ children, primary, onClick, icon: Icon, disabled }) => (
  <motion.button
    onClick={onClick}
    disabled={disabled}
    className={`
      inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
      transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
      ${primary 
        ? 'bg-[#172DA1] text-white hover:bg-[#1C6EFF] shadow-lg shadow-[#172DA1]/20' 
        : 'bg-white text-[#5D688C] border border-[#E1E8FF] hover:border-[#172DA1]/30 hover:text-[#172DA1]'
      }
    `}
    whileHover={!disabled ? { scale: 1.02 } : {}}
    whileTap={!disabled ? { scale: 0.98 } : {}}
  >
    {Icon && <Icon size={14} />}
    {children}
  </motion.button>
);

// Workflow selector component (theme from context)
const WorkflowSelector = ({ selectedWorkflow, onSelect, disabled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = React.useContext(TimelineThemeContext);
  const light = theme === 'light';
  const selected = WORKFLOWS[selectedWorkflow];
  const SelectedIcon = selected?.icon || CreditCard;

  return (
    <div className="relative">
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all w-full
          ${light
            ? 'bg-[#F5F7FF] border border-[#E1E8FF] text-[#172DA1] hover:bg-[#EDF1FF]'
            : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <div 
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: selected?.color + '40' }}
        >
          <SelectedIcon size={16} style={{ color: selected?.color }} />
        </div>
        <div className="flex-1 text-left">
          <p className="font-bold">{selected?.label}</p>
          <p className={`text-[10px] ${light ? 'text-[#7A87B2]' : 'opacity-70'}`}>{selected?.code}</p>
        </div>
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-50 shadow-2xl ${
              light ? 'bg-white border border-[#E1E8FF] shadow-xl' : 'bg-[#1a1a2e] border border-white/20'
            }`}
          >
            {Object.values(WORKFLOWS).map((workflow) => {
              const Icon = workflow.icon;
              const isSelected = workflow.id === selectedWorkflow;
              return (
                <button
                  key={workflow.id}
                  onClick={() => { onSelect(workflow.id); setIsOpen(false); }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 text-left transition-all
                    ${light
                      ? (isSelected ? 'bg-[#EDF1FF]' : 'hover:bg-[#F5F7FF]')
                      : (isSelected ? 'bg-white/10' : 'hover:bg-white/5')}
                  `}
                >
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: workflow.color + '30' }}
                  >
                    <Icon size={16} style={{ color: workflow.color }} />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-bold ${light ? 'text-[#172DA1]' : 'text-white'}`}>{workflow.label}</p>
                    <p className={`text-[10px] ${light ? 'text-[#7A87B2]' : 'text-white/60'}`}>{workflow.description}</p>
                  </div>
                  <span className={`text-[10px] font-mono ${light ? 'text-[#9AA3C2]' : 'text-white/40'}`}>{workflow.code}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================

const ConceptTimeline = ({ onViewChange, theme = 'dark', initialWorkflow = null, onClose = null, embedded = false }) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState(initialWorkflow || 'card_declined');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [currentState, setCurrentState] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [freeformInput, setFreeformInput] = useState('');
  const scrollRef = useRef(null);
  const light = theme === 'light';

  // Get current workflow states
  const flowStates = FLOW_STATES[selectedWorkflow];
  const workflow = WORKFLOWS[selectedWorkflow];

  // Start a workflow
  const startWorkflow = (workflowId) => {
    const wf = WORKFLOWS[workflowId];
    const states = FLOW_STATES[workflowId];
    
    setSelectedWorkflow(workflowId);
    setConversationHistory([
      { type: 'user', text: wf.initialMessage },
      { type: 'assistant', stateKey: 'entry', state: states.entry },
    ]);
    setCurrentState('entry');
  };

  // Handle action click
  const handleAction = async (action, formData = null) => {
    if (isProcessing) return;
    
    if (action.next === 'restart') {
      startWorkflow(selectedWorkflow);
      return;
    }

    setIsProcessing(true);

    // Build user message based on action and form data
    let userMessage = action.label;
    if (formData) {
      if (formData.last4) {
        userMessage = `Activate card ending in ****${formData.last4}`;
      } else if (formData.routing) {
        userMessage = `Add bank account ••••${formData.account.slice(-4)} (${formData.accountType})`;
      } else if (formData.bank) {
        userMessage = `Connect ${formData.bank} account`;
      } else if (formData.name) {
        userMessage = `Upload: ${formData.name}`;
      }
    }

    // Add user action as a message
    setConversationHistory(prev => [
      ...prev,
      { type: 'user', text: userMessage },
    ]);

    // Small delay for realism
    await new Promise(r => setTimeout(r, 500));

    // Get next state
    const nextState = flowStates[action.next];
    if (nextState) {
      // Potentially customize the next state with form data
      let customizedState = { ...nextState };
      if (formData && nextState.success) {
        // Could customize success messages with form data if needed
      }

      setConversationHistory(prev => [
        ...prev,
        { type: 'assistant', stateKey: action.next, state: customizedState },
      ]);
      setCurrentState(action.next);

      // Handle auto-advance (for processing states)
      if (nextState.autoAdvance) {
        await new Promise(r => setTimeout(r, nextState.autoAdvance.delay));
        handleAction({ next: nextState.autoAdvance.next, label: 'Processing complete' });
        return;
      }
    }

    setIsProcessing(false);
  };

  // Handle form submissions
  const handleFormSubmit = (formType, formData) => {
    if (formType === 'card_activation') {
      handleAction({ next: 'success', label: 'Activate card' }, formData);
    } else if (formType === 'bank_details') {
      handleAction({ next: 'bank_confirm', label: 'Add bank account' }, formData);
    } else if (formType === 'plaid_connect') {
      handleAction({ next: 'bank_connected', label: 'Connect bank' }, formData);
    } else if (formType === 'file_upload') {
      // Check workflow type to determine the right success state
      if (selectedWorkflow === 'claim_denied') {
        handleAction({ next: 'success', label: 'Upload document' }, formData);
      } else if (selectedWorkflow === 'dependent_verify') {
        handleAction({ next: 'success', label: 'Upload document' }, formData);
      } else if (selectedWorkflow === 'missing_docs') {
        handleAction({ next: 'success', label: 'Upload receipt' }, formData);
      } else if (selectedWorkflow === 'fsa_deadline') {
        handleAction({ next: 'store_opened', label: 'File claim' }, formData);
      } else {
        handleAction({ next: 'processing', label: 'Upload document' }, formData);
      }
    } else if (formType === 'date_picker') {
      // Determine next step based on current workflow
      if (selectedWorkflow === 'cobra_enroll') {
        handleAction({ next: 'coverage_selection', label: 'Set date' }, formData);
      } else if (selectedWorkflow === 'life_event') {
        handleAction({ next: 'baby_changes', label: 'Set date' }, formData);
      } else {
        handleAction({ next: 'success_life_event', label: 'Set date' }, formData);
      }
    } else if (formType === 'dependent_info') {
      handleAction({ next: 'success_life_event', label: 'Add dependent' }, formData);
    } else if (formType === 'address_input') {
      handleAction({ next: 'success_life_event', label: 'Update address' }, formData);
    } else if (formType === 'cobra_plans') {
      handleAction({ next: 'review', label: 'Select plans' }, formData);
    } else if (formType === 'text_input') {
      // For eligibility search, just show a confirmation
      handleAction({ next: 'eligibility_list', label: 'Search' }, formData);
    }
  };

  // Initialize workflow on mount (or when initialWorkflow changes when embedded)
  useEffect(() => {
    startWorkflow(initialWorkflow || 'card_declined');
  }, [initialWorkflow]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversationHistory]);

  // Handle workflow change
  const handleWorkflowChange = (workflowId) => {
    startWorkflow(workflowId);
  };

  // Open-ended chat at bottom (when embedded)
  const handleFreeformSubmit = useCallback(() => {
    const trimmed = freeformInput.trim();
    if (!trimmed) return;
    setFreeformInput('');
    setConversationHistory(prev => [
      ...prev,
      { type: 'user', text: trimmed },
      {
        type: 'assistant',
        stateKey: 'freeform',
        state: {
          status: 'resolved',
          text: "Got it. You can continue with the steps above or ask something else.",
          isComplete: false,
        },
      },
    ]);
  }, [freeformInput]);

  return (
    <TimelineThemeContext.Provider value={theme}>
    <div className={`min-h-screen ${light ? 'bg-gradient-to-b from-[#FDFDFF] to-[#F0F4FF] text-[#172DA1] selection:bg-[#EDF1FF]' : 'bg-gradient-to-br from-[#0F1629] via-[#172DA1] to-[#1C3F80] text-white selection:bg-[#1C6EFF]/30'}`}>
      {/* Dot grid background */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: light ? 'radial-gradient(circle at 1px 1px, rgba(23,45,161,0.08) 1px, transparent 0)' : 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Header: minimal close bar when embedded, full header otherwise */}
      <header className={`relative z-10 px-6 py-4 border-b ${light ? 'border-[#E1E8FF]' : 'border-white/10'}`}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={light ? wexLogoRed : wexLogo} alt="WEX" className="h-6 opacity-90" />
            {!embedded && (
              <>
                <div className={`h-6 w-px ${light ? 'bg-[#E1E8FF]' : 'bg-white/20'}`} />
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#1C6EFF]" />
                  <span className="text-sm font-bold">{light ? 'Timeline' : 'The Timeline'}</span>
                </div>
              </>
            )}
          </div>
          <button
            onClick={onClose || (() => onViewChange?.('explorations'))}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              light ? 'bg-[#EDF1FF] border border-[#E1E8FF] text-[#172DA1] hover:bg-[#E1E8FF]' : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
            }`}
          >
            <ArrowLeft size={14} />
            {embedded ? 'Close' : 'Back'}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-6 py-6">
        <div className="max-w-3xl mx-auto">
          {/* Workflow selector */}
          <div className="mb-6">
            <p className={`text-xs uppercase tracking-wider mb-2 ${light ? 'text-[#7A87B2]' : 'text-white/50'}`}>Select a workflow to explore</p>
            <WorkflowSelector 
              selectedWorkflow={selectedWorkflow}
              onSelect={handleWorkflowChange}
              disabled={isProcessing}
            />
          </div>

          {/* Chat container */}
          <div className={`backdrop-blur-xl rounded-3xl overflow-hidden ${light ? 'bg-white border border-[#E1E8FF]' : 'bg-white/5 border border-white/10'}`}>
            {/* Scrollable content */}
            <div 
              ref={scrollRef}
              className="p-6 md:p-8 max-h-[60vh] overflow-y-auto"
            >
              {/* Timeline */}
              <div className="relative">
                {conversationHistory.map((item, index) => {
                  const isLast = index === conversationHistory.length - 1;
                  const isCurrentAssistant = item.type === 'assistant' && isLast;

                  if (item.type === 'user') {
                    return (
                      <TimelineNode
                        key={index}
                        status="resolved"
                        isActive={false}
                        isLast={isLast}
                        delay={0}
                      >
                        <div className={`p-4 rounded-2xl border ${light ? 'bg-[#EDF1FF] border-[#E1E8FF]' : 'bg-white/10 border-white/10'}`}>
                          <p className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${light ? 'text-[#7A87B2]' : 'text-white/40'}`}>You</p>
                          <p className={light ? 'text-[#172DA1]' : 'text-white/90'}>{item.text}</p>
                        </div>
                      </TimelineNode>
                    );
                  }

                  // Assistant message
                  const state = item.state;
                  return (
                    <TimelineNode
                      key={index}
                      status={state.status}
                      isActive={isCurrentAssistant && !state.isComplete && state.status === 'searching'}
                      isLast={isLast}
                      delay={0}
                    >
                      <div className="space-y-4">
                        {/* Card if present */}
                        {state.card && <DeclineCard card={state.card} />}
                        
                        {/* Email template if present */}
                        {state.showEmailTemplate && <EmailTemplate />}
                        
                        {/* Text content */}
                        {(state.text || state.followUp) && (
                          <p className={`leading-relaxed whitespace-pre-wrap ${light ? 'text-[#5D688C]' : 'text-white/80'}`}>
                            {state.text}
                            {state.followUp && (
                              <>
                                {state.text && '\n\n'}
                                {state.followUp}
                              </>
                            )}
                          </p>
                        )}

                        {/* Interactive forms - only show for current state */}
                        {isCurrentAssistant && state.showForm === 'card_activation' && (
                          <CardActivationForm 
                            onSubmit={(data) => handleFormSubmit('card_activation', data)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showForm === 'bank_details' && (
                          <BankDetailsForm 
                            onSubmit={(data) => handleFormSubmit('bank_details', data)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showPlaidConnect && (
                          <PlaidConnectButton 
                            onConnect={(data) => handleFormSubmit('plaid_connect', data)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showFileUpload && (
                          <FileUploadZone 
                            onUpload={(file) => handleFormSubmit('file_upload', file)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showForm === 'date_picker' && (
                          <DatePickerForm 
                            onSubmit={(data) => handleFormSubmit('date_picker', data)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showForm === 'dependent_info' && (
                          <DependentInfoForm 
                            onSubmit={(data) => handleFormSubmit('dependent_info', data)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showForm === 'address_input' && (
                          <AddressInputForm 
                            onSubmit={(data) => handleFormSubmit('address_input', data)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showCobraPlans && (
                          <CobraPlansSelector 
                            onSubmit={(data) => handleFormSubmit('cobra_plans', data)}
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showForm === 'text_input' && (
                          <TextInputForm 
                            onSubmit={(data) => handleFormSubmit('text_input', data)}
                            placeholder="Search for an item..."
                            disabled={isProcessing}
                          />
                        )}

                        {isCurrentAssistant && state.showEmailTemplate && (
                          <motion.div 
                            className={`p-5 rounded-2xl border space-y-3 ${light ? 'bg-[#F5F7FF] border-[#E1E8FF]' : 'bg-white/10 border-white/20'}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <Mail size={16} className="text-[#1C6EFF]" />
                              <span className={`text-sm font-bold ${light ? 'text-[#172DA1]' : 'text-white'}`}>Email Template</span>
                            </div>
                            <div className={`p-4 rounded-xl border text-sm font-mono whitespace-pre-line ${light ? 'bg-white border-[#E1E8FF] text-[#5D688C]' : 'bg-slate-900/50 border-white/10 text-white/80'}`}>
                              <p className={`font-bold ${light ? 'text-[#172DA1]' : 'text-white'}`}>Subject: I need a receipt for my Dec 28 visit</p>
                              <br />
                              <p>Hi,</p>
                              <br />
                              <p>I need a receipt for my visit on December 28, 2025 so I can get reimbursed.</p>
                              <br />
                              <p>Please include:</p>
                              <p>• Your name and address</p>
                              <p>• Date of the visit</p>
                              <p>• What the visit was for</p>
                              <p>• Amount I paid</p>
                              <br />
                              <p>Patient: Sarah Jenkins</p>
                              <br />
                              <p>Thank you!</p>
                            </div>
                          </motion.div>
                        )}
                        
                        {/* Success indicator */}
                        {state.success && !state.isComplete && (
                          <motion.div 
                            className="p-4 rounded-xl bg-[#059669]/20 border border-[#059669]/30 flex items-center gap-3"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                          >
                            <div className="w-8 h-8 rounded-full bg-[#059669] flex items-center justify-center">
                              <CheckCircle2 size={16} className="text-white" />
                            </div>
                            <p className={`text-sm font-medium ${light ? 'text-[#059669]' : 'text-[#A7F3D0]'}`}>
                              Task completed successfully
                            </p>
                          </motion.div>
                        )}
                        
                        {/* Regular actions - only show for current state if no form or as secondary actions */}
                        {isCurrentAssistant && state.actions && !state.autoAdvance && !state.showForm && !state.showPlaidConnect && !state.showFileUpload && !state.showCobraPlans && !state.showEmailTemplate && (
                          <motion.div 
                            className="flex flex-wrap gap-2 pt-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            {state.actions.map((action) => (
                              <ActionChip
                                key={action.id}
                                primary={action.primary}
                                icon={action.icon}
                                onClick={() => handleAction(action)}
                                disabled={isProcessing}
                              >
                                {action.label}
                              </ActionChip>
                            ))}
                          </motion.div>
                        )}

                        {/* Form secondary actions (like "what's on file?" when form is shown) */}
                        {isCurrentAssistant && state.formActions && (
                          <motion.div 
                            className="flex flex-wrap gap-2 pt-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            {state.formActions.map((action) => (
                              <ActionChip
                                key={action.id}
                                primary={false}
                                icon={action.icon}
                                onClick={() => handleAction(action)}
                                disabled={isProcessing}
                              >
                                {action.label}
                              </ActionChip>
                            ))}
                          </motion.div>
                        )}
                      </div>
                    </TimelineNode>
                  );
                })}

                {/* Processing indicator */}
                {isProcessing && (
                  <motion.div 
                    className={`flex items-center gap-3 p-4 ${light ? 'text-[#7A87B2]' : 'text-white/60'}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div 
                      className="w-2 h-2 rounded-full bg-[#1C6EFF]"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <span className="text-sm">Processing...</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Sticky bottom chat input when embedded */}
          {embedded && (
            <div className={`sticky bottom-0 left-0 right-0 p-4 border-t ${light ? 'bg-[#FDFDFF] border-[#E1E8FF]' : 'bg-[#0F1629]/95 border-white/10 backdrop-blur'}`}>
              <div className="max-w-4xl mx-auto flex gap-2">
                <input
                  type="text"
                  value={freeformInput}
                  onChange={(e) => setFreeformInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleFreeformSubmit())}
                  placeholder="Ask or type a message…"
                  className={`flex-1 px-4 py-3 rounded-xl text-sm outline-none ${
                    light
                      ? 'bg-[#EDF1FF] border border-[#E1E8FF] text-[#172DA1] placeholder:text-[#7A87B2]'
                      : 'bg-white/10 border border-white/20 text-white placeholder:text-white/50'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleFreeformSubmit}
                  disabled={!freeformInput.trim()}
                  className={`p-3 rounded-xl transition-all ${
                    freeformInput.trim()
                      ? 'bg-[#1C6EFF] text-white hover:bg-[#1557D6]'
                      : light ? 'bg-[#E1E8FF] text-[#7A87B2] cursor-not-allowed' : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                  aria-label="Send"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Pattern notes (hidden when embedded) */}
          {!embedded && (
            <motion.div 
              className="mt-6 grid grid-cols-4 gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {[
                { label: 'Status Pills', desc: 'State indicators' },
                { label: 'Timeline Spine', desc: 'Visual flow' },
                { label: 'Branching', desc: 'User choices' },
                { label: 'Multi-workflow', desc: '4 scenarios' },
              ].map((pattern, i) => (
                <div key={i} className={`p-3 rounded-xl text-center ${light ? 'bg-[#F5F7FF] border border-[#E1E8FF]' : 'bg-white/5 border border-white/10'}`}>
                  <p className={`text-xs font-bold mb-1 ${light ? 'text-[#172DA1]' : 'text-white/80'}`}>{pattern.label}</p>
                  <p className={`text-[10px] ${light ? 'text-[#7A87B2]' : 'text-white/40'}`}>{pattern.desc}</p>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </main>
    </div>
    </TimelineThemeContext.Provider>
  );
};

export default ConceptTimeline;
