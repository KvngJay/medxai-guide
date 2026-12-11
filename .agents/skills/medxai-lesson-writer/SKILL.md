---
name: medxai-lesson-writer
description: >-
  Use this skill whenever drafting, revising, or auditing lessons, quizzes, or
  glossary entries for The MedXAI Guide (js/curriculum/section-*.js and
  js/glossary.js). Enforces Dr. John's calm-precision voice, 100% general AI
  core scope, non-repetitive composable lesson blocks, global glossary
  registration, and bespoke 3–5 question applied quizzes.
---

# MedXAI Lesson Writer Skill

Before writing any lesson, inspect:
1. `docs/01-PRODUCT-PILLAR.md` (hard scope boundaries)
2. `docs/02-CURRICULUM-MASTER.md` (exact lesson number, title, and section placement)
3. [Composable Block Catalog](./references/block-catalog.md) (available interactive blocks)
4. Adjacent lessons in the target `js/curriculum/section-XX-*.js` file (to guarantee non-repetitive structure)

## 1. Voice, Audience & Scope Guardrails

- **Voice ("Calm Precision"):** First-principles, practical, grounded, direct, zero hype. Speak to smart, busy people — never talk down, never oversell.
- **Banned AI Clichés:** Never use "delve", "unlock the power of", "game-changer", "revolutionize", "in today's fast-paced world", "tapestry", "testament", or hollow cheerleading.
- **100% General AI Core:** For Lessons 1–47, use universal everyday work, study, writing, analysis, and building examples. **Zero** clinical scenarios, patient cases, or medical jargon (save all healthcare examples strictly for the separate post-core Healthcare Track).
- **Read Time Target:** 5–7 minutes (~700–1,100 words equivalent including interactive blocks).

## 2. Anti-Repetition Rule (Individually Crafted Lessons)

Every lesson must feel hand-built for its specific topic:
- Pick **3 to 5 blocks** from [block-catalog.md](./references/block-catalog.md) that genuinely fit the teaching goal.
- **Never use the exact same block sequence as the lesson immediately before it.**
- Vary entry hooks (a concrete contrast, a common mistake, a mini scenario, or a bold first-principles rule — never start every lesson with "In this lesson, you will learn...").
- Keep `johnsNote` punchy (2–4 sentences of real opinionated perspective), and omit it on occasional lessons if another callout fits better so it stays special.

## 3. Global Clickable Glossary Discipline

1. Identify every new AI term introduced in the lesson (typically 2–5 key terms).
2. Add any missing terms to `js/glossary.js` with `term`, `aliases`, `category`, `shortDef` (1 plain-English sentence), `analogy` (1 concrete everyday comparison), and `introducedIn` (lesson ID).
3. List the lesson's primary new term IDs in `lesson.glossaryTerms` for the collapsible drawer — knowing that *every* registered term in `js/glossary.js` will also auto-link inline anywhere in the lesson body.

## 4. Bespoke 3–5 Question Quiz Standard

- Write **3 to 5 questions** per lesson (set `passScore` to `2` for 3Q, `3` for 4Q, or `3` for 5Q — always ~60–67%).
- Vary question styles across lessons:
  - Applied scenario ("You need to X — what is the best next move?")
  - Output critique ("Spot the subtle flaw in this AI response")
  - Prompt upgrade ("Which revision fixes why this prompt failed?")
  - Tool judgment ("Which tool fits this bottleneck and why?")
- **Strict Lesson ↔ Quiz Alignment:** Every single quiz question must directly test a concept explicitly explained in that lesson's blocks—never trivia from a 3-word passing mention or a different lesson.
- Every question has **4 plausible options** (no joke throwaway answers) and a crisp **1–2 sentence `explanation`** that teaches the principle.

## 5. Self-Check Before Saving a Lesson

- [ ] Matches exact `id`, `sectionId`, `optional`, and `title` in `docs/02-CURRICULUM-MASTER.md`.
- [ ] Zero healthcare/clinical examples in core Lessons 1–47.
- [ ] Block sequence differs meaningfully from the previous lesson.
- [ ] All `glossaryTerms` IDs exist in `js/glossary.js`.
- [ ] Quiz has 3–5 bespoke applied questions with verified `correctIndex` (0-based) and crisp explanations.
