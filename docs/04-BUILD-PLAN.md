# MedXAI Guide — Execution Plan & Setup Checklists (v1.0 LOCKED)

## 1. Phased Execution Roadmap

- **Phase 0: Foundation Docs, Anti-Drift Guardrails & Setup Checklists [DONE]**
  - Locked `docs/01-PRODUCT-PILLAR.md` through `04-BUILD-PLAN.md`.
  - Root `AGENTS.md` + `GEMINI.md` and Antigravity workspace skills (`.agents/skills/medxai-architecture-spec/` and `.agents/skills/medxai-lesson-writer/`).
  - Version-controlled `firestore.rules` ready to publish.

- **Phase 1: App Shell & Design System Verification [DONE]**
  - Integrate or create `index.html`, `manifest.json`, `sw.js`, `css/tokens.css`, and `css/styles.css`.
  - Confirm mobile-first collapsible sidebar, WhatsApp Group CTA, Glossary/Hall of Fame tabs, and light/dark mode toggle.

- **Phase 2: Core Engine, Global Glossary & Firebase Vertical Slice [DONE]**
  - Create `js/config.js` (Firebase web config, WhatsApp Group URL, LinkedIn cert metadata).
  - Build `js/firebase.js` (v13.4.0 Anonymous Auth + Lesson 3 Google/Email account linking + Firestore sync + protected `rewards/promptBook` read).
  - Build `js/state.js`, `js/glossary.js` (central dictionary + safe inline auto-linker + popover UI), and `js/renderer.js` (composable block renderer + bespoke 3–5Q quiz gate + sequential unlock).
  - Build `js/curriculum/index.js` (all 47 lesson stubs/metadata) + complete polished content for **Lessons 1–3** (`section-00-start.js` and Lesson 3 in `section-01-basics.js`).

- **Phase 3: Gamification, Graduation & Post-Core Healthcare Track [DONE]**
  - Build `js/gamification.js`: XP awards, streaks, Single-Tier Hall of Fame (All-Time + Weekly + pinned learner rank).
  - Build Graduation view: Final Scenario Check, LinkedIn "Add to Profile" pre-filled URL, downloadable WhatsApp share badge.
  - Build post-core **AI in Healthcare** flagship card + **"I Want Early Access"** Firestore waitlist capture.

- **Phase 4: Expansive Curriculum Authoring (Batch Production) [DONE]**
  - Use the `medxai-lesson-writer` skill to author Sections I–IX cleanly in batches (1 section per PR/commit), ensuring every lesson uses a fresh block composition, adds new terms to `js/glossary.js`, and has a bespoke 3–5 question applied quiz.

- **Phase 5: QA, Offline Testing & Soft Launch [NEXT]**
  - Test Anonymous → Google/Email upgrade and verify `rewards/promptBook` is blocked before sign-in and unlocked after.
  - Test optional track skipping (Sections III & VIII do not block Graduation).
  - Test mobile viewport, dark mode, offline PWA shell caching, and WhatsApp/LinkedIn sharing with early MedXAI community members.

---

## 2. Firebase Console Setup Checklist (One-Time, ~10 Minutes)

Complete these steps inside your existing Firebase Console project before Phase 2 coding begins:

1. **Enable Auth Providers (`Authentication → Sign-in method`):**
   - [ ] Enable **Anonymous**
   - [ ] Enable **Google** (set project support email)
   - [ ] Enable **Email/Password**

2. **Add Authorized Domains (`Authentication → Settings → Authorized domains`):**
   - [ ] Verify `localhost` and `127.0.0.1` are listed
   - [ ] Add `<your-github-username>.github.io` (and custom domain if using one)

3. **Configure Cloud Firestore (`Firestore Database`):**
   - [ ] Create database in **Production mode** (choose nearest region to your learners)
   - [ ] Open the **Rules** tab, paste the contents of `firestore.rules` from this repo, and click **Publish**

4. **Seed the Protected 600+ Prompt Book Document (`Firestore → Data`):**
   - [ ] Start collection: `rewards`
   - [ ] Document ID: `promptBook`
   - [ ] Add fields:
     - `title` (string): `The 600+ AI Prompt Book`
     - `url` (string): `<your Notion, Google Drive, or hosted PDF URL>`
     - `updatedAt` (string): `2026-12`

5. **Create Composite Index for Weekly Hall of Fame (`Firestore → Indexes`):**
   - [ ] Collection ID: `hallOfFame`
   - [ ] Fields: `weekKey` (Ascending) + `weeklyXp` (Descending)

6. **Register Web App & Copy Config (`Project Settings → General → Your apps`):**
   - [ ] Click **Add app → Web (`</>`)**, name it `medxai-guide-web`
   - [ ] Copy the `firebaseConfig` object (to paste into `js/config.js` in Phase 2)

7. **How to View / Export Captured Learner Emails Anytime:**
   - Open **Firebase Console → Authentication → Users** to see every signed-in learner's email.
   - Or filter **Firestore → `users`** where `isAnonymous == false` to export emails + progress/XP together.

---

## 3. GitHub & GitHub Pages Setup Checklist (One-Time, ~5 Minutes)

1. **Create Repository:**
   - [ ] Create a new GitHub repository named `medxai-guide` (leave **Add a README** unchecked).

2. **Connect & Push from Local Workspace:**
   ```bash
   git init
   git add .
   git commit -m "Phase 0: Locked v1.0 pillar docs, anti-drift rules, and skills"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/medxai-guide.git
   git push -u origin main
   ```

3. **Enable GitHub Pages (when ready to publish Phase 1/2):**
   - [ ] Go to GitHub repo **Settings → Pages**
   - [ ] Under **Build and deployment → Source**, select **Deploy from a branch**
   - [ ] Branch: `main`, Folder: `/ (root)` → **Save**
   - [ ] Confirm live URL at `https://<YOUR-USERNAME>.github.io/medxai-guide/`

4. **Daily Antigravity Workflow (Zero Copy-Paste):**
   - Open `medxai-guide/` as your active workspace in Antigravity — `AGENTS.md` and `.agents/skills/` load automatically on every chat.
   - Preview locally anytime with `python3 -m http.server 8000` and open `http://localhost:8000`.
   - Commit and push (`git push`) to publish updates straight to GitHub Pages.
