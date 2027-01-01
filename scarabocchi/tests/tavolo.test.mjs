// Il tavolo sul server, con un database finto: node tests/tavolo.test.mjs
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { gestisci } from '../server/cuore.mjs';
import { finto } from './finto.mjs';
const G = createRequire(import.meta.url)('../logica.js');
const prova = async (n, f) => { await f(); console.log('ok', n); };
let x = 0; const id = () => 'mossa' + ++x, tel = i => 'telefono-numero-' + i;
async function tavolo(n, cfg, ritardo) {
  const db = finto(ritardo), avvisi = [], amb = { G, db, avvisa: (c, v) => avvisi.push(v) }, cod = 'ABCDEF';
  const di = (i, o = {}) => gestisci({ cod, io: tel(i), se: 'pagina-' + i, k: '', m: [], d: [], ...o }, amb);
  await di(0, { crea: { cfg, profilo: { nome: 'G0', av: '' } } }); await Promise.all(Array.from({ length: n - 1 }, (_, i) => di(i + 1, { m: [{ x: id(), t: 'profilo', nome: 'G' + (i + 1), av: '' }] })));
  return { db, avvisi, di, amb, P: () => db.T.get(cod)?.stato, comanda: async (i, c) => { const r = await di(i); return di(i, { m: [{ x: id(), c, pos: r.s.pos }] }); } };
}
await prova('dodici arrivano e consegnano tutti insieme: nessuna mossa va persa', async () => {
  const t = await tavolo(12, { giri: 1, guess: 1 }, () => Math.random() * 8); assert.equal(t.P().gioc.length, 12);
  assert.equal((await t.comanda(0, { t: 'avvia' })).no.length, 0);
  for (let p = 0; t.P().fase !== 'mostra'; p++) {
    assert(p < 9); const r = await Promise.all(Array.from({ length: 12 }, (_, i) => t.di(i)));
    const f = await Promise.all(r.map((v, i) => t.di(i, { m: [{ x: id(), pos: v.s.pos, ...(v.s.compito.t === 'disegna' ? { t: 'disegno', v: [[1, 9, i, i]] } : { t: 'titolo', v: 'parola ' + i }) }] })));
    assert(f.every(v => !v.no.length));
  }
  const P = t.P(); assert(P.quad.every(q => q.voci[1].v.length === 1 && q.voci[1].v[0] === 0), 'i disegni stanno a parte');
  const k = P.quad.map((_, i) => `1-1-${i}-1`), d = (await t.di(3, { d: k })).dis; assert.equal(Object.keys(d).length, 12); assert.equal(d[k[0]][0][1], 9);
});
await prova('chi non ha i comandi non comanda, e un comando ripetuto non vale due volte', async () => {
  const t = await tavolo(3, {}); assert.equal((await t.comanda(1, { t: 'avvia' })).no.length, 1); assert.equal(t.P().fase, 'attesa');
  const m = [{ x: id(), c: { t: 'avvia' }, pos: '' }]; assert.equal((await t.di(0, { m })).no.length, 0); assert.equal((await t.di(0, { m })).no.length, 1); assert.equal(t.P().giro, 1);
});
await prova('chi ha aperto la partita esce o sparisce: gli altri continuano', async () => {
  let t = await tavolo(4, {}); await t.comanda(0, { t: 'avvia' }); await t.di(0, { m: [{ x: id(), t: 'esco' }], via: 1 });
  assert.notEqual(t.P().capo, tel(0)); assert((await t.di(0)).s.tu === null); const n = [1, 2, 3].find(i => tel(i) === t.P().capo); assert((await t.di(n)).s.capo);
  t = await tavolo(4, {}); let r = await t.di(2); assert(!r.s.capoVia); assert.equal((await t.di(2, { m: [{ x: id(), t: 'capo' }] })).no.length, 1, 'finché c’è, i comandi sono suoi');
  await t.di(0, { via: 1 }); r = await t.di(2); assert(r.s.capoVia && r.s.capoNome === 'G0'); r = await t.di(2, { m: [{ x: id(), t: 'capo' }] }); assert(r.s.capo); assert(!(await t.di(0)).s.capo);
});
await prova('l’addio di una pagina già ricaricata non conta', async () => { const t = await tavolo(3, {}); await t.di(1, { se: 'pagina-nuova' }); await t.di(1, { via: 1 }); assert((await t.di(0)).s.gioc[1].qui); });
await prova('se non è cambiato nulla la risposta è corta', async () => { const t = await tavolo(3, {}), r = await t.di(1); assert(r.s); assert.equal((await t.di(1, { k: r.k })).s, undefined); });
await prova('tempo scaduto: basta che uno bussi', async () => { const t = await tavolo(3, {}); await t.comanda(0, { t: 'avvia' }); t.P().scad = Date.now() - 9999; await t.di(2); assert.equal(t.P().fase, 'gioca'); });
await prova('partita chiusa, inesistente o richiesta storta', async () => { const t = await tavolo(3, {}); assert((await t.comanda(0, { t: 'fine' })).manca); assert((await t.di(1)).manca); for (const m of [null, {}, { cod: 'x' }, { cod: 'ABCDEF', io: 5 }]) assert((await gestisci(m, t.amb)).errore); });
await prova('le risposte non svelano i codici dei telefoni', async () => { const t = await tavolo(3, {}); await t.comanda(0, { t: 'avvia' }); const s = JSON.stringify(await t.di(1)); for (const c of ['telefono-numero', 'numero', 'ero-0', 'pagina-']) assert(!s.includes(c), c); });
