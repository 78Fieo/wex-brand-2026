import React from 'react';
import { Scan, Upload, Camera, Mic, X, Receipt, LayoutGrid, ArrowRight, DollarSign, AlertCircle, ChevronRight, PiggyBank, Wallet, Users, Target, Type, CreditCard, TrendingUp, Minus, Plus, Check, Zap, Bell, Activity, Layout } from 'lucide-react';

const DSExplorations = () => (
  <div className="bg-gradient-to-br from-[#0F0A1F] via-[#1A1035] to-[#25146F] p-10 rounded-3xl shadow-2xl border border-[#3D2A8A]/30 relative overflow-hidden">
    <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-bl from-[#C8102E]/30 via-[#FF032B]/20 to-transparent rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
    <div className="absolute bottom-[-30%] left-[-15%] w-[600px] h-[600px] bg-gradient-to-tr from-[#1C6EFF]/20 via-[#172DA1]/15 to-transparent rounded-full blur-[100px] pointer-events-none"></div>
    <div className="absolute top-[40%] right-[30%] w-[200px] h-[200px] bg-[#FFBC00]/10 rounded-full blur-[60px] pointer-events-none"></div>

    <h2 className="text-xl font-semibold uppercase tracking-wider text-white/60 mb-4 flex items-center gap-3 relative z-10">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#FFBC00] to-[#FF032B] rounded-full"></span> 09. 2026 UI Explorations
    </h2>
    <p className="text-white/50 mb-12 max-w-2xl relative z-10">
      Forward-looking interaction patterns. These are experimental concepts to differentiate WEX from standard fintech dashboards.
    </p>

    <div className="space-y-20 relative z-10">
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFBC00] to-[#FF8C00] flex items-center justify-center text-white shadow-lg shadow-[#FFBC00]/30">
            <Scan className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-xl">Command Island</h3>
            <p className="text-sm text-white/50">A floating, morphing control center inspired by Apple&apos;s Dynamic Island</p>
          </div>
        </div>
        <div className="bg-[#0A0612] rounded-[2rem] p-8 border border-white/5 min-h-[400px] relative overflow-hidden">
          <div className="absolute inset-8 bg-gradient-to-b from-[#F5F8FF] to-[#E6EEFF] rounded-2xl opacity-20 blur-[2px]">
            <div className="p-6 space-y-4">
              <div className="h-8 w-48 bg-[#172DA1]/30 rounded-lg"></div>
              <div className="h-24 w-full bg-white/50 rounded-xl"></div>
              <div className="grid grid-cols-3 gap-4">
                <div className="h-20 bg-white/50 rounded-xl"></div>
                <div className="h-20 bg-white/50 rounded-xl"></div>
                <div className="h-20 bg-white/50 rounded-xl"></div>
              </div>
            </div>
          </div>
          <div className="relative z-10 flex justify-center pt-4">
            <div className="group cursor-pointer">
              <div className="bg-black rounded-[2rem] px-6 py-3 flex items-center gap-4 shadow-2xl shadow-black/50 border border-white/10 transition-all duration-500 hover:px-8 hover:py-4 hover:rounded-[2.5rem] hover:gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00C48C] to-[#00A77B] flex items-center justify-center animate-pulse">
                    <Upload className="w-5 h-5 text-white" />
                  </div>
                  <div className="hidden group-hover:block transition-all">
                    <p className="text-white text-sm font-bold">Uploading Receipt</p>
                    <p className="text-white/50 text-xs">CVS Pharmacy • $24.50</p>
                  </div>
                </div>
                <div className="hidden group-hover:block w-32">
                  <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-gradient-to-r from-[#00C48C] to-[#FFBC00] rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#1C6EFF] transition-colors">
                    <Camera className="w-4 h-4 text-white/70 group-hover:text-white" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#C8102E] transition-colors">
                    <Mic className="w-4 h-4 text-white/70 group-hover:text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 flex justify-center">
            <div className="bg-black rounded-[2.5rem] p-6 shadow-2xl shadow-black/50 border border-white/10 max-w-md w-full">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#FF032B] flex items-center justify-center">
                    <Receipt className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold">Receipt Scanned</p>
                    <p className="text-white/50 text-sm">Auto-matched to claim</p>
                  </div>
                </div>
                <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <X className="w-4 h-4 text-white/70" />
                </button>
              </div>
              <div className="bg-white/5 rounded-xl p-4 mb-4 border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white/50 text-sm">CVS Pharmacy</span>
                  <span className="text-white font-bold">$24.50</span>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-[#00C48C]/20 text-[#00C48C] text-xs font-bold rounded-full">Eligible</span>
                  <span className="px-2 py-1 bg-[#1C6EFF]/20 text-[#1C6EFF] text-xs font-bold rounded-full">Health FSA</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors">Edit</button>
                <button className="flex-1 py-3 bg-gradient-to-r from-[#00C48C] to-[#00A77B] text-white font-bold rounded-xl shadow-lg shadow-[#00C48C]/30 hover:shadow-xl transition-all">Submit</button>
              </div>
            </div>
          </div>
          <p className="text-center text-white/30 text-xs mt-8">Hover over the collapsed island to see expand animation</p>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] flex items-center justify-center text-white shadow-lg shadow-[#1C6EFF]/30">
            <LayoutGrid className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-xl">Bento Balance</h3>
            <p className="text-sm text-white/50">Asymmetric grid where the balance dominates as the visual hero</p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#F5F8FF] to-[#E6EEFF] rounded-[2rem] p-6 border border-white/20">
          <div className="grid grid-cols-12 gap-4 auto-rows-[80px]">
            <div className="col-span-8 row-span-3 bg-white rounded-[1.5rem] p-8 shadow-xl border border-[#E1E8FF] relative overflow-hidden group cursor-pointer hover:shadow-2xl transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#1C6EFF]/10 to-transparent rounded-full blur-[60px] pointer-events-none"></div>
              <p className="text-xs font-bold text-[#7A87B2] uppercase tracking-[0.2em] mb-3">Total Balance</p>
              <h2 className="text-6xl md:text-7xl font-bold text-[#172DA1] tracking-tight mb-4">
                <span className="text-[#7A87B2] text-4xl align-top">$</span>120,544
              </h2>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#00C48C]/10 rounded-full">
                  <ArrowRight className="w-4 h-4 text-[#00C48C] -rotate-45" />
                  <span className="text-sm font-bold text-[#00C48C]">+$2,340 this month</span>
                </div>
                <svg className="w-24 h-8" viewBox="0 0 100 30">
                  <defs>
                    <linearGradient id="bentogradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#172DA1" />
                      <stop offset="100%" stopColor="#1C6EFF" />
                    </linearGradient>
                  </defs>
                  <path d="M0,25 Q20,20 40,22 T60,15 T80,18 T100,10" fill="none" stroke="url(#bentogradient)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="col-span-4 row-span-1 bg-gradient-to-br from-[#C8102E] to-[#FF032B] rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:scale-[1.02] transition-transform shadow-lg shadow-[#C8102E]/20">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold">Scan Receipt</span>
            </div>
            <div className="col-span-4 row-span-1 bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:scale-[1.02] transition-transform shadow-lg shadow-[#172DA1]/20">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold">Reimburse</span>
            </div>
            <div className="col-span-4 row-span-1 bg-white rounded-2xl p-4 flex items-center justify-between border border-[#E1E8FF] cursor-pointer hover:border-[#C8102E]/30 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#FFF0F2] rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-[#C8102E]" />
                </div>
                <span className="text-sm font-bold text-[#172DA1]">2 Actions</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7A87B2]" />
            </div>
            {[
              { Icon: PiggyBank, value: '$3,250', label: 'HSA' },
              { Icon: Wallet, value: '$1,750', label: 'FSA' },
              { Icon: Users, value: '$440', label: 'Dependent' },
              { Icon: Target, value: '$250', label: 'Lifestyle' },
            ].map(({ Icon, value, label }, i) => (
              <div key={i} className="col-span-3 row-span-2 bg-white rounded-2xl p-4 border border-[#E1E8FF] flex flex-col justify-between hover:shadow-lg transition-all cursor-pointer group">
                <div className="w-8 h-8 bg-[#EDF1FF] rounded-lg flex items-center justify-center group-hover:bg-[#1C6EFF]/10 transition-colors">
                  <Icon className="w-4 h-4 text-[#1C6EFF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#172DA1]">{value}</p>
                  <p className="text-xs text-[#7A87B2]">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-white/40 text-sm">Additional explorations: Typography as Interface, Interactive Data (Scrubbable), Dense Data Tiles, Status & Badge System, Toast & Notification Patterns, Loading & Skeleton States, Empty States.</p>
    </div>
  </div>
);

export default DSExplorations;
