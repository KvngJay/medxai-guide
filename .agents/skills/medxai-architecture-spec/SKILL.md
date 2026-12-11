---
name: medxai-architecture-spec
description: >-
  Use this skill whenever designing, building, debugging, or refactoring code
  in The MedXAI Guide (HTML, CSS, ES Modules, PWA manifest/service worker,
  Firebase Auth/Firestore, Global Glossary engine, Composable Block Renderer,
  Gamification, or Firestore Security Rules).
---

# MedXAI Architecture & Build Spec Skill

Always read `docs/03-TECH-ARCHITECTURE.md` before adding new modules or changing data shapes.

## 1. Zero-Build Static ES Modules Contract

- No bundlers, transpilers, or runtime npm dependencies.
- All JavaScript loads via `<script type="module">` with relative `.js` imports (include `.js` extensions on every import so GitHub Pages serves them cleanly).
- Firebase SDK imports must use **Firebase JS SDK v13.4.0 modular ESM CDN**:
  - `https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js`
  - `https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js`
  - `https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js`

## 2. Auth, Email Capture & Protected Prompt Book Rules

1. On boot (`js/firebase.js`), listen to `onAuthStateChanged`. If `user === null`, immediately call `signInAnonymously(auth)`.
2. At the end of **Lesson 3**, trigger the Account Upgrade modal ("Save Your Progress & Unlock the 600+ Prompt Book"):
   - Upgrade anonymous sessions with `linkWithPopup(auth.currentUser, googleProvider)` or `linkWithCredential(auth.currentUser, EmailAuthProvider.credential(email, password))`.
   - Handle `auth/credential-already-in-use` gracefully by offering direct sign-in to restore their existing cloud profile.
   - Persist `{ email, displayName, isAnonymous: false, promptBookUnlocked: true, upgradedAt: serverTimestamp() }` to `users/{uid}`.
   - Fetch the Prompt Book URL from Firestore `rewards/promptBook` **only after** non-anonymous auth succeeds. Never hardcode the Notion/Drive/PDF link in client JS.

## 3. Global Clickable Glossary Auto-Linker Rules (`js/glossary.js`)

- Walk text nodes (or parse DOM fragments, never blind regex over raw HTML strings!) so you **never** corrupt HTML tags or attributes.
- Skip matching inside `<code>`, `<pre>`, `<a>`, `<button>`, `<h1>`–`<h6>`, and elements with `[data-no-glossary]`.
- Match longest terms/aliases first (case-insensitive word boundaries) and wrap in:
  `<button type="button" class="glossary-term" data-term="{termId}">{matchedText}</button>`.
- Support accessible keyboard + click/tap popover dismissal (`Escape`, outside click, close button) and a full searchable **Glossary** sidebar tab.

## 4. Sequential Unlock & Optional Track Logic (`js/curriculum/index.js`)

- Core lessons (`optional: false`) unlock sequentially: Lesson `N` is unlocked when the previous **required** lesson is in `state.completedLessons`.
- Optional lessons (`optional: true` — Sections III & VIII) are **always unlocked** to read and complete, award bonus XP when passed, and **never** gate subsequent required lessons or Graduation.
- Graduation unlocks as soon as all 40 required lessons are completed.

## 5. Design System & Accessibility

- Use CSS custom properties from `css/tokens.css` only — never hardcode hex colors inside component JS.
- Respect light-default + dark-mode toggle (`#0B3D3E` obsidian-teal, `#FF6F61` coral, `Plus Jakarta Sans` + `JetBrains Mono`).
- Design mobile-first (375px+) with readable measure (`65ch`), generous tap targets (`>= 44px`), and clean offline fallback via `sw.js`.

## 6. Verification Checklist After Code Changes

1. Start local preview (`python3 -m http.server 8000`) and verify zero console/ESM import errors.
2. Confirm anonymous boot on Lesson 1 and Lesson 3 account-linking modal behavior.
3. Verify glossary popovers open cleanly without breaking links/code blocks.
4. Confirm skipping Optional Sections III & VIII does not block the next required section or Graduation.
