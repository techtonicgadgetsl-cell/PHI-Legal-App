const CACHE_NAME = 'phi-legal-modular-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './shared/styles.css',
  './shared/common.js',
  './acts/quarantine_mosquito.html',
  './acts/western_province.html',
  './acts/food_act.html',
  './acts/food_gazettes/hygiene.js',
  './acts/food_gazettes/labelling.js',
  './acts/food_gazettes/direct_act.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
