import React, { useState } from 'react';
import { 
  Check, Eye, Keyboard, MousePointer, Volume2, Monitor, Smartphone, Sun, Moon,
  AlertCircle, CheckCircle, Info, ArrowRight, ChevronDown, Search, X,
  Focus, Accessibility, Contrast, Type, ZoomIn
} from 'lucide-react';

const DSAccessibility = () => {
  const [focusVisible, setFocusVisible] = useState(true);

  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#00C48C]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#1C6EFF]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Accessibility
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        WCAG 2.1 AA compliance patterns. Focus states, color contrast, keyboard navigation, and screen reader support.
      </p>

      <div className="space-y-16">
        {/* Focus States */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Focus States
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Focus Ring Examples */}
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#172DA1]">Focus Ring Styles</p>
              
              <div className="space-y-4">
                {/* Default Focus Ring */}
                <div className="p-4 bg-white rounded-xl border border-[#E1E8FF]">
                  <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-3">Default (2px ring, 20% opacity)</p>
                  <div className="flex gap-4">
                    <button className="px-4 py-2 bg-[#172DA1] text-white font-medium rounded-lg ring-2 ring-[#1C6EFF]/20 ring-offset-2">
                      Button
                    </button>
                    <input 
                      type="text" 
                      defaultValue="Input field"
                      className="px-4 py-2 border border-[#1C6EFF] rounded-lg ring-2 ring-[#1C6EFF]/20 text-[#172DA1]"
                    />
                  </div>
                  <p className="mt-3 text-xs text-[#5D688C] font-mono bg-[#F5F7FF] p-2 rounded">
                    ring-2 ring-[#1C6EFF]/20 ring-offset-2
                  </p>
                </div>

                {/* High Contrast Focus */}
                <div className="p-4 bg-white rounded-xl border border-[#E1E8FF]">
                  <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-3">High Contrast (for reduced motion)</p>
                  <div className="flex gap-4">
                    <button className="px-4 py-2 bg-[#172DA1] text-white font-medium rounded-lg outline outline-2 outline-offset-2 outline-[#172DA1]">
                      Button
                    </button>
                    <input 
                      type="text" 
                      defaultValue="Input field"
                      className="px-4 py-2 border-2 border-[#172DA1] rounded-lg text-[#172DA1]"
                    />
                  </div>
                  <p className="mt-3 text-xs text-[#5D688C] font-mono bg-[#F5F7FF] p-2 rounded">
                    outline outline-2 outline-offset-2 outline-[#172DA1]
                  </p>
                </div>

                {/* Focus Within */}
                <div className="p-4 bg-white rounded-xl border border-[#E1E8FF]">
                  <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-3">Focus Within (container focus)</p>
                  <div className="p-3 rounded-xl border border-[#E1E8FF] ring-2 ring-[#1C6EFF]/20 bg-[#F9FBFF]">
                    <div className="flex items-center gap-2">
                      <Search className="w-5 h-5 text-[#1C6EFF]" />
                      <input 
                        type="text" 
                        placeholder="Search..."
                        className="flex-1 bg-transparent outline-none text-[#172DA1]"
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-[#5D688C] font-mono bg-[#F5F7FF] p-2 rounded">
                    focus-within:ring-2 focus-within:ring-[#1C6EFF]/20
                  </p>
                </div>
              </div>
            </div>

            {/* Focus Visible vs Focus */}
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#172DA1]">Focus-Visible Pattern</p>
              
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-[#5D688C]">Show focus ring on:</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setFocusVisible(true)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        focusVisible ? 'bg-[#172DA1] text-white' : 'bg-[#EDF1FF] text-[#5D688C]'
                      }`}
                    >
                      Keyboard Only
                    </button>
                    <button 
                      onClick={() => setFocusVisible(false)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        !focusVisible ? 'bg-[#172DA1] text-white' : 'bg-[#EDF1FF] text-[#5D688C]'
                      }`}
                    >
                      Always
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-[#7A87B2]">Tab through these elements to see focus behavior:</p>
                  <div className="flex flex-wrap gap-3">
                    <button className={`px-4 py-2 bg-[#172DA1] text-white font-medium rounded-lg ${
                      focusVisible 
                        ? 'focus-visible:ring-2 focus-visible:ring-[#1C6EFF]/40 focus-visible:ring-offset-2' 
                        : 'focus:ring-2 focus:ring-[#1C6EFF]/40 focus:ring-offset-2'
                    } outline-none`}>
                      Primary
                    </button>
                    <button className={`px-4 py-2 bg-[#EDF1FF] text-[#172DA1] font-medium rounded-lg ${
                      focusVisible 
                        ? 'focus-visible:ring-2 focus-visible:ring-[#1C6EFF]/40 focus-visible:ring-offset-2' 
                        : 'focus:ring-2 focus:ring-[#1C6EFF]/40 focus:ring-offset-2'
                    } outline-none`}>
                      Secondary
                    </button>
                    <a href="#" className={`px-4 py-2 text-[#1C6EFF] font-medium rounded-lg ${
                      focusVisible 
                        ? 'focus-visible:ring-2 focus-visible:ring-[#1C6EFF]/40' 
                        : 'focus:ring-2 focus:ring-[#1C6EFF]/40'
                    } outline-none`}>
                      Link
                    </a>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#EDF1FF]/50 rounded-lg">
                  <p className="text-xs text-[#5D688C]">
                    <strong className="text-[#172DA1]">Recommendation:</strong> Use <code className="px-1 bg-white rounded">focus-visible</code> instead of <code className="px-1 bg-white rounded">focus</code> to show focus rings only for keyboard users, not mouse clicks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Color Contrast */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Color Contrast
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contrast Ratios */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">WCAG AA Compliant Combinations</p>
              
              <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden">
                <div className="p-4 border-b border-[#E1E8FF] bg-[#F9FBFF]">
                  <div className="grid grid-cols-4 gap-4 text-xs font-bold text-[#7A87B2] uppercase tracking-wider">
                    <span>Combination</span>
                    <span>Ratio</span>
                    <span>Normal Text</span>
                    <span>Large Text</span>
                  </div>
                </div>
                
                {[
                  { bg: '#FFFFFF', fg: '#172DA1', ratio: '10.1:1', name: 'Primary on White' },
                  { bg: '#FFFFFF', fg: '#5D688C', ratio: '5.7:1', name: 'Secondary on White' },
                  { bg: '#FFFFFF', fg: '#7A87B2', ratio: '4.0:1', name: 'Muted on White' },
                  { bg: '#172DA1', fg: '#FFFFFF', ratio: '10.1:1', name: 'White on Primary' },
                  { bg: '#C8102E', fg: '#FFFFFF', ratio: '5.9:1', name: 'White on Red' },
                  { bg: '#EDF1FF', fg: '#172DA1', ratio: '9.2:1', name: 'Primary on Light' },
                  { bg: '#25146F', fg: '#FFFFFF', ratio: '12.4:1', name: 'White on Dark' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 border-b border-[#F5F7FF] last:border-0">
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold" style={{ background: item.bg, color: item.fg, border: item.bg === '#FFFFFF' ? '1px solid #E1E8FF' : 'none' }}>
                          Aa
                        </div>
                        <span className="text-xs text-[#5D688C]">{item.name}</span>
                      </div>
                      <span className="text-sm font-mono font-bold text-[#172DA1]">{item.ratio}</span>
                      <span className="text-xs">
                        {parseFloat(item.ratio) >= 4.5 ? (
                          <span className="flex items-center gap-1 text-[#00C48C]"><CheckCircle className="w-4 h-4" /> Pass</span>
                        ) : (
                          <span className="flex items-center gap-1 text-[#C8102E]"><AlertCircle className="w-4 h-4" /> Fail</span>
                        )}
                      </span>
                      <span className="text-xs">
                        {parseFloat(item.ratio) >= 3 ? (
                          <span className="flex items-center gap-1 text-[#00C48C]"><CheckCircle className="w-4 h-4" /> Pass</span>
                        ) : (
                          <span className="flex items-center gap-1 text-[#C8102E]"><AlertCircle className="w-4 h-4" /> Fail</span>
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Non-Compliant Warning */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Combinations to Avoid</p>
              
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 space-y-4">
                <div className="p-4 bg-[#FEF2F2] rounded-xl border border-[#FECACA]">
                  <p className="text-xs text-[#991B1B] font-bold uppercase tracking-wider mb-3">Do Not Use</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#B1C0EE] flex items-center justify-center text-white text-xs font-bold">
                        Aa
                      </div>
                      <span className="text-sm text-[#5D688C]">White on Disabled (#B1C0EE) — 2.1:1</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FFBC00] flex items-center justify-center text-white text-xs font-bold">
                        Aa
                      </div>
                      <span className="text-sm text-[#5D688C]">White on Yellow (#FFBC00) — 1.7:1</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#ECFDF5] rounded-xl border border-[#A7F3D0]">
                  <p className="text-xs text-[#065F46] font-bold uppercase tracking-wider mb-3">Use Instead</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#B1C0EE] flex items-center justify-center text-[#172DA1] text-xs font-bold">
                        Aa
                      </div>
                      <span className="text-sm text-[#5D688C]">Primary on Disabled — 4.8:1</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FFBC00] flex items-center justify-center text-[#172DA1] text-xs font-bold">
                        Aa
                      </div>
                      <span className="text-sm text-[#5D688C]">Primary on Yellow — 4.3:1</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#7A87B2]">
                  WCAG AA requires 4.5:1 for normal text and 3:1 for large text (18px+ or 14px+ bold).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Keyboard Navigation */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Keyboard Navigation
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Key Bindings */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden">
              <div className="p-4 border-b border-[#E1E8FF] bg-[#F9FBFF]">
                <p className="font-medium text-[#172DA1]">Standard Key Bindings</p>
              </div>
              <div className="p-4 space-y-3">
                {[
                  { key: 'Tab', action: 'Move focus to next interactive element' },
                  { key: 'Shift + Tab', action: 'Move focus to previous element' },
                  { key: 'Enter', action: 'Activate buttons, links, submit forms' },
                  { key: 'Space', action: 'Toggle checkboxes, activate buttons' },
                  { key: 'Escape', action: 'Close modals, dropdowns, cancel' },
                  { key: '↑ ↓', action: 'Navigate within menus, lists, selects' },
                  { key: '← →', action: 'Navigate tabs, sliders, date pickers' },
                  { key: 'Home / End', action: 'Jump to first/last item in list' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <kbd className="px-3 py-1.5 bg-[#F5F7FF] border border-[#E1E8FF] rounded-lg text-xs font-mono font-bold text-[#172DA1] min-w-[100px] text-center shadow-sm">
                      {item.key}
                    </kbd>
                    <span className="text-sm text-[#5D688C]">{item.action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Focus Order */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Focus Order & Skip Links</p>
              
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
                <div className="space-y-4">
                  {/* Skip Link Example */}
                  <div className="relative">
                    <a href="#main" className="absolute -top-2 left-1/2 -translate-x-1/2 px-4 py-2 bg-[#172DA1] text-white text-sm font-medium rounded-lg shadow-lg opacity-0 focus:opacity-100 transition-opacity z-50">
                      Skip to main content
                    </a>
                    <div className="p-4 bg-[#F5F7FF] rounded-lg border border-[#E1E8FF] text-center">
                      <p className="text-xs text-[#7A87B2]">Tab here to reveal skip link</p>
                    </div>
                  </div>

                  {/* Focus Order Diagram */}
                  <div className="p-4 border border-[#E1E8FF] rounded-xl">
                    <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-3">Logical Focus Order</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {['Skip Link', 'Logo', 'Nav Items', 'Search', 'Profile', 'Main Content', 'Sidebar', 'Footer'].map((item, idx) => (
                        <React.Fragment key={idx}>
                          <span className="px-3 py-1 bg-[#EDF1FF] text-[#172DA1] text-xs font-medium rounded-full">
                            {idx + 1}. {item}
                          </span>
                          {idx < 7 && <ArrowRight className="w-4 h-4 text-[#B1C0EE]" />}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-[#EDF1FF]/50 rounded-lg">
                    <p className="text-xs text-[#5D688C]">
                      <strong className="text-[#172DA1]">Rule:</strong> Focus order must match visual reading order (left-to-right, top-to-bottom). Use <code className="px-1 bg-white rounded">tabindex="0"</code> for custom interactive elements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ARIA Patterns */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> ARIA Patterns
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Common ARIA Labels */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] overflow-hidden">
              <div className="p-4 border-b border-[#E1E8FF] bg-[#F9FBFF]">
                <p className="font-medium text-[#172DA1]">Essential ARIA Attributes</p>
              </div>
              <div className="p-4 space-y-4 text-sm">
                {[
                  { attr: 'aria-label', use: 'Provide text alternative for icon-only buttons', example: '<button aria-label="Close">' },
                  { attr: 'aria-expanded', use: 'Indicate if dropdown/accordion is open', example: 'aria-expanded="true"' },
                  { attr: 'aria-hidden', use: 'Hide decorative elements from screen readers', example: '<Icon aria-hidden="true" />' },
                  { attr: 'aria-live', use: 'Announce dynamic content changes', example: 'aria-live="polite"' },
                  { attr: 'aria-describedby', use: 'Link to helper/error text', example: 'aria-describedby="email-error"' },
                  { attr: 'role', use: 'Define element purpose', example: 'role="alert"' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-[#F5F7FF] rounded-lg">
                    <code className="text-xs font-mono font-bold text-[#C8102E]">{item.attr}</code>
                    <p className="text-[#5D688C] mt-1">{item.use}</p>
                    <code className="text-xs font-mono text-[#7A87B2] mt-2 block">{item.example}</code>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Example */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#172DA1]">Accessible Component Example</p>
              
              <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
                <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Accessible Dropdown</p>
                
                <div className="relative">
                  <button 
                    className="w-full flex items-center justify-between px-4 py-3 bg-[#F5F7FF] text-[#172DA1] font-medium rounded-xl border border-[#E1E8FF] focus:outline-none focus:ring-2 focus:ring-[#1C6EFF]/20"
                    aria-expanded="true"
                    aria-haspopup="listbox"
                    aria-labelledby="account-label"
                  >
                    <span>Select account type</span>
                    <ChevronDown className="w-5 h-5 text-[#7A87B2]" />
                  </button>
                  
                  <div 
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-[#E1E8FF] shadow-lg py-2 z-10"
                    role="listbox"
                    aria-labelledby="account-label"
                  >
                    {['HSA - Health Savings', 'FSA - Flexible Spending', 'HRA - Reimbursement'].map((option, idx) => (
                      <div 
                        key={idx}
                        role="option"
                        aria-selected={idx === 0}
                        tabIndex={0}
                        className={`px-4 py-2 cursor-pointer ${idx === 0 ? 'bg-[#EDF1FF] text-[#172DA1]' : 'text-[#5D688C] hover:bg-[#F5F7FF]'}`}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#F5F7FF] rounded-lg">
                  <p className="text-xs font-mono text-[#5D688C] whitespace-pre-wrap">{`<button
  aria-expanded="true"
  aria-haspopup="listbox"
  aria-labelledby="account-label"
>
  
<div role="listbox">
  <div role="option" aria-selected="true">`}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Screen Reader Text */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Visually Hidden Text
          </h3>
          
          <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-[#172DA1] mb-4">SR-Only Utility Class</p>
                <div className="p-4 bg-[#F5F7FF] rounded-lg font-mono text-xs text-[#5D688C]">
                  <pre>{`.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}`}</pre>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-[#172DA1] mb-4">Usage Examples</p>
                <div className="space-y-4">
                  <div className="p-3 border border-[#E1E8FF] rounded-lg">
                    <p className="text-xs text-[#7A87B2] mb-2">Icon-only button:</p>
                    <button className="p-2 bg-[#EDF1FF] rounded-lg">
                      <X className="w-5 h-5 text-[#172DA1]" aria-hidden="true" />
                      <span className="sr-only">Close dialog</span>
                    </button>
                    <code className="block mt-2 text-xs text-[#7A87B2]">&lt;span class="sr-only"&gt;Close&lt;/span&gt;</code>
                  </div>
                  
                  <div className="p-3 border border-[#E1E8FF] rounded-lg">
                    <p className="text-xs text-[#7A87B2] mb-2">Badge with context:</p>
                    <span className="px-2 py-1 bg-[#C8102E] text-white text-xs font-bold rounded-full">
                      3 <span className="sr-only">unread notifications</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reduced Motion */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Reduced Motion Support
          </h3>
          
          <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-[#172DA1] mb-4">Respecting User Preferences</p>
                <div className="p-4 bg-[#F5F7FF] rounded-lg font-mono text-xs text-[#5D688C]">
                  <pre>{`/* Default animation */
.animated {
  transition: transform 300ms;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .animated {
    transition: none;
  }
}`}</pre>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-[#172DA1] mb-4">Tailwind Implementation</p>
                <div className="p-4 bg-[#F5F7FF] rounded-lg font-mono text-xs text-[#5D688C]">
                  <pre>{`<!-- Motion-safe animation -->
<div class="
  motion-safe:animate-pulse
  motion-reduce:animate-none
">

<!-- Instant transitions for reduced -->
<button class="
  transition-transform
  motion-reduce:transition-none
">`}</pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Checklist */}
        <div className="p-6 bg-gradient-to-br from-[#172DA1] to-[#25146F] rounded-2xl text-white">
          <h4 className="font-bold text-xl mb-6">Accessibility Checklist</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="text-sm font-bold text-white/80 uppercase tracking-wider">Keyboard</p>
              {[
                'All interactive elements are focusable',
                'Focus order matches visual order',
                'Focus is visible on all elements',
                'No keyboard traps',
                'Skip link to main content',
              ].map((item, idx) => (
                <label key={idx} className="flex items-center gap-3 text-sm text-white/90">
                  <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  {item}
                </label>
              ))}
            </div>
            <div className="space-y-3">
              <p className="text-sm font-bold text-white/80 uppercase tracking-wider">Visual</p>
              {[
                'Color contrast meets WCAG AA (4.5:1)',
                'Information not conveyed by color alone',
                'Text resizes up to 200% without loss',
                'Focus indicators are clearly visible',
                'Touch targets are at least 44x44px',
              ].map((item, idx) => (
                <label key={idx} className="flex items-center gap-3 text-sm text-white/90">
                  <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  {item}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </div>
  );
};

export default DSAccessibility;
