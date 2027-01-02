// Schermate. La partita sta sul server (tavolo.js ci parla); ogni telefono disegna la vista S che riceve.
'use strict';
const $ = s => document.querySelector(s), G = GIOCO, A = AVATAR, T = TAVOLO;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const leggi = k => { try { return JSON.parse(localStorage.getItem('scara-' + k)); } catch (e) { return null; } };
const scrivi = (k, v) => { try { v == null ? localStorage.removeItem('scara-' + k) : localStorage.setItem('scara-' + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const aCaso = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, '0')).join('');
const ICO = { penna: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>', gomma: '<path d="M4 15l9-10 7 6-8 9H8zM9 10l7 6"/>', secchio: '<path d="M4 12l8-8 8 8-8 8zM4 12h16M12 4V2"/><path d="M21 15c1.500 2 1.500 4 0 4s-1.500-2 0-4z"/>', annulla: '<path d="M9 5L4 10l5 5M5 10h9a5 5 0 010 10h-3"/>', rifai: '<path d="M15 5l5 5-5 5M19 10h-9a5 5 0 000 10h3"/>', cestino: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>', dado: '<path d="M4 4h16v16H4zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>', link: '<path d="M10 14l4-4M8 11l-3 3a3.500 3.500 0 005 5l3-3M16 13l3-3a3.500 3.500 0 00-5-5l-3 3"/>', pipetta: '<path d="M4 20l1-4 8-8 3 3-8 8zM12 7l5 5M14.500 9.500l3-3a2.100 2.100 0 00-3-3l-3 3"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', ok: '<path d="M5 13l4 4L19 7"/>', stella: '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.600l6.300-.8z"/>', nota: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', colori: '<path d="M12 3a9 9 0 100 18c2 0 2-1.500 1.300-2.600C12.500 17 13.500 15.500 15 15.500h2.500A3.500 3.500 0 0021 12c0-5-4-9-9-9zM7.500 12h.01M9.500 7.800h.01M14.500 7.800h.01"/>', pausa: '<path d="M8 5v14M16 5v14"/>', via: '<path d="M7 4l12 8-12 8z"/>', corri: '<path d="M5 4h14M5 20h14M7 4c0 5 10 11 10 16M17 4c0 5-10 11-10 16"/>', tv: '<path d="M3 5h18v12H3zM8 21h8"/>' };
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
let ruolo = null, S = null, tav = null, io = null, tv = false, limite = null, inviato = null, entrato = false, chiesto = 0, veglia = null;
const mioProfilo = () => leggi('io') || { nome: '', a: A.nuovo() };
const link = () => location.origin + location.pathname + '#t=' + tav.cod;

let avvisoT; function avvisa(t) { const a = $('#avviso'); a.textContent = t; a.hidden = false; clearTimeout(avvisoT); avvisoT = setTimeout(() => { a.hidden = true; }, 3600); }
// Le azioni si scrivono nei bottoni: data-fa="nome:valore".
const FA = {};
document.addEventListener('click', e => { const b = e.target.closest('[data-fa]'); if (!b || b.disabled) return; const [n, ...v] = b.dataset.fa.split(':'); tocco = { n, v: v.join(':') }; FA[n]?.(v.join(':'), b); });
// Quale foglio è aperto e da quale menu ci si è arrivati: «indietro» torna lì.
let tocco = null, aperto = null; const PADRI = ['comandi', 'menuOspite'];
const apreFoglio = html => { aperto = !html ? null : tocco && tocco.n !== aperto?.n ? { ...tocco, da: aperto && PADRI.includes(aperto.n) ? aperto : aperto?.da } : aperto; if (aperto && PADRI.includes(aperto.n)) aperto.da = null; tocco = null; };
// Ridisegna solo se la schermata è davvero cambiata: così non si perde quello che si sta scrivendo.
let chiaveOra = ''; function schermo(chiave, html, dopo) { if (chiave === chiaveOra) return false; const app = $('#app'), su = chiave.split('|')[0] === chiaveOra.split('|')[0] ? app.querySelector('.scorri')?.scrollTop : 0; chiaveOra = chiave; app.className = tv ? 'tv' : ''; app.innerHTML = html(); if (su) { const s = app.querySelector('.scorri'); if (s) s.scrollTop = su; } dopo?.(); riempi(); riprendiConferma(); return true; }
// La conferma a due tocchi resta valida anche se fra un tocco e l'altro la schermata si ridisegna, ma ciò che salta un passaggio vale solo per quello in corso.
let sicuro = null; const chiaveDi = b => b.dataset.fa + (['vaiSenza', 'saltaVoto'].includes(b.dataset.fa) ? S.pos : '');
const dueVolte = (b, t, f) => {
  const k = chiaveDi(b); if (sicuro?.k === k) { sicuro = null; return f(); }
  const o = b.textContent, io = sicuro = { k, t, fa: b.dataset.fa }; b.textContent = t; setTimeout(() => { if (sicuro === io) sicuro = null; const c = document.querySelector(`[data-fa="${io.fa}"]`); if (c?.textContent === t) c.textContent = c.dataset.prima || o; }, 3000);
};
function riprendiConferma() { const b = sicuro && document.querySelector(`[data-fa="${sicuro.fa}"]`); if (b && chiaveDi(b) === sicuro.k && b.textContent !== sicuro.t) { b.dataset.prima = b.textContent; b.textContent = sicuro.t; } }
// Il tasto «indietro»: chiude il foglio aperto, o torna alla schermata prima. In partita non c'è un prima: chiede se uscire.
const dietro = () => !$('#foglio').hidden || !!tav || /^(pers|codice)/.test(chiaveOra);
function torna() {
  if (!$('#foglio').hidden) { const p = aperto?.da; if (!p) return foglio(''); aperto = null; tocco = { n: p.n, v: p.v }; return FA[p.n](p.v); }
  const via = $('.pers [data-p=via]'); if (via) return via.click();
  if (!tav) return casa(); if (!S || !tv && !S.tu && ruolo === 'ospite') return FA.esci(); FA.esciSicuro();
}
INDIETRO({ dietro, torna, intero: () => tv, salta: () => /^#tv?=/.test(location.hash) });
// Se si chiude la pagina a metà partita, chiede il browser.
addEventListener('beforeunload', e => { if (S?.tu && !tv && !['attesa', 'finale'].includes(S.fase)) e.preventDefault(); });
function foglio(html) { apreFoglio(html); const f = $('#foglio'); f.innerHTML = html ? `<div class="velo" data-fa="chiudiFoglio"></div><div class="lenzuolo scorri" role="dialog" aria-modal="true">${html}</div>` : ''; f.hidden = !html; }
FA.chiudiFoglio = () => foglio('');

// ---- disegni: arrivano uno per uno, si tengono da parte e si dipingono dove servono
const cassetto = new Map(); let banco;
const prendi = k => cassetto.get(k);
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
const salva = () => { if (tav) scrivi('tavolo', { cod: tav.cod, io, tv, coda: tav.coda, entrato }); };
// o: tv, entrato, coda, crea (per aprire una partita nuova)
function entra(cod, k, o = {}) {
  lascia(); ruolo = 'ospite'; tv = !!o.tv; io = k; entrato = !!o.entrato;
  tav = T.entra(cod, k, o, { stato: ricevi, bozza: inSospeso, grido(n, d) { if (n === 'facce') lanciano(d); if (n === 'gesto' && d?.da !== S?.tu) gesto(d?.da, d?.n); }, disegno(n, d) { cassetto.set(n, G.pulisciDisegno(d)); riempi(); }, rifiuto() { inviato = null; }, cambia: disegna, salva,
    fine(p) { const c = tav.cod, era = S || o.entrato; scrivi('tavolo', null); lascia(); casa(p ? 'In questo momento ci sono troppe partite aperte: riprova più tardi.' : era ? 'La partita è stata chiusa.' : `Non trovo la partita ${c}: controlla il codice.`); } });
  salva(); disegna();
}
const apri = (o = {}) => entra(T.nuovoCodice(), aCaso(), { ...o, entrato: !!o.profilo, crea: { cfg: leggi('cfg'), profilo: o.profilo } });
function lascia() { tav?.chiudi(); tav = null; creo = false; brano?.pause(); ruolo = S = null; tv = false; inviato = limite = null; chiesto = 0; cassetto.clear(); riempi.chiesti.clear(); foglio(''); chiaveOra = ''; veglia?.release?.().catch(() => {}); veglia = null; }
const manda = a => tav.mossa({ ...a, pos: S?.pos, x: aCaso() }), comanda = c => tav.mossa({ c, pos: S?.pos, x: aCaso() });
function ricevi(s) {
  const prima = S; S = s; ruolo = s.capo ? 'host' : tv ? 'tv' : 'ospite'; // «host» è chi ha i comandi: può passare di mano
  limite = s.resta == null ? null : Date.now() + s.resta; voltaFino = s.mostra?.volta == null ? null : Date.now() + s.mostra.volta; if (s.mostra?.voti && !s.mostra.votato) limite = voltaFino; if (inviato && (inviato.pos !== s.pos || !s.compito || Date.now() - inviato.t > 5000 && !tav.coda.length)) inviato = null;
  if (s.tu) { entrato = true; creo = false; }
  if (prima && prima.pos !== s.pos) { if (tv) campana(s.fase === 'mostra' ? 1.5 : 1); if (s.compito && !tv) navigator.vibrate?.(90); if (!$('#foglio [data-resta]')) foglio(''); }
  if (tv && prima?.mostra && !prima.mostra.votato && s.mostra?.votato && prima.pos === s.pos) campana(1.5);
  if (s.fretta && s.fretta.n !== prima?.fretta?.n && s.fretta.fa < 6000) fretta();
  musica(); if (!veglia && s.fase !== 'finale') sveglia(); disegna();
}
async function sveglia() { if (!navigator.wakeLock || document.visibilityState !== 'visible') return; try { veglia = await navigator.wakeLock.request('screen'); veglia.addEventListener('release', () => { veglia = null; }); } catch (e) { /* batteria scarica o permesso negato */ } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && ruolo) { if (!veglia) sveglia(); } });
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
const tastoLink = () => `<button data-fa="invita">${ico('link')}Manda il link per entrare o rientrare</button>`;
const tastoMusica = () => `<button data-fa="musica">${ico('nota')}Musica su questo schermo: ${suona() ? 'accesa' : 'spenta'}</button>`;
FA.musica = (_, b) => { scrivi('musica', !suona()); musica(); b.outerHTML = tastoMusica(); };

// ---- il tempo
const resta = () => Math.max(0, Math.ceil((limite - Date.now()) / 1000)), conta = (s = resta()) => s > 99 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : String(s);
setInterval(() => {
  if (!S || limite == null) return; const s = resta();
  for (const e of document.querySelectorAll('.tempo')) { const t = conta(s); if (e.textContent !== t) e.textContent = t; e.classList.toggle('poco', s <= 10); }
  if (!s && S.compito && !inviato && !tv) consegna(true);
  if (!s && scelta.length && !tv && S.mostra?.voti && !S.mostra.premiato && S.mostra.di === S.tu && sceltaPos === S.pos) { FA.premia(); scelta = []; } // scelto ma non confermato: vale
}, 200);
setInterval(() => riempi(true), 3000);

// ---- pezzi comuni
const g = id => S.gioc.find(x => x.id === id) || { nome: 'qualcuno', av: '' };
const volto = (x, anim, cls) => A.html(x.av, anim, cls, (+x.id?.slice(1) || 0) * 137);
const tempo = () => limite == null ? '' : `<b class="tempo" role="timer">${conta()}</b>`;
const testa = (t, sotto) => `<header class="testa"><div><h1>${t}</h1>${sotto ? `<p>${sotto}</p>` : ''}</div>${tempo()}${ruolo === 'host' ? `<button class="tondo" data-fa="comandi" aria-label="Comandi di chi ospita">${ico('menu')}</button>` : ruolo === 'ospite' ? `<button class="tondo" data-fa="menuOspite" aria-label="Menu">${ico('menu')}</button>` : ''}</header>`;
const quando = () => `Giro ${S.giro} di ${S.giri}` + (S.fase === 'gioca' ? `, passaggio ${S.passo + 1} di ${S.nPassi}` : '');
const fila = (v, f) => `<ul class="fila" style="--n:${Math.max(4, v.length)}">${v.map(x => `<li data-id="${x.id}" ${x.id === S.tu ? 'data-fa="saluta" role="button" tabindex="0" aria-label="Muovi il tuo personaggio"' : ''} class="${x.qui ? '' : 'via'} ${x.fatto ? 'fatto' : ''}">${f ? f(x) : volto(x)}<span>${x.fatto ? ico('ok') : ''}${esc(x.nome)}</span></li>`).join('')}</ul>`;
const scritta = v => v.w !== undefined ? `<p class="titolo ${v.w ? v.w.length > 34 ? 'lungo' : '' : 'bianco'}">${esc(v.w || 'nessun titolo')}</p>` : '';

// La spiegazione per chi non ci ha mai giocato: la vede anche chi entra dal QR.
const spiega = c => `<ol class="passi"><li>${ico('ok')}<span><b>Scegli</b> una parola: finisce sul tuo quaderno.</span></li><li>${ico('penna')}<span>I quaderni girano. Se ti arriva un titolo lo <b>disegni</b>, se ti arriva un disegno <b>scrivi</b> cosa ci vedi.</span></li><li>${ico('stella')}<span>Alla fine si sfogliano tutti insieme e si scopre com’è cambiata ogni parola.</span></li></ol>${c ? `<p class="tenue">Punti: ${c.premi === 2 ? 'uno al disegno e uno al titolo migliori di ogni quaderno, scelti' : 'uno al migliore di ogni quaderno, scelto'} da chi ha messo la parola.${c.arriva ? ' Se la parola finale è rimasta vicina alla prima, fino a due a chi ha fatto l’ultimo disegno e a chi ha scritto l’ultimo titolo.' : ''}${c.gran ? ' A fine partita tutti votano il disegno migliore: vale due punti.' : ''}</p>` : ''}`;

// ---- casa e personaggio
function casa(msg) {
  tv = false; const o = leggi('tavolo'); history.replaceState(history.state, '', location.pathname);
  schermo('casa|' + Math.random(), () => `<section class="casa"><div class="insegna"><h1>Scarabocchi</h1><p>di Aldervane</p></div><div class="pagina pila">
    ${msg ? `<p class="nota">${esc(msg)}</p>` : '<p>Disegna una parola e passa il quaderno. Chi lo riceve prova a indovinare, chi viene dopo disegna quello che ha letto.</p>'}
    ${o ? '<button class="si" data-fa="rientra">Rientra nella partita</button>' : ''}
    <button class="${o ? '' : 'si'}" data-fa="nuova">Apri una partita</button><button data-fa="codice">Entra con un codice</button><button class="no" data-fa="schermoTv">${ico('tv')}Questo è lo schermo della TV</button></div></section>`);
}
FA.casa = () => casa();
FA.rientra = () => { const o = leggi('tavolo'); entra(o.cod, o.io, o); };
FA.nuova = () => personaggio('Apri la partita', () => apri({ profilo: pronto() }));
FA.codice = () => chiediCodice('Entra nella partita', c => arrivo(c));
FA.schermoTv = () => chiediCodice('Il tabellone', c => { entra(c, aCaso(), { tv: true }); campana(1); }, `<p>Scrivi il codice che vedi sul telefono di chi ospita. Qui compariranno disegni, tempi e punti.</p>`, `<p class="o">oppure</p><button data-fa="tvOspita">Apri qui una partita nuova</button><p class="tenue">Giocano tutti dal telefono, questo schermo fa da tabellone e dà il via.</p>`);
FA.tvOspita = () => apri({ tv: true });
function chiediCodice(t, si, sopra = '<p>Sono le sei lettere sotto il QR.</p>', sotto = '') {
  schermo('codice', () => `<section class="casa"><form class="pagina pila"><h1>${t}</h1>${sopra}<input class="cod" name="c" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Codice di sei lettere"><button class="si">Collegati</button>${sotto}<button type="button" class="no" data-fa="casa">Indietro</button></form></section>`, () => {
    const f = $('form'); f.c.focus(); f.onsubmit = e => { e.preventDefault(); const c = f.c.value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== 6) return avvisa('Il codice è di sei lettere'); si(c); }; });
}
// Dal link: se questo telefono era già in partita si riprende subito, altrimenti si guarda chi c'è e si decide sulla soglia.
function arrivo(cod) { const o = leggi('tavolo'), mia = o?.cod === cod && !o.tv; entra(cod, mia ? o.io : aCaso(), mia ? o : {}); }
let creo = false; // si sta facendo il personaggio: la partita che va avanti non deve ridisegnare lo schermo
function bussa() { creo = false; entrato = false; chiesto = Date.now(); tav.mossa({ t: 'profilo', ...pronto(), x: aCaso() }); setTimeout(disegna, 3000); disegna(); }
function soglia() {
  const io_ = mioProfilo(), nome = io_.nome, v = S.gioc.filter(x => !x.qui), dentro = S.gioc.filter(x => x.qui), ioEro = v.find(x => x.nome.toLowerCase() === nome.toLowerCase()); if (!nome && !v.length && S.fase === 'attesa') return FA.sonoNuovo();
  const torna = x => `<button class="chisei ${x === ioEro ? 'si' : ''}" data-fa="sono:${x.id}">${volto(x)}<span>${x === ioEro ? 'Rientra come ' : ''}${esc(x.nome)}${x.punti ? ', ' + pt(x.punti) : ''}</span></button>`, altri = v.filter(x => x !== ioEro);
  schermo('soglia' + JSON.stringify([v, dentro.map(x => x.nome), S.fase === 'attesa']), () => `<section class="casa"><div class="pagina pila"><h1>${ioEro ? 'Eri già qui!' : 'Entra nella partita'}</h1><p>${dentro.length ? `Ci sono ${nomi(dentro.map(x => x.id))}. ` : ''}${S.fase === 'attesa' ? '' : S.giro < S.giri ? 'La partita è già cominciata: chi è nuovo gioca dal prossimo giro.' : 'La partita è già all’ultimo giro: chi è nuovo gioca dalla prossima.'}</p>
    ${ioEro ? torna(ioEro) : nome ? `<button class="chisei si" data-fa="bussa">${volto({ id: 'g0', av: A.codice(io_.a) })}<span>Entra come ${esc(nome)}</span></button>` : ''}
    ${altri.length ? `<h3>${ioEro ? 'Oppure eri' : 'Eri già in gioco? Tocca il tuo nome'}</h3>${altri.map(torna).join('')}` : ''}${v.length || S.fase === 'attesa' ? '' : '<p class="tenue">Ti eri appena scollegato? Fra qualche secondo qui compare il tuo nome.</p>'}<button class="${nome || v.length ? '' : 'si'}" data-fa="sonoNuovo">${nome ? 'Entra con un altro personaggio' : v.length ? 'No, sono nuovo' : 'Entra'}</button><button class="no" data-fa="esci">Lascia perdere</button></div></section>`);
}
FA.bussa = () => bussa(); FA.sonoNuovo = () => { const solo = !mioProfilo().nome && S.fase === 'attesa' && !S.gioc.some(x => !x.qui); creo = true; personaggio('Entra nella partita', bussa, () => { creo = false; if (solo) return FA.esci(); chiaveOra = ''; disegna(); }); };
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
let disegnaFermo = false;

// ---- cosa si vede adesso
function disegna() {
  if (creo) return void (S && stacco()); if (!ruolo || disegnaFermo && S?.fase === 'attesa') return; disegnaFermo = false;
  if (!S) return schermo('cerco' + tav?.stato, () => `<section class="casa"><div class="pagina pila"><h1>Mi collego…</h1><p>${tav?.stato === 'fuori' ? 'Non riesco a raggiungere il gioco: controlla la connessione, intanto continuo a provare.' : 'Un attimo solo.'}</p><button data-fa="esci">Lascia perdere</button></div></section>`);
  stacco(); if (tv) return disegnaTv();
  if (ruolo === 'ospite' && !S.tu && !entrato && !chiesto) return soglia();
  if (ruolo === 'ospite' && !S.tu) return schermo('fuori' + entrato + (Date.now() - chiesto > 2800), () => `<section class="casa"><div class="pagina pila"><h1>${entrato ? 'Sei fuori dalla partita' : 'Busso alla porta…'}</h1>${entrato || Date.now() - chiesto > 2800 ? `<p>${entrato ? 'Puoi rientrare dal prossimo giro.' : `La partita è piena: il massimo è ${G.MAX} giocatori.`}</p><button class="si" data-fa="ribussa">Chiedi di entrare</button><button data-fa="esci">Esci</button>` : ''}</div></section>`);
  ({ attesa: sala, scegli: lavoro, gioca: lavoro, mostra: rivela, gran, classifica: punti, finale: punti })[S.fase]?.();
}
function stacco() { let b = $('#stacco'); const giu = tav.stato === 'fuori' && S; if (giu && !b) { b = document.createElement('div'); b.id = 'stacco'; b.textContent = 'Collegamento perso, riprovo…'; document.body.append(b); } else if (!giu) b?.remove(); vacante(); }
// Chi aveva i comandi se n'è andato: chiunque può prenderli.
const perso = () => `${S.capoNome ? esc(S.capoNome) + ' aveva i comandi e si è scollegato.' : 'Chi aveva i comandi si è scollegato.'}`;
function vacante() { let b = $('#vacante'); const c = S && S.capoVia && !tv && S.tu && !['scegli', 'gioca'].includes(S.fase) && tav.stato === 'aperto'; if (c && !b) { b = document.createElement('div'); b.id = 'vacante'; b.innerHTML = `<span>${perso()}</span><button class="si" data-fa="capo">Li prendo io</button>`; document.body.append(b); } else if (!c) b?.remove(); }
FA.capo = () => { foglio(''); manda({ t: 'capo' }); };
FA.sono = id => manda({ t: 'sono', id }); FA.ribussa = () => bussa();
FA.esci = () => { tav.esci({ t: 'esco', x: aCaso() }); lascia(); scrivi('tavolo', null); casa(); };

const num = (v, zero) => v || zero;
const SCRITTE = { giri: ['Giri', v => v], guess: ['Quante volte si indovina', v => num(v, 'Automatico')], tDisegno: ['Tempo per disegnare', v => v ? v + ' secondi' : 'Senza limite'], tTitolo: ['Tempo per indovinare', v => v ? v + ' secondi' : 'Senza limite'], tVoto: ['Tempo per votare', v => v ? v + ' secondi' : 'Senza limite'], premi: ['Il proprietario premia', v => v === 1 ? 'Il migliore in assoluto' : 'Un disegno e un titolo'] };
function riassunto(c, n) { const p = G.passi(c, Math.max(G.MIN, n)), ind = p >> 1; return `Ogni quaderno fa ${p} passaggi: ${Math.ceil(p / 2)} ${p < 3 ? 'disegno' : 'disegni'} e ${ind} ${ind === 1 ? 'titolo' : 'titoli'}. Circa ${G.durata(c, n)} minuti in tutto.` + (p > n && n > 3 ? ' Qualcuno rivedrà lo stesso quaderno.' : '') + (n <= 3 && (c.guess > 1) ? ' In tre si indovina una volta sola.' : ''); }
function sala() {
  const v = S.gioc, c = S.cfg, host = ruolo === 'host', qui = v.filter(x => x.qui).length, io_ = v.find(x => x.id === S.tu);
  schermo('sala|' + JSON.stringify([v, c, S.tu, host]), () => `${testa(host ? 'Chi gioca?' : 'Ci siamo quasi', host ? '' : `Si comincia quando ${S.capoNome ? esc(S.capoNome) : 'chi ospita'} dà il via`)}<section class="corpo scorri pila">
    ${host ? `<div class="invito"><div id="qr"></div><div><p>Inquadrate il QR con il telefono, oppure scrivete il codice</p><b class="codice">${esc(tav.cod)}</b><button data-fa="invita">Manda il link</button></div></div>` : ''}
    ${v.length ? fila(v) : '<p class="tenue">Ancora nessuno.</p>'}
    ${io_ ? '<button data-fa="cambiaMio">Cambia il mio personaggio</button>' : host ? '<button data-fa="giocoIo">Gioco anch’io da questo telefono</button>' : ''}${host ? '' : tastoLink()}
    ${host ? `<button data-fa="aiutoTv">${ico('tv')}Mostra la partita sulla TV</button><div class="pagina regole"><h2>Regole</h2>${Object.keys(SCRITTE).map(k => `<label>${SCRITTE[k][0]}<select data-c="${k}">${G.SCELTE[k].map(o => `<option value="${o}" ${o === c[k] ? 'selected' : ''}>${SCRITTE[k][1](o)}</option>`).join('')}</select></label>`).join('')}
      ${c.guess ? `<label class="riga"><input type="checkbox" data-c="chiudi" ${c.chiudi ? 'checked' : ''}>Un disegno in più alla fine</label>` : '<p class="tenue">Automatico: il quaderno passa da tutti e finisce con un titolo. Se siete dispari, chi sceglie la parola la fa disegnare al vicino.</p>'}<label class="riga"><input type="checkbox" data-c="arriva" ${c.arriva ? 'checked' : ''}>Punti se la parola finale è vicina alla prima</label><label class="riga"><input type="checkbox" data-c="sfoglia" ${c.sfoglia ? 'checked' : ''}>Alla fine le pagine si voltano da sole</label><label class="riga"><input type="checkbox" data-c="gran" ${c.gran ? 'checked' : ''}>A fine partita tutti votano il disegno migliore</label><fieldset><legend>Parole</legend>${Object.keys(PAROLE).map(m => `<label class="riga"><input type="checkbox" data-m="${esc(m)}" ${c.mazzi.includes(m) ? 'checked' : ''}>${esc(m)}</label>`).join('')}</fieldset></div>` : ''}
    <p class="tenue">${riassunto(c, qui)}</p>${host ? '' : `<div class="pagina pila"><h2>Come si gioca</h2>${spiega(c)}</div>`}</section>${host ? `<footer><button class="si" data-fa="avvia" ${qui < G.MIN ? 'disabled' : ''}>${qui < G.MIN ? `Servono almeno ${G.MIN} giocatori` : 'Cominciamo'}</button></footer>` : ''}`, () => { if (host) { T.qr(link()).then(q => { const e = $('#qr'); if (e) e.innerHTML = q; }); } });
}
document.addEventListener('change', e => { const d = e.target.dataset; if (!d.c && !d.m) return; const cfg = d.c ? { [d.c]: e.target.type === 'checkbox' ? e.target.checked : +e.target.value } : { mazzi: [...document.querySelectorAll('[data-m]:checked')].map(x => x.dataset.m) }; if (cfg.mazzi && !cfg.mazzi.length) { e.target.checked = true; return avvisa('Serve almeno un gruppo di parole'); } comanda({ t: 'cfg', cfg }); scrivi('cfg', { ...leggi('cfg'), ...S.cfg, ...cfg }); S.cfg = { ...S.cfg, ...cfg }; disegna(); });
FA.avvia = () => { if (S.gioc.filter(x => x.qui).length >= G.MIN) comanda({ t: 'avvia' }); else avvisa(`Servono almeno ${G.MIN} giocatori collegati`); };
FA.giocoIo = () => { foglio(''); tv = false; chiaveOra = ''; salva(); if (mioProfilo().nome) manda({ t: 'profilo', ...pronto() }); else FA.cambiaMio(); };
FA.invita = async () => { const url = link(); try { if (navigator.share) return await navigator.share({ title: 'Scarabocchi di Aldervane', text: `Partita ${tav.cod}: tocca il link per entrare, o per rientrare se eri già in gioco.`, url }); await navigator.clipboard.writeText(url); avvisa('Link copiato'); } catch (e) { if (e.name !== 'AbortError') avvisa(url); } };
FA.aiutoTv = () => foglio(`<h2>In grande per tutti</h2><h3>La TV ha un browser</h3><p>Aprilo, vai su <b class="url">${esc(location.host + location.pathname)}</b>, scegli «Questo è lo schermo della TV» e scrivi <b>${esc(tav.cod)}</b>. Così puoi giocare anche da questo telefono.</p>
  <h3>Hai un Chromecast o una TV che duplica lo schermo</h3><p>Trasmetti lo schermo del telefono dalle impostazioni rapide (su iPhone «Duplica schermo»), poi tocca qui sotto. Gli altri vedono tutto quello che vedi tu, quindi questo telefono non gioca.</p><button class="si" data-fa="soloSchermo">Questo telefono fa da tabellone</button>
  ${'PresentationRequest' in window && !/Android/i.test(navigator.userAgent) ? '<h3>Da questo computer</h3><button data-fa="trasmetti">Trasmetti il tabellone</button>' : ''}<button class="no" data-fa="chiudiFoglio">Chiudi</button>`);
FA.soloSchermo = () => { foglio(''); tv = true; chiaveOra = ''; if (S.tu) comanda({ t: 'togli', id: S.tu }); salva(); disegna(); document.documentElement.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); };
FA.trasmetti = async () => { try { await new PresentationRequest([location.origin + location.pathname + '#tv=' + tav.cod]).start(); foglio(''); } catch (e) { avvisa('Non ho trovato schermi a cui trasmettere'); } };

