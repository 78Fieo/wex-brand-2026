import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, Clock, DollarSign, AlertTriangle, Check, 
  Sparkles, ArrowLeft, Search, ShoppingBag, Calendar,
  ChevronRight, Command, Keyboard, Zap, Activity,
  CreditCard, FileText, ExternalLink, TrendingDown
} from 'lucide-react';
import wexLogo from '../../assets/wex_logo_white.svg';

/**
 * ConceptCommandCenter - "The Command Center" Exploration
 * Lindy / Terminal inspired dark mode power-user interface
 * Workflow: FSA Deadline Warning (RX-10)
 */

// Activity feed item
const ActivityItem = ({ item, delay = 0 }) => {
  const iconMap = {
    search: Search,
    calculate: DollarSign,
    check: Check,
    alert: AlertTriangle,
    query: Terminal,
  };
  const Icon = iconMap[item.type] || Activity;

  return (
    <motion.div
      className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <div className={`
        w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0
        ${item.status === 'success' ? 'bg-emerald-500/20' : ''}
        ${item.status === 'warning' ? 'bg-amber-500/20' : ''}
        ${item.status === 'info' ? 'bg-blue-500/20' : ''}
        ${item.status === 'error' ? 'bg-red-500/20' : ''}
      `}>
        <Icon size={14} className={`
          ${item.status === 'success' ? 'text-emerald-400' : ''}
          ${item.status === 'warning' ? 'text-amber-400' : ''}
          ${item.status === 'info' ? 'text-blue-400' : ''}
          ${item.status === 'error' ? 'text-red-400' : ''}
        `} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-300 leading-relaxed">{item.message}</p>
        <p className="text-[10px] text-gray-500 font-mono mt-1">{item.timestamp}</p>
      </div>
    </motion.div>
  );
};

