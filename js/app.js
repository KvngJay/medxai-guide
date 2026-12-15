/**
 * The MedXAI Guide — Main App Controller (v1.1)
 * Connects passwordless Firebase Auth/Firestore, reactive state, Global Glossary,
 * 44-lesson syllabus & sequential unlock, Lesson 3/6/9 guest lock cadence,
 * Composable Lesson Renderer, Final Scenario Check, Compulsory Review Gate,
 * White-and-Gold Certificate ("Practical AI and Building Fundamentals"),
 * Single-Tier Hall of Fame, and post-core AI in Healthcare Early Access waitlist.
 */

import { APP_META, COMMUNITY_LINKS } from './config.js';
import {
  bootAuthSession,
  upgradeAccountWithGoogle,
  sendPasswordlessEmailLink,
  fetchHallOfFameEntries,
  submitHealthcareEarlyAccess,
  submitGraduateReview
} from './firebase.js';
import {
  getState,
  subscribe,
  setUiState,
  enableLocalPreviewState,
  hydrateFromAuth,
  recordLessonCompletion,
  recordGraduation,
  markReviewSubmitted
} from './state.js';
import {
  renderGlossaryDirectory,
  wireGlobalGlossaryEvents,
  closeGlossaryPopover
} from './glossary.js';
import {
  SECTIONS,
  CORE_LESSON_IDS,
  OPTIONAL_LESSON_IDS,
  getLessonMeta,
  isLessonUnlocked,
  isLessonCompleted,
  getNextCoreLessonId,
  getLessonPayload
} from './curriculum/index.js';
import { renderLessonView } from './renderer.js';
import {
  FINAL_SCENARIO_CHECK,
  countMeaningfulSentences,
  generateCertId,
  buildLinkedInCertUrl,
  buildWhatsAppShareUrl,
  renderCertificateCanvas,
  downloadCertificatePng
} from './gamification.js';

const LOCK_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
const CARET_SVG = `<svg class="toc-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
const CHEVRON_SVG = `<svg class="syllabus-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;

const expandedSidebarSections = new Set(['start']);
const expandedIndexSections = new Set(['start']);
let glossaryQuery = '';
let glossaryCategory = 'all';
let currentUpgradeHardLocked = false;

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHttpsUrl(url = '') {
  try {
    const u = new URL(String(url));
    return u.protocol === 'https:' ? u.href : '';
  } catch {
    return '';
  }
}

