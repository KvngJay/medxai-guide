/**
 * The MedXAI Guide — Master 44-Lesson Curriculum Manifest (v1.1 LOCKED)
 * 40 Required Core Lessons + 4 Optional Specialized Tools (Section III)
 * Core Promise: Understand AI -> Use It Day-to-Day -> Build & Ship With AI
 */

import { SECTION_00_LESSONS } from './section-00-start.js';
import { SECTION_01_LESSONS } from './section-01-basics.js';
import { SECTION_02_LESSONS } from './section-02-assistants.js';
import { SECTION_03_LESSONS } from './section-03-tools-opt.js';
import { SECTION_04_LESSONS } from './section-04-everyday.js';
import { SECTION_05_LESSONS } from './section-05-building.js';
import { SECTION_06_LESSONS } from './section-06-community.js';

export const SECTIONS = [
  {
    id: 'start',
    roman: 'Start',
    title: 'Start here',
    optional: false,
    lessons: [
      { id: 1, title: 'How this guide works', readTimeMinutes: 5 },
      { id: 2, title: "What you'll be able to do (and build) by the end", readTimeMinutes: 6 },
      { id: 3, title: 'Your 10-week roadmap', readTimeMinutes: 6 },
      { id: 4, title: 'Setting up your free AI workspace', readTimeMinutes: 5 },
      { id: 5, title: 'The "Calm Precision" mindset', readTimeMinutes: 5 }
    ]
  },
  {
    id: 'basics',
    roman: 'I',
    title: 'What Is AI & How It Works',
    optional: false,
    lessons: [
      { id: 6, title: 'What AI actually is (and what it isn’t)', readTimeMinutes: 6 },
      { id: 7, title: 'How LLMs actually work (in plain English)', readTimeMinutes: 6 },
      { id: 8, title: 'AI words you need to know', readTimeMinutes: 7 },
      { id: 9, title: 'Context windows, tokens & why AI forgets', readTimeMinutes: 6 },
      { id: 10, title: 'What AI is great at—and where it fails', readTimeMinutes: 6 },
      { id: 11, title: 'Free vs. paid: what you actually need in 2026', readTimeMinutes: 5 }
    ]
  },
  {
    id: 'assistants',
    roman: 'II',
    title: 'The Core AI Tools',
    optional: false,
    lessons: [
      { id: 12, title: 'ChatGPT (OpenAI)', readTimeMinutes: 6 },
      { id: 13, title: 'Claude (Anthropic)', readTimeMinutes: 6 },
      { id: 14, title: 'Google Gemini', readTimeMinutes: 6 },
      { id: 15, title: 'Grok (xAI)', readTimeMinutes: 5 },
      { id: 16, title: 'DeepSeek & Open-Weight Models', readTimeMinutes: 6 },
      { id: 17, title: 'Others (Microsoft Copilot, Meta AI, etc.)', readTimeMinutes: 5 },
      { id: 18, title: 'How to Pick Your Primary Tool', readTimeMinutes: 5 }
    ]
  },
  {
    id: 'tools-opt',
    roman: 'III',
    title: 'Specialized AI Tools',
    optional: true,
    lessons: [
      { id: 19, title: 'Research AI (Perplexity, NotebookLM, Consensus, Elicit)', readTimeMinutes: 6 },
      { id: 20, title: 'Image AI (Midjourney, GPT-Image, Nano Banana, Firefly)', readTimeMinutes: 6 },
      { id: 21, title: 'Video AI (Google Veo, Runway, Kling, HeyGen)', readTimeMinutes: 6 },
      { id: 22, title: 'Audio & Voice AI (ElevenLabs, Whisper, NotebookLM Audio)', readTimeMinutes: 5 }
    ]
  },
  {
    id: 'everyday',
    roman: 'IV',
    title: 'Using AI Day-to-Day',
    optional: false,
    lessons: [
      { id: 23, title: 'Context beats clever prompts', readTimeMinutes: 6 },
      { id: 24, title: 'The 4-part prompt structure', readTimeMinutes: 6 },
      { id: 25, title: 'Iteration, Projects, Custom Instructions & Gems', readTimeMinutes: 7 },
      { id: 26, title: 'Reading, summarizing & brainstorming faster', readTimeMinutes: 6 },
      { id: 27, title: 'Docs & writing clearly without sounding robotic', readTimeMinutes: 6 },
      { id: 28, title: 'Spreadsheets, notes & everyday admin', readTimeMinutes: 6 },
      { id: 29, title: 'AI for Pictures & Visuals', readTimeMinutes: 6 },
      { id: 30, title: 'AI for Video — Part 1 (Scripting & Text-to-Video)', readTimeMinutes: 6 },
      { id: 31, title: 'AI for Video — Part 2 (Image-to-Video & Workflows)', readTimeMinutes: 6 },
      { id: 32, title: 'Catching hallucinations, privacy & workspace hygiene', readTimeMinutes: 6 }
    ]
  },
  {
    id: 'building',
    roman: 'V',
    title: 'Build & Ship With AI',
    optional: false,
    lessons: [
      { id: 33, title: 'What building with AI looks like (and picking your tool)', readTimeMinutes: 7 },
      { id: 34, title: 'Turning a daily problem into a 1-page spec', readTimeMinutes: 6 },
      { id: 35, title: 'Build #1: A useful single-page tool in 15 minutes', readTimeMinutes: 7 },
      { id: 36, title: 'Build #2: Turning notes, PDFs, or spreadsheets into a live mini-app', readTimeMinutes: 7 },
      { id: 37, title: 'Adding memory & user data (without writing backend code)', readTimeMinutes: 7 },
      { id: 38, title: 'Making it look good (especially on phones)', readTimeMinutes: 6 },
      { id: 39, title: 'When things break: practical debugging with AI', readTimeMinutes: 6 },
      { id: 40, title: 'Putting your tool live for free (GitHub Pages)', readTimeMinutes: 6 },
      { id: 41, title: 'Testing with 3 real people & shipping v2', readTimeMinutes: 5 }
    ]
  },
  {
    id: 'community',
    roman: 'VI',
    title: 'Proof of Work & Community',
    optional: false,
    lessons: [
      { id: 42, title: 'Turning what you built into a mini case study', readTimeMinutes: 6 },
      { id: 43, title: 'Staying current without AI fatigue', readTimeMinutes: 5 },
      { id: 44, title: 'Personal notes & growing with MedXAI Builders', readTimeMinutes: 5 }
    ]
  }
];

