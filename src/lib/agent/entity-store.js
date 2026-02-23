const STORE_KEY = "wex_agent_entities_v2";

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persist(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* quota exceeded — degrade silently */
  }
}

// ---------------------------------------------------------------------------
// Seed data — mirrors the mock values from reactive-flows.js but as proper
// entities with cross-references.
// ---------------------------------------------------------------------------

const SEED = {
  claims: [
    {
      id: "9471",
      provider: "Dental Excellence",
      amount: 340.0,
      status: "denied",
      denialReason: "Documentation insufficient",
      denialCode: "DOC_INSUFF",
      reversalProbability: 73,
      suggestedDocument: "itemized_statement",
      serviceDate: "2025-12-28",
      filedDate: "2026-01-05",
      accountId: "fsa_001",
      documents: [],
    },
    {
      id: "8832",
      provider: "City Medical Group",
      amount: 1250.0,
      status: "approved",
      denialReason: null,
      denialCode: null,
      reversalProbability: null,
      suggestedDocument: null,
      serviceDate: "2025-11-15",
      filedDate: "2025-11-20",
      accountId: "hsa_001",
      documents: ["doc_001"],
    },
    {
      id: "9102",
      provider: "QuickCare Urgent",
      amount: 185.0,
      status: "pending",
      denialReason: null,
      denialCode: null,
      reversalProbability: null,
      suggestedDocument: null,
      serviceDate: "2026-01-30",
      filedDate: "2026-02-02",
      accountId: "fsa_001",
      documents: [],
    },
    {
      id: "9290",
      provider: "Lakeside Eye Care",
      amount: 275.0,
      status: "approved",
      denialReason: null,
      denialCode: null,
      reversalProbability: null,
      suggestedDocument: null,
      serviceDate: "2026-01-10",
      filedDate: "2026-01-12",
      accountId: "hsa_001",
      documents: ["doc_002"],
    },
    {
      id: "9588",
      provider: "Bright Smile Orthodontics",
      amount: 1800.0,
      status: "in_review",
      denialReason: null,
      denialCode: null,
      reversalProbability: null,
      suggestedDocument: null,
      serviceDate: "2026-02-05",
      filedDate: "2026-02-08",
      accountId: "fsa_001",
      documents: ["doc_003"],
    },
  ],

  accounts: [
    {
      id: "fsa_001",
      type: "FSA",
      label: "Healthcare FSA",
      balance: 1247.63,
      ytdSpent: 1602.37,
      annualElection: 2850.0,
      planYearEnd: "2026-12-31",
      cardLast4: "4821",
      cardStatus: "active",
      hint: "Use by plan year end",
    },
    {
      id: "hsa_001",
      type: "HSA",
      label: "Health Savings Account",
      balance: 4847.22,
      ytdContributions: 1950.0,
      employerContribution: 750.0,
      annualLimit: 4300.0,
      investmentBalance: 2310.0,
      cardLast4: "8192",
      cardStatus: "active",
      hint: "Includes employer contributions",
    },
    {
      id: "hra_001",
      type: "HRA",
      label: "Health Reimbursement Arrangement",
      balance: 1500.0,
      annualAllowance: 2000.0,
      ytdUsed: 500.0,
      cardLast4: null,
      cardStatus: null,
      hint: "Employer-funded — no card",
    },
    {
      id: "cbt_001",
      type: "Commuter",
      label: "Commuter Transit",
      balance: 135.0,
      monthlyElection: 315.0,
      cardLast4: "6734",
      cardStatus: "active",
      hint: "Pre-tax transit & parking",
    },
  ],

  transactions: [
    {
      id: "txn_001",
      accountId: "fsa_001",
      merchant: "CVS Pharmacy",
      amount: 127.5,
      status: "declined",
      declineReason: "Insufficient funds (FSA)",
      category: "Prescription",
      timestamp: "2026-02-19T14:34:00Z",
    },
    {
      id: "txn_002",
      accountId: "hsa_001",
      merchant: "Walgreens",
      amount: 34.99,
      status: "approved",
      declineReason: null,
      category: "Prescription",
      timestamp: "2026-02-17T10:12:00Z",
    },
    {
      id: "txn_003",
      accountId: "fsa_001",
      merchant: "Target",
      amount: 67.23,
      status: "declined",
      declineReason: "Transaction not eligible",
      category: "Retail",
      timestamp: "2026-02-19T15:15:00Z",
    },
    {
      id: "txn_004",
      accountId: "hsa_001",
      merchant: "City Medical Group",
      amount: 150.0,
      status: "approved",
      declineReason: null,
      category: "Office Visit",
      timestamp: "2026-02-14T09:00:00Z",
    },
    {
      id: "txn_005",
      accountId: "hsa_001",
      merchant: "Quest Diagnostics",
      amount: 89.0,
      status: "approved",
      declineReason: null,
      category: "Lab Work",
      timestamp: "2026-02-10T11:30:00Z",
    },
    {
      id: "txn_006",
      accountId: "fsa_001",
      merchant: "Rite Aid",
      amount: 22.47,
      status: "approved",
      declineReason: null,
      category: "OTC Health",
      timestamp: "2026-02-12T16:45:00Z",
    },
    {
      id: "txn_007",
      accountId: "cbt_001",
      merchant: "Metro Transit Authority",
      amount: 127.0,
      status: "approved",
      declineReason: null,
      category: "Transit",
      timestamp: "2026-02-01T07:20:00Z",
    },
    {
      id: "txn_008",
      accountId: "hsa_001",
      merchant: "MedExpress Urgent Care",
      amount: 200.0,
      status: "approved",
      declineReason: null,
      category: "Urgent Care",
      timestamp: "2026-01-28T18:15:00Z",
    },
    {
      id: "txn_009",
      accountId: "fsa_001",
      merchant: "Bright Smile Orthodontics",
      amount: 450.0,
      status: "approved",
      declineReason: null,
      category: "Dental",
      timestamp: "2026-01-22T14:00:00Z",
    },
  ],

  bankAccounts: [
    {
      id: "bank_001",
      bankName: "Chase",
      routingNumber: "021000021",
      last4: "7892",
      type: "checking",
      isDefault: true,
      status: "active",
      addedAt: "2025-06-15T10:00:00Z",
    },
  ],

  documents: [
    {
      id: "doc_001",
      claimId: "8832",
      type: "receipt",
      fileName: "city_medical_receipt.pdf",
      uploadedAt: "2025-11-20T09:00:00Z",
    },
    {
      id: "doc_002",
      claimId: "9290",
      type: "receipt",
      fileName: "lakeside_eye_receipt.pdf",
      uploadedAt: "2026-01-12T10:00:00Z",
    },
    {
      id: "doc_003",
      claimId: "9588",
      type: "eob",
      fileName: "orthodontics_eob.pdf",
      uploadedAt: "2026-02-08T15:30:00Z",
    },
  ],

  cobraPlans: [
    {
      id: "cobra_med",
      planName: "Blue Cross PPO",
      type: "medical",
      premium: 847.0,
      enrolled: false,
      effectiveDate: null,
    },
    {
      id: "cobra_dental",
      planName: "Delta Dental",
      type: "dental",
      premium: 62.0,
      enrolled: false,
      effectiveDate: null,
    },
    {
      id: "cobra_vision",
      planName: "VSP",
      type: "vision",
      premium: 18.0,
      enrolled: false,
      effectiveDate: null,
    },
  ],

  notifications: [
    {
      id: "notif_001",
      event: "claim_update",
      relatedId: "9588",
      channel: "email",
      status: "sent",
      message: "Your orthodontics claim is under review",
      createdAt: "2026-02-09T08:00:00Z",
    },
    {
      id: "notif_002",
      event: "low_balance",
      relatedId: "fsa_001",
      channel: "push",
      status: "sent",
      message: "Your FSA balance is running low",
      createdAt: "2026-02-15T12:00:00Z",
    },
  ],

  userProfile: {
    name: "Sarah Jenkins",
    email: "sarah.jenkins@example.com",
    employeeId: "WEX-2024-8391",
    employer: "Acme Corp",
    enrollmentDeadline: "2026-11-15",
    planYear: "2026",
    dependents: [
      { name: "Mark Jenkins", relationship: "Spouse" },
      { name: "Emma Jenkins", relationship: "Child", age: 8 },
    ],
    preferences: { notifications: "email", language: "en" },
    agentNotes: [],
  },
};

