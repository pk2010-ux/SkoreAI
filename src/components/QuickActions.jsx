import React from 'react';
import { QUICK_PROMPTS } from '../services/aiService';

export default function QuickActions({ onSelectPrompt, disabled }) {
  return (
    <div className="px-3 py-2 border-b border-white/5 bg-slate-900/20">
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {QUICK_PROMPTS.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectPrompt(item)}
            disabled={disabled}
            className="flex-shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-white/10 hover:border-cyan-500/30 transition-all active:scale-95 disabled:opacity-40"
          >
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}
