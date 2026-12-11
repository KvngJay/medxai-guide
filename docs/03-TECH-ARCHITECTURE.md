# MedXAI Guide — Technical Architecture Pillar (v1.0 LOCKED)

## 1. Stack & Hosting

- **Frontend:** Zero-build Vanilla HTML5, CSS3, and native ES Modules (`<script type="module">`). **No** React, Next.js, Vite, Webpack, or npm build step required to run or deploy.
- **PWA:** `manifest.json` + `sw.js` service worker caching the static app shell for fast mobile loading and offline resilience.
- **Hosting:** **GitHub Pages** (auto-deployed from `main` branch root).
- **Backend:** **Firebase JS SDK v13.4.0** (modular ESM CDN imports) — Authentication + Cloud Firestore.
- **Design System:**
  - Light-default theme with dark-mode toggle (`css/tokens.css` & `css/styles.css`).
  - Primary color: Deep Obsidian-Teal (`#0B3D3E`).
  - Accent color: Coral (`#FF6F61`) for active progress bars, tappable glossary underlines, badges, and primary CTAs.
  - Typography: `Plus Jakarta Sans` (UI & body prose) + `JetBrains Mono` (code, prompts, XP stats, badges).

---

## 2. Target Repository Layout

```text
medxai-guide/
├── AGENTS.md / GEMINI.md            # Always-on agent guardrails
├── .agents/skills/                  # Antigravity project skills (architecture + lesson writer)
├── docs/                            # 4 locked v1.0 pillar docs
├── firestore.rules                  # Firestore Security Rules (version-controlled)
├── index.html                       # App shell (sidebar, WhatsApp CTA, utility tabs, reader)
├── manifest.json                    # PWA manifest
├── sw.js                            # Service worker (shell caching)
├── css/
│   ├── tokens.css                   # Design tokens (light + dark)
│   └── styles.css                   # Components, glossary popovers, composable blocks, quizzes
└── js/
    ├── config.js                    # Firebase web config, WhatsApp Group URL, LinkedIn cert metadata
    ├── firebase.js                  # Firebase v13.4.0 ESM Auth + Firestore I/O
    ├── state.js                     # Reactive in-memory state synced with Firestore
    ├── glossary.js                  # Central clickable AI dictionary + safe DOM/HTML auto-linker
    ├── renderer.js                  # Composable block renderer + 3–5Q quiz gate + Lesson 3 modal
    ├── gamification.js              # XP, streaks, Single-Tier Hall of Fame, LinkedIn & WhatsApp cert
    └── curriculum/
        ├── index.js                 # Master 47-lesson manifest & sequential unlock logic
        └── section-00..09-*.js      # Modular per-section lesson payloads
```

---

## 3. Firebase Auth, Email Capture & Protected Prompt Book Flow

1. **Lesson 1 Entry (Zero Friction):**
   - App calls `signInAnonymously(auth)` silently if no session exists.
   - Creates/hydrates `users/{uid}` with `{ isAnonymous: true, xp: 0, weeklyXp: 0, streakDays: 1, completedLessons: [], optionalCompleted: [], trackerTicks: {} }`.
2. **Lesson 3 Completion (Account Upgrade + Email Capture + Prompt Book Unlock):**
   - Passing Lesson 3's quiz triggers the **"Save Your Progress & Unlock the 600+ Prompt Book"** modal.
   - Learner upgrades via `linkWithPopup(auth.currentUser, googleProvider)` or `linkWithCredential(auth.currentUser, EmailAuthProvider.credential(email, password))`.
   - **Same UID persists:** Lessons 1–3, XP, streak, and Lesson 2 tracker ticks remain intact with zero data loss.
   - App updates `users/{uid}` with `{ email, displayName, isAnonymous: false, promptBookUnlocked: true, upgradedAt }`.
   - App fetches Firestore doc `rewards/promptBook` (which Firestore Security Rules **block for anonymous users** and only allow once `sign_in_provider != 'anonymous'`), revealing the protected Notion / Google Drive / PDF link in the success state and pinning it to the sidebar.
   - Fallback: If the Google/Email account already exists (`auth/credential-already-in-use`), offer clean sign-in and load their existing cloud profile.

---

## 4. Cloud Firestore Collections

