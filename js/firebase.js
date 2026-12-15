/**
 * The MedXAI Guide — Firebase v13.4.0 Modular ESM Layer (Passwordless)
 * - Silent Anonymous Auth on Lesson 1
 * - Passwordless account upgrade: 1-click Google Sign-In OR Firebase Email Sign-In Link
 *   (no password required, preserves guest UID)
 * - Firestore sync for users/{uid}, hallOfFame/{uid}, protected rewards/promptBook,
 *   earlyAccess/{docId}, and compulsory graduate reviews/{docId}
 */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously,
  GoogleAuthProvider,
  EmailAuthProvider,
  linkWithPopup,
  linkWithCredential,
  signInWithPopup,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  addDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
import { FIREBASE_CONFIG } from './config.js';

const PENDING_LINK_EMAIL_KEY = 'medxai-pending-email';
const PENDING_LINK_NAME_KEY = 'medxai-pending-name';

let app = null;
let auth = null;
let db = null;
let firebaseReady = false;

export function currentISOWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function todayDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function ensureInit() {
  if (firebaseReady) return true;
  try {
    app = initializeApp(FIREBASE_CONFIG);
    auth = getAuth(app);
    db = getFirestore(app);
    firebaseReady = true;
    return true;
  } catch (err) {
    console.warn('[MedXAI Firebase] Init failed, continuing with local fallback:', err);
    return false;
  }
}

export function getFirebaseAuth() {
  ensureInit();
  return auth;
}

/**
 * Checks if the learner just returned via a passwordless email sign-in link,
 * links/signs them in without a password, and cleans the URL query params.
 */
async function handleReturningEmailLinkIfPresent(currentUser, currentSnapshot) {
  if (!auth || !isSignInWithEmailLink(auth, window.location.href)) return null;

  let email = localStorage.getItem(PENDING_LINK_EMAIL_KEY) || '';
  const pendingName = localStorage.getItem(PENDING_LINK_NAME_KEY) || '';
  if (!email) {
    email = window.prompt('Confirm your email address to finish signing in:') || '';
  }
  if (!email.trim()) return null;

  let user = currentUser;
  let restoredExisting = false;

  try {
    if (user && user.isAnonymous) {
      const cred = EmailAuthProvider.credentialWithLink(email.trim(), window.location.href);
      const res = await linkWithCredential(user, cred);
      user = res.user;
    } else {
      const res = await signInWithEmailLink(auth, email.trim(), window.location.href);
      user = res.user;
      restoredExisting = true;
    }
  } catch (err) {
    if (err.code === 'auth/credential-already-in-use' || err.code === 'auth/email-already-in-use') {
      const res = await signInWithEmailLink(auth, email.trim(), window.location.href);
      user = res.user;
      restoredExisting = true;
    } else {
      throw err;
    }
  }

  localStorage.removeItem(PENDING_LINK_EMAIL_KEY);
  localStorage.removeItem(PENDING_LINK_NAME_KEY);

  // Clean email-link parameters from address bar cleanly
  const cleanUrl = `${window.location.origin}${window.location.pathname}`;
  window.history.replaceState({}, document.title, cleanUrl);

  const finalName = pendingName || user.displayName || email.split('@')[0];
  if (finalName && !user.displayName) {
    await updateProfile(user, { displayName: finalName }).catch(() => {});
  }

  const upgradeData = {
    displayName: finalName,
    email: email.trim().toLowerCase(),
    isAnonymous: false,
    promptBookUnlocked: true,
    upgradedAt: serverTimestamp()
  };

  if (!restoredExisting && currentSnapshot) {
    Object.assign(upgradeData, {
      xp: currentSnapshot.xp || 0,
      weeklyXp: currentSnapshot.weeklyXp || 0,
      weekKey: currentISOWeekKey(),
      streakDays: currentSnapshot.streakDays || 1,
      completedLessons: currentSnapshot.completedLessons || [],
      optionalCompleted: currentSnapshot.optionalCompleted || [],
      trackerTicks: currentSnapshot.trackerTicks || {},
      quizScores: currentSnapshot.quizScores || {}
    });
  }

  await setDoc(doc(db, 'users', user.uid), upgradeData, { merge: true });
  const profile = await hydrateOrCreateUserDoc(user);

  await setDoc(
    doc(db, 'hallOfFame', user.uid),
    {
      displayName: profile.displayName || finalName,
      xp: profile.xp || 0,
      weeklyXp: profile.weeklyXp || 0,
      weekKey: currentISOWeekKey(),
      completedCount: (profile.completedLessons?.length || 0) + (profile.optionalCompleted?.length || 0),
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );

  const promptBook = await fetchProtectedPromptBook();
  return { user, profile, promptBook, upgradedViaEmailLink: true };
}

/**
 * Boots Firebase Auth: silently signs in anonymously if no session exists,
 * completes passwordless email-link sign-in if returning from inbox,
 * loads/creates users/{uid}, and fetches rewards/promptBook if upgraded.
 */
export function bootAuthSession(onProfileLoaded, getSnapshot) {
  if (!ensureInit()) {
    onProfileLoaded({ user: null, profile: null, promptBook: null, offline: true });
    return () => {};
  }

  let anonRequested = false;
  let emailLinkProcessed = false;

  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      // If returning from a passwordless email link with no local anon session, sign in directly
      if (!emailLinkProcessed && isSignInWithEmailLink(auth, window.location.href)) {
        emailLinkProcessed = true;
        try {
          const result = await handleReturningEmailLinkIfPresent(null, getSnapshot ? getSnapshot() : null);
          if (result) onProfileLoaded({ ...result, offline: false });
        } catch (err) {
          console.warn('[MedXAI Firebase] Email link completion warning:', err.code || err.message);
        }
        return;
      }

      if (!anonRequested) {
        anonRequested = true;
        try {
          await signInAnonymously(auth);
        } catch (err) {
          console.warn('[MedXAI Firebase] Anonymous sign-in unavailable:', err.code || err.message);
          onProfileLoaded({ user: null, profile: null, promptBook: null, offline: true, authError: err.code });
        }
      }
      return;
    }

    // Complete returning passwordless email link while preserving anonymous UID
    if (!emailLinkProcessed && isSignInWithEmailLink(auth, window.location.href)) {
      emailLinkProcessed = true;
      try {
        const result = await handleReturningEmailLinkIfPresent(user, getSnapshot ? getSnapshot() : null);
        if (result) {
          onProfileLoaded({ ...result, offline: false });
          return;
        }
      } catch (err) {
        console.warn('[MedXAI Firebase] Email link upgrade warning:', err.code || err.message);
      }
    }

    try {
      const profile = await hydrateOrCreateUserDoc(user);
      let promptBook = null;
      if (!user.isAnonymous) {
        promptBook = await fetchProtectedPromptBook();
      }
      onProfileLoaded({ user, profile, promptBook, offline: false });
    } catch (err) {
      console.warn('[MedXAI Firebase] Firestore hydrate warning:', err.code || err.message);
      onProfileLoaded({ user, profile: null, promptBook: null, offline: true });
    }
  });
}

