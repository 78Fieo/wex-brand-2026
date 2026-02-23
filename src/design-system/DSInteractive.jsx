import React, { useState } from 'react';
import { 
  ChevronDown, ChevronRight, Plus, Minus, HelpCircle, Shield, CreditCard, FileText,
  Check, AlertCircle, Clock, Settings, Bell, Lock, Wallet, Users, Building,
  ArrowRight, ExternalLink, Zap, Star, Heart, Share2, Bookmark, MoreHorizontal
} from 'lucide-react';

const DSInteractive = () => {
  const [openAccordion, setOpenAccordion] = useState('item-1');
  const [openMultiple, setOpenMultiple] = useState(['faq-1']);

  const toggleMultiple = (id) => {
    setOpenMultiple(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#FFBC00]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Interactive Patterns
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        Accordion, collapsible sections, action menus, and interactive card patterns for complex interfaces.
      </p>

      <div className="space-y-16">
        {/* Accordion */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Accordion / Collapsible
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Single Select Accordion */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Single Select (only one open)</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden shadow-sm">
                {[
                  { id: 'item-1', icon: Shield, title: 'Security & Privacy', content: 'Manage your security settings including two-factor authentication, login history, and privacy preferences. We use industry-standard encryption to protect your data.' },
                  { id: 'item-2', icon: Bell, title: 'Notification Preferences', content: 'Control how and when you receive notifications. Set up email alerts, push notifications, and SMS messages for account activity.' },
                  { id: 'item-3', icon: CreditCard, title: 'Payment Methods', content: 'Add, remove, or update your payment methods. View transaction history and manage automatic payments.' },
                ].map((item, idx, arr) => (
                  <div key={item.id} className={idx < arr.length - 1 ? 'border-b border-[#E1E8FF]' : ''}>
                    <button
                      onClick={() => setOpenAccordion(openAccordion === item.id ? '' : item.id)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-[#F9FBFF] transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                          openAccordion === item.id ? 'bg-[#1C6EFF]/10' : 'bg-[#EDF1FF]'
                        }`}>
                          <item.icon className={`w-5 h-5 ${openAccordion === item.id ? 'text-[#1C6EFF]' : 'text-[#7A87B2]'}`} />
                        </div>
                        <span className={`font-medium ${openAccordion === item.id ? 'text-[#172DA1]' : 'text-[#5D688C]'}`}>
                          {item.title}
                        </span>
                      </span>
                      <ChevronDown className={`w-5 h-5 text-[#7A87B2] transition-transform ${
                        openAccordion === item.id ? 'rotate-180' : ''
                      }`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${
                      openAccordion === item.id ? 'max-h-40' : 'max-h-0'
                    }`}>
                      <div className="px-5 pb-5 pl-[4.5rem]">
                        <p className="text-sm text-[#5D688C] leading-relaxed">{item.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Multi Select Accordion (FAQ style) */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Multi Select (FAQ style)</p>
              <div className="space-y-3">
                {[
                  { id: 'faq-1', q: 'What expenses are eligible for HSA?', a: 'Eligible expenses include doctor visits, prescriptions, dental care, vision care, and many over-the-counter medications. Check IRS Publication 502 for a complete list.' },
                  { id: 'faq-2', q: 'Can I use my HSA card at any store?', a: 'Your HSA card works at most pharmacies, medical facilities, and retailers that accept the card network. Some stores may require additional verification for OTC items.' },
                  { id: 'faq-3', q: 'What happens to unused funds?', a: 'Unlike FSA, your HSA funds roll over year to year. There\'s no "use it or lose it" rule. Your balance grows tax-free and stays with you even if you change employers.' },
                ].map((item) => (
                  <div key={item.id} className="bg-white rounded-xl border border-[#E1E8FF] overflow-hidden">
                    <button
                      onClick={() => toggleMultiple(item.id)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-[#F9FBFF] transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className={`w-5 h-5 shrink-0 ${
                          openMultiple.includes(item.id) ? 'text-[#1C6EFF]' : 'text-[#7A87B2]'
                        }`} />
                        <span className={`font-medium text-sm ${
                          openMultiple.includes(item.id) ? 'text-[#172DA1]' : 'text-[#5D688C]'
                        }`}>{item.q}</span>
                      </span>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        openMultiple.includes(item.id) ? 'bg-[#1C6EFF] text-white' : 'bg-[#EDF1FF] text-[#7A87B2]'
                      }`}>
                        {openMultiple.includes(item.id) ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${
                      openMultiple.includes(item.id) ? 'max-h-32' : 'max-h-0'
                    }`}>
                      <div className="px-4 pb-4 pl-12">
                        <p className="text-sm text-[#5D688C] leading-relaxed">{item.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Minimal Accordion */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Minimal Style</p>
              <div className="space-y-2">
                {[
                  { title: 'Account Details', content: 'View and edit your personal information, contact details, and account preferences.' },
                  { title: 'Billing History', content: 'Access your complete billing history, download invoices, and manage payment settings.' },
                  { title: 'Connected Apps', content: 'Manage third-party applications that have access to your account data.' },
                ].map((item, idx) => (
                  <details key={idx} className="group">
                    <summary className="flex items-center justify-between p-3 cursor-pointer list-none hover:bg-[#F5F7FF] rounded-lg transition-colors">
                      <span className="text-sm font-medium text-[#5D688C] group-open:text-[#172DA1]">{item.title}</span>
                      <ChevronRight className="w-4 h-4 text-[#7A87B2] group-open:rotate-90 transition-transform" />
                    </summary>
                    <div className="px-3 pb-3">
                      <p className="text-sm text-[#7A87B2] leading-relaxed">{item.content}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Nested Accordion */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Nested Content</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden">
                <details className="group" open>
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-[#F9FBFF] transition-colors border-b border-[#E1E8FF]">
                    <span className="flex items-center gap-3">
                      <Settings className="w-5 h-5 text-[#1C6EFF]" />
                      <span className="font-medium text-[#172DA1]">Account Settings</span>
                    </span>
                    <ChevronDown className="w-5 h-5 text-[#7A87B2] group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="p-4 space-y-2 bg-[#F9FBFF]">
                    <a href="#" className="flex items-center justify-between p-3 bg-white rounded-lg border border-[#E1E8FF] hover:border-[#1C6EFF]/30 transition-colors group/item">
                      <span className="flex items-center gap-3">
                        <Lock className="w-4 h-4 text-[#7A87B2]" />
                        <span className="text-sm text-[#5D688C]">Change Password</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#B1C0EE] group-hover/item:text-[#1C6EFF] transition-colors" />
                    </a>
                    <a href="#" className="flex items-center justify-between p-3 bg-white rounded-lg border border-[#E1E8FF] hover:border-[#1C6EFF]/30 transition-colors group/item">
                      <span className="flex items-center gap-3">
                        <Shield className="w-4 h-4 text-[#7A87B2]" />
                        <span className="text-sm text-[#5D688C]">Two-Factor Auth</span>
                      </span>
                      <span className="px-2 py-0.5 bg-[#00C48C]/10 text-[#00C48C] text-xs font-bold rounded-full">Enabled</span>
                    </a>
                    <a href="#" className="flex items-center justify-between p-3 bg-white rounded-lg border border-[#E1E8FF] hover:border-[#1C6EFF]/30 transition-colors group/item">
                      <span className="flex items-center gap-3">
                        <Bell className="w-4 h-4 text-[#7A87B2]" />
                        <span className="text-sm text-[#5D688C]">Notification Settings</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#B1C0EE] group-hover/item:text-[#1C6EFF] transition-colors" />
                    </a>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* Action Cards */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Interactive Cards
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Selectable Card */}
            <div className="space-y-3">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Selectable</p>
              <div className="space-y-3">
                <label className="block cursor-pointer">
                  <input type="radio" name="plan" className="sr-only peer" defaultChecked />
                  <div className="p-5 bg-white rounded-2xl border-2 border-[#E1E8FF] peer-checked:border-[#1C6EFF] peer-checked:bg-[#EDF1FF]/30 transition-all hover:border-[#1C6EFF]/50">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] flex items-center justify-center text-white">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-[#1C6EFF] bg-[#1C6EFF] flex items-center justify-center peer-checked:block">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    </div>
                    <h4 className="font-bold text-[#172DA1] mb-1">Premium HSA</h4>
                    <p className="text-sm text-[#5D688C]">Full access with investment options</p>
                  </div>
                </label>
                <label className="block cursor-pointer">
                  <input type="radio" name="plan" className="sr-only peer" />
                  <div className="p-5 bg-white rounded-2xl border-2 border-[#E1E8FF] peer-checked:border-[#1C6EFF] peer-checked:bg-[#EDF1FF]/30 transition-all hover:border-[#1C6EFF]/50">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#EDF1FF] flex items-center justify-center">
                        <Wallet className="w-5 h-5 text-[#7A87B2]" />
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-[#B1C0EE]"></div>
                    </div>
                    <h4 className="font-bold text-[#172DA1] mb-1">Basic HSA</h4>
                    <p className="text-sm text-[#5D688C]">Standard health savings account</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Expandable Card */}
            <div className="space-y-3">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Expandable</p>
              <details className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden shadow-sm group">
                <summary className="p-5 cursor-pointer list-none hover:bg-[#F9FBFF] transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#FFF0F2] flex items-center justify-center">
                        <AlertCircle className="w-6 h-6 text-[#C8102E]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#172DA1]">Action Required</h4>
                        <p className="text-sm text-[#5D688C]">Missing receipt for claim</p>
                      </div>
                    </div>
                    <ChevronDown className="w-5 h-5 text-[#7A87B2] group-open:rotate-180 transition-transform" />
                  </div>
                </summary>
                <div className="px-5 pb-5 border-t border-[#E1E8FF] pt-4">
                  <p className="text-sm text-[#5D688C] mb-4">Please upload your receipt for the $45.00 transaction at CVS Pharmacy on Feb 3, 2026.</p>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-gradient-to-r from-[#C8102E] to-[#FF032B] text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg transition-all">
                      Upload Receipt
                    </button>
                    <button className="px-4 py-2 text-sm text-[#5D688C] hover:text-[#172DA1] hover:bg-[#F5F7FF] rounded-lg transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </details>
            </div>

            {/* Card with Actions */}
            <div className="space-y-3">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">With Action Menu</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-5 shadow-sm relative group">
                <div className="absolute top-4 right-4">
                  <button className="p-2 text-[#7A87B2] hover:text-[#172DA1] hover:bg-[#F5F7FF] rounded-lg transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] flex items-center justify-center text-white font-bold">
                    HSA
                  </div>
                  <div>
                    <h4 className="font-bold text-[#172DA1]">Health Savings</h4>
                    <p className="text-sm text-[#5D688C]">•••• 4242</p>
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-1">Available Balance</p>
                    <p className="text-2xl font-bold text-[#172DA1]">$3,250.00</p>
                  </div>
                  <button className="px-4 py-2 bg-[#EDF1FF] text-[#172DA1] text-sm font-medium rounded-lg hover:bg-[#D2DDFF] transition-colors">
                    View
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Quick Actions
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: CreditCard, label: 'Add Card', color: 'from-[#172DA1] to-[#1C6EFF]' },
              { icon: FileText, label: 'New Claim', color: 'from-[#C8102E] to-[#FF032B]' },
              { icon: Users, label: 'Add Dependent', color: 'from-[#00C48C] to-[#00A77B]' },
              { icon: FileText, label: 'Documents', color: 'from-[#7A87B2] to-[#5D688C]' },
            ].map((action, idx) => (
              <button
                key={idx}
                className="p-6 bg-white rounded-2xl border border-[#E1E8FF] hover:border-[#1C6EFF]/30 hover:shadow-lg transition-all group text-center"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                  <action.icon className="w-7 h-7 text-white" />
                </div>
                <span className="font-medium text-[#172DA1]">{action.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Hover Actions */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Hover Reveal Actions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* List Item with Hover Actions */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#172DA1]">List Items</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden">
                {[
                  { title: 'Annual Physical', amount: '$125.00', status: 'pending' },
                  { title: 'Prescription Refill', amount: '$45.00', status: 'approved' },
                  { title: 'Dental Cleaning', amount: '$200.00', status: 'approved' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between border-b border-[#F5F7FF] last:border-0 hover:bg-[#F9FBFF] group transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        item.status === 'pending' ? 'bg-[#FFBC00]/10' : 'bg-[#00C48C]/10'
                      }`}>
                        {item.status === 'pending' ? 
                          <Clock className="w-5 h-5 text-[#997200]" /> : 
                          <Check className="w-5 h-5 text-[#00C48C]" />
                        }
                      </div>
                      <div>
                        <p className="font-medium text-[#172DA1]">{item.title}</p>
                        <p className="text-sm text-[#7A87B2]">{item.amount}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-[#7A87B2] hover:text-[#1C6EFF] hover:bg-[#EDF1FF] rounded-lg transition-colors" title="View">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-[#7A87B2] hover:text-[#1C6EFF] hover:bg-[#EDF1FF] rounded-lg transition-colors" title="Share">
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-[#7A87B2] hover:text-[#C8102E] hover:bg-[#FFF0F2] rounded-lg transition-colors" title="Delete">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card with Hover Overlay */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#172DA1]">Card Overlay</p>
              <div className="relative bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden group">
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img src="https://i.pravatar.cc/150?img=32" alt="" className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-[#172DA1]">Sarah Johnson</h4>
                      <p className="text-sm text-[#7A87B2]">Account Manager</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#5D688C]">Your dedicated support contact for account management and benefits inquiries.</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#172DA1] to-[#172DA1]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-6">
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white text-[#172DA1] text-sm font-medium rounded-lg hover:bg-[#EDF1FF] transition-colors">
                      Send Message
                    </button>
                    <button className="px-4 py-2 bg-white/20 text-white text-sm font-medium rounded-lg hover:bg-white/30 transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inline Editing */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Inline Editing Patterns
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Click to Edit */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Click to Edit</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
                <div className="space-y-4">
                  <div className="group cursor-pointer">
                    <label className="text-xs text-[#7A87B2] uppercase tracking-wider">Display Name</label>
                    <div className="flex items-center justify-between mt-1 p-2 -mx-2 rounded-lg group-hover:bg-[#F5F7FF] transition-colors">
                      <span className="text-[#172DA1] font-medium">Sarah Johnson</span>
                      <span className="text-xs text-[#1C6EFF] opacity-0 group-hover:opacity-100 transition-opacity">Click to edit</span>
                    </div>
                  </div>
                  <div className="group cursor-pointer">
                    <label className="text-xs text-[#7A87B2] uppercase tracking-wider">Email</label>
                    <div className="flex items-center justify-between mt-1 p-2 -mx-2 rounded-lg group-hover:bg-[#F5F7FF] transition-colors">
                      <span className="text-[#172DA1]">sarah.johnson@email.com</span>
                      <span className="text-xs text-[#1C6EFF] opacity-0 group-hover:opacity-100 transition-opacity">Click to edit</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[#7A87B2] uppercase tracking-wider">Phone (editing)</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input 
                        type="text" 
                        defaultValue="(555) 123-4567"
                        className="flex-1 px-3 py-2 rounded-lg border border-[#1C6EFF] bg-white text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20"
                      />
                      <button className="p-2 bg-[#1C6EFF] text-white rounded-lg hover:bg-[#172DA1] transition-colors">
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Toggle Edit Mode */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Toggle Edit Mode</p>
              <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-[#E1E8FF] bg-[#F9FBFF]">
                  <span className="font-medium text-[#172DA1]">Notification Preferences</span>
                  <button className="text-sm text-[#1C6EFF] font-medium hover:underline">Edit</button>
                </div>
                <div className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#5D688C]">Email notifications</span>
                    <span className="text-sm font-medium text-[#172DA1]">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#5D688C]">SMS alerts</span>
                    <span className="text-sm font-medium text-[#172DA1]">Disabled</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#5D688C]">Push notifications</span>
                    <span className="text-sm font-medium text-[#172DA1]">Enabled</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <div className="p-6 bg-[#EDF1FF]/50 rounded-2xl border border-[#E1E8FF]/80">
          <h4 className="font-bold text-[#172DA1] mb-4">Interactive Pattern Guidelines</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#5D688C]">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Accordion transitions: 300ms with ease-out timing</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Single-select accordion for settings, multi-select for FAQs</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Hover actions appear after 100ms delay for discoverability</li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Selectable cards use 2px border for selected state</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Inline edit shows confirmation on Enter or blur</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Quick actions max 4-6 items visible without scrolling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DSInteractive;
