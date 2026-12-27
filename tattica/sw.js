// Cache per giocare anche offline (stesso schema delle altre app del repo).
const CACHE = 'tattica-v20';
const FILES = ['./', 'index.html', 'style.css', '../engine.js', 'sprite-forge.js', 'regole.js', 'aspetti.js', 'campagna.js', 'disegni.js', 'arte.js', 'comune.js', 'battaglia.js', 'citta.js', 'editor.js', 'gioco.js', 'manifest.webmanifest', 'icon.svg', 'mondo.png', 'fondali.png',
  'font/grenze-gotisch-latin-700-normal.woff2', 'font/alegreya-latin-500-normal.woff2', 'font/alegreya-latin-500-italic.woff2', 'font/alegreya-latin-800-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('tattica-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