// ---- il turno: scegliere, disegnare, indovinare
let tela = null, modo = {};
const bozza = () => { const b = leggi('bozza'); return b && b.k === io + S.pos ? b.v : null; };
let bozzaT; const salvaBozza = v => { const k = io + S.pos; clearTimeout(bozzaT); bozzaT = setTimeout(() => scrivi('bozza', { k, v: typeof v === 'string' ? v : [...v] }), 400); };
const va = () => S.va && S.va !== S.tu ? esc(g(S.va).nome) : '';
function lavoro() {
  const c = S.compito; if (!c || inviato) return aspetta();
  const sotto = quando();
  if (c.t === 'scegli') return schermo('scegli' + S.pos, () => `${testa('Scegli la parola', sotto)}<section class="corpo scorri pila"><p>${S.salta ? 'La disegnerà chi viene dopo di te, poi il quaderno gira.' : 'La disegni tu per primo, poi il quaderno parte.'}</p>${c.opz.map((w, i) => `<button class="parola" data-fa="scegli:${i}">${esc(w)}</button>`).join('')}<form class="pagina pila" id="mia"><label>Oppure una tua<input name="w" maxlength="40" autocomplete="off"></label><button>Uso questa</button></form></section>`, () => { $('#mia').onsubmit = e => { e.preventDefault(); const w = G.testo(e.target.w.value, 40); if (w) spedisci({ t: 'titolo', v: w }); }; });
  if (c.t === 'indovina') return schermo('indovina' + S.pos, () => `${testa('Che cos’è?', sotto + (va() ? `. Poi passa a ${va()}` : ''))}<section class="corpo scorri indovina"><div class="quadro">${dis(c.d, { lato: 800 })}</div>${c.vuoto ? '<p class="nota">Il foglio è rimasto bianco: inventa un titolo.</p>' : ''}<form class="pila" id="tit"><input name="w" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="Dagli un titolo" aria-label="Titolo del disegno" value="${esc(bozza() || '')}"><button class="si">Consegna</button></form></section>`, () => { const f = $('#tit'); f.w.oninput = () => salvaBozza(f.w.value); f.onsubmit = e => { e.preventDefault(); if (!G.testo(f.w.value, 60)) return avvisa('Scrivi cosa ci vedi'); consegna(); }; });
  schermo('disegna' + S.pos, () => `<section class="disegna"><header class="testa"><div><p>Disegna${va() ? `, poi passa a ${va()}` : ''}</p><h1 class="${c.w.length > 34 ? 'lunga alta' : c.w.length > 14 ? 'alta' : ''}">${esc(c.w)}</h1></div>${tempo()}<button class="tondo" data-fa="${ruolo === 'host' ? 'comandi' : 'menuOspite'}" aria-label="Menu">${ico('menu')}</button></header><div class="quadro"><canvas id="tela" aria-label="Foglio da disegno"></canvas><button class="intero" data-fa="intero" hidden>Foglio intero</button></div>
    <div class="attrezzi"><div class="tinte">${TELA.COLORI.map((x, i) => `<button data-fa="tinta:${i}" style="--c:${x}" aria-label="Colore ${i + 1}"></button>`).join('')}<button id="mia-tinta" aria-label="Il tuo colore"></button><button class="apri" data-fa="tavolozza" aria-label="Altri colori"></button></div>
    <div class="arnesi">${['penna', 'gomma', 'secchio'].map(m => `<button data-fa="arnese:${m}" aria-label="${m[0].toUpperCase() + m.slice(1)}">${ico(m)}</button>`).join('')}<i></i>${[4, 9, 20, 44].map(n => `<button data-fa="punta:${n}" aria-label="Punta ${n}"><b style="--d:${Math.round(4 + n / 2.200)}px"></b></button>`).join('')}<i></i><button data-fa="annulla" aria-label="Annulla">${ico('annulla')}</button><button data-fa="rifai" aria-label="Ripeti">${ico('rifai')}</button><button data-fa="svuota" aria-label="Cancella tutto">${ico('cestino')}</button></div><button class="si" data-fa="consegna">Consegna</button></div></section>`, () => {
    const b = bozza(); tela = TELA.foglio($('#tela'), Array.isArray(b) ? G.pulisciDisegno(b) : [], salvaBozza); tela.k = S.pos; modo = { colore: 0, punta: 9, arnese: 'penna' }; tela.cambia = attrezzi; attrezzi(); });
}
function attrezzi() {
  if (!tela) return; Object.assign(tela, { colore: modo.colore, spessore: modo.punta, modo: modo.arnese });
  const mia = leggi('tinta') || 1000 + 0x7a1f5c, bm = $('#mia-tinta'); if (bm) { bm.dataset.fa = 'tinta:' + mia; bm.style.setProperty('--c', TELA.tinta(mia)); } const bi = $('.intero'); if (bi) bi.hidden = tela.zoom === 1;
  for (const b of document.querySelectorAll('.attrezzi [data-fa]')) { const [n, v] = b.dataset.fa.split(':'); if (n === 'tinta') b.setAttribute('aria-pressed', +v === modo.colore && modo.arnese !== 'gomma'); if (n === 'arnese') b.setAttribute('aria-pressed', v === modo.arnese); if (n === 'punta') b.setAttribute('aria-pressed', +v === modo.punta); if (n === 'annulla') b.disabled = !tela.puoAnnullare; if (n === 'rifai') b.disabled = !tela.puoRifare; if (n === 'svuota') b.disabled = !tela.gesti.length; }
}
FA.tinta = v => { modo.colore = +v; if (modo.arnese === 'gomma') modo.arnese = 'penna'; attrezzi(); };
// Altri colori: un quadrato chiaro/scuro con la barra delle tinte, quelli usati da poco, qualche colore utile, e il contagocce.
const UTILI = ['ffe0c4', 'e8b48c', 'c68642', '8d5524', '4a2c17', 'f6e27a', 'b5651d', '6b3e1f', 'c0c4c9', '5a6068', 'cdebff', '7ec8f2', '1f5f8b', '0f2a47', 'bfe3a0', '5a9a3c', '1d4d2b', 'ffc1d9', 'c2185b', '5e2a84'];
const inHsv = n => { const r = (n >> 16) / 255, v = (n >> 8 & 255) / 255, b = (n & 255) / 255, M = Math.max(r, v, b), d = M - Math.min(r, v, b); return [d ? (M === r ? ((v - b) / d + 6) % 6 : M === v ? (b - r) / d + 2 : (r - v) / d + 4) * 60 : 0, M ? d / M : 0, M]; };
const daHsv = (h, s, v) => { const f = n => { const k = (n + h / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))); }; return f(5) << 16 | f(3) << 8 | f(1); };
FA.tavolozza = () => {
  let [h, s, v] = inHsv(parseInt(TELA.tinta(modo.colore).slice(1), 16)); const pastiglie = a => `<div class="tavolozza">${a.map(n => `<button data-fa="miaTinta:${n}" style="--c:${TELA.tinta(1000 + n)}" aria-label="Colore ${TELA.tinta(1000 + n)}"></button>`).join('')}</div>`, usati = leggi('tinte') || [];
  foglio(`<div class="scegli-tinta"><div id="sv" aria-hidden="true"><i></i></div><input type="range" id="tono" min="0" max="359" aria-label="Tinta"></div><div class="usa"><button class="si" id="usa">Usa questo</button>${tela?.gesti.length ? `<button data-fa="pipetta">${ico('pipetta')}Dal disegno</button>` : ''}</div>${usati.length ? `<h3>Usati da poco</h3>${pastiglie(usati)}` : ''}<h3>Pelle, legno, metallo, acqua, foglie</h3>${pastiglie(UTILI.map(x => parseInt(x, 16)))}<button class="no" data-fa="chiudiFoglio">Chiudi</button>`);
  const q = $('#sv'), t = $('#tono'), u = $('#usa'), ora = () => daHsv(h, s, v), mostra = () => { q.style.setProperty('--t', `hsl(${h} 100% 50%)`); q.firstChild.style.cssText = `left:${s * 100}%;top:${100 - v * 100}%;background:${TELA.tinta(1000 + ora())}`; t.value = h; u.style.setProperty('--c', TELA.tinta(1000 + ora())); };
  const punto = e => { const r = q.getBoundingClientRect(), f = x => Math.max(0, Math.min(1, x)); s = f((e.clientX - r.left) / r.width); v = 1 - f((e.clientY - r.top) / r.height); mostra(); };
  q.onpointerdown = e => { e.preventDefault(); q.setPointerCapture(e.pointerId); punto(e); }; q.onpointermove = e => { if (q.hasPointerCapture(e.pointerId)) punto(e); };
  t.oninput = () => { h = +t.value; if (s < .05) s = .8; if (v < .1) v = .8; mostra(); }; u.onclick = () => FA.miaTinta(ora()); mostra(); // da nero, bianco o grigio la barra delle tinte non farebbe nulla
};
FA.miaTinta = n => { n = +n; foglio(''); if (!tela) return; scrivi('tinta', 1000 + n); scrivi('tinte', [n, ...(leggi('tinte') || []).filter(x => x !== n)].slice(0, 10)); FA.tinta(1000 + n); };
FA.pipetta = () => { foglio(''); const prima = modo.arnese === 'secchio' ? 'secchio' : 'penna'; modo.arnese = 'pipetta'; attrezzi(); avvisa('Tocca sul disegno il colore da riprendere'); tela.preso = n => { modo.arnese = prima; FA.miaTinta(n); }; };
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
  const senza = ruolo === 'host' && manca.length && (limite == null || manca.every(x => !x.qui)); // senza limite di tempo nessun altro sbloccherebbe la partita
  const calmo = Date.now() < frettaFino, sprona = io_?.fatto && manca.some(x => x.qui);
  schermo('aspetta|' + JSON.stringify([v, S.pos, !!inviato, senza, calmo, S.va]), () => `${testa(io_ ? 'Consegnato!' : S.fase === 'scegli' ? 'Scelgono la parola' : S.passo % 2 ? 'Stanno indovinando' : 'Stanno disegnando', quando())}<section class="corpo scorri pila">${S.tu && !io_ ? `<p class="nota">${S.giro < S.giri ? 'Entri dal prossimo giro.' : 'Questo è l’ultimo giro: giochi dalla prossima partita.'}</p>` : ''}${io_ && S.fase === 'gioca' ? `<p class="passa">${va() ? `${volto(g(S.va))}<span>Il tuo ${S.passo % 2 ? 'titolo' : 'disegno'} va a <b>${va()}</b></span>` : 'Era l’ultimo passaggio: adesso si sfogliano i quaderni.'}</p>` : ''}<p>${manca.length ? `Manca${manca.length > 1 ? 'no' : ''} ${nomi(manca.map(x => x.id))}.` : 'Ci siamo tutti.'}</p>${fila(v)}${io_ ? '<p class="tenue">Intanto tocca il tuo personaggio.</p>' : ''}${sprona ? `<button data-fa="sbrigati" ${calmo ? 'disabled' : ''}>${ico('corri')}Sbrigat${manca.length > 1 ? 'evi' : 'i'}!</button>` : ''}</section>${senza ? `<footer><button data-fa="vaiSenza">Vai avanti senza ${manca.length > 2 ? 'aspettare' : nomi(manca.map(x => x.id))}</button></footer>` : ''}`);
}

