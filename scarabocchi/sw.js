// Cache per aprire l'app anche offline (per giocare serve comunque la rete).
const CACHE = 'scara-v1';
const FILES = ['./', 'index.html', 'style.css', 'sprite-forge.js', 'parole.js', 'logica.js', 'avatar.js', 'tela.js', 'tavolo.js', 'indietro.js', 'app.js', 'lib/qrcode.js', 'manifest.webmanifest', 'icon.svg', 'piazza.png', 'taverna.png',
  ...['alegreya-latin-500-normal', 'alegreya-latin-500-italic', 'alegreya-latin-800-normal', 'grenze-gotisch-latin-700-normal'].map(f => `font/${f}.woff2`)];
// "reload" e "no-cache": scavalcano la cache HTTP del browser (GitHub Pages la tiene 10 minuti),
// così dopo un aggiornamento non si mescolano file vecchi e nuovi.
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('scara-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Prima la rete (per avere sempre l'ultima versione), poi la cache se offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin) || e.request.url.endsWith('.mp3')) return; // la musica si ascolta solo in rete
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
