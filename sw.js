const CACHE_NAME = 'misrnav-v10';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icons/misrnav.svg',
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
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
