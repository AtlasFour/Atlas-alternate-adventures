// Schermate e collegamenti. Chi ospita tiene la partita vera (P); tutti, lui compreso, disegnano la vista S che ricevono.
'use strict';
const $ = s => document.querySelector(s), G = GIOCO, A = AVATAR, T = TAVOLO;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const leggi = k => { try { return JSON.parse(localStorage.getItem('scara-' + k)); } catch (e) { return null; } };
const scrivi = (k, v) => { try { v == null ? localStorage.removeItem('scara-' + k) : localStorage.setItem('scara-' + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const aCaso = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, '0')).join('');
const ICO = { penna: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>', gomma: '<path d="M4 15l9-10 7 6-8 9H8zM9 10l7 6"/>', secchio: '<path d="M4 12l8-8 8 8-8 8zM4 12h16M12 4V2"/><path d="M21 15c1.500 2 1.500 4 0 4s-1.500-2 0-4z"/>', annulla: '<path d="M9 5L4 10l5 5M5 10h9a5 5 0 010 10h-3"/>', rifai: '<path d="M15 5l5 5-5 5M19 10h-9a5 5 0 000 10h3"/>', cestino: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>', dado: '<path d="M4 4h16v16H4zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', ok: '<path d="M5 13l4 4L19 7"/>', stella: '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.600l6.300-.8z"/>', nota: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', colori: '<path d="M12 3a9 9 0 100 18c2 0 2-1.500 1.300-2.600C12.500 17 13.500 15.500 15 15.500h2.500A3.500 3.500 0 0021 12c0-5-4-9-9-9zM7.500 12h.01M9.500 7.800h.01M14.500 7.800h.01"/>', tv: '<path d="M3 5h18v12H3zM8 21h8"/>' };
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
let ruolo = null, P = null, S = null, tav = null, io = null, tv = false, limite = null, inviato = null, entrato = false, chiesto = 0, veglia = null;
const mioProfilo = () => leggi('io') || { nome: '', a: A.nuovo() };
const presenti = () => [...(tav?.presenti?.() || []), ...(ruolo === 'host' ? [io] : [])];
const link = () => location.origin + location.pathname + '#t=' + tav.cod;

let avvisoT; function avvisa(t) { const a = $('#avviso'); a.textContent = t; a.hidden = false; clearTimeout(avvisoT); avvisoT = setTimeout(() => { a.hidden = true; }, 3600); }
// Le azioni si scrivono nei bottoni: data-fa="nome:valore".
const FA = {};
document.addEventListener('click', e => { const b = e.target.closest('[data-fa]'); if (!b || b.disabled) return; const [n, ...v] = b.dataset.fa.split(':'); FA[n]?.(v.join(':'), b); });
// Ridisegna solo se la schermata è davvero cambiata: così non si perde quello che si sta scrivendo.
let chiaveOra = ''; function schermo(chiave, html, dopo) { if (chiave === chiaveOra) return false; const app = $('#app'), su = chiave.split('|')[0] === chiaveOra.split('|')[0] ? app.querySelector('.scorri')?.scrollTop : 0; chiaveOra = chiave; app.className = tv ? 'tv' : ''; app.innerHTML = html(); if (su) { const s = app.querySelector('.scorri'); if (s) s.scrollTop = su; } dopo?.(); riempi(); return true; }
function foglio(html) { const f = $('#foglio'); f.innerHTML = html ? `<div class="velo" data-fa="chiudiFoglio"></div><div class="lenzuolo scorri" role="dialog" aria-modal="true">${html}</div>` : ''; f.hidden = !html; }
FA.chiudiFoglio = () => foglio('');

// ---- disegni: arrivano uno per uno, si tengono da parte e si dipingono dove servono
const cassetto = new Map(); let banco;
const prendi = k => ruolo === 'host' ? G.disegno(P, k) : cassetto.get(k);
function riempi(ridomanda) {
  const servono = new Set();
  for (const c of document.querySelectorAll('canvas.dis:not([data-fatto])')) {
    const d = prendi(c.dataset.d); if (!d) { servono.add(c.dataset.d); continue; } c.dataset.fatto = 1;
    if (c.dataset.rivedi) { c.width = c.height = TELA.L; TELA.rivedi(c, d); continue; }
    banco ??= TELA.nuova(); TELA.dipingi(banco, d); c.width = c.height = +c.dataset.lato || 400; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(banco, 0, 0, c.width, c.height);
  }
  for (const k of servono) if (ridomanda || !riempi.chiesti.has(k)) { riempi.chiesti.add(k); tav?.voglio?.(k); }
}
riempi.chiesti = new Set();
const dis = (k, o = {}) => `<canvas class="dis" data-d="${esc(k)}" ${o.rivedi ? 'data-rivedi="1"' : ''} data-lato="${o.lato || 400}" width="8" height="8" role="img" aria-label="Disegno"></canvas>`;

// ---- collegamenti
let salvaT; const salvaHost = () => { clearTimeout(salvaT); salvaT = setTimeout(() => { if (ruolo === 'host' && !scrivi('host', { cod: tav.cod, io, P, tv })) scrivi('host', { cod: tav.cod, io, tv, P: { ...P, album: [] } }); }, 300); };
function novita() { if (ruolo !== 'host') return; ricevi(G.vista(P, io, presenti(), Date.now())); tav.aggiorna(); salvaHost(); }
function ospita(v) {
  lascia(); ruolo = 'host'; io = v?.io || aCaso(); P = v?.P || G.nuova(leggi('cfg')); tv = !!v?.tv; const cod = v?.cod || T.nuovoCodice();
  tav = T.ospita(cod, { stato: k => G.vista(P, k, presenti(), Date.now()), disegno: k => G.disegno(P, k), mossa: (a, k) => { if (k !== 'tv' && k !== io && G.mossa(P, k, a, Date.now(), presenti())) novita(); return true; }, cambia: () => novita() });
  P.scad = P.scad && v ? Math.max(P.scad, Date.now() + 15000) : P.scad; novita();
}
function entra(cod, k, coda = []) {
  lascia(); ruolo = k === 'tv' ? 'tv' : 'ospite'; tv = k === 'tv'; io = k; entrato = coda.entrato; chiesto = 0; S = null;
  const salva = () => scrivi('ospite', { cod, io: k, coda: tav?.coda || [], entrato });
  tav = T.entra(cod, k, [...coda], { stato(s) { if (!s || typeof s !== 'object' || !Array.isArray(s.gioc)) return false; ricevi(s); return true; }, disegno(n, d) { cassetto.set(n, G.pulisciDisegno(d)); riempi(); }, cambia: disegna, salva, fine() { scrivi('ospite', null); lascia(); casa('Chi ospitava ha chiuso la partita.'); } });
  salva(); disegna();
}
function lascia() { tav?.chiudi(); tav = null; nuovoDentro = false; brano?.pause(); ruolo = null; P = S = null; tv = false; inviato = limite = null; cassetto.clear(); riempi.chiesti.clear(); foglio(''); chiaveOra = ''; veglia?.release?.().catch(() => {}); veglia = null; }
function manda(a) { a.pos = S?.pos; if (ruolo === 'host') { if (G.mossa(P, io, a, Date.now())) novita(); else disegna(); } else tav.mossa({ ...a, x: aCaso() }); }
function comanda(c) { if (ruolo === 'host' && G.comando(P, c, Date.now(), presenti())) { novita(); return true; } return false; }
function ricevi(s) {
  const prima = S; S = s; limite = s.resta == null ? null : Date.now() + s.resta; if (inviato && (inviato.pos !== s.pos || !s.compito || Date.now() - inviato.t > 5000)) inviato = null;
  if (ruolo === 'ospite') { if (s.tu) { entrato = true; scrivi('ospite', { cod: tav.cod, io, coda: tav.coda, entrato }); } else if (!entrato && !chiesto && (s.fase === 'attesa' || nuovoDentro)) { chiesto = Date.now(); const p = mioProfilo(); tav.mossa({ t: 'profilo', nome: p.nome, av: A.codice(p.a), x: aCaso() }); setTimeout(disegna, 3000); } }
  if (prima && prima.pos !== s.pos) { if (tv) campana(s.fase === 'mostra' ? 1.5 : 1); if (s.compito && !tv) navigator.vibrate?.(90); foglio(''); }
  musica(); if (!veglia && s.fase !== 'finale') sveglia(); disegna();
}
async function sveglia() { if (!navigator.wakeLock || document.visibilityState !== 'visible') return; try { veglia = await navigator.wakeLock.request('screen'); veglia.addEventListener('release', () => { veglia = null; }); } catch (e) { /* batteria scarica o permesso negato */ } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && ruolo) { if (!veglia) sveglia(); if (ruolo === 'host') novita(); } });
let suono; document.addEventListener('pointerdown', () => { try { suono ??= new AudioContext(); suono.resume(); } catch (e) { /* senza suono */ } });
// Una campana fatta di poche onde, per dire «si cambia» a chi guarda altrove.
function campana(alta) { if (!suono || suono.state !== 'running') return; const t = suono.currentTime; for (const [f, v, d] of [[220, .2, 2.6], [440, .14, 1.9], [528, .09, 1.4], [660, .07, 1.1], [1188, .03, .6]]) { const o = suono.createOscillator(), g = suono.createGain(); o.frequency.value = f * alta; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(suono.destination); o.start(t); o.stop(t + d); } }

