// Il foglio da disegno. I disegni sono liste di gesti (vedi logica.js), così pesano poco e si possono rivedere mentre nascono.
(function (root) {
  const L = 800, COLORI = ['#221a16', '#ffffff', '#8b8378', '#d8cdb8', '#d3302b', '#f0802a', '#f7cf3b', '#8fc740', '#2c8a4b', '#37b6b0', '#3f7fd6', '#2a3f8f', '#8a4fc0', '#ef8fb5', '#8a5330', '#f1c9a3'];
  const tinta = n => n < 1000 ? COLORI[n] : '#' + (n - 1000).toString(16).padStart(6, '0');
  const nuova = () => { const c = document.createElement('canvas'); c.width = c.height = L; return c; };
  const pulisci = x => { x.globalCompositeOperation = 'source-over'; x.fillStyle = '#fff'; x.fillRect(0, 0, L, L); };
  function tratto(x, g, da = 2, a = g.length) {
    x.strokeStyle = x.fillStyle = tinta(g[0]); x.lineWidth = g[1]; x.lineCap = x.lineJoin = 'round';
    if (a <= 4) { x.beginPath(); x.arc(g[2], g[3], g[1] / 2, 0, 7); x.fill(); return; }
    // Curve tra i punti di mezzo: la linea è liscia anche con pochi punti.
    const m = i => [(g[i] + g[i + 2]) / 2, (g[i + 1] + g[i + 3]) / 2];
    x.beginPath(); let i = Math.max(2, da - 4); if (i === 2) { x.moveTo(g[2], g[3]); x.lineTo(...m(2)); } else x.moveTo(...m(i));
    for (; i + 5 < a; i += 2) x.quadraticCurveTo(g[i + 2], g[i + 3], ...m(i + 2));
    if (a === g.length) x.lineTo(g[a - 2], g[a - 1]); x.stroke();
  }
  function secchiello(x, g) {
    const px = Math.round(g[2]), py = Math.round(g[3]); if (px < 0 || py < 0 || px >= L || py >= L) return;
    const im = x.getImageData(0, 0, L, L), d = im.data, q = new Uint8Array(L * L), i0 = py * L + px, b = i0 * 4, r = d[b], v = d[b + 1], bl = d[b + 2];
    const c = tinta(g[0]), R = parseInt(c.slice(1, 3), 16), V = parseInt(c.slice(3, 5), 16), B = parseInt(c.slice(5, 7), 16);
    const simile = i => { const k = i * 4; return Math.abs(d[k] - r) + Math.abs(d[k + 1] - v) + Math.abs(d[k + 2] - bl) < 90; };
    const pila = new Int32Array(L * L); let n = 0; pila[n++] = i0; q[i0] = 1;
    while (n) { const i = pila[--n], X = i % L; for (const j of [X ? i - 1 : -1, X < L - 1 ? i + 1 : -1, i - L, i + L]) if (j >= 0 && j < L * L && !q[j] && simile(j)) { q[j] = 1; pila[n++] = j; } }
    // Un pixel oltre il bordo, per non lasciare l'alone chiaro attorno alle linee.
    for (let i = 0; i < L * L; i++) { const X = i % L; if (q[i] === 1 || X && q[i - 1] === 1 || X < L - 1 && q[i + 1] === 1 || q[i - L] === 1 || q[i + L] === 1) { const k = i * 4; d[k] = R; d[k + 1] = V; d[k + 2] = B; } }
    x.putImageData(im, 0, 0);
  }
  const gesto = (x, g) => g[1] === -1 ? secchiello(x, g) : tratto(x, g);
  function dipingi(c, d) { const x = c.getContext('2d', { willReadFrequently: true }); pulisci(x); for (const g of d) gesto(x, g); return c; }
  // Rifà il disegno davanti a tutti in pochi secondi.
  function rivedi(c, d, ms = 2600) {
    const x = c.getContext('2d', { willReadFrequently: true }); pulisci(x);
    const peso = g => g[1] === -1 ? 40 : g.length + 12, tot = d.reduce((n, g) => n + peso(g), 0); let gi = 0, fatto = 2, speso = 0, t0 = 0, vivo = true;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { dipingi(c, d); return () => {}; }
    const passo = t => {
      if (!vivo) return; if (!c.isConnected && t0) return; t0 ||= t; const fin = Math.min(1, (t - t0) / ms) * tot;
      while (gi < d.length) {
        const g = d[gi], p = peso(g);
        if (speso + p <= fin) { if (g[1] === -1 || fatto === 2) gesto(x, g); else tratto(x, g, fatto); speso += p; gi++; fatto = 2; continue; }
        if (g[1] !== -1) { const a = Math.min(g.length, 2 + (Math.max(0, fin - speso) >> 1) * 2); if (a >= 8 && a > fatto) { tratto(x, g, fatto, a); fatto = a; } }
        break;
      }
      if (gi < d.length) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo); return () => { vivo = false; };
  }

  // Foglio su cui si disegna col dito. inizio: bozza da riprendere; salva(gesti) a ogni modifica.
  function foglio(c, inizio, salva) {
    c.width = c.height = L; let gesti = inizio || [], rifare = [], cestino = null, ora = null, dito = null; const x = c.getContext('2d', { willReadFrequently: true });
    // Una copia ogni tanto: «Annulla» non deve rifare tutto il disegno da capo.
    let foto = []; const scatta = () => { if (gesti.length % 12 === 0) { const f = nuova(); f.getContext('2d').drawImage(c, 0, 0); foto = foto.filter(z => z.n < gesti.length).concat({ n: gesti.length, f }).slice(-4); } };
    const rifai = () => { foto = foto.filter(z => z.n <= gesti.length); const z = foto.at(-1); pulisci(x); if (z) x.drawImage(z.f, 0, 0); for (const g of gesti.slice(z ? z.n : 0)) gesto(x, g); };
    const t = { colore: 0, spessore: 9, modo: 'penna', zoom: 1, cambia: () => {}, preso: () => {}, get gesti() { return gesti; }, get puoAnnullare() { return gesti.length > 0 || !!cestino; }, get puoRifare() { return rifare.length > 0; } };
    const punto = e => { const r = c.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * L), Math.round((e.clientY - r.top) / r.height * L)].map(v => Math.max(-50, Math.min(L + 50, v))); };
    const fine = () => { scatta(); rifare = []; salva(gesti); t.cambia(); };
    // Due dita ingrandiscono e spostano il foglio; il tratto cominciato col primo dito si butta via.
    const dita = new Map(); let pizzico = null, versa = null, z = 1, zx = 0, zy = 0;
    const inquadra = (nz, nx, ny) => { const w = c.parentElement.clientWidth; z = Math.max(1, Math.min(6, nz)); if (z < 1.04) z = 1; zx = Math.min(0, Math.max(w - w * z, nx)); zy = Math.min(0, Math.max(w - w * z, ny)); c.style.transformOrigin = '0 0'; c.style.transform = z === 1 ? '' : `translate(${zx}px,${zy}px) scale(${z})`; t.zoom = z; t.cambia(); };
    const misura = () => { const [a, b] = [...dita.values()], r = c.parentElement.getBoundingClientRect(); return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2 - r.left, y: (a[1] + b[1]) / 2 - r.top }; };
    c.onwheel = e => { e.preventDefault(); const r = c.parentElement.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, nz = Math.max(1, Math.min(6, z * Math.exp(-e.deltaY * .002))); inquadra(nz, X - (X - zx) * nz / z, Y - (Y - zy) * nz / z); };
    c.onpointerdown = e => {
      if (e.button > 0) return; e.preventDefault(); dita.set(e.pointerId, [e.clientX, e.clientY]);
      if (dita.size === 2) { versa = null; if (dito !== null) { dito = null; ora = null; rifai(); } pizzico = { ...misura(), z, zx, zy }; }
      if (dito !== null || pizzico) return; const p = punto(e);
      if (t.modo === 'pipetta') { const q = x.getImageData(Math.max(0, Math.min(L - 1, p[0])), Math.max(0, Math.min(L - 1, p[1])), 1, 1).data; return t.preso(q[0] << 16 | q[1] << 8 | q[2]); }
      if (t.modo === 'secchio') { versa = { id: e.pointerId, p }; return; }
      dito = e.pointerId; try { c.setPointerCapture(dito); } catch (_) { /* dito già alzato */ } ora = [t.modo === 'gomma' ? 1 : t.colore, t.modo === 'gomma' ? Math.min(120, t.spessore * 2) : t.spessore, ...p]; tratto(x, ora);
    };
    c.onpointermove = e => {
      if (dita.has(e.pointerId)) dita.set(e.pointerId, [e.clientX, e.clientY]);
      if (pizzico) { if (dita.size < 2) return; const m = misura(), nz = Math.max(1, Math.min(6, pizzico.z * m.d / pizzico.d)); return inquadra(nz, m.x - (pizzico.x - pizzico.zx) * nz / pizzico.z, m.y - (pizzico.y - pizzico.zy) * nz / pizzico.z); }
      if (e.pointerId !== dito) return; const prima = ora.length;
      for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = punto(q), n = ora.length; if (Math.hypot(p[0] - ora[n - 2], p[1] - ora[n - 1]) >= 5) ora.push(...p); }
      if (ora.length > prima && ora.length >= 6) tratto(x, ora, prima, ora.length);
    };
    const su = e => {
      dita.delete(e.pointerId); if (pizzico) { if (!dita.size) pizzico = null; return; }
      if (versa?.id === e.pointerId) { const g = [t.colore, -1, ...versa.p]; versa = null; if (e.type === 'pointercancel') return; gesti.push(g); gesto(x, g); return fine(); }
      if (e.pointerId !== dito) return; dito = null; gesti.push(ora); ora = null; fine();
    };
    c.onpointerup = c.onpointercancel = su;
    Object.assign(t, {
      annulla() { if (dito !== null) return; if (gesti.length) rifare.push(gesti.pop()); else if (cestino) { gesti.push(...cestino); cestino = null; } else return; rifai(); salva(gesti); t.cambia(); },
      rifai() { if (dito !== null || !rifare.length) return; const g = rifare.pop(); gesti.push(g); gesto(x, g); scatta(); salva(gesti); t.cambia(); },
      svuota() { if (dito !== null || !gesti.length) return; cestino = [...gesti]; gesti.length = 0; foto = []; pulisci(x); fine(); },
      intero() { inquadra(1, 0, 0); },
      tutto() { return ora ? [...gesti, ora] : gesti; }
    });
    rifai(); return t;
  }
  root.TELA = { L, COLORI, tinta, dipingi, rivedi, foglio, nuova };
})(window);
