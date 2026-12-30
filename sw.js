// Bump VERSION whenever you change any file, so phones pick up the update.
const VERSION = 'nv-atlas-v6';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './img/bone-ax.webp',
  './img/bone-co.webp',
  './img/bone-sa.webp',
  './img/case-csdh.webp',
  './img/case-cvt.webp',
  './img/case-dwi.webp',
  './img/case-edh.webp',
  './img/case-fracture.webp',
  './img/case-hydro.webp',
  './img/case-ich.webp',
  './img/case-ivh.webp',
  './img/case-mca-early.webp',
  './img/case-mca-late.webp',
  './img/case-ms.webp',
  './img/case-real.webp',
  './img/case-sah.webp',
  './img/case-sdh.webp',
  './img/case-tumor.webp',
  './img/ct-ax.webp',
  './img/ct-co.webp',
  './img/ct-sa.webp',
  './img/t1-ax.webp',
  './img/t1-co.webp',
  './img/t1-sa.webp',
  './img/t2-ax.webp',
  './img/t2-co.webp',
  './img/t2-sa.webp',
  './img/CREDITS.txt'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache first: the app opens instantly and never needs the network once installed.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).catch(() =>
        e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()
      );
    })
  );
});