// ---- la musica: di partenza suona solo sullo schermo comune, ogni telefono può accenderla o spegnerla
let brano = null; const suona = () => leggi('musica') ?? tv;
const BRANI = { scegli: 'citta', gioca: 'citta', mostra: 'campo' };
function musica() {
  if (!S || !ruolo || !suona() || document.visibilityState !== 'visible') return void brano?.pause();
  const f = `musica/${BRANI[S.fase] || 'festa'}.mp3`; if (!brano) { brano = new Audio(); brano.loop = true; brano.volume = .35; }
  if (brano.dataset.f !== f) { brano.dataset.f = f; brano.src = f; } if (brano.paused) brano.play().catch(() => { /* serve prima un tocco: si riprova al prossimo */ });
}
document.addEventListener('pointerup', () => musica()); document.addEventListener('keydown', () => musica()); document.addEventListener('visibilitychange', () => musica());
const tastoMusica = () => `<button data-fa="musica">${ico('nota')}Musica su questo schermo: ${suona() ? 'accesa' : 'spenta'}</button>`;
FA.musica = (_, b) => { scrivi('musica', !suona()); musica(); b.outerHTML = tastoMusica(); };

// ---- il tempo
setInterval(() => {
  if (ruolo === 'host' && G.tic(P, Date.now())) novita();
  if (!S || limite == null) return; const s = Math.max(0, Math.ceil((limite - Date.now()) / 1000));
  for (const e of document.querySelectorAll('.tempo')) { const t = s > 99 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : String(s); if (e.textContent !== t) e.textContent = t; e.classList.toggle('poco', s <= 10); }
  if (!s && S.compito && !inviato && !tv) consegna(true);
}, 200);
setInterval(() => riempi(true), 3000);

// ---- pezzi comuni
const g = id => S.gioc.find(x => x.id === id) || { nome: 'qualcuno', av: '' };
const volto = (x, anim, cls) => A.html(x.av, anim, cls, (+x.id?.slice(1) || 0) * 137);
const tempo = () => limite == null ? '' : '<b class="tempo" role="timer"></b>';
const testa = (t, sotto) => `<header class="testa"><div><h1>${t}</h1>${sotto ? `<p>${sotto}</p>` : ''}</div>${tempo()}${ruolo === 'host' ? `<button class="tondo" data-fa="comandi" aria-label="Comandi di chi ospita">${ico('menu')}</button>` : ruolo === 'ospite' ? `<button class="tondo" data-fa="menuOspite" aria-label="Menu">${ico('menu')}</button>` : ''}</header>`;
const quando = () => `Giro ${S.giro} di ${S.giri}` + (S.fase === 'gioca' ? `, passaggio ${S.passo + 1} di ${S.nPassi}` : '');
const fila = (v, f) => `<ul class="fila" style="--n:${Math.max(4, v.length)}">${v.map(x => `<li class="${x.qui ? '' : 'via'} ${x.fatto ? 'fatto' : ''}">${f ? f(x) : volto(x)}<span>${x.fatto ? ico('ok') : ''}${esc(x.nome)}</span></li>`).join('')}</ul>`;
const scritta = v => v.w !== undefined ? `<p class="titolo ${v.w ? v.w.length > 34 ? 'lungo' : '' : 'bianco'}">${esc(v.w || 'nessun titolo')}</p>` : '';

