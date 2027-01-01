// L'editor degli sfondi: si ritocca un panorama pixel per pixel, con un dito. I conti li fa sfondi-motore.js.
// Quello che si salva resta su questo dispositivo e prende subito il posto dello sfondo del gioco.
const Sfondi = {
  NOMI: { torre: 'La torre', bosco: 'Il bosco', villaggio: 'Il villaggio', monte: 'I monti', sala: 'La sala', bruma: 'La Bruma', locanda: 'La locanda', citta: 'Aldervane', citta2: 'Aldervane, dopo i lavori' },
  misure: k => k.startsWith('citta') ? [D.LC, D.HC] : [D.LS, D.HS],
  miei() { const o = Mem.leggi('sfondi', {}), f = {}; for (const k in this.NOMI) if (typeof o[k] === 'string' && o[k].startsWith('data:image/png;base64,')) f[k] = o[k]; return f; },
  // Da testo a disegno; niente se non è un'immagine della misura giusta.
  leggi: (k, url) => new Promise(si => { const i = new Image(); i.onload = () => { const [w, h] = Sfondi.misure(k); if (i.naturalWidth !== w || i.naturalHeight !== h) return si(null); const c = D.tela(w, h); c.getContext('2d').drawImage(i, 0, 0); si(c); }; i.onerror = () => si(null); i.src = url; }),
  async carica() { for (const [k, url] of Object.entries(this.miei())) D.cambia(k, await this.leggi(k, url)); },
  salva(k, c) { const o = this.miei(); if (c) o[k] = c.toDataURL('image/png'); else delete o[k]; if (!Mem.scrivi('sfondi', o)) return false; D.cambia(k, null); if (c) { const q = D.tela(c.width, c.height); q.getContext('2d').drawImage(c, 0, 0); D.cambia(k, q); } return true; },
  // Com'è adesso nel gioco. Per la città finita contano solo i quattro edifici che si ampliano.
  adesso(k) { if (!k.startsWith('citta')) return D.sfondo(k); const c = D.tela(D.LC, D.HC); D.piazza(c.getContext('2d'), k === 'citta2', 0, 0, D.LC, D.HC); return c; },
  zona(k) { if (k !== 'citta2') return null; const m = new Uint8Array(D.LC * D.HC); for (const [x, y, w, h] of Object.values(LAVORI)) for (let j = y; j < y + h; j++) m.fill(1, j * D.LC + x, j * D.LC + x + w); return m; },
  // I pixel di un disegno. Aprendo la cartella con un doppio clic il browser non li fa leggere: allora si usano le copie in sfondi-dati.js.
  pixel: c => new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer),
  async pronti() {
    const prova = () => { try { this.pixel(D.originale('torre')); return true; } catch (e) { return false; } }; if (prova()) return true;
    if (!self.SFONDI_DATI) await new Promise(si => { const s = el('script', { src: 'sfondi-dati.js', onload: si, onerror: si }); document.head.append(s); });
    if (self.SFONDI_DATI) await Promise.all(Object.entries(D.fogli).map(([k, i]) => new Promise(si => { i.onload = i.onerror = si; i.src = self.SFONDI_DATI[k]; }))); return prova();
  },
};

