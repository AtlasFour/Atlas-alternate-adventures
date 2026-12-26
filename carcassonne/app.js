{
const C = window.CARCA, L = window.LOGICA, D = window.DISEGNI, K = 'carca-stato', KF = 'carca-foto';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const h = x => String(x ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const SCHEDE = [['partita', 'Partita'], ['regole', 'Regole'], ['punti', 'Punti'], ['storico', 'Storico'], ['scatole', 'Scatole']];
const TIPI = [['strada', 'Strada'], ['citta', 'Città'], ['monastero', 'Monastero'], ['campo', 'Campo'], ['fienile', 'Fienile', 'abb-fien'], ['altro', 'Altro']];
const TITOLI = { 'Big Box': 'Big Box 2017', Base: 'Gioco base' };
const FILTRI = { prep: ['Prepara', ['prep']], turno: ['Turno', ['inizio', 'tessera', 'meeple']], punti: ['Punti', ['punti']], fine: ['Fine', ['fine']] };
const DOVE = [['partita', 'Questa partita'], ['mie', 'Le nostre'], ['tutte', 'Tutte']];
const CORTE = { prep: 'Prepara', inizio: 'Inizio', tessera: 'Tessera', meeple: 'Meeple', punti: 'Punti', fine: 'Fine' };
const leggi = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const scrivi = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch (e) { return false; } };

let S, rotto = leggi(K + '-rotto') || '', salvo = true;
{
  const t = leggi(K);
  try { S = L.leggiBackup(t); } catch (e) { S = L.statoIniziale(); if (t) { rotto = t; scrivi(K + '-rotto', t); } }
}
let foto = null; try { foto = JSON.parse(leggi(KF)); } catch (e) { /* foto illeggibile: si ricarica */ }
if (!foto || !/^data:image\/jpeg;base64,/.test(foto.img) || !Array.isArray(foto.p)) foto = null;
const U = { sch: 'partita', cerca: '', fase: '', dove: 'partita', scat: '', vista: 'segna', aggiungi: false, opz: false, nomeg: '', finale: false, x: {}, incolla: '', codice: '', nuovo: '', tara: null, prec: null, fin: null, calc: { tipo: 'strada', n: 1, completa: true, g: [] } };
// Aspetto: riguarda solo questo telefono, quindi sta fuori dai dati della partita.
const KA = 'carca-aspetto', A = { tema: '', sfoc: true, anim: true }, temaPagina = document.documentElement.dataset.theme || '';
try { const v = JSON.parse(leggi(KA)) || {}; if (['light', 'dark'].includes(v.tema)) A.tema = v.tema; A.sfoc = v.sfoc !== false; A.anim = v.anim !== false; } catch (e) { /* valori di partenza */ }
const buio = matchMedia('(prefers-color-scheme:dark)');
function vesti() {
  const r = document.documentElement; if (A.tema || vesti.scelto) { r.dataset.theme = A.tema || temaPagina; if (!r.dataset.theme) delete r.dataset.theme; } vesti.scelto = !!A.tema;
  const notte = r.dataset.theme ? r.dataset.theme === 'dark' : buio.matches, s = $('#sfondo');
  s.className = A.sfoc ? 'sfoc' : ''; s.innerHTML = '<i></i>' + (A.anim ? '<b></b>'.repeat(9) : ''); s.firstChild.style.backgroundImage = D.sfondo(notte);
}
buio.addEventListener('change', vesti); vesti();
function vistaOpzioni() {
  const p = $('#opzioni'), b = $('#ingranaggio'); b.innerHTML = D.ico.aspetto; b.setAttribute('aria-expanded', !!U.opz); p.hidden = !U.opz;
  p.innerHTML = `<h3>Tema</h3>${[['', 'Come il telefono'], ['light', 'Chiaro'], ['dark', 'Scuro']].map(([k, t]) => btn('tema', k, t, 'lar', A.tema === k)).join('')}<h3>Sfondo</h3>${ck('sfondo', 'sfoc', A.sfoc, 'Sfocato')}${ck('sfondo', 'anim', A.anim, 'Animato')}`;
}
let invito = null, annulla = null, tToast, db = null, diretta = null, spettatore = null;

function salva() { if (ospite()) { scrivi(K, JSON.stringify(mio)); return; } tavolo?.aggiorna(); salvo = scrivi(K, JSON.stringify(S)); trasmetti(); }
// Gli avvisi stanno nella barra in alto, al posto del titolo: non coprono mai i comandi.
function toast(t, conAnnulla) {
  clearTimeout(tToast); $('#toast')?.remove();
  $('header').insertAdjacentHTML('beforeend', `<div id="toast" role="status"><span>${h(t)}</span>${conAnnulla ? '<button data-a="annulla">Annulla</button>' : ''}</div>`);
  tToast = setTimeout(() => $('#toast')?.remove(), conAnnulla ? 20000 : 3200);
}
// Da chiamare prima di una modifica che si può annullare.
const ricorda = () => { U.prec = null; annulla = ospite() ? null : JSON.stringify(S); };

// Tavolo con più telefoni. Da ospite, S è la partita di chi ospita e "mio" lo stato di questo telefono.
const KT = 'carca-tavolo', T = window.TAVOLO, sulSito = !window.claude;
let tavolo = null, mio = null, base = null, qr = '', luce = null;
const ospite = () => tavolo?.ruolo === 'ospite';
const link = () => location.origin + location.pathname + '#tavolo=' + tavolo.cod;
const io = () => gioc(tavolo?.io) ? tavolo.io : '';
const miei = () => io() ? [io()] : [];
const tienimi = () => scrivi(KT, tavolo ? JSON.stringify({ ruolo: tavolo.ruolo, cod: tavolo.cod, io: tavolo.io || '', coda: tavolo.coda || [], ult: tavolo.ult, base: ospite() && base || undefined }) : null);
async function sveglia() { try { if (tavolo?.ruolo === 'host' && document.visibilityState === 'visible') luce = await navigator.wakeLock?.request('screen'); } catch (e) { /* lo schermo si spegnerà da solo */ } }
function rifai() { S = structuredClone(base); S.note = mio.note; for (const a of tavolo.coda) L.applica(S, a, tavolo.io); U.calc.g = U.calc.g.filter(gioc); }
// Ogni modifica ai punti passa da qui: chi ospita la applica, un ospite la manda.
function manda(a) {
  if (!ospite()) return L.applica(S, a, '');
  tavolo.mossa({ ...a, x: L.nuovoId() + L.nuovoId() }); rifai(); return true;
}
const cambiato = () => { tienimi(); if (!document.activeElement?.matches('[data-c=nome],[data-c=nomecol],[data-x],textarea')) disegna(); else disegna.poi = true; };
function apriTavolo(cod, chi = '') {
  tavolo = T.ospita(cod, {
    stato: () => ({ collezioni: S.collezioni, extra: S.extra, partita: { ...S.partita, spunte: {} }, chi: tavolo.presenti().concat(tavolo.io || []), ...(tavolo.ult ? { ult: S.storico.find(p => p.id === tavolo.ult) || null } : {}) }),
    cambia() { tavolo?.aggiorna(); cambiato(); },
    mossa(a, da) {
      if (!L.applica(S, a, a.t === 'nuovo' ? '' : gioc(da) ? da : '?')) return;
      annulla = null; if ($('#toast button')) $('#toast').remove();
      if (a.t === 'segna') toast(a.righe.map(r => `${r.p > 0 ? '+' : ''}${r.p} a ${r.g.map(x => gioc(x).nome).join(', ')}`).join(', '));
      salva(); cambiato();
    }
  });
  tavolo.io = chi; tienimi(); sveglia();
  qr = ''; T.qr(link()).then(x => { qr = x; disegna(); }).catch(() => {});
}
let altri = []; // chi è già seduto su un altro telefono
const leggiTavolo = s => L.leggiBackup(JSON.stringify({ v: 1, note: {}, ...s, amici: [], storico: s.ult ? [s.ult] : [] }));
// Partita chiusa da chi ospita: ogni ospite la tiene nel proprio storico. ult null = l'ha riaperta.
function finita(p, ult) {
  if (p && tavolo.ult !== p.id) {
    tavolo.ult = p.id; if (!mio.storico.some(x => x.id === p.id)) { mio.storico.push(p); scrivi(K, JSON.stringify(mio)); }
    U.fin = p; U.calc.g = []; U.finale = false; toast('Partita finita: è anche nel tuo storico');
  } else if (ult === null && tavolo.ult) { mio.storico = mio.storico.filter(x => x.id !== tavolo.ult); scrivi(K, JSON.stringify(mio)); tavolo.ult = undefined; U.fin = null; }
}
function entraTavolo(cod, chi = '', coda = [], ult, tenuta) {
  mio = S; base = null; altri = []; U.sch = 'partita'; U.calc.g = []; U.fin = null; U.esci = false; U.altroTavolo = '';
  tavolo = T.entra(cod, chi, coda, {
    salva: tienimi, cambia: cambiato,
    stato(s) {
      let n; try { n = leggiTavolo(s); } catch (e) { return false; }
      finita(n.storico[0], s.ult); n.storico = [];
      altri = Array.isArray(s.chi) ? s.chi.filter(x => typeof x === 'string') : []; if (tavolo.io && altri.includes(tavolo.io)) altri.splice(altri.indexOf(tavolo.io), 1);
      base = n; rifai(); tienimi(); if (!U.calc.g.length) U.calc.g = miei(); return true;
    },
    fine() { esciTavolo(); if (U.fin) U.sch = 'storico'; toast('Chi ospitava ha chiuso il tavolo'); disegna(); }
  });
  tavolo.ult = ult;
  if (tenuta) try { base = leggiTavolo(tenuta); tavolo.pronto = true; rifai(); U.calc.g = miei(); if (io()) U.sch = 'punti'; } catch (e) { /* arriverà da chi ospita */ }
  tienimi();
}
function esciTavolo() { const o = ospite(); tavolo?.chiudi(); luce?.release().catch(() => {}); luce = null; tavolo = null; tienimi(); if (o) { S = mio; mio = base = null; U.sch = 'partita'; U.vista = 'segna'; } U.calc.g = []; U.esci = U.finale = false; }
document.addEventListener('visibilitychange', sveglia);
addEventListener('focusout', () => setTimeout(() => { if (disegna.poi) cambiato(); }, 0));

const colore = c => C.COLORI[c][1], omino = (c, cl) => D.omino(colore(c), cl);
const moduliOn = () => L.accesi(S);
const gioc = id => S.partita.gioc.find(g => g.id === id);
const ck = (a, id, on, t, extra = '', dati = '') => `<label class="ck"><input type="checkbox" data-a="${a}" data-id="${h(id)}" ${dati} id="${h(a + '-' + id)}" ${on ? 'checked' : ''}><span>${t}</span>${extra}</label>`;
const btn = (a, id, t, cl = '', pr) => `<button data-a="${a}" data-id="${h(id)}" class="${cl}" ${pr === undefined ? '' : `aria-pressed="${!!pr}"`}>${t}</button>`;
const sr = x => `<span class="sr"> ${h(x)}</span>`;
const passo = (k, v, t, attr = 'data-n') => `<div><span>${t}</span><div class="passo"><button data-a="meno" aria-label="${t}: meno">−</button><input id="p-${h(k)}" ${attr}="${h(k)}" type="number" inputmode="numeric" value="${v}" aria-label="${t}"><button data-a="piu" aria-label="${t}: più">+</button></div></div>`;
const chiave = e => e.id === 'base' ? 0 : parseInt(e.nome, 10) || 50;
const perNumero = (a, b) => chiave(a.esp) - chiave(b.esp); // base, le numerate, poi le mini
const segnaposto = g => /^Giocatore \d$/.test(g.nome) && !S.partita.log.some(r => r.g.includes(g.id));
const podio = r => `${r.filter(x => x.pos === 1).map(x => omino(x.col, 'g')).join('')}<h3>${r.filter(x => x.pos === 1).length > 1 ? 'Pari merito: ' : 'Vince '}${h(r.filter(x => x.pos === 1).map(x => x.nome).join(', '))}</h3>${r.map(x => `<div class="lista"><b>${x.pos}°</b>${omino(x.col)}<span>${h(x.nome)}</span><b>${x.p}</b></div>`).join('')}`;
const vistaFine = p => { const v = [...p.gioc].sort((a, b) => b.p - a.p); return `<div class="box verde podio"><h2>Partita finita</h2>${podio(v.map(g => ({ ...g, pos: v.findIndex(x => x.p === g.p) + 1 })))}${btn('viafin', '', 'Chiudi')}</div>`; };
const nT = n => n === 1 ? '1 tessera' : n + ' tessere';
const TINTE = ['#9c4a24', '#80551c', '#a92c1a', '#4d5a6b', '#7a3d6a', '#1f4f94', '#5c6623', '#1c6c7a', '#3c7031', '#b04c12'];
const tinta = e => TINTE[parseInt(e.nome, 10) - 1] || '#6b4318';
const tessera = (a, m, si, sotto, dati = '') => `<button class="t" data-a="${a}" data-id="${h(m.id)}" ${dati} id="${a}-${h(m.id)}" aria-pressed="${!!si}">${D.tessera(m.id)}${si ? D.omino('#ffd45c', 'segno') : ''}<b>${h(m.nome)}</b><small>${sotto}</small></button>`;
// Le espansioni di una parte sola stanno insieme in una griglia; le grandi hanno il loro riquadro.
const sezioni = (lista, fai, testa) => {
  const una = lista.filter(d => d.esp.moduli.length === 1 && d.moduli.length), tante = lista.filter(d => d.esp.moduli.length > 1 && d.moduli.length);
  return (una.length ? `<div class="tess">${una.map(d => fai(d.esp, { ...d.moduli[0], nome: d.esp.nome })).join('')}</div>` : '') + tante.map(({ esp, moduli }) => {
    const [stato, bottone] = testa(esp);
    return `<section class="esp" style="--t:${tinta(esp)}"><div class="testa"><h3>${h(esp.nome)}<small>${stato}</small></h3><span class="riga">${bottone}</span></div><div class="tess">${moduli.map(m => fai(esp, m)).join('')}</div></section>`;
  }).join('');
};

// Scelta dell'edizione delle regole.
function vistaEdizioni() {
  const P = S.partita, att = L.attivi(S), scelte = att.map(d => d.esp).filter(e => L.scelteEd(e).length > 1), ecc = Object.keys(P.regEsp).length;
  const manca = {}; for (const d of att) for (const m of d.moduli) { const v = m.solo ? {} : L.versione(S, m); if (v.manca) (manca[v.manca] ??= []).push(d.esp.moduli.length > 1 ? m.nome : d.esp.nome); }
  return `<details class="box" data-k="edreg"><summary>Edizione delle regole: ${h(P.regEd ? C.EDIZIONI[P.regEd].replace(/^Edizione /, '') : 'come le scatole')}${ecc ? `, ${ecc} ${ecc === 1 ? 'eccezione' : 'eccezioni'}` : ''}</summary>
    <div class="riga">${[['', 'Come le scatole'], ...Object.entries(C.EDIZIONI)].map(([k, t]) => btn('reged', k, t, '', P.regEd === k)).join('')}</div>
    <p class="soft">${P.regEd ? 'Vale per regole e punti, qualunque scatola usiate.' : 'Ogni scatola usa le regole della sua edizione.'}</p>
    ${Object.entries(manca).map(([k, v]) => `<p class="soft">${{ c1: 'Nella prima edizione', c2: 'Nell\'edizione 2017', c3: 'Nell\'edizione 2025' }[k]} non ci sono: ${h(v.join(', '))}. Qui restano le regole della scatola.</p>`).join('')}
    ${ecc ? btn('viaecc', '', 'Togli le eccezioni') : ''}
    ${scelte.length ? `<details data-k="regesp"><summary>Eccezioni per espansione</summary>${scelte.map(e => `<label>${h(e.nome)}<select data-c="regesp" data-id="${h(e.id)}" id="regesp-${h(e.id)}"><option value="">${P.regEd ? 'Come la partita' : 'Come la scatola'}</option>${L.scelteEd(e).map(k => `<option value="${k}" ${P.regEsp[e.id] === k ? 'selected' : ''}>${h(C.EDIZIONI[k])}</option>`).join('')}</select></label>`).join('')}</details>` : ''}</details>`;
}
// Prima il manuale dell'edizione scelta, poi gli altri.
function manuali(esp, ed) {
  const m = C.MANUALI[esp.id] || [], uno = C.MANUALI1[esp.id], g = ed === 'c3' && !esp.ed ? (C.COPPIE.find(x => x[0] === esp.id) || [])[1] : ed !== 'c3' && esp.ed === 'c3' ? (C.COPPIE.find(x => x[1] === esp.id) || [])[0] : '';
  const prima = ed === 'c1' ? [uno || C.MANUALI1[g]].filter(Boolean) : g ? C.MANUALI[g] : [];
  return [...new Map([...prima, ...(ed === 'c2' ? [...m].sort((a, b) => /2017/.test(b[0]) - /2017/.test(a[0])) : m)].map(x => [x[1], x])).values()];
}

const vistaTavolo = () => {
  if (!sulSito) return `<details class="box" data-k="tavolo"><summary>Giocare con più telefoni</summary><p>Per segnare ognuno i suoi punti dal proprio telefono, aprite tutti <a href="https://atlasfour.github.io/Atlas-alternate-adventures/carcassonne/" target="_blank" rel="noopener">la versione sul sito</a>.</p></details>`;
  if (!tavolo) return `<details class="box" data-k="tavolo"><summary>Giocare con più telefoni</summary><p>Ognuno segna i suoi punti dal proprio telefono. Serve internet, non serve un account.</p>${btn('apritavolo', '', 'Apri un tavolo', 'pri lar')}
    <label>Oppure entra con il codice di chi ospita<input id="codice" data-c="codice" maxlength="6" autocapitalize="characters" autocomplete="off" value="${h(U.codice)}"></label>${btn('entratavolo', '', 'Entra')}
    <p class="soft">I telefoni si trovano con il servizio gratuito PeerJS. Nomi, punti ed espansioni viaggiano cifrati.</p></details>`;
  const pres = tavolo.presenti();
  return `<div class="box verde tavolo"><h3>Tavolo aperto</h3><p>Fate inquadrare il QR, oppure date il codice.</p>${qr}<b class="cod">${h(tavolo.cod)}</b>
    <p>${{ apro: 'Apro il tavolo…', aperto: pres.length ? (pres.length === 1 ? '1 telefono collegato' : pres.length + ' telefoni collegati') + (pres.some(gioc) ? ': ' + h([...new Set(pres)].map(x => gioc(x)?.nome).filter(Boolean).join(', ')) : '') : 'In attesa degli altri', fuori: 'Senza rete: nessuno può entrare. Riprovo da solo.' }[tavolo.stato]}</p>
    <div class="riga"><span>Io sono</span>${S.partita.gioc.map(g => btn('sono', g.id, omino(g.col) + ' ' + h(g.nome), '', tavolo.io === g.id)).join('')}</div>
    <div class="riga">${btn('invita', '', 'Manda il link', 'pri')}${btn('escitavolo', '', 'Chiudi il tavolo', 'no')}</div>
    <p class="soft">Tieni l'app aperta su questo telefono: la partita è qui. Se si chiude, le mosse degli altri aspettano e arrivano quando la riapri. Se i telefoni non riescono a parlarsi direttamente, le mosse passano cifrate da un servizio pubblico.</p></div>`;
};
const statoOspite = () => tavolo.stato === 'aperto' ? (tavolo.coda.length ? 'Invio le tue mosse…' : 'Collegato') : { cerco: 'Mi collego…', chiuso: 'Non trovo il tavolo. Controlla che chi ospita abbia l\'app aperta. Riprovo.', fuori: 'Collegamento perso. Riprovo da solo; puoi continuare a segnare.' }[tavolo.stato];
function vistaOspite() {
  if (!tavolo.pronto) return `<h2>Tavolo ${h(tavolo.cod)}</h2><div class="box podio">${omino(1, 'g')}<p>${h(tavolo.stato === 'fuori' ? 'Non riesco a collegarmi. Riprovo.' : statoOspite())}</p>${tavolo.stato === 'fuori' ? '<p class="soft">Controlla che i due telefoni abbiano internet. Se usi una VPN, prova a spegnerla.</p>' : ''}${btn('escitavolo', '', 'Lascia stare', 'no')}</div>`;
  const P = S.partita, R = L.riepilogo(S);
  return `${U.fin ? vistaFine(U.fin) : ''}<h2>Tavolo ${h(tavolo.cod)}</h2><p>${h(statoOspite())}</p>
    <h2>${io() ? 'Tu sei' : 'Chi sei?'}</h2><div class="pg">${P.gioc.map(g => `<button data-a="sono" data-id="${h(g.id)}" aria-pressed="${tavolo.io === g.id}" style="--c:${colore(g.col)};--s:${[3, 5].includes(g.col) ? '#241a00' : '#fff'}">${omino(g.col, 'g')}<b class="nomeg">${h(g.nome)}</b>${altri.includes(g.id) && tavolo.io !== g.id ? '<span class="n">su un altro telefono</span>' : ''}</button>`).join('')}</div>
    ${!io() && P.gioc.length < 6 ? `<label>Non ci sei? Scrivi il tuo nome<input id="nuovonome" data-c="nuovonome" value="${h(U.nuovo)}" maxlength="30" autocomplete="off"></label>${btn('sonoaltro', '', 'Aggiungimi')}` : ''}
    <h2>In gioco</h2><div class="box verde"><div class="num"><div><b>${R.tess}</b>tessere in tutto</div><div><b>${R.aTesta}</b>turni circa a testa</div></div></div>
    ${L.inGioco(S).map(t => `<p>${h(t)}</p>`).join('')}
    ${U.esci && tavolo.coda.length ? `<div class="box avv"><p>${tavolo.coda.length === 1 ? 'Una tua mossa non è ancora arrivata' : tavolo.coda.length + ' tue mosse non sono ancora arrivate'} a chi ospita. Se esci si perde.</p><div class="riga">${btn('resta', '', 'Resto')}${btn('escidavvero', '', 'Esci lo stesso', 'no')}</div></div>` : ''}
    <div class="riga">${btn('escitavolo', '', 'Esci dal tavolo', 'no')}</div>`;
}

const viste = {
  partita() {
    if (ospite()) return vistaOspite();
    const P = S.partita, R = L.riepilogo(S), on = new Set(P.moduli), disp = L.disponibili(S).sort(perNumero), n = P.gioc.length;
    const liberi = S.amici.filter(a => !P.gioc.some(g => g.nome.trim().toLowerCase() === a.nome.toLowerCase()));
    const prep = L.attivi(S).flatMap(d => d.moduli.flatMap(m => L.regole(S, m).map((r, i) => [m.id + i, r])).filter(([, r]) => r[0] === 'prep').map(([k, r]) => [k, r[1]]));
    const sp = (k, t) => ck('spunta', k, P.spunte[k], h(t));
    // Etichetta per le scatole di un'altra edizione o di un'altra collezione.
    const di = e => [e.ed && C.EDIZIONI[e.ed].replace(/^Edizione /, ''), P.col.length > 1 && S.collezioni.filter(c => P.col.includes(c.id) && c.poss[e.id]).map(c => c.nome).join(', ')].filter(Boolean).join(' · ');
    const dentro = disp.filter(d => d.moduli.some(m => on.has(m.id))), fuori = disp.filter(d => !dentro.includes(d));
    const scheda = ({ esp, moduli }) => {
      const conT = moduli.filter(L.puoSolo), acc = moduli.filter(m => on.has(m.id)), senza = acc.every(m => P.solo.includes(m.id)), tess = acc.reduce((t, m) => t + (m.tess || 0), 0), tutto = acc.length === moduli.length;
      const st = (v, t, si) => `<button data-a="stato" data-id="${h(esp.id)}:${v}" aria-pressed="${si}">${t}${sr(esp.nome)}</button>`;
      return `<div class="box scheda" style="--t:${tinta(esp)}"><div class="capo">${D.tessera(esp.moduli[0].id)}<div><h3>${h(esp.nome)}</h3><small>${[tess ? nT(tess) : 'Solo pezzi', !tutto && !senza && `${acc.length} di ${moduli.length} parti`, di(esp)].filter(Boolean).map(h).join(' · ')}</small></div></div>
        ${esp.id === 'base' ? '' : `<div class="tre">${st('no', 'No', false)}${conT.length ? st('solo', 'Solo tessere', senza) : ''}${st('si', 'Con regole', !senza)}</div>`}
        ${moduli.length > 1 ? `<details data-k="p-${h(esp.id)}"><summary>Scegli le parti</summary><div class="tess">${moduli.map(m => {
          const pz = (m.g || []).concat(m.c || []).length, si = on.has(m.id), solo = P.solo.includes(m.id);
          return `<div>${tessera('mod', m, si, m.tess ? nT(m.tess) : pz ? 'Solo pezzi' : 'Solo regole')}${si && L.puoSolo(m) ? btn('solo', m.id, solo ? 'Senza regole' : 'Con regole', 'mini', solo) : ''}</div>`;
        }).join('')}</div></details>` : ''}</div>`;
    };
    const mazzo = R.tess - R.fiume - R.iniziale;
    return `${rotto ? `<p class="avv">I dati salvati su questo telefono non si leggevano, quindi l'app è ripartita da zero. Ne ho tenuta una copia.</p><div class="riga">${btn('copiarotto', '', 'Copia i vecchi dati')}${btn('viarotto', '', 'Elimina la copia', 'no')}</div>` : ''}
    ${U.altroTavolo ? `<div class="box avv"><p>Vuoi lasciare il tuo tavolo ed entrare nel tavolo ${h(U.altroTavolo)}? Gli altri telefoni verranno scollegati.</p><div class="riga">${btn('cambiatavolo', '', 'Entra')}${btn('restatavolo', '', 'Resto qui')}</div></div>` : ''}
    ${invito ? `<div class="box verde inst">${D.omino('#ad3527', 'g')}<span><b>Tienila sul telefono</b><br>Si apre come un'app e funziona anche senza rete.</span>${btn('installa', '', 'Installa', 'pri')}</div>` : ''}
    <h2>Chi gioca</h2>
    ${P.gioc.map((g, i) => `<div class="gioc" style="--c:${colore(g.col)}"><button data-a="colore" data-id="${h(g.id)}" aria-label="${h(g.nome)}, colore ${C.COLORI[g.col][0]}: tocca per cambiare">${omino(g.col)}</button>
      <input id="nome-${h(g.id)}" data-c="nome" data-id="${h(g.id)}" value="${h(g.nome)}" aria-label="Nome del giocatore ${i + 1}" maxlength="30">${btn('viagioc', g.id, 'Togli' + sr(g.nome), 'no')}</div>`).join('')}
    ${n < 6 || P.gioc.some(segnaposto) ? `<div class="box"><input id="nomeg" data-c="nomeg" value="${h(U.nomeg)}" placeholder="Nome, poi tocca un colore" aria-label="Nome del nuovo giocatore" maxlength="30" autocomplete="off"><div class="riga">${C.COLORI.map(([t], i) => P.gioc.some(g => g.col === i && !segnaposto(g)) ? '' : btn('piugioc', i, omino(i) + ' ' + t[0].toUpperCase() + t.slice(1))).join('')}</div>${liberi.length ? '<div class="riga"><span class="soft">Già con voi</span>' : ''}${liberi.map(a => btn('abituale', a.nome, omino(a.col) + ' ' + h(a.nome))).join('')}${liberi.length ? '</div>' : ''}</div>` : ''}
    ${vistaTavolo()}
    <h2>In gioco</h2>
    <p><b>${R.tess}</b> tessere, circa <b>${R.aTesta}</b> turni a testa.</p>
    ${L.avvisi(S).map(a => `<p class="avv">${h(a)}</p>`).join('')}
    ${dentro.map(scheda).join('') || '<p>Nessuna espansione in gioco.</p>'}
    <button data-a="aggiungi" class="${U.aggiungi ? '' : 'pri'} lar" aria-expanded="${U.aggiungi}">${U.aggiungi ? 'Chiudi l\'elenco' : 'Aggiungi espansioni'}</button>
    ${U.aggiungi ? `<div class="box">
      ${S.collezioni.length > 1 ? `<div class="riga"><span class="soft">Scatole di</span>${S.collezioni.map(c => btn('col', c.id, h(c.nome), '', P.col.includes(c.id))).join('')}</div>` : ''}
      ${fuori.length ? `<p class="soft">Tocca per metterla in gioco.</p><div class="tess">${fuori.map(({ esp, moduli }) => { const k = moduli.reduce((t, m) => t + (m.tess || 0), 0); return tessera('metti', { id: esp.moduli[0].id, nome: esp.nome }, false, [k ? nT(k) : 'Solo pezzi', di(esp)].filter(Boolean).join(' · '), `data-e="${h(esp.id)}"`); }).join('')}</div>` : `<p>${disp.length ? 'Sono già tutte in gioco.' : 'Nessuna espansione qui. Aggiungile in «Scatole».'}</p>`}
      <details data-k="sorte"><summary>Sorteggia un mazzo a caso</summary><p class="soft">Sostituisce le espansioni in gioco. Quante tessere al massimo?</p><div class="riga">${btn('caso', 110, '110')}${btn('caso', 150, '150')}${btn('caso', 220, '220')}</div></details>
      ${btn('solobase', '', 'Togli tutto, solo gioco base')}</div>` : ''}
    <details class="box" data-k="prep"><summary>Prepara il tavolo</summary>
      <h3>A ogni giocatore</h3>${R.giocatore.map((x, i) => sp('g' + i + x[1].slice(0, 50), x[0] + ' ' + x[1])).join('')}
      <h3>Al centro</h3>${sp('mazzo', nT(mazzo) + ' da mescolare')}${R.iniziale ? sp('iniziale', '1 tessera iniziale, scoperta al centro') : ''}${R.fiume ? sp('fiume', nT(R.fiume) + ' del fiume, a parte') : ''}${R.comuni.map((x, i) => sp('c' + i + x[1].slice(0, 50), x[0] + ' ' + x[1])).join('')}
      <h3>Passi</h3>${prep.map(([k, t]) => sp('p-' + k, t)).join('')}</details>
    <button data-a="vai" data-id="punti" class="pri lar">${P.log.length ? 'Torna ai punti' : 'Inizia a segnare'}</button>`;
  },

  regole() {
    return `<h2>Regole</h2>
    <input id="cerca" type="search" placeholder="Cerca: drago, locanda, parità…" aria-label="Cerca nelle regole" value="${h(U.cerca)}">
    <div class="tre">${DOVE.map(([k, x]) => btn('dove', k, x, '', U.dove === k)).join('')}</div>
    <div class="tre piccoli">${Object.entries(FILTRI).map(([k, [t]]) => btn('fase', k, t, '', U.fase === k)).join('')}</div>
    ${ospite() ? '' : vistaEdizioni()}
    <div id="elenco">${elenco()}</div>`;
  },

  punti() {
    if (spettatore) return guarda();
    const v = [['segna', 'Segna'], ['mosse', 'Classifica'], ['fine', 'Fine'], ['tabellone', 'Tabellone']].concat(sulSito ? [] : [['diretta', 'Diretta']]);
    if (!v.some(x => x[0] === U.vista)) U.vista = 'segna';
    return `${U.fin ? vistaFine(U.fin) : ''}<h2 class="sr">Punti</h2><div class="scorri schede">${v.map(([k, t]) => btn('vista', k, t, '', U.vista === k)).join('')}</div>${sotto[U.vista]()}`;
  },

  storico() {
    const cl = L.classifica(S.storico);
    return `${U.fin ? vistaFine(U.fin) : ''}<h2>Classifica di sempre</h2>
    ${cl.length ? cl.map((r, i) => `<div class="lista"><b>${i + 1}.</b><span><b>${h(r.nome)}</b><br><small>${r.partite} ${r.partite === 1 ? 'partita' : 'partite'}, media ${r.media}, record ${r.max}</small></span><b>${r.vinte} ${r.vinte === 1 ? 'vittoria' : 'vittorie'}</b></div>`).join('') : `<div class="box podio">${omino(3, 'g')}<p>Nessuna partita archiviata. Chiudi una partita da Punti, «Fine partita», e la trovi qui.</p></div>`}
    ${S.storico.length ? `<h2>Partite giocate</h2>${[...S.storico].reverse().map(p => `<details class="box" data-k="s-${h(p.id)}"><summary>${h(new Date(p.t).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }))}: ${h([...p.gioc].sort((a, b) => b.p - a.p).map(g => g.nome + ' ' + g.p).join(', '))}</summary><p>${nT(p.tess)}. ${h(p.esp.join(', '))}</p>${btn('viastorico', p.id, 'Elimina', 'no')}</details>`).join('')}` : ''}
    <h2>Giocatori abituali</h2><p class="soft">Compaiono in «Partita» per aggiungerli con un tocco. Chi finisce una partita entra da solo.</p>
    ${S.amici.map(a => `<div class="lista">${omino(a.col)}<span>${h(a.nome)}</span>${btn('viaamico', a.nome, 'Togli', 'no')}</div>`).join('')}`;
  },

  scatole() {
    const c = col(), gruppi = [...new Set(L.catalogo(S).map(e => e.gruppo))], x = U.x;
    const conEd = L.catalogo(S).filter(e => c.poss[e.id] && !e.ed);
    const campo = (k, t, tipo = 'input', extra = '') => `<label>${t}${tipo === 'input' ? `<input id="x-${k}" data-x="${k}" value="${h(x[k])}" ${extra}>` : `<textarea id="x-${k}" data-x="${k}">${h(x[k])}</textarea>`}</label>`;
    return `<h2>Le vostre scatole</h2>
    <div class="riga">${S.collezioni.map(k => btn('scat', k.id, h(k.nome), '', k.id === c.id)).join('')}${btn('piucol', '', 'Nuova collezione')}</div>
    <label>Nome della collezione<input id="nomecol" data-c="nomecol" value="${h(c.nome)}" maxlength="40"></label>
    <p class="soft">Tocca le parti che avete.</p>
    ${gruppi.map(g => { const es = L.catalogo(S).filter(e => e.gruppo === g), nn = es.filter(e => c.poss[e.id]).length; return `<details class="gruppo" data-k="g-${h(g)}"><summary>${h(TITOLI[g] || g)}<small>${nn ? `${nn} di ${es.length}` : 'Nessuna'}</small></summary>${sezioni(L.catalogo(S).filter(e => e.gruppo === g).map(esp => ({ esp, moduli: esp.moduli })), (e, m) => {
      const p = c.poss[e.id], si = !!p && !p.via.includes(m.id);
      return tessera('parte', m, si, si ? 'Ce l\'abbiamo' : 'Non c\'è', `data-e="${h(e.id)}"`);
    }, e => {
      const p = c.poss[e.id], k = p ? e.moduli.filter(m => !p.via.includes(m.id)).length : 0;
      return [k === e.moduli.length ? 'Completa' : k ? `${k} di ${e.moduli.length} parti` : 'Non c\'è', btn('ho', e.id, k === e.moduli.length ? 'Togli tutto' : 'Abbiamo tutto')];
    })}</details>`; }).join('')}
    ${conEd.length ? `<details class="box" data-k="edizioni"><summary>Avete scatole di un'altra edizione?</summary><p class="soft">Le espansioni del 2025 stanno nel loro gruppo, qui sopra.</p>${conEd.map(e => {
      const p = c.poss[e.id];
      return `<label>${h(e.nome)}<select data-c="ed" data-id="${h(e.id)}" id="ed-${h(e.id)}">${Object.entries(C.EDIZIONI).filter(([k]) => k !== 'c3' || p.ed === k || !C.COPPIE.some(x => x[0] === e.id)).map(([k, t]) => `<option value="${k}" ${p.ed === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${p.ed === 'c3' && C.NOVITA25[e.id] ? `<p class="dub">${h(C.NOVITA25[e.id])}</p>` : ''}`;
    }).join('')}</details>` : ''}
    ${S.extra.length ? `<details class="box" data-k="vostre"><summary>Modifica quelle aggiunte da voi</summary>${S.extra.map(e => `<div class="lista"><span>${h(e.nome)}</span><span class="riga">${btn('modextra', e.id, 'Modifica')}${btn('viaextra', e.id, 'Elimina', 'no')}</span></div>`).join('')}</details>` : ''}
    <details class="box" data-k="extra" id="formextra"><summary>${x.id ? 'Modifica: ' + h(x.nome) : 'Aggiungi un\'espansione che manca'}</summary>
      ${campo('nome', 'Nome', 'input', 'maxlength="60"')}${campo('tess', 'Tessere nel mazzo', 'input', 'type="number" inputmode="numeric" min="0"')}
      ${campo('pezzi', 'Pezzi per giocatore, separati da virgola', 'input', 'placeholder="1 mongolfiera, 2 gettoni"')}${campo('comuni', 'Pezzi comuni, separati da virgola')}
      <p class="soft">Regole, una per riga, nella fase in cui servono</p>${Object.entries(C.FASI).map(([k, t]) => campo(k, t, 'area')).join('')}
      <div class="riga">${btn('salvaextra', '', x.id ? 'Salva le modifiche' : 'Aggiungi', 'pri')}${x.id ? btn('lasciaextra', '', 'Lascia com\'era') : ''}</div></details>
    <details class="box" data-k="copia"><summary>Copia di sicurezza e altri telefoni</summary>
      <p class="soft">I dati stanno solo su questo dispositivo. Copia il testo e incollalo nell'app di un altro telefono.</p>
      ${btn('copia', '', 'Copia i miei dati', 'pri')}
      <label>Dati copiati da un altro telefono<textarea id="incolla" data-c="incolla">${h(U.incolla)}</textarea></label>
      ${btn('ripristina', '', 'Sostituisci i dati con questi', 'no')}</details>
    ${S.collezioni.length > 1 ? btn('viacol', c.id, `Elimina la collezione «${h(c.nome)}»`, 'no') : ''}`;
  }
};

