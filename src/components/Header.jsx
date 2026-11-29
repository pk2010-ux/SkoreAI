import React, { useState } from 'react';
import { 
  Shield, 
  ShieldAlert, 
  Pin, 
  Settings, 
  Minus, 
  X, 
  Sliders, 
  Eye, 
  Maximize2 
} from 'lucide-react';

export default function Header({
  isProtected,
  onToggleProtection,
  isAlwaysOnTop,
  onToggleAlwaysOnTop,
  opacity,
  onChangeOpacity,
  onOpenSettings,
  activeProviderName
}) {
  const [showOpacitySlider, setShowOpacitySlider] = useState(false);

  const handleMinimize = () => {
    window.electronAPI?.minimizeWindow();
  };

  const handleClose = () => {
    window.electronAPI?.closeWindow();
  };

  return (
    <header className="drag-region flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-slate-900/60 select-none">
      {/* Brand & Stealth Status */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
          <span className="font-bold text-[10px] text-white tracking-wider">SK</span>
        </div>
        <span className="font-semibold text-sm text-slate-100 tracking-tight">SkoreAI</span>
        <span className="text-[10px] text-cyan-400 font-mono px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40">
          {activeProviderName}
        </span>
      </div>

      {/* Center Actions: Protection Toggle & Opacity */}
      <div className="no-drag flex items-center gap-1.5">
        <button
          onClick={onToggleProtection}
          title={isProtected ? "Stealth Mode Active: Invisible to Zoom, Teams, Meet & OBS" : "Stealth Mode Disabled: Visible in recordings"}
          className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-all ${
            isProtected 
              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-700/40 hover:bg-emerald-900/60' 
              : 'bg-rose-950/60 text-rose-400 border border-rose-700/40 hover:bg-rose-900/60'
          }`}
        >
          {isProtected ? <Shield size={12} className="text-emerald-400" /> : <ShieldAlert size={12} className="text-rose-400" />}
          <span>{isProtected ? 'Stealth' : 'Visible'}</span>
        </button>

        {/* Opacity Button & Popover */}
        <div className="relative">
          <button
            onClick={() => setShowOpacitySlider(!showOpacitySlider)}
            title="Adjust Window Opacity"
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors"
          >
            <Sliders size={13} />
          </button>

          {showOpacitySlider && (
            <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-white/15 rounded-lg p-2.5 shadow-2xl flex flex-col items-center gap-1.5 w-36">
              <div className="flex justify-between w-full text-[10px] text-slate-400 font-mono">
                <span>Opacity</span>
                <span>{Math.round(opacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.25"
                max="1.0"
                step="0.05"
                value={opacity}
                onChange={(e) => onChangeOpacity(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Pin (Always on top) */}
        <button
          onClick={onToggleAlwaysOnTop}
          title={isAlwaysOnTop ? "Pinned Always on Top" : "Pin Window"}
          className={`p-1.5 rounded-md transition-colors ${
            isAlwaysOnTop ? 'text-cyan-400 bg-cyan-950/50' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Pin size={13} />
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          title="Settings & API Keys"
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors"
        >
          <Settings size={13} />
        </button>
      </div>

      {/* Right Controls: Min, Max, Close */}
      <div className="no-drag flex items-center gap-1">
        <button
          onClick={handleMinimize}
          className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-colors"
        >
          <Minus size={13} />
        </button>
        <button
          onClick={handleClose}
          className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
        >
          <X size={13} />
        </button>
      </div>
    </header>
  );
}