// Quello che si sta disegnando o scrivendo adesso, da mandare al server se la pagina si chiude.
function inSospeso() {
  const c = S?.compito; if (!c || inviato || tv) return null; const v = c.t === 'disegna' ? tela?.k === S.pos && tela.tutto() : c.t === 'indovina' && $('#tit')?.w.value;
  return v && v.length ? { t: 'bozza', v, pos: S.pos, x: aCaso() } : null;
}
// «Sbrigati!»: vibra il telefono di chi manca e il suo personaggio salta sulla TV. Uno ogni dieci secondi per tutta la tavolata.
let frettaFino = 0; FA.sbrigati = () => { frettaFino = Date.now() + 10000; manda({ t: 'sbrigati' }); disegna(); };
function fretta() {
  const da = g(S.fretta.da).nome; frettaFino = Date.now() + 10000 - S.fretta.fa; setTimeout(disegna, 10100 - S.fretta.fa);
  if (tv) { avvisa(`${da}: «Sbrigatevi!»`); return void setTimeout(() => { for (const x of S.gioc) if (x.gioca && !x.fatto) $(`.folla [data-id="${x.id}"]`)?.classList.add('corri'); }, 60); }
  if (!S.compito || inviato) return; avvisa(`${da}: «Sbrigati!»`); navigator.vibrate?.([120, 70, 120, 70, 200]); const t = $('.testa'); t?.classList.remove('scossa'); void t?.offsetWidth; t?.classList.add('scossa');
}
FA.vaiSenza = (_, b) => dueVolte(b, 'Tocca ancora', () => comanda({ t: 'chiudi' }));

