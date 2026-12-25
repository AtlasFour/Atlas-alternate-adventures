const assert = require('assert');
require('../dati.js'); require('../logica.js');
const L = globalThis.LOGICA, C = globalThis.CARCA;
const eq = assert.strictEqual;

// Catalogo coerente
const ids = C.CATALOGO.flatMap(e => e.moduli.map(m => m.id));
eq(new Set(ids).size, ids.length);
for (const e of C.CATALOGO) for (const m of e.moduli) for (const [f, t] of m.regole) assert(C.FASI[f] && t, m.id);
for (const [i] of C.INCROCI) for (const x of i.flatMap(y => y.split("|"))) assert(ids.includes(x), x);
const tess = id => C.CATALOGO.find(e => e.id === id).moduli.reduce((t, m) => t + m.tess, 0);
for (const [id, n] of Object.entries({ base: 72, locande: 18, mercanti: 24, drago: 30, torre: 18, abbazia: 12, conte: 22, ponti: 12, pecore: 18, circo: 20, torri25: 13, messaggeri25: 12, tornei25: 9, circo25: 20, locande25: 24, commercianti25: 24, fata25: 21, assedio25: 18, castelli25: 16, pastori25: 19 })) eq(tess(id), n, id);

// Punti
eq(L.punti('strada', { n: 4, completa: true }), 4);
eq(L.punti('strada', { n: 4, completa: true, locanda: true }), 8);
eq(L.punti('strada', { n: 4, locanda: true }), 0);
eq(L.punti('citta', { n: 3, stemmi: 1, completa: true }), 8);
eq(L.punti('citta', { n: 3, stemmi: 1 }), 4);
eq(L.punti('citta', { n: 3, stemmi: 1, completa: true, cattedrale: true }), 12);
eq(L.punti('citta', { n: 3, completa: true, mago: true }), 9);
eq(L.punti('strada', { n: 5, completa: true, strega: true }), 3);
eq(L.punti('strada', { n: 4, locanda: true, mago: true }), 4);
eq(L.punti('citta', { n: 8, stemmi: 2, completa: true, mago: true }), 28);
eq(L.punti('monastero', { completa: true, vigne: 2 }), 15);
eq(L.punti('monastero', { n: 5 }), 6);
eq(L.punti('campo', { n: 3, maiale: true }), 12);
eq(L.punti('fienile', { n: 2, castelli: 1 }), 13);
eq(L.punti('oro', { n: 5 }), 10);

// Regole di punteggio dell'edizione 2025 (esempi dei manuali)
eq(L.punti('strada', { n: 3, locanda: true, nuova: true }), 3);
eq(L.punti('citta', { n: 3, stemmi: 1, cattedrale: true, nuova: true }), 4);
eq(L.punti('strada', { n: 7, ponti: 2, completa: true }), 13);
eq(L.punti('strada', { n: 3, ponti: 1 }), 4);
for (const id of C.CATALOGO.filter(e => e.gruppo === 'Edizione 2025').map(e => e.id)) assert(C.MANUALI[id], id);
{
  const v = L.statoIniziale(); v.partita.col = ['casa', 'amici'];
  for (const e of C.CATALOGO) v.collezioni[1].poss[e.id] = { ed: 'c3', via: [] };
  for (let i = 0; i < 100; i++) { v.partita.moduli = L.aCaso(v, 400); assert(!L.avvisi(v).some(a => a.includes('giocatene una sola'))); }
}

// Partita e collezioni
const s = L.statoIniziale();
{ // Vecchia e nuova edizione restano separate
  const v = L.statoIniziale();
  eq(Object.keys(v.collezioni[0].poss).length, C.CATALOGO.filter(e => !e.ed).length);
  assert.deepStrictEqual(Object.keys(v.collezioni[1].poss), ['torri25', 'messaggeri25', 'tornei25', 'circo25']);
  v.partita.col = ['casa', 'amici']; v.partita.moduli = ['base', 'torre', 'tl-torri'];
  assert(L.avvisi(v).some(a => a.includes('giocatene una sola')));
  v.partita.moduli = ['base', 'te-tornei']; eq(L.riepilogo(v).tess, 71 + 9);
  assert(!L.avvisi(v).some(a => a.includes('giocatene una sola')));
}
eq(L.riepilogo(s).tess, 71 + 12 + 18);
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

