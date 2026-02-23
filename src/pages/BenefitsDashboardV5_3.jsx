import React, { useState } from 'react';
import { AIGlowBorder } from '@/components/ui/moving-border';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Search, Bell, Command, ChevronRight, 
  CheckCircle2, CreditCard, TrendingUp, 
  Wallet, Zap, ArrowRight,
  Heart, Car, Briefcase, ArrowUpRight, Eye, EyeOff, Shield,
  Receipt, MessageCircle, Clock, LayoutGrid
} from 'lucide-react';
import wexLogoRed from '../assets/wex_logo_red.svg';

/**
 * BenefitsDashboardV5_3 - Refined Brand-Aligned Benefits Dashboard
 * Implements WEX Design System 2026 Color Palette & Elevation
 */
const BenefitsDashboardV5_3 = () => {
  const [filed, setFiled] = useState(false);
  const [showBalances, setShowBalances] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [inputFocused, setInputFocused] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const date = new Date().toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric'
  });
  const userName = "Sarah";
  
  const accounts = [
    { 
      name: 'HSA', 
      fullName: 'Health Savings',
      balance: '$4,847', 
      cents: '.12',
      trend: '+12%', 
      trendUp: true,
      icon: <Heart size={20} strokeWidth={2.5} />,
      // Replaced Emerald/Teal with Brand Blue/Accent Blue variations or kept distinct but toned to brand
      // Using WEX Red for primary health/life association or Accent Blue
      gradient: 'from-[#172DA1] to-[#1C6EFF]',
      lightBg: 'from-[#F5F8FF] to-[#E6EEFF]',
      shadowColor: 'shadow-[#172DA1]/20',
      iconBg: 'bg-gradient-to-br from-[#172DA1] to-[#1C6EFF]',
      sub: '$2,100 invested',
      progress: 72,
      progressLabel: '72% of limit',
      barGradient: 'from-[#172DA1] to-[#1C6EFF]'
    },
    { 
      name: 'FSA', 
      fullName: 'Flexible Spending',
      balance: '$1,200', 
      cents: '.00',
      trend: '13 days', 
      trendUp: false,
      icon: <Briefcase size={20} strokeWidth={2.5} />,
      // Using WEX Red/Deep Red
      gradient: 'from-[#C8102E] to-[#A00D25]',
      lightBg: 'from-[#FFE5E9] to-[#FFF0F2]',
      shadowColor: 'shadow-[#C8102E]/20',
      iconBg: 'bg-gradient-to-br from-[#C8102E] to-[#A00D25]',
      sub: '2 claims pending',
      progress: 45,
      progressLabel: 'Use by Dec 31',
      barGradient: 'from-[#C8102E] to-[#A00D25]'
    },
    { 
      name: 'Commuter', 
      fullName: 'Transit Benefits',
      balance: '$240', 
      cents: '.00',
      trend: 'Active', 
      trendUp: true,
      icon: <Car size={20} strokeWidth={2.5} />,
      // Using Accent Yellow
      gradient: 'from-[#FFBC00] to-[#E5A800]',
      lightBg: 'from-[#FFF9E5] to-[#FFFCF0]',
      shadowColor: 'shadow-[#FFBC00]/20',
      iconBg: 'bg-gradient-to-br from-[#FFBC00] to-[#E5A800]',
      sub: 'Reloads Jan 1',
      progress: 60,
      progressLabel: '60% left',
      barGradient: 'from-[#FFBC00] to-[#E5A800]'
    },
  ];

  const recentActivity = [
    { id: 1, merchant: 'Walgreens', amount: '$42.50', status: 'Approved', type: 'FSA', date: 'Today', icon: '💊' },
    { id: 2, merchant: 'Dental Excellence', amount: '$340.00', status: 'Action Needed', type: 'FSA', date: 'Yesterday', alert: true, icon: '🦷' },
    { id: 3, merchant: 'Vanguard', amount: '$500.00', status: 'Completed', type: 'HSA', date: 'Dec 14', icon: '📈' },
  ];

  const quickActions = [
    { id: 'file', label: 'File Claim', icon: <Receipt size={20} />, gradient: 'from-[#C8102E] to-[#A00D25]', desc: 'Submit receipt' },
    { id: 'card', label: 'Card', icon: <CreditCard size={20} />, gradient: 'from-[#172DA1] to-[#122385]', desc: 'Manage card' },
    { id: 'invest', label: 'Invest', icon: <TrendingUp size={20} />, gradient: 'from-[#1C6EFF] to-[#1559D6]', desc: 'HSA funds' },
    { id: 'add', label: 'Contribute', icon: <Wallet size={20} />, gradient: 'from-[#25146F] to-[#1E105A]', desc: 'Add funds' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDFDFF] via-white to-[#F0F4FF] text-[#172DA1] font-sans selection:bg-[#1C6EFF]/20 overflow-x-hidden">
      
      {/* Brand Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Soft Brand Orbs - Refined Blue/Red/Yellow */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 2, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-30%] left-[-20%] w-[70%] h-[70%] bg-gradient-to-br from-[#172DA1]/5 via-[#1C6EFF]/5 to-transparent blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.15, 1],
            rotate: [0, -2, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute bottom-[-30%] right-[-20%] w-[60%] h-[60%] bg-gradient-to-tl from-[#C8102E]/5 via-[#FFBC00]/5 to-transparent blur-[100px] rounded-full" 
        />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(93, 104, 140, 0.1) 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="relative z-10 px-6 md:px-12 lg:px-20 py-8 max-w-[1400px] mx-auto">
        
        {/* --- NAV BAR --- */}
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-16"
        >
          <div className="flex items-center gap-6">
            <motion.div whileHover={{ scale: 1.05 }} className="relative group cursor-pointer">
              <img src={wexLogoRed} alt="WEX" className="relative h-8" />
            </motion.div>
            <div className="hidden md:flex items-center gap-5">
              <div className="h-6 w-px bg-[#E1E8FF]" />
              <div>
                <p className="text-[9px] font-bold tracking-[0.4em] text-[#7A87B2] uppercase">Benefits Hub</p>
                <p className="text-sm font-semibold text-[#172DA1]">{userName}'s Dashboard</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="hidden lg:block text-xs text-[#7A87B2]">{date}</span>
            <div className="flex items-center gap-2">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-11 h-11 rounded-xl bg-white border border-[#E1E8FF] flex items-center justify-center hover:border-[#B1C0EE] hover:shadow-md transition-all group"
              >
                <Bell size={17} className="text-[#5D688C] group-hover:text-[#172DA1] transition-colors" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#C8102E] rounded-full" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-xl bg-white border border-[#E1E8FF] flex items-center justify-center hover:border-[#B1C0EE] hover:shadow-md transition-all group"
              >
                <Search size={17} className="text-[#5D688C] group-hover:text-[#172DA1] transition-colors" />
              </motion.button>
            </div>
            <div className="h-6 w-px bg-[#E1E8FF] mx-1" />
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-[#172DA1] group-hover:text-[#1C6EFF] transition-colors">{userName} Jenkins</p>
                <p className="text-[10px] text-[#7A87B2]">Premium</p>
              </div>
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#172DA1] to-[#122385] flex items-center justify-center shadow-lg shadow-[#172DA1]/20">
                  <span className="text-sm font-bold text-white">SJ</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.nav>

        <main className="space-y-14">
          
          {/* --- HERO SECTION --- */}
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            
            {/* AI Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-[#F5F8FF] to-[#EDF1FF] border border-[#E1E8FF] mb-8"
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 rounded-md bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] flex items-center justify-center"
              >
                <Sparkles size={10} className="text-white" />
              </motion.div>
              <span className="text-[11px] font-bold tracking-widest text-[#172DA1] uppercase">AI Assistant</span>
              <motion.span 
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-[#00C48C] rounded-full"
              />
            </motion.div>
            
            {/* Greeting */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-5xl sm:text-[56px] font-bold tracking-tight leading-[1] mb-12"
            >
              <span className="text-[#172DA1]">{getGreeting()},</span>
              <br />
              <span className="relative inline-block mt-1">
                <span className="bg-gradient-to-r from-[#172DA1] via-[#1C6EFF] to-[#C8102E] bg-clip-text text-transparent">{userName}</span>
                <motion.svg 
                  viewBox="0 0 200 8" 
                  className="absolute -bottom-1 left-0 w-full h-2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <motion.path
                    d="M0 4 Q50 0, 100 4 T200 4"
                    fill="none"
                    stroke="url(#underlineGradBrand)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  />
                  <defs>
                    <linearGradient id="underlineGradBrand" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#172DA1" />
                      <stop offset="50%" stopColor="#1C6EFF" />
                      <stop offset="100%" stopColor="#C8102E" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </span>
            </motion.h1>

            {/* AI Card - Brand Colored */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AIGlowBorder
                borderRadius="1.75rem"
                duration={5000}
                containerClassName="mb-10"
                glowIntensity="subtle"
                showBehindGlow={true}
              >
                <div className="rounded-[26px] p-7 md:p-10 bg-white border border-[#E1E8FF] shadow-sm">
                  <div className="flex gap-5 mb-8">
                    <motion.div 
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#172DA1]/20"
                    >
                      <Zap size={22} className="text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-[9px] font-bold tracking-[0.25em] text-[#7A87B2] uppercase mb-2">Proactive Insight</p>
                      <p className="text-xl md:text-2xl text-[#172DA1] leading-snug">
                        Found a{' '}
                        <span className="inline-flex items-center font-bold text-[#172DA1] px-3 py-1 bg-[#F5F8FF] border border-[#E1E8FF] rounded-xl">
                          $340
                        </span>{' '}
                        dental charge eligible for FSA reimbursement.
                      </p>
                    </div>
                  </div>
                  
                  <AnimatePresence mode="wait">
                    {!filed ? (
                      <motion.div 
                        key="buttons"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-wrap gap-3 pl-0 md:pl-[68px]"
                      >
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setFiled(true)}
                          className="group relative overflow-hidden bg-gradient-to-r from-[#C8102E] to-[#A00D25] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-[#C8102E]/20"
                        >
                          <motion.span 
                            className="absolute inset-0 bg-gradient-to-r from-[#FF032B] to-[#C8102E]"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                          />
                          <span className="relative z-10 flex items-center gap-2">
                            File Claim Now
                            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        </motion.button>
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-8 py-4 rounded-2xl font-semibold text-[#5D688C] bg-white hover:bg-[#F5F8FF] transition-all border-2 border-[#E1E8FF] hover:border-[#B1C0EE]"
                        >
                          View Details
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-5 bg-gradient-to-r from-[#00C48C]/10 to-[#00C48C]/5 p-6 rounded-2xl border border-[#00C48C]/20 ml-0 md:ml-[68px]"
                      >
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", bounce: 0.5 }}
                          className="w-14 h-14 bg-gradient-to-br from-[#00C48C] to-[#00A072] rounded-2xl flex items-center justify-center shadow-lg shadow-[#00C48C]/20"
                        >
                          <CheckCircle2 size={28} className="text-white" />
                        </motion.div>
                        <div>
                          <p className="font-bold text-[#00C48C] uppercase tracking-wider mb-0.5">Claim Filed!</p>
                          <p className="text-[#5D688C] text-sm">Claim #9482 submitted. You'll be notified when processed.</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AIGlowBorder>
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            >
              {quickActions.map((action, i) => (
                <motion.button
                  key={action.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + i * 0.08 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden p-5 bg-white border border-[#E1E8FF] rounded-2xl hover:border-[#B1C0EE] hover:shadow-lg transition-all text-left"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-lg text-white`}>
                    {action.icon}
                  </div>
                  <p className="font-semibold text-[#172DA1] mb-0.5">{action.label}</p>
                  <p className="text-xs text-[#7A87B2]">{action.desc}</p>
                </motion.button>
              ))}
            </motion.div>

            {/* AI Input - Brand Colored */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="relative"
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-[#172DA1]/20 via-[#1C6EFF]/10 to-[#172DA1]/20 blur-2xl rounded-full"
                animate={{ opacity: inputFocused ? 0.8 : 0.3 }}
              />
              <div className={`relative bg-white border rounded-2xl p-2 transition-all shadow-sm ${inputFocused ? 'border-[#1C6EFF] shadow-lg shadow-[#1C6EFF]/10' : 'border-[#E1E8FF]'}`}>
                <div className="flex items-center gap-3 px-4 py-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5F8FF] to-[#E1E8FF] border border-[#E1E8FF] flex items-center justify-center">
                    <MessageCircle size={18} className="text-[#172DA1]" />
                  </div>
                  <input 
                    type="text"
                    placeholder="Ask about claims, balances, coverage..."
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                    className="flex-1 bg-transparent text-[#172DA1] placeholder:text-[#7A87B2] focus:outline-none"
                  />
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-[#172DA1]/20 flex items-center gap-2"
                  >
                    Ask <ArrowRight size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.section>

          {/* --- ACCOUNTS --- */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {/* Total Balance Summary */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.85 }}
              className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-[#F5F8FF] via-[#FDFDFF] to-[#F0F4FF] border border-[#E1E8FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A87B2] mb-1">Total Balance</p>
                <p className="text-3xl sm:text-4xl font-bold text-[#172DA1]">
                  {showBalances ? '$6,287' : '•••••'}
                  <span className="text-lg text-[#7A87B2]">{showBalances ? '.12' : ''}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#00C48C] bg-[#00C48C]/10 px-3 py-1.5 rounded-lg border border-[#00C48C]/20">
                  +$847 this month
                </span>
              </div>
            </motion.div>

            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A87B2]">Your Accounts</h2>
              <div className="flex items-center gap-6">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setShowBalances(!showBalances)}
                  className="flex items-center gap-2 text-xs font-medium text-[#7A87B2] hover:text-[#5D688C] transition-colors"
                >
                  {showBalances ? <Eye size={14} /> : <EyeOff size={14} />}
                  {showBalances ? 'Hide' : 'Show'}
                </motion.button>
                <button className="text-xs font-bold text-[#1C6EFF] hover:text-[#172DA1] transition-colors flex items-center gap-1">
                  View All <ChevronRight size={14} />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {accounts.map((acc, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  whileHover={{ y: -6 }}
                  onHoverStart={() => setHoveredCard(i)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="group relative"
                >
                  <motion.div 
                    className={`absolute -inset-2 bg-gradient-to-br ${acc.gradient} rounded-[1.75rem] blur-xl`}
                    animate={{ opacity: hoveredCard === i ? 0.15 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <div className="relative bg-white p-6 rounded-[1.5rem] border border-[#E1E8FF] hover:border-[#B1C0EE] hover:shadow-xl transition-all overflow-hidden">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${acc.lightBg} opacity-60 blur-2xl`} />
                    
                    <div className="relative flex justify-between items-start mb-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl ${acc.iconBg} flex items-center justify-center shadow-lg ${acc.shadowColor} text-white`}>
                          {acc.icon}
                        </div>
                        <div>
                          <p className="font-bold text-[#172DA1]">{acc.name}</p>
                          <p className="text-[10px] text-[#7A87B2]">{acc.fullName}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-3 py-1.5 rounded-lg ${
                        acc.trendUp 
                          ? 'bg-[#00C48C]/10 text-[#00C48C] border border-[#00C48C]/20' 
                          : 'bg-[#FFBC00]/10 text-[#E5A800] border border-[#FFBC00]/20'
                      }`}>
                        {acc.trend}
                      </span>
                    </div>
                    
                    <div className="relative mb-5">
                      <p className="text-4xl font-bold tracking-tight text-[#172DA1]">
                        {showBalances ? acc.balance : '•••••'}
                        <span className="text-xl text-[#B1C0EE]">{showBalances ? acc.cents : ''}</span>
                      </p>
                      <p className="text-xs text-[#7A87B2] mt-1">{acc.sub}</p>
                    </div>
                    
                    <div className="relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] text-[#7A87B2]">{acc.progressLabel}</span>
                        <span className="text-[10px] text-[#5D688C] font-bold">{acc.progress}%</span>
                      </div>
                      <div className="h-2 bg-[#F5F8FF] rounded-full overflow-hidden border border-[#E1E8FF]/50">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${acc.progress}%` }}
                          transition={{ duration: 1.2, delay: 1 + i * 0.15, ease: "easeOut" }}
                          className={`h-full bg-gradient-to-r ${acc.barGradient} rounded-full`}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* --- ACTIVITY --- */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A87B2]">Recent Activity</h2>
              <div className="flex items-center gap-2">
                <motion.span 
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-[#00C48C] rounded-full"
                />
                <span className="text-xs font-bold text-[#00C48C]">Live</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + i * 0.08 }}
                  whileHover={{ x: 6 }}
                  className="group flex items-center justify-between p-5 bg-white hover:bg-[#F5F8FF] rounded-xl border border-[#E1E8FF] hover:border-[#B1C0EE] hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                      item.alert 
                        ? 'bg-[#FFBC00]/10 border border-[#FFBC00]/30' 
                        : 'bg-[#F5F8FF]'
                    }`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-[#172DA1] mb-0.5">{item.merchant}</p>
                      <div className="flex items-center gap-2 text-xs text-[#7A87B2]">
                        <Clock size={10} />
                        <span>{item.date}</span>
                        <span>•</span>
                        <span>{item.type}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="font-bold text-[#172DA1] mb-0.5">{item.amount}</p>
                      <p className={`text-[10px] font-bold uppercase tracking-wider ${
                        item.alert ? 'text-[#C8102E]' : 'text-[#00C48C]'
                      }`}>
                        {item.status}
                      </p>
                    </div>
                    <ChevronRight size={18} className="text-[#B1C0EE] group-hover:text-[#5D688C] group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

        </main>

        {/* --- FOOTER --- */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-16 pt-8 pb-10 border-t border-[#E1E8FF] flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-3 text-sm text-[#7A87B2] bg-[#F5F8FF] px-5 py-3 rounded-xl border border-[#E1E8FF]">
            <Command size={12} />
            <span>Press</span>
            <kbd className="px-2 py-0.5 bg-white rounded text-xs font-bold text-[#5D688C] border border-[#E1E8FF]">K</kbd>
            <span>to search</span>
          </div>
          <div className="flex items-center gap-10">
            <button className="text-sm text-[#7A87B2] hover:text-[#172DA1] transition-colors">Support</button>
            <button className="text-sm text-[#7A87B2] hover:text-[#172DA1] transition-colors">Privacy</button>
            <button className="text-sm font-semibold text-[#172DA1] hover:text-[#1C6EFF] transition-colors flex items-center gap-1.5">
              <Shield size={12} />
              Security
            </button>
          </div>
        </motion.footer>

      </div>
    </div>
  );
};

export default BenefitsDashboardV5_3;
