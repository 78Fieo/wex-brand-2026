import React, { useState } from 'react';
import { 
  Check, Play, Pause, RotateCcw, ArrowRight, ChevronDown, Plus, X, 
  Loader2, RefreshCw, Bell, Heart, Star, Zap, Upload, Download
} from 'lucide-react';

const DSMotion = () => {
  const [playing, setPlaying] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleAnimation = (key) => {
    setPlaying(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F8FF] p-10 rounded-3xl shadow-sm border border-[#E1E8FF]/60 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#FFBC00]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-[#C8102E]/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <h2 className="text-xl font-semibold uppercase tracking-wider text-[#5D688C] mb-4 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF032B] rounded-full"></span> Motion & Animation
      </h2>
      <p className="text-[#5D688C] mb-10 max-w-2xl">
        Purposeful motion that guides attention and provides feedback. Every animation should have a reason.
      </p>

      <div className="space-y-16">
        {/* Duration & Easing Tokens */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Duration & Easing Tokens
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Duration */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
              <p className="text-sm font-medium text-[#172DA1] mb-4">Duration Scale</p>
              <div className="space-y-4">
                {[
                  { name: 'instant', value: '0ms', use: 'No animation (reduced motion fallback)' },
                  { name: 'fast', value: '150ms', use: 'Micro-interactions, hover states' },
                  { name: 'default', value: '200ms', use: 'Standard transitions' },
                  { name: 'slow', value: '300ms', use: 'Modal enter/exit, complex transitions' },
                  { name: 'slower', value: '500ms', use: 'Page transitions, large reveals' },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-4">
                    <div className="w-24">
                      <code className="text-xs font-mono font-bold text-[#C8102E]">{item.name}</code>
                      <p className="text-xs text-[#7A87B2]">{item.value}</p>
                    </div>
                    <div className="flex-1 h-2 bg-[#EDF1FF] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] rounded-full animate-pulse"
                        style={{ 
                          width: item.value === '0ms' ? '5%' : 
                                 item.value === '150ms' ? '20%' : 
                                 item.value === '200ms' ? '35%' : 
                                 item.value === '300ms' ? '55%' : '80%' 
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-[#7A87B2] w-40">{item.use}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Easing */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
              <p className="text-sm font-medium text-[#172DA1] mb-4">Easing Curves</p>
              <div className="space-y-4">
                {[
                  { name: 'ease-out', value: 'cubic-bezier(0, 0, 0.2, 1)', use: 'Elements entering (default)' },
                  { name: 'ease-in', value: 'cubic-bezier(0.4, 0, 1, 1)', use: 'Elements exiting' },
                  { name: 'ease-in-out', value: 'cubic-bezier(0.4, 0, 0.2, 1)', use: 'Elements moving position' },
                  { name: 'spring', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', use: 'Playful interactions' },
                ].map((item) => (
                  <div key={item.name} className="p-3 bg-[#F5F7FF] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-xs font-mono font-bold text-[#C8102E]">{item.name}</code>
                      <span className="text-xs text-[#7A87B2]">{item.use}</span>
                    </div>
                    <code className="text-[10px] text-[#7A87B2] font-mono">{item.value}</code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Hover & Focus Transitions */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Hover & Focus Transitions
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Scale on Hover */}
            <div className="space-y-3">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Scale</p>
              <button className="w-full p-6 bg-white rounded-2xl border border-[#E1E8FF] shadow-sm hover:scale-105 hover:shadow-md transition-all duration-200 ease-out">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#172DA1] to-[#1C6EFF] mx-auto mb-2"></div>
                <span className="text-sm text-[#172DA1] font-medium">Hover me</span>
              </button>
              <code className="text-[10px] text-[#7A87B2] font-mono block">hover:scale-105</code>
            </div>

            {/* Lift on Hover */}
            <div className="space-y-3">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Lift</p>
              <button className="w-full p-6 bg-white rounded-2xl border border-[#E1E8FF] shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ease-out">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#FF032B] mx-auto mb-2"></div>
                <span className="text-sm text-[#172DA1] font-medium">Hover me</span>
              </button>
              <code className="text-[10px] text-[#7A87B2] font-mono block">hover:-translate-y-1</code>
            </div>

            {/* Glow on Hover */}
            <div className="space-y-3">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Glow</p>
              <button className="w-full p-6 bg-white rounded-2xl border border-[#E1E8FF] shadow-sm hover:shadow-[0_0_20px_rgba(28,110,255,0.3)] hover:border-[#1C6EFF]/30 transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] mx-auto mb-2"></div>
                <span className="text-sm text-[#172DA1] font-medium">Hover me</span>
              </button>
              <code className="text-[10px] text-[#7A87B2] font-mono block">hover:shadow-glow</code>
            </div>

            {/* Color Shift */}
            <div className="space-y-3">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider">Color Shift</p>
              <button className="w-full p-6 bg-[#EDF1FF] rounded-2xl border border-[#E1E8FF] hover:bg-[#172DA1] group transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-[#172DA1] group-hover:bg-white mx-auto mb-2 transition-colors"></div>
                <span className="text-sm text-[#172DA1] group-hover:text-white font-medium transition-colors">Hover me</span>
              </button>
              <code className="text-[10px] text-[#7A87B2] font-mono block">hover:bg-primary</code>
            </div>
          </div>
        </section>

        {/* Button Micro-interactions */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Button Micro-interactions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Arrow Slide */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Arrow Slide</p>
              <button className="px-6 py-3 bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] text-white font-medium rounded-xl inline-flex items-center gap-2 group">
                Get Started 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Icon Rotate */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Icon Rotate</p>
              <button className="px-6 py-3 bg-[#EDF1FF] text-[#172DA1] font-medium rounded-xl inline-flex items-center gap-2 group hover:bg-[#D2DDFF] transition-colors">
                <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                Refresh
              </button>
            </div>

            {/* Press Effect */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Press Effect</p>
              <button className="px-6 py-3 bg-gradient-to-r from-[#C8102E] to-[#FF032B] text-white font-medium rounded-xl active:scale-95 transition-transform">
                Click Me
              </button>
            </div>

            {/* Loading State */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Loading State</p>
              <button 
                onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
                disabled={loading}
                className="px-6 py-3 bg-[#172DA1] text-white font-medium rounded-xl inline-flex items-center gap-2 disabled:opacity-70 transition-opacity"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Upload
                  </>
                )}
              </button>
            </div>

            {/* Success Flash */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Success Flash</p>
              <button 
                onClick={(e) => {
                  const btn = e.currentTarget;
                  btn.classList.add('animate-success');
                  setTimeout(() => btn.classList.remove('animate-success'), 600);
                }}
                className="px-6 py-3 bg-[#00C48C] text-white font-medium rounded-xl inline-flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                Save Changes
              </button>
            </div>

            {/* Favorite Toggle */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Favorite Toggle</p>
              <button 
                onClick={(e) => {
                  const icon = e.currentTarget.querySelector('svg');
                  icon.classList.toggle('fill-[#C8102E]');
                  icon.classList.toggle('text-[#C8102E]');
                  icon.classList.add('animate-bounce-once');
                  setTimeout(() => icon.classList.remove('animate-bounce-once'), 300);
                }}
                className="p-3 bg-[#FFF0F2] rounded-xl"
              >
                <Heart className="w-6 h-6 text-[#B1C0EE] transition-colors" />
              </button>
            </div>
          </div>
        </section>

        {/* Enter/Exit Animations */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Enter / Exit Animations
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Modal Animation */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-[#172DA1]">Modal Enter/Exit</p>
                <button 
                  onClick={() => setShowModal(!showModal)}
                  className="px-3 py-1.5 text-xs font-medium bg-[#EDF1FF] text-[#172DA1] rounded-lg hover:bg-[#D2DDFF] transition-colors"
                >
                  {showModal ? 'Hide' : 'Show'}
                </button>
              </div>
              
              <div className="relative h-48 bg-[#F5F7FF] rounded-xl overflow-hidden">
                {/* Backdrop */}
                <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${showModal ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}></div>
                
                {/* Modal */}
                <div className={`absolute inset-4 bg-white rounded-xl shadow-2xl flex items-center justify-center transition-all duration-300 ${
                  showModal 
                    ? 'opacity-100 scale-100 translate-y-0' 
                    : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
                }`}>
                  <div className="text-center">
                    <p className="text-sm font-medium text-[#172DA1]">Modal Content</p>
                    <p className="text-xs text-[#7A87B2]">Scale + Fade + Slide</p>
                  </div>
                </div>
              </div>
              
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">
                scale-100 opacity-100 translate-y-0 → scale-95 opacity-0 translate-y-4
              </code>
            </div>

            {/* Toast Animation */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-[#172DA1]">Toast Notification</p>
                <button 
                  onClick={() => { setShowToast(true); setTimeout(() => setShowToast(false), 3000); }}
                  className="px-3 py-1.5 text-xs font-medium bg-[#EDF1FF] text-[#172DA1] rounded-lg hover:bg-[#D2DDFF] transition-colors"
                >
                  Trigger
                </button>
              </div>
              
              <div className="relative h-48 bg-[#F5F7FF] rounded-xl overflow-hidden">
                {/* Toast */}
                <div className={`absolute bottom-4 right-4 left-4 bg-[#172DA1] text-white p-4 rounded-xl shadow-lg flex items-center gap-3 transition-all duration-300 ${
                  showToast 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-4 pointer-events-none'
                }`}>
                  <Check className="w-5 h-5 text-[#00C48C]" />
                  <span className="text-sm">Changes saved successfully</span>
                </div>
              </div>
              
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">
                opacity-0 translate-y-4 → opacity-100 translate-y-0
              </code>
            </div>

            {/* Accordion Animation */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
              <p className="text-sm font-medium text-[#172DA1] mb-4">Accordion Expand</p>
              
              <details className="group">
                <summary className="flex items-center justify-between p-3 bg-[#F5F7FF] rounded-lg cursor-pointer list-none">
                  <span className="text-sm text-[#172DA1]">Click to expand</span>
                  <ChevronDown className="w-5 h-5 text-[#7A87B2] group-open:rotate-180 transition-transform duration-300" />
                </summary>
                <div className="p-3 text-sm text-[#5D688C] animate-accordion-down">
                  Content smoothly reveals with height animation. This uses CSS grid for smooth height transitions.
                </div>
              </details>
              
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">
                grid-rows-[0fr] → grid-rows-[1fr]
              </code>
            </div>

            {/* List Stagger */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-[#172DA1]">List Stagger</p>
                <button 
                  onClick={() => toggleAnimation('list')}
                  className="px-3 py-1.5 text-xs font-medium bg-[#EDF1FF] text-[#172DA1] rounded-lg hover:bg-[#D2DDFF] transition-colors"
                >
                  {playing.list ? 'Reset' : 'Play'}
                </button>
              </div>
              
              <div className="space-y-2">
                {[1, 2, 3, 4].map((item, idx) => (
                  <div 
                    key={item}
                    className={`p-3 bg-[#F5F7FF] rounded-lg flex items-center gap-3 transition-all duration-300 ${
                      playing.list 
                        ? 'opacity-100 translate-x-0' 
                        : 'opacity-0 -translate-x-4'
                    }`}
                    style={{ transitionDelay: playing.list ? `${idx * 75}ms` : '0ms' }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#EDF1FF]"></div>
                    <span className="text-sm text-[#5D688C]">Item {item}</span>
                  </div>
                ))}
              </div>
              
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">
                delay: index * 75ms
              </code>
            </div>
          </div>
        </section>

        {/* Loading Animations */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Loading Animations
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Spinner */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Spinner</p>
              <Loader2 className="w-8 h-8 text-[#1C6EFF] animate-spin mx-auto" />
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">animate-spin</code>
            </div>

            {/* Pulse */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Pulse</p>
              <div className="w-12 h-12 rounded-xl bg-[#EDF1FF] animate-pulse mx-auto"></div>
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">animate-pulse</code>
            </div>

            {/* Bounce */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Bounce</p>
              <div className="flex justify-center gap-1">
                {[0, 1, 2].map((i) => (
                  <div 
                    key={i}
                    className="w-3 h-3 rounded-full bg-[#1C6EFF] animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  ></div>
                ))}
              </div>
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">animate-bounce</code>
            </div>

            {/* Progress */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Progress</p>
              <div className="h-2 bg-[#EDF1FF] rounded-full overflow-hidden">
                <div className="h-full w-1/2 bg-gradient-to-r from-[#172DA1] to-[#1C6EFF] rounded-full animate-progress"></div>
              </div>
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">animate-progress</code>
            </div>
          </div>
        </section>

        {/* Attention Seekers */}
        <section>
          <h3 className="text-sm font-bold text-[#7A87B2] uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1C6EFF]"></span> Attention Seekers
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Ping */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Notification Ping</p>
              <div className="relative inline-block">
                <Bell className="w-8 h-8 text-[#5D688C]" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#C8102E] rounded-full">
                  <span className="absolute inset-0 rounded-full bg-[#C8102E] animate-ping"></span>
                </span>
              </div>
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">animate-ping</code>
            </div>

            {/* Shake */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Error Shake</p>
              <button 
                onClick={(e) => {
                  e.currentTarget.classList.add('animate-shake');
                  setTimeout(() => e.currentTarget.classList.remove('animate-shake'), 500);
                }}
                className="px-6 py-2 bg-[#C8102E] text-white font-medium rounded-xl"
              >
                Click me
              </button>
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">animate-shake</code>
            </div>

            {/* Wiggle */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Wiggle</p>
              <div className="inline-block animate-wiggle">
                <Star className="w-8 h-8 text-[#FFBC00] fill-[#FFBC00]" />
              </div>
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">animate-wiggle</code>
            </div>

            {/* Pulse Ring */}
            <div className="bg-white rounded-2xl border border-[#E1E8FF] p-6 text-center">
              <p className="text-xs text-[#7A87B2] uppercase tracking-wider mb-4">Pulse Ring</p>
              <div className="relative inline-flex items-center justify-center">
                <span className="absolute w-16 h-16 rounded-full bg-[#1C6EFF]/20 animate-ping"></span>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1C6EFF] to-[#172DA1] flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
              </div>
              <code className="text-[10px] text-[#7A87B2] font-mono block mt-3">ring + animate-ping</code>
            </div>
          </div>
        </section>

        {/* CSS Keyframes Reference */}
        <div className="p-6 bg-[#172DA1] rounded-2xl text-white">
          <h4 className="font-bold text-lg mb-4">Custom Keyframes Reference</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            <div>
              <p className="text-white/60 mb-2">tailwind.config.js</p>
              <pre className="p-4 bg-white/10 rounded-lg overflow-x-auto">{`animation: {
  'accordion-down': 'accordion 300ms ease-out',
  'shake': 'shake 500ms ease-in-out',
  'wiggle': 'wiggle 1s ease-in-out infinite',
  'progress': 'progress 2s ease-in-out infinite',
}

keyframes: {
  accordion: {
    '0%': { height: 0, opacity: 0 },
    '100%': { height: 'var(--height)', opacity: 1 }
  },
  shake: {
    '0%, 100%': { transform: 'translateX(0)' },
    '25%': { transform: 'translateX(-4px)' },
    '75%': { transform: 'translateX(4px)' }
  },
  wiggle: {
    '0%, 100%': { transform: 'rotate(-3deg)' },
    '50%': { transform: 'rotate(3deg)' }
  }
}`}</pre>
            </div>
            <div>
              <p className="text-white/60 mb-2">Best Practices</p>
              <ul className="space-y-2 text-white/90">
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" /> Use ease-out for enter, ease-in for exit</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" /> Keep durations under 400ms for UI interactions</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" /> Always respect prefers-reduced-motion</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" /> Stagger delays: 50-100ms between items</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" /> Avoid infinite animations for non-loading states</li>
                <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" /> Use GPU-accelerated properties (transform, opacity)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 500ms ease-in-out; }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        .animate-wiggle { animation: wiggle 1s ease-in-out infinite; }
        
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-progress { animation: progress 2s ease-in-out infinite; }
        
        @keyframes bounce-once {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
        .animate-bounce-once { animation: bounce-once 300ms ease-out; }
        
        @keyframes success-flash {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0, 196, 140, 0); }
          50% { box-shadow: 0 0 0 8px rgba(0, 196, 140, 0.3); }
        }
        .animate-success { animation: success-flash 600ms ease-out; }

        .animate-accordion-down {
          animation: accordion-down 300ms ease-out;
        }
        @keyframes accordion-down {
          0% { opacity: 0; transform: translateY(-8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default DSMotion;