### `users/{uid}` (Private — owner read/write only)
```json
{
  "displayName": "Ada Okafor",
  "email": "ada@example.com",
  "isAnonymous": false,
  "promptBookUnlocked": true,
  "xp": 450,
  "weeklyXp": 180,
  "weekKey": "2026-W50",
  "streakDays": 4,
  "lastActiveDate": "2026-12-08",
  "completedLessons": [1, 2, 3],
  "optionalCompleted": [15],
  "trackerTicks": { "s1-1": true, "s1-2": true },
  "quizScores": { "1": { "score": 3, "total": 3 } },
  "createdAt": "serverTimestamp",
  "upgradedAt": "serverTimestamp"
}
```

### `hallOfFame/{uid}` (Public read for authenticated users; owner writes own projection)
```json
{
  "displayName": "Ada Okafor",
  "xp": 450,
  "weeklyXp": 180,
  "weekKey": "2026-W50",
  "completedCount": 4,
  "updatedAt": "serverTimestamp"
}
```

### `rewards/promptBook` (Read-only for non-anonymous authenticated users; admin-managed in Console)
```json
{
  "title": "The 600+ AI Prompt Book",
  "url": "https://your-protected-notion-or-drive-link",
  "updatedAt": "2026-12"
}
```

### `earlyAccess/{docId}` (Create-only for authenticated users; admin-read in Console)
```json
{
  "uid": "...",
  "email": "ada@example.com",
  "track": "healthcare",
  "createdAt": "serverTimestamp"
}
```

---

## 5. Data Contracts (Global Glossary & Composable Lessons)

### `js/glossary.js`
```javascript
export const GLOSSARY = {
  "context-window": {
    term: "Context Window",
    aliases: ["context windows"],
    category: "Core Concepts",
    shortDef: "The maximum amount of text, files, and conversation history an AI model can consider at once.",
    analogy: "Think of it as the size of the desk an assistant is working on—once it's full, older papers slide off.",
    introducedIn: 3
  }
};
```
- The auto-linker wraps matching terms in `<button class="glossary-term" data-term="context-window" type="button">...</button>`, strictly **skipping** text inside `<code>`, `<pre>`, `<a>`, `<button>`, and heading tags (`<h1>`–`<h6>`), and linking each term cleanly without breaking HTML attributes.

### `js/curriculum/section-XX-*.js`
Each section file exports an array of lesson objects conforming to:
```javascript
export const SECTION_01_LESSONS = [
  {
    id: 3,
    sectionId: "basics",
    optional: false,
    title: "How LLMs Actually Work (In Plain English)",
    hook: "Stop treating AI like a search engine—here is what happens under the hood.",
    readTimeMinutes: 5,
    glossaryTerms: ["llm", "token", "context-window", "hallucination"],
    blocks: [
      { type: "prose", html: "<p>...</p>" },
      { type: "mythBuster", items: [{ myth: "...", reality: "..." }] },
      { type: "beforeAfter", label: "...", before: "...", after: "...", takeaway: "..." },
      { type: "johnsNote", title: "...", body: "..." },
      { type: "tryIt", id: "try-l3", instruction: "...", checklist: ["..."] }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: "...",
          options: ["A", "B", "C", "D"],
          correctIndex: 1,
          explanation: "1–2 crisp sentences explaining why."
        }
      ]
    }
  }
];
```

---

## 6. Gamification & Graduation Mechanics

- **Single-Tier Hall of Fame:**
  - **All-Time tab:** `orderBy("xp", "desc")`, top 25.
  - **Weekly tab:** `where("weekKey", "==", currentISOWeekKey())`, `orderBy("weeklyXp", "desc")`, top 25 (requires Firestore composite index on `weekKey` ASC + `weeklyXp` DESC).
  - **Pinned Rank Footer:** Always shows the signed-in learner's current rank and XP at the bottom of the leaderboard screen.
- **LinkedIn "Add to Profile" Certificate:**
  - Opens pre-filled URL:
    `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=...&organizationName=...&issueYear=...&issueMonth=...&certId=...&certUrl=...`
  - Values sourced from `js/config.js` + generated deterministic `certId` from learner UID.
- **WhatsApp Share Badge:**
  - Canvas-generated downloadable completion badge image + pre-filled `https://wa.me/?text=...` share message.
