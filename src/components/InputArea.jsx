import React, { useState, useRef } from 'react';
import { Send, Camera, Image, X, Zap } from 'lucide-react';
import { RESPONSE_MODES } from '../services/aiService';

export default function InputArea({
  onSendMessage,
  screenImage,
  onCapture,
  onClearImage,
  isLoading,
  responseMode = 'quick',
  onChangeResponseMode
}) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if ((!text.trim() && !screenImage) || isLoading) return;

    onSendMessage(text.trim() || 'Please analyze this screen image and explain what is shown.');
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="p-3 border-t border-white/10 bg-slate-900/60 space-y-2">
      {/* Top Bar: Response Modes Segmented Control & Attached Image Preview */}
      <div className="flex items-center justify-between gap-2">
        {/* Response Mode Selector: Quick, Medium, Explained */}
        <div className="flex items-center gap-1 bg-slate-800/90 p-0.5 rounded-lg border border-white/10 text-[10px]">
          {Object.values(RESPONSE_MODES).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onChangeResponseMode?.(m.id)}
              className={`px-2 py-0.5 rounded-md font-medium transition-all ${
                responseMode === m.id
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title={m.description}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Attached image preview banner if active */}
        {screenImage && (
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-700/40 text-[10px] text-emerald-300">
            <Image size={11} className="text-emerald-400 flex-shrink-0" />
            <span className="truncate max-w-[100px]">Attached</span>
            <button
              onClick={onClearImage}
              className="text-emerald-400 hover:text-rose-400 transition-colors ml-0.5"
            >
              <X size={10} />
            </button>
          </div>
        )}
      </div>

      {/* Input box */}
      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <div className="flex-1 relative bg-slate-800/70 border border-white/10 focus-within:border-cyan-500/50 rounded-xl transition-all">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              responseMode === 'quick'
                ? (screenImage ? "Ask for quick answer..." : "Quick mode: direct answers only...")
                : (screenImage ? "Ask about this screen..." : "Type a question or press Ctrl+Alt+C...")
            }
            rows={1}
            disabled={isLoading}
            className="w-full max-h-24 px-3 py-2 text-xs bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none resize-none leading-relaxed"
          />
        </div>

        {/* Snap button shortcut if no image yet */}
        {!screenImage && (
          <button
            type="button"
            onClick={onCapture}
            disabled={isLoading}
            title="Snap Screen (Ctrl+Alt+C)"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 border border-white/10 transition-colors"
          >
            <Camera size={15} />
          </button>
        )}

        {/* Send button */}
        <button
          type="submit"
          disabled={(!text.trim() && !screenImage) || isLoading}
          className="p-2 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-md shadow-cyan-900/30 transition-all disabled:opacity-40 active:scale-95"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