async function hydrateOrCreateUserDoc(user) {
  const userRef = doc(db, 'users', user.uid);
  const snap = await getDoc(userRef);
  const weekKey = currentISOWeekKey();
  const today = todayDateKey();

  if (snap.exists()) {
    const data = snap.data();
    const updates = {};

    if (data.weekKey !== weekKey) {
      updates.weekKey = weekKey;
      updates.weeklyXp = 0;
    }

    if (data.lastActiveDate && data.lastActiveDate !== today) {
      const prev = new Date(`${data.lastActiveDate}T00:00:00Z`);
      const curr = new Date(`${today}T00:00:00Z`);
      const diffDays = Math.round((curr - prev) / 86400000);
      updates.streakDays = diffDays === 1 ? (data.streakDays || 1) + 1 : 1;
      updates.lastActiveDate = today;
    }

    if (Object.keys(updates).length > 0) {
      await setDoc(userRef, updates, { merge: true });
      return { ...data, ...updates };
    }
    return data;
  }

  const initialDoc = {
    displayName: user.displayName || 'Guest Learner',
    email: user.email || '',
    isAnonymous: Boolean(user.isAnonymous),
    promptBookUnlocked: !user.isAnonymous,
    xp: 0,
    weeklyXp: 0,
    weekKey,
    streakDays: 1,
    lastActiveDate: today,
    completedLessons: [],
    optionalCompleted: [],
    trackerTicks: {},
    quizScores: {},
    graduated: false,
    certId: '',
    reviewSubmitted: false,
    createdAt: serverTimestamp()
  };

  await setDoc(userRef, initialDoc, { merge: true });
  return initialDoc;
}

