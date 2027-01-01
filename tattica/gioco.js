// Titolo, storia, preparazione e salvataggi: tiene insieme motore delle storie e battaglie.
let camp = null, storia = null, corsa = null; // corsa = la partita in corso, salvata a ogni passo

// Una scena con lo stesso nome di una mappa comincia con quella battaglia.
function leggiStoria(c) {
  const r = E.parse(c.storia);
  // Una scena il cui nome comincia con "citta" si apre in città, finché il giocatore non riparte.
  for (const id of r.story.order) if (/^citta/.test(id) && !c.mappe[id]) r.story.scenes[id].items.unshift({ type: 'text', citta: id, text: '', line: r.story.scenes[id].line });
  for (const id in c.mappe) if (r.story.scenes[id]) r.story.scenes[id].items.unshift({ type: 'text', battaglia: id, text: '', line: r.story.scenes[id].line });
  return r;
}
// Le scene che si aprono parlando con qualcuno contano come raggiungibili.
function incontri(c, story) {
  const l = [...((c.citta || {}).gente || []), ...Object.values((c.citta || {}).campi || {}).flatMap(k => k.gente || [])].filter(n => n.scena && story.scenes[n.scena]), da = story.order[0];
  return l.length ? Object.assign({}, story, { scenes: Object.assign({}, story.scenes, { [da]: Object.assign({}, story.scenes[da], { items: [...l.map(n => ({ type: 'goto', cond: {}, target: n.scena, line: 0 })), ...story.scenes[da].items] }) }) }) : story;
}
// Tre partite per ogni storia. La prima usa il nome di sempre, così le partite già cominciate restano al loro posto.
const POSTI = [1, 2, 3], chiaveCorsa = n => 'corsa-' + camp.id + (n > 1 ? '~' + n : '');
let posto = 1;
const partite = () => POSTI.map(n => ({ n, c: Mem.leggi(chiaveCorsa(n), null) })), libero = () => (partite().find(x => !x.c) || {}).n;
const salvaCorsa = () => { corsa.quando = Date.now(); return Mem.scrivi(chiaveCorsa(posto), corsa) || avviso('Memoria del telefono piena: la partita non è salvata'); };
const finali = id => Mem.leggi('finali-' + id, []);