function showToast(message) {
  const region = document.getElementById('toastRegion');
  if (!region) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function isGuestHardLockedForLesson(lessonId, state) {
  const meta = getLessonMeta(lessonId);
  if (!meta) return false;
  if (!state.isAnonymous) return false;
  // Guests get Lessons 1–9 freely (with soft reminders after 3 and 6); Lesson 10+ requires free sign-in
  return !meta.optional && lessonId > APP_META.hardLockAfterLessonId;
}

function switchView(viewId) {
  closeGlossaryPopover();
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === viewId));
  document.querySelectorAll('[data-view]').forEach((btn) => {
    const isCurrent = btn.dataset.view === viewId;
    btn.classList.toggle('active', isCurrent);
    if (isCurrent) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  closeMobileSidebar();
  setUiState({ activeView: viewId });
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (viewId === 'view-glossary') {
    renderGlossaryDirectory({ query: glossaryQuery, category: glossaryCategory });
  }
  if (viewId === 'view-leaderboard') {
    loadHallOfFame(getState().hofTab || 'all-time');
  }
}

function openLesson(lessonId) {
  const state = getState();
  if (!isLessonUnlocked(lessonId, state)) {
    showToast('Complete the previous core lesson quick check to unlock this lesson.');
    return;
  }

  // Hard lock after Lesson 9 for anonymous guests
  if (isGuestHardLockedForLesson(lessonId, state)) {
    openUpgradeModal({ hardLock: true, milestone: 9 });
    return;
  }

  const lesson = getLessonPayload(lessonId);
  if (!lesson) return;

  expandedSidebarSections.add(lesson.sectionId);
  setUiState({ activeLessonId: lessonId, activeView: 'view-lesson' });

  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-lesson'));
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.classList.remove('active');
    btn.removeAttribute('aria-current');
  });
  closeMobileSidebar();
  window.scrollTo({ top: 0, behavior: 'instant' });

  renderLessonView(lesson, {
    onQuizPassed: ({ lesson: passedLesson, score, total }) => {
      const { newlyCompleted, xpAwarded } = recordLessonCompletion({
        lessonId: passedLesson.id,
        optional: passedLesson.optional,
        score,
        total
      });

      if (newlyCompleted && xpAwarded > 0) {
        showToast(`Lesson ${passedLesson.id} complete! +${xpAwarded} XP`);
      }

      // Guest sign-in cadence: soft prompt after 3 & 6, hard lock after 9
      const freshState = getState();
      if (freshState.isAnonymous) {
        if (passedLesson.id === APP_META.hardLockAfterLessonId) {
          setTimeout(() => openUpgradeModal({ hardLock: true, milestone: 9 }), 450);
        } else if ((APP_META.softPromptLessonIds || [3, 6]).includes(passedLesson.id)) {
          setTimeout(() => openUpgradeModal({ hardLock: false, milestone: passedLesson.id }), 450);
        }
      }
    },
    onNavigateLesson: (targetId) => openLesson(targetId),
    onOpenGraduation: () => {
      switchView('view-profile');
      setTimeout(() => {
        document.getElementById('graduationBox')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    },
    onToast: showToast
  });
}

function renderSidebarAndIndex(state) {
  const tocEl = document.getElementById('sidebarToc');
  const indexEl = document.getElementById('sectionsContainer');
  const nextCoreId = getNextCoreLessonId(state);

  if (tocEl) {
    tocEl.innerHTML = SECTIONS.map((sec) => {
      const expanded = expandedSidebarSections.has(sec.id);
      const itemsHtml = sec.lessons
        .map((lesson) => {
          const unlocked = isLessonUnlocked(lesson.id, state);
          const guestLocked = unlocked && isGuestHardLockedForLesson(lesson.id, state);
          const done = isLessonCompleted(lesson.id, state);
          const isActive = state.activeLessonId === lesson.id && state.activeView === 'view-lesson';
          const isCurrent = isActive || (!state.activeLessonId && lesson.id === nextCoreId);
          const marker = done ? '✓' : unlocked && !guestLocked ? String(lesson.id) : LOCK_SVG;
          return `
            <button
              class="toc-lesson-btn ${done ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${unlocked ? '' : 'locked'}"
              type="button"
              data-open-lesson="${lesson.id}"
              ${isCurrent ? 'aria-current="page"' : ''}
              ${unlocked ? '' : 'disabled'}
              ${guestLocked ? 'title="Sign in free (no password) to continue to Lesson 10+"' : ''}
            >
              <span class="toc-lesson-marker">${marker}</span>
              <span>${lesson.title}</span>
            </button>
          `;
        })
        .join('');

      return `
        <div class="toc-group ${expanded ? 'expanded' : ''}" data-section-id="${sec.id}">
          <button class="toc-group-toggle" type="button" aria-expanded="${expanded}">
            <span class="toc-group-left">
              <span class="toc-roman">${sec.roman}</span>
              <span class="toc-group-title">${sec.title}${sec.optional ? '<span class="toc-opt-note">Optional</span>' : ''}</span>
            </span>
            ${CARET_SVG}
          </button>
          <div class="toc-lessons">${itemsHtml}</div>
        </div>
      `;
    }).join('');

    tocEl.querySelectorAll('.toc-group-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.toc-group');
        const id = group.dataset.sectionId;
        const open = group.classList.toggle('expanded');
        btn.setAttribute('aria-expanded', String(open));
        if (open) expandedSidebarSections.add(id);
        else expandedSidebarSections.delete(id);
      });
    });

    tocEl.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => openLesson(Number(btn.dataset.openLesson)));
    });
  }

  if (indexEl) {
    indexEl.innerHTML = SECTIONS.map((sec) => {
      const expanded = expandedIndexSections.has(sec.id);
      const secDone = sec.lessons.filter((l) => isLessonCompleted(l.id, state)).length;
      const rowsHtml = sec.lessons
        .map((lesson) => {
          const unlocked = isLessonUnlocked(lesson.id, state);
          const guestLocked = unlocked && isGuestHardLockedForLesson(lesson.id, state);
          const done = isLessonCompleted(lesson.id, state);
          const statusLabel = done
            ? 'Done'
            : guestLocked
              ? 'Sign in'
              : sec.optional
                ? 'Optional'
                : unlocked
                  ? 'Open'
                  : 'Locked';
          return `
            <button
              class="syllabus-lesson-item"
              type="button"
              data-open-lesson="${lesson.id}"
              ${unlocked ? '' : 'disabled'}
            >
              <span class="syllabus-lesson-item-left">
                <span class="syllabus-lesson-num">${done ? '✓' : unlocked && !guestLocked ? lesson.id : LOCK_SVG}</span>
                <span>${lesson.title}</span>
              </span>
              <span class="tabular muted" style="font-size:0.8rem;">${statusLabel}</span>
            </button>
          `;
        })
        .join('');

      return `
        <div class="syllabus-row ${expanded ? 'expanded' : ''}" data-section-id="${sec.id}">
          <button class="syllabus-row-btn" type="button" aria-expanded="${expanded}">
            <span class="syllabus-row-left">
              <span class="syllabus-numeral">${sec.roman}</span>
              <span class="syllabus-title-wrap">
                <span class="syllabus-title">${sec.title}</span>
                ${sec.optional ? '<span class="syllabus-opt-pill">Optional</span>' : ''}
              </span>
            </span>
            <span class="syllabus-row-right">
              <span>${secDone}/${sec.lessons.length}</span>
              ${CHEVRON_SVG}
            </span>
          </button>
          <div class="syllabus-drawer">
            <div class="syllabus-lesson-list">${rowsHtml}</div>
          </div>
        </div>
      `;
    }).join('');

    indexEl.querySelectorAll('.syllabus-row-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.syllabus-row');
        const id = row.dataset.sectionId;
        const open = row.classList.toggle('expanded');
        btn.setAttribute('aria-expanded', String(open));
        if (open) expandedIndexSections.add(id);
        else expandedIndexSections.delete(id);
      });
    });

    indexEl.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => openLesson(Number(btn.dataset.openLesson)));
    });
  }
}

