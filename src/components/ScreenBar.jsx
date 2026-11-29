import React from 'react';
import { Camera, RefreshCw, Trash2, Eye, Sparkles } from 'lucide-react';

export default function ScreenBar({
  screenImage,
  onCapture,
  onClearCapture,
  isCapturing,
  onViewImage
}) {
  return (
    <div className="p-3 border-b border-white/10 bg-slate-900/40">
      {!screenImage ? (
        <button
          onClick={onCapture}
          disabled={isCapturing}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium text-xs shadow-lg shadow-cyan-900/30 transition-all active:scale-[0.98] disabled:opacity-50"
        >
          {isCapturing ? (
            <>
              <RefreshCw size={14} className="animate-spin" />
              <span>Capturing Screen...</span>
            </>
          ) : (
            <>
              <Camera size={14} />
              <span>Capture Screen</span>
              <kbd className="ml-1 text-[10px] bg-white/20 px-1.5 py-0.5 rounded text-white/80 font-mono">
                Ctrl+Alt+C
              </kbd>
            </>
          )}
        </button>
      ) : (
        <div className="flex items-center justify-between gap-3 p-2 rounded-xl bg-slate-800/60 border border-white/10">
          {/* Thumbnail preview */}
          <div 
            onClick={onViewImage}
            className="relative group cursor-pointer w-20 h-12 rounded-lg overflow-hidden border border-white/15 bg-black/40 flex-shrink-0"
          >
            <img 
              src={screenImage} 
              alt="Screen Snapshot" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Eye size={12} className="text-white" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-xs font-semibold text-slate-200">Screen Captured</span>
            </div>
            <p className="text-[10px] text-slate-400 truncate mt-0.5">
              Ready for AI analysis or quick prompt
            </p>
          </div>

          {/* Action buttons: Re-snap & Trash */}
          <div className="flex items-center gap-1">
            <button
              onClick={onCapture}
              disabled={isCapturing}
              title="Capture Again"
              className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-white/5 transition-colors"
            >
              <RefreshCw size={13} className={isCapturing ? "animate-spin" : ""} />
            </button>
            <button
              onClick={onClearCapture}
              title="Remove Screenshot"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