// Il panorama a tutto schermo, con le lucciole dove è buio.
function fondale(nome) {
  const c = D.sfondo(nome); c.className = 'fondale';
  return FERMO || !['torre', 'bosco', 'sala', 'bruma', 'villaggio'].includes(nome) ? [c] : [c, el('div', { className: 'lucciole', 'aria-hidden': 'true' }, Array.from({ length: 10 }, (_, i) => el('i', { style: `left:${(i * 37 + 8) % 96}%;top:${34 + (i * 23) % 52}%;animation-delay:-${i * 1.3}s` })))];
}
function crediti() {
  foglio('Crediti', el('p', { style: 'margin:0' }, el('b', {}, 'Personaggi, ritratti, storia e regole: '), 'Le cronache di Aldervane: La nona campana.'),
    el('p', { style: 'margin:0' }, el('b', {}, 'Terreni, alberi, case e oggetti: '), 'Liberated Pixel Cup, revisione di Eliza Wyatt (DeathsDarling) con opere di Lanea Zimmerman (Sharm), Hyptosis, Demetrius, BlueCarrot16, YuriNikolai e Richard Kettering (Jetrel). Licenza OGA-BY 3.0, con ritagli e modifiche. github.com/ElizaWy/LPC'),
    el('p', { style: 'margin:0' }, el('b', {}, 'Panorami: '), 'Luis Zuno (ansimuz), pubblico dominio CC0: Gothicvania (città, cimitero, chiesa, palude, ponte) e Rocky Pass, ricomposti e ricolorati.'), el('p', { style: 'margin:0' }, el('b', {}, 'Caratteri: '), 'Alegreya di Juan Pablo del Peral (Huerta Tipográfica) e Grenze Gotisch di Omnibus-Type, licenza SIL Open Font License.'),
    el('p', { style: 'margin:0' }, el('b', {}, 'Musiche: '), 'dalla colonna sonora di 0 A.D., © Wildfire Games (www.wildfiregames.com): Omri Lahav, Allan Brown, Sam Gossner, Boris Hansen e i musicisti del progetto. Licenza CC BY-SA 3.0. Magical Theme di remaxim, CC BY 3.0, e Boss Theme dei compositori di Flare: Empyrean Campaign, Brandon Morris e remaxim, © Clint Bellanger e collaboratori, CC BY-SA 3.0. Vento di Luke.RUSTLTD, CC0. Brani accorciati e riportati allo stesso volume. L’elenco completo è in Opzioni, Musiche.'),
    el('p', { style: 'margin:0' }, el('b', {}, 'Effetti: '), '0 A.D. (Wildfire Games) e Flare, CC BY-SA 3.0; campane di Fun Gi Development, CC BY 3.0; rubberduck e yd, CC0. Testi delle licenze: creativecommons.org/licenses'), btn('Chiudi', chiudi, 'si'));
}
// "Capitolo 5: Il posto a tavola" di una partita salvata: è l'ultimo titolo di capitolo prima della scena in cui si trova.
const doveSiamo = c => Diario.capitoloDi(storia, c.stato.scene) || 'L’inizio';
const stradaDi = c => ((camp.strade || []).find(s => s.id === String(c.stato.vars.strada || '')) || {}).nome;
function schedaPartita(c) {
  const [cap, nome] = doveSiamo(c).split(/:\s*/), liv = Math.max(1, ...Object.values(c.eroi || {}).map(e => e.liv));
  return { cap, nome: nome || '', sotto: [stradaDi(c), `livello ${liv}`, c.quando && new Date(c.quando).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })].filter(Boolean).join(' · ') };
}
function titolo(id) {
  Suono.brano('titolo'); Registro.length = 0; camp = App.campagna(id || (camp && camp.id) || Mem.leggi('ultima', CAMPAGNA.id)) || CAMPAGNA; Mem.scrivi('ultima', camp.id);
  storia = leggiStoria(camp).story; const tutte = partite().filter(x => x.c), ultima = tutte.slice().sort((a, b) => (b.c.quando || 0) - (a.c.quando || 0))[0], veri = finaliVeri(), f = finali(camp.id).filter(x => veri.some(e => e.id === x));
  const s = ultima && schedaPartita(ultima.c), nostra = camp.id === CAMPAGNA.id;
  const voce = (icona, testo, fn, nome) => el('button', { type: 'button', 'aria-label': nome || testo, onclick: fn }, Arte.icona(icona), el('span', {}, testo));
  const schede = [tutte.length ? voce('partite', 'Partite', scegliPartita) : '', camp.capitoli ? voce('libro', 'Capitoli', scegliCapitolo) : '', voce('stella', `Finali ${f.length}/${veri.length}`, mostraFinali), voce('opzioni', 'Opzioni', opzioni)].filter(Boolean);
  const riga = (nome, sotto, fn, classe) => el('button', { type: 'button', className: 'principale ' + classe, 'aria-label': nome, onclick: fn }, el('span', {}, el('b', {}, nome), ...sotto.map(t => el('small', {}, t))), el('span', { className: 'ceralacca', 'aria-hidden': 'true' }, Arte.icona('avanti')));
  const menu = el('div', { className: 'menu' },
    s ? riga('Continua', [s.nome ? `${s.cap}, ${s.nome}` : s.cap, s.sotto[0].toUpperCase() + s.sotto.slice(1)], () => apri(ultima.n), 'continua') : riga('Nuova partita', ['Una valle, otto campane, quattro strade'], nuova, 'nuova'),
    s && btn('Nuova partita', nuova, 'nuova semplice'),
    el('nav', { className: 'schede-titolo' }, schede));
  // La prima lettera è miniata: grande, rossa, e i tralci a penna fanno da cornice.
  const parola = nostra ? 'Aldervane' : camp.titolo, insegna = el('div', { className: 'insegna' + (nostra ? '' : ' altrui') }, el('h1', { className: 'solo-voce' }, nostra ? camp.titolo + ': La nona campana' : camp.titolo),
    el('div', { 'aria-hidden': 'true' }, nostra && el('p', { className: 'sopra' }, Arte.tralcio(), 'Le cronache di', Arte.tralcio()), el('div', { className: 'marchio' }, el('b', {}, parola[0]), el('span', {}, parola.slice(1))), nostra ? el('p', { className: 'sottotitolo' }, Arte.tralcio(), Arte.icona('campana'), 'La nona campana', Arte.icona('campana'), Arte.tralcio()) : camp.descrizione && el('p', { className: 'sottotitolo' }, camp.descrizione)));
  const vista = finestra(ultima && ultima.c), nodo = App.mostra(el('section', { id: 'titolo', className: 'piena pagina' }, Arte.cornice(), vista, insegna, menu)); nodo.via = vista.via; vista.avvia();
}
// La finestra del campanile: si vede il posto in cui si è arrivati, con chi è in viaggio. La campana si può toccare.
function finestra(c) {
  const vars = c ? c.stato.vars : {}, tutti = rosa(c).filter(e => c ? !vars[e.id + '_via'] && (!e.cond || vars[e.cond.toLowerCase()]) && !(c.persi || []).includes(e.id) : !e.cond || (camp.dallInizio || []).includes(e.id)), schiera = (c && c.schiera) || [];
  const gente = tutti.sort((a, b) => !!b.capo - !!a.capo || schiera.includes(b.id) - schiera.includes(a.id)).slice(0, 4).map(e => (c && c.eroi && c.eroi[e.id]) || e), quadri = gente.map((u, i) => { const t = D.tela(64, 64); t.cod = Sprite.codice(u); t.gira = i === 2; return t; });
  const posa = (t, n) => { const g = t.getContext('2d'); g.clearRect(0, 0, 64, 64); g.drawImage(Sprite.di(t.cod, 'idle', n, t.gira), 0, 0); }; quadri.forEach(t => posa(t, 0));
  const bronzo = D.tela(60, 66), pende = p => { const g = bronzo.getContext('2d'); g.clearRect(0, 0, 60, 66); Arte.campana(g, 30, 4, p, true); }; pende(0);
  const cerchi = el('span', { className: 'cerchi' }), campana = el('button', { type: 'button', className: 'nona', 'aria-label': 'Suona la campana', onclick: () => suona() }, bronzo, cerchi), panorama = D.sfondo('torre'); panorama.className = 'panorama';
  const lumi = FERMO ? '' : Array.from({ length: 12 }, (_, i) => el('i', { style: `left:${(i * 41 + 9) % 94}%;top:${38 + (i * 29) % 50}%;animation-delay:-${(i * 2.3).toFixed(1)}s;animation-duration:${11 + i % 5 * 2}s` }));
  const nodo = el('div', { className: 'finestra' }, el('div', { className: 'vetro' }, panorama, !FERMO && Arte.nebbia(1), !FERMO && Arte.nebbia(4), lumi, campana, el('div', { className: 'gente', 'aria-hidden': 'true' }, quadri)));
  // La campana respira piano; toccata, si slancia e si smorza. Si ridisegna solo quando cambia posa.
  let t = 0, ora = 0, colpo = 14, id = 0; const suona = () => { colpo = t; Suono.fai('campana'); if (!FERMO) { const o = el('u', {}); cerchi.append(o); setTimeout(() => o.remove(), 1900); } };
  const passo = () => { t++; const d = t - colpo, p = d >= 0 && d < 26 ? Math.round(6 * Math.sin(d * .95) * Math.exp(-d / 9)) : [0, 1, 1, 1, 0, -1, -1, -1][(t >> 2) % 8]; if (p !== ora) pende(ora = p); if (t % 2 === 0) quadri.forEach((q, i) => { const n = Sprite.fotogramma('idle', t * 120 + i * 260); if (n !== q.n) posa(q, q.n = n); }); };
  nodo.avvia = () => { if (!FERMO) id = setInterval(passo, 120); }; nodo.via = () => clearInterval(id); return nodo;
}
const finaliVeri = () => storia.endings.filter(e => !(camp.continua || {})[e.title]);
function apri(n) { posto = n; corsa = Mem.leggi(chiaveCorsa(n), null); chiudi(); if (corsa) riprendi(); else titolo(); }
function opzioni() {
  foglio('Opzioni', ...vociOpzioni(), el('h3', {}, 'Altro'), el('div', { className: 'pila' }, btn('Leggi e cambia i dialoghi', () => { chiudi(); Copione.apri(camp); }), btn('Editor dei personaggi', () => { chiudi(); EditorFigure(); }), btn('Editor degli sfondi', () => { chiudi(); EditorSfondi(); }), btn('Editor delle storie', () => { chiudi(); Editor(camp); }), btn('Altre storie', scegliCampagna), btn('Musiche', () => musiche(opzioni)), btn('Crediti', crediti)), btn('Fatto', chiudi, 'si'));
}
// Ogni finale è una vetrata: spenta finché non lo si trova.
const PAESI = { radici: 'monte', guado: 'bruma', rivolta: 'villaggio', nona: 'torre' };
const stradaFinale = e => (camp.strade || []).find(s => (s.finali || []).includes(e.title));
function vetrata(e, si, nome) { const s = stradaFinale(e), c = D.sfondo((s && PAESI[s.id]) || 'sala'); return el('div', { className: 'vetrata' + (si ? ' trovata' : '') }, el('span', { className: 'lume' }, c, Arte.icona('campana')), el('b', {}, si ? e.title : nome || 'Non ancora trovato'), s && el('small', {}, si ? s.nome : 'Una delle quattro strade')); }
function mostraFinali() {
  const f = finali(camp.id);
  foglio('Finali', el('div', { className: 'vetrate' }, finaliVeri().map(e => vetrata(e, f.includes(e.id)))), el('p', { className: 'tenue' }, 'Dopo un finale la partita resta salvata: puoi tornare alla grande scelta e provare un’altra strada.'), btn('Chiudi', chiudi, 'si'));
}
function scegliPartita() {
  foglio('Partite', el('div', { className: 'elenco' }, partite().map(({ n, c }) => { if (!c) return el('p', { className: 'voce vuota' }, el('span', { className: 'busto vuoto' }, romano(n)), 'Pagina bianca'); const s = schedaPartita(c), capo = camp.eroi.find(e => e.capo) || camp.eroi[0]; return el('div', { className: 'partita' }, el('button', { type: 'button', className: 'voce', onclick: () => apri(n) }, arco((c.eroi || {})[capo.id] || capo, c.sfondo), el('span', {}, el('b', {}, s.nome || s.cap), el('small', {}, [s.nome && s.cap, s.sotto].filter(Boolean).join(' · ')))), btn('Elimina', () => conferma('Eliminare la partita?', `${s.cap}${s.nome ? ': ' + s.nome : ''}. Non si può recuperare.`, 'Elimina', () => { Mem.togli(chiaveCorsa(n)); titolo(); }), 'no')); })), btn('Chiudi', chiudi, 'si'));
}
// Trova un posto per una partita nuova: il primo vuoto, oppure quello che il giocatore decide di sostituire.
function trovaPosto(poi) {
  const n = libero(); if (n) return poi(n);
  foglio('I tre posti sono pieni', el('p', { style: 'margin:0' }, 'Quale partita sostituisco?'), el('div', { className: 'elenco' }, partite().map(({ n, c }) => { const s = schedaPartita(c); return el('button', { type: 'button', className: 'voce', onclick: () => conferma('Sostituire la partita?', `${s.cap}${s.nome ? ': ' + s.nome : ''}. Non si può recuperare.`, 'Sostituisci', () => poi(n)) }, el('span', {}, el('b', {}, s.nome || s.cap), el('div', { className: 'tenue' }, [s.cap, s.sotto].join(' · ')))); })), btn('Annulla', chiudi, 'no'));
}
// Cominciare da un capitolo: squadra e ricordi già pronti, in una partita a parte.
function scegliCapitolo() {
  const gruppi = [...new Set(camp.capitoli.map(k => k.strada || ''))];
  foglio('Capitoli', el('p', { style: 'margin:0' }, 'Comincia da dove vuoi, con una squadra già pronta. È una partita a parte: le altre restano.'), ...gruppi.flatMap(g => [el('h3', {}, g || 'La strada comune'), el('div', { className: 'indice' }, camp.capitoli.filter(k => (k.strada || '') === g).map(k => { const [n, t] = k.nome.split(' · '); return el('button', { type: 'button', className: 'capo', onclick: () => trovaPosto(n => daCapitolo(k, n)) }, t ? [el('i', {}, romano(+n)), el('span', {}, t)] : k.nome); }))]), btn('Chiudi', chiudi, 'no'));
}
function daCapitolo(k, n) {
  posto = n; const stato = E.newState(storia); stato.scene = k.scena; stato.index = 0; Object.assign(stato.vars, camp.ricordi || {}, k.vars || {}); corsa = nuovaCorsa(stato, true);
  for (const e of eroiDisponibili()) { const u = R.cresciuto(R.creaEroe(camp.eroi.find(x => x.id === e.id)), k.liv, corsa.seme % 1000); if (k.liv >= 8 && R.puoPromuovere(u)) R.promuovi(u, R.promozioni(u.classe)[0]); R.rifornisci(u, k.liv > 7 ? 2 : k.liv > 2 ? 1 : 0); corsa.eroi[e.id] = u; }
  stato.vars.rintocchi = 120 + k.liv * 25; if (k.liv > 5) corsa.cantieri = ['fucina']; borsaIniziale(+(k.nome.match(/\d+/) || [1])[0]);
  for (const e of Object.values(corsa.eroi)) { const i = corsa.pegni.findIndex(p => R.puoPortare(e.id, p)); if (i >= 0 && k.liv > 5) e.pegno = corsa.pegni.splice(i, 1)[0]; } // nessuno parte a mani vuote
  if (k.liv > 5) for (const l of camp.legami || []) if (!l.se && corsa.eroi[l.a] && corsa.eroi[l.b]) corsa.legami[R.chiave(l.a, l.b)] = { punti: R.COSTANTI.legami[k.liv > 10 ? 1 : 0], visti: 0 }; // hanno già fatto strada insieme
  chiudi(); salvaCorsa(); avanti();
}
const nuovaCorsa = (stato, clemente) => ({ v: 3, nomi: 2, stato, eroi: {}, persi: [], clemente, battaglia: null, palco: null, legami: {}, cantieri: [], pegni: [], avuti: {}, visita: null, seme: Math.random() * 1e9 | 0 });
function scegliCampagna() {
  foglio('Storie', el('div', { className: 'elenco' }, App.campagne().map(c => el('button', { type: 'button', className: 'voce', onclick: () => { chiudi(); titolo(c.id); } }, Sprite.copia(c.eroi.find(e => e.capo) || c.eroi[0]), el('span', {}, el('b', {}, c.titolo), el('div', { className: 'tenue' }, `${Object.keys(c.mappe).length} battaglie · ${c.id === CAMPAGNA.id ? 'compresa nel gioco' : 'tua'}`))))),
    btn('Importa una storia', () => Editor.importa()), btn('Chiudi', chiudi, 'no'));
}
function nuova() {
  let livello = 'normale';
  const via = clemente => () => trovaPosto(n => { chiudi(); posto = n; corsa = nuovaCorsa(E.newState(storia), clemente); corsa.difficolta = livello; salvaCorsa(); avanti(); });
  foglio('Nuova partita', el('h3', {}, 'Difficoltà'), scegliDifficolta(livello, q => { livello = q; }), el('h3', {}, 'Se un compagno cade'), el('div', { className: 'pila' }, btn('Si riprende dopo la battaglia', via(true), 'si'), btn('Resta ferito e non combatte più', via(false))), el('p', { className: 'tenue' }, 'Se cade il capo squadra la battaglia è persa in ogni caso. La clessidra torna indietro di una mossa. La difficoltà si può cambiare quando vuoi, prima di una battaglia o dal suo menu.'), btn('Indietro', chiudi, 'no'));
}
function riprendi() { if (!corsa.v) for (const id of camp.dallInizio || []) corsa.stato.vars[id + '_con_noi'] = 1;
  if (camp.id === CAMPAGNA.id && !corsa.nomi) corsa = Aspetti.rinomina(corsa); // partita cominciata con i nomi vecchi
  if ((corsa.v || 0) < 2) for (const e of [...Object.values(corsa.eroi || {}), ...((corsa.battaglia || {}).unita || []), ...((corsa.battaglia || {}).rinforzi || [])]) if (e.stat) { e.stat.pv += 4; if (e.pv) e.pv += 4; } // con le armi più leggere tutti hanno più vita
  if ((corsa.v || 0) < 3) for (const e of [...Object.values(corsa.eroi || {}), ...((corsa.battaglia || {}).unita || []).filter(u => u.lato === 'noi' && u.eroe)]) if (e.stat) { e.stat.pv = Math.max(1, Math.round(e.stat.pv * R.COSTANTI.nostre.vita)); if (e.pv) e.pv = Math.min(e.pv, e.stat.pv); } // la squadra ha un decimo di vita in meno
  if (camp.id === CAMPAGNA.id) [...Object.values(corsa.eroi || {}), ...((corsa.battaglia || {}).unita || []), ...((corsa.battaglia || {}).rinforzi || [])].forEach(Aspetti.alTiro);
  if (!corsa.pegni) borsaIniziale(+(doveSiamo(corsa).match(/\d+/) || [1])[0]);
  corsa.v = 3; corsa.legami = corsa.legami || {}; corsa.cantieri = corsa.cantieri || []; if ((camp.traslochi || {})[corsa.stato.scene]) { corsa.stato.scene = camp.traslochi[corsa.stato.scene]; corsa.stato.index = 0; corsa.battaglia = null; } if (corsa.battaglia && corsa.battaglia.mappa !== '~pattuglia' && !camp.mappe[corsa.battaglia.mappa]) corsa.battaglia = null;
  if (!storia.scenes[corsa.stato.scene]) { avviso('La storia è cambiata: si riparte dall’inizio'); corsa.stato = E.newState(storia); } Diario.rimasti(() => corsa.battaglia ? combattimento(corsa.battaglia) : avanti()); }

