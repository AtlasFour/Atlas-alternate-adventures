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
  foglio('Crediti', el('p', { style: 'margin:0' }, el('b', {}, 'Personaggi, storia e regole: '), 'La nona campana.'),
    el('p', { style: 'margin:0' }, el('b', {}, 'Terreni, alberi, case e oggetti: '), 'Liberated Pixel Cup, revisione di Eliza Wyatt (DeathsDarling) con opere di Lanea Zimmerman (Sharm), Hyptosis, Demetrius, BlueCarrot16, YuriNikolai e Richard Kettering (Jetrel). Licenza OGA-BY 3.0, con ritagli e modifiche. github.com/ElizaWy/LPC'),
    el('p', { style: 'margin:0' }, el('b', {}, 'Panorami: '), 'Luis Zuno (ansimuz), pubblico dominio CC0, ricomposti con alberi e case della stessa raccolta.'), el('p', { style: 'margin:0' }, el('b', {}, 'Caratteri: '), 'Pixelify Sans e Atkinson Hyperlegible.'), btn('Chiudi', chiudi, 'si'));
}
// "Capitolo 5: Il posto a tavola" di una partita salvata: è l'ultimo titolo di capitolo prima della scena in cui si trova.
function doveSiamo(c) {
  const capi = storia.order.filter(id => storia.scenes[id].items.some(i => i.heading && /^Capitolo/.test(i.text))), qui = storia.order.indexOf(c.stato.scene);
  const id = capi.filter(k => storia.order.indexOf(k) <= qui).pop(); return id ? storia.scenes[id].items.find(i => i.heading && /^Capitolo/.test(i.text)).text : 'L’inizio';
}
const stradaDi = c => ((camp.strade || []).find(s => s.id === String(c.stato.vars.strada || '')) || {}).nome;
function schedaPartita(c) {
  const [cap, nome] = doveSiamo(c).split(/:\s*/), liv = Math.max(1, ...Object.values(c.eroi || {}).map(e => e.liv));
  return { cap, nome: nome || '', sotto: [stradaDi(c), `livello ${liv}`, c.quando && new Date(c.quando).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })].filter(Boolean).join(' · ') };
}
function titolo(id) {
  camp = App.campagna(id || (camp && camp.id) || Mem.leggi('ultima', CAMPAGNA.id)) || CAMPAGNA; Mem.scrivi('ultima', camp.id);
  storia = leggiStoria(camp).story; const tutte = partite().filter(x => x.c), ultima = tutte.slice().sort((a, b) => (b.c.quando || 0) - (a.c.quando || 0))[0], veri = finaliVeri(), f = finali(camp.id).filter(x => veri.some(e => e.id === x));
  const c = fondale('torre'), s = ultima && schedaPartita(ultima.c);
  const carta = el('div', { className: 'menu pila' },
    s && el('button', { type: 'button', className: 'si continua', onclick: () => apri(ultima.n) }, el('b', {}, 'Continua'), el('span', {}, s.nome ? `${s.cap} · ${s.nome}` : s.cap), el('small', {}, s.sotto)),
    btn('Nuova partita', nuova, s ? '' : 'si'),
    el('div', { className: 'due' }, tutte.length > 1 || (camp.capitoli && tutte.length) ? btn('Partite', scegliPartita) : '', camp.capitoli ? btn('Capitoli', scegliCapitolo) : '', btn(`Finali ${f.length}/${veri.length}`, mostraFinali), btn('Altro', altro)));
  const nodo = App.mostra(el('section', { id: 'titolo', className: 'piena' }, c, el('div', { className: 'insegna' }, el('h1', {}, camp.titolo), camp.id !== CAMPAGNA.id && camp.descrizione ? el('p', {}, camp.descrizione) : el('p', {}, 'Una valle, otto campane, quattro strade.')), el('div', { className: 'fila', 'aria-hidden': 'true' }, camp.eroi.filter(e => !e.cond || (camp.dallInizio || []).includes(e.id)).slice(0, 5).map(e => Sprite.copia(e))), carta));
  nodo.style.setProperty('--su', carta.offsetHeight + 18 + 'px');
}
const finaliVeri = () => storia.endings.filter(e => !(camp.continua || {})[e.title]);
function apri(n) { posto = n; corsa = Mem.leggi(chiaveCorsa(n), null); chiudi(); if (corsa) riprendi(); else titolo(); }
function altro() {
  foglio('Altro', el('div', { className: 'pila' }, btn('Opzioni', opzioni), btn('Editor delle storie', () => { chiudi(); Editor(camp); }), btn('Altre storie', scegliCampagna), btn('Crediti', crediti)), btn('Chiudi', chiudi, 'no'));
}
function opzioni() {
  const segna = () => Mem.scrivi('opzioni', Opz), casella = (t, k) => el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: Opz[k], onchange: e => { Opz[k] = e.target.checked; segna(); } }), t);
  const scelta = (t, k, voci) => el('label', { className: 'scelta' }, t, el('select', { onchange: e => { Opz[k] = e.target.value; segna(); } }, Object.entries(voci).map(([v, n]) => el('option', { value: v, selected: Opz[k] === v }, n))));
  foglio('Opzioni', el('div', { className: 'due' }, scelta('Scontri', 'scontri', { riquadro: 'In un riquadro', grande: 'A schermo grande', mappa: 'Solo sulla mappa' }), scelta('Quali mostrare', 'scontriDi', { tutti: 'Tutti', miei: 'Solo i miei attacchi' }), scelta('Squadra', 'fila', { basso: 'In basso', lato: 'Di lato' })), casella('Animazioni veloci', 'veloce'), casella('Passa il turno da solo quando hanno agito tutti', 'passa'), btn('Fatto', chiudi, 'si'));
}
function mostraFinali() {
  const f = finali(camp.id);
  foglio('Finali', el('div', { className: 'elenco' }, finaliVeri().map(e => { const si = f.includes(e.id), s = (camp.strade || []).find(s => (s.finali || []).includes(e.title)); return el('div', { className: 'voce finale' + (si ? ' trovato' : '') }, el('span', {}, el('b', {}, si ? e.title : 'Non ancora trovato'), s && el('div', { className: 'tenue' }, si ? s.nome : 'Una delle quattro strade'))); })), el('p', { className: 'tenue', style: 'margin:0' }, 'Dopo un finale la partita resta salvata: puoi tornare alla grande scelta e provare un’altra strada.'), btn('Chiudi', chiudi, 'si'));
}
function scegliPartita() {
  foglio('Partite', el('div', { className: 'elenco' }, partite().map(({ n, c }) => { if (!c) return el('div', { className: 'voce tenue' }, `Posto ${n}: vuoto`); const s = schedaPartita(c); return el('div', { style: 'display:grid;grid-template-columns:1fr auto;gap:6px' }, el('button', { type: 'button', className: 'voce', onclick: () => apri(n) }, el('span', {}, el('b', {}, s.nome || s.cap), el('div', { className: 'tenue' }, [s.nome && s.cap, s.sotto].filter(Boolean).join(' · ')))), btn('Elimina', () => conferma('Eliminare la partita?', `${s.cap}${s.nome ? ': ' + s.nome : ''}. Non si può recuperare.`, 'Elimina', () => { Mem.togli(chiaveCorsa(n)); titolo(); }), 'no')); })), btn('Chiudi', chiudi, 'si'));
}
// Trova un posto per una partita nuova: il primo vuoto, oppure quello che il giocatore decide di sostituire.
function trovaPosto(poi) {
  const n = libero(); if (n) return poi(n);
  foglio('I tre posti sono pieni', el('p', { style: 'margin:0' }, 'Quale partita sostituisco?'), el('div', { className: 'elenco' }, partite().map(({ n, c }) => { const s = schedaPartita(c); return el('button', { type: 'button', className: 'voce', onclick: () => poi(n) }, el('span', {}, el('b', {}, s.nome || s.cap), el('div', { className: 'tenue' }, [s.cap, s.sotto].join(' · ')))); })), btn('Annulla', chiudi, 'no'));
}
// Cominciare da un capitolo: squadra e ricordi già pronti, in una partita a parte.
function scegliCapitolo() {
  const gruppi = [...new Set(camp.capitoli.map(k => k.strada || ''))];
  foglio('Capitoli', el('p', { style: 'margin:0' }, 'Comincia da dove vuoi, con una squadra già pronta. È una partita a parte: le altre restano.'), ...gruppi.flatMap(g => [el('h3', {}, g || 'La strada comune'), el('div', { className: 'elenco' }, camp.capitoli.filter(k => (k.strada || '') === g).map(k => btn(k.nome, () => trovaPosto(n => daCapitolo(k, n)), 'capo')))]), btn('Chiudi', chiudi, 'no'));
}
function daCapitolo(k, n) {
  posto = n; const stato = E.newState(storia); stato.scene = k.scena; stato.index = 0; Object.assign(stato.vars, camp.ricordi || {}, k.vars || {}); corsa = nuovaCorsa(stato, true);
  for (const e of eroiDisponibili()) { const u = R.cresciuto(R.creaEroe(camp.eroi.find(x => x.id === e.id)), k.liv, corsa.seme % 1000); if (k.liv >= 8 && R.puoPromuovere(u)) R.promuovi(u, R.promozioni(u.classe)[0]); corsa.eroi[e.id] = u; }
  stato.vars.rintocchi = 120 + k.liv * 25; if (k.liv > 5) corsa.cantieri = ['fucina']; chiudi(); salvaCorsa(); avanti();
}
const nuovaCorsa = (stato, clemente) => ({ v: 3, nomi: 2, stato, eroi: {}, persi: [], clemente, battaglia: null, palco: null, legami: {}, cantieri: [], visita: null, seme: Math.random() * 1e9 | 0 });
function scegliCampagna() {
  foglio('Storie', el('div', { className: 'elenco' }, App.campagne().map(c => el('button', { type: 'button', className: 'voce', onclick: () => { chiudi(); titolo(c.id); } }, Sprite.copia(c.eroi.find(e => e.capo) || c.eroi[0]), el('span', {}, el('b', {}, c.titolo), el('div', { className: 'tenue' }, `${Object.keys(c.mappe).length} battaglie · ${c.id === CAMPAGNA.id ? 'compresa nel gioco' : 'tua'}`))))),
    btn('Importa una storia', () => Editor.importa()), btn('Chiudi', chiudi, 'no'));
}
function nuova() {
  const via = clemente => () => trovaPosto(n => { chiudi(); posto = n; corsa = nuovaCorsa(E.newState(storia), clemente); salvaCorsa(); avanti(); });
  foglio('Se un compagno cade', el('div', { className: 'pila' }, btn('Si riprende dopo la battaglia', via(true), 'si'), btn('Resta ferito e non combatte più', via(false))), el('p', { className: 'tenue' }, 'Se cade il capo squadra la battaglia è persa in ogni caso. Hai tre clessidre a battaglia per tornare indietro di una mossa.'), btn('Indietro', chiudi, 'no'));
}
function riprendi() { if (!corsa.v) for (const id of camp.dallInizio || []) corsa.stato.vars[id + '_con_noi'] = 1;
  if (camp.id === CAMPAGNA.id && !corsa.nomi) corsa = Aspetti.rinomina(corsa); // partita cominciata con i nomi vecchi
  if ((corsa.v || 0) < 2) for (const e of [...Object.values(corsa.eroi || {}), ...((corsa.battaglia || {}).unita || []), ...((corsa.battaglia || {}).rinforzi || [])]) if (e.stat) { e.stat.pv += 4; if (e.pv) e.pv += 4; } // con le armi più leggere tutti hanno più vita
  if ((corsa.v || 0) < 3) for (const e of [...Object.values(corsa.eroi || {}), ...((corsa.battaglia || {}).unita || []).filter(u => u.lato === 'noi' && u.eroe)]) if (e.stat) { e.stat.pv = Math.max(1, Math.round(e.stat.pv * R.COSTANTI.nostre.vita)); if (e.pv) e.pv = Math.min(e.pv, e.stat.pv); } // la squadra ha un decimo di vita in meno
  corsa.v = 3; corsa.legami = corsa.legami || {}; corsa.cantieri = corsa.cantieri || []; if ((camp.traslochi || {})[corsa.stato.scene]) { corsa.stato.scene = camp.traslochi[corsa.stato.scene]; corsa.stato.index = 0; corsa.battaglia = null; } if (corsa.battaglia && corsa.battaglia.mappa !== '~pattuglia' && !camp.mappe[corsa.battaglia.mappa]) corsa.battaglia = null;
  if (!storia.scenes[corsa.stato.scene]) { avviso('La storia è cambiata: si riparte dall’inizio'); corsa.stato = E.newState(storia); } if (corsa.battaglia) return combattimento(corsa.battaglia); avanti(); }

