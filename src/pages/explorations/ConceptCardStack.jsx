import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Baby, Heart, Calendar, Check, ChevronDown, ChevronRight,
  Sparkles, ArrowLeft, DollarSign, Shield, Eye, Stethoscope,
  Plus, Clock, AlertCircle, PartyPopper, Gift
} from 'lucide-react';
import wexLogo from '../../assets/wex_logo_red.svg';

/**
 * ConceptCardStack - "The Card Stack" Exploration
 * Expedia Romie / Klarna inspired rich inline cards
 * Workflow: Life Event - Had a Baby (RX-08)
 */

// Celebration confetti
const Confetti = () => {
  const colors = ['#F59E0B', '#EC4899', '#8B5CF6', '#10B981', '#3B82F6'];
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: colors[i % colors.length],
            left: `${Math.random() * 100}%`,
            top: '-10px',
          }}
          initial={{ y: 0, opacity: 1, rotate: 0 }}
          animate={{ 
            y: 400 + Math.random() * 200,
            opacity: 0,
            rotate: Math.random() * 720 - 360,
            x: Math.random() * 100 - 50,
          }}
          transition={{ 
            duration: 2 + Math.random(), 
            delay: Math.random() * 0.5,
            ease: 'easeOut'
          }}
        />
      ))}
    </div>
  );
};

// Animated progress ring
const ProgressRing = ({ progress, size = 80, strokeWidth = 6 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#FEF3C7"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F59E0B"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-[#D97706]">{progress}%</span>
      </div>
    </div>
  );
};

