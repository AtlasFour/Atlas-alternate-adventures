const assert = require('assert');
require('../dati.js'); require('../logica.js');
const L = globalThis.LOGICA, C = globalThis.CARCA;
const eq = assert.strictEqual;

// Catalogo coerente
const ids = C.CATALOGO.flatMap(e => e.moduli.map(m => m.id));
eq(new Set(ids).size, ids.length);
for (const e of C.CATALOGO) for (const m of e.moduli) for (const [f, t] of m.regole) assert(C.FASI[f] && t, m.id);
for (const [i] of C.INCROCI) for (const x of i) assert(ids.includes(x), x);
const tess = id => C.CATALOGO.find(e => e.id === id).moduli.reduce((t, m) => t + m.tess, 0);
for (const [id, n] of Object.entries({ base: 72, locande: 18, mercanti: 24, drago: 30, torre: 18, abbazia: 12, conte: 22, ponti: 12, pecore: 18, circo: 20 })) eq(tess(id), n, id);

// Punti
eq(L.punti('strada', { n: 4, completa: true }), 4);
eq(L.punti('strada', { n: 4, completa: true, locanda: true }), 8);
eq(L.punti('strada', { n: 4, locanda: true }), 0);
eq(L.punti('citta', { n: 3, stemmi: 1, completa: true }), 8);
eq(L.punti('citta', { n: 3, stemmi: 1 }), 4);
eq(L.punti('citta', { n: 3, stemmi: 1, completa: true, cattedrale: true }), 12);
eq(L.punti('citta', { n: 3, completa: true, mago: true }), 9);
eq(L.punti('strada', { n: 5, completa: true, strega: true }), 3);
eq(L.punti('monastero', { completa: true, vigne: 2 }), 15);
eq(L.punti('monastero', { n: 5 }), 6);
eq(L.punti('campo', { n: 3, maiale: true }), 12);
eq(L.punti('fienile', { n: 2, castelli: 1 }), 13);
eq(L.punti('oro', { n: 5 }), 10);

// Partita e collezioni
const s = L.statoIniziale();
eq(L.riepilogo(s).tess, 72 + 12 + 18);
s.collezioni[0].poss.locande.via.push('loc-grande');
assert(!L.attivi(s).some(d => d.moduli.some(m => m.id === 'loc-grande')), 'una parte tolta sparisce dalla partita');
s.collezioni[1].poss.locande = { ed: 'c1', via: [] };
s.partita.col.push('amici');
assert(L.attivi(s).some(d => d.moduli.some(m => m.id === 'loc-grande')), 'la portano gli amici');
assert(L.avvisi(s).some(a => a.startsWith('Edizioni miste')));
for (let i = 0; i < 50; i++) {
  s.partita.moduli = L.aCaso(s, 120);
  assert(L.riepilogo(s).tess <= 120 && s.partita.moduli.includes('base'));
}
assert.deepStrictEqual(L.leggiBackup(JSON.stringify(s)), s);
assert.throws(() => L.leggiBackup('{"v":1}'));
console.log('ok');
