# MedXAI Guide — Product Pillar & Non-Negotiables (v1.0 LOCKED)

## 1. Core Identity

- **Product:** The MedXAI Guide — an expansive, progressive **Noob → AI Adept** gamified micro-LMS and offline-capable Progressive Web App (PWA).
- **Audience:** Broad general audience (everyday professionals, students, builders, and clinicians alike — written so non-medics and healthcare professionals get equal value without feeling like they wandered into a medical course).
- **Voice:** Calm precision, first-principles clarity, practical, zero hype, zero AI clichés. Grounded in real workflows and lived experience ("Dr. John's Note").
- **Primary Community Link (Sidebar):** WhatsApp Group.

---

## 2. Hard Scope Boundaries (DO NOT DRIFT)

1. **Core Curriculum = 100% General AI Literacy → Practical AI Building.**
   - **Zero** healthcare lessons, clinical scenarios, or medical jargon in the core 44 lessons, Lesson 3 roadmap, or core tracker.
   - All core examples, exercises, and quiz scenarios must work cleanly for any everyday learner or builder.

2. **Flagship Applied Track: AI in Healthcare = Strictly Post-Core.**
   - Healthcare lives strictly as a separate flagship applied track unlocked *after* core completion.
   - Modules still in development display an **"I Want Early Access"** Firestore waitlist capture.

3. **Progressive Arc & Pacing = 10-Week Learning Plan (Self-Paced, No Rigid Calendar Locks).**
   - Framed in **4 progressive stages over 10 weeks** (Omobolaji-inspired learning plan in Lesson 2), never day-by-day countdowns.
   - Learners move sequentially from **Noob → AI Adept** at their own pace.

4. **One Optional Reference Track (Never Blocks Graduation); Building Is Core:**
   - **Section III (Specialized AI Tools — Research, Image, Video, Audio & Voice)** carries an `Optional` badge (`optional: true`) and is freely jumpable/skippable without blocking graduation.
   - **Section V (Build & Ship With AI)** is a **required core track**—the core promise of the guide is going from zero to building and shipping a real tool.

5. **Individually Crafted, Non-Repetitive Experience:**
   - Every lesson must feel distinct—composed from a varied palette of interactive content blocks rather than a single repetitive cookie-cutter template.
   - Every lesson features a bespoke **3–5 question applied quiz** (~60–67% pass bar: 2/3, 3/4, or 3/5) that unlocks the next core lesson.

6. **Global Clickable Glossary / Dictionary:**
   - Every AI term lives in one central dictionary (`js/glossary.js`), clickable inline anywhere in any lesson (popovers), surfaced in a collapsible per-lesson drawer, and browsable in a dedicated searchable **Glossary** sidebar tab.

7. **Single-Tier Hall of Fame:**
   - No multi-tier rank titles. Two live views only: **All-Time** and **Weekly**, with the current learner's own rank always pinned at the bottom of the viewport.

8. **Backend = Firebase First (Never LocalStorage-Only):**
   - Silent **Anonymous Auth** starts on Lesson 1 (zero signup wall).
   - Completing Lesson 3 triggers **"Save Your Progress & Unlock the 600+ Prompt Book"** via Google or Email/Password account linking, preserving the guest UID, capturing the learner's email in Firebase Auth + Firestore, and securely revealing the Firestore-protected Prompt Book link.

9. **Explicitly Excluded from v1 (Keep Momentum High):**
   - No mandatory Lesson 21 Builder Profile Questionnaire.
   - No forced Share-on-X popups every 4th lesson.