function avanti() { prosegui(); if (daVedere.length) cartaPegno(daVedere.splice(0)); } // un pegno trovato si vede subito, sopra la scena
function prosegui() {
  if (camp.prosegue && corsa.stato.scene === camp.prosegue && !corsa.stato.index) corsa.bivio = R.copia(corsa.stato.vars); // chi torna qui da un finale riparte con i ricordi di allora
  if (Diario.ce()) Diario.avvia(corsa, storia);
  const p = E.step(storia, corsa.stato); if (Diario.ce()) Diario.segna(corsa, storia, p.kind === 'end'); arrivi(); trovati(); salvaCorsa();
  if (p.kind === 'text' && p.item.battaglia) return prepara(p.item.battaglia);
  if (p.kind === 'text' && p.item.citta === 'citta_torna') { corsa.stato.scene = corsa.ritorno; corsa.stato.index = 0; return avanti(); } // fine di un incontro cominciato in città o in una sosta
  if (p.kind === 'text' && p.item.citta) return Citta(p.item.citta);
  if (p.kind === 'end') return finale(p.item);
  scena(p);
}
// ---------- pegni ----------
// corsa.pegni: la borsa. corsa.avuti: da dove sono arrivati, così rifare una strada non li raddoppia. eroe.pegno: chi lo porta.
let daVedere = [];
function ricevi(p, da) { if (!R.PEGNI[p]) return false; const a = corsa.avuti = corsa.avuti || {}; if (da) { if (a[da]) return false; a[da] = 1; } (corsa.pegni = corsa.pegni || []).push(p); return true; }
// Nella storia basta «~ pegno_suole»: il pegno finisce nella borsa e il gioco lo mostra. Chi se ne va lascia il suo.
function trovati() {
  const v = corsa.stato.vars; for (const k in v) if (/^pegno_/.test(k)) { const p = k.slice(6); if (v[k] && ricevi(p, `${corsa.stato.scene}:${p}`)) daVedere.push(p); delete v[k]; }
  premia(); const qui = new Set(eroiDisponibili().map(e => e.id)); for (const e of Object.values(corsa.eroi)) if (e.pegno && !qui.has(e.id)) { ricevi(e.pegno); avviso(`${R.PEGNI[e.pegno].nome}: torna nella borsa`); delete e.pegno; }
}
// Il dono di un legame di terzo grado: un pegno di coppia, o un'arma per uno dei due. Chi non ha posto la trova al banco delle armi.
function premia() {
  const qui = new Set(eroiDisponibili().map(e => e.id)), a = corsa.avuti = corsa.avuti || {};
  for (const l of camp.legami || []) { const k = 'dono:' + R.chiave(l.a, l.b), w = R.ARMI[l.dono]; if (!l.dono || a[k] || (corsa.legami[R.chiave(l.a, l.b)] || {}).visti !== 3 || !qui.has(w ? w.di : l.a) || !(w || qui.has(l.b))) continue;
    if (w) { a[k] = 1; const e = eroeInCorsa(w.di); if (e.armi.length < R.COSTANTI.maxArmi) e.armi.push(l.dono); else (corsa.daParte = corsa.daParte || []).push(l.dono); } else if (!ricevi(l.dono, k)) continue;
    daVedere.push(l.dono); }
}
const vicinoA = w => w.con ? (w.tipo === 'cura' ? 'cura 5 in più' : `+${R.COSTANTI.coppia} danni`) + ` entro due caselle da ${nomeDi(w.con)}` : '';
const segnoArma = k => { const w = R.ARMI[k], d = (corsa.daParte || []).includes(k); return el('span', { className: 'pegno coppia' }, el('i', { className: 'tondo' }, Arte.icona(w.tipo)), el('span', {}, el('b', {}, w.nome), el('small', {}, `Per ${nomeDi(w.di)}. ${w.tipo === 'cura' ? 'Cura' : R.TIPI[w.tipo] + ': potenza'} ${R.potenza({ lato: 'noi' }, w)}${w.crit ? `, critico ${w.crit}` : ''}${w.contro === 'pesante' ? ', forte contro i corazzati' : ''}; ${vicinoA(w)}.${d ? ' Non ha più posto: la trovi in città, alla fucina.' : ''}`))); };
const segnoDono = k => R.ARMI[k] ? segnoArma(k) : segnoPegno(k);
const segnoPegno = (p, sotto) => el('span', { className: 'pegno' + (R.PEGNI[p].coppia ? ' coppia' : '') }, el('i', { className: 'tondo' }, Arte.icona(p)), el('span', {}, el('b', {}, R.PEGNI[p].nome), el('small', {}, (sotto || R.PEGNI[p].testo) + (R.PEGNI[p].coppia ? ` ${R.PEGNI[p].coppia.map(nomeDi).join(' e ')}: ${R.VICINI[0].toLowerCase()}${R.VICINI.slice(1)}` : ''))));
function cartaPegno(l, da) {
  const tuo = l.length && !R.ARMI[l[0]] && (corsa.pegni || []).includes(l[0]) && eroiDisponibili().filter(e => R.puoPortare(e.id, l[0]));
  if (tuo && tuo.length) { // uno alla volta: a chi lo dai? Prima chi ha appena combattuto
    const p = l[0], poi = () => { chiudi(); if (l.length > 1) cartaPegno(l.slice(1)); }, ord = [...tuo].sort((a, b) => (corsa.schiera || []).indexOf(a.id) - (corsa.schiera || []).indexOf(b.id)), primi = ord.filter(e => (corsa.schiera || []).includes(e.id)), lista = [...primi, ...ord.filter(e => !primi.includes(e))].slice(0, 8);
    return foglio(R.PEGNI[p].coppia ? 'Un dono' : 'Un pegno', segnoPegno(p), el('h3', {}, 'A chi lo dai?'), el('p', { className: 'tenue', style: 'margin:0' }, 'Se ne porta già uno, il vecchio torna nella borsa.'), el('div', { className: 'griglia' }, lista.map(e => persona(e, { sotto: e.pegno ? R.PEGNI[e.pegno].nome : 'libero', onclick: () => { const x = eroeInCorsa(e.id), via = x.pegno; corsa.pegni.splice(corsa.pegni.indexOf(p), 1); if (via) ricevi(via); x.pegno = p; salvaCorsa(); Suono.fai('unito', .4); avviso(`${x.nome}: ${R.PEGNI[p].nome}${via ? `. ${R.PEGNI[via].nome} torna nella borsa` : ''}`); poi(); } }))), btn('Nella borsa', poi, 'no'));
  }
  const armi = l.every(k => R.ARMI[k]), doni = l.some(k => R.ARMI[k] || R.PEGNI[k].coppia);
  foglio(doni ? 'Un dono' : l.length > 1 ? 'Pegni trovati' : 'Un pegno', da && el('p', { style: 'margin:0' }, da), ...l.map(segnoDono), !armi && el('p', { className: 'tenue', style: 'margin:0' }, 'Ognuno può portare un pegno. Li trovi sempre in Squadra, e prima di ogni battaglia.'), armi ? btn('Bene', chiudi, 'si') : [btn('Chi lo porta?', () => pegni(), 'si'), btn('Nella borsa', chiudi, 'no')]);
}
const contati = l => [...new Set(l)].map(p => [p, l.filter(x => x === p).length]);
function pegni(torna) {
  const eroi = eroiDisponibili(), borsa = contati(corsa.pegni || []);
  foglio('Pegni', el('p', { style: 'margin:0' }, eroi.some(e => e.pegno) || borsa.length ? 'Uno a testa. Tocca un compagno per dargli un pegno o scambiarlo.' : 'Non ne hai ancora. Li lasciano certi nemici, si comprano al mercato, e qualcuno te li regala. I legami più forti ne danno di speciali.'),
    el('div', { className: 'elenco' }, eroi.map(e => el('button', { type: 'button', className: 'voce', 'aria-label': `Pegno di ${e.nome}: ${e.pegno ? R.PEGNI[e.pegno].nome : 'nessuno'}`, onclick: () => pegnoDi(e.id, torna) }, arco(e, corsa.sfondo), el('span', {}, el('b', {}, e.nome), e.pegno ? segnoPegno(e.pegno) : el('small', { className: 'tenue' }, 'Nessun pegno'))))),
    borsa.length && el('h3', {}, 'Nella borsa'), ...borsa.map(([p, n]) => segnoPegno(p, (n > 1 ? `Ne hai ${n}. ` : '') + R.PEGNI[p].testo)), btn('Chiudi', () => { chiudi(); if (torna) torna(); }, 'si'));
}
function pegnoDi(id, torna) {
  const e = eroeInCorsa(id), altri = eroiDisponibili().filter(o => o.id !== id && o.pegno && o.pegno !== e.pegno && R.puoPortare(id, o.pegno)), suoi = (corsa.pegni || []).filter(p => p !== e.pegno && R.puoPortare(id, p)), via = () => { salvaCorsa(); Suono.fai('unito', .4); pegni(torna); };
  const doppione = p => (R.TALENTI[R.CLASSI[e.classe].talento] || {}).fa === p;
  const voce = (p, sotto, fn) => el('button', { type: 'button', className: 'voce scegli', onclick: fn }, segnoPegno(p, doppione(p) ? 'Non serve: la sua classe fa già lo stesso.' : sotto));
  foglio(`Pegno di ${e.nome}`, e.pegno ? segnoPegno(e.pegno) : el('p', { className: 'tenue', style: 'margin:0' }, 'Non porta niente.'), e.pegno && btn('Rimetti nella borsa', () => { ricevi(e.pegno); delete e.pegno; via(); }),
    el('h3', {}, 'Scegli'), el('div', { className: 'elenco' }, contati(suoi).map(([p]) => voce(p, '', () => { corsa.pegni.splice(corsa.pegni.indexOf(p), 1); if (e.pegno) ricevi(e.pegno); e.pegno = p; via(); })),
      altri.map(o => voce(o.pegno, `Lo porta ${o.nome}. ${R.PEGNI[o.pegno].testo}`, () => { const x = eroeInCorsa(o.id), p = x.pegno; delete x.pegno; if (e.pegno && R.puoPortare(x.id, e.pegno)) x.pegno = e.pegno; else if (e.pegno) ricevi(e.pegno); e.pegno = p; via(); if (x.pegno) avviso(`${x.nome} prende: ${R.PEGNI[x.pegno].nome}`); }))),
    !altri.length && !suoi.length && el('p', { className: 'tenue', style: 'margin:0' }, 'Nella borsa non c’è altro che possa portare.'), btn('Indietro', () => pegni(torna), 'no'));
}
// Vero se nella borsa c'è qualcosa che potrebbe servire a chi non porta niente.
const pegnoLibero = () => eroiDisponibili().some(e => !e.pegno && (corsa.pegni || []).some(p => R.puoPortare(e.id, p)));
// Partita cominciata prima dei pegni, o da un capitolo più avanti: nella borsa c'è quello che a quel punto si sarebbe trovato.
function borsaIniziale(cap) { corsa.pegni = (camp.pegniPronti || []).slice(0, [0, 0, 3, 6, 11, 17, 20, 25, 29][cap] || 0); corsa.avuti = corsa.avuti || {}; }
// Chi si è appena unito parte vicino al livello degli altri, e il gioco lo annuncia.
function arrivi() {
  const ora = eroiDisponibili(), noti = corsa.noti || ora.map(e => e.id), nuovi = ora.filter(e => !noti.includes(e.id)), vecchi = ora.filter(e => noti.includes(e.id));
  for (const e of nuovi) { corsa.eroi[e.id] = R.cresciuto(e, // chi torna dopo essere stato via recupera il livello perso
     Math.round(vecchi.reduce((a, x) => a + x.liv, 0) / Math.max(1, vecchi.length)) - 1, corsa.seme); avviso(`${e.nome} ${corsa.eroi[e.id] && corsa.passati && corsa.passati.includes(e.id) ? 'torna nella' : 'si unisce alla'} squadra`); }
  corsa.noti = ora.map(e => e.id); corsa.passati = [...new Set([...(corsa.passati || []), ...corsa.noti])];
}
// Chi può stare in squadra: i compagni della storia e, dopo, i personaggi dell'editor arruolati in questa partita (vedi arruola.js).
// corsa.assunti tiene la loro scheda intera, ritratto compreso: la partita funziona anche se poi si cancellano dall'editor.
function rosa(c = corsa) { return [...camp.eroi, ...((c && c.assunti) || [])]; }
function eroiDisponibili() {
  return rosa().filter(e => !corsa.stato.vars[e.id + '_via'] && (!e.cond || corsa.stato.vars[e.cond.toLowerCase()]) && !corsa.persi.includes(e.id)).map(e => corsa.eroi[e.id] || R.creaEroe(e));
}
// Chi parla: prima chi si chiama proprio così, poi chi porta quel nome insieme a un titolo («Capitana Ardreth»).
function perNome(n) {
  const k = n.toLowerCase(), uguale = e => e.nome && e.nome.toLowerCase() === k, nemici = Object.values(camp.mappe).flatMap(m => [...m.nemici, ...(m.scorta || [])]).filter(x => x.nome), qui = Object.values((camp.citta || {}).campi || {}).flatMap(c => c.gente || []);
  return Object.values((corsa && corsa.eroi) || {}).find(uguale) || camp.eroi.find(uguale) || [...((camp.citta || {}).gente || []), ...(camp.comparse || []), ...qui].filter(e => !e.id).find(uguale) || nemici.find(uguale) || nemici.find(x => x.nome.toLowerCase().split(/\s+/).includes(k));
}

