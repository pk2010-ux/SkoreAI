import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Copy, Check, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import katex from 'katex';

export default function ChatView({ messages, isLoading, error, onRetry }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, error]);

  return (
    <div className="flex-1 overflow-y-auto p-3 space-y-3.5 select-text">
      {messages.length === 0 && !isLoading && !error && (
        <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
          <div className="w-12 h-12 rounded-2xl bg-cyan-950/40 border border-cyan-800/40 flex items-center justify-center mb-3">
            <Sparkles size={22} className="text-cyan-400" />
          </div>
          <h3 className="text-sm font-semibold text-slate-200 mb-1">SkoreAI Screen Intelligence</h3>
          <p className="text-xs text-slate-400 max-w-xs mb-4">
            Snap your screen and solve math equations, coding problems, or extract insights silently.
          </p>
          <div className="flex flex-col gap-1.5 text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-white/5 text-left w-full max-w-xs">
            <div className="flex justify-between">
              <span>Capture Screen:</span>
              <span className="text-cyan-400">Ctrl + Alt + C</span>
            </div>
            <div className="flex justify-between">
              <span>Toggle Window:</span>
              <span className="text-cyan-400">Ctrl + Alt + S</span>
            </div>
            <div className="flex justify-between">
              <span>Panic Hide:</span>
              <span className="text-cyan-400">Ctrl + Alt + H</span>
            </div>
          </div>
        </div>
      )}

      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}

      {isLoading && (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-white/5 animate-pulse">
          <div className="w-6 h-6 rounded-lg bg-cyan-900/50 flex items-center justify-center flex-shrink-0 text-cyan-400">
            <Bot size={14} />
          </div>
          <div className="flex-1 space-y-1.5 py-1">
            <div className="h-2.5 bg-slate-700/60 rounded w-1/3"></div>
            <div className="h-2 bg-slate-700/40 rounded w-4/5"></div>
            <div className="h-2 bg-slate-700/40 rounded w-2/3"></div>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-950/30 border border-rose-800/40 text-rose-300 text-xs">
          <AlertCircle size={16} className="text-rose-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold mb-0.5">Request Failed</p>
            <p className="text-rose-300/80 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

function MessageBubble({ message }) {
  const isAssistant = message.role === 'assistant';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex flex-col gap-1.5 ${isAssistant ? '' : 'items-end'}`}>
      <div className="flex items-center gap-1.5 px-1 text-[10px] text-slate-400 font-mono">
        {isAssistant ? (
          <>
            <Bot size={11} className="text-cyan-400" />
            <span>SkoreAI ({message.provider || 'AI'})</span>
          </>
        ) : (
          <>
            <span>You</span>
            <User size={11} className="text-slate-400" />
          </>
        )}
      </div>

      <div
        className={`relative group max-w-[95%] rounded-xl p-3 text-xs leading-relaxed ${
          isAssistant
            ? 'bg-slate-800/80 border border-white/10 text-slate-100 shadow-md'
            : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-medium shadow-md shadow-cyan-900/20'
        }`}
      >
        {/* If image attached in user message */}
        {message.image && (
          <div className="mb-2 rounded-lg overflow-hidden border border-white/20 max-h-36 bg-black/40">
            <img src={message.image} alt="Input snapshot" className="w-full h-full object-cover" />
          </div>
        )}

        {/* Content with rich markdown + KaTeX Math formatting */}
        <FormattedContent content={message.content} isAssistant={isAssistant} />

        {/* Copy button for assistant responses */}
        {isAssistant && (
          <button
            onClick={handleCopy}
            title="Copy answer"
            className="absolute top-2 right-2 p-1 rounded-md bg-slate-900/60 hover:bg-slate-900 text-slate-400 hover:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity border border-white/5"
          >
            {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
          </button>
        )}
      </div>
    </div>
  );
}

function FormattedContent({ content, isAssistant }) {
  if (!isAssistant) {
    return <div className="whitespace-pre-wrap">{content}</div>;
  }

  // 1. Separate code blocks from the rest of the text
  const parts = [];
  const codeBlockRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = codeBlockRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push({
        type: 'text_with_math',
        value: content.slice(lastIndex, match.index),
      });
    }

    parts.push({
      type: 'code',
      lang: match[1] || 'plaintext',
      value: match[2].trim(),
    });

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    parts.push({
      type: 'text_with_math',
      value: content.slice(lastIndex),
    });
  }

  return (
    <div className="markdown-content space-y-2">
      {parts.map((part, idx) => {
        if (part.type === 'code') {
          return <CodeSnippet key={idx} lang={part.lang} code={part.value} />;
        }
        return <TextAndMathBlock key={idx} rawText={part.value} />;
      })}
    </div>
  );
}

function CodeSnippet({ lang, code }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="my-2 rounded-lg border border-white/10 bg-slate-950 overflow-hidden font-mono text-[11px]">
      <div className="flex items-center justify-between px-2.5 py-1 bg-slate-900/90 border-b border-white/5 text-[10px] text-slate-400">
        <span>{lang}</span>
        <button
          onClick={copyCode}
          className="flex items-center gap-1 hover:text-white transition-colors"
        >
          {copied ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-2.5 overflow-x-auto text-emerald-300 leading-normal">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// Handles parsing display math ($$...$$ or \[...\]) within a text section
function TextAndMathBlock({ rawText }) {
  const segments = [];
  // Matches $$...$$ or \[...\]
  const displayMathRegex = /(?:\$\$([\s\S]*?)\$\$|\\\[([\s\S]*?)\\\])/g;
  let lastIndex = 0;
  let match;

  while ((match = displayMathRegex.exec(rawText)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        value: rawText.slice(lastIndex, match.index),
      });
    }

    const mathContent = match[1] || match[2] || '';
    segments.push({
      type: 'display_math',
      value: mathContent.trim(),
    });

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < rawText.length) {
    segments.push({
      type: 'text',
      value: rawText.slice(lastIndex),
    });
  }

  return (
    <div className="space-y-1.5">
      {segments.map((seg, i) => {
        if (seg.type === 'display_math') {
          return <KaTeXBlock key={i} math={seg.value} displayMode={true} />;
        }
        return <ParagraphWithInlineMath key={i} text={seg.value} />;
      })}
    </div>
  );
}

// KaTeX Block or Inline Renderer
function KaTeXBlock({ math, displayMode }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch (e) {
      return null;
    }
  }, [math, displayMode]);

  if (!html) {
    return <code className="text-amber-400 font-mono text-[11px]">{math}</code>;
  }

  if (displayMode) {
    return (
      <div 
        className="my-3 py-2 px-3 rounded-lg bg-slate-900/80 border border-white/5 overflow-x-auto text-center"
        dangerouslySetInnerHTML={{ __html: html }} 
      />
    );
  }

  return (
    <span 
      className="inline-block px-1 py-0.5 align-middle"
      dangerouslySetInnerHTML={{ __html: html }} 
    />
  );
}

// Parses paragraphs and inline math ($...$ or \(...\)), bold, and inline code
function ParagraphWithInlineMath({ text }) {
  const lines = text.split('\n');

  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;

        // Bullet point
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={i} className="flex items-start gap-1.5 ml-1">
              <span className="text-cyan-400 mt-1">•</span>
              <span>{renderInlineTokens(trimmed.substring(2))}</span>
            </div>
          );
        }

        // Headings
        if (trimmed.startsWith('### ')) {
          return <h4 key={i} className="font-semibold text-slate-100 text-xs mt-1.5">{renderInlineTokens(trimmed.substring(4))}</h4>;
        }
        if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
          return <h3 key={i} className="font-bold text-cyan-400 text-xs mt-2">{renderInlineTokens(trimmed.replace(/^#+\s*/, ''))}</h3>;
        }

        return <p key={i}>{renderInlineTokens(line)}</p>;
      })}
    </div>
  );
}

// Tokenizes inline math ($...$ or \(...\)), inline code (`...`), and bold (**...**)
function renderInlineTokens(str) {
  // Regex to detect inline math ($...$ or \(...\))
  // Matches $...$ that doesn't span across multiple lines and doesn't look like just prices like $50
  const inlineMathRegex = /(?:(?<!\\)\$([^\$\n]+?)(?<!\\)\$|\\\((.+?)\\\))/g;
  const tokens = [];
  let lastIndex = 0;
  let match;

  while ((match = inlineMathRegex.exec(str)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        type: 'text',
        value: str.slice(lastIndex, match.index),
      });
    }

    const mathExpr = match[1] || match[2] || '';
    tokens.push({
      type: 'inline_math',
      value: mathExpr,
    });

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < str.length) {
    tokens.push({
      type: 'text',
      value: str.slice(lastIndex),
    });
  }

  return tokens.map((tok, idx) => {
    if (tok.type === 'inline_math') {
      return <KaTeXBlock key={idx} math={tok.value} displayMode={false} />;
    }
    return <span key={idx}>{renderBoldAndCode(tok.value)}</span>;
  });
}

function renderBoldAndCode(text) {
  // Bold **text**
  const boldParts = text.split(/(\*\*.*?\*\*)/g);
  return boldParts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="font-semibold text-cyan-300">{part.slice(2, -2)}</strong>;
    }
    // Inline code `code`
    const codeParts = part.split(/(`.*?`)/g);
    return codeParts.map((sub, sidx) => {
      if (sub.startsWith('`') && sub.endsWith('`')) {
        return <code key={sidx} className="bg-slate-700/60 text-cyan-300 px-1 py-0.5 rounded font-mono text-[11px]">{sub.slice(1, -1)}</code>;
      }
      return sub;
    });
  });
}