// Toccando il proprio personaggio mentre si aspetta, quello fa qualcosa: lo vedono anche gli altri che aspettano e la TV.
const GESTI = ['attack', 'salto', 'cast', 'giro', 'death', 'gonfia']; let gestoN = Math.random() * 6 | 0, gestoT = 0;
function gesto(id, n) { const m = GESTI[n], c = m && [...document.querySelectorAll('.fila [data-id], .folla [data-id]')].find(l => l.dataset.id === id)?.querySelector('.sp'); if (!c) return; if (['attack', 'cast', 'death'].includes(m)) return A.scatena(c, m); c.classList.remove('salto', 'giro', 'gonfia'); void c.offsetWidth; c.classList.add(m); setTimeout(() => c.classList.remove(m), 900); }
FA.saluta = () => { const n = gestoN = (gestoN + 1) % GESTI.length; gesto(S.tu, n); if (Date.now() - gestoT > 600) { gestoT = Date.now(); tav.grida('gesto', { da: S.tu, n }); } };

// ---- le faccine: si vedono subito qui, e ogni due secondi partono in gruppo verso gli altri
const BOCCHE = [['Ride', '<path d="M7 9.500l2.500-1M17 9.500l-2.500-1"/><path d="M6.500 13h11a5.500 5.500 0 01-11 0z" fill="#a3271c"/>'], ['Innamorato', '<path d="M8.500 11.500L6 9a1.500 1.500 0 012.500-1.500A1.500 1.500 0 0111 9zM15.500 11.500L13 9a1.500 1.500 0 012.500-1.500A1.500 1.500 0 0118 9z" fill="#a3271c" stroke="#a3271c"/><path d="M8 15c2 2.500 6 2.500 8 0"/>'], ['Stupito', '<path d="M8.500 9v1M15.500 9v1"/><ellipse cx="12" cy="15.500" rx="2.200" ry="2.800" fill="#33241a"/>'], ['Perplesso', '<path d="M6.500 9h3.500M14 6.500c1-1 2.500-1 3.500 0M8.500 11.500v.5M15.500 10v1M8.500 16.500l7-1.500"/>'], ['Piange', '<path d="M7 9.500h3M14 9.500h3M8.500 16.500c2-2 5-2 7 0"/><path d="M7.500 12c-1.500 2.500-1 4 0 4s1.500-1.500 0-4z" fill="#35597a" stroke="#35597a"/>']];
const faccia = i => `<svg class="faccia" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="#f4bf4a"/>${BOCCHE[i][1]}</svg>`;
const barra = () => `<div class="facce" role="group" aria-label="Reazioni">${BOCCHE.map((b, i) => `<button data-fa="faccia:${i}" aria-label="${b[0]}">${faccia(i)}</button>`).join('')}</div>`;
let tasca = [], tascaT = 0, corsia = 0; // ogni faccina nella sua corsia, così non si coprono
function svuotaTasca() { tascaT = 0; if (!tasca.length || !tav || !S?.tu) return void (tasca = []); tav.grida('facce', { da: S.tu, f: tasca }); tasca = []; tascaT = setTimeout(svuotaTasca, 2000); }
FA.faccia = i => { vola(g(S.tu), +i); if (tasca.length < 6) tasca.push(+i); tascaT ||= setTimeout(svuotaTasca, 150); };
function lanciano(d) { const x = S?.fase === 'mostra' && S.gioc.find(y => y.id === d?.da); if (!x || !Array.isArray(d.f)) return; d.f.slice(0, 6).filter(i => BOCCHE[i]).forEach((i, k) => setTimeout(() => { if (S?.fase === 'mostra') vola(x, i); }, k * 260)); }
function vola(x, i) {
  let c = $('#volo'); if (!c) { c = document.createElement('div'); c.id = 'volo'; c.setAttribute('aria-hidden', 'true'); document.body.append(c); } if (c.children.length > 30) return;
  const e = document.createElement('div'); e.className = 'lancio'; e.style.left = 4 + (corsia = (corsia + 2) % 5) * 17 + Math.random() * 6 + '%'; e.innerHTML = faccia(i) + (tv ? volto(x, 'idle') : `<span>${esc(x.nome)}</span>`); c.classList.toggle('grande', tv); c.append(e); setTimeout(() => e.remove(), 2600);
}
// La striscia che si consuma dice quando si volta pagina.
let vistaPos = ''; // il disegno si rifà solo la prima volta, non a ogni ritocco della pagina
let voltaFino = null; const clessidra = m => { const f = S.gran ? limite : voltaFino; return f == null || !m.dura ? '' : `<i class="clessidra ${S.gran || m.voti && !m.votato ? 'voto' : ''}" style="animation-duration:${m.dura}ms;animation-delay:${Math.min(0, Math.round(f - Date.now() - m.dura))}ms"></i>`; };
FA.ferma = v => { const a = { t: 'ferma', v: !!+v }; if (S.mostra.di === S.tu) manda(a); else comanda(a); };

