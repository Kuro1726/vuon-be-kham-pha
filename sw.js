'use strict';

const CACHE_NAME = 'vuon-be-kham-pha-v9';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/Nunito.ttf',
  './style.css?v=voice-sticker-1',
  './farm.css?v=math-higher-4',
  './thinking.css?v=multiplication-1',
  './safe-area.css?v=home-screen-1',
  './child-experience.css?v=mic-ready-2',
  './lesson.js?v=thirty-rhymes-1',
  './phonics-spelling.js?v=thirty-rhymes-1',
  './child-feedback.js?v=feedback-1',
  './reading-question.js?v=voice-sticker-1',
  './thinking-data.js?v=multiplication-1',
  './thinking.js?v=multiplication-1',
  './observer.js',
  './music.js?v=music-rich-1',
  './farm-sound.js?v=farm-play-1',
  './farm.js?v=math-higher-2',
  './storage.js?v=refactor-1',
  './audio.js?v=refactor-1',
  './game.js?v=refactor-1',
  './app-mode.js?v=offline-2',
  './stickers.js?v=stickers-1',
  './pointer.js?v=leaf-trail-2',
  './assets/garden-art.svg?v=thirty-rhymes-1',
  './assets/farm/world-map.webp',
  './assets/farm/math-world.webp',
  './assets/farm/props-atlas.webp',
  './assets/farm/props-atlas-extra.webp',
  './assets/farm/characters-atlas.webp',
  './assets/thinking/objects.webp',
  './assets/thinking/events.webp',
  './assets/icons/app-180.png',
  './assets/icons/app-192.png',
  './assets/icons/app-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(CORE_ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname === '/sw.js') return;

  const isDocumentOrCode = request.mode === 'navigate' || /\.(html|js|css|webmanifest)$/i.test(url.pathname);

  if (isDocumentOrCode) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then(cached => cached || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.status === 200 && !request.headers.has('range')) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