// ---------------------------------------------------------------------------
// Store singleton
// ---------------------------------------------------------------------------

let _state = null;

function state() {
  if (!_state) {
    _state = load() || structuredClone(SEED);
  }
  return _state;
}

function save() {
  persist(state());
}

// ---------------------------------------------------------------------------
// Generic CRUD helpers
// ---------------------------------------------------------------------------

function collectionCRUD(collectionKey, idField = "id") {
  return {
    list(filter) {
      let items = state()[collectionKey];
      if (filter) {
        items = items.filter((item) =>
          Object.entries(filter).every(([k, v]) => item[k] === v),
        );
      }
      return structuredClone(items);
    },

    get(id) {
      const item = state()[collectionKey].find((i) => i[idField] === id);
      return item ? structuredClone(item) : null;
    },

    create(data) {
      const id = data[idField] || `${collectionKey}_${Date.now()}`;
      const record = { ...data, [idField]: id };
      state()[collectionKey].push(record);
      save();
      return structuredClone(record);
    },

    update(id, patch) {
      const coll = state()[collectionKey];
      const idx = coll.findIndex((i) => i[idField] === id);
      if (idx === -1) return null;
      coll[idx] = { ...coll[idx], ...patch };
      save();
      return structuredClone(coll[idx]);
    },

    delete(id) {
      const coll = state()[collectionKey];
      const idx = coll.findIndex((i) => i[idField] === id);
      if (idx === -1) return false;
      coll.splice(idx, 1);
      save();
      return true;
    },
  };
}

