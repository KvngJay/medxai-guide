# The MedXAI Guide

An expansive, progressive **Noob → AI Adept** gamified micro-LMS and offline-capable Progressive Web App (PWA) built with zero-build Vanilla HTML, CSS, and ES Modules, hosted on **GitHub Pages** and backed by **Firebase (Auth + Firestore)**.

## Single Source of Truth (`docs/`)

All product, curriculum, technical, and execution decisions are locked in:

1. [`docs/01-PRODUCT-PILLAR.md`](./docs/01-PRODUCT-PILLAR.md) — Scope, audience, voice & non-negotiables
2. [`docs/02-CURRICULUM-MASTER.md`](./docs/02-CURRICULUM-MASTER.md) — 47-lesson syllabus, global glossary & composable UX
3. [`docs/03-TECH-ARCHITECTURE.md`](./docs/03-TECH-ARCHITECTURE.md) — Stack, Firebase v13.4.0 ESM, Firestore schema & contracts
4. [`docs/04-BUILD-PLAN.md`](./docs/04-BUILD-PLAN.md) — Phased build plan, Firebase Console checklist & GitHub Pages setup

## Anti-Drift Agent Setup

This repository includes built-in guardrails so coding and writing sessions never drift:
- `AGENTS.md` & `GEMINI.md` — Always-on project guardrails
- `.agents/skills/medxai-architecture-spec/` — Technical build & Firebase wiring skill
- `.agents/skills/medxai-lesson-writer/` — Voice, non-repetitive composable lesson blocks, glossary & quiz skill

## Local Preview (Once Phase 1/2 Shell Is Added)

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
