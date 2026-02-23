import React from 'react';
import { ArrowRight, BarChart3, Bell, CreditCard, Users, AlertCircle, Truck, Zap, Shield, Search } from 'lucide-react';

const DSDashboard = () => (
  <div className="bg-gradient-to-br from-[#F9FBFF] to-[#F0F4FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#C8102E]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 10. Product UI Language
    </h2>

    <div className="w-full bg-gradient-to-br from-[#EDF1FF] to-[#D2DDFF] p-10 rounded-[2.5rem] border border-[#D2DDFF]/60 shadow-inner relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#FFFFFF]/20 to-transparent pointer-events-none"></div>
      <div className="bg-white rounded-2xl shadow-2xl border border-[#E1E8FF]/80 overflow-hidden max-w-5xl mx-auto relative z-10">
        <div className="bg-white border-b border-[#E1E8FF] px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h3 className="font-bold text-[#172DA1] text-xl tracking-tight">Overview</h3>
            <div className="flex bg-[#F5F7FF] rounded-xl p-1.5 shadow-inner">
              <button className="px-5 py-2 bg-white shadow-sm rounded-lg text-xs font-bold text-[#172DA1] transition-all">Spending</button>
              <button className="px-5 py-2 text-xs font-medium text-[#7A87B2] hover:text-[#172DA1] hover:bg-white/50 rounded-lg transition-all">Drivers</button>
              <button className="px-5 py-2 text-xs font-medium text-[#7A87B2] hover:text-[#172DA1] hover:bg-white/50 rounded-lg transition-all">Reports</button>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="relative group/search">
              <Search className="w-5 h-5 text-[#B1C0EE] absolute left-4 top-2.5 group-focus-within/search:text-[#1C6EFF] transition-colors" />
              <input className="pl-12 pr-5 py-2.5 bg-[#F5F7FF] rounded-full text-sm border border-transparent focus:border-[#1C6EFF]/30 focus:bg-white focus:ring-2 focus:ring-[#1C6EFF]/20 w-64 transition-all shadow-sm" placeholder="Search transactions..." />
            </div>
            <button className="relative p-2 rounded-full hover:bg-[#F5F7FF] transition-colors">
              <Bell className="w-6 h-6 text-[#B1C0EE] hover:text-[#172DA1] transition-colors" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#C8102E] rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[2px] shadow-md cursor-pointer hover:shadow-lg transition-all">
              <div className="w-full h-full rounded-full bg-white overflow-hidden">
                <img src="https://i.pravatar.cc/150?img=68" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-10 grid grid-cols-1 lg:grid-cols-3 gap-10 bg-[#FDFDFF]">
          <div className="col-span-2 space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-[#E1E8FF]/80 bg-white shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs text-[#7A87B2] font-bold uppercase tracking-wider">Total Balance</p>
                  <div className="p-2 rounded-full bg-[#EDF1FF] group-hover:bg-[#1C6EFF]/10 transition-colors">
                    <CreditCard className="w-4 h-4 text-[#1C6EFF]" />
                  </div>
                </div>
                <p className="text-4xl font-bold text-[#172DA1] tracking-tight">$24,500.23</p>
                <div className="mt-3 flex items-center text-sm text-green-600 font-bold bg-green-50 py-1 px-2 rounded-full inline-flex">
                  <ArrowRight className="w-4 h-4 -rotate-45 mr-1" strokeWidth={2.5} /> +12% this month
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-[#E1E8FF]/80 bg-white shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs text-[#7A87B2] font-bold uppercase tracking-wider">Active Cards</p>
                  <div className="p-2 rounded-full bg-[#EDF1FF] group-hover:bg-[#1C6EFF]/10 transition-colors">
                    <Users className="w-4 h-4 text-[#1C6EFF]" />
                  </div>
                </div>
                <p className="text-4xl font-bold text-[#172DA1] tracking-tight">142</p>
                <div className="mt-3 flex items-center text-sm text-[#5D688C] bg-[#F5F7FF] py-1 px-2 rounded-full inline-flex">
                  <AlertCircle className="w-4 h-4 mr-1 text-[#FFBC00]" /> 2 cards pending
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-[#E1E8FF]/80 bg-white shadow-sm h-64 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#172DA1] text-white shadow-sm">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-bold text-[#172DA1]">Transaction Volume</span>
                </div>
                <span className="px-3 py-1 bg-[#EDF1FF] rounded-full text-xs text-[#5D688C] font-medium shadow-sm">Last 30 Days</span>
              </div>
              <div className="flex items-end justify-between gap-3 h-full relative z-10">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 65].map((h, i) => (
                  <div key={i} className="w-full bg-[#EDF1FF] rounded-t-md relative group/bar overflow-hidden">
                    <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-gradient-to-t from-[#172DA1] to-[#1C6EFF] rounded-t-md opacity-80 group-hover/bar:opacity-100 transition-all group-hover/bar:shadow-[0_0_10px_rgba(28,110,255,0.3)]"></div>
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#1C6EFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-[#E1E8FF]/80 bg-white shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-sm font-bold text-[#172DA1] uppercase tracking-wider">Recent Activity</h4>
                <button className="text-xs text-[#1C6EFF] font-bold hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center justify-between pb-4 border-b border-[#F5F7FF] last:border-0 last:pb-0 group/item cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#EDF1FF] flex items-center justify-center text-[#1C6EFF] group-hover/item:bg-[#1C6EFF] group-hover/item:text-white transition-all shadow-sm">
                        {i % 2 === 0 ? <Truck className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#172DA1] group-hover/item:text-[#1C6EFF] transition-colors">{i % 2 === 0 ? 'Fuel Station' : 'EV Charging'}</p>
                        <p className="text-xs text-[#7A87B2] font-medium">Today, 10:4{i} AM</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-[#172DA1]">-${(45 + i * 12).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#2E0055] to-[#172DA1] text-white shadow-lg relative overflow-hidden group hover:shadow-xl transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform">
                <Shield className="w-24 h-24" />
              </div>
              <h4 className="text-lg font-bold mb-3 relative z-10">Need help?</h4>
              <p className="text-sm opacity-90 mb-6 leading-relaxed relative z-10 font-medium">Our human support team is available 24/7 to assist you.</p>
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all border border-white/20 hover:border-white/40 shadow-sm relative z-10 flex items-center justify-center gap-2 group/btn">
                Contact Support <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default DSDashboard;