// ---- casa e personaggio
function casa(msg) {
  tv = false; const h = leggi('host'), o = leggi('ospite'); history.replaceState(null, '', location.pathname);
  schermo('casa|' + Math.random(), () => `<section class="casa"><div class="insegna"><h1>Scarabocchi</h1><p>di Aldervane</p></div><div class="pagina pila">
    ${msg ? `<p class="nota">${esc(msg)}</p>` : '<p>Disegna una parola e passa il quaderno. Chi lo riceve prova a indovinare, chi viene dopo disegna quello che ha letto.</p>'}
    ${h?.P?.gioc ? '<button class="si" data-fa="riprendi">Riprendi la partita che ospitavi</button>' : o?.entrato ? '<button class="si" data-fa="rientra">Rientra nella partita</button>' : ''}
    <button class="${h?.P?.gioc || o?.entrato ? '' : 'si'}" data-fa="nuova">Apri una partita</button><button data-fa="codice">Entra con un codice</button><button class="no" data-fa="schermoTv">${ico('tv')}Questo è lo schermo della TV</button></div></section>`);
}
FA.casa = () => casa();
FA.riprendi = () => ospita(leggi('host'));
FA.rientra = () => { const o = leggi('ospite'); entra(o.cod, o.io, Object.assign(o.coda || [], { entrato: true })); };
FA.nuova = () => personaggio('Apri la partita', () => { ospita(); manda({ t: 'profilo', ...pronto() }); });
FA.codice = () => chiediCodice('Entra nella partita', c => arrivo(c));
FA.schermoTv = () => chiediCodice('Il tabellone', c => { entra(c, 'tv'); campana(1); }, `<p>Scrivi il codice che vedi sul telefono di chi ospita. Qui compariranno disegni, tempi e punti.</p>`, `<p class="o">oppure</p><button data-fa="tvOspita">Apri qui una partita nuova</button><p class="tenue">Giocano tutti dal telefono, questo schermo fa da tabellone e tiene la partita.</p>`);
FA.tvOspita = () => { ospita(); tv = true; chiaveOra = ''; novita(); };
function chiediCodice(t, si, sopra = '<p>Sono le sei lettere sotto il QR.</p>', sotto = '') {
  schermo('codice', () => `<section class="casa"><form class="pagina pila"><h1>${t}</h1>${sopra}<input class="cod" name="c" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Codice di sei lettere"><button class="si">Collegati</button>${sotto}<button type="button" class="no" data-fa="casa">Indietro</button></form></section>`, () => {
    const f = $('form'); f.c.focus(); f.onsubmit = e => { e.preventDefault(); const c = f.c.value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== 6) return avvisa('Il codice è di sei lettere'); si(c); }; });
}
function arrivo(cod) { const o = leggi('ospite'); if (o?.cod === cod && o.entrato && o.io !== 'tv') return entra(cod, o.io, Object.assign(o.coda || [], { entrato: true })); personaggio('Entra nella partita', () => entra(cod, o?.cod === cod && o.io !== 'tv' ? o.io : aCaso())); }
const pronto = () => { const p = mioProfilo(); return { nome: p.nome, av: A.codice(p.a) }; };
function personaggio(si, fatto, indietro = () => casa()) {
  const p = mioProfilo(); p.a = { ...A.nuovo(), ...p.a }; let sez = 'razza';
  const SEZ = { razza: 'Razza', classe: 'Classe', colore: 'Colore' };
  schermo('pers|' + Math.random(), () => `<section class="pers"><div class="palco"><canvas class="sp grande" width="64" height="64"></canvas><button class="tondo" data-p="caso" aria-label="Personaggio a caso">${ico('dado')}</button></div>
    <form class="pagina"><label>Il tuo nome<input name="n" maxlength="14" autocomplete="off" value="${esc(p.nome)}"></label><div class="schede" role="tablist">${Object.entries(SEZ).map(([k, n]) => `<button type="button" role="tab" data-p="sez:${k}">${n}</button>`).join('')}</div><div class="scelte scorri"></div><button type="button" data-p="volto">Cambia viso e capelli</button><div class="due"><button type="button" class="no" data-p="via">Indietro</button><button class="si">${si}</button></div></form></section>`, () => {
    const f = $('form'), mostra = (tutto = true) => {
      $('.palco .sp').dataset.av = A.codice(p.a); $('.palco .sp').dataset.anim = 'idle'; for (const b of f.querySelectorAll('[role=tab]')) b.setAttribute('aria-selected', b.dataset.p === 'sez:' + sez);
      if (tutto) { const s = $('.scelte'), v = sez === 'razza' ? A.RAZZE : sez === 'classe' ? A.CLASSI : A.COLORI; s.className = 'scelte scorri ' + sez; s.innerHTML = Object.keys(v).map(k => `<button type="button" data-p="metti:${k}" ${sez === 'colore' ? `style="--c:${A.tinta(k)}" aria-label="${k}"` : ''}>${sez === 'colore' ? '' : A.html(A.codice({ ...p.a, [sez]: k })) + `<span>${sez === 'razza' ? v[k] : k}</span>`}</button>`).join(''); }
      for (const b of $('.scelte').children) b.setAttribute('aria-pressed', b.dataset.p === 'metti:' + p.a[sez]);
    };
    $('.pers').onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; const [n, v] = b.dataset.p.split(':'); if (n === 'via') return indietro(); if (n === 'sez') sez = v; if (n === 'metti') p.a[sez] = v; if (n === 'volto') p.a.volto = A.seme(); if (n === 'caso') p.a = A.nuovo(); mostra(n !== 'metti'); };
    f.onsubmit = e => { e.preventDefault(); p.nome = G.testo(f.n.value, 14); if (!p.nome) { f.n.focus(); return avvisa('Scrivi il tuo nome'); } scrivi('io', p); document.activeElement?.blur(); fatto(); };
    mostra();
  });
}
FA.cambiaMio = () => { foglio(''); const torna = () => { chiaveOra = ''; disegnaFermo = false; disegna(); }; disegnaFermo = true; personaggio('Fatto', () => { manda({ t: 'profilo', ...pronto() }); torna(); }, torna); };
let disegnaFermo = false, nuovoDentro = false;

// ---- cosa si vede adesso
function disegna() {
  if (!ruolo || disegnaFermo && S?.fase === 'attesa') return; disegnaFermo = false;
  if (!S) return schermo('cerco' + tav?.stato, () => `<section class="casa"><div class="pagina pila"><h1>${tav?.stato === 'chiuso' ? 'Non trovo la partita' : 'Mi collego…'}</h1><p>${tav?.stato === 'chiuso' ? `Il codice <b>${esc(tav.cod)}</b> non risponde. Controlla che sia giusto e che il telefono di chi ospita abbia il gioco aperto: continuo a provare.` : 'Cerco il telefono di chi ospita.'}</p><button data-fa="esci">Lascia perdere</button></div></section>`);
  stacco(); if (tv) return disegnaTv();
  if (ruolo === 'ospite' && !S.tu && !entrato && !chiesto) { const v = S.gioc.filter(x => !x.qui); return schermo('chisei' + JSON.stringify(v), () => `<section class="casa"><div class="pagina pila"><h1>Eri già in gioco?</h1><p>La partita è cominciata. ${v.length ? 'Se ti eri scollegato, tocca il tuo nome e riprendi da dove eri.' : 'Se ti eri scollegato aspetta qualche secondo: qui comparirà il tuo nome.'}</p>${v.map(x => `<button class="chisei" data-fa="sono:${x.id}">${volto(x)}${esc(x.nome)}, ${pt(x.punti)}</button>`).join('')}<button class="${v.length ? '' : 'si'}" data-fa="sonoNuovo">No, entro adesso</button></div></section>`); }
  if (ruolo === 'ospite' && !S.tu) return schermo('fuori' + entrato + (Date.now() - chiesto > 2800), () => `<section class="casa"><div class="pagina pila"><h1>${entrato ? 'Sei fuori dalla partita' : 'Busso alla porta…'}</h1>${entrato || Date.now() - chiesto > 2800 ? `<p>${entrato ? 'Puoi rientrare dal prossimo giro.' : `La partita è piena: il massimo è ${G.MAX} giocatori.`}</p><button class="si" data-fa="ribussa">Chiedi di entrare</button><button data-fa="esci">Esci</button>` : ''}</div></section>`);
  ({ attesa: sala, scegli: lavoro, gioca: lavoro, mostra: rivela, classifica: punti, finale: punti })[S.fase]?.();
}
function stacco() { let b = $('#stacco'); const giu = ruolo !== 'host' && tav.stato !== 'aperto' && S; if (giu && !b) { b = document.createElement('div'); b.id = 'stacco'; b.textContent = 'Collegamento perso, riprovo…'; document.body.append(b); } else if (!giu) b?.remove(); }
FA.sono = id => tav.mossa({ t: 'sono', id, x: aCaso() }); FA.sonoNuovo = () => { nuovoDentro = true; ricevi(S); };
FA.ribussa = () => { entrato = false; chiesto = 0; nuovoDentro = false; ricevi(S); };
FA.esci = () => { const o = ruolo; if (o === 'ospite' && tav.stato === 'aperto' && S?.tu) tav.mossa({ t: 'esco', x: aCaso() }); scrivi('ospite', null); setTimeout(() => { lascia(); casa(); }, o === 'ospite' ? 150 : 0); };

