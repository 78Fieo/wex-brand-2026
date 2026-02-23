import React from 'react';
import { ArrowRight, Menu, ChevronRight } from 'lucide-react';
import wexLogoRed from '../assets/wex_logo_red.svg';

const DSNavigation = () => (
  <div className="bg-gradient-to-br from-[#F9FBFF] to-[#F0F4FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#C8102E]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 03. Navigation & Layout
    </h2>

    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F7F9FF] p-10 rounded-2xl border border-[#D2DDFF]/60 space-y-10 shadow-sm relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#1C6EFF]/5 to-transparent opacity-30 pointer-events-none"></div>
      <div className="w-full bg-gradient-to-b from-[#FDFDFF] to-[#F5F8FF] rounded-xl shadow-md border border-[#E1E8FF]/80 p-5 flex items-center justify-between backdrop-blur-sm relative z-10">
        <div className="flex items-center gap-3 group cursor-pointer">
          <img src={wexLogoRed} alt="WEX Logo" className="h-6 group-hover:opacity-80 transition-opacity" />
        </div>
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-[#5D688C]">
          <span className="text-[#172DA1] cursor-pointer relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#C8102E] after:rounded-full">Solutions</span>
          <span className="hover:text-[#172DA1] cursor-pointer transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#C8102E] after:rounded-full hover:after:w-full after:transition-all">Industries</span>
          <span className="hover:text-[#172DA1] cursor-pointer transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#C8102E] after:rounded-full hover:after:w-full after:transition-all">Resources</span>
          <span className="hover:text-[#172DA1] cursor-pointer transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#C8102E] after:rounded-full hover:after:w-full after:transition-all">About</span>
        </div>
        <div className="flex items-center gap-5">
          <button className="hidden md:block text-sm font-medium text-[#172DA1] hover:text-[#C8102E] transition-colors">Sign In</button>
          <button className="bg-gradient-to-r from-[#C8102E] to-[#FF032B] hover:from-[#FF032B] hover:to-[#FF3355] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-md hover:shadow-lg hover:shadow-[#C8102E]/30 transition-all flex items-center gap-2 group">
            Talk to sales <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <Menu className="md:hidden w-7 h-7 text-[#172DA1] cursor-pointer hover:text-[#C8102E] transition-colors" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-md border border-[#E1E8FF]/80 p-8 relative overflow-hidden group hover:shadow-lg transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FDFDFF] to-[#F0F4FF] opacity-50 -z-10"></div>
          <h3 className="text-xs font-bold text-[#7A87B2] uppercase mb-6 tracking-wider">Spacing Logic</h3>
          <div className="space-y-4">
            {[
              { token: 'py-16', label: 'Section Padding (Desktop)' },
              { token: 'gap-8', label: 'Grid Gaps' },
              { token: 'max-w-7xl', label: 'Container Width' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-[#FDFDFF] border border-[#E1E8FF]/40">
                <div className={`w-20 h-6 rounded-md text-xs flex items-center justify-center font-mono font-medium ${i === 0 ? 'bg-[#C8102E]/10 text-[#C8102E]' : i === 1 ? 'bg-[#172DA1]/10 text-[#172DA1]' : 'bg-[#FFBC00]/20 text-[#997200]'}`}>{item.token}</div>
                <span className="text-sm text-[#5D688C] font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#25146F] to-[#1E105A] rounded-2xl shadow-xl p-8 relative overflow-hidden group hover:shadow-2xl transition-all">
          <h3 className="text-xs font-bold text-white/70 uppercase mb-6 tracking-wider relative z-10">Mobile Menu BG</h3>
          <div className="absolute right-0 bottom-0 opacity-30 translate-x-1/3 translate-y-1/3 transition-transform group-hover:translate-x-1/4 group-hover:translate-y-1/4">
            <ChevronRight className="w-56 h-56 text-[#1C6EFF]" strokeWidth={1.5} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#25146F] via-transparent to-transparent opacity-50 z-0"></div>
        </div>
      </div>
    </div>
  </div>
);

export default DSNavigation;
