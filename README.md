<div align="center">

<img src="assets/banner.svg" alt="SkoreAI Banner" width="100%" />

<br/><br/>

<!-- Primary Call to Action Badges -->
<a href="https://github.com/pk2010-ux/SkoreAI/releases/latest">
  <img src="https://img.shields.io/badge/Download_Latest-v1.0.0_(Windows_x64)-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Download Windows Installer" />
</a>
<a href="https://github.com/pk2010-ux/SkoreAI/releases">
  <img src="https://img.shields.io/badge/All_Releases-Changelog-10B981?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Releases" />
</a>
<a href="SPONSORS.md">
  <img src="https://img.shields.io/badge/Sponsor_Project-UPI_%26_Crypto-FF5E5B?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="Sponsor Project" />
</a>

<br/><br/>

<!-- Tech Stack & Metadata Badges -->
[![Platform](https://img.shields.io/badge/Platform-Windows_10_%2F_11-blue?style=flat-square&logo=windows)](https://github.com/pk2010-ux/SkoreAI/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Electron](https://img.shields.io/badge/Electron-40-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![KaTeX](https://img.shields.io/badge/KaTeX-LaTeX_Math-329894?style=flat-square&logo=latex&logoColor=white)](https://katex.org/)
[![Zero Telemetry](https://img.shields.io/badge/Zero_Telemetry-100%25_Private-success?style=flat-square)](SECURITY.md)

<br/>

<p align="center">
  <b>A private, open-source desktop AI overlay with screen intelligence, native LaTeX math, and multi-provider LLM support.</b>
</p>

[⚡ Highlights](#-highlights) • [⚖️ SkoreAI vs Paid Tools](#-skoreai-vs-paid-tools) • [📜 Rulesets](#-specialized-task-rulesets) • [⌨️ Shortcuts](#️-keyboard-shortcuts) • [🚀 Installation](#-installation--quick-start) • [💖 Sponsor](#-support--sponsorship)

</div>

> 📦 **Direct Download**: Grab **[SkoreAI-Setupv1.0.0.exe](https://github.com/pk2010-ux/SkoreAI/releases/download/v1.0.0/SkoreAI-Setupv1.0.0.exe)** to install the native Windows app with Start Menu & Desktop shortcuts.

---

## ⚡ Highlights

<table>
  <tr>
    <td width="50%">
      <h3>🛡️ Invisible Screen Sharing</h3>
      <p>Uses Windows Native Window Display Affinity (<code>WDA_EXCLUDEFROMCAPTURE</code>). The overlay remains completely invisible during screen shares and recordings on <b>Zoom, Microsoft Teams, Google Meet, Discord, and OBS Studio</b>.</p>
    </td>
    <td width="50%">
      <h3>📐 Native LaTeX & KaTeX Math</h3>
      <p>Correctly formats complex mathematical formulas, fractions, roots, matrices, integrals, and Big-O notations for both inline (<code>$...$</code>) and standalone display (<code>$$...$$</code>) math.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>📜 Dynamic Task Rulesets</h3>
      <p>Switch between specialized prompt personas with a single tap: <b>LeetCode & Technical Interview, Multiple Choice & Exams, Math & Science Derivations, Code Debugger</b>, or create custom rulesets.</p>
    </td>
    <td width="50%">
      <h3>⚡ 3-Tier Response Modes</h3>
      <p>Toggle between <b>Quick</b> (direct answer/code only, avoids Groq rate limits), <b>Medium</b> (solution + key steps), and <b>Explained</b> (comprehensive derivation and analysis).</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🔌 Free Multi-Provider Engine</h3>
      <p>Direct client-side connectivity to <b>Google Gemini</b> (1,500 free requests/day), <b>Groq Cloud</b> (~300+ tok/s), <b>OpenRouter</b>, and <b>OpenAI</b>. Zero locked vendors.</p>
    </td>
    <td width="50%">
      <h3>🔒 Local-First & Zero Telemetry</h3>
      <p>API keys and custom prompts remain strictly on your local machine. All HTTPS calls travel directly to official provider APIs with no intermediary server.</p>
    </td>
  </tr>
</table>

---

## ⚖️ SkoreAI vs Paid Tools

| Capability | ⚡ SkoreAI (Open Source) | 🔒 Paid Alternatives (e.g. Scryn AI) |
| :--- | :---: | :---: |
| **Monthly Cost** | **$0 / Free Forever** (Bring your own free keys) | $20 – $50 / month recurring |
| **Mathematical Rendering** | **Native KaTeX LaTeX Typography** | Raw unformatted text strings |
| **Screen Share Invisibility** | **Native Display Affinity Toggle** | Proprietary wrapper |
| **Supported Providers** | **Google Gemini, Groq, OpenRouter, OpenAI** | Locked to single proprietary vendor |
| **Task Rulesets** | **6 Presets + Custom Persona Creator** | Hardcoded prompts |
| **Telemetry & Privacy** | **Zero Telemetry, 100% Client-Side** | Cloud-stored sessions & analytics |
| **Source Code** | **100% Open Source (MIT)** | Closed source / Obfuscated |

---

## 🏗️ Architecture

```mermaid
flowchart TD
    subgraph Host["Desktop Environment"]
        User["User Interaction"]
        Screen["Display / Active Window"]
    end

    subgraph SkoreAI["SkoreAI Desktop Client"]
        MainProc["Electron Main Process<br/>• desktopCapturer<br/>• Window Display Affinity (Stealth)<br/>• Global Shortcuts Engine"]
        Preload["ContextBridge / Secure IPC"]
        Renderer["React + Tailwind Renderer<br/>• Glassmorphic Overlay<br/>• KaTeX Math Engine<br/>• Ruleset & Response Mode Controller"]
    end

    subgraph LLMs["Direct Client-Side HTTPS Endpoints"]
        Gemini["Google Gemini API<br/>(gemini-3.5-flash-lite / 2.5-flash)"]
        Groq["Groq Cloud API<br/>(qwen/qwen3.8-27b / llama-3.3)"]
        OpenRouter["OpenRouter API<br/>(Free & Open Weights)"]
        OpenAI["OpenAI API<br/>(gpt-4o-mini / gpt-4o)"]
    end

    User -->|Global Hotkeys / Mouse Clicks| MainProc
    Screen -.->|Capture Frame| MainProc
    MainProc <-->|IPC| Preload <-->|Events & Data| Renderer
    Renderer -->|Direct HTTPS Request| LLMs
    LLMs -->|Streamed Response| Renderer
```

---

## 📜 Specialized Task Rulesets

SkoreAI includes 6 pre-tuned behavior profiles accessible with a single click:

- 💻 **Technical Interview**: Produces optimal code, Big-O Time & Space complexity ($O(N \log N)$), and critical edge cases.
- 🎯 **Multiple Choice & Exam**: Outputs the exact letter option (e.g. **(B)**) on line 1, followed by a concise 1–2 sentence justification.
- 📐 **Math & Physics Derivations**: Formulates complete step-by-step proofs using LaTeX typography.
- 🐛 **Code Debugger & Refactor**: Pinpoints exact root cause, line numbers, and outputs drop-in replacement code.
- 📝 **Meeting & Summary**: Synthesizes slides and documents into executive takeaways and action item checklists.
- ✨ **Custom Rulesets**: Create and save your own prompt personas directly inside Settings.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action | Description |
| :--- | :---: | :--- |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> | **Snap & Solve** | Instantly captures the screen and triggers analysis |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>S</kbd> | **Toggle Overlay** | Shows or hides the floating assistant window |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>H</kbd> | **Boss Key** | Immediately minimizes and conceals the window |

---

## 🔌 Supported Providers & Models

| Provider | Recommended Model | Multimodal Vision | Free Tier Available | API Key Link |
| :--- | :--- | :---: | :---: | :--- |
| **Google Gemini** | `gemini-3.5-flash-lite` | Yes | Yes (1,500 req/day) | [Google AI Studio](https://aistudio.google.com/app/apikey) |
| **Groq Cloud** | `qwen/qwen3.8-27b` | Yes | Yes (Ultra fast) | [Groq Console](https://console.groq.com/keys) |
| **OpenRouter** | `meta-llama/llama-3.2-11b-vision-instruct:free` | Yes | Yes | [OpenRouter Keys](https://openrouter.ai/keys) |
| **OpenAI** | `gpt-4o-mini` | Yes | Standard API | [OpenAI Platform](https://platform.openai.com/api-keys) |

> **Custom Models**: You can enter any custom model identifier supported by your provider directly via the Settings modal.

---

## 🚀 Installation & Quick Start

### 📥 Option 1: Windows Installer (Recommended for Users)

Get up and running in under 60 seconds with the pre-compiled native installer:

1. **Download the Installer**:  
   Head to the **[Latest Release (v1.0.0)](https://github.com/pk2010-ux/SkoreAI/releases/latest)** and download **`SkoreAI-Setupv1.0.0.exe`**.
2. **Run Setup**:  
   Double-click `SkoreAI-Setupv1.0.0.exe` to start the installation wizard.
   > **Note on Windows SmartScreen**: Because SkoreAI is an open-source project without a paid corporate code-signing certificate, Windows Defender SmartScreen may display an *"Unrecognized app"* notice. Click **More info** ➔ **Run anyway**.
3. **Finish & Launch**:  
   The installer automatically:
   - Installs the app to your user programs folder
   - Creates a **Desktop Shortcut**
   - Registers **SkoreAI** in your Windows **Start Menu**
   - Adds an entry in **Windows Settings ➔ Installed Apps** for clean uninstallation
4. **First-Time Configuration**:  
   - Open SkoreAI (or press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>S</kbd>).
   - Click the **Settings (⚙️)** icon in the header.
   - Paste your free [Google Gemini API Key](https://aistudio.google.com/app/apikey) or [Groq Cloud Key](https://console.groq.com/keys).
   - Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> anytime to snap and analyze your active screen!

---

### 💻 Option 2: Build & Run from Source (Developers)

#### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` or `pnpm`

#### Installation

```bash
# Clone the repository
git clone https://github.com/pk2010-ux/SkoreAI.git
cd SkoreAI

# Install dependencies
npm install

# Build frontend production bundle
npm run build

# Start the desktop application
npm start
```

For live development with hot-reloading:
```bash
npm run dev
```

---

<a id="sponsor"></a>
<a id="support-and-sponsorship"></a>
## 💖 Support & Sponsorship

If SkoreAI saves you time or replaces expensive monthly subscriptions for you, consider supporting its open-source development! See the complete **[Sponsorship Page](SPONSORS.md)**.

<br/>

### 🇮🇳 Instant UPI (India)

<div align="center">

<img src="assets/qr/upi.png" alt="UPI QR Code" width="160" />

<br/>

[![UPI ID](https://img.shields.io/badge/UPI%20ID-priyajitk%40fam-097969?style=for-the-badge&logo=googlepay&logoColor=white)](SPONSORS.md)

**UPI ID**: `priyajitk@fam`

</div>

---

### 🪙 Crypto Wallets

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/qr/btc.png" alt="Bitcoin QR" width="130" /><br/>
      <b>₿ Bitcoin (BTC)</b><br/>
      <code>bc1qv35d0afmaeqv7sscdenuuqr3spsguq35vujy0s</code>
    </td>
    <td align="center" width="50%">
      <img src="assets/qr/sol.png" alt="Solana QR" width="130" /><br/>
      <b>◎ Solana (SOL)</b><br/>
      <code>FC157UKf5RtPU3PkGmXPpw8W3npLwPTuCuk1ZYE5d53T</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/qr/eth.png" alt="Ethereum QR" width="130" /><br/>
      <b>Ξ Ethereum (ETH)</b><br/>
      <code>0x02177d64cDc562aa962A6E1d18fE099a71CAA30f</code>
    </td>
    <td align="center" width="50%">
      <img src="assets/qr/eth.png" alt="Base QR" width="130" /><br/>
      <b>🔵 Base (L2)</b><br/>
      <code>0x02177d64cDc562aa962A6E1d18fE099a71CAA30f</code>
    </td>
  </tr>
</table>

---

## 📄 Open-Source Governance

- [Contributing Guidelines](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.