// Index all 44 authored lesson payloads by ID
const ALL_AUTHORED = [
  ...SECTION_00_LESSONS,
  ...SECTION_01_LESSONS,
  ...SECTION_02_LESSONS,
  ...SECTION_03_LESSONS,
  ...SECTION_04_LESSONS,
  ...SECTION_05_LESSONS,
  ...SECTION_06_LESSONS
];
const AUTHORED_LESSONS = new Map(ALL_AUTHORED.map((l) => [l.id, l]));

// Flat ordered lesson metadata list
export const ALL_LESSON_META = SECTIONS.flatMap((sec) =>
  sec.lessons.map((lesson) => ({
    ...lesson,
    sectionId: sec.id,
    sectionRoman: sec.roman,
    sectionTitle: sec.title,
    optional: sec.optional
  }))
);

export const CORE_LESSON_IDS = ALL_LESSON_META.filter((l) => !l.optional).map((l) => l.id);
export const OPTIONAL_LESSON_IDS = ALL_LESSON_META.filter((l) => l.optional).map((l) => l.id);

export function getLessonMeta(lessonId) {
  return ALL_LESSON_META.find((l) => l.id === lessonId) || null;
}

/**
 * Sequential unlock rule:
 * - Optional lessons (Section III) are ALWAYS unlocked and never gate core lessons.
 * - Lesson 1 is always unlocked.
 * - Required lesson N unlocks when the previous REQUIRED lesson is in state.completedLessons.
 */
export function isLessonUnlocked(lessonId, state) {
  const meta = getLessonMeta(lessonId);
  if (!meta) return false;
  if (meta.optional) return true;
  if (lessonId === CORE_LESSON_IDS[0]) return true;

  const coreIdx = CORE_LESSON_IDS.indexOf(lessonId);
  if (coreIdx <= 0) return true;
  const prevRequiredId = CORE_LESSON_IDS[coreIdx - 1];
  return (state.completedLessons || []).includes(prevRequiredId);
}

export function isLessonCompleted(lessonId, state) {
  const meta = getLessonMeta(lessonId);
  if (!meta) return false;
  return meta.optional
    ? (state.optionalCompleted || []).includes(lessonId)
    : (state.completedLessons || []).includes(lessonId);
}

export function getNextCoreLessonId(state) {
  const completed = state.completedLessons || [];
  const next = CORE_LESSON_IDS.find((id) => !completed.includes(id));
  return next || CORE_LESSON_IDS[CORE_LESSON_IDS.length - 1];
}

export function getNextLessonAfter(lessonId) {
  const idx = ALL_LESSON_META.findIndex((l) => l.id === lessonId);
  if (idx === -1 || idx + 1 >= ALL_LESSON_META.length) return null;
  return ALL_LESSON_META[idx + 1].id;
}

export function getPrevLessonBefore(lessonId) {
  const idx = ALL_LESSON_META.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return null;
  return ALL_LESSON_META[idx - 1].id;
}

/**
 * Returns full authored lesson payload, or a clean preview stub for lessons
 * queued for Phase 4 batch authoring.
 */
export function getLessonPayload(lessonId) {
  const meta = getLessonMeta(lessonId);
  if (!meta) return null;

  const authored = AUTHORED_LESSONS.get(lessonId);
  if (authored) {
    return {
      ...meta,
      ...authored
    };
  }

  return {
    ...meta,
    hook: 'This lesson is queued for the next authoring batch (Phase 4).',
    isComingSoon: true,
    glossaryTerms: [],
    blocks: [
      {
        type: 'prose',
        heading: 'Lesson in production',
        html: `
          <p><strong>${meta.title}</strong> is part of <em>${meta.sectionRoman}. ${meta.sectionTitle}</em>${meta.optional ? ' (Optional Reference Track)' : ''}.</p>
          <p>Full interactive blocks, glossary terms, and the bespoke applied quiz for this lesson are being authored in Phase 4. In the meantime, you can explore Lessons 1–3, search the Glossary, or join the <strong>MedXAI Builders</strong> WhatsApp Group.</p>
        `
      }
    ],
    quiz: null
  };
}
