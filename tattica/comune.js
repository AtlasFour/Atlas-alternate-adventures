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
const Opz = Object.assign({ scontri: 'riquadro', scontriDi: 'tutti', fila: 'basso', mano: 'dx', ritratti: true, passa: true, aiuti: true, veloce: false, testo: 'normale', musica: '2', effetti: '2' }, Mem.leggi('opzioni', {}));
if (Opz.duelli === false) Opz.scontri = 'mappa'; delete Opz.duelli; // la vecchia scelta «scontri in grande»

// Ognuno parla col suo passo: più di 1 è lento, meno di 1 è svelto. Chi non c'è vale 1.
const PASSO_VOCE = { Ulmgar: 1.3, Drusk: 1.25, Ommu: 1.15, Jorrin: .8, Kessrin: .8 };
// Testo che si scrive poco a poco in una finestra di poche righe. Quando la finestra è piena aspetta che la riga in alto
// sia stata letta, poi scorre da solo. Chi vuole rileggere trascina in giù: finché resta in alto, il testo lo aspetta.
// Respira sulla punteggiatura: poco sulla virgola, di più sul punto e sui puntini. «scossa» è chiamata quando la frase
// comincia con un verso breve («Hmpf.», «Mh…», «Tsk!») e a ogni esclamativo: chi disegna ci fa sobbalzare il ritratto.
// Torna { finito(), completa(), ferma() }: completa() è il tocco, che riempie la finestra oppure passa alle righe dopo.
// La velocità è nelle Opzioni: lento, normale, subito. Con «subito» le righe compaiono intere, senza scosse.
// Il nodo dev'essere già sullo schermo, perché le righe si misurano.
// Quanto è alta davvero una riga. Un telefono con i caratteri di sistema più grandi ingrandisce il testo ma non le misure
// in pixel: --zt dice di quanto, e le finestre del testo crescono insieme alle righe.
function altaRiga(nodo) {
  const t = document.createTextNode('x\nx\nx'), r = document.createRange(), su = i => { r.setStart(t, i); r.setEnd(t, i + 1); return r.getBoundingClientRect().top; }; nodo.replaceChildren(t);
  const alta = (su(4) - su(2)) || parseFloat(getComputedStyle(nodo).lineHeight), z = Math.max(1, alta / (parseFloat(getComputedStyle(nodo).getPropertyValue('--r')) || alta)).toFixed(3), radice = document.documentElement.style;
  if ((radice.getPropertyValue('--zt') || '1.000') !== z) radice.setProperty('--zt', z); return alta;
}
const LETTURA = 40; // millisecondi per leggere una lettera
function aCapo(nodo, testo, alta) { // dove comincia ogni riga
  const t = document.createTextNode(testo), r = document.createRange(), inizi = [0]; nodo.replaceChildren(t); let alto = null; const salto = alta * .5;
  for (let i = 1; i < testo.length; i++) { if (/\s/.test(testo[i])) continue; r.setStart(t, i); r.setEnd(t, i + 1); const y = r.getBoundingClientRect().top; if (alto === null) alto = y; if (y > alto + salto) { inizi.push(i); alto = y; } }
  return inizi;
}
function scrittura(nodo, testo, fine, chi, scossa) {
  if (nodo.smetti) nodo.smetti(); nodo.scrollTop = 0; nodo.classList.remove('risale'); nodo.setAttribute('aria-hidden', 'true'); nodo.tabIndex = -1;
  const base = FERMO ? 0 : { lento: 42, normale: 20 }[Opz.testo], ritmo = base * (PASSO_VOCE[chi] || 1), alta = altaRiga(nodo), inizi = aCapo(nodo, testo, alta), V = Math.max(1, Math.round(nodo.clientHeight / alta)), ultima = Math.max(0, inizi.length - V);
  const vis = el('span', {}), inv = el('span', { className: 'da-scrivere' }), finoA = r => r + 1 < inizi.length ? inizi[r + 1] : testo.length, riga = k => { let r = 0; while (r + 1 < inizi.length && inizi[r + 1] <= k) r++; return r; };
  // gli a capo misurati diventano veri: dividere il testo in due pezzi non deve spostare le parole
  const fisso = [...testo]; if (fisso.length === testo.length) for (const i of inizi.slice(1)) if (/\s/.test(fisso[i - 1])) fisso[i - 1] = '\n'; const pagina = fisso.length === testo.length ? fisso.join('') : testo;
  let n = 0, t = null, chiuso = false, cima = 0, scorre = 0, indietro = false; const letta = []; // quando si finisce di leggere ogni riga
  const mostra = () => { vis.textContent = pagina.slice(0, n); inv.textContent = pagina.slice(n, finoA(Math.min(cima + V, inizi.length) - 1)).replace(/\n$/, ''); };
  const segnaRiga = r => { if (letta[r] === undefined) letta[r] = Math.max(letta[r - 1] || 0, performance.now()) + (finoA(r) - inizi[r]) * LETTURA * (Opz.testo === 'lento' ? 1.4 : 1) + (r ? 0 : 250); };
  const suGiu = () => { nodo.classList.toggle('risale', nodo.scrollTop > alta * .4); if (!scorre) indietro = nodo.scrollTop < cima * alta - alta * .4; };
  const vai = c => { cima = Math.min(c, ultima); mostra(); cancelAnimationFrame(scorre); const da = nodo.scrollTop, a = cima * alta, t0 = performance.now(); indietro = false; if (FERMO) { scorre = 0; nodo.scrollTop = a; return; }
    const giro = ora => { const q = Math.min(1, Math.max(0, (ora - t0) / 220)); nodo.scrollTop = da + (a - da) * (1 - (1 - q) ** 3); scorre = q < 1 ? requestAnimationFrame(giro) : 0; }; scorre = requestAnimationFrame(giro); };
  const fermaTutto = () => { clearTimeout(t); chiuso = true; }, chiudi = () => { if (chiuso) return; fermaTutto(); n = testo.length; mostra(); if (fine) fine(); };
  const verso = /^[«"“]?[\p{L}']{1,5}[.!…]/u.test(testo), fineFrase = /[\s»"”]/;
  const pausa = (c, dopo) => c === '…' || (c === '.' && dopo === '.') ? 7 : /[.!?:]/.test(c) && (!dopo || fineFrase.test(dopo)) ? (n < 9 && verso ? 16 : 10) : /[,;—–]/.test(c) ? 4 : 1;
  const passo = () => {
    if (chiuso) return; if (n >= testo.length) return chiudi(); if (indietro) { t = setTimeout(passo, 150); return; }
    const r = riga(n); if (r >= cima + V) { const manca = letta[r - V] - performance.now(); if (manca > 0) { t = setTimeout(passo, manca); return; } vai(r - V + 1); }
    segnaRiga(r); if (!base) { n = finoA(r); mostra(); return passo(); }
    n++; mostra(); const c = testo[n - 1]; if (c === '!' && testo[n] !== '!' && scossa) scossa(); if (n >= testo.length) return chiudi(); t = setTimeout(passo, ritmo * pausa(c, testo[n]));
  };
  const completa = () => { if (chiuso) return; clearTimeout(t); if (indietro) vai(cima); else if (riga(n) >= cima + V) vai(riga(n)); else { const f = Math.min(cima + V, inizi.length) - 1; for (let r = riga(n); r <= f; r++) segnaRiga(r); n = finoA(f); mostra(); } passo(); };
  nodo.replaceChildren(vis, inv); nodo.addEventListener('scroll', suGiu); nodo.smetti = () => { fermaTutto(); cancelAnimationFrame(scorre); nodo.removeEventListener('scroll', suGiu); };
  mostra(); if (base && testo) { if (verso && scossa) scossa(); t = setTimeout(passo, 90); } else passo();
  return { finito: () => chiuso, completa, ferma: fermaTutto };
}
// Con la tastiera, le frecce scorrono le righe.
function frecce(e, nodo) { const v = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (v) { e.preventDefault(); nodo.scrollTop += v * parseFloat(getComputedStyle(nodo).lineHeight); } return !!v; }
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
let fuocoPrima = null, allaChiusura = null, sotto = []; // sotto: i fogli coperti da quello aperto, per tornarci
function foglio(titolo, ...figli) {
  if ($('foglio').hidden) Suono.fai('foglio', .5);
  if ($('foglio').hidden) { fuocoPrima = document.activeElement; sotto = []; }
  else { const c = $('foglio').firstChild; if (c) sotto.push({ c, f: allaChiusura }); const i = sotto.findIndex(x => x.c.getAttribute('aria-label') === titolo); if (i >= 0) sotto.length = i; }
  allaChiusura = null;
  const box = el('div', { className: 'carta', role: 'dialog', 'aria-modal': 'true', 'aria-label': titolo, tabIndex: -1 }, el('h2', {}, titolo), ...figli);
  $('foglio').replaceChildren(box); $('foglio').hidden = false; box.focus({ preventScroll: true });
  return box;
}
function chiudi() { sotto = []; $('foglio').hidden = true; $('foglio').replaceChildren(); if (fuocoPrima && fuocoPrima.isConnected) fuocoPrima.focus(); const f = allaChiusura; allaChiusura = null; if (f) f(); }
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
  codice(u) { if (u._codice) return u._codice; const r = Figure.abito(u); return Aspetti.codice(u, S, R, r && Figure.sprite(r, u)); },
  copia(u, gira) { const c = D.tela(64, 64); c.getContext('2d').drawImage(this.di(this.codice(u), 'idle', 0, gira), 0, 0); return c; },
  // Primo piano: testa e spalle.
  volto(u, gira) { const f = Figure.di(u); if (f) { const c = D.tela(64, 64), l = Figure.posa(f, gira); c.getContext('2d').drawImage(l, -l.viso[0] + 12, -l.viso[1] + 8); return c; } const c = D.tela(44, 44); c.getContext('2d').drawImage(this.di(this.codice(u), 'idle', 0, gira), -10, -4); return c; },
  // Ritratto per i dialoghi: mezza figura, nelle quattro pose del respiro (la quarta ha gli occhi chiusi).
  ritratto(u, gira) {
    const n = Figure.di(u); if (n) { const c = D.tela(Figura.W, Figura.H), g = c.getContext('2d'); c.posa = 0; c.figura = true; c.metti = (f, espr, gesto) => { g.clearRect(0, 0, c.width, c.height); g.drawImage(Figure.posa(n, gira, f, espr, gesto), 0, 0); }; c.metti(0); return c; }
    const cod = this.codice(u), c = D.tela(44, 44); c.pose = [0, 1, 2, 3].map(f => this.di(cod, 'idle', f, gira)); c.posa = 0; c.metti = f => { const g = c.getContext('2d'); g.clearRect(0, 0, 44, 44); g.drawImage(c.pose[f], -10, -4); }; c.metti(0); return c;
  },
  // Quale mossa si vede: il secondo colpo dello stesso scontro cambia fendente, il critico è il più grande, chi è agile piomba dall'alto e chi ha la rincorsa arriva correndo.
  // «prima» = quante volte ha già colpito in questo scontro. Dà { anim, colpo: quando arriva, dura }.
  mossa(u, tipo, tira, prima, critico) {
    const t = R.CLASSI[u.classe].talento, magia = tipo === 'magia' || tipo === 'cura';
    const anim = tira ? (critico ? (magia ? 'cast' : tipo === 'arco' ? 'attack3' : 'tiro') : prima && tipo === 'arco' ? 'attack2' : 'tiro') : critico ? (t === 'agile' ? 'airattack' : 'attack3') : prima ? 'attack2' : t === 'rincorsa' ? 'runattack' : 'attack';
    const a = S.ANIMS[anim], n = { attack: 3, attack2: 3, attack3: 4, tiro: 4, airattack: 1, runattack: 1, cast: 2 }[anim]; return { anim, colpo: n * a.ms, dura: a.frames * a.ms };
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
function arco(u, dove, lato, espr) {
  const r = Figure.di(u);
  if (r) { // con il ritratto l'arco inquadra il viso
    const c = D.tela(40, 45), g = c.getContext('2d'), loro = lato === 'loro', l = Figure.posa(r, loro, 0, espr);
    g.imageSmoothingEnabled = false; g.drawImage(D.sfondo(dove || 'bosco'), 52, 172, 40, 45, 0, 0, 40, 45); g.fillStyle = loro ? 'rgba(163,39,28,.3)' : 'rgba(251,236,200,.34)'; g.fillRect(0, 0, 40, 45);
    g.drawImage(l, -l.viso[0], -l.viso[1]); return el('span', { className: 'busto ' + (lato || '') }, c);
  }
  const c = D.tela(30, 34), g = c.getContext('2d'), loro = lato === 'loro', cod = Sprite.codice(u), im = Sprite.di(cod, 'idle', 0, loro), [x, y] = inquadra(im, cod + loro, loro);
  g.imageSmoothingEnabled = false; g.drawImage(D.sfondo(dove || 'bosco'), 57, 178, 30, 34, 0, 0, 30, 34); g.fillStyle = loro ? 'rgba(163,39,28,.3)' : 'rgba(251,236,200,.34)'; g.fillRect(0, 0, 30, 34);
  g.drawImage(im, -x, -y); return el('span', { className: 'busto ' + (lato || '') }, c);
}
// Le opzioni, uguali dal titolo e in battaglia. «dopo» ridispone lo schermo quando serve.
const LIVELLI = { 3: 'Alta', 2: 'Media', 1: 'Bassa', 0: 'Spenta' };
function vociOpzioni(dopo) {
  const segna = () => { Mem.scrivi('opzioni', Opz); Suono.regola(); if (dopo) dopo(); };
  const casella = (t, k) => el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: Opz[k], onchange: e => { Opz[k] = e.target.checked; segna(); } }), t);
  const scelta = (t, k, voci) => el('label', { className: 'scelta' }, t, el('select', { onchange: e => { Opz[k] = e.target.value; segna(); } }, Object.entries(voci).map(([v, n]) => el('option', { value: v, selected: Opz[k] === v }, n))));
  return [el('div', { className: 'due' }, scelta('Mano che gioca', 'mano', { dx: 'Destra', sx: 'Sinistra' }), scelta('Compagni', 'fila', { basso: 'Sul foglio', lato: 'In colonna' }), scelta('Scontri', 'scontri', { riquadro: 'In un riquadro', grande: 'A schermo grande', mappa: 'Solo sulla mappa' }), scelta('Quali mostrare', 'scontriDi', { tutti: 'Tutti', miei: 'Solo i miei attacchi' }), scelta('Testo dei dialoghi', 'testo', { lento: 'Lento', normale: 'Normale', subito: 'Subito' }), scelta('Musica', 'musica', LIVELLI), scelta('Effetti', 'effetti', LIVELLI)), casella('Ritratti disegnati nei dialoghi', 'ritratti'), casella('Aiuti in battaglia per chi comincia', 'aiuti'), casella('Animazioni veloci', 'veloce'), casella('Passa il turno da solo quando hanno agito tutti', 'passa')];
}

