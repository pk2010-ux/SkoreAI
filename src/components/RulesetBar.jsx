import React from 'react';
import { Sparkles, Code2, CheckCircle2, Sigma, Bug, FileText, Bookmark } from 'lucide-react';

const ICON_MAP = {
  Sparkles: Sparkles,
  Code2: Code2,
  CheckCircle2: CheckCircle2,
  Sigma: Sigma,
  Bug: Bug,
  FileText: FileText,
};

export default function RulesetBar({
  rulesets,
  activeRulesetId,
  onSelectRuleset,
  onManageRulesets
}) {
  return (
    <div className="px-3 py-1.5 border-b border-white/5 bg-slate-900/40 flex items-center gap-1.5 overflow-x-auto scrollbar-none select-none">
      <span className="text-[10px] text-slate-400 font-mono flex-shrink-0 mr-0.5">
        Ruleset:
      </span>
      {rulesets.map((r) => {
        const IconComponent = ICON_MAP[r.icon] || Bookmark;
        const isActive = activeRulesetId === r.id;

        return (
          <button
            key={r.id}
            onClick={() => onSelectRuleset(r.id)}
            title={r.description}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium flex-shrink-0 transition-all ${
              isActive
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-950'
                : 'bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            <IconComponent size={11} className={isActive ? 'text-cyan-400' : 'text-slate-400'} />
            <span>{r.name}</span>
          </button>
        );
      })}
    </div>
  );
}
