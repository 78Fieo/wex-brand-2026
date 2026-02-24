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
  Receipt,
  Timer,
  Users,
  Activity,
  History,
  Command,
  Search,
  Bell,
  User,
  MessageSquare,
  ChevronDown,
  ChevronUp,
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
import { buildAgentMessages, buildWorkflowAssistMessages } from "../lib/llm/agent-prompts";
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
import { AIGlowBorder } from "../components/ui/moving-border";
import ChatFlowOverlay from "../components/ChatFlowOverlay";
import wexLogoRed from "../assets/wex_logo_red.svg";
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

const ACCOUNTS_DATA = [
  { name: "HSA", balance: "$4,847.12", trend: "+12%", sub: "Investment: $2,100", fullName: "Health Savings Account", number: "****4821", numBalance: 4847.12 },
  { name: "Health FSA", balance: "$1,200.00", trend: "Exp: Dec 31", sub: "2 claims pending", fullName: "Health FSA", number: "****7390", numBalance: 1200.0 },
  { name: "Commuter", balance: "$240.00", trend: "Active", sub: "Next reload: Jan 1", fullName: "Commuter", number: "****2210", numBalance: 240.0 },
];

const RECENT_ACTIVITY = [
  { id: 1, merchant: "Walgreens", amount: "$42.50", status: "Approved", type: "FSA", date: "Today" },
  { id: 2, merchant: "Dr. Miller (Dental)", amount: "$340.00", status: "Under Review", type: "FSA", date: "Yesterday", claimId: "9482", statusSteps: ["Submitted", "Under Review", "Approved", "Paid"], currentStep: 1, calmCopy: "Usually takes 2-3 business days. We'll notify you when it's paid." },
  { id: 3, merchant: "Vanguard Invest", amount: "$500.00", status: "Completed", type: "HSA", date: "Dec 14" },
];

function workflowCardToFlat(uiCard) {
  if (!uiCard) return null;
  const rootId = "root";
  const elements = [{ key: rootId, type: uiCard.type, props: uiCard.props || {}, parentKey: null }];
  if (uiCard.children) uiCard.children.forEach((child, idx) => { elements.push({ key: `${rootId}-${idx}`, type: child.type, props: child.props || {}, parentKey: rootId }); });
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
  return (Array.isArray(suggestedActions) ? suggestedActions : []).map((a) => ({ id: a?.id, label: a?.label })).filter((a) => typeof a.id === "string" && allowedById.has(a.id)).map((a) => ({ id: a.id, label: allowedById.get(a.id) }));
}

function buildHistoryForLLM(messages) {
  return (Array.isArray(messages) ? messages.slice(-10) : []).filter((m) => m && (m.role === "user" || m.role === "assistant")).map((m) => ({ role: m.role, content: m.text }));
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
  if (workflowId === "claim_denied") return `Since last time: you were working on claim #${workflowData?.claimId || "9471"}. Next step: ${getNextRequired(stepId).label}.`;
  if (workflowId === "card_declined") return "Since last time: you were resolving a card decline.";
  if (workflowId === "add_bank") return "Since last time: you were adding a bank account.";
  if (workflowId === "cobra_enroll") return "Since last time: you were enrolling in COBRA coverage.";
  return "Since last time: you had an open task. Pick up where you left off.";
}

function getLoopId(workflowId) { return `loop_${workflowId}`; }

