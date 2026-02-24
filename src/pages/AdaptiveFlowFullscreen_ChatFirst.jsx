import React, { useState, useCallback, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  RotateCcw,
  Send,
  X,
  ChevronRight,
  AlertCircle,
  CreditCard,
  FileX,
  Building2,
  Heart,
  CheckCircle2,
  CheckCircle,
  Clock,
  Info,
  Paperclip,
  Zap,
  Camera,
  Lightbulb,
  PanelRightOpen,
  PanelRightClose,
  Receipt,
  Timer,
  Shield,
  Users,
  DollarSign,
} from "lucide-react";
import { JSONUIProvider, Renderer, flatToTree } from "@json-render/react";
import { jsonRenderRegistry } from "../components/json-render/registry";
import {
  WORKFLOW_REGISTRY,
  getWorkflowStep,
  getNextStep,
  detectWorkflowFromInput,
} from "../lib/workflows/reactive-flows";
import { callWexAIGateway } from "../lib/wex-ai-gateway";
import { buildAgentMessages, buildSystemPrompt, buildWorkflowAssistMessages } from "../lib/llm/agent-prompts";
import {
  loadOpenLoops,
  upsertOpenLoop,
  completeOpenLoop,
  dismissOpenLoop,
  setActiveLoopId,
  getActiveLoopId,
  clearActiveLoopId,
} from "../lib/open-loops-store";
import { QRCodeSVG } from "qrcode.react";
import WexAccountCard from "../components/cards/WexAccountCard";
import { WexAIComposer } from "../components/ui/WexAIComposer";
import ChatFlowOverlay from "../components/ChatFlowOverlay";
import SiriOrb from "@/components/ui/smoothui/siri-orb/index.jsx";
import { wexOrbColors } from "@/components/ui/smoothui/siri-orb/design-system-colors";

const WORKFLOW_CARDS = [
  { id: "card_declined", label: "Card Declined", icon: CreditCard, description: "Resolve a declined transaction", color: "text-red-600", bgColor: "bg-red-50", borderColor: "border-red-200" },
  { id: "claim_denied", label: "Claim Denied", icon: FileX, description: "Get your denied claim paid", color: "text-amber-600", bgColor: "bg-amber-50", borderColor: "border-amber-200" },
  { id: "missing_docs", label: "Missing Receipt", icon: Receipt, description: "Send your receipt for a purchase", color: "text-green-600", bgColor: "bg-green-50", borderColor: "border-green-200" },
  { id: "add_bank", label: "Add Bank Account", icon: Building2, description: "Set up direct deposit", color: "text-blue-600", bgColor: "bg-blue-50", borderColor: "border-blue-200" },
  { id: "cobra_enroll", label: "COBRA Enrollment", icon: Heart, description: "Continue your coverage", color: "text-purple-600", bgColor: "bg-purple-50", borderColor: "border-purple-200" },
  { id: "fsa_deadline", label: "FSA Deadline", icon: Timer, description: "Use your expiring FSA funds", color: "text-rose-600", bgColor: "bg-rose-50", borderColor: "border-rose-200" },
  { id: "life_event", label: "Life Event", icon: Heart, description: "Report a qualifying life event", color: "text-pink-600", bgColor: "bg-pink-50", borderColor: "border-pink-200" },
  { id: "dependent_verify", label: "Verify Dependent", icon: Users, description: "Submit documents to verify dependents", color: "text-orange-600", bgColor: "bg-orange-50", borderColor: "border-orange-200" },
];

const MOCK_AGENT_APPROVAL = {
  id: "agent-eob-9471",
  title: "Approve document for Claim #9471",
  description: "I added the document from Dr. Miller's office to your claim. Ready for you to approve.",
};

const ACCOUNTS = [
  { name: "Health Savings Account", number: "****4821", balance: 4847.12, availableBalance: 4847.12 },
  { name: "Health FSA", number: "****7390", balance: 1200.00, availableBalance: 1200.00 },
  { name: "Commuter", number: "****2210", balance: 240.00, availableBalance: 240.00 },
];

function workflowCardToFlat(uiCard) {
  if (!uiCard) return null;
  const rootId = "root";
  const elements = [{ key: rootId, type: uiCard.type, props: uiCard.props || {}, parentKey: null }];
  if (uiCard.children) {
    uiCard.children.forEach((child, idx) => {
      elements.push({ key: `${rootId}-${idx}`, type: child.type, props: child.props || {}, parentKey: rootId });
    });
  }
  return elements;
}

