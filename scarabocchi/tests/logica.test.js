const assert = require('assert'), G = require('../logica.js'), PAROLE = require('../parole.js');
const prova = (n, f) => { f(); console.log('ok', n); };
const AV = 'SF000000000-0000000000000000000', io = i => 'telefono' + i, dis = [[0, 9, 10, 10, 50, 60]];
function tavolo(n, cfg) { const P = G.nuova(cfg); for (let i = 0; i < n; i++) assert(G.mossa(P, io(i), { t: 'profilo', nome: 'N' + i, av: AV }, 0)); return [P, [...Array(n).keys()].map(io)]; }
const idDi = (P, i) => P.gioc.find(g => g.io === i).id;
function gioca(P, tutti, dopo = () => {}) { // un giro intero fino alla rivelazione
  while (P.fase === 'scegli' || P.fase === 'gioca') {
    const p = P.passo + P.fase; for (const i of tutti) { const v = G.vista(P, i, tutti, 0), c = v.compito; if (!c) continue; dopo(v, i);
      assert(G.mossa(P, i, c.t === 'scegli' ? { t: 'titolo', v: c.opz[1], pos: v.pos } : c.t === 'disegna' ? { t: 'disegno', v: dis, pos: v.pos } : { t: 'titolo', v: 'boh ' + i, pos: v.pos }, 0)); }
    assert.notEqual(p, P.passo + P.fase);
  }
}
function rivela(P, tutti) {
  while (P.fase === 'mostra') { const q = P.quad[P.mostra.q], cap = P.gioc.find(g => g.id === q.di).io, v = G.vista(P, cap, tutti, 0), altro = tutti.find(i => i !== cap);
    assert(!G.mossa(P, altro, { t: 'avanti', pos: v.pos }, 0), 'solo il proprietario va avanti');
    if (v.mostra.voti && !v.mostra.votato) { assert(!G.mossa(P, cap, { t: 'avanti', pos: v.pos }, 0)); assert(G.mossa(P, cap, { t: 'vota', i: [v.mostra.ok[0]], pos: v.pos }, 0)); for (const id of v.mostra.vic.giudici) assert(G.mossa(P, P.gioc.find(g => g.id === id).io, { t: 'vicina', v: 0, pos: v.pos }, 0)); assert(q.votato); }
    else assert(G.mossa(P, cap, { t: 'avanti', pos: v.pos }, 0)); }
  if (P.fase === 'gran') assert(G.comando(P, { t: 'avanti' }, 0, tutti));
}
prova('partite intere, da 3 a 12 giocatori e ogni numero di passaggi', () => {
  for (let n = 3; n <= 12; n++) for (const guess of G.SCELTE.guess) for (const chiudi of [false, true]) {
    const [P, tutti] = tavolo(n, { giri: 2, guess, chiudi }); 
    for (let g = 1; g <= 2; g++) {
      assert(G.comando(P, { t: 'avvia' }, 0, tutti)); gioca(P, tutti);
      for (const q of P.quad) {
        assert.equal(q.voci.length, G.passi(P.cfg, n) + 1); assert.equal(q.voci[0].da, q.di); assert.equal(q.voci[1].da === q.di, !(guess === 0 && n % 2)); if (!guess || !chiudi) assert.equal(q.voci.at(-1).t, 't', 'si chiude con un titolo');
        q.voci.forEach((v, i) => { assert.equal(v.t, i % 2 ? 'd' : 't'); if (i > 1) { assert.notEqual(v.da, q.voci[i - 1].da, 'mai due volte di fila'); assert.notEqual(v.da, q.di); } });
        if (q.voci.length <= n + 1) assert.equal(new Set(q.voci.slice(1).map(v => v.da)).size, q.voci.length - 1, 'nessuno due volte finché bastano i giocatori');
      }
      rivela(P, tutti); assert.equal(P.fase, g < 2 ? 'classifica' : 'finale');
    }
    assert.equal(P.gioc.reduce((s, x) => s + x.punti, 0), 2 * n);
    assert(!G.comando(P, { t: 'avvia' }, 0, tutti)); assert(G.comando(P, { t: 'daccapo' }, 0, tutti)); assert.equal(P.fase, 'attesa');
  }
});
prova('tempo scaduto: i fogli mancanti restano bianchi e la parola di prima passa avanti', () => {
  const [P, tutti] = tavolo(4, { giri: 1, guess: 2, tDisegno: 60, tTitolo: 20 }); G.comando(P, { t: 'avvia' }, 0, tutti);
  let ora = 0; for (let i = 0; i < 5; i++) { assert(!G.tic(P, ora + 15000)); ora += 200000; assert(G.tic(P, ora)); }
  assert.equal(P.fase, 'mostra'); for (const q of P.quad) assert.equal(q.voci[0].v, q.opz[0]);
  while (P.fase === 'mostra' || P.fase === 'gran') assert(G.comando(P, { t: 'avanti' }, ora, tutti)); assert.equal(P.fase, 'finale');
  const [Q] = tavolo(4, { guess: 2 }); G.comando(Q, { t: 'avvia' }, 0, tutti); let v; G.tic(Q, 1e6); G.tic(Q, 2e6); G.tic(Q, 3e6);
  v = G.vista(Q, io(0), tutti, 0); assert.equal(v.compito.t, 'disegna'); assert(v.compito.w);
});
prova('chi ospita chiude il passo anche senza limite di tempo', () => { const [P, t] = tavolo(3, { tDisegno: 0, tTitolo: 0 }); G.comando(P, { t: 'avvia' }, 0, t); assert.equal(P.scad, null); G.comando(P, { t: 'chiudi' }, 5000, t); assert(!G.tic(P, 6000)); assert(G.tic(P, 9000)); assert.equal(P.fase, 'gioca'); assert.equal(P.scad, null); });
prova('mosse in ritardo, doppie o di estranei si scartano', () => {
  const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const v = G.vista(P, io(0), t, 0);
  assert(!G.mossa(P, 'estraneo1', { t: 'titolo', v: 'x', pos: v.pos }, 0)); assert(G.mossa(P, io(0), { t: 'titolo', v: 'x', pos: v.pos }, 0)); assert(!G.mossa(P, io(0), { t: 'titolo', v: 'y', pos: v.pos }, 0)); assert(!G.mossa(P, io(1), { t: 'titolo', v: 'y', pos: '1.1.0' }, 0));
});
prova('la vista non svela le parole degli altri né i codici dei telefoni', () => { const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const s = JSON.stringify(G.vista(P, io(0), t, 0)); assert(!s.includes('telefono')); for (const q of P.quad) if (q.di !== idDi(P, io(0))) for (const w of q.opz) assert(!s.includes('"' + w + '"')); assert(!G.vista(P, 'tv', t, 0).compito); });
prova('quanto è vicina la parola: votano tutti tranne i due che prenderebbero i punti', () => {
  const pronto = titolo => { const [P, t] = tavolo(5, { giri: 1, guess: 2 }); G.comando(P, { t: 'avvia' }, 0, t); gioca(P, t); const q = P.quad[0]; q.voci[0].v = 'Il Drago è qui'; q.voci[4].v = titolo; while (!P.mostra.voto) G.comando(P, { t: 'avanti' }); const di = id => P.gioc.find(g => g.id === id).io; return { P, t, q, di, pos: G.vista(P, null, t, 0).pos, giu: G.vista(P, null, t, 0).mostra.vic.giudici, somma: () => P.gioc.reduce((s, g) => s + g.punti, 0) }; };
  let x = pronto('drago e QUI!'); assert.deepEqual(x.giu, []); assert(G.mossa(x.P, x.di(x.q.di), { t: 'vota', i: [2], pos: x.pos }, 0, x.t)); assert(x.q.votato); assert.equal(x.somma(), 1 + 4, 'identica: due punti a testa senza votare');
  x = pronto('lucertola'); assert.equal(x.giu.length, 3); assert(x.giu.includes(x.q.di)); for (const id of [x.q.voci[4].da, x.q.voci[3].da]) assert(!G.mossa(x.P, x.di(id), { t: 'vicina', v: 2, pos: x.pos }, 0, x.t));
  assert(!G.mossa(x.P, x.di(x.giu[0]), { t: 'vicina', v: 9, pos: x.pos }, 0, x.t)); assert(G.mossa(x.P, x.di(x.q.di), { t: 'vota', i: [2], pos: x.pos }, 0, x.t)); assert(!x.q.votato, 'aspetta gli altri'); assert(!G.mossa(x.P, x.di(x.q.di), { t: 'vota', i: [3], pos: x.pos }, 0, x.t), 'si premia una volta');
  [0, 1, 2].forEach((v, i) => assert(G.mossa(x.P, x.di(x.giu[i]), { t: 'vicina', v, pos: x.pos }, 0, x.t))); assert(x.q.votato); assert.equal(x.q.pVic, 1); assert.equal(x.somma(), 1 + 2);
  x = pronto('lucertola'); const via = x.di(x.giu.find(id => id !== x.q.di)), qui = x.t.filter(i => i !== via); for (const id of x.giu) if (x.di(id) !== via) G.mossa(x.P, x.di(id), { t: 'vicina', v: 2, pos: x.pos }, 0, qui); assert(G.mossa(x.P, x.di(x.q.di), { t: 'vota', i: [2], pos: x.pos }, 0, qui)); assert(x.q.votato, 'chi è scollegato non blocca'); assert.equal(x.somma(), 1 + 4);
  x = pronto('lucertola'); G.mossa(x.P, x.di(x.q.di), { t: 'vota', i: [2], pos: x.pos }, 0, x.t); assert(G.mossa(x.P, x.di(x.q.di), { t: 'avanti', pos: x.pos }, 0, x.t), 'il proprietario può non aspettare'); assert(x.q.votato); assert.equal(x.P.mostra.q, 0);
});
prova('chi riapre da un altro browser riprende il suo posto', () => { const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const id = idDi(P, io(0)), resto = t.slice(1); assert(!G.mossa(P, 'altrotel', { t: 'sono', id }, 0, t), 'posto occupato'); assert(G.mossa(P, 'altrotel', { t: 'sono', id }, 0, resto)); assert(G.vista(P, 'altrotel', resto, 0).compito); assert(!G.vista(P, io(0), resto, 0).tu); });
prova('colori a mano', () => assert.equal(G.pulisciDisegno([[1000 + 0xff8800, 9, 1, 2], [999, 9, 1, 2], [1000 + 0x1000000, 9, 1, 2]]).length, 1));
prova('chi esce non si aspetta, e la sua bozza resta', () => {
  const [P, t] = tavolo(4, { giri: 1 }); G.comando(P, { t: 'avvia' }, 0, t); const id = P.ordine[0], tel = P.gioc.find(g => g.id === id).io, tutti = (k, v) => { for (const g of P.gioc) if (!g.fuori && G.vista(P, g.io, t, 0).compito) G.mossa(P, g.io, { t: k, v, pos: G.vista(P, g.io, t, 0).pos }, 0, t); };
  tutti('titolo', 'sole'); const pos = G.vista(P, tel, t, 0).pos; assert(G.mossa(P, tel, { t: 'bozza', v: [[1, 9, 5, 5]], pos }, 0, t)); assert(!JSON.stringify(G.vista(P, tel, t, 0)).includes('bozz'));
  for (const g of P.gioc) if (g.id !== id) G.mossa(P, g.io, { t: 'disegno', v: [[2, 9, 1, 1]], pos }, 0, t); assert.equal(P.passo, 0, 'finché c’è lo si aspetta');
  assert(G.mossa(P, tel, { t: 'esco' }, 0, t)); assert.equal(P.passo, 1); assert(P.quad.some(q => q.voci[1].da === id && q.voci[1].v[0][0] === 1)); tutti('titolo', 'luna'); assert.equal(P.passo, 2); tutti('disegno', [[2, 9, 1, 1]]); tutti('titolo', 'mare'); assert.equal(P.fase, 'mostra');
  const [Q, u] = tavolo(3, { giri: 1 }); G.comando(Q, { t: 'avvia' }, 0, u); for (const g of [...Q.gioc]) G.comando(Q, { t: 'togli', id: g.id }, 0, u); assert.equal(Q.fase, 'mostra', 'usciti tutti, niente giri a vuoto');
  const [R, w] = tavolo(3, { giri: 1 }); G.comando(R, { t: 'avvia' }, 0, w); for (const x of w) G.mossa(R, x, { t: 'titolo', v: 'sole', pos: G.vista(R, x, w, 0).pos }, 0, w); const k = w[1], p = G.vista(R, k, w, 0).pos; G.mossa(R, k, { t: 'bozza', v: [[1, 9, 5, 5]], pos: p }, 0, w); G.tic(R, 1e9); assert.equal(R.quad.filter(q => q.voci[1].v.length).length, 1, 'a tempo scaduto vale la bozza');
});
prova('le pagine si voltano da sole, si fermano e aspettano al voto', () => {
  const [P, t] = tavolo(4, { giri: 1, tVoto: 0 }); let ora = 1e6; G.comando(P, { t: 'avvia' }, ora, t); gioca(P, t); G.mossa(P, t[0], { t: 'vicina', v: 9 }, ora, t); G.comando(P, { t: 'ferma', v: true }, ora, t); assert.equal(G.prossimo(P), null); G.comando(P, { t: 'ferma', v: false }, ora, t); assert(G.prossimo(P) > ora);
  assert(!G.tic(P, ora + 100)); let n = 0; while (G.prossimo(P) !== null) { ora = G.prossimo(P); assert(G.tic(P, ora)); assert(++n < 20); } assert(P.mostra.voto && !P.quad[0].votato); assert.equal(n, P.quad[0].voci.length);
  const cap = P.gioc.find(g => g.id === P.quad[0].di).io, pos = G.vista(P, cap, t, ora).pos; G.mossa(P, cap, { t: 'vota', i: [2], pos }, ora, t); for (const x of t) G.mossa(P, x, { t: 'vicina', v: 1, pos }, ora, t); assert(P.quad[0].votato); assert.equal(G.prossimo(P), ora + 10000); G.tic(P, ora + 10000); assert.equal(P.mostra.q, 1);
  const [Q, u] = tavolo(3, { giri: 1, sfoglia: false }); G.comando(Q, { t: 'avvia' }, 0, u); gioca(Q, u); assert.equal(G.prossimo(Q), null); assert(!G.tic(Q, 1e12));
});
prova('la pausa vale anche se la pagina si è appena voltata', () => { const [P, t] = tavolo(3, { giri: 1 }); G.comando(P, { t: 'avvia' }, 0, t); gioca(P, t); const d = P.quad[0].di, x = P.gioc.find(g => g.id === d).io, altro = P.gioc.find(g => g.id !== d).io, pos = G.vista(P, x, t, 0).pos; G.tic(P, 1e6); assert.notEqual(G.vista(P, x, t, 0).pos, pos); assert(!G.mossa(P, altro, { t: 'ferma', v: true, pos }, 1e6, t)); assert(!G.mossa(P, x, { t: 'avanti', pos }, 1e6, t)); assert(G.mossa(P, x, { t: 'ferma', v: true, pos }, 1e6, t)); assert(P.mostra.fermo); assert(G.comandoDi(P, P.capo, { c: { t: 'ferma', v: false }, pos }, 1e6, t)); assert(!P.mostra.fermo); });
prova('«Sbrigati» lo dice chi ha consegnato, una volta ogni dieci secondi', () => { const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const d = (i, a, ora) => G.mossa(P, t[i], { ...a, pos: G.vista(P, t[i], t, 0).pos }, ora, t); assert(!d(0, { t: 'sbrigati' }, 0)); d(0, { t: 'titolo', v: 'sole' }, 0); assert(d(0, { t: 'sbrigati' }, 1000)); assert(!d(0, { t: 'sbrigati' }, 9000)); assert.equal(G.vista(P, t[1], t, 3000).fretta.fa, 2000); assert(d(0, { t: 'sbrigati' }, 11000)); d(1, { t: 'titolo', v: 'x' }, 0); d(2, { t: 'titolo', v: 'x' }, 0); assert.equal(G.vista(P, t[1], t, 0).fretta, null); });
prova('chi riceve la tua roba cambia a ogni passaggio, e lo sai prima', () => {
  for (let n = 3; n <= 12; n++) { const [P, t] = tavolo(n, { giri: 1 }); G.comando(P, { t: 'avvia' }, 0, t); const a = {}, atteso = []; let prima = null;
    gioca(P, t, (v, i) => { const id = idDi(P, i); if (v.va) (a[id] ??= []).push(v.va); atteso.push([P.passo + (P.fase === 'scegli' ? 0 : 1), id, v.va]); });
    for (const [s, id, va] of atteso) { const qi = P.quad.findIndex(q => q.voci[s].da === id), dopo = P.quad[qi].voci[s + 1]; assert.equal(va, dopo ? dopo.da : null); }
    if (n > 3) for (const id in a) for (let i = 1; i < a[id].length; i++) assert.notEqual(a[id][i], a[id][i - 1], 'mai lo stesso due volte di fila, in ' + n); for (const id in a) { const r = n % 2 ? a[id].slice(1) : a[id]; assert.equal(new Set(r).size, r.length, 'sempre uno diverso, in ' + n); } }
});
prova('il voto ha un tempo: chi ha votato conta, chi manca no', () => {
  const [P, t] = tavolo(4, { giri: 1, sfoglia: false }); let ora = 1e6; G.comando(P, { t: 'avvia' }, ora, t); gioca(P, t); while (!P.mostra.voto) G.comando(P, { t: 'avanti' }, ora, t);
  const q = P.quad[0], pos = G.vista(P, t[0], t, ora).pos, giu = G.vista(P, t[0], t, ora).mostra.vic.giudici, x = P.gioc.find(g => g.id === giu[0]).io; assert.equal(G.vista(P, t[0], t, ora + 10000).mostra.volta, 20000); assert(G.mossa(P, x, { t: 'vicina', v: 2, pos }, ora + 5000, t)); assert.equal(G.vista(P, t[0], t, ora + 10000).mostra.volta, 20000, 'un voto non fa ripartire il tempo');
  assert(!G.tic(P, ora + 30000)); assert(G.tic(P, ora + 31500)); assert(q.votato && !q.premi.length); assert.equal(q.pVic, 2); assert.equal(G.prossimo(P), null, 'poi, senza pagine automatiche, si aspetta');
});
prova('a fine partita tutti votano il disegno migliore, ma non il proprio', () => {
  const fino = cfg => { const [P, t] = tavolo(4, { giri: 1, ...cfg }); G.comando(P, { t: 'avvia' }, 0, t); gioca(P, t); let n = 0; while (P.fase === 'mostra' && ++n < 99) G.comando(P, { t: 'avanti' }, 0, t); return [P, t]; };
  assert.equal(fino({ gran: false })[0].fase, 'finale'); const [P, t] = fino({}); assert.equal(P.fase, 'gran'); for (const g of P.gioc) g.punti = 0;
  const v = i => G.vista(P, t[i], t, 0), suo = i => v(i).gran.voci.findIndex(x => x.tuo); assert.equal(v(0).gran.voci.length, 4); assert(!JSON.stringify(v(0).gran).includes('"da"'), 'non si dice di chi è'); assert(v(0).gran.voci.every(x => x.w && G.disegno(P, x.d)));
  assert(!G.mossa(P, t[0], { t: 'gran', i: suo(0) }, 0, t)); assert(!G.mossa(P, t[0], { t: 'gran', i: 9 }, 0, t)); assert(!G.mossa(P, t[0], { t: 'gran', i: '1' }, 0, t)); const k = suo(3);
  assert(G.mossa(P, t[0], { t: 'gran', i: suo(1) }, 0, t)); assert(G.mossa(P, t[0], { t: 'gran', i: k }, 0, t), 'si può cambiare'); G.mossa(P, t[1], { t: 'gran', i: k }, 0, t); G.mossa(P, t[3], { t: 'gran', i: suo(0) }, 0, t); assert.equal(P.fase, 'gran'); assert(G.mossa(P, t[2], { t: 'esco' }, 0, t)); assert.equal(P.fase, 'finale', 'chi esce non si aspetta');
  assert.deepEqual(P.gioc.map(g => g.punti), [0, 0, 0, 2]); assert.equal(v(0).vinto.length, 1); assert.equal(v(0).vinto[0].n, 2); assert(G.comando(P, { t: 'daccapo' }, 0, t)); assert(!P.vinto);
  const [Q, u] = fino({}); assert(!G.tic(Q, 46000)); assert(G.tic(Q, 46500)); assert.equal(Q.fase, 'finale'); assert.equal(Q.vinto.length, 0);
});
prova('chi arriva a partita iniziata entra dal giro dopo', () => { const [P, t] = tavolo(3, { giri: 2 }); G.comando(P, { t: 'avvia' }, 0, t); G.mossa(P, io(9), { t: 'profilo', nome: 'N0', av: AV }, 0); const tt = [...t, io(9)]; assert(!G.vista(P, io(9), tt, 0).compito); assert.equal(P.gioc[3].nome, 'N0 2'); gioca(P, tt); rivela(P, t); G.comando(P, { t: 'avvia' }, 0, tt); assert.equal(P.ordine.length, 4); });
prova('due premi: un disegno e un titolo', () => { const [P, t] = tavolo(4, { giri: 1, premi: 2 }); G.comando(P, { t: 'avvia' }, 0, t); gioca(P, t); const q = P.quad[0], cap = P.gioc.find(g => g.id === q.di).io; while (!P.mostra.voto) G.comando(P, { t: 'avanti' }); const pos = G.vista(P, cap, t, 0).pos; assert(!G.mossa(P, cap, { t: 'vota', i: [2, 4], pos }, 0)); assert(!G.mossa(P, cap, { t: 'vota', i: [1], pos }, 0), 'non il proprio'); assert(G.mossa(P, cap, { t: 'vota', i: [2, 3], pos }, 0)); });
prova('i dati dai telefoni si ripuliscono', () => { assert.deepEqual(G.pulisciDisegno([[0, 9, 1, 2], [99, 9, 1, 2], [0, 9, 'x', 2], null, [0, 9, 1], [0, 5, 99999, 2]]), [[0, 9, 1, 2], [0, 5, 860, 2]]); assert.deepEqual(G.pulisciCfg({ giri: 999, mazzi: ['toString'] }), G.BASE); assert(!G.mossa(G.nuova(), io(1), { t: 'profilo', nome: '  ' }, 0)); });
prova('mazzi: niente doppioni, e ognuno basta da solo per una partita piena', () => { const v = Object.values(PAROLE).flat(); assert.equal(new Set(v).size, v.length); for (const k in PAROLE) assert(PAROLE[k].length >= G.MAX * 3, k); });
prova('le frasi lunghe del mazzo non si tagliano', () => { const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const w = PAROLE.Quadrotto.find(x => x.length > 60); assert(w && PAROLE.Quadrotto.includes('Aldo, Giovanni e Giacomo')); const q = P.quad[0]; q.opz[1] = w; assert(G.mossa(P, P.gioc.find(g => g.id === q.di).io, { t: 'titolo', v: w, pos: G.vista(P, null, t, 0).pos }, 0)); assert.equal(q.voci[0].v, w); });
prova('solo Quadrotto, in 12: tre parole diverse a testa in ogni giro', () => { const [P, t] = tavolo(12, { giri: 2, guess: 1, mazzi: ['Quadrotto'] }); assert(!G.BASE.mazzi.includes('Quadrotto')); for (let g = 0; g < 2; g++) { assert(G.comando(P, { t: 'avvia' }, 0, t)); const v = P.quad.flatMap(q => q.opz); assert.equal(new Set(v).size, 36); gioca(P, t); rivela(P, t); } });
