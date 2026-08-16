import React from 'react';
import { ToastAlert } from '../types';

interface ToastProps {
  toast: ToastAlert | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <div className="fixed top-20 right-4 z-50 bg-slate-900/80 backdrop-blur-2xl border border-white/20 p-4 rounded-xl shadow-2xl shadow-emerald-500/10 max-w-sm toast-enter text-white">
      <div className="flex items-start gap-3">
        <span 
          className="material-symbols-outlined text-emerald-400 shrink-0 mt-0.5" 
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          notifications_active
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-body text-white font-semibold text-sm">{toast.title}</p>
          <p className="font-body text-slate-300 text-xs mt-1 leading-relaxed">{toast.message}</p>
        </div>
        <button 
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Close alert"
        >
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
    </div>
  );
};
