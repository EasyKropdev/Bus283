const CACHE_NAME = 'bus-283-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './logo_v5.png'
];

// Встановлення: завантажуємо нові файли та одразу активуємо воркер
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Активація: видаляємо всі старі версії кешу
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Робота офлайн: беремо файли з кешу, якщо немає мережі
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
