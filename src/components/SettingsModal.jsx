import React, { useState } from 'react';
import { X, Key, Shield, ExternalLink, Eye, EyeOff, Check, Cpu } from 'lucide-react';
import { PROVIDERS } from '../services/aiService';

export default function SettingsModal({
  isOpen,
  onClose,
  settings,
  onSaveSettings
}) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState(settings.provider || 'gemini');
  const [keys, setKeys] = useState(settings.keys || {});
  const [selectedModel, setSelectedModel] = useState(settings.model || '');
  const [systemPrompt, setSystemPrompt] = useState(
    settings.systemPrompt || 'You are SkoreAI, an intelligent, concise, and helpful desktop AI assistant. When providing mathematical formulas, calculations, or equations, always format them using standard LaTeX: use $...$ for inline math (e.g. $E = mc^2$, $O(n \\log n)$) and $$...$$ for display equations. Format code using markdown code blocks with language tags.'
  );
  const [showKeys, setShowKeys] = useState({});
  const [savedToast, setSavedToast] = useState(false);

  const currentProviderDef = PROVIDERS[activeTab];

  const handleKeyChange = (providerId, value) => {
    setKeys(prev => ({ ...prev, [providerId]: value }));
  };

  const toggleShowKey = (providerId) => {
    setShowKeys(prev => ({ ...prev, [providerId]: !prev[providerId] }));
  };

  const handleSave = () => {
    onSaveSettings({
      provider: activeTab,
      model: selectedModel || currentProviderDef.defaultModel,
      keys: keys,
      systemPrompt: systemPrompt
    });

    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-slate-900 border border-white/15 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-800/40">
          <div className="flex items-center gap-2">
            <Cpu size={16} className="text-cyan-400" />
            <h2 className="font-semibold text-sm text-slate-100">SkoreAI Settings & APIs</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          {/* Provider Selection Tabs */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Select AI Engine
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(PROVIDERS).map((p) => {
                const isSelected = activeTab === p.id;
                const hasKey = Boolean(keys[p.id]?.trim());

                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setActiveTab(p.id);
                      setSelectedModel(p.defaultModel);
                    }}
                    className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-950/40 text-cyan-200 shadow-md shadow-cyan-950/50'
                        : 'border-white/10 bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-semibold text-xs">{p.name}</span>
                      {hasKey && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      )}
                    </div>
                    <span className="text-[10px] text-cyan-400/80 font-mono mt-0.5">
                      {p.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Provider Config */}
          <div className="p-3 rounded-xl bg-slate-800/60 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">{currentProviderDef.name} Setup</span>
              <a
                href={currentProviderDef.keyUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-[11px] text-cyan-400 hover:underline"
              >
                <span>Get Free API Key</span>
                <ExternalLink size={10} />
              </a>
            </div>

            {/* API Key Input */}
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                API Key for {currentProviderDef.name}
              </label>
              <div className="relative">
                <input
                  type={showKeys[activeTab] ? 'text' : 'password'}
                  value={keys[activeTab] || ''}
                  onChange={(e) => handleKeyChange(activeTab, e.target.value)}
                  placeholder={currentProviderDef.keyPlaceholder}
                  className="w-full bg-slate-900 border border-white/15 focus:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 placeholder-slate-500 pr-9 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => toggleShowKey(activeTab)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showKeys[activeTab] ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>

            {/* Model Selection */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] text-slate-400">
                  Model
                </label>
                <span className="text-[10px] text-slate-400">Select preset or type custom</span>
              </div>
              <div className="space-y-1.5">
                <select
                  value={currentProviderDef.models.some(m => m.id === selectedModel) ? selectedModel : 'custom'}
                  onChange={(e) => {
                    if (e.target.value !== 'custom') {
                      setSelectedModel(e.target.value);
                    }
                  }}
                  className="w-full bg-slate-900 border border-white/15 focus:border-cyan-500 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none"
                >
                  {currentProviderDef.models.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                  <option value="custom">✏️ Custom Model ID...</option>
                </select>
                <input
                  type="text"
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value.trim())}
                  placeholder={`e.g. ${currentProviderDef.defaultModel}`}
                  className="w-full bg-slate-900/80 border border-white/10 focus:border-cyan-500 rounded-lg px-3 py-1.5 text-[11px] font-mono text-cyan-300 placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* System Instructions / Persona */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Assistant System Instructions
            </label>
            <textarea
              rows={2}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full bg-slate-800/60 border border-white/10 focus:border-cyan-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none resize-none leading-relaxed"
            />
          </div>

          {/* Privacy & Stealth Info */}
          <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-800/30 flex items-start gap-2 text-emerald-300 text-[11px]">
            <Shield size={14} className="flex-shrink-0 mt-0.5 text-emerald-400" />
            <div>
              <p className="font-semibold text-emerald-300">Invisible Screen Sharing (Stealth Mode)</p>
              <p className="text-emerald-400/80 leading-normal mt-0.5">
                SkoreAI utilizes native Windows Content Protection affinity. When active, this window will not appear on Zoom, Microsoft Teams, Discord, Google Meet, or OBS recordings.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-white/10 bg-slate-800/40">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium shadow-md shadow-cyan-900/30 transition-all active:scale-95"
          >
            {savedToast ? (
              <>
                <Check size={14} />
                <span>Saved!</span>
              </>
            ) : (
              <span>Save & Apply</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