function toJsonRenderTree(uiCard) {
  if (!uiCard) return null;
  if (Array.isArray(uiCard)) return flatToTree(uiCard);
  const flat = workflowCardToFlat(uiCard);
  return flat ? flatToTree(flat) : null;
}

function normalizeSuggestedActions(suggestedActions, allowedActions) {
  const allowedById = new Map((allowedActions || []).map((a) => [a.id, a.label]));
  const normalized = Array.isArray(suggestedActions) ? suggestedActions : [];
  return normalized.map((a) => ({ id: a?.id, label: a?.label })).filter((a) => typeof a.id === "string" && allowedById.has(a.id)).map((a) => ({ id: a.id, label: allowedById.get(a.id) }));
}

function buildHistoryForLLM(messages) {
  const relevant = Array.isArray(messages) ? messages.slice(-10) : [];
  return relevant.filter((m) => m && (m.role === "user" || m.role === "assistant")).map((m) => ({ role: m.role, content: m.text }));
}

function getLoopTitle(workflowId, workflowData) {
  switch (workflowId) {
    case "claim_denied": return `Claim #${workflowData?.claimId || "Unknown"} — Denied`;
    case "card_declined": return "Card declined — Resolve transaction";
    case "add_bank": return "Add bank account — Direct deposit";
    case "cobra_enroll": return "COBRA enrollment — Continue coverage";
    default: return "Open workflow";
  }
}

function getNextRequired(stepId) {
  if (!stepId) return { type: "action", label: "Resume" };
  if (stepId.includes("upload")) return { type: "file_upload", label: "Upload document" };
  if (stepId.includes("request")) return { type: "call_provider", label: "Request from provider" };
  if (stepId.includes("confirm")) return { type: "confirm", label: "Confirm details" };
  return { type: "action", label: "Resume workflow" };
}

function buildRecap(workflowId, workflowData, stepId) {
  if (workflowId === "claim_denied") return `Since last time: you were working on claim #${workflowData?.claimId || "9471"} for ${workflowData?.provider || "your provider"}. Next step: ${getNextRequired(stepId).label}.`;
  if (workflowId === "card_declined") return "Since last time: you were resolving a card decline. Next step: choose a resolution path.";
  if (workflowId === "add_bank") return "Since last time: you were adding a bank account. Next step: finish your bank details.";
  if (workflowId === "cobra_enroll") return "Since last time: you were enrolling in COBRA coverage. Next step: continue the enrollment details.";
  return "Since last time: you had an open task. Pick up where you left off.";
}

function getLoopId(workflowId) { return `loop_${workflowId}`; }