const num = (v, zero) => v || zero;
const SCRITTE = { giri: ['Giri', v => v], guess: ['Quante volte si indovina', v => num(v, 'Automatico')], tDisegno: ['Tempo per disegnare', v => v ? v + ' secondi' : 'Senza limite'], tTitolo: ['Tempo per indovinare', v => v ? v + ' secondi' : 'Senza limite'], premi: ['Il proprietario premia', v => v === 1 ? 'Il migliore in assoluto' : 'Un disegno e un titolo'] };
function riassunto(c, n) { const p = G.passi(c, Math.max(G.MIN, n)), ind = p >> 1; return `Ogni quaderno fa ${p} passaggi: ${Math.ceil(p / 2)} ${p < 3 ? 'disegno' : 'disegni'} e ${ind} ${ind === 1 ? 'titolo' : 'titoli'}. Circa ${G.durata(c, n)} minuti in tutto.` + (p > n && n > 3 ? ' Qualcuno rivedrà lo stesso quaderno.' : '') + (n <= 3 && (c.guess > 1) ? ' In tre si indovina una volta sola.' : ''); }
function sala() {
  const v = S.gioc, c = S.cfg, host = ruolo === 'host', qui = v.filter(x => x.qui).length, io_ = v.find(x => x.id === S.tu);
  schermo('sala|' + JSON.stringify([v, c, tav.stato, S.tu]), () => `${testa(host ? 'Chi gioca?' : 'Ci siamo quasi', host ? '' : 'Si comincia quando chi ospita dà il via')}<section class="corpo scorri pila">
    ${host ? `<div class="invito"><div id="qr"></div><div><p>Inquadrate il QR con il telefono, oppure scrivete il codice</p><b class="codice">${esc(tav.cod)}</b>${tav.stato === 'aperto' ? '' : `<p class="nota">${tav.stato === 'apro' ? 'Apro la partita…' : 'Non riesco a collegarmi, riprovo…'}</p>`}<button data-fa="invita">Manda il link</button></div></div>` : ''}
    ${v.length ? fila(v) : '<p class="tenue">Ancora nessuno.</p>'}
    ${io_ ? '<button data-fa="cambiaMio">Cambia il mio personaggio</button>' : host ? '<button data-fa="giocoIo">Gioco anch’io da questo telefono</button>' : ''}
    ${host ? `<button data-fa="aiutoTv">${ico('tv')}Mostra la partita sulla TV</button><div class="pagina regole"><h2>Regole</h2>${Object.keys(SCRITTE).map(k => `<label>${SCRITTE[k][0]}<select data-c="${k}">${G.SCELTE[k].map(o => `<option value="${o}" ${o === c[k] ? 'selected' : ''}>${SCRITTE[k][1](o)}</option>`).join('')}</select></label>`).join('')}
      ${c.guess ? `<label class="riga"><input type="checkbox" data-c="chiudi" ${c.chiudi ? 'checked' : ''}>Un disegno in più alla fine</label>` : '<p class="tenue">Automatico: il quaderno passa da tutti e finisce con un titolo. Se siete dispari, chi sceglie la parola la fa disegnare al vicino.</p>'}<label class="riga"><input type="checkbox" data-c="arriva" ${c.arriva ? 'checked' : ''}>Punti se la parola finale è vicina alla prima</label><fieldset><legend>Parole</legend>${Object.keys(PAROLE).map(m => `<label class="riga"><input type="checkbox" data-m="${esc(m)}" ${c.mazzi.includes(m) ? 'checked' : ''}>${esc(m)}</label>`).join('')}</fieldset></div>` : ''}
    <p class="tenue">${riassunto(c, qui)}</p></section>${host ? `<footer><button class="si" data-fa="avvia" ${qui < G.MIN ? 'disabled' : ''}>${qui < G.MIN ? `Servono almeno ${G.MIN} giocatori` : 'Cominciamo'}</button></footer>` : ''}`, () => { if (host) { T.qr(link()).then(q => { const e = $('#qr'); if (e) e.innerHTML = q; }); } });
}
document.addEventListener('change', e => { const d = e.target.dataset; if (!d.c && !d.m) return; const cfg = d.c ? { [d.c]: e.target.type === 'checkbox' ? e.target.checked : +e.target.value } : { mazzi: [...document.querySelectorAll('[data-m]:checked')].map(x => x.dataset.m) }; if (cfg.mazzi && !cfg.mazzi.length) { e.target.checked = true; return avvisa('Serve almeno un gruppo di parole'); } comanda({ t: 'cfg', cfg }); scrivi('cfg', P.cfg); });
FA.avvia = () => { if (!comanda({ t: 'avvia' })) avvisa(`Servono almeno ${G.MIN} giocatori collegati`); };
FA.giocoIo = () => { foglio(''); tv = false; chiaveOra = ''; if (mioProfilo().nome) manda({ t: 'profilo', ...pronto() }); else FA.cambiaMio(); };
FA.invita = async () => { const url = link(); try { if (navigator.share) return await navigator.share({ title: 'Scarabocchi di Aldervane', text: 'Vieni a disegnare: codice ' + tav.cod, url }); await navigator.clipboard.writeText(url); avvisa('Link copiato'); } catch (e) { if (e.name !== 'AbortError') avvisa(url); } };
FA.aiutoTv = () => foglio(`<h2>In grande per tutti</h2><h3>La TV ha un browser</h3><p>Aprilo, vai su <b class="url">${esc(location.host + location.pathname)}</b>, scegli «Questo è lo schermo della TV» e scrivi <b>${esc(tav.cod)}</b>. Così puoi giocare anche da questo telefono.</p>
  <h3>Hai un Chromecast o una TV che duplica lo schermo</h3><p>Trasmetti lo schermo del telefono dalle impostazioni rapide (su iPhone «Duplica schermo»), poi tocca qui sotto. Gli altri vedono tutto quello che vedi tu, quindi questo telefono non gioca.</p><button class="si" data-fa="soloSchermo">Questo telefono fa da tabellone</button>
  ${'PresentationRequest' in window && !/Android/i.test(navigator.userAgent) ? '<h3>Da questo computer</h3><button data-fa="trasmetti">Trasmetti il tabellone</button>' : ''}<button class="no" data-fa="chiudiFoglio">Chiudi</button>`);
FA.soloSchermo = () => { foglio(''); tv = true; chiaveOra = ''; if (S.tu) comanda({ t: 'togli', id: S.tu }); novita(); document.documentElement.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); };
FA.trasmetti = async () => { try { await new PresentationRequest([location.origin + location.pathname + '#tv=' + tav.cod]).start(); foglio(''); } catch (e) { avvisa('Non ho trovato schermi a cui trasmettere'); } };

