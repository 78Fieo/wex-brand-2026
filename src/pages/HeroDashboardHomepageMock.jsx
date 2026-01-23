import React, { useState } from 'react';
import WexDashboardShellV2 from '../components/layouts/WexDashboardShellV2';
import { 
  Search, Bell, CreditCard, BarChart3,
  ArrowUpRight, AlertCircle, Sparkles,
  Pill, Stethoscope, FileText, Heart,
  Baby, Upload, Check, ChevronRight
} from 'lucide-react';

/**
 * HeroDashboardHomepageMock - Lo-fi mock combining Hero Dashboard + Smart Assistant
 * Flat card styling for quick stakeholder review.
 */
const HeroDashboardHomepageMock = () => {
  const [activeSidebarItem, setActiveSidebarItem] = useState('overview');

  // From Hero Dashboard (BenefitsDashboardV2)
  const transactions = [
    { id: 1, icon: Pill, merchant: 'CVS Pharmacy', time: 'Today, 10:41 AM', amount: -24.50, status: 'success' },
    { id: 2, icon: Stethoscope, merchant: 'Northside Peds', time: 'Yesterday', amount: -150.00, status: 'blocked' },
    { id: 3, icon: FileText, merchant: 'Vanguard 500 Fund', time: 'Oct 15', amount: 200.00, status: 'success' },
  ];

  const todos = [
    { id: 1, title: 'Activate Debit Card', action: 'Activate', icon: CreditCard },
    { id: 2, title: 'Add Receipt for Denied Claim', action: 'Upload', icon: Upload },
    { id: 3, title: 'Complete Dependent Verification', action: 'Verify', icon: Check },
  ];

  // From Smart Assistant (BenefitsDashboardV4_2)
  const kpiCards = [
    { label: 'HSA Account', value: 4847.12, subtext: '$2,100 invested', icon: Heart },
    { label: 'FSA Account', value: 1200.00, subtext: '2 claims pending', icon: CreditCard },
    { label: 'Dependent Care', value: 2400.00, subtext: 'Active through Dec 31', icon: Baby },
  ];

  const chartData = [40, 65, 45, 80, 55, 90];
  const chartLabels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <WexDashboardShellV2
      title=""
      activeSidebarItem={activeSidebarItem}
      onSidebarItemClick={setActiveSidebarItem}
      userName="Elizabeth Davis"
      userEmail="elizabeth@wexinc.com"
    >
      <div className="min-h-screen bg-[#FDFDFF] flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-[#E1E8FF] px-8 py-5 shrink-0">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-[#172DA1]">Overview</h1>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="w-5 h-5 text-[#B1C0EE] absolute left-4 top-3" />
                <input 
                  className="pl-12 pr-6 py-3 bg-[#F5F7FF] rounded-full text-sm border border-transparent focus:border-[#1C6EFF]/30 focus:bg-white w-64 transition-all" 
                  placeholder="Search anything" 
                />
              </div>
              <button className="relative p-2 rounded-full hover:bg-[#F5F7FF] transition-colors">
                <Bell className="w-6 h-6 text-[#B1C0EE]" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#C8102E] rounded-full border-2 border-white"></span>
              </button>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#172DA1]">
                <img src="https://i.pravatar.cc/150?img=68" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-8 flex-1">
          <div className="flex flex-col h-full gap-6">
            {/* KPI Cards Row */}
            <div className="grid grid-cols-3 gap-6 shrink-0">
              {kpiCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="bg-white p-6 rounded-2xl border border-[#E1E8FF]">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs text-[#7A87B2] font-bold uppercase tracking-wider">{card.label}</p>
                      <div className="p-2 rounded-lg bg-[#EDF1FF]">
                        <Icon className="w-5 h-5 text-[#1C6EFF]" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-[#172DA1] tracking-tight mb-2">
                      ${card.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-sm text-[#7A87B2]">{card.subtext}</p>
                  </div>
                );
              })}
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-12 gap-6 items-stretch flex-1">
              {/* LEFT COLUMN */}
              <div className="col-span-8 flex flex-col gap-6 h-full">
                {/* Smart Assistant Card */}
                <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EDF1FF] flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-[#1C6EFF]" />
                    </div>
                    <p className="text-sm font-bold text-[#172DA1]">Smart Assistant</p>
                  </div>
                  <h2 className="text-xl font-semibold text-[#172DA1] mb-2">Good afternoon, Sarah.</h2>
                  <p className="text-sm text-[#5D688C] mb-4">
                    I noticed a <span className="font-semibold text-[#1C6EFF]">$340.00</span> dental charge from yesterday.
                    Would you like me to file this claim against your Health FSA?
                  </p>
                  <div className="flex items-center gap-3">
                    <button className="bg-[#172DA1] hover:bg-[#1C6EFF] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      Yes, File It
                    </button>
                    <button className="bg-white border border-[#E1E8FF] hover:bg-[#F5F7FF] text-[#172DA1] px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      Show Details
                    </button>
                    <button className="text-sm text-[#7A87B2] hover:text-[#172DA1] transition-colors">
                      Not now
                    </button>
                  </div>
                </div>

                {/* Transaction Volume */}
                <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF] flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#172DA1]">
                        <BarChart3 className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-lg font-bold text-[#172DA1]">Transaction Volume</span>
                    </div>
                    <span className="px-3 py-1.5 bg-[#F5F7FF] rounded-full text-xs text-[#5D688C] font-medium">Last 30 Days</span>
                  </div>
                  <div className="flex items-end gap-3 flex-1 min-h-[200px]">
                    {chartData.map((h, i) => (
                      <div key={chartLabels[i]} className="flex-1 flex flex-col items-center gap-2 h-full">
                        <div className="w-full flex-1 bg-[#EDF1FF] rounded-t-md flex items-end min-h-[160px]">
                          <div 
                            style={{height: `${h}%`}} 
                            className="w-full bg-gradient-to-t from-[#C8DCFF] to-[#E1E8FF] rounded-t-md transition-all"
                          ></div>
                        </div>
                        <span className="text-xs text-[#7A87B2]">{chartLabels[i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="col-span-4 flex flex-col gap-6 h-full">
                {/* Recent Activity */}
                <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF] flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xs font-bold text-[#172DA1] uppercase tracking-wider">Recent Activity</h3>
                    <button className="text-xs font-bold text-[#1C6EFF]">View All</button>
                  </div>
                  <div className="space-y-4">
                    {transactions.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#EDF1FF] flex items-center justify-center">
                            <tx.icon className="w-5 h-5 text-[#1C6EFF]" />
                          </div>
                          <div>
                            <p className="font-semibold text-[#172DA1] text-sm">{tx.merchant}</p>
                            <p className="text-xs text-[#7A87B2]">{tx.time}</p>
                          </div>
                        </div>
                        <span className={`font-bold ${tx.amount > 0 ? 'text-[#00C48C]' : 'text-[#172DA1]'}`}>
                          {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Priority Actions */}
                <div className="bg-white p-6 rounded-2xl border border-[#E1E8FF]">
                  <h3 className="text-xs font-bold text-[#172DA1] uppercase tracking-wider mb-4">Priority Actions</h3>
                  <div className="space-y-3">
                    {todos.map((todo) => {
                      const Icon = todo.icon;
                      return (
                        <div key={todo.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-[#EDF1FF] flex items-center justify-center">
                              <Icon className="w-4 h-4 text-[#1C6EFF]" />
                            </div>
                            <p className="text-sm font-semibold text-[#172DA1]">{todo.title}</p>
                          </div>
                          <button className="text-xs font-bold text-[#1C6EFF] hover:text-[#172DA1] flex items-center gap-1">
                            {todo.action} <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Life Event Card */}
                <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-[#C8102E] mb-3">
                    <Baby className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Life Event Detected</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#172DA1] mb-2">Planning for a baby?</h3>
                  <p className="text-sm text-[#5D688C] mb-4">
                    Based on recent activity, here's how your FSA covers prenatal care, delivery costs, and postnatal supplies.
                  </p>
                  <button className="flex items-center gap-2 bg-[#172DA1] hover:bg-[#1C6EFF] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                    Explore Coverage
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </WexDashboardShellV2>
  );
};

export default HeroDashboardHomepageMock;