function avanti() {
  if (camp.prosegue && corsa.stato.scene === camp.prosegue && !corsa.stato.index) corsa.bivio = R.copia(corsa.stato.vars); // chi torna qui da un finale riparte con i ricordi di allora
  const p = E.step(storia, corsa.stato); arrivi(); salvaCorsa();
  if (p.kind === 'text' && p.item.battaglia) return prepara(p.item.battaglia);
  if (p.kind === 'text' && p.item.citta === 'citta_torna') { corsa.stato.scene = corsa.ritorno; corsa.stato.index = 0; return avanti(); } // fine di un incontro cominciato in città o in una sosta
  if (p.kind === 'text' && p.item.citta) return Citta(p.item.citta);
  if (p.kind === 'end') return finale(p.item);
  scena(p);
}
// Chi si è appena unito parte vicino al livello degli altri, e il gioco lo annuncia.
function arrivi() {
  const ora = eroiDisponibili(), noti = corsa.noti || ora.map(e => e.id), nuovi = ora.filter(e => !noti.includes(e.id)), vecchi = ora.filter(e => noti.includes(e.id));
  for (const e of nuovi) { corsa.eroi[e.id] = R.cresciuto(e, // chi torna dopo essere stato via recupera il livello perso
     Math.round(vecchi.reduce((a, x) => a + x.liv, 0) / Math.max(1, vecchi.length)) - 1, corsa.seme); avviso(`${e.nome} ${corsa.eroi[e.id] && corsa.passati && corsa.passati.includes(e.id) ? 'torna nella' : 'si unisce alla'} squadra`); }
  corsa.noti = ora.map(e => e.id); corsa.passati = [...new Set([...(corsa.passati || []), ...corsa.noti])];
}
function eroiDisponibili() {
  return camp.eroi.filter(e => !corsa.stato.vars[e.id + '_via'] && (!e.cond || corsa.stato.vars[e.cond.toLowerCase()]) && !corsa.persi.includes(e.id)).map(e => corsa.eroi[e.id] || R.creaEroe(e));
}
// Chi parla: prima chi si chiama proprio così, poi chi porta quel nome insieme a un titolo («Capitana Ardreth»).
function perNome(n) {
  const k = n.toLowerCase(), uguale = e => e.nome && e.nome.toLowerCase() === k, nemici = Object.values(camp.mappe).flatMap(m => [...m.nemici, ...(m.scorta || [])]).filter(x => x.nome), qui = Object.values((camp.citta || {}).campi || {}).flatMap(c => c.gente || []);
  return Object.values((corsa && corsa.eroi) || {}).find(uguale) || camp.eroi.find(uguale) || [...((camp.citta || {}).gente || []), ...(camp.comparse || []), ...qui].filter(e => !e.id).find(uguale) || nemici.find(uguale) || nemici.find(x => x.nome.toLowerCase().split(/\s+/).includes(k));
}