// Parti singole
{
  const v = L.statoIniziale(); v.collezioni[1].poss.fata25 = { ed: 'c3', via: [] }; v.partita.col = ['casa', 'amici'];
  v.partita.moduli = ['base', 'dra-fata']; eq(L.riepilogo(v).tess, 72);
  assert.deepStrictEqual(L.inGioco(v), ['Gioco base', 'Fata']);
  v.partita.moduli = ['base', 'fa5-port']; assert(L.avvisi(v).some(a => a.includes('usa le tessere di')));
  v.partita.moduli.push('fa5-drago'); assert(!L.avvisi(v).some(a => a.includes('usa le tessere di')));
  for (let i = 0; i < 200; i++) {
    v.partita.moduli = L.aCaso(v, 150); const o = v.partita.moduli;
    eq(new Set(o).size, o.length); assert(L.riepilogo(v).tess <= 150 && !o.includes('loc-sesto'));
    for (const [a, b] of Object.entries(C.SERVE)) assert(!o.includes(a) || o.includes(b), a);
  }
  v.note = { drago: 'casa' }; const n = L.leggiBackup(JSON.stringify(v)).note; eq(n['dra-fata'], 'casa'); assert(!('drago' in n));
}

// Solo le tessere, senza regole
{
  const v = L.statoIniziale(); v.partita.moduli = ['base', 'dra-drago', 'dra-fata', 'con-fiume']; v.partita.solo = ['dra-drago', 'con-fiume'];
  eq(L.riepilogo(v).tess, 71 + 18 + 12); assert(!L.accesi(v).has('dra-drago') && L.accesi(v).has('con-fiume'), 'il fiume tiene le sue regole');
  assert(!L.riepilogo(v).comuni.some(x => x[1] === 'drago') && L.riepilogo(v).comuni.some(x => x[1] === 'fata'));
  v.partita.moduli = ['base', 'mer-merci', 'te-tornei', 'cir-circo', 'cir-acro']; v.partita.solo = ['mer-merci', 'cir-circo', 'cir-acro']; v.partita.beni = { g1: { vino: 3 } };
  assert.deepStrictEqual(L.bonus(v), []); assert.deepStrictEqual(L.inGioco(v), ['Gioco base', 'Merci (solo tessere)', '10. Il Circo (solo tessere)'].map(x => x.startsWith('Merci') ? '2. Mercanti e Costruttori (solo tessere)' : x));
}

// Mosse da altri telefoni
{
  const v = L.statoIniziale(), r = (x = {}) => ({ t: 'segna', righe: [{ i: 'a1', g: ['g1'], p: 5, che: 'Strada', ...x }] });
  assert(L.applica(v, r(), 'g1')); assert(L.applica(v, r(), 'g1')); eq(L.totale(v, 'g1'), 5, 'ripetuta conta una volta');
  for (const x of [{ g: ['zz'] }, { p: NaN }, { p: 1e9 }, { che: '' }, { che: 'x'.repeat(99) }, { g: ['g1', 'g1'] }, { i: 3 }]) assert(!L.applica(v, r({ i: 'b', ...x }), 'g1'), JSON.stringify(x));
  assert(!L.applica(v, { t: 'togli', ids: ['a1'] }, 'g2'), 'non si tolgono le mosse altrui'); assert(L.applica(v, { t: 'togli', ids: ['a1'] }, 'g1'));
  assert(!L.applica(v, { t: 'bene', g: 'g2', k: 'oro', n: 2 }, 'g1')); assert(L.applica(v, { t: 'bene', g: 'g1', k: 'oro', n: 2 }, 'g1')); assert(!L.applica(v, { t: 'bene', g: 'g1', k: '__proto__', n: 2 }, 'g1'));
  for (let i = 0; i < 6; i++) L.applica(v, { t: 'nuovo', id: 'n' + i, nome: 'N' + i }, ''); eq(v.partita.gioc.length, 6); eq(new Set(v.partita.gioc.map(g => g.col)).size, 6);
  assert(!L.applica(v, null, '') && !L.applica(v, { t: 'boh' }, '')); L.leggiBackup(JSON.stringify(v));
}