export default function AdaptiveFlowFullscreen_ChatFirst({ onViewChange }) {
  // Chat state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeWorkflow, setActiveWorkflow] = useState(null);
  const [currentStepId, setCurrentStepId] = useState(null);
  const [workflowData, setWorkflowData] = useState({});
  const [showWorkflowPicker, setShowWorkflowPicker] = useState(true);
  const [openLoops, setOpenLoops] = useState([]);

  // Concept cards state
  const [overlayWorkflow, setOverlayWorkflow] = useState(null);
  const [showQrForClaim, setShowQrForClaim] = useState(false);
  const [filed, setFiled] = useState(false);
  const [agentApproved, setAgentApproved] = useState(false);
  const [dismissedHiddenGem, setDismissedHiddenGem] = useState(false);

  // Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  useEffect(() => { inputRef.current?.focus(); }, []);
  useEffect(() => { setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done")); }, []);

  const refreshOpenLoops = useCallback(() => { setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done")); }, []);

  const handleReset = useCallback(() => {
    setMessages([]); setActiveWorkflow(null); setCurrentStepId(null);
    setWorkflowData({}); setShowWorkflowPicker(true); setInput(""); clearActiveLoopId();
  }, []);

  // Concept card handlers
  const handleOpenTimeline = useCallback(({ intent }) => {
    const intentToWorkflow = {
      file_claim: "missing_docs", card_help: "card_declined", life_event: "life_event",
      deadlines: "fsa_deadline", claim_status: undefined, balances: undefined,
      transactions: undefined, hsa_investing: undefined, eligibility: undefined, general: undefined,
    };
    setOverlayWorkflow(intentToWorkflow[intent] ?? undefined);
  }, []);

  const handleResumeLoop = useCallback((loopId) => {
    const loop = loadOpenLoops().find((l) => l.loopId === loopId);
    const workflowId = loop?.workflowId || "claim_denied";
    setActiveLoopId(loopId);
    setOverlayWorkflow(workflowId);
  }, []);

  const handleDismissLoop = useCallback((loopId) => {
    dismissOpenLoop(loopId);
    refreshOpenLoops();
  }, [refreshOpenLoops]);

  // Resume from open loop (in-chat)
  const resumeFromLoop = useCallback((loop) => {
    if (!loop?.workflowId) return;
    const step = getWorkflowStep(loop.workflowId, loop.currentStepId);
    const recapText = loop.recap || buildRecap(loop.workflowId, loop.workflowData, loop.currentStepId);
    setShowWorkflowPicker(false); setActiveWorkflow(loop.workflowId);
    setCurrentStepId(loop.currentStepId); setWorkflowData(loop.workflowData || {});
    setMessages([{ id: Date.now(), role: "assistant", text: recapText, actions: step?.assistant?.actions || [], uiCard: step?.assistant?.uiCard || null, stepId: loop.currentStepId, isRecap: true }]);
    setActiveLoopId(loop.loopId);
  }, []);

  const handleResumeOpenLoop = useCallback((loopId) => {
    const loop = loadOpenLoops().find((item) => item.loopId === loopId);
    if (loop) resumeFromLoop(loop);
  }, [resumeFromLoop]);

  const handleDismissOpenLoop = useCallback((loopId) => {
    dismissOpenLoop(loopId); refreshOpenLoops();
  }, [refreshOpenLoops]);

  const getLoopStatusForStep = (actionId, nextStepId) => {
    const waitingActions = new Set(["no_doc", "request", "email_me"]);
    if (waitingActions.has(actionId)) return "waiting_on_user";
    if (nextStepId && nextStepId.includes("upload")) return "waiting_on_user";
    return "active";
  };

  useEffect(() => {
    const activeLoopId = getActiveLoopId();
    if (!activeLoopId) return;
    const loops = loadOpenLoops();
    const loop = loops.find((item) => item.loopId === activeLoopId);
    if (loop) resumeFromLoop(loop);
  }, [resumeFromLoop]);

  const handleStartWorkflow = useCallback((workflowId) => {
    const flow = WORKFLOW_REGISTRY[workflowId];
    if (!flow) return;
    setShowWorkflowPicker(false); setActiveWorkflow(workflowId); setCurrentStepId("entry"); setWorkflowData(flow.mockData || {}); setActiveLoopId(getLoopId(workflowId));
    const firstStep = getWorkflowStep(workflowId, "entry");
    const card = WORKFLOW_CARDS.find((w) => w.id === workflowId);
    setMessages([
      { id: Date.now(), role: "system", type: "event", text: `${card?.label || "Workflow"} started`, workflowId },
      { id: Date.now() + 1, role: "assistant", text: firstStep?.assistant?.text || "How can I help you?", actions: firstStep?.assistant?.actions || [], uiCard: firstStep?.assistant?.uiCard || null, stepId: "entry" },
    ]);
    upsertOpenLoop({ loopId: getLoopId(workflowId), workflowId, status: "active", currentStepId: "entry", workflowData: flow.mockData || {}, nextRequired: getNextRequired("entry"), recap: buildRecap(workflowId, flow.mockData || {}, "entry"), title: getLoopTitle(workflowId, flow.mockData || {}) });
    refreshOpenLoops();
  }, [refreshOpenLoops]);

  const handleAction = useCallback((action, currentStep) => {
    if (!activeWorkflow || !currentStep) return;
    const step = getWorkflowStep(activeWorkflow, currentStep);
    const transitionTarget = step?.transitions ? step.transitions[action.id] : undefined;
    const loopId = getLoopId(activeWorkflow);
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: action.label, isActionClick: true }]);
    setIsLoading(true);
    setTimeout(() => {
      const nextStep = getNextStep(activeWorkflow, currentStep, action.id);
      const shouldLLMFallback = (!!activeWorkflow && !!currentStep && (transitionTarget === undefined || (transitionTarget && transitionTarget !== "_exit" && !nextStep)));
      if (shouldLLMFallback) {
        const allowedActions = step?.assistant?.actions || [];
        const apiKey = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
        const history = buildHistoryForLLM(messages);
        const question = transitionTarget === undefined ? `User clicked "${action.label}". Provide guidance for this step and offer allowed actions.` : `The scripted flow has no defined step for transition "${transitionTarget}" after action "${action.label}". Provide guidance and offer allowed actions.`;
        (async () => {
          try {
            if (!apiKey) throw new Error("Missing gateway key");
            const llmMessages = buildWorkflowAssistMessages({ question, workflow: WORKFLOW_REGISTRY[activeWorkflow], step, allowedActions, workflowData, history });
            const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
            const suggested = normalizeSuggestedActions(parsed?.suggestedActions, allowedActions);
            setMessages((prev) => [...prev, { id: Date.now() + 2, role: "assistant", text: parsed?.text || "Here's what to do next.", actions: suggested.length > 0 ? suggested : allowedActions, uiCard: parsed?.uiCard || null, stepId: currentStep, isLLM: true }]);
            upsertOpenLoop({ loopId, workflowId: activeWorkflow, status: "waiting_on_user", currentStepId: currentStep, workflowData, nextRequired: getNextRequired(currentStep), recap: buildRecap(activeWorkflow, workflowData, currentStep), title: getLoopTitle(activeWorkflow, workflowData) });
            refreshOpenLoops();
          } catch {
            setMessages((prev) => [...prev, { id: Date.now() + 2, role: "assistant", text: "I can help with this step. Try one of the options above.", actions: step?.assistant?.actions || [], stepId: currentStep }]);
          } finally { setIsLoading(false); }
        })();
        return;
      }
      if (!nextStep) {
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: "Is there anything else I can help you with?", actions: [{ id: "new_question", label: "I have another question" }, { id: "done", label: "I'm all set" }] }]);
        setActiveWorkflow(null); setCurrentStepId(null); completeOpenLoop(loopId); clearActiveLoopId(); refreshOpenLoops();
      } else {
        setCurrentStepId(nextStep.id);
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: nextStep.assistant?.text || "...", actions: nextStep.assistant?.actions || [], uiCard: nextStep.assistant?.uiCard || null, stepId: nextStep.id }]);
        upsertOpenLoop({ loopId, workflowId: activeWorkflow, status: getLoopStatusForStep(action.id, nextStep.id), currentStepId: nextStep.id, workflowData, nextRequired: getNextRequired(nextStep.id), recap: buildRecap(activeWorkflow, workflowData, nextStep.id), title: getLoopTitle(activeWorkflow, workflowData) });
        refreshOpenLoops();
      }
      setIsLoading(false);
    }, 600);
  }, [activeWorkflow, messages, workflowData, refreshOpenLoops]);

  const jsonActionHandlers = {
    submit_form: () => { if (activeWorkflow && currentStepId) handleAction({ id: "_submit", label: "Form submitted" }, currentStepId); },
    upload_file: () => { fileInputRef.current?.click(); },
    confirm_action: () => { if (activeWorkflow && currentStepId) handleAction({ id: "confirm", label: "Confirmed" }, currentStepId); },
    open_details: () => {},
  };

  const handleFileSelected = useCallback((event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: "Uploaded receipt", attachment: { name: file.name, type: file.type || "file", size: file.size }, isAttachment: true }]);
    event.target.value = "";
    if (activeWorkflow && currentStepId) {
      handleAction({ id: "_submit", label: "Upload receipt" }, currentStepId);
    } else {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: "Thanks! I've attached your receipt. What would you like to do next?" }]);
    }
  }, [activeWorkflow, currentStepId, handleAction]);

  const handleSubmit = useCallback(async (e) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: trimmed }]);
    setInput(""); setIsLoading(true); setShowWorkflowPicker(false);
    const detectedWorkflow = detectWorkflowFromInput(trimmed);
    if (activeWorkflow) {
      try {
        const apiKey = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
        if (!apiKey) throw new Error("Missing gateway key");
        const step = getWorkflowStep(activeWorkflow, currentStepId);
        const allowedActions = step?.assistant?.actions || [];
        const history = buildHistoryForLLM(messages);
        const llmMessages = buildWorkflowAssistMessages({ question: trimmed, workflow: WORKFLOW_REGISTRY[activeWorkflow], step, allowedActions, workflowData, history });
        const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
        const suggested = normalizeSuggestedActions(parsed?.suggestedActions, allowedActions);
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: parsed?.text || "Here's what I found.", actions: suggested.length > 0 ? suggested : allowedActions, uiCard: parsed?.uiCard || null, stepId: currentStepId, isLLM: true }]);
      } catch {
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: "I can help explain. Try one of the options above.", actions: getWorkflowStep(activeWorkflow, currentStepId)?.assistant?.actions || [], stepId: currentStepId }]);
      } finally { setIsLoading(false); }
      return;
    }
    if (detectedWorkflow && !activeWorkflow) {
      setTimeout(() => {
        const flow = WORKFLOW_REGISTRY[detectedWorkflow];
        const firstStep = getWorkflowStep(detectedWorkflow, "entry");
        setActiveWorkflow(detectedWorkflow); setCurrentStepId("entry"); setWorkflowData(flow.mockData || {}); setActiveLoopId(getLoopId(detectedWorkflow));
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: firstStep?.assistant?.text || "Let me help you with that.", actions: firstStep?.assistant?.actions || [], uiCard: firstStep?.assistant?.uiCard || null, stepId: "entry" }]);
        upsertOpenLoop({ loopId: getLoopId(detectedWorkflow), workflowId: detectedWorkflow, status: "active", currentStepId: "entry", workflowData: flow.mockData || {}, nextRequired: getNextRequired("entry"), recap: buildRecap(detectedWorkflow, flow.mockData || {}, "entry"), title: getLoopTitle(detectedWorkflow, flow.mockData || {}) });
        refreshOpenLoops(); setIsLoading(false);
      }, 600);
    } else {
      try {
        const apiKey = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
        if (apiKey) {
          const history = buildHistoryForLLM(messages);
          const llmMessages = buildAgentMessages({ input: trimmed, history });
          const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: parsed?.text || "I'm here to help.", actions: Array.isArray(parsed?.actions) ? parsed.actions.map((t, i) => ({ id: `llm_${i}`, label: t })) : [], uiCard: parsed?.uiCard || null, isLLM: true }]);
        } else {
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: `I understand you're asking about "${trimmed}". Try clicking one of the workflow buttons to see a scripted demo.`, actions: [{ id: "claim", label: "Help with a claim" }, { id: "card", label: "Card issue" }, { id: "bank", label: "Set up direct deposit" }] }]);
        }
      } catch {
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: "I encountered an issue. Try one of the scripted workflows." }]);
      }
      setIsLoading(false);
    }
  }, [input, isLoading, messages, activeWorkflow, currentStepId, workflowData, refreshOpenLoops]);

  const getWorkflowProgress = () => {
    if (!activeWorkflow) return null;
    const flow = WORKFLOW_REGISTRY[activeWorkflow];
    if (!flow) return null;
    const currentIndex = flow.steps.findIndex((s) => s.id === currentStepId);
    return { current: currentIndex + 1, total: flow.steps.length, percentage: ((currentIndex + 1) / flow.steps.length) * 100 };
  };

  const progress = getWorkflowProgress();
  const hasLeadTask = !filed;
  const hasAgentApprove = !agentApproved;
  const thingCount = (hasLeadTask ? 1 : 0) + openLoops.length + (hasAgentApprove ? 1 : 0);
  const showHiddenGem = thingCount <= 1 && !dismissedHiddenGem;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Header */}
      <header className="flex items-center justify-between px-3 py-3 sm:px-6 sm:py-4 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="flex items-center gap-3 sm:gap-4">
          <button onClick={() => onViewChange?.("drafts-index")} className="p-2 rounded-xl hover:bg-slate-100 transition-colors" title="Back to drafts">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center shadow-lg shadow-[#172DA1]/20">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900">WEX Assistant</h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                {activeWorkflow ? `${WORKFLOW_CARDS.find((w) => w.id === activeWorkflow)?.label} Flow` : "Chat-first Experience"}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {activeWorkflow && progress && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-sm">
              <Clock className="w-4 h-4 text-slate-500" />
              <span className="text-slate-600">Step {progress.current}/{progress.total}</span>
            </div>
          )}
          {(activeWorkflow || messages.length > 0) && (
            <button onClick={handleReset} className="flex items-center gap-2 px-2 sm:px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors" title="Reset">
              <RotateCcw className="w-4 h-4" /><span className="hidden sm:inline">Reset</span>
            </button>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-xl hover:bg-slate-100 transition-colors" title={sidebarOpen ? "Hide panel" : "Show panel"}>
            {sidebarOpen ? <PanelRightClose className="w-5 h-5 text-slate-600" /> : <PanelRightOpen className="w-5 h-5 text-slate-600" />}
          </button>
          <button onClick={() => onViewChange?.("drafts-index")} className="p-2 rounded-xl hover:bg-slate-100 transition-colors" title="Close">
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </header>

      {/* Main Content: Chat + Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Column (primary) */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-3 py-6 sm:px-6 sm:py-8">
              <AnimatePresence mode="popLayout">
                {showWorkflowPicker && messages.length === 0 && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
                    <div className="text-center py-4 sm:py-6">
                      <div className="mx-auto mb-4 sm:mb-5 flex justify-center">
                        <SiriOrb
                          size="80px"
                          colors={wexOrbColors}
                          animationDuration={15}
                        />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">Good afternoon, Sarah</h2>
                      <p className="text-base sm:text-lg text-slate-600 max-w-lg mx-auto">Ask a question, pick a workflow, or check your tasks in the panel.</p>
                    </div>

                    {openLoops.length > 0 && (
                      <div className="bg-white/80 border border-slate-200 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900"><Clock className="w-4 h-4 text-[#1C6EFF]" />Open Loops</div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8102E]">Needs action</span>
                        </div>
                        <div className="space-y-3">
                          {openLoops.map((loop) => (
                            <div key={loop.loopId} className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-white">
                              <div className="space-y-1">
                                <div className="text-sm font-semibold text-slate-900">{loop.title || "Open workflow"}</div>
                                <div className="text-xs text-slate-500">{loop.nextRequired?.label || "Resume to continue"}</div>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <button onClick={() => handleResumeOpenLoop(loop.loopId)} className="px-4 py-2 text-xs font-bold rounded-xl bg-[#172DA1] text-white shadow-sm hover:opacity-95">Resume</button>
                                <button onClick={() => handleDismissOpenLoop(loop.loopId)} className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900">Dismiss</button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {WORKFLOW_CARDS.slice(0, 4).map((workflow) => (
                        <motion.button key={workflow.id} onClick={() => handleStartWorkflow(workflow.id)} className={`group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl border ${workflow.borderColor} ${workflow.bgColor} hover:shadow-lg transition-all text-left`} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 ${workflow.color} shadow-sm group-hover:shadow-md transition-shadow`}>
                            <workflow.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-slate-900 text-base sm:text-lg">{workflow.label}</div>
                            <div className="text-sm text-slate-600 mt-0.5">{workflow.description}</div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400 mt-3 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                      ))}
                    </div>

                    <div className="text-center">
                      <button onClick={() => setOverlayWorkflow(undefined)} className="text-sm font-medium text-[#1C6EFF] hover:underline">
                        Open all timeline flows
                      </button>
                    </div>

                    <div className="flex items-center gap-3 justify-center text-sm text-slate-500">
                      <Info className="w-4 h-4" /><span>Or type a question below to start a freeform conversation</span>
                    </div>
                  </motion.div>
                )}

                {messages.map((message, idx) => (
                  <motion.div key={message.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: idx * 0.05 }} className={`mb-6 ${message.role === "user" ? "flex justify-end" : ""}`}>
                    {message.type === "event" ? (
                      <div className="flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-slate-100 to-slate-50 text-slate-600 text-sm mx-auto border border-slate-200">
                        <AlertCircle className="w-4 h-4" />{message.text}
                      </div>
                    ) : message.role === "user" ? (
                      <div className="max-w-[85%] sm:max-w-[75%]">
                        <div className={`px-5 py-3 rounded-2xl rounded-br-md ${message.isActionClick ? "bg-[#172DA1]/10 text-[#172DA1] border border-[#172DA1]/20" : "bg-gradient-to-br from-[#172DA1] to-[#0f1f6b] text-white shadow-lg shadow-[#172DA1]/20"}`}>
                          {message.text}
                        </div>
                        {message.attachment && (
                          <div className="mt-2 px-4 py-2 rounded-xl border border-[#172DA1]/20 bg-[#172DA1]/5 text-[#172DA1] text-sm flex items-center gap-2">
                            <Paperclip className="w-4 h-4" /><span className="truncate">{message.attachment.name}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="max-w-full sm:max-w-[90%]">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#172DA1]/20">
                            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                          </div>
                          <div className="flex-1 space-y-4">
                            <div className="px-5 py-4 rounded-2xl rounded-tl-md bg-white border border-slate-200 shadow-sm text-slate-800 leading-relaxed">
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
                                  thead: ({ children }) => <thead className="bg-slate-100">{children}</thead>,
                                  tbody: ({ children }) => <tbody>{children}</tbody>,
                                  tr: ({ children }) => <tr className="border-b border-slate-200">{children}</tr>,
                                  th: ({ children }) => (
                                    <th className="px-3 py-2 text-left font-semibold text-slate-900 whitespace-nowrap">
                                      {children}
                                    </th>
                                  ),
                                  td: ({ children }) => (
                                    <td className="px-3 py-2 text-slate-700 align-top">{children}</td>
                                  ),
                                  code: ({ children }) => <code className="bg-slate-100 px-1 py-0.5 rounded text-xs font-mono">{children}</code>,
                                }}
                              >
                                {message.text}
                              </ReactMarkdown>
                            </div>
                            {message.uiCard && (
                              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                                <JSONUIProvider registry={jsonRenderRegistry} initialData={workflowData} actionHandlers={jsonActionHandlers}>
                                  <Renderer tree={toJsonRenderTree(message.uiCard)} registry={jsonRenderRegistry} />
                                </JSONUIProvider>
                              </motion.div>
                            )}
                            {message.actions && message.actions.length > 0 && (
                              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-2">
                                {message.actions.map((action, actionIdx) => (
                                  <button key={actionIdx} onClick={() => handleAction(action, message.stepId)} disabled={isLoading} className="min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl border border-[#172DA1]/20 text-[#172DA1] bg-[#172DA1]/5 hover:bg-[#172DA1]/10 hover:border-[#172DA1]/30 transition-all disabled:opacity-50">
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

                {isLoading && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 sm:gap-4 mb-6">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#172DA1]/20">
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="px-5 py-4 rounded-2xl rounded-tl-md bg-white border border-slate-200 shadow-sm">
                      <div className="flex gap-1.5">
                        <span className="w-2 h-2 bg-[#172DA1]/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-[#172DA1]/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-[#172DA1]/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-200/80 bg-white/80 backdrop-blur-md px-3 py-3 sm:px-6 sm:py-5">
            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
              <div className="relative">
                <input ref={fileInputRef} type="file" accept="image/*,.pdf" className="hidden" onChange={handleFileSelected} />
                <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message or ask a question..." className="w-full px-4 py-3 pr-24 sm:px-6 sm:py-4 sm:pr-16 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#172DA1]/20 focus:border-[#172DA1] text-slate-900 placeholder:text-slate-400 transition-all shadow-sm" disabled={isLoading} />
                <button type="button" onClick={() => fileInputRef.current?.click()} className="absolute right-12 sm:right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl text-[#172DA1] hover:bg-[#172DA1]/10 transition-colors" title="Attach receipt">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button type="submit" disabled={!input.trim() || isLoading} className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#a00d25] text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#C8102E]/25 transition-all">
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-center text-xs text-slate-400 mt-3">Session-only &middot; Resets on refresh &middot; For user testing</p>
            </form>
          </div>
        </div>

        {/* Right Sidebar: Account + Things to Handle */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 360, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="border-l border-slate-200/80 bg-gradient-to-b from-white to-slate-50/80 overflow-y-auto overflow-x-hidden hidden lg:block"
            >
              <div className="p-6 space-y-6 w-[360px]">
                {/* Account Card */}
                <div>
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Your Account</h3>
                  <WexAccountCard
                    accountName={ACCOUNTS[0].name}
                    accountNumber={ACCOUNTS[0].number}
                    balance={ACCOUNTS[0].balance}
                    availableBalance={ACCOUNTS[0].availableBalance}
                  />
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {ACCOUNTS.slice(1).map((acc, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">{acc.name}</p>
                        <p className="text-lg font-bold text-[#172DA1]">${acc.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Things to Handle */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap size={14} className="text-[#1C6EFF]" />
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Things to handle</h3>
                    {thingCount > 0 && (
                      <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-full">{thingCount}</span>
                    )}
                  </div>

                  <div className="space-y-3">
                    {/* Next Best Move */}
                    {hasLeadTask && (
                      <div className="p-3 rounded-xl border border-slate-200 bg-white">
                        <p className="text-xs font-bold text-slate-900 mb-1">File your $340 dental claim</p>
                        <p className="text-[10px] text-slate-500 mb-2">Plan year ends in 3 days</p>
                        {showQrForClaim ? (
                          <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                            <p className="text-[10px] font-bold text-slate-700 mb-2">Scan with your phone</p>
                            <div className="flex items-center gap-3">
                              <div className="flex-shrink-0 p-1 bg-white rounded-lg border border-slate-200">
                                <QRCodeSVG value={typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}?flow=file-claim` : ""} size={80} level="M" />
                              </div>
                              <button type="button" onClick={() => setShowQrForClaim(false)} className="text-[10px] font-bold text-slate-500 hover:text-slate-900">Close</button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            <button onClick={() => setShowQrForClaim(true)} className="inline-flex items-center gap-1.5 bg-[#172DA1] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:opacity-95">
                              <Camera size={12} />Snap receipt
                            </button>
                            <button onClick={() => setOverlayWorkflow("missing_docs")} className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-600 border border-slate-200 hover:bg-slate-50">
                              Yes, file claim
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Just Handle It */}
                    {hasAgentApprove && (
                      <div className="p-3 rounded-xl border border-green-200 bg-green-50/50">
                        <p className="text-xs font-bold text-slate-900 mb-0.5">{MOCK_AGENT_APPROVAL.title}</p>
                        <p className="text-[10px] text-slate-500 mb-2">{MOCK_AGENT_APPROVAL.description}</p>
                        <button onClick={() => setOverlayWorkflow("approve_eob")} className="inline-flex items-center gap-1.5 bg-green-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:opacity-95">
                          <CheckCircle size={12} />Approve
                        </button>
                      </div>
                    )}

                    {/* Open Loops */}
                    {openLoops.map((loop) => (
                      <div key={loop.loopId} className="p-3 rounded-xl border border-slate-200 bg-white">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="text-xs font-bold text-slate-900">{loop.title || "Pending task"}</span>
                          <span className="text-[8px] font-bold uppercase tracking-widest text-[#C8102E] bg-red-50 px-1.5 py-0.5 rounded-full">Waiting</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mb-2">{loop.nextRequired?.label || "Resume to continue"}</p>
                        <div className="flex gap-1.5">
                          <button onClick={() => handleResumeLoop(loop.loopId)} className="px-3 py-1.5 text-[10px] font-bold rounded-lg bg-[#172DA1] text-white hover:opacity-95">Resume</button>
                          <button onClick={() => handleDismissLoop(loop.loopId)} className="w-7 h-7 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-900 flex items-center justify-center"><X size={12} /></button>
                        </div>
                      </div>
                    ))}

                    {thingCount === 0 && (
                      <p className="text-[10px] text-slate-500">
                        All caught up!{" "}
                        <button type="button" onClick={() => setOverlayWorkflow("fsa_deadline")} className="font-bold text-[#1C6EFF] hover:underline">Explore FSA spending ideas</button>
                      </p>
                    )}
                  </div>
                </div>

                {/* Hidden Gem */}
                {showHiddenGem && (
                  <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-200">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <Lightbulb size={14} className="text-purple-600 mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-0.5">Did you know?</p>
                          <p className="text-[10px] text-slate-600">Your Lifestyle Spending Account covers gym memberships. You have $200 to use.{" "}
                            <button type="button" onClick={() => setOverlayWorkflow("fsa_deadline")} className="font-bold text-purple-600 hover:underline">See how</button>
                          </p>
                        </div>
                      </div>
                      <button onClick={() => setDismissedHiddenGem(true)} className="w-6 h-6 rounded border border-purple-200 text-purple-400 hover:text-purple-700 flex items-center justify-center flex-shrink-0"><X size={10} /></button>
                    </div>
                  </div>
                )}

                {/* Quick flow links */}
                <div>
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">All Flows</h3>
                  <div className="grid grid-cols-2 gap-1.5">
                    {WORKFLOW_CARDS.map((wf) => (
                      <button key={wf.id} onClick={() => setOverlayWorkflow(wf.id)} className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 hover:border-slate-300 hover:bg-white text-left transition-all">
                        <wf.icon className={`w-3.5 h-3.5 ${wf.color}`} />
                        <span className="text-[10px] font-medium text-slate-700 truncate">{wf.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* ChatFlowOverlay (timeline takeover) */}
      <ChatFlowOverlay
        isOpen={overlayWorkflow !== null}
        workflowId={overlayWorkflow === null ? undefined : overlayWorkflow}
        onClose={() => setOverlayWorkflow(null)}
      />
    </div>
  );
}
