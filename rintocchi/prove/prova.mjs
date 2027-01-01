import assert from 'node:assert'; import { createRequire } from 'node:module'; const G = createRequire(import.meta.url)('../server/logica.js');
import { gestisci } from '../server/cuore.mjs'; import { finto } from './finto.mjs';
const io = i => 'telefono-numero-' + i; let T = 1e6;
function tavolo(n, sq) { const P = G.nuova(); P.capo = io(0); const q = [...Array(n)].map((_, i) => io(i)); q.forEach((x, i) => { G.mossa(P, x, { t: 'profilo', nome: 'G' + i, pg: 'maerin' }, T, q); if (sq) P.gioc[i].sq = sq[i]; }); return { P, q, cmd: (c, pos) => G.comandoDi(P, q[0], { c, pos: pos ?? G.pos(P) }, T, q), m: (i, a) => G.mossa(P, q[i], { pos: G.pos(P), ...a }, T, q), idx: id => P.gioc.findIndex(g => g.id === id) }; }
let k = 0; const indizi = () => ['indizio' + ++k, 'indizio' + ++k, 'indizio' + ++k];
function scrivono(t) { const { P } = t; for (const s of [0, 1]) if (P.camp[s]) assert(t.m(t.idx(P.camp[s]), { t: 'suona', v: indizi() })); assert.equal(P.fase, 'ascolta'); }
const sbaglia = c => [c[1], c[0], c[2]];
function risponde(t, s, giusto) { const { P } = t, i = P.gioc.findIndex(g => g.sq === s && !(s === P.quale && P.camp[s] === g.id)), v = giusto ? P.cod[P.quale] : sbaglia(P.cod[P.quale]); v.forEach((n, j) => t.m(i, { t: 'metti', i: j, n })); assert.deepEqual(P.prop[s], v); assert(t.m(i, { t: 'conferma', v })); }
function messaggio(t, noi, loro) { const { P } = t, q = P.quale; if (P.giro > 1) risponde(t, 1 - q, loro); else assert(!t.m(P.gioc.findIndex(g => g.sq !== q), { t: 'metti', i: 0, n: 1 })); risponde(t, q, noi); assert.equal(P.fase, 'svela'); assert(t.cmd({ t: 'avanti' })); }
{ // segreti: nessuno vede parole o codice altrui
  const t = tavolo(4); assert(t.cmd({ t: 'avvia' })); const { P, q } = t;
  const controlla = () => q.concat('uno-schermo-qualsiasi').forEach(x => { const g = P.gioc.find(g => g.io === x), s = JSON.stringify(G.vista(P, x, q, T)), v = JSON.parse(s); for (const a of [0, 1]) if (g?.sq !== a) P.parole[a].forEach(w => assert(!s.includes('"' + w + '"'))); assert(!s.includes('telefono-numero')); assert.equal(!!v.cod, !!g && P.camp[g.sq] === g.id); });
  controlla(); const c = t.idx(P.camp[0]), w = P.parole[0][0];
  assert.equal(G.difetto(P, 0, ['a', 'b', 'il ' + w.toUpperCase()]), 'nome'); assert(!t.m(c, { t: 'suona', v: ['a', 'b', w] })); assert(!t.m(c, { t: 'suona', v: ['a', 'A', 'b'] })); assert(!t.m(c, { t: 'dico', w: 'ciao' }));
  assert(t.m(c, { t: 'suona', v: ['alfa', 'beta', 'gamma'] })); assert(P.scad); const c1 = t.idx(P.camp[1]); assert(t.m(c1, { t: 'suona', v: indizi() })); controlla();
  assert(!t.m(c, { t: 'metti', i: 0, n: 1 }), 'il campanaro non decide'); messaggio(t, true); messaggio(t, true); assert.equal(P.giro, 2); assert.equal(G.difetto(P, 0, ['Àlfa', 'x', 'y']), 'usato'); assert(P.camp[0] !== P.storia[0].camp); controlla();
}
{ const t = tavolo(6), { P } = t; t.cmd({ t: 'avvia' }); for (let g = 1; g <= 3; g++) { scrivono(t); messaggio(t, true, false); messaggio(t, true, true); } assert.equal(P.fase, 'finale'); assert.deepEqual([P.vinc, P.perche], [[0], 'echi']); assert(t.cmd({ t: 'avvia' })); assert.equal(P.giro, 1); }
{ const t = tavolo(4), { P } = t; t.cmd({ t: 'avvia' }); for (let g = 1; g <= 2; g++) { scrivono(t); messaggio(t, false, false); messaggio(t, true, false); } assert.deepEqual([P.vinc, P.perche], [[1], 'stonature']); }
{ // pari dopo otto giri, poi spareggio sui nomi
  const t = tavolo(4), { P } = t; t.cmd({ t: 'avvia' }); for (let g = 1; g <= 8; g++) { scrivono(t); messaggio(t, true, false); messaggio(t, true, false); } assert.equal(P.fase, 'spareggio');
  const a = P.gioc.findIndex(g => g.sq === 0), b = P.gioc.findIndex(g => g.sq === 1); t.m(a, { t: 'tento', i: 2, w: P.parole[1][2].toUpperCase() }); t.m(a, { t: 'pronti' }); t.m(b, { t: 'pronti' }); assert.deepEqual([P.vinc, P.perche], [[0], 'nomi']); }
{ // due echi e due stonature insieme: contano i punti
  const t = tavolo(4), { P } = t; t.cmd({ t: 'avvia' }); scrivono(t); messaggio(t, true); messaggio(t, true); for (let g = 2; g <= 3; g++) { scrivono(t); messaggio(t, false, false); messaggio(t, true, true); } assert.equal(P.fase, 'spareggio'); }
{ // in tre: uno solo contro due
  const t = tavolo(3, [0, 0, 1]), { P } = t; assert(t.cmd({ t: 'avvia' })); assert.equal(P.solo, 1); for (let g = 1; g <= 2; g++) { scrivono(t); messaggio(t, false, false); } assert.deepEqual(P.vinc, [1]);
  const u = tavolo(3, [1, 0, 1]); u.cmd({ t: 'avvia' }); for (let g = 1; g <= 5; g++) { scrivono(u); messaggio(u, true, false); } assert.deepEqual(u.P.vinc, [1]); assert(!tavolo(3, [0, 0, 0]).cmd({ t: 'avvia' })); }
{ // tempo, bozza, campanaro che esce, rientro
  const t = tavolo(6), { P, q } = t; t.cmd({ t: 'cfg', cfg: { tScrivi: 60 } }); t.cmd({ t: 'avvia' }); const c = t.idx(P.camp[0]), v = P.camp[0]; t.m(c, { t: 'bozza', v: ['uno', '', P.parole[0][0]] });
  assert(!G.tic(P, T + 60500)); const d = t.idx(P.camp[1]); t.m(d, { t: 'esci' }); assert(P.camp[1] !== P.gioc[d].id); assert(G.tic(P, T + 62000)); assert.deepEqual(P.ind, [['uno', '', ''], ['', '', '']]); assert.equal(P.camp[0], v);
  assert(G.tic(P, T + 999999)); assert.equal(P.sto[0], 1); assert(!G.mossa(P, 'un-telefono-nuovo', { t: 'riprendi', id: P.gioc[1].id }, T, q)); assert(G.mossa(P, 'un-telefono-nuovo', { t: 'riprendi', id: P.gioc[1].id }, T, q.filter(x => x !== q[1]))); }
{ // il campanaro non è mai uno scollegato; se sparisce, lo sostituisce un compagno con un codice nuovo
  for (let n = 0; n < 40; n++) { const t = tavolo(6), { P, q } = t, qui = q.filter(x => x !== q[2]); t.cmd({ t: 'avvia' }); assert(P.gioc.length === 6); for (let g = 0; g < 4; g++) { scrivono(t); for (const _ of [0, 1]) { const s = P.quale; risponde(t, s, true); if (P.giro > 1) risponde(t, 1 - s, false); assert(G.comandoDi(P, q[0], { c: { t: 'avanti' }, pos: G.pos(P) }, T, qui)); } assert(P.gioc[2].id !== P.camp[0]); } }
  const t = tavolo(6), { P, q } = t; t.cmd({ t: 'avvia' }); const c = t.idx(P.camp[0]), altro = P.gioc.findIndex((g, i) => g.sq === 0 && i !== c), qui = q.filter((_, i) => i !== c), cod = P.cod[0].join(), id = P.camp[0];
  const m = (i, pr) => G.mossa(P, q[i], { t: 'sostituisci', pos: G.pos(P) }, T, pr); assert(!m(altro, q)); assert(!m(P.gioc.findIndex(g => g.sq === 1 && g.id !== P.camp[1]), q)); assert(m(altro, qui)); assert(P.camp[0] !== id && qui.includes(P.gioc[t.idx(P.camp[0])].io) && P.cod[0].join() !== cod); }
{ // chi esce e rientra torna nella sua torre, anche da un altro telefono
  const t = tavolo(6), { P, q } = t; t.cmd({ t: 'avvia' }); const i = P.gioc.findIndex(g => g.sq === 1 && g.id !== P.camp[1]), g = P.gioc[i], qui = q.filter((_, k) => k !== i); t.m(i, { t: 'esci' }); assert(g.fuori);
  assert(G.mossa(P, 'telefono-nuovissimo', { t: 'profilo', nome: g.nome.toLowerCase(), pg: 'drusk' }, T, qui)); assert(P.gioc.length === 6 && !g.fuori && g.sq === 1 && g.io === 'telefono-nuovissimo');
  assert(G.mossa(P, 'telefono-curioso-1', { t: 'profilo', nome: P.gioc[0].nome, pg: 'drusk' }, T, q)); assert(P.gioc.length === 7 && P.gioc[0].io === q[0], 'chi è collegato non si tocca'); t.m(0, { t: 'esci' }); assert(G.mossa(P, q[0], { t: 'riprendi', id: P.gioc[0].id }, T, q)); assert(!P.gioc[0].fuori); }
{ // campanaro rimasto solo: niente attesa e niente stonatura; torre vuota: si va avanti
  const t = tavolo(4), { P } = t, av = () => { assert(!P.gioc.find(g => g.io === P.capo).fuori); assert(G.comandoDi(P, P.capo, { c: { t: 'avanti' }, pos: G.pos(P) }, T, t.q)); }; t.cmd({ t: 'avvia' }); scrivono(t); const c = P.gioc.findIndex(g => g.sq === 0 && g.id !== P.camp[0]); t.m(c, { t: 'esci' }); assert.equal(P.fase, 'svela'); assert(P.storia[0].vuoto); assert.equal(P.sto[0], 0);
  av(); risponde(t, 1, true); av(); assert.equal(P.giro, 2); scrivono(t); assert.equal(P.fase, 'ascolta'); risponde(t, 1, false); assert.equal(P.fase, 'svela'); av();
  const solo = P.gioc.findIndex(g => g.sq === 0 && !g.fuori); t.m(solo, { t: 'esci' }); risponde(t, 1, true); assert.equal(P.fase, 'svela'); av(); assert.equal(P.giro, 3); assert(t.m(t.idx(P.camp[1]), { t: 'suona', v: indizi() })); assert.equal(P.fase, 'svela'); av(); risponde(t, 1, true); assert.equal(P.fase, 'svela'); assert.deepEqual(P.sto, [0, 0]); }
{ // compagni scollegati allo scadere: non è una stonatura; se ci sono e non rispondono, sì
  for (const via of [true, false]) { const t = tavolo(4), { P, q } = t; t.cmd({ t: 'avvia' }); scrivono(t); const qui = via ? q.filter(x => x === P.gioc[t.idx(P.camp[0])].io || P.gioc.find(g => g.io === x).sq === 1) : q; assert(G.tic(P, T + 1e6, qui)); assert.equal(P.sto[0], via ? 0 : 1); } }
{ // dopo la fine si cambia torre, ma il risultato resta di prima
  const t = tavolo(4), { P, q } = t; t.cmd({ t: 'avvia' }); for (let g = 1; g <= 2; g++) { scrivono(t); messaggio(t, false, false); messaggio(t, true, false); } assert.equal(P.fase, 'finale'); const i = P.gioc.findIndex(g => g.sq === 1); t.m(i, { t: 'torre', s: 0 }); const v = G.vista(P, q[i], q, T); assert(v.sq === 0 && v.gioc[i].era === 1); }
{ // contestare: solo i rivali, una volta; il tempo si ferma; il campanaro riscrive o conferma, chi ha i comandi può annullare
  const t = tavolo(4), { P } = t; t.cmd({ t: 'avvia' }); scrivono(t); const c = t.idx(P.camp[0]), n = P.gioc.findIndex((g, i) => g.sq === 0 && i !== c), riv = P.gioc.findIndex(g => g.sq === 1), v0 = P.ind[0][1];
  assert(!t.m(n, { t: 'contesta', i: 1 })); assert(!t.m(riv, { t: 'contesta', i: 7 })); assert(t.m(riv, { t: 'contesta', i: 1 })); assert(P.cont && P.scad === null); assert(!t.m(riv, { t: 'contesta', i: 0 })); assert(!t.m(n, { t: 'metti', i: 0, n: 1 })); assert(!G.tic(P, T + 1e9, t.q));
  assert(!t.m(n, { t: 'valido' })); assert(!t.m(riv, { t: 'valido' })); assert(!t.m(c, { t: 'riscrivo', w: v0.toUpperCase() })); assert(!t.m(c, { t: 'riscrivo', w: 'il ' + P.parole[0][2] })); assert(!t.m(c, { t: 'riscrivo', w: P.ind[0][0] })); assert(t.m(c, { t: 'riscrivo', w: 'tutt’altro' }));
  assert(!P.cont && P.ind[0][1] === 'tutt’altro' && P.scad >= T + 20000); assert(!t.m(riv, { t: 'contesta', i: 0 })); messaggio(t, true); assert.equal(P.storia[0].ind[1], 'tutt’altro');
  const d = t.idx(P.camp[1]), r0 = P.gioc.findIndex(g => g.sq === 0); assert(t.m(r0, { t: 'contesta', i: 2 })); assert(t.m(d, { t: 'valido' })); messaggio(t, true); assert.equal(P.giro, 2); scrivono(t); assert(t.m(riv, { t: 'contesta', i: 0 })); assert(t.cmd({ t: 'giudica', ok: false })); assert.equal(P.ind[0][0], ''); messaggio(t, true, false);
  assert(t.m(r0, { t: 'contesta', i: 0 })); assert(t.cmd({ t: 'chiudi' })); assert(P.fase === 'svela' && !P.cont); }
{ // spostare un giocatore prima della partita
  const t = tavolo(4), { P } = t, a = P.gioc[3].sq; assert(t.cmd({ t: 'sposta', id: P.gioc[3].id })); assert.equal(P.gioc[3].sq, 1 - a); t.cmd({ t: 'sposta', id: P.gioc[3].id }); t.cmd({ t: 'avvia' }); assert(!t.cmd({ t: 'sposta', id: P.gioc[3].id })); }
{ // il tavolo sul server, con mosse contemporanee
  const db = finto(() => Math.random() * 4), di = m => gestisci({ cod: 'ABCDEF', se: 'pagina-aperta', ...m }, { G, db, avvisa() {} });
  await di({ io: io(0), crea: { profilo: { nome: 'A', pg: 'maerin' } } }); await Promise.all([1, 2, 3].map(i => di({ io: io(i), m: [{ t: 'profilo', nome: 'B' + i, pg: 'drusk', x: 'xxxx' + i }] })));
  let r = await di({ io: io(0), m: [{ x: 'yyyy', c: { t: 'avvia' }, pos: '1-0-attesa-0' }] }); assert.equal(r.s.fase, 'scrivi'); assert.equal(r.s.gioc.length, 4); }
console.log('tutto bene');
