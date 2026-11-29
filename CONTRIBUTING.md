# Contributing to SkoreAI

Thank you for your interest in contributing to SkoreAI! We welcome bug fixes, new features, model integrations, performance optimizations, and documentation improvements.

---

## Code of Conduct

All contributors and participants are expected to adhere to our [Code of Conduct](CODE_OF_CONDUCT.md). Please treat fellow community members with respect and professionalism.

---

## Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or later
- **npm** (or **pnpm**)
- **Git**

### Local Setup

1. **Fork and clone the repository**:
   ```bash
   git clone https://github.com/<your-username>/SkoreAI.git
   cd SkoreAI
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run in development mode (with hot-reloading)**:
   ```bash
   npm run dev
   ```

4. **Verify the production build**:
   ```bash
   npm run build
   ```

---

## Development Workflow

1. **Create a topic branch**:
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

2. **Follow Code Conventions**:
   - Write clean, modern React (functional components, hooks).
   - Use Tailwind CSS utility classes and design tokens consistent with the dark glassmorphic UI.
   - Ensure math expressions parse cleanly with KaTeX without throwing unhandled exceptions.
   - For Electron main process additions, strictly maintain context isolation (`contextIsolation: true`) and route communication through `preload.js`.

3. **Commit Messages**:
   - Write imperative, concise commit messages (e.g., `feat: add whisper audio transcription`, `fix: handle edge case in latex bracket parsing`).

---

## Submitting Pull Requests

1. Push your branch to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
2. Open a Pull Request against the `main` branch of `pk2010-ux/SkoreAI`.
3. Fill out the Pull Request template describing:
   - What changes were made and why.
   - How the changes were tested.
   - Relevant screenshots or recordings if UI changes are involved.

---

## Reporting Issues & Feature Requests

- Use the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md) template for defects. Include reproduction steps, OS version, and any relevant console logs.
- Use the [Feature Request](.github/ISSUE_TEMPLATE/feature_request.md) template to propose new capabilities or providers.
