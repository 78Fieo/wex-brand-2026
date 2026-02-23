import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, Calendar, Upload, Check, X, AlertCircle, ChevronDown, Search, Phone, CreditCard, Building } from 'lucide-react';

const DSForms = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [toggleStates, setToggleStates] = useState({ notifications: true, marketing: false, biometric: true });
  const [selectedRadio, setSelectedRadio] = useState('monthly');

  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#C8102E]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Form Components
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        Complete form field library with all interactive states. Forms are the primary interaction point — consistency here builds user trust.
      </p>

      <div className="space-y-16">
        {/* Text Inputs */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Text Inputs
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Default */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Default Input</label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm hover:border-[#1C6EFF]/50"
                />
              </div>
              <p className="text-xs text-[#7A87B2]">State: Default</p>
            </div>

            {/* With Icon */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">With Leading Icon</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-[#B1C0EE] group-focus-within:text-[#1C6EFF] transition-colors" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm hover:border-[#1C6EFF]/50"
                />
              </div>
              <p className="text-xs text-[#7A87B2]">Icon indicates field type</p>
            </div>

            {/* Password with Toggle */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Password Field</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-[#B1C0EE] group-focus-within:text-[#1C6EFF] transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter password"
                  defaultValue="secretpassword"
                  className="w-full pl-12 pr-12 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-[#B1C0EE] hover:text-[#1C6EFF] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-[#7A87B2]">Toggle visibility</p>
            </div>

            {/* Filled State */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Filled State</label>
              <div className="relative group">
                <User className="absolute left-4 top-3.5 w-5 h-5 text-[#1C6EFF]" />
                <input
                  type="text"
                  defaultValue="Sarah Johnson"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#1C6EFF]/30 bg-[#FDFDFF] text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm"
                />
                <Check className="absolute right-4 top-3.5 w-5 h-5 text-[#00C48C]" />
              </div>
              <p className="text-xs text-[#00C48C] font-medium">Valid entry</p>
            </div>

            {/* Error State */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Error State</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-[#C8102E]" />
                <input
                  type="email"
                  defaultValue="invalid-email"
                  className="w-full pl-12 pr-12 py-3 rounded-xl border-2 border-[#C8102E]/50 bg-[#FFF5F7] text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/20 focus:border-[#C8102E] transition-all"
                />
                <AlertCircle className="absolute right-4 top-3.5 w-5 h-5 text-[#C8102E]" />
              </div>
              <p className="text-xs text-[#C8102E] font-medium flex items-center gap-1">
                <X className="w-3 h-3" /> Please enter a valid email address
              </p>
            </div>

            {/* Disabled State */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#B1C0EE]">Disabled State</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cannot edit"
                  disabled
                  className="w-full px-4 py-3 rounded-xl border border-[#E1E8FF] bg-[#F5F7FF] text-[#B1C0EE] cursor-not-allowed"
                />
              </div>
              <p className="text-xs text-[#B1C0EE]">Field is disabled</p>
            </div>
          </div>

          {/* Helper Text Patterns */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">With Helper Text</label>
              <input
                type="text"
                placeholder="Enter account number"
                className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm"
              />
              <p className="text-xs text-[#7A87B2]">Your 10-digit account number can be found on your statement</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">With Character Count</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter description"
                  maxLength={50}
                  defaultValue="Health expense"
                  className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm"
                />
              </div>
              <p className="text-xs text-[#7A87B2] text-right">14/50 characters</p>
            </div>
          </div>
        </section>

        {/* Textarea */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Text Area
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Default Textarea</label>
              <textarea
                rows={4}
                placeholder="Enter your message..."
                className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm resize-none hover:border-[#1C6EFF]/50"
              />
              <p className="text-xs text-[#7A87B2]">Optional description for the expense</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Resizable Textarea</label>
              <textarea
                rows={4}
                placeholder="Add notes..."
                className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm resize-y min-h-[100px] hover:border-[#1C6EFF]/50"
              />
              <p className="text-xs text-[#7A87B2]">Drag corner to resize</p>
            </div>
          </div>
        </section>

        {/* Select / Dropdown */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Select / Dropdown
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Default Select</label>
              <div className="relative">
                <select className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm appearance-none cursor-pointer hover:border-[#1C6EFF]/50">
                  <option>Select account type</option>
                  <option>HSA - Health Savings</option>
                  <option>FSA - Flexible Spending</option>
                  <option>HRA - Reimbursement</option>
                </select>
                <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-[#B1C0EE] pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">With Icon</label>
              <div className="relative">
                <Building className="absolute left-4 top-3.5 w-5 h-5 text-[#B1C0EE]" />
                <select className="w-full pl-12 pr-10 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm appearance-none cursor-pointer hover:border-[#1C6EFF]/50">
                  <option>Select employer</option>
                  <option>Acme Corporation</option>
                  <option>Tech Industries Inc.</option>
                </select>
                <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-[#B1C0EE] pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#B1C0EE]">Disabled Select</label>
              <div className="relative">
                <select disabled className="w-full px-4 py-3 rounded-xl border border-[#E1E8FF] bg-[#F5F7FF] text-[#B1C0EE] appearance-none cursor-not-allowed">
                  <option>Cannot change</option>
                </select>
                <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-[#D2DDFF] pointer-events-none" />
              </div>
            </div>
          </div>
        </section>

        {/* Radio Buttons */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Radio Buttons
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vertical Radio Group */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-[#172DA1]">Payment Frequency</label>
              <div className="space-y-3">
                {[
                  { id: 'monthly', label: 'Monthly', desc: 'Billed every month' },
                  { id: 'quarterly', label: 'Quarterly', desc: 'Billed every 3 months' },
                  { id: 'annually', label: 'Annually', desc: 'Billed once per year (Save 15%)' },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedRadio === option.id
                        ? 'border-[#1C6EFF] bg-[#EDF1FF]/50 shadow-sm'
                        : 'border-[#E1E8FF] hover:border-[#1C6EFF]/50 hover:bg-[#F5F8FF]'
                    }`}
                    onClick={() => setSelectedRadio(option.id)}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all ${
                      selectedRadio === option.id
                        ? 'border-[#1C6EFF] bg-[#1C6EFF]'
                        : 'border-[#B1C0EE]'
                    }`}>
                      {selectedRadio === option.id && (
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      )}
                    </div>
                    <div>
                      <p className={`font-medium ${selectedRadio === option.id ? 'text-[#172DA1]' : 'text-[#5D688C]'}`}>
                        {option.label}
                      </p>
                      <p className="text-xs text-[#7A87B2]">{option.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Horizontal Radio Group */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-[#172DA1]">Card Type (Inline)</label>
              <div className="flex gap-6">
                {['Physical', 'Virtual', 'Both'].map((type, i) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer group">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      i === 0
                        ? 'border-[#1C6EFF] bg-[#1C6EFF]'
                        : 'border-[#B1C0EE] group-hover:border-[#1C6EFF]/50'
                    }`}>
                      {i === 0 && <div className="w-2 h-2 rounded-full bg-white"></div>}
                    </div>
                    <span className={`text-sm ${i === 0 ? 'text-[#172DA1] font-medium' : 'text-[#5D688C]'}`}>{type}</span>
                  </label>
                ))}
              </div>

              <div className="mt-8 space-y-4">
                <label className="text-sm font-medium text-[#B1C0EE]">Disabled Radio</label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-not-allowed opacity-50">
                    <div className="w-5 h-5 rounded-full border-2 border-[#D2DDFF] bg-[#F5F7FF]"></div>
                    <span className="text-sm text-[#B1C0EE]">Option A</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-not-allowed opacity-50">
                    <div className="w-5 h-5 rounded-full border-2 border-[#D2DDFF] bg-[#D2DDFF] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#B1C0EE]"></div>
                    </div>
                    <span className="text-sm text-[#B1C0EE]">Option B</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Checkboxes */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Checkboxes
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-[#172DA1]">Notification Preferences</label>
              <div className="space-y-3">
                {[
                  { id: 'email', label: 'Email notifications', checked: true },
                  { id: 'sms', label: 'SMS alerts', checked: true },
                  { id: 'push', label: 'Push notifications', checked: false },
                  { id: 'weekly', label: 'Weekly digest', checked: false },
                ].map((item) => (
                  <label key={item.id} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                      item.checked
                        ? 'border-[#1C6EFF] bg-[#1C6EFF]'
                        : 'border-[#B1C0EE] group-hover:border-[#1C6EFF]/50'
                    }`}>
                      {item.checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                    </div>
                    <span className={`text-sm ${item.checked ? 'text-[#172DA1]' : 'text-[#5D688C]'}`}>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-[#172DA1]">Checkbox States</label>
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-md border-2 border-[#B1C0EE]"></div>
                  <span className="text-sm text-[#5D688C]">Unchecked</span>
                </label>
                <label className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-md border-2 border-[#1C6EFF] bg-[#1C6EFF] flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-[#172DA1]">Checked</span>
                </label>
                <label className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-md border-2 border-[#1C6EFF] bg-[#1C6EFF] flex items-center justify-center">
                    <Minus className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-[#172DA1]">Indeterminate</span>
                </label>
                <label className="flex items-center gap-3 cursor-not-allowed opacity-50">
                  <div className="w-5 h-5 rounded-md border-2 border-[#D2DDFF] bg-[#F5F7FF]"></div>
                  <span className="text-sm text-[#B1C0EE]">Disabled</span>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Toggle Switches */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Toggle Switches
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 space-y-6">
                {[
                  { key: 'notifications', label: 'Push Notifications', desc: 'Receive alerts on your device' },
                  { key: 'marketing', label: 'Marketing Emails', desc: 'Get product updates and offers' },
                  { key: 'biometric', label: 'Biometric Login', desc: 'Use Face ID or fingerprint' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#172DA1]">{item.label}</p>
                      <p className="text-sm text-[#7A87B2]">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setToggleStates({ ...toggleStates, [item.key]: !toggleStates[item.key] })}
                      className={`relative w-12 h-7 rounded-full transition-all ${
                        toggleStates[item.key]
                          ? 'bg-gradient-to-r from-[#1C6EFF] to-[#172DA1]'
                          : 'bg-[#E1E8FF]'
                      }`}
                    >
                      <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all ${
                        toggleStates[item.key] ? 'left-6' : 'left-1'
                      }`}></div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-[#172DA1]">Toggle Sizes & States</label>
              <div className="space-y-6">
                {/* Small */}
                <div className="flex items-center gap-4">
                  <button className="relative w-9 h-5 rounded-full bg-gradient-to-r from-[#1C6EFF] to-[#172DA1]">
                    <div className="absolute top-0.5 left-4 w-4 h-4 rounded-full bg-white shadow-sm"></div>
                  </button>
                  <span className="text-sm text-[#5D688C]">Small (Active)</span>
                </div>
                {/* Default */}
                <div className="flex items-center gap-4">
                  <button className="relative w-12 h-7 rounded-full bg-[#E1E8FF]">
                    <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-md"></div>
                  </button>
                  <span className="text-sm text-[#5D688C]">Default (Inactive)</span>
                </div>
                {/* Large */}
                <div className="flex items-center gap-4">
                  <button className="relative w-16 h-9 rounded-full bg-gradient-to-r from-[#00C48C] to-[#00A77B]">
                    <div className="absolute top-1 left-8 w-7 h-7 rounded-full bg-white shadow-md"></div>
                  </button>
                  <span className="text-sm text-[#5D688C]">Large (Success variant)</span>
                </div>
                {/* Disabled */}
                <div className="flex items-center gap-4 opacity-50">
                  <button className="relative w-12 h-7 rounded-full bg-[#E1E8FF] cursor-not-allowed" disabled>
                    <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-[#F5F7FF] shadow-sm"></div>
                  </button>
                  <span className="text-sm text-[#B1C0EE]">Disabled</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* File Upload */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> File Upload
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Dropzone */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Drag & Drop Zone</label>
              <div className="border-2 border-dashed border-[#B1C0EE] rounded-2xl p-8 text-center hover:border-[#1C6EFF] hover:bg-[#EDF1FF]/30 transition-all cursor-pointer group">
                <div className="w-14 h-14 rounded-2xl bg-[#EDF1FF] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#1C6EFF]/10 transition-colors">
                  <Upload className="w-7 h-7 text-[#1C6EFF]" />
                </div>
                <p className="text-[#172DA1] font-medium mb-1">Drop files here or click to upload</p>
                <p className="text-sm text-[#7A87B2]">PNG, JPG, PDF up to 10MB</p>
              </div>
            </div>

            {/* File Input Button */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-[#172DA1]">Button Style</label>
              <div className="flex items-center gap-4">
                <button className="px-6 py-3 bg-[#EDF1FF] text-[#172DA1] font-medium rounded-xl border border-[#E1E8FF] hover:bg-[#D2DDFF] transition-colors flex items-center gap-2">
                  <Upload className="w-4 h-4" /> Choose File
                </button>
                <span className="text-sm text-[#7A87B2]">No file selected</span>
              </div>

              <div className="mt-6 space-y-3">
                <p className="text-sm font-medium text-[#172DA1]">Uploaded Files</p>
                <div className="bg-white rounded-xl border border-[#E1E8FF] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-[#C8102E]">PDF</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#172DA1]">receipt_cvs_2024.pdf</p>
                      <p className="text-xs text-[#7A87B2]">2.4 MB</p>
                    </div>
                  </div>
                  <button className="p-2 text-[#7A87B2] hover:text-[#C8102E] hover:bg-[#FFF0F2] rounded-lg transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search Input */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Search Input
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Standard Search</label>
              <div className="relative group">
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-[#B1C0EE] group-focus-within:text-[#1C6EFF] transition-colors" />
                <input
                  type="search"
                  placeholder="Search transactions..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#172DA1]">Pill Search (Header Style)</label>
              <div className="relative group">
                <Search className="absolute left-4 top-3 w-5 h-5 text-[#B1C0EE] group-focus-within:text-[#1C6EFF] transition-colors" />
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-full pl-12 pr-4 py-2.5 rounded-full border border-transparent bg-[#F5F7FF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF]/30 focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Form Layout Example */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C8102E]"></span> Form Layout Pattern
          </h3>
          
          <div className="bg-white rounded-2xl border border-[#E1E8FF] p-8 shadow-sm max-w-2xl">
            <h4 className="text-xl font-bold text-[#172DA1] mb-2">Add Payment Method</h4>
            <p className="text-sm text-[#5D688C] mb-8">Enter your card details to add a new payment method.</p>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#172DA1]">First Name</label>
                  <input type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#172DA1]">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#172DA1]">Card Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-3.5 w-5 h-5 text-[#B1C0EE]" />
                  <input type="text" placeholder="1234 5678 9012 3456" className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#172DA1]">Expiry Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-[#B1C0EE]" />
                    <input type="text" placeholder="MM/YY" className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#172DA1]">CVV</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 w-5 h-5 text-[#B1C0EE]" />
                    <input type="text" placeholder="123" className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#B1C0EE]/60 bg-[#FDFDFF] text-[#172DA1] placeholder-[#7A87B2] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20 focus:border-[#1C6EFF] transition-all" />
                  </div>
                </div>
              </div>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 rounded-md border-2 border-[#1C6EFF] bg-[#1C6EFF] flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                <span className="text-sm text-[#5D688C]">Save this card for future purchases</span>
              </label>
              
              <div className="flex gap-4 pt-4">
                <button className="flex-1 py-3 bg-gradient-to-r from-[#C8102E] to-[#FF032B] text-white font-bold rounded-xl shadow-lg shadow-[#C8102E]/20 hover:shadow-xl hover:shadow-[#C8102E]/30 transition-all">
                  Add Card
                </button>
                <button className="px-6 py-3 text-[#5D688C] font-medium hover:text-[#172DA1] hover:bg-[#F5F7FF] rounded-xl transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <div className="p-6 bg-[#EDF1FF]/50 rounded-2xl border border-[#E1E8FF]/80">
          <h4 className="font-bold text-[#172DA1] mb-4">Form Design Guidelines</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#5D688C]">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Use 12px border-radius (rounded-xl) for all inputs</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Border color: #B1C0EE (default), #1C6EFF (focus), #C8102E (error)</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Always show focus ring (2px, #1C6EFF at 20% opacity)</li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Labels above inputs, 14px medium weight</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Helper text below inputs, 12px, #7A87B2</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Minimum touch target: 44px height on mobile</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for minus icon in indeterminate checkbox
const Minus = ({ className, strokeWidth }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default DSForms;