// ---- il turno: scegliere, disegnare, indovinare
let tela = null, modo = {};
const bozza = () => { const b = leggi('bozza'); return b && b.k === io + S.pos ? b.v : null; };
let bozzaT; const salvaBozza = v => { const k = io + S.pos; clearTimeout(bozzaT); bozzaT = setTimeout(() => scrivi('bozza', { k, v: typeof v === 'string' ? v : [...v] }), 400); };
function lavoro() {
  const c = S.compito; if (!c || inviato) return aspetta();
  const sotto = quando();
  if (c.t === 'scegli') return schermo('scegli' + S.pos, () => `${testa('Scegli la parola', sotto)}<section class="corpo scorri pila"><p>${S.salta ? 'La disegnerà chi viene dopo di te, poi il quaderno gira.' : 'La disegni tu per primo, poi il quaderno parte.'}</p>${c.opz.map((w, i) => `<button class="parola" data-fa="scegli:${i}">${esc(w)}</button>`).join('')}<form class="pagina pila" id="mia"><label>Oppure una tua<input name="w" maxlength="40" autocomplete="off"></label><button>Uso questa</button></form></section>`, () => { $('#mia').onsubmit = e => { e.preventDefault(); const w = G.testo(e.target.w.value, 40); if (w) spedisci({ t: 'titolo', v: w }); }; });
  if (c.t === 'indovina') return schermo('indovina' + S.pos, () => `${testa('Che cos’è?', sotto)}<section class="corpo scorri indovina"><div class="quadro">${dis(c.d, { lato: 800 })}</div>${c.vuoto ? '<p class="nota">Il foglio è rimasto bianco: inventa un titolo.</p>' : ''}<form class="pila" id="tit"><input name="w" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="Dagli un titolo" aria-label="Titolo del disegno" value="${esc(bozza() || '')}"><button class="si">Consegna</button></form></section>`, () => { const f = $('#tit'); f.w.oninput = () => salvaBozza(f.w.value); f.onsubmit = e => { e.preventDefault(); if (!G.testo(f.w.value, 60)) return avvisa('Scrivi cosa ci vedi'); consegna(); }; });
  schermo('disegna' + S.pos, () => `<section class="disegna"><header class="testa"><div><p>Disegna</p><h1 class="${c.w.length > 34 ? 'lunga alta' : c.w.length > 14 ? 'alta' : ''}">${esc(c.w)}</h1></div>${tempo()}<button class="tondo" data-fa="${ruolo === 'host' ? 'comandi' : 'menuOspite'}" aria-label="Menu">${ico('menu')}</button></header><div class="quadro"><canvas id="tela" aria-label="Foglio da disegno"></canvas><button class="intero" data-fa="intero" hidden>Foglio intero</button></div>
    <div class="attrezzi"><div class="tinte">${TELA.COLORI.map((x, i) => `<button data-fa="tinta:${i}" style="--c:${x}" aria-label="Colore ${i + 1}"></button>`).join('')}<button id="mia-tinta" aria-label="Il tuo colore"></button><button class="apri" data-fa="tavolozza" aria-label="Altri colori">${ico('colori')}</button></div>
    <div class="arnesi">${['penna', 'gomma', 'secchio'].map(m => `<button data-fa="arnese:${m}" aria-label="${m[0].toUpperCase() + m.slice(1)}">${ico(m)}</button>`).join('')}<i></i>${[4, 9, 20, 44].map(n => `<button data-fa="punta:${n}" aria-label="Punta ${n}"><b style="--d:${Math.round(4 + n / 2.200)}px"></b></button>`).join('')}<i></i><button data-fa="annulla" aria-label="Annulla">${ico('annulla')}</button><button data-fa="rifai" aria-label="Ripeti">${ico('rifai')}</button><button data-fa="svuota" aria-label="Cancella tutto">${ico('cestino')}</button></div><button class="si" data-fa="consegna">Consegna</button></div></section>`, () => {
    const b = bozza(); tela = TELA.foglio($('#tela'), Array.isArray(b) ? G.pulisciDisegno(b) : [], salvaBozza); tela.k = S.pos; modo = { colore: 0, punta: 9, arnese: 'penna' }; tela.cambia = attrezzi; attrezzi(); });
}
function attrezzi() {
  if (!tela) return; Object.assign(tela, { colore: modo.colore, spessore: modo.punta, modo: modo.arnese });
  const mia = leggi('tinta') || 1000 + 0x7a1f5c, bm = $('#mia-tinta'); if (bm) { bm.dataset.fa = 'tinta:' + mia; bm.style.setProperty('--c', TELA.tinta(mia)); } const bi = $('.intero'); if (bi) bi.hidden = tela.zoom === 1;
  for (const b of document.querySelectorAll('.attrezzi [data-fa]')) { const [n, v] = b.dataset.fa.split(':'); if (n === 'tinta') b.setAttribute('aria-pressed', +v === modo.colore && modo.arnese !== 'gomma'); if (n === 'arnese') b.setAttribute('aria-pressed', v === modo.arnese); if (n === 'punta') b.setAttribute('aria-pressed', +v === modo.punta); if (n === 'annulla') b.disabled = !tela.puoAnnullare; if (n === 'rifai') b.disabled = !tela.puoRifare; if (n === 'svuota') b.disabled = !tela.gesti.length; }
}
FA.tinta = v => { modo.colore = +v; if (modo.arnese === 'gomma') modo.arnese = 'penna'; attrezzi(); };
// Dieci tinte in sei gradazioni, una riga di grigi, e il selettore del telefono per tutto il resto.
FA.tavolozza = () => {
  const hsl = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return f(0) << 16 | f(8) << 8 | f(4); };
  const v = [.88, .74, .6, .46, .32, .2].flatMap(l => [0, 24, 45, 75, 130, 172, 200, 225, 275, 325].map(h => hsl(h, .78, l))).concat([0, .11, .22, .33, .44, .55, .66, .78, .9, 1].map(l => hsl(0, 0, l)));
  foglio(`<h2>Altri colori</h2><div class="tavolozza">${v.map(n => `<button data-fa="miaTinta:${n}" style="--c:${TELA.tinta(1000 + n)}" aria-label="${TELA.tinta(1000 + n)}"></button>`).join('')}</div><label>Un colore preciso<input type="color" id="preciso" value="${TELA.tinta(leggi('tinta') || 1000 + 0x7a1f5c)}"></label><button class="no" data-fa="chiudiFoglio">Chiudi</button>`);
  $('#preciso').onchange = e => FA.miaTinta(parseInt(e.target.value.slice(1), 16));
};
FA.miaTinta = n => { foglio(''); if (!tela) return; scrivi('tinta', 1000 + +n); FA.tinta(1000 + +n); };
FA.intero = () => tela?.intero();
FA.arnese = v => { modo.arnese = v; attrezzi(); };
FA.punta = v => { modo.punta = +v; attrezzi(); };
FA.annulla = () => tela.annulla(); FA.rifai = () => tela.rifai(); FA.svuota = () => tela.svuota();
FA.scegli = i => spedisci({ t: 'titolo', v: S.compito.opz[i] });
FA.consegna = () => { if (!tela.gesti.length) return avvisa('Il foglio è ancora bianco'); consegna(); };
function consegna(scaduto) {
  const c = S?.compito; if (!c || inviato) return;
  if (c.t === 'scegli') return scaduto && spedisci({ t: 'titolo', v: G.testo($('#mia')?.w.value, 40) || c.opz[0] });
  if (c.t === 'indovina') return spedisci({ t: 'titolo', v: $('#tit')?.w.value || '' });
  spedisci({ t: 'disegno', v: tela && tela.k === S.pos ? tela.tutto().map(x => [...x]) : [] });
}
function spedisci(a) { inviato = { pos: S.pos, t: Date.now() }; clearTimeout(bozzaT); tela = null; document.activeElement?.blur(); manda(a); if (S) disegna(); }
function aspetta() {
  const v = S.gioc.filter(x => x.gioca), io_ = v.find(x => x.id === S.tu), manca = v.filter(x => !x.fatto && !(inviato && x.id === S.tu));
  schermo('aspetta|' + JSON.stringify([v, S.pos, !!inviato]), () => `${testa(io_ ? 'Consegnato!' : S.fase === 'scegli' ? 'Scelgono la parola' : S.passo % 2 ? 'Stanno indovinando' : 'Stanno disegnando', quando())}<section class="corpo scorri pila">${S.tu && !io_ ? '<p class="nota">Entri dal prossimo giro.</p>' : ''}<p>${manca.length ? 'Mancano ' + manca.map(x => esc(x.nome)).join(', ').replace(/, ([^,]*)$/, ' e $1') + '.' : 'Ci siamo tutti.'}</p>${fila(v)}</section>`);
}

