import React from 'react';
import { Check, X, AlertTriangle, Info, AlertCircle, Bell, ArrowRight, Wifi, WifiOff, CheckCircle, Clock, Loader2, RefreshCw } from 'lucide-react';

const DSFeedback = () => {
  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#00C48C]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-[#C8102E]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Feedback Components
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        Alerts, toasts, progress indicators, and status messages. These patterns communicate system state and guide user attention.
      </p>

      <div className="space-y-16">
        {/* Inline Alerts / Banners */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Inline Alerts / Banners
          </h3>
          
          <div className="space-y-4">
            {/* Info Alert */}
            <div className="flex items-start gap-4 p-4 bg-[#EDF1FF] rounded-xl border border-[#D2DDFF]">
              <div className="w-10 h-10 rounded-xl bg-[#1C6EFF]/10 flex items-center justify-center shrink-0">
                <Info className="w-5 h-5 text-[#1C6EFF]" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[#172DA1] mb-1">New enrollment period starts March 1st</p>
                <p className="text-sm text-[#5D688C]">Review your benefits selections before the deadline. Changes made during this period will take effect April 1st.</p>
              </div>
              <button className="text-[#1C6EFF] hover:text-[#172DA1] p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Success Alert */}
            <div className="flex items-start gap-4 p-4 bg-[#ECFDF5] rounded-xl border border-[#A7F3D0]">
              <div className="w-10 h-10 rounded-xl bg-[#00C48C]/10 flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5 text-[#00C48C]" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[#065F46] mb-1">Claim approved!</p>
                <p className="text-sm text-[#047857]">Your claim for $125.00 has been approved. Funds will be deposited within 2-3 business days.</p>
              </div>
              <button className="text-[#00C48C] hover:text-[#065F46] p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Warning Alert */}
            <div className="flex items-start gap-4 p-4 bg-[#FFFBEB] rounded-xl border border-[#FDE68A]">
              <div className="w-10 h-10 rounded-xl bg-[#FFBC00]/10 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-[#997200]" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[#92400E] mb-1">FSA deadline approaching</p>
                <p className="text-sm text-[#B45309]">You have $450.00 remaining in your FSA. Funds must be used by December 31st or they will be forfeited.</p>
              </div>
              <button className="text-[#FFBC00] hover:text-[#92400E] p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Error Alert */}
            <div className="flex items-start gap-4 p-4 bg-[#FEF2F2] rounded-xl border border-[#FECACA]">
              <div className="w-10 h-10 rounded-xl bg-[#C8102E]/10 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-[#C8102E]" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[#991B1B] mb-1">Payment declined</p>
                <p className="text-sm text-[#B91C1C]">Your card ending in 4242 was declined. Please update your payment method or contact your bank.</p>
              </div>
              <button className="text-[#C8102E] hover:text-[#991B1B] p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Compact Alert (no description) */}
            <div className="flex items-center gap-3 p-3 bg-[#EDF1FF] rounded-lg border border-[#D2DDFF]">
              <Info className="w-5 h-5 text-[#1C6EFF] shrink-0" />
              <p className="text-sm text-[#172DA1] flex-1">Your session will expire in 5 minutes.</p>
              <button className="text-sm text-[#1C6EFF] font-medium hover:underline">Extend</button>
            </div>
          </div>
        </section>

        {/* Toast Notifications */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Toast Notifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Toast Variants */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Variants</p>
              
              {/* Success Toast */}
              <div className="bg-white rounded-xl shadow-xl border border-[#E1E8FF] p-4 flex items-start gap-3 max-w-sm">
                <div className="w-8 h-8 rounded-lg bg-[#00C48C] flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#172DA1] text-sm">Receipt uploaded</p>
                  <p className="text-xs text-[#7A87B2]">Your receipt has been attached to the claim.</p>
                </div>
                <button className="text-[#B1C0EE] hover:text-[#7A87B2] shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Error Toast */}
              <div className="bg-white rounded-xl shadow-xl border border-[#FECACA] p-4 flex items-start gap-3 max-w-sm">
                <div className="w-8 h-8 rounded-lg bg-[#C8102E] flex items-center justify-center shrink-0">
                  <X className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#172DA1] text-sm">Upload failed</p>
                  <p className="text-xs text-[#7A87B2]">File exceeds maximum size of 10MB.</p>
                </div>
                <button className="text-[#B1C0EE] hover:text-[#7A87B2] shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Info Toast */}
              <div className="bg-white rounded-xl shadow-xl border border-[#E1E8FF] p-4 flex items-start gap-3 max-w-sm">
                <div className="w-8 h-8 rounded-lg bg-[#1C6EFF] flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#172DA1] text-sm">New message</p>
                  <p className="text-xs text-[#7A87B2]">You have 3 unread notifications.</p>
                </div>
                <button className="text-[#B1C0EE] hover:text-[#7A87B2] shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Warning Toast */}
              <div className="bg-white rounded-xl shadow-xl border border-[#FDE68A] p-4 flex items-start gap-3 max-w-sm">
                <div className="w-8 h-8 rounded-lg bg-[#FFBC00] flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#172DA1] text-sm">Low balance</p>
                  <p className="text-xs text-[#7A87B2]">Your HSA balance is below $100.</p>
                </div>
                <button className="text-[#B1C0EE] hover:text-[#7A87B2] shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Toast with Actions */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">With Actions</p>
              
              {/* Undo Toast */}
              <div className="bg-[#172DA1] rounded-xl shadow-xl p-4 flex items-center gap-3 max-w-sm text-white">
                <Check className="w-5 h-5 shrink-0" />
                <p className="flex-1 text-sm">Card removed from account</p>
                <button className="text-sm font-medium text-[#FFBC00] hover:text-white transition-colors">Undo</button>
              </div>

              {/* Action Toast */}
              <div className="bg-white rounded-xl shadow-xl border border-[#E1E8FF] p-4 max-w-sm">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#00C48C] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#172DA1] text-sm">Claim submitted</p>
                    <p className="text-xs text-[#7A87B2]">Claim #12345 for $125.00</p>
                  </div>
                </div>
                <div className="flex gap-2 ml-11">
                  <button className="text-xs text-[#1C6EFF] font-medium hover:underline">View details</button>
                  <span className="text-xs text-[#D2DDFF]">•</span>
                  <button className="text-xs text-[#5D688C] hover:text-[#172DA1]">Dismiss</button>
                </div>
              </div>

              {/* Loading Toast */}
              <div className="bg-white rounded-xl shadow-xl border border-[#E1E8FF] p-4 flex items-center gap-3 max-w-sm">
                <Loader2 className="w-5 h-5 text-[#1C6EFF] animate-spin shrink-0" />
                <p className="flex-1 text-sm text-[#172DA1]">Processing your request...</p>
              </div>

              {/* Stacked Position Preview */}
              <div className="mt-8 p-4 bg-[#F5F7FF] rounded-xl border border-[#E1E8FF]">
                <p className="text-xs text-[#7A87B2] mb-3 uppercase tracking-wider font-bold">Position: Bottom-right (default)</p>
                <div className="relative h-32 bg-white rounded-lg border border-[#E1E8FF]">
                  <div className="absolute bottom-2 right-2 space-y-2">
                    <div className="w-48 h-8 bg-[#172DA1] rounded-lg shadow-md"></div>
                    <div className="w-48 h-8 bg-white rounded-lg shadow-md border border-[#E1E8FF]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Progress Indicators */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Progress Indicators
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Linear Progress */}
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#172DA1]">Linear Progress</p>
              
              {/* Determinate */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#5D688C]">Uploading receipt...</span>
                  <span className="font-medium text-[#172DA1]">65%</span>
                </div>
                <div className="h-2 bg-[#EDF1FF] rounded-full overflow-hidden">
                  <div className="h-full w-[65%] bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] rounded-full transition-all"></div>
                </div>
              </div>

              {/* WEX Brand Gradient */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#5D688C]">FSA funds used</span>
                  <span className="font-medium text-[#172DA1]">$1,250 / $2,000</span>
                </div>
                <div className="h-3 bg-[#EDF1FF] rounded-full overflow-hidden">
                  <div className="h-full w-[62%] bg-gradient-to-r from-[#8C0026] via-[#C8102E] to-[#FFBC00] rounded-full relative">
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Segmented */}
              <div className="space-y-2">
                <span className="text-sm text-[#5D688C]">Step 2 of 4</span>
                <div className="flex gap-2">
                  <div className="h-2 flex-1 bg-[#00C48C] rounded-full"></div>
                  <div className="h-2 flex-1 bg-[#1C6EFF] rounded-full"></div>
                  <div className="h-2 flex-1 bg-[#EDF1FF] rounded-full"></div>
                  <div className="h-2 flex-1 bg-[#EDF1FF] rounded-full"></div>
                </div>
              </div>

              {/* Indeterminate */}
              <div className="space-y-2">
                <span className="text-sm text-[#5D688C]">Processing...</span>
                <div className="h-2 bg-[#EDF1FF] rounded-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1C6EFF] to-transparent animate-[shimmer_1.5s_infinite] w-1/2"></div>
                </div>
              </div>
            </div>

            {/* Circular Progress */}
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#172DA1]">Circular Progress</p>
              
              <div className="flex items-center gap-8">
                {/* Small Spinner */}
                <div className="text-center">
                  <Loader2 className="w-6 h-6 text-[#1C6EFF] animate-spin mx-auto mb-2" />
                  <span className="text-xs text-[#7A87B2]">Small</span>
                </div>

                {/* Medium Spinner */}
                <div className="text-center">
                  <Loader2 className="w-10 h-10 text-[#1C6EFF] animate-spin mx-auto mb-2" />
                  <span className="text-xs text-[#7A87B2]">Medium</span>
                </div>

                {/* Large with Percentage */}
                <div className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-2">
                    <svg className="w-full h-full -rotate-90">
                      <circle cx="32" cy="32" r="28" fill="none" stroke="#EDF1FF" strokeWidth="6" />
                      <circle cx="32" cy="32" r="28" fill="none" stroke="url(#progressGradient)" strokeWidth="6" strokeLinecap="round" strokeDasharray="176" strokeDashoffset="62" />
                      <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#172DA1" />
                          <stop offset="100%" stopColor="#1C6EFF" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[#172DA1]">65%</span>
                  </div>
                  <span className="text-xs text-[#7A87B2]">With label</span>
                </div>
              </div>

              {/* Button States */}
              <div className="space-y-3 pt-4">
                <p className="text-xs text-[#7A87B2] uppercase tracking-wider font-bold">Button Loading States</p>
                <div className="flex gap-3">
                  <button className="px-6 py-2.5 bg-[#172DA1] text-white font-medium rounded-xl flex items-center gap-2 cursor-wait" disabled>
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing
                  </button>
                  <button className="px-6 py-2.5 bg-[#EDF1FF] text-[#B1C0EE] font-medium rounded-xl flex items-center gap-2 cursor-not-allowed" disabled>
                    <RefreshCw className="w-4 h-4" /> Retry
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Status Badges */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Status Badges
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Standard Badges */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Standard</p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-[#EDF1FF] text-[#172DA1] text-xs font-bold rounded-full">Default</span>
                <span className="px-3 py-1 bg-[#00C48C]/10 text-[#00C48C] text-xs font-bold rounded-full">Approved</span>
                <span className="px-3 py-1 bg-[#FFBC00]/10 text-[#997200] text-xs font-bold rounded-full">Pending</span>
                <span className="px-3 py-1 bg-[#C8102E]/10 text-[#C8102E] text-xs font-bold rounded-full">Denied</span>
                <span className="px-3 py-1 bg-[#1C6EFF]/10 text-[#1C6EFF] text-xs font-bold rounded-full">In Review</span>
                <span className="px-3 py-1 bg-[#7A87B2]/10 text-[#7A87B2] text-xs font-bold rounded-full">Archived</span>
              </div>
            </div>

            {/* With Icons */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">With Icons</p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-[#00C48C]/10 text-[#00C48C] text-xs font-bold rounded-full flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Complete
                </span>
                <span className="px-3 py-1 bg-[#FFBC00]/10 text-[#997200] text-xs font-bold rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Processing
                </span>
                <span className="px-3 py-1 bg-[#C8102E]/10 text-[#C8102E] text-xs font-bold rounded-full flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Action Required
                </span>
              </div>
            </div>

            {/* Dot Indicator */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Dot Indicators</p>
              <div className="flex flex-wrap gap-4">
                <span className="flex items-center gap-2 text-sm text-[#5D688C]">
                  <span className="w-2 h-2 rounded-full bg-[#00C48C]"></span> Online
                </span>
                <span className="flex items-center gap-2 text-sm text-[#5D688C]">
                  <span className="w-2 h-2 rounded-full bg-[#FFBC00]"></span> Away
                </span>
                <span className="flex items-center gap-2 text-sm text-[#5D688C]">
                  <span className="w-2 h-2 rounded-full bg-[#C8102E]"></span> Busy
                </span>
                <span className="flex items-center gap-2 text-sm text-[#5D688C]">
                  <span className="w-2 h-2 rounded-full bg-[#B1C0EE]"></span> Offline
                </span>
              </div>
            </div>

            {/* Notification Count */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Count Badges</p>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Bell className="w-6 h-6 text-[#5D688C]" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C8102E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
                </div>
                <div className="relative">
                  <Bell className="w-6 h-6 text-[#5D688C]" />
                  <span className="absolute -top-1.5 -right-2 px-1.5 py-0.5 bg-[#C8102E] text-white text-[10px] font-bold rounded-full">12</span>
                </div>
                <div className="relative">
                  <Bell className="w-6 h-6 text-[#5D688C]" />
                  <span className="absolute -top-1.5 -right-3 px-1.5 py-0.5 bg-[#C8102E] text-white text-[10px] font-bold rounded-full">99+</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Connection Status */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Connection / Status Banners
          </h3>
          
          <div className="space-y-4">
            {/* Offline Banner */}
            <div className="bg-[#5D688C] text-white p-3 rounded-xl flex items-center justify-center gap-3">
              <WifiOff className="w-5 h-5" />
              <span className="text-sm font-medium">You're offline. Some features may be unavailable.</span>
              <button className="text-sm font-medium text-[#FFBC00] hover:underline ml-2">Retry</button>
            </div>

            {/* Reconnecting Banner */}
            <div className="bg-[#FFBC00] text-[#172DA1] p-3 rounded-xl flex items-center justify-center gap-3">
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span className="text-sm font-medium">Reconnecting to server...</span>
            </div>

            {/* Back Online Banner */}
            <div className="bg-[#00C48C] text-white p-3 rounded-xl flex items-center justify-center gap-3">
              <Wifi className="w-5 h-5" />
              <span className="text-sm font-medium">You're back online!</span>
              <button className="ml-2">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Maintenance Banner */}
            <div className="bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white p-4 rounded-xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Scheduled Maintenance</p>
                <p className="text-sm text-white/80">Saturday, Feb 28 from 2:00 AM - 4:00 AM EST</p>
              </div>
              <button className="text-sm font-medium text-[#FFBC00] hover:text-white flex items-center gap-1">
                Learn more <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <div className="p-6 bg-[#EDF1FF]/50 rounded-2xl border border-[#E1E8FF]/80">
          <h4 className="font-bold text-[#172DA1] mb-4">Feedback Design Guidelines</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#5D688C]">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Toasts auto-dismiss after 5 seconds (configurable)</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Success: #00C48C, Warning: #FFBC00, Error: #C8102E, Info: #1C6EFF</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Always provide a way to dismiss non-critical alerts</li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Use inline alerts for persistent, contextual messages</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Use toasts for transient, action-based feedback</li>
              <li className="flex items-start gap-2"><Check className="w-4 h-4 text-[#00C48C] mt-0.5 shrink-0" /> Progress bars use WEX gradient for brand consistency</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Add shimmer animation keyframes via style tag */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default DSFeedback;
