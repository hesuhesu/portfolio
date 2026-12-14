const CACHE_NAME = 'anos-sw-cache-v1';
const urlsToCache = ['/', '/index.html', '/manifest.json'];

// 설치
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    }),
  );
});

// 요청 가로채기
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    }),
  );
});

// 업데이트
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
});
