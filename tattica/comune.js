// Attrezzi usati da tutte le schermate.
const R = Regole, S = SpriteForge, D = Disegni, E = StoryEngine;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// el('div', {className:'x', onclick(){}}, figli...) - i testi sono sempre testo, mai HTML
function el(tag, prop, ...figli) {
  const e = document.createElement(tag);
  for (const k in prop || {}) if (k.startsWith('aria-') || k === 'role' || k === 'style' || k === 'for') e.setAttribute(k, prop[k]); else e[k] = prop[k];
  e.append(...figli.flat().filter(f => f !== null && f !== undefined && f !== false));
  return e;
}
// "a e !b": la storia ricorda a, e non ricorda b.
const ricorda = (c, vars) => !c || c.split(' e ').every(p => (p = p.trim(), p[0] === '!' ? !vars[p.slice(1)] : !!vars[p]));
const btn = (testo, fn, classe) => el('button', { type: 'button', className: classe || '', onclick: fn }, testo);
const attesa = ms => new Promise(r => setTimeout(r, ms));
const FERMO = matchMedia('(prefers-reduced-motion:reduce)').matches;

const Mem = {
  leggi(k, d) { try { const v = JSON.parse(localStorage.getItem('tattica-' + k)); return v === null ? d : v; } catch (e) { return d; } },
  scrivi(k, v) { try { localStorage.setItem('tattica-' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  togli(k) { try { localStorage.removeItem('tattica-' + k); } catch (e) { /* memoria non disponibile */ } },
};
const Opz = Object.assign({ scontri: 'riquadro', scontriDi: 'tutti', fila: 'basso', mano: 'dx', passa: true, veloce: false, testo: 'normale' }, Mem.leggi('opzioni', {}));
if (Opz.duelli === false) Opz.scontri = 'mappa'; delete Opz.duelli; // la vecchia scelta «scontri in grande»

// Ognuno parla col suo passo: più di 1 è lento, meno di 1 è svelto. Chi non c'è vale 1.
const PASSO_VOCE = { Ulmgar: 1.3, Drusk: 1.25, Ommu: 1.15, Jorrin: .8, Kessrin: .8 };
// Testo che si scrive poco a poco. Il resto c'è già, invisibile, così le righe non saltano.
// Respira sulla punteggiatura: poco sulla virgola, di più sul punto e sui puntini. «scossa» è chiamata quando la frase
// comincia con un verso breve («Hmpf.», «Mh…», «Tsk!») e a ogni esclamativo: chi disegna ci fa sobbalzare il ritratto.
// Torna { finito(), completa(), ferma() }. La velocità è nelle Opzioni: lento, normale, subito. Con «subito» niente pause né scosse.
function scrittura(nodo, testo, fine, chi, scossa) {
  const vis = el('span', {}), inv = el('span', { className: 'da-scrivere' }), base = { lento: 42, normale: 20 }[Opz.testo], ritmo = base * (PASSO_VOCE[chi] || 1); let n = 0, t = null, chiuso = false;
  const mostra = () => { vis.textContent = testo.slice(0, n); inv.textContent = testo.slice(n); }, chiudi = () => { if (chiuso) return; chiuso = true; clearTimeout(t); n = testo.length; mostra(); if (fine) fine(); };
  const verso = /^[«"“]?[\p{L}']{1,5}[.!…]/u.test(testo), fineFrase = /[\s»"”]/;
  const pausa = (c, dopo) => c === '…' || (c === '.' && dopo === '.') ? 7 : /[.!?:]/.test(c) && (!dopo || fineFrase.test(dopo)) ? (n < 9 && verso ? 16 : 10) : /[,;—–]/.test(c) ? 4 : 1;
  const passo = () => { n++; mostra(); const c = testo[n - 1]; if (c === '!' && testo[n] !== '!' && scossa) scossa(); if (n >= testo.length) return chiudi(); t = setTimeout(passo, ritmo * pausa(c, testo[n])); };
  nodo.replaceChildren(vis, inv); nodo.setAttribute('aria-hidden', 'true');
  if (FERMO || !base || !testo) chiudi(); else { mostra(); if (verso && scossa) scossa(); t = setTimeout(passo, 90); }
  return { finito: () => chiuso, completa: chiudi, ferma() { clearTimeout(t); chiuso = true; } };
}
// Quanti riquadri di fila dice la stessa persona, e a quale siamo: [2, 3] è il secondo di tre.
function trattoDi(voci, i) {
  const s = voci[i] && voci[i].speaker, pari = x => x && x.type === 'text' && !x.heading && x.speaker === s; if (!s) return [1, 1];
  let a = i, b = i; while (pari(voci[a - 1])) a--; while (pari(voci[b + 1])) b++; return [i - a + 1, b - a + 1];
}
// Il segno in fondo al riquadro: i pallini dicono quanti riquadri ha ancora chi parla, la freccia se continua lui.
function segnoDi([k, n]) {
  return el('span', { className: 'segno' + (k < n ? ' continua' : ''), 'aria-hidden': 'true' }, n > 1 && el('span', { className: 'pallini' }, Array.from({ length: Math.min(n, 6) }, (_, i) => el('i', { className: i < Math.min(k, 6) ? 'pieno' : '' }))), el('b', {}, Arte.icona('avanti')));
}

let tAvviso;
function avviso(t) { $('avviso').textContent = t; $('avviso').hidden = false; clearTimeout(tAvviso); tAvviso = setTimeout(() => { $('avviso').hidden = true; }, 3200); }

// Foglio dal basso. foglio(titolo, figli...) lo apre, chiudi() lo chiude.
let fuocoPrima = null, allaChiusura = null;
function foglio(titolo, ...figli) {
  if ($('foglio').hidden) fuocoPrima = document.activeElement;
  allaChiusura = null;
  const box = el('div', { className: 'carta', role: 'dialog', 'aria-modal': 'true', 'aria-label': titolo, tabIndex: -1 }, el('h2', {}, titolo), ...figli);
  $('foglio').replaceChildren(box); $('foglio').hidden = false; box.focus({ preventScroll: true });
  return box;
}
function chiudi() { $('foglio').hidden = true; $('foglio').replaceChildren(); if (fuocoPrima && fuocoPrima.isConnected) fuocoPrima.focus(); const f = allaChiusura; allaChiusura = null; if (f) f(); }
$('foglio').onclick = e => { if (e.target === $('foglio') && $('foglio').dataset.fisso !== '1') chiudi(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('foglio').hidden && $('foglio').dataset.fisso !== '1') chiudi(); });
function conferma(titolo, testo, si, fn) { foglio(titolo, el('p', {}, testo), el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn(si, () => { chiudi(); fn(); }, 'si'))); }

// Sprite: un disegno per codice, posa e verso, tenuto in memoria.
const Sprite = {
  mem: new Map(),
  di(codice, anim, f, gira) {
    const k = codice + anim + f + (gira ? '<' : '');
    if (!this.mem.has(k)) { if (this.mem.size > 1500) this.mem.clear(); this.mem.set(k, S.toCanvas(codice, { anim, frame: f, flip: !!gira })); }
    return this.mem.get(k);
  },
  // Lo stesso disegno con un filo di colore attorno: rosso i nemici, azzurro i nostri.
  bordato(codice, anim, f, gira, lato) {
    const k = codice + anim + f + (gira ? '<' : '') + lato;
    if (!this.mem.has(k)) {
      const o = this.di(codice, anim, f, gira), c = D.tela(66, 66), g = c.getContext('2d'); for (const [x, y] of [[0, 1], [2, 1], [1, 0], [1, 2]]) g.drawImage(o, x, y);
      g.globalCompositeOperation = 'source-in'; g.fillStyle = lato === 'loro' ? '#ff4a34' : '#a6dcff'; g.fillRect(0, 0, 66, 66); g.globalCompositeOperation = 'source-over'; g.drawImage(o, 1, 1); this.mem.set(k, c);
    }
    return this.mem.get(k);
  },
  codice(u) { return u._codice || Aspetti.codice(u, S, R); },
  copia(u, gira) { const c = D.tela(64, 64); c.getContext('2d').drawImage(this.di(this.codice(u), 'idle', 0, gira), 0, 0); return c; },
  // Primo piano: testa e spalle.
  volto(u, gira) { const c = D.tela(44, 44); c.getContext('2d').drawImage(this.di(this.codice(u), 'idle', 0, gira), -10, -4); return c; },
  // Ritratto per i dialoghi: testa e spalle, nelle quattro pose del respiro (la quarta ha gli occhi chiusi).
  ritratto(u, gira) {
    const cod = this.codice(u), c = D.tela(44, 44); c.pose = [0, 1, 2, 3].map(f => this.di(cod, 'idle', f, gira)); c.posa = 0; c.getContext('2d').drawImage(c.pose[0], -10, -4); return c;
  },
  fotogramma(anim, t) { const a = S.ANIMS[anim], f = Math.floor(t / a.ms); return a.loop ? f % a.frames : Math.min(a.frames - 1, f); },
};

// Busto in una nicchia ad arco, davanti a un pezzo di panorama. Il disegno è a pixel, la cornice la fa lo stile.
// Si inquadrano testa e petto: la testa si cerca nelle colonne di mezzo, così armi e bastoni alzati non spostano l'inquadratura.
const inquadrature = {};
function inquadra(im, chiave, loro) {
  if (inquadrature[chiave]) return inquadrature[chiave];
  const c = D.tela(64, 64), g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, 64, 64).data, cx = loro ? 33 : 31;
  let y = 0; const piena = r => { let n = 0; for (let x = cx - 7; x <= cx + 7; x++) if (d[(r * 64 + x) * 4 + 3] > 60) n++; return n >= 5; }; while (y < 40 && !piena(y)) y++;
  return inquadrature[chiave] = [cx - 15, Math.min(y - 3, 28)];
}
function arco(u, dove, lato) {
  const c = D.tela(30, 34), g = c.getContext('2d'), loro = lato === 'loro', cod = Sprite.codice(u), im = Sprite.di(cod, 'idle', 0, loro), [x, y] = inquadra(im, cod + loro, loro);
  g.imageSmoothingEnabled = false; g.drawImage(D.sfondo(dove || 'bosco'), 57, 178, 30, 34, 0, 0, 30, 34); g.fillStyle = loro ? 'rgba(163,39,28,.3)' : 'rgba(251,236,200,.34)'; g.fillRect(0, 0, 30, 34);
  g.drawImage(im, -x, -y); return el('span', { className: 'busto ' + (lato || '') }, c);
}
// Il riquadro delle battute ha sempre la stessa altezza: le poche battute troppo lunghe si stringono un poco.
function adatta(riquadro, detto) {
  detto.style.fontSize = ''; let px = parseFloat(getComputedStyle(detto).fontSize); const fondo = () => riquadro.getBoundingClientRect().bottom - parseFloat(getComputedStyle(riquadro).paddingBottom) + 3;
  while (detto.getBoundingClientRect().bottom > fondo() && px > 14) detto.style.fontSize = (px -= .5) + 'px';
}
// Le opzioni, uguali dal titolo e in battaglia. «dopo» ridispone lo schermo quando serve.
function vociOpzioni(dopo) {
  const segna = () => { Mem.scrivi('opzioni', Opz); if (dopo) dopo(); };
  const casella = (t, k) => el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: Opz[k], onchange: e => { Opz[k] = e.target.checked; segna(); } }), t);
  const scelta = (t, k, voci) => el('label', { className: 'scelta' }, t, el('select', { onchange: e => { Opz[k] = e.target.value; segna(); } }, Object.entries(voci).map(([v, n]) => el('option', { value: v, selected: Opz[k] === v }, n))));
  return [el('div', { className: 'due' }, scelta('Mano che gioca', 'mano', { dx: 'Destra', sx: 'Sinistra' }), scelta('Compagni', 'fila', { basso: 'Sul foglio', lato: 'In colonna' }), scelta('Scontri', 'scontri', { riquadro: 'In un riquadro', grande: 'A schermo grande', mappa: 'Solo sulla mappa' }), scelta('Quali mostrare', 'scontriDi', { tutti: 'Tutti', miei: 'Solo i miei attacchi' }), scelta('Testo dei dialoghi', 'testo', { lento: 'Lento', normale: 'Normale', subito: 'Subito' })), casella('Animazioni veloci', 'veloce'), casella('Passa il turno da solo quando hanno agito tutti', 'passa')];
}

const App = {
  schermo: null,
  mostra(nodo) { if (!this.schermo || this.schermo.id !== nodo.id) nodo.classList.add('entra'); $('app').classList.toggle('mancino', Opz.mano === 'sx'); if (this.schermo && this.schermo.via) this.schermo.via(); this.schermo = nodo; $('app').replaceChildren(nodo); return nodo; },
  campagne() { return [CAMPAGNA, ...Mem.leggi('campagne', [])]; },
  campagna(id) { return this.campagne().find(c => c.id === id); },
};

function vita(pv, max) { const q = pv / max; return el('div', { className: 'vita' + (q <= .3 ? ' poca' : q <= .6 ? ' media' : '') }, el('i', { style: `width:${Math.max(0, q * 100)}%` })); }
async function scarica(nome, testo) {
  if (self.claude && self.claude.use) {
    try { const d = await self.claude.use('downloads'); if (d) { await d.save({ filename: nome, data: testo }); return; } } catch (e) { if (e && e.code === 'declined') return; }
    avviso('Da qui non si salvano file: usa «Copia»'); return;
  }
  const a = el('a', { href: URL.createObjectURL(new Blob([testo], { type: 'application/json' })), download: nome }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
