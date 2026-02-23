import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AIGlowBorder } from '@/components/ui/moving-border';
import {
  Sparkles, Search, Bell, User, Command, ChevronRight,
  CheckCircle2, History, AlertCircle, Activity, Zap, ArrowRight, Clock, Paperclip, X,
  Camera, CheckCircle, Lightbulb, ReceiptText
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { WexAIComposer } from '@/components/ui/WexAIComposer';
import ChatFlowOverlay from '@/components/ChatFlowOverlay';
import wexLogoRed from '../assets/wex_logo_red.svg';
import { loadOpenLoops, setActiveLoopId, dismissOpenLoop } from '@/lib/open-loops-store';

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.15 }
  }
};

const staggerItem = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] } }
};

// Mock: one "agent handled it" item for Just Handle It concept
const MOCK_AGENT_APPROVAL = {
  id: 'agent-eob-9471',
  title: 'Approve document for your claim',
  description: 'I added the document from Dr. Miller\'s office (the summary of what your insurance paid) to your claim. Ready when you are.',
  claimId: '9471',
};

/**
 * AdaptiveFlowOpenLoops_ConceptCards
 * Duplicate of Adaptive Flow (Open Loops) with workshop concept cards applied.
 * One "things to handle" zone; status/alerts/hidden gems integrated into existing blocks.
 */