export default function AdaptiveFlowFullscreen_Classic({ onViewChange }) {
  // Chat state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeWorkflow, setActiveWorkflow] = useState(null);
  const [currentStepId, setCurrentStepId] = useState(null);
  const [workflowData, setWorkflowData] = useState({});
  const [openLoops, setOpenLoops] = useState([]);

  // Concept cards state
  const [overlayWorkflow, setOverlayWorkflow] = useState(null);
  const [showQrForClaim, setShowQrForClaim] = useState(false);
  const [filed, setFiled] = useState(false);
  const [agentApproved, setAgentApproved] = useState(false);
  const [dismissedHiddenGem, setDismissedHiddenGem] = useState(false);
  const [expandedActivityId, setExpandedActivityId] = useState(null);

  // Chat panel
  const [chatOpen, setChatOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  useEffect(() => { setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done")); }, []);

  const refreshOpenLoops = useCallback(() => { setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done")); }, []);

  const handleReset = useCallback(() => {
    setMessages([]); setActiveWorkflow(null); setCurrentStepId(null); setWorkflowData({}); setInput(""); clearActiveLoopId();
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

  // Resume from loop in chat panel
  const resumeFromLoop = useCallback((loop) => {
    if (!loop?.workflowId) return;
    const step = getWorkflowStep(loop.workflowId, loop.currentStepId);
    const recapText = loop.recap || buildRecap(loop.workflowId, loop.workflowData, loop.currentStepId);
    setActiveWorkflow(loop.workflowId); setCurrentStepId(loop.currentStepId); setWorkflowData(loop.workflowData || {});
    setMessages([{ id: Date.now(), role: "assistant", text: recapText, actions: step?.assistant?.actions || [], uiCard: step?.assistant?.uiCard || null, stepId: loop.currentStepId, isRecap: true }]);
    setActiveLoopId(loop.loopId); setChatOpen(true);
  }, []);

  useEffect(() => {
    const activeLoopId = getActiveLoopId();
    if (!activeLoopId) return;
    const loop = loadOpenLoops().find((item) => item.loopId === activeLoopId);
    if (loop) resumeFromLoop(loop);
  }, [resumeFromLoop]);

  const getLoopStatusForStep = (actionId, nextStepId) => {
    const waitingActions = new Set(["no_doc", "request", "email_me"]);
    if (waitingActions.has(actionId)) return "waiting_on_user";
    if (nextStepId && nextStepId.includes("upload")) return "waiting_on_user";
    return "active";
  };

  const handleStartWorkflow = useCallback((workflowId) => {
    const flow = WORKFLOW_REGISTRY[workflowId];
    if (!flow) return;
    setChatOpen(true); setActiveWorkflow(workflowId); setCurrentStepId("entry"); setWorkflowData(flow.mockData || {}); setActiveLoopId(getLoopId(workflowId));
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
        const question = transitionTarget === undefined ? `User clicked "${action.label}". Provide guidance.` : `No step for transition "${transitionTarget}". Provide guidance.`;
        (async () => {
          try {
            if (!apiKey) throw new Error("Missing gateway key");
            const llmMessages = buildWorkflowAssistMessages({ question, workflow: WORKFLOW_REGISTRY[activeWorkflow], step, allowedActions, workflowData, history });
            const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
            const suggested = normalizeSuggestedActions(parsed?.suggestedActions, allowedActions);
            setMessages((prev) => [...prev, { id: Date.now() + 2, role: "assistant", text: parsed?.text || "Here's what to do next.", actions: suggested.length > 0 ? suggested : allowedActions, uiCard: parsed?.uiCard || null, stepId: currentStep, isLLM: true }]);
          } catch {
            setMessages((prev) => [...prev, { id: Date.now() + 2, role: "assistant", text: "Try one of the options above.", actions: step?.assistant?.actions || [], stepId: currentStep }]);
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
    if (activeWorkflow && currentStepId) handleAction({ id: "_submit", label: "Upload receipt" }, currentStepId);
    else setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: "Thanks! I've attached your receipt." }]);
  }, [activeWorkflow, currentStepId, handleAction]);

  const handleSubmit = useCallback(async (e) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: trimmed }]);
    setInput(""); setIsLoading(true); setChatOpen(true);
    const detectedWorkflow = detectWorkflowFromInput(trimmed);
    if (activeWorkflow) {
      try {
        const apiKey = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
        if (!apiKey) throw new Error("Missing gateway key");
        const step = getWorkflowStep(activeWorkflow, currentStepId);
        const allowedActions = step?.assistant?.actions || [];
        const llmMessages = buildWorkflowAssistMessages({ question: trimmed, workflow: WORKFLOW_REGISTRY[activeWorkflow], step, allowedActions, workflowData, history: buildHistoryForLLM(messages) });
        const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
        const suggested = normalizeSuggestedActions(parsed?.suggestedActions, allowedActions);
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: parsed?.text || "Here's what I found.", actions: suggested.length > 0 ? suggested : allowedActions, stepId: currentStepId, isLLM: true }]);
      } catch {
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: "Try one of the options above.", actions: getWorkflowStep(activeWorkflow, currentStepId)?.assistant?.actions || [], stepId: currentStepId }]);
      } finally { setIsLoading(false); }
      return;
    }
    if (detectedWorkflow) {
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
          const llmMessages = buildAgentMessages({ input: trimmed, history: buildHistoryForLLM(messages) });
          const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: parsed?.text || "I'm here to help.", actions: Array.isArray(parsed?.actions) ? parsed.actions.map((t, i) => ({ id: `llm_${i}`, label: t })) : [], isLLM: true }]);
        } else {
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: `I understand you're asking about "${trimmed}". Try a workflow card above.`, actions: [{ id: "claim", label: "Help with a claim" }, { id: "card", label: "Card issue" }] }]);
        }
      } catch {
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: "I encountered an issue. Try one of the workflows." }]);
      }
      setIsLoading(false);
    }
  }, [input, isLoading, messages, activeWorkflow, currentStepId, workflowData, refreshOpenLoops]);

  const hasLeadTask = !filed;
  const hasAgentApprove = !agentApproved;
  const thingCount = (hasLeadTask ? 1 : 0) + openLoops.length + (hasAgentApprove ? 1 : 0);
  const showHiddenGem = thingCount <= 1 && !dismissedHiddenGem;

  const taskCards = [
    ...(hasLeadTask ? [{ id: "lead" }] : []),
    ...(hasAgentApprove ? [{ id: "approve" }] : []),
    ...openLoops.map((loop) => ({ id: loop.loopId, loop })),
  ];
  const frontTaskCard = taskCards[0] ?? null;
  const backTaskCards = taskCards.slice(1, 3);

  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-[#FDFDFF] to-[#F0F4FF] overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 sm:px-8 sm:py-4 border-b border-[#E1E8FF] bg-white/90 backdrop-blur-md flex-shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => onViewChange?.("drafts-index")} className="p-2 rounded-xl hover:bg-[#EDF1FF] transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#172DA1]" />
          </button>
          <div className="flex items-center gap-3">
            <img src={wexLogoRed} alt="WEX" className="h-7" />
            <div className="hidden sm:block">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#7A87B2] uppercase leading-none mb-0.5">Benefits</p>
              <p className="text-sm font-bold text-[#172DA1] tracking-tight">Sarah's Hub</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[#7A87B2]">
          <span className="hidden lg:block text-[11px] font-bold tracking-widest uppercase">{date}</span>
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#EDF1FF] transition-all"><Bell size={18} /></button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#EDF1FF] transition-all"><Search size={18} /></button>
          <div className="h-8 w-px bg-[#E1E8FF] mx-1" />
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#EDF1FF] to-white border-2 border-white shadow-sm flex items-center justify-center">
            <User size={18} className="text-[#7A87B2]" />
          </div>
        </div>
      </header>

      {/* Main: Dashboard + Chat panel */}
      <div className="flex-1 flex overflow-hidden">
        {/* Dashboard Column (primary, scrollable) */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 py-8 sm:px-8">
            {/* Greeting */}
            <section className="mb-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <h2 className="text-4xl md:text-5xl font-semibold text-[#172DA1] tracking-tight leading-[1.1]">Good afternoon, Sarah.</h2>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#EDF1FF] to-white border border-[#E1E8FF] text-[#172DA1] text-[10px] font-bold tracking-widest uppercase shadow-sm">
                  <Sparkles size={12} className="text-[#1C6EFF]" fill="currentColor" />Classic View
                </div>
              </div>
              <p className="text-[11px] text-[#7A87B2] font-medium mb-6">Based on your FSA and recent activity.</p>
            </section>

            {/* Account Card (hero) + compact tiles */}
            <section className="mb-8">
              <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#7A87B2] mb-4">Your Accounts</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <WexAccountCard
                    accountName={ACCOUNTS_DATA[0].fullName}
                    accountNumber={ACCOUNTS_DATA[0].number}
                    balance={ACCOUNTS_DATA[0].numBalance}
                    availableBalance={ACCOUNTS_DATA[0].numBalance}
                  />
                </div>
                {ACCOUNTS_DATA.slice(1).map((acc, i) => (
                  <div key={i} className="bg-white p-6 rounded-[28px] border border-[#E1E8FF] shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-black text-[#7A87B2] uppercase tracking-widest">{acc.name}</span>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-md bg-[#F5F7FF] ${acc.trend.startsWith("+") ? "text-green-600" : "text-[#5D688C]"}`}>{acc.trend}</span>
                    </div>
                    <p className="text-2xl font-medium tracking-tight text-[#172DA1] mb-1">{acc.balance}</p>
                    <p className="text-[11px] text-[#7A87B2] font-medium">{acc.sub}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Things to Handle */}
            <section className="mb-8">
              <AIGlowBorder borderRadius="1.5rem" duration={4000} containerClassName="w-full" glowIntensity="subtle" showBehindGlow={false}>
                <div className="bg-white rounded-[22px] p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#EDF1FF]/50 to-transparent rounded-bl-[100px] pointer-events-none opacity-50" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2">
                        <Zap size={18} className="text-[#1C6EFF]" />
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#172DA1]">
                          {openLoops.length > 0 ? "Continue where you left off?" : "Things to handle"}
                        </h3>
                        {thingCount > 0 && (
                          <span className="text-[10px] font-bold text-[#7A87B2] bg-[#F5F7FF] px-2 py-0.5 rounded-full">{thingCount} {thingCount === 1 ? "item" : "items"}</span>
                        )}
                      </div>
                    </div>

                    {/* 3D Card Stack */}
                    {frontTaskCard === null ? (
                      <p className="text-[11px] text-[#7A87B2] font-medium pt-2">
                        Your FSA has $200 left — 45 days to use it.{" "}
                        <button type="button" onClick={() => setOverlayWorkflow("fsa_deadline")} className="font-bold text-[#172DA1] hover:underline underline-offset-2">Want ideas for eligible spending?</button>
                      </p>
                    ) : (
                    <div
                      className="relative"
                      style={{ paddingBottom: backTaskCards.length > 0 ? `${backTaskCards.length * 12 + 10}px` : 0 }}
                    >
                      {/* Ghost cards — solid, scaled, and naturally darkened to simulate depth */}
                      {[...backTaskCards].reverse().map((card, i) => {
                        const depth = backTaskCards.length - i;
                        return (
                          <div
                            key={card.id}
                            className="absolute rounded-2xl border border-[#E1E8FF] bg-white overflow-hidden"
                            style={{
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: backTaskCards.length > 0 ? `${backTaskCards.length * 12 + 10}px` : 0,
                              transform: `translateY(${depth * 12}px) scale(${1 - depth * 0.04})`,
                              transformOrigin: "bottom center",
                              boxShadow: `0 ${4 - depth}px ${16 - depth * 4}px rgba(23,45,161,${0.07 - depth * 0.02})`,
                              zIndex: 10 - depth,
                            }}
                          >
                            {/* Dark overlay to simulate being deeper in the stack/shadow */}
                            <div 
                              className="absolute inset-0 pointer-events-none" 
                              style={{ backgroundColor: `rgba(23, 45, 161, ${depth * 0.03})` }} 
                            />
                          </div>
                        );
                      })}

                      {/* Front interactive card */}
                      <AnimatePresence mode="popLayout">
                        {frontTaskCard.id === "lead" && (
                          <motion.div
                            key="lead"
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -24, scale: 0.94, transition: { duration: 0.22 } }}
                            transition={{ type: "spring", damping: 26, stiffness: 320 }}
                            className="relative bg-white rounded-2xl"
                            style={{ zIndex: 20, boxShadow: "0 10px 30px -4px rgba(23,45,161,0.15), 0 4px 12px -2px rgba(23,45,161,0.08)" }}
                          >
                              <div className="p-4 rounded-2xl border border-[#E1E8FF] bg-[#FAFCFF]">
                                <p className="text-sm font-bold text-[#172DA1] mb-1">File your $340 dental claim today — plan year ends in 3 days</p>
                                <p className="text-[11px] text-[#5D688C] mb-3">This takes about 2 minutes. Snap a photo of your receipt and we'll fill in the rest.</p>
                                {showQrForClaim ? (
                                  <div className="p-4 rounded-2xl border border-[#E1E8FF] bg-white">
                                    <p className="text-[11px] font-bold text-[#172DA1] uppercase tracking-wider mb-2">Scan with your phone</p>
                                    <p className="text-[11px] text-[#5D688C] mb-3">Open your camera or a QR scanner, then capture your receipt in the app.</p>
                                    <div className="flex items-start gap-4">
                                      <div className="flex-shrink-0 p-2 bg-white rounded-xl border border-[#E1E8FF]">
                                        <QRCodeSVG value={typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}?flow=file-claim` : ""} size={120} level="M" />
                                      </div>
                                      <button type="button" onClick={() => setShowQrForClaim(false)} className="text-[11px] font-bold text-[#7A87B2] hover:text-[#172DA1]">Close</button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex flex-wrap gap-2">
                                    <button onClick={() => setShowQrForClaim(true)} className="inline-flex items-center gap-2 bg-[#172DA1] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm hover:opacity-95"><Camera size={14} />Snap receipt & file</button>
                                    <button onClick={() => setOverlayWorkflow("missing_docs")} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#5D688C] border border-[#E1E8FF] hover:bg-[#F5F7FF]">Yes, file claim</button>
                                    <button className="text-[11px] font-medium text-[#7A87B2] hover:text-[#172DA1]">Maybe later</button>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                          {frontTaskCard.id === "approve" && (
                          <motion.div
                            key="approve"
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -24, scale: 0.94, transition: { duration: 0.22 } }}
                            transition={{ type: "spring", damping: 26, stiffness: 320 }}
                            className="relative bg-white rounded-2xl"
                            style={{ zIndex: 20, boxShadow: "0 10px 30px -4px rgba(23,45,161,0.15), 0 4px 12px -2px rgba(23,45,161,0.08)" }}
                          >
                              <div className="p-4 rounded-2xl border border-[#E1E8FF] bg-[#F0FDF4]/50">
                                <p className="text-sm font-bold text-[#172DA1] mb-0.5">{MOCK_AGENT_APPROVAL.title}</p>
                                <p className="text-[11px] text-[#5D688C] mb-3">{MOCK_AGENT_APPROVAL.description}</p>
                                <button onClick={() => setOverlayWorkflow("approve_eob")} className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:opacity-95"><CheckCircle size={14} />Approve</button>
                              </div>
                            </motion.div>
                          )}
                          {frontTaskCard.loop && (
                          <motion.div
                            key={frontTaskCard.id}
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -24, scale: 0.94, transition: { duration: 0.22 } }}
                            transition={{ type: "spring", damping: 26, stiffness: 320 }}
                            className="relative bg-white rounded-2xl"
                            style={{ zIndex: 20, boxShadow: "0 10px 30px -4px rgba(23,45,161,0.15), 0 4px 12px -2px rgba(23,45,161,0.08)" }}
                          >
                              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 bg-white rounded-2xl border border-[#E1E8FF]/80">
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-[#172DA1]">{frontTaskCard.loop.title || "Pending task"}</span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8102E] bg-[#FFF0F2] px-2 py-0.5 rounded-full">Waiting on you</span>
                                  </div>
                                  <p className="text-[11px] text-[#5D688C] font-medium">{frontTaskCard.loop.nextRequired?.label || "Resume to continue"}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button onClick={() => handleResumeLoop(frontTaskCard.loop.loopId)} className="flex items-center gap-2 bg-[#172DA1] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:opacity-95"><Paperclip size={12} />Resume</button>
                                  <button onClick={() => handleDismissLoop(frontTaskCard.loop.loopId)} className="w-9 h-9 rounded-xl border border-[#E1E8FF] text-[#7A87B2] hover:text-[#172DA1] flex items-center justify-center"><X size={14} /></button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Stack depth label — sits in the peek zone */}
                        {backTaskCards.length > 0 && (
                          <div
                            className="absolute inset-x-0 flex justify-center items-center"
                            style={{ bottom: 2, zIndex: 15, pointerEvents: 'none' }}
                          >
                            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#B1C0EE]">
                              {backTaskCards.length} more
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </AIGlowBorder>
            </section>

            {/* Composer */}
            <section className="mb-8">
              <div className="flex items-center justify-between mb-2 pl-1">
                <p className="text-[10px] font-medium text-[#7A87B2]">Ask your benefits anything, in plain English.</p>
                <button type="button" onClick={() => setOverlayWorkflow(undefined)} className="text-[10px] font-bold text-[#1C6EFF] hover:underline uppercase tracking-wider">Try timeline flows</button>
              </div>
              <WexAIComposer mood="modernist" onOpenTimeline={handleOpenTimeline} />
            </section>

            {/* Hidden Gems */}
            {showHiddenGem && (
              <section className="mb-8">
                <div className="flex items-start justify-between gap-4 p-4 bg-[#F5F0FF]/60 rounded-2xl border border-[#E8E0FF]">
                  <div className="flex items-start gap-3">
                    <Lightbulb size={18} className="text-[#7C3AED] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold text-[#172DA1] uppercase tracking-wider mb-1">Did you know?</p>
                      <p className="text-sm text-[#5D688C]">
                        Your Lifestyle Spending Account covers gym memberships. You have $200 to use.{" "}
                        <button type="button" onClick={() => setOverlayWorkflow("fsa_deadline")} className="font-bold text-[#7C3AED] hover:underline">See how to use it</button>
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setDismissedHiddenGem(true)} className="w-8 h-8 rounded-lg border border-[#E1E8FF] text-[#7A87B2] hover:text-[#172DA1] flex items-center justify-center flex-shrink-0"><X size={14} /></button>
                </div>
              </section>
            )}

            {/* Recent Activity */}
            <section className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#7A87B2]">Recent Activity</h3>
                <div className="flex items-center gap-1 text-[10px] font-bold text-[#7A87B2] uppercase tracking-widest"><Activity size={12} />Live Updates</div>
              </div>
              <div className="space-y-3">
                {RECENT_ACTIVITY.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-transparent hover:border-[#E1E8FF] transition-all overflow-hidden">
                    <button type="button" onClick={() => setExpandedActivityId(expandedActivityId === item.id ? null : item.id)} className="group w-full flex items-center justify-between p-4 bg-white/40 hover:bg-white text-left cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.status === "Under Review" ? "bg-[#FFF7ED] text-amber-600" : "bg-[#EDF1FF] text-[#5D688C]"}`}>
                          <History size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#172DA1]">{item.merchant}</p>
                          <p className="text-[11px] text-[#7A87B2] font-medium">{item.date} &middot; {item.type} Account</p>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-6">
                        <div className="hidden sm:block">
                          <p className="text-sm font-bold text-[#172DA1]">{item.amount}</p>
                          <p className={`text-[10px] font-bold uppercase tracking-widest ${item.status === "Under Review" ? "text-amber-600" : "text-green-600"}`}>{item.status}</p>
                        </div>
                        <ChevronRight size={16} className={`text-[#B1C0EE] group-hover:text-[#172DA1] transition-transform ${expandedActivityId === item.id ? "rotate-90" : ""}`} />
                      </div>
                    </button>
                    {item.statusSteps && expandedActivityId === item.id && (
                      <div className="px-4 pb-4 pt-0 bg-white/60 border-t border-[#E1E8FF]/60">
                        <div className="flex items-center gap-2 mb-2">
                          {item.statusSteps.map((step, idx) => (
                            <React.Fragment key={step}>
                              <span className={`text-[10px] font-bold uppercase tracking-wider ${idx < item.currentStep ? "text-green-600" : idx === item.currentStep ? "text-[#172DA1]" : "text-[#7A87B2]"}`}>{step}</span>
                              {idx < item.statusSteps.length - 1 && <span className="text-[#E1E8FF]">&rarr;</span>}
                            </React.Fragment>
                          ))}
                        </div>
                        <p className="text-[11px] text-[#5D688C]">{item.calmCopy}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Footer */}
            <div className="mt-12 pb-8 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#7A87B2] bg-white px-4 py-2 rounded-full border border-[#E1E8FF] shadow-sm">
                <Command size={14} /> K to search anything
              </div>
              <div className="flex items-center gap-8">
                <button className="text-[11px] font-bold text-[#7A87B2] hover:text-[#172DA1] uppercase tracking-widest">Support</button>
                <button className="text-[11px] font-bold text-[#7A87B2] hover:text-[#172DA1] uppercase tracking-widest">Privacy</button>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Panel (collapsible right) */}
        <AnimatePresence>
          {chatOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 420, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="border-l border-[#E1E8FF] bg-white flex flex-col overflow-hidden hidden lg:flex"
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200/80 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center"><Sparkles className="w-4 h-4 text-white" /></div>
                  <span className="text-sm font-bold text-slate-900">WEX Assistant</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {messages.length > 0 && (
                    <button onClick={handleReset} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500" title="Reset"><RotateCcw className="w-4 h-4" /></button>
                  )}
                  <button onClick={() => setChatOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500" title="Close"><X className="w-4 h-4" /></button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4" style={{ width: 420 }}>
                {messages.length === 0 && (
                  <div className="text-center py-8">
                    <div className="mx-auto mb-4 flex justify-center">
                      <SiriOrb
                        size="56px"
                        colors={wexOrbColors}
                        animationDuration={15}
                      />
                    </div>
                    <p className="text-sm font-bold text-slate-900 mb-1">How can I help?</p>
                    <p className="text-xs text-slate-500">Ask a question or start a workflow.</p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {WORKFLOW_CARDS.slice(0, 4).map((wf) => (
                        <button key={wf.id} onClick={() => handleStartWorkflow(wf.id)} className={`p-3 rounded-xl border ${wf.borderColor} ${wf.bgColor} text-left hover:shadow-sm transition-all`}>
                          <wf.icon className={`w-4 h-4 ${wf.color} mb-1`} />
                          <p className="text-xs font-bold text-slate-900">{wf.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((message, idx) => (
                  <div key={message.id} className={`mb-4 ${message.role === "user" ? "flex justify-end" : ""}`}>
                    {message.type === "event" ? (
                      <div className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full bg-slate-100 text-slate-600 text-xs mx-auto border border-slate-200">
                        <AlertCircle className="w-3 h-3" />{message.text}
                      </div>
                    ) : message.role === "user" ? (
                      <div className="max-w-[85%]">
                        <div className={`px-4 py-2.5 rounded-2xl rounded-br-md text-sm ${message.isActionClick ? "bg-[#172DA1]/10 text-[#172DA1] border border-[#172DA1]/20" : "bg-gradient-to-br from-[#172DA1] to-[#0f1f6b] text-white shadow-sm"}`}>{message.text}</div>
                        {message.attachment && (
                          <div className="mt-1.5 px-3 py-1.5 rounded-lg border border-[#172DA1]/20 bg-[#172DA1]/5 text-[#172DA1] text-xs flex items-center gap-1.5"><Paperclip className="w-3 h-3" /><span className="truncate">{message.attachment.name}</span></div>
                        )}
                      </div>
                    ) : (
                      <div className="max-w-full">
                        <div className="flex items-start gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0"><Sparkles className="w-3.5 h-3.5 text-white" /></div>
                          <div className="flex-1 space-y-3">
                            <div className="px-4 py-3 rounded-2xl rounded-tl-md bg-slate-50 border border-slate-200 text-slate-800 text-sm leading-relaxed">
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
                              <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                                <JSONUIProvider registry={jsonRenderRegistry} initialData={workflowData} actionHandlers={jsonActionHandlers}>
                                  <Renderer tree={toJsonRenderTree(message.uiCard)} registry={jsonRenderRegistry} />
                                </JSONUIProvider>
                              </div>
                            )}
                            {message.actions && message.actions.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {message.actions.map((action, actionIdx) => (
                                  <button key={actionIdx} onClick={() => handleAction(action, message.stepId)} disabled={isLoading} className="px-3 py-2 text-xs font-medium rounded-xl border border-[#172DA1]/20 text-[#172DA1] bg-[#172DA1]/5 hover:bg-[#172DA1]/10 transition-all disabled:opacity-50">{action.label}</button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-start gap-2.5 mb-4">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0"><Sparkles className="w-3.5 h-3.5 text-white" /></div>
                    <div className="px-4 py-3 rounded-2xl rounded-tl-md bg-slate-50 border border-slate-200">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-[#172DA1]/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 bg-[#172DA1]/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 bg-[#172DA1]/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-slate-200/80 bg-white px-4 py-3 flex-shrink-0">
                <form onSubmit={handleSubmit}>
                  <div className="relative">
                    <input ref={fileInputRef} type="file" accept="image/*,.pdf" className="hidden" onChange={handleFileSelected} />
                    <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message..." className="w-full px-4 py-3 pr-20 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#172DA1]/20 focus:border-[#172DA1] text-sm text-slate-900 placeholder:text-slate-400 shadow-sm" disabled={isLoading} />
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="absolute right-11 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-[#172DA1] hover:bg-[#172DA1]/10 transition-colors flex items-center justify-center"><Paperclip className="w-4 h-4" /></button>
                    <button type="submit" disabled={!input.trim() || isLoading} className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#a00d25] text-white flex items-center justify-center disabled:opacity-40 transition-all"><Send className="w-4 h-4" /></button>
                  </div>
                </form>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Floating chat toggle when panel is closed */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#C8102E] to-[#172DA1] text-white flex items-center justify-center shadow-xl shadow-[#172DA1]/30 hover:scale-105 transition-transform z-40"
          title="Open chat"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      )}

      {/* ChatFlowOverlay (timeline takeover) */}
      <ChatFlowOverlay
        isOpen={overlayWorkflow !== null}
        workflowId={overlayWorkflow === null ? undefined : overlayWorkflow}
        onClose={() => setOverlayWorkflow(null)}
      />
    </div>
  );
}
