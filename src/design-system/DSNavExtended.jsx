import React, { useState } from 'react';
import { 
  Home, CreditCard, Receipt, FileText, Settings, HelpCircle, LogOut, ChevronRight, ChevronDown,
  LayoutDashboard, Users, PieChart, Bell, Wallet, Target, Building, Shield, Clock, Check,
  Menu, X, Search, ArrowRight, ChevronLeft, MoreHorizontal
} from 'lucide-react';

const DSNavExtended = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [expandedItem, setExpandedItem] = useState('accounts');
  const [activeStep, setActiveStep] = useState(2);

  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#C8102E]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Extended Navigation
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        Sidebar navigation, breadcrumbs, tabs with advanced features, and stepper patterns for complex flows.
      </p>

      <div className="space-y-16">
        {/* Sidebar Navigation */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Sidebar Navigation
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Expanded Sidebar */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Expanded State</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] shadow-lg overflow-hidden w-64">
                {/* Sidebar Header */}
                <div className="p-4 border-b border-[#E1E8FF]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#FF032B] flex items-center justify-center">
                      <span className="text-white font-bold text-sm">W</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#172DA1] text-sm">WEX Benefits</p>
                      <p className="text-xs text-[#7A87B2]">Acme Corporation</p>
                    </div>
                  </div>
                </div>

                {/* Navigation Items */}
                <nav className="p-3 space-y-1">
                  {/* Active Item */}
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-[#EDF1FF] text-[#172DA1] rounded-xl font-medium transition-colors">
                    <LayoutDashboard className="w-5 h-5 text-[#1C6EFF]" />
                    <span className="text-sm">Dashboard</span>
                  </a>

                  {/* Expandable Section */}
                  <div>
                    <button 
                      onClick={() => setExpandedItem(expandedItem === 'accounts' ? '' : 'accounts')}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-[#5D688C] hover:bg-[#F5F7FF] rounded-xl transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <Wallet className="w-5 h-5" />
                        <span className="text-sm">Accounts</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedItem === 'accounts' ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedItem === 'accounts' && (
                      <div className="ml-8 mt-1 space-y-1 border-l-2 border-[#E1E8FF] pl-3">
                        <a href="#" className="block px-3 py-2 text-sm text-[#1C6EFF] font-medium bg-[#EDF1FF]/50 rounded-lg">HSA</a>
                        <a href="#" className="block px-3 py-2 text-sm text-[#5D688C] hover:text-[#172DA1] hover:bg-[#F5F7FF] rounded-lg transition-colors">FSA</a>
                        <a href="#" className="block px-3 py-2 text-sm text-[#5D688C] hover:text-[#172DA1] hover:bg-[#F5F7FF] rounded-lg transition-colors">Dependent Care</a>
                      </div>
                    )}
                  </div>

                  {/* Regular Items */}
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors">
                    <Receipt className="w-5 h-5" />
                    <span className="text-sm">Claims</span>
                    <span className="ml-auto px-2 py-0.5 bg-[#C8102E] text-white text-xs font-bold rounded-full">3</span>
                  </a>

                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors">
                    <CreditCard className="w-5 h-5" />
                    <span className="text-sm">Cards</span>
                  </a>

                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors">
                    <FileText className="w-5 h-5" />
                    <span className="text-sm">Documents</span>
                  </a>

                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors">
                    <PieChart className="w-5 h-5" />
                    <span className="text-sm">Reports</span>
                  </a>
                </nav>

                {/* Sidebar Footer */}
                <div className="p-3 border-t border-[#E1E8FF] mt-2">
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors">
                    <Settings className="w-5 h-5" />
                    <span className="text-sm">Settings</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors">
                    <HelpCircle className="w-5 h-5" />
                    <span className="text-sm">Help & Support</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Collapsed Sidebar */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Collapsed State</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] shadow-lg overflow-hidden w-20">
                {/* Collapsed Header */}
                <div className="p-3 border-b border-[#E1E8FF] flex justify-center">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#FF032B] flex items-center justify-center">
                    <span className="text-white font-bold text-sm">W</span>
                  </div>
                </div>

                {/* Collapsed Nav */}
                <nav className="p-2 space-y-1">
                  <a href="#" className="flex items-center justify-center p-3 bg-[#EDF1FF] text-[#1C6EFF] rounded-xl" title="Dashboard">
                    <LayoutDashboard className="w-5 h-5" />
                  </a>
                  <a href="#" className="flex items-center justify-center p-3 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors" title="Accounts">
                    <Wallet className="w-5 h-5" />
                  </a>
                  <a href="#" className="relative flex items-center justify-center p-3 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors" title="Claims">
                    <Receipt className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#C8102E] rounded-full"></span>
                  </a>
                  <a href="#" className="flex items-center justify-center p-3 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors" title="Cards">
                    <CreditCard className="w-5 h-5" />
                  </a>
                  <a href="#" className="flex items-center justify-center p-3 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors" title="Documents">
                    <FileText className="w-5 h-5" />
                  </a>
                </nav>

                {/* Collapsed Footer */}
                <div className="p-2 border-t border-[#E1E8FF]">
                  <a href="#" className="flex items-center justify-center p-3 text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl transition-colors" title="Settings">
                    <Settings className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Dark Sidebar Variant */}
          <div className="mt-8 space-y-4">
            <p className="text-sm font-medium text-[#172DA1]">Dark Variant</p>
            <div className="bg-gradient-to-b from-[#25146F] to-[#1E105A] rounded-2xl shadow-xl overflow-hidden w-64">
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white font-bold text-sm">W</span>
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">WEX Benefits</p>
                    <p className="text-xs text-white/60">Acme Corporation</p>
                  </div>
                </div>
              </div>
              <nav className="p-3 space-y-1">
                <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-white/10 text-white rounded-xl font-medium">
                  <LayoutDashboard className="w-5 h-5 text-[#FFBC00]" />
                  <span className="text-sm">Dashboard</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-white/70 hover:bg-white/5 hover:text-white rounded-xl transition-colors">
                  <Wallet className="w-5 h-5" />
                  <span className="text-sm">Accounts</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-white/70 hover:bg-white/5 hover:text-white rounded-xl transition-colors">
                  <Receipt className="w-5 h-5" />
                  <span className="text-sm">Claims</span>
                  <span className="ml-auto px-2 py-0.5 bg-[#C8102E] text-white text-xs font-bold rounded-full">3</span>
                </a>
              </nav>
            </div>
          </div>
        </section>

        {/* Breadcrumbs */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Breadcrumbs
          </h3>
          
          <div className="space-y-6">
            {/* Default Breadcrumb */}
            <div className="space-y-2">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Default</p>
              <nav className="flex items-center gap-2 text-sm">
                <a href="#" className="text-[#7A87B2] hover:text-[#1C6EFF] transition-colors">Home</a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <a href="#" className="text-[#7A87B2] hover:text-[#1C6EFF] transition-colors">Accounts</a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <a href="#" className="text-[#7A87B2] hover:text-[#1C6EFF] transition-colors">HSA</a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <span className="text-[#172DA1] font-medium">Transaction Details</span>
              </nav>
            </div>

            {/* With Icons */}
            <div className="space-y-2">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">With Icons</p>
              <nav className="flex items-center gap-2 text-sm">
                <a href="#" className="flex items-center gap-1.5 text-[#7A87B2] hover:text-[#1C6EFF] transition-colors">
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <a href="#" className="flex items-center gap-1.5 text-[#7A87B2] hover:text-[#1C6EFF] transition-colors">
                  <Wallet className="w-4 h-4" />
                  <span>Accounts</span>
                </a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <span className="flex items-center gap-1.5 text-[#172DA1] font-medium">
                  <CreditCard className="w-4 h-4" />
                  <span>HSA Details</span>
                </span>
              </nav>
            </div>

            {/* Contained Style */}
            <div className="space-y-2">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Contained</p>
              <nav className="inline-flex items-center bg-[#F5F7FF] rounded-lg p-1">
                <a href="#" className="px-3 py-1.5 text-sm text-[#7A87B2] hover:text-[#172DA1] transition-colors">Home</a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <a href="#" className="px-3 py-1.5 text-sm text-[#7A87B2] hover:text-[#172DA1] transition-colors">Accounts</a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <span className="px-3 py-1.5 text-sm text-[#172DA1] font-medium bg-white rounded-md shadow-sm">HSA</span>
              </nav>
            </div>

            {/* Truncated (for long paths) */}
            <div className="space-y-2">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Truncated</p>
              <nav className="flex items-center gap-2 text-sm">
                <a href="#" className="text-[#7A87B2] hover:text-[#1C6EFF] transition-colors">Home</a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <button className="p-1 text-[#7A87B2] hover:text-[#1C6EFF] hover:bg-[#EDF1FF] rounded transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <a href="#" className="text-[#7A87B2] hover:text-[#1C6EFF] transition-colors">Claims</a>
                <ChevronRight className="w-4 h-4 text-[#B1C0EE]" />
                <span className="text-[#172DA1] font-medium">Claim #12345</span>
              </nav>
            </div>
          </div>
        </section>

        {/* Enhanced Tabs */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Enhanced Tabs
          </h3>
          
          <div className="space-y-8">
            {/* Underline Tabs */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Underline Style</p>
              <div className="border-b border-[#E1E8FF]">
                <nav className="flex gap-8">
                  <button className="pb-3 text-sm font-medium text-[#172DA1] border-b-2 border-[#1C6EFF] -mb-[1px]">
                    Overview
                  </button>
                  <button className="pb-3 text-sm font-medium text-[#5D688C] hover:text-[#172DA1] border-b-2 border-transparent hover:border-[#E1E8FF] -mb-[1px] transition-colors">
                    Transactions
                  </button>
                  <button className="pb-3 text-sm font-medium text-[#5D688C] hover:text-[#172DA1] border-b-2 border-transparent hover:border-[#E1E8FF] -mb-[1px] transition-colors flex items-center gap-2">
                    Claims <span className="px-1.5 py-0.5 bg-[#C8102E] text-white text-xs font-bold rounded-full">3</span>
                  </button>
                  <button className="pb-3 text-sm font-medium text-[#5D688C] hover:text-[#172DA1] border-b-2 border-transparent hover:border-[#E1E8FF] -mb-[1px] transition-colors">
                    Documents
                  </button>
                  <button className="pb-3 text-sm font-medium text-[#B1C0EE] cursor-not-allowed -mb-[1px]" disabled>
                    Investments
                  </button>
                </nav>
              </div>
            </div>

            {/* Pill/Segment Tabs */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Pill / Segment Style</p>
              <div className="inline-flex bg-[#EDF1FF] p-1.5 rounded-xl">
                <button className="px-5 py-2.5 text-sm font-medium text-[#172DA1] bg-white rounded-lg shadow-sm">
                  All
                </button>
                <button className="px-5 py-2.5 text-sm font-medium text-[#5D688C] hover:text-[#172DA1] transition-colors">
                  Pending
                </button>
                <button className="px-5 py-2.5 text-sm font-medium text-[#5D688C] hover:text-[#172DA1] transition-colors">
                  Approved
                </button>
                <button className="px-5 py-2.5 text-sm font-medium text-[#5D688C] hover:text-[#172DA1] transition-colors">
                  Denied
                </button>
              </div>
            </div>

            {/* Tabs with Icons */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">With Icons</p>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#172DA1] rounded-xl shadow-md">
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#5D688C] hover:bg-[#EDF1FF] hover:text-[#172DA1] rounded-xl transition-colors">
                  <PieChart className="w-4 h-4" /> Analytics
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#5D688C] hover:bg-[#EDF1FF] hover:text-[#172DA1] rounded-xl transition-colors">
                  <Bell className="w-4 h-4" /> Notifications
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#5D688C] hover:bg-[#EDF1FF] hover:text-[#172DA1] rounded-xl transition-colors">
                  <Settings className="w-4 h-4" /> Settings
                </button>
              </div>
            </div>

            {/* Vertical Tabs */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Vertical Tabs</p>
              <div className="flex gap-6">
                <div className="w-48 space-y-1">
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#172DA1] bg-[#EDF1FF] rounded-xl text-left">
                    <Shield className="w-5 h-5 text-[#1C6EFF]" /> Security
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl text-left transition-colors">
                    <Bell className="w-5 h-5" /> Notifications
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl text-left transition-colors">
                    <Users className="w-5 h-5" /> Team
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#5D688C] hover:bg-[#F5F7FF] hover:text-[#172DA1] rounded-xl text-left transition-colors">
                    <Building className="w-5 h-5" /> Organization
                  </button>
                </div>
                <div className="flex-1 bg-white rounded-2xl border border-[#E1E8FF] p-6">
                  <h4 className="font-bold text-[#172DA1] mb-2">Security Settings</h4>
                  <p className="text-sm text-[#5D688C]">Manage your account security preferences, two-factor authentication, and login history.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stepper / Wizard */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Stepper / Wizard
          </h3>
          
          <div className="space-y-12">
            {/* Horizontal Stepper */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Horizontal Stepper</p>
              <div className="flex items-center justify-between max-w-3xl">
                {[
                  { step: 1, label: 'Account Type', status: 'complete' },
                  { step: 2, label: 'Personal Info', status: 'current' },
                  { step: 3, label: 'Beneficiaries', status: 'upcoming' },
                  { step: 4, label: 'Review', status: 'upcoming' },
                ].map((item, idx, arr) => (
                  <React.Fragment key={item.step}>
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                        item.status === 'complete' 
                          ? 'bg-[#00C48C] text-white' 
                          : item.status === 'current'
                            ? 'bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] text-white shadow-lg shadow-[#1C6EFF]/30'
                            : 'bg-[#EDF1FF] text-[#7A87B2]'
                      }`}>
                        {item.status === 'complete' ? <Check className="w-5 h-5" /> : item.step}
                      </div>
                      <span className={`mt-2 text-sm font-medium ${
                        item.status === 'current' ? 'text-[#172DA1]' : 'text-[#7A87B2]'
                      }`}>{item.label}</span>
                    </div>
                    {idx < arr.length - 1 && (
                      <div className={`flex-1 h-1 mx-4 rounded-full ${
                        item.status === 'complete' ? 'bg-[#00C48C]' : 'bg-[#EDF1FF]'
                      }`}></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Horizontal with Descriptions */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">With Descriptions</p>
              <div className="flex items-start justify-between max-w-4xl">
                {[
                  { step: 1, label: 'Account', desc: 'Choose account type', status: 'complete' },
                  { step: 2, label: 'Details', desc: 'Enter your information', status: 'current' },
                  { step: 3, label: 'Verify', desc: 'Confirm your identity', status: 'upcoming' },
                  { step: 4, label: 'Complete', desc: 'Start using your account', status: 'upcoming' },
                ].map((item, idx, arr) => (
                  <React.Fragment key={item.step}>
                    <div className="flex flex-col items-center text-center max-w-[120px]">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all ${
                        item.status === 'complete' 
                          ? 'bg-[#00C48C] text-white' 
                          : item.status === 'current'
                            ? 'bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] text-white shadow-lg'
                            : 'bg-[#EDF1FF] text-[#7A87B2]'
                      }`}>
                        {item.status === 'complete' ? <Check className="w-6 h-6" /> : item.step}
                      </div>
                      <span className={`mt-3 text-sm font-bold ${
                        item.status === 'current' ? 'text-[#172DA1]' : 'text-[#7A87B2]'
                      }`}>{item.label}</span>
                      <span className="text-xs text-[#7A87B2] mt-1">{item.desc}</span>
                    </div>
                    {idx < arr.length - 1 && (
                      <div className={`flex-1 h-1 mt-6 mx-2 rounded-full ${
                        item.status === 'complete' ? 'bg-[#00C48C]' : 'bg-[#EDF1FF]'
                      }`}></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Vertical Stepper */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Vertical Stepper</p>
              <div className="max-w-md">
                {[
                  { step: 1, label: 'Create account', desc: 'Sign up with email or SSO', status: 'complete', time: 'Completed' },
                  { step: 2, label: 'Link your card', desc: 'Connect your benefits card', status: 'current', time: 'In progress' },
                  { step: 3, label: 'Set up notifications', desc: 'Configure alert preferences', status: 'upcoming', time: '~2 min' },
                  { step: 4, label: 'Add dependents', desc: 'Optional: Add family members', status: 'upcoming', time: '~5 min' },
                ].map((item, idx, arr) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all shrink-0 ${
                        item.status === 'complete' 
                          ? 'bg-[#00C48C] text-white' 
                          : item.status === 'current'
                            ? 'bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] text-white shadow-lg'
                            : 'bg-[#EDF1FF] text-[#7A87B2]'
                      }`}>
                        {item.status === 'complete' ? <Check className="w-5 h-5" /> : item.step}
                      </div>
                      {idx < arr.length - 1 && (
                        <div className={`w-0.5 flex-1 my-2 ${
                          item.status === 'complete' ? 'bg-[#00C48C]' : 'bg-[#EDF1FF]'
                        }`}></div>
                      )}
                    </div>
                    <div className={`pb-8 ${idx === arr.length - 1 ? 'pb-0' : ''}`}>
                      <div className="flex items-center gap-3">
                        <span className={`font-bold ${item.status === 'current' ? 'text-[#172DA1]' : 'text-[#5D688C]'}`}>
                          {item.label}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          item.status === 'complete' ? 'bg-[#00C48C]/10 text-[#00C48C]' :
                          item.status === 'current' ? 'bg-[#1C6EFF]/10 text-[#1C6EFF]' :
                          'bg-[#EDF1FF] text-[#7A87B2]'
                        }`}>{item.time}</span>
                      </div>
                      <p className="text-sm text-[#7A87B2] mt-1">{item.desc}</p>
                      {item.status === 'current' && (
                        <button className="mt-3 px-4 py-2 bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg transition-all">
                          Continue Setup
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Error State in Stepper */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">With Error State</p>
              <div className="flex items-center justify-between max-w-2xl">
                {[
                  { step: 1, label: 'Upload', status: 'complete' },
                  { step: 2, label: 'Verify', status: 'error' },
                  { step: 3, label: 'Submit', status: 'upcoming' },
                ].map((item, idx, arr) => (
                  <React.Fragment key={item.step}>
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        item.status === 'complete' ? 'bg-[#00C48C] text-white' : 
                        item.status === 'error' ? 'bg-[#C8102E] text-white' :
                        'bg-[#EDF1FF] text-[#7A87B2]'
                      }`}>
                        {item.status === 'complete' ? <Check className="w-5 h-5" /> : 
                         item.status === 'error' ? <X className="w-5 h-5" /> : item.step}
                      </div>
                      <span className={`mt-2 text-sm font-medium ${
                        item.status === 'error' ? 'text-[#C8102E]' : 'text-[#7A87B2]'
                      }`}>{item.label}</span>
                    </div>
                    {idx < arr.length - 1 && (
                      <div className={`flex-1 h-1 mx-4 rounded-full ${
                        item.status === 'complete' ? 'bg-[#00C48C]' : 
                        item.status === 'error' ? 'bg-[#C8102E]' : 'bg-[#EDF1FF]'
                      }`}></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <div className="p-6 bg-[#EDF1FF]/50 rounded-2xl border border-[#E1E8FF]/80">
          <h4 className="font-bold text-[#172DA1] mb-4">Navigation Design Guidelines</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#5D688C]">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Sidebar width: 256px expanded, 80px collapsed</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Active nav items: #EDF1FF background with #1C6EFF accent</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Breadcrumbs: Max 4 visible items, truncate middle with ellipsis</li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Stepper: Complete=#00C48C, Current=gradient, Upcoming=#EDF1FF</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Tabs: Use underline for content areas, pills for filters</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Show badge counts sparingly — only when action needed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DSNavExtended;
