// Le regole del gioco, senza schermo né rete: si prova con node tests/logica.test.js
// La partita vera (P) sta sul server (server/cuore.mjs); i telefoni mandano mosse e ricevono una vista fatta per loro.
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./parole.js')); else root.GIOCO = make(root.PAROLE); })(typeof self !== 'undefined' ? self : this, function (PAROLE) {
  'use strict';
  const MAX = 12, MIN = 3, GRAZIA = 3500, LATO = 800, MAX_NUMERI = 30000, COLORI = 16;
  const BASE = { giri: 2, guess: 0, chiudi: false, tDisegno: 90, tTitolo: 40, tVoto: 30, premi: 1, arriva: true, sfoglia: true, gran: true, mazzi: Object.keys(PAROLE).slice(0, 4) };
  const SCELTE = { giri: [1, 2, 3, 4, 5, 6, 8, 10], guess: [0, 1, 2, 3, 4, 5, 6], tDisegno: [45, 60, 90, 120, 180, 0], tTitolo: [20, 40, 60, 90, 0], tVoto: [15, 30, 45, 60, 0], premi: [1, 2] };
  const testo = (s, n) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n).trim() : '';
  const mescola = (v, caso) => { v = [...v]; for (let i = v.length - 1; i > 0; i--) { const j = caso() * (i + 1) | 0; [v[i], v[j]] = [v[j], v[i]]; } return v; };

  function pulisciCfg(c) {
    const r = { ...BASE }; if (!c || typeof c !== 'object') return r;
    for (const k in SCELTE) if (SCELTE[k].includes(c[k])) r[k] = c[k];
    r.chiudi = !!c.chiudi; r.arriva = c.arriva !== false; r.sfoglia = c.sfoglia !== false; r.gran = c.gran !== false;
    if (Array.isArray(c.mazzi)) { const m = c.mazzi.filter(x => Object.hasOwn(PAROLE, x)); if (m.length) r.mazzi = [...new Set(m)]; }
    return r;
  }
  // Il colore è un numero della tavolozza, oppure 1000 + il valore RGB per i colori scelti a mano.
  // Un disegno è una lista di gesti: [colore, spessore, x, y, x, y…] per un tratto, [colore, -1, x, y] per il secchiello.
  function pulisciDisegno(d) {
    if (!Array.isArray(d)) return []; const r = []; let n = 0;
    for (const g of d) {
      if (!Array.isArray(g) || g.length < 4 || g.length % 2 || !g.every(Number.isInteger)) continue;
      if (!(g[0] >= 0 && g[0] < COLORI || g[0] >= 1000 && g[0] <= 1000 + 0xffffff) || (g[1] !== -1 && (g[1] < 1 || g[1] > 120))) continue;
      n += g.length; if (n > MAX_NUMERI) break;
      r.push(g.map((x, i) => i < 2 ? x : Math.max(-60, Math.min(LATO + 60, x))));
    }
    return r;
  }

  // In automatico il quaderno passa una volta da tutti e finisce sempre con un titolo.
  // Se i giocatori sono dispari i passaggi tornano pari così: chi sceglie la parola non la disegna, comincia il vicino.
  const salta = (cfg, n) => !cfg.guess && n % 2 === 1;
  // In tre ci si ferma a un titolo (più l'eventuale disegno finale): oltre, ognuno ritroverebbe subito la propria roba.
  function passi(cfg, n) { const p = cfg.guess ? cfg.guess * 2 + (cfg.chiudi ? 1 : 0) : n - n % 2; return n <= 3 ? Math.min(p, cfg.guess && cfg.chiudi ? 3 : 2) : p; }
  // Di quanti posti si è spostato il quaderno: passa da tutti gli altri prima di tornare da uno già visto. Gli scatti fra un passaggio
  // e l'altro sono tutti diversi: così chi riceve la tua roba cambia ogni volta, invece di essere sempre il vicino.
  const percorsi = {};
  function percorso(n) {
    if (percorsi[n]) return percorsi[n]; const r = [], scatti = new Set();
    const cerca = () => { if (r.length === n - 1) return true; const da = r.length ? r.at(-1) : 0; for (let p = 1; p < n; p++) { const s = (p - da + n) % n, conta = r.length || n % 2 === 0; if (r.includes(p) || conta && scatti.has(s) || n > 3 && r.length === 1 && s === r[0]) continue; r.push(p); if (conta) scatti.add(s); if (cerca()) return true; r.pop(); if (conta) scatti.delete(s); } return false; }; // in dispari tutti diversi non si può: il primo può tornare, ma non subito dopo
    cerca(); return percorsi[n] = r;
  }
  const spinta = (s, n, sal) => sal ? percorso(n)[s % (n - 1)] : s ? percorso(n)[(s - 1) % (n - 1)] : 0;
  function durata(cfg, n) {
    n = Math.max(MIN, n); const p = passi(cfg, n); let t = 20;
    for (let s = 0; s < p; s++) t += s % 2 ? (cfg.tTitolo || 40) * .7 : (cfg.tDisegno || 90) * .85;
    return Math.round(cfg.giri * (t + n * (p * 5 + 12)) / 60);
  }

  const nuova = cfg => ({ v: 1, part: 1, fase: 'attesa', cfg: pulisciCfg(cfg), capo: '', gioc: [], conta: 0, giro: 0, ordine: [], quad: [], passo: 0, scad: null, mostra: null, usate: [], album: [] });
  const chi = (P, io) => io ? P.gioc.find(g => g.io === io) : undefined;
  const perId = (P, id) => P.gioc.find(g => g.id === id);

  function profilo(P, io, a) {
    const nome = testo(a.nome, 14), av = typeof a.av === 'string' && /^SF[0-9a-zA-Z]{5,20}-[0-9a-zA-Z]{10,40}$/.test(a.av) ? a.av : ''; if (!nome || typeof io !== 'string' || io.length < 6) return false;
    let g = chi(P, io); if (!g && P.gioc.filter(x => !x.fuori).length >= MAX) return false;
    const preso = P.gioc.some(x => x !== g && !x.fuori && x.nome.toLowerCase() === nome.toLowerCase());
    let n = nome; for (let i = 2; preso && P.gioc.some(x => x !== g && x.nome.toLowerCase() === n.toLowerCase()); i++) n = nome.slice(0, 11) + ' ' + i;
    if (!g) P.gioc.push(g = { id: 'g' + ++P.conta, io, punti: 0 });
    g.nome = n; g.av = av; g.fuori = false; return true;
  }

  const secondi = P => P.fase === 'scegli' ? (P.cfg.tTitolo ? 30 : 0) : P.passo % 2 ? P.cfg.tTitolo : P.cfg.tDisegno;
  const avviaTempo = (P, ora) => { const s = secondi(P); P.scad = s ? ora + s * 1000 : null; P.bozze = {}; P.fretta = null; };
  const quadernoDi = (P, id) => { const i = P.ordine.indexOf(id), n = P.ordine.length; if (i < 0) return -1; return P.fase === 'scegli' ? i : ((i - spinta(P.passo, n, P.salta)) % n + n) % n; };
  // A chi andrà quello che id sta facendo adesso; null se dopo si sfogliano i quaderni.
  const vaA = (P, id) => { const i = quadernoDi(P, id), n = P.ordine.length, s = P.fase === 'scegli' ? 0 : P.passo + 1; return i < 0 || s >= P.nPassi ? null : P.ordine[(i + spinta(s, n, P.salta)) % n]; };
  const attesa = P => P.fase === 'scegli' ? 0 : P.passo + 1; // quale voce si sta scrivendo nei quaderni

  function avvia(P, presenti, ora, caso = Math.random) {
    if (!['attesa', 'classifica'].includes(P.fase) || P.fase === 'classifica' && P.giro >= P.cfg.giri) return false;
    const dentro = P.gioc.filter(g => !g.fuori && presenti.includes(g.io)); if (dentro.length < MIN) return false;
    P.giro++; P.ordine = mescola(dentro.map(g => g.id), caso); P.fase = 'scegli'; P.passo = 0; P.mostra = null;
    let mazzo = P.cfg.mazzi.flatMap(m => PAROLE[m]).filter(w => !P.usate.includes(w));
    if (mazzo.length < P.ordine.length * 3) { P.usate = []; mazzo = P.cfg.mazzi.flatMap(m => PAROLE[m]); }
    mazzo = mescola(mazzo, caso);
    P.quad = P.ordine.map((id, i) => ({ di: id, opz: mazzo.slice(i * 3, i * 3 + 3), voci: [], premi: [] }));
    P.usate.push(...P.quad.flatMap(q => q.opz)); P.nPassi = passi(P.cfg, P.ordine.length); P.salta = salta(P.cfg, P.ordine.length);
    avviaTempo(P, ora); return true;
  }
  // Cosa resta di chi non ha consegnato: la bozza, se il suo telefono ha fatto in tempo a mandarla, altrimenti un foglio bianco.
  const resto = (P, id, q) => P.fase === 'scegli' ? { da: id, t: 't', v: q.opz[0] } : { da: id, t: P.passo % 2 ? 't' : 'd', v: P.bozze?.[id] ?? (P.passo % 2 ? '' : []) };
  function seTutti(P, ora) {
    const k = attesa(P); for (const id of P.ordine) if (perId(P, id)?.fuori) { const q = P.quad[quadernoDi(P, id)]; q.voci[k] ??= resto(P, id, q); } // chi è uscito non si aspetta
    if (!P.quad.every(q => q.voci[k])) return;
    if (P.fase === 'scegli') { P.fase = 'gioca'; P.passo = 0; } else if (P.passo + 1 < P.nPassi) P.passo++;
    else { P.fase = 'mostra'; P.scad = null; P.bozze = {}; P.mostra = { q: 0, n: 1, voto: false }; return; }
    avviaTempo(P, ora); seTutti(P, ora);
  }
  function chiudiPasso(P, ora) {
    const k = attesa(P);
    for (const id of P.ordine) {
      const q = P.quad[quadernoDi(P, id)]; q.voci[k] ??= resto(P, id, q);
    }
    seTutti(P, ora);
  }
  // La parola da disegnare è l'ultimo titolo scritto davvero: se qualcuno ha lasciato in bianco si torna al precedente.
  const parolaPer = q => { for (let i = q.voci.length - 1; i >= 0; i--) if (q.voci[i].t === 't' && q.voci[i].v) return q.voci[i].v; return ''; };

  const votabili = q => q.voci.map((v, i) => i && v.da !== q.di && (v.t === 't' ? v.v : v.v.length) ? i : -1).filter(i => i > 0);
  // La parola è arrivata intera se l'ultimo titolo è uguale al primo, senza badare ad accenti, maiuscole e articoli.
  const liscia = w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^(il|lo|la|i|gli|le|l|un|uno|una) (?=.)/, '');
  const ultimoTitolo = q => { for (let i = q.voci.length - 1; i > 1; i--) if (q.voci[i].t === 't') return i; return 0; };
  const combacia = q => { const i = ultimoTitolo(q), a = liscia(q.voci[0].v); return !!i && !!a && liscia(q.voci[i].v) === a; };
  // Quanto è rimasto della parola: 0 lontana, 1 vicina, 2 uguale. Votano tutti tranne chi prenderebbe quei punti,
  // cioè chi ha scritto l'ultimo titolo e chi ha fatto l'ultimo disegno. Se è proprio identica non serve votare.
  const arrivati = q => { const i = ultimoTitolo(q); return i && q.voci[i].v ? [q.voci[i].da, q.voci[i - 1].da] : []; };
  const giudici = (P, q) => { const a = arrivati(q); return !P.cfg.arriva || !a.length || combacia(q) ? [] : P.ordine.filter(id => !a.includes(id) && !perId(P, id)?.fuori); };
  function chiudiVoto(P, q) {
    const v = Object.values(q.vic || {}), a = P.cfg.arriva ? arrivati(q) : [];
    q.votato = true; q.pVic = !a.length ? 0 : combacia(q) ? 2 : v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length) : 0; q.vicDa = q.pVic ? a : [];
    for (const id of q.vicDa) { const g = perId(P, id); if (g) g.punti += q.pVic; }
  }
  // Il voto si chiude da solo quando il proprietario ha premiato e hanno votato tutti quelli collegati.
  function forseChiudi(P, q, presenti) { if (q.premiato && !q.votato && giudici(P, q).every(id => q.vic?.[id] !== undefined || presenti && !presenti.includes(perId(P, id)?.io))) chiudiVoto(P, q); }
  // Uno se ne va a partita in corso: se si aspettava solo lui, si va avanti.
  function via(P, g, ora, presenti) { g.fuori = true; if (P.fase === 'scegli' || P.fase === 'gioca') seTutti(P, ora); else if (P.fase === 'mostra' && P.mostra.voto) forseChiudi(P, P.quad[P.mostra.q], presenti); else if (P.fase === 'gran') forseGran(P, presenti); }
  function vota(P, scelte, presenti) {
    const q = P.quad[P.mostra.q], ok = votabili(q); if (!Array.isArray(scelte)) return false;
    const s = [...new Set(scelte)]; if (!s.length || s.length > P.cfg.premi || !s.every(i => ok.includes(i))) return false;
    if (s.length === 2 && q.voci[s[0]].t === q.voci[s[1]].t) return false;
    q.premi = s; q.premiato = true; for (const i of s) { const g = perId(P, q.voci[i].da); if (g) g.punti++; }
    forseChiudi(P, q, presenti); return true;
  }
  // Il gran finale: un disegno per ciascuno (uno premiato, se c'è, altrimenti a caso fra i suoi) e tutti votano il migliore della partita.
  const PREMIO_GRAN = 2;
  function granFinale(P, caso = Math.random) {
    const suoi = {}; P.album.forEach((gq, gi) => gq.forEach((q, qi) => q.voci.forEach((v, i) => { if (v.t === 'd' && v.v.length) (suoi[v.da] ??= []).push({ k: [gi, qi, i], p: q.premi.includes(i) }); })));
    const cand = mescola(Object.values(suoi).map(v => { const p = v.filter(x => x.p); return mescola(p.length ? p : v, caso)[0].k; }), caso);
    if (!P.cfg.gran || cand.length < 2) { P.fase = 'finale'; return; } P.fase = 'gran'; P.gran = { cand, voti: {} };
  }
  const voceGran = (P, [g, q, i]) => P.album[g][q].voci[i];
  function chiudiGran(P) {
    const n = P.gran.cand.map((_, i) => Object.values(P.gran.voti).filter(x => x === i).length), m = Math.max(...n);
    P.vinto = m ? P.gran.cand.filter((_, i) => n[i] === m).map(k => ({ k, n: m })) : []; for (const x of P.vinto) { const g = perId(P, voceGran(P, x.k).da); if (g) g.punti += PREMIO_GRAN; }
    P.gran = null; P.fase = 'finale'; return true;
  }
  function forseGran(P, presenti) { if (P.gioc.every(g => g.fuori || P.gran.voti[g.id] !== undefined || presenti && !presenti.includes(g.io))) chiudiGran(P); }
  // Un passo avanti nella rivelazione: voce dopo voce, poi il voto, poi il quaderno dopo.
  function avanti(P, salta) {
    const m = P.mostra; if (P.fase !== 'mostra' || !m) return false; const q = P.quad[m.q];
    if (m.n < q.voci.length) { m.n++; return true; }
    if (!m.voto) { m.voto = true; if (!votabili(q).length) { q.premiato = true; forseChiudi(P, q); } return true; }
    if (!q.votato && !q.premiato && !salta) return false;
    if (!q.votato) { chiudiVoto(P, q); return true; }
    if (m.q + 1 < P.quad.length) P.mostra = { q: m.q + 1, n: 1, voto: false };
    else { P.album.push(P.quad); P.quad = []; P.mostra = null; if (P.giro >= P.cfg.giri) granFinale(P); else P.fase = 'classifica'; }
    return true;
  }

  const dove = P => P.fase === 'attesa' ? '' : ['scegli', 'gioca', 'mostra'].includes(P.fase) ? pos(P) : P.fase;
  // Le pagine si voltano da sole: un disegno resta quanto basta a vederlo rifare, il finale quanto basta a riderne. I voti hanno il loro tempo.
  const TOLLERA = 1500; // oltre lo zero, per i voti partiti all'ultimo istante
  function orologio(P, ora) {
    if (P.fase === 'gran') { if (P.gran.scad === undefined) P.gran.scad = P.cfg.tVoto ? ora + durataGran(P) : null; return; }
    const m = P.mostra; if (P.fase !== 'mostra' || !m) return; const q = P.quad[m.q], voto = m.voto && !q.votato, s = [m.q, m.n, m.voto, !!q.votato, !voto && !!m.fermo].join(); if (s === m.segno) return; m.segno = s; const v = q.voci[m.n - 1];
    m.dura = voto ? P.cfg.tVoto * 1000 || null : !P.cfg.sfoglia || m.fermo ? null : m.voto ? 10000 : v.t === 'd' ? (v.v.length ? 5500 : 2500) : 3200 + v.v.length * 25;
    m.volta = m.dura === null ? null : ora + m.dura + (voto ? TOLLERA : 0);
  }
  const durataGran = P => Math.max(45, P.cfg.tVoto) * 1000;
  const ferma = (P, v) => { if (P.fase !== 'mostra' || !P.cfg.sfoglia) return false; P.mostra.fermo = !!v; return true; };
  const FRETTA = 10000;
  // Quando il server deve fare qualcosa da solo: fine del tempo o pagina da voltare.
  const prossimo = P => P.fase === 'mostra' ? P.mostra.volta ?? null : P.fase === 'gran' ? P.gran.scad == null ? null : P.gran.scad + TOLLERA : P.scad == null ? null : P.scad + GRAZIA;
  // Mosse di chi gioca. pos dice a quale passo si riferisce la mossa: quelle in ritardo si scartano.
  const pos = P => P.part + '.' + P.giro + '.' + (P.fase === 'mostra' ? 'm' + P.mostra.q + '.' + P.mostra.n + (P.mostra.voto ? 'v' : '') : P.fase === 'scegli' ? 's' : P.passo);
  function mossa(P, io, a, ora, presenti) {
    if (a.t === 'profilo') return profilo(P, io, a);
    // Chi ha cambiato browser o telefono riprende il suo posto, se lì non c'è più nessuno collegato.
    if (a.t === 'sono') { const x = perId(P, a.id); if (!x || chi(P, io) || !presenti || typeof io !== 'string' || io.length < 6 || !x.fuori && presenti.includes(x.io)) return false; if (P.capo === x.io) P.capo = io; x.io = io; x.fuori = false; return true; }
    // I comandi si prendono solo se chi li aveva non è più collegato; se esce, passano a uno di quelli rimasti.
    if (a.t === 'capo') { if (!presenti || presenti.includes(P.capo)) return false; P.capo = io; return true; }
    const g = chi(P, io), lascia = a.t === 'esco' && io === P.capo && P.gioc.find(x => x !== g && !x.fuori && presenti?.includes(x.io)); if (lascia) P.capo = lascia.io;
    if (!g) return !!lascia;
    if (a.t === 'esco') { if (P.fase === 'attesa') P.gioc = P.gioc.filter(x => x !== g); else via(P, g, ora, presenti); return true; }
    if (a.t === 'ferma') return P.fase === 'mostra' && P.quad[P.mostra.q].di === g.id && ferma(P, a.v); // vale anche se intanto la pagina si è voltata: la si preme proprio allora
    if (a.t === 'gran') { const k = P.fase === 'gran' && Number.isInteger(a.i) && P.gran.cand[a.i]; if (!k || voceGran(P, k).da === g.id) return false; P.gran.voti[g.id] = a.i; forseGran(P, presenti); return true; }
    if (a.pos !== pos(P)) return false;
    if (P.fase === 'mostra') {
      const q = P.quad[P.mostra.q];
      if (a.t === 'vicina') { if (!P.mostra.voto || q.votato || ![0, 1, 2].includes(a.v) || !giudici(P, q).includes(g.id)) return false; (q.vic ??= {})[g.id] = a.v; forseChiudi(P, q, presenti); return true; }
      if (q.di !== g.id) return false;
      if (a.t === 'vota') return P.mostra.voto && !q.votato && !q.premiato && vota(P, a.i, presenti);
      return a.t === 'avanti' && avanti(P);
    }
    if (P.fase !== 'scegli' && P.fase !== 'gioca') return false;
    const k = attesa(P), i = quadernoDi(P, g.id); if (i < 0) return false;
    if (a.t === 'sbrigati') { if (!P.quad[i].voci[k] || P.fretta && ora - P.fretta.ora < FRETTA) return false; P.fretta = { ora, da: g.id }; return true; } // lo dice solo chi ha già consegnato
    if (P.quad[i].voci[k]) return false;
    const q = P.quad[i]; let v;
    if (a.t === 'bozza') { if (P.fase !== 'gioca') return false; (P.bozze ??= {})[g.id] = P.passo % 2 ? testo(a.v, 60) : pulisciDisegno(a.v); return true; }
    if (P.fase === 'scegli') { const w = q.opz.includes(a.v) ? a.v : testo(a.v, 40); if (a.t !== 'titolo' || !w) return false; v = { da: g.id, t: 't', v: w }; }
    else if (P.passo % 2) { if (a.t !== 'titolo') return false; v = { da: g.id, t: 't', v: testo(a.v, 60) }; }
    else { if (a.t !== 'disegno') return false; v = { da: g.id, t: 'd', v: pulisciDisegno(a.v) }; }
    q.voci[k] = v; seTutti(P, ora); return true;
  }
  // Un comando arrivato dalla rete: vale solo da chi li ha, e (tranne regole e giocatori) solo per il momento in cui è partito.
  const comandoDi = (P, io, a, ora, presenti) => io === P.capo && (['cfg', 'togli', 'ferma'].includes(a.c.t) || a.pos === dove(P)) && comando(P, a.c, ora, presenti);
  // Comandi di chi ospita.
  function comando(P, c, ora, presenti) {
    if (c.t === 'cfg') { if (P.fase !== 'attesa') return false; P.cfg = pulisciCfg({ ...P.cfg, ...c.cfg }); return true; }
    if (c.t === 'avvia') return avvia(P, presenti, ora);
    if (c.t === 'togli') { const g = perId(P, c.id); if (!g) return false; if (P.fase === 'attesa') P.gioc = P.gioc.filter(x => x !== g); else via(P, g, ora, presenti); return true; }
    if (c.t === 'chiudi') { if (P.fase !== 'scegli' && P.fase !== 'gioca') return false; P.scad = Math.min(P.scad ?? Infinity, ora); return true; } // i telefoni consegnano da soli quel che hanno
    if (c.t === 'avanti') return P.fase === 'gran' ? chiudiGran(P) : avanti(P, true);
    if (c.t === 'ferma') return ferma(P, c.v);
    if (c.t === 'finisci') { if (P.fase !== 'classifica') return false; granFinale(P); return true; }
    if (c.t === 'daccapo') { if (P.fase !== 'finale') return false; Object.assign(P, { part: P.part + 1, fase: 'attesa', giro: 0, ordine: [], quad: [], album: [], mostra: null, scad: null, gran: null, vinto: null }); P.gioc = P.gioc.filter(g => !g.fuori); for (const g of P.gioc) g.punti = 0; return true; }
    return false;
  }
  function tic(P, ora) {
    if (P.fase === 'mostra') { if (P.mostra.volta == null || ora < P.mostra.volta) return false; avanti(P, true); orologio(P, ora); return true; }
    if (P.fase === 'gran') return P.gran.scad != null && ora >= P.gran.scad + TOLLERA && chiudiGran(P);
    if (P.scad == null || ora < P.scad + GRAZIA || P.fase !== 'scegli' && P.fase !== 'gioca') return false; chiudiPasso(P, ora); orologio(P, ora); return true;
  }
  // Da fuori si passa sempre di qui: dopo ogni mossa riuscita si rimette l'orologio delle pagine.
  const poi = f => (P, ...v) => { const ok = f(P, ...v); if (ok) orologio(P, v.find(x => typeof x === 'number') ?? 0); return ok; };

  // I disegni viaggiano a parte: nella vista c'è solo il loro nome, "partita-giro-quaderno-voce".
  const quaderni = (P, giro) => giro <= P.album.length ? P.album[giro - 1] : giro === P.giro ? P.quad : null;
  function disegno(P, k) { const m = /^(\d+)-(\d+)-(\d+)-(\d+)$/.exec(k), v = m && +m[1] === P.part && quaderni(P, +m[2])?.[+m[3]]?.voci[+m[4]]; return v && v.t === 'd' ? v.v : null; }
  // Sul server i disegni stanno in una tabella loro: qui si staccano dalla partita, e al loro posto resta un segno.
  function stacca(P) { const r = {}; P.quad.forEach((q, qi) => q.voci.forEach((v, i) => { if (v.t === 'd' && v.v.length && v.v[0] !== 0) { r[`${P.part}-${P.giro}-${qi}-${i}`] = v.v; v.v = [0]; } })); return r; }
  const voce = (P, giro, qi, v, i) => v.t === 'd' ? { da: v.da, d: `${P.part}-${giro}-${qi}-${i}`, vuoto: !v.v.length } : { da: v.da, w: v.v };

  function vista(P, io, presenti, ora) {
    const g = chi(P, io), fatti = k => id => { const i = quadernoDi(P, id); return i >= 0 && !!P.quad[i].voci[k]; }, inGioco = P.fase === 'scegli' || P.fase === 'gioca', fatto = inGioco ? fatti(attesa(P)) : () => false;
    const r = { fase: P.fase, cfg: P.cfg, giro: P.giro, giri: P.cfg.giri, passo: P.passo, nPassi: P.nPassi || 0, salta: !!P.salta, pos: dove(P), capo: !!io && io === P.capo, capoVia: !presenti.includes(P.capo), capoNome: chi(P, P.capo)?.nome || '', tu: g && !g.fuori ? g.id : null,
      fretta: P.fretta ? { da: P.fretta.da, n: P.fretta.ora, fa: ora - P.fretta.ora } : null,
      resta: P.fase === 'gran' ? P.gran.scad == null ? null : Math.max(0, P.gran.scad - ora) : P.scad == null ? null : Math.max(0, P.scad - ora),
      gioc: P.gioc.filter(x => !x.fuori || P.ordine.includes(x.id) || x.punti || P.album.length).map(x => ({ id: x.id, nome: x.nome, av: x.av, punti: x.punti, qui: !x.fuori && presenti.includes(x.io), fuori: !!x.fuori, gioca: P.ordine.includes(x.id), fatto: fatto(x.id) })) };
    if (inGioco && g) r.va = vaA(P, g.id);
    if (inGioco && g && P.ordine.includes(g.id) && !fatto(g.id)) {
      const i = quadernoDi(P, g.id), q = P.quad[i], k = attesa(P);
      r.compito = P.fase === 'scegli' ? { t: 'scegli', opz: q.opz } : P.passo % 2 ? { t: 'indovina', d: `${P.part}-${P.giro}-${i}-${k - 1}`, vuoto: !q.voci[k - 1].v.length } : { t: 'disegna', w: parolaPer(q), mia: !P.passo };
    }
    if (P.fase === 'mostra') {
      const m = P.mostra, q = P.quad[m.q];
      r.mostra = { volta: m.volta == null ? null : Math.max(0, m.volta - ora - (m.voto && !q.votato ? TOLLERA : 0)), dura: m.dura ?? null, fermo: !!m.fermo, q: m.q, tot: P.quad.length, di: q.di, voti: m.voto, votato: !!q.votato, premi: q.premi, premiato: !!q.premiato, vic: m.voto ? { giudici: giudici(P, q), hanno: Object.keys(q.vic || {}), mio: g ? q.vic?.[g.id] ?? null : null, uguale: P.cfg.arriva && combacia(q), p: q.pVic ?? null, da: q.vicDa || [], fine: q.voci[ultimoTitolo(q)].v } : null, ok: m.voto ? votabili(q) : [], altre: q.voci.length - m.n, voci: q.voci.slice(0, m.n).map((v, i) => voce(P, P.giro, m.q, v, i)) };
    }
    // Un disegno con la parola che si doveva disegnare. Durante il voto non si dice di chi è, solo se è tuo.
    const quadro = ([gi, qi, i]) => { const q = P.album[gi][qi]; return { d: `${P.part}-${gi + 1}-${qi}-${i}`, w: parolaPer({ voci: q.voci.slice(0, i) }) }; };
    if (P.fase === 'gran') r.gran = { dura: durataGran(P), voci: P.gran.cand.map(k => ({ ...quadro(k), tuo: !!g && voceGran(P, k).da === g.id })), hanno: Object.keys(P.gran.voti), mio: g ? P.gran.voti[g.id] ?? null : null };
    if (P.fase === 'finale') r.vinto = (P.vinto || []).map(x => ({ ...quadro(x.k), da: voceGran(P, x.k).da, n: x.n }));
    if (P.fase === 'finale' || P.fase === 'classifica') r.album = P.album.map((gq, gi) => gq.map((q, qi) => ({ di: q.di, premi: q.premi, pVic: q.pVic || 0, voci: q.voci.map((v, i) => voce(P, gi + 1, qi, v, i)) })));
    return r;
  }
  return { MAX, MIN, GRAZIA, LATO, BASE, SCELTE, nuova, pulisciCfg, pulisciDisegno, passi, spinta, durata, mossa: poi(mossa), comando: poi(comando), comandoDi: poi(comandoDi), tic, prossimo, vista, disegno, stacca, testo };
});