// Un dialogo a sé (legami, abitanti): stesse righe della storia, poi si torna dov'eravamo.
function dialogo(testo, sfondo, poi) {
  const story = E.parse('=== d\n' + testo).story, voci = story.scenes.d.items.filter(i => i.type === 'text'); let i = 0, palco = null; const prima = [corsa.palco, corsa.sfondo];
  const passo = () => { const it = voci[i++]; if (!it) { [corsa.palco, corsa.sfondo] = prima; return poi(); } palco = E.nextStage(palco, it, storia.meta.protagonista); corsa.palco = palco; scena({ kind: 'text', item: it, sfondo, procedi: passo, fermo: true, tratto: trattoDi(voci, i - 1) }); };
  passo();
}
// Le ultime battute, per chi ha toccato troppo in fretta. Non si salvano: valgono finché il gioco resta aperto.
const Registro = [];
function rileggi(ferma) {
  const qui = !ferma && corsa && corsa.stato.scene, n = posto; // dalla scena in corso si può andare a cambiarne le battute, e poi riprendere da lì
  foglio('Ultime battute', Registro.length ? el('div', { className: 'registro' }, Registro.map(r => el('p', { className: r.chi ? '' : 'narra' }, r.chi && el('b', { className: 'px' }, r.chi), r.testo))) : el('p', {}, 'Qui nessuno ha ancora parlato.'), qui && el('div', { className: 'due' }, btn('Cambia i testi', () => { chiudi(); const it = storia.scenes[qui].items[corsa.stato.index], k = 's/' + qui, r = it && Copione.righe(camp, k).find(r => !r.tolta && Copione.rigaDi(camp, k) + r.i === it.line); Copione.apri(camp, { k, i: r && r.i }, () => { storia = leggiStoria(camp).story; apri(n); }); }), btn('Chiudi', chiudi, 'si')), !qui && btn('Chiudi', chiudi, 'si'));
  const r = $('foglio').querySelector('.registro'); if (r) r.scrollTop = r.scrollHeight;
}
// La scena resta la stessa da una battuta all'altra: cambiano solo i volti che entrano o escono e il testo nel riquadro.
let Palco = null;
function scena(p) {
  const it = p.item || {}, sc = storia.scenes[corsa.stato.scene], nome = p.sfondo || (sc && sc.background) || corsa.sfondo || 'torre'; if (!p.fermo && nome !== corsa.sfondo) corsa.palco = null; corsa.sfondo = nome; if (!p.fermo) musicaScena(corsa.stato.scene, nome, !!(sc && sc.background)); // luogo nuovo: chi c'era prima esce di scena
  if (p.kind === 'text' && !p.fermo) corsa.palco = E.nextStage(corsa.palco, it, storia.meta.protagonista);
  const procedi = p.procedi || (() => { corsa.stato.index++; avanti(); });
  let P = Palco && Palco.nodo === App.schermo && Palco.nodo.isConnected && Palco.sfondo === nome && Palco.fermo === !!p.fermo ? Palco : null;
  if (!P) {
    const sotto = el('div', { className: 'sotto' }), barra = el('div', { className: 'barra' }, ...[['casa', 'Titolo', () => titolo()], ['rileggi', 'Rileggi', () => rileggi(p.fermo)], p.fermo ? null : ['squadra', 'Squadra', () => squadra()]].filter(Boolean).map(([i, t, f]) => el('button', { type: 'button', onclick: f }, Arte.icona(i), t)));
    const era = App.schermo && App.schermo.id === 'storia', nodo = el('section', { id: 'storia', className: 'piena' + (era ? ' cambia' : '') }, fondale(nome), el('div', { className: 'ombra-scena', 'aria-hidden': 'true' }), sotto, barra);
    P = Palco = { nodo, sfondo: nome, fermo: !!p.fermo, sotto, volti: {}, giro: 0 }; App.mostra(nodo);
    // i ritratti respirano: una posa nuova ogni tanto, e ogni qualche secondo un battito di ciglia
    const id = FERMO ? 0 : setInterval(() => { P.giro++; for (const v of Object.values(P.volti)) if (v) { const c = v.el.firstChild, f = (P.giro + v.sfasa) % 17 === 0 ? 3 : [0, 1, 2, 1][((P.giro + v.sfasa) >> 1) % 4]; const g = c.figura && v.dice && P.scritto && !P.scritto.finito() ? v.espr || 'parla' : ''; if (g) { c.metti(P.giro % S.ANIMS[g].frames, v.espr, g); c.posa = -1; } else if (f !== c.posa) { c.posa = f; c.metti(f, v.espr); } } }, 240); // mentre il testo si scrive, chi parla si muove
    nodo.via = () => { clearInterval(id); if (P.scritto) P.scritto.ferma(); };
  }
  if (P.scritto) P.scritto.ferma(); if (P.cap) { P.cap.remove(); P.cap = null; }
  // volti: esce chi non c'è più, entra chi arriva, chi tace arretra
  [['left', 'sx'], ['right', 'dx']].forEach(([l, lato], i) => {
    const chi = corsa.palco && corsa.palco[l], u = chi && perNome(chi), cod = u && Sprite.codice(u), ha = P.volti[l];
    if (ha && (!u || ha.chi !== chi || ha.cod !== cod)) { const v = ha.el; v.classList.add('esce'); setTimeout(() => v.remove(), FERMO ? 0 : 200); P.volti[l] = null; }
    if (u && !P.volti[l]) { const rit = Sprite.ritratto(u, i === 1), v = el('div', { className: `volto ${lato} arriva${rit.figura ? ' figura' : ''}`, 'aria-hidden': 'true' }, rit); P.nodo.insertBefore(v, P.sotto); P.volti[l] = { chi, cod, el: v, sfasa: i * 5 }; setTimeout(() => v.classList.remove('arriva'), 300); }
    const v = P.volti[l]; if (v) { const parla = p.kind === 'choices' ? i === 0 : it.speaker === chi; const espr = parla ? it.expr || '' : v.espr || ''; if (espr !== (v.espr || '')) { v.espr = espr; const c = v.el.firstChild; c.metti(Math.max(0, c.posa), espr); } v.dice = parla && p.kind !== 'choices'; v.el.classList.toggle('zitto', !parla); v.el.classList.toggle('parla', parla); v.el.classList.remove('dice'); }
  });
  const chiParla = Object.values(P.volti).find(v => v && v.chi === it.speaker);
  if (p.kind === 'choices') { P.scatola = null; P.sotto.replaceChildren(el('div', { className: 'scelte' }, p.choices.map(s => btn(s.text, () => { E.choose(corsa.stato, s); avanti(); })))); }
  else if (it.heading) {
    P.scatola = null; P.sotto.replaceChildren(); const t = it.text.split(':'), tit = t.slice(1).join(':').trim() || t[0];
    P.cap = el('button', { type: 'button', className: 'capitolo pagina', onclick: procedi }, Arte.cornice(), el('span', { className: 'fascia' }, el('span', { className: 'finestra piccola' }, el('span', { className: 'vetro' }, D.sfondo(nome))), t.length > 1 && el('span', { className: 'numero' }, el('span', { className: 'solo-voce' }, t[0]), el('span', { 'aria-hidden': 'true' }, t[0].replace(/\s*\d+/, ''))), /\d+/.test(t[0]) && t.length > 1 && el('span', { className: 'cifra', 'aria-hidden': 'true' }, romano(+t[0].match(/\d+/)[0])), Arte.fregio(), el('h2', {}, tit)), el('span', { className: 'tocca' }, 'Tocca per continuare'));
    P.nodo.append(P.cap); P.cap.focus({ preventScroll: true });
  } else {
    // stesso riquadro finché si parla: se continua la stessa persona cambia soltanto il testo
    let b = P.scatola; const tocco = () => { if (P.scritto && !P.scritto.finito()) P.scritto.completa(); else P.procedi(); };
    if (!b || !b.isConnected) { b = P.scatola = el('div', { className: 'carta testo', role: 'button', tabIndex: 0, onclick: tocco, onkeydown: e => { if (frecce(e, b.children[1])) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocco(); } } }, el('div', { className: 'chi px' }), el('div', { className: 'detto' }), el('span', {}), el('div', { className: 'solo-voce', 'aria-live': 'polite' })); b.chiEra = null; P.sotto.replaceChildren(b); }
    const [chi, detto, segno, voce] = b.children, stesso = b.chiEra !== null && b.chiEra === (it.speaker || ''), lato = it.speaker && corsa.palco && corsa.palco.right === it.speaker ? ' da-dx' : ' da-sx';
    b.className = 'carta testo' + (it.speaker ? lato : ' narra') + (stesso ? '' : ' nuovo'); b.chiEra = it.speaker || ''; chi.textContent = it.speaker || ''; chi.hidden = !it.speaker;
    const scossa = () => { if (chiParla) { const v = chiParla.el; v.classList.remove('attacca'); void v.offsetWidth; v.classList.add('attacca'); clearTimeout(v.dopo); v.dopo = setTimeout(() => v.classList.remove('attacca'), 320); } }; if (!stesso && !FERMO) scossa();
    P.procedi = procedi; segno.replaceWith(segnoDi(p.tratto || (p.fermo ? [1, 1] : trattoDi(sc.items, corsa.stato.index)))); voce.textContent = (it.speaker ? it.speaker + ': ' : '') + it.text;
    if (chiParla) chiParla.el.classList.add('dice'); b.classList.remove('finito');
    P.scritto = scrittura(detto, it.text, () => { b.classList.add('finito'); if (chiParla) chiParla.el.classList.remove('dice'); }, it.speaker, scossa);
    const u = Registro[Registro.length - 1]; if (it.text && !(u && u.testo === it.text && u.chi === it.speaker)) { Registro.push({ chi: it.speaker, testo: it.text }); if (Registro.length > 40) Registro.shift(); }
    b.focus({ preventScroll: true });
  }
  P.nodo.style.setProperty('--su', P.sotto.offsetHeight + 'px');
}
function schedaEroe(e, extra) {
  return el('div', { className: 'voce eroe' }, arco(e, corsa && corsa.sfondo), el('span', {}, el('b', { className: 'px' }, e.nome), el('small', { className: 'grado' }, D.bollo(R.segno(e), '', 'Segno: ' + R.SEGNI[R.segno(e)].nome), `${R.CLASSI[e.classe].nome}, liv. ${e.liv}`), el('small', {}, `Vita ${e.stat.pv}, passi ${R.passi(e)} · `, el('i', {}, e.armi.map(a => R.ARMI[a].nome).join(', '))), e.pegno && el('small', { className: 'porta' }, Arte.icona(e.pegno), R.PEGNI[e.pegno].nome)), extra || '');
}
// ---------- la squadra: quattro in campo, gli altri in attesa ----------
// corsa.schiera è l'ordine di preferenza: i primi quattro disponibili combattono. Il capo c'è sempre.
function inCampo(max) {
  const p = corsa.schiera || [], posto = e => { const i = p.indexOf(e.id); return e.capo ? -1 : i < 0 ? 99 : i; };
  return eroiDisponibili().map((e, i) => [e, i]).sort(([a, i], [b, j]) => posto(a) - posto(b) || i - j).map(x => x[0]).slice(0, Math.min(max || 9, R.COSTANTI.inCampo));
}
// Un ritratto con il nome: si usa in piazza, alla fucina e nella squadra.
function persona(e, { sotto, nota, spento, premuto, fermo, classe, onclick }) {
  return el('button', { type: 'button', className: 'persona' + (spento ? ' spento' : '') + (classe ? ' ' + classe : ''), disabled: !!fermo, 'aria-pressed': premuto === undefined ? null : String(!!premuto), 'aria-label': e.nome + (nota === '!' ? ', vuole parlarti' : nota ? ', novità' : ''), onclick }, arco(e, corsa.sfondo), el('b', {}, e.nome), sotto && el('small', {}, sotto), nota ? el('i', { className: nota === '!' ? 'nota' : 'punto' }, nota === '!' ? '!' : '') : '');
}
function schieramento({ max, prova, torna }) {
  const nodo = el('div', { className: 'schieramento' }), salva = () => { if (!prova) salvaCorsa(); }; let scelto = null, cambio = false;
  const disegna = () => {
    const campo = inCampo(max), dentro = id => campo.some(e => e.id === id), attesa = eroiDisponibili().filter(e => !dentro(e.id)), s = scelto && eroiDisponibili().find(e => e.id === scelto);
    const tocca = e => {
      if (cambio && dentro(e.id) !== dentro(scelto)) { const [esce, entra] = dentro(e.id) ? [e.id, scelto] : [scelto, e.id], nuovi = campo.map(x => x.id === esce ? entra : x.id); corsa.schiera = [...nuovi, ...(corsa.schiera || []).filter(i => !nuovi.includes(i) && i !== esce)]; salva(); Suono.fai('unito', .4); scelto = null; cambio = false; }
      else { scelto = scelto === e.id && !cambio ? null : e.id; cambio = false; }
      disegna(); const f = nodo.querySelector('[aria-pressed=true]'); if (f) f.focus({ preventScroll: true });
    };
    const carta = e => persona(e, { sotto: [D.bollo(R.segno(e), '', R.SEGNI[R.segno(e)].nome), e.fasciato ? 'fasciato' : `liv. ${e.liv}`], premuto: scelto === e.id, classe: cambio && dentro(e.id) !== dentro(scelto) && !e.capo ? 'meta' : '', fermo: cambio && e.capo, onclick: () => tocca(e) });
    const vuoti = Math.min(max || 9, R.COSTANTI.inCampo) - campo.length;
    nodo.replaceChildren(el('div', { className: 'testa-elenco' }, el('h3', {}, 'In campo'), el('p', { className: 'tenue' }, `${campo.length} su ${campo.length + vuoti}`)),
      el('div', { className: 'griglia campo' }, campo.map(carta), Array.from({ length: vuoti }, () => el('span', { className: 'persona vuoto' }, el('span', { className: 'busto vuoto' }), el('b', {}, 'Libero')))),
      ...(attesa.length ? [el('div', { className: 'testa-elenco' }, el('h3', {}, 'In attesa'), el('p', { className: 'tenue' }, String(attesa.length))), el('div', { className: 'griglia' }, attesa.map(carta))] : []),
      !s ? el('p', { className: 'tenue' }, attesa.length ? 'Tocca un compagno per vederlo o cambiarlo di posto. Chi aspetta si allena da solo.' : 'Tocca un compagno per vederlo.') : el('div', { className: 'dettaglio', 'aria-live': 'polite' }, cambio ? [el('p', {}, el('b', {}, dentro(s.id) ? `Chi entra al posto di ${s.nome}?` : `Chi esce per far posto a ${s.nome}?`)), btn('Annulla', () => { cambio = false; disegna(); }, 'no')] : [
        el('p', {}, el('b', {}, s.nome), ` ${R.CLASSI[s.classe].nome}, livello ${s.liv}`), el('p', { className: 'tenue' }, `${s.fasciato ? 'È fasciato: comincia la prossima battaglia con tre quarti della vita. ' : ''}Vita ${s.stat.pv}, passi ${R.passi(s)}. ${s.armi.map(a => R.ARMI[a].nome).join(', ')}.`),
        s.pegno && el('p', { className: 'porta' }, Arte.icona(s.pegno), R.PEGNI[s.pegno].nome),
        el('div', { className: 'fianco' }, attesa.length ? s.capo ? el('p', { className: 'tenue' }, 'Guida sempre la squadra') : btn(dentro(s.id) ? 'Metti in attesa' : 'Manda in campo', () => { cambio = true; disegna(); }, 'si') : '', !prova && btn(['Pegno', !s.pegno && (corsa.pegni || []).some(p => R.puoPortare(s.id, p)) ? el('i', { className: 'segnala' }, '!') : ''], () => pegnoDi(s.id, torna)))]));
  };
  disegna(); return nodo;
}
function squadra(torna, assume) { const qui = () => squadra(torna, assume); foglio('Squadra', schieramento({ torna: qui }), el('div', { className: Diario.ce() ? 'fianco tre' : 'fianco' }, btn(['Pegni', pegnoLibero() ? el('i', { className: 'segnala' }, '!') : ''], () => pegni(qui)), btn('Legami', () => Citta.legami(torna || (() => avanti()))), Diario.ce() && btn(['Diario', Diario.novita() ? el('i', { className: 'segnala' }, '!') : ''], () => Diario.apri(qui))), assume && Assunti.mostra() && btn('Arruola un tuo personaggio', () => Arruola(torna)), btn('Chiudi', () => { chiudi(); if (torna) torna(); }, 'no')); }
// L'eroe com'è in questa partita, pronto per essere modificato e salvato.
function eroeInCorsa(id) { return corsa.eroi[id] || (corsa.eroi[id] = R.creaEroe(rosa().find(e => e.id === id))); }
const gradiVisti = () => Object.fromEntries(Object.entries(corsa.legami).filter(([, l]) => l.visti).map(([k, l]) => [k, l.visti]));
const mappaDi = id => id === '~pattuglia' ? R.pattuglia(inCampo(), corsa.visita.seme) : camp.mappe[id];

