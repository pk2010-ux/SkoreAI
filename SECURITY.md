# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

---

## Architecture & Credential Isolation

SkoreAI is designed with local-first, zero-telemetry principles:

- **Local Storage Only**: API keys entered into SkoreAI are stored exclusively in your local machine's application storage. They are never sent to any central, tracking, or proxy server.
- **Direct HTTPS Calls**: Requests made to LLM providers (Google Gemini, Groq, OpenRouter, OpenAI) originate directly from your client machine to official provider endpoints over TLS.
- **Context Isolation**: The Electron environment enforces strict context isolation (`contextIsolation: true`) and disables node integration in the renderer to prevent remote code execution.

---

## Reporting a Vulnerability

If you discover a security vulnerability within SkoreAI, please do **NOT** open a public issue.

Instead, please report it privately:
1. Navigate to the repository's **Security** tab on GitHub.
2. Click **Report a vulnerability** to submit a private advisory.
3. Alternatively, contact the maintainer directly at `priyajit.k2010@email.com` with the details and reproduction steps.

We will acknowledge receipt within 48 hours and work with you to address and publish a patch promptly.
