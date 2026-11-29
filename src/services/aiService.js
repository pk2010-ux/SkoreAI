// SkoreAI Engine - Multi-Provider AI Service
// Handles Google Gemini, Groq, OpenRouter, and OpenAI with Vision & Text

export const PROVIDERS = {
  gemini: {
    id: 'gemini',
    name: 'Google Gemini',
    badge: 'Free Tier Available',
    defaultModel: 'gemini-3.5-flash-lite',
    models: [
      { id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash Lite (Recommended, Vision)' },
      { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash (Fast, Vision)' },
      { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro (Deep Reasoning, Vision)' }
    ],
    keyPlaceholder: 'AIzaSy...',
    keyUrl: 'https://aistudio.google.com/app/apikey',
    requiresVisionModel: false, // all Gemini models support vision
  },
  groq: {
    id: 'groq',
    name: 'Groq Cloud',
    badge: 'Ultra Fast Free Tier',
    defaultModel: 'qwen/qwen3.8-27b',
    models: [
      { id: 'qwen/qwen3.8-27b', name: 'Qwen 3.8 27B (Recommended, Vision & Text)' },
      { id: 'meta-llama/llama-4-scout-17b-16e-instruct', name: 'Llama 4 Scout 17B (Vision)' },
      { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B Versatile (Text Reasoning)' },
      { id: 'llama-3.1-8b-instant', name: 'Llama 3.1 8B Instant (Ultra Fast Text)' }
    ],
    keyPlaceholder: 'gsk_...',
    keyUrl: 'https://console.groq.com/keys',
    requiresVisionModel: true,
  },
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter',
    badge: 'Free & Multi-model',
    defaultModel: 'meta-llama/llama-3.2-11b-vision-instruct:free',
    models: [
      { id: 'meta-llama/llama-3.2-11b-vision-instruct:free', name: 'Llama 3.2 11B Vision Free' },
      { id: 'google/gemini-2.0-flash-exp:free', name: 'Gemini 2.0 Flash Exp Free' },
      { id: 'qwen/qwen-2.5-vl-72b-instruct:free', name: 'Qwen 2.5 VL 72B Free' },
      { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet (Paid)' }
    ],
    keyPlaceholder: 'sk-or-v1-...',
    keyUrl: 'https://openrouter.ai/keys',
    requiresVisionModel: true,
  },
  openai: {
    id: 'openai',
    name: 'OpenAI',
    badge: 'Official API',
    defaultModel: 'gpt-4o-mini',
    models: [
      { id: 'gpt-4o-mini', name: 'GPT-4o Mini (Fast & Affordable, Vision)' },
      { id: 'gpt-4o', name: 'GPT-4o (Omni, Vision)' }
    ],
    keyPlaceholder: 'sk-proj-...',
    keyUrl: 'https://platform.openai.com/api-keys',
    requiresVisionModel: false,
  }
};

export const RESPONSE_MODES = {
  quick: {
    id: 'quick',
    label: '⚡ Quick',
    description: 'Direct answer only, no filler',
    groqMaxTokens: 250,
    defaultMaxTokens: 300,
    instruction: 'MODE: ULTRA-CONCISE. Give ONLY the direct final answer, solution, formula, or code immediately. 1-2 sentences maximum. No conversational preamble, no unnecessary pleasantries, no filler.'
  },
  medium: {
    id: 'medium',
    label: '⚖️ Medium',
    description: 'Direct answer + core steps',
    groqMaxTokens: 500,
    defaultMaxTokens: 800,
    instruction: 'MODE: BALANCED. Provide the direct answer/solution first, followed by concise, essential step-by-step reasoning.'
  },
  explained: {
    id: 'explained',
    label: '📚 Explained',
    description: 'In-depth steps & explanation',
    groqMaxTokens: 800, // Capped under 900 for Groq OTPM safety
    defaultMaxTokens: 2048,
    instruction: 'MODE: DETAILED. Provide a comprehensive solution with step-by-step explanations, edge cases, analysis, and proofs.'
  }
};

export const QUICK_PROMPTS = [
  {
    id: 'solve',
    title: '⚡ Instant Solve',
    description: 'Solve problem or answer questions on screen step-by-step',
    prompt: 'Carefully look at the screen content. Identify any questions, coding challenges, technical problems, or prompts displayed. Provide the exact, direct solution, followed by clear, concise step-by-step reasoning and code if applicable.'
  },
  {
    id: 'summarize',
    title: '📝 Summarize Screen',
    description: 'Key takeaways and bullet point digest',
    prompt: 'Summarize the core information and key takeaways visible on this screen in structured, bullet-point format. Highlight critical insights or actions needed.'
  },
  {
    id: 'code',
    title: '💻 Explain & Fix Code',
    description: 'Debug, analyze, and optimize visible code',
    prompt: 'Analyze the code shown on the screen. Identify any bugs, syntax mistakes, edge cases, or performance bottlenecks. Provide the corrected, production-ready code with a brief explanation of fixes.'
  },
  {
    id: 'ocr',
    title: '🔍 Extract Text / OCR',
    description: 'Transcribe all visible text exactly',
    prompt: 'Transcribe and extract all readable text visible in this screenshot with high accuracy. Maintain formatting, indentations, and markdown structure where appropriate.'
  }
];

export async function askAI({
  provider = 'gemini',
  model,
  apiKey,
  prompt,
  imageDataUrl = null,
  mode = 'quick',
  systemInstruction = 'You are SkoreAI, an intelligent, concise, and helpful desktop AI assistant. When providing mathematical formulas, calculations, or equations, always format them using standard LaTeX: use $...$ for inline math (e.g. $E = mc^2$, $O(n \\log n)$) and $$...$$ for display equations. Format code using markdown code blocks with language tags.'
}) {
  if (!apiKey || !apiKey.trim()) {
    throw new Error(`API Key for ${PROVIDERS[provider]?.name || provider} is missing. Please open Settings to paste your key.`);
  }

  const selectedModel = model || PROVIDERS[provider]?.defaultModel;
  const modeDef = RESPONSE_MODES[mode] || RESPONSE_MODES.quick;
  const fullSystemPrompt = `${systemInstruction}\n\n${modeDef.instruction}`;

  const groqMaxTokens = modeDef.groqMaxTokens;
  const defaultMaxTokens = modeDef.defaultMaxTokens;

  switch (provider) {
    case 'gemini':
      return callGemini({ apiKey, model: selectedModel, prompt, imageDataUrl, systemInstruction: fullSystemPrompt, maxTokens: defaultMaxTokens });
    case 'groq':
      return callGroq({ apiKey, model: selectedModel, prompt, imageDataUrl, systemInstruction: fullSystemPrompt, maxTokens: groqMaxTokens });
    case 'openrouter':
      return callOpenRouter({ apiKey, model: selectedModel, prompt, imageDataUrl, systemInstruction: fullSystemPrompt, maxTokens: defaultMaxTokens });
    case 'openai':
      return callOpenAI({ apiKey, model: selectedModel, prompt, imageDataUrl, systemInstruction: fullSystemPrompt, maxTokens: defaultMaxTokens });
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}

// Google Gemini REST implementation
async function callGemini({ apiKey, model, prompt, imageDataUrl, systemInstruction, maxTokens = 750 }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey.trim()}`;

  const parts = [];
  if (prompt) {
    parts.push({ text: prompt });
  }

  if (imageDataUrl) {
    // Strip "data:image/png;base64," prefix
    const base64Data = imageDataUrl.replace(/^data:image\/[a-zA-Z0-9.+]+;base64,/, '');
    const mimeMatch = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+]+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';

    parts.push({
      inline_data: {
        mime_type: mimeType,
        data: base64Data
      }
    });
  }

  const body = {
    contents: [
      {
        role: 'user',
        parts: parts
      }
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: maxTokens,
    }
  };

  if (systemInstruction) {
    body.system_instruction = {
      parts: [{ text: systemInstruction }]
    };
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const msg = errorData.error?.message || `HTTP ${response.status} ${response.statusText}`;
    throw new Error(`Google Gemini Error: ${msg}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || 'No response generated.';
  return text;
}

// Groq API implementation (OpenAI compatible)
async function callGroq({ apiKey, model, prompt, imageDataUrl, systemInstruction, maxTokens = 250 }) {
  const url = 'https://api.groq.com/openai/v1/chat/completions';

  const userContent = [];
  if (prompt) {
    userContent.push({ type: 'text', text: prompt });
  }

  if (imageDataUrl) {
    userContent.push({
      type: 'image_url',
      image_url: { url: imageDataUrl }
    });
  }

  const messages = [];
  if (systemInstruction) {
    messages.push({ role: 'system', content: systemInstruction });
  }
  messages.push({ role: 'user', content: userContent });

  const body = {
    model: model,
    messages: messages,
    temperature: 0.3,
    max_tokens: maxTokens,
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey.trim()}`
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const msg = errorData.error?.message || `HTTP ${response.status} ${response.statusText}`;
    throw new Error(`Groq API Error: ${msg}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || 'No response generated.';
}

// OpenRouter implementation
async function callOpenRouter({ apiKey, model, prompt, imageDataUrl, systemInstruction, maxTokens = 750 }) {
  const url = 'https://openrouter.ai/api/v1/chat/completions';

  const userContent = [];
  if (prompt) {
    userContent.push({ type: 'text', text: prompt });
  }

  if (imageDataUrl) {
    userContent.push({
      type: 'image_url',
      image_url: { url: imageDataUrl }
    });
  }

  const messages = [];
  if (systemInstruction) {
    messages.push({ role: 'system', content: systemInstruction });
  }
  messages.push({ role: 'user', content: userContent });

  const body = {
    model: model,
    messages: messages,
    temperature: 0.3,
    max_tokens: maxTokens,
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey.trim()}`,
      'HTTP-Referer': 'https://socrat.ai',
      'X-Title': 'Socrat AI'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const msg = errorData.error?.message || `HTTP ${response.status} ${response.statusText}`;
    throw new Error(`OpenRouter Error: ${msg}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || 'No response generated.';
}

// OpenAI implementation
async function callOpenAI({ apiKey, model, prompt, imageDataUrl, systemInstruction, maxTokens = 750 }) {
  const url = 'https://api.openai.com/v1/chat/completions';

  const userContent = [];
  if (prompt) {
    userContent.push({ type: 'text', text: prompt });
  }

  if (imageDataUrl) {
    userContent.push({
      type: 'image_url',
      image_url: { url: imageDataUrl }
    });
  }

  const messages = [];
  if (systemInstruction) {
    messages.push({ role: 'system', content: systemInstruction });
  }
  messages.push({ role: 'user', content: userContent });

  const body = {
    model: model,
    messages: messages,
    temperature: 0.3,
    max_tokens: maxTokens,
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey.trim()}`
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const msg = errorData.error?.message || `HTTP ${response.status} ${response.statusText}`;
    throw new Error(`OpenAI Error: ${msg}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || 'No response generated.';
}