// Un dialogo a sé (legami, abitanti): stesse righe della storia, poi si torna dov'eravamo.
function dialogo(testo, sfondo, poi) {
  const story = E.parse('=== d\n' + testo).story, voci = story.scenes.d.items.filter(i => i.type === 'text'); let i = 0, palco = null; const prima = [corsa.palco, corsa.sfondo];
  const passo = () => { const it = voci[i++]; if (!it) { [corsa.palco, corsa.sfondo] = prima; return poi(); } palco = E.nextStage(palco, it, storia.meta.protagonista); corsa.palco = palco; scena({ kind: 'text', item: it, sfondo, procedi: passo, fermo: true }); };
  passo();
}
function scena(p) {
  const it = p.item || {}, sc = storia.scenes[corsa.stato.scene], nome = p.sfondo || (sc && sc.background) || corsa.sfondo || 'torre'; if (!p.fermo && nome !== corsa.sfondo) corsa.palco = null; corsa.sfondo = nome; // luogo nuovo: chi c'era prima esce di scena
  if (p.kind === 'text' && !p.fermo) corsa.palco = E.nextStage(corsa.palco, it, storia.meta.protagonista);
  const c = fondale(nome);
  const volti = ['left', 'right'].map((l, i) => { const chi = corsa.palco && corsa.palco[l], u = chi && perNome(chi); if (!u) return null; const v = Sprite.volto(u, i === 1); v.className = `volto ${i ? 'dx' : 'sx'}${it.speaker === chi ? '' : ' zitto'}`; return v; });
  const procedi = p.procedi || (() => { corsa.stato.index++; avanti(); });
  const barra = el('div', { className: 'barra' }, btn('Titolo', () => titolo()), p.fermo ? '' : btn('Squadra', squadra));
  let sotto;
  if (p.kind === 'choices') sotto = el('div', { className: 'scelte' }, p.choices.map(s => btn(s.text, () => { E.choose(corsa.stato, s); avanti(); })));
  else if (!it.heading) sotto = el('div', { className: 'carta testo', role: 'button', tabIndex: 0, 'aria-live': 'polite', onclick: procedi, onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); procedi(); } } }, it.speaker && el('div', { className: 'chi px' }, it.speaker), el('div', {}, it.text));
  const nodo = App.mostra(el('section', { id: 'storia', className: 'piena' }, c, ...volti.filter(Boolean), sotto || '', it.heading && el('button', { type: 'button', className: 'capitolo', style: 'border:0;border-radius:0', onclick: procedi }, ...(t => [t.length > 1 && el('p', {}, t[0]), el('h2', {}, t.slice(1).join(':').trim() || t[0])])(it.text.split(':')), el('p', { style: 'font-size:15px;margin-top:20px' }, 'Tocca per continuare')), barra));
  if (sotto) { nodo.style.setProperty('--su', sotto.offsetHeight + 4 + 'px'); if (p.kind === 'text') sotto.focus({ preventScroll: true }); }
}
function schedaEroe(e, extra) {
  return el('div', { className: 'voce', style: 'border:2px solid var(--riga);border-radius:4px' }, Sprite.copia(e), el('span', {}, el('b', {}, e.nome), el('div', { className: 'tenue' }, D.bollo(R.segno(e), '', 'Segno: ' + R.SEGNI[R.segno(e)].nome), ` ${R.CLASSI[e.classe].nome}, livello ${e.liv} · vita ${e.stat.pv}`), el('div', { className: 'tenue' }, e.armi.map(a => R.ARMI[a].nome).join(', '))), extra || '');
}
function squadra() { foglio('Squadra', el('div', { className: 'elenco' }, eroiDisponibili().map(e => schedaEroe(e))), btn('Legami', () => Citta.legami(() => avanti())), btn('Chiudi', chiudi, 'si')); }
// L'eroe com'è in questa partita, pronto per essere modificato e salvato.
function eroeInCorsa(id) { return corsa.eroi[id] || (corsa.eroi[id] = R.creaEroe(camp.eroi.find(e => e.id === id))); }
const gradiVisti = () => Object.fromEntries(Object.entries(corsa.legami).filter(([, l]) => l.visti).map(([k, l]) => [k, l.visti]));
const mappaDi = id => id === '~pattuglia' ? R.pattuglia(eroiDisponibili(), corsa.visita.seme) : camp.mappe[id];

