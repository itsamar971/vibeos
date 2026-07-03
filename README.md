# 🌌 Vibe OS — Elite AI & Memory-Grounded Founder Workspace

Vibe OS is a premium, local-first, intelligence-grounded dashboard and AI co-pilot designed for elite founders. It serves as an offline-first workspace to validate startup concepts, generate build architectures, track weekly sprint playbooks, explore government grants, visualize mentor networks, and interface with a conversational co-pilot grounded in a verified knowledge base.

---

## ✨ Features & Modules

### 1. 🎛️ Venture Control Room & Validation Radar
- **AI Idea Validation:** Leverages the Google Gemini 3.5 Flash API to analyze startup ideas, determine market sizes, identify growth trends (CAGR), outline competitor maps, and define target customer personas.
- **Viability Scorecards:** Instantly generates comparative scoring across Demand, Scalability, Revenue Potential, and Competition.
- **Dynamic Radar Charts:** Powered by Recharts, offering visual feasibility representation directly inside the dashboard.
- **Intelligent Fallbacks:** Gracefully falls back to simulation matrices if quota limits are exceeded or API keys are missing.

### 2. ⚡ AI Architecture & Build Advisor
- Formulates customized, production-ready tech stacks (Frontend, Backend, Database, Hosting, and AI Integration paths).
- Estimates engineering hours, monthly infrastructure hosting fees, and Gemini API query costs.
- Details multi-phase development timelines (MVP Core, Growth Integration, Scale Expansion) to help non-technical founders plan efficiently.

### 3. 🎯 Playbook Sprint Engine
- **Stage-Specific Sprints:** Playbooks tailored for five critical startup stages: `Idea`, `Validation`, `MVP`, `Revenue`, and `Fundraising`.
- **Interactive Checklists:** Features tasks and nested sub-tasks with progress meters, complete with custom **Sparkle Celebrations** on milestone completion.
- **Integrated Resources:** Directly links tasks to operational frameworks, guides, and download templates.

### 4. 💰 Grants & Funding Hub
- Discover and track applications for highly sought-after pre-seed/seed programs (e.g., India's **NIDHI PRAYAS**, **Startup India Seed Fund Scheme**, **MeitY SAMRIDH**, **Y Combinator**, and the **Thiel Fellowship**).
- Manage submission statuses (`Not Started`, `In Progress`, `Submitted`, `Approved`) with direct indicators.

### 5. 🕸️ Mentor Map & Network Nodes
- Dynamic directory of expert advisors specialized in Enterprise SaaS, Developer Platforms, FinTech compliance, and GTM.
- **Interactive Node Chart:** Features an SVG-connected network visualization mapping relationships between the founder, mentors, and partners.

### 6. 💬 Grounded AI Copilot
- Conversational assistant powered by server-side Gemini endpoints.
- **Retrieval Grounding (RAG):** Uses a pre-seeded internal database of mentors, resources, and grant programs. Mentioned entities dynamically generate source buttons so founders can jump to resources or directories instantly.

### 7. 📚 Operational Resource Hub
- Read-only previews and mock downloads of essential operational documents:
  - **"The Mom Test"** Customer Discovery Interview Guide.
  - **Lean Canvas** 1-page Excel Template.
  - **MoSCoW Matrix** Feature Prioritization Guide.
  - **Silicon Valley** 10-slide Pitch Deck architecture.
  - **Non-binding Letters of Intent (LOI)** legal templates.

### 8. 🎹 Interactive Synth-Walkthrough
- An interactive simulated video player that doubles as a workspace tutorial.
- Uses the **HTML5 Web Audio API** to synthesize real-time synth hums, sonar radar sweeps, and typing ticks for an immersive onboarding experience.

### 9. 🔒 Optional Firebase Cloud Sync
- Built-in configuration to support User Authentication (Register, Login, Logout) and Firestore database syncing.
- Operates via persistent `localStorage` out-of-the-box, ensuring zero-configuration local-first privacy.

---

## 🛠️ Technology Stack

- **Frontend Core:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4, Custom CSS variables, Cormorant Garamond & Plus Jakarta Sans typography
- **Animations:** Motion (Framer Motion)
- **Charts:** Recharts
- **Backend / Proxy:** Node.js, Express.js, TypeScript Execution Engine (`tsx`)
- **AI Integration:** Google GenAI SDK (`@google/genai`), falling back from `gemini-3.5-flash` to `gemini-3.1-flash-lite` if rate limits hit
- **Cloud Database:** Firebase Auth & Firestore (optional local fallbacks)

---

## 📂 Project Directory Structure

```yaml
vibe-os/
├── server.ts             # Express backend proxy for server-side Gemini SDK calls
├── vite.config.ts        # Vite + Tailwind compilation pipelines
├── index.html            # SPA Entrypoint and Google Fonts integration
├── package.json          # Dependency scripts (dev, build, start, lint)
├── src/
│   ├── main.tsx          # React application initializer
│   ├── App.tsx           # Monolithic main view controller & layout routing
│   ├── data.ts           # Seeding for mentors, resources, roadmaps, and radar feeds
│   ├── firebase.ts       # Firebase SPA connection configs (optional)
│   ├── types.ts          # Strongly typed interfaces for data models
│   └── components/
│       ├── IntroVideoTutorial.tsx   # Interactive tutorial player with Web Audio synthesizer
│       ├── VibeQuestHUD.tsx         # Gamified HUD checklist & onboarding tour tracker
│       └── SparkleCelebration.tsx   # Parabolic particle canvas explosion animations
```

---

## ⚙️ Configuration & Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 1. Environment Variables
Duplicate the `.env.example` file and rename it to `.env` in the root directory:

```bash
cp .env.example .env
```

Fill in the following variables:
- `GEMINI_API_KEY`: Your Google AI Studio API key (Required for real AI outputs).
- `APP_URL`: Your local/production URL (defaults to `http://localhost:3000`).
- **Firebase Keys** (Optional, leave as-is to use standard offline `localStorage`):
  - `VITE_FIREBASE_API_KEY`
  - `VITE_FIREBASE_AUTH_DOMAIN`
  - `VITE_FIREBASE_PROJECT_ID`
  - `VITE_FIREBASE_STORAGE_BUCKET`
  - `VITE_FIREBASE_MESSAGING_SENDER_ID`
  - `VITE_FIREBASE_APP_ID`

---

## 🚀 Running the Project

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Development Mode
Starts the Express server with Vite middleware loaded dynamically:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Execution
Compile static assets using Vite, bundle the server using `esbuild`, and run:
```bash
npm run build
npm start
```

---

## 📄 License
This project is licensed under the Apache-2.0 License. See the [server.ts](server.ts) file header for details.