// Card components
const CelebrationCard = ({ onDismiss }) => {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="relative bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#FCD34D] rounded-3xl p-6 overflow-hidden"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', damping: 15 }}
    >
      {showConfetti && <Confetti />}
      
      <div className="relative z-10 flex items-start gap-4">
        <motion.div 
          className="w-16 h-16 rounded-2xl bg-white/80 backdrop-blur flex items-center justify-center shadow-lg"
          animate={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Baby className="w-8 h-8 text-[#D97706]" />
        </motion.div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <PartyPopper className="w-5 h-5 text-[#92400E]" />
            <h3 className="text-xl font-bold text-[#92400E]">Congratulations!</h3>
          </div>
          <p className="text-sm text-[#A16207]">
            Adding a new child to your benefits is time-sensitive. Let me help you through the process.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const DatePickerCard = ({ selectedDate, onSelectDate }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  // Generate dates around today
  const dates = [];
  const today = new Date();
  for (let i = -7; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    dates.push(date);
  }

  return (
    <motion.div
      className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-[#F5F7FF] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] flex items-center justify-center">
            <Calendar className="w-5 h-5 text-[#D97706]" />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-[#172DA1]">When was the birth/adoption date?</p>
            <p className="text-xs text-[#7A87B2]">You have 30 days from this date to make changes</p>
          </div>
        </div>
        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
          <ChevronDown className="w-5 h-5 text-[#9AA3C2]" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
                {dates.map((date, i) => {
                  const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
                  const isToday = date.toDateString() === today.toDateString();
                  
                  return (
                    <motion.button
                      key={i}
                      onClick={() => onSelectDate(date)}
                      className={`
                        flex-shrink-0 w-14 py-3 rounded-xl text-center transition-all
                        ${isSelected 
                          ? 'bg-[#F59E0B] text-white shadow-lg shadow-[#F59E0B]/30' 
                          : 'bg-[#F5F7FF] text-[#5D688C] hover:bg-[#EDF1FF]'
                        }
                      `}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <p className="text-[10px] font-bold uppercase">
                        {date.toLocaleDateString('en-US', { weekday: 'short' })}
                      </p>
                      <p className="text-lg font-bold">{date.getDate()}</p>
                      {isToday && <p className="text-[8px] font-bold uppercase">Today</p>}
                    </motion.button>
                  );
                })}
              </div>
              
              {selectedDate && (
                <motion.p 
                  className="mt-3 text-xs text-[#059669] font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  ✓ Deadline: {new Date(selectedDate.getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </motion.p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const PlanSelectionCard = ({ plans, selectedPlans, onTogglePlan }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const planIcons = {
    medical: Stethoscope,
    dental: Heart,
    vision: Eye,
  };

  return (
    <motion.div
      className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-[#F5F7FF] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#7C3AED]" />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-[#172DA1]">Add baby to your plans</p>
            <p className="text-xs text-[#7A87B2]">{selectedPlans.length} of {plans.length} selected</p>
          </div>
        </div>
        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
          <ChevronDown className="w-5 h-5 text-[#9AA3C2]" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-2">
              {plans.map((plan, i) => {
                const Icon = planIcons[plan.type];
                const isSelected = selectedPlans.includes(plan.type);
                
                return (
                  <motion.button
                    key={plan.type}
                    onClick={() => onTogglePlan(plan.type)}
                    className={`
                      w-full p-4 rounded-xl flex items-center gap-4 transition-all
                      ${isSelected 
                        ? 'bg-[#F0FDF4] border-2 border-[#059669]' 
                        : 'bg-[#F5F7FF] border-2 border-transparent hover:border-[#E1E8FF]'
                      }
                    `}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`
                      w-6 h-6 rounded-lg flex items-center justify-center transition-all
                      ${isSelected ? 'bg-[#059669]' : 'bg-white border-2 border-[#D1D5DB]'}
                    `}>
                      {isSelected && <Check size={14} className="text-white" />}
                    </div>
                    
                    <div className={`
                      w-10 h-10 rounded-xl flex items-center justify-center
                      ${isSelected ? 'bg-[#059669]/10' : 'bg-white'}
                    `}>
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-[#059669]' : 'text-[#7A87B2]'}`} />
                    </div>
                    
                    <div className="flex-1 text-left">
                      <p className={`font-bold ${isSelected ? 'text-[#059669]' : 'text-[#172DA1]'}`}>
                        {plan.name}
                      </p>
                      <p className="text-xs text-[#7A87B2]">{plan.provider}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className={`font-bold ${isSelected ? 'text-[#059669]' : 'text-[#172DA1]'}`}>
                        +${plan.additionalCost}
                      </p>
                      <p className="text-[10px] text-[#7A87B2]">/month</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const DeadlineCard = ({ deadline, daysRemaining }) => {
  const progress = Math.max(0, Math.min(100, ((30 - daysRemaining) / 30) * 100));
  const isUrgent = daysRemaining <= 7;

  return (
    <motion.div
      className={`
        rounded-2xl p-5 
        ${isUrgent 
          ? 'bg-gradient-to-r from-[#FEF2F2] to-[#FEE2E2] border border-[#FECACA]' 
          : 'bg-gradient-to-r from-[#FEF3C7] to-[#FDE68A] border border-[#FCD34D]'
        }
      `}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className={`w-4 h-4 ${isUrgent ? 'text-[#DC2626]' : 'text-[#D97706]'}`} />
            <span className={`text-[10px] font-bold uppercase tracking-wider ${isUrgent ? 'text-[#DC2626]' : 'text-[#D97706]'}`}>
              Enrollment Deadline
            </span>
          </div>
          <p className={`text-2xl font-bold ${isUrgent ? 'text-[#991B1B]' : 'text-[#92400E]'}`}>
            {daysRemaining} days left
          </p>
          <p className={`text-xs ${isUrgent ? 'text-[#DC2626]' : 'text-[#A16207]'}`}>
            {deadline}
          </p>
        </div>
        
        <ProgressRing progress={progress} />
      </div>
    </motion.div>
  );
};

const CostImpactCard = ({ currentCost, newCost }) => {
  const increase = newCost - currentCost;

  return (
    <motion.div
      className="bg-white rounded-2xl border border-[#E1E8FF] p-5 shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="w-4 h-4 text-[#7A87B2]" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2]">
          Cost Impact Preview
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-[#7A87B2] mb-1">Current</p>
          <p className="text-xl font-bold text-[#172DA1]">${currentCost}</p>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#FEF3C7]">
          <Plus size={12} className="text-[#D97706]" />
          <span className="text-sm font-bold text-[#D97706]">${increase}</span>
        </div>
        
        <div className="text-right">
          <p className="text-xs text-[#7A87B2] mb-1">New Total</p>
          <motion.p 
            className="text-xl font-bold text-[#059669]"
            key={newCost}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
          >
            ${newCost}
          </motion.p>
        </div>
      </div>

      <p className="text-[10px] text-[#9AA3C2] mt-3">
        Monthly premium after adding dependent
      </p>
    </motion.div>
  );
};

const ConceptCardStack = ({ onViewChange }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedPlans, setSelectedPlans] = useState(['medical', 'dental', 'vision']);
  const [step, setStep] = useState(0);

  const plans = [
    { type: 'medical', name: 'Medical', provider: 'Blue Cross PPO', additionalCost: 245 },
    { type: 'dental', name: 'Dental', provider: 'Delta Dental', additionalCost: 35 },
    { type: 'vision', name: 'Vision', provider: 'VSP', additionalCost: 12 },
  ];

  const baseCost = 450;
  const additionalCost = plans
    .filter(p => selectedPlans.includes(p.type))
    .reduce((sum, p) => sum + p.additionalCost, 0);

  const togglePlan = (planType) => {
    setSelectedPlans(prev => 
      prev.includes(planType) 
        ? prev.filter(p => p !== planType)
        : [...prev, planType]
    );
  };

  // Auto-advance cards
  useEffect(() => {
    if (step < 3) {
      const timer = setTimeout(() => setStep(step + 1), 1500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] selection:bg-[#F59E0B]/30">
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#F59E0B]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#EC4899]/10 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={wexLogo} alt="WEX" className="h-6" />
            <div className="h-6 w-px bg-[#D97706]/30" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#F59E0B] flex items-center justify-center shadow-lg shadow-[#F59E0B]/30">
                <Baby size={16} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-[#92400E]">The Card Stack</h1>
                <p className="text-[10px] text-[#A16207]">Life Event Flow (RX-08)</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => onViewChange('explorations')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-[#F59E0B]/30 text-[#92400E] text-sm font-medium hover:bg-white transition-all"
          >
            <ArrowLeft size={14} />
            Back
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-6 py-4 pb-24">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* User message */}
          <motion.div 
            className="flex justify-end"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="bg-[#92400E] text-white px-5 py-3 rounded-2xl rounded-br-md max-w-[80%]">
              <p className="text-sm">I had a baby!</p>
            </div>
          </motion.div>

          {/* Card stack */}
          <div className="space-y-4">
            {step >= 0 && <CelebrationCard />}
            
            {step >= 1 && (
              <DatePickerCard 
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            )}
            
            {step >= 2 && selectedDate && (
              <DeadlineCard 
                deadline={new Date(selectedDate.getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                daysRemaining={30}
              />
            )}
            
            {step >= 3 && selectedDate && (
              <>
                <PlanSelectionCard 
                  plans={plans}
                  selectedPlans={selectedPlans}
                  onTogglePlan={togglePlan}
                />
                
                <CostImpactCard 
                  currentCost={baseCost}
                  newCost={baseCost + additionalCost}
                />

                {/* Submit button */}
                <motion.button
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white font-bold text-sm shadow-xl shadow-[#F59E0B]/30 hover:shadow-2xl hover:shadow-[#F59E0B]/40 transition-all flex items-center justify-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Gift size={18} />
                  Enroll Baby in Selected Plans
                  <ChevronRight size={18} />
                </motion.button>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Pattern notes bar */}
      <div className="fixed bottom-0 left-0 right-0 px-6 py-3 bg-white/80 backdrop-blur-xl border-t border-[#F59E0B]/20">
        <div className="max-w-2xl mx-auto flex items-center justify-center gap-8">
          {[
            { label: 'Inline Cards', desc: 'Stackable content' },
            { label: 'Embedded Forms', desc: 'Date/plan pickers' },
            { label: 'Progress Ring', desc: 'Deadline visual' },
          ].map((pattern, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span className="text-xs font-bold text-[#92400E]">{pattern.label}</span>
              <span className="text-[10px] text-[#A16207]">{pattern.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConceptCardStack;
