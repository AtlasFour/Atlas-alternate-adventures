// Cache per giocare anche offline.
const CACHE = 'aaa-v7';
const FILES = ['./', 'index.html', 'style.css', 'engine.js', 'esempio.js', 'app.js', 'manifest.webmanifest', 'icon.svg'];
// "reload" e "no-cache": scavalcano la cache HTTP del browser (GitHub Pages la tiene 10 minuti),
// così dopo un aggiornamento non si mescolano file vecchi e nuovi.
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('aaa-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Prima la rete (per avere sempre l'ultima versione), poi la cache se offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
