import React from 'react';

const DSGlass = () => (
  <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 06. Glass Stack Compositions
    </h2>

    <div className="bg-[#E6EEFF] p-8 md:p-12 rounded-[3rem] shadow-inner relative overflow-hidden min-h-[600px] flex items-center justify-center">
      <div className="absolute top-12 left-12 right-12 bottom-12 bg-white/60 backdrop-blur-sm rounded-[2.5rem] border border-white/50 p-8 shadow-xl opacity-90 scale-95 origin-top">
        <div className="flex justify-between items-center mb-12 opacity-50">
          <h3 className="text-3xl font-bold text-[#172DA1]">Welcome back, Brenda</h3>
          <div className="px-4 py-1 border border-[#172DA1]/20 rounded-full text-xs">Last 6 months</div>
        </div>
        <div className="grid grid-cols-2 gap-8 opacity-50 blur-[1px]">
          <div className="bg-white/50 p-6 rounded-3xl border border-white">
            <p className="text-sm text-[#7A87B2] font-bold mb-2">Peak usage</p>
            <p className="text-4xl font-bold text-[#172DA1]">17,000 <span className="text-lg text-[#5D688C]">gal (may)</span></p>
          </div>
          <div className="bg-white/50 p-6 rounded-3xl border border-white">
            <p className="text-sm text-[#7A87B2] font-bold mb-2">Peak usage</p>
            <p className="text-4xl font-bold text-[#172DA1]">17,000 <span className="text-lg text-[#5D688C]">gal (may)</span></p>
          </div>
        </div>
        <div className="mt-12 h-64 w-full opacity-30">
          <svg viewBox="0 0 100 40" className="w-full h-full fill-[#172DA1] stroke-none">
            <path d="M0,40 L0,30 C10,28 20,35 30,25 C40,15 50,18 60,10 C70,15 80,25 90,28 L100,30 L100,40 Z" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 w-80 bg-white rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(23,45,161,0.25)] p-6 border border-white ring-1 ring-[#E1E8FF] transform -translate-x-12 hover:translate-y-[-10px] transition-transform duration-500">
        <div className="w-12 h-12 rounded-full bg-[#EDF4FF] mb-6"></div>
        <div className="mb-8">
          <p className="text-xs font-bold text-[#5D688C] mb-1">Invested amount</p>
          <h2 className="text-4xl font-bold text-[#172DA1] mb-2">$350.10</h2>
          <div className="w-16 h-1 bg-[#EDF4FF] rounded-full overflow-hidden">
            <div className="w-1/2 h-full bg-[#172DA1] rounded-full"></div>
          </div>
          <div className="h-24 mt-6 w-full relative">
            <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8C0026" />
                  <stop offset="50%" stopColor="#C8102E" />
                  <stop offset="100%" stopColor="#FFBC00" />
                </linearGradient>
              </defs>
              <path d="M0,35 Q10,25 20,30 T40,15 T60,25 T80,20 T100,28" fill="none" stroke="url(#lineGradient)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <div className="pt-6 border-t border-[#F5F7FF]">
          <p className="text-xs font-bold text-[#5D688C] mb-4">Portfolio Breakdown</p>
          <div className="flex items-center justify-center relative w-40 h-40 mx-auto">
            <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
              <path className="text-[#F0F4FF]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
              <path className="text-[#121A50]" strokeDasharray="40, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
              <path className="text-[#1C6EFF]" strokeDasharray="20, 100" strokeDashoffset="-40" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-[#172DA1]">6</span>
              <span className="text-[10px] text-[#5D688C]">Funds</span>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-2 items-center">
                <div className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-[#121A50]' : i === 2 ? 'bg-[#172DA1]' : 'bg-[#1C6EFF]'}`}></div>
                <div className="h-2 w-full bg-[#F0F4FF] rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default DSGlass;
