import React, { useState } from 'react';
import { User, ChevronDown, Check, Truck, CreditCard, Shield, Globe, Zap, Layout } from 'lucide-react';

const DSComponents = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="bg-gradient-to-br from-[#F9FBFF] to-[#F0F4FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 04. UI Components
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F7F9FF] p-8 rounded-2xl border border-[#E1E8FF]/80 shadow-md hover:shadow-lg transition-all space-y-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#1C6EFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider">Form Elements</h3>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#172DA1]">Email Address</label>
            <div className="relative group/input">
              <input type="text" placeholder="name@company.com" className="w-full px-5 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/30 focus:border-[#1C6EFF] text-[#172DA1] placeholder-[#7A87B2] shadow-sm transition-all group-hover/input:border-[#1C6EFF]/50" />
              <User className="absolute right-4 top-3.5 w-5 h-5 text-[#B1C0EE] group-focus-within/input:text-[#1C6EFF] transition-colors" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#172DA1]">Company Size</label>
            <div className="relative group/select">
              <select className="w-full px-5 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/30 focus:border-[#1C6EFF] shadow-sm transition-all appearance-none group-hover/select:border-[#1C6EFF]/50">
                <option>1-50 Employees</option>
                <option>51-200 Employees</option>
              </select>
              <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-[#B1C0EE] pointer-events-none group-focus-within/select:text-[#1C6EFF] transition-colors" />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2 cursor-pointer group/checkbox">
            <div className="w-6 h-6 rounded-lg border-2 border-[#B1C0EE] flex items-center justify-center text-white bg-gradient-to-br from-[#C8102E] to-[#FF032B] border-transparent transition-all shadow-sm group-hover/checkbox:shadow-md group-hover/checkbox:scale-105">
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
            </div>
            <span className="text-sm text-[#5D688C] font-medium group-hover/checkbox:text-[#172DA1] transition-colors">Subscribe to newsletter</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F7F9FF] p-8 rounded-2xl border border-[#E1E8FF]/80 shadow-md hover:shadow-lg transition-all space-y-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#1C6EFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider">Interactive</h3>
          <div className="bg-[#EDF1FF] p-1.5 rounded-xl inline-flex shadow-inner">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-white text-[#172DA1] shadow-md' : 'text-[#7A87B2] hover:text-[#5D688C] hover:bg-white/50'}`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'details' ? 'bg-white text-[#172DA1] shadow-md' : 'text-[#7A87B2] hover:text-[#5D688C] hover:bg-white/50'}`}
            >
              Details
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-1.5 bg-[#EDF1FF] text-[#172DA1] text-xs font-bold rounded-full shadow-sm hover:shadow transition-all cursor-default">Neutral</span>
            <span className="px-4 py-1.5 bg-[#C8102E]/10 text-[#C8102E] text-xs font-bold rounded-full shadow-sm border border-[#C8102E]/20 hover:shadow hover:bg-[#C8102E]/20 transition-all cursor-default">Attention</span>
            <span className="px-4 py-1.5 bg-green-100 text-green-700 text-xs font-bold rounded-full shadow-sm border border-green-200 hover:shadow hover:bg-green-200 transition-all cursor-default">Success</span>
            <span className="px-4 py-1.5 bg-gradient-to-r from-[#FFBC00]/20 to-[#FFE100]/20 text-[#8C6D00] text-xs font-bold rounded-full shadow-sm border border-[#FFBC00]/30 hover:shadow hover:from-[#FFBC00]/30 hover:to-[#FFE100]/30 transition-all cursor-default flex items-center gap-1">
              <Zap className="w-3 h-3" fill="currentColor" /> New
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F7F9FF] p-8 rounded-2xl border border-[#E1E8FF]/80 shadow-md hover:shadow-lg transition-all relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#1C6EFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6">Iconography Style</h3>
          <div className="grid grid-cols-4 gap-6 text-[#172DA1]">
            {[
              { Icon: Truck, label: 'Fleet' },
              { Icon: CreditCard, label: 'Pay' },
              { Icon: Shield, label: 'Secure' },
              { Icon: Globe, label: 'Global' },
              { Icon: Zap, label: 'Fast' },
              { Icon: Layout, label: 'Platform' },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3 group/icon">
                <div className="p-3 rounded-xl bg-[#EDF1FF] group-hover/icon:bg-[#C8102E]/10 transition-colors shadow-sm">
                  <Icon className="w-7 h-7 group-hover/icon:text-[#C8102E] transition-colors" strokeWidth={1.5} />
                </div>
                <span className="text-[10px] text-[#7A87B2] font-medium uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#5D688C] font-medium leading-relaxed bg-[#EDF1FF]/50 p-3 rounded-lg">
            Use Lucide icons. Stroke width 1.5px. Primary color #172DA1. Use #C8102E or gradient for accents/hover.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DSComponents;