function renderStatsAndAccount(state) {
  const coreDone = (state.completedLessons || []).length;
  const optDone = (state.optionalCompleted || []).length;
  const coreTotal = CORE_LESSON_IDS.length;
  const optTotal = OPTIONAL_LESSON_IDS.length;
  const pct = Math.round((coreDone / coreTotal) * 100);
  const nextCoreId = getNextCoreLessonId(state);

  document.getElementById('sidebarCoreCount').textContent = `${coreDone} of ${coreTotal} core`;
  document.getElementById('sidebarProgressFill').style.width = `${pct}%`;
  document.getElementById('sidebarProgressBar').setAttribute('aria-valuenow', String(pct));
  document.getElementById('mobileProgressStat').textContent = `${coreDone}/${coreTotal}`;
  document.getElementById('streakCount').textContent = String(state.streakDays || 1);
  document.getElementById('xpCount').textContent = String(state.xp || 0);
  document.getElementById('overallProgressText').textContent = `${coreDone} of ${coreTotal} core completed`;

  const continueBtn = document.getElementById('continueBtn');
  if (continueBtn) {
    continueBtn.textContent = coreDone === 0 ? 'Start Lesson 1 →' : `Continue Lesson ${nextCoreId} →`;
  }

  // Profile metrics
  document.getElementById('profileXp').textContent = String(state.xp || 0);
  document.getElementById('profileStreak').textContent = String(state.streakDays || 1);
  document.getElementById('profileCoreCompleted').textContent = `${coreDone} / ${coreTotal}`;
  document.getElementById('profileOptionalCompleted').textContent = `${optDone} / ${optTotal}`;

  const subtitle = document.getElementById('profileSubtitle');
  const promptSlot = document.getElementById('sidebarPromptBook');
  const accountDesc = document.getElementById('accountBoxDesc');
  const accountActions = document.getElementById('accountBoxActions');

  if (!state.isAnonymous) {
    subtitle.textContent = `${state.displayName}${state.email ? ` (${state.email})` : ''} — synced`;
    const safeBookUrl = safeHttpsUrl(state.promptBook?.url);
    if (safeBookUrl) {
      promptSlot.classList.add('unlocked');
      promptSlot.innerHTML = `
        <span class="sidebar-resource-left">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
          </svg>
          <span>${escHtml(state.promptBook.title || '600+ AI Prompt Book')}</span>
        </span>
        <span class="sidebar-resource-tag">Open →</span>
      `;
      promptSlot.onclick = () => window.open(safeBookUrl, '_blank', 'noopener,noreferrer');

      accountDesc.textContent = `Signed in as ${state.displayName}${state.email ? ` (${state.email})` : ''}. Your progress syncs across devices and your 600+ AI Prompt Book is ready.`;
      accountActions.innerHTML = `<a class="btn btn-primary" href="${escHtml(safeBookUrl)}" target="_blank" rel="noopener noreferrer">Open 600+ AI Prompt Book →</a>`;
    } else {
      promptSlot.classList.add('unlocked');
      promptSlot.innerHTML = `
        <span class="sidebar-resource-left">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
          </svg>
          <span>600+ AI Prompt Book</span>
        </span>
        <span class="sidebar-resource-tag">Ready</span>
      `;
      promptSlot.onclick = () => {
        switchView('view-profile');
        showToast('Seed Firestore rewards/promptBook to link your live Prompt Book URL.');
      };
      accountDesc.textContent = `Signed in as ${state.displayName}${state.email ? ` (${state.email})` : ''}. Cloud sync is active across devices.`;
      accountActions.innerHTML = `<span class="muted" style="font-size:0.86rem;">Account synced (no password)</span>`;
    }
  } else {
    subtitle.textContent = state.offline
      ? 'Guest session — local cache active (connect online for cloud sync).'
      : 'Guest session — anonymous cloud sync active (free sign-in required after Lesson 9).';
    promptSlot.onclick = () => openUpgradeModal({ hardLock: false, milestone: 3 });
  }

  document.getElementById('pinnedRankName').textContent = ` ${state.displayName || 'Guest Learner'}`;
  document.getElementById('pinnedRankXp').textContent = `${state.xp || 0} XP`;

  // Graduation & Compulsory Review Gate -> White-and-Gold Certificate
  const finalBtn = document.getElementById('finalScenarioBtn');
  const reviewBtn = document.getElementById('openReviewBtn');
  const linkedinBtn = document.getElementById('linkedinCertBtn');
  const badgeBtn = document.getElementById('whatsappBadgeBtn');
  const shareBtn = document.getElementById('whatsappShareBtn');
  const certIdEl = document.getElementById('certIdDisplay');
  const previewWrap = document.getElementById('badgePreviewWrap');
  const previewImg = document.getElementById('badgePreviewImg');
  const gradDesc = document.getElementById('graduationDesc');

  const coreReady = coreDone >= coreTotal;
  const capstonePassed = Boolean(state.graduated);
  const reviewDone = Boolean(state.reviewSubmitted);
  const certUnlocked = capstonePassed && reviewDone;

  if (finalBtn) {
    finalBtn.disabled = !coreReady;
    finalBtn.textContent = capstonePassed
      ? 'Final Scenario Check Passed ✓'
      : coreReady
        ? 'Step 1: Start Final Scenario Check →'
        : `Final Scenario Check (${coreDone} / ${coreTotal} Core)`;
  }

  if (linkedinBtn) linkedinBtn.disabled = !certUnlocked;
  if (badgeBtn) badgeBtn.disabled = !certUnlocked;

  if (capstonePassed && !reviewDone) {
    if (gradDesc) {
      gradDesc.innerHTML = `<strong>Step 1 complete.</strong> You passed the Final Scenario Check. Write a brief review (one 2-sentence reflection required) to claim your certificate in <strong>Practical AI and Building Fundamentals</strong>.`;
    }
    if (reviewBtn) {
      reviewBtn.classList.remove('hidden');
      reviewBtn.disabled = false;
      reviewBtn.textContent = 'Step 2: Write review to claim certificate →';
    }
    if (certIdEl) certIdEl.classList.add('hidden');
    if (previewWrap) previewWrap.classList.add('hidden');
    if (shareBtn) shareBtn.classList.add('hidden');
  } else if (certUnlocked) {
    const certId = state.certId || generateCertId(state.uid || state.displayName);
    if (certIdEl) {
      certIdEl.textContent = `ID: ${certId}`;
      certIdEl.classList.remove('hidden');
    }
    if (gradDesc) {
      gradDesc.innerHTML = `<strong>Certificate ready.</strong> Your certificate in <strong>Practical AI and Building Fundamentals</strong> is ready below—download the high-res PNG, add it to LinkedIn, or share it on WhatsApp.`;
    }
    if (reviewBtn) reviewBtn.classList.add('hidden');
    if (shareBtn) shareBtn.classList.remove('hidden');

    const canvas = document.getElementById('badgeCanvas');
    if (canvas && previewWrap && previewImg) {
      const dataUrl = renderCertificateCanvas(canvas, {
        displayName: state.displayName,
        certId,
        coreCount: coreDone
      });
      if (dataUrl) {
        previewImg.src = dataUrl;
        previewWrap.classList.remove('hidden');
      }
    }
  } else {
    if (certIdEl) certIdEl.classList.add('hidden');
    if (previewWrap) previewWrap.classList.add('hidden');
    if (shareBtn) shareBtn.classList.add('hidden');
    if (reviewBtn) reviewBtn.classList.add('hidden');
  }
}

