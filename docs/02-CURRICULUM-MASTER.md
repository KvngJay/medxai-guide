# MedXAI Guide — Curriculum & Lesson UX Pillar (v1.1 LOCKED)

**Total Core Curriculum:** 44 Lessons (**40 Required Core** + **4 Optional Specialized Tools** in Section III)
**Core Promise:** Total Beginner → AI Builder *(Understand AI → Use It Day-to-Day → Build & Ship Your Own Tool)*
**Unlocking Model:** Guided sequential unlock on required lessons via bespoke 3–5 question applied quiz (~60–67% pass bar). Optional Section III is always freely jumpable/skippable without blocking graduation. **Section V (Build & Ship With AI) is 100% required core—not optional.**

---

## 1. Global Clickable Glossary / Dictionary

The glossary is a first-class learning layer, not an afterthought:

1. **Central Registry (`js/glossary.js`):** Single source of truth storing `term`, `aliases`, `category`, `shortDef`, `analogy`, and `introducedIn` lesson ID.
2. **Inline Clickable Popovers Everywhere:** When rendering prose or callouts in *any* lesson, registered terms are highlighted and tappable/clickable to open an instant definition popover without leaving the sentence.
3. **Per-Lesson Drawer:** Collapsible **"Words in this lesson"** drawer near the top listing the key new terms for that lesson.
4. **Sidebar Dictionary Tab:** Searchable, filterable full A–Z **Glossary** tab accessible at any time.

---

## 2. Composable, Non-Repetitive Lesson UX

To prevent a 44-lesson course from feeling robotic, every lesson shares a calm editorial reading frame while mixing **individually chosen interactive blocks**:

- **Consistent Frame:**
  1. **Header Meta:** Section tag, Optional badge (if applicable), title, 1-line hook, read time (~5–7 min), new glossary word count, optional `2026 Edition` pill, completion status.
  2. **Words in This Lesson:** Collapsible glossary drawer (only shown when the lesson introduces new terms).
  3. **Composable Body (`blocks[]`):** 3–5 varied blocks chosen specifically for the topic (`prose`, `stepperTabs`, `roadmapTabs`, `comparisonTable`, `beforeAfter`, `mythBuster`, `promptFormula`, `interactiveChecklist`, `scenarioWalkthrough`, `toolScorecard`, `copyablePrompt`, `callout`, `johnsNote`, plus interactive `tryIt` / `tryItDrill` / `tryItBuilder` / `tryItPicker` / `tryItFlashcards`). **Never repeat the exact same block sequence across two consecutive lessons.**
  4. **Bespoke Quiz Gate (3–5 Questions):** Tailored applied scenarios, output critiques, or debugging questions (zero joke distractors) with 1–2 sentence inline explanations per answer. Passing (~60–67%: 2/3, 3/4, or 3/5) awards XP, updates streaks, and flips the footer CTA to `Complete and continue →`.

---

## 3. Master Syllabus (100% General AI Core — 44 Lessons)

### Start Here (`section-00-start.js` — 5 Core Lessons)
1. How this guide works
2. What you'll be able to do (and build) by the end
3. Your 10-week roadmap *(4-stage interactive plan + Firestore-synced milestone tracker; triggers Lesson 3 Account Upgrade + 600+ Prompt Book unlock on completion)*
4. Setting up your free AI workspace
5. The "Calm Precision" mindset

### I. What Is AI & How It Works (`section-01-basics.js` — 6 Core Lessons)
6. What AI actually is (and what it isn't)
7. How LLMs actually work (in plain English)
8. AI words you need to know *(interactive flashcard deck synced with Glossary)*
9. Context windows, tokens & why AI forgets
10. What AI is great at—and where it fails
11. Free vs. paid: what you actually need in 2026

### II. The Core AI Tools (`section-02-assistants.js` — 7 Core Lessons, Locked Order)
12. ChatGPT (OpenAI)
13. Claude (Anthropic)
14. Google Gemini
15. Grok (xAI)
16. DeepSeek & Open-Weight Models
17. Others (Microsoft Copilot, Meta AI, etc.)
18. How to Pick Your Primary Tool *(pick 1–2 and stick with them; depth beats tool-hopping)*

### III. Specialized AI Tools — *Optional Reference* (`section-03-tools-opt.js` — 4 Optional Lessons)
19. `[Optional]` Research AI *(Perplexity, NotebookLM, Consensus, Elicit)*
20. `[Optional]` Image AI *(Midjourney, GPT-Image, Nano Banana, Adobe Firefly, Canva)*
21. `[Optional]` Video AI *(Google Veo, Runway, Kling, HeyGen)*
22. `[Optional]` Audio & Voice AI *(ElevenLabs, Whisper, NotebookLM Audio, Suno)*

### IV. Using AI Day-to-Day (`section-04-everyday.js` — 10 Core Lessons)
23. Context beats clever prompts
24. The 4-part prompt structure
25. Iteration, Projects, Custom Instructions & Gems
26. Reading, summarizing & brainstorming faster
27. Docs & writing clearly without sounding robotic
28. Spreadsheets, notes & everyday admin
29. AI for Pictures & Visuals *(practical prompting, style control & editing)*
30. AI for Video — Part 1 *(scripting, text-to-video & short clips)*
31. AI for Video — Part 2 *(image-to-video, avatars & workflows)*
32. Catching hallucinations, privacy & workspace hygiene

### V. Build & Ship With AI — *Required Core Track* (`section-05-building.js` — 9 Core Lessons)
33. What building with AI looks like (and picking your tool) *(AI Studio/Artifacts vs. Lovable/Bolt vs. Cursor/Claude Code/Antigravity)*
34. Turning a daily problem into a 1-page spec
35. Build #1: A useful single-page tool in 15 minutes *(calculators, trackers, checklists, intake forms)*
36. Build #2: Turning notes, PDFs, or spreadsheets into a live mini-app
37. Adding memory & user data (without writing backend code) *(Firebase basics)*
38. Making it look good (especially on phones) *(fixing the generic AI look + mobile-first UI)*
39. When things break: practical debugging with AI
40. Putting your tool live for free (GitHub Pages)
41. Testing with 3 real people & shipping v2

### VI. Proof of Work & Community (`section-06-community.js` — 3 Core Lessons)
42. Turning what you built into a mini case study
43. Staying current without AI fatigue
44. Personal notes & growing with MedXAI Builders

### Finish: Graduation
- **Final Scenario Check** → **Single-Tier Hall of Fame** → **LinkedIn "Add to Profile" Certificate & Downloadable WhatsApp Badge**

---

## 4. Separate Post-Core Applied Track

- **Flagship Track: AI in Healthcare** *(unlocked / displayed strictly after core completion — never mixed into the 44 core lessons)*
- Houses dedicated clinical, medical research, patient-communication, and clinical safety modules.
- Modules in development feature an **"I Want Early Access"** signup button writing directly to Firestore `earlyAccess/`.