// ---- la rivelazione e il voto
let scelta = [], sceltaPos = '', votoDa = 0; const PAZIENZA = 20000;
const chiFa = (v, i) => i ? `${esc(g(v.da).nome)} ${v.d ? 'ha disegnato' : 'ci ha visto'}` : `La parola di ${esc(g(v.da).nome)}`;
const voceHtml = (v, i, o = {}) => `<li class="voce ${o.cls || ''}" ${o.attr || ''}><div class="autore">${volto(g(v.da), 'idle')}<span>${chiFa(v, i)}</span>${o.nota ? `<i class="tenue">${o.nota}</i>` : ''}${o.premio ? `<b class="premio">${ico('stella')}</b>` : ''}</div>${v.d ? `<div class="quadro">${v.vuoto ? '<p class="bianco">foglio bianco</p>' : dis(v.d, { rivedi: o.rivedi, lato: o.lato })}</div>` : scritta(v)}</li>`;
let scorri = false; const VICINA = ['Lontana', 'Vicina', 'Uguale'];
const nomi = v => v.map(id => esc(g(id).nome)).join(', ').replace(/, ([^,]*)$/, ' e $1');
// Il voto di tutti: quanto somiglia il titolo finale alla parola di partenza.
const carta = m => m.vic?.giudici.includes(S.tu) && !m.votato ? `<div class="vicina"><p>Quanto è vicina <b>${esc(m.vic.fine)}</b> a <b>${esc(m.voci[0].w)}</b>?</p><div>${VICINA.map((n, i) => `<button data-fa="vicina:${i}" aria-pressed="${m.vic.mio === i}">${n}</button>`).join('')}</div></div>` : '';
const mancano = m => m.vic ? m.vic.giudici.filter(id => !m.vic.hanno.includes(id) && g(id).qui) : [];
const esito = m => !m.votato || m.vic?.p == null || !m.vic.giudici.length && !m.vic.uguale ? '' : (m.vic.uguale ? 'La parola è arrivata intera!' : `Parola finale: ${VICINA[m.vic.p].toLowerCase()}.`) + (m.vic.da.length ? ` ${m.vic.p === 1 ? 'Un punto' : 'Due punti'} a ${nomi(m.vic.da)}.` : '');
// La battuta finale: le parole del quaderno una dietro l'altra, e il timbro con il voto di tutti.
function storia(m) {
  const w = m.voci.filter(v => v.w).map(v => v.w), e = esito(m); if (!m.votato || w.length < 2) return e ? `<p class="nota">${e}</p>` : '';
  const v = w.length > 3 && w.join('').length > 130 ? [w[0], '…', w.at(-1)] : w, lung = v.join('').length;
  return `<div class="storia ${lung > 90 ? 'fitta' : ''}"><p>${v.map((x, i) => i === v.length - 1 ? `<b>${esc(x)}</b>` : esc(x)).join(' <i aria-label="poi">→</i> ')}</p>${e ? `<strong class="timbro v${m.vic.p}">${m.vic.uguale ? 'Intera' : VICINA[m.vic.p]}</strong>` : ''}${m.vic?.da.length ? `<p class="tenue">${m.vic.p === 1 ? 'Un punto' : 'Due punti'} a ${nomi(m.vic.da)}</p>` : ''}</div>`;
}
function rivela() {
  const m = S.mostra, mio = m.di === S.tu, di = g(m.di), ult = m.voci.length - 1; if (sceltaPos !== S.pos) { sceltaPos = S.pos; scelta = []; scorri = true; votoDa = Date.now(); if (m.voti) setTimeout(disegna, PAZIENZA + 100); }
  const puo = mio || ruolo === 'host', vota = m.voti && !m.premiato && mio, chiaro = m.voti && m.votato;
  // Chi ha i comandi può saltare il premio di un altro solo se quello non c'è o ci mette troppo.
  const altrui = m.voti && !m.premiato && !mio, tasto = puo && (!altrui || !di.qui || Date.now() - votoDa > PAZIENZA);
  const invito = vota ? (S.cfg.premi === 2 ? 'Premia un disegno e un titolo' : 'Premia il migliore') : m.voti && !m.premiato ? `${esc(di.nome)} sta scegliendo il migliore` : m.voti && !m.votato ? (mancano(m).length ? (mancano(m).length > 1 ? 'Mancano i voti di ' : 'Manca il voto di ') + nomi(mancano(m)) : 'Voti arrivati') : '';
  const prima = vistaPos !== S.pos; setTimeout(() => { vistaPos = S?.pos; }); schermo('rivela' + m.q + '|' + S.pos + JSON.stringify([m.votato, m.premiato, m.vic, scelta, mancano(m), tasto, m.fermo]), () => `${testa(mio ? 'Il tuo quaderno' : `Il quaderno di ${esc(di.nome)}`, `${m.q + 1} di ${m.tot}` + (invito ? '. ' + invito : ''))}<section class="corpo scorri"><ol class="catena">${m.voci.map((v, i) => voceHtml(v, i, { rivedi: i === ult && !m.voti && prima, premio: m.premi.includes(i), nota: vota && i && v.da === m.di ? 'tuo, non si vota' : '', cls: (vota && m.ok.includes(i) ? 'votabile ' : vota ? 'spenta ' : '') + (scelta.includes(i) ? 'scelta' : ''), attr: vota && m.ok.includes(i) ? `data-fa="segna:${i}" role="button" tabindex="0" aria-pressed="${scelta.includes(i)}"` : '' })).join('')}</ol>${chiaro && !m.premi.length ? '<p class="tenue">Nessun premio per questo quaderno.</p>' : ''}${storia(m)}</section>
    ${tasto || carta(m) || S.tu ? `<footer>${clessidra(m)}${carta(m) || (vota || !S.tu ? '' : barra())}${!tasto ? '' : vota ? `<button class="si" data-fa="premia" ${scelta.length ? '' : 'disabled'}>${invito}</button>` : m.voti && !m.votato ? `<button data-fa="${mio ? 'avanti' : 'saltaVoto'}">${m.premiato ? 'Chiudi il voto senza aspettare' : 'Vai avanti senza premio'}</button>` : `${S.cfg.sfoglia ? `<button class="ferma" data-fa="ferma:${m.fermo ? 0 : 1}" aria-label="${m.fermo ? 'Riprendi da solo' : 'Ferma le pagine'}">${ico(m.fermo ? 'via' : 'pausa')}</button>` : ''}<button class="si" data-fa="${mio ? 'avanti' : 'avantiHost'}">${m.altre ? 'Volta pagina' : !m.voti ? 'Al voto' : m.q + 1 < m.tot ? 'Prossimo quaderno' : 'I punti'}</button>`}</footer>` : ''}`, () => { if (!vota && (scorri || m.votato)) requestAnimationFrame(() => { const c = $('.corpo'); c?.scrollTo({ top: c.scrollHeight, behavior: 'smooth' }); }); scorri = false; });
}
FA.vicina = v => manda({ t: 'vicina', v: +v });
FA.avanti = () => manda({ t: 'avanti' }); FA.avantiHost = () => comanda({ t: 'avanti' }); FA.saltaVoto = (_, b) => S.mostra.premiato ? FA.avantiHost() : dueVolte(b, 'Tocca ancora: nessun premio', FA.avantiHost);
FA.segna = v => { const i = +v, V = S.mostra.voci; scelta = scelta.includes(i) ? scelta.filter(x => x !== i) : S.cfg.premi === 2 ? [...scelta.filter(x => !!V[x].d !== !!V[i].d), i] : [i]; rivela(); };
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.votabile, .fila [data-fa]')) { e.preventDefault(); e.target.click(); } if (e.key === 'Escape') foglio(''); });
FA.premia = () => manda({ t: 'vota', i: scelta });

