# SkoreAI

A lightweight, open-source desktop AI assistant with screen vision intelligence, LaTeX math rendering, and multi-provider LLM support.

---

## Highlights

- **Window Capture Protection**: Uses native Windows Display Affinity so the overlay remains invisible during screen recordings and video meetings.
- **LaTeX Math Support**: Formats inline math (`$...$`) and standalone display math (`$$...$$`) via KaTeX typography.
- **Configurable Response Modes**:
  - **Quick**: Outputs direct solutions, formulas, or code blocks to minimize token overhead.
  - **Medium**: Delivers direct answers with concise reasoning steps.
  - **Explained**: Provides in-depth explanations and proofs.
- **Screen Intelligence Presets**: One-click shortcuts to solve problems, summarize screens, explain code, and extract text.
- **Multi-Provider Engine**: Direct client-side connectivity to Google Gemini, Groq Cloud, OpenRouter, and OpenAI.
- **Local Credential Storage**: API keys remain stored locally on your device with no third-party proxy.

---

## Keyboard Shortcuts

| Shortcut | Description |
| :--- | :--- |
| `Ctrl + Alt + C` | Capture screen and run analysis |
| `Ctrl + Alt + S` | Toggle overlay visibility (show/hide) |
| `Ctrl + Alt + H` | Boss key / immediate hide |

---

## Supported Providers

- **Google Gemini**: Recommended default for multimodal vision (`gemini-2.0-flash`).
- **Groq Cloud**: High-speed inference with active models (`meta-llama/llama-4-scout-17b-16e-instruct`, `llama-3.3-70b-versatile`).
- **OpenRouter**: Access to open-weight models and free tiers.
- **OpenAI**: Native support for `gpt-4o-mini` and `gpt-4o`.
- **Custom Models**: Direct input field in Settings for any custom model ID.

---

## Getting Started

### Requirements
- Node.js (v18+)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/pk2010-ux/SkoreAI.git
cd SkoreAI

# Install dependencies
npm install

# Build frontend assets
npm run build

# Start the desktop application
npm start
```

For live development with hot reload:
```bash
npm run dev
```

---

## License

This project is licensed under the MIT License.
