import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RulesetBar from './components/RulesetBar';
import ScreenBar from './components/ScreenBar';
import QuickActions from './components/QuickActions';
import ChatView from './components/ChatView';
import InputArea from './components/InputArea';
import SettingsModal from './components/SettingsModal';
import { askAI, PROVIDERS } from './services/aiService';
import { getStoredRulesets, saveRulesets, resetRulesetsToDefault } from './services/rulesets';
import { X } from 'lucide-react';

const STORAGE_KEY = 'skoreai_settings_v1';
const LEGACY_STORAGE_KEY = 'socrat_settings_v1';

export default function App() {
  // Settings with localStorage persistence
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Auto-migrate deprecated models
        if (parsed.model === 'llama-3.2-11b-vision-preview' || parsed.model === 'llama-3.2-90b-vision-preview') {
          parsed.model = 'qwen/qwen3.8-27b';
        }
        if (parsed.provider === 'gemini' && (!parsed.model || parsed.model === 'gemini-2.0-flash' || parsed.model === 'gemini-1.5-flash')) {
          parsed.model = 'gemini-3.5-flash-lite';
        }
        return parsed;
      }
    } catch (e) {}
    return {
      provider: 'gemini',
      model: 'gemini-3.5-flash-lite',
      responseMode: 'quick',
      activeRulesetId: 'general',
      keys: {},
      systemPrompt: 'You are SkoreAI, an intelligent, concise, and helpful desktop AI assistant. When providing mathematical formulas, calculations, or equations, always format them using standard LaTeX: use $...$ for inline math (e.g. $E = mc^2$, $O(n \\log n)$) and $$...$$ for display equations. Format code using markdown code blocks with language tags.'
    };
  });

  const [rulesets, setRulesets] = useState(() => getStoredRulesets());
  const [activeRulesetId, setActiveRulesetId] = useState(settings.activeRulesetId || 'general');
  const [responseMode, setResponseMode] = useState(settings.responseMode || 'quick');
  const [messages, setMessages] = useState([]);
  const [screenImage, setScreenImage] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Window state
  const [isProtected, setIsProtected] = useState(true);
  const [isAlwaysOnTop, setIsAlwaysOnTop] = useState(true);
  const [opacity, setOpacity] = useState(0.95);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showFullImageView, setShowFullImageView] = useState(false);

  // Load initial window state from main process
  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.getWindowState?.().then((state) => {
        if (state) {
          setIsProtected(state.isProtected);
          setIsAlwaysOnTop(state.isAlwaysOnTop);
          if (state.opacity) setOpacity(state.opacity);
        }
      });

      // Listen for global shortcut triggers
      const removeCaptureSub = window.electronAPI.onGlobalCapture?.(() => {
        triggerCaptureAndAsk();
      });

      return () => {
        removeCaptureSub?.();
      };
    }
  }, []);

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    } catch (e) {}
  };

  // Screen capture routine
  const handleCapture = async () => {
    if (!window.electronAPI?.captureScreen) {
      setError('Screen capture is only available when running inside Electron.');
      return null;
    }

    setIsCapturing(true);
    setError(null);
    try {
      const result = await window.electronAPI.captureScreen();
      if (result && result.success && result.image) {
        setScreenImage(result.image);
        return result.image;
      } else {
        throw new Error(result?.error || 'Failed to capture screen.');
      }
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsCapturing(false);
    }
  };

  // Send message to AI
  const handleSendMessage = async (promptText, explicitImage = null) => {
    const activeImage = explicitImage !== null ? explicitImage : screenImage;
    const currentProvider = settings.provider || 'gemini';
    const apiKey = settings.keys?.[currentProvider];

    if (!apiKey || !apiKey.trim()) {
      setIsSettingsOpen(true);
      setError(`Please enter your free API key for ${PROVIDERS[currentProvider]?.name || currentProvider} to begin.`);
      return;
    }

    // Add user message to state
    const userMsg = {
      role: 'user',
      content: promptText,
      image: activeImage,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);

    setIsLoading(true);
    setError(null);

    try {
      const activeRuleset = rulesets.find((r) => r.id === activeRulesetId) || rulesets[0];
      const answer = await askAI({
        provider: currentProvider,
        model: settings.model || PROVIDERS[currentProvider]?.defaultModel,
        apiKey: apiKey,
        prompt: promptText,
        imageDataUrl: activeImage,
        mode: responseMode,
        systemInstruction: activeRuleset?.instruction || settings.systemPrompt,
      });

      const assistantMsg = {
        role: 'assistant',
        content: answer,
        provider: PROVIDERS[currentProvider]?.name || currentProvider,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Quick Action pill click
  const handleQuickPrompt = async (item) => {
    let img = screenImage;
    if (!img) {
      img = await handleCapture();
      if (!img) return;
    }
    handleSendMessage(item.prompt, img);
  };

  // Global hotkey shortcut handler: Ctrl+Alt+C
  const triggerCaptureAndAsk = async () => {
    const img = await handleCapture();
    if (img) {
      handleSendMessage('Analyze this screen and provide the direct solution or summary.', img);
    }
  };

  const handleToggleProtection = async () => {
    if (window.electronAPI?.toggleProtection) {
      const state = await window.electronAPI.toggleProtection();
      setIsProtected(state);
    }
  };

  const handleToggleAlwaysOnTop = async () => {
    if (window.electronAPI?.setAlwaysOnTop) {
      const newState = !isAlwaysOnTop;
      await window.electronAPI.setAlwaysOnTop(newState);
      setIsAlwaysOnTop(newState);
    }
  };

  const handleChangeOpacity = async (val) => {
    setOpacity(val);
    if (window.electronAPI?.setOpacity) {
      await window.electronAPI.setOpacity(val);
    }
  };

  return (
    <div className="skoreai-window">
      {/* Title bar & Controls */}
      <Header
        isProtected={isProtected}
        onToggleProtection={handleToggleProtection}
        isAlwaysOnTop={isAlwaysOnTop}
        onToggleAlwaysOnTop={handleToggleAlwaysOnTop}
        opacity={opacity}
        onChangeOpacity={handleChangeOpacity}
        onOpenSettings={() => setIsSettingsOpen(true)}
        activeProviderName={PROVIDERS[settings.provider]?.name || 'Gemini'}
      />

      {/* Ruleset Persona Bar */}
      <RulesetBar
        rulesets={rulesets}
        activeRulesetId={activeRulesetId}
        onSelectRuleset={(id) => {
          setActiveRulesetId(id);
          saveSettings({ ...settings, activeRulesetId: id });
        }}
        onManageRulesets={() => setIsSettingsOpen(true)}
      />

      {/* Screen Snapshot & Action Bar */}
      <ScreenBar
        screenImage={screenImage}
        onCapture={handleCapture}
        onClearCapture={() => setScreenImage(null)}
        isCapturing={isCapturing}
        onViewImage={() => setShowFullImageView(true)}
      />

      {/* Quick Action Presets (Solve, Summarize, Code, OCR) */}
      <QuickActions
        onSelectPrompt={handleQuickPrompt}
        disabled={isLoading || isCapturing}
      />

      {/* Chat / Solution Stream View */}
      <ChatView
        messages={messages}
        isLoading={isLoading}
        error={error}
        onRetry={() => {
          if (messages.length > 0) {
            const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
            if (lastUserMsg) handleSendMessage(lastUserMsg.content, lastUserMsg.image);
          }
        }}
      />

      {/* Input Prompt Bar */}
      <InputArea
        onSendMessage={handleSendMessage}
        screenImage={screenImage}
        onCapture={handleCapture}
        onClearImage={() => setScreenImage(null)}
        isLoading={isLoading}
        responseMode={responseMode}
        onChangeResponseMode={(newMode) => {
          setResponseMode(newMode);
          saveSettings({ ...settings, responseMode: newMode });
        }}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSaveSettings={saveSettings}
        rulesets={rulesets}
        onSaveRulesets={(newRulesets) => {
          setRulesets(newRulesets);
          saveRulesets(newRulesets);
        }}
        onResetRulesets={() => {
          const reset = resetRulesetsToDefault();
          setRulesets(reset);
          setActiveRulesetId('general');
        }}
        activeRulesetId={activeRulesetId}
        onSelectRuleset={(id) => {
          setActiveRulesetId(id);
          saveSettings({ ...settings, activeRulesetId: id });
        }}
      />

      {/* Full Image Preview Modal */}
      {showFullImageView && screenImage && (
        <div 
          onClick={() => setShowFullImageView(false)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <div className="relative max-w-full max-h-full">
            <button 
              onClick={() => setShowFullImageView(false)}
              className="absolute -top-10 right-0 p-1.5 rounded-full bg-slate-800 text-white hover:bg-slate-700"
            >
              <X size={16} />
            </button>
            <img 
              src={screenImage} 
              alt="Full Screenshot" 
              className="max-h-[85vh] max-w-[90vw] rounded-xl border border-white/20 shadow-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