const App = {
  schermo: null,
  mostra(nodo) { if (!this.schermo || this.schermo.id !== nodo.id) nodo.classList.add('entra'); $('app').classList.toggle('mancino', Opz.mano === 'sx'); if (this.schermo && this.schermo.via) this.schermo.via(); this.schermo = nodo; $('app').replaceChildren(nodo); return nodo; },
  campagne() { return [CAMPAGNA, ...Mem.leggi('campagne', [])]; },
  campagna(id) { return this.campagne().find(c => c.id === id); },
};

// Il tasto «indietro» del telefono tocca il pulsante che in quella schermata riporta indietro; se non c'è, chiude il foglio o apre il menu.
function toccaUno(dove, nomi) {
  const b = [...dove.querySelectorAll('button:not(:disabled)')].filter(x => x.getClientRects().length);
  for (const n of nomi) { const x = b.find(x => (x.getAttribute('aria-label') || x.textContent).trim() === n || x.textContent.trim() === n); if (x) { x.click(); return true; } } return false;
}
function tornaIndietro() {
  const f = $('foglio');
  if (!f.hidden) {
    if (f.dataset.fisso === '1') return; const prima = sotto.slice(), schermo = App.schermo;
    if (!toccaUno(f, ['Indietro', 'Annulla', 'Chiudi', 'Resta', 'Lascia stare', 'Lascia così'])) chiudi();
    const p = prima.pop(); if (!p || !f.hidden || App.schermo !== schermo) return;
    f.replaceChildren(p.c); f.hidden = false; allaChiusura = p.f; sotto = prima; p.c.focus({ preventScroll: true }); return;
  }
  if (!toccaUno($('app'), ['Torna a disegnare', 'Indietro', 'Lascia', 'Esci', 'Torna all’editor', 'Torna in città', 'Torna al titolo', 'Titolo', 'Menu'])) titolo();
}
INDIETRO({ dietro: () => !$('foglio').hidden || !!App.schermo && App.schermo.id !== 'titolo', torna: tornaIndietro });

function vita(pv, max) { const q = pv / max; return el('div', { className: 'vita' + (q <= .3 ? ' poca' : q <= .6 ? ' media' : '') }, el('i', { style: `width:${Math.max(0, q * 100)}%` })); }
async function scarica(nome, testo) {
  if (self.claude && self.claude.use) {
    try { const d = await self.claude.use('downloads'); if (d) { await d.save({ filename: nome, data: testo }); return; } } catch (e) { if (e && e.code === 'declined') return; }
    avviso('Da qui non si salvano file: usa «Copia»'); return;
  }
  const a = el('a', { href: URL.createObjectURL(testo instanceof Blob ? testo : new Blob([testo], { type: 'application/json' })), download: nome }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
