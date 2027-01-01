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
// ---- tre e quattro torri
function molte(n, torri) { const t = tavolo(n), { P } = t; assert(t.cmd({ t: 'cfg', cfg: { torri } })); const q = [...Array(torri)].map((_, s) => P.gioc.filter(g => g.sq === s).length); assert(Math.max(...q) - Math.min(...q) <= 1, 'torri pari'); assert(t.cmd({ t: 'avvia' })); assert.equal(P.n, torri); assert.equal(new Set(P.parole.flat()).size, 4 * torri); return t; }
const scriviTutte = t => { const { P } = t; for (let s = 0; s < P.n; s++) if (P.camp[s]) assert(t.m(t.idx(P.camp[s]), { t: 'suona', v: indizi() })); assert.equal(P.fase, 'ascolta'); };
// noi[s]: la torre s capisce il suo; loro[s]: la torre s ruba quello della successiva
function rispondiTutte(t, noi, loro) { const { P } = t; for (let s = 0; s < P.n; s++) for (const r of P.giro > 1 ? [false, true] : [false]) { const di = r ? (s + 1) % P.n : s, i = P.gioc.findIndex(g => g.sq === s && !g.fuori && (r || g.id !== P.camp[s])), v = (r ? loro : noi)[s] ? P.cod[di] : sbaglia(P.cod[di]); v.forEach((n, j) => { if ((r ? P.propR : P.prop)[s][j] !== n) assert(t.m(i, { t: 'metti', i: j, n, r })); }); assert(t.m(i, { t: 'conferma', v, r })); } assert.equal(P.fase, 'svela'); }
const SI = [1, 1, 1, 1], NO = [0, 0, 0, 0];
{ const t = molte(26, 4), { P, q } = t; // segreti e prima mano
  const guarda = () => q.concat('uno-schermo-qualsiasi').forEach(x => { const g = P.gioc.find(g => g.io === x), s = JSON.stringify(G.vista(P, x, q, T)), v = JSON.parse(s); P.parole.forEach((w, a) => { if (a !== g?.sq) w.forEach(w => assert(!s.includes('"' + w + '"'))); }); assert(!s.includes('telefono-numero')); assert.equal(!!v.cod, !!g && P.fase !== 'svela' && P.camp[g.sq] === g.id); });
  guarda(); assert(!t.m(P.gioc.findIndex(g => g.id === P.camp[0]), { t: 'dico', w: 'x' })); scriviTutte(t); guarda(); const c = t.idx(P.camp[0]); assert(!t.m(c, { t: 'metti', i: 0, n: 1 })); assert(!t.m(c, { t: 'metti', i: 0, n: 1, r: true }), 'al primo giro non si ruba');
  rispondiTutte(t, SI); assert.equal(P.storia.length, 4); guarda(); t.cmd({ t: 'avanti' }); scriviTutte(t); assert(t.m(t.idx(P.camp[0]), { t: 'metti', i: 0, n: 3, r: true }), 'il campanaro aiuta a rubare'); rispondiTutte(t, SI, [1, 0, 0, 0]); assert.deepEqual(P.eco, [1, 0, 0, 0]); assert(P.storia.find(h => h.g === 2 && h.s === 1).eco); t.cmd({ t: 'avanti' });
  scriviTutte(t); rispondiTutte(t, [1, 1, 0, 1], [1, 0, 0, 0]); t.cmd({ t: 'avanti' }); assert.deepEqual([P.fase, P.vinc, P.perche], ['finale', [0], 'punti']); assert.equal(P.gioc.filter(g => g.vinte).length, P.gioc.filter(g => g.era === 0).length);
  assert(t.cmd({ t: 'cfg', cfg: { torri: 2 } })); assert(P.gioc.every(g => g.sq < 2)); G.vista(P, q[5], q, T); assert(t.cmd({ t: 'avvia' })); assert.equal(P.n, 2); assert(JSON.stringify(P).length < 30000); }
{ const t = molte(12, 4), { P } = t; // sei giri senza echi: pari fra due, decidono i nomi
  for (let g = 1; g <= 6; g++) { scriviTutte(t); rispondiTutte(t, g === 1 ? [1, 0, 1, 0] : SI, NO); t.cmd({ t: 'avanti' }); } assert.equal(P.fase, 'spareggio'); assert.deepEqual(P.pari, [0, 2]); const i = s => P.gioc.findIndex(g => g.sq === s);
  assert(!t.m(i(1), { t: 'tento', i: 0, w: 'x' })); assert(t.m(i(2), { t: 'tento', i: 1, w: P.parole[3][1] })); t.m(i(0), { t: 'pronti' }); t.m(i(2), { t: 'pronti' }); assert.deepEqual([P.vinc, P.perche], [[2], 'nomi']); }
{ const t = molte(9, 3), { P } = t; // contestare non ferma gli altri
  scriviTutte(t); const di = s => P.gioc.findIndex(g => g.sq === s && g.id !== P.camp[s]); assert(t.m(di(0), { t: 'contesta', i: 0 })); assert(P.conts[1] && P.scad); assert(!t.m(di(1), { t: 'metti', i: 0, n: 1 })); assert(t.m(di(2), { t: 'metti', i: 0, n: 1 })); assert(!t.m(di(0), { t: 'contesta', i: 1 }));
  assert(t.m(t.idx(P.camp[1]), { t: 'riscrivo', w: 'un’altra cosa' })); assert.equal(P.ind[1][0], 'un’altra cosa'); assert(t.m(di(1), { t: 'contesta', i: 2 })); assert(t.cmd({ t: 'giudica', s: 2, ok: false })); assert.equal(P.ind[2][2], ''); rispondiTutte(t, SI); }
{ const t = molte(8, 4), { P } = t; // una torre si svuota: si va avanti lo stesso
  scriviTutte(t); P.gioc.forEach((g, i) => { if (g.sq === 3) t.m(i, { t: 'esci' }); }); const cap = () => P.capo; for (let s = 0; s < 3; s++) { const i = P.gioc.findIndex(g => g.sq === s && g.id !== P.camp[s]); P.cod[s].forEach((n, j) => t.m(i, { t: 'metti', i: j, n })); t.m(i, { t: 'conferma', v: P.cod[s] }); } assert.equal(P.fase, 'svela'); assert.equal(P.sto[3], 0);
  assert(G.comandoDi(P, cap(), { c: { t: 'avanti' }, pos: G.pos(P) }, T, t.q)); assert.equal(P.camp[3], null); for (let s = 0; s < 3; s++) t.m(t.idx(P.camp[s]), { t: 'suona', v: indizi() }); assert.equal(P.fase, 'ascolta'); assert(!G.vista(P, P.gioc.find(g => g.sq === 2).io, t.q, T).ruba); assert(G.tic(P, T + 1e7, t.q)); assert.equal(P.fase, 'svela'); }
{ const t = tavolo(7); t.cmd({ t: 'cfg', cfg: { torri: 4 } }); assert(!t.cmd({ t: 'avvia' }), 'almeno due per torre'); }
{ // ventisei telefoni sul server, che entrano e scelgono insieme, con una rete lenta
  const db = finto(() => 20 + Math.random() * 40), avvisi = [], di = m => gestisci({ cod: 'GRANDE', se: 'pagina-aperta', ...m }, { G, db, avvisa: (c, v, s) => avvisi.push(s) });
  await di({ io: io(0), crea: { cfg: { torri: 4 }, profilo: { nome: 'N0', pg: 'maerin' } } }); const ini = Date.now(); await Promise.all([...Array(25)].map((_, i) => di({ io: io(i + 1), m: [{ t: 'profilo', nome: 'N' + (i + 1), pg: 'drusk', x: 'xxxx' + i }] }))); const entrata = Date.now() - ini;
  let r = await di({ io: io(0), m: [{ x: 'yyyy', c: { t: 'avvia' }, pos: '1-0-attesa-0' }] }); assert.equal(r.s.fase, 'scrivi'); assert.equal(r.s.gioc.length, 26);
  const V = await Promise.all([...Array(26)].map(async (_, i) => (await di({ io: io(i) })).s)); await Promise.all(V.map((v, i) => v.cod && di({ io: io(i), m: [{ t: 'suona', v: indizi(), pos: v.pos, x: 'zzzz' + i }] }))); r = await di({ io: io(0) }); assert.equal(r.s.fase, 'ascolta'); avvisi.length = 0;
  const no = (await Promise.all(V.map((v, i) => !v.cod && di({ io: io(i), m: [{ t: 'metti', i: i % 3, n: 1 + i % 4, pos: r.s.pos, x: 'wwww' + i }] })))).filter(x => x && x.no.length); assert.equal(no.length, 0); assert(avvisi.length >= 22 && avvisi.every(s => s >= 0 && s < 4)); console.log('26 entrano insieme in', entrata, 'ms'); }
{ // una partita nata con la versione di prima si riapre con due torri, e si gioca
  for (const inizia of [false, true]) { const t = tavolo(4); if (inizia) t.cmd({ t: 'avvia' }); const P = t.P, prima = JSON.parse(JSON.stringify(P)); for (const k of ['n', 'propR', 'confR', 'conts', 'contati']) delete P[k]; delete P.cfg.torri; G.riprendi(P); assert.deepEqual(JSON.parse(JSON.stringify(P)), { ...prima }); assert.equal(G.vista(P, io(0), t.q, T).cfg.torri, 2); } }
console.log('tutto bene');
