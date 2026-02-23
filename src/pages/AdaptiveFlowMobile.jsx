import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Search, Bell, User, ChevronRight,
  CheckCircle2, History, AlertCircle, Activity, Zap, ArrowRight,
  Send, ArrowUp
} from 'lucide-react';
import wexLogoRed from '../assets/wex_logo_red.svg';

// Snappy entrance animations
const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.25, 0.1, 0.25, 1] } }
};

/**
 * CompactAIInput - Claude/ChatGPT-style minimal input
 * Single-line text field with send button. No cards, no chips, no chrome.
 */
function CompactAIInput() {
  const [value, setValue] = useState('');
  const [messages, setMessages] = useState([]);
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const threadEndRef = useRef(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const quickActions = [
    'File a claim',
    'Check balance',
    'Card help',
  ];

  const handleSubmit = (text) => {
    const trimmed = (text || value).trim();
    if (!trimmed) return;
    setValue('');
    setOpen(true);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: `I can help with that. Let me look into "${trimmed}" for you.` },
    ]);
  };

  return (
    <div className="space-y-3">
      {/* Input bar */}
      <div className="flex items-center gap-2 bg-white border border-[#E1E8FF] rounded-2xl px-3 py-2 shadow-sm focus-within:border-[#1C6EFF]/40 focus-within:shadow-md focus-within:shadow-[#172DA1]/5 transition-all">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] flex items-center justify-center flex-shrink-0">
          <Sparkles size={13} className="text-white" />
        </div>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Ask anything..."
          className="flex-1 py-1 bg-transparent text-[15px] text-[#172DA1] placeholder:text-[#9AA3C2] focus:outline-none"
          aria-label="Ask WEX assistant"
        />
        <button
          onClick={() => handleSubmit()}
          disabled={!value.trim()}
          className="w-8 h-8 rounded-xl bg-[#172DA1] text-white flex items-center justify-center flex-shrink-0 disabled:opacity-25 disabled:cursor-not-allowed hover:opacity-90 active:scale-95 transition-all"
          aria-label="Send"
        >
          <ArrowUp size={16} strokeWidth={2.5} />
        </button>
      </div>

      {/* Quick actions - single horizontal row, no wrap */}
      {!open && (
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {quickActions.map((action) => (
            <button
              key={action}
              onClick={() => handleSubmit(action)}
              className="flex-shrink-0 px-3.5 py-1.5 rounded-full bg-[#F5F7FF] border border-[#E1E8FF] text-xs font-medium text-[#5D688C] active:scale-95 active:bg-[#EDF1FF] transition-all"
            >
              {action}
            </button>
          ))}
        </div>
      )}

      {/* Thread */}
      <AnimatePresence>
        {open && messages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-2xl border border-[#E1E8FF] shadow-sm overflow-hidden"
          >
            <div className="max-h-[200px] overflow-y-auto">
              <div className="p-3 space-y-3">
                {messages.slice(-6).map((m, idx) => (
                  <div key={idx}>
                    {m.role === 'user' ? (
                      <div className="flex justify-end">
                        <div className="bg-[#172DA1] text-white text-sm px-3.5 py-2 rounded-2xl rounded-br-md max-w-[85%]">
                          {m.text}
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Sparkles size={10} className="text-white" />
                        </div>
                        <div className="text-[13px] text-[#5D688C] leading-snug">
                          {m.text}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={threadEndRef} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * AdaptiveFlowMobile - Mobile-first Adaptive Flow
 * Locked to minimalist layout. No mood switcher.
 * Tightened proactive insight and spacing for native-app feel.
 */
const AdaptiveFlowMobile = () => {
  const [filed, setFiled] = useState(false);

  const userName = "Sarah";

  // Mock Data
  const accounts = [
    { name: 'HSA', balance: '$4,847.12', trend: '+12%', sub: 'Investment: $2,100' },
    { name: 'Health FSA', balance: '$1,200.00', trend: 'Exp: Dec 31', sub: '2 claims pending' },
    { name: 'Commuter', balance: '$240.00', trend: 'Active', sub: 'Next reload: Jan 1' },
  ];

  const recentActivity = [
    { id: 1, merchant: 'Walgreens', amount: '$42.50', status: 'Approved', type: 'FSA', date: 'Today' },
    { id: 2, merchant: 'Dr. Miller (Dental)', amount: '$340.00', status: 'Needs Receipt', type: 'FSA', date: 'Yesterday', alert: true },
    { id: 3, merchant: 'Vanguard Invest', amount: '$500.00', status: 'Completed', type: 'HSA', date: 'Dec 14' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFF] text-[#172DA1] font-sans selection:bg-[#EDF1FF] overflow-x-hidden">

      {/* --- COMPACT NAV BAR --- */}
      <nav className="sticky top-0 z-30 bg-[#FDFDFF]/90 backdrop-blur-md border-b border-[#E1E8FF]/60">
        <div className="flex justify-between items-center px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img src={wexLogoRed} alt="WEX Logo" className="h-7" />
            <div className="hidden sm:block">
              <p className="text-[9px] font-bold tracking-[0.2em] text-[#7A87B2] uppercase leading-none">Benefits</p>
              <p className="text-xs font-bold text-[#172DA1] tracking-tight">{userName}'s Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EDF1FF] transition-colors" aria-label="Notifications">
              <Bell size={17} className="text-[#7A87B2]" />
            </button>
            <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EDF1FF] transition-colors" aria-label="Search">
              <Search size={17} className="text-[#7A87B2]" />
            </button>
            <div className="w-8 h-8 ml-1 rounded-full bg-gradient-to-tr from-[#EDF1FF] to-white border-2 border-white shadow-sm flex items-center justify-center">
              <User size={15} className="text-[#7A87B2]" />
            </div>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="px-4 sm:px-6 pt-5 pb-8 max-w-lg mx-auto">

        {/* --- GREETING --- */}
        <motion.div
          className="mb-5"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#172DA1] tracking-tight leading-tight">
            Good afternoon, {userName}.
          </h2>
        </motion.div>

        {/* --- PROACTIVE INSIGHT (tightened for mobile) --- */}
        <motion.section
          className="mb-5"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.05 }}
        >
          <div className="bg-white rounded-2xl border border-[#E1E8FF] shadow-sm overflow-hidden">
            {/* Accent bar */}
            <div className="h-0.5 bg-gradient-to-r from-[#1C6EFF] via-[#172DA1] to-[#C8102E]" />

            <div className="p-4 sm:p-5">
              {/* Header row: icon + label + account badge */}
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] flex items-center justify-center flex-shrink-0 shadow-md shadow-[#1C6EFF]/15">
                  <Zap size={16} className="text-white" fill="currentColor" />
                </div>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#1C6EFF]">Insight</span>
                  <span className="text-[10px] font-medium text-[#7A87B2] bg-[#F5F7FF] px-1.5 py-0.5 rounded">Health FSA</span>
                </div>
              </div>

              {/* Body text - concise for mobile */}
              <p className="text-[15px] text-[#5D688C] leading-snug mb-4">
                You have a <span className="text-[#172DA1] font-bold">$340.00</span> charge from <span className="text-[#172DA1] font-semibold">Dental Excellence</span> that's eligible for reimbursement.
              </p>

              {/* Actions - pill buttons, mobile-native feel */}
              {!filed ? (
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setFiled(true)}
                    className="flex-1 sm:flex-none bg-[#172DA1] text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all hover:opacity-95 active:scale-[0.97] shadow-lg shadow-[#172DA1]/15 flex items-center justify-center gap-1.5"
                  >
                    File Claim
                    <ArrowRight size={14} />
                  </button>
                  <button className="px-4 py-2.5 rounded-xl font-semibold text-sm text-[#5D688C] border border-[#E1E8FF] hover:bg-[#F5F7FF] transition-colors">
                    Details
                  </button>
                  <button className="px-3 py-2.5 rounded-xl text-sm text-[#7A87B2] hover:text-[#5D688C] transition-colors hidden sm:block">
                    Later
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-[#ECFDF5] p-3 rounded-xl border border-[#D1FAE5] animate-in zoom-in-95 duration-400">
                  <div className="w-7 h-7 bg-[#00C48C] rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <CheckCircle2 size={15} />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#00C48C] uppercase tracking-wider">Filed</p>
                    <p className="text-[#5D688C] text-xs">Claim #9482 submitted. We'll notify you.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* --- AI INPUT (Claude/ChatGPT style) --- */}
        <motion.section
          className="mb-6"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
        >
          <CompactAIInput />
        </motion.section>

        {/* --- ACCOUNT BALANCES (horizontal scroll on mobile) --- */}
        <motion.section
          className="mb-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15 }}
        >
          <motion.div variants={staggerItem} className="flex items-center justify-between mb-3 px-0.5">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#7A87B2]">Accounts</h3>
            <button className="text-[10px] font-bold text-[#1C6EFF] uppercase tracking-widest">View All</button>
          </motion.div>

          {/* Horizontal scroll on mobile, grid on sm+ */}
          <div className="flex gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible scrollbar-none">
            {accounts.map((acc, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="min-w-[160px] sm:min-w-0 bg-white p-4 rounded-2xl border border-[#E1E8FF] shadow-sm flex-shrink-0 sm:flex-shrink"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-[#7A87B2] uppercase tracking-widest">{acc.name}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F5F7FF] ${acc.trend.startsWith('+') ? 'text-[#00C48C]' : 'text-[#5D688C]'}`}>
                    {acc.trend}
                  </span>
                </div>
                <p className="text-xl font-semibold tracking-tight text-[#172DA1] mb-0.5">{acc.balance}</p>
                <p className="text-[10px] text-[#7A87B2] font-medium">{acc.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* --- RECENT ACTIVITY --- */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.25 }}
        >
          <motion.div variants={staggerItem} className="flex items-center justify-between mb-3 px-0.5">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#7A87B2]">Recent Activity</h3>
            <div className="flex items-center gap-1 text-[10px] font-bold text-[#7A87B2] uppercase tracking-widest">
              <Activity size={11} /> Live
            </div>
          </motion.div>

          <div className="space-y-1.5">
            {recentActivity.map((item) => (
              <motion.button
                key={item.id}
                variants={staggerItem}
                className="group w-full flex items-center gap-3 p-3 bg-white hover:bg-[#F8FAFF] rounded-xl border border-transparent hover:border-[#E1E8FF] transition-all text-left active:scale-[0.98]"
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${item.alert ? 'bg-[#FFF0F2] text-[#C8102E]' : 'bg-[#EDF1FF] text-[#5D688C]'}`}>
                  {item.alert ? <AlertCircle size={16} /> : <History size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#172DA1] truncate">{item.merchant}</p>
                  <p className="text-[10px] text-[#7A87B2] font-medium">{item.date} · {item.type}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-sm font-bold text-[#172DA1]">{item.amount}</p>
                    <p className={`text-[9px] font-bold uppercase tracking-wider ${item.alert ? 'text-[#C8102E]' : 'text-[#00C48C]'}`}>
                      {item.status}
                    </p>
                  </div>
                  <ChevronRight size={14} className="text-[#B1C0EE] group-hover:text-[#172DA1] transition-colors" />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

      </main>

      {/* Minimal background accents */}
      <div className="fixed top-[-15%] left-[-15%] w-[45%] h-[45%] bg-[#1C6EFF]/5 blur-[120px] rounded-full pointer-events-none z-[-1]" />
      <div className="fixed bottom-[-15%] right-[-15%] w-[35%] h-[35%] bg-[#172DA1]/5 blur-[120px] rounded-full pointer-events-none z-[-1]" />
    </div>
  );
};

export default AdaptiveFlowMobile;