// ---- la rivelazione e il voto
let scelta = [], sceltaPos = '';
const chiFa = (v, i) => i ? `${esc(g(v.da).nome)} ${v.d ? 'ha disegnato' : 'ci ha visto'}` : `La parola di ${esc(g(v.da).nome)}`;
const voceHtml = (v, i, o = {}) => `<li class="voce ${o.cls || ''}" ${o.attr || ''}><div class="autore">${volto(g(v.da), 'idle')}<span>${chiFa(v, i)}</span>${o.nota ? `<i class="tenue">${o.nota}</i>` : ''}${o.premio ? `<b class="premio">${ico('stella')}</b>` : ''}</div>${v.d ? `<div class="quadro">${v.vuoto ? '<p class="bianco">foglio bianco</p>' : dis(v.d, { rivedi: o.rivedi, lato: o.lato })}</div>` : scritta(v)}</li>`;
let scorri = false; const VICINA = ['Lontana', 'Vicina', 'Uguale'];
const nomi = v => v.map(id => esc(g(id).nome)).join(', ').replace(/, ([^,]*)$/, ' e $1');
// Il voto di tutti: quanto somiglia il titolo finale alla parola di partenza.
const carta = m => m.vic?.giudici.includes(S.tu) && !m.votato ? `<div class="vicina"><p>Quanto è vicina <b>${esc(m.vic.fine)}</b> a <b>${esc(m.voci[0].w)}</b>?</p><div>${VICINA.map((n, i) => `<button data-fa="vicina:${i}" aria-pressed="${m.vic.mio === i}">${n}</button>`).join('')}</div></div>` : '';
const mancano = m => m.vic ? m.vic.giudici.filter(id => !m.vic.hanno.includes(id) && g(id).qui) : [];
const esito = m => !m.votato || m.vic?.p == null || !m.vic.giudici.length && !m.vic.uguale ? '' : (m.vic.uguale ? 'La parola è arrivata intera!' : `Parola finale: ${VICINA[m.vic.p].toLowerCase()}.`) + (m.vic.da.length ? ` ${m.vic.p === 1 ? 'Un punto' : 'Due punti'} a ${nomi(m.vic.da)}.` : '');
function rivela() {
  const m = S.mostra, mio = m.di === S.tu, di = g(m.di), ult = m.voci.length - 1; if (sceltaPos !== S.pos) { sceltaPos = S.pos; scelta = []; scorri = true; }
  const puo = mio || ruolo === 'host', vota = m.voti && !m.premiato && mio, chiaro = m.voti && m.votato;
  const invito = vota ? (S.cfg.premi === 2 ? 'Premia un disegno e un titolo' : 'Premia il migliore') : m.voti && !m.premiato ? `${esc(di.nome)} sta scegliendo il migliore` : m.voti && !m.votato ? (mancano(m).length ? 'Mancano i voti di ' + nomi(mancano(m)) : 'Voti arrivati') : '';
  schermo('rivela' + m.q + '|' + S.pos + JSON.stringify([m.votato, m.premiato, m.vic, scelta, mancano(m)]), () => `${testa(mio ? 'Il tuo quaderno' : `Il quaderno di ${esc(di.nome)}`, `${m.q + 1} di ${m.tot}` + (invito ? '. ' + invito : ''))}<section class="corpo scorri"><ol class="catena">${m.voci.map((v, i) => voceHtml(v, i, { rivedi: i === ult && !m.voti, premio: m.premi.includes(i), nota: vota && i && v.da === m.di ? 'tuo, non si vota' : '', cls: (vota && m.ok.includes(i) ? 'votabile ' : vota ? 'spenta ' : '') + (scelta.includes(i) ? 'scelta' : ''), attr: vota && m.ok.includes(i) ? `data-fa="segna:${i}" role="button" tabindex="0" aria-pressed="${scelta.includes(i)}"` : '' })).join('')}</ol>${chiaro && !m.premi.length ? '<p class="tenue">Nessun premio per questo quaderno.</p>' : ''}${esito(m) ? `<p class="nota">${esito(m)}</p>` : ''}</section>
    ${puo || carta(m) ? `<footer>${carta(m)}${!puo ? '' : vota ? `<button class="si" data-fa="premia" ${scelta.length ? '' : 'disabled'}>${invito}</button>` : m.voti && !m.votato ? `<button data-fa="${mio ? 'avanti' : 'saltaVoto'}">${m.premiato ? 'Chiudi il voto senza aspettare' : 'Vai avanti senza premio'}</button>` : `<button class="si" data-fa="${mio ? 'avanti' : 'avantiHost'}">${m.altre ? 'Volta pagina' : !m.voti ? 'Al voto' : m.q + 1 < m.tot ? 'Prossimo quaderno' : 'I punti'}</button>`}</footer>` : ''}`, () => { if (!vota && (scorri || m.votato)) requestAnimationFrame(() => { const c = $('.corpo'); c?.scrollTo({ top: c.scrollHeight, behavior: 'smooth' }); }); scorri = false; });
}
FA.vicina = v => manda({ t: 'vicina', v: +v });
FA.avanti = () => manda({ t: 'avanti' }); FA.avantiHost = FA.saltaVoto = () => comanda({ t: 'avanti' });
FA.segna = v => { const i = +v, V = S.mostra.voci; scelta = scelta.includes(i) ? scelta.filter(x => x !== i) : S.cfg.premi === 2 ? [...scelta.filter(x => !!V[x].d !== !!V[i].d), i] : [i]; rivela(); };
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.votabile')) { e.preventDefault(); e.target.click(); } if (e.key === 'Escape') foglio(''); });
FA.premia = () => manda({ t: 'vota', i: scelta });

