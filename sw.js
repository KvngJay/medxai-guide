/**
 * The MedXAI Guide — Service Worker (v1.2 — Network-First Safe Offline PWA)
 * Uses network-first for all same-origin HTML/CSS/JS so updates never serve
 * mismatched ES modules or stale CSS when online, while falling back cleanly
 * to the cached 44-lesson shell when offline.
 */

const CACHE_NAME = 'medxai-guide-shell-v18';
const SHELL_ASSETS = [
  './',
  './index.html',
  './404.html',
  './manifest.json',
  './assets/icon.svg',
  './assets/dr-john-afam.jpg',
  './assets/fonts/newsreader-normal-latin.woff2',
  './assets/fonts/newsreader-italic-latin.woff2',
  './assets/fonts/ibm-plex-sans-400-latin.woff2',
  './assets/fonts/ibm-plex-sans-500-latin.woff2',
  './assets/fonts/ibm-plex-sans-600-latin.woff2',
  './assets/fonts/ibm-plex-sans-700-latin.woff2',
  './css/tokens.css',
  './css/styles.css',
  './js/config.js',
  './js/firebase.js',
  './js/state.js',
  './js/glossary.js',
  './js/renderer.js',
  './js/gamification.js',
  './js/app.js',
  './js/curriculum/index.js',
  './js/curriculum/section-00-start.js',
  './js/curriculum/section-01-basics.js',
  './js/curriculum/section-02-assistants.js',
  './js/curriculum/section-03-tools-opt.js',
  './js/curriculum/section-04-everyday.js',
  './js/curriculum/section-05-building.js',
  './js/curriculum/section-06-community.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Only handle same-origin static assets; Firebase, Google Fonts, etc. bypass directly
  if (url.origin !== self.location.origin) return;

  // Network-first with cache fallback: always loads fresh matching HTML/CSS/ESM online,
  // and serves the complete cached 44-lesson app cleanly offline.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          const cacheKey = request.mode === 'navigate' ? './index.html' : request;
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
        }
        return response;
      })
      .catch(() =>
        request.mode === 'navigate' ? caches.match('./index.html') : caches.match(request)
      )
  );
});
