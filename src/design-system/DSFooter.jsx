import React from 'react';
import { ChevronRight } from 'lucide-react';

const DSFooter = () => (
  <footer className="bg-gradient-to-br from-[#25146F] to-[#1E105A] rounded-t-[3rem] p-16 text-white relative overflow-hidden shadow-[0_-10px_40px_rgba(37,20,111,0.3)]">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-8 group cursor-pointer">
          <div className="w-8 h-8 bg-gradient-to-br from-[#C8102E] to-[#FF032B] rounded-lg rotate-45 shadow-lg group-hover:shadow-[#C8102E]/50 transition-all"></div>
          <span className="font-bold text-2xl tracking-tight group-hover:text-[#FFBC00] transition-colors">wex</span>
        </div>
        <p className="text-sm text-white/70 leading-relaxed font-medium">
          Simplifying the business of running a business.<br /><br />
          © 2024 WEX Inc.<br />All rights reserved.
        </p>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-lg relative inline-block after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-[3px] after:bg-[#C8102E] after:rounded-full">Solutions</h4>
        <ul className="space-y-4 text-sm text-white/70 font-medium">
          <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2 group"><ChevronRight className="w-3 h-3 text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity" /> Fleet Cards</li>
          <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2 group"><ChevronRight className="w-3 h-3 text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity" /> Corporate Payments</li>
          <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2 group"><ChevronRight className="w-3 h-3 text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity" /> Health Benefits</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-lg relative inline-block after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-[3px] after:bg-[#C8102E] after:rounded-full">Company</h4>
        <ul className="space-y-4 text-sm text-white/70 font-medium">
          <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2 group"><ChevronRight className="w-3 h-3 text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity" /> About Us</li>
          <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2 group"><ChevronRight className="w-3 h-3 text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity" /> Careers</li>
          <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2 group"><ChevronRight className="w-3 h-3 text-[#C8102E] opacity-0 group-hover:opacity-100 transition-opacity" /> Investors</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-lg relative inline-block after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-[3px] after:bg-[#C8102E] after:rounded-full">Connect</h4>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#C8102E] hover:to-[#FF032B] transition-all cursor-pointer shadow-sm hover:shadow-lg hover:shadow-[#C8102E]/30 group">
            <span className="text-sm font-bold group-hover:scale-110 transition-transform">in</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#C8102E] hover:to-[#FF032B] transition-all cursor-pointer shadow-sm hover:shadow-lg hover:shadow-[#C8102E]/30 group">
            <span className="text-sm font-bold group-hover:scale-110 transition-transform">X</span>
          </div>
        </div>
      </div>
    </div>
    <div className="absolute top-0 right-0 w-full h-full pointer-events-none overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#1C6EFF]/30 to-transparent rounded-full blur-[100px] mix-blend-overlay"></div>
      <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-gradient-to-br from-[#C8102E]/20 to-transparent rounded-full blur-[100px] mix-blend-overlay"></div>
    </div>
  </footer>
);

export default DSFooter;