// ---- il gran finale: tutti votano il disegno della partita
const sfida = (v, i, o = {}) => `<li class="voce ${o.cls || ''}" ${o.attr || ''}><div class="autore"><span><b>${esc(v.w)}</b></span>${v.tuo ? '<i class="tenue">il tuo</i>' : ''}</div><div class="quadro">${dis(v.d, { lato: o.lato })}</div></li>`;
function gran() {
  const r = S.gran, host = ruolo === 'host', manca = S.gioc.filter(x => x.qui && !r.hanno.includes(x.id)).map(x => x.id);
  schermo('gran|' + JSON.stringify([r.hanno, r.mio, manca, host]), () => `${testa('Il disegno della partita', 'Votate tutti il migliore: vale 2 punti')}<section class="corpo scorri"><ol class="galleria">${r.voci.map((v, i) => sfida(v, i, v.tuo || !S.tu ? { cls: v.tuo ? 'spenta' : '' } : { cls: 'votabile ' + (r.mio === i ? 'scelta' : ''), attr: `data-fa="gran:${i}" role="button" tabindex="0" aria-pressed="${r.mio === i}"` })).join('')}</ol></section>
    <footer>${clessidra(r)}<p class="attesa">${r.mio === null && S.tu ? 'Tocca il disegno che preferisci.' : `${S.tu ? 'Votato! Puoi ancora cambiare. ' : ''}${manca.length ? `Manca${manca.length > 1 ? 'no' : ''} ${nomi(manca)}.` : ''}`}</p>${host ? '<button data-fa="chiudiGran">Chiudi il voto</button>' : ''}</footer>`);
}
FA.gran = i => { S.gran.mio = +i; manda({ t: 'gran', i: +i }); gran(); }; FA.chiudiGran = (_, b) => dueVolte(b, 'Tocca ancora', () => comanda({ t: 'avanti' }));
const vincitore = (x, lato) => `<div class="storia vinto"><h2>Il disegno della partita</h2><div class="quadro">${dis(x.d, { lato })}</div><p><b>${esc(x.w)}</b></p><p class="tenue">di ${esc(g(x.da).nome)}, ${x.n === 1 ? '1 voto' : x.n + ' voti'}, 2 punti</p></div>`;

