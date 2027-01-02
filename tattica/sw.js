// Cache per giocare anche offline (stesso schema delle altre app del repo).
const CACHE = 'tattica-v60';
const FILES = ['./', 'index.html', 'style.css', '../engine.js', 'sprite-forge.js', 'regole.js', 'aspetti.js', 'campagna.js', 'disegni.js', 'arte.js', 'figure-motore.js', 'figure-ricette.js', 'figure-modelli.js', 'figure.js', 'figure-editor.js', 'sfondi-motore.js', 'sfondi.js', 'sfondi-dati.js', 'indietro.js', 'comune.js', 'effetti.js', 'aiuti.js', 'diario-testi.js', 'diario.js', 'musica.js', 'battaglia.js', 'citta.js', 'arruola.js', 'copione.js', 'editor.js', 'gioco.js', 'manifest.webmanifest', 'icon.svg', 'mondo.png', 'citta.png', 'fondali.png',
  'font/grenze-gotisch-latin-700-normal.woff2', 'font/alegreya-latin-500-normal.woff2', 'font/alegreya-latin-500-italic.woff2', 'font/alegreya-latin-800-normal.woff2'];
// La musica non si scarica tutta all'inizio: ogni brano resta sul dispositivo dopo il primo ascolto.
const MUSICA = 'musica-tattica-1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith('tattica-') && k !== CACHE) || (k.startsWith('musica-tattica-') && k !== MUSICA)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (/\/tattica\/musica\/.*\.mp3$/.test(new URL(e.request.url).pathname)) return e.respondWith(brano(e.request));
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
// I lettori audio chiedono il file a pezzi (Range): si tiene il brano intero e si risponde con il pezzo chiesto.
async function brano(q) {
  const c = await caches.open(MUSICA); let r = await c.match(q.url);
  if (!r) { r = await fetch(q.url); if (!r.ok) return r; await c.put(q.url, r.clone()).catch(() => {}); }
  const m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range') || ''); if (!m) return r;
  const b = await r.arrayBuffer(), da = +m[1], a = Math.min(m[2] ? +m[2] : b.byteLength - 1, b.byteLength - 1);
  if (da > a) return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${b.byteLength}` } });
  return new Response(b.slice(da, a + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${da}-${a}/${b.byteLength}`, 'Content-Length': String(a + 1 - da) } });
}