// ---------------------------------------------------------------------------
// Exported entity APIs
// ---------------------------------------------------------------------------

export const claims = collectionCRUD("claims");
export const accounts = collectionCRUD("accounts");
export const transactions = collectionCRUD("transactions");
export const bankAccounts = collectionCRUD("bankAccounts");
export const documents = collectionCRUD("documents");
export const cobraPlans = collectionCRUD("cobraPlans");
export const notifications = collectionCRUD("notifications");

// User profile is a singleton, not a collection.
export const userProfile = {
  get() {
    return structuredClone(state().userProfile);
  },
  update(patch) {
    state().userProfile = { ...state().userProfile, ...patch };
    save();
    return structuredClone(state().userProfile);
  },
  addNote(note) {
    state().userProfile.agentNotes.push({
      text: note,
      timestamp: new Date().toISOString(),
    });
    save();
  },
};

// ---------------------------------------------------------------------------
// Store-level utilities
// ---------------------------------------------------------------------------

export function resetStore() {
  _state = structuredClone(SEED);
  save();
}

export function getDataBindingContext() {
  const s = state();
  const ctx = {};
  for (const a of s.accounts) {
    const key = a.type.toLowerCase();
    ctx[`${key}.balance`] = `$${a.balance.toFixed(2)}`;
    ctx[`${key}.label`] = a.label;
    ctx[`${key}.annualElection`] = a.annualElection ? `$${a.annualElection.toFixed(2)}` : null;
    ctx[`${key}.cardLast4`] = a.cardLast4;
    ctx[`${key}.cardStatus`] = a.cardStatus;
    ctx[`accounts.${a.id}.balance`] = `$${a.balance.toFixed(2)}`;
    ctx[`accounts.${key}.balance`] = `$${a.balance.toFixed(2)}`;
  }
  ctx["user.name"] = s.userProfile.name;
  ctx["user.email"] = s.userProfile.email;
  ctx["user.employer"] = s.userProfile.employer;
  ctx["claims.total"] = String(s.claims.length);
  return ctx;
}

export function getStoreSummary() {
  const s = state();
  return {
    claims: s.claims.length,
    claimsByStatus: s.claims.reduce((acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1;
      return acc;
    }, {}),
    accounts: s.accounts.map((a) => ({
      type: a.type,
      balance: a.balance,
      cardStatus: a.cardStatus,
    })),
    transactions: s.transactions.length,
    bankAccounts: s.bankAccounts.length,
    documents: s.documents.length,
    cobraPlans: s.cobraPlans.length,
    notifications: s.notifications.length,
    userName: s.userProfile.name,
    employer: s.userProfile.employer || null,
    dependents: s.userProfile.dependents?.length || 0,
  };
}