// ---- punti e album
const inOrdine = () => S.gioc.filter(x => !x.fuori || x.punti).sort((a, b) => b.punti - a.punti || a.nome.localeCompare(b.nome));
const posto = (v, x) => v.findIndex(y => y.punti === x.punti) + 1;
const pt = n => n === 1 ? '1 punto' : n + ' punti';
const tabella = v => `<ol class="tabella">${v.map(x => `<li class="${posto(v, x) === 1 && x.punti ? 'primo' : ''}"><b>${posto(v, x)}</b>${volto(x, S.fase === 'finale' && posto(v, x) === 1 && x.punti ? 'attack' : 'idle')}<span>${esc(x.nome)}</span><b>${x.punti}</b></li>`).join('')}</ol>`;
let pag = 0; const album = () => (S.album || []).flatMap((q, i) => q.map((x, k) => ({ ...x, giro: i + 1, k })));
function vincono(v) { const p = v.filter(x => posto(v, x) === 1 && x.punti); return !p.length ? 'Nessun vincitore' : p.length === 1 ? `Vince ${esc(p[0].nome)}!` : p.length > 3 ? `In ${p.length} a pari merito` : p.map(x => esc(x.nome)).join(', ').replace(/, ([^,]*)$/, ' e $1') + ' a pari merito'; }
function punti() {
  const v = inOrdine(), a = album(), fine = S.fase === 'finale', host = ruolo === 'host'; pag = Math.min(pag, Math.max(0, a.length - 1)); const q = a[pag];
  schermo('punti' + S.fase + '|' + JSON.stringify([v, a.length, pag]), () => `${testa(fine ? vincono(v) : 'I punti', fine ? 'Fine della partita' : `Dopo il giro ${S.giro} di ${S.giri}`)}<section class="corpo scorri pila">${tabella(v)}
    ${q ? `<h2>L’album</h2><div class="sfoglia"><button data-fa="pagina:-1" ${pag ? '' : 'disabled'}>Prima</button><p><b>${esc(g(q.di).nome)}</b><br>giro ${q.giro}, ${pag + 1} di ${a.length}</p><button data-fa="pagina:1" ${pag + 1 < a.length ? '' : 'disabled'}>Dopo</button></div><button data-fa="salvaPagina">Condividi o salva questo quaderno</button><p class="tenue">Tocca un disegno per ingrandirlo e condividerlo.</p><ol class="catena">${q.voci.map((x, i) => voceHtml(x, i, { premio: q.premi.includes(i) })).join('')}</ol>` : ''}</section>
    ${host ? `<footer>${fine ? '<button class="si" data-fa="daccapo">Un’altra partita</button>' : '<button class="no" data-fa="finisci">Finiamo qui</button><button class="si" data-fa="avvia">Giro successivo</button>'}</footer>` : ''}`);
}
FA.pagina = v => { pag += +v; punti(); }; FA.finisci = () => comanda({ t: 'finisci' }); FA.daccapo = () => { pag = 0; comanda({ t: 'daccapo' }); };
FA.salvaPagina = async () => {
  const q = album()[pag]; if (q.voci.some(v => v.d && !v.vuoto && !prendi(v.d))) return avvisa('Il quaderno sta ancora arrivando: riprova tra poco');
  await Promise.all(['700 62px "Grenze Gotisch"', 'italic 500 27px Alegreya', '800 46px Alegreya'].map(f => document.fonts.load(f))).catch(() => {});
  const n = q.voci.length, col = n > 4 ? 2 : 1, W = 540, M = 30, alt = v => v.d ? W + 50 : 150, c = document.createElement('canvas'), x = c.getContext('2d'); let pos_ = [], h = Array(col).fill(130);
  q.voci.forEach((v, i) => { const k = col === 1 ? 0 : i < Math.ceil(n / 2) ? 0 : 1; pos_.push([M + k * (W + M), h[k]]); h[k] += alt(v) + 16; });
  c.width = M + col * (W + M); c.height = Math.max(...h) + M; x.fillStyle = '#f7ecd2'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#a3271c'; x.textAlign = 'center'; x.font = '700 62px "Grenze Gotisch",Alegreya,serif'; x.fillText('Il quaderno di ' + g(q.di).nome, c.width / 2, 84, c.width - 2 * M);
  const b = TELA.nuova(); q.voci.forEach((v, i) => { const [X, Y] = pos_[i]; x.textAlign = 'left'; x.fillStyle = '#6a5240'; x.font = 'italic 500 27px Alegreya,serif'; x.fillText(i ? g(v.da).nome + (v.d ? ' ha disegnato' : ' ci ha visto') : 'La parola', X, Y + 28, W); if (q.premi.includes(i)) { x.textAlign = 'right'; x.fillStyle = '#a3271c'; x.fillText('★ premiato', X + W, Y + 28); } if (v.d) { TELA.dipingi(b, v.vuoto ? [] : prendi(v.d)); x.drawImage(b, X, Y + 42, W, W); x.strokeStyle = '#6b4a2b'; x.lineWidth = 3; x.strokeRect(X, Y + 42, W, W); } else { x.textAlign = 'center'; x.fillStyle = '#33241a'; x.font = '800 46px Alegreya,serif'; x.fillText(v.w || '(nessun titolo)', X + W / 2, Y + 96, W); } });
  condividi(c, 'quaderno-' + (pag + 1) + '.png');
};
// Sul telefono apre il menu «Condividi» (da lì si salva anche tra le foto), sul computer scarica il file.
async function condividi(c, nome) {
  const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], nome, { type: 'image/png' });
  try { if (/Android|iPhone|iPad/i.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; }
  const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = nome; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 9000);
}
// Un disegno ingrandito, con il titolo che si doveva disegnare.
function trova(k) { for (const q of [S.mostra, ...album()]) { const i = q?.voci.findIndex(v => v.d === k) ?? -1; if (i >= 0) { let w = ''; for (let j = i - 1; j >= 0 && !w; j--) w = q.voci[j].w || ''; return { w, da: g(q.voci[i].da).nome }; } } return null; }
document.addEventListener('click', e => { const c = e.target.closest?.('.catena .quadro .dis'); if (!c || tv || c.closest('[data-fa]')) return; const v = trova(c.dataset.d); if (!v) return; foglio(`<h2>${esc(v.w)}</h2><p class="tenue">Disegno di ${esc(v.da)}</p><div class="quadro">${dis(c.dataset.d, { lato: 800 })}</div><button class="si" data-fa="condividiUno:${esc(c.dataset.d)}">Condividi o salva</button><button class="no" data-fa="chiudiFoglio">Chiudi</button>`); riempi(); });
FA.condividiUno = async k => {
  const d = prendi(k), v = trova(k); if (!d || !v) return avvisa('Il disegno sta ancora arrivando'); await Promise.all(['800 40px Alegreya', 'italic 500 28px Alegreya'].map(f => document.fonts.load(f))).catch(() => {});
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 840; c.height = 950; x.fillStyle = '#f7ecd2'; x.fillRect(0, 0, 840, 950); x.drawImage(TELA.dipingi(TELA.nuova(), d), 20, 20); x.strokeStyle = '#6b4a2b'; x.lineWidth = 3; x.strokeRect(20, 20, 800, 800);
  x.textAlign = 'center'; x.fillStyle = '#33241a'; x.font = '800 40px Alegreya,serif'; x.fillText(v.w, 420, 872, 790); x.fillStyle = '#6a5240'; x.font = 'italic 500 28px Alegreya,serif'; x.fillText('disegno di ' + v.da, 420, 918, 790); condividi(c, 'disegno.png');
};

// ---- comandi di chi ospita, e menu degli altri
FA.comandi = () => { const f = S.fase, gioca = f === 'scegli' || f === 'gioca'; foglio(`<h2>Comandi</h2>${f !== 'attesa' ? `<div class="invito"><div id="qr2"></div><p>Chi arriva ora entra dal giro dopo.<br><b class="codice">${esc(tav.cod)}</b></p></div>` : ''}
  ${gioca ? '<button class="si" data-fa="chiudiPasso">Tempo scaduto: passiamo avanti</button>' : f === 'mostra' ? '<button class="si" data-fa="avantiF">Avanti</button>' : tv && f === 'attesa' ? '<button class="si" data-fa="avvia">Cominciamo</button>' : ''}
  ${tastoMusica()}${tv ? '<button data-fa="viaTv">Torna ai comandi del telefono</button>' : S.tu ? '' : '<button data-fa="soloSchermo">Questo telefono fa da tabellone</button>'}<button data-fa="aiutoTv">${ico('tv')}Mostra sulla TV</button>${S.tu && f === 'attesa' ? '<button data-fa="cambiaMio">Cambia il mio personaggio</button>' : ''}
  ${S.gioc.some(x => x.id !== S.tu && !x.fuori) ? `<h3>Togli un giocatore</h3><div class="togli">${S.gioc.filter(x => x.id !== S.tu && !x.fuori).map(x => `<button data-fa="togli:${x.id}">${esc(x.nome)}</button>`).join('')}</div>` : ''}
  <button class="pericolo" data-fa="chiudiPartita">Chiudi la partita</button><button class="no" data-fa="chiudiFoglio">Annulla</button>`); if (f !== 'attesa') T.qr(link()).then(q => { const e = $('#qr2'); if (e) e.innerHTML = q; }); };
