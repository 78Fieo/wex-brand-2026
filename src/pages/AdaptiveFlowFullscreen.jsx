import React, { useState, useCallback, useRef, useEffect, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  RotateCcw,
  Send,
  ArrowUp,
  X,
  ChevronRight,
  AlertCircle,
  CreditCard,
  FileX,
  Building2,
  Heart,
  CheckCircle2,
  Check,
  Clock,
  Paperclip,
  Wrench,
  ChevronDown,
  Database,
  Loader2,
} from "lucide-react";
import { JSONUIProvider, Renderer, flatToTree } from "@json-render/react";
import { jsonRenderRegistry } from "../components/json-render/registry";
import { AIGlowBorder } from "@/components/ui/moving-border";
import SiriOrb from "@/components/ui/smoothui/siri-orb/index.jsx";
import { wexOrbColors } from "@/components/ui/smoothui/siri-orb/design-system-colors";
import { createAgent } from "../lib/agent/runtime";
import { resetStore, getDataBindingContext } from "../lib/agent/entity-store";
import wexLogoRed from "../assets/wex_logo_red.svg";
import {
  getOpenLoops,
  loadSession,
  deleteSession,
  clearAllSessions,
  setActiveSessionId,
  getActiveSessionId,
  clearActiveSessionId,
} from "../lib/agent/session";

// ---------------------------------------------------------------------------
// Goal cards — replace scripted workflow picker with natural-language goals
// ---------------------------------------------------------------------------