async function loadHallOfFame(mode = 'all-time') {
  const listEl = document.getElementById('leaderboardList');
  const state = getState();
  listEl.innerHTML = `<div class="empty-state">Loading ${mode === 'weekly' ? 'weekly' : 'all-time'} standings...</div>`;

  const entries = await fetchHallOfFameEntries(mode);
  if (!entries.length) {
    listEl.innerHTML = `<div class="empty-state">No ranked learners yet for this view. Save your free account after Lesson 3 to claim #1.</div>`;
    document.getElementById('pinnedRankNum').textContent = '#—';
    return;
  }

  let myRank = null;
  listEl.innerHTML = entries
    .map((entry, idx) => {
      const rank = idx + 1;
      const isMe = state.uid && entry.uid === state.uid;
      if (isMe) myRank = rank;
      const xpVal = mode === 'weekly' ? entry.weeklyXp || 0 : entry.xp || 0;
      return `
        <div class="leaderboard-row ${isMe ? 'is-me' : ''}">
          <span class="tabular accent-text" style="min-width:34px; font-weight:700;">#${rank}</span>
          <span style="flex:1; font-weight:600;">${escHtml(entry.displayName || 'Learner')}${isMe ? ' (You)' : ''}</span>
          <span class="tabular" style="font-weight:700;">${Number(xpVal) || 0} XP</span>
        </div>
      `;
    })
    .join('');

  document.getElementById('pinnedRankNum').textContent = myRank ? `#${myRank}` : '#—';
  const myXp = mode === 'weekly' ? state.weeklyXp || 0 : state.xp || 0;
  document.getElementById('pinnedRankXp').textContent = `${myXp} XP`;
}