FA.chiudiPasso = () => { foglio(''); comanda({ t: 'chiudi' }); }; FA.avantiF = () => { foglio(''); comanda({ t: 'avanti' }); };
FA.viaTv = () => { foglio(''); tv = false; chiaveOra = ''; document.exitFullscreen?.().catch(() => {}); novita(); };
const dueVolte = (b, t, f) => { if (b.dataset.sicuro) return f(); b.dataset.sicuro = 1; const o = b.textContent; b.textContent = t; setTimeout(() => { if (b.isConnected) { b.textContent = o; delete b.dataset.sicuro; } }, 3000); };
FA.togli = (id, b) => dueVolte(b, 'Tocca ancora', () => { comanda({ t: 'togli', id }); foglio(''); });
FA.chiudiPartita = (_, b) => dueVolte(b, 'Tocca ancora: finisce per tutti', () => { clearTimeout(salvaT); lascia(); clearTimeout(salvaT); scrivi('host', null); casa(); });
FA.menuOspite = () => foglio(`<h2>Menu</h2><p class="tenue">Partita ${esc(tav.cod)}</p>${tastoMusica()}${S.fase === 'attesa' && !tv ? '<button data-fa="cambiaMio">Cambia personaggio</button>' : ''}${tv ? '' : `<p>Se chiudi per sbaglio, riapri il gioco o inquadra di nuovo il QR: riprendi da dove eri.</p><button data-fa="mostraQr">Mostra il QR</button>`}<button class="pericolo" data-fa="esciSicuro">Esci dalla partita</button><button class="no" data-fa="chiudiFoglio">Annulla</button>`);
FA.mostraQr = async () => { foglio(`<h2>Entra nella partita</h2>${await T.qr(link())}<b class="codice">${esc(tav.cod)}</b><button class="no" data-fa="chiudiFoglio">Chiudi</button>`); };
FA.esciSicuro = (_, b) => dueVolte(b, 'Tocca ancora per uscire', () => FA.esci());

// ---- il tabellone per la TV
const tasto = () => ruolo === 'host' ? `<button class="tondo tasto-tv" data-fa="comandi" aria-label="Comandi">${ico('menu')}</button>` : `<button class="tondo tasto-tv" data-fa="menuOspite" aria-label="Menu">${ico('menu')}</button>`;
const folla = (v, f) => `<ul class="folla" style="--n:${Math.max(5, v.length)}">${v.map(x => `<li class="${x.qui ? '' : 'via'} ${x.fatto ? 'fatto' : ''}">${volto(x, f?.(x) || 'idle')}<span>${x.fatto ? ico('ok') : ''}<em>${esc(x.nome)}</em></span></li>`).join('')}</ul>`;
let giraT; function disegnaTv() {
  const f = S.fase; if (f !== 'finale') { clearInterval(giraT); giraT = 0; }
  if (f === 'attesa') { const qui = S.gioc.filter(x => x.qui).length; return schermo('tv-attesa|' + JSON.stringify([S.gioc, S.cfg, tav.stato]), () => `<section class="piazza">${tasto()}<div class="ingresso"><div class="insegna"><h1>Scarabocchi</h1><p>di Aldervane</p></div><div class="pagina invito"><div id="qr"></div><div><h2>Entrate!</h2><p>Inquadrate il QR con il telefono.</p><b class="codice">${esc(tav.cod)}</b><p class="tenue">${qui < G.MIN ? `Servono almeno ${G.MIN} giocatori.` : riassunto(S.cfg, qui)}</p>${ruolo === 'host' && tv ? `<button class="si" data-fa="avvia" ${qui < G.MIN ? 'disabled' : ''}>Cominciamo</button>` : ''}</div></div></div>${folla(S.gioc)}</section>`, () => T.qr(link()).then(q => { const e = $('#qr'); if (e) e.innerHTML = q; })); }
  if (f === 'scegli' || f === 'gioca') { const v = S.gioc.filter(x => x.gioca); return schermo('tv-gioca|' + JSON.stringify([S.pos, v]), () => `<section class="piazza">${tasto()}<div class="annuncio pagina"><h1>${f === 'scegli' ? 'Scegliete la parola!' : S.passo % 2 ? 'Indovinate!' : 'Disegnate!'}</h1><p>${quando()}</p>${tempo()}</div>${folla(v)}</section>`); }
  if (f === 'mostra') {
    const m = S.mostra, di = g(m.di), u = m.voci.length - 1, v = m.voci[u];
    return schermo('tv-mostra' + m.q + '|' + S.pos + JSON.stringify([m.votato, m.premiato, m.vic]), () => `<section class="piazza rivela">${tasto()}<header class="striscia">${volto(di)}<div><h1>Il quaderno di ${esc(di.nome)}</h1><p>${m.voti ? m.votato ? m.premi.length ? 'Premiato: ' + [...new Set(m.premi.map(i => esc(g(m.voci[i].da).nome)))].join(' e ') + '. ' + esito(m) : esito(m) || 'Nessun premio' : (m.premiato ? 'Premio assegnato' : `${esc(di.nome)} sceglie il migliore`) + (m.vic.giudici.length ? `. Dal telefono: quanto è vicina «${esc(m.vic.fine)}» a «${esc(m.voci[0].w)}»? Voti ${m.vic.hanno.length} di ${m.vic.giudici.length}` : '') : `Quaderno ${m.q + 1} di ${m.tot}`}</p></div></header>
      ${m.voti ? `<ol class="griglia" style="--n:${m.voci.length}">${m.voci.map((x, i) => voceHtml(x, i, { premio: m.premi.includes(i), cls: m.votato && m.premi.length ? m.premi.includes(i) ? 'scelta' : 'spenta' : '', lato: 480 })).join('')}</ol>` : `<div class="scena"><ol class="prima">${m.voci.slice(Math.max(0, u - 3), u).map((x, j) => voceHtml(x, Math.max(0, u - 3) + j, { lato: 300 })).join('')}</ol><ol class="ora">${voceHtml(v, u, { rivedi: true })}</ol></div>`}</section>`);
  }
  const v = inOrdine(), a = album(), fine = f === 'finale'; if (fine && !giraT && a.length) giraT = setInterval(() => { pag = (pag + 1) % a.length; if (tv && S?.fase === 'finale') disegnaTv(); }, 12000);
  const q = fine ? a[pag % a.length] : null;
  schermo('tv-punti|' + JSON.stringify([f, v, q && pag]), () => `<section class="piazza conti">${tasto()}<div class="pagina"><h1>${fine ? vincono(v) : 'I punti'}</h1><p>${fine ? 'Fine della partita' : `Dopo il giro ${S.giro} di ${S.giri}`}</p>${tabella(v)}${ruolo === 'host' ? fine ? '<button class="si" data-fa="daccapo">Un’altra partita</button>' : '<button class="si" data-fa="avvia">Giro successivo</button>' : ''}</div>${q ? `<div class="mostra-album"><h2>${esc(g(q.di).nome)}, giro ${q.giro}</h2><ol class="griglia" style="--n:${q.voci.length}">${q.voci.map((x, i) => voceHtml(x, i, { premio: q.premi.includes(i), lato: 360 })).join('')}</ol></div>` : ''}</section>`);
}

// ---- partenza: un QR porta a #t=CODICE, la TV a #tv=CODICE
function parti() {
  const m = /^#(t|tv)=([A-Za-z]{6})$/.exec(location.hash); if (m) { history.replaceState(null, '', location.pathname); const c = m[2].toUpperCase(); return m[1] === 'tv' ? entra(c, 'tv') : arrivo(c); }
  const o = leggi('ospite'), h = leggi('host'); if (h?.P?.gioc && h.P.fase !== 'finale') return FA.riprendi(); if (o?.entrato && o.io !== 'tv') return FA.rientra(); if (o?.io === 'tv') return entra(o.cod, 'tv'); casa();
}
addEventListener('hashchange', () => { if (/^#tv?=/.test(location.hash)) parti(); });
parti();
if ('serviceWorker' in navigator && location.hostname.endsWith('github.io')) navigator.serviceWorker.register('sw.js').catch(() => {});
