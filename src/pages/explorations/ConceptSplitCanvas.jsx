import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileX, Upload, Send, Sparkles, ArrowLeft, X, Check,
  FileText, Mail, Copy, ExternalLink, AlertCircle,
  ChevronRight, Clock, DollarSign, Building
} from 'lucide-react';
import wexLogo from '../../assets/wex_logo_red.svg';

/**
 * ConceptSplitCanvas - "The Split Canvas" Exploration
 * ChatGPT Canvas / Cursor inspired split-view layout
 * Workflow: Claim Denied (RX-01)
 */

// Chat message component
const ChatMessage = ({ message, isLast }) => {
  const isUser = message.role === 'user';
  
  return (
    <motion.div 
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`max-w-[85%] ${isUser ? 'order-2' : ''}`}>
        {!isUser && (
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] flex items-center justify-center">
              <Sparkles size={12} className="text-white" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#7A87B2]">
              WEX Assistant
            </span>
          </div>
        )}
        
        <div className={`
          rounded-2xl p-4
          ${isUser 
            ? 'bg-[#172DA1] text-white rounded-br-md' 
            : 'bg-white border border-[#E1E8FF] text-[#5D688C] shadow-sm'
          }
        `}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
          
          {/* Action chips */}
          {message.actions && (
            <div className="flex flex-wrap gap-2 mt-4">
              {message.actions.map((action, i) => (
                <button
                  key={i}
                  className={`
                    inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold
                    transition-all duration-200
                    ${i === 0 
                      ? 'bg-[#7C3AED] text-white hover:bg-[#6D28D9]' 
                      : 'bg-[#F5F7FF] text-[#5D688C] border border-[#E1E8FF] hover:border-[#7C3AED]/30'
                    }
                  `}
                >
                  {action.icon && <action.icon size={12} />}
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {isUser && (
          <p className="text-[10px] text-[#9AA3C2] mt-1 text-right">Just now</p>
        )}
      </div>
    </motion.div>
  );
};

// Artifact panel component
const ArtifactPanel = ({ claim, documents, onUpload, onClose }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [isDragging, setIsDragging] = useState(false);

  return (
    <motion.div 
      className="h-full flex flex-col bg-white border-l border-[#E1E8FF]"
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#E1E8FF] bg-gradient-to-r from-[#FAFAFF] to-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FEF2F2] to-[#FECACA] flex items-center justify-center">
            <FileX className="w-5 h-5 text-[#DC2626]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#172DA1]">Claim #{claim.id}</h3>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626] text-[10px] font-bold uppercase">
                Denied
              </span>
              <span className="text-xs text-[#7A87B2]">{claim.date}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-[#F5F7FF] flex items-center justify-center transition-colors"
        >
          <X size={16} className="text-[#7A87B2]" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E1E8FF]">
        {['details', 'documents', 'history'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              flex-1 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors
              ${activeTab === tab 
                ? 'text-[#7C3AED] border-b-2 border-[#7C3AED] bg-[#F5F3FF]' 
                : 'text-[#7A87B2] hover:text-[#5D688C] hover:bg-[#F5F7FF]'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5">
        <AnimatePresence mode="wait">
          {activeTab === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Amount */}
              <div className="p-4 rounded-xl bg-[#F5F7FF] border border-[#E1E8FF]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2] mb-1">
                      Claim Amount
                    </p>
                    <p className="text-2xl font-bold text-[#172DA1]">{claim.amount}</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-[#E1E8FF]" />
                </div>
              </div>

              {/* Provider */}
              <div className="p-4 rounded-xl bg-white border border-[#E1E8FF]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EDF1FF] flex items-center justify-center">
                    <Building className="w-5 h-5 text-[#5D688C]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A87B2] mb-1">
                      Provider
                    </p>
                    <p className="text-sm font-bold text-[#172DA1]">{claim.provider}</p>
                    <p className="text-xs text-[#7A87B2]">{claim.serviceDate}</p>
                  </div>
                </div>
              </div>

              {/* Denial reason */}
              <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA]">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] mb-1">
                      Denial Reason
                    </p>
                    <p className="text-sm text-[#991B1B]">{claim.denialReason}</p>
                  </div>
                </div>
              </div>

              {/* Reversal probability */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#F0FDF4] to-[#DCFCE7] border border-[#BBF7D0]">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    Reversal Probability
                  </p>
                  <span className="text-lg font-bold text-[#059669]">73%</span>
                </div>
                <div className="h-2 bg-white rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-[#059669] to-[#34D399] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '73%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <p className="text-xs text-[#065F46] mt-2">
                  Similar denials reversed when itemized statement uploaded
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'documents' && (
            <motion.div
              key="documents"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Upload dropzone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => { e.preventDefault(); setIsDragging(false); onUpload(); }}
                className={`
                  p-8 rounded-xl border-2 border-dashed text-center transition-all cursor-pointer
                  ${isDragging 
                    ? 'border-[#7C3AED] bg-[#F5F3FF]' 
                    : 'border-[#E1E8FF] hover:border-[#7C3AED]/50 hover:bg-[#F5F7FF]'
                  }
                `}
              >
                <motion.div
                  animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
                  className="w-12 h-12 rounded-full bg-[#EDF1FF] flex items-center justify-center mx-auto mb-3"
                >
                  <Upload className={`w-6 h-6 ${isDragging ? 'text-[#7C3AED]' : 'text-[#7A87B2]'}`} />
                </motion.div>
                <p className="text-sm font-medium text-[#5D688C] mb-1">
                  Drop itemized statement here
                </p>
                <p className="text-xs text-[#9AA3C2]">
                  or click to browse • PDF, JPG, PNG
                </p>
              </div>

              {/* Existing documents */}
              {documents.map((doc, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#E1E8FF] hover:border-[#7C3AED]/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EDF1FF] flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#5D688C]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#172DA1] truncate">{doc.name}</p>
                    <p className="text-xs text-[#9AA3C2]">{doc.size} • {doc.date}</p>
                  </div>
                  <span className={`
                    px-2 py-1 rounded-full text-[10px] font-bold uppercase
                    ${doc.status === 'accepted' 
                      ? 'bg-[#ECFDF5] text-[#059669]' 
                      : 'bg-[#FEF2F2] text-[#DC2626]'
                    }
                  `}>
                    {doc.status}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {[
                { date: 'Dec 28', event: 'Claim submitted', status: 'complete' },
                { date: 'Dec 29', event: 'Under review', status: 'complete' },
                { date: 'Jan 2', event: 'Additional docs requested', status: 'complete' },
                { date: 'Jan 5', event: 'Claim denied', status: 'error' },
                { date: 'Now', event: 'Appeal in progress', status: 'active' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center
                    ${item.status === 'complete' ? 'bg-[#ECFDF5]' : ''}
                    ${item.status === 'error' ? 'bg-[#FEF2F2]' : ''}
                    ${item.status === 'active' ? 'bg-[#EDF1FF]' : ''}
                  `}>
                    {item.status === 'complete' && <Check size={14} className="text-[#059669]" />}
                    {item.status === 'error' && <X size={14} className="text-[#DC2626]" />}
                    {item.status === 'active' && (
                      <motion.div
                        className="w-2 h-2 rounded-full bg-[#1C6EFF]"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#172DA1]">{item.event}</p>
                    <p className="text-xs text-[#9AA3C2]">{item.date}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-[#E1E8FF] bg-[#FAFAFF]">
        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white text-sm font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
          <Upload size={16} />
          Upload & Submit for Appeal
        </button>
      </div>
    </motion.div>
  );
};

// Email template card
const EmailTemplateCard = ({ provider, date }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      className="mt-4 rounded-xl border border-[#E1E8FF] overflow-hidden bg-white"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="px-4 py-3 bg-[#F5F7FF] border-b border-[#E1E8FF] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Mail size={14} className="text-[#7A87B2]" />
          <span className="text-xs font-bold text-[#5D688C]">Draft Email Template</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-white transition-colors"
          >
            {copied ? <Check size={14} className="text-[#059669]" /> : <Copy size={14} className="text-[#7A87B2]" />}
          </button>
          <button className="p-1.5 rounded-lg hover:bg-white transition-colors">
            <ExternalLink size={14} className="text-[#7A87B2]" />
          </button>
        </div>
      </div>
      <div className="p-4 font-mono text-xs text-[#5D688C] space-y-2">
        <p><span className="text-[#9AA3C2]">Subject:</span> Request for Itemized Statement - {date}</p>
        <div className="h-px bg-[#E1E8FF]" />
        <p>Hi,</p>
        <p>I'm requesting an itemized statement for my visit on {date} for insurance reimbursement. Please include procedure codes, individual charges, and provider NPI if possible.</p>
        <p>Patient: Sarah Jenkins<br/>DOB: [on file]</p>
        <p>Thank you!</p>
      </div>
    </motion.div>
  );
};

const ConceptSplitCanvas = ({ onViewChange }) => {
  const [showArtifact, setShowArtifact] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Mock data
  const claimData = {
    id: '9471',
    amount: '$340.00',
    provider: 'Dental Excellence',
    serviceDate: 'Dec 15, 2025',
    date: 'Dec 28, 2025',
    denialReason: 'Documentation insufficient - Itemized statement required showing individual procedure codes and charges.',
  };

  const documents = [
    { name: 'receipt_dental.pdf', size: '245 KB', date: 'Dec 28', status: 'rejected' },
  ];

  // Initial conversation
  useEffect(() => {
    const initialMessages = [
      {
        role: 'user',
        text: 'My claim was denied',
      },
      {
        role: 'assistant',
        text: `I see claim #9471 ($340.00 - Dental Excellence) was denied.\n\nReason: "Documentation insufficient"\n\n📊 73% of similar denials are reversed when users upload an itemized statement instead of just a receipt.\n\nWant me to help you appeal?`,
        actions: [
          { label: 'Upload itemized statement', icon: Upload },
          { label: 'Request from provider', icon: Mail },
          { label: 'View denial details', icon: FileX },
        ],
      },
    ];
    
    setMessages(initialMessages);
    
    // Show artifact panel after delay
    setTimeout(() => setShowArtifact(true), 1000);
  }, []);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text: inputValue }]);
    setInputValue('');
    
    // Simulate response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: "I can help you request the right document from Dental Excellence. Here's a draft email you can send:",
        showEmailTemplate: true,
        actions: [
          { label: 'Copy to clipboard', icon: Copy },
          { label: 'Email this to me', icon: Mail },
          { label: 'I already have the doc', icon: Check },
        ],
      }]);
    }, 1000);
  };

  return (
    <div className="h-screen flex flex-col bg-[#FDFDFF] selection:bg-[#7C3AED]/20">
      {/* Header */}
      <header className="flex-shrink-0 px-6 py-4 border-b border-[#E1E8FF] bg-white/80 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={wexLogo} alt="WEX" className="h-6" />
            <div className="h-6 w-px bg-[#E1E8FF]" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-[#172DA1]">The Split Canvas</h1>
                <p className="text-[10px] text-[#7A87B2]">Claim Denied Flow (RX-01)</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => onViewChange('explorations')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F7FF] border border-[#E1E8FF] text-[#5D688C] text-sm font-medium hover:border-[#7C3AED]/30 transition-all"
          >
            <ArrowLeft size={14} />
            Back
          </button>
        </div>
      </header>

      {/* Main content - split view */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat panel */}
        <div className={`flex flex-col transition-all duration-500 ${showArtifact ? 'w-[60%]' : 'w-full'}`}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, i) => (
              <div key={i}>
                <ChatMessage message={msg} isLast={i === messages.length - 1} />
                {msg.showEmailTemplate && (
                  <div className="ml-8">
                    <EmailTemplateCard provider={claimData.provider} date={claimData.serviceDate} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex-shrink-0 p-4 border-t border-[#E1E8FF] bg-white">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F7FF] border border-[#E1E8FF]">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-sm text-[#172DA1] placeholder:text-[#9AA3C2] focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center hover:bg-[#6D28D9] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Artifact panel */}
        <AnimatePresence>
          {showArtifact && (
            <div className="w-[40%] flex-shrink-0">
              <ArtifactPanel 
                claim={claimData}
                documents={documents}
                onUpload={() => {}}
                onClose={() => setShowArtifact(false)}
              />
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Pattern notes bar */}
      <div className="flex-shrink-0 px-6 py-3 border-t border-[#E1E8FF] bg-[#FAFAFF]">
        <div className="flex items-center justify-center gap-8">
          {[
            { label: 'Split View', desc: '60/40 layout' },
            { label: 'Live Artifact', desc: 'Real-time updates' },
            { label: 'Tabbed Context', desc: 'Details, docs, history' },
          ].map((pattern, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#7C3AED]" />
              <span className="text-xs font-bold text-[#5D688C]">{pattern.label}</span>
              <span className="text-[10px] text-[#9AA3C2]">{pattern.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConceptSplitCanvas;