function prepara(id, prova) {
  const m = mappaDi(id); if (m.corda && !prova) { const st = R.creaBattaglia(camp, id, eroiDisponibili().filter(e => e.capo), { mappa: m, vars: corsa.stato.vars, seme: 1 }); corsa.battaglia = st; salvaCorsa(); return combattimento(st, prova); }
  const tutti = eroiDisponibili(), max = m.partenze.length, prima = corsa.schiera || [], scelti = new Set(tutti.sort((a, b) => b.capo - a.capo || prima.includes(b.id) - prima.includes(a.id)).slice(0, max).map(e => e.id)); // si riparte da chi era in campo l'ultima volta
  const via = btn('Comincia', () => { if (id !== '~pattuglia' && !prova) corsa.schiera = [...scelti]; const st = R.creaBattaglia(camp, id, tutti.filter(e => scelti.has(e.id)).map(e => Object.assign({}, e, { pozioni: corsa.cantieri.includes('erbe') ? 3 : 2 })), { mappa: m, vars: corsa.stato.vars, gradi: gradiVisti(), clessidre: R.COSTANTI.clessidre + (corsa.cantieri.includes('campanile') ? 1 : 0), seme: (corsa.seme = (corsa.seme * 31 + 17) | 0) }); corsa.battaglia = st; if (!prova) salvaCorsa(); combattimento(st, prova); }, 'si');
  const conto = el('p', { className: 'tenue' }), agg = () => { conto.textContent = `In campo ${scelti.size} su ${Math.min(max, tutti.length)}`; via.disabled = !scelti.size; }; agg();
  const o = m.obiettivo, mm = D.mappa(m.righe); mm.style.cssText = 'width:112px;border:3px solid var(--legno);border-radius:4px;align-self:start';
  App.mostra(el('section', { className: 'piena scorri', style: 'background:var(--carta);padding:calc(14px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));align-content:start;gap:12px' },
    el('h2', { style: 'font-size:32px' }, m.nome), el('div', { style: 'display:flex;gap:14px' }, mm, el('div', {}, el('h3', {}, 'Obiettivo'), el('p', {}, o.tipo === 'scorta' ? `${(m.scortati || {}).testo || 'Fai passare i carri'}: sono ${m.scorta.length}, e camminano da soli` : o.tipo === 'resisti' ? `Resisti per ${o.turni} turni` : R.OBIETTIVI[o.tipo] + (m.entro ? `, entro ${m.entro} turni` : '')), el('h3', {}, 'Nemici'), el('p', {}, `${m.nemici.filter(n => !(n.turno > 1) && R.presente(n, corsa.stato.vars)).length} in campo${m.nemici.some(n => n.turno > 1) ? ', altri in arrivo' : ''}`), el('p', { className: 'segni' }, ...Object.keys(R.SEGNI).flatMap(s => { const n = m.nemici.filter(n => R.presente(n, corsa.stato.vars) && !(n.eroe && (corsa.stato.vars[n.eroe + '_con_noi'] || corsa.stato.vars['caduto_' + n.eroe])) && R.segno(n.eroe ? camp.eroi.find(e => e.id === n.eroe) : n) === s).length; return n ? [D.bollo(s, 'loro', R.SEGNI[s].nome), `×${n}`] : []; })))),
    conto, tutti.length > max && el('p', { className: 'tenue', style: 'margin:0' }, 'Tocca la casella per scegliere chi viene.'), el('div', { className: 'elenco' }, tutti.map(e => { const b = el('input', { type: 'checkbox', checked: scelti.has(e.id), disabled: e.capo, 'aria-label': 'Porta ' + e.nome, style: 'width:24px;height:24px;min-height:0', onchange: () => { if (b.checked && scelti.size >= max) { b.checked = false; avviso('Non ci sono altri posti'); } else scelti[b.checked ? 'add' : 'delete'](e.id); agg(); } }); return schedaEroe(e, b); })), via, prova && btn('Torna all’editor', prova), id === '~pattuglia' && btn('Torna in città', () => avanti())));
}
function combattimento(st, prova) {
  Battaglia(camp, st, (fine, come) => {
    if (come === 'esci') return prova ? prova() : titolo();
    if (come === 'riprova') { const id = st.mappa; corsa.battaglia = null; if (!prova) salvaCorsa(); return prepara(id, prova); }
    if (come === 'ritirata') { corsa.battaglia = null; return avanti(); }
    if (prova) return prova();
    dopoBattaglia(fine, come === 'sconfitta');
  }, s => { if (!prova) { corsa.battaglia = s; salvaCorsa(); } }, !!prova);
}
function dopoBattaglia(st, persa) {
  const vars = corsa.stato.vars; Object.assign(vars, st.vars, { turni: st.turno, caduti: st.caduti.length });
  for (const u of st.unita) if (u.lato === 'noi' && u.eroe) { corsa.eroi[u.eroe] = { id: u.eroe, eroe: u.eroe, nome: u.nome, classe: u.classe, liv: u.liv, exp: u.exp, stat: u.stat, armi: u.armi, arma: 0, pozioni: 2, sprite: u.sprite, capo: !!(camp.eroi.find(e => e.id === u.eroe) || {}).capo }; }
  for (const id of st.caduti) { vars['caduto_' + id] = 1; const e = camp.eroi.find(x => x.id === id); if (!corsa.clemente && e && !e.capo && !corsa.persi.includes(id)) corsa.persi.push(id); }
  for (const k in st.punti || {}) if (Citta.coppia(k)) { const l = corsa.legami[k] = corsa.legami[k] || { punti: 0, visti: 0 }; l.punti += st.punti[k]; }
  corsa.battaglia = null;
  const m = mappaDi(st.mappa) || {}; if (!persa) vars.rintocchi = (vars.rintocchi || 0) + (m.premio || 0);
  if (st.mappa === '~pattuglia') { corsa.visita.pattuglia = true; return avanti(); }
  if (persa && storia.scenes[m.sconfitta]) { corsa.stato.scene = m.sconfitta; corsa.stato.index = 0; } else corsa.stato.index++;
  avanti();
}
function finale(it) {
  if (camp.prosegue) return primaParte(it);
  const amici = (camp.legami || []).filter(l => l.epilogo && (corsa.legami[R.chiave(l.a, l.b)] || {}).visti >= 3 && !corsa.persi.includes(l.a) && !corsa.persi.includes(l.b));
  const f = finali(camp.id); if (it.id && !f.includes(it.id)) { f.push(it.id); Mem.scrivi('finali-' + camp.id, f); } Mem.togli(chiaveCorsa(posto));
  const c = fondale(corsa.sfondo);
  App.mostra(el('section', { className: 'piena', style: 'align-content:end;padding:16px' }, c, el('div', { className: 'carta pila scorri', style: 'position:relative;max-height:88dvh' }, el('p', { className: 'tenue', style: 'margin:0' }, 'Finale'), el('h2', { style: 'font-size:34px' }, it.title), ...amici.map(l => el('p', { style: 'margin:0' }, l.epilogo)), el('ul', { style: 'margin:0;padding-left:20px' }, storia.endings.map(e => el('li', {}, f.includes(e.id) ? e.title : '???'))), btn('Torna al titolo', () => titolo(), 'si'))));
}