// Limiti, messaggera, bonus, classifica
eq(L.punti('citta', { n: 99999999999, completa: true }), 1998);
eq(L.punti('altro', { n: -5 }), -5);
const q = L.statoIniziale();
q.partita.moduli = ['base', 'mer-merci', 'oro', 'con-re', 'fiume'];
q.partita.log = [{ g: ['g1', 'g2'], p: 8, che: 'x' }, { g: ['g1'], p: 3, che: 'y', m: true }];
eq(L.totale(q, 'g1'), 11); eq(L.totale(q, 'g1', false), 8); eq(L.totale(q, 'g1', true), 3);
assert.deepStrictEqual(L.ordine(q).map(x => x.pos), [1, 2]);
q.partita.beni = { g1: { vino: 2, oro: 5 }, g2: { vino: 2, grano: 1 } };
q.partita.segni = { re: { g: 'g2', n: 7 }, ladro: { g: '', n: 3 } };
assert.deepStrictEqual(L.bonus(q).map(b => [b.che, b.p, b.g.length]), [['Vino', 10, 2], ['Grano', 10, 1], ['Lingotti', 10, 1], ['Re', 7, 1]]);
assert(!L.regole(q, C.CATALOGO[0].moduli[0]).some(r => r[1].startsWith('Metti la tessera iniziale')));
q.partita.log = [{ g: ['g1'], p: 10, che: 'x' }];
assert(L.messaggio(q, 'g1', false)); q.partita.log.push({ g: ['g2'], p: 10, che: 'x' }); assert(!L.messaggio(q, 'g1', false), 'casella occupata');
for (const e of C.CATALOGO) assert((C.MANUALI[e.id] || []).length && C.MANUALI[e.id].every(([t, u]) => t && /^https:.*\.pdf(#page=\d+)?$/.test(u)), e.id);
for (const k in C.MANUALI) assert(C.CATALOGO.some(e => e.id === k), k);
const cl = L.classifica([{ gioc: [{ nome: 'Ada', p: 50 }, { nome: 'Leo', p: 50 }] }, { gioc: [{ nome: 'ada ', p: 30 }, { nome: 'Leo', p: 60 }] }]);
assert.deepStrictEqual(cl.map(r => [r.nome, r.vinte, r.partite, r.media]), [['Leo', 2, 2, 55], ['Ada', 1, 2, 40]]);
assert(L.trova('In parità, il drago e la fata', 'parita fata') && !L.trova('drago', 'drago fata'));

// Edizione delle regole
{
  const v = L.statoIniziale(), m = id => C.CATALOGO.flatMap(e => e.moduli).find(x => x.id === id), txt = id => L.regole(v, m(id)).map(r => r[1]).join(' ');
  v.partita.moduli = ['base', 'loc-tess', 'mer-maiale', 'messaggi', 'predoni', 'torre', 'pon-ponti', 'dra-drago']; v.partita.beni = { g1: { pred: 1 } };
  eq(L.edDi(v, 'base'), 'c2'); assert(L.accesi(v).has('loc-tess') && /incomplete valgono 0/.test(txt('loc-tess')));
  v.partita.log = [{ g: ['g1'], p: 10, che: 'x' }, { g: ['g2'], p: 10, che: 'x' }]; assert(!L.messaggio(v, 'g1', false));
  eq(L.bonus(v).length, 1);
  v.partita.regEd = 'c3';
  assert(L.accesi(v).has('lo5-tess') && !L.accesi(v).has('loc-tess') && L.accesi(v).has('co5-maiale') && L.accesi(v).has('cp5-ponti'));
  assert(!/fiume/.test(txt('loc-tess')), 'niente preparazione della gemella'); assert(/3 a testa/.test(txt('pon-ponti')) && /3 punti per ogni ponte/.test(txt('pon-ponti')));
  eq(L.versione(v, m('torre')).manca, 'c3'); assert(txt('torre').length); assert(L.messaggio(v, 'g1', false)); eq(L.riepilogo(v).tess, 72 + 18 + 8 + 18 + 4 + 18);
  v.partita.regEsp = { locande: 'c2' }; assert(L.accesi(v).has('loc-tess') && L.accesi(v).has('co5-maiale'));
  v.partita.regEd = 'c1'; v.partita.regEsp = {}; assert(/2 sole tessere/.test(txt('base'))); eq(L.bonus(v).length, 0); eq(L.regole({ ...v, partita: { ...v.partita, moduli: [] } }, m('loc-tess')).length, 3);
  v.partita.solo = ['loc-tess']; assert(!L.accesi(v).has('loc-tess')); eq(L.regole(v, L.attivi(v).flatMap(d => d.moduli).find(x => x.id === 'loc-tess')).length, 0);
  // la scatola di un'altra edizione porta le sue regole
  v.partita.regEd = ''; v.collezioni[0].poss.predoni.ed = 'c1'; eq(L.edDi(v, 'predoni'), 'c1'); eq(L.edDi(v, 'base'), 'c2');
  // una 2025 con le regole vecchie
  v.partita.col = ['casa', 'amici']; v.partita.moduli = ['base', 'ca-acro']; v.partita.regEd = 'c2'; assert(L.accesi(v).has('cir-acro')); v.partita.regEd = 'c1'; assert(L.accesi(v).has('ca-acro'));
  L.leggiBackup(JSON.stringify(v));
  for (const x of ['zz', '__proto__', 3]) for (const k of [p => { p.regEd = x; }, p => { p.regEsp = { base: x }; }]) { const y = structuredClone(v); k(y.partita); assert.throws(() => L.leggiBackup(JSON.stringify(y))); }
  for (const id in C.VARIANTI) for (const [ed, r] of Object.entries(C.VARIANTI[id])) {
    assert(m(id) && C.EDIZIONI[ed], id); if (typeof r === 'object') assert((r.regole || r).every(x => C.FASI[x[0]] && x[1].length > 10), id + ed); else assert(r === '=' || m(r), id + ed);
  }
  for (const e of C.CATALOGO) for (const ed of L.scelteEd(e)) { v.partita.regEsp = { [e.id]: ed }; for (const x of e.moduli) assert(L.regole(v, x, true).length || !x.regole.length, x.id + ed); }
  for (const k in C.MANUALI1) assert(C.CATALOGO.some(e => e.id === k), k);
}
eq(L.punti('citta', { n: 2, stemmi: 1, completa: true, piccola: true }), 3); eq(L.punti('citta', { n: 2, stemmi: 1, completa: true }), 6); eq(L.punti('citta', { n: 3, completa: true, piccola: true }), 6); eq(L.punti('citta', { n: 2, piccola: true }), 2);

// Difetti trovati nelle prove
{
  const v = L.statoIniziale(); v.partita.col = ['casa', 'amici'];
  for (let i = 0; i < 300; i++) { const o = L.aCaso(v, 220); assert(!(o.includes('con-conte') && (o.includes('fiume') || o.includes('con-fiume'))), 'conte e fiume'); }
  v.partita.moduli = ['base', 'fiume', 'con-conte']; assert(L.avvisi(v).some(t => /alternative/.test(t)));
  v.partita.moduli = ['base', 'fiume']; let R = L.riepilogo(v); eq(R.tess - R.fiume - R.iniziale, 71); eq(R.fiume, 12); eq(R.iniziale, 0);
  v.partita.moduli = ['base']; R = L.riepilogo(v); eq(R.iniziale, 1);
  v.partita.moduli = ['base', 'dra-drago', 'dra-fata', 'mer-costruttore', 'tl-torri', 'ca-circo', 'pec-tess', 'abate'];
  assert(L.incroci(v).some(t => /torna a casa anche il costruttore/.test(t)) && L.incroci(v).some(t => /mai su un giardino/.test(t)));
  v.partita.regEd = 'c3'; assert(L.accesi(v).has('fa5-drago')); assert(L.incroci(v).some(t => /torna a casa anche il costruttore/.test(t)) && L.incroci(v).some(t => /manda a casa le guardie/.test(t)));
  assert(!L.incroci(v).some(t => /mai su un giardino|non può entrare/.test(t)));
  // il totale finale contiene sempre i bonus, anche partendo da una copia con i bonus già tra le mosse
  v.partita.moduli = ['base', 'predoni']; v.partita.beni = { g1: { pred: 1 } }; v.partita.log = [{ g: ['g1'], p: 5, che: 'x' }, { g: ['g1'], p: 3, che: 'Predone rimasto', fin: true }];
  eq(L.ordine(L.leggiBackup(JSON.stringify(v)), true)[0].p, 8);
}
for (const [t, q] of [['I contadini restano', 'contadino'], ['In parità', 'pareggio'], ['Campo: 3 punti', 'quanto vale un campo'], ['città con cattedrale rimaste incomplete', 'cattedrale incompleta'], ['Campo', 'prato']]) assert(L.trova(t, q), q);

// Una copia della prima versione resta valida; quelle malformate no
const v1 = L.statoIniziale(); delete v1.amici; delete v1.storico; delete v1.partita.beni; delete v1.partita.segni; delete v1.partita.spunte; delete v1.partita.regEd; delete v1.partita.regEsp;
assert.deepStrictEqual(L.leggiBackup(JSON.stringify(v1)), L.statoIniziale());
const rompi = f => { const x = L.statoIniziale(); f(x); assert.throws(() => L.leggiBackup(JSON.stringify(x))); };
rompi(x => x.extra.push({ id: 'a', nome: 'a', gruppo: 'a', moduli: [{ id: 'a', nome: 'a', regole: [], c: [null] }] }));
rompi(x => { x.partita.gioc[0].nome = 'a'.repeat(200); });
rompi(x => { x.note.base = {}; });
rompi(x => { x.storico.push({ id: 'a', t: 1, tess: 1, esp: [], gioc: [] }); });
console.log('ok');