const AdaptiveFlowOpenLoops_ConceptCards = ({ onViewChange }) => {
  const [mood, setMood] = useState('modernist');
  const [filed, setFiled] = useState(false);
  const [openLoops, setOpenLoops] = useState([]);
  const [agentApproved, setAgentApproved] = useState(false);
  const [dismissedHiddenGem, setDismissedHiddenGem] = useState(false);
  const [expandedActivityId, setExpandedActivityId] = useState(null);
  const [overlayGoal, setOverlayGoal] = useState(null);
  const [showQrForClaim, setShowQrForClaim] = useState(false);

  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  const userName = "Sarah";

  const moods = [
    { id: 'minimalist', name: 'Minimalist' },
    { id: 'concierge', name: 'Concierge' },
    { id: 'modernist', name: 'Modernist' }
  ];

  const accounts = [
    { name: 'HSA', balance: '$4,847.12', trend: '+12%', color: 'text-wex-blue-accent', sub: 'Investment: $2,100' },
    { name: 'Health FSA', balance: '$1,200.00', trend: 'Exp: Dec 31', color: 'text-wex-blue-main', sub: '2 claims pending' },
    { name: 'Commuter', balance: '$240.00', trend: 'Active', color: 'text-[#5D688C]', sub: 'Next reload: Jan 1' },
  ];

  // Recent activity with optional claim tracker (Always Know Where You Stand)
  const recentActivity = [
    { id: 1, merchant: 'Walgreens', amount: '$42.50', status: 'Approved', type: 'FSA', date: 'Today' },
    {
      id: 2,
      merchant: 'Dr. Miller (Dental)',
      amount: '$340.00',
      status: 'Under Review',
      type: 'FSA',
      date: 'Yesterday',
      alert: false,
      claimId: '9482',
      statusSteps: ['Submitted', 'Under Review', 'Approved', 'Paid'],
      currentStep: 1,
      calmCopy: 'Usually takes 2–3 business days. You\'re all set once approved — we\'ll notify you when it\'s paid.',
    },
    { id: 3, merchant: 'Vanguard Invest', amount: '$500.00', status: 'Completed', type: 'HSA', date: 'Dec 14' },
  ];

  const getContainerStyles = () => {
    switch (mood) {
      case 'concierge':
        return "text-center items-center max-w-2xl mx-auto";
      case 'modernist':
        return "text-left max-w-5xl mx-auto bg-white/40 backdrop-blur-xl rounded-[40px] p-8 md:p-14 border border-white/60 shadow-2xl shadow-[#172DA1]/10";
      default:
        return "text-left max-w-5xl mx-auto";
    }
  };

  useEffect(() => {
    setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done"));
  }, []);

  const handleResumeLoop = (loopId) => {
    const loop = loadOpenLoops().find((l) => l.loopId === loopId);
    setActiveLoopId(loopId);
    setOverlayGoal(loop?.title || "I need help with a previous task I started.");
  };

  const handleDismissLoop = (loopId) => {
    dismissOpenLoop(loopId);
    setOpenLoops(loadOpenLoops().filter((loop) => loop.status !== "done"));
  };

  const handleOpenTimeline = useCallback(({ text, intent }) => {
    const intentToGoal = {
      file_claim: "I need help filing a claim for a recent medical visit.",
      claim_status: "Can you check the status of my recent claims?",
      balances: "What are my current account balances?",
      transactions: "Show me my recent transactions.",
      hsa_investing: "I'd like to learn about HSA investment options.",
      card_help: "My benefits card was just declined. Can you help me figure out why and fix it?",
      life_event: "I need help with a life event change to my benefits.",
      eligibility: "Can you help me check if something is eligible for my benefits?",
      deadlines: "What are my upcoming FSA spending deadlines and how can I use my remaining balance?",
      general: null,
    };
    const goal = intentToGoal[intent] ?? text ?? null;
    setOverlayGoal(goal || "");
  }, []);

  // Count for "You have N things to handle": lead task + open loops + optional agent-approve
  const hasLeadTask = !filed;
  const hasAgentApprove = !agentApproved;
  const thingCount = (hasLeadTask ? 1 : 0) + openLoops.length + (hasAgentApprove ? 1 : 0);
  const showHiddenGem = thingCount <= 1 && !dismissedHiddenGem;

  const taskCards = [
    ...(hasLeadTask ? [{ id: 'lead' }] : []),
    ...(hasAgentApprove ? [{ id: 'approve' }] : []),
    ...openLoops.map((loop) => ({ id: loop.loopId, loop })),
  ];
  const frontTaskCard = taskCards[0] ?? null;
  const backTaskCards = taskCards.slice(1, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDFDFF] to-[#F0F4FF] text-[#172DA1] font-sans p-4 md:p-8 selection:bg-[#EDF1FF] overflow-x-hidden">

      <div className="fixed top-6 right-6 z-50 flex items-center bg-white/80 backdrop-blur-md shadow-lg border border-[#E1E8FF] rounded-full p-1 gap-1">
        {moods.map((m) => (
          <button
            key={m.id}
            onClick={() => setMood(m.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
              mood === m.id ? 'bg-[#172DA1] text-white shadow-md' : 'text-[#7A87B2] hover:bg-[#EDF1FF]'
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <nav className="max-w-6xl mx-auto flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <img src={wexLogoRed} alt="WEX Logo" className="h-8" />
          <div className="hidden sm:block">
            <p className="text-xs font-bold tracking-[0.2em] text-[#7A87B2] uppercase leading-none mb-1">Benefits</p>
            <p className="text-sm font-bold text-[#172DA1] tracking-tight">{userName}'s Hub</p>
          </div>
        </div>
        <div className="flex items-center gap-3 md:gap-8 text-[#7A87B2]">
          <span className="hidden lg:block text-xs font-bold tracking-widest uppercase">{date}</span>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#172DA1] transition-all">
              <Bell size={18} />
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#172DA1] transition-all">
              <Search size={18} />
            </button>
            <div className="h-8 w-[1px] bg-[#E1E8FF] mx-2" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-[#172DA1]">{userName} Jenkins</p>
                <p className="text-xs text-[#7A87B2] font-medium">Standard Plan</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#EDF1FF] to-white border-2 border-white shadow-sm flex items-center justify-center">
                <User size={18} className="text-[#7A87B2]" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className={`transition-all duration-700 ease-in-out ${getContainerStyles()}`}>

        <section className="mb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <motion.h2
              className={`text-[#172DA1] tracking-tight leading-[1.1] ${
                mood === 'concierge' ? 'text-4xl font-light' : 'text-4xl md:text-5xl font-semibold'
              }`}
              variants={fadeIn}
              initial="hidden"
              animate="visible"
            >
              Good afternoon, {userName}.
            </motion.h2>
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#EDF1FF] to-white border border-[#E1E8FF] text-[#172DA1] text-xs font-bold tracking-widest uppercase shadow-sm"
              variants={fadeIn}
              initial="hidden"
              animate="visible"
            >
              <Sparkles size={12} className="text-[#1C6EFF]" fill="currentColor" />
              Intelligent Assistant
            </motion.div>
          </div>

          {/* Made for You: one line */}
          <motion.p
            className="text-xs text-[#7A87B2] font-medium mb-6"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
          >
            Based on your FSA and recent activity.
          </motion.p>

          <motion.div
            className="space-y-6"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
          >
            {/* --- ONE "THINGS TO HANDLE" ZONE (Action-First + Next Best Move + Open Loops + Just Handle It) --- */}
            <AIGlowBorder
              borderRadius="1.5rem"
              duration={4000}
              containerClassName="w-full"
              glowIntensity="subtle"
              showBehindGlow={false}
            >
              <div className="bg-white rounded-[22px] p-6 md:p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#EDF1FF]/50 to-transparent rounded-bl-[100px] pointer-events-none opacity-50" />
                <div className="relative z-10">
                  {/* Section heading: "You have N things to handle" or "Continue where you left off?" when loops exist */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <Zap size={18} className="text-[#1C6EFF]" />
                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#172DA1]">
                        {openLoops.length > 0 ? 'Continue where you left off?' : 'Things to handle'}
                      </h3>
                      {thingCount > 0 && (
                        <span className="text-xs font-bold text-[#7A87B2] bg-[#F5F7FF] px-2 py-0.5 rounded-full">
                          {thingCount} {thingCount === 1 ? 'item' : 'items'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Filed confirmation banner — appears outside the stack */}
                  {filed && (
                    <div className="flex items-center gap-4 text-wex-success bg-[#ECFDF5] p-4 rounded-2xl border border-[#D1FAE5] mb-4">
                      <CheckCircle2 size={20} className="flex-shrink-0" />
                      <div>
                        <p className="font-bold text-sm uppercase tracking-wider">You're all set</p>
                        <p className="text-[#5D688C] text-sm">Claim #9482 filed. Usually 2–3 business days — we'll notify you when it's paid.</p>
                      </div>
                    </div>
                  )}

                  {/* 3D Card Stack */}
                  {frontTaskCard === null ? (
                    <p className="text-xs text-[#7A87B2] font-medium pt-2">
                      Your FSA has $200 left — 45 days to use it.{' '}
                      <button type="button" onClick={() => setOverlayGoal("What are my upcoming FSA spending deadlines and how can I use my remaining balance?")} className="font-bold text-[#172DA1] hover:underline underline-offset-2">
                        Want ideas for eligible spending?
                      </button>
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
                              transformOrigin: 'bottom center',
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
                        {frontTaskCard.id === 'lead' && (
                          <motion.div
                            key="lead"
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -24, scale: 0.94, transition: { duration: 0.22 } }}
                            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                            className="relative bg-white rounded-2xl"
                            style={{ zIndex: 20, boxShadow: '0 10px 30px -4px rgba(23,45,161,0.15), 0 4px 12px -2px rgba(23,45,161,0.08)' }}
                          >
                            <div className="p-6 md:p-8 rounded-2xl border border-[#E1E8FF] bg-[#FAFCFF]">
                              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">

                                {/* Left: context + value */}
                                <div className="flex-1 md:border-r border-[#E1E8FF] md:pr-8">
                                  <div className="flex items-center gap-3 mb-5">
                                    <div className="w-10 h-10 rounded-full bg-[#EDF1FF] flex items-center justify-center shrink-0">
                                      <ReceiptText size={18} className="text-[#172DA1]" />
                                    </div>
                                    <div>
                                      <p className="text-sm font-semibold text-[#172DA1] leading-tight">Dr. Miller (Dental)</p>
                                      <p className="text-xs text-[#7A87B2] font-medium">Dec 11 · Out of pocket</p>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                                    <h2 className="text-5xl font-bold tracking-tight text-[#172DA1] flex items-baseline gap-2 shrink-0">
                                      <span className="text-2xl font-semibold text-[#7A87B2]">Claim</span>
                                      $340
                                    </h2>
                                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#FFF0F2] rounded-lg border border-[#FFD0D8] shrink-0">
                                      <Clock size={13} className="text-[#C8102E]" strokeWidth={2.5} />
                                      <span className="text-xs font-bold text-[#C8102E] uppercase tracking-wide whitespace-nowrap">Ends in 3 days</span>
                                    </div>
                                  </div>

                                  <p className="text-sm text-[#5D688C] leading-relaxed font-medium max-w-[92%]">
                                    We found a matching charge. Snap your receipt and we'll auto-fill the claim in seconds.
                                  </p>
                                </div>

                                {/* Right: actions */}
                                <div className="w-full md:w-[220px] shrink-0 flex flex-col gap-3">
                                  {showQrForClaim ? (
                                    <div className="space-y-3">
                                      <p className="text-xs font-bold text-[#172DA1] uppercase tracking-wider">Scan with your phone</p>
                                      <p className="text-xs text-[#5D688C]">Open your camera or QR scanner, then capture your receipt in the app.</p>
                                      <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 p-2 bg-white rounded-xl border border-[#E1E8FF]">
                                          <QRCodeSVG value={typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}?flow=file-claim` : ''} size={100} level="M" />
                                        </div>
                                        <button type="button" onClick={() => setShowQrForClaim(false)} className="text-xs font-bold text-[#7A87B2] hover:text-[#172DA1] transition-colors mt-1">
                                          Close
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      <button
                                        onClick={() => setShowQrForClaim(true)}
                                        className="w-full flex items-center justify-between bg-[#172DA1] hover:bg-[#1a35c7] active:bg-[#0e1f7a] text-white font-semibold text-sm py-3.5 px-5 rounded-xl shadow-sm transition-all group/btn"
                                      >
                                        <span className="flex items-center gap-2.5">
                                          <Camera size={16} />
                                          Snap receipt & file
                                        </span>
                                        <ChevronRight size={16} className="text-white/40 group-hover/btn:text-white transition-colors" />
                                      </button>
                                      <button
                                        onClick={() => setOverlayGoal("I need help filing a claim for my $340 dental visit with Dr. Miller on Dec 11.")}
                                        className="w-full text-sm font-semibold text-[#172DA1] py-3.5 px-5 rounded-xl border border-[#E1E8FF] hover:bg-[#F5F7FF] transition-colors"
                                      >
                                        Yes, file claim
                                      </button>
                                      <button className="text-xs font-medium text-[#7A87B2] hover:text-[#172DA1] py-1 transition-colors text-center w-full">
                                        Maybe later
                                      </button>
                                    </>
                                  )}
                                </div>

                              </div>
                            </div>
                          </motion.div>
                        )}
                          {frontTaskCard.id === 'approve' && (
                          <motion.div
                            key="approve"
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -24, scale: 0.94, transition: { duration: 0.22 } }}
                            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                            className="relative bg-white rounded-2xl"
                            style={{ zIndex: 20, boxShadow: '0 10px 30px -4px rgba(23,45,161,0.15), 0 4px 12px -2px rgba(23,45,161,0.08)' }}
                          >
                            <div className="p-4 rounded-2xl border border-[#E1E8FF] bg-[#F0FDF4]/50">
                              <p className="text-sm font-bold text-[#172DA1] mb-0.5">{MOCK_AGENT_APPROVAL.title}</p>
                              <p className="text-xs text-[#5D688C] mb-3">{MOCK_AGENT_APPROVAL.description}</p>
                              <button onClick={() => setOverlayGoal("I'd like to review and approve the EOB document that was added to claim #9471.")} className="inline-flex items-center gap-2 bg-wex-success text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:opacity-95">
                                <CheckCircle size={14} />
                                Approve
                              </button>
                            </div>
                          </motion.div>
                        )}
                          {frontTaskCard.loop && (
                          <motion.div
                            key={frontTaskCard.id}
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -24, scale: 0.94, transition: { duration: 0.22 } }}
                            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                            className="relative bg-white rounded-2xl"
                            style={{ zIndex: 20, boxShadow: '0 10px 30px -4px rgba(23,45,161,0.15), 0 4px 12px -2px rgba(23,45,161,0.08)' }}
                          >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 bg-white rounded-2xl border border-[#E1E8FF]/80">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold text-[#172DA1]">{frontTaskCard.loop.title || 'Pending task'}</span>
                                  <span className="text-xs font-bold uppercase tracking-widest text-[#C8102E] bg-[#FFF0F2] px-2 py-0.5 rounded-full">
                                    Waiting on you
                                  </span>
                                </div>
                                <p className="text-xs text-[#5D688C] font-medium">
                                  {frontTaskCard.loop.nextRequired?.label || 'Resume to continue'}
                                </p>
                                {frontTaskCard.loop.lastUpdatedAt && (
                                  <p className="text-xs text-[#7A87B2]">
                                    Last updated {new Date(frontTaskCard.loop.lastUpdatedAt).toLocaleDateString('en-US')}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <button onClick={() => handleResumeLoop(frontTaskCard.loop.loopId)} className="flex items-center gap-2 bg-[#172DA1] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:opacity-95">
                                  <Paperclip size={12} />
                                  Resume
                                </button>
                                <button onClick={() => handleDismissLoop(frontTaskCard.loop.loopId)} className="w-9 h-9 rounded-xl border border-[#E1E8FF] text-[#7A87B2] hover:text-[#172DA1] hover:border-[#172DA1]/20 transition-colors flex items-center justify-center" title="Dismiss">
                                  <X size={14} />
                                </button>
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
                          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#B1C0EE]">
                            {backTaskCards.length} more
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </AIGlowBorder>

            {/* AI Composer + copy: Ask your benefits anything */}
            <div className="relative">
              <div className="absolute left-8 top-[-24px] w-0.5 h-6 bg-gradient-to-b from-[#E1E8FF] to-transparent" />
              <div className="flex items-center justify-between mb-2 pl-1">
                <p className="text-xs font-medium text-[#7A87B2]">Ask your benefits anything, in plain English.</p>
                <button type="button" onClick={() => setOverlayGoal("")} className="text-xs font-bold text-[#1C6EFF] hover:underline uppercase tracking-wider">
                  Open assistant
                </button>
              </div>
              <WexAIComposer mood={mood} onOpenTimeline={handleOpenTimeline} />
            </div>

            {/* Hidden Gems: conditional, only when 0–1 things to handle */}
            {showHiddenGem && (
              <div className="flex items-start justify-between gap-4 p-4 bg-[#F5F0FF]/60 rounded-2xl border border-[#E8E0FF]">
                <div className="flex items-start gap-3">
                  <Lightbulb size={18} className="text-[#7C3AED] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#172DA1] uppercase tracking-wider mb-1">Did you know?</p>
                    <p className="text-sm text-[#5D688C]">
                      Your Lifestyle Spending Account covers gym memberships. You have $200 to use.{' '}
                      <button type="button" onClick={() => setOverlayGoal("My Lifestyle Spending Account has $200 left. What can I use it on, like gym memberships?")} className="font-bold text-[#7C3AED] hover:underline">
                        See how to use it
                      </button>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setDismissedHiddenGem(true)}
                  className="w-8 h-8 rounded-lg border border-[#E1E8FF] text-[#7A87B2] hover:text-[#172DA1] flex items-center justify-center flex-shrink-0"
                  aria-label="Dismiss"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </motion.div>
        </section>

        {/* Your Accounts */}
        <motion.section
          className="mb-14"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <motion.div variants={staggerItem} className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-black uppercase tracking-[0.25em] text-[#7A87B2]">Your Accounts</h3>
            <button className="text-xs font-bold text-wex-blue-accent uppercase tracking-widest hover:underline underline-offset-4">View All Plans</button>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {accounts.map((acc, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="bg-white p-6 rounded-[28px] border border-[#E1E8FF] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-black text-[#7A87B2] uppercase tracking-widest">{acc.name}</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded-md bg-[#F5F7FF] ${acc.trend.startsWith('+') ? 'text-wex-success' : 'text-[#5D688C]'}`}>
                    {acc.trend}
                  </span>
                </div>
                <p className="text-2xl font-medium tracking-tight text-[#172DA1] mb-1">{acc.balance}</p>
                <p className="text-xs text-[#7A87B2] font-medium">{acc.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Recent Activity — Always Know Where You Stand: claim tracker inline */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.35 }}
        >
          <motion.div variants={staggerItem} className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-black uppercase tracking-[0.25em] text-[#7A87B2]">Recent Activity</h3>
            <div className="flex items-center gap-1 text-xs font-bold text-[#7A87B2] uppercase tracking-widest">
              <Activity size={12} /> Live Updates
            </div>
          </motion.div>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <motion.div
                key={item.id}
                variants={staggerItem}
                className="rounded-2xl border border-transparent hover:border-[#E1E8FF] transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedActivityId(expandedActivityId === item.id ? null : item.id)}
                  className="group w-full flex items-center justify-between p-4 bg-white/40 hover:bg-white text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.alert ? 'bg-[#FFF0F2] text-wex-red' : 'bg-[#EDF1FF] text-[#5D688C]'}`}>
                      {item.alert ? <AlertCircle size={18} /> : <History size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#172DA1]">{item.merchant}</p>
                      <p className="text-xs text-[#7A87B2] font-medium">{item.date} • {item.type} Account</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-6">
                    <div className="hidden sm:block">
                      <p className="text-sm font-bold text-[#172DA1]">{item.amount}</p>
                      <p className={`text-xs font-bold uppercase tracking-widest ${item.alert ? 'text-wex-red' : 'text-wex-success'}`}>
                        {item.status}
                      </p>
                    </div>
                    <ChevronRight
                      size={16}
                      className={`text-[#B1C0EE] group-hover:text-[#172DA1] transition-transform ${expandedActivityId === item.id ? 'rotate-90' : ''}`}
                    />
                  </div>
                </button>
                {/* Expandable: claim status tracker (Always Know Where You Stand) */}
                {item.statusSteps && expandedActivityId === item.id && (
                  <div className="px-4 pb-4 pt-0 bg-white/60 border-t border-[#E1E8FF]/60">
                    <div className="flex items-center gap-2 mb-2">
                      {item.statusSteps.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span
                            className={`text-xs font-bold uppercase tracking-wider ${
                              idx < item.currentStep ? 'text-wex-success' : idx === item.currentStep ? 'text-[#172DA1]' : 'text-[#7A87B2]'
                            }`}
                          >
                            {step}
                          </span>
                          {idx < item.statusSteps.length - 1 && (
                            <span className="text-[#E1E8FF]">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                    <p className="text-xs text-[#5D688C]">{item.calmCopy}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      <motion.div
        className="max-w-5xl mx-auto mt-12 pb-12 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-[#7A87B2] bg-white px-4 py-2 rounded-full border border-[#E1E8FF] shadow-sm">
          <Command size={14} /> K to search anything
        </div>
        <div className="flex items-center gap-8">
          <button className="text-xs font-bold text-[#7A87B2] hover:text-[#172DA1] uppercase tracking-widest">Support</button>
          <button className="text-xs font-bold text-[#7A87B2] hover:text-[#172DA1] uppercase tracking-widest">Privacy</button>
          <button className="text-xs font-bold text-[#7A87B2] hover:text-[#172DA1] uppercase tracking-widest underline decoration-2 underline-offset-8 decoration-wex-blue-accent">Security</button>
        </div>
      </motion.div>

      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#1C6EFF]/10 blur-[150px] rounded-full pointer-events-none z-[-1]" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#172DA1]/10 blur-[150px] rounded-full pointer-events-none z-[-1]" />

      <ChatFlowOverlay
        isOpen={overlayGoal !== null}
        goalText={overlayGoal || undefined}
        onClose={() => setOverlayGoal(null)}
      />
    </div>
  );
};

export default AdaptiveFlowOpenLoops_ConceptCards;