// ---- punti e album
const haGiocato = x => S.fase !== 'finale' || x.gioca || album().some(q => q.voci.some(v => v.da === x.id)); // chi è arrivato all'ultimo giro non è in classifica
const inOrdine = () => S.gioc.filter(x => (!x.fuori || x.punti) && haGiocato(x)).sort((a, b) => b.punti - a.punti || a.nome.localeCompare(b.nome));
const posto = (v, x) => v.findIndex(y => y.punti === x.punti) + 1;
const pt = n => n === 1 ? '1 punto' : n + ' punti';
const tabella = v => `<ol class="tabella">${v.map(x => `<li class="${posto(v, x) === 1 && x.punti ? 'primo' : ''}"><b>${posto(v, x)}</b>${volto(x, S.fase === 'finale' && posto(v, x) === 1 && x.punti ? 'attack' : 'idle')}<span>${esc(x.nome)}</span><b>${x.punti}</b></li>`).join('')}</ol>`;
let pag = 0; const album = () => (S.album || []).flatMap((q, i) => q.map((x, k) => ({ ...x, giro: i + 1, k })));
function vincono(v) { const p = v.filter(x => posto(v, x) === 1 && x.punti); return !p.length ? 'Nessun vincitore' : p.length === 1 ? `Vince ${esc(p[0].nome)}!` : p.length > 3 ? `In ${p.length} a pari merito` : p.map(x => esc(x.nome)).join(', ').replace(/, ([^,]*)$/, ' e $1') + ' a pari merito'; }
function punti() {
  const v = inOrdine(), a = album(), fine = S.fase === 'finale', host = ruolo === 'host'; pag = Math.min(pag, Math.max(0, a.length - 1)); const q = a[pag];
  schermo('punti' + S.fase + '|' + JSON.stringify([v, a.length, pag]), () => `${testa(fine ? vincono(v) : 'I punti', fine ? 'Fine della partita' : `Dopo il giro ${S.giro} di ${S.giri}`)}<section class="corpo scorri pila">${(S.vinto || []).map(x => vincitore(x, 480)).join('')}${tabella(v)}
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
FA.comandi = () => { const f = S.fase, gioca = f === 'scegli' || f === 'gioca'; foglio(`<h2>Comandi</h2>${f !== 'attesa' ? `<div class="invito"><div id="qr2"></div><p>Chi arriva ora entra dal giro dopo.<br><b class="codice">${esc(tav.cod)}</b></p></div>${tastoLink()}` : ''}
  ${gioca ? '<button class="si" data-fa="chiudiPasso">Tempo scaduto: passiamo avanti</button>' : f === 'gran' ? '<button data-fa="chiudiGran">Chiudi il voto</button>' : f === 'mostra' ? S.mostra.voti && !S.mostra.premiato ? '<button data-fa="saltaVoto">Salta il premio</button>' : '<button class="si" data-fa="avantiF">Avanti</button>' : tv && f === 'attesa' ? '<button class="si" data-fa="avvia">Cominciamo</button>' : ''}
  ${tastoMusica()}<button data-fa="come">Come si gioca</button>${tv ? '<button data-fa="viaTv">Torna ai comandi del telefono</button>' : S.tu ? '' : '<button data-fa="soloSchermo">Questo telefono fa da tabellone</button>'}<button data-fa="aiutoTv">${ico('tv')}Mostra sulla TV</button>${S.tu && f === 'attesa' ? '<button data-fa="cambiaMio">Cambia il mio personaggio</button>' : ''}
  ${S.gioc.some(x => x.id !== S.tu && !x.fuori) ? `<h3>Togli un giocatore</h3><div class="togli">${S.gioc.filter(x => x.id !== S.tu && !x.fuori).map(x => `<button data-fa="togli:${x.id}">${esc(x.nome)}</button>`).join('')}</div>` : ''}
  ${S.gioc.some(x => x.id !== S.tu && x.qui) ? '<button data-fa="esciSicuro">Esci tu, gli altri continuano</button>' : ''}<button class="pericolo" data-fa="chiudiPartita">Chiudi la partita per tutti</button><button class="no" data-fa="chiudiFoglio">Annulla</button>`); if (f !== 'attesa') T.qr(link()).then(q => { const e = $('#qr2'); if (e) e.innerHTML = q; }); };
FA.chiudiPasso = () => { foglio(''); comanda({ t: 'chiudi' }); }; FA.avantiF = () => { foglio(''); comanda({ t: 'avanti' }); };
FA.viaTv = () => { foglio(''); tv = false; chiaveOra = ''; document.exitFullscreen?.().catch(() => {}); salva(); disegna(); };
FA.togli = (id, b) => dueVolte(b, 'Tocca ancora', () => { comanda({ t: 'togli', id }); foglio(''); });
FA.chiudiPartita = (_, b) => dueVolte(b, 'Tocca ancora: finisce per tutti', () => comanda({ t: 'fine' }));
FA.menuOspite = () => foglio(`<h2>Menu</h2><p class="tenue">Partita ${esc(tav.cod)}${S.capoNome && !S.capoVia ? `. I comandi li ha ${esc(S.capoNome)}` : ''}</p>${S.capoVia ? `<p class="nota">${perso()}</p><button class="si" data-fa="capo">Prendo io i comandi</button>` : ''}${tastoMusica()}${S.fase === 'attesa' && !tv ? '<button data-fa="cambiaMio">Cambia personaggio</button>' : ''}${tv ? '' : `<p>Se chiudi per sbaglio, riapri il gioco o inquadra di nuovo il QR: riprendi da dove eri.</p>${tastoLink()}<button data-fa="mostraQr">Mostra il QR</button>`}<button class="pericolo" data-fa="esciSicuro">Esci dalla partita</button><button class="no" data-fa="chiudiFoglio">Annulla</button>`);
FA.mostraQr = async () => { foglio(`<h2>Entra nella partita</h2>${await T.qr(link())}<b class="codice">${esc(tav.cod)}</b><button class="no" data-fa="chiudiFoglio">Chiudi</button>`); };
FA.come = () => foglio(`<h2>Come si gioca</h2>${spiega(S.cfg)}<button class="no" data-fa="chiudiFoglio">Chiudi</button>`);
FA.esciSicuro = () => foglio(`<h2 data-resta>${tv ? 'Chiudo questo schermo?' : 'Esci dalla partita?'}</h2><p>${tv ? 'La partita continua sui telefoni.' : `Gli altri continuano senza di te${ruolo === 'host' ? ' e i comandi passano a uno di loro' : ''}. Puoi rientrare con il link o con il codice <b>${esc(tav.cod)}</b>.`}</p><button class="si" data-fa="chiudiFoglio">Resto</button><button class="pericolo" data-fa="esci">${tv ? 'Chiudi' : 'Esco'}</button>`);

// ---- il tabellone per la TV
const tasto = () => ruolo === 'host' ? `<button class="tondo tasto-tv" data-fa="comandi" aria-label="Comandi">${ico('menu')}</button>` : `<button class="tondo tasto-tv" data-fa="menuOspite" aria-label="Menu">${ico('menu')}</button>`;
const folla = (v, f) => `<ul class="folla" style="--n:${Math.max(5, v.length)}">${v.map(x => `<li data-id="${x.id}" class="${x.qui ? '' : 'via'} ${x.fatto ? 'fatto' : ''}">${volto(x, f?.(x) || 'idle')}<span>${x.fatto ? ico('ok') : ''}<em>${esc(x.nome)}</em></span></li>`).join('')}</ul>`;
let giraT; function disegnaTv() {
  const f = S.fase; if (f !== 'finale') { clearInterval(giraT); giraT = 0; }
  if (f === 'attesa') { const qui = S.gioc.filter(x => x.qui).length; return schermo('tv-attesa|' + JSON.stringify([S.gioc, S.cfg, tav.stato]), () => `<section class="piazza">${tasto()}<div class="ingresso"><div class="insegna"><h1>Scarabocchi</h1><p>di Aldervane</p></div><div class="pagina invito"><div id="qr"></div><div><h2>Entrate!</h2><p>Inquadrate il QR con il telefono.</p><b class="codice">${esc(tav.cod)}</b><p class="tenue">${qui < G.MIN ? `Servono almeno ${G.MIN} giocatori.` : riassunto(S.cfg, qui)}</p>${ruolo === 'host' && tv ? `<button class="si" data-fa="avvia" ${qui < G.MIN ? 'disabled' : ''}>Cominciamo</button>` : ''}</div></div></div>${folla(S.gioc)}</section>`, () => T.qr(link()).then(q => { const e = $('#qr'); if (e) e.innerHTML = q; })); }
  if (f === 'scegli' || f === 'gioca') { const v = S.gioc.filter(x => x.gioca); return schermo('tv-gioca|' + JSON.stringify([S.pos, v]), () => `<section class="piazza">${tasto()}<div class="annuncio pagina"><h1>${f === 'scegli' ? 'Scegliete la parola!' : S.passo % 2 ? 'Indovinate!' : 'Disegnate!'}</h1><p>${quando()}</p>${tempo()}</div>${folla(v)}</section>`); }
  if (f === 'mostra') {
    const m = S.mostra, di = g(m.di), u = m.voci.length - 1, v = m.voci[u];
    const prima = vistaPos !== S.pos; setTimeout(() => { vistaPos = S?.pos; }); return schermo('tv-mostra' + m.q + '|' + S.pos + JSON.stringify([m.votato, m.premiato, m.vic, m.fermo]), () => `<section class="piazza rivela">${clessidra(m)}${tasto()}<header class="striscia">${volto(di)}<div><h1>Il quaderno di ${esc(di.nome)}</h1><p>${m.voti ? m.votato ? m.premi.length ? 'Premiato: ' + [...new Set(m.premi.map(i => esc(g(m.voci[i].da).nome)))].join(' e ') : 'Nessun premio' : (m.premiato ? 'Premio assegnato' : `${esc(di.nome)} sceglie il migliore`) + (m.vic.giudici.length ? `. Dal telefono: quanto è vicina «${esc(m.vic.fine)}» a «${esc(m.voci[0].w)}»? Voti ${m.vic.hanno.length} di ${m.vic.giudici.length}` : '') : `Quaderno ${m.q + 1} di ${m.tot}`}</p></div>${tempo()}</header>${storia(m)}
      ${m.voti ? `<ol class="griglia" style="--n:${m.voci.length}">${m.voci.map((x, i) => voceHtml(x, i, { premio: m.premi.includes(i), cls: m.votato && m.premi.length ? m.premi.includes(i) ? 'scelta' : 'spenta' : '', lato: 480 })).join('')}</ol>` : `<div class="scena"><ol class="prima">${m.voci.slice(Math.max(0, u - 3), u).map((x, j) => voceHtml(x, Math.max(0, u - 3) + j, { lato: 300 })).join('')}</ol><ol class="ora">${voceHtml(v, u, { rivedi: prima })}</ol></div>`}</section>`);
  }
  if (f === 'gran') { const r = S.gran, n = S.gioc.filter(x => x.qui || r.hanno.includes(x.id)).length; return schermo('tv-gran|' + JSON.stringify([r.hanno, n]), () => `<section class="piazza rivela">${clessidra(r)}${tasto()}<header class="striscia"><div><h1>Il disegno della partita</h1><p>Votate dal telefono: vale 2 punti. Voti ${r.hanno.length} di ${n}</p></div>${tempo()}</header><ol class="griglia sfide" style="--n:${r.voci.length}">${r.voci.map((v, i) => sfida({ ...v, tuo: false }, i, { lato: 480 })).join('')}</ol></section>`); }
  const v = inOrdine(), vin = S.vinto || [], a = f === 'finale' ? [...vin, ...album()] : [], fine = f === 'finale'; if (fine && !giraT) pag = 0; if (fine && !giraT && a.length) giraT = setInterval(() => { pag = (pag + 1) % a.length; if (tv && S?.fase === 'finale') disegnaTv(); }, 12000);
  const q = fine ? a[pag % a.length] : null;
  schermo('tv-punti|' + JSON.stringify([f, v, q && pag]), () => `<section class="piazza conti">${tasto()}<div class="pagina"><h1>${fine ? vincono(v) : 'I punti'}</h1><p>${fine ? 'Fine della partita' : `Dopo il giro ${S.giro} di ${S.giri}`}</p>${tabella(v)}${ruolo === 'host' ? fine ? '<button class="si" data-fa="daccapo">Un’altra partita</button>' : '<button class="si" data-fa="avvia">Giro successivo</button>' : ''}</div>${q?.n ? `<div class="mostra-album">${vincitore(q, 800)}</div>` : q ? `<div class="mostra-album"><h2>${esc(g(q.di).nome)}, giro ${q.giro}</h2><ol class="griglia" style="--n:${q.voci.length}">${q.voci.map((x, i) => voceHtml(x, i, { premio: q.premi.includes(i), lato: 360 })).join('')}</ol></div>` : ''}</section>`);
}

// ---- partenza: un QR porta a #t=CODICE, la TV a #tv=CODICE
function parti() {
  const m = /^#(t|tv)=([A-Za-z]{6})$/.exec(location.hash); if (m) { history.replaceState(history.state, '', location.pathname); const c = m[2].toUpperCase(); return m[1] === 'tv' ? entra(c, aCaso(), { tv: true }) : arrivo(c); }
  for (const k of ['host', 'ospite']) scrivi(k, null); // della versione in cui la partita stava nel telefono
  if (leggi('tavolo')) return FA.rientra(); casa();
}
addEventListener('hashchange', () => { if (/^#tv?=/.test(location.hash)) parti(); });
parti();
if ('serviceWorker' in navigator && location.hostname.endsWith('github.io')) navigator.serviceWorker.register('sw.js').catch(() => {});
