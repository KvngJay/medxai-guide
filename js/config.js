/**
 * The MedXAI Guide — Central App Configuration (v1.1)
 * Public Firebase web client config (security enforced via firestore.rules).
 * Protected 600+ Prompt Book URL is NEVER hardcoded here — fetched from Firestore
 * `rewards/promptBook` only after non-anonymous sign-in.
 */

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC5B3olqcQym3Tl0Z-D2J0VVYxzTg3dIEU",
  authDomain: "medxai-guide.firebaseapp.com",
  projectId: "medxai-guide",
  storageBucket: "medxai-guide.firebasestorage.app",
  messagingSenderId: "158264833499",
  appId: "1:158264833499:web:f2a382c095257dc89763fe",
  measurementId: "G-NC5TKLWGX8"
};

export const COMMUNITY_LINKS = {
  whatsappGroupUrl: "https://chat.whatsapp.com/FWmIcT2yy8WHuogKMBKYJy?mode=gi_t",
  whatsappGroupName: "MedxAI Builders"
};

export const CERT_CONFIG = {
  name: "Practical AI and Building Fundamentals",
  organizationName: "MedXAI",
  verifyBaseUrl: "https://kvngjay.github.io/medxai-guide/"
};

export const APP_META = {
  totalLessons: 44,
  coreLessonsCount: 40,
  optionalLessonsCount: 4,
  softPromptLessonIds: [3, 6],
  hardLockAfterLessonId: 9
};
