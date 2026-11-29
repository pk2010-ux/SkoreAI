import React, { useState } from 'react';
import { 
  X, 
  Key, 
  Shield, 
  ExternalLink, 
  Eye, 
  EyeOff, 
  Check, 
  Cpu, 
  Bookmark, 
  Plus, 
  Trash2, 
  RotateCcw,
  Sparkles,
  Code2,
  CheckCircle2,
  Sigma,
  Bug,
  FileText
} from 'lucide-react';
import { PROVIDERS } from '../services/aiService';

export default function SettingsModal({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  rulesets,
  onSaveRulesets,
  onResetRulesets,
  activeRulesetId,
  onSelectRuleset
}) {
  if (!isOpen) return null;

  const [topTab, setTopTab] = useState('providers'); // 'providers' | 'rulesets'
  const [activeTab, setActiveTab] = useState(settings.provider || 'gemini');
  const [keys, setKeys] = useState(settings.keys || {});
  const [selectedModel, setSelectedModel] = useState(settings.model || '');
  const [showKeys, setShowKeys] = useState({});
  const [savedToast, setSavedToast] = useState(false);

  // Rulesets tab states
  const [selectedRulesetId, setSelectedRulesetId] = useState(activeRulesetId || 'general');
  const [editingInstruction, setEditingInstruction] = useState('');
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newRulesetName, setNewRulesetName] = useState('');
  const [newRulesetDesc, setNewRulesetDesc] = useState('');
  const [newRulesetPrompt, setNewRulesetPrompt] = useState('');

  const currentProviderDef = PROVIDERS[activeTab];
  const activeRuleset = rulesets.find(r => r.id === selectedRulesetId) || rulesets[0];

  React.useEffect(() => {
    if (activeRuleset) {
      setEditingInstruction(activeRuleset.instruction);
    }
  }, [selectedRulesetId, rulesets]);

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
    });

    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 600);
  };

  // Save changes to current ruleset
  const handleUpdateCurrentRuleset = () => {
    const updated = rulesets.map(r => {
      if (r.id === selectedRulesetId) {
        return { ...r, instruction: editingInstruction };
      }
      return r;
    });
    onSaveRulesets(updated);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1200);
  };

  // Create new custom ruleset
  const handleCreateRuleset = () => {
    if (!newRulesetName.trim() || !newRulesetPrompt.trim()) return;

    const newId = 'custom_' + Date.now();
    const newRule = {
      id: newId,
      name: newRulesetName.trim(),
      icon: 'Bookmark',
      badge: 'Custom',
      description: newRulesetDesc.trim() || 'Custom user-defined ruleset.',
      instruction: newRulesetPrompt.trim(),
      isCustom: true
    };

    const updated = [...rulesets, newRule];
    onSaveRulesets(updated);
    setSelectedRulesetId(newId);
    onSelectRuleset(newId);
    setIsCreatingNew(false);
    setNewRulesetName('');
    setNewRulesetDesc('');
    setNewRulesetPrompt('');
  };

  // Delete custom ruleset
  const handleDeleteRuleset = (id) => {
    const updated = rulesets.filter(r => r.id !== id);
    onSaveRulesets(updated);
    setSelectedRulesetId(updated[0]?.id || 'general');
    if (activeRulesetId === id) {
      onSelectRuleset(updated[0]?.id || 'general');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-lg bg-slate-900 border border-white/15 rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-800/40">
          <div className="flex items-center gap-2">
            <Cpu size={16} className="text-cyan-400" />
            <h2 className="font-semibold text-sm text-slate-100">SkoreAI Settings & Rulesets</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Tab Switcher: Providers vs Rulesets */}
        <div className="flex border-b border-white/10 bg-slate-950/60 px-4 pt-2 gap-2 text-xs">
          <button
            onClick={() => setTopTab('providers')}
            className={`pb-2 px-2.5 font-medium border-b-2 transition-all ${
              topTab === 'providers'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            🤖 AI Providers & Models
          </button>
          <button
            onClick={() => setTopTab('rulesets')}
            className={`pb-2 px-2.5 font-medium border-b-2 transition-all ${
              topTab === 'rulesets'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            📜 Behavior Rulesets ({rulesets.length})
          </button>
        </div>

        {/* Tab 1: AI Providers & Keys */}
        {topTab === 'providers' && (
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
        )}

        {/* Tab 2: Rulesets & Personas */}
        {topTab === 'rulesets' && (
          <div className="p-4 overflow-y-auto space-y-3.5 text-xs">
            {/* Ruleset List Chips */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                  Available Rulesets
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onResetRulesets()}
                    title="Reset all rulesets to default"
                    className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-slate-200"
                  >
                    <RotateCcw size={10} />
                    <span>Reset</span>
                  </button>
                  <button
                    onClick={() => setIsCreatingNew(!isCreatingNew)}
                    className="flex items-center gap-1 text-[10px] bg-cyan-950 border border-cyan-800/60 text-cyan-300 px-2 py-0.5 rounded-md hover:bg-cyan-900/60"
                  >
                    <Plus size={10} />
                    <span>New Ruleset</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {rulesets.map((r) => {
                  const isSelected = selectedRulesetId === r.id;
                  const isActive = activeRulesetId === r.id;

                  return (
                    <div
                      key={r.id}
                      onClick={() => {
                        setSelectedRulesetId(r.id);
                        onSelectRuleset(r.id);
                      }}
                      className={`cursor-pointer p-2 rounded-xl border flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-cyan-500 bg-cyan-950/40 text-cyan-200'
                          : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="font-semibold truncate">{r.name}</span>
                        {isActive && (
                          <span className="text-[9px] px-1 py-0.2 rounded bg-cyan-400 text-slate-950 font-bold">ACTIVE</span>
                        )}
                      </div>
                      {r.isCustom && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteRuleset(r.id);
                          }}
                          className="text-slate-500 hover:text-rose-400 p-1"
                        >
                          <Trash2 size={11} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* If Creating New Custom Ruleset */}
            {isCreatingNew ? (
              <div className="p-3 rounded-xl bg-slate-800/80 border border-cyan-500/40 space-y-2">
                <h4 className="font-semibold text-slate-100 flex items-center gap-1.5">
                  <Plus size={12} className="text-cyan-400" />
                  <span>Create Custom Ruleset</span>
                </h4>
                <div>
                  <label className="text-[10px] text-slate-400">Ruleset Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Spanish Tutor, Legal Analysis, Medical Exam"
                    value={newRulesetName}
                    onChange={(e) => setNewRulesetName(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400">Short Description</label>
                  <input
                    type="text"
                    placeholder="e.g. Focus on grammar, vocabulary, and phonetic corrections"
                    value={newRulesetDesc}
                    onChange={(e) => setNewRulesetDesc(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400">AI Prompt Instructions</label>
                  <textarea
                    rows={4}
                    placeholder="Provide specific instructions for how the AI should behave and format answers..."
                    value={newRulesetPrompt}
                    onChange={(e) => setNewRulesetPrompt(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono leading-relaxed"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={() => setIsCreatingNew(false)}
                    className="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white text-[11px]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateRuleset}
                    disabled={!newRulesetName.trim() || !newRulesetPrompt.trim()}
                    className="px-3 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-[11px] disabled:opacity-50"
                  >
                    Add Ruleset
                  </button>
                </div>
              </div>
            ) : (
              /* Active Ruleset Instruction Editor */
              <div className="p-3 rounded-xl bg-slate-800/60 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-100">{activeRuleset?.name}</span>
                    <p className="text-[10px] text-slate-400">{activeRuleset?.description}</p>
                  </div>
                  <button
                    onClick={handleUpdateCurrentRuleset}
                    className="px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-300 hover:bg-cyan-900 text-[11px] font-medium"
                  >
                    Save Instruction
                  </button>
                </div>
                <textarea
                  rows={6}
                  value={editingInstruction}
                  onChange={(e) => setEditingInstruction(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 font-mono leading-relaxed focus:outline-none focus:border-cyan-500"
                />
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-white/10 bg-slate-800/40">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            Close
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
