self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Пропускаем запросы к API напрямую, без кэширования
  e.respondWith(fetch(e.request));
});