const GOAL_CARDS = [
  {
    id: "claim_denied",
    label: "Claim Denied",
    icon: FileX,
    description: "Appeal a denied claim",
    goal: "I have a denied claim that I need help appealing. Can you look into it?",
    gradient: "bg-gradient-to-br from-[#C8102E] to-[#8b0a19]",
    iconShadow: "shadow-[#C8102E]/40",
  },
  {
    id: "card_declined",
    label: "Card Declined",
    icon: CreditCard,
    description: "Resolve a declined transaction",
    goal: "My benefits card was just declined. Can you help me figure out why and fix it?",
    gradient: "bg-gradient-to-br from-[#1C6EFF] to-[#172DA1]",
    iconShadow: "shadow-[#172DA1]/40",
  },
  {
    id: "add_bank",
    label: "Add Bank Account",
    icon: Building2,
    description: "Set up direct deposit",
    goal: "I want to add a bank account for direct deposit reimbursements.",
    gradient: "bg-gradient-to-br from-[#4F46E5] to-[#172DA1]",
    iconShadow: "shadow-indigo-500/40",
  },
  {
    id: "cobra_enroll",
    label: "COBRA Enrollment",
    icon: Heart,
    description: "Continue your coverage",
    goal: "I need to continue my health coverage through COBRA after leaving my job.",
    gradient: "bg-gradient-to-br from-[#00C48C] to-[#009a70]",
    iconShadow: "shadow-emerald-500/40",
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Humanized narrative sentences shown in the Thinking block header
const THINKING_NARRATIVES = {
  list_claims: "Looking through your claims history...",
  get_claim: "Pulling up the claim details...",
  submit_appeal: "Filing your appeal with the insurance provider...",
  update_claim_status: "Updating your claim status...",
  get_account_balances: "Checking your current account balances...",
  get_account_details: "Retrieving your account information...",
  list_transactions: "Reviewing your recent transactions...",
  get_transaction: "Looking up that specific transaction...",
  list_bank_accounts: "Checking your connected bank accounts...",
  add_bank_account: "Securely connecting your bank account...",
  set_default_bank: "Updating your default bank account...",
  upload_document: "Uploading the document to your claim...",
  list_documents: "Checking your uploaded documents...",
  lock_card: "Locking your benefits card for security...",
  unlock_card: "Unlocking your benefits card...",
  get_cobra_options: "Finding your COBRA continuation options...",
  enroll_cobra: "Processing your COBRA enrollment...",
  set_notification: "Configuring your notification preferences...",
};

const TOOL_LABELS = {
  list_claims: "Checking claims",
  get_claim: "Looking up claim details",
  submit_appeal: "Submitting appeal",
  update_claim_status: "Updating claim",
  get_account_balances: "Checking account balances",
  get_account_details: "Getting account details",
  list_transactions: "Reviewing transactions",
  get_transaction: "Looking up transaction",
  list_bank_accounts: "Checking bank accounts",
  add_bank_account: "Adding bank account",
  set_default_bank: "Setting default bank",
  upload_document: "Uploading document",
  list_documents: "Checking documents",
  lock_card: "Locking card",
  unlock_card: "Unlocking card",
  get_cobra_options: "Getting COBRA options",
  enroll_cobra: "Processing enrollment",
  set_notification: "Setting notification",
  complete: "Finalizing response",
};

function toJsonRenderTree(uiCard) {
  if (!uiCard) return null;
  if (Array.isArray(uiCard)) return flatToTree(uiCard);
  const rootId = "root";
  const elements = [
    { key: rootId, type: uiCard.type, props: uiCard.props || {}, parentKey: null },
  ];
  if (uiCard.children) {
    uiCard.children.forEach((child, idx) => {
      elements.push({
        key: `${rootId}-${idx}`,
        type: child.type,
        props: child.props || {},
        parentKey: rootId,
      });
    });
  }
  return flatToTree(elements);
}

// ---------------------------------------------------------------------------
// Tool-call pill (collapsible visibility into what the agent is doing)
// ---------------------------------------------------------------------------

function ToolCallPill({ name, args, result, isActive }) {
  const [expanded, setExpanded] = useState(false);
  const label = TOOL_LABELS[name] || name;

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
          isActive
            ? "bg-[#172DA1]/10 text-[#172DA1] border border-[#172DA1]/20 animate-pulse"
            : result?.error
              ? "bg-[#FFF0F2] text-[#C8102E] border border-[#FFD6DB]"
              : "bg-[#F5F7FF] text-[#5D688C] border border-[#E1E8FF]"
        }`}
      >
        {isActive ? (
          <Loader2 className="w-3 h-3 animate-spin" />
        ) : (
          <Wrench className="w-3 h-3" />
        )}
        {label}
        {!isActive && (
          <ChevronDown
            className={`w-3 h-3 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        )}
      </button>
      {expanded && !isActive && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-1 px-3 py-2 rounded-lg bg-[#F5F8FF] border border-[#E1E8FF] text-[10px] font-mono text-[#7A87B2] overflow-x-auto max-h-32 overflow-y-auto"
        >
          {args && Object.keys(args).length > 0 && (
            <div className="mb-1">
              <span className="text-[#B1C0EE]">args: </span>
              {JSON.stringify(args, null, 1)}
            </div>
          )}
          {result && (
            <div>
              <span className="text-[#B1C0EE]">result: </span>
              {typeof result === "string"
                ? result
                : JSON.stringify(result, null, 1)?.slice(0, 400)}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Thinking block — Perplexity-style collapsible reasoning panel
// ---------------------------------------------------------------------------

function ThinkingBlock({ toolCalls, activeToolId, isLoading }) {
  const [expanded, setExpanded] = useState(false);

  const activeTool = toolCalls.find((tc) => tc.id === activeToolId);
  const currentTool = activeTool ?? toolCalls[toolCalls.length - 1];

  const narrative = currentTool
    ? (THINKING_NARRATIVES[currentTool.name] ?? `Working on ${TOOL_LABELS[currentTool.name] ?? currentTool.name}...`)
    : "Thinking...";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3 sm:gap-4 mb-6"
    >
      {/* Avatar */}
      <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-[0.8rem] bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#172DA1]/20 ring-1 ring-inset ring-white/20 mt-0.5">
        <div className="absolute inset-0 rounded-[0.8rem] bg-gradient-to-b from-white/30 to-transparent opacity-60 pointer-events-none" />
        <Sparkles className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white relative z-10" />
      </div>

      {/* Collapsible block */}
      <div className="flex-1 bg-white/90 backdrop-blur-md border border-white/80 rounded-[1.5rem] rounded-tl-[0.4rem] shadow-sm overflow-hidden">
        {/* Header — always visible, click to toggle */}
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="w-full flex items-center gap-3 px-5 py-4 text-left"
        >
          {/* Perplexity-style animated ping dot */}
          {isLoading ? (
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#172DA1] opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#172DA1]" />
            </span>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C48C] flex-shrink-0" />
          )}

          {/* Narrative sentence */}
          <span className="flex-1 text-[15px] leading-snug text-[#172DA1]">
            {narrative}
          </span>

          {/* Step count + expand toggle */}
          <span className="text-[11px] font-medium text-[#7A87B2] mr-1 flex-shrink-0">
            {toolCalls.length} {toolCalls.length === 1 ? "step" : "steps"}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#B1C0EE] transition-transform duration-200 flex-shrink-0 ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        {/* Expanded pills */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-[#E1E8FF]/50"
            >
              <div className="px-5 py-4 flex flex-wrap gap-1.5">
                {toolCalls.map((tc) => (
                  <ToolCallPill
                    key={tc.id}
                    name={tc.name}
                    args={tc.args}
                    result={tc.result}
                    isActive={tc.id === activeToolId}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function AdaptiveFlowFullscreen({ onViewChange, onClose, initialGoal }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(!initialGoal);
  const [openLoops, setOpenLoops] = useState([]);
  const [toolCalls, setToolCalls] = useState([]);
  const [activeToolId, setActiveToolId] = useState(null);

  const agentRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Refresh paused sessions as "open loops"
  const refreshOpenLoops = useCallback(() => {
    setOpenLoops(getOpenLoops());
  }, []);

  const upsertStreamingAssistantMessage = useCallback(({ content, streamId, done = false }) => {
    if (!content) return;
    const stableStreamId = streamId || `asst_stream_${Date.now()}`;

    setMessages((prev) => {
      const idx = prev.findIndex((m) => m.streamId === stableStreamId);
      if (idx === -1) {
        return [
          ...prev,
          {
            id: stableStreamId,
            streamId: stableStreamId,
            role: "assistant",
            text: content,
            isStreaming: !done,
          },
        ];
      }

      const next = [...prev];
      next[idx] = {
        ...next[idx],
        text: content,
        isStreaming: !done,
      };
      return next;
    });
    setIsLoading(false);
  }, []);

  const finalizeAssistantMessage = useCallback(({ message, actions, ui_card, streamId }) => {
    setMessages((prev) => {
      if (streamId) {
        const idx = prev.findIndex((m) => m.streamId === streamId);
        if (idx !== -1) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            text: message ?? next[idx].text,
            actions: actions || [],
            uiCard: ui_card || null,
            isStreaming: false,
          };
          return next;
        }
      }

      return [
        ...prev,
        {
          id: Date.now(),
          role: "assistant",
          text: message,
          actions: actions || [],
          uiCard: ui_card || null,
        },
      ];
    });
    setIsLoading(false);
    setActiveToolId(null);
    refreshOpenLoops();
  }, [refreshOpenLoops]);

  // ---- Create agent and wire events ----
  const getAgent = useCallback(() => {
    if (agentRef.current) return agentRef.current;

    const agent = createAgent();
    const bus = agent.getEventBus();

    bus.on("thinking", () => {
      setIsLoading(true);
    });

    bus.on("tool_call", ({ name, args, id }) => {
      setToolCalls((prev) => [
        ...prev,
        { id: id || `tc_${Date.now()}`, name, args, result: null },
      ]);
      setActiveToolId(id || `tc_${Date.now()}`);
    });

    bus.on("tool_result", ({ name, result, id }) => {
      setToolCalls((prev) =>
        prev.map((tc) =>
          (tc.id === id || tc.name === name) && tc.result === null
            ? { ...tc, result }
            : tc,
        ),
      );
      setActiveToolId(null);
    });

    bus.on("text", upsertStreamingAssistantMessage);
    bus.on("complete", finalizeAssistantMessage);

    bus.on("error", ({ message: errMsg }) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "assistant",
          text: errMsg || "Something went wrong. Please try again.",
          isError: true,
        },
      ]);
      setIsLoading(false);
      setActiveToolId(null);
    });

    bus.on("reset", () => {
      setMessages([]);
      setToolCalls([]);
      setIsLoading(false);
      setShowPicker(true);
      setActiveToolId(null);
    });

    agentRef.current = agent;
    return agent;
  }, [refreshOpenLoops]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, toolCalls, isLoading]);

  // Focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Load open loops on mount
  useEffect(() => {
    refreshOpenLoops();
  }, [refreshOpenLoops]);

  // Auto-start with initialGoal when embedded (e.g. from concept cards overlay)
  const initialGoalFired = useRef(false);
  useEffect(() => {
    if (!initialGoal || initialGoalFired.current) return;
    initialGoalFired.current = true;

    setShowPicker(false);
    setMessages([{ id: Date.now(), role: "user", text: initialGoal }]);
    setToolCalls([]);

    const agent = getAgent();
    const session = agent.getSession();
    session.title = initialGoal.slice(0, 60);
    session.goal = initialGoal;
    setActiveSessionId(session.id);
    agent.send(initialGoal);
  }, [initialGoal, getAgent]);

  // Resume active session on mount
  useEffect(() => {
    const activeId = getActiveSessionId();
    if (!activeId) return;
    const saved = loadSession(activeId);
    if (saved && saved.status === "paused") {
      const agent = createAgent(saved);
      const bus = agent.getEventBus();
      wireAgentBus(bus);
      agentRef.current = agent;

      const uiMessages = saved.messages
        .filter((m) => m.role === "user" || m.role === "assistant")
        .map((m, i) => ({
          id: Date.now() + i,
          role: m.role,
          text: m.content || m.__actions ? m.content : m.content,
          actions: m.__actions || [],
          uiCard: m.__uiCard || null,
          isActionClick: false,
        }));

      if (uiMessages.length > 0) {
        setMessages(uiMessages);
        setShowPicker(false);
      }
    }

    function wireAgentBus(bus) {
      bus.on("thinking", () => setIsLoading(true));
      bus.on("tool_call", ({ name, args, id }) => {
        setToolCalls((prev) => [...prev, { id: id || `tc_${Date.now()}`, name, args, result: null }]);
        setActiveToolId(id || `tc_${Date.now()}`);
      });
      bus.on("tool_result", ({ name, result, id }) => {
        setToolCalls((prev) => prev.map((tc) => (tc.id === id || tc.name === name) && tc.result === null ? { ...tc, result } : tc));
        setActiveToolId(null);
      });
      bus.on("text", upsertStreamingAssistantMessage);
      bus.on("complete", finalizeAssistantMessage);
      bus.on("error", ({ message: errMsg }) => {
        setMessages((prev) => [...prev, { id: Date.now(), role: "assistant", text: errMsg || "Something went wrong.", isError: true }]);
        setIsLoading(false);
        setActiveToolId(null);
      });
      bus.on("reset", () => {
        setMessages([]);
        setToolCalls([]);
        setIsLoading(false);
        setShowPicker(true);
        setActiveToolId(null);
      });
    }
  }, [refreshOpenLoops, finalizeAssistantMessage, upsertStreamingAssistantMessage]);

  // ---- Handlers ----

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    } else {
      onViewChange?.("drafts-index");
    }
  }, [onClose, onViewChange]);

  // Back: from conversation → assistant home (goal picker); from assistant home → close/exit
  const handleBack = useCallback(() => {
    if (messages.length > 0) {
      setShowPicker(true);
      setMessages([]);
      setToolCalls([]);
      setActiveToolId(null);
      setInput("");
      refreshOpenLoops();
    } else {
      handleClose();
    }
  }, [messages.length, handleClose, refreshOpenLoops]);

  const handleReset = useCallback(() => {
    agentRef.current?.reset();
    agentRef.current = null;
    resetStore();
    clearActiveSessionId();
    setMessages([]);
    setToolCalls([]);
    setInput("");
    setIsLoading(false);
    setActiveToolId(null);

    if (onClose) {
      onClose();
    } else {
      setShowPicker(true);
      refreshOpenLoops();
    }
  }, [refreshOpenLoops, onClose]);

  const handleStartGoal = useCallback(
    (goal, title) => {
      setShowPicker(false);

      setMessages([
        {
          id: Date.now(),
          role: "user",
          text: goal,
        },
      ]);
      setToolCalls([]);

      const agent = getAgent();
      const session = agent.getSession();
      session.title = title;
      session.goal = goal;
      setActiveSessionId(session.id);

      agent.send(goal);
    },
    [getAgent],
  );

  const handleSubmit = useCallback(
    (e) => {
      e?.preventDefault();
      const trimmed = input.trim();
      if (!trimmed || isLoading) return;

      setMessages((prev) => [
        ...prev,
        { id: Date.now(), role: "user", text: trimmed },
      ]);
      setInput("");
      setShowPicker(false);

      const agent = getAgent();
      setActiveSessionId(agent.getSession().id);
      agent.send(trimmed);
    },
    [input, isLoading, getAgent],
  );

  const handleActionClick = useCallback(
    (action) => {
      if (!action?.label || isLoading) return;

      setMessages((prev) => [
        ...prev,
        { id: Date.now(), role: "user", text: action.label, isActionClick: true },
      ]);

      const agent = getAgent();
      agent.handleAction(action.id, action.label);
    },
    [isLoading, getAgent],
  );

  const handleFileSelected = useCallback(
    (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "user",
          text: `Uploaded: ${file.name}`,
          attachment: { name: file.name, type: file.type, size: file.size },
          isAttachment: true,
        },
      ]);
      event.target.value = "";

      const agent = getAgent();
      agent.send(`I've uploaded a document: ${file.name}`, {
        fileAttachment: { name: file.name, type: file.type, size: file.size },
      });
    },
    [getAgent],
  );

  const handleResumeSession = useCallback(
    (sessionId) => {
      const saved = loadSession(sessionId);
      if (!saved) return;

      saved.status = "active";
      const agent = createAgent(saved);
      const bus = agent.getEventBus();

      bus.on("thinking", () => setIsLoading(true));
      bus.on("tool_call", ({ name, args, id }) => {
        setToolCalls((prev) => [...prev, { id: id || `tc_${Date.now()}`, name, args, result: null }]);
        setActiveToolId(id || `tc_${Date.now()}`);
      });
      bus.on("tool_result", ({ name, result, id }) => {
        setToolCalls((prev) => prev.map((tc) => (tc.id === id || tc.name === name) && tc.result === null ? { ...tc, result } : tc));
        setActiveToolId(null);
      });
      bus.on("text", upsertStreamingAssistantMessage);
      bus.on("complete", finalizeAssistantMessage);
      bus.on("error", ({ message: errMsg }) => {
        setMessages((prev) => [...prev, { id: Date.now(), role: "assistant", text: errMsg || "Something went wrong.", isError: true }]);
        setIsLoading(false);
        setActiveToolId(null);
      });

      agentRef.current = agent;
      setActiveSessionId(sessionId);
      setShowPicker(false);
      setToolCalls([]);

      const resumeMessages = saved.messages
        .filter((m) => m.role === "user" || m.role === "assistant")
        .map((m, i) => ({
          id: Date.now() + i,
          role: m.role,
          text: m.content,
          actions: m.__actions || [],
          uiCard: m.__uiCard || null,
        }));

      setMessages(resumeMessages);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 9999,
          role: "system",
          type: "event",
          text: "Session resumed",
        },
      ]);
    },
    [refreshOpenLoops, finalizeAssistantMessage, upsertStreamingAssistantMessage],
  );

  const handleDismissLoop = useCallback(
    (sessionId) => {
      deleteSession(sessionId);
      refreshOpenLoops();
    },
    [refreshOpenLoops],
  );

  // JSON-render action handlers
  const jsonActionHandlers = useMemo(
    () => ({
      submit_form: () => {
        const agent = getAgent();
        agent.send("Form submitted");
      },
      upload_file: () => {
        fileInputRef.current?.click();
      },
      confirm_action: (params) => {
        const agent = getAgent();
        agent.send(`Confirmed: ${params?.actionId || "action"}`);
      },
      open_details: (params) => {
        const agent = getAgent();
        agent.send(`Show me details for ${params?.id || "this item"}`);
      },
    }),
    [getAgent],
  );

  // ---- Derived state ----
  const hasConversation = messages.length > 0;

  // Deduplicate tool calls by name: keep the last entry per tool name plus a count.
  // This prevents the sidebar from showing 5 identical "Checking claims" rows when
  // the agent calls the same tool multiple times in a loop.
  const recentTools = (() => {
    const byName = new Map();
    for (const tc of toolCalls) {
      const existing = byName.get(tc.name);
      byName.set(tc.name, {
        ...tc,
        count: existing ? existing.count + 1 : 1,
        // A pending result on the latest call wins; otherwise keep the last resolved result
        result: tc.result !== null ? tc.result : existing?.result ?? null,
      });
    }
    return [...byName.values()].slice(-6);
  })();

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F8FAFC]">
      {/* Ambient background blurs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1C6EFF]/15 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
      <div className="fixed top-[15%] right-[-8%] w-[30%] h-[30%] bg-[#C8102E]/8 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

      {/* Header */}
      <header className="flex items-center justify-between px-3 py-3 sm:px-6 sm:py-4 border-b border-white/20 bg-white/60 backdrop-blur-xl shadow-sm relative z-10">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={handleBack}
            className="p-2 rounded-xl hover:bg-[#EDF1FF] transition-colors"
            title="Back"
          >
            <ArrowLeft className="w-5 h-5 text-[#7A87B2]" />
          </button>
          <div className="flex items-center gap-2 sm:gap-3">
            <img src={wexLogoRed} alt="WEX Logo" className="h-7 sm:h-8" />
            <div className="h-6 w-px bg-[#E1E8FF] hidden sm:block" />
            <div>
              <h1 className="text-base sm:text-lg font-bold text-[#172DA1]">
                WEX Assistant
              </h1>
            </div>
          </div>
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#EDF1FF] to-white border border-[#E1E8FF] text-[#172DA1] text-[10px] font-bold tracking-widest uppercase shadow-sm">
            <Sparkles size={12} className="text-[#1C6EFF]" fill="currentColor" />
            Intelligent Assistant
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {hasConversation && (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-2 sm:px-4 py-2 text-sm font-medium text-[#5D688C] hover:text-[#172DA1] hover:bg-[#EDF1FF] rounded-xl transition-colors"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
          <button
            onClick={handleClose}
            className="p-2 rounded-xl hover:bg-[#EDF1FF] transition-colors"
            title="Close"
          >
            <X className="w-5 h-5 text-[#7A87B2]" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Column */}
        <div className="flex-1 flex flex-col">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-3 py-6 sm:px-6 sm:py-8">
              <AnimatePresence mode="popLayout">
                {/* Goal Picker */}
                {showPicker && messages.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <div className="text-center py-4 sm:py-8">
                      <div className="mx-auto mb-6 sm:mb-8 flex justify-center">
                        <SiriOrb
                          size="96px"
                          colors={wexOrbColors}
                          animationDuration={15}
                        />
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#172DA1] mb-3">
                        How can I{" "}
                        <span className="bg-gradient-to-r from-[#C8102E] to-[#172DA1] bg-clip-text text-transparent">
                          help you today
                        </span>
                        , Sarah?
                      </h2>
                      <p className="text-base sm:text-lg text-[#5D688C] max-w-lg mx-auto">
                        Pick a common task below or just tell me what you need.
                      </p>
                    </div>

                    {/* Open Loops (paused sessions) */}
                    {openLoops.length > 0 && (
                      <AIGlowBorder
                        borderRadius="1.5rem"
                        duration={4000}
                        containerClassName="w-full"
                        glowIntensity="subtle"
                        showBehindGlow={false}
                      >
                        <div className="bg-white rounded-[22px] p-5 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#EDF1FF]/50 to-transparent rounded-bl-[80px] pointer-events-none opacity-50" />
                          <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-[#1C6EFF]" />
                                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#172DA1]">
                                  Continue where you left off
                                </h3>
                              </div>
                              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8102E] bg-[#FFF0F2] px-2 py-0.5 rounded-full">
                                Waiting on you
                              </span>
                            </div>
                            <div className="space-y-3">
                              {openLoops.map((loop) => (
                                <div
                                  key={loop.sessionId}
                                  className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-xl border border-[#E1E8FF] bg-[#FAFCFF]"
                                >
                                  <div className="space-y-1">
                                    <div className="text-sm font-bold text-[#172DA1]">
                                      {loop.title || "Open conversation"}
                                    </div>
                                    <div className="text-[11px] text-[#5D688C] font-medium">
                                      {loop.messageCount} messages
                                      {loop.lastToolCalls.length > 0 &&
                                        ` · Last: ${TOOL_LABELS[loop.lastToolCalls.at(-1)?.name] || loop.lastToolCalls.at(-1)?.name}`}
                                    </div>
                                    <div className="text-[10px] text-[#7A87B2]">
                                      Updated{" "}
                                      {new Date(loop.updatedAt).toLocaleDateString("en-US")}
                                    </div>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <button
                                      onClick={() => handleResumeSession(loop.sessionId)}
                                      className="px-4 py-2 text-xs font-bold rounded-xl bg-[#172DA1] text-white shadow-sm hover:opacity-95"
                                    >
                                      Resume
                                    </button>
                                    <button
                                      onClick={() => handleDismissLoop(loop.sessionId)}
                                      className="w-9 h-9 rounded-xl border border-[#E1E8FF] text-[#7A87B2] hover:text-[#172DA1] hover:border-[#172DA1]/20 transition-colors flex items-center justify-center"
                                      title="Dismiss"
                                    >
                                      <X size={14} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </AIGlowBorder>
                    )}

                    {/* Goal cards — 2-column glassmorphic grid */}
                    <div className="w-full max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {GOAL_CARDS.map((card) => (
                        <motion.button
                          key={card.id}
                          onClick={() => handleStartGoal(card.goal, card.label)}
                          className="group relative flex items-start gap-4 p-5 bg-white/70 backdrop-blur-md border border-white/60 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 text-left overflow-hidden"
                          whileTap={{ scale: 0.98 }}
                        >
                          {/* Hover highlight overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                          {/* Gradient icon container */}
                          <div className={`relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-[1.15rem] ${card.gradient} ${card.iconShadow} shadow-lg ring-1 ring-inset ring-white/20 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}>
                            <div className="absolute inset-0 rounded-[1.15rem] bg-gradient-to-b from-white/30 to-transparent opacity-60 pointer-events-none" />
                            <card.icon className="relative z-10 w-[22px] h-[22px] text-white drop-shadow-sm" />
                          </div>

                          <div className="flex-1 pt-0.5">
                            <div className="font-semibold text-[#172DA1] mb-0.5">
                              {card.label}
                            </div>
                            <div className="text-sm text-[#5D688C] line-clamp-1">
                              {card.description}
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    <p className="text-center text-[13px] text-[#7A87B2]">
                      Or type anything below — the assistant will figure out how to help.
                    </p>
                  </motion.div>
                )}

                {/* Message List */}
                {messages.map((message, idx) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: Math.min(idx * 0.03, 0.3) }}
                    className={`mb-6 ${message.role === "user" ? "flex justify-end" : ""}`}
                  >
                    {message.type === "event" ? (
                      <div className="flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-[#EDF1FF] to-[#F5F8FF] text-[#172DA1] text-sm mx-auto border border-[#E1E8FF]">
                        <AlertCircle className="w-4 h-4" />
                        {message.text}
                      </div>
                    ) : message.role === "user" ? (
                      <div className="max-w-[85%] sm:max-w-[75%]">
                        <div
                          className={`px-5 py-3.5 text-[15px] leading-relaxed rounded-[1.5rem] rounded-br-[0.4rem] ${
                            message.isActionClick
                              ? "bg-[#172DA1]/10 text-[#172DA1] border border-[#172DA1]/20"
                              : "bg-gradient-to-br from-[#172DA1] to-[#0f1f6b] text-white shadow-lg shadow-[#172DA1]/20"
                          }`}
                        >
                          {message.text}
                        </div>
                        {message.attachment && (
                          <div className="mt-2 px-4 py-2 rounded-xl border border-[#172DA1]/20 bg-[#172DA1]/5 text-[#172DA1] text-sm flex items-center gap-2">
                            <Paperclip className="w-4 h-4" />
                            <span className="truncate">{message.attachment.name}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="max-w-full sm:max-w-[90%]">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-[0.8rem] bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#172DA1]/20 ring-1 ring-inset ring-white/20">
                            <div className="absolute inset-0 rounded-[0.8rem] bg-gradient-to-b from-white/30 to-transparent opacity-60 pointer-events-none" />
                            <Sparkles className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white relative z-10" />
                          </div>
                          <div className="flex-1 space-y-4">
                            <div
                              className={`px-5 py-4 rounded-[1.5rem] rounded-tl-[0.4rem] shadow-sm text-[15px] leading-relaxed ${
                                message.isError
                                  ? "bg-[#FFF0F2] border border-[#FFD6DB] text-[#C8102E]"
                                  : "bg-white/90 backdrop-blur-md border border-white/80 text-[#172DA1]"
                              }`}
                            >
                              <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                  p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
                                  strong: ({ children }) => <strong className="font-bold">{children}</strong>,
                                  em: ({ children }) => <em className="italic">{children}</em>,
                                  ul: ({ children }) => <ul className="list-disc pl-4 space-y-0.5 my-1">{children}</ul>,
                                  ol: ({ children }) => <ol className="list-decimal pl-4 space-y-0.5 my-1">{children}</ol>,
                                  li: ({ children }) => <li>{children}</li>,
                                  table: ({ children }) => (
                                    <div className="my-3 overflow-x-auto">
                                      <table className="min-w-full border-collapse text-sm">{children}</table>
                                    </div>
                                  ),
                                  thead: ({ children }) => <thead className="bg-[#EDF1FF]/80">{children}</thead>,
                                  tbody: ({ children }) => <tbody>{children}</tbody>,
                                  tr: ({ children }) => <tr className="border-b border-[#E1E8FF]">{children}</tr>,
                                  th: ({ children }) => (
                                    <th className="px-3 py-2 text-left font-semibold text-[#172DA1] whitespace-nowrap">
                                      {children}
                                    </th>
                                  ),
                                  td: ({ children }) => (
                                    <td className="px-3 py-2 text-[#172DA1] align-top">{children}</td>
                                  ),
                                  code: ({ children }) => <code className="bg-[#EDF1FF] px-1 py-0.5 rounded text-xs font-mono">{children}</code>,
                                }}
                              >
                                {message.text}
                              </ReactMarkdown>
                            </div>

                            {message.uiCard && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="rounded-2xl border border-[#E1E8FF] bg-white shadow-sm overflow-hidden"
                              >
                                <JSONUIProvider
                                  registry={jsonRenderRegistry}
                                  initialData={getDataBindingContext()}
                                  actionHandlers={jsonActionHandlers}
                                >
                                  <Renderer
                                    tree={toJsonRenderTree(message.uiCard)}
                                    registry={jsonRenderRegistry}
                                  />
                                </JSONUIProvider>
                              </motion.div>
                            )}

                            {message.actions && message.actions.length > 0 && (
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="flex flex-wrap gap-2"
                              >
                                {message.actions.map((action, actionIdx) => (
                                  <button
                                    key={actionIdx}
                                    onClick={() => handleActionClick(action)}
                                    disabled={isLoading}
                                    className="px-4 py-2 bg-white/80 backdrop-blur-md border border-[#172DA1]/15 rounded-full text-[13px] font-semibold text-[#172DA1] shadow-sm hover:shadow hover:bg-white hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-50"
                                  >
                                    {action.label}
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Thinking block — shown while agent is working with tools */}
                {isLoading && toolCalls.length > 0 && (
                  <ThinkingBlock
                    toolCalls={toolCalls}
                    activeToolId={activeToolId}
                    isLoading={isLoading}
                  />
                )}

                {/* Loading indicator */}
                {isLoading && toolCalls.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 sm:gap-4 mb-6"
                  >
                    <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-[0.8rem] bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#172DA1]/20 ring-1 ring-inset ring-white/20">
                      <div className="absolute inset-0 rounded-[0.8rem] bg-gradient-to-b from-white/30 to-transparent opacity-60 pointer-events-none" />
                      <Sparkles className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white relative z-10" />
                    </div>
                    <div className="px-5 py-4 rounded-[1.5rem] rounded-tl-[0.4rem] bg-white/90 backdrop-blur-md border border-white/80 shadow-sm">
                      <div className="flex gap-1.5">
                        <span
                          className="w-2 h-2 bg-[#172DA1]/40 rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-[#172DA1]/40 rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-[#172DA1]/40 rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/95 to-transparent pt-8 pb-4 sm:pb-6 px-3 sm:px-6 relative z-10">
            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={handleFileSelected}
              />
              <div className="bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-[#E1E8FF]/60 rounded-[2rem] p-2 pl-4 flex items-center gap-2 transition-all focus-within:ring-4 focus-within:ring-[#172DA1]/10 focus-within:border-[#172DA1]/30">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-[#7A87B2] hover:text-[#172DA1] transition-colors rounded-full hover:bg-[#EDF1FF] flex-shrink-0"
                  title="Attach receipt"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message or ask a question..."
                  className="flex-1 bg-transparent border-none outline-none text-[#172DA1] placeholder:text-[#B1C0EE] py-3 text-sm sm:text-base"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`p-3 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                    input.trim().length > 0 && !isLoading
                      ? "bg-gradient-to-br from-[#C8102E] to-[#a00d25] text-white shadow-md hover:shadow-lg hover:shadow-[#C8102E]/25 hover:scale-105 active:scale-95"
                      : "bg-[#F0F4FF] text-[#B1C0EE] cursor-not-allowed"
                  }`}
                >
                  <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
                </button>
              </div>
              <p className="text-center text-xs text-[#7A87B2] mt-3 font-medium tracking-wide">
                Agent-native · Tools: {toolCalls.length} called
                {!import.meta.env.VITE_WEX_AI_GATEWAY_KEY && " · Local fallback mode"}
              </p>
            </form>
          </div>
        </div>

        {/* Workbench Panel — tool call history + session context */}
        {hasConversation && (
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-80 border-l border-white/60 bg-slate-50/40 backdrop-blur-2xl p-6 hidden lg:flex lg:flex-col overflow-y-auto"
          >
            <h3 className="text-[11px] font-bold tracking-widest text-[#7A87B2] uppercase mb-5">
              Agent Activity
            </h3>
            <div className="flex flex-col gap-4">
              {/* Tool call log */}
              <div className="bg-white/80 backdrop-blur-md border border-white rounded-2xl p-4 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.05)] transition-all">
                <div className="flex items-center gap-2 mb-3">
                  <Database className="w-4 h-4 text-[#1C6EFF]" />
                  <h4 className="text-[14px] font-semibold text-[#172DA1]">
                    Tool Calls ({recentTools.length})
                  </h4>
                </div>
                {recentTools.length === 0 ? (
                  <p className="text-xs text-[#B1C0EE]">No tool calls yet</p>
                ) : (
                  <ul className="flex flex-col gap-2.5">
                    {recentTools.map((tc) => (
                      <li
                        key={tc.name}
                        className="flex items-center gap-3 text-[13px]"
                      >
                        {tc.result === null ? (
                          <Loader2 className="w-4 h-4 text-[#172DA1] animate-spin flex-shrink-0" />
                        ) : tc.result?.error ? (
                          <X className="w-4 h-4 text-[#C8102E] flex-shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-[#00C48C] flex-shrink-0" />
                        )}
                        <span className="text-[#5D688C] truncate flex-1">
                          {TOOL_LABELS[tc.name] || tc.name}
                        </span>
                        {tc.count > 1 && (
                          <span className="text-[10px] font-medium text-[#9BA8CC] bg-[#EEF1FA] rounded-full px-1.5 py-0.5 flex-shrink-0">
                            ×{tc.count}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Architecture badge */}
              <div className="bg-gradient-to-br from-[#EDF1FF]/50 to-[#FFF0F2]/30 backdrop-blur-md border border-[#172DA1]/10 rounded-2xl p-4 shadow-[0_4px_20px_rgb(0,0,0,0.02)]">
                <h4 className="text-[14px] font-semibold text-[#172DA1] mb-3">
                  Agent-Native Architecture
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {[
                    "Tool-calling loop (not scripted)",
                    "18 atomic tools with entity store",
                    "Explicit completion signal",
                    "Event-driven UI rendering",
                    "Session checkpoint/resume",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[12px] text-[#5D688C]">
                      <div className="mt-0.5 bg-[#00C48C]/15 text-[#00C48C] rounded-full p-0.5 flex-shrink-0">
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </div>
                      <span className="leading-tight">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.aside>
        )}
      </div>

      {/* Bottom atmospheric glow */}
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#172DA1]/8 blur-[150px] rounded-full pointer-events-none z-[-1]" />
    </div>
  );
}