// Balance bar visualization
const BalanceBar = ({ total, remaining, expiring }) => {
  const usedPercent = ((total - remaining) / total) * 100;
  const expiringPercent = (expiring / total) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-400">FSA Balance</span>
        <span className="font-mono text-emerald-400">${remaining.toLocaleString()}</span>
      </div>
      
      <div className="h-3 bg-gray-800 rounded-full overflow-hidden flex">
        <motion.div 
          className="bg-gray-600 h-full"
          initial={{ width: 0 }}
          animate={{ width: `${usedPercent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
        <motion.div 
          className="bg-gradient-to-r from-amber-500 to-red-500 h-full"
          initial={{ width: 0 }}
          animate={{ width: `${expiringPercent}%` }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
        />
      </div>
      
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-gray-600" />
            <span className="text-gray-500">Used</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-red-500" />
            <span className="text-amber-400">At risk</span>
          </div>
        </div>
        <span className="text-gray-500 font-mono">of ${total.toLocaleString()}</span>
      </div>
    </div>
  );
};

// Keyboard shortcut hint
const KeyboardHint = ({ keys, label }) => (
  <div className="flex items-center gap-2 text-xs">
    <div className="flex gap-1">
      {keys.map((key, i) => (
        <kbd key={i} className="px-2 py-1 rounded bg-gray-800 border border-gray-700 text-gray-400 font-mono text-[10px]">
          {key}
        </kbd>
      ))}
    </div>
    <span className="text-gray-500">{label}</span>
  </div>
);

// Spending suggestion card
const SpendingSuggestion = ({ suggestion, index }) => {
  const iconMap = {
    pharmacy: ShoppingBag,
    appointment: Calendar,
    claim: FileText,
  };
  const Icon = iconMap[suggestion.type] || ShoppingBag;

  return (
    <motion.button
      className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-700 hover:border-gray-600 hover:bg-gray-800 transition-all text-left group"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-gray-700 flex items-center justify-center group-hover:bg-gray-600 transition-colors">
          <Icon size={18} className="text-gray-400" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-medium text-white">{suggestion.title}</h4>
            <span className="text-xs font-mono text-emerald-400">~${suggestion.estimate}</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">{suggestion.description}</p>
        </div>
        <ChevronRight size={16} className="text-gray-600 group-hover:text-gray-400 transition-colors mt-3" />
      </div>
    </motion.button>
  );
};

// Command input
const CommandInput = ({ value, onChange, onSubmit }) => (
  <div className="relative">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
      <Command size={14} className="text-gray-500" />
      <span className="text-gray-600 text-xs font-mono">~</span>
    </div>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
      placeholder="Type a command or ask about FSA..."
      className="w-full py-4 pl-16 pr-4 bg-gray-900 border border-gray-700 rounded-xl text-gray-200 placeholder:text-gray-600 font-mono text-sm focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
    />
  </div>
);

const ConceptCommandCenter = ({ onViewChange }) => {
  const [command, setCommand] = useState('');
  const [activityLog, setActivityLog] = useState([]);

  // Mock data
  const fsaData = {
    total: 2500,
    remaining: 1200,
    expiring: 1200,
    deadline: 'December 31, 2025',
    daysRemaining: 22,
  };

  const suggestions = [
    { 
      type: 'pharmacy',
      title: 'Stock up on eligible OTC items',
      description: 'First aid, pain relievers, allergy meds, sunscreen SPF 15+',
      estimate: 200,
    },
    { 
      type: 'appointment',
      title: 'Schedule vision appointment',
      description: 'Eye exam + new glasses or contacts',
      estimate: 450,
    },
    { 
      type: 'claim',
      title: 'File claims for past expenses',
      description: 'Submit any 2025 medical expenses paid out of pocket',
      estimate: 300,
    },
  ];

  // Simulate activity log populating
  useEffect(() => {
    const activities = [
      { type: 'query', message: 'Checking FSA account status...', status: 'info', timestamp: '0.2s' },
      { type: 'search', message: 'Found Health FSA with expiring balance', status: 'warning', timestamp: '0.4s' },
      { type: 'calculate', message: 'Balance at risk: $1,200.00', status: 'warning', timestamp: '0.6s' },
      { type: 'check', message: 'Analyzing spending patterns...', status: 'info', timestamp: '0.8s' },
      { type: 'check', message: 'Generated 3 spending recommendations', status: 'success', timestamp: '1.0s' },
    ];

    const timeouts = activities.map((activity, index) => 
      setTimeout(() => {
        setActivityLog(prev => [...prev, activity]);
      }, (index + 1) * 600)
    );

    return () => timeouts.forEach(t => clearTimeout(t));
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white selection:bg-blue-500/30">
      {/* Noise texture overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-gray-800">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={wexLogo} alt="WEX" className="h-5 opacity-80" />
              <div className="h-5 w-px bg-gray-700" />
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center">
                  <Terminal size={14} className="text-gray-400" />
                </div>
                <div>
                  <h1 className="text-sm font-medium text-white">Command Center</h1>
                  <p className="text-[10px] text-gray-500">FSA Deadline Flow (RX-10)</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <KeyboardHint keys={['⌘', 'K']} label="Command" />
              <KeyboardHint keys={['⌘', 'F']} label="File claim" />
              <button
                onClick={() => onViewChange('explorations')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 text-xs font-medium hover:border-gray-600 hover:text-gray-300 transition-all"
              >
                <ArrowLeft size={12} />
                Back
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="relative z-10 flex h-[calc(100vh-65px)]">
        {/* Sidebar - Activity feed */}
        <aside className="w-80 border-r border-gray-800 flex flex-col">
          <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-gray-500" />
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Activity</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-gray-500">Live</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2">
            {activityLog.map((item, i) => (
              <ActivityItem key={i} item={item} delay={0} />
            ))}
          </div>
        </aside>

        {/* Main area */}
        <main className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto space-y-8">
              {/* Alert banner */}
              <motion.div 
                className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-red-500/10 border border-amber-500/20"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={20} className="text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-lg font-semibold text-white">FSA Balance Expiring</h2>
                      <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold uppercase">
                        {fsaData.daysRemaining} days left
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">
                      Your Health FSA has <span className="font-mono text-amber-400">${fsaData.remaining.toLocaleString()}</span> that 
                      expires <span className="text-white">{fsaData.deadline}</span>. Use it or lose it.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Balance visualization */}
              <motion.div 
                className="p-6 rounded-xl bg-gray-900 border border-gray-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <BalanceBar 
                  total={fsaData.total} 
                  remaining={fsaData.remaining}
                  expiring={fsaData.expiring}
                />
              </motion.div>

              {/* Spending suggestions */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Zap size={14} className="text-emerald-400" />
                    <h3 className="text-sm font-medium text-white">Recommended Actions</h3>
                  </div>
                  <span className="text-xs text-gray-500">
                    Potential spend: <span className="font-mono text-emerald-400">~$950</span>
                  </span>
                </div>
                
                <div className="space-y-3">
                  {suggestions.map((suggestion, i) => (
                    <SpendingSuggestion key={i} suggestion={suggestion} index={i} />
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: ShoppingBag, label: 'FSA Store', shortcut: '⌘1' },
                  { icon: Calendar, label: 'Find providers', shortcut: '⌘2' },
                  { icon: FileText, label: 'File claim', shortcut: '⌘F' },
                ].map((action, i) => (
                  <motion.button
                    key={i}
                    className="p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 transition-all group"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <action.icon size={18} className="text-gray-500 group-hover:text-gray-400" />
                      <kbd className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-500 text-[10px] font-mono">
                        {action.shortcut}
                      </kbd>
                    </div>
                    <p className="text-sm font-medium text-gray-300">{action.label}</p>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Command input bar */}
          <div className="border-t border-gray-800 p-4 bg-gray-900/50">
            <div className="max-w-3xl mx-auto">
              <CommandInput 
                value={command}
                onChange={setCommand}
                onSubmit={() => {}}
              />
            </div>
          </div>
        </main>
      </div>

      {/* Pattern notes - floating */}
      <div className="fixed bottom-20 right-6 z-20">
        <motion.div 
          className="bg-gray-900 border border-gray-800 rounded-lg p-3 shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Patterns</p>
          <div className="space-y-1.5">
            {[
              'Activity feed',
              'Keyboard hints', 
              'Dense data',
            ].map((pattern, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                <span className="text-xs text-gray-400">{pattern}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ConceptCommandCenter;
