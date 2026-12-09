const CACHE_NAME = 'smot-pwa-shell-github-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/smot-192.png',
  './icons/smot-512.png',
  './icons/smot-maskable-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('smot-pwa-shell-') && key !== CACHE_NAME)
      .map(key => caches.delete(key))
  )));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  // Cache hanya aset PWA pada origin GitHub Pages; jangan cache API/data Apps Script.
  if (url.origin === self.location.origin && event.request.method === 'GET') {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
  }
});