async function EditorSfondi(chi) {
  if (!await Sfondi.pronti()) return avviso('Qui non riesco a leggere i disegni: prova con un altro browser');
  const F = Ferri, N = Sfondi.NOMI, testa = (tit, a, b) => el('div', { className: 'testa' }, a, tit, b), px = t => el('b', { className: 'px' }, t);
  if (!chi) { // la galleria
    const miei = Sfondi.miei(), scheda = k => el('button', { type: 'button', className: miei[k] ? 'mio' : '', onclick: () => EditorSfondi(k) }, Sfondi.adesso(k), el('span', {}, N[k]), miei[k] ? el('small', {}, 'cambiato') : null);
    App.mostra(el('section', { id: 'sfondi', className: 'piena' }, testa(px('Sfondi'), btn('Indietro', () => titolo()), btn('Altro', altro)), el('div', { className: 'corpo' }, el('p', { className: 'nota' }, 'Tocca uno sfondo per ritoccarlo. Quando salvi lo vedi subito nel gioco, e l’originale si può sempre riavere.'),
      el('h3', {}, 'Storia e scontri'), el('div', { className: 'galleria alta' }, Object.keys(D.SFONDI).map(scheda)), el('h3', {}, 'La piazza'), el('div', { className: 'galleria larga' }, ['citta', 'citta2'].map(scheda)))));
    return;
  }
  function altro() {
    const n = Object.keys(Sfondi.miei()).length, testo = () => JSON.stringify({ sfondi: Sfondi.miei(), versione: 1 });
    foglio('Sfondi', el('p', {}, n ? `Su questo dispositivo ne hai cambiati ${n}. Salvali in un file per portarli altrove, o per metterli nel gioco per tutti.` : 'Non hai ancora cambiato nessuno sfondo.'), el('div', { className: 'pila' },
      n ? btn('Salva i miei sfondi in un file', () => scarica('sfondi-modificati.json', testo())) : null, n ? btn('Copia i miei sfondi', async () => { try { await navigator.clipboard.writeText(testo()); avviso('Copiati: incollali dove vuoi'); } catch (e) { avviso('Copia non riuscita'); } }) : null, btn('Aggiungi da un altro dispositivo', aggiungi),
      n ? btn('Torna agli sfondi originali', () => conferma('Tornare agli sfondi originali?', 'I tuoi ritocchi vanno persi, se non li hai salvati in un file.', 'Torna agli originali', () => { for (const k of Object.keys(Sfondi.miei())) Sfondi.salva(k, null); EditorSfondi(); })) : null), btn('Chiudi', chiudi, 'no'));
  }
  function aggiungi() {
    const a = el('textarea', { rows: 4, placeholder: 'Incolla qui il testo copiato', 'aria-label': 'Testo degli sfondi' }), metti = async t => {
      let n = 0, o; try { o = JSON.parse(t).sfondi || {}; } catch (e) { return avviso('Questo testo non contiene sfondi'); }
      for (const k in N) if (typeof o[k] === 'string' && o[k].startsWith('data:image/png;base64,')) { const c = await Sfondi.leggi(k, o[k]); if (!c) continue; if (!Sfondi.salva(k, c)) return avviso('Memoria del telefono piena: non salvato'); n++; }
      if (!n) return avviso('Questo testo non contiene sfondi'); chiudi(); EditorSfondi(); avviso(n === 1 ? 'Uno sfondo aggiunto' : n + ' sfondi aggiunti');
    };
    foglio('Aggiungi sfondi', scegliFile('Scegli il file', '.json,application/json', async f => metti(await f.text())), a, el('p', { className: 'nota' }, 'Prendono il posto di quelli che hai già cambiato.'), el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Aggiungi', () => metti(a.value), 'si')));
  }
  function scegliFile(testo, tipi, fn) { const i = el('input', { type: 'file', accept: tipi, className: 'solo-voce', tabIndex: -1, 'aria-hidden': 'true', onchange: () => { const f = i.files[0]; i.value = ''; if (f) fn(f); } }); return el('div', { className: 'pila' }, btn(testo, () => i.click()), i); }

  // ---------- il tavolo da disegno ----------
  const [W, H] = Sfondi.misure(chi), zona = Sfondi.zona(chi), orig = Sfondi.pixel(D.originale(chi)), bozza = Mem.leggi('sfondi-bozza', null);
  let P = Sfondi.pixel(Sfondi.adesso(chi)), sporco = false; if (bozza && bozza.k === chi) { const c = await Sfondi.leggi(chi, bozza.url); if (c) { P = Sfondi.pixel(c); sporco = true; avviso('Ripresa dall’ultima volta: non avevi salvato'); } }
  const carta = D.tela(W, H), cg = carta.getContext('2d'), tavolo = el('canvas', { className: 'tavolo', 'aria-label': 'Lo sfondo: disegna con un dito, sposta e ingrandisci con due' }), g = tavolo.getContext('2d'), lente = Object.assign(D.tela(104, 104), { className: 'lente' }), area = el('div', { className: 'area' }, tavolo, lente); lente.hidden = true;
  const indietro = [], avanti = []; let tab = 'disegna', ferro = 'matita', grosso = 2, colore = 0, retino = false, larghezza = 2, guida = false, vista = null, sel = null, pezzo = null, luce = 'calda', raggio = W > 200 ? 46 : 30, manopole = {}, prova = null, spari = null, lampeggia = 0, tBozza = 0, tavolozza = [], vivo = true;
  const imm = p => new ImageData(new Uint8ClampedArray(p.px.buffer, p.px.byteOffset, p.px.byteLength), p.w, p.h), stendi = () => cg.putImageData(imm({ px: prova || P, w: W, h: H }), 0, 0);
  const contaColori = () => { tavolozza = F.inFila(F.colori(P).slice(0, 110).map(c => c[0])); };
  const segna = prima => { indietro.push(prima); if (indietro.length > 30) indietro.shift(); avanti.length = 0; cambiato(); };
  function cambiato() { sporco = true; contaColori(); stendi(); disegna(); bottoni(); clearTimeout(tBozza); tBozza = setTimeout(() => { if (vivo && sporco) Mem.scrivi('sfondi-bozza', { k: chi, url: carta.toDataURL('image/png') }); }, 900); }
  const passo = (da, a) => { if (!da.length || pezzo) return; a.push(P); P = da.pop(); prova = spari = null; manopole = {}; cambiato(); pannelloNuovo(); };
  const fatto = nuovo => { const prima = P; P = nuovo; prova = null; segna(prima); };

  // ---------- vista: zoom, spostamento, disegno ----------
  const dpr = () => Math.min(3, self.devicePixelRatio || 1);
  function adatta() { const r = area.getBoundingClientRect(); if (!r.width) return; const s = Math.min(r.width / W, r.height / H); vista = { s, x: (r.width - W * s) / 2, y: (r.height - H * s) / 2, min: s * .8 }; disegna(); }
  function misura() { const r = area.getBoundingClientRect(), k = dpr(); tavolo.width = Math.round(r.width * k); tavolo.height = Math.round(r.height * k); if (!vista) adatta(); else disegna(); }
  function limita() { const r = area.getBoundingClientRect(), v = vista; v.s = Math.max(v.min, Math.min(28, v.s)); v.x = Math.min(r.width - 40, Math.max(40 - W * v.s, v.x)); v.y = Math.min(r.height - 40, Math.max(40 - H * v.s, v.y)); }
  let inCoda = false; function disegna() { if (!inCoda) { inCoda = true; requestAnimationFrame(() => { inCoda = false; if (vivo && vista) pittura(); }); } }
  function pittura() {
    const k = dpr(), v = vista; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1d140d'; g.fillRect(0, 0, tavolo.width, tavolo.height); g.setTransform(k * v.s, 0, 0, k * v.s, k * v.x, k * v.y); g.imageSmoothingEnabled = false; g.drawImage(carta, 0, 0);
    if (pezzo) { g.drawImage(pezzo.c, pezzo.x, pezzo.y); riquadro([pezzo.x, pezzo.y, pezzo.w, pezzo.h]); }
    if (zona) { g.fillStyle = 'rgba(29,20,13,.72)'; if (!zona.velo) { zona.velo = D.tela(W, H); const z = zona.velo.getContext('2d'); z.fillStyle = '#1d140d'; z.fillRect(0, 0, W, H); for (const [x, y, w, h] of Object.values(LAVORI)) z.clearRect(x, y, w, h); } g.globalAlpha = .72; g.drawImage(zona.velo, 0, 0); g.globalAlpha = 1; }
    if (lampeggia) { g.fillStyle = 'rgba(255,255,255,.85)'; for (let p = 0; p < P.length; p++) if (P[p] === lampeggia) g.fillRect(p % W, p / W | 0, 1, 1); }
    if (v.s >= 9) { g.strokeStyle = 'rgba(255,240,210,.16)'; g.lineWidth = 1 / v.s; g.beginPath(); for (let x = 0; x <= W; x++) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 0; y <= H; y++) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); }
    if (sel) riquadro(sel); if (guida) guide();
  }
  function riquadro([x, y, w, h]) { const l = 1.6 / vista.s; g.lineWidth = l * 2; g.strokeStyle = '#1d140d'; g.strokeRect(x, y, w, h); g.lineWidth = l; g.setLineDash([5 / vista.s, 4 / vista.s]); g.strokeStyle = '#ffe08a'; g.strokeRect(x, y, w, h); g.setLineDash([]); }
  // Dove cadono le cose del gioco: i bordi che un telefono stretto taglia, il riquadro del testo, la fascia degli scontri.
  function guide() {
    const lato = (W - H * .462) / 2, scritta = (t, y) => { g.font = `800 ${Math.max(6, 13 / vista.s)}px Alegreya,serif`; g.fillStyle = '#fff3dd'; g.strokeStyle = '#1d140d'; g.lineWidth = 3 / vista.s; g.textBaseline = 'top'; const x = lato + 3; g.strokeText(t, x, y + 2); g.fillText(t, x, y + 2); };
    g.fillStyle = 'rgba(20,10,6,.5)'; g.fillRect(0, 0, lato, H); g.fillRect(W - lato, 0, lato, H); g.fillStyle = 'rgba(247,236,210,.34)'; g.fillRect(lato, H * .66, W - 2 * lato, H * .34); scritta('Qui c’è il testo', H * .66);
    const y = D.PALCO[chi]; if (y) { g.strokeStyle = '#8fd0ff'; g.lineWidth = 2 / vista.s; g.strokeRect(0, y, W, 90); scritta('Negli scontri', y); }
  }
  // La lente mostra che cosa c'è sotto il dito.
  function ingrandisci(x, y, e) {
    if (e.pointerType === 'mouse' || vista.s > 11) return; const r = area.getBoundingClientRect(), q = lente.getContext('2d'), n = 13; lente.hidden = false; lente.classList.toggle('destra', e.clientX - r.left < r.width / 2); q.imageSmoothingEnabled = false; q.fillStyle = '#1d140d'; q.fillRect(0, 0, 104, 104); q.drawImage(carta, x - 6, y - 6, n, n, 0, 0, 104, 104);
    q.strokeStyle = '#fff3dd'; q.lineWidth = 1.5; const a = ['matita', 'originale', 'chiaro', 'scuro'].includes(ferro) && tab === 'disegna' ? grosso : 1, o = (6 - Math.floor((a - 1) / 2)) * 8; q.strokeRect(o, o, a * 8, a * 8);
  }

  // ---------- le dita ----------
  const dita = new Map(); let gesto = null, pizzico = null;
  const punto = e => { const r = area.getBoundingClientRect(); return [Math.floor((e.clientX - r.left - vista.x) / vista.s), Math.floor((e.clientY - r.top - vista.y) / vista.s)]; }, dentro = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const tocca = p => !zona || zona[p];
  function inizia(e) {
    const [x, y] = punto(e); gesto = { tipo: 'niente', x, y, prima: P };
    if (pezzo) { Object.assign(gesto, { tipo: 'pezzo', dx: x - pezzo.x, dy: y - pezzo.y }); return; }
    if (tab === 'pezzi') { Object.assign(gesto, { tipo: 'riquadro', vecchio: sel }); return; }
    if (!dentro(x, y)) return;
    if (tab === 'colori' || tab === 'disegna' && ferro === 'prendi') { gesto.tipo = 'prendi'; }
    else if (tab === 'disegna' && ferro === 'secchio') gesto.tipo = 'secchio';
    else if (tab === 'disegna') { const v = ferro === 'chiaro' ? 1 : -1; Object.assign(gesto, { tipo: 'tratto', gia: new Uint8Array(W * H), grado: ferro === 'chiaro' || ferro === 'scuro' ? F.gradini(tavolozza, v) : null }); P = P.slice(); }
    else if (tab === 'luci') { Object.assign(gesto, { tipo: 'luce', forza: new Float32Array(W * H) }); P = P.slice(); }
    continua(e);
  }
  function continua(e) {
    const t = gesto; if (!t) return; const [x, y] = punto(e);
    if (t.tipo === 'pezzo') { pezzo.x = x - t.dx; pezzo.y = y - t.dy; return disegna(); }
    if (t.tipo === 'riquadro') { const a = Math.max(0, Math.min(W - 1, t.x)), b = Math.max(0, Math.min(H - 1, t.y)), c = Math.max(0, Math.min(W - 1, x)), d = Math.max(0, Math.min(H - 1, y)); sel = [Math.min(a, c), Math.min(b, d), Math.abs(c - a) + 1, Math.abs(d - b) + 1]; return disegna(); }
    if (t.tipo === 'prendi') { if (dentro(x, y)) { colore = P[y * W + x]; ingrandisci(x, y, e); tinge(); } return; }
    if (t.tipo === 'tratto') { F.tratto(W, H, t.x, t.y, x, y, grosso, t.gia, (p, a, b) => { if (!tocca(p) || retino && !F.scacchi(a, b)) return; P[p] = ferro === 'originale' ? orig[p] : t.grado ? t.grado(P[p]) : colore; }); t.x = x; t.y = y; stendi(); disegna(); ingrandisci(x, y, e); }
    if (t.tipo === 'luce') { const n = Math.max(1, Math.ceil(Math.hypot(x - t.x, y - t.y) / (raggio / 3))); let su = H, giu = -1; for (let i = 1; i <= n; i++) { const [a, b] = F.spargi(t.forza, W, H, t.x + (x - t.x) * i / n, t.y + (y - t.y) * i / n, raggio, luce); su = Math.min(su, a); giu = Math.max(giu, b); } t.x = x; t.y = y; if (giu >= su) { F.illumina(t.prima, P, W, t.forza, luce, su, giu); if (zona) for (let p = su * W; p < (giu + 1) * W; p++) if (!zona[p]) P[p] = t.prima[p]; stendi(); disegna(); } }
  }
  function finisce(e) {
    const t = gesto; gesto = null; lente.hidden = true; if (!t) return; const [x, y] = punto(e);
    if (t.tipo === 'secchio' && dentro(x, y)) { const m = F.macchia(P, W, H, x, y, [0, 6, 14, 26][larghezza]), n = P.slice(); for (let p = 0; p < n.length; p++) if (m[p] && tocca(p) && (!retino || F.scacchi(p % W, p / W | 0))) n[p] = colore; fatto(n); pannelloNuovo(); }
    else if (t.tipo === 'tratto' || t.tipo === 'luce') { if (P.some((c, i) => c !== t.prima[i])) segna(t.prima); else P = t.prima; }
    else if (t.tipo === 'riquadro') { if (sel && sel[2] * sel[3] < 12) sel = null; disegna(); pannelloNuovo(); }
    else if (t.tipo === 'prendi') { if (tab === 'colori') { accendi(); pannelloNuovo(); } else if (ferro === 'prendi') { ferro = 'matita'; pannelloNuovo(); } }
  }
  const lascia = () => { const t = gesto; gesto = null; lente.hidden = true; if (!t) return; if (t.tipo === 'riquadro') sel = t.vecchio; if (t.tipo === 'tratto' || t.tipo === 'luce') { P = t.prima; stendi(); } disegna(); }; // arriva il secondo dito: il tratto cominciato per sbaglio sparisce
  const due = () => { const [a, b] = [...dita.values()], r = area.getBoundingClientRect(); return b ? { x: (a.clientX + b.clientX) / 2 - r.left, y: (a.clientY + b.clientY) / 2 - r.top, d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1 } : { x: a.clientX - r.left, y: a.clientY - r.top, d: 1 }; };
  const zooma = (k, x, y) => { const s = Math.max(vista.min, Math.min(28, vista.s * k)); vista.x = x - (x - vista.x) * s / vista.s; vista.y = y - (y - vista.y) * s / vista.s; vista.s = s; limita(); disegna(); };
  tavolo.onpointerdown = e => { e.preventDefault(); if (prova) return; tavolo.setPointerCapture(e.pointerId); dita.set(e.pointerId, e); if (dita.size === 1 && e.button === 0 && !spazio) inizia(e); else { lascia(); pizzico = due(); } };
  tavolo.onpointermove = e => { if (!dita.has(e.pointerId)) return; dita.set(e.pointerId, e); if (pizzico) { const n = due(); vista.x += n.x - pizzico.x; vista.y += n.y - pizzico.y; zooma(n.d / pizzico.d, n.x, n.y); pizzico = n; } else for (const q of e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]) continua(q); };
  tavolo.onpointerup = e => { if (!dita.delete(e.pointerId)) return; if (pizzico) pizzico = dita.size ? due() : null; else finisce(e); }; tavolo.onpointercancel = e => { dita.delete(e.pointerId); if (pizzico) pizzico = dita.size ? due() : null; else lascia(); };
  tavolo.onwheel = e => { e.preventDefault(); const r = area.getBoundingClientRect(); zooma(Math.exp(-e.deltaY * .0016), e.clientX - r.left, e.clientY - r.top); }; tavolo.oncontextmenu = e => e.preventDefault();
  let spazio = false; const tasti = e => { if (!$('foglio').hidden || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; if (e.key === ' ' && e.target.tagName !== 'BUTTON') { spazio = e.type === 'keydown'; e.preventDefault(); } if (e.type !== 'keydown' || !(e.ctrlKey || e.metaKey)) return; const k = e.key.toLowerCase(); if (k === 'z') { e.preventDefault(); e.shiftKey ? passo(avanti, indietro) : passo(indietro, avanti); } else if (k === 'y') { e.preventDefault(); passo(avanti, indietro); } else if (k === 's') { e.preventDefault(); salva(); } };

  // ---------- i pannelli ----------
  const TAB = { disegna: 'Disegna', pezzi: 'Pezzi', colori: 'Colori', luci: 'Luci', altro: 'Altro' }, schede = el('div', { className: 'schede', role: 'tablist' }, Object.entries(TAB).map(([k, t]) => el('button', { type: 'button', role: 'tab', onclick: () => { if (pezzo) return avviso('Prima metti giù il pezzo'); if (prova) { prova = spari = null; manopole = {}; stendi(); } if (k !== 'pezzi' && k !== 'colori') sel = null; tab = k; pannelloNuovo(true); disegna(); } }, t))), pannello = el('div', { className: 'corpo' });
  const freccia = gira => { const s = Arte.icona('partite'); s.innerHTML = '<path d="M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12h-3" transform="translate(0 -2)"/>'; if (gira) s.style.transform = 'scaleX(-1)'; return s; }, tondo = (nome, cosa, fn) => { const b = el('button', { type: 'button', className: 'tondo', 'aria-label': nome, title: nome, onclick: fn }); b.append(cosa); return b; };
  const bAnnulla = tondo('Annulla', freccia(), () => passo(indietro, avanti)), bRifai = tondo('Rifai', freccia(true), () => passo(avanti, indietro)), bIntero = tondo('Vedi tutto', '1:1', adatta), bSalva = btn('Salva', salva, 'si'); bIntero.textContent = 'Tutto';
  const bottoni = () => { bAnnulla.disabled = !indietro.length || !!pezzo; bRifai.disabled = !avanti.length || !!pezzo; bSalva.disabled = !sporco || !!pezzo || !!spari; };
  const scelte = (voci, qual, fn, cls) => el('div', { className: 'scelte-s ' + (cls || '') }, Object.entries(voci).map(([k, t]) => el('button', { type: 'button', 'aria-pressed': String(String(qual) === k), onclick: () => { fn(k); pannelloNuovo(); } }, t))), riga = (t, ...f) => el('div', { className: 'riga-s' }, el('span', {}, t), ...f);
  const cursore = (t, min, max, val, fn, fine) => { const n = el('b', {}, val), i = el('input', { type: 'range', min, max, value: val, 'aria-label': t, oninput: () => { n.textContent = i.value; fn(+i.value); }, onchange: () => fine && fine() }); return el('label', { className: 'manopola-s' }, el('span', {}, t), i, n); };
  let campione = null; const tinge = () => { if (campione) campione.style.background = F.esa(colore); };
  // I colori dello sfondo in fila. Il primo è quello in mano.
  function striscia(fn) { const s = el('div', { className: 'striscia' }, tavolozza.map(c => el('button', { type: 'button', style: `background:${F.esa(c)}`, 'aria-label': 'Colore ' + F.esa(c), 'aria-pressed': String(c === colore), onclick: () => { colore = c; fn && fn(); pannelloNuovo(); } }))); requestAnimationFrame(() => { const b = s.querySelector('[aria-pressed=true]'); if (b) s.scrollLeft = b.offsetLeft - s.clientWidth / 2; }); return s; }
  const libero = (t, fn) => { const i = el('input', { type: 'color', value: F.esa(colore), 'aria-label': t, oninput: () => fn(F.daEsa(i.value), false), onchange: () => fn(F.daEsa(i.value), true) }); return i; };
  const accendi = () => { lampeggia = colore; disegna(); setTimeout(() => { if (lampeggia) { lampeggia = 0; disegna(); } }, 420); };
  const dove = () => { if (!sel && !zona) return null; const m = new Uint8Array(W * H); for (let p = 0; p < m.length; p++) { const x = p % W, y = p / W | 0; m[p] = tocca(p) && (!sel || x >= sel[0] && y >= sel[1] && x < sel[0] + sel[2] && y < sel[1] + sel[3]) ? 1 : 0; } return m; };
  const PAN = {
    disegna() {
      campione = el('span', { className: 'campione', style: `background:${F.esa(colore)}` }); const usaColore = ferro === 'matita' || ferro === 'secchio';
      return [scelte({ matita: 'Matita', secchio: 'Secchio', prendi: 'Prendi colore', chiaro: 'Schiarisci', scuro: 'Scurisci', originale: 'Com’era' }, ferro, k => { ferro = k; }, 'tris'),
        usaColore || ferro === 'prendi' ? el('div', { className: 'mano' }, campione, striscia(), libero('Un altro colore', c => { colore = c; tinge(); })) : null,
        ferro === 'secchio' ? riga('Riempi', scelte(['Solo uguale', 'Simili', 'Di più', 'Largo'], larghezza, k => { larghezza = +k; })) : ferro === 'prendi' ? el('p', { className: 'nota' }, 'Tocca lo sfondo: il colore passa alla matita.') : riga('Punta', scelte({ 1: '1', 2: '2', 3: '3', 5: '5', 9: '9', 16: '16' }, grosso, k => { grosso = +k; })),
        ferro === 'originale' ? el('p', { className: 'nota' }, 'Passaci sopra: torna il disegno del gioco, solo lì.') : ferro === 'prendi' ? null : el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: retino, onchange: e => { retino = e.target.checked; } }), 'A retino, per sfumare')];
    },
    pezzi() {
      if (pezzo) return [el('p', { className: 'nota' }, 'Trascinalo al suo posto.'), el('div', { className: 'scelte-s tris' }, btn('Specchia', () => cambiaPezzo(F.specchia)), btn('Più chiaro', () => cambiaPezzo(p => ({ ...p, px: F.regola(p.px, { luce: 9 }) }))), btn('Più scuro', () => cambiaPezzo(p => ({ ...p, px: F.regola(p.px, { luce: -9 }) }))), btn('Più grande', () => grande(1)), btn('Più piccolo', () => grande(-1)), btn('Colori di qui', () => cambiaPezzo(p => ({ ...p, px: F.adatta(p.px, tavolozza) })))),
        el('div', { className: 'tre-b' }, btn('Togli', () => { if (pezzo.sotto) { P = pezzo.sotto; stendi(); } pezzo = null; pannelloNuovo(); disegna(); }, 'no'), btn('Timbra', () => posa(true)), btn('Metti qui', () => posa(false), 'si'))];
      if (spari) return [el('p', { className: 'nota' }, 'Il buco si riempie con quello che c’è attorno. Da che parte?'), el('div', { className: 'scelte-s' }, Object.entries({ lati: 'Dai lati', sinistra: 'Sinistra', destra: 'Destra', sopra: 'Sopra', sotto: 'Sotto' }).map(([k, t]) => el('button', { type: 'button', 'aria-pressed': String(spari.lato === k), onclick: () => svanisce(k) }, t))), el('div', { className: 'due' }, btn('Lascia stare', () => { spari = prova = null; stendi(); disegna(); pannelloNuovo(); }, 'no'), btn('Va bene', () => { const n = prova; spari = sel = null; fatto(n); pannelloNuovo(); }, 'si'))];
      return [sel ? el('div', { className: 'scelte-s tris' }, btn('Sposta', () => prendi(true)), btn('Copia', () => prendi(false)), btn('Fai sparire', () => svanisce('lati'))) : el('p', { className: 'nota' }, 'Trascina un riquadro sullo sfondo per spostarne, copiarne o cancellarne un pezzo. Oppure aggiungi un oggetto:'),
        el('div', { className: 'provini oggetti' }, Object.entries(OGGETTI).map(([k, n]) => el('button', { type: 'button', onclick: () => aggiungiOggetto(k) }, figurina(k), el('small', {}, n))))];
    },
    colori() {
      const cambia1 = (n, fine) => { const m = dove(), f = P.map((c, p) => c === da0 && (!m || m[p]) ? n : c); if (fine) { prova = null; if (n !== da0) fatto(f); colore = n; pannelloNuovo(); } else { prova = f; stendi(); disegna(); } }, da0 = colore;
      campione = el('span', { className: 'campione', style: `background:${F.esa(colore)}` }); const gira = d => { let n = colore; n = F.regola(Uint32Array.of(n), { luce: 7 * d })[0]; if (n !== colore) cambia1(n, true); };
      const C = (t, k, a) => cursore(t, -a, a, manopole[k] || 0, v => { manopole[k] = v; prova = F.regola(P, manopole, dove()); stendi(); disegna(); applica.disabled = false; }), applica = btn('Applica', () => { const n = prova; manopole = {}; if (n) fatto(n); pannelloNuovo(); }, 'si'); applica.disabled = !prova;
      return [sel ? el('div', { className: 'riga-s' }, el('span', {}, 'Cambio solo nel riquadro.'), btn('Dappertutto', () => { sel = null; manopole = {}; prova = null; stendi(); disegna(); pannelloNuovo(); })) : null,
        el('h3', {}, 'Un colore solo'), el('div', { className: 'mano' }, campione, striscia(accendi)), el('div', { className: 'tre-b' }, btn('Più scuro', () => gira(-1)), btn('Più chiaro', () => gira(1)), el('label', { className: 'tinta' }, 'Scegli', libero('Cambia questo colore dappertutto', cambia1))),
        el('h3', {}, 'Tutti insieme'), el('div', { className: 'scelte-s' }, Object.entries(F.MISCELE).map(([, m]) => btn(m.nome, () => { manopole = { ...m }; prova = F.regola(P, m, dove()); stendi(); disegna(); pannelloNuovo(); }))),
        C('Luce', 'luce', 60), C('Contrasto', 'contrasto', 60), C('Vivacità', 'colore', 100), C('Calore', 'calore', 100), C('Tinta', 'tinta', 180), el('div', { className: 'due' }, btn('Azzera', () => { manopole = {}; prova = null; stendi(); disegna(); pannelloNuovo(); }, 'no'), applica)];
    },
    luci: () => [scelte(Object.fromEntries(Object.entries(F.LUCI).map(([k, l]) => [k, l.nome])), luce, k => { luce = k; }, 'tris'), cursore('Ampiezza', 6, W > 200 ? 160 : 90, raggio, v => { raggio = v; }), el('p', { className: 'nota' }, luce === 'nebbia' ? 'Trascina di lato per stendere un banco di nebbia.' : 'Tocca dove va la luce. Ripassando diventa più forte.')],
    altro: () => [el('div', { className: 'pila' }, chi.startsWith('citta') ? null : btn('Prova nel gioco', provaNelGioco), chi.startsWith('citta') ? null : el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: guida, onchange: e => { guida = e.target.checked; disegna(); } }), 'Mostra dove stanno testo e scontri'), scegliFile('Parti da un’immagine', 'image/*', importa), btn('Salva come immagine PNG', () => carta.toBlob(b => scarica(`sfondo-${chi}.png`, b))), btn('Semplifica i colori', semplifica), btn('Torna all’originale', () => conferma('Tornare all’originale?', 'Lo sfondo torna com’era nel gioco. Puoi ancora annullare.', 'Torna all’originale', () => { fatto(orig.slice()); }))), el('p', { className: 'nota' }, `${W} × ${H} pixel, ${F.colori(P).length} colori.`)],
  };
  function pannelloNuovo(daCapo) { const su = daCapo ? 0 : pannello.scrollTop, l = daCapo ? 0 : (pannello.querySelector('.oggetti') || {}).scrollLeft || 0; campione = null; [...schede.children].forEach((b, i) => b.setAttribute('aria-selected', String(Object.keys(TAB)[i] === tab))); pannello.replaceChildren(...PAN[tab]().filter(Boolean)); pannello.scrollTop = su; const o = pannello.querySelector('.oggetti'); if (o) o.scrollLeft = l; bottoni(); }

  // ---------- pezzi da spostare ----------
  const OGGETTI = { alb0g: 'Quercia', alb1g: 'Quercia scura', pinog: 'Abete', nudo: 'Albero secco', pino0: 'Pino', pino1: 'Pinetto', aut0: 'Albero rosso', alb0: 'Alberello', felce: 'Felce', ces1: 'Cespuglio', can0: 'Canne', erba0: 'Erba alta', cip0: 'Cipresso', roc0: 'Masso', roc1: 'Roccia', roc2: 'Roccia bassa', sas0: 'Sasso', ceppo: 'Ceppo', fio0: 'Fiori', fio3: 'Fiori di Bruma', torre0: 'Torre', torre1: 'Campanile', casag: 'Casa', casa0: 'Casetta', casa1: 'Casetta', locanda: 'Locanda', forte: 'Forte', muroalto: 'Muro', murot: 'Muro scuro', muro: 'Muretto', lampione: 'Lampione', fontana: 'Fontana', campana: 'Campana', banco0: 'Bancarella', barile: 'Barile', cassa: 'Casse', incudine: 'Incudine', staccio: 'Staccionata' };
  const figurina = k => { const [, , w, h] = D.PEZZI[k], c = D.tela(w, h); D.pezzo(c.getContext('2d'), k, 0, 0); return c; };
  const tela = p => { const c = D.tela(p.w, p.h); c.getContext('2d').putImageData(imm(p), 0, 0); return c; };
  function solleva(p, x, y, altro) { pezzo = Object.assign({ x, y, base: p, k: 1 }, p, altro); pezzo.c = tela(pezzo); pannelloNuovo(true); disegna(); }
  function aggiungiOggetto(k) { const c = figurina(k), r = area.getBoundingClientRect(), s = Sfondi.pixel(c).map(v => (v >>> 24) < 128 ? 0 : (v | 0xff000000) >>> 0), x = Math.max(0, Math.min(W, (r.width / 2 - vista.x) / vista.s)), y = Math.max(0, Math.min(H, (r.height / 2 - vista.y) / vista.s)); sel = null; solleva({ px: s, w: c.width, h: c.height }, Math.round(x - c.width / 2), Math.round(y - c.height / 2)); }
  function svanisce(lato) { spari = { lato }; prova = F.sparisci(P, W, H, sel, zona, lato); stendi(); disegna(); pannelloNuovo(); }
  function prendi(via) { const s = sel, p = F.ritaglia(P, W, s), sotto = P; sel = null; if (via) { P = F.sparisci(P, W, H, s, zona); stendi(); } solleva(p, s[0], s[1], { sotto }); }
  function cambiaPezzo(fn) { const p = fn({ px: pezzo.px, w: pezzo.w, h: pezzo.h }), b = fn(pezzo.base); Object.assign(pezzo, p, { base: b }); pezzo.c = tela(pezzo); disegna(); }
  function grande(d) { const K = [.33, .5, .66, .8, 1, 1.25, 1.5, 2, 3], i = Math.max(0, Math.min(K.length - 1, K.indexOf(pezzo.k) + d)), p = F.scala(pezzo.base, K[i]), cx = pezzo.x + pezzo.w / 2, giu = pezzo.y + pezzo.h; Object.assign(pezzo, p, { k: K[i], x: Math.round(cx - p.w / 2), y: giu - p.h }); pezzo.c = tela(pezzo); disegna(); }
  function posa(ancora) { const prima = pezzo.sotto || P, n = P.slice(); F.incolla(n, W, H, pezzo, pezzo.x, pezzo.y, zona); P = n; if (ancora) pezzo.sotto = null; else pezzo = null; segna(prima); pannelloNuovo(); }

  // ---------- altro ----------
  function semplifica() { const n = F.colori(P).length; foglio('Semplifica i colori', el('p', {}, `Adesso sono ${n}. Con meno colori lo sfondo sembra più disegnato a mano, e si ritocca meglio.`), el('div', { className: 'quattro' }, [24, 32, 48, 64].map(k => { const b = btn(k, () => { chiudi(); fatto(F.riduci(P, k)); pannelloNuovo(); }); b.disabled = n <= k; return b; })), btn('Lascia così', chiudi, 'no')); }
  async function importa(f) {
    const i = new Image(), url = URL.createObjectURL(f); await new Promise(si => { i.onload = i.onerror = si; i.src = url; }); URL.revokeObjectURL(url); if (!i.naturalWidth) return avviso('Questa immagine non si apre');
    const giusta = i.naturalWidth === W && i.naturalHeight === H; let n = giusta ? 0 : 48, mx = 50, my = 50, zoom = 100, gioco = false; const c = D.tela(W, H), mostra = D.tela(W, H); mostra.className = 'assaggio-s';
    const fai = () => {
      const s = Math.max(W / i.naturalWidth, H / i.naturalHeight) * zoom / 100, w = i.naturalWidth * s, h = i.naturalHeight * s, q = c.getContext('2d'); let src = i, a = i.naturalWidth, b = i.naturalHeight; while (a > w * 2.2) { a = Math.max(1, a >> 1); b = Math.max(1, b >> 1); const t = D.tela(a, b), z = t.getContext('2d'); z.imageSmoothingEnabled = true; z.drawImage(src, 0, 0, a, b); src = t; } // a metà per volta: così ogni pixel è la media di quelli che copre
      q.imageSmoothingEnabled = !giusta; q.imageSmoothingQuality = 'high'; q.fillStyle = '#1d140d'; q.fillRect(0, 0, W, H); q.drawImage(src, (W - w) * mx / 100, (H - h) * my / 100, w, h); let p = Sfondi.pixel(c).map(v => (v | 0xff000000) >>> 0); if (gioco) p = F.adatta(p, F.colori(orig).slice(0, 64).map(v => v[0])); else if (n) p = F.riduci(p, n); if (zona) p = p.map((v, k) => zona[k] ? v : P[k]); mostra.getContext('2d').putImageData(imm({ px: p, w: W, h: H }), 0, 0); return p;
    }; let t = 0; const presto = () => { clearTimeout(t); t = setTimeout(fai, 60); };
    foglio('Parti da un’immagine', mostra, cursore('Ingrandisci', 100, 300, zoom, v => { zoom = v; presto(); }), cursore('Di lato', 0, 100, mx, v => { mx = v; presto(); }), cursore('In altezza', 0, 100, my, v => { my = v; presto(); }), cursore('Colori', 8, 96, n || 48, v => { n = v; presto(); }), el('label', { className: 'riga' }, el('input', { type: 'checkbox', onchange: e => { gioco = e.target.checked; fai(); } }), 'Usa i colori dello sfondo originale'), el('p', { className: 'nota' }, 'Usa solo immagini tue, o libere da diritti.'), el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Usa questa', () => { clearTimeout(t); const p = fai(); chiudi(); fatto(p); pannelloNuovo(); }, 'si'))); fai();
  }
  function provaNelGioco() {
    const eroi = CAMPAGNA.eroi, a = eroi[0], b = eroi[1], box = el('div', { className: 'prova-s' }), copia = () => { const c = D.tela(W, H); c.getContext('2d').drawImage(carta, 0, 0); return c; };
    const storia = () => { const c = copia(); c.className = 'fondale'; const r = Sprite.ritratto(a, false); r.classList.add('chi'); box.replaceChildren(c, r, el('div', { className: 'battuta' }, px(a.nome), el('p', {}, 'Si vede bene, da qui?')), sotto('scontro')); };
    const scontro = () => { const y = D.PALCO[chi], c = D.tela(W, 118), q = c.getContext('2d'); q.imageSmoothingEnabled = false; q.drawImage(carta, 0, y, W, 90, 0, 0, W, 90); q.drawImage(carta, 0, H - 32, W, 32, 0, 86, W, 32); q.drawImage(Sprite.di(Sprite.codice(a), 'idle', 0, false), 12, 42); q.drawImage(Sprite.di(Sprite.codice(b), 'idle', 0, true), W - 76, 42); box.replaceChildren(el('div', { className: 'scontro-s' }, c), sotto('storia')); };
    const sotto = k => el('div', { className: 'due' }, D.PALCO[chi] ? btn(k === 'storia' ? 'Nella storia' : 'Negli scontri', k === 'storia' ? storia : scontro) : el('span'), btn('Torna a disegnare', () => box.remove(), 'si')); storia(); $('app').querySelector('#sfondo').append(box);
  }
  function salva() { if (!sporco || pezzo || spari) return; prova = null; stendi(); const uguale = P.every((c, i) => c === orig[i]); if (!Sfondi.salva(chi, uguale ? null : carta)) return avviso('Memoria del telefono piena: non salvato'); sporco = false; clearTimeout(tBozza); Mem.togli('sfondi-bozza'); bottoni(); avviso(uguale ? 'È tornato l’originale' : 'Salvato: lo vedi già nel gioco'); }
  const esci = () => { const via = () => { clearTimeout(tBozza); Mem.togli('sfondi-bozza'); sporco = false; EditorSfondi(); }; sporco ? conferma('Uscire senza salvare?', 'Gli ultimi ritocchi a questo sfondo vanno persi.', 'Esci', via) : via(); };

  App.mostra(el('section', { id: 'sfondo', className: 'piena' }, testa(px(N[chi]), btn('Indietro', esci), bSalva), area, el('div', { className: 'barra-s' }, bAnnulla, bRifai, bIntero), schede, pannello));
  const occhio = new ResizeObserver(misura); occhio.observe(area); addEventListener('keydown', tasti); addEventListener('keyup', tasti);
  App.schermo.via = () => { vivo = false; occhio.disconnect(); removeEventListener('keydown', tasti); removeEventListener('keyup', tasti); };
  contaColori(); colore = tavolozza[tavolozza.length - 1]; stendi(); misura(); pannelloNuovo(true); if (sporco) bottoni();
}
if (typeof module !== 'undefined') module.exports = { Sfondi };