export async function syncProgressToCloud(uid, userPatch, hofProjection = null) {
  if (!firebaseReady || !uid) return;
  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(
      userRef,
      {
        ...userPatch,
        weekKey: currentISOWeekKey(),
        lastActiveDate: todayDateKey()
      },
      { merge: true }
    );

    if (hofProjection && !hofProjection.isAnonymous) {
      const hofRef = doc(db, 'hallOfFame', uid);
      await setDoc(
        hofRef,
        {
          displayName: hofProjection.displayName || 'MedXAI Learner',
          xp: hofProjection.xp || 0,
          weeklyXp: hofProjection.weeklyXp || 0,
          weekKey: currentISOWeekKey(),
          completedCount: hofProjection.completedCount || 0,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
    }
  } catch (err) {
    console.warn('[MedXAI Firebase] Cloud sync skipped:', err.code || err.message);
  }
}

export async function fetchProtectedPromptBook() {
  if (!firebaseReady || !auth?.currentUser || auth.currentUser.isAnonymous) return null;
  try {
    const snap = await getDoc(doc(db, 'rewards', 'promptBook'));
    if (snap.exists()) return snap.data();
    return null;
  } catch (err) {
    console.warn('[MedXAI Firebase] Could not fetch rewards/promptBook:', err.code || err.message);
    return null;
  }
}

function formatAuthError(err, providerLabel = 'Sign-in') {
  const code = err?.code || '';
  if (code === 'auth/unauthorized-domain') {
    return `Add "${window.location.hostname}" under Firebase Console → Authentication → Settings → Authorized domains, then try again.`;
  }
  if (code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation') {
    return `${providerLabel} needs to be enabled in Firebase Console → Authentication → Sign-in method.`;
  }
  if (code === 'auth/popup-blocked') {
    return 'Your browser blocked the sign-in window. Please allow popups for this site and tap again.';
  }
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'Sign-in was closed before finishing. Tap the button to try again.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error reaching Firebase Auth. Check your internet connection and try again.';
  }
  return err?.message || `Could not complete ${providerLabel.toLowerCase()} right now.`;
}

/**
 * 1-click Google Sign-In (zero password) preserving guest UID + local/cloud progress.
 * Works whether or not silent anonymous auth settled beforehand.
 */
export async function upgradeAccountWithGoogle(currentSnapshot) {
  if (!ensureInit() || !auth) {
    throw new Error('Could not initialize Firebase Auth. Refresh the page and try again.');
  }

  const provider = new GoogleAuthProvider();
  let user = auth.currentUser;

  try {
    if (user && user.isAnonymous) {
      const result = await linkWithPopup(user, provider);
      user = result.user;
    } else {
      const result = await signInWithPopup(auth, provider);
      user = result.user;
    }
  } catch (err) {
    if (
      err.code === 'auth/credential-already-in-use' ||
      err.code === 'auth/email-already-in-use' ||
      err.code === 'auth/provider-already-linked'
    ) {
      try {
        const result = await signInWithPopup(auth, provider);
        user = result.user;
      } catch (retryErr) {
        throw new Error(formatAuthError(retryErr, 'Google Sign-In'));
      }
    } else {
      throw new Error(formatAuthError(err, 'Google Sign-In'));
    }
  }

  const displayName = user.displayName || (user.email ? user.email.split('@')[0] : 'MedXAI Learner');
  const existingProfile = await hydrateOrCreateUserDoc(user).catch(() => ({}));
  const mergeIds = (a = [], b = []) => Array.from(new Set([...a, ...b])).sort((x, y) => x - y);

  const mergedCompleted = mergeIds(existingProfile.completedLessons, currentSnapshot?.completedLessons);
  const mergedOptional = mergeIds(existingProfile.optionalCompleted, currentSnapshot?.optionalCompleted);
  const mergedXp = Math.max(existingProfile.xp || 0, currentSnapshot?.xp || 0);
  const mergedWeeklyXp = Math.max(existingProfile.weeklyXp || 0, currentSnapshot?.weeklyXp || 0);
  const mergedStreak = Math.max(existingProfile.streakDays || 1, currentSnapshot?.streakDays || 1);

  const upgradeData = {
    displayName,
    email: user.email || '',
    isAnonymous: false,
    promptBookUnlocked: true,
    xp: mergedXp,
    weeklyXp: mergedWeeklyXp,
    weekKey: currentISOWeekKey(),
    streakDays: mergedStreak,
    completedLessons: mergedCompleted,
    optionalCompleted: mergedOptional,
    trackerTicks: { ...(currentSnapshot?.trackerTicks || {}), ...(existingProfile.trackerTicks || {}) },
    quizScores: { ...(currentSnapshot?.quizScores || {}), ...(existingProfile.quizScores || {}) },
    upgradedAt: serverTimestamp()
  };

  await setDoc(doc(db, 'users', user.uid), upgradeData, { merge: true }).catch(() => {});
  const profile = { ...existingProfile, ...upgradeData };

  await setDoc(
    doc(db, 'hallOfFame', user.uid),
    {
      displayName: profile.displayName || displayName,
      xp: mergedXp,
      weeklyXp: mergedWeeklyXp,
      weekKey: currentISOWeekKey(),
      completedCount: mergedCompleted.length + mergedOptional.length,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  ).catch(() => {});

  const promptBook = await fetchProtectedPromptBook();
  return { user, profile, promptBook };
}

/**
 * Sends a passwordless 1-click sign-in link to the learner's email (zero password!).
 */
export async function sendPasswordlessEmailLink({ displayName, email }) {
  if (!ensureInit() || !auth) {
    throw new Error('Could not connect to Firebase Auth right now.');
  }

  const cleanEmail = email.trim().toLowerCase();
  const cleanName = (displayName || '').trim();

  const actionCodeSettings = {
    url: `${window.location.origin}${window.location.pathname}`,
    handleCodeInApp: true
  };

  try {
    await sendSignInLinkToEmail(auth, cleanEmail, actionCodeSettings);
  } catch (err) {
    if (err.code === 'auth/operation-not-allowed') {
      throw new Error(
        'Email link sign-in needs to be enabled in Firebase Console (Authentication → Email/Password → Email link). You can use "Continue with Google" for instant 1-click access right now.'
      );
    }
    throw new Error(formatAuthError(err, 'Email link sign-in'));
  }

  localStorage.setItem(PENDING_LINK_EMAIL_KEY, cleanEmail);
  if (cleanName) localStorage.setItem(PENDING_LINK_NAME_KEY, cleanName);

  // Store name & email on current anonymous doc so identity is captured immediately
  if (auth.currentUser) {
    await setDoc(
      doc(db, 'users', auth.currentUser.uid),
      {
        displayName: cleanName || 'Learner',
        pendingEmail: cleanEmail
      },
      { merge: true }
    ).catch(() => {});
  }

  return { email: cleanEmail };
}

export async function fetchHallOfFameEntries(mode = 'all-time') {
  if (!firebaseReady || !db || !auth?.currentUser) return [];
  try {
    const colRef = collection(db, 'hallOfFame');
    const q =
      mode === 'weekly'
        ? query(colRef, where('weekKey', '==', currentISOWeekKey()), orderBy('weeklyXp', 'desc'), limit(25))
        : query(colRef, orderBy('xp', 'desc'), limit(25));

    const snap = await Promise.race([
      getDocs(q),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 4000))
    ]);
    return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
  } catch (err) {
    console.warn('[MedXAI Firebase] Hall of Fame query fallback:', err.code || err.message);
    return [];
  }
}

