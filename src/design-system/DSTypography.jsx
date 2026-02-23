import React from 'react';
import { Check } from 'lucide-react';

const DSTypography = () => (
  <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#FFBC00]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 02. Typography & Content
    </h2>
    <div className="flex flex-wrap items-center gap-3 text-sm text-[#5D688C] mb-10">
      <span className="px-3 py-1 rounded-full bg-[#C8102E]/10 text-[#C8102E] font-semibold uppercase tracking-wide text-xs">Marketing: Poppins</span>
      <span className="px-3 py-1 rounded-full bg-[#172DA1]/10 text-[#172DA1] font-semibold uppercase tracking-wide text-xs">UI: Inter</span>
      <span className="text-sm">Use Poppins for headlines and subheads in marketing; keep Inter for all UI and product text.</span>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
      <div className="bg-white/80 border border-[#E1E8FF]/80 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">Marketing Headlines</span>
          <span className="text-xs font-mono text-[#7A87B2]">Poppins</span>
        </div>
        <div className="space-y-5 font-display text-[#172DA1]">
          <div>
            <p className="text-xs font-mono text-[#7A87B2] mb-1">Display / 56-72</p>
            <p className="text-4xl md:text-5xl font-bold leading-tight">Move faster with confidence.</p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#7A87B2] mb-1">Headline / 32-40</p>
            <p className="text-2xl md:text-3xl font-semibold">Payments built for scale.</p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#7A87B2] mb-1">Subhead / 20-24</p>
            <p className="text-lg md:text-xl font-medium text-[#5D688C]">A clearer way to manage spend.</p>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F9FBFF] border border-[#E1E8FF]/80 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#172DA1]">UI & Product Text</span>
          <span className="text-xs font-mono text-[#7A87B2]">Inter</span>
        </div>
        <div className="space-y-5 text-[#172DA1]">
          <div>
            <p className="text-xs font-mono text-[#7A87B2] mb-1">Section Title / 18-24</p>
            <p className="text-lg md:text-xl font-semibold">Account Overview</p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#7A87B2] mb-1">Body / 14-16</p>
            <p className="text-sm md:text-base text-[#5D688C]">View balances, recent activity, and alerts in one place.</p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#7A87B2] mb-1">Label + Button / 12-14</p>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7A87B2]">Usage</span>
              <button className="text-sm font-semibold text-white bg-gradient-to-r from-[#C8102E] to-[#FF032B] px-3 py-1.5 rounded-full shadow-sm">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
      <div className="mb-10 space-y-8">
        {[
          { label: 'H1 / Hero', Tag: 'h1', className: 'text-5xl md:text-6xl font-bold leading-tight text-[#172DA1] tracking-tight drop-shadow-sm font-display', text: 'Simplifying the business of payment.' },
          { label: 'H2 / Section', Tag: 'h2', className: 'text-3xl md:text-4xl font-semibold text-[#172DA1] tracking-tight font-display', text: 'Driven by insight. Powered by people.' },
          { label: 'H3 / Card Title', Tag: 'h3', className: 'text-xl md:text-2xl font-bold text-[#172DA1] font-display', text: 'Corporate Payments' },
        ].map((item) => (
          <div key={item.label} className="group">
            <span className="text-xs text-[#7A87B2] font-mono font-medium mb-2 block group-hover:text-[#1C6EFF] transition-colors">{item.label}</span>
            <item.Tag className={item.className}>{item.text}</item.Tag>
          </div>
        ))}
      </div>
      <div className="space-y-10">
        <div className="group">
          <span className="text-xs text-[#7A87B2] font-mono font-medium mb-3 block group-hover:text-[#1C6EFF] transition-colors">Body Large</span>
          <p className="text-[#5D688C] text-lg leading-relaxed max-w-lg">
            WEX is the global commerce platform that simplifies the business of running a business. We focus on the details so you can focus on the growth.
          </p>
        </div>
        <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F9FBFF] p-8 rounded-2xl border border-[#E1E8FF]/80 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
          <span className="text-xs text-[#7A87B2] font-mono font-medium block mb-5 tracking-wider">List Styles</span>
          <ul className="space-y-4">
            {['Seamless integration with your existing ERP systems.', 'Real-time data visualization for fleet managers.', '24/7 customer support from real humans.'].map((t, i) => (
              <li key={i} className="flex items-start gap-4 text-[#5D688C] group">
                <div className="w-6 h-6 rounded-full bg-[#C8102E]/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#C8102E]/20 transition-colors">
                  <Check className="w-3.5 h-3.5 text-[#C8102E]" strokeWidth={3} />
                </div>
                <span className="leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default DSTypography;