// Sidebar & Modal helpers
const sidebar = document.getElementById('appSidebar');
const backdrop = document.getElementById('sidebarBackdrop');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const upgradeModal = document.getElementById('upgradeModal');
const waitlistModal = document.getElementById('waitlistModal');
const capstoneModal = document.getElementById('capstoneModal');
const reviewModal = document.getElementById('reviewModal');

function closeMobileSidebar() {
  sidebar.classList.remove('open');
  backdrop.classList.remove('visible');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

function openUpgradeModal({ hardLock = false, milestone = 3 } = {}) {
  currentUpgradeHardLocked = Boolean(hardLock);
  const eyebrow = document.getElementById('upgradeModalEyebrow');
  const title = document.getElementById('upgradeModalTitle');
  const body = document.getElementById('upgradeModalBody');
  const guestBtn = document.getElementById('closeUpgradeModal');

  document.getElementById('upgradeFeedback').classList.add('hidden');

  if (hardLock) {
    eyebrow.textContent = 'Lesson 9 complete, free sign-in required';
    title.textContent = 'Save your progress to continue to Lesson 10+';
    body.innerHTML =
      'You finished all 9 free guest lessons. Sign in free with Google or a 1-click email link (<strong>no password needed</strong>) to continue through Lesson 44 and open the <strong>600+ AI Prompt Book</strong>.';
    guestBtn.classList.add('hidden');
  } else if (milestone === 6) {
    eyebrow.textContent = 'Lesson 6 milestone, no password needed';
    title.textContent = 'Save your 6-lesson streak and get the 600+ Prompt Book';
    body.innerHTML =
      'Sign in free with Google or a 1-click email link (<strong>no password</strong>) so your progress stays safe across devices before Lesson 10.';
    guestBtn.classList.remove('hidden');
  } else {
    eyebrow.textContent = 'Lesson 3 milestone, no password needed';
    title.textContent = 'Save your progress and get the 600+ Prompt Book';
    body.innerHTML =
      'Sign in free with Google or a 1-click email link (<strong>no password to remember</strong>) to sync your progress across devices and open the <strong>600+ AI Prompt Book</strong>.';
    guestBtn.classList.remove('hidden');
  }

  upgradeModal.classList.remove('hidden');
}

function closeUpgradeModal() {
  upgradeModal.classList.add('hidden');
}

function openWaitlistModal() {
  const state = getState();
  const input = document.getElementById('waitlistEmailInput');
  if (state.email && input && !input.value) input.value = state.email;
  document.getElementById('waitlistFeedback').classList.add('hidden');
  waitlistModal.classList.remove('hidden');
}

function closeWaitlistModal() {
  waitlistModal.classList.add('hidden');
}

function openCapstoneModal() {
  const container = document.getElementById('capstoneContent');
  if (!container) return;
  const answers = {};
  const qs = FINAL_SCENARIO_CHECK.questions;
  const passBar = FINAL_SCENARIO_CHECK.passScore;

  const paintCapstone = () => {
    const answeredCount = Object.keys(answers).length;
    const allAnswered = answeredCount === qs.length;
    const score = qs.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
    const passed = allAnswered && score >= passBar;

    container.innerHTML = `
      <p class="muted" style="font-size:0.9rem; margin-bottom:14px;">${FINAL_SCENARIO_CHECK.subtitle}</p>
      <div>
        ${qs
          .map((q, qIdx) => {
            const chosen = answers[qIdx];
            const isAnswered = chosen !== undefined;
            return `
            <div class="quiz-question">
              <div class="quiz-prompt">${qIdx + 1}. ${q.prompt}</div>
              <div class="quiz-options">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = 'quiz-option';
                    if (isAnswered) {
                      if (oIdx === q.correctIndex) cls += ' correct';
                      else if (oIdx === chosen) cls += ' wrong';
                    }
                    return `<button type="button" class="${cls}" data-cq="${qIdx}" data-co="${oIdx}" ${isAnswered ? 'disabled' : ''}>${opt}</button>`;
                  })
                  .join('')}
              </div>
              ${isAnswered ? `<div class="quiz-explanation"><strong>${chosen === q.correctIndex ? 'Correct.' : 'Not quite.'}</strong> ${q.explanation}</div>` : ''}
            </div>
          `;
          })
          .join('')}
      </div>
      ${
        allAnswered
          ? `
        <div class="form-feedback ${passed ? 'success' : 'error'}" style="margin-top:16px;">
          ${
            passed
              ? `Passed (${score}/${qs.length})! One quick step left: complete the short review to unlock your certificate in Practical AI and Building Fundamentals.`
              : `You scored ${score}/${qs.length} (need ${passBar}/${qs.length}). Review the feedback above and retry.`
          }
        </div>
        <div class="rewards-actions">
          ${passed ? `<button type="button" class="btn btn-coral" data-next-review>${getState().reviewSubmitted ? 'View My Certificate →' : 'Continue to Quick Review →'}</button>` : `<button type="button" class="btn btn-outline" data-retry-capstone>Retry Final Scenario Check</button>`}
        </div>
      `
          : ''
      }
    `;

    container.querySelectorAll('[data-cq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.cq);
        if (answers[qIdx] !== undefined) return;
        answers[qIdx] = Number(btn.dataset.co);
        const nowDone = Object.keys(answers).length === qs.length;
        const nowScore = qs.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
        if (nowDone && nowScore >= passBar) {
          const st = getState();
          const certId = st.certId || generateCertId(st.uid || st.displayName);
          const { firstTime, xpAwarded } = recordGraduation({ certId, bonusXp: FINAL_SCENARIO_CHECK.bonusXp });
          if (firstTime && xpAwarded > 0) showToast(`Final Scenario Check passed! +${xpAwarded} Bonus XP`);
        }
        paintCapstone();
      });
    });

    const retryBtn = container.querySelector('[data-retry-capstone]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        Object.keys(answers).forEach((k) => delete answers[k]);
        paintCapstone();
      });
    }

    const nextReviewBtn = container.querySelector('[data-next-review]');
    if (nextReviewBtn) {
      nextReviewBtn.addEventListener('click', () => {
        closeCapstoneModal();
        switchView('view-profile');
        if (!getState().reviewSubmitted) {
          openReviewModal();
        }
      });
    }
  };

  paintCapstone();
  capstoneModal.classList.remove('hidden');
}

