import React from 'react';
import { Layers, TrendingUp, Globe, Activity, AlertCircle, CreditCard } from 'lucide-react';

const DSBrandDna = () => (
  <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#C8102E]/5 via-[#1C6EFF]/5 to-transparent rounded-full blur-[100px] -z-10 pointer-events-none"></div>
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 08. Brand DNA — Unique Patterns
    </h2>
    <p className="text-[#5D688C] mb-10 max-w-2xl">
      These patterns differentiate WEX dashboards from generic templates. Apply them to make interfaces feel proprietary and polished.
    </p>

    <div className="space-y-16">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] flex items-center justify-center text-white shadow-md">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#172DA1] text-lg">Glass Stack Depth</h3>
            <p className="text-sm text-[#5D688C]">Cards with a subtle &quot;stacked&quot; layer behind them create physical depth</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#C8102E] uppercase tracking-wider">❌ Generic (Flat)</span>
            <div className="bg-white p-8 rounded-2xl border border-[#E1E8FF] shadow-sm">
              <p className="text-xs text-[#7A87B2] font-bold uppercase mb-2">Account Balance</p>
              <p className="text-4xl font-bold text-[#172DA1]">$120,544.00</p>
              <p className="text-sm text-[#5D688C] mt-2">Includes $250.00 from 2025</p>
            </div>
          </div>
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#00C48C] uppercase tracking-wider">✓ WEX Branded (Glass Stack)</span>
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-white/60 translate-y-3 scale-[0.97] rounded-[2rem] border border-[#E1E8FF]/50 shadow-lg -z-10 transition-transform duration-300 group-hover:translate-y-4 group-hover:scale-[0.95]"></div>
              <div className="absolute inset-0 bg-white/40 translate-y-6 scale-[0.94] rounded-[2rem] border border-[#E1E8FF]/30 shadow-md -z-20 transition-transform duration-300 group-hover:translate-y-8 group-hover:scale-[0.92]"></div>
              <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[2rem] border border-[#E1E8FF]/60 shadow-[0_20px_50px_-12px_rgba(23,45,161,0.15)] transition-all duration-300 group-hover:shadow-[0_25px_60px_-12px_rgba(23,45,161,0.2)]">
                <p className="text-xs text-[#7A87B2] font-bold uppercase mb-2">Account Balance</p>
                <p className="text-4xl font-bold text-[#172DA1]">$120,544.00</p>
                <p className="text-sm text-[#5D688C] mt-2">Includes $250.00 from 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8C0026] via-[#C8102E] to-[#FFBC00] flex items-center justify-center text-white shadow-md">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#172DA1] text-lg">Data Line Gradient</h3>
            <p className="text-sm text-[#5D688C]">Use the brand gradient (Red → Yellow) for charts instead of solid colors</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#C8102E] uppercase tracking-wider">❌ Generic (Solid Blue)</span>
            <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF] shadow-sm">
              <div className="h-32 relative">
                <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                  <path d="M0,35 Q15,28 25,30 T45,20 T65,25 T85,15 T100,22" fill="none" stroke="#1C6EFF" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-xs text-[#7A87B2] text-center mt-2">Spending Trend (6 months)</p>
            </div>
          </div>
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#00C48C] uppercase tracking-wider">✓ WEX Branded (Data Gradient)</span>
            <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF] shadow-sm">
              <div className="h-32 relative">
                <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="wexDataGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#8C0026" />
                      <stop offset="50%" stopColor="#C8102E" />
                      <stop offset="100%" stopColor="#FFBC00" />
                    </linearGradient>
                  </defs>
                  <path d="M0,35 Q15,28 25,30 T45,20 T65,25 T85,15 T100,22" fill="none" stroke="url(#wexDataGradient)" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="100" cy="22" r="4" fill="#FFBC00" className="animate-pulse" />
                </svg>
              </div>
              <p className="text-xs text-[#7A87B2] text-center mt-2">Spending Trend (6 months)</p>
            </div>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#C8102E] uppercase tracking-wider">❌ Generic Progress</span>
            <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF]">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#5D688C]">FSA Used</span>
                <span className="font-bold text-[#172DA1]">65%</span>
              </div>
              <div className="h-3 bg-[#EDF1FF] rounded-full overflow-hidden">
                <div className="h-full w-[65%] bg-[#1C6EFF] rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#00C48C] uppercase tracking-wider">✓ WEX Branded Progress</span>
            <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF]">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#5D688C]">FSA Used</span>
                <span className="font-bold text-[#172DA1]">65%</span>
              </div>
              <div className="h-3 bg-[#EDF1FF] rounded-full overflow-hidden">
                <div className="h-full w-[65%] bg-gradient-to-r from-[#8C0026] via-[#C8102E] to-[#FFBC00] rounded-full shadow-[0_0_10px_rgba(200,16,46,0.4)]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#25146F] to-[#1C6EFF] flex items-center justify-center text-white shadow-md">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#172DA1] text-lg">Ambient Background Blobs</h3>
            <p className="text-sm text-[#5D688C]">Large, blurred gradient orbs add atmosphere instead of flat backgrounds</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#C8102E] uppercase tracking-wider">❌ Flat Background</span>
            <div className="bg-[#F5F8FF] p-8 rounded-2xl border border-[#E1E8FF] min-h-[200px] flex items-center justify-center">
              <div className="bg-white p-6 rounded-xl shadow-md border border-[#E1E8FF] text-center">
                <p className="text-2xl font-bold text-[#172DA1]">$3,250.00</p>
                <p className="text-sm text-[#5D688C]">HSA Balance</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#00C48C] uppercase tracking-wider">✓ With Ambient Blobs</span>
            <div className="bg-[#F5F8FF] p-8 rounded-2xl border border-[#E1E8FF] min-h-[200px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-[-50%] right-[-20%] w-[300px] h-[300px] bg-[#1C6EFF]/10 rounded-full blur-[80px] pointer-events-none"></div>
              <div className="absolute bottom-[-30%] left-[-10%] w-[250px] h-[250px] bg-[#C8102E]/8 rounded-full blur-[60px] pointer-events-none"></div>
              <div className="absolute top-[20%] left-[30%] w-[150px] h-[150px] bg-[#FFBC00]/10 rounded-full blur-[50px] pointer-events-none"></div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/50 text-center relative z-10">
                <p className="text-2xl font-bold text-[#172DA1]">$3,250.00</p>
                <p className="text-sm text-[#5D688C]">HSA Balance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00C48C] to-[#00A77B] flex items-center justify-center text-white shadow-md">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#172DA1] text-lg">Floating Notification Break</h3>
            <p className="text-sm text-[#5D688C]">Important items &quot;float&quot; above the grid, breaking alignment to draw attention</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#C8102E] uppercase tracking-wider">❌ Standard List</span>
            <div className="bg-white rounded-2xl border border-[#E1E8FF] divide-y divide-[#F5F7FF]">
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#FFF0F2] flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-[#C8102E]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#172DA1] text-sm">Missing Receipt</p>
                    <p className="text-xs text-[#5D688C]">Dr. Smith - $150.00</p>
                  </div>
                </div>
                <button className="px-3 py-1.5 bg-[#172DA1] text-white text-xs font-bold rounded-lg">Upload</button>
              </div>
              <div className="p-4 flex items-center justify-between opacity-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EDF1FF] flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-[#172DA1]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#172DA1] text-sm">Card Activated</p>
                    <p className="text-xs text-[#5D688C]">HSA Card •• 4492</p>
                  </div>
                </div>
                <span className="text-xs text-[#00C48C] font-bold">Done</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#00C48C] uppercase tracking-wider">✓ Floating Priority</span>
            <div className="relative">
              <div className="bg-white rounded-2xl border border-[#E1E8FF] divide-y divide-[#F5F7FF] opacity-60 blur-[1px]">
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EDF1FF]"></div>
                    <div>
                      <div className="h-3 w-24 bg-[#EDF1FF] rounded mb-1"></div>
                      <div className="h-2 w-16 bg-[#F5F7FF] rounded"></div>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EDF1FF]"></div>
                    <div>
                      <div className="h-3 w-20 bg-[#EDF1FF] rounded mb-1"></div>
                      <div className="h-2 w-14 bg-[#F5F7FF] rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] bg-white rounded-2xl p-5 shadow-[0_15px_40px_rgba(200,16,46,0.15)] border-2 border-[#C8102E]/20 flex items-center justify-between z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFF0F2] to-[#FFE0E5] flex items-center justify-center shadow-sm">
                    <AlertCircle className="w-6 h-6 text-[#C8102E]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#172DA1]">Missing Receipt</p>
                    <p className="text-sm text-[#5D688C]">Dr. Smith - $150.00</p>
                  </div>
                </div>
                <button className="px-5 py-2.5 bg-gradient-to-r from-[#C8102E] to-[#FF032B] text-white text-sm font-bold rounded-xl shadow-lg shadow-[#C8102E]/20 hover:shadow-xl hover:shadow-[#C8102E]/30 transition-all">
                  Upload Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 p-8 bg-gradient-to-br from-[#172DA1] to-[#25146F] rounded-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1C6EFF]/20 rounded-full blur-[80px] pointer-events-none"></div>
        <h3 className="font-bold text-xl mb-6 relative z-10">Quick Reference: Brand DNA Tokens</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <code className="px-2 py-1 bg-white/10 rounded font-mono text-xs">rounded-[2rem]</code>
              <span className="text-white/80">Card corners (not 8px/12px)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <code className="px-2 py-1 bg-white/10 rounded font-mono text-xs">border-[#E1E8FF]</code>
              <span className="text-white/80">Border color (not gray-200)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <code className="px-2 py-1 bg-white/10 rounded font-mono text-xs">text-[#172DA1]</code>
              <span className="text-white/80">Heading color (not black)</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <code className="px-2 py-1 bg-white/10 rounded font-mono text-xs">shadow-[color]/20</code>
              <span className="text-white/80">Colored glow on hover</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <code className="px-2 py-1 bg-white/10 rounded font-mono text-xs">backdrop-blur-xl</code>
              <span className="text-white/80">Glass effect on cards</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <code className="px-2 py-1 bg-white/10 rounded font-mono text-xs">blur-[80px]</code>
              <span className="text-white/80">Ambient background blobs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default DSBrandDna;
