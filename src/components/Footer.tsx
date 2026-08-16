import React, { useState } from 'react';
import { AppView } from '../types';
import { ShimmerButton } from './ui/ShimmerButton';
import { 
  Sparkles, 
  Mail, 
  ShieldCheck, 
  Send, 
  X, 
  Heart,
  Globe,
  ExternalLink,
  LifeBuoy
} from 'lucide-react';

interface FooterProps {
  setActiveView: (view: AppView) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView }) => {
  const [showContactModal, setShowContactModal] = useState(false);
  const [supportMessage, setSupportMessage] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [sentStatus, setSentStatus] = useState(false);

  const handleSendSupport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;

    const mailtoUrl = `mailto:swapnoneelmondal@gmail.com?subject=FoodFunda Support Request&body=${encodeURIComponent(
      `From: ${senderEmail || 'FoodFunda User'}\n\nMessage:\n${supportMessage}`
    )}`;
    window.open(mailtoUrl, '_blank');

    setSentStatus(true);
    setTimeout(() => {
      setSentStatus(false);
      setShowContactModal(false);
      setSupportMessage('');
      setSenderEmail('');
    }, 2000);
  };

  return (
    <footer className="bg-slate-950/80 backdrop-blur-2xl text-slate-300 font-body py-12 border-t border-white/10 mt-auto relative z-10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand & Mission */}
        <div className="space-y-4">
          <div 
            onClick={() => setActiveView('solution')}
            className="flex items-center gap-2 cursor-pointer select-none group w-fit"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px]">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px] text-emerald-400">eco</span>
              </div>
            </div>
            <span className="font-headline font-extrabold text-xl text-white tracking-tight">FoodFunda</span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed font-light">
            Empowering institutional dining halls and verified charity networks through autonomous optical classification and zero-loss redistribution.
          </p>

          <div className="pt-1">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              EcoLogic Grid 99.9% Uptime
            </span>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold">Solutions</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => setActiveView('operations')} className="text-slate-400 hover:text-emerald-400 transition-colors">
                Kitchen Operations HUD
              </button>
            </li>
            <li>
              <button onClick={() => setActiveView('analytics')} className="text-slate-400 hover:text-emerald-400 transition-colors">
                Carbon & ESG Analytics
              </button>
            </li>
            <li>
              <button onClick={() => setActiveView('partners')} className="text-slate-400 hover:text-emerald-400 transition-colors">
                Verified NGO Network
              </button>
            </li>
            <li>
              <button onClick={() => setActiveView('community')} className="text-slate-400 hover:text-emerald-400 transition-colors">
                Community Rescue Portal
              </button>
            </li>
          </ul>
        </div>

        {/* Compliance & Policy */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold">Governance & Safety</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a 
                href="#privacy" 
                onClick={(e) => { e.preventDefault(); alert("FoodFunda Privacy: 256-bit encrypted data protocol."); }}
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                Privacy & Data Encryption
              </a>
            </li>
            <li>
              <a 
                href="#terms" 
                onClick={(e) => { e.preventDefault(); alert("Terms: HACCP safety standards for perishable redistribution."); }}
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                HACCP Safety Terms
              </a>
            </li>
            <li>
              <button onClick={() => setActiveView('solution')} className="text-slate-400 hover:text-emerald-400 transition-colors">
                UN SDG 2, 12, 13 Framework
              </button>
            </li>
          </ul>
        </div>

        {/* Support & Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold">Direct Support</h4>
          <p className="text-xs text-slate-400">
            Need custom deployment assistance or emergency shelter routing?
          </p>
          <ShimmerButton
            onClick={() => setShowContactModal(true)}
            className="w-full py-2 text-xs font-semibold"
            shimmerColor="#34d399"
          >
            <LifeBuoy className="w-3.5 h-3.5 mr-1.5" />
            Contact Developer Support
          </ShimmerButton>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
        <p>© 2026 FoodFunda Inc. All rights reserved.</p>
        <p className="flex items-center gap-1 text-slate-400">
          Crafted with <Heart className="w-3 h-3 text-emerald-400 fill-emerald-400" /> for Zero Food Waste
        </p>
      </div>

      {/* Contact Support Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200 border-white/20">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-headline font-bold text-white flex items-center gap-2">
                  <LifeBuoy className="w-5 h-5 text-emerald-400" />
                  Contact FoodFunda Support
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Direct inquiry to <strong className="text-emerald-300">swapnoneelmondal@gmail.com</strong>
                </p>
              </div>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {sentStatus ? (
              <div className="p-4 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl text-center space-y-2">
                <p className="text-sm font-semibold text-white">Email Client Launched!</p>
                <p className="text-xs text-slate-300">Opening your default mail app.</p>
              </div>
            ) : (
              <form onSubmit={handleSendSupport} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Email</label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="w-full bg-slate-950/80 border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Describe your inquiry or integration query..."
                    className="w-full bg-slate-950/80 border border-white/15 rounded-xl p-3 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
