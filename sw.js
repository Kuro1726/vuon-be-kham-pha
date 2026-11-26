'use strict';

const CACHE_NAME = 'vuon-be-kham-pha-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/Nunito.ttf',
  './style.css?v=offline-2',
  './farm.css?v=math-higher-4',
  './thinking.css?v=rhyme-join-1',
  './safe-area.css?v=home-screen-1',
  './child-experience.css?v=mic-ready-2',
  './lesson.js?v=ten-more-rhymes-1',
  './phonics-spelling.js?v=ten-more-rhymes-1',
  './child-feedback.js?v=feedback-1',
  './reading-question.js?v=offline-2',
  './thinking.js?v=rhyme-join-1',
  './observer.js',
  './music.js?v=autoplay-1',
  './farm-sound.js?v=farm-play-1',
  './farm.js?v=math-higher-2',
  './game.js?v=ten-more-rhymes-1',
  './app-mode.js?v=offline-2',
  './pointer.js?v=leaf-trail-2',
  './assets/garden-art.svg?v=ten-more-rhymes-1',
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
