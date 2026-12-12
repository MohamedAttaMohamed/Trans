const CACHE_NAME = 'misrnav-v11';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icons/misrnav.svg',
  './icons/misrnav-192.png',
  './icons/misrnav-512.png',
  './lib/maplibre-gl.css',
  './lib/maplibre-gl.js',
  './lib/pmtiles.js',
  './lib/mapbox-gl-rtl-text.js',
  './personal_store.js',
  './binary_router.js',
  './google_maps_links.js',
  './tracking_mode.js',
  './rail_overlay.js',
  './transit_planner.js',
  './ux_features.js',
  './misr_tools.js',
  './app.js',
  './data/egypt_tiles.wasm',
  './data/egypt_roads.wasm',
  './data/egypt_glyphs.wasm',
  './data/egypt_poi.json',
  './data/harkhuf_intel.json',
  './data/rail_tracks.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok && requestUrl.origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(requestUrl.pathname, copy));
        }
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('./index.html');
        return Promise.reject(new Error('Offline asset unavailable'));
      });
    })
  );
});
