// Quando modifichi l'app, aumenta il numero di versione
const CACHE = 'moneyflow-v10';
// file indispensabili: se uno manca l'installazione fallisce, così non resta una copia a metà
const CORE = ['./', 'index.html', 'style.css', 'script.js', 'gestures.js', 'features.js', 'manifest.webmanifest',
  'fonts/inter-latin-wght-normal.woff2', 'fonts/fa-subset.woff2'];
// icone: se una manca l'app si installa comunque
const ICONS = ['apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon-48.png',
  'icons/apple-touch-icon.png', 'icons/maskable-192.png', 'icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})));
    await Promise.allSettled(ICONS.map(u => c.add(new Request(u, {cache: 'reload'}))));
    await self.skipWaiting();
  }));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('moneyflow-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Solo risorse dell'app stessa (nessun server esterno). Risponde dalla cache e intanto aggiorna la copia dalla rete
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const cache = caches.open(CACHE);
  const network = fetch(req).then(async res => {
    if (res.ok) await (await cache).put(req, res.clone());
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith(cache.then(c => c.match(req, {ignoreVary: true, ignoreSearch: true}))
    .then(hit => hit || network));
});