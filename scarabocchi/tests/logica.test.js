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
    if (v.mostra.voti && !v.mostra.votato) { assert(!G.mossa(P, cap, { t: 'avanti', pos: v.pos }, 0)); assert(G.mossa(P, cap, { t: 'vota', i: [v.mostra.ok[0]], pos: v.pos }, 0)); }
    else assert(G.mossa(P, cap, { t: 'avanti', pos: v.pos }, 0)); }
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
  while (P.fase === 'mostra') assert(G.comando(P, { t: 'avanti' }, ora, tutti)); assert.equal(P.fase, 'finale');
  const [Q] = tavolo(4, { guess: 2 }); G.comando(Q, { t: 'avvia' }, 0, tutti); let v; G.tic(Q, 1e6); G.tic(Q, 2e6); G.tic(Q, 3e6);
  v = G.vista(Q, io(0), tutti, 0); assert.equal(v.compito.t, 'disegna'); assert(v.compito.w);
});
prova('chi ospita chiude il passo anche senza limite di tempo', () => { const [P, t] = tavolo(3, { tDisegno: 0, tTitolo: 0 }); G.comando(P, { t: 'avvia' }, 0, t); assert.equal(P.scad, null); G.comando(P, { t: 'chiudi' }, 5000, t); assert(!G.tic(P, 6000)); assert(G.tic(P, 9000)); assert.equal(P.fase, 'gioca'); assert.equal(P.scad, null); });
prova('mosse in ritardo, doppie o di estranei si scartano', () => {
  const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const v = G.vista(P, io(0), t, 0);
  assert(!G.mossa(P, 'estraneo1', { t: 'titolo', v: 'x', pos: v.pos }, 0)); assert(G.mossa(P, io(0), { t: 'titolo', v: 'x', pos: v.pos }, 0)); assert(!G.mossa(P, io(0), { t: 'titolo', v: 'y', pos: v.pos }, 0)); assert(!G.mossa(P, io(1), { t: 'titolo', v: 'y', pos: '1.1.0' }, 0));
});
prova('la vista non svela le parole degli altri né i codici dei telefoni', () => { const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const s = JSON.stringify(G.vista(P, io(0), t, 0)); assert(!s.includes('telefono')); for (const q of P.quad) if (q.di !== idDi(P, io(0))) for (const w of q.opz) assert(!s.includes('"' + w + '"')); assert(!G.vista(P, 'tv', t, 0).compito); });
prova('parola arrivata intera: un punto a chi la indovina e a chi la disegna per ultimo', () => {
  const fai = (titolo, arr) => { const [P, t] = tavolo(4, { giri: 1 }); G.comando(P, { t: 'avvia' }, 0, t); gioca(P, t); const q = P.quad[0], cap = P.gioc.find(g => g.id === q.di).io; q.voci[0].v = 'Il Drago è qui'; q.voci[4].v = titolo; while (!P.mostra.voto) G.comando(P, { t: 'avanti' }); const v = G.vista(P, cap, t, 0); assert(G.mossa(P, cap, { t: 'vota', i: [2], arr, pos: v.pos }, 0)); return [v.mostra.arr, q.arrDa.length, P.gioc.reduce((s, g) => s + g.punti, 0)]; };
  assert.deepEqual(fai('drago e QUI!'), [true, 2, 3]); assert.deepEqual(fai('un gatto'), [false, 0, 1]); assert.deepEqual(fai('draghetto qui', true), [false, 2, 3]); assert.deepEqual(fai('drago è qui', false), [true, 0, 1]);
});
prova('chi riapre da un altro browser riprende il suo posto', () => { const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const id = idDi(P, io(0)), resto = t.slice(1); assert(!G.mossa(P, 'altrotel', { t: 'sono', id }, 0, t), 'posto occupato'); assert(G.mossa(P, 'altrotel', { t: 'sono', id }, 0, resto)); assert(G.vista(P, 'altrotel', resto, 0).compito); assert(!G.vista(P, io(0), resto, 0).tu); });
prova('colori a mano', () => assert.equal(G.pulisciDisegno([[1000 + 0xff8800, 9, 1, 2], [999, 9, 1, 2], [1000 + 0x1000000, 9, 1, 2]]).length, 1));
prova('chi arriva a partita iniziata entra dal giro dopo', () => { const [P, t] = tavolo(3, { giri: 2 }); G.comando(P, { t: 'avvia' }, 0, t); G.mossa(P, io(9), { t: 'profilo', nome: 'N0', av: AV }, 0); const tt = [...t, io(9)]; assert(!G.vista(P, io(9), tt, 0).compito); assert.equal(P.gioc[3].nome, 'N0 2'); gioca(P, tt); rivela(P, t); G.comando(P, { t: 'avvia' }, 0, tt); assert.equal(P.ordine.length, 4); });
prova('due premi: un disegno e un titolo', () => { const [P, t] = tavolo(4, { giri: 1, premi: 2 }); G.comando(P, { t: 'avvia' }, 0, t); gioca(P, t); const q = P.quad[0], cap = P.gioc.find(g => g.id === q.di).io; while (!P.mostra.voto) G.comando(P, { t: 'avanti' }); const pos = G.vista(P, cap, t, 0).pos; assert(!G.mossa(P, cap, { t: 'vota', i: [2, 4], pos }, 0)); assert(!G.mossa(P, cap, { t: 'vota', i: [1], pos }, 0), 'non il proprio'); assert(G.mossa(P, cap, { t: 'vota', i: [2, 3], pos }, 0)); });
prova('i dati dai telefoni si ripuliscono', () => { assert.deepEqual(G.pulisciDisegno([[0, 9, 1, 2], [99, 9, 1, 2], [0, 9, 'x', 2], null, [0, 9, 1], [0, 5, 99999, 2]]), [[0, 9, 1, 2], [0, 5, 860, 2]]); assert.deepEqual(G.pulisciCfg({ giri: 999, mazzi: ['toString'] }), G.BASE); assert(!G.mossa(G.nuova(), io(1), { t: 'profilo', nome: '  ' }, 0)); });
prova('mazzi: niente doppioni, e ognuno basta da solo per una partita piena', () => { const v = Object.values(PAROLE).flat(); assert.equal(new Set(v).size, v.length); for (const k in PAROLE) assert(PAROLE[k].length >= G.MAX * 3, k); });
prova('le frasi lunghe del mazzo non si tagliano', () => { const [P, t] = tavolo(3, {}); G.comando(P, { t: 'avvia' }, 0, t); const w = PAROLE.Quadrotto.find(x => x.length > 60); assert(w && PAROLE.Quadrotto.includes('Aldo, Giovanni e Giacomo')); const q = P.quad[0]; q.opz[1] = w; assert(G.mossa(P, P.gioc.find(g => g.id === q.di).io, { t: 'titolo', v: w, pos: G.vista(P, null, t, 0).pos }, 0)); assert.equal(q.voci[0].v, w); });
prova('solo Quadrotto, in 12: tre parole diverse a testa in ogni giro', () => { const [P, t] = tavolo(12, { giri: 2, guess: 1, mazzi: ['Quadrotto'] }); assert(!G.BASE.mazzi.includes('Quadrotto')); for (let g = 0; g < 2; g++) { assert(G.comando(P, { t: 'avvia' }, 0, t)); const v = P.quad.flatMap(q => q.opz); assert.equal(new Set(v).size, 36); gioca(P, t); rivela(P, t); } });