// Che fine hanno fatto i compagni con cui si è legato di più, in questo finale.
function epiloghi(t) {
  const e = (camp.epiloghi || {})[t]; if (!e) return [];
  return Object.keys(e).filter(k => (corsa.legami[R.chiave(...k.split('-'))] || {}).visti >= 3 && !k.split('-').some(i => corsa.persi.includes(i))).map(k => el('p', { style: 'margin:0' }, e[k]));
}
// La storia non è finita: la partita resta salvata, e si può tornare all'ultima scelta.
function primaParte(it) {
  const f = finali(camp.id); if (it.id && !f.includes(it.id)) { f.push(it.id); Mem.scrivi('finali-' + camp.id, f); }
  App.mostra(el('section', { className: 'piena', style: 'align-content:end;padding:16px' }, fondale(corsa.sfondo), el('div', { className: 'carta pila scorri', style: 'position:relative;max-height:88dvh' }, el('p', { className: 'tenue', style: 'margin:0' }, (camp.compiuti || {})[it.title] ? 'Finale' : 'Per ora la storia si ferma qui'), el('h2', { style: 'font-size:34px' }, it.title), el('p', { style: 'margin:0' }, (camp.compiuti || {})[it.title] || (camp.continua || {})[it.title] || 'La strada comincia qui. Il capitolo 5 non è ancora scritto: la partita resta salvata, e ripartirà da questo punto.'),
    ...epiloghi(it.title),
    el('ul', { style: 'margin:0;padding-left:20px' }, finaliVeri().map(e => el('li', {}, f.includes(e.id) ? e.title : 'Un finale non ancora trovato'))), btn('Torna all’ultima scelta', () => { const v = corsa.stato.vars; if (corsa.bivio) corsa.stato.vars = Object.assign(R.copia(corsa.bivio), Object.fromEntries(Object.entries(v).filter(([k]) => k === 'rintocchi' || k.startsWith('legame_')))); corsa.stato.scene = camp.prosegue; corsa.stato.index = 0; corsa.palco = null; avanti(); }), btn('Torna al titolo', () => titolo(), 'si'))));
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !self.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
// Aperto da Claude: se la pagina si aggiorna, la partita riparte dal salvataggio sul dispositivo.
D.pronto.then(() => titolo());
