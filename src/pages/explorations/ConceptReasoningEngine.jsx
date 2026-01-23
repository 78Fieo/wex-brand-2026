import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Brain, ChevronDown, ChevronRight, Check, 
  Clock, DollarSign, Calendar, AlertTriangle, Sparkles,
  ArrowLeft, Search, FileText, CreditCard, Building,
  CheckCircle2, Circle, Loader2
} from 'lucide-react';
import wexLogo from '../../assets/wex_logo_red.svg';

/**
 * ConceptReasoningEngine - "The Reasoning Engine" Exploration
 * Salesforce Agentforce / Perplexity inspired transparent thinking
 * Workflow: COBRA Enrollment (RX-05)
 */

// Reasoning step component
const ReasoningStep = ({ step, isExpanded, onToggle, isActive, delay = 0 }) => {
  const statusIcons = {
    complete: <CheckCircle2 size={14} className="text-[#059669]" />,
    active: <Loader2 size={14} className="text-[#059669] animate-spin" />,
    pending: <Circle size={14} className="text-[#D1D5DB]" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className={`
        rounded-lg border overflow-hidden transition-all
        ${isActive ? 'border-[#059669]/30 bg-[#F0FDF4]' : 'border-[#E1E8FF] bg-white'}
      `}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-3 text-left hover:bg-[#F5F7FF] transition-colors"
      >
        {statusIcons[step.status]}
        <span className={`flex-1 text-xs font-medium ${isActive ? 'text-[#059669]' : 'text-[#5D688C]'}`}>
          {step.label}
        </span>
        {step.details && (
          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
            <ChevronDown size={14} className="text-[#9AA3C2]" />
          </motion.div>
        )}
      </button>
      
      <AnimatePresence>
        {isExpanded && step.details && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 pt-0">
              <div className="p-2 rounded-md bg-[#F5F7FF] text-[10px] text-[#7A87B2] font-mono">
                {step.details}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Progress stepper component
const ProgressStepper = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center">
            <motion.div 
              className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
                ${i < currentStep ? 'bg-[#059669] text-white' : ''}
                ${i === currentStep ? 'bg-[#059669]/20 text-[#059669] ring-2 ring-[#059669]' : ''}
                ${i > currentStep ? 'bg-[#F5F7FF] text-[#9AA3C2]' : ''}
              `}
              animate={i === currentStep ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 1.5, repeat: i === currentStep ? Infinity : 0 }}
            >
              {i < currentStep ? <Check size={18} /> : i + 1}
            </motion.div>
            <span className={`
              mt-2 text-[10px] font-bold uppercase tracking-wider
              ${i <= currentStep ? 'text-[#059669]' : 'text-[#9AA3C2]'}
            `}>
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="flex-1 h-0.5 mx-2 bg-[#E1E8FF] relative overflow-hidden">
              {i < currentStep && (
                <motion.div 
                  className="absolute inset-0 bg-[#059669]"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// Coverage option card
const CoverageCard = ({ plan, isSelected, onToggle }) => {
  return (
    <motion.button
      onClick={onToggle}
      className={`
        w-full p-4 rounded-xl border text-left transition-all
        ${isSelected 
          ? 'border-[#059669] bg-[#F0FDF4] shadow-sm' 
          : 'border-[#E1E8FF] bg-white hover:border-[#059669]/30'
        }
      `}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`
            w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
            ${isSelected ? 'border-[#059669] bg-[#059669]' : 'border-[#D1D5DB]'}
          `}>
            {isSelected && <Check size={12} className="text-white" />}
          </div>
          <div>
            <p className="text-sm font-bold text-[#172DA1]">{plan.name}</p>
            <p className="text-xs text-[#7A87B2]">{plan.provider}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-[#172DA1]">${plan.premium}</p>
          <p className="text-[10px] text-[#7A87B2]">/month</p>
        </div>
      </div>
    </motion.button>
  );
};

// Deadline badge component
const DeadlineBadge = ({ daysRemaining }) => {
  const isUrgent = daysRemaining <= 7;
  
  return (
    <motion.div 
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-full
        ${isUrgent ? 'bg-[#FEF2F2] text-[#DC2626]' : 'bg-[#FEF3C7] text-[#D97706]'}
      `}
      animate={isUrgent ? { scale: [1, 1.02, 1] } : {}}
      transition={{ duration: 1, repeat: isUrgent ? Infinity : 0 }}
    >
      <Clock size={14} />
      <span className="text-sm font-bold">{daysRemaining} days to enroll</span>
    </motion.div>
  );
};

const ConceptReasoningEngine = ({ onViewChange }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedPlans, setSelectedPlans] = useState(['medical', 'dental']);
  const [reasoningSteps, setReasoningSteps] = useState([]);
  const [expandedStep, setExpandedStep] = useState(null);
  const [showCoverage, setShowCoverage] = useState(false);

  const enrollmentSteps = ['Event', 'Coverage', 'Review', 'Confirm'];

  const coveragePlans = [
    { id: 'medical', name: 'Medical', provider: 'Blue Cross PPO', premium: 847 },
    { id: 'dental', name: 'Dental', provider: 'Delta Dental', premium: 62 },
    { id: 'vision', name: 'Vision', provider: 'VSP', premium: 18 },
  ];

  const totalPremium = coveragePlans
    .filter(p => selectedPlans.includes(p.id))
    .reduce((sum, p) => sum + p.premium, 0);

  // Simulate reasoning steps appearing
  useEffect(() => {
    const steps = [
      { id: 1, label: 'Verifying employment termination...', status: 'complete', details: 'Termination date: Jan 1, 2026 confirmed via employer feed' },
      { id: 2, label: 'Checking COBRA eligibility...', status: 'complete', details: 'Qualifying event: Voluntary resignation. Eligible for 18 months coverage.' },
      { id: 3, label: 'Retrieving previous coverage details...', status: 'complete', details: 'Found 3 active plans: Medical (BCBS PPO), Dental (Delta), Vision (VSP)' },
      { id: 4, label: 'Calculating premium rates...', status: 'active', details: 'Applying 102% employer rate + admin fee...' },
    ];

    const timeouts = [];
    
    // Schedule each step to appear
    steps.forEach((step, index) => {
      const timeout = setTimeout(() => {
        setReasoningSteps(prev => [...prev, step]);
      }, (index + 1) * 1500);
      timeouts.push(timeout);
    });

    // Schedule the completion after all steps
    const completionTimeout = setTimeout(() => {
      setShowCoverage(true);
      setReasoningSteps(prev => prev.map((s, i) => 
        i === prev.length - 1 ? { ...s, status: 'complete', details: 'Premium calculation complete. Ready for enrollment.' } : s
      ));
    }, (steps.length + 1) * 1500);
    timeouts.push(completionTimeout);

    return () => timeouts.forEach(t => clearTimeout(t));
  }, []);

  const togglePlan = (planId) => {
    setSelectedPlans(prev => 
      prev.includes(planId) 
        ? prev.filter(p => p !== planId)
        : [...prev, planId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDFDFF] to-[#F0F4FF] selection:bg-[#059669]/20">
      {/* Header with dark gradient */}
      <header className="bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#059669] text-white">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={wexLogo} alt="WEX" className="h-6 brightness-0 invert opacity-90" />
              <div className="h-6 w-px bg-white/20" />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Brain size={16} />
                </div>
                <div>
                  <h1 className="text-sm font-bold">The Reasoning Engine</h1>
                  <p className="text-[10px] opacity-70">COBRA Enrollment Flow (RX-05)</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => onViewChange('explorations')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium hover:bg-white/20 transition-all"
            >
              <ArrowLeft size={14} />
              Back
            </button>
          </div>
        </div>
        
        {/* Progress stepper */}
        <div className="max-w-3xl mx-auto px-6 py-6">
          <ProgressStepper steps={enrollmentSteps} currentStep={currentStep} />
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Reasoning panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-2xl border border-[#E1E8FF] shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-gradient-to-r from-[#F0FDF4] to-white border-b border-[#E1E8FF]">
                  <div className="flex items-center gap-2">
                    <Brain size={16} className="text-[#059669]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                      Agent Reasoning
                    </span>
                  </div>
                </div>
                
                <div className="p-4 space-y-2">
                  {reasoningSteps.map((step, i) => (
                    <ReasoningStep
                      key={step.id}
                      step={step}
                      isExpanded={expandedStep === step.id}
                      onToggle={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
                      isActive={step.status === 'active'}
                      delay={0}
                    />
                  ))}
                  
                  {reasoningSteps.length < 4 && (
                    <div className="flex items-center gap-2 p-3 text-[#9AA3C2]">
                      <Loader2 size={14} className="animate-spin" />
                      <span className="text-xs">Processing...</span>
                    </div>
                  )}
                </div>

                {/* Confidence score */}
                {showCoverage && (
                  <motion.div 
                    className="px-4 py-3 border-t border-[#E1E8FF] bg-[#F5F7FF]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2]">
                        Confidence Score
                      </span>
                      <span className="text-sm font-bold text-[#059669]">98%</span>
                    </div>
                    <div className="h-1.5 bg-[#E1E8FF] rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-[#059669] rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: '98%' }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Main conversation area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Assistant message */}
            <motion.div 
              className="bg-white rounded-2xl border border-[#E1E8FF] p-6 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] flex items-center justify-center">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#172DA1]">WEX Assistant</p>
                  <p className="text-[10px] text-[#7A87B2]">COBRA Enrollment Specialist</p>
                </div>
                <div className="ml-auto">
                  <DeadlineBadge daysRemaining={52} />
                </div>
              </div>

              <p className="text-[#5D688C] leading-relaxed mb-6">
                I've verified your COBRA eligibility. Based on your termination date of January 1, 2026, 
                you have 60 days to elect coverage. Here are your available plans:
              </p>

              {/* Coverage selection */}
              <AnimatePresence>
                {showCoverage && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-3"
                  >
                    {coveragePlans.map((plan, i) => (
                      <motion.div
                        key={plan.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * i }}
                      >
                        <CoverageCard
                          plan={plan}
                          isSelected={selectedPlans.includes(plan.id)}
                          onToggle={() => togglePlan(plan.id)}
                        />
                      </motion.div>
                    ))}

                    {/* Total */}
                    <motion.div 
                      className="mt-4 p-4 rounded-xl bg-gradient-to-r from-[#F0FDF4] to-[#DCFCE7] border border-[#BBF7D0]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                            Estimated Monthly Premium
                          </p>
                          <p className="text-xs text-[#065F46] mt-1">
                            {selectedPlans.length} plan{selectedPlans.length !== 1 ? 's' : ''} selected
                          </p>
                        </div>
                        <div className="text-right">
                          <motion.p 
                            key={totalPremium}
                            className="text-3xl font-bold text-[#059669]"
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                          >
                            ${totalPremium.toFixed(2)}
                          </motion.p>
                          <p className="text-[10px] text-[#065F46]">/month</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Action buttons */}
                    <div className="flex gap-3 mt-6">
                      <button 
                        onClick={() => setCurrentStep(1)}
                        className="flex-1 py-3 px-6 rounded-xl bg-[#059669] text-white font-bold text-sm hover:bg-[#047857] transition-colors flex items-center justify-center gap-2"
                      >
                        Continue to Review
                        <ChevronRight size={16} />
                      </button>
                      <button className="py-3 px-6 rounded-xl border border-[#E1E8FF] text-[#5D688C] font-medium text-sm hover:bg-[#F5F7FF] transition-colors">
                        Explore Marketplace
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Info cards */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                className="p-4 rounded-xl bg-white border border-[#E1E8FF]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={14} className="text-[#7A87B2]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2]">
                    Coverage Effective
                  </span>
                </div>
                <p className="text-lg font-bold text-[#172DA1]">January 1, 2026</p>
                <p className="text-xs text-[#7A87B2]">Retroactive to termination</p>
              </motion.div>

              <motion.div 
                className="p-4 rounded-xl bg-white border border-[#E1E8FF]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Shield size={14} className="text-[#7A87B2]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2]">
                    Coverage Duration
                  </span>
                </div>
                <p className="text-lg font-bold text-[#172DA1]">18 Months</p>
                <p className="text-xs text-[#7A87B2]">Through June 30, 2027</p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Pattern notes bar */}
      <div className="fixed bottom-0 left-0 right-0 px-6 py-3 border-t border-[#E1E8FF] bg-white/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-8">
          {[
            { label: 'Reasoning Log', desc: 'Expandable steps' },
            { label: 'Progress Stepper', desc: 'Visual stages' },
            { label: 'Confidence Score', desc: 'Trust indicator' },
          ].map((pattern, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#059669]" />
              <span className="text-xs font-bold text-[#5D688C]">{pattern.label}</span>
              <span className="text-[10px] text-[#9AA3C2]">{pattern.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConceptReasoningEngine;
