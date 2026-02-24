const SESSIONS_KEY = "wex_agent_sessions_v1";
const ACTIVE_KEY = "wex_agent_active_session_v1";

// ---------------------------------------------------------------------------
// Persistence helpers
// ---------------------------------------------------------------------------

function loadAll() {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persistAll(sessions) {
  try {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  } catch {
    /* quota exceeded */
  }
}

// ---------------------------------------------------------------------------
// Session factory
// ---------------------------------------------------------------------------

export function createSession(opts = {}) {
  return {
    id: opts.id || `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    status: "active",
    title: opts.title || "New conversation",
    goal: opts.goal || null,
    messages: [],
    toolCalls: [],
    context: {
      userGoal: opts.goal || null,
      discoveredFacts: [],
      ...opts.context,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Session message helpers
// ---------------------------------------------------------------------------

export function addMessage(session, msg) {
  session.messages.push(msg);
  session.updatedAt = new Date().toISOString();
  return session;
}

export function addToolCall(session, toolCall) {
  session.toolCalls.push({
    ...toolCall,
    timestamp: new Date().toISOString(),
  });
  session.updatedAt = new Date().toISOString();
  return session;
}

function compactToolPayload(value, depth = 0) {
  if (depth > 3) return "[trimmed]";

  if (Array.isArray(value)) {
    const maxItems = 4;
    if (value.length <= maxItems) {
      return value.map((item) => compactToolPayload(item, depth + 1));
    }
    return {
      items: value.slice(0, maxItems).map((item) => compactToolPayload(item, depth + 1)),
      truncated_count: value.length - maxItems,
    };
  }

  if (value && typeof value === "object") {
    const out = {};
    for (const [key, v] of Object.entries(value)) {
      out[key] = compactToolPayload(v, depth + 1);
    }
    return out;
  }

  return value;
}

export function getMessagesForLLM(session, maxMessages = 16) {
  return session.messages.slice(-maxMessages).map((msg) => {
    if (msg?.role === "tool" && typeof msg.content === "string") {
      try {
        const parsed = JSON.parse(msg.content);
        return {
          ...msg,
          // Keep tool context compact but syntactically valid for the model.
          content: JSON.stringify(compactToolPayload(parsed)),
        };
      } catch {
        // If payload is not valid JSON, keep a bounded raw preview.
      }

      return {
        ...msg,
        content: msg.content.length > 1200 ? `${msg.content.slice(0, 1200)}…` : msg.content,
      };
    }
    return msg;
  });
}

// ---------------------------------------------------------------------------
// Checkpoint / resume  (localStorage)
// ---------------------------------------------------------------------------

export function saveSession(session) {
  const all = loadAll();
  all[session.id] = {
    ...session,
    updatedAt: new Date().toISOString(),
  };
  persistAll(all);
}

export function loadSession(sessionId) {
  const all = loadAll();
  return all[sessionId] || null;
}

export function listSessions(filter) {
  const all = loadAll();
  let entries = Object.values(all);

  if (filter?.status) {
    entries = entries.filter((s) => s.status === filter.status);
  }

  entries.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  return entries;
}

export function deleteSession(sessionId) {
  const all = loadAll();
  delete all[sessionId];
  persistAll(all);
}

export function pauseSession(session) {
  session.status = "paused";
  saveSession(session);
  return session;
}

export function completeSession(session) {
  session.status = "completed";
  saveSession(session);
  return session;
}

// ---------------------------------------------------------------------------
// Active session tracking
// ---------------------------------------------------------------------------

export function setActiveSessionId(id) {
  if (!id) {
    localStorage.removeItem(ACTIVE_KEY);
    return;
  }
  localStorage.setItem(ACTIVE_KEY, id);
}

export function getActiveSessionId() {
  return localStorage.getItem(ACTIVE_KEY) || null;
}

export function clearActiveSessionId() {
  localStorage.removeItem(ACTIVE_KEY);
}

// ---------------------------------------------------------------------------
// Open-loop-style listing (paused sessions)
// ---------------------------------------------------------------------------

export function getOpenLoops() {
  return listSessions({ status: "paused" }).map((s) => ({
    sessionId: s.id,
    title: s.title,
    goal: s.goal,
    lastToolCalls: s.toolCalls.slice(-3),
    updatedAt: s.updatedAt,
    messageCount: s.messages.length,
    discoveredFacts: s.context?.discoveredFacts || [],
  }));
}

// ---------------------------------------------------------------------------
// Store-level reset
// ---------------------------------------------------------------------------

export function clearAllSessions() {
  localStorage.removeItem(SESSIONS_KEY);
  localStorage.removeItem(ACTIVE_KEY);
}