function prepara(id, prova) {
  const m = mappaDi(id); if (m.corda && !prova) { const st = R.creaBattaglia(camp, id, eroiDisponibili().filter(e => e.capo), { mappa: m, vars: corsa.stato.vars, seme: 1 }); corsa.battaglia = st; salvaCorsa(); return combattimento(st, prova); }
  const tutti = eroiDisponibili(), max = m.partenze.length; // si riparte da chi era in campo l'ultima volta
  const via = btn('Comincia', () => { const vanno = inCampo(max); corsa.schiera = [...vanno.map(e => e.id), ...(corsa.schiera || []).filter(i => !vanno.some(e => e.id === i))]; const st = R.creaBattaglia(camp, id, vanno.map(e => Object.assign({}, e, { pozioni: corsa.cantieri.includes('erbe') ? 3 : 2 })), { mappa: m, vars: corsa.stato.vars, gradi: gradiVisti(), avuti: corsa.avuti, difficolta: difficoltaDi(corsa), clessidreInPiu: corsa.cantieri.includes('campanile') ? 1 : 0, seme: (corsa.seme = (corsa.seme * 31 + 17) | 0) });
    if (!sorpresa && max > 1) { // si scelgono i posti; se la battaglia è la stessa di prima, si riparte da quelli già scelti
      st.schiera = m.partenze.map(p => p.slice()); const ieri = corsa.posti && corsa.posti.mappa === id ? corsa.posti.posti : {};
      for (const u of st.unita) if (u.lato === 'noi' && ieri[u.eroe]) R.scambia(st, u, ...ieri[u.eroe]);
    }
    corsa.battaglia = st; if (!prova) salvaCorsa(); combattimento(st, prova); }, 'si');
  const sorpresa = R.imboscata(m, corsa.stato.vars); via.disabled = !tutti.length;
  const o = m.obiettivo, mm = D.mappa(m.righe); mm.className = 'pianta';
  App.mostra(el('section', { id: 'prepara', className: 'piena' }, el('div', { className: 'scorri foglio-pagina' }, el('p', { className: 'numero' }, 'Prima della battaglia'), el('h2', {}, m.nome), Arte.fregio(),
    el('div', { className: 'ordini' }, mm, el('div', {}, el('h3', {}, 'Obiettivo'), el('p', {}, o.tipo === 'scorta' ? `${(m.scortati || {}).testo || 'Fai passare i carri'}: sono ${m.scorta.length}, e camminano da soli` : o.tipo === 'resisti' ? `Resisti per ${o.turni} turni${m.tieni ? `, e non perdere ${m.tieni.map(t => t.nome.toLowerCase()).join(' e ')}: ne basta uno` : ''}` : R.OBIETTIVI[o.tipo] + (m.entro ? `, entro ${m.entro} turni` : '')), el('h3', {}, 'Nemici'), el('p', {}, `${m.nemici.filter(n => !(n.turno > 1) && R.presente(n, corsa.stato.vars)).length} in campo${m.nemici.some(n => n.turno > 1) ? ', altri in arrivo' : ''}`), el('p', { className: 'segni' }, ...Object.keys(R.SEGNI).flatMap(s => { const n = m.nemici.filter(n => R.presente(n, corsa.stato.vars) && !(n.eroe && (corsa.stato.vars[n.eroe + '_con_noi'] || corsa.stato.vars['caduto_' + n.eroe])) && R.segno(n.eroe ? camp.eroi.find(e => e.id === n.eroe) : n) === s).length; return n ? [D.bollo(s, 'loro', R.SEGNI[s].nome), `×${n}`] : []; })))),
    sorpresa && el('p', { className: 'tenue' }, 'È un’imboscata: non c’è tempo di scegliere i posti.'), schieramento({ max, prova: !!prova, torna: () => prepara(id) })),
    el('div', { className: 'piede' }, prova && btn('Torna all’editor', prova), !prova && btn(R.DIFFICOLTA[difficoltaDi(corsa)].nome, () => foglio('Difficoltà', scegliDifficolta(difficoltaDi(corsa), q => { corsa.difficolta = q; salvaCorsa(); }), btn('Chiudi', () => { chiudi(); prepara(id); }, 'si'))), id === '~pattuglia' && btn('Torna in città', () => avanti()), via)));
}
function combattimento(st, prova) {
  Battaglia(camp, st, (fine, come) => {
    if (come === 'esci') return prova ? prova() : titolo();
    if (come === 'riprova') { const id = st.mappa; corsa.battaglia = null; if (!prova) salvaCorsa(); return prepara(id, prova); }
    if (come === 'ritirata') { corsa.battaglia = null; return avanti(); }
    if (prova) return prova();
    dopoBattaglia(fine, come === 'sconfitta');
  }, s => { if (!prova) { corsa.battaglia = s; if (s.posti) corsa.posti = { mappa: s.mappa, posti: s.posti }; salvaCorsa(); } }, !!prova);
}
const eroeDa = (u, fasciato) => Object.assign({ id: u.eroe, eroe: u.eroe, nome: u.nome, classe: u.classe, liv: u.liv, exp: u.exp, stat: u.stat, armi: u.armi, arma: 0, pozioni: 2, sprite: u.sprite, pegno: u.pegno, ...(u.figura ? { figura: u.figura } : null), capo: !!(camp.eroi.find(e => e.id === u.eroe) || {}).capo }, fasciato ? { fasciato: 1 } : {});
function dopoBattaglia(st, persa) {
  const vars = corsa.stato.vars; Object.assign(vars, st.vars, { turni: st.turno, caduti: st.caduti.length });
  for (const u of st.unita) if (u.lato === 'noi' && u.eroe) { corsa.eroi[u.eroe] = eroeDa(u); }
  for (const e of Object.values(corsa.eroi)) delete e.fasciato; // chi era fasciato ha avuto il tempo di riprendersi
  for (const u of st.aterra || []) if (u.eroe) corsa.eroi[u.eroe] = eroeDa(u, true); // chi cade tiene quello che ha imparato, ma torna fasciato
  for (const id of st.caduti) { vars['caduto_' + id] = 1; const e = rosa().find(x => x.id === id); if (!corsa.clemente && e && !e.capo && !corsa.persi.includes(id)) corsa.persi.push(id); }
  for (const k in st.punti || {}) if (Citta.coppia(k)) { const l = corsa.legami[k] = corsa.legami[k] || { punti: 0, visti: 0 }; l.punti += st.punti[k]; }
  if (!persa) { const via = new Set(st.unita.filter(u => u.lato === 'noi' && u.eroe).map(u => u.eroe)), su = R.riposo(eroiDisponibili().filter(e => !via.has(e.id) && !st.caduti.includes(e.id)).map(e => eroeInCorsa(e.id)), st.unita.filter(u => via.has(u.eroe)), corsa.seme); if (su.length) avviso(`Chi aspettava si è allenato: ${su.map(e => e.nome).join(', ')}, un livello in più`); }
  for (const x of st.presi || []) if (ricevi(x.pegno, st.mappa === '~pattuglia' ? '' : x.da)) daVedere.push(x.pegno);
  corsa.battaglia = null;
  const m = mappaDi(st.mappa) || {}; if (!persa) vars.rintocchi = (vars.rintocchi || 0) + Math.round((m.premio || 0) / ((st.tieni || []).some(t => t.persa) ? 2 : 1));
  if (st.mappa === '~pattuglia') { corsa.visita.pattuglia = true; return avanti(); }
  if (persa && storia.scenes[m.sconfitta]) { corsa.stato.scene = m.sconfitta; corsa.stato.index = 0; } else corsa.stato.index++;
  avanti();
}
// Testata delle schede di fine: campanella, scritta piccola, fregio e titolo.
const testata = (sopra, tit) => el('div', { className: 'testata' }, el('p', { className: 'numero' }, sopra), el('h2', {}, tit), Arte.fregio());
const elencoFinali = (tutti, trovati, vuoto) => el('div', { className: 'vetrate piccole' }, tutti.map(e => vetrata(e, trovati.includes(e.id), vuoto)));
function finale(it) {
  if (camp.prosegue) return primaParte(it);
  const amici = (camp.legami || []).filter(l => l.epilogo && (corsa.legami[R.chiave(l.a, l.b)] || {}).visti >= 3 && !corsa.persi.includes(l.a) && !corsa.persi.includes(l.b));
  const f = finali(camp.id); if (it.id && !f.includes(it.id)) { f.push(it.id); Mem.scrivi('finali-' + camp.id, f); } Mem.togli(chiaveCorsa(posto));
  Suono.brano('finale'); const c = fondale(corsa.sfondo);
  App.mostra(el('section', { className: 'piena fine-storia' }, c, el('div', { className: 'velo-fine', 'aria-hidden': 'true' }), el('div', { className: 'carta pila scorri fine' }, testata('Finale', it.title), ...amici.map(l => el('p', { style: 'margin:0' }, l.epilogo)), elencoFinali(storia.endings, f, '???'), btn('Torna al titolo', () => titolo(), 'si'))));
}

