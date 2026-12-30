/* Only cache the public, static offline screen. Never cache enquiry details or API requests. */
const CACHE = 'veltraza-offline-v1';
const PREFIX = 'veltraza-offline-';
const PAGE = '/offline.html';
const OFFLINE_ASSETS = [
  PAGE,
  '/assets/veltraza/photos/kruger.webp',
  '/assets/veltraza/fonts/montserrat.woff2'
];
const OFFLINE_PATHS = new Set(OFFLINE_ASSETS);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(OFFLINE_ASSETS.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

async function offlinePage() {
  const cache = await caches.open(CACHE);
  return (await cache.match(PAGE)) || new Response('Offline. Please reconnect and try again.', {
    status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  if (request.mode === 'navigate') {
    // Do not serve stale bookings or pages. Use the network, then the offline screen on an outage.
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: 'no-store' });
        if (response.status >= 500 && response.status <= 599) return offlinePage();
        return response;
      } catch {
        return offlinePage();
      }
    })());
    return;
  }
  if (OFFLINE_PATHS.has(url.pathname)) {
    // The image and typeface remain available when the network is lost.
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) return response;
        const cache = await caches.open(CACHE);
        return (await cache.match(url.pathname)) || response;
      } catch {
        const cache = await caches.open(CACHE);
        return (await cache.match(url.pathname)) || Response.error();
      }
    })());
  }
});
