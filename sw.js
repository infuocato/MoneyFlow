// Quando modifichi l'app, aumenta il numero di versione
const CACHE = 'moneyflow-v1.5';
const LOCAL = ['./', 'index.html', 'style.css', 'script.js', 'gestures.js', 'features.js', 'apple-touch-icon.png', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon-48.png', 'icons/apple-touch-icon.png'];
const FA = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/';
const REMOTE = [FA + 'css/all.min.css', FA + 'webfonts/fa-solid-900.woff2',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'];
const HOSTS = [location.host, 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(LOCAL.map(u => new Request(u, {cache: 'reload'})));
    await Promise.allSettled(REMOTE.map(u => c.add(u)));
    await self.skipWaiting();
  }));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('moneyflow-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Risponde subito dalla cache e intanto aggiorna la copia dalla rete
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !HOSTS.includes(new URL(req.url).host)) return;
  const cache = caches.open(CACHE);
  const network = fetch(req).then(async res => {
    if (res.ok || res.type === 'opaque') await (await cache).put(req, res.clone());
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith(cache.then(c => c.match(req, {ignoreVary: true, ignoreSearch: req.mode === 'navigate'}))
    .then(hit => hit || network));
});
