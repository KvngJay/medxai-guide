# Composable Lesson Block Catalog

Use this palette when building `lesson.blocks[]` in `js/curriculum/section-XX-*.js`. Combine **3–5 blocks** per lesson so every lesson feels tailored to its topic rather than copy-pasted.

| Block `type` | Best Used For | Key Fields |
| :--- | :--- | :--- |
| `prose` | Crisp explanations, mental models, short narrative sections | `heading?`, `html` |
| `roadmapTabs` | Multi-stage progression (e.g., Lesson 2's 4-stage 10-Week Learning Plan) | `stages: [{ label, title, summary, steps: [{ text, lessonId? }] }]` |
| `mythBuster` | Dismantling beginner misconceptions ("AI thinks like a human") | `title?`, `items: [{ myth, reality }]` |
| `beforeAfter` | Showing weak vs. strong prompts or raw vs. edited outputs side-by-side | `label`, `before`, `after`, `takeaway` |
| `comparisonTable` | Comparing AI tools, free vs. paid tiers, or approaches at a glance | `caption?`, `headers: []`, `rows: [[]]` |
| `toolScorecard` | Dedicated AI tool lessons (Section II & III): strengths, limits, free tier | `toolName`, `bestFor`, `freeTier`, `watchOut`, `bestUseCase` |
| `promptFormula` | Teaching repeatable frameworks (e.g., 4-part prompt structure) | `title`, `parts: [{ tag, label, example }]` |
| `copyablePrompt` | Ready-to-use templates learners can copy in one click and test immediately | `title`, `context?`, `prompt` |
| `scenarioWalkthrough` | Step-by-step trace of solving a real task with AI (e.g., catching a hallucination) | `title`, `steps: [{ step, action, result }]` |
| `interactiveChecklist` | Reusable Firestore-synced trackers (e.g., 10-Week Sprint Tracker, Privacy Audit) | `trackerId`, `title`, `groups: [{ label, items: [{ id, text }] }]` |
| `callout` | Highlighting a single sharp rule, warning, or "Remember this" takeaway | `variant: "tip" \| "warning" \| "remember"`, `title`, `body` |
| `johnsNote` | Dr. John's personal, grounded perspective anchoring the lesson | `title`, `body` |
| `tryIt` | 5-minute hands-on micro-exercise before the quiz gate | `id`, `title`, `instruction`, `checklist?: []` |
| `stepperTabs` | Horizontal `1 \| 2 \| 3` tap-to-reveal cards breaking up multi-part lists on phones | `title?`, `steps: [{ label, title, body, example? }]` |
| `tryItDrill` | 1-at-a-time scenario sorting cards with instant coaching feedback | `title`, `instruction`, `choices: []`, `items: [{ scenario, correctIndex, feedback }]` |
| `tryItBuilder` | Fill-in-the-blank prompt/spec generator with 1-click Copy | `title`, `instruction`, `fields: [{ key, label, placeholder, defaultValue }]`, `template` |
| `tryItPicker` | 3–5 question decision recommender outputting a tailored path | `title`, `instruction`, `questions: [{ prompt, options: [{ label, tag }] }]`, `outcomes: { [tag]: { title, body } }` |
| `tryItFlashcards` | Tap-to-flip vocabulary deck synced with `js/glossary.js` (`Known` vs `Practice`) | `title`, `termIds: []` |

## Example Variety Across 4 Consecutive Lessons

- **Lesson 2 (10-Week Learning Plan):** `prose` → `roadmapTabs` → `callout("remember")` → `johnsNote` → `interactiveChecklist`
- **Lesson 3 (How LLMs Work):** `prose` → `mythBuster` → `beforeAfter` → `johnsNote` → `tryIt`
- **Lesson 6 (Free vs. Paid in 2026):** `prose` → `comparisonTable` → `scenarioWalkthrough` → `callout("tip")`
- **Lesson 8 (ChatGPT):** `toolScorecard` → `beforeAfter` → `copyablePrompt` → `callout("warning")` → `tryIt`
