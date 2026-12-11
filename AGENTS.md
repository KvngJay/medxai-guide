# The MedXAI Guide — Workspace Agent Guardrails (v1.0 LOCKED)

Before modifying architecture, writing code, or authoring lessons, treat the four locked documents in `docs/` as the single source of truth:

1. `docs/01-PRODUCT-PILLAR.md` — Product scope, audience, voice & non-negotiables
2. `docs/02-CURRICULUM-MASTER.md` — 47-lesson Noob → AI Adept syllabus, glossary & UX rules
3. `docs/03-TECH-ARCHITECTURE.md` — Zero-build PWA stack, Firebase v13.4.0 ESM & data contracts
4. `docs/04-BUILD-PLAN.md` — Phased roadmap & Firebase/GitHub setup checklists

## Non-Negotiable Hard Rules (NEVER OVERRIDE)

- **100% General AI Core:** Never put healthcare lessons, clinical scenarios, or medical jargon into the 44 core lessons, Lesson 3 learning plan, or core tracker. **AI in Healthcare** lives strictly as a separate post-core flagship track with an **"I Want Early Access"** Firestore waitlist capture.
- **Zero-Build Static PWA:** Plain HTML5, CSS3, and native ES Modules (`<script type="module">`) hosted on GitHub Pages. Never introduce React, Next.js, Vite, Webpack, or an npm build step.
- **Firebase First (Passwordless, Never LocalStorage-Only):** Use Firebase JS SDK v13.4.0 modular ESM CDN. Silent `signInAnonymously()` starts on Lesson 1; soft passwordless prompts (Google 1-click or Email sign-in link — **no password**) appear after Lesson 3 and Lesson 6 with "Continue as guest for now", and **hard-lock after Lesson 9** (Lessons 10+ require free sign-in). Linking preserves the UID, captures the learner's email, and reveals the Firestore-protected `rewards/promptBook` link. Never hardcode the Prompt Book URL in frontend JS.
- **Compulsory Review & Classic White-and-Gold Certificate:** Graduation requires 40/40 core lessons → Final Scenario Check → compulsory 4-field Review (1 required reflection of ≥2 sentences + 3 optional prompts including "How can we improve this guide?") → classic ivory-white & gold certificate titled **"Practical AI and Building Fundamentals"** (leave MedXAI out of the certification name).
- **Curriculum & Optional Track:** Core syllabus is 44 lessons (40 required + 4 optional). Section III (Specialized AI Tools: Lessons 19–22) carries `optional: true` and must never block graduation or certificates. Section V (Build & Ship With AI: Lessons 33–41) is **required core**, not optional. Make/Zapier is excluded.
- **Sequential Unlock & Bespoke Quizzes:** Core lessons unlock sequentially after passing a bespoke **3–5 question applied quiz** (~60–67% pass threshold: 2/3, 3/4, or 3/5). Optional lessons stay freely jumpable.
- **Individually Crafted, Non-Repetitive Lessons:** Use the composable block renderer (`blocks[]`). Never repeat the exact same block sequence across two consecutive lessons.
- **Global Clickable Glossary:** Register every new AI term in `js/glossary.js` so it auto-links inline everywhere in the guide and appears in the searchable Glossary tab.
- **Single-Tier Hall of Fame:** All-Time and Weekly views only (no multi-tier rank titles), with the current learner's own rank pinned at the bottom.
- **Excluded from v1:** Do not add a mandatory Lesson 21 Builder Profile Questionnaire or forced Share-on-X popups.
- **Design System & Voice:** Light-default + dark-mode toggle (`#0B3D3E` obsidian-teal, `#FF6F61` coral, `Plus Jakarta Sans` + `JetBrains Mono`). Voice = calm precision, first-principles clarity, practical, zero hype.

## Project Skills (Activate When Relevant)

- Building/editing app code, Firebase wiring, glossary engine, or CSS → read `.agents/skills/medxai-architecture-spec/SKILL.md`.
- Writing or revising lessons, glossary entries, or quizzes → read `.agents/skills/medxai-lesson-writer/SKILL.md`.