function closeCapstoneModal() {
  capstoneModal.classList.add('hidden');
}

function updateSentenceCounter() {
  const input = document.getElementById('revMain');
  const hint = document.getElementById('revSentenceHint');
  if (!input || !hint) return;
  const count = countMeaningfulSentences(input.value);
  if (count >= 2) {
    hint.textContent = `${count} sentences ✓`;
    hint.classList.add('valid');
  } else {
    hint.textContent = `${count} / 2 sentences minimum`;
    hint.classList.remove('valid');
  }
}

function openReviewModal() {
  document.getElementById('reviewFeedback').classList.add('hidden');
  updateSentenceCounter();
  reviewModal.classList.remove('hidden');
}

function closeReviewModal() {
  reviewModal.classList.add('hidden');
}

function setFeedback(elId, message, type) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = message;
  el.className = `form-feedback ${type}`;
  el.classList.remove('hidden');
}

function initShellInteractions() {
  document.querySelectorAll('#whatsappGroupBtn, #communityWhatsappBtn').forEach((link) => {
    link.href = COMMUNITY_LINKS.whatsappGroupUrl;
  });

  // Theme Toggle (Light default) with Sun/Moon SVG swap
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileThemeBtn = document.getElementById('mobileThemeBtn');
  const MOON_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path></svg>`;
  const SUN_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"></path></svg>`;

  const applyTheme = (theme) => {
    html.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    themeToggle.innerHTML = `${isDark ? SUN_ICON : MOON_ICON}<span id="themeToggleLabel">${isDark ? 'Light mode' : 'Dark mode'}</span>`;
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    mobileThemeBtn.innerHTML = isDark ? SUN_ICON : MOON_ICON;
    mobileThemeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    localStorage.setItem('medxai-theme', theme);
  };
  applyTheme(localStorage.getItem('medxai-theme') || 'light');
  const flipTheme = () => applyTheme(html.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  themeToggle.addEventListener('click', flipTheme);
  mobileThemeBtn.addEventListener('click', flipTheme);

  // Sidebar collapse / drawer
  const isDesktop = () => window.matchMedia('(min-width: 960px)').matches;
  mobileMenuBtn.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    backdrop.classList.toggle('visible', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('hideMenuBtn').addEventListener('click', () => {
    if (isDesktop()) document.body.classList.add('sidebar-collapsed');
    else closeMobileSidebar();
  });
  document.getElementById('desktopShowMenuBtn').addEventListener('click', () => {
    document.body.classList.remove('sidebar-collapsed');
  });
  backdrop.addEventListener('click', closeMobileSidebar);

  // View nav buttons
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.getElementById('brandHomeBtn').addEventListener('click', () => switchView('view-course'));
  document.getElementById('mobileBrandBtn').addEventListener('click', () => switchView('view-course'));
  document.getElementById('backToCourseBtn').addEventListener('click', () => switchView('view-course'));

  // Sidebar Finish direct shortcuts
  document.getElementById('sidebarFinalCheckBtn').addEventListener('click', () => {
    const st = getState();
    switchView('view-profile');
    if ((st.completedLessons || []).length >= CORE_LESSON_IDS.length) {
      openCapstoneModal();
    } else {
      document.getElementById('graduationBox')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast(`Complete all ${CORE_LESSON_IDS.length} core lessons to unlock the Final Scenario Check.`);
    }
  });

  document.getElementById('sidebarCertificateBtn').addEventListener('click', () => {
    switchView('view-profile');
    setTimeout(() => {
      document.getElementById('graduationBox')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  });

  // Hero Continue button
  document.getElementById('continueBtn').addEventListener('click', () => {
    openLesson(getNextCoreLessonId(getState()));
  });

  // Glossary Search & Category Filter
  const searchInput = document.getElementById('glossarySearch');
  searchInput.addEventListener('input', () => {
    glossaryQuery = searchInput.value;
    renderGlossaryDirectory({ query: glossaryQuery, category: glossaryCategory });
  });
  document.querySelectorAll('#glossaryCategoryFilters [data-category]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#glossaryCategoryFilters [data-category]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      glossaryCategory = tab.dataset.category;
      renderGlossaryDirectory({ query: glossaryQuery, category: glossaryCategory });
    });
  });

  wireGlobalGlossaryEvents(() => switchView('view-glossary'));

  // Hall of Fame Tabs
  document.querySelectorAll('[data-hof-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-hof-tab]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      const mode = tab.dataset.hofTab;
      setUiState({ hofTab: mode });
      loadHallOfFame(mode);
    });
  });

  // Passwordless Upgrade Modal (Google 1-click + Email 1-click link — NO password)
  document.getElementById('openUpgradeBtn').addEventListener('click', () =>
    openUpgradeModal({ hardLock: false, milestone: 3 })
  );
  document.getElementById('closeUpgradeModal').addEventListener('click', closeUpgradeModal);
  document.getElementById('closeUpgradeModalX').addEventListener('click', closeUpgradeModal);

  document.getElementById('googleLinkBtn').addEventListener('click', async () => {
    const btn = document.getElementById('googleLinkBtn');
    btn.disabled = true;
    btn.textContent = 'Connecting Google...';
    try {
      const result = await upgradeAccountWithGoogle(getState());
      hydrateFromAuth({ ...result, offline: false });
      setFeedback(
        'upgradeFeedback',
        result.promptBook?.url
          ? 'Progress saved! Lesson 10+ and the 600+ AI Prompt Book are now unlocked.'
          : 'Account linked and synced! Lesson 10+ is now unlocked.',
        'success'
      );
      showToast('Account synced & Prompt Book unlocked');
      setTimeout(closeUpgradeModal, 1400);
    } catch (err) {
      setFeedback('upgradeFeedback', err.message || 'Could not sign in with Google.', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Continue with Google';
    }
  });

  document.getElementById('emailLinkForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const displayName = document.getElementById('upgradeNameInput').value.trim();
    const email = document.getElementById('upgradeEmailInput').value.trim();
    const submitBtn = document.getElementById('emailLinkSubmitBtn');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending link...';
    try {
      await sendPasswordlessEmailLink({ displayName, email });
      setFeedback(
        'upgradeFeedback',
        `Check ${email}! Click the 1-click sign-in link in your inbox (no password needed) to sync your progress and unlock the 600+ Prompt Book.`,
        'success'
      );
      showToast(`Sign-in link sent to ${email}`);
    } catch (err) {
      setFeedback('upgradeFeedback', err.message || 'Could not send email sign-in link.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send 1-Click Sign-In Link';
    }
  });

  // Healthcare Early Access Waitlist Modal
  document.getElementById('healthcareWaitlistBtn').addEventListener('click', openWaitlistModal);
  document.getElementById('closeWaitlistModalX').addEventListener('click', closeWaitlistModal);

  document.getElementById('waitlistForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('waitlistEmailInput').value.trim();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Saving...';
    try {
      await submitHealthcareEarlyAccess(email);
      setFeedback('waitlistFeedback', 'You are on the early access list for AI in Healthcare.', 'success');
      document.getElementById('waitlistStatusText').textContent = 'You are on the early access list.';
      showToast('Added to AI in Healthcare early access');
      setTimeout(closeWaitlistModal, 1400);
    } catch (err) {
      setFeedback('waitlistFeedback', err.message || 'Could not submit waitlist right now.', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Join Early Access List';
    }
  });

  // Graduation, Compulsory Review Gate & White-and-Gold Certificate
  document.getElementById('finalScenarioBtn').addEventListener('click', openCapstoneModal);
  document.getElementById('closeCapstoneModalX').addEventListener('click', closeCapstoneModal);

  document.getElementById('linkedinCertBtn').addEventListener('click', () => {
    const st = getState();
    if (!st.graduated || !st.reviewSubmitted) return;
    const certId = st.certId || generateCertId(st.uid || st.displayName);
    window.open(buildLinkedInCertUrl({ certId }), '_blank', 'noopener,noreferrer');
  });

  document.getElementById('whatsappBadgeBtn').addEventListener('click', () => {
    const st = getState();
    if (!st.graduated || !st.reviewSubmitted) return;
    const certId = st.certId || generateCertId(st.uid || st.displayName);
    downloadCertificatePng(document.getElementById('badgeCanvas'), {
      displayName: st.displayName,
      certId,
      coreCount: (st.completedLessons || []).length
    });
    showToast('Certificate downloaded (PNG)');
  });

  document.getElementById('whatsappShareBtn').addEventListener('click', () => {
    const st = getState();
    if (!st.graduated || !st.reviewSubmitted) return;
    const certId = st.certId || generateCertId(st.uid || st.displayName);
    window.open(buildWhatsAppShareUrl({ displayName: st.displayName, certId }), '_blank', 'noopener,noreferrer');
  });

  document.getElementById('openReviewBtn').addEventListener('click', openReviewModal);
  document.getElementById('closeReviewModalX').addEventListener('click', closeReviewModal);
  document.getElementById('revMain').addEventListener('input', updateSentenceCounter);

  document.getElementById('reviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    document.getElementById('reviewFeedback').classList.add('hidden');
    const mainTakeaway = document.getElementById('revMain').value.trim();
    const sentenceCount = countMeaningfulSentences(mainTakeaway);

    if (sentenceCount < 2) {
      setFeedback(
        'reviewFeedback',
        'Please write at least 2 complete sentences for Question 1 (ending each sentence with a period, exclamation mark, or question mark).',
        'error'
      );
      document.getElementById('revMain').focus();
      return;
    }

    const st = getState();
    const btn = document.getElementById('reviewSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Unlocking your certificate...';
    try {
      await submitGraduateReview({
        displayName: st.displayName,
        email: st.email,
        certId: st.certId || generateCertId(st.uid || st.displayName),
        mainTakeaway,
        beforeState: document.getElementById('revBefore').value,
        howToImprove: document.getElementById('revImprove').value,
        wouldRecommend: document.getElementById('revRecommend').value,
        permissionToFeature: document.getElementById('revPermission').checked
      });
      markReviewSubmitted();
      setFeedback('reviewFeedback', 'Review saved! Your certificate is now unlocked.', 'success');
      showToast('Certificate unlocked!');
      setTimeout(closeReviewModal, 800);
    } catch (err) {
      setFeedback('reviewFeedback', err.message || 'Could not submit review right now.', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Submit Review & Unlock Certificate';
    }
  });

  // Modal backdrop & Escape close
  [upgradeModal, waitlistModal, capstoneModal, reviewModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!upgradeModal.classList.contains('hidden')) closeUpgradeModal();
      closeWaitlistModal();
      closeCapstoneModal();
      closeReviewModal();
      closeGlossaryPopover();
      closeMobileSidebar();
    }
  });

  // Online / Offline indicator + Service Worker
  const offlineIndicator = document.getElementById('offlineIndicator');
  const syncOnlineStatus = () => offlineIndicator.classList.toggle('hidden', navigator.onLine);
  window.addEventListener('online', syncOnlineStatus);
  window.addEventListener('offline', syncOnlineStatus);
  syncOnlineStatus();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const isLocalHost = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    window.addEventListener('load', () => {
      if (isLocalHost) {
        // Keep localhost dev reloads 100% fresh by clearing old SW caches automatically
        navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((reg) => reg.unregister());
        });
        if ('caches' in window) {
          caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
        }
      } else {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    });
  }
}