const sotto = {
  segna() {
    const c = U.calc, on = moduliOn(), P = S.partita, ord = L.ordine(S), qualcuno = ord.some(x => x.p);
    if (!P.gioc.length) return '<p>Aggiungi i giocatori in «Partita».</p>';
    if (!TIPI.some(t => t[0] === c.tipo && (!t[2] || on.has(t[2])))) c.tipo = 'strada';
    const o = (k, t, mod) => !mod || [].concat(mod).some(m => on.has(m)) ? ck('opz', k, c[k], t) : '';
    const n = (t, basso) => `<p>${t}</p><div class="dita">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => btn('n', i, i, '', !c.alto && c.n === i)).join('')}${btn('alto', 'n', basso ? 'Altro' : '11+', '', !!c.alto)}</div>${c.alto ? passo('n', c.n ?? 0, basso ? 'Punti' : 'Numero esatto') : ''}`;
    const stemmi = `<div class="stemmi"><span>Stemmi</span>${[0, 1, 2, 3].map(i => btn('stemmi', i, i, '', !c.altiS && (c.stemmi || 0) === i)).join('')}${btn('alto', 'stemmi', '4+', '', !!c.altiS)}</div>${c.altiS ? passo('stemmi', c.stemmi || 0, 'Numero esatto di stemmi') : ''}`;
    const magia = o('mago', 'Con mago', 'mago') + o('strega', 'Con strega', 'mago');
    const cast = on.has('pon-cast') ? passo('castelli', c.castelli || 0, 'Castelli') : '';
    const campi = {
      strada: () => n('Tessere') + `<div class="due">${o('completa', 'Completa')}${o('locanda', 'Con locanda', ['loc-tess', 'lo5-tess'])}${magia}</div>` + (on.has('cp5-ponti') ? passo('ponti', c.ponti || 0, 'Ponti') : ''),
      citta: () => n('Tessere') + stemmi + (calcolo().piccola ? '<p class="soft">Prima edizione: una città completa di 2 tessere vale 2 punti, più 1 per stemma.</p>' : '') + `<div class="due">${o('completa', 'Completa')}${o('cattedrale', 'Con cattedrale', ['loc-tess', 'lo5-tess'])}${magia}</div>`,
      monastero: () => o('completa', 'Completo (vale anche per giardini, abbazie e santuari)') + (c.completa ? (on.has('pec-tess') || on.has('pa5-tess') ? passo('vigne', c.vigne || 0, 'Vigne intorno') : '') : passo('n', c.n || 0, 'Tessere intorno, da 0 a 8')),
      campo: () => n('Città complete') + cast + o('maiale', 'Con il maiale', 'mer-maiale'),
      fienile: () => n('Città complete') + cast,
      altro: () => n('Punti (con «Altro» si possono anche togliere)', true) + `<label>Motivo<input id="motivo" data-n="motivo" maxlength="40" value="${h(c.motivo)}" placeholder="Riscatto, fata, circo…"></label>`
    };
    const extra = (on.has('messaggi') ? ck('opz', 'm', c.m, 'Muovi la messaggera invece del segnapunti') : '') + (on.has('predoni') ? `<label>Ruba il predone di<select id="ladro" data-c="ladro"><option value="">nessuno</option>${P.gioc.map(g => `<option value="${h(g.id)}" ${c.ladro === g.id ? 'selected' : ''}>${h(g.nome)}</option>`).join('')}</select></label>` : '');
    const titolo = [on.has('messaggi') && 'Messaggera' + (c.m ? ': sì' : ''), on.has('predoni') && 'Predone' + (gioc(c.ladro) ? ' di ' + gioc(c.ladro).nome : '')].filter(Boolean).join(' · ');
    return `${U.finale ? `<div class="riga finale"><span>Conteggio finale: zone incomplete</span>${btn('finale', '', 'Fatto')}</div>` : ''}<div class="pg uno" style="--n:${P.gioc.length}">${P.gioc.map(g => { const x = ord.find(y => y.g === g), pari = ord.filter(y => y.pos === x.pos).length > 1;
      return `<button data-a="chi" data-id="${h(g.id)}" aria-pressed="${c.g.includes(g.id)}" style="--c:${colore(g.col)};--s:${[3, 5].includes(g.col) ? '#241a00' : '#fff'}">${omino(g.col, U.salta?.includes(g.id) ? 'salto' : '')}<b>${x.p}</b><span class="n">${h(g.nome)}</span>${qualcuno ? `<em>${x.pos}°${pari ? sr('pari merito') : ''}</em>` : ''}</button>`; }).join('')}</div>
    <p class="soft">${ospite() && tavolo.stato !== 'aperto' ? h(statoOspite()) : 'Tocca chi prende i punti, anche più di uno.'}</p>
    <div class="scorri tipi">${TIPI.filter(t => !t[2] || on.has(t[2])).map(t => btn('tipo', t[0], t[1], '', c.tipo === t[0])).join('')}</div>
    <div class="box segnabox">${campi[c.tipo]()}${extra ? `<details data-k="furti"><summary>${h(titolo)}</summary>${extra}</details>` : ''}</div>
    <button class="pri lar" id="segna" data-a="segna">${testoSegna()}</button>`;
  },

  tabellone() {
    const figure = S.partita.gioc.flatMap(g => [[g, L.totale(S, g.id, false), false]].concat(moduliOn().has('messaggi') ? [[g, L.totale(S, g.id, true), true]].filter(x => x[1]) : [])); // la messaggera compare quando si muove
    const cella = n => ((n % 50) + 50) % 50, pari = {}, posto = figure.map(([g, n, m]) => { const c = cella(n); pari[c] = (pari[c] ?? -1) + 1; return { g, n, m, c, i: pari[c] }; });
    if (U.tara) {
      const t = U.tara;
      return `<h2>Segna le caselle</h2><p>Tocca il centro della casella <b>${t.p.length * t.passo}</b>.</p>
      <div class="foto" id="tara" data-a="punto"><img src="${foto.img}" alt="Il vostro tabellone">${t.p.map(p => `<u style="left:${p[0]}%;top:${p[1]}%"></u>`).join('')}</div>
      <div class="riga">${btn('tarameno', '', 'Togli l\'ultimo tocco')}${btn('tarastop', '', 'Lascia stare')}</div>`;
    }
    let vista;
    if (foto && foto.p.length) {
      const passoF = 50 / foto.p.length, xy = c => { const k = Math.floor(c / passoF), a = foto.p[k], b = foto.p[(k + 1) % foto.p.length], f = c / passoF - k; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
      vista = `<div class="foto"><img src="${foto.img}" alt="Il vostro tabellone">${posto.map(q => { const [x, y] = xy(q.c); return `<svg class="omino" viewBox="0 0 24 24" style="left:${x + q.i * 2.5}%;top:${y - q.i * 2}%"><path d="${D.forma}" fill="${colore(q.g.col)}" ${q.m ? 'stroke="#fff" stroke-width="2"' : ''}/></svg>`; }).join('')}</div>`;
    } else {
      // Serpentina dal basso, cinque caselle per riga: grande quanto basta per leggerla dal telefono.
      const xy = c => { const r = Math.floor(c / 5), k = c % 5; return [(r % 2 ? 4 - k : k) * 50, (9 - r) * 32]; };
      vista = `<svg class="tab" viewBox="-5 -5 258 328" role="img" aria-label="Segnapunti: ${h(figure.map(([g, n, m]) => g.nome + (m ? ' messaggera ' : ' ') + n).join(', '))}"><rect class="tavola" x="-4" y="-4" width="256" height="326" rx="9"/>
      ${Array.from({ length: 50 }, (_, c) => { const [x, y] = xy(c); return `<rect class="casella${c % 5 ? '' : ' cinque'}" x="${x + 1}" y="${y + 1}" width="46" height="28" rx="6"/><text class="numero" x="${x + 5}" y="${y + 11}">${c}</text>`; }).join('')}
      ${posto.map(q => { const [x, y] = xy(q.c), scuro = [3, 5].includes(q.g.col), k = pari[q.c] < 2 ? .92 : .7, u = 24 * k; return `<g transform="translate(${x + 47 - u - q.i % 4 * (k > .8 ? 20 : 10.5)} ${y + 29 - u - (q.i >> 2) % 3 * 9}) scale(${k})"><path d="${D.forma}" fill="${colore(q.g.col)}" stroke="${q.m ? '#fff' : '#21140a'}" stroke-width="${q.m ? 3 : 1.6}"/><text class="iniziale" x="12" y="16" fill="${scuro ? '#241a00' : '#fff'}">${h([...q.g.nome.trim()][0]?.toUpperCase() || '')}</text></g>`; }).join('')}</svg>`;
    }
    return `${vista}<div class="riga totali">${S.partita.gioc.map(g => { const n = L.totale(S, g.id, false), m = L.totale(S, g.id, true); return `<span>${omino(g.col)}${h(g.nome)}: <b>${n}</b>${n >= 50 ? `<small>giro ${Math.floor(n / 50) + 1}</small>` : ''}${m ? `<small>messaggera ${m}</small>` : ''}</span>`; }).join('')}</div><p class="soft">Un giro sono 50 caselle; accanto al nome c'è il totale vero.${moduliOn().has('messaggi') ? ' La messaggera ha il bordo bianco spesso.' : ''}</p>
    <div class="box"><h3>Il vostro tabellone</h3><p>Scatta una foto dall'alto e i meeple si muoveranno lì sopra.</p>
      <label>${foto ? 'Cambia foto' : 'Scegli una foto'}<input id="foto" type="file" accept="image/*" data-c="foto"></label>
      ${foto ? `<div class="riga">${btn('tara', 5, '10 tocchi, più veloce')}${btn('tara', 1, '50 tocchi, più preciso')}${btn('viafoto', '', 'Togli la foto', 'no')}</div>` : ''}</div>`;
  },

  mosse() {
    const l = S.partita.log, nomi = r => r.g.map(id => gioc(id)?.nome).filter(Boolean).join(', '), furto = r => l.find(x => x.i === r.i + '+');
    const o = L.ordine(S);
    return `<h2 class="sr">Classifica</h2>${o.map(x => `<div class="box posto"><em>${x.pos}</em>${omino(x.g.col, 'g')}<span>${h(x.g.nome)}</span><b>${x.p}</b></div>`).join('')}<h2>Mosse segnate</h2>${l.length ? l.filter(r => !(r.i.endsWith('+') && l.some(x => x.i + '+' === r.i))).map(r => { const f = furto(r); return `<div class="lista"><b>${r.p > 0 ? '+' : ''}${r.p}</b><span>${h(r.che)}${r.m ? ' (messaggera)' : ''}<br><small>${h(nomi(r))}${f ? `. Il predone dà ${f.p} a ${h(nomi(f))}` : ''}</small></span>${ospite() && r.da !== tavolo.io ? '' : btn('vialog', r.i, 'Togli' + sr(r.che + ' di ' + nomi(r)), 'no')}</div>`; }).reverse().join('') : '<p>Ancora nessuna.</p>'}
    <div class="riga">${l.length && !ospite() ? btn('azzera', '', 'Ricomincia da zero', 'no') : ''}</div>`;
  },

  fine() {
    const P = S.partita, on = moduliOn(), beni = [...(on.has('mer-merci') || on.has('co5-merci') ? [['vino', on.has('mer-merci') ? 'Vino' : 'Pollo'], ['grano', 'Grano'], ['stoffa', 'Stoffa']] : []), ...(on.has('oro') ? [['oro', 'Lingotti']] : [])];
    const pred = on.has('predoni') && L.edDi(S, 'predoni') !== 'c1';
    const chi = P.gioc.filter(g => !ospite() || g.id === tavolo.io);
    const segno = (k, t, u) => `<div class="box"><h3>${t}</h3><label>Ce l'ha<select id="segno-${k}" data-c="segno" data-id="${k}"><option value="">nessuno</option>${P.gioc.map(g => `<option value="${h(g.id)}" ${P.segni[k]?.g === g.id ? 'selected' : ''}>${h(g.nome)}</option>`).join('')}</select></label>${passo(k, P.segni[k]?.n || 0, u, 'data-segno')}</div>`;
    return `<h2>Fine partita</h2>
    <p>Prima le zone rimaste incomplete${on.has('abb-fien') ? ', i campi e i fienili' : ' e i campi'}, poi i bonus.</p>
    ${btn('finale', 'si', 'Segna zone incomplete e campi', 'lar')}
    ${beni.length ? chi.map(g => `<div class="box"><h3>${omino(g.col)} ${h(g.nome)}</h3><div class="beni">${beni.map(([k, t]) => passo(g.id + ':' + k, P.beni[g.id]?.[k] || 0, t, 'data-bene')).join('')}</div></div>`).join('') : ''}
    ${pred && chi.length ? `<div class="box"><h3>Predone ancora sul segnapunti</h3><p class="soft">3 punti a testa.</p><div class="due">${chi.map(g => ck('pred', g.id, P.beni[g.id]?.pred, omino(g.col) + ' ' + h(g.nome))).join('')}</div></div>` : ''}
    ${on.has('con-re') ? segno('re', 'Re', 'Città complete sul tavolo') + segno('ladro', 'Tessera predone', 'Strade complete sul tavolo') : ''}
    <div id="bonus">${mostraFinale()}</div>
    ${ospite() ? '<p class="soft">La partita la chiude chi ospita.</p>' : P.gioc.length ? btn('archivia', '', 'Chiudi e metti nello storico', 'pri lar') : ''}
    ${ospite() ? '' : `<details class="box" data-k="via"><summary>Rimetti tutto nelle scatole</summary>
      ${L.attivi(S).map(({ esp, moduli }) => {
        const t = moduli.reduce((a, m) => a + (m.tess || 0), 0), k = 'v-' + esp.id;
        const pz = moduli.flatMap(m => (m.g || []).map(x => `${x[0]} ${x[1]} per ognuno dei ${P.gioc.length}`).concat((m.c || []).map(x => x[0] + ' ' + x[1])));
        return ck('spunta', k, P.spunte[k], h(`${esp.nome}: ${[t ? nT(t) : '', ...pz].filter(Boolean).join(', ') || 'niente da riporre'}`));
      }).join('')}<p class="soft">Separa le tessere guardando il simbolo dell'espansione stampato sopra.</p></details>`}`;
  },

  diretta() {
    return `<h2>Partita in diretta</h2>${!db ? '<p>La diretta funziona solo quando apri l\'app dal link di Claude con il tuo account. Da qui non è disponibile.</p>' : diretta ?
      `<div class="box verde podio"><p>Codice della partita</p><h3 style="font-size:46px;letter-spacing:.12em">${h(diretta.cod)}</h3><p>${diretta.err ? h(diretta.err) : 'I punti che segni arrivano a chi guarda.'}</p>${btn('fermadiretta', '', 'Ferma la diretta', 'no')}</div>` :
      `<div class="box"><h3>Trasmetti questa partita</h3><p>I punti si segnano da questo telefono; gli altri guardano. Vedranno nomi, punti ed espansioni in gioco.</p>${btn('avviadiretta', '', 'Avvia la diretta', 'pri')}</div>
      <div class="box"><h3>Guarda la partita di un altro</h3><label>Codice<input id="codice" data-c="codice" maxlength="5" autocapitalize="characters" autocomplete="off" value="${h(U.codice)}"></label>${btn('guarda', '', 'Guarda')}</div>
      <p class="soft">Chi guarda deve poter aprire questa pagina: prima condividila dal menu di Claude. Serve un account.</p>`}`;
  }
};

// Classifica con i bonus, sempre aggiornata.
function mostraFinale() {
  const b = L.bonus(S), o = L.ordine(S, true);
  return o.length ? `<div class="box verde podio">${podio(o.map(x => ({ ...x.g, p: x.p, pos: x.pos })))}${b.length ? `<p class="soft">Bonus compresi: ${h(b.map(r => `${r.che} ${r.p} a ${r.g.map(id => gioc(id)?.nome).join(' e ')}`).join('; '))}.</p>` : ''}</div>` : '';
}
// Solo le opzioni che valgono per le espansioni in gioco adesso.
const calcolo = () => { const on = moduliOn(); return { ...U.calc, nuova: on.has('lo5-tess') && !on.has('loc-tess'), piccola: L.edDi(S, 'base') === 'c1', ponti: on.has('cp5-ponti') ? U.calc.ponti : 0 }; };
const furto = (c, p) => gioc(c.ladro) && p > 0 && c.g.some(x => x !== c.ladro) ? Math.ceil(p / 2) : 0; // vale anche in parità: i punti rubati sono gli stessi
const testoSegna = () => { const c = U.calc, p = L.punti(c.tipo, calcolo()), chi = c.g.map(id => gioc(id)?.nome).filter(Boolean), q = furto(c, p); return chi.length ? `Segna ${p} a ${h(chi.join(' e '))}${q ? `, ${q} a ${h(gioc(c.ladro).nome)}` : ''}` : `${p} ${p === 1 ? 'punto' : 'punti'}: tocca chi li prende`; };

function guarda() {
  const d = spettatore.dati;
  return `<h2>Diretta ${h(spettatore.cod)}</h2>${spettatore.err ? `<p class="avv">${h(spettatore.err)}</p>` : ''}
  ${d ? `<div class="box verde">${[...d.gioc].sort((a, b) => b.p - a.p).map(g => `<div class="lista">${omino(g.col, 'g')}<span>${h(g.nome)}</span><b style="font-size:34px">${g.p}</b></div>`).join('')}</div>
  <h3>Ultime mosse</h3>${d.ultime.map(t => `<p>${h(t)}</p>`).join('') || '<p>Ancora nessuna.</p>'}<h3>In gioco</h3><p>${nT(d.tess)}. ${h(d.esp.join(', '))}</p>` : spettatore.err ? '' : '<p>Mi collego…</p>'}
  ${btn('nonguardare', '', 'Smetti di guardare')}`;
}

function elenco() {
  const q = U.cerca.trim(), fasi = U.fase && FILTRI[U.fase][1];
  const cerca = (esp, m, r) => r.filter(([f, t]) => (!fasi || fasi.includes(f)) && (!q || L.trova(esp.nome + ' ' + m.nome + ' ' + t, q)));
  const riga = ([f, t], nuova) => `<div class="r"><span class="f ${f}">${CORTE[f]}</span><span>${nuova ? '<b class="cambia">Cambia</b> ' : ''}${h(t)}</span></div>`;
  const qui = U.dove === 'partita', gruppi = [...new Set(L.catalogo(S).map(e => e.gruppo))];
  // «Le nostre»: tutto quello che c'è in una qualunque delle collezioni.
  const fonte = (qui ? L.attivi(S) : U.dove === 'mie' ? L.disponibili({ ...S, partita: { ...S.partita, col: S.collezioni.map(c => c.id) } }) : L.catalogo(S).map(esp => ({ esp, eds: [], moduli: esp.moduli })))
    .sort((a, b) => (qui ? 0 : gruppi.indexOf(a.esp.gruppo) - gruppi.indexOf(b.esp.gruppo)) || perNumero(a, b));
  let gruppo = '';
  let resto = 0;
  const out = fonte.map(({ esp, eds, moduli }) => { const pezzi = moduli.map(m => {
    const r = cerca(esp, m, L.regole(S, m, !qui)), nota = S.note[m.id] || '';
    if (!r.length && !(q && L.trova(nota, q))) return '';
    const v = m.solo ? {} : L.versione(S, m), diversa = v.cambiate || v.gemella, prima = new Set(m.regole.map(x => x[1])), [uno, ...man] = manuali(esp, v.ed);
    const link = ([t, u]) => `<p><a href="${u}" target="_blank" rel="noopener">${h(t)} (PDF)</a></p>`;
    return `<details class="box reg" style="--t:${tinta(esp)}" data-k="r-${h(m.id)}" ${q || U.fase || qui && resto++ < 1 ? 'open' : ''}><summary>${D.tessera(m.id)}<span>${h(esp.moduli.length > 1 ? m.nome : esp.nome)}<small>${h([esp.moduli.length > 1 && esp.nome, v.ed && C.EDIZIONI[v.ed]].filter(Boolean).join(' · '))}</small>${diversa ? `<small><b class="cambia">Diversa ${h(C.EDIZIONI[L.natia(esp)].toLowerCase().replace('edizione', 'dall\'edizione').replace('prima dall\'edizione', 'dalla prima edizione'))}</b></small>` : ''}</span></summary>
      ${v.manca ? `<p class="dub">${h(C.EDIZIONI[v.manca])}: questa parte non c'è. Valgono le regole della scatola.</p>` : ''}${r.map(x => riga(x, v.cambiate && !prima.has(x[1]))).join('')}
      ${diversa ? `<details data-k="o-${h(m.id)}"><summary>Com'erano nella scatola</summary>${m.regole.map(x => riga(x)).join('')}</details>` : ''}
      ${esp.dubbi ? `<p class="dub">Da ricontrollare. ${h(esp.dubbi)}</p>` : ''}${uno ? link(uno) : ''}${man.length ? `<details data-k="m-${h(m.id)}"><summary>Altri manuali</summary>${man.map(link).join('')}</details>` : ''}${eds.filter(e => C.NOTE_ED[e] && !esp.ed).map(e => `<p class="dub">${h((e === 'c3' && C.NOVITA25[esp.id]) || C.NOTE_ED[e])}</p>`).join('')}
      <details data-k="n-${h(m.id)}" ${nota ? 'open' : ''}><summary>Regole di casa e appunti</summary><textarea data-c="nota" data-id="${h(m.id)}" id="nota-${h(m.id)}" aria-label="Appunti su ${h(m.nome)}" maxlength="5000">${h(nota)}</textarea></details></details>`;
  }).join('');
    if (qui || !pezzi || gruppo === esp.gruppo) return pezzi;
    gruppo = esp.gruppo; return `<h2>${h(TITOLI[gruppo] || gruppo)}</h2>${pezzi}`;
  }).join('');
  const soli = !qui || q ? [] : L.attivi(S).flatMap(d => { const x = d.moduli.filter(m => m.solo); return !x.length ? [] : d.esp.moduli.length > 1 ? [`${d.esp.nome}: ${x.map(m => m.nome).join(', ')}`] : [d.esp.nome]; });
  const inc = !qui ? [] : L.incroci(S).filter(t => !q || L.trova(t, q));
  const visti = new Set(fonte.flatMap(d => d.moduli.map(m => m.id)));
  const fuori = q && U.dove !== 'tutte' ? L.catalogo(S).filter(e => e.moduli.some(m => !visti.has(m.id) && cerca(e, m, m.regole).length)).length : 0;
  return (soli.length ? `<div class="box verde"><h3>In gioco solo le tessere</h3>${soli.map(t => `<p>${h(t)}</p>`).join('')}<p>Ignorate i simboli speciali: contano solo strade, città, monasteri e campi.</p></div>` : '') + (inc.length ? `<details class="box verde" data-k="inc" ${q || inc.length < 4 ? 'open' : ''}><summary>Quando due espansioni si incrociano (${inc.length})</summary>${inc.map(t => `<p>${h(t)}</p>`).join('')}</details>` : '')
    + (out || (inc.length ? '' : `<p>Nessuna regola trovata${fuori ? ' qui' : ''}.</p>`)) + (!out && fuori ? btn('cercatutte', '', fuori === 1 ? 'Cerca in un\'altra espansione' : `Cerca in altre ${fuori} espansioni`) : '');
}

function disegna() {
  let sel = null; try { sel = document.activeElement?.selectionStart ?? null; } catch (e) { /* idem */ }
  const af = document.activeElement, f = af?.id || '', fa = !f && af?.dataset?.a ? `[data-a="${af.dataset.a}"][data-id="${CSS.escape(af.dataset.id || '')}"]` : '', y = scrollY, stessa = disegna.sch === U.sch + U.vista;
  const aperti = Object.fromEntries($$('main details[data-k]').map(d => [d.dataset.k, d.open])), sx = $$('.scorri').map(e => e.scrollLeft);
  document.body.classList.toggle('gioco', U.sch !== 'partita' && !spettatore);
  $('#scena').style.display = U.sch === 'partita' && !ospite() && !S.partita.log.length ? '' : 'none';
  vistaOpzioni();
  $('#striscia').innerHTML = L.ordine(S).map(x => `<span>${omino(x.g.col)}${sr(x.g.nome)} ${x.p}</span>`).join('');
  disegna.poi = false;
  $('#nav').innerHTML = SCHEDE.filter(x => !ospite() || ['partita', 'regole', 'punti'].includes(x[0])).map(([k, t]) => `<button data-a="vai" data-id="${k}" ${U.sch === k ? 'aria-current="page"' : ''}>${D.ico[k]}${k === 'partita' && ospite() ? 'Tavolo' : t}</button>`).join('');
  $('#main').innerHTML = (salvo ? '' : '<p class="avv">Questo browser non sta salvando i dati: copiali da «Scatole» prima di chiudere.</p>') + (ospite() && !tavolo.pronto ? vistaOspite() : viste[U.sch]());
  U.salta = null;
  if (stessa) {
    $$('main details[data-k]').forEach(d => { if (d.dataset.k in aperti && !(d.dataset.k.startsWith('r-') && (U.fase || U.cerca || disegna.dove !== U.dove))) d.open = aperti[d.dataset.k]; });
    $$('.scorri').forEach((e, i) => { e.scrollLeft = sx[i] || 0; });
    scrollTo(0, y); if (f || fa) { const n = f ? document.getElementById(f) : $(fa); n?.focus({ preventScroll: true }); if (sel !== null) try { n.setSelectionRange(sel, sel); } catch (e) { /* non è un campo di testo */ } }
  } else if (disegna.sch) scrollTo(0, 0);
  disegna.sch = U.sch + U.vista; disegna.dove = U.dove;
  // Su schermi stretti la scheda scelta resta in vista.
  const sc = $('.schede'), at = sc?.querySelector('[aria-pressed=true]'); if (at) sc.scrollLeft = at.offsetLeft - (sc.clientWidth - at.offsetWidth) / 2;
  // Una voce di cronologia per scheda: il tasto indietro torna alla precedente.
  if (sulSito) try { const s = { sch: U.sch, vista: U.vista }, v = history.state; if (!v?.sch) history.replaceState(s, ''); else if (v.sch !== s.sch || v.vista !== s.vista) history.pushState(s, ''); } catch (e) { /* senza cronologia si usa la barra */ }
}
addEventListener('popstate', e => { if (!e.state?.sch) return; const ok = SCHEDE.some(x => x[0] === e.state.sch) && (!ospite() || ['partita', 'regole', 'punti'].includes(e.state.sch)); U.sch = ok ? e.state.sch : 'partita'; U.vista = e.state.vista || 'segna'; U.tara = null; history.replaceState({ sch: U.sch, vista: U.vista }, ''); disegna(); });

const togli = (a, x) => { const i = a.indexOf(x); i < 0 ? a.push(x) : a.splice(i, 1); };
const col = () => { const c = S.collezioni.find(x => x.id === U.scat) || S.collezioni[0]; U.scat = c.id; return c; };
const pezzi = t => (t || '').split(',').map(x => x.trim()).filter(Boolean).map(x => { const m = x.match(/^(\d{1,3})\s+(.+)/); return m ? [+m[1], m[2].slice(0, 80)] : [1, x.slice(0, 80)]; });
function copiaTesto(t) {
  const mano = () => { document.body.insertAdjacentHTML('beforeend', '<textarea id="mano" readonly style="position:fixed;inset:20% 16px auto;z-index:9;width:auto;height:40vh"></textarea>'); const m = $('#mano'); m.value = t; m.focus(); m.select(); m.onblur = () => m.remove(); toast('Tieni premuto sul testo e copialo'); };
  navigator.clipboard ? navigator.clipboard.writeText(t).then(() => toast('Copiato'), mano) : mano();
}
// Dopo un Annulla il punteggio torna com'era, da correggere.
function rimetti() { if (U.prec) U.calc = { ...U.prec, g: U.prec.g.filter(gioc) }; else U.calc.g = miei(); U.prec = null; }
function nuovaPartita() { U.finale = false; Object.assign(S.partita, { log: [], beni: {}, segni: {}, spunte: {} }); U.calc.g = miei(); }

const azioni = {
  opzioni() { U.opz = !U.opz; }, tema(id) { A.tema = id; azioni.vestito(); }, sfondo(id, el) { A[id] = el.checked; azioni.vestito(); },
  vestito() { scrivi(KA, JSON.stringify(A)); vesti(); },
  vai: id => { U.sch = id; }, vista: id => { U.vista = id; U.tara = null; },
  annulla() { if (ospite()) { if (U.ultime) { manda({ t: 'togli', ids: U.ultime }); U.ultime = null; rimetti(); toast('Annullato'); } return; } if (annulla) { S = JSON.parse(annulla); annulla = null; U.fin = null; rimetti(); toast('Annullato'); } },
  piugioc(id) {
    const P = S.partita, col = +id, nome = U.nomeg.trim(), suo = P.gioc.find(g => g.col === col), nomi = P.gioc.map(g => g.nome); let i = nomi.length + 1; while (nomi.includes('Giocatore ' + i)) i++;
    if (!nome && suo) { $('#nomeg').focus(); toast(`Il ${C.COLORI[col][0]} è di ${suo.nome}: scrivi prima il nome`); return false; }
    // Chi scrive il nome prende il posto di un "Giocatore N", meglio se di quel colore.
    const g = nome && (suo || P.gioc.find(segnaposto));
    if (g) { g.nome = nome; g.col = col; } else P.gioc.push({ id: L.nuovoId(), nome: nome || 'Giocatore ' + i, col });
    U.nomeg = '';
  },
  abituale(nome) {
    const a = S.amici.find(x => x.nome === nome), usati = S.partita.gioc.map(g => g.col), P = S.partita;
    // Se è rimasto un segnaposto "Giocatore N" senza punti, prende il suo posto.
    const vuoto = P.gioc.find(segnaposto);
    if (vuoto) { vuoto.nome = a.nome; if (!usati.includes(a.col)) vuoto.col = a.col; return; }
    P.gioc.push({ id: L.nuovoId(), nome: a.nome, col: usati.includes(a.col) ? C.COLORI.findIndex((_, k) => !usati.includes(k)) : a.col });
  },
  viagioc(id) {
    if (S.partita.log.some(r => r.g.includes(id))) return toast(gioc(id).nome + ' ha già dei punti. Chiudi la partita o azzerala prima.');
    ricorda(); S.partita.gioc = S.partita.gioc.filter(g => g.id !== id); U.calc.g = U.calc.g.filter(g => g !== id); toast('Giocatore tolto', true);
  },
  colore(id) { const g = gioc(id), usati = S.partita.gioc.filter(x => x !== g).map(x => x.col); do g.col = (g.col + 1) % C.COLORI.length; while (usati.includes(g.col)); },
  col: id => togli(S.partita.col, id),
  // Un comando per espansione: no, solo tessere, con regole.
  stato(k) {
    const [id, v] = [k.slice(0, k.lastIndexOf(':')), k.slice(k.lastIndexOf(':') + 1)], P = S.partita, d = L.disponibili(S).find(x => x.esp.id === id); if (!d) return;
    const suoi = new Set(d.esp.moduli.map(m => m.id)), metti = d.moduli.filter(m => v === 'si' || v === 'solo' && L.puoSolo(m)).map(m => m.id);
    ricorda(); P.solo = P.solo.filter(x => !suoi.has(x)).concat(v === 'solo' ? metti : []); P.moduli = P.moduli.filter(x => !suoi.has(x)).concat(metti);
    toast(d.esp.nome + (v === 'no' ? ': tolta' : v === 'solo' ? ': solo tessere' : ': con regole'), true);
  },
  metti(id, el) { azioni.stato(el.dataset.e + ':si'); },
  aggiungi() { U.aggiungi = !U.aggiungi; },
  solo: id => togli(S.partita.solo, id),
  apritavolo() { apriTavolo(T.nuovoCodice()); },
  entratavolo() { const c = U.codice.trim().toUpperCase(); if (!/^[A-Z]{6}$/.test(c)) return toast('Il codice ha 6 lettere'); entraTavolo(c); },
  escitavolo() { if (ospite() && tavolo.coda.length && tavolo.pronto) { U.esci = true; setTimeout(() => $('.avv')?.scrollIntoView({ block: 'center' }), 0); return; } esciTavolo(); },
  escidavvero() { esciTavolo(); }, resta() { U.esci = false; },
  cambiatavolo() { const c = U.altroTavolo; esciTavolo(); entraTavolo(c); }, restatavolo() { U.altroTavolo = ''; },
  sono(id) { if (ospite()) { if (tavolo.coda.length) return toast('Aspetta: sto ancora mandando le tue mosse'); tavolo.sono(id); } else tavolo.io = tavolo.io === id ? '' : id; tienimi(); U.calc.g = miei(); if (ospite()) U.sch = 'punti'; },
  sonoaltro() {
    const nome = $('#nuovonome').value.trim(); if (!nome) return toast('Scrivi il tuo nome');
    const id = 'o' + L.nuovoId(); manda({ t: 'nuovo', id, nome }); U.nuovo = ''; tavolo.sono(id); U.calc.g = miei(); U.sch = 'punti';
  },
  invita() { navigator.share ? navigator.share({ title: 'Carcassonne in tavola', text: 'Entra al tavolo ' + tavolo.cod, url: link() }).catch(() => {}) : copiaTesto(link()); return false; },
  mod(id) {
    const m = S.partita.moduli, x = C.SERVE[id]; togli(m, id); S.partita.solo = S.partita.solo.filter(y => y !== id);
    if (x && m.includes(id) && !m.includes(x) && L.disponibili(S).some(d => d.moduli.some(y => y.id === x))) { m.push(x); toast('Aggiunte anche le tessere che servono'); }
  },
  viaecc() { S.partita.regEsp = {}; }, viafin() { U.fin = null; },
  cercatutte() { U.dove = 'tutte'; }, pred(id, el) { manda({ t: 'bene', g: id, k: 'pred', n: el.checked ? 1 : 0 }); },
  finale(id) { U.finale = !!id; U.vista = id ? 'segna' : 'fine'; U.calc = { tipo: 'strada', n: 1, completa: !id, g: miei() }; },
  reged: id => { S.partita.regEd = id; },
  async installa() { const p = invito; invito = null; await p?.prompt(); },
  caso(id) { ricorda(); S.partita.solo = []; S.partita.moduli = L.aCaso(S, +id); toast('Mazzo sorteggiato', true); },
  solobase() { ricorda(); S.partita.solo = []; S.partita.moduli = ['base']; toast('Resta solo il gioco base', true); },
  spunta: (id, el) => { if (el.checked) S.partita.spunte[id] = true; else delete S.partita.spunte[id]; },
  fase: id => { U.fase = U.fase === id ? '' : id; }, dove: id => { U.dove = id; },
  tipo: id => { const c = U.calc; U.calc = { tipo: id, n: Math.max(0, c.n), alto: c.alto && c.n > 10, completa: c.completa, g: c.g, m: c.m, ladro: c.ladro }; },
  opz(id, el) { const c = U.calc; c[id] = el.checked; if (el.checked && id === 'mago') c.strega = false; if (el.checked && id === 'strega') c.mago = false; },
  n: id => { U.calc.n = +id; U.calc.alto = false; }, stemmi: id => { U.calc.stemmi = +id; U.calc.altiS = false; },
  alto(id) { const c = U.calc; if (id === 'n') { c.alto = true; if (c.tipo !== 'altro') c.n = Math.max(11, c.n); } else { c.altiS = true; c.stemmi = Math.max(4, c.stemmi || 0); } }, chi: id => togli(U.calc.g, id),
  meno: (id, el) => gira(el, -1), piu: (id, el) => gira(el, 1),
  segna() {
    const c = U.calc, P = S.partita; c.g = c.g.filter(gioc);
    if (!c.g.length) return toast('Tocca prima chi prende i punti');
    const p = L.punti(c.tipo, calcolo()), che = c.tipo === 'altro' ? (c.motivo || 'Altro') : TIPI.find(t => t[0] === c.tipo)[1];
    if (!p) return toast('Sono 0 punti: non c\'è niente da segnare');
    ricorda(); const righe = [{ i: L.nuovoId(), g: [...c.g], p, che, ...(c.m ? { m: true } : {}) }];
    let t = `${p > 0 ? '+' : ''}${p} a ${c.g.map(id => gioc(id).nome).join(', ')}`;
    const q = furto(c, p), nome = id => gioc(id).nome;
    if (q) { righe.push({ i: righe[0].i + '+', g: [c.ladro], p: q, che: 'Predone su ' + c.g.filter(x => x !== c.ladro).map(nome).join(' e ').slice(0, 60) }); t += `, +${q} a ${nome(c.ladro)}`; }
    manda({ t: 'segna', righe }); U.ultime = righe.map(r => r.i); U.prec = { ...c, g: [...c.g] };
    // Nel conteggio finale non si pescano più messaggi.
    const on = moduliOn(), finale = U.finale || c.tipo === 'campo' && !on.has('abb-fien') || c.tipo === 'fienile';
    const su5 = on.has('messaggi') && !finale ? c.g.filter(id => L.messaggio(S, id, !!c.m)).concat(q && !c.g.includes(c.ladro) && L.messaggio(S, c.ladro, false) ? [c.ladro] : []) : [];
    if (su5.length) t += `. Messaggio per ${su5.map(nome).join(' e ')}, se è di turno`;
    U.salta = [...c.g]; U.calc = { tipo: c.tipo, n: 1, completa: !U.finale, g: miei() }; toast(t, true); scrollTo(0, 0);
  },
  vialog(id) { ricorda(); manda({ t: 'togli', ids: [id, id + '+'] }); toast('Mossa tolta', !ospite()); },
  azzera() { ricorda(); nuovaPartita(); toast('Punti azzerati', true); },
  archivia() {
    ricorda(); const P = S.partita;
    const fin = { id: L.nuovoId(), t: Date.now(), tess: L.riepilogo(S).tess, esp: L.inGioco(S), gioc: L.ordine(S, true).map(({ g, p }) => ({ nome: g.nome.trim() || 'Senza nome', col: g.col, p })) };
    S.storico.push(fin); U.fin = fin; if (tavolo) tavolo.ult = fin.id;
    for (const g of P.gioc) { const n = g.nome.trim(); if (n && !/^Giocatore \d$/.test(n) && !S.amici.some(a => a.nome.toLowerCase() === n.toLowerCase())) S.amici.push({ nome: n, col: g.col }); }
    nuovaPartita(); U.sch = 'storico'; U.vista = 'segna'; toast('Partita archiviata', true);
  },
  viastorico(id) { ricorda(); S.storico = S.storico.filter(p => p.id !== id); toast('Partita eliminata', true); },
  viaamico(n) { ricorda(); S.amici = S.amici.filter(a => a.nome !== n); toast('Tolto dagli abituali', true); },
  tara: id => { U.tara = { passo: +id, p: [] }; }, tarastop: () => { U.tara = null; }, tarameno: () => { U.tara.p.pop(); },
  punto(id, el, e) {
    const r = el.getBoundingClientRect(), t = U.tara;
    t.p.push([+((e.clientX - r.left) / r.width * 100).toFixed(1), +((e.clientY - r.top) / r.height * 100).toFixed(1)]);
    if (t.p.length === 50 / t.passo) { foto.p = t.p; U.tara = null; toast(scrivi(KF, JSON.stringify(foto)) ? 'Tabellone pronto' : 'Pronto, ma la foto non si salva: manca spazio'); }
  },
  viafoto() { foto = null; scrivi(KF, null); },
  scat: id => { U.scat = id; },
  piucol() { const c = { id: L.nuovoId(), nome: 'Nuova collezione', poss: {} }; S.collezioni.push(c); U.scat = c.id; },
  viacol(id) {
    ricorda(); S.collezioni = S.collezioni.filter(c => c.id !== id); S.partita.col = S.partita.col.filter(c => c !== id);
    if (!S.partita.col.length) S.partita.col = [S.collezioni[0].id]; toast('Collezione eliminata', true);
  },
  ho(id) {
    const p = col().poss; if (!p[id]) { p[id] = { ed: L.catalogo(S).find(e => e.id === id).ed || 'c2', via: [] }; return; }
    if (p[id].via.length) { p[id].via = []; return; }
    ricorda(); delete p[id]; toast('Tolta da ' + col().nome, true);
  },
  parte(id, el) {
    const p = col().poss, k = el.dataset.e, e = L.catalogo(S).find(x => x.id === k), altre = e.moduli.map(m => m.id).filter(x => x !== id);
    if (!p[k]) { p[k] = { ed: e.ed || 'c2', via: altre }; return; }
    togli(p[k].via, id);
    if (e.moduli.every(m => p[k].via.includes(m.id))) delete p[k];
  },
  salvaextra() {
    const x = U.x, nome = (x.nome || '').trim(); if (!nome) { toast('Manca il nome'); $('#x-nome').focus(); return false; }
    const id = x.id || 'x' + L.nuovoId();
    const e = { id, nome, gruppo: 'Aggiunte da voi', moduli: [{ id: id + 'm', nome, tess: L.lim(x.tess), g: pezzi(x.pezzi), c: pezzi(x.comuni), regole: Object.keys(C.FASI).flatMap(f => (x[f] || '').split('\n').map(t => t.trim().slice(0, 2000)).filter(Boolean).map(t => [f, t])) }] };
    const i = S.extra.findIndex(y => y.id === id);
    if (i < 0) { S.extra.push(e); col().poss[id] = { ed: 'c2', via: [] }; if (S.partita.col.includes(col().id)) S.partita.moduli.push(id + 'm'); toast(S.partita.col.includes(col().id) ? 'Aggiunta e messa in gioco' : 'Aggiunta a ' + col().nome); }
    else { S.extra[i] = e; toast('Modifiche salvate'); }
    U.x = {}; $('#formextra').open = false;
  },
  modextra(id) {
    const e = S.extra.find(x => x.id === id), m = e.moduli[0], u = v => (v || []).map(x => x.join(' ')).join(', ');
    U.x = { id, nome: e.nome, tess: m.tess, pezzi: u(m.g), comuni: u(m.c) };
    for (const [f, t] of m.regole) U.x[f] = (U.x[f] ? U.x[f] + '\n' : '') + t;
    $('#formextra').open = true; setTimeout(() => $('#formextra').scrollIntoView(), 0);
  },
  lasciaextra() { U.x = {}; $('#formextra').open = false; },
  viaextra(id) { ricorda(); U.x = {}; S.extra = S.extra.filter(e => e.id !== id); S.collezioni.forEach(c => delete c.poss[id]); toast('Espansione eliminata', true); },
  copia() { copiaTesto(JSON.stringify(S)); return false; },
  copiarotto() { copiaTesto(rotto); return false; },
  viarotto() { rotto = ''; scrivi(K + '-rotto', null); },
  ripristina() {
    let n; try { n = L.leggiBackup(U.incolla); } catch (e) { toast('Questo testo non è una copia valida'); return false; }
    ricorda(); S = n; U.incolla = ''; U.calc.g = []; U.scat = ''; toast('Dati sostituiti', true);
  },
  async avviadiretta() {
    const lett = 'ABCDEFGHJKLMNPQRSTUVWXYZ', cod = Array.from(crypto.getRandomValues(new Uint8Array(5)), b => lett[b % 24]).join('');
    diretta = { cod, err: 'Avvio…', ult: '' }; trasmetti();
  },
  fermadiretta() { const d = diretta; diretta = null; db.doc('dirette/' + d.cod).delete().catch(() => {}); },
  guarda() {
    const cod = U.codice.trim().toUpperCase(); if (!/^[A-Z]{5}$/.test(cod)) return toast('Il codice ha 5 lettere');
    const s = spettatore = { cod, dati: null, err: '' }, fermo = setTimeout(() => { s.err = 'Non riesco a collegarmi. Continuo a provare.'; disegna(); }, 10000);
    s.via = db.doc('dirette/' + cod).onSnapshot(q => {
      if (q.metadata.fromCache && !q.exists) return;
      if (!q.metadata.fromCache) { clearTimeout(fermo); s.err = ''; }
      const d = q.exists ? q.data() : null, ok = d && Array.isArray(d.gioc) && d.gioc.every(g => g && C.COLORI[g.col]) && Array.isArray(d.esp) && Array.isArray(d.ultime);
      if (ok) s.dati = d; else s.err = s.dati ? 'La diretta è finita.' : 'Nessuna diretta con questo codice.';
      if (spettatore === s && U.sch === 'punti') disegna();
    }, () => { clearTimeout(fermo); s.err = 'Collegamento perso. Riapri la diretta.'; if (spettatore === s) disegna(); });
  },
  nonguardare() { spettatore.via?.(); spettatore = null; }
};

// Più e meno accanto a un numero.
function gira(b, d) {
  const i = b.parentNode.querySelector('input'); i.value = (parseInt(i.value, 10) || 0) + d;
  i.dispatchEvent(new Event('input', { bubbles: true })); return false;
}

// Una scrittura alla volta, solo se i punti sono cambiati.
async function trasmetti() {
  const d = diretta; if (!d || !db || d.occupato) return;
  const dati = { gioc: S.partita.gioc.map(g => ({ nome: g.nome, col: g.col, p: L.totale(S, g.id) })), tess: L.riepilogo(S).tess, esp: L.inGioco(S), ultime: S.partita.log.slice(-6).reverse().map(r => `${r.che}: ${r.p} a ${r.g.map(id => gioc(id)?.nome).filter(Boolean).join(', ')}`) };
  const t = JSON.stringify(dati); if (t === d.ult) return;
  d.occupato = true; let err = '';
  try { await db.doc('dirette/' + d.cod).set(dati); d.ult = t; } catch (e) { err = e.code === 'invalid_argument' ? 'Con questo account puoi guardare, ma non trasmettere.' : 'Invio non riuscito. Riprovo alla prossima mossa.'; }
  const cambia = d.err !== err; d.err = err;
  if (diretta !== d) { db.doc('dirette/' + d.cod).delete().catch(() => {}); return; }
  if (cambia && U.sch === 'punti' && U.vista === 'diretta') disegna();
  setTimeout(() => { d.occupato = false; if (!err) trasmetti(); }, 700);
}

function caricaFoto(file) {
  const u = URL.createObjectURL(file), im = new Image();
  im.onload = () => {
    const k = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
    foto = { img: c.toDataURL('image/jpeg', .75), p: [] }; U.tara = { passo: 5, p: [] }; disegna();
  };
  im.onerror = () => { URL.revokeObjectURL(u); toast('Questa foto non si apre: prova con un JPEG'); };
  im.src = u;
}

const chiudiOpz = () => { U.opz = false; vistaOpzioni(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && U.opz) { chiudiOpz(); $('#ingranaggio').focus(); } });
addEventListener('click', e => {
  if (U.opz && !e.target.closest('#opzioni,#ingranaggio')) chiudiOpz();
  const b = e.target.closest('[data-a]'); if (!b || b.type === 'checkbox') return;
  const { a, id } = b.dataset;
  if ($('#toast button') && !['annulla', 'vai', 'vista', 'chi', 'tipo', 'n', 'piu', 'meno', 'fase', 'opzioni', 'tema', 'sfondo'].includes(a)) { $('#toast').remove(); annulla = null; }
  if (azioni[a](id, b, e) !== false) { salva(); disegna(); }
});
addEventListener('change', e => {
  const t = e.target, { a, c, id } = t.dataset;
  if (a && t.type === 'checkbox') azioni[a](id, t);
  else if (c === 'ed') col().poss[id].ed = t.value;
  else if (c === 'regesp') { if (t.value) S.partita.regEsp[id] = t.value; else delete S.partita.regEsp[id]; }
  else if (c === 'ladro') U.calc.ladro = t.value;
  else if (c === 'segno') manda({ t: 'segno', k: id, g: t.value, n: S.partita.segni[id]?.n || 0 });
  else if (c === 'foto') { if (t.files[0]) caricaFoto(t.files[0]); return; }
  else return;
  annulla = null; if ($('#toast button')) $('#toast').remove();
  salva(); disegna();
});
addEventListener('input', e => {
  const t = e.target, { c, n, x, bene, segno, id } = t.dataset, P = S.partita;
  if (t.id === 'cerca') { U.cerca = t.value; $('#elenco').innerHTML = elenco(); }
  if (x) U.x[x] = t.value;
  if (c === 'incolla') U.incolla = t.value;
  if (c === 'nomeg') U.nomeg = t.value;
  if (c === 'codice') U.codice = t.value;
  if (c === 'nuovonome') U.nuovo = t.value;
  if (n === 'motivo') U.calc.motivo = t.value;
  else if (n) {
    const v = L.lim(t.value, U.calc.tipo === 'altro' && n === 'n' ? -999 : 0); U.calc[n] = v; if (t.value !== '' && t.value !== '-' && +t.value !== v) t.value = v;
    $$('.dita button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.id === U.calc.n));
  }
  if (n) $('#segna').innerHTML = testoSegna();
  if (bene) { const [g, k] = bene.split(':'); manda({ t: 'bene', g, k, n: L.lim(t.value) }); if (t.value !== '') t.value = L.lim(t.value); }
  if (segno) { manda({ t: 'segno', k: segno, g: P.segni[segno]?.g || '', n: L.lim(t.value) }); if (t.value !== '') t.value = L.lim(t.value); }
  if (bene || segno) $('#bonus').innerHTML = mostraFinale();
  if (c === 'nome') gioc(id).nome = t.value;
  if (c === 'nomecol') { col().nome = t.value; const b = $('[data-a=scat][aria-pressed=true]'); if (b) b.textContent = t.value; }
  if (c === 'nota') S.note[id] = t.value;
  if (['nome', 'nomecol', 'nota'].includes(c) || bene || segno) { annulla = null; if ($('#toast button')) $('#toast').remove(); salva(); }
});

// I nomi di partenza si sostituiscono scrivendoci sopra.
addEventListener('focusin', e => { if (e.target.dataset?.c === 'nome' && /^Giocatore \d$/.test(e.target.value)) e.target.select(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); invito = e; if (U.sch === 'partita') disegna(); });
addEventListener('appinstalled', () => { invito = null; navigator.storage?.persist?.(); if (U.sch === 'partita') disegna(); });

const hot = window.claude?.hot;
if (hot?.data?.U) { Object.assign(U, hot.data.U); diretta = hot.data.dir ? { cod: hot.data.dir, err: '', ult: '' } : null; }
hot?.snapshot?.(() => ({ U: { ...U, tara: null, salta: null }, dir: diretta?.cod || '' }));
// Un tavolo lasciato aperto riprende da solo; il link del QR porta dentro.
function daLink() {
  const c = location.hash.match(/^#tavolo=([A-Za-z]{6})$/); if (!c || !sulSito) return false;
  history.replaceState(null, '', location.pathname);
  const cod = c[1].toUpperCase(); if (tavolo?.cod !== cod) { if (tavolo?.ruolo === 'host') { U.altroTavolo = cod; U.sch = 'partita'; } else { if (tavolo) esciTavolo(); entraTavolo(cod); } } return true;
}
{
  let v = null; try { v = JSON.parse(leggi(KT)); } catch (e) { /* niente da riprendere */ }
  const stesso = v && location.hash.toUpperCase() === '#TAVOLO=' + v.cod;
  if (stesso) history.replaceState(null, '', location.pathname);
  if (sulSito && v && /^[A-Z]{6}$/.test(v.cod) && (stesso || !/^#tavolo=/.test(location.hash))) {
    if (v.ruolo === 'host') apriTavolo(v.cod, v.io); else entraTavolo(v.cod, v.io, Array.isArray(v.coda) ? v.coda : [], v.ult, v.base);
    if (v.ruolo === 'host') tavolo.ult = v.ult;
  } else daLink();
}
addEventListener('hashchange', () => { if (daLink()) disegna(); });
if (tavolo) U.calc.g = miei();
if (!ospite() && !hot?.data?.U && S.partita.log.length && !U.altroTavolo) U.sch = 'punti'; // partita iniziata: si riparte dai punti
salva(); disegna();
Promise.resolve(window.claude?.use?.('db')).then(x => { db = x || null; trasmetti(); if (db && U.sch === 'punti' && U.vista === 'diretta') disegna(); }).catch(() => {});
if ('serviceWorker' in navigator && location.hostname.endsWith('github.io')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
