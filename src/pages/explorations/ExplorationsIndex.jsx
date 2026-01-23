import React from 'react';
import { motion } from 'framer-motion';
import { 
  GitBranch, Columns, Brain, Layers, Terminal,
  ArrowRight, Sparkles, CreditCard, FileX, Baby, 
  Clock, Shield
} from 'lucide-react';
import wexLogo from '../../assets/wex_logo_red.svg';

/**
 * ExplorationsIndex - Hub for Reactive Chat Workflow Explorations
 * Showcases 5 unique design concepts for agentic chat interfaces
 */

const concepts = [
  {
    id: 'timeline',
    name: 'The Timeline',
    subtitle: 'Intercom Fin Inspired',
    description: 'Vertical timeline spine with status pills and pulse animations. Each conversation turn becomes a node showing progression from problem to resolution.',
    workflow: 'Card Declined (RX-04)',
    workflowIcon: CreditCard,
    icon: GitBranch,
    gradient: 'from-[#1C6EFF] to-[#172DA1]',
    accentColor: '#1C6EFF',
    patterns: ['Status pills', 'Timeline nodes', 'Tool invocation pulses'],
  },
  {
    id: 'split-canvas',
    name: 'The Split Canvas',
    subtitle: 'ChatGPT Canvas Inspired',
    description: 'Side-by-side layout with chat on the left and a live artifact panel on the right. The artifact updates in real-time as the conversation progresses.',
    workflow: 'Claim Denied (RX-01)',
    workflowIcon: FileX,
    icon: Columns,
    gradient: 'from-[#7C3AED] to-[#5B21B6]',
    accentColor: '#7C3AED',
    patterns: ['Split view', 'Live artifacts', 'Document preview'],
  },
  {
    id: 'reasoning-engine',
    name: 'The Reasoning Engine',
    subtitle: 'Agentforce Inspired',
    description: 'Transparent thinking with an expandable reasoning log. Watch the agent work through complex multi-step processes with confidence scores.',
    workflow: 'COBRA Enrollment (RX-05)',
    workflowIcon: Shield,
    icon: Brain,
    gradient: 'from-[#059669] to-[#047857]',
    accentColor: '#059669',
    patterns: ['Reasoning log', 'Progress stepper', 'Confidence scores'],
  },
  {
    id: 'card-stack',
    name: 'The Card Stack',
    subtitle: 'Expedia Romie Inspired',
    description: 'Rich, colorful inline cards that stack within the conversation. Forms, deadlines, and actions all live inside beautiful expandable cards.',
    workflow: 'Life Event - Baby (RX-08)',
    workflowIcon: Baby,
    icon: Layers,
    gradient: 'from-[#F59E0B] to-[#D97706]',
    accentColor: '#F59E0B',
    patterns: ['Inline cards', 'Embedded forms', 'Progress rings'],
  },
  {
    id: 'command-center',
    name: 'The Command Center',
    subtitle: 'Lindy / Terminal Inspired',
    description: 'Dark mode power-user interface with activity feed sidebar, keyboard shortcuts, and dense information display for sophisticated users.',
    workflow: 'FSA Deadline (RX-10)',
    workflowIcon: Clock,
    icon: Terminal,
    gradient: 'from-[#374151] to-[#111827]',
    accentColor: '#6B7280',
    patterns: ['Activity feed', 'Keyboard hints', 'Dense data'],
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const ExplorationsIndex = ({ onViewChange }) => {
  return (
    <div className="min-h-screen bg-[#FDFDFF] selection:bg-[#EDF1FF]">
      {/* Subtle animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #172DA1 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
        <motion.div 
          className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-bl from-[#1C6EFF]/8 to-transparent rounded-full blur-[100px]"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-tr from-[#7C3AED]/6 to-transparent rounded-full blur-[100px]"
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.6, 0.4]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Header */}
      <header className="relative pt-12 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <img src={wexLogo} alt="WEX" className="h-8" />
            <button
              onClick={() => onViewChange('drafts-index')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E1E8FF] text-[#5D688C] text-sm font-medium hover:border-[#172DA1]/30 hover:text-[#172DA1] transition-all shadow-sm"
            >
              ← Back to Drafts
            </button>
          </div>
          
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#EDF1FF] to-white border border-[#E1E8FF] text-[#172DA1] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
              <Sparkles size={14} className="text-[#1C6EFF]" />
              Agentic UI Research
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#172DA1] mb-4 tracking-tight">
              Reactive Chat Explorations
            </h1>
            
            <p className="text-lg md:text-xl text-[#5D688C] leading-relaxed max-w-2xl mx-auto">
              Five unique design concepts for chat-centric, agentic workflows. 
              Each explores a different interaction pattern for reactive benefits tasks.
            </p>

            {/* Decorative element */}
            <div className="mt-8 flex justify-center items-center gap-3">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#E1E8FF]" />
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: concepts[i].accentColor }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  />
                ))}
              </div>
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#E1E8FF]" />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Concepts Grid */}
      <main className="relative px-6 pb-20">
        <motion.div 
          className="max-w-6xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {concepts.map((concept, index) => {
              const Icon = concept.icon;
              const WorkflowIcon = concept.workflowIcon;
              
              return (
                <motion.button
                  key={concept.id}
                  onClick={() => onViewChange(`exploration-${concept.id}`)}
                  className="group relative text-left overflow-hidden rounded-3xl bg-white border border-[#E1E8FF] shadow-sm hover:shadow-xl hover:border-[#172DA1]/20 transition-all duration-500"
                  variants={fadeIn}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Gradient accent bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${concept.gradient}`} />
                  
                  {/* Background glow on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at 80% 20%, ${concept.accentColor}08 0%, transparent 50%)`
                    }}
                  />

                  <div className="relative p-6 md:p-8">
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-4">
                        {/* Icon */}
                        <div 
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${concept.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}
                          style={{ boxShadow: `0 8px 24px ${concept.accentColor}30` }}
                        >
                          <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-bold text-[#172DA1] group-hover:text-[#1C6EFF] transition-colors">
                            {concept.name}
                          </h3>
                          <p className="text-xs font-medium text-[#7A87B2] tracking-wide">
                            {concept.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Number badge */}
                      <span className="text-5xl font-black text-[#F0F4FF] group-hover:text-[#E1E8FF] transition-colors">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-[#5D688C] text-sm leading-relaxed mb-5">
                      {concept.description}
                    </p>

                    {/* Workflow badge */}
                    <div className="flex items-center gap-2 mb-5 px-3 py-2 rounded-xl bg-[#F5F7FF] border border-[#E1E8FF] w-fit">
                      <WorkflowIcon size={14} className="text-[#7A87B2]" />
                      <span className="text-xs font-bold text-[#5D688C] uppercase tracking-wider">
                        {concept.workflow}
                      </span>
                    </div>

                    {/* Pattern tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {concept.patterns.map((pattern) => (
                        <span 
                          key={pattern}
                          className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                          style={{ 
                            backgroundColor: `${concept.accentColor}10`,
                            color: concept.accentColor
                          }}
                        >
                          {pattern}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-[#1C6EFF] font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-8px] group-hover:translate-x-0">
                      <span>Explore concept</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Research attribution */}
          <motion.div 
            className="mt-16 text-center"
            variants={fadeIn}
          >
            <p className="text-xs text-[#9AA3C2] font-medium">
              Design patterns inspired by research from Intercom Fin, Salesforce Agentforce, 
              Shopify Sidekick, Expedia Romie, and Lindy.ai
            </p>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-[#E1E8FF]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#7A87B2]">
            WEX Inc. · Reactive Chat Workflow Explorations · 2026
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-[#9AA3C2]">
              Based on <span className="font-medium text-[#7A87B2]">reactive-chat-workflows.md</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ExplorationsIndex;
