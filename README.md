# SkoreAI

A lightweight, open-source desktop AI assistant with screen vision intelligence, task-specific rulesets, LaTeX math rendering, and multi-provider LLM support.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Support](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Sponsor-FFDD00?style=flat-square&logo=buy-me-a-coffee&logoColor=black)](#-support--sponsorship)
[![UPI](https://img.shields.io/badge/UPI-priyajitk%40fam-097969?style=flat-square)](#-instant-upi-india)

---

## Highlights

- **Window Capture Protection**: Uses native Windows Display Affinity (`WDA_EXCLUDEFROMCAPTURE`) so the overlay remains completely invisible during screen recordings and video meetings (Zoom, Microsoft Teams, Google Meet, OBS).
- **Task-Specific Behavior Rulesets**: Switch between specialized prompt profiles with a single click or build your own:
  - **Technical Interview**: LeetCode solutions, time/space complexity ($O(N)$), and edge cases.
  - **Multiple Choice & Exam**: Immediate letter answer (e.g. **(B)**) followed by a 1-2 sentence justification.
  - **Math & Physics**: Rigorous step-by-step mathematical derivations with formulas.
  - **Code Debugger**: Pinpoints bugs, explains the root cause, and provides drop-in fixed code.
  - **Meeting & Summary**: Extracts action items, decisions, and key takeaways from slides or docs.
  - **Custom Rulesets**: Create, edit, and save your own tailored prompt personas.
- **LaTeX Math Support**: Formats inline math (`$...$`) and standalone display math (`$$...$$`) via KaTeX typography.
- **Configurable Response Modes**:
  - **Quick**: Outputs direct solutions, formulas, or code blocks to minimize token overhead and prevent rate limits.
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

## ☕ Support & Sponsorship

If SkoreAI saves you time or replaces expensive monthly subscriptions for you, consider supporting its open-source development!

### 🇮🇳 Instant UPI (India)

| Method | Badge | Address (Tap / Copy) |
| :--- | :---: | :--- |
| **UPI** | ![UPI](https://img.shields.io/badge/UPI-Payment-097969?style=flat-square&logo=googlepay&logoColor=white) | `priyajitk@fam` |

---

### 🪙 Crypto Wallets

| Network | Badge | Deposit Address |
| :--- | :---: | :--- |
| **Bitcoin** | ![BTC](https://img.shields.io/badge/BTC-Bitcoin-F7931A?style=flat-square&logo=bitcoin&logoColor=white) | `bc1qv35d0afmaeqv7sscdenuuqr3spsguq35vujy0s` |
| **Solana** | ![SOL](https://img.shields.io/badge/SOL-Solana-14F195?style=flat-square&logo=solana&logoColor=black) | `FC157UKf5RtPU3PkGmXPpw8W3npLwPTuCuk1ZYE5d53T` |
| **Ethereum** | ![ETH](https://img.shields.io/badge/ETH-Ethereum-627EEA?style=flat-square&logo=ethereum&logoColor=white) | `0x02177d64cDc562aa962A6E1d18fE099a71CAA30f` |
| **Base** | ![BASE](https://img.shields.io/badge/Base-L2-0052FF?style=flat-square&logo=coinbase&logoColor=white) | `0x02177d64cDc562aa962A6E1d18fE099a71CAA30f` |

---

## Open-Source Governance

- [Contributing Guidelines](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)

---

## License

This project is licensed under the MIT License.
