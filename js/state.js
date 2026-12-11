/**
 * The MedXAI Guide — Reactive In-Memory State (Synced With Firestore)
 * Mirrors a lightweight local cache for instant offline paint while Firestore
 * remains the cloud source of truth.
 */

import { syncProgressToCloud, currentISOWeekKey, todayDateKey } from './firebase.js';

const LOCAL_CACHE_KEY = 'medxai-guide-state-v1';

const defaultState = () => ({
  uid: null,
  isAnonymous: true,
  displayName: 'Guest Learner',
  email: '',
  promptBookUnlocked: false,
  promptBook: null, // { title, url, updatedAt } fetched from Firestore rewards/promptBook
  xp: 0,
  weeklyXp: 0,
  weekKey: currentISOWeekKey(),
  streakDays: 1,
  lastActiveDate: todayDateKey(),
  completedLessons: [], // required core lesson IDs
  optionalCompleted: [], // optional lesson IDs (Section III)
  trackerTicks: {}, // { "s1-1": true, ... }
  quizScores: {}, // { "1": { score: 3, total: 3 } }
  graduated: false,
  certId: '',
  reviewSubmitted: false,
  activeView: 'view-course',
  activeLessonId: null,
  hofTab: 'all-time',
  offline: false
});

function loadLocalCache() {
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

function saveLocalCache(st) {
  try {
    const safeCopy = {
      displayName: st.displayName,
      email: st.email,
      isAnonymous: st.isAnonymous,
      promptBookUnlocked: st.promptBookUnlocked,
      xp: st.xp,
      weeklyXp: st.weeklyXp,
      weekKey: st.weekKey,
      streakDays: st.streakDays,
      lastActiveDate: st.lastActiveDate,
      completedLessons: st.completedLessons,
      optionalCompleted: st.optionalCompleted,
      trackerTicks: st.trackerTicks,
      quizScores: st.quizScores,
      graduated: Boolean(st.graduated),
      certId: st.certId || '',
      reviewSubmitted: Boolean(st.reviewSubmitted)
    };
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(safeCopy));
  } catch {
    // Ignore storage quota errors
  }
}

let state = loadLocalCache();
let previewMode = false;
const listeners = new Set();

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  if (!previewMode) saveLocalCache(state);
  listeners.forEach((fn) => fn(state));
}

export function enableLocalPreviewState(patch) {
  previewMode = true;
  state = { ...defaultState(), ...patch };
  notify();
}

export function setUiState(patch) {
  state = { ...state, ...patch };
  notify();
}

export function hydrateFromAuth({ user, profile, promptBook, offline }) {
  const next = { ...state, offline: Boolean(offline) };

  if (user) {
    next.uid = user.uid;
    next.isAnonymous = Boolean(user.isAnonymous);
    if (user.email) next.email = user.email;
    if (user.displayName) next.displayName = user.displayName;
  }

  if (profile) {
    // Merge completed arrays cleanly so local offline progress isn't lost on reconnect
    const mergeIds = (a = [], b = []) => Array.from(new Set([...a, ...b])).sort((x, y) => x - y);
    next.displayName = profile.displayName || next.displayName;
    next.email = profile.email || next.email;
    next.isAnonymous = user ? Boolean(user.isAnonymous) : Boolean(profile.isAnonymous);
    next.promptBookUnlocked = Boolean(profile.promptBookUnlocked || !next.isAnonymous);
    next.xp = Math.max(profile.xp || 0, next.xp || 0);
    next.weeklyXp = Math.max(profile.weeklyXp || 0, next.weeklyXp || 0);
    next.weekKey = profile.weekKey || currentISOWeekKey();
    next.streakDays = Math.max(profile.streakDays || 1, next.streakDays || 1);
    next.completedLessons = mergeIds(profile.completedLessons, next.completedLessons);
    next.optionalCompleted = mergeIds(profile.optionalCompleted, next.optionalCompleted);
    next.trackerTicks = { ...(next.trackerTicks || {}), ...(profile.trackerTicks || {}) };
    next.quizScores = { ...(next.quizScores || {}), ...(profile.quizScores || {}) };
    next.graduated = Boolean(profile.graduated || next.graduated);
    next.certId = profile.certId || next.certId || '';
    next.reviewSubmitted = Boolean(profile.reviewSubmitted || next.reviewSubmitted);
  }

  if (promptBook) {
    next.promptBook = promptBook;
    next.promptBookUnlocked = true;
  }

  state = next;
  notify();
}

/**
 * Records a passed lesson quiz, awards XP (first-time pass), and syncs to Firestore.
 * Returns { newlyCompleted, xpAwarded }.
 */
export function recordLessonCompletion({ lessonId, optional, score, total }) {
  const targetListKey = optional ? 'optionalCompleted' : 'completedLessons';
  const existing = state[targetListKey] || [];
  const alreadyDone = existing.includes(lessonId);

  const xpAwarded = alreadyDone ? 0 : optional ? 40 : 60;
  const updatedList = alreadyDone ? existing : [...existing, lessonId].sort((a, b) => a - b);

  const nextQuizScores = {
    ...(state.quizScores || {}),
    [String(lessonId)]: { score, total }
  };

  state = {
    ...state,
    [targetListKey]: updatedList,
    xp: (state.xp || 0) + xpAwarded,
    weeklyXp: (state.weeklyXp || 0) + xpAwarded,
    quizScores: nextQuizScores
  };

  notify();

  syncProgressToCloud(
    state.uid,
    {
      [targetListKey]: updatedList,
      xp: state.xp,
      weeklyXp: state.weeklyXp,
      streakDays: state.streakDays,
      quizScores: nextQuizScores
    },
    {
      isAnonymous: state.isAnonymous,
      displayName: state.displayName,
      xp: state.xp,
      weeklyXp: state.weeklyXp,
      completedCount: state.completedLessons.length + state.optionalCompleted.length
    }
  );

  return { newlyCompleted: !alreadyDone, xpAwarded };
}

/**
 * Toggles a checklist / 10-week roadmap tick and syncs to Firestore users/{uid}.
 */
export function toggleTrackerTick(tickId, checked) {
  const nextTicks = { ...(state.trackerTicks || {}), [tickId]: Boolean(checked) };
  state = { ...state, trackerTicks: nextTicks };
  notify();

  syncProgressToCloud(state.uid, { trackerTicks: nextTicks });
}

/**
 * Records passing the Final Scenario Check, awards capstone bonus XP, assigns certId, and syncs.
 */
export function recordGraduation({ certId, bonusXp = 200 }) {
  const firstTime = !state.graduated;
  const xpAdd = firstTime ? bonusXp : 0;

  state = {
    ...state,
    graduated: true,
    certId: state.certId || certId,
    xp: (state.xp || 0) + xpAdd,
    weeklyXp: (state.weeklyXp || 0) + xpAdd
  };

  notify();

  syncProgressToCloud(
    state.uid,
    {
      graduated: true,
      certId: state.certId,
      xp: state.xp,
      weeklyXp: state.weeklyXp
    },
    {
      isAnonymous: state.isAnonymous,
      displayName: state.displayName,
      xp: state.xp,
      weeklyXp: state.weeklyXp,
      completedCount: state.completedLessons.length + state.optionalCompleted.length
    }
  );

  return { firstTime, certId: state.certId, xpAwarded: xpAdd };
}

export function markReviewSubmitted() {
  state = { ...state, reviewSubmitted: true };
  notify();
  syncProgressToCloud(state.uid, { reviewSubmitted: true });
}