// Boot Sequence
initShellInteractions();

subscribe((state) => {
  renderSidebarAndIndex(state);
  renderStatsAndAccount(state);
});

// Localhost-only QA previews (?preview=grad or ?preview=lock9) — never active in production
const previewParam =
  location.hostname === 'localhost' || location.hostname === '127.0.0.1'
    ? new URLSearchParams(location.search).get('preview')
    : null;

if (previewParam === 'grad') {
  enableLocalPreviewState({
    isAnonymous: false,
    displayName: 'Ada Okafor',
    email: 'ada@example.com',
    xp: 2400,
    weeklyXp: 600,
    completedLessons: [...CORE_LESSON_IDS],
    optionalCompleted: [],
    graduated: false,
    reviewSubmitted: false
  });
} else if (previewParam === 'lock9') {
  enableLocalPreviewState({
    isAnonymous: true,
    displayName: 'Guest Learner',
    xp: 540,
    weeklyXp: 540,
    completedLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    optionalCompleted: []
  });
}

const initialState = getState();
renderSidebarAndIndex(initialState);
renderStatsAndAccount(initialState);
renderGlossaryDirectory({ query: '', category: 'all' });

if (!previewParam) {
  bootAuthSession((authResult) => {
    hydrateFromAuth(authResult);
    if (authResult.upgradedViaEmailLink) {
      showToast('Signed in! Progress synced & Prompt Book unlocked.');
    }
  }, getState);
}