// Che fine hanno fatto i compagni con cui si è legato di più, in questo finale.
function epiloghi(t) {
  const e = (camp.epiloghi || {})[t]; if (!e) return [];
  return Object.keys(e).filter(k => (corsa.legami[R.chiave(...k.split('-'))] || {}).visti >= 3 && !k.split('-').some(i => corsa.persi.includes(i))).map(k => el('p', { style: 'margin:0' }, e[k]));
}
// La storia non è finita: la partita resta salvata, e si può tornare all'ultima scelta.
function primaParte(it) {
  Suono.brano(((camp.musiche || {}).finali || {})[it.title] || 'finale');
  const f = finali(camp.id); if (it.id && !f.includes(it.id)) { f.push(it.id); Mem.scrivi('finali-' + camp.id, f); }
  App.mostra(el('section', { className: 'piena fine-storia' }, fondale(corsa.sfondo), el('div', { className: 'velo-fine', 'aria-hidden': 'true' }), el('div', { className: 'carta pila scorri fine' }, testata((camp.compiuti || {})[it.title] ? 'Finale' : 'Per ora la storia si ferma qui', it.title), el('p', { style: 'margin:0' }, (camp.compiuti || {})[it.title] || (camp.continua || {})[it.title] || 'La strada comincia qui. Il capitolo 5 non è ancora scritto: la partita resta salvata, e ripartirà da questo punto.'),
    ...epiloghi(it.title),
    elencoFinali(finaliVeri(), f, 'Non ancora trovato'), btn('Torna all’ultima scelta', () => { const v = corsa.stato.vars; if (corsa.bivio) corsa.stato.vars = Object.assign(R.copia(corsa.bivio), Object.fromEntries(Object.entries(v).filter(([k]) => k === 'rintocchi' || k.startsWith('legame_')))); corsa.stato.scene = camp.prosegue; corsa.stato.index = 0; corsa.palco = null; if (Diario.ce()) Diario.dimentica(corsa, storia, camp.prosegue); avanti(); }), Diario.ce() && btn('Il diario', () => Diario.apri(null, 'giorni')), btn('Torna al titolo', () => titolo(), 'si'))));
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !self.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
// Aperto da Claude: se la pagina si aggiorna, la partita riparte dal salvataggio sul dispositivo.
D.pronto.then(() => Sfondi.carica()).then(() => titolo());
