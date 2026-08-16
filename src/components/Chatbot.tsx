import React, { useState, useRef, useEffect } from 'react';
import { AppView } from '../types';
import { 
  Bot, 
  X, 
  Send, 
  RotateCcw, 
  ChevronDown, 
  Sparkles, 
  ArrowUpRight, 
  MessageSquare,
  HelpCircle
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  suggestedView?: AppView;
  suggestedViewLabel?: string;
}

interface ChatbotProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
}

export const Chatbot: React.FC<ChatbotProps> = ({ activeView, setActiveView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: "👋 Hi! I'm your **FoodFunda AI Assistant**. Ask me anything about optical tray scanning, listing extra food, finding verified NGOs, or carbon impact metrics!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const quickPrompts = [
    { label: "📸 How to scan prep?", query: "How do I scan kitchen prep or plate waste?" },
    { label: "🤝 NGO rescue dispatch", query: "How does surplus food get routed to nearby NGOs?" },
    { label: "📊 Explain carbon metrics", query: "What carbon & waste metrics are tracked in Analytics?" },
    { label: "👤 Platform roles", query: "What are the different roles in FoodFunda?" },
  ];

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      scrollToBottom();
    }
  }, [isOpen, messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: Message = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
          activeView,
        }),
      });

      let botText = '';
      if (response.ok) {
        const data = await response.json();
        botText = data.reply;
      }

      if (!botText) {
        // Intelligent Client-Side Assistant Fallback for Vercel Static Hosting
        const lowerMsg = query.toLowerCase();
        if (lowerMsg.includes("scan") || lowerMsg.includes("prep") || lowerMsg.includes("kitchen") || lowerMsg.includes("camera") || lowerMsg.includes("upload")) {
          botText = "To scan food or kitchen prep:\n\n1. Go to **Kitchen Operations** from the top navbar.\n2. Click **'Scan Prep / Waste'**.\n3. Upload a photo or capture a live tray snapshot.\n4. FoodFunda's computer vision estimates excess volume in kg and recommends immediate batch scaling adjustments.";
        } else if (lowerMsg.includes("ngo") || lowerMsg.includes("partner") || lowerMsg.includes("bank") || lowerMsg.includes("shelter")) {
          botText = "To connect with local NGO Partners:\n\n1. Visit the **Partners Directory** to view accredited hunger relief hubs.\n2. Filter hubs by live distance or capacity tier (High, Medium, Low).\n3. Check out the **Community Rescue Feed** to view active surplus listings or post a donation pickup.";
        } else if (lowerMsg.includes("claim") || lowerMsg.includes("surplus") || lowerMsg.includes("community") || lowerMsg.includes("feed")) {
          botText = "In the **Community Rescue Feed**:\n\n• Canteens and kitchens can list excess meals with a photo and expiration window.\n• Verified volunteers and pantries can claim listings with 1-click dispatch.";
        } else if (lowerMsg.includes("analytic") || lowerMsg.includes("data") || lowerMsg.includes("co2") || lowerMsg.includes("carbon") || lowerMsg.includes("stat")) {
          botText = "In the **Analytics Hub**, you can monitor:\n\n• **Rescued Volume**: Total kilograms and metric tons saved.\n• **Avoided CO2e**: Environmental emissions prevented.\n• **Recovered Budget**: Cost savings from overprep reduction.\n• **ML Image DB**: Inspect raw optical scans stored in Cloud SQL.";
        } else if (lowerMsg.includes("login") || lowerMsg.includes("phone") || lowerMsg.includes("role") || lowerMsg.includes("account")) {
          botText = "FoodFunda supports multiple operational roles:\n\n• **Mess / Canteen**: Prep tracking & optical tray scanning.\n• **Community / Resident**: Surplus meal claims.\n• **Food Business**: Commercial excess inventory.\n• **Shelter / NGO**: Rapid dispatch and intake.";
        } else {
          botText = "I'm your **FoodFunda AI Assistant**! I can help you with:\n\n• Scanning prep trays & plate waste\n• Routing surplus meals to verified NGOs\n• Tracking environmental CO2e & budget savings\n• Setting up canteen or shelter profiles";
        }
      }

      // Detect view suggestions
      let suggestedView: AppView | undefined;
      let suggestedViewLabel: string | undefined;

      const lowerText = query.toLowerCase();
      if (lowerText.includes('scan') || lowerText.includes('prep') || lowerText.includes('kitchen') || lowerText.includes('operation')) {
        suggestedView = 'operations';
        suggestedViewLabel = 'Open Kitchen Operations 🚀';
      } else if (lowerText.includes('ngo') || lowerText.includes('partner') || lowerText.includes('bank') || lowerText.includes('shelter')) {
        suggestedView = 'partners';
        suggestedViewLabel = 'Explore NGO Partners 🏢';
      } else if (lowerText.includes('claim') || lowerText.includes('surplus') || lowerText.includes('community') || lowerText.includes('feed')) {
        suggestedView = 'community';
        suggestedViewLabel = 'Open Rescue Feed 🍲';
      } else if (lowerText.includes('analytic') || lowerText.includes('data') || lowerText.includes('stat') || lowerText.includes('carbon')) {
        suggestedView = 'analytics';
        suggestedViewLabel = 'Open Analytics Hub 📊';
      }

      const botMsg: Message = {
        id: 'msg-bot-' + Date.now(),
        sender: 'bot',
        text: botText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedView,
        suggestedViewLabel,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      // Fallback for offline/disconnected state
      const fallbackMsg: Message = {
        id: 'msg-bot-' + Date.now(),
        sender: 'bot',
        text: "I'm your **FoodFunda AI Guide**! You can explore **Kitchen Operations** for AI scanning, the **Partners Directory** for local shelters, or **Analytics** for carbon metrics.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedView: 'solution',
        suggestedViewLabel: 'Explore Platform Overview 🌿',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, lIdx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={lIdx} className={line.startsWith('•') || line.startsWith('-') ? 'pl-2 text-slate-200' : ''}>
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="font-bold text-emerald-300">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Toggle Launcher Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {!isOpen && hasUnread && (
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/90 text-white text-xs px-3.5 py-2 rounded-full border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.3)] backdrop-blur-md animate-bounce">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-medium">Need help with FoodFunda?</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle FoodFunda AI Chatbot"
          data-cursor-hover
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-400 to-indigo-500 text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 relative border border-white/20"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-slate-950 font-bold" />
          ) : (
            <>
              <Bot className="w-6 h-6 text-slate-950 font-bold" />
              {hasUnread && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse" />
              )}
            </>
          )}
        </button>
      </div>

      {/* Floating Chat Modal Box */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[420px] h-[550px] max-h-[80vh] bg-slate-950/95 border border-white/15 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px] shadow-[0_0_12px_rgba(16,185,129,0.4)]">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="font-headline font-bold text-sm text-white flex items-center gap-1.5">
                  FoodFunda AI
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                </h3>
                <p className="text-[10px] text-emerald-400 font-mono">Online • AI Guide</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() =>
                  setMessages([
                    {
                      id: 'reset-' + Date.now(),
                      sender: 'bot',
                      text: "Chat cleared! How can I assist you with FoodFunda today?",
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    },
                  ])
                }
                title="Clear History"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Minimize"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Helper Chips */}
          <div className="px-4 py-2 bg-slate-900/60 border-b border-white/5 flex gap-2 overflow-x-auto no-scrollbar scrollbar-none text-[11px]">
            {quickPrompts.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip.query)}
                disabled={loading}
                className="shrink-0 bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/30 text-slate-300 px-3 py-1 rounded-full transition-all whitespace-nowrap text-[11px]"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl shadow-md space-y-1 ${
                    msg.sender === 'user'
                      ? 'bg-emerald-500 text-slate-950 font-medium rounded-br-none shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                      : 'glass-card border-white/10 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <div className="leading-relaxed space-y-1 text-xs">
                    {renderFormattedText(msg.text)}
                  </div>

                  {msg.suggestedView && (
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setActiveView(msg.suggestedView!);
                          setIsOpen(false);
                        }}
                        className="w-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 px-3 py-1.5 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1.5 transition-all shadow"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span>{msg.suggestedViewLabel || 'Jump to Page'}</span>
                      </button>
                    </div>
                  )}
                </div>

                <span className="text-[10px] text-slate-500 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs glass-card p-3 rounded-2xl w-fit">
                <Sparkles className="w-4 h-4 animate-spin text-emerald-400" />
                <span>FoodFunda AI is generating response...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 bg-slate-900/90 border-t border-white/10">
            <div className="flex items-center gap-2 bg-slate-950 border border-white/15 rounded-2xl p-2 focus-within:border-emerald-500/50 transition-colors">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about surplus food rescue..."
                rows={1}
                className="flex-1 bg-transparent border-none outline-none text-white text-xs placeholder:text-slate-500 resize-none max-h-20 px-2"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-40 flex items-center justify-center transition-all shrink-0 font-bold shadow"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-slate-500 text-center mt-1.5 font-mono">
              Powered by Gemini & FoodFunda EcoLogic Knowledge Base
            </p>
          </div>

        </div>
      )}
    </>
  );
};
