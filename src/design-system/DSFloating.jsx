import React from 'react';
import { Check } from 'lucide-react';

const DSFloating = () => (
  <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-10 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> 07. Floating &quot;Pulse&quot; UI
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
      <div className="relative group">
        <div className="bg-[#F5F8FF] p-8 rounded-[2rem] pt-10 pb-28 border border-white shadow-sm flex flex-col">
          <header className="shrink-0 text-center mb-6">
            <h3 className="text-[#172DA1] font-bold text-lg mb-2">Payments Dashboard</h3>
            <div className="w-32 h-2 bg-[#E1E8FF] rounded-full mx-auto" aria-hidden />
          </header>
          <div className="relative flex-1 min-h-[100px] flex items-end justify-center">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] bg-white rounded-2xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-[#E1E8FF] flex items-center justify-between transition-transform group-hover:scale-105">
              <div className="flex-1 px-4 border-r border-[#F5F7FF]">
                <p className="text-[10px] font-bold text-[#172DA1] uppercase">Activity</p>
                <p className="text-sm text-[#5D688C]">2/3/25</p>
              </div>
              <div className="flex-[2] px-4 border-r border-[#F5F7FF]">
                <p className="text-[10px] font-bold text-[#172DA1] uppercase">Card Name</p>
                <p className="text-sm font-medium text-[#172DA1]">Rose Smith</p>
              </div>
              <div className="flex-1 px-4 text-right">
                <p className="text-[10px] font-bold text-[#172DA1] uppercase">Amount</p>
                <p className="text-sm font-medium text-[#172DA1]">$130.00</p>
              </div>
              <div className="ml-4 w-10 h-10 rounded-full bg-[#00C48C] flex items-center justify-center text-white shadow-lg shadow-green-200">
                <Check className="w-5 h-5" strokeWidth={3} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F0F4FF] p-8 rounded-[2rem] border border-[#E1E8FF] shadow-lg relative overflow-hidden group hover:shadow-xl transition-all">
        <div className="flex justify-between items-start mb-8">
          <h3 className="font-bold text-[#172DA1] text-lg">Payment Received</h3>
          <div className="w-12 h-1 bg-[#172DA1] rounded-full opacity-20"></div>
        </div>
        <div className="text-center py-6 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-[#EDF4FF] to-transparent opacity-50 rounded-xl -z-10"></div>
          <h2 className="text-5xl font-bold text-[#172DA1] tracking-tight mb-2">$22.50</h2>
          <span className="text-xs font-bold text-[#172DA1] uppercase tracking-wider bg-[#E1E8FF] px-3 py-1 rounded-full">Medical</span>
        </div>
        <div className="flex justify-center mt-8">
          <div className="w-12 h-12 rounded-full bg-[#00C48C] flex items-center justify-center text-white shadow-[0_4px_14px_rgba(0,196,140,0.4)] transform group-hover:scale-110 transition-transform">
            <Check className="w-6 h-6" strokeWidth={4} />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#E6EEFF] to-transparent -z-10 opacity-50"></div>
      </div>
    </div>
  </div>
);

export default DSFloating;
