import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const DSColors = () => (
  <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 01. Color System
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-8 mb-14">
      {[
        { hex: '#FF032B', name: 'Accent Red', desc: 'Gradients, Highlights' },
        { hex: '#C8102E', name: 'WEX Red', desc: 'Primary Actions, Brand Accent' },
        { hex: '#8C0026', name: 'Dark Red', desc: 'Deep Gradients, Shadows' },
        { hex: '#2E0055', name: 'Deep Blue', desc: 'Hero Gradients, Depth' },
        { hex: '#25146F', name: 'Dark Blue', desc: 'Footer, Hero BG' },
        { hex: '#172DA1', name: 'Main Blue', desc: 'Headers, Primary Text' },
        { hex: '#1C6EFF', name: 'Accent Blue', desc: 'Gradients, UI Highlights' },
        { hex: '#FFBC00', name: 'Accent Yellow', desc: 'Sparks, Glows, Highlights' },
      ].map((c) => (
        <div key={c.hex} className="space-y-4 group">
          <div
            className="h-32 rounded-2xl shadow-md group-hover:shadow-lg flex items-end p-5 transition-all duration-300 transform group-hover:scale-[1.02]"
            style={{ background: `linear-gradient(to bottom right, ${c.hex}, ${c.hex}dd)` }}
          >
            <span className="bg-white/95 px-3 py-1.5 text-xs font-mono font-medium rounded-md shadow-sm backdrop-blur-sm">{c.hex}</span>
          </div>
          <div>
            <h3 className="font-bold text-lg text-[#172DA1]">{c.name}</h3>
            <p className="text-sm text-[#5D688C]">{c.desc}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
      <div className="space-y-3">
        <div className="h-24 rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#E6EEFF] border border-[#F0F4FF] shadow-sm"></div>
        <p className="text-xs font-bold text-[#172DA1]">Glass Surface</p>
        <p className="text-[10px] text-[#7A87B2]">Linear: White → #E6EEFF</p>
      </div>
      <div className="space-y-3">
        <div className="h-24 rounded-2xl bg-gradient-to-r from-[#8C0026] via-[#C8102E] to-[#FFBC00] shadow-sm"></div>
        <p className="text-xs font-bold text-[#172DA1]">Data Line</p>
        <p className="text-[10px] text-[#7A87B2]">Deep Red → Red → Yellow</p>
      </div>
      <div className="space-y-3">
        <div className="h-24 rounded-2xl bg-[#00C48C] shadow-lg shadow-green-100 flex items-center justify-center text-white">
          <Check className="w-6 h-6" />
        </div>
        <p className="text-xs font-bold text-[#172DA1]">Success Action</p>
        <p className="text-[10px] text-[#7A87B2]">#00C48C (New Accent)</p>
      </div>
      <div className="space-y-3">
        <div className="h-24 rounded-2xl shadow-inner" style={{ background: 'linear-gradient(90deg, rgba(0, 0, 0, 1) 0%, rgba(140, 0, 38, 1) 0%, rgba(46, 0, 85, 1) 66%)' }}></div>
        <p className="text-xs font-bold text-[#172DA1]">Dark Mode Base</p>
        <p className="text-[10px] text-[#7A87B2]">Red/Purple Deep Gradient</p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="space-y-3 group">
        <h3 className="font-bold text-[#172DA1] text-sm uppercase tracking-wider flex items-center gap-2">
          Hero Gradient <ArrowRight className="w-4 h-4 text-[#FF032B] opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>
        <div className="h-24 rounded-2xl shadow-inner w-full relative overflow-hidden transition-all group-hover:shadow-md" style={{ background: 'linear-gradient(90deg, rgba(0, 0, 0, 1) 0%, rgba(255, 3, 43, 1) 0%, rgba(46, 0, 85, 1) 66%)' }}></div>
      </div>
      <div className="space-y-3 group">
        <h3 className="font-bold text-[#172DA1] text-sm uppercase tracking-wider flex items-center gap-2">
          UI Surface Gradient <ArrowRight className="w-4 h-4 text-[#1C6EFF] opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>
        <div className="h-24 rounded-2xl border border-[#E1E8FF]/80 w-full bg-gradient-to-br from-[#FDFDFF] to-[#EDF1FF] shadow-sm transition-all group-hover:shadow-md group-hover:border-[#1C6EFF]/30"></div>
      </div>
    </div>
  </div>
);

export default DSColors;
