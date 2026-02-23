import React from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';

const sectionTitle = 'Buttons';
const sectionNumber = '04b';

const DSButtons = () => (
  <div className="bg-white p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
    <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
      <span className="w-8 h-[2px] bg-[#172DA1] rounded-full"></span> {sectionNumber}. {sectionTitle}
    </h2>
    <p className="text-[#5D688C] mb-10 max-w-2xl">
      Use one primary CTA per screen for the main action. Use secondary or ghost for cancel, back, or lower-priority actions.
    </p>

    {/* Variants */}
    <div className="space-y-10">
      <div>
        <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6">Variants</h3>
        <div className="flex flex-wrap items-center gap-4">
          <button className="bg-[#172DA1] hover:bg-[#1C6EFF] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-md hover:shadow-lg hover:shadow-[#172DA1]/30 transition-all flex items-center gap-2 group">
            Primary <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-6 py-2.5 bg-[#EDF1FF] text-[#25146F] font-medium rounded-xl shadow-sm border border-[#E1E8FF] hover:bg-[#E1E8FF] hover:shadow-md hover:border-[#B1C0EE] transition-all">
            Secondary
          </button>
          <button className="px-6 py-2.5 text-[#172DA1] font-medium rounded-xl hover:bg-[#EDF1FF] transition-colors">
            Ghost
          </button>
          <button className="px-6 py-2.5 bg-[#C8102E] hover:bg-[#A00D25] text-white text-sm font-bold rounded-xl shadow-md transition-colors">
            Danger
          </button>
          <button className="px-6 py-2.5 bg-[#00C48C] hover:bg-[#00A77B] text-white text-sm font-bold rounded-xl shadow-lg shadow-[#00C48C]/20 transition-all">
            Success
          </button>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6">Sizes</h3>
        <div className="flex flex-wrap items-center gap-4">
          <button className="text-xs font-semibold text-white bg-[#172DA1] hover:bg-[#1C6EFF] px-3 py-1.5 rounded-full shadow-sm transition-colors">
            Small
          </button>
          <button className="text-sm font-medium text-white bg-[#172DA1] hover:bg-[#1C6EFF] px-6 py-2.5 rounded-full shadow-md transition-colors">
            Medium
          </button>
          <button className="py-3 px-6 text-base font-bold text-white bg-[#172DA1] hover:bg-[#1C6EFF] rounded-xl shadow-lg transition-colors">
            Large
          </button>
        </div>
      </div>

      {/* States */}
      <div>
        <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6">States</h3>
        <div className="flex flex-wrap items-center gap-4">
          <button className="bg-[#172DA1] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-md">
            Default
          </button>
          <button className="bg-[#172DA1] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-lg hover:shadow-xl hover:shadow-[#172DA1]/30 transition-all cursor-pointer">
            Hover
          </button>
          <button className="bg-[#172DA1] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-md opacity-50 cursor-not-allowed pointer-events-none">
            Disabled
          </button>
          <button className="bg-[#172DA1] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-md flex items-center gap-2 cursor-wait" disabled>
            <Loader2 className="w-4 h-4 animate-spin" /> Loading
          </button>
        </div>
      </div>

      {/* Usage note */}
      <div className="p-6 bg-[#EDF1FF]/50 rounded-2xl border border-[#E1E8FF]/80">
        <p className="text-sm text-[#172DA1] font-medium">
          <strong>Usage:</strong> Primary for the single main action (e.g. Submit, Get Started). Secondary for cancel or alternative paths. Ghost for tertiary actions or in dense toolbars. Danger for destructive actions (e.g. Delete). Success for confirmations or positive outcomes.
        </p>
      </div>
    </div>
  </div>
);

export default DSButtons;
