// Rintocchi di Aldervane: le regole, senza schermo né rete. La partita vera sta sul server; ogni telefono riceve solo la sua vista.
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./parole.js')); else root.GIOCO = make(root.PAROLE); })(typeof self !== 'undefined' ? self : this, function (PAROLE) {
  'use strict';
  const MAX = 12, MIN = 3, GIRI = 8, GIRI_SOLO = 5, GRAZIA = 1500, CAMPANE = [1, 2, 3, 4];
  const SCELTE = { tScrivi: [0, 60, 90, 120, 180], clessidra: [0, 30, 45, 60, 90], tAscolto: [0, 60, 90, 120, 180] };
  const BASE = { tScrivi: 0, clessidra: 60, tAscolto: 120, mazzi: Object.keys(PAROLE).slice(0, 4) };
  const testo = (s, n) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n).trim() : '';
  const piatto = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const mescola = v => { v = [...v]; for (let i = v.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [v[i], v[j]] = [v[j], v[i]]; } return v; };
  const CODICI = CAMPANE.flatMap(a => CAMPANE.filter(b => b !== a).flatMap(b => CAMPANE.filter(c => c !== a && c !== b).map(c => '' + a + b + c)));
  const valido = c => Array.isArray(c) && CODICI.includes(c.join(''));

  function pulisciCfg(c) {
    const r = { ...BASE }; if (!c || typeof c !== 'object') return r;
    for (const k in SCELTE) if (SCELTE[k].includes(c[k])) r[k] = c[k];
    if (Array.isArray(c.mazzi)) { const m = c.mazzi.filter(x => Object.hasOwn(PAROLE, x)); if (m.length) r.mazzi = [...new Set(m)]; }
    return r;
  }
  const nuova = cfg => ({ v: 1, part: 1, fase: 'attesa', cfg: pulisciCfg(cfg), capo: '', gioc: [], conta: 0, usate: [], ...vuota() });
  const vuota = () => ({ giro: 0, quale: 0, solo: null, parole: [[], []], usati: [[], []], camp: [null, null], volta: [0, 0], cod: [null, null], ind: [null, null], prop: [[0, 0, 0], [0, 0, 0]], conf: [0, 0], storia: [], eco: [0, 0], sto: [0, 0], note: [['', '', '', ''], ['', '', '', '']], chat: [[], []], tent: [['', '', '', ''], ['', '', '', '']], scad: null, cont: null, contato: false, vinc: null, perche: '', azz: null });
  const chi = (P, io) => io ? P.gioc.find(g => g.io === io) : undefined;
  const sq = (P, s) => P.gioc.filter(g => g.sq === s && !g.fuori);
  const pos = P => [P.part, P.giro, P.fase, P.quale].join('-');
  const suonano = P => P.solo == null ? [0, 1] : [1 - P.solo];
  // Chi può decidere per la squadra: tutti tranne il campanaro, quando suona la sua torre.
  const decide = (P, g) => !(g.sq === P.quale && P.camp[g.sq] === g.id);
  const origlia = P => P.giro > 1 && !!P.camp[P.quale] && sq(P, 1 - P.quale).length > 0;
  // I compagni che possono rispondere al campanaro. Con «presenti» contano solo quelli collegati adesso.
  const compagni = (P, s, presenti) => sq(P, s).filter(g => g.id !== P.camp[s] && (!presenti || presenti.includes(g.io)));
  const completo = P => (P.conf[P.quale] || !compagni(P, P.quale).length) && (P.conf[1 - P.quale] || !origlia(P));
  const MUTE = () => ['', '', ''];
  const scadenza = (P, s, ora) => { P.scad = s ? ora + s * 1000 : null; };

  function eredita(P, g, io) { if (P.capo === g.io) P.capo = io; g.io = io; g.fuori = false; }
  function profilo(P, io, a, presenti = []) {
    const nome = testo(a.nome, 14), pg = typeof a.pg === 'string' && /^[a-z_]{3,14}$/.test(a.pg) ? a.pg : 'maerin'; if (!nome) return false;
    let g = chi(P, io);
    // A partita iniziata, chi torna da un altro telefono con il suo nome riprende il suo posto: non può finire nella torre rivale.
    if (!g && !['attesa', 'finale'].includes(P.fase)) { const x = P.gioc.find(x => x.nome.toLowerCase() === nome.toLowerCase() && !presenti.includes(x.io)); if (x) { eredita(P, x, io); g = x; } } if (!g && P.gioc.filter(x => !x.fuori).length >= MAX) return false;
    let n = nome; for (let i = 2; P.gioc.some(x => x !== g && x.nome.toLowerCase() === n.toLowerCase()); i++) n = nome.slice(0, 11) + ' ' + i;
    if (!g) { const a = sq(P, 0).length, b = sq(P, 1).length; P.gioc.push(g = { id: 'g' + ++P.conta, io, sq: P.solo != null && P.fase !== 'attesa' ? 1 - P.solo : b < a ? 1 : 0 }); }
    g.nome = n; g.pg = pg; g.fuori = false; return true;
  }

  function pronta(P, presenti) { const a = P.gioc.filter(g => !g.fuori && presenti.includes(g.io)), n = [0, 1].map(s => a.filter(g => g.sq === s).length); return n[0] && n[1] && n[0] + n[1] >= MIN ? '' : 'squadre'; }
  function avvia(P, presenti, ora) {
    if (!['attesa', 'finale'].includes(P.fase)) return false;
    P.gioc = P.gioc.filter(g => !g.fuori && presenti.includes(g.io)); if (pronta(P, presenti)) return false;
    Object.assign(P, vuota()); P.part++; for (const g of P.gioc) delete g.era;
    const n = [0, 1].map(s => sq(P, s).length); P.solo = n[0] === 1 ? 0 : n[1] === 1 ? 1 : null;
    let m = [...new Set(P.cfg.mazzi.flatMap(k => PAROLE[k]))], liberi = m.filter(w => !P.usate.includes(w)); if (liberi.length < 8) { P.usate = []; liberi = m; }
    const w = mescola(liberi).slice(0, 8); P.usate.push(...w); for (const s of suonano(P)) P.parole[s] = w.slice(s * 4, s * 4 + 4);
    P.volta = [0, 1].map(s => Math.random() * n[s] | 0); giro(P, ora, presenti); return true;
  }
  function giro(P, ora, presenti) {
    P.giro++; P.fase = 'scrivi'; P.quale = suonano(P)[0]; P.ind = [null, null]; P.cod = [null, null]; P.camp = [null, null]; P.azz = null;
    for (const s of suonano(P)) { nomina(P, s, presenti); nuovoCodice(P, s); }
    scadenza(P, P.cfg.tScrivi, ora); if (scritti(P)) ascolta(P, suonano(P)[0], ora);
  }
  function nuovoCodice(P, s) { const c = mescola(CODICI.filter(c => !P.usati[s].includes(c)))[0] || mescola(CODICI)[0]; P.usati[s].push(c); P.cod[s] = [...c].map(Number); }
  // A turno, saltando chi è scollegato. Una torre rimasta vuota suona campane mute, così la partita va avanti.
  function nomina(P, s, presenti) {
    const v = sq(P, s); if (!v.length) { P.camp[s] = null; P.ind[s] = MUTE(); return; }
    const giro = v.map((_, i) => v[(P.volta[s] + i) % v.length]), k = Math.max(0, giro.findIndex(g => !presenti || presenti.includes(g.io))); P.volta[s] += k + 1; P.camp[s] = giro[k].id;
  }
  // Chi sostituisce il campanaro riceve un codice nuovo: il vecchio potrebbe già averlo letto qualcuno.
  function sostituisci(P, s, ora, presenti) { const prima = P.camp[s]; nomina(P, s, presenti); if (P.camp[s] === prima) nomina(P, s, presenti); nuovoCodice(P, s); if (P.bozza) P.bozza[s] = null; if (scritti(P)) { P.bozza = null; ascolta(P, suonano(P)[0], ora); } }
  function ascolta(P, s, ora) { P.fase = 'ascolta'; P.quale = s; P.prop = [[0, 0, 0], [0, 0, 0]]; P.conf = [0, 0]; P.cont = null; P.contato = false; scadenza(P, P.cfg.tAscolto, ora); if (completo(P)) svela(P, ora); }
  // Una contestazione ferma il tempo. La chiude il campanaro (riscrive o conferma l'indizio) o chi ha i comandi; una sola per messaggio.
  function risolvi(P, ora, w) {
    if (w !== undefined) { P.ind[P.quale][P.cont.i] = w; P.conf = [0, 0]; }
    const resta = P.cont.resta; P.cont = null; if (resta != null) P.scad = ora + Math.max(resta, 20000); if (completo(P)) svela(P, ora); return true;
  }
  const riscritto = (P, w) => { const v = [...P.ind[P.quale]]; v[P.cont.i] = w; return difetto(P, P.quale, v.map((x, i) => x || 'zzq' + i)) || (piatto(w) === piatto(P.ind[P.quale][P.cont.i]) ? 'uguale' : ''); };
  const scritti = P => suonano(P).every(s => P.ind[s]);

  function svela(P, ora, presenti) {
    const s = P.quale, l = 1 - s, c = P.cod[s].join(''), noi = valido(P.prop[s]) ? [...P.prop[s]] : null, loro = origlia(P) && valido(P.prop[l]) ? [...P.prop[l]] : null;
    const vuoto = !noi && !compagni(P, s, presenti).length, sto = !vuoto && noi?.join('') !== c, eco = loro?.join('') === c;
    if (sto) { if (P.solo == null) P.sto[s]++; else P.eco[P.solo]++; } if (eco) P.eco[l]++;
    P.storia.push({ g: P.giro, s, camp: P.camp[s], ind: P.ind[s], cod: P.cod[s], noi, loro, sto, eco, vuoto, orig: origlia(P) }); P.fase = 'svela'; P.scad = null; P.cont = null;
  }
  // La fine si guarda solo a giro completo, così le due torri hanno suonato lo stesso numero di volte.
  function dopo(P, ora, presenti) {
    const v = suonano(P); if (P.quale !== v[v.length - 1]) return ascolta(P, 1 - P.quale, ora);
    if (P.solo != null) { if (P.eco[P.solo] >= 2) return fine(P, [P.solo], 'echi'); if (P.giro >= GIRI_SOLO) return fine(P, [1 - P.solo], 'resiste'); return giro(P, ora, presenti); }
    const su = [0, 1].map(s => P.eco[s] >= 2), giu = [0, 1].map(s => P.sto[s] >= 2);
    if (!su[0] && !su[1] && !giu[0] && !giu[1] && P.giro < GIRI) return giro(P, ora, presenti);
    const bene = [0, 1].map(s => (su[s] || giu[1 - s]) && !giu[s] && !su[1 - s]); // una sola torre ha chiuso la partita
    if (bene[0] !== bene[1]) { const s = bene[0] ? 0 : 1; return fine(P, [s], su[s] ? 'echi' : 'stonature'); }
    const d = (P.eco[0] - P.sto[0]) - (P.eco[1] - P.sto[1]); if (d) return fine(P, [d > 0 ? 0 : 1], 'punti');
    P.fase = 'spareggio'; P.conf = [0, 0]; scadenza(P, P.cfg.tAscolto && 120, ora);
  }
  const indovinate = (P, s) => P.tent[s].map((w, i) => !!w && piatto(w) === piatto(P.parole[1 - s][i]));
  function spareggia(P) { const n = [0, 1].map(s => indovinate(P, s).filter(Boolean).length); fine(P, n[0] === n[1] ? [0, 1] : [n[0] > n[1] ? 0 : 1], 'nomi'); }
  function fine(P, v, perche) { for (const g of P.gioc) g.era = g.sq; P.fase = 'finale'; P.vinc = v; P.perche = perche; P.scad = null; for (const s of v) for (const g of sq(P, s)) g.vinte = (g.vinte || 0) + 1; }

  // Perché un indizio non va bene: '' se è buono.
  function difetto(P, s, v) {
    if (!Array.isArray(v) || v.length !== 3) return 'manca'; const p = v.map(x => piatto(testo(x, 40))); if (p.some(x => !x)) return 'manca';
    if (new Set(p).size < 3) return 'doppio'; const vecchi = P.storia.filter(h => h.s === s).flatMap(h => h.ind.map(piatto));
    if (p.some(x => vecchi.includes(x))) return 'usato';
    const nomi = P.parole[s].map(piatto); return p.some(x => nomi.some(n => (' ' + x + ' ').includes(' ' + n + ' '))) ? 'nome' : '';
  }
  // Chi manca quando il tempo scade manda quello che ha; le voci vuote restano mute.
  function chiudi(P, ora, presenti) {
    if (P.fase === 'scrivi') { for (const s of suonano(P)) P.ind[s] ??= (P.bozza?.[s] || ['', '', '']).map(x => testo(x, 40)).map((x, i, v) => difetto(P, s, [x, 'zzq' + i, 'qqz' + i]) ? '' : x); P.bozza = null; ascolta(P, suonano(P)[0], ora); return true; }
    if (P.fase === 'ascolta') { svela(P, ora, presenti); return true; } if (P.fase === 'spareggio') { spareggia(P); return true; } return false;
  }
  const tic = (P, ora, presenti) => P.scad && ora >= P.scad + GRAZIA ? chiudi(P, ora, presenti) : false;
  const prossimo = P => P.scad ? P.scad + GRAZIA : null;

  function mossa(P, io, a, ora, presenti) {
    if (a.t === 'profilo') return profilo(P, io, a, presenti);
    if (a.t === 'riprendi') { const g = P.gioc.find(x => x.id === a.id), io0 = chi(P, io); if (!g || io0 && io0 !== g || io0 && !g.fuori || !io0 && presenti.includes(g.io)) return false; eredita(P, g, io); return true; }
    if (a.t === 'capo') { if (presenti.includes(P.capo)) return false; P.capo = io; return true; }
    const g = chi(P, io); if (!g || g.fuori) return false;
    if (a.t === 'esci') { via(P, g, ora, presenti); return true; }
    if (a.t === 'torre') { if (P.fase !== 'attesa' && P.fase !== 'finale' || ![0, 1].includes(a.s)) return false; g.sq = a.s; return true; }
    if (a.t === 'nota') { if (![0, 1, 2, 3].includes(a.i) || P.fase === 'attesa') return false; P.note[g.sq][a.i] = testo(a.w, 30); return true; }
    if (a.t === 'dico') { const w = testo(a.w, 140); if (!w || P.fase === 'attesa' || zitto(P, g)) return false; P.chat[g.sq].push({ n: ++P.conta, da: g.id, w }); P.chat[g.sq] = P.chat[g.sq].slice(-40); return true; }
    if (a.pos !== pos(P)) return false;
    if (a.t === 'sostituisci') { const c = P.gioc.find(x => x.id === P.camp[g.sq]); if (P.fase !== 'scrivi' || P.ind[g.sq] || !c || c === g || presenti.includes(c.io)) return false; sostituisci(P, g.sq, ora, presenti); return true; }
    if (P.fase === 'scrivi' && P.camp[g.sq] === g.id && !P.ind[g.sq]) {
      if (a.t === 'bozza') { (P.bozza ??= [null, null])[g.sq] = [0, 1, 2].map(i => testo(a.v?.[i], 40)); return true; }
      if (a.t !== 'suona' || difetto(P, g.sq, a.v)) return false;
      P.ind[g.sq] = a.v.map(x => testo(x, 40)); if (scritti(P)) { P.bozza = null; ascolta(P, suonano(P)[0], ora); } else if (P.cfg.clessidra) P.scad = Math.min(P.scad || Infinity, ora + P.cfg.clessidra * 1000); return true;
    }
    if (P.fase === 'ascolta' && a.t === 'contesta') { if (P.contato || g.sq === P.quale || ![0, 1, 2].includes(a.i) || !P.ind[P.quale][a.i]) return false; P.contato = true; P.cont = { i: a.i, da: g.id, resta: P.scad ? Math.max(0, P.scad - ora) : null }; P.scad = null; return true; }
    if (P.fase === 'ascolta' && P.cont && P.camp[P.quale] === g.id) { if (a.t === 'valido') return risolvi(P, ora); if (a.t === 'riscrivo') { const w = testo(a.w, 40); return !riscritto(P, w) && risolvi(P, ora, w); } }
    if (P.fase === 'ascolta' && !P.cont && decide(P, g) && (g.sq === P.quale || origlia(P)) && !P.conf[g.sq]) {
      if (a.t === 'metti') { if (![0, 1, 2].includes(a.i) || ![0, ...CAMPANE].includes(a.n)) return false; const v = P.prop[g.sq], j = a.n ? v.indexOf(a.n) : -1; if (j >= 0) v[j] = v[a.i]; v[a.i] = a.n; return true; }
      if (a.t !== 'conferma' || !valido(P.prop[g.sq]) || !valido(a.v) || a.v.join() !== P.prop[g.sq].join()) return false;
      P.conf[g.sq] = 1; if (completo(P)) svela(P, ora); return true;
    }
    if (P.fase === 'spareggio' && !P.conf[g.sq]) {
      if (a.t === 'tento') { if (![0, 1, 2, 3].includes(a.i)) return false; P.tent[g.sq][a.i] = testo(a.w, 30); return true; }
      if (a.t === 'pronti') { P.conf[g.sq] = 1; if (P.conf[0] && P.conf[1]) spareggia(P); return true; }
    }
    return false;
  }
  // Il campanaro conosce il codice: finché il suo messaggio non è svelato non può scrivere ai compagni.
  const zitto = (P, g) => P.camp[g.sq] === g.id && (P.fase === 'scrivi' || P.fase === 'ascolta' && !P.storia.some(h => h.g === P.giro && h.s === g.sq));
  function via(P, g, ora, presenti = []) {
    g.fuori = true; if (P.capo === g.io) { const altro = P.gioc.find(x => !x.fuori && presenti.includes(x.io)) || P.gioc.find(x => !x.fuori); if (altro) P.capo = altro.io; }
    if (P.fase === 'attesa') P.gioc = P.gioc.filter(x => x !== g); else if (P.fase === 'scrivi' && P.camp[g.sq] === g.id && !P.ind[g.sq]) sostituisci(P, g.sq, ora, presenti);
    else if (P.fase === 'ascolta' && completo(P)) svela(P, ora);
    else if (P.fase === 'spareggio') { for (const s of [0, 1]) if (!sq(P, s).length) P.conf[s] = 1; if (P.conf[0] && P.conf[1]) spareggia(P); }
  }
  function comandoDi(P, io, a, ora, presenti) {
    const c = a.c; if (io !== P.capo) return false;
    if (c.t === 'cfg') { if (P.fase !== 'attesa' && P.fase !== 'finale') return false; P.cfg = pulisciCfg({ ...P.cfg, ...c.cfg }); return true; }
    if (c.t === 'togli') { const g = P.gioc.find(x => x.id === c.id); if (!g) return false; via(P, g, ora, presenti); return true; }
    if (c.t === 'sposta') { const g = P.gioc.find(x => x.id === c.id); if (!g || P.fase !== 'attesa' && P.fase !== 'finale') return false; g.sq = 1 - g.sq; return true; }
    if (c.t === 'mescola') { if (P.fase !== 'attesa' && P.fase !== 'finale') return false; mescola(P.gioc.filter(g => !g.fuori)).forEach((g, i) => { g.sq = i % 2; }); return true; }
    if (a.pos !== pos(P)) return false;
    if (c.t === 'avvia') return avvia(P, presenti, ora);
    if (c.t === 'avanti') { if (P.fase !== 'svela') return false; dopo(P, ora, presenti); return true; }
    if (c.t === 'giudica') return P.fase === 'ascolta' && P.cont ? risolvi(P, ora, c.ok ? undefined : '') : false;
    if (c.t === 'chiudi') return chiudi(P, ora, presenti);
    if (c.t === 'cambia') { const s = c.s; if (P.fase !== 'scrivi' || ![0, 1].includes(s) || !P.camp[s] || P.ind[s] || sq(P, s).length < 2) return false; sostituisci(P, s, ora, presenti); return true; }
    return false;
  }

  function vista(P, io, presenti, ora) {
    const g = chi(P, io), dentro = g && !g.fuori, s = dentro ? g.sq : null, capoG = chi(P, P.capo), fine = P.fase === 'finale', mio = dentro && P.camp[s] === g.id;
    const v = { pos: pos(P), part: P.part, fase: P.fase, cfg: P.cfg, mazzi: Object.keys(PAROLE), capo: io === P.capo, capoVia: !presenti.includes(P.capo), capoNome: capoG?.nome || '', tu: dentro ? g.id : null, sq: s,
      gioc: P.gioc.map(x => ({ id: x.id, nome: x.nome, pg: x.pg, sq: x.sq, fuori: !!x.fuori, qui: presenti.includes(x.io), era: P.fase === 'finale' ? x.era : undefined, vinte: x.vinte || 0 })),
      giro: P.giro, giri: P.solo == null ? GIRI : GIRI_SOLO, solo: P.solo, quale: P.quale, camp: P.camp, eco: P.eco, sto: P.sto, storia: P.storia, resta: P.scad ? Math.max(0, P.scad - ora) : null, origlia: origlia(P), conf: P.conf, scritto: P.ind.map(x => !!x) };
    if (P.fase === 'ascolta') { v.ind = P.ind[P.quale]; v.cont = P.cont && { i: P.cont.i, da: P.cont.da }; v.contato = P.contato; }
    if (dentro) { v.parole = P.parole[s]; v.note = P.note[s]; v.chat = P.chat[s]; v.zitto = zitto(P, g); v.prop = P.prop[s]; v.tent = P.tent[s]; v.camp_io = mio; v.bozza = P.fase === 'scrivi' && mio ? P.bozza?.[s] : undefined; if (mio && P.cod[s] && (P.fase === 'scrivi' || P.fase === 'ascolta')) v.cod = P.cod[s]; }
    if (fine) Object.assign(v, { vinc: P.vinc, perche: P.perche, tutte: P.parole, tentativi: P.perche === 'nomi' ? [0, 1].map(s => P.tent[s].map((w, i) => ({ w, ok: indovinate(P, s)[i] }))) : null });
    return v;
  }
  return { MIN, MAX, SCELTE, nuova, mossa, comandoDi, tic, prossimo, vista, pos, difetto, piatto, stacca: () => ({}) };
});
