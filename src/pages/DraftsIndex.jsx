import React from 'react';
import { ArrowRight, MessageSquare, Zap } from 'lucide-react';
import wexLogo from '../assets/wex_logo_red.svg';

const DraftsIndex = ({ onViewChange }) => {
  const concepts = [
    { 
      id: 'assistant-fullscreen', 
      label: 'Assistant (Fullscreen)', 
      description: 'Full-screen chat takeover with agent-powered reactive workflows for user testing',
      icon: MessageSquare,
      gradient: 'from-[#172DA1] to-[#C8102E]'
    },
    { 
      id: 'adaptive-flow-openloops-concept-cards', 
      label: 'Adaptive Flow (Open Loops) — Concept Cards', 
      description: 'Homepage with concept cards, things to handle, and the same agent-powered chat experience as an overlay',
      icon: Zap,
      gradient: 'from-[#7C3AED] to-[#1C6EFF]'
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFF]">
      {/* Subtle background pattern */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #172DA1 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Hero Section */}
      <header className="relative pt-16 pb-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={wexLogo} alt="WEX" className="h-10" />
          </div>
          
          {/* Title */}
          <h1 
            className="text-5xl md:text-6xl font-bold text-[#172DA1] mb-4 tracking-tight"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            H&B Branded Homepage Exploration
          </h1>
          
          {/* Subtitle */}
          <p 
            className="text-xl text-[#5D688C] max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Prototype exploration hub for the WEX Benefits Dashboard redesign
          </p>

          {/* Decorative line */}
          <div className="mt-10 flex justify-center items-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C8102E]" />
            <div className="w-2 h-2 rounded-full bg-[#C8102E]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C8102E]" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          
          {/* Concepts Section */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#C8102E] rounded-full" />
              <h2 
                className="text-sm font-bold text-[#5D688C] uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Concepts
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {concepts.map((concept) => {
                const Icon = concept.icon;
                return (
                  <button
                    key={concept.id}
                    onClick={() => onViewChange(concept.id)}
                    className="group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-wex-xl active:scale-[0.98] bg-white border border-[#E1E8FF] shadow-wex-card"
                  >
                    {/* Gradient accent bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${concept.gradient}`} />
                    
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${concept.gradient} mb-4 shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <h3 
                      className="text-xl font-bold text-[#172DA1] mb-2 group-hover:text-[#1C6EFF] transition-colors"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {concept.label}
                    </h3>
                    <p 
                      className="text-sm text-[#5D688C] leading-relaxed mb-4"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {concept.description}
                    </p>

                    {/* Arrow indicator */}
                    <div className="flex items-center gap-2 text-[#1C6EFF] font-medium text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-8px] group-hover:translate-x-0">
                      <span>View prototype</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-[#E1E8FF]">
        <div className="max-w-5xl mx-auto text-center">
          <p 
            className="text-sm text-[#7A87B2]"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            WEX Inc. · Design System Exploration · 2026
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DraftsIndex;