export async function submitHealthcareEarlyAccess(email) {
  if (!ensureInit() || !db) {
    throw new Error('Could not reach the server. Please check your connection and try again.');
  }
  if (!auth.currentUser) {
    await Promise.race([
      signInAnonymously(auth),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Could not start session. Please try again when online.')), 4000))
    ]);
  }
  const uid = auth?.currentUser?.uid || 'guest';
  await Promise.race([
    addDoc(collection(db, 'earlyAccess'), {
      uid,
      email: email.trim().toLowerCase(),
      track: 'healthcare',
      createdAt: serverTimestamp()
    }),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Request timed out. Please try again when online.')), 5000))
  ]);
}

/**
 * Saves compulsory graduate review to reviews/ AND mirrors it onto users/{uid}
 * so the learner's certificate unlock never stalls even if reviews/ rules are pending publish.
 */
export async function submitGraduateReview({
  displayName,
  email,
  mainTakeaway,
  beforeState,
  howToImprove,
  wouldRecommend,
  permissionToFeature,
  certId
}) {
  if (!ensureInit() || !db || !auth?.currentUser) return;

  const payload = {
    uid: auth.currentUser.uid,
    displayName: displayName || 'Graduate',
    email: email || '',
    certId: certId || '',
    mainTakeaway: (mainTakeaway || '').trim(),
    beforeState: (beforeState || '').trim(),
    howToImprove: (howToImprove || '').trim(),
    wouldRecommend: (wouldRecommend || '').trim(),
    permissionToFeature: Boolean(permissionToFeature),
    createdAt: serverTimestamp()
  };

  const cloudWrites = Promise.allSettled([
    addDoc(collection(db, 'reviews'), payload).catch(() => {}),
    setDoc(
      doc(db, 'users', auth.currentUser.uid),
      {
        reviewSubmitted: true,
        graduateReview: {
          mainTakeaway: payload.mainTakeaway,
          beforeState: payload.beforeState,
          howToImprove: payload.howToImprove,
          wouldRecommend: payload.wouldRecommend,
          permissionToFeature: payload.permissionToFeature
        }
      },
      { merge: true }
    ).catch(() => {})
  ]);

  // Never stall certificate unlock on slow/offline mobile connections
  await Promise.race([
    cloudWrites,
    new Promise((resolve) => setTimeout(resolve, 3500))
  ]);
}
