const CACHE = 'weiyanwu-v1.2';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/base_city.png',
  './assets/ground.png',
  './assets/flag.png',
  './assets/logo.png',
  './assets/tower.png',
  './assets/tower_turret.png',
  './assets/soldier_player.png',
  './assets/soldier_enemy.png',
  './assets/n0.jpg',
  './assets/n2.jpg',
  './assets/n4.jpg',
  './assets/n6.jpg',
  './assets/n8.jpg',
  './assets/n10.jpg',
  './assets/n12.jpg',
  './assets/n14.jpg',
  './assets/n16.jpg'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then((c) => Promise.all(
      FILES.map((f) => c.add(f).catch(() => null))
    ))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
