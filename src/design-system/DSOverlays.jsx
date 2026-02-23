import React, { useState } from 'react';
import { X, AlertTriangle, Check, Info, HelpCircle, ChevronRight, CreditCard, Trash2, Settings, User, LogOut, Bell, Shield, FileText, MoreHorizontal, Copy, Edit, Download, ExternalLink } from 'lucide-react';

const DSOverlays = () => {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#C8102E]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Overlay Components
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        Modals, dialogs, tooltips, popovers, and menus. These patterns interrupt or augment the user's flow — use with purpose.
      </p>

      <div className="space-y-16">
        {/* Modals */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Modal / Dialog
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Basic Modal */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Basic Confirmation Modal</p>
              <div className="bg-[#0A0612]/80 rounded-2xl p-8 relative overflow-hidden min-h-[350px] flex items-center justify-center">
                <div className="absolute inset-0 backdrop-blur-sm"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl border border-[#E1E8FF] max-w-md w-full p-0 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#FFF0F2] flex items-center justify-center">
                        <Trash2 className="w-6 h-6 text-[#C8102E]" />
                      </div>
                      <button className="p-2 hover:bg-[#F5F7FF] rounded-lg transition-colors">
                        <X className="w-5 h-5 text-[#7A87B2]" />
                      </button>
                    </div>
                    <h3 className="text-xl font-bold text-[#172DA1] mb-2">Delete Card?</h3>
                    <p className="text-[#5D688C] mb-6">
                      This will permanently remove the card ending in •••• 4242. This action cannot be undone.
                    </p>
                  </div>
                  <div className="flex gap-3 p-6 pt-0">
                    <button className="flex-1 py-3 bg-[#EDF1FF] text-[#172DA1] font-bold rounded-xl hover:bg-[#D2DDFF] transition-colors">
                      Cancel
                    </button>
                    <button className="flex-1 py-3 bg-[#C8102E] text-white font-bold rounded-xl hover:bg-[#A00D25] transition-colors shadow-lg shadow-[#C8102E]/20">
                      Delete Card
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Success Modal */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Success / Completion Modal</p>
              <div className="bg-[#0A0612]/80 rounded-2xl p-8 relative overflow-hidden min-h-[350px] flex items-center justify-center">
                <div className="absolute inset-0 backdrop-blur-sm"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl border border-[#E1E8FF] max-w-md w-full p-8 text-center overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00C48C] to-[#00A77B]"></div>
                  <div className="w-16 h-16 rounded-full bg-[#00C48C] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#00C48C]/30">
                    <Check className="w-8 h-8 text-white" strokeWidth={3} />
                  </div>
                  <h3 className="text-xl font-bold text-[#172DA1] mb-2">Payment Successful!</h3>
                  <p className="text-[#5D688C] mb-2">Your claim has been submitted successfully.</p>
                  <p className="text-3xl font-bold text-[#172DA1] mb-6">$245.00</p>
                  <button className="w-full py-3 bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Form Modal */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Form Modal (Medium)</p>
              <div className="bg-[#0A0612]/80 rounded-2xl p-6 relative overflow-hidden min-h-[450px] flex items-center justify-center">
                <div className="absolute inset-0 backdrop-blur-sm"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl border border-[#E1E8FF] max-w-lg w-full overflow-hidden">
                  <div className="flex items-center justify-between p-6 border-b border-[#E1E8FF]">
                    <h3 className="text-lg font-bold text-[#172DA1]">Add New Dependent</h3>
                    <button className="p-2 hover:bg-[#F5F7FF] rounded-lg transition-colors">
                      <X className="w-5 h-5 text-[#7A87B2]" />
                    </button>
                  </div>
                  <div className="p-6 space-y-4 max-h-[300px] overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#172DA1]">First Name</label>
                        <input type="text" placeholder="First name" className="w-full px-4 py-2.5 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#172DA1]">Last Name</label>
                        <input type="text" placeholder="Last name" className="w-full px-4 py-2.5 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] text-sm" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#172DA1]">Relationship</label>
                      <select className="w-full px-4 py-2.5 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] text-sm appearance-none">
                        <option>Spouse</option>
                        <option>Child</option>
                        <option>Domestic Partner</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#172DA1]">Date of Birth</label>
                      <input type="date" className="w-full px-4 py-2.5 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] text-sm" />
                    </div>
                  </div>
                  <div className="flex gap-3 p-6 border-t border-[#E1E8FF] bg-[#F9FBFF]">
                    <button className="flex-1 py-2.5 text-[#5D688C] font-medium hover:text-[#172DA1] hover:bg-[#EDF1FF] rounded-xl transition-colors">
                      Cancel
                    </button>
                    <button className="flex-1 py-2.5 bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
                      Add Dependent
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Warning Modal */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Warning / Alert Modal</p>
              <div className="bg-[#0A0612]/80 rounded-2xl p-6 relative overflow-hidden min-h-[450px] flex items-center justify-center">
                <div className="absolute inset-0 backdrop-blur-sm"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl border border-[#E1E8FF] max-w-md w-full overflow-hidden">
                  <div className="bg-gradient-to-r from-[#FFBC00]/20 to-[#FFE100]/10 p-6 border-b border-[#FFBC00]/20">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#FFBC00]/20 flex items-center justify-center shrink-0">
                        <AlertTriangle className="w-6 h-6 text-[#997200]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#172DA1] mb-1">Session Expiring</h3>
                        <p className="text-sm text-[#5D688C]">Your session will expire in 5 minutes due to inactivity.</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-[#5D688C] mb-6">
                      Any unsaved changes will be lost. Would you like to continue your session?
                    </p>
                    <div className="flex gap-3">
                      <button className="flex-1 py-3 bg-[#EDF1FF] text-[#172DA1] font-bold rounded-xl hover:bg-[#D2DDFF] transition-colors">
                        Log Out
                      </button>
                      <button className="flex-1 py-3 bg-gradient-to-r from-[#FFBC00] to-[#E5A800] text-[#172DA1] font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
                        Stay Logged In
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Drawer / Slide-over */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Drawer / Side Panel
          </h3>
          
          <div className="bg-[#0A0612]/80 rounded-2xl relative overflow-hidden h-[500px]">
            <div className="absolute inset-0 backdrop-blur-sm"></div>
            {/* Background Content Placeholder */}
            <div className="absolute inset-0 p-8 opacity-30">
              <div className="h-8 w-48 bg-white/20 rounded-lg mb-4"></div>
              <div className="grid grid-cols-3 gap-4">
                <div className="h-32 bg-white/10 rounded-xl"></div>
                <div className="h-32 bg-white/10 rounded-xl"></div>
                <div className="h-32 bg-white/10 rounded-xl"></div>
              </div>
            </div>
            {/* Drawer */}
            <div className="absolute right-0 top-0 bottom-0 w-96 bg-white shadow-2xl border-l border-[#E1E8FF] flex flex-col">
              <div className="flex items-center justify-between p-6 border-b border-[#E1E8FF]">
                <h3 className="text-lg font-bold text-[#172DA1]">Transaction Details</h3>
                <button className="p-2 hover:bg-[#F5F7FF] rounded-lg transition-colors">
                  <X className="w-5 h-5 text-[#7A87B2]" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="text-center pb-6 border-b border-[#E1E8FF]">
                  <div className="w-16 h-16 rounded-2xl bg-[#EDF1FF] flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-8 h-8 text-[#1C6EFF]" />
                  </div>
                  <p className="text-3xl font-bold text-[#172DA1]">-$125.00</p>
                  <p className="text-sm text-[#5D688C]">CVS Pharmacy</p>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#7A87B2]">Date</span>
                    <span className="text-sm font-medium text-[#172DA1]">Feb 3, 2026</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#7A87B2]">Account</span>
                    <span className="text-sm font-medium text-[#172DA1]">HSA •••• 4242</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#7A87B2]">Category</span>
                    <span className="text-sm font-medium text-[#172DA1]">Pharmacy</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#7A87B2]">Status</span>
                    <span className="px-2 py-1 bg-[#00C48C]/10 text-[#00C48C] text-xs font-bold rounded-full">Approved</span>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-[#E1E8FF] bg-[#F9FBFF]">
                <button className="w-full py-3 bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
                  Upload Receipt
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Tooltips */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Tooltips
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Dark Tooltip Top */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Top (Dark)</p>
              <div className="relative">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-2 bg-[#172DA1] text-white text-sm rounded-lg shadow-lg whitespace-nowrap">
                  Eligible expense
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#172DA1]"></div>
                </div>
                <button className="p-3 bg-[#EDF1FF] rounded-xl hover:bg-[#D2DDFF] transition-colors">
                  <HelpCircle className="w-5 h-5 text-[#1C6EFF]" />
                </button>
              </div>
            </div>

            {/* Light Tooltip Right */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Right (Light)</p>
              <div className="relative">
                <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-white text-[#172DA1] text-sm rounded-lg shadow-lg border border-[#E1E8FF] whitespace-nowrap">
                  View balance
                  <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-white"></div>
                </div>
                <button className="p-3 bg-[#EDF1FF] rounded-xl hover:bg-[#D2DDFF] transition-colors">
                  <Info className="w-5 h-5 text-[#1C6EFF]" />
                </button>
              </div>
            </div>

            {/* Info Tooltip Bottom */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Bottom (Info)</p>
              <div className="relative">
                <button className="p-3 bg-[#EDF1FF] rounded-xl hover:bg-[#D2DDFF] transition-colors">
                  <Shield className="w-5 h-5 text-[#1C6EFF]" />
                </button>
                <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 px-3 py-2 bg-[#1C6EFF] text-white text-sm rounded-lg shadow-lg whitespace-nowrap">
                  256-bit encrypted
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-[#1C6EFF]"></div>
                </div>
              </div>
            </div>

            {/* Rich Tooltip */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Rich Content</p>
              <div className="relative">
                <button className="p-3 bg-[#EDF1FF] rounded-xl hover:bg-[#D2DDFF] transition-colors">
                  <Bell className="w-5 h-5 text-[#1C6EFF]" />
                </button>
                <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 p-4 bg-white text-[#172DA1] rounded-xl shadow-xl border border-[#E1E8FF] w-64">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-8 border-transparent border-b-white"></div>
                  <p className="font-bold mb-2">Notification Settings</p>
                  <p className="text-sm text-[#5D688C]">Configure how and when you receive alerts for account activity.</p>
                  <button className="mt-3 text-sm text-[#1C6EFF] font-medium hover:underline">Learn more →</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dropdown Menus */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Dropdown Menus
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Simple Menu */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Action Menu</p>
              <div className="relative inline-block">
                <button className="p-2 bg-[#EDF1FF] rounded-lg hover:bg-[#D2DDFF] transition-colors">
                  <MoreHorizontal className="w-5 h-5 text-[#172DA1]" />
                </button>
                <div className="absolute top-full mt-2 left-0 bg-white rounded-xl shadow-xl border border-[#E1E8FF] py-2 min-w-[180px] z-10">
                  <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center gap-3 transition-colors">
                    <Edit className="w-4 h-4 text-[#7A87B2]" /> Edit
                  </button>
                  <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center gap-3 transition-colors">
                    <Copy className="w-4 h-4 text-[#7A87B2]" /> Duplicate
                  </button>
                  <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center gap-3 transition-colors">
                    <Download className="w-4 h-4 text-[#7A87B2]" /> Download
                  </button>
                  <div className="my-2 border-t border-[#E1E8FF]"></div>
                  <button className="w-full px-4 py-2.5 text-left text-sm text-[#C8102E] hover:bg-[#FFF0F2] flex items-center gap-3 transition-colors">
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </div>
            </div>

            {/* Profile Menu */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Profile Menu</p>
              <div className="relative inline-block">
                <button className="flex items-center gap-3 p-2 pr-4 bg-[#EDF1FF] rounded-xl hover:bg-[#D2DDFF] transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1]"></div>
                  <span className="text-sm font-medium text-[#172DA1]">Sarah J.</span>
                </button>
                <div className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-xl border border-[#E1E8FF] py-2 min-w-[220px] z-10">
                  <div className="px-4 py-3 border-b border-[#E1E8FF]">
                    <p className="font-medium text-[#172DA1]">Sarah Johnson</p>
                    <p className="text-sm text-[#7A87B2]">sarah@company.com</p>
                  </div>
                  <div className="py-2">
                    <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center gap-3 transition-colors">
                      <User className="w-4 h-4 text-[#7A87B2]" /> My Profile
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center gap-3 transition-colors">
                      <Settings className="w-4 h-4 text-[#7A87B2]" /> Settings
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center gap-3 transition-colors">
                      <FileText className="w-4 h-4 text-[#7A87B2]" /> Documents
                    </button>
                  </div>
                  <div className="border-t border-[#E1E8FF] pt-2">
                    <button className="w-full px-4 py-2.5 text-left text-sm text-[#C8102E] hover:bg-[#FFF0F2] flex items-center gap-3 transition-colors">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu with Icons & Shortcuts */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">With Shortcuts</p>
              <div className="bg-white rounded-xl shadow-xl border border-[#E1E8FF] py-2 min-w-[220px]">
                <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center justify-between transition-colors">
                  <span className="flex items-center gap-3">
                    <Copy className="w-4 h-4 text-[#7A87B2]" /> Copy
                  </span>
                  <span className="text-xs text-[#B1C0EE]">⌘C</span>
                </button>
                <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center justify-between transition-colors">
                  <span className="flex items-center gap-3">
                    <Edit className="w-4 h-4 text-[#7A87B2]" /> Edit
                  </span>
                  <span className="text-xs text-[#B1C0EE]">⌘E</span>
                </button>
                <div className="my-2 border-t border-[#E1E8FF]"></div>
                <button className="w-full px-4 py-2.5 text-left text-sm text-[#172DA1] hover:bg-[#F5F7FF] flex items-center justify-between transition-colors">
                  <span className="flex items-center gap-3">
                    <ExternalLink className="w-4 h-4 text-[#7A87B2]" /> Open in new tab
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Popover */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Popovers
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Account Popover */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Account Summary Popover</p>
              <div className="flex items-start gap-4">
                <button className="px-4 py-2 bg-[#EDF1FF] text-[#172DA1] font-medium rounded-xl hover:bg-[#D2DDFF] transition-colors">
                  View Account
                </button>
                <div className="bg-white rounded-2xl shadow-xl border border-[#E1E8FF] p-6 max-w-xs">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] flex items-center justify-center text-white font-bold">
                      HSA
                    </div>
                    <div>
                      <p className="font-bold text-[#172DA1]">Health Savings</p>
                      <p className="text-sm text-[#7A87B2]">•••• 4242</p>
                    </div>
                  </div>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-[#7A87B2]">Available</span>
                      <span className="text-sm font-bold text-[#172DA1]">$3,250.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-[#7A87B2]">Pending</span>
                      <span className="text-sm font-medium text-[#FFBC00]">$125.00</span>
                    </div>
                  </div>
                  <button className="w-full py-2 text-sm text-[#1C6EFF] font-medium hover:bg-[#EDF1FF] rounded-lg transition-colors">
                    View all transactions →
                  </button>
                </div>
              </div>
            </div>

            {/* Confirmation Popover */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Inline Confirmation</p>
              <div className="flex items-start gap-4">
                <button className="px-4 py-2 bg-[#C8102E]/10 text-[#C8102E] font-medium rounded-xl hover:bg-[#C8102E]/20 transition-colors">
                  Remove
                </button>
                <div className="bg-white rounded-xl shadow-xl border border-[#C8102E]/20 p-4 max-w-xs">
                  <p className="font-medium text-[#172DA1] mb-2">Remove this item?</p>
                  <p className="text-sm text-[#5D688C] mb-4">This will remove the card from your account.</p>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 text-sm text-[#5D688C] hover:bg-[#F5F7FF] rounded-lg transition-colors">Cancel</button>
                    <button className="flex-1 py-2 text-sm bg-[#C8102E] text-white font-medium rounded-lg hover:bg-[#A00D25] transition-colors">Remove</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <div className="p-6 bg-[#EDF1FF]/50 rounded-2xl border border-[#E1E8FF]/80">
          <h4 className="font-bold text-[#172DA1] mb-4">Overlay Design Guidelines</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#5D688C]">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Modal max-width: sm (400px), md (500px), lg (600px), xl (800px)</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Always include visible close button (X) in modals</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Backdrop: rgba(10, 6, 18, 0.8) with blur</li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Tooltips: Dark for actions, Light for information</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Dropdown shadow: shadow-xl with border-[#E1E8FF]</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Use danger color (#C8102E) for destructive actions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DSOverlays;
