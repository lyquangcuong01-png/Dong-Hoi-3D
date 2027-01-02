// Đồng Hới 3D — bộ nhớ đệm mạng yếu (Service Worker).
// Giữ CACHE_VERSION khớp DH3D_CACHE_VERSION trong index.html; tăng
// phiên bản mỗi gói phát hành để đệm cũ bị xóa khi kích hoạt.
// Chiến lược:
// - Trang + dữ liệu cùng nguồn: ưu tiên mạng (có mạng là bản mới
//   nhất, không kẹt bản cũ), lỗi mạng mới dùng bản đệm và báo cho
//   trang hiện thanh "đang dùng bản đệm".
// - Thư viện Three.js CDN (URL cố định theo phiên bản): đệm trước,
//   tải mạng lần đầu; lỗi đệm CDN không làm hỏng trang.
// - Mọi yêu cầu khác (OSRM, Google Maps...): đi thẳng mạng, không đệm
//   (vị trí người dùng không bao giờ vào bộ nhớ đệm).
const CACHE_VERSION = 'v10-4';
const CACHE_NAME = 'dong-hoi-3d-' + CACHE_VERSION;
const PRECACHE = [
  './',
  'index.html',
  'data/geo-core.json',
  'data/geo-batch2.json',
  'data/landmarks.json',
  'data/services.json',
  'data/labels.json',
  'js/config.mjs',
  'js/search-core.mjs',
  'js/quality.mjs',
  'js/controls-core.mjs',
  'js/panel-manager.mjs',
  'js/model-registry.mjs',
  'js/storage.mjs',
  'js/routing-core.mjs'
];
const CDN_URLS = [
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Đệm từng file: một file lỗi không làm hỏng toàn bộ cài đặt.
    await Promise.all(PRECACHE.map((url) =>
      cache.add(url).catch(() => null)));
    await Promise.all(CDN_URLS.map((url) =>
      cache.add(url).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function notifyServedFromCache() {
  try {
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) =>
      client.postMessage({ type: 'dh3d-served-from-cache' }));
  } catch (e) { /* không báo được cũng không sao */ }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isCDN = CDN_URLS.includes(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !isCDN) return; // OSRM/Google Maps: mạng thẳng

  if (isCDN) {
    // Thư viện cố định phiên bản: đệm trước cho mạng yếu.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      cache.put(req, res.clone()).catch(() => null);
      return res;
    })());
    return;
  }

  // Trang + dữ liệu: ưu tiên mạng để không kẹt bản cũ.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone()).catch(() => null);
      return res;
    } catch (e) {
      const hit = await cache.match(req, { ignoreSearch: true }) ||
        (req.mode === 'navigate'
          ? await cache.match('index.html', { ignoreSearch: true })
          : null);
      if (hit) {
        notifyServedFromCache();
        return hit;
      }
      throw e;
    }
  })());
});
