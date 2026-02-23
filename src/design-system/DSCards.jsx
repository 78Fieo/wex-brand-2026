import React from 'react';
import { BarChart3, ChevronRight, User, Shield, AlertCircle, X, MoreVertical, CheckCircle, Clock } from 'lucide-react';

const DSCards = () => (
  <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#FFBC00]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 05. Card Patterns
    </h2>

    {/* Marketing / Feature Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
      <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F7F9FF] p-10 rounded-3xl border border-[#E1E8FF]/80 shadow-md hover:shadow-xl transition-all group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#1C6EFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        <div className="w-16 h-16 bg-gradient-to-br from-[#EDF1FF] to-[#D2DDFF] rounded-2xl flex items-center justify-center text-[#172DA1] mb-8 group-hover:scale-110 transition-transform shadow-sm group-hover:shadow-md">
          <BarChart3 className="w-8 h-8 group-hover:text-[#1C6EFF] transition-colors" strokeWidth={1.5} />
        </div>
        <h3 className="text-2xl font-bold text-[#172DA1] mb-4 group-hover:text-[#1C6EFF] transition-colors">Data-driven insights</h3>
        <p className="text-[#5D688C] leading-relaxed mb-8 text-lg">
          Visualize your spending across all categories with real-time dashboards and actionable reports.
        </p>
        <div className="flex items-center text-[#C8102E] font-bold text-base group/link cursor-pointer">
          <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C8102E] after:rounded-full group-hover/link:after:w-full after:transition-all">Learn more</span> <ChevronRight className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#25146F] to-[#1E105A] p-10 rounded-3xl text-white relative overflow-hidden shadow-xl hover:shadow-2xl transition-all group">
        <div className="absolute top-0 right-0 p-10 opacity-10 transform translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform">
          <span className="text-[12rem] font-serif leading-none bg-gradient-to-br from-white to-transparent bg-clip-text text-transparent">&quot;</span>
        </div>
        <div className="relative z-10">
          <div className="flex gap-1.5 mb-6 text-[#FFBC00]">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#FFBC00] to-[#FFE100] shadow-sm shadow-[#FFBC00]/50"></div>
            ))}
          </div>
          <p className="text-xl leading-relaxed mb-8 font-medium text-white/95">
            &quot;WEX transformed how we manage our entire fleet operation. It&apos;s simply effortless and has saved us countless hours.&quot;
          </p>
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#C8102E] p-[2px] shadow-lg">
              <div className="w-full h-full rounded-full bg-[#25146F] flex items-center justify-center overflow-hidden">
                <User className="w-8 h-8 text-white/80" />
              </div>
            </div>
            <div>
              <p className="text-lg font-bold text-white">Jamie Rivera</p>
              <p className="text-sm opacity-70 font-medium">Ops Director, Logistics Inc.</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#1E105A] to-transparent opacity-50"></div>
      </div>

      <div className="relative group cursor-pointer h-full min-h-[380px] rounded-3xl shadow-md hover:shadow-xl transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1C6EFF] via-[#C8102E] to-[#FFBC00] rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 -m-[3px] blur-[2px] group-hover:blur-sm"></div>
        <div className="relative h-full bg-white rounded-3xl overflow-hidden border border-[#E1E8FF]/80 group-hover:border-transparent transition-all">
          <div className="h-56 w-full relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
              alt="Feature"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#172DA1]/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60"></div>
          </div>
          <div className="p-8 relative">
            <div className="absolute -top-10 right-8 w-16 h-16 bg-gradient-to-br from-[#C8102E] to-[#FF032B] rounded-2xl flex items-center justify-center text-white shadow-lg transition-all">
              <Shield className="w-8 h-8" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-[#172DA1] mb-3 group-hover:text-[#C8102E] transition-colors">Human-First Support</h3>
            <p className="text-base text-[#5D688C] leading-relaxed">
              Real people answering your calls, 24/7. No robots, just solutions when you need them most.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* UI / Application Context Cards */}
    <div className="mb-8 flex items-center gap-4">
       <h3 className="text-xl font-bold text-[#172DA1]">UI / Application Cards</h3>
       <div className="h-[1px] flex-grow bg-gradient-to-r from-[#E1E8FF] to-transparent"></div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      
      {/* Card 1: Simple Notification / Status */}
      <div className="bg-white p-8 rounded-3xl border border-[#E1E8FF]/80 shadow-sm hover:shadow-md transition-all group relative overflow-hidden flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 bg-[#FFF4F6] rounded-xl flex items-center justify-center text-[#C8102E] shadow-sm">
              <AlertCircle className="w-6 h-6" />
          </div>
          <button className="text-[#9aa6ca] hover:text-[#172DA1] transition-colors p-1 rounded-full hover:bg-slate-50"><X className="w-5 h-5" /></button>
        </div>
        <h3 className="text-xl font-bold text-[#172DA1] mb-3">System Maintenance</h3>
        <p className="text-[#5D688C] mb-8 flex-grow leading-relaxed">
          Scheduled maintenance will occur on Saturday, Feb 28 from 2:00 AM to 4:00 AM EST. Services may be intermittently unavailable.
        </p>
        <div className="flex gap-3 mt-auto">
          <button className="px-5 py-2.5 bg-[#EDF1FF] text-[#172DA1] rounded-xl text-sm font-bold hover:bg-[#D2DDFF] transition-colors">View Details</button>
          <button className="px-5 py-2.5 text-[#5D688C] hover:text-[#172DA1] text-sm font-medium transition-colors hover:bg-slate-50 rounded-xl">Dismiss</button>
        </div>
      </div>

      {/* Card 2: Advanced Campaign / Project Card */}
      <div className="bg-white rounded-3xl border border-[#E1E8FF]/80 shadow-sm hover:shadow-md transition-all group relative overflow-hidden flex flex-col h-full">
        <div className="h-48 w-full bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] relative overflow-hidden group-hover:h-52 transition-all duration-500">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-[#172DA1]/90 to-transparent pt-12">
                 <span className="text-[10px] font-bold bg-white/20 backdrop-blur-md px-2 py-1 rounded text-white tracking-wider mb-2 inline-block">MARKETING</span>
                 <h3 className="text-xl font-bold text-white">Q1 Brand Awareness</h3>
            </div>
        </div>
        <div className="p-8 flex flex-col flex-grow relative">
            <button className="absolute top-4 right-4 text-[#9aa6ca] hover:text-[#172DA1] p-1"><MoreVertical className="w-5 h-5" /></button>
            
            <div className="flex items-center gap-2 text-sm text-[#5D688C] font-medium mb-6">
              <Clock className="w-4 h-4 text-[#1C6EFF]" />
              <span>Active • Ends Mar 31</span>
            </div>
            
            <div className="mb-8">
                <div className="flex justify-between text-sm font-bold text-[#172DA1] mb-2">
                    <span>Campaign Progress</span>
                    <span>75%</span>
                </div>
                <div className="h-2.5 bg-[#EDF1FF] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#1C6EFF] to-[#172DA1] w-3/4 rounded-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                    </div>
                </div>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-[#E1E8FF]/50">
                 <div className="flex -space-x-3">
                     {[1,2,3].map(i => (
                         <div key={i} className="w-9 h-9 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs text-gray-500 overflow-hidden shadow-sm hover:scale-110 hover:z-10 transition-transform cursor-pointer">
                             <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                         </div>
                     ))}
                     <div className="w-9 h-9 rounded-full bg-[#EDF1FF] border-2 border-white flex items-center justify-center text-xs font-bold text-[#172DA1] shadow-sm hover:scale-110 hover:z-10 transition-transform cursor-pointer">+2</div>
                 </div>
                 <button className="text-[#1C6EFF] font-bold text-sm hover:text-[#172DA1] transition-colors">Manage</button>
            </div>
        </div>
      </div>

       {/* Card 3: Task / Action Card */}
       <div className="bg-white p-0 rounded-3xl border border-[#E1E8FF]/80 shadow-sm hover:shadow-md transition-all group relative overflow-hidden flex flex-col h-full">
         <div className="p-8 pb-4">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
               <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider">Completed</span>
            </div>
            <h3 className="text-xl font-bold text-[#172DA1] mb-2">Quarterly Review</h3>
            <p className="text-[#5D688C] text-sm">Review financial performance for Q4 2025.</p>
         </div>
         
         <div className="flex-grow px-8">
            <div className="space-y-3 mt-4">
              <div className="flex items-center gap-3 text-sm text-[#5D688C] group/item cursor-pointer">
                 <CheckCircle className="w-5 h-5 text-[#10B981]" />
                 <span className="group-hover/item:text-[#172DA1] transition-colors line-through decoration-[#10B981]/50">Gather metrics</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#5D688C] group/item cursor-pointer">
                 <CheckCircle className="w-5 h-5 text-[#10B981]" />
                 <span className="group-hover/item:text-[#172DA1] transition-colors line-through decoration-[#10B981]/50">Prepare slide deck</span>
              </div>
               <div className="flex items-center gap-3 text-sm text-[#5D688C] group/item cursor-pointer">
                 <CheckCircle className="w-5 h-5 text-[#10B981]" />
                 <span className="group-hover/item:text-[#172DA1] transition-colors line-through decoration-[#10B981]/50">Team feedback</span>
              </div>
            </div>
         </div>

         <div className="p-4 mt-6 bg-[#F8FAFF] border-t border-[#E1E8FF]/60 flex items-center justify-center">
             <button className="text-[#172DA1] text-sm font-bold hover:text-[#1C6EFF] transition-colors w-full text-center">View Report</button>
         </div>
      </div>

    </div>
  </div>
);

export default DSCards;
