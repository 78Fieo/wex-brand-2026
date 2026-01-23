import React, { useState, useCallback, useRef, useEffect } from "react";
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
  Clock,
  Info,
  Paperclip,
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

// Workflow card configs
const WORKFLOW_CARDS = [
  {
    id: "claim_denied",
    label: "Claim Denied",
    icon: FileX,
    description: "Appeal a denied claim",
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
  },
  {
    id: "card_declined",
    label: "Card Declined",
    icon: CreditCard,
    description: "Resolve a declined transaction",
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
  {
    id: "add_bank",
    label: "Add Bank Account",
    icon: Building2,
    description: "Set up direct deposit",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  {
    id: "cobra_enroll",
    label: "COBRA Enrollment",
    icon: Heart,
    description: "Continue your coverage",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
  },
];

// Convert workflow nested UI card to json-render flat elements
function workflowCardToFlat(uiCard) {
  if (!uiCard) return null;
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

  return elements;
}

function toJsonRenderTree(uiCard) {
  if (!uiCard) return null;
  if (Array.isArray(uiCard)) return flatToTree(uiCard);
  // legacy nested card shape from scripted flows
  const flat = workflowCardToFlat(uiCard);
  return flat ? flatToTree(flat) : null;
}

function normalizeSuggestedActions(suggestedActions, allowedActions) {
  const allowedById = new Map((allowedActions || []).map((a) => [a.id, a.label]));
  const normalized = Array.isArray(suggestedActions) ? suggestedActions : [];
  return normalized
    .map((a) => ({ id: a?.id, label: a?.label }))
    .filter((a) => typeof a.id === "string" && allowedById.has(a.id))
    .map((a) => ({ id: a.id, label: allowedById.get(a.id) }));
}

function buildHistoryForLLM(messages) {
  const relevant = Array.isArray(messages) ? messages.slice(-10) : [];
  return relevant
    .filter((m) => m && (m.role === "user" || m.role === "assistant"))
    .map((m) => ({ role: m.role, content: m.text }));
}

function getLoopTitle(workflowId, workflowData) {
  switch (workflowId) {
    case "claim_denied":
      return `Claim #${workflowData?.claimId || "Unknown"} — Denied`;
    case "card_declined":
      return "Card declined — Resolve transaction";
    case "add_bank":
      return "Add bank account — Direct deposit";
    case "cobra_enroll":
      return "COBRA enrollment — Continue coverage";
    default:
      return "Open workflow";
  }
}

function getNextRequired(stepId) {
  if (!stepId) return { type: "action", label: "Resume" };
  if (stepId.includes("upload")) {
    return { type: "file_upload", label: "Upload itemized statement" };
  }
  if (stepId.includes("request")) {
    return { type: "call_provider", label: "Request from provider" };
  }
  if (stepId.includes("confirm")) {
    return { type: "confirm", label: "Confirm details" };
  }
  return { type: "action", label: "Resume workflow" };
}

function buildRecap(workflowId, workflowData, stepId) {
  if (workflowId === "claim_denied") {
    return `Since last time: you were appealing claim #${workflowData?.claimId || "9471"} for ${workflowData?.provider || "your provider"}. Next step: ${getNextRequired(stepId).label}.`;
  }
  if (workflowId === "card_declined") {
    return "Since last time: you were resolving a card decline. Next step: choose a resolution path.";
  }
  if (workflowId === "add_bank") {
    return "Since last time: you were adding a bank account for direct deposit. Next step: finish your bank details.";
  }
  if (workflowId === "cobra_enroll") {
    return "Since last time: you were enrolling in COBRA coverage. Next step: continue the enrollment details.";
  }
  return "Since last time: you had an open task. Pick up where you left off.";
}

function getLoopId(workflowId) {
  return `loop_${workflowId}`;
}

/**
 * AdaptiveFlowFullscreen
 * Full-screen takeover chat experience for user testing reactive workflows.
 * Session-only history (resets on refresh or explicit reset).
 */
export default function AdaptiveFlowFullscreen({ onViewChange }) {
  // Session-only conversation state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Workflow state
  const [activeWorkflow, setActiveWorkflow] = useState(null);
  const [currentStepId, setCurrentStepId] = useState(null);
  const [workflowData, setWorkflowData] = useState({});
  const [showWorkflowPicker, setShowWorkflowPicker] = useState(true);
  const [openLoops, setOpenLoops] = useState([]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done"));
  }, []);

  // Reset session
  const handleReset = useCallback(() => {
    setMessages([]);
    setActiveWorkflow(null);
    setCurrentStepId(null);
    setWorkflowData({});
    setShowWorkflowPicker(true);
    setInput("");
    clearActiveLoopId();
  }, []);

  const refreshOpenLoops = useCallback(() => {
    setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done"));
  }, []);

  const resumeFromLoop = useCallback(
    (loop) => {
      if (!loop?.workflowId) return;
      const step = getWorkflowStep(loop.workflowId, loop.currentStepId);
      const recapText = loop.recap || buildRecap(loop.workflowId, loop.workflowData, loop.currentStepId);

      setShowWorkflowPicker(false);
      setActiveWorkflow(loop.workflowId);
      setCurrentStepId(loop.currentStepId);
      setWorkflowData(loop.workflowData || {});

      const recapMessage = {
        id: Date.now(),
        role: "assistant",
        text: recapText,
        actions: step?.assistant?.actions || [],
        uiCard: step?.assistant?.uiCard || null,
        stepId: loop.currentStepId,
        isRecap: true,
      };

      setMessages([recapMessage]);
      setActiveLoopId(loop.loopId);
    },
    []
  );

  const handleResumeOpenLoop = useCallback(
    (loopId) => {
      const loop = loadOpenLoops().find((item) => item.loopId === loopId);
      if (loop) {
        resumeFromLoop(loop);
      }
    },
    [resumeFromLoop]
  );

  const handleDismissOpenLoop = useCallback(
    (loopId) => {
      dismissOpenLoop(loopId);
      refreshOpenLoops();
    },
    [refreshOpenLoops]
  );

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
    if (loop) {
      resumeFromLoop(loop);
    }
  }, [resumeFromLoop]);

  // Start a workflow simulation
  const handleStartWorkflow = useCallback((workflowId) => {
    const flow = WORKFLOW_REGISTRY[workflowId];
    if (!flow) return;

    setShowWorkflowPicker(false);
    setActiveWorkflow(workflowId);
    setCurrentStepId("entry");
    setWorkflowData(flow.mockData || {});
    setActiveLoopId(getLoopId(workflowId));

    const firstStep = getWorkflowStep(workflowId, "entry");
    const card = WORKFLOW_CARDS.find((w) => w.id === workflowId);

    // Create initial messages
    const newMessages = [
      {
        id: Date.now(),
        role: "system",
        type: "event",
        text: `${card?.label || "Workflow"} started`,
        workflowId,
      },
      {
        id: Date.now() + 1,
        role: "assistant",
        text: firstStep?.assistant?.text || "How can I help you?",
        actions: firstStep?.assistant?.actions || [],
        uiCard: firstStep?.assistant?.uiCard || null,
        stepId: "entry",
      },
    ];

    setMessages(newMessages);

    upsertOpenLoop({
      loopId: getLoopId(workflowId),
      workflowId,
      status: "active",
      currentStepId: "entry",
      workflowData: flow.mockData || {},
      nextRequired: getNextRequired("entry"),
      recap: buildRecap(workflowId, flow.mockData || {}, "entry"),
      title: getLoopTitle(workflowId, flow.mockData || {}),
    });
    refreshOpenLoops();
  }, [refreshOpenLoops]);

  // Handle action button clicks from workflow messages
  const handleAction = useCallback(
    (action, currentStep) => {
      if (!activeWorkflow || !currentStep) return;

      const step = getWorkflowStep(activeWorkflow, currentStep);
      const transitionTarget = step?.transitions ? step.transitions[action.id] : undefined;
      const loopId = getLoopId(activeWorkflow);

      // Add user "click" as a message
      const userMessage = {
        id: Date.now(),
        role: "user",
        text: action.label,
        isActionClick: true,
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      // Get next step
      setTimeout(() => {
        const nextStep = getNextStep(activeWorkflow, currentStep, action.id);

        // If a transition exists but step is missing, use LLM to fill the gap.
        // Also, if no scripted transition exists for this action, let LLM provide guidance while keeping the flow pinned.
        const shouldLLMFallback =
          (!!activeWorkflow && !!currentStep && (transitionTarget === undefined || (transitionTarget && transitionTarget !== "_exit" && !nextStep)));

        if (shouldLLMFallback) {
          const allowedActions = step?.assistant?.actions || [];
          const apiKey = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
          const history = buildHistoryForLLM(messages);

          const question =
            transitionTarget === undefined
              ? `User clicked \"${action.label}\". Provide guidance for this step and offer allowed actions.`
              : `The scripted flow has no defined step for transition \"${transitionTarget}\" after action \"${action.label}\". Provide guidance and offer allowed actions.`;

          (async () => {
            try {
              if (!apiKey) throw new Error("Missing gateway key");
              const llmMessages = buildWorkflowAssistMessages({
                question,
                workflow: WORKFLOW_REGISTRY[activeWorkflow],
                step: step,
                allowedActions,
                workflowData,
                history,
              });
              const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
              const suggested = normalizeSuggestedActions(parsed?.suggestedActions, allowedActions);
              const assistantMessage = {
                id: Date.now() + 2,
                role: "assistant",
                text: parsed?.text || "Here's what to do next.",
                actions: suggested.length > 0 ? suggested : allowedActions,
                uiCard: parsed?.uiCard || null,
                stepId: currentStep, // keep pinned
                isLLM: true,
              };
              setMessages((prev) => [...prev, assistantMessage]);

              upsertOpenLoop({
                loopId,
                workflowId: activeWorkflow,
                status: "waiting_on_user",
                currentStepId: currentStep,
                workflowData,
                nextRequired: getNextRequired(currentStep),
                recap: buildRecap(activeWorkflow, workflowData, currentStep),
                title: getLoopTitle(activeWorkflow, workflowData),
              });
              refreshOpenLoops();
            } catch (err) {
              const assistantMessage = {
                id: Date.now() + 2,
                role: "assistant",
                text:
                  "I can help explain this step. If you don't have the document, try \"Request from provider\" or choose another option above.",
                actions: step?.assistant?.actions || [],
                stepId: currentStep,
                isLLM: false,
              };
              setMessages((prev) => [...prev, assistantMessage]);
            } finally {
              setIsLoading(false);
            }
          })();

          return;
        }

        if (!nextStep) {
          // Flow complete or exit
          const completeMessage = {
            id: Date.now() + 1,
            role: "assistant",
            text: "Is there anything else I can help you with?",
            actions: [
              { id: "new_question", label: "I have another question" },
              { id: "done", label: "I'm all set" },
            ],
          };
          setMessages((prev) => [...prev, completeMessage]);
          setActiveWorkflow(null);
          setCurrentStepId(null);
          completeOpenLoop(loopId);
          clearActiveLoopId();
          refreshOpenLoops();
        } else {
          // Continue flow
          setCurrentStepId(nextStep.id);
          const assistantMessage = {
            id: Date.now() + 1,
            role: "assistant",
            text: nextStep.assistant?.text || "...",
            actions: nextStep.assistant?.actions || [],
            uiCard: nextStep.assistant?.uiCard || null,
            stepId: nextStep.id,
          };
          setMessages((prev) => [...prev, assistantMessage]);

          upsertOpenLoop({
            loopId,
            workflowId: activeWorkflow,
            status: getLoopStatusForStep(action.id, nextStep.id),
            currentStepId: nextStep.id,
            workflowData,
            nextRequired: getNextRequired(nextStep.id),
            recap: buildRecap(activeWorkflow, workflowData, nextStep.id),
            title: getLoopTitle(activeWorkflow, workflowData),
          });
          refreshOpenLoops();
        }

        setIsLoading(false);
      }, 600);
    },
    [activeWorkflow, messages, workflowData, refreshOpenLoops]
  );

  // Handle json-render action callbacks
  const jsonActionHandlers = {
    submit_form: (params) => {
      console.log("Form submitted:", params);
      // Simulate form submission progressing the flow
      if (activeWorkflow && currentStepId) {
        handleAction({ id: "_submit", label: "Form submitted" }, currentStepId);
      }
    },
    upload_file: () => {
      fileInputRef.current?.click();
    },
    confirm_action: (params) => {
      console.log("Action confirmed:", params);
      if (activeWorkflow && currentStepId) {
        handleAction({ id: "confirm", label: "Confirmed" }, currentStepId);
      }
    },
    open_details: (params) => {
      console.log("Open details:", params);
    },
  };

  const handleFileSelected = useCallback(
    (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const userMessage = {
        id: Date.now(),
        role: "user",
        text: "Uploaded receipt",
        attachment: {
          name: file.name,
          type: file.type || "file",
          size: file.size,
        },
        isAttachment: true,
      };

      setMessages((prev) => [...prev, userMessage]);
      event.target.value = "";

      if (activeWorkflow && currentStepId) {
        handleAction({ id: "_submit", label: "Upload receipt" }, currentStepId);
        upsertOpenLoop({
          loopId: getLoopId(activeWorkflow),
          workflowId: activeWorkflow,
          status: "active",
          currentStepId: currentStepId,
          workflowData,
          nextRequired: getNextRequired(currentStepId),
          recap: buildRecap(activeWorkflow, workflowData, currentStepId),
          title: getLoopTitle(activeWorkflow, workflowData),
        });
        refreshOpenLoops();
      } else {
        const assistantMessage = {
          id: Date.now() + 1,
          role: "assistant",
          text: "Thanks! I’ve attached your receipt. What would you like to do next?",
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    },
    [activeWorkflow, currentStepId, handleAction, workflowData, refreshOpenLoops]
  );

  // Handle freeform user message submission
  const handleSubmit = useCallback(
    async (e) => {
      e?.preventDefault();
      const trimmed = input.trim();
      if (!trimmed || isLoading) return;

      const userMessage = {
        id: Date.now(),
        role: "user",
        text: trimmed,
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setIsLoading(true);
      setShowWorkflowPicker(false);

      // Check if input triggers a workflow
      const detectedWorkflow = detectWorkflowFromInput(trimmed);

      // If we're in an active workflow, use LLM assist for freeform questions (do not advance step).
      if (activeWorkflow) {
        try {
          const apiKey = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
          if (!apiKey) throw new Error("Missing gateway key");

          const step = getWorkflowStep(activeWorkflow, currentStepId);
          const allowedActions = step?.assistant?.actions || [];
          const history = buildHistoryForLLM(messages);
          const llmMessages = buildWorkflowAssistMessages({
            question: trimmed,
            workflow: WORKFLOW_REGISTRY[activeWorkflow],
            step,
            allowedActions,
            workflowData,
            history,
          });
          const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });
          const suggested = normalizeSuggestedActions(parsed?.suggestedActions, allowedActions);
          const assistantMessage = {
            id: Date.now() + 1,
            role: "assistant",
            text: parsed?.text || "Here's what I found.",
            actions: suggested.length > 0 ? suggested : allowedActions,
            uiCard: parsed?.uiCard || null,
            stepId: currentStepId,
            isLLM: true,
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } catch (err) {
          const assistantMessage = {
            id: Date.now() + 1,
            role: "assistant",
            text:
              "I can help explain. An itemized statement usually comes from your provider's billing office or patient portal. If you don't have it, try \"Request from provider\".",
            actions: getWorkflowStep(activeWorkflow, currentStepId)?.assistant?.actions || [],
            stepId: currentStepId,
            isLLM: false,
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } finally {
          setIsLoading(false);
        }
        return;
      }

      if (detectedWorkflow && !activeWorkflow) {
        // Start the detected workflow
        setTimeout(() => {
          const flow = WORKFLOW_REGISTRY[detectedWorkflow];
          const firstStep = getWorkflowStep(detectedWorkflow, "entry");
          const card = WORKFLOW_CARDS.find((w) => w.id === detectedWorkflow);

          setActiveWorkflow(detectedWorkflow);
          setCurrentStepId("entry");
          setWorkflowData(flow.mockData || {});
            setActiveLoopId(getLoopId(detectedWorkflow));

          const assistantMessage = {
            id: Date.now() + 1,
            role: "assistant",
            text: firstStep?.assistant?.text || "Let me help you with that.",
            actions: firstStep?.assistant?.actions || [],
            uiCard: firstStep?.assistant?.uiCard || null,
            stepId: "entry",
          };

          setMessages((prev) => [...prev, assistantMessage]);
            upsertOpenLoop({
              loopId: getLoopId(detectedWorkflow),
              workflowId: detectedWorkflow,
              status: "active",
              currentStepId: "entry",
              workflowData: flow.mockData || {},
              nextRequired: getNextRequired("entry"),
              recap: buildRecap(detectedWorkflow, flow.mockData || {}, "entry"),
              title: getLoopTitle(detectedWorkflow, flow.mockData || {}),
            });
            refreshOpenLoops();
          setIsLoading(false);
        }, 600);
      } else {
        // Freeform conversation - try gateway, fallback to simple response
        try {
          const apiKey = import.meta.env.VITE_WEX_AI_GATEWAY_KEY || "";
          if (apiKey) {
            const history = buildHistoryForLLM(messages);
            const llmMessages = buildAgentMessages({ input: trimmed, history });
            const { parsed } = await callWexAIGateway({ messages: llmMessages, apiKey });

            const assistantMessage = {
              id: Date.now() + 1,
              role: "assistant",
              text: parsed?.text || "I'm here to help. What would you like to know?",
              actions: Array.isArray(parsed?.actions) ? parsed.actions.map((t, i) => ({ id: `llm_${i}`, label: t })) : [],
              uiCard: parsed?.uiCard || null,
              isLLM: true,
            };
            setMessages((prev) => [...prev, assistantMessage]);
          } else {
            // No gateway key - simple fallback
            const assistantMessage = {
              id: Date.now() + 1,
              role: "assistant",
              text: `I understand you're asking about "${trimmed}". Try clicking one of the workflow buttons above to see a scripted demo, or ask about claims, cards, bank accounts, or COBRA.`,
              actions: [
                { id: "claim", label: "Help with a claim" },
                { id: "card", label: "Card issue" },
                { id: "bank", label: "Set up direct deposit" },
              ],
            };
            setMessages((prev) => [...prev, assistantMessage]);
          }
        } catch (err) {
          console.error("Gateway error:", err);
          const assistantMessage = {
            id: Date.now() + 1,
            role: "assistant",
            text: "I encountered an issue. Try one of the scripted workflows to see the full experience.",
          };
          setMessages((prev) => [...prev, assistantMessage]);
        }
        setIsLoading(false);
      }
    },
    [input, isLoading, messages, activeWorkflow, currentStepId, workflowData, refreshOpenLoops]
  );

  // Get current workflow progress
  const getWorkflowProgress = () => {
    if (!activeWorkflow) return null;
    const flow = WORKFLOW_REGISTRY[activeWorkflow];
    if (!flow) return null;
    const currentIndex = flow.steps.findIndex((s) => s.id === currentStepId);
    return {
      current: currentIndex + 1,
      total: flow.steps.length,
      percentage: ((currentIndex + 1) / flow.steps.length) * 100,
    };
  };

  const progress = getWorkflowProgress();

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onViewChange?.("drafts-index")}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
            title="Back to drafts"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center shadow-lg shadow-[#172DA1]/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                WEX Assistant
              </h1>
              <p className="text-xs text-slate-500">
                {activeWorkflow
                  ? `${WORKFLOW_CARDS.find((w) => w.id === activeWorkflow)?.label} Flow`
                  : "Fullscreen Chat Experience"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {activeWorkflow && progress && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-sm">
              <Clock className="w-4 h-4 text-slate-500" />
              <span className="text-slate-600">
                Step {progress.current}/{progress.total}
              </span>
            </div>
          )}
          {(activeWorkflow || messages.length > 0) && (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          )}
          <button
            onClick={() => onViewChange?.("drafts-index")}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Column */}
        <div className="flex-1 flex flex-col">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-6 py-8">
              <AnimatePresence mode="popLayout">
                {/* Workflow Picker (shown when no active workflow) */}
                {showWorkflowPicker && messages.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <div className="text-center py-6">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center mx-auto mb-5 shadow-xl shadow-[#172DA1]/25">
                        <Sparkles className="w-10 h-10 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold text-slate-900 mb-3">
                        Good afternoon, Sarah
                      </h2>
                      <p className="text-lg text-slate-600 max-w-lg mx-auto">
                        Start a workflow to test reactive chat flows, or type a message below.
                      </p>
                    </div>

                    {openLoops.length > 0 && (
                      <div className="bg-white/80 border border-slate-200 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                            <Clock className="w-4 h-4 text-[#1C6EFF]" />
                            Open Loops
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8102E]">
                            Needs action
                          </span>
                        </div>
                        <div className="space-y-3">
                          {openLoops.map((loop) => (
                            <div
                              key={loop.loopId}
                              className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-white"
                            >
                              <div className="space-y-1">
                                <div className="text-sm font-semibold text-slate-900">
                                  {loop.title || "Open workflow"}
                                </div>
                                <div className="text-xs text-slate-500">
                                  {loop.nextRequired?.label || "Resume to continue"}
                                </div>
                                {loop.lastUpdatedAt && (
                                  <div className="text-[10px] text-slate-400">
                                    Updated {new Date(loop.lastUpdatedAt).toLocaleDateString("en-US")}
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleResumeOpenLoop(loop.loopId)}
                                  className="px-4 py-2 text-xs font-bold rounded-xl bg-[#172DA1] text-white shadow-sm hover:opacity-95"
                                >
                                  Resume
                                </button>
                                <button
                                  onClick={() => handleDismissOpenLoop(loop.loopId)}
                                  className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900"
                                >
                                  Dismiss
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {WORKFLOW_CARDS.map((workflow) => (
                        <motion.button
                          key={workflow.id}
                          onClick={() => handleStartWorkflow(workflow.id)}
                          className={`group flex items-start gap-4 p-5 rounded-2xl border ${workflow.borderColor} ${workflow.bgColor} hover:shadow-lg transition-all text-left`}
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div
                            className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center ${workflow.color} shadow-sm group-hover:shadow-md transition-shadow`}
                          >
                            <workflow.icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-slate-900 text-lg">
                              {workflow.label}
                            </div>
                            <div className="text-sm text-slate-600 mt-0.5">
                              {workflow.description}
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400 mt-3 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 justify-center text-sm text-slate-500">
                      <Info className="w-4 h-4" />
                      <span>Or type a question below to start a freeform conversation</span>
                    </div>
                  </motion.div>
                )}

                {/* Message List */}
                {messages.map((message, idx) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`mb-6 ${
                      message.role === "user" ? "flex justify-end" : ""
                    }`}
                  >
                    {message.type === "event" ? (
                      // System event message
                      <div className="flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-slate-100 to-slate-50 text-slate-600 text-sm mx-auto border border-slate-200">
                        <AlertCircle className="w-4 h-4" />
                        {message.text}
                      </div>
                    ) : message.role === "user" ? (
                      // User message
                      <div className="max-w-[75%]">
                        <div className={`px-5 py-3 rounded-2xl rounded-br-md ${
                          message.isActionClick 
                            ? "bg-[#172DA1]/10 text-[#172DA1] border border-[#172DA1]/20" 
                            : "bg-gradient-to-br from-[#172DA1] to-[#0f1f6b] text-white shadow-lg shadow-[#172DA1]/20"
                        }`}>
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
                      // Assistant message
                      <div className="max-w-[90%]">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#172DA1]/20">
                            <Sparkles className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 space-y-4">
                            {/* Text content */}
                            <div className="px-5 py-4 rounded-2xl rounded-tl-md bg-white border border-slate-200 shadow-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                              {message.text}
                            </div>

                            {/* UI Card from workflow */}
                            {message.uiCard && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
                              >
                                <JSONUIProvider
                                  registry={jsonRenderRegistry}
                                  initialData={workflowData}
                                  actionHandlers={jsonActionHandlers}
                                >
                                  <Renderer
                                    tree={toJsonRenderTree(message.uiCard)}
                                    registry={jsonRenderRegistry}
                                  />
                                </JSONUIProvider>
                              </motion.div>
                            )}

                            {/* Action buttons */}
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
                                    onClick={() => handleAction(action, message.stepId)}
                                    disabled={isLoading}
                                    className="px-4 py-2.5 text-sm font-medium rounded-xl border border-[#172DA1]/20 text-[#172DA1] bg-[#172DA1]/5 hover:bg-[#172DA1]/10 hover:border-[#172DA1]/30 transition-all disabled:opacity-50"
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

                {/* Loading indicator */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-4 mb-6"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#172DA1] flex items-center justify-center shadow-lg shadow-[#172DA1]/20">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div className="px-5 py-4 rounded-2xl rounded-tl-md bg-white border border-slate-200 shadow-sm">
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
          <div className="border-t border-slate-200/80 bg-white/80 backdrop-blur-md px-6 py-5">
            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={handleFileSelected}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message or ask a question..."
                  className="w-full px-6 py-4 pr-16 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#172DA1]/20 focus:border-[#172DA1] text-slate-900 placeholder:text-slate-400 transition-all shadow-sm"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl text-[#172DA1] hover:bg-[#172DA1]/10 transition-colors"
                  title="Attach receipt"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#a00d25] text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#C8102E]/25 transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-center text-xs text-slate-400 mt-3">
                Session-only • Resets on refresh • For user testing
              </p>
            </form>
          </div>
        </div>

        {/* Workbench Panel (shows active workflow context) */}
        {activeWorkflow && (
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-80 border-l border-slate-200/80 bg-slate-50/50 p-6 hidden lg:block"
          >
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Active Workflow
            </h3>
            <div className="space-y-5">
              {(() => {
                const workflow = WORKFLOW_CARDS.find(
                  (w) => w.id === activeWorkflow
                );
                if (!workflow) return null;
                return (
                  <>
                    <div
                      className={`p-5 rounded-2xl border ${workflow.borderColor} ${workflow.bgColor}`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center ${workflow.color} shadow-sm`}
                        >
                          <workflow.icon className="w-5 h-5" />
                        </div>
                        <div className="font-semibold text-slate-900">
                          {workflow.label}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600">
                        {workflow.description}
                      </p>
                    </div>

                    {progress && (
                      <div className="p-4 rounded-xl bg-white border border-slate-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700">
                            Progress
                          </span>
                          <span className="text-sm text-slate-500">
                            {progress.current} of {progress.total}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-[#172DA1] to-[#C8102E] rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress.percentage}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="p-4 rounded-xl bg-white border border-slate-200">
                      <h4 className="text-sm font-medium text-slate-700 mb-3">
                        JTBD Mapping
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-600">
                        {activeWorkflow === "claim_denied" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>View claim status</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>Appeal denied claim</span>
                            </li>
                          </>
                        )}
                        {activeWorkflow === "card_declined" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>Understand decline reason</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>Resolve payment issue</span>
                            </li>
                          </>
                        )}
                        {activeWorkflow === "add_bank" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>Set up direct deposit</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>Receive reimbursement</span>
                            </li>
                          </>
                        )}
                        {activeWorkflow === "cobra_enroll" && (
                          <>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>Continue health coverage</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>Understand COBRA costs</span>
                            </li>
                          </>
                        )}
                      </ul>
                    </div>
                  </>
                );
              })()}
            </div>
          </motion.aside>
        )}
      </div>
    </div>
  );
}
