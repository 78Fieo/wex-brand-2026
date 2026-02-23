import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, MoreHorizontal, Check, X, Clock, AlertCircle, Download, Filter, Search, FileText, Inbox, PlusCircle, CreditCard, TrendingUp, Receipt, User } from 'lucide-react';

const DSDataDisplay = () => {
  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#FFBC00]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Data Display Components
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        Tables, lists, skeletons, and empty states. These patterns present data clearly and handle edge cases gracefully.
      </p>

      <div className="space-y-16">
        {/* Data Table */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Data Table
          </h3>
          
          {/* Table Toolbar */}
          <div className="bg-white rounded-t-2xl border border-b-0 border-[#E1E8FF] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#B1C0EE]" />
                <input
                  type="search"
                  placeholder="Search transactions..."
                  className="pl-10 pr-4 py-2 rounded-lg border border-[#E1E8FF] bg-[#F9FBFF] text-sm text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] w-64"
                />
              </div>
              <button className="px-3 py-2 text-sm text-[#5D688C] hover:text-[#172DA1] hover:bg-[#F5F7FF] rounded-lg flex items-center gap-2 transition-colors">
                <Filter className="w-4 h-4" /> Filters
              </button>
            </div>
            <button className="px-4 py-2 text-sm text-[#172DA1] bg-[#EDF1FF] hover:bg-[#D2DDFF] rounded-lg flex items-center gap-2 font-medium transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-b-2xl border border-[#E1E8FF] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F9FBFF] border-b border-[#E1E8FF]">
                    <th className="px-6 py-4 text-left">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <div className="w-5 h-5 rounded-md border-2 border-[#B1C0EE] hover:border-[#1C6EFF]/50 transition-colors"></div>
                      </label>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button className="flex items-center gap-2 text-xs font-bold text-[#7A87B2] uppercase tracking-wider hover:text-[#172DA1] transition-colors">
                        Date <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button className="flex items-center gap-2 text-xs font-bold text-[#172DA1] uppercase tracking-wider">
                        Description <ArrowDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button className="flex items-center gap-2 text-xs font-bold text-[#7A87B2] uppercase tracking-wider hover:text-[#172DA1] transition-colors">
                        Account <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <span className="text-xs font-bold text-[#7A87B2] uppercase tracking-wider">Status</span>
                    </th>
                    <th className="px-6 py-4 text-right">
                      <button className="flex items-center gap-2 text-xs font-bold text-[#7A87B2] uppercase tracking-wider hover:text-[#172DA1] transition-colors ml-auto">
                        Amount <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F7FF]">
                  {/* Row 1 - Selected */}
                  <tr className="bg-[#EDF1FF]/50 hover:bg-[#EDF1FF] transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-5 h-5 rounded-md border-2 border-[#1C6EFF] bg-[#1C6EFF] flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#5D688C]">Feb 3, 2026</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FFF0F2] flex items-center justify-center">
                          <Receipt className="w-5 h-5 text-[#C8102E]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#172DA1]">CVS Pharmacy</p>
                          <p className="text-xs text-[#7A87B2]">Prescription Medication</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#5D688C]">HSA •••• 4242</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-[#00C48C]/10 text-[#00C48C] text-xs font-bold rounded-full">Approved</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-[#172DA1]">-$45.00</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-white rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-[#7A87B2]" />
                      </button>
                    </td>
                  </tr>

                  {/* Row 2 - Normal */}
                  <tr className="hover:bg-[#F9FBFF] transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-5 h-5 rounded-md border-2 border-[#B1C0EE] hover:border-[#1C6EFF]/50 cursor-pointer transition-colors"></div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#5D688C]">Feb 2, 2026</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#EDF1FF] flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-[#1C6EFF]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#172DA1]">Dr. Sarah Miller</p>
                          <p className="text-xs text-[#7A87B2]">Office Visit Copay</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#5D688C]">FSA •••• 1234</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-[#00C48C]/10 text-[#00C48C] text-xs font-bold rounded-full">Approved</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-[#172DA1]">-$25.00</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-[#EDF1FF] rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-[#7A87B2]" />
                      </button>
                    </td>
                  </tr>

                  {/* Row 3 - Pending */}
                  <tr className="hover:bg-[#F9FBFF] transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-5 h-5 rounded-md border-2 border-[#B1C0EE] hover:border-[#1C6EFF]/50 cursor-pointer transition-colors"></div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#5D688C]">Feb 1, 2026</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FFBC00]/10 flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-[#997200]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#172DA1]">Quest Diagnostics</p>
                          <p className="text-xs text-[#7A87B2]">Lab Work</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#5D688C]">HSA •••• 4242</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-[#FFBC00]/10 text-[#997200] text-xs font-bold rounded-full flex items-center gap-1 w-fit">
                        <Clock className="w-3 h-3" /> Pending
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-[#172DA1]">-$150.00</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-[#EDF1FF] rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-[#7A87B2]" />
                      </button>
                    </td>
                  </tr>

                  {/* Row 4 - Denied */}
                  <tr className="hover:bg-[#F9FBFF] transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-5 h-5 rounded-md border-2 border-[#B1C0EE] hover:border-[#1C6EFF]/50 cursor-pointer transition-colors"></div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#5D688C]">Jan 30, 2026</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#EDF1FF] flex items-center justify-center">
                          <FileText className="w-5 h-5 text-[#1C6EFF]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#172DA1]">Amazon.com</p>
                          <p className="text-xs text-[#7A87B2]">Over-the-counter items</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#5D688C]">FSA •••• 1234</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-[#C8102E]/10 text-[#C8102E] text-xs font-bold rounded-full flex items-center gap-1 w-fit">
                        <X className="w-3 h-3" /> Denied
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-[#B1C0EE] line-through">-$32.50</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-[#EDF1FF] rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-[#7A87B2]" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Table Footer / Pagination */}
            <div className="px-6 py-4 border-t border-[#E1E8FF] bg-[#F9FBFF] flex items-center justify-between">
              <p className="text-sm text-[#7A87B2]">
                Showing <span className="font-medium text-[#172DA1]">1-4</span> of <span className="font-medium text-[#172DA1]">24</span> results
              </p>
              <div className="flex items-center gap-2">
                <button className="p-2 text-[#B1C0EE] hover:text-[#172DA1] hover:bg-[#EDF1FF] rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="w-9 h-9 text-sm font-medium bg-[#172DA1] text-white rounded-lg">1</button>
                <button className="w-9 h-9 text-sm font-medium text-[#5D688C] hover:bg-[#EDF1FF] rounded-lg transition-colors">2</button>
                <button className="w-9 h-9 text-sm font-medium text-[#5D688C] hover:bg-[#EDF1FF] rounded-lg transition-colors">3</button>
                <span className="px-2 text-[#7A87B2]">...</span>
                <button className="w-9 h-9 text-sm font-medium text-[#5D688C] hover:bg-[#EDF1FF] rounded-lg transition-colors">6</button>
                <button className="p-2 text-[#5D688C] hover:text-[#172DA1] hover:bg-[#EDF1FF] rounded-lg transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Skeleton / Loading States */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Skeleton / Loading States
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card Skeleton */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Card Loading</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 shadow-sm">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#EDF1FF] animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-[#EDF1FF] rounded-lg w-3/4 animate-pulse"></div>
                    <div className="h-3 bg-[#F5F7FF] rounded-lg w-1/2 animate-pulse"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-3 bg-[#EDF1FF] rounded-lg w-full animate-pulse"></div>
                  <div className="h-3 bg-[#EDF1FF] rounded-lg w-5/6 animate-pulse"></div>
                  <div className="h-3 bg-[#F5F7FF] rounded-lg w-4/6 animate-pulse"></div>
                </div>
                <div className="flex gap-3 mt-6">
                  <div className="h-10 bg-[#EDF1FF] rounded-xl flex-1 animate-pulse"></div>
                  <div className="h-10 bg-[#F5F7FF] rounded-xl w-24 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Table Skeleton */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Table Row Loading</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden shadow-sm">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="px-6 py-4 flex items-center gap-4 border-b border-[#F5F7FF] last:border-0">
                    <div className="w-10 h-10 rounded-xl bg-[#EDF1FF] animate-pulse"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-[#EDF1FF] rounded-lg w-1/3 animate-pulse"></div>
                      <div className="h-3 bg-[#F5F7FF] rounded-lg w-1/4 animate-pulse"></div>
                    </div>
                    <div className="h-6 bg-[#EDF1FF] rounded-full w-20 animate-pulse"></div>
                    <div className="h-4 bg-[#EDF1FF] rounded-lg w-16 animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Skeleton */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Stat Card Loading</p>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-[#E1E8FF] p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-3 bg-[#F5F7FF] rounded-lg w-20 animate-pulse"></div>
                      <div className="w-8 h-8 rounded-lg bg-[#EDF1FF] animate-pulse"></div>
                    </div>
                    <div className="h-8 bg-[#EDF1FF] rounded-lg w-2/3 animate-pulse mb-3"></div>
                    <div className="h-3 bg-[#F5F7FF] rounded-lg w-1/2 animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Skeleton */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Profile Loading</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#EDF1FF] animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-5 bg-[#EDF1FF] rounded-lg w-1/2 animate-pulse"></div>
                    <div className="h-3 bg-[#F5F7FF] rounded-lg w-1/3 animate-pulse"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <div className="h-3 bg-[#F5F7FF] rounded-lg w-20 animate-pulse"></div>
                    <div className="h-3 bg-[#EDF1FF] rounded-lg w-32 animate-pulse"></div>
                  </div>
                  <div className="flex justify-between">
                    <div className="h-3 bg-[#F5F7FF] rounded-lg w-16 animate-pulse"></div>
                    <div className="h-3 bg-[#EDF1FF] rounded-lg w-28 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shimmer Animation Note */}
          <div className="mt-6 p-4 bg-[#EDF1FF]/50 rounded-xl border border-[#E1E8FF]/80">
            <p className="text-sm text-[#5D688C]">
              <strong className="text-[#172DA1]">Animation:</strong> Use <code className="px-1.5 py-0.5 bg-white rounded text-xs font-mono">animate-pulse</code> for skeleton shimmer effect. Background colors: <code className="px-1.5 py-0.5 bg-white rounded text-xs font-mono">#EDF1FF</code> (primary) and <code className="px-1.5 py-0.5 bg-white rounded text-xs font-mono">#F5F7FF</code> (secondary).
            </p>
          </div>
        </section>

        {/* Empty States */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Empty States
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* No Data - Primary */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-12 text-center shadow-sm">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#EDF1FF] to-[#D2DDFF] flex items-center justify-center mx-auto mb-6">
                <Inbox className="w-10 h-10 text-[#1C6EFF]" />
              </div>
              <h4 className="text-xl font-bold text-[#172DA1] mb-2">No transactions yet</h4>
              <p className="text-[#5D688C] mb-6 max-w-sm mx-auto">
                Your transaction history will appear here once you start using your benefits card.
              </p>
              <button className="px-6 py-3 bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
                Make Your First Purchase
              </button>
            </div>

            {/* No Search Results */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-12 text-center shadow-sm">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F5F7FF] to-[#EDF1FF] flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-[#7A87B2]" />
              </div>
              <h4 className="text-xl font-bold text-[#172DA1] mb-2">No results found</h4>
              <p className="text-[#5D688C] mb-6 max-w-sm mx-auto">
                We couldn't find any transactions matching "prescription refill". Try adjusting your search.
              </p>
              <button className="px-6 py-3 text-[#1C6EFF] font-medium hover:bg-[#EDF1FF] rounded-xl transition-colors">
                Clear Search
              </button>
            </div>

            {/* Error State */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-12 text-center shadow-sm">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFF0F2] to-[#FFE0E5] flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-[#C8102E]" />
              </div>
              <h4 className="text-xl font-bold text-[#172DA1] mb-2">Unable to load data</h4>
              <p className="text-[#5D688C] mb-6 max-w-sm mx-auto">
                We're having trouble connecting to our servers. Please check your connection and try again.
              </p>
              <button className="px-6 py-3 bg-[#EDF1FF] text-[#172DA1] font-bold rounded-xl hover:bg-[#D2DDFF] transition-colors">
                Try Again
              </button>
            </div>

            {/* First Time / Onboarding */}
            <div className="bg-gradient-to-br from-[#25146F] to-[#172DA1] rounded-2xl p-12 text-center text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1C6EFF]/20 rounded-full blur-[80px] pointer-events-none"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 border border-white/20">
                  <PlusCircle className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">Add your first card</h4>
                <p className="text-white/70 mb-6 max-w-sm mx-auto">
                  Link your benefits card to start tracking expenses and managing your health spending.
                </p>
                <button className="px-6 py-3 bg-white text-[#172DA1] font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Add Card
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Avatar Component */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Avatar
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sizes */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Sizes</p>
              <div className="flex items-end gap-4">
                {/* XS */}
                <div className="text-center">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[1px] mb-2">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img src="https://i.pravatar.cc/150?img=1" alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">XS</span>
                </div>
                {/* SM */}
                <div className="text-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[1px] mb-2">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img src="https://i.pravatar.cc/150?img=2" alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">SM</span>
                </div>
                {/* MD */}
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[2px] mb-2">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img src="https://i.pravatar.cc/150?img=3" alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">MD</span>
                </div>
                {/* LG */}
                <div className="text-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[2px] mb-2">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img src="https://i.pravatar.cc/150?img=4" alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">LG</span>
                </div>
                {/* XL */}
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[2px] mb-2">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img src="https://i.pravatar.cc/150?img=5" alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">XL</span>
                </div>
              </div>
            </div>

            {/* Variants */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Variants</p>
              <div className="flex items-center gap-6">
                {/* With Image */}
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[2px] mb-2">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img src="https://i.pravatar.cc/150?img=10" alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">Image</span>
                </div>
                {/* Initials */}
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C8102E] to-[#FF032B] flex items-center justify-center text-white font-bold mb-2">
                    SJ
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">Initials</span>
                </div>
                {/* Icon Fallback */}
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-[#EDF1FF] flex items-center justify-center mb-2">
                    <User className="w-6 h-6 text-[#7A87B2]" />
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">Fallback</span>
                </div>
                {/* With Status */}
                <div className="text-center">
                  <div className="relative w-12 h-12 mb-2">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] p-[2px]">
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <img src="https://i.pravatar.cc/150?img=12" alt="" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#00C48C] rounded-full border-2 border-white"></div>
                  </div>
                  <span className="text-[10px] text-[#7A87B2]">Online</span>
                </div>
              </div>
            </div>

            {/* Avatar Group */}
            <div className="space-y-4 col-span-full">
              <p className="text-sm font-medium text-[#172DA1]">Avatar Group (Stacked)</p>
              <div className="flex items-center">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm hover:scale-110 hover:z-10 transition-transform cursor-pointer">
                      <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#EDF1FF] flex items-center justify-center text-xs font-bold text-[#172DA1] shadow-sm">
                    +12
                  </div>
                </div>
                <span className="ml-4 text-sm text-[#5D688C]">17 team members</span>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <div className="p-6 bg-[#EDF1FF]/50 rounded-2xl border border-[#E1E8FF]/80">
          <h4 className="font-bold text-[#172DA1] mb-4">Data Display Guidelines</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#5D688C]">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Table rows: 56px height minimum for comfortable interaction</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Sort indicators: Use arrows to show sort direction</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Skeletons match the exact shape of the content they replace</li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Empty states always include a clear action</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Avatar border: 2px gradient for profile emphasis</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Status badges use semantic colors consistently</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DSDataDisplay;
