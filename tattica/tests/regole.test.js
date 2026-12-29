// node tattica/tests/regole.test.js        (con --bilancio stampa le percentuali di vittoria)
const assert = require('assert');
const R = require('../regole.js'), E = require('../../engine.js'), CAMP = require('../campagna.js'), S = require('../sprite-forge.js'), A = require('../aspetti.js');
let n = 0; const prova = (nome, f) => { f(); n++; console.log('ok  ' + nome); };
const mini = (righe, nemici, ob) => ({ eroi: [], mappe: { m: { nome: 'm', righe, partenze: [[0, 0], [0, 1]], nemici, obiettivo: ob || { tipo: 'tutti' } } } });
const eroe = (o) => R.creaEroe(Object.assign({ id: 'a', nome: 'A', classe: 'campanara', armi: ['lama'], capo: true }, o));

prova('difficoltà: tocca solo i nemici, si cambia e si torna indietro senza lasciare tracce', () => {
  for (const id of Object.keys(CAMP.mappe)) {
    const fa = q => R.creaBattaglia(CAMP, id, CAMP.eroi.slice(0, 4).map(R.creaEroe), { seme: 3, difficolta: q }), n = fa(), st = fa('normale'), foto = x => JSON.stringify([x.unita, x.rinforzi]);
    assert.equal(foto(n), foto(st)); const prima = foto(st); R.tara(st, 'racconto'); R.tara(st, 'difficile'); R.tara(st, 'racconto');
    st.unita.forEach((u, i) => { if (u.lato === 'noi') assert.deepEqual(u, n.unita[i]); else assert.ok(u.stat.pv < n.unita[i].stat.pv && u.stat.for >= 0 && u.pv === u.stat.pv, id + u.nome); });
    R.tara(st, 'normale'); assert.equal(foto(st), prima, id);
  }
  assert.deepEqual(['racconto', 'normale', 'difficile', 'boh'].map(q => R.creaBattaglia(CAMP, 'ponte', [], { difficolta: q, clessidreInPiu: 1 }).clessidre), [6, 4, 2, 4]);
});
prova('difficoltà: chi si unisce a noi torna com’è davvero, e un nemico quasi a terra non resuscita e non muore', () => {
  const st = R.creaBattaglia(CAMP, 'granaio', CAMP.eroi.slice(0, 2).map(R.creaEroe), { difficolta: 'racconto' }), d = st.unita.find(u => u.eroe === 'drusk' && u.lato === 'loro'), vero = R.creaBattaglia(CAMP, 'granaio', [], {}).unita.find(u => u.eroe === 'drusk');
  R.parla(st, st.unita[0], d); assert.deepEqual(d.stat, vero.stat); assert.equal(d.tara, undefined);
  const l = st.unita.find(u => u.lato === 'loro'); l.pv = 1; for (const q of ['difficile', 'racconto', 'normale']) { R.tara(st, q); assert.ok(l.pv >= 1 && l.pv <= 2); }
});
prova('campana: ferisce solo la Bruma vicina, conta le volte, niente esperienza', () => {
  const st = R.creaBattaglia(mini(['C......', '.......'], [{ classe: 'lupo', x: 2, y: 0 }, { classe: 'lupo', x: 6, y: 0 }, { classe: 'predone', x: 1, y: 1 }]), 'm', [eroe()], { vars: { suonate: 2 } }), d = st.unita[0], pv = st.unita.map(u => u.pv);
  d.y = 1; assert.equal(R.allaCampana(st, d), false); assert.deepEqual(R.suona(st, d), []); d.y = 0; assert.equal(R.udita(st, d).length, 1);
  R.suona(st, d); assert.deepEqual(st.unita.map((u, i) => pv[i] - u.pv), [0, 9, 0, 0]); assert.equal(st.vars.suonate, 3); assert.equal(d.exp, 0); assert.ok(d.fatto);
  d.fatto = false; assert.equal(R.campanaMuta(st), 2); assert.deepEqual(R.suona(st, d), []); st.turno += 2; assert.equal(R.campanaMuta(st), 0);
  for (let i = 0; i < 2; i++) { R.suona(st, d); st.turno += 2; } assert.equal(st.unita.length, 3); // tre rintocchi per spegnere un lupo
});
prova('danni: al livello 1 un nemico comune regge almeno tre colpi, e mai un attacco doppio lo abbatte', () => {
  for (const e of CAMP.eroi.filter(e => e.liv <= 2)) for (const c of ['lupo', 'predone', 'lanciere', 'spadaccino', 'arciere', 'fuochista', 'spettro', 'corazziere']) {
    const a = Object.assign(R.creaEroe(e), { lato: 'noi', x: 0, y: 0, pv: 20 }), dove = R.ARMI[e.armi[0]].tipo === 'arco' ? 2 : 1, d = { id: 'n', nome: c, classe: c, liv: 1, stat: R.statDi(c, 1), armi: ['lama'], arma: 0, lato: 'loro', x: dove, y: 0 }; d.pv = d.stat.pv;
    const p = R.previsione({ righe: ['.....'], w: 5, h: 1, unita: [a, d], gradi: {} }, a, d).a, n = Math.ceil(d.pv / p.danno); assert.ok(n >= 3, `${e.nome} contro ${c}: ${n} colpi`); assert.ok(p.danno * p.volte < d.pv, `${e.nome} abbatte ${c} con un attacco`);
  }
});
prova('segni: scudo > lama > tiro > incanto > scudo, qualunque sia l’arma', () => {
  for (const [a, b] of [['lanciere', 'spadaccino'], ['spadaccino', 'arciere'], ['arciere', 'fuochista'], ['fuochista', 'corazziere'], ['bastione', 'ombra'], ['falco', 'spettro'], ['duellante', 'battitore']]) {
    const st = R.creaBattaglia(mini(['...', '...'], [{ classe: b, x: 1, y: 0 }]), 'm', [eroe({ classe: a, armi: [R.armaBase(a)] })]), [x, y] = st.unita;
    assert.equal(R.vantaggio(x, y), 1); assert.equal(R.vantaggio(y, x), -1); assert.equal(R.previsione(st, x, y).a.tri, 1);
    const pari = R.copia(y); pari.classe = a; assert.equal(R.vantaggio(x, pari), 0);
  }
  for (const [a, b] of [['scudo', 'tiro'], ['lama', 'incanto']]) assert.ok(R.SEGNI[a].batte !== b && R.SEGNI[b].batte !== a);
  for (const c in R.CLASSI) assert.ok(R.SEGNI[R.CLASSI[c].segno], c + ' senza segno');
});
prova('posti: ci si scambia solo sulle caselle di partenza, e mai in un’imboscata', () => {
  const c = mini(['....', '....'], [{ classe: 'predone', x: 3, y: 0 }]); c.mappe.m.partenze.push([1, 1]); const st = R.creaBattaglia(c, 'm', [eroe(), eroe({ id: 'b', capo: false })]), [a, b] = st.unita;
  assert.equal(R.scambia(st, a, 0, 1), false); st.schiera = c.mappe.m.partenze; assert.equal(R.scambia(st, a, 0, 1), true); assert.deepEqual([a.x, a.y, b.x, b.y], [0, 1, 0, 0]);
  assert.equal(R.scambia(st, a, 1, 1), true); assert.deepEqual([a.x, a.y], [1, 1]); assert.equal(R.scambia(st, a, 3, 0), false); assert.equal(R.scambia(st, a, 2, 0), false);
  assert.equal(R.imboscata({}, {}), false); assert.equal(R.imboscata({ imboscata: true }, {}), true); assert.equal(R.imboscata({ imboscata: 'tregua' }, {}), false); assert.equal(R.imboscata({ imboscata: 'tregua' }, { tregua: 1 }), true);
});
prova('armi: con il nemico accanto si passa da sola a quella da vicino', () => {
  const con = (classe, armi, arma, x) => { const st = R.creaBattaglia(mini(['....', '....'], [{ classe: 'predone', x, y: 0 }]), 'm', [eroe({ classe, armi })]); st.unita[0].arma = arma; return R.daVicino(st, st.unita[0], st.unita[1]); };
  assert.equal(con('battitore', ['arco', 'lama'], 0, 1), 1); assert.equal(con('battitore', ['arco', 'lama'], 1, 1), -1); assert.equal(con('battitore', ['arco', 'lama'], 0, 2), -1);
  assert.equal(con('predone', ['accetta', 'scure'], 0, 1), 1); assert.equal(con('arciere', ['arco'], 0, 1), -1); assert.equal(con('curatrice', ['rintocco', 'brace'], 0, 1), -1);
});
prova('rinforzi: se in campo resta al più un nemico, la prossima ondata arriva subito', () => {
  const campo = n => { const st = R.creaBattaglia(mini(['.....', '.....'], [...Array(n)].map((_, i) => ({ classe: 'predone', x: 2 + i, y: 0, ia: 'fermo' })).concat({ classe: 'lupo', x: 4, y: 1, turno: 5 }, { classe: 'lupo', x: 0, y: 0, turno: 5 }, { classe: 'lupo', x: 3, y: 1, turno: 7 })), 'm', [eroe()]); return [st, R.passa(st).filter(e => e.tipo === 'arriva').length]; };
  assert.equal(campo(2)[1], 0); const [st, n] = campo(1); assert.equal(n, 2); assert.equal(st.rinforzi.length, 1); assert.equal(st.esito, null);
  const p = st.unita.map(u => u.x + ',' + u.y); assert.equal(new Set(p).size, p.length); // chi trova il posto occupato entra accanto
  assert.ok(st.unita.filter(u => u.classe === 'lupo').every(u => u.fatto)); assert.equal(campo(0)[1], 2);
});
// Due unità fatte apposta, una davanti all'altra: si vede solo l'effetto del pegno.
const duo = (pa, pd, extra) => {
  const st = R.creaBattaglia(mini(['.......', '.......', '.......'], [{ classe: 'spadaccino', x: 3, y: 0 }, { classe: 'lupo', x: 6, y: 2 }]), 'm', [eroe()]), a = st.unita.find(u => u.lato === 'noi'), d = st.unita.find(u => u.lato === 'loro');
  Object.assign(a, { x: 2, y: 0 }, pa); Object.assign(d, pd); if (extra) extra(st, a, d); return { st, a, d, p: R.previsione(st, a, d) };
};
// Due compagni di un legame, più il lupo e lo spadaccino di sempre.
const due = (chi, con, px, pa) => { const q = duo(Object.assign({ eroe: chi }, pa)); q.st.unita.push(q.b = Object.assign(R.copia(q.a), { id: 'z', eroe: con, x: 1, y: 0, pegno: '' }, px)); q.conti = () => R.previsione(q.st, q.a, q.d); return q; };
prova('doni dei legami: ogni coppia ha il suo, e vale per tutti e due solo da vicino', () => {
  const C = require('../campagna.js'), doni = C.legami.map(l => l.dono); assert.equal(new Set(doni).size, C.legami.length);
  for (const l of C.legami) { const p = R.PEGNI[l.dono], w = R.ARMI[l.dono]; assert.ok(p ? p.coppia.includes(l.a) && p.coppia.includes(l.b) : [w.di, w.con].sort().join() === [l.a, l.b].sort().join(), l.dono);
    if (w) { const e = C.eroi.find(x => x.id === w.di); for (const c of [e.classe, ...R.promozioni(e.classe)]) assert.ok(R.CLASSI[c].armi.includes(w.tipo), w.nome + ' / ' + c); assert.ok(!w.prezzo); } }
  assert.ok(R.puoPortare('sirrel', 'foglia') && !R.puoPortare('drusk', 'foglia') && R.puoPortare('drusk', 'sasso'));
  // il compagno porta il sasso con la foglia: entro due caselle vale anche per me, più in là no, e a un estraneo mai
  const f = due('maerin', 'sirrel', {}), base = f.conti().a; f.b.pegno = 'foglia'; assert.equal(f.conti().a.primo, 4); assert.equal(f.conti().a.mira, Math.min(100, base.mira + 10));
  f.b.y = 2; assert.equal(R.dist(f.a, f.b), 3); assert.equal(f.conti().a.primo || 0, 0); f.b.y = 0; f.a.eroe = 'drusk'; assert.equal(f.conti().a.primo || 0, 0);
  const c = due('haldrek', 'maerin', {}), prima = c.conti().d.danno; c.b.pegno = 'cinghia'; assert.equal(c.conti().d.danno, Math.max(1, prima - 2)); assert.equal(c.conti().d.crit, 0);
  const g = due('maerin', 'drusk', { pegno: 'campanaccio' }), m = R.CLASSI[g.a.classe].mov; R.fischia(g.st); assert.equal(R.passi(g.a), m + 1); assert.equal(R.passi(g.b), m + 1);
  const h = due('haldrek', 'ulmgar', { pegno: 'chiave' }, { pv: 5 }); h.b.pv = 5; h.st.unita = h.st.unita.filter(u => u !== h.d); h.st.unita.find(u => u.lato === 'loro').ia = 'fermo'; R.passa(h.st); R.passa(h.st); assert.equal(h.a.pv, 9); assert.equal(h.b.pv, 9);
});
prova('armi dei legami: più forti con il compagno vicino', () => {
  const q = due('drusk', 'ulmgar', {}, { armi: ['scurepadre'], arma: 0 }), con = q.conti().a.danno; q.b.y = 2; assert.equal(con, q.conti().a.danno + R.COSTANTI.coppia);
  const k = due('ulmgar', 'maerin', {}, { classe: 'curatrice', armi: ['brace', 'bollitore'], arma: 0 }), cura = R.potereCura(k.a, k.st); k.b.y = 2; assert.equal(cura, R.potereCura(k.a, k.st) + 5);
  const w = due('wenlow', 'ulmgar', { pegno: 'rocchetto' }, { classe: 'curatrice', armi: ['brace', 'rintocco'], arma: 0 }), n = R.potereCura(w.a, w.st); w.b.pegno = ''; assert.equal(n, R.potereCura(w.a, w.st) + 5);
});
// Un capo con la sua mossa, e i nostri dove serve. "giro" passa la mano due volte senza far muovere i nemici.
const capo = (mossa, righe, extra, noi) => { const st = R.creaBattaglia(mini(righe, [Object.assign({ classe: 'spadaccino', nome: 'Capo', liv: 10, x: 3, y: 1, capo: true, ia: 'fermo', mossa }, extra)].concat(['ordine', 'muro', 'fuoco', 'seguace'].includes(mossa) ? [{ classe: 'lupo', x: 6, y: 0 }] : [])), 'm', noi || [eroe()]), u = st.unita.find(o => o.nome === 'Capo'), io = st.unita.find(o => o.lato === 'noi'); io.stat.pv = io.pv = 40; return { st, u, io }; };
const giro = st => [...R.passa(st), ...R.passa(st)], tipi = ev => ev.map(e => e.tipo);
prova('capi: la mossa si annuncia un turno prima e si compie a fine turno', () => {
  const piano = ['.......', '.......', '.......', '.......', '.......'], ponte = ['.......', '.......', '~~~==~~', '.......', '.......'];
  // sbarra: chi è sul ponte la tiene aperta e si fa male, il resto si chiude per un turno
  const a = capo('sbarra', ponte); Object.assign(a.io, { x: 3, y: 2 }); assert.ok(tipi(giro(a.st)).includes('annuncio')); assert.deepEqual(a.u.avviso.celle, [[3, 2], [4, 2]]);
  assert.equal(R.pericolo(a.st, a.io, 3, 2), a.u.avviso.danno); const n = a.u.avviso.danno; let ev = R.passa(a.st); assert.equal(a.io.pv, 40 - n); assert.ok(tipi(ev).includes('mossa')); assert.deepEqual(a.st.segni.map(s => [s.x, s.y]), [[4, 2]]);
  R.passa(a.st); Object.assign(a.io, { x: 0, y: 4 }); assert.ok(!R.cammini(a.st, a.io, 30)['4,2']); assert.ok(R.cammini(a.st, a.u, 30)['4,2']); R.passa(a.st); assert.equal(a.st.segni.length, 0);
  // cade prima della fine del turno: non succede niente
  const b = capo('sbarra', ponte); giro(b.st); b.st.unita = b.st.unita.filter(u => u !== b.u); R.passa(b.st); assert.equal((b.st.segni || []).length, 0);
  // non abbatte mai
  const c = capo('spine', piano); Object.assign(c.io, { x: 3, y: 2 }); giro(c.st); c.io.pv = 2; R.passa(c.st); assert.equal(c.io.pv, 1);
});
prova('capi: spine, ordine e svolta a metà vita', () => {
  const piano = ['.......', '.......', '.......', '.......', '.......'];
  const s = capo('spine', piano); Object.assign(s.io, { x: 3, y: 2 }); giro(s.st); assert.ok(s.u.avviso.celle.some(c => c + '' === '3,2') && !s.u.avviso.celle.some(c => c + '' === '4,2')); R.passa(s.st); const pv = s.io.pv; assert.ok(pv < 40);
  R.passa(s.st); assert.equal(R.pericolo(s.st, s.io, 3, 2), 3); assert.equal(R.cammini(s.st, Object.assign({}, s.io, { x: 2, y: 2 }), 9)['3,2'].c, 2); R.passa(s.st); assert.equal(s.io.pv, pv - 3); // chi resta sulle spine si punge ancora
  R.passa(s.st); assert.ok(s.u.avviso.celle.some(c => c + '' === '4,2') && !s.u.avviso.celle.some(c => c + '' === '3,2')); // il giro dopo tocca agli angoli
  const o = capo('ordine', piano); Object.assign(o.io, { x: 5, y: 3 }); giro(o.st); const g = o.st.unita.find(u => u.classe === 'lupo'); assert.equal(o.u.avviso.chi, g.id); R.passa(o.st); assert.equal(R.inTurno(o.st).filter(i => i === g.id).length, 2);
  R.esegui(o.st, g, { x: g.x, y: g.y }); assert.ok(!g.fatto); R.esegui(o.st, g, { x: g.x, y: g.y }); assert.ok(g.fatto);
  const v = capo('ordine', piano); Object.assign(v.io, { x: 3, y: 2 }); v.u.pv = 5; v.io.stat.abi = 99; v.io.stat.for = 1; v.u.stat.dif = 60; assert.ok(tipi(R.passa(v.st)).length >= 0); assert.ok(tipi(R.passa(v.st)).includes('svolta')); assert.equal(v.u.avviso.tipo, 'respinge');
  const ev = R.passa(v.st); assert.ok(tipi(ev).includes('spinta')); assert.deepEqual([v.io.x, v.io.y], [3, 3]);
  const k = capo('sbarra', ['.......', '.......', '~~~==~~', '.......', '.......']); k.u.pv = 3; giro(k.st); assert.equal(k.u.ia, 'attacca'); assert.equal(JSON.stringify(JSON.parse(JSON.stringify(k.st))), JSON.stringify(k.st));
  assert.ok(R.verifica(mini(piano, [{ classe: 'lupo', x: 3, y: 1, mossa: 'sbarra' }])).some(e => /ponte/.test(e)));
});
prova('capi: lo scavatore apre buche, e il cunicolo si può chiudere', () => {
  const piano = Array(7).fill('.......'), a = capo('scavo', piano); Object.assign(a.io, { x: 3, y: 4 }); giro(a.st); assert.equal(a.u.avviso.celle.length, 5); assert.ok(R.inBuca(a.st, a.io, 3, 4));
  let ev = R.passa(a.st); assert.ok(a.io.pv < 40 && a.io.sepolto); assert.equal(a.st.segni.length, 5); ev = R.passa(a.st); assert.ok(tipi(ev).includes('sepolto')); assert.ok(a.io.fatto); giro(a.st); assert.ok(!a.io.fatto && !a.io.sepolto);
  const cunicolo = chiuso => { const t = capo('scavo', piano); Object.assign(t.io, { x: 3, y: 3 }); t.u.pv = 3; giro(t.st); assert.equal(t.u.avviso.tipo, 'tana'); const [x, y] = t.u.avviso.celle[0]; if (chiuso) Object.assign(t.io, { x, y }); R.passa(t.st); return [t.u.x === x && t.u.y === y, t.u.pv > 3]; };
  assert.deepEqual(cunicolo(false), [true, true]); assert.deepEqual(cunicolo(true), [false, false]);
});
prova('capi: la carica travolge la linea, uno Scudo la ferma', () => {
  const piano = Array(8).fill('.......'), linea = (cl, svolta) => { const t = capo('carica', piano, {}, [eroe()]); Object.assign(t.io, { x: 3, y: 3, classe: cl }); const altro = Object.assign(R.copia(t.io), { id: 'z', eroe: 'z', capo: false, classe: 'arciere', y: 4 }); t.st.unita.push(altro); if (svolta) t.u.pv = 4; giro(t.st); t.altro = altro; return t; };
  const a = linea('arciere'); assert.deepEqual(a.u.avviso.celle, [[3, 2], [3, 3], [3, 4], [3, 5]]); const n = a.u.avviso.danno; R.passa(a.st); assert.deepEqual([a.io.pv, a.altro.pv], [40 - n, 40 - n]); assert.deepEqual([a.u.x, a.u.y], [3, 5]);
  const b = linea('corazziere'); assert.equal(R.pericolo(b.st, b.altro, 3, 4), 0); assert.equal(R.pericolo(b.st, b.io, 3, 3), Math.ceil(n / 2)); R.passa(b.st); assert.deepEqual([b.io.pv, b.altro.pv], [40 - Math.ceil(n / 2), 40]); assert.deepEqual([b.u.x, b.u.y], [3, 2]);
  assert.equal(linea('arciere', true).u.avviso.linee.length, 2);
  const muro = capo('carica', ['.......', '.......', '#######', '.......']); Object.assign(muro.io, { x: 3, y: 3 }); giro(muro.st); assert.ok(!muro.u.avviso); // oltre un muro non parte
});
prova('capi: il coro chiama dalle caselle libere, si sdoppia e il falso svanisce', () => {
  const piano = Array(7).fill('.......'), a = capo('coro', piano, { classe: 'spettro', pegno: 'suole' }); Object.assign(a.io, { x: 3, y: 5 }); giro(a.st); const c = a.u.avviso.celle; assert.equal(c.length, 2); Object.assign(a.io, { x: c[0][0], y: c[0][1] }); const pv = a.io.pv; R.passa(a.st);
  assert.equal(a.io.pv, pv); assert.deepEqual(a.st.unita.filter(u => u.eco).map(u => [u.x, u.y]), [c[1]]); Object.assign(a.io, { x: 0, y: 6 }); for (let i = 0; i < 40; i++) { a.st.unita = a.st.unita.filter(u => !u.eco || (R.passa, false)); R.passa(a.st); } assert.ok(a.st.echi <= 5); // non chiama all'infinito
  for (let seme = 1; seme < 6; seme++) {
    const b = capo('coro', piano, { classe: 'spettro', pegno: 'suole' }); b.st.seme = seme; Object.assign(b.io, { x: 3, y: 5 }); b.u.pv = 4; giro(b.st); const f = b.st.unita.find(u => u.finto); assert.ok(f && !f.capo && f.pv === b.u.pv); Object.assign(b.io, { x: f.x, y: f.y + 1 }); b.io.stat.abi = 200;
    const e = R.attacca(b.st, b.io, f); assert.ok(e.some(x => x.tipo === 'cade' && x.id === f.id)); assert.ok(!b.st.esito && !b.st.capoVinto && !(b.st.presi || []).length); assert.ok(b.st.unita.includes(b.u));
    const d = capo('coro', piano, { classe: 'spettro' }); d.st.seme = seme; d.st.obiettivo = { tipo: 'capo' }; Object.assign(d.io, { x: 3, y: 5 }); d.u.pv = 4; giro(d.st); Object.assign(d.io, { x: d.u.x, y: d.u.y + 1 }); Object.assign(d.io.stat, { abi: 200, for: 90 }); R.attacca(d.st, d.io, d.u); assert.equal(d.st.esito, 'vittoria'); assert.ok(!d.st.unita.some(u => u.finto));
  }
});
prova('capi: il muro dimezza i colpi, ma non l’incanto e non chi è preso da due lati', () => {
  const piano = Array(7).fill('.......'), con = () => { const t = capo('muro', piano), g = t.st.unita.find(u => u.lato === 'loro' && u !== t.u); Object.assign(g, { classe: 'corazziere', x: 1, y: 1 }); Object.assign(t.io, { x: 3, y: 4 }); giro(t.st); return Object.assign(t, { g }); };
  const a = con(); assert.equal(a.u.avviso.tipo, 'muro'); const [x, y] = a.u.avviso.celle[0]; R.passa(a.st); assert.deepEqual([a.g.x, a.g.y], [x, y]); assert.ok(R.nelMuro(a.st, a.g) && R.nelMuro(a.st, a.u)); const m = R.decidi(a.st, a.g); assert.deepEqual([m.x, m.y], [x, y]); R.passa(a.st);
  Object.assign(a.io, { x, y: y + 1 }); a.io.stat.for = 40; const mezzo = R.previsione(a.st, a.io, a.g).a; assert.ok(mezzo.muro); a.g.serrato = 0; const pieno = R.previsione(a.st, a.io, a.g).a; assert.equal(mezzo.danno, Math.ceil(pieno.danno / 2)); a.g.serrato = 1;
  const mago = Object.assign(R.copia(a.io), { id: 'm', capo: false, armi: ['fulmine'], arma: 0, x, y: y + 2 }); a.st.unita.push(mago); assert.ok(!R.previsione(a.st, mago, a.g).a.muro && R.nelMuro(a.st, a.g)); Object.assign(mago, { x: x + 1, y }); assert.ok(!R.nelMuro(a.st, a.g)); a.st.unita.pop();
  R.passa(a.st); assert.ok(!a.g.serrato && !a.u.serrato); // dura un turno solo
  const b = con(); [b.io.x, b.io.y] = b.u.avviso.celle[0]; R.passa(b.st); assert.ok(!b.g.serrato && !b.u.serrato); // posto occupato, niente muro
  const c = con(); c.u.pv = 3; R.passa(c.st); R.passa(c.st); assert.ok(c.u.svolta && c.u.ia === 'attacca' && !c.u.serrato); giro(c.st); assert.equal(c.u.avviso.chi, c.u.id); R.passa(c.st); assert.equal(R.inTurno(c.st).filter(i => i === c.u.id).length, 2);
});
prova('capi: il fuoco si allarga, brucia anche i loro e risparmia i fuochisti', () => {
  const piano = Array(7).fill('.......'), a = capo('fuoco', piano), g = a.st.unita.find(u => u.lato === 'loro' && u !== a.u); Object.assign(a.io, { x: 3, y: 4 }); giro(a.st); const c = a.u.avviso.celle, n = a.u.avviso.danno; assert.equal(c.length, 3); assert.deepEqual(c[0], [3, 4]);
  Object.assign(g, { x: c[1][0], y: c[1][1] }); const pv = g.pv; assert.equal(R.pericolo(a.st, a.io, 3, 4), n); R.passa(a.st); assert.equal(a.io.pv, 40 - n); assert.equal(g.pv, Math.max(1, pv - n)); assert.equal(a.st.segni.length, 3);
  R.passa(a.st); const d = a.u.avviso.celle; assert.ok(a.u.avviso.oltre && d.length === 4); for (const [x, y] of d) assert.ok(c.some(q => Math.abs(q[0] - x) + Math.abs(q[1] - y) === 1) && !c.some(q => q[0] === x && q[1] === y)); assert.equal(R.pericolo(a.st, a.io, 3, 4), 3);
  a.io.classe = 'fuochista'; assert.equal(R.pericolo(a.st, a.io, 3, 4), 0); R.passa(a.st); assert.equal(a.io.pv, 40 - n); Object.assign(a.io, { x: 0, y: 6 }); for (let i = 0; i < 7; i++) R.passa(a.st); assert.ok((a.st.segni || []).length < 20);
  const b = capo('fuoco', piano, {}, [eroe()]); Object.assign(b.io, { x: 3, y: 3 }); b.st.unita.push(Object.assign(R.copia(b.io), { id: 'z', eroe: 'z', capo: false, x: 6, y: 3 })); b.u.pv = 3; giro(b.st); assert.ok(b.u.avviso.celle.some(q => q + '' === '3,3') && b.u.avviso.celle.some(q => q + '' === '6,3'));
});
prova('capi: la multa toglie il pegno a chi resta vicino, e cade con chi l’ha scritta', () => {
  const piano = Array(8).fill('.......'), con = () => { const t = capo('multa', piano); t.io.pegno = 'scaglia'; t.io.stat.for = 30; Object.assign(t.io, { x: 3, y: 3 }); giro(t.st); return t; };
  const a = con(); assert.deepEqual(a.u.avviso.multe, [a.io.id]); assert.ok(R.ha(a.io, 'scaglia', a.st)); const prima = R.previsione(a.st, a.io, a.u).a.danno; let ev = R.passa(a.st); assert.ok(tipi(ev).includes('multato') && a.io.multa && a.io.pv === 40); assert.ok(!R.ha(a.io, 'scaglia', a.st)); assert.equal(R.previsione(a.st, a.io, a.u).a.danno, prima - 3);
  R.passa(a.st); Object.assign(a.io, { x: 3, y: 6 }); ev = R.passa(a.st); assert.ok(tipi(ev).includes('saldata') && !a.io.multa && R.ha(a.io, 'scaglia', a.st)); // più lontano, non vale più
  const b = con(); Object.assign(b.io, { x: 3, y: 5 }); R.passa(b.st); assert.ok(!b.io.multa); // se n'è andato in tempo
  const c = con(); R.passa(c.st); R.passa(c.st); Object.assign(c.io, { x: 3, y: 2 }); Object.assign(c.io.stat, { abi: 200, for: 200 }); c.u.pv = 1; R.attacca(c.st, c.io, c.u); assert.ok(!c.io.multa);
});
prova('capi: il seguace fa da scudo, poi il capo resta scoperto e colpisce più forte', () => {
  const piano = Array(7).fill('.......'), a = capo('seguace', piano), g = a.st.unita.find(u => u.lato === 'loro' && u !== a.u); Object.assign(a.io, { x: 3, y: 2 }); Object.assign(a.io.stat, { abi: 200, for: 30 }); giro(a.st); assert.equal(a.u.difeso, g.id);
  assert.equal(R.previsione(a.st, a.io, a.u).a.danno, 0); assert.ok(R.decidi(a.st, a.io).bersaglio !== a.u.id); const pv = a.u.pv; R.attacca(a.st, a.io, a.u); assert.equal(a.u.pv, pv);
  a.st.unita = a.st.unita.filter(u => u !== g); assert.ok(R.previsione(a.st, a.io, a.u).a.danno > 0); giro(a.st); assert.ok(!a.u.difeso); a.st.unita.push(g); giro(a.st); assert.ok(R.protetto(a.st, a.u)); a.st.unita = a.st.unita.filter(u => u !== g); giro(a.st); a.st.unita.push(g); giro(a.st); assert.ok(!R.protetto(a.st, a.u)); // due volte e basta
  const d = R.previsione(a.st, a.u, a.io, 0, { x: 3, y: 1 }).a.danno; a.u.pv = 2; giro(a.st); assert.ok(a.u.svolta && a.u.furore > 0); assert.equal(R.previsione(a.st, a.u, a.io, 0, { x: 3, y: 1 }).a.danno, d + a.u.furore);
});
prova('capi: il rintocco conta, poi colpisce chi non è al riparo', () => {
  const piano = ['.......', '.......', '.......', '.#.....', '.......', '.......'], a = capo('rintocco', piano, { x: 1, y: 1 }, [eroe()]); Object.assign(a.io, { x: 5, y: 5 }); giro(a.st); assert.equal(a.u.conto, 3); assert.ok(!a.u.avviso); giro(a.st); assert.equal(a.u.conto, 2); giro(a.st); assert.equal(a.u.conto, 1); const n = a.u.avviso.danno;
  assert.equal(R.pericolo(a.st, a.io, 5, 5), n); assert.equal(R.pericolo(a.st, a.io, 1, 5), 0); assert.ok(!R.siVedono(a.st, a.u, { x: 1, y: 5 })); R.passa(a.st); assert.equal(a.io.pv, 40 - n); assert.ok(!a.u.conto); Object.assign(a.io, { x: 1, y: 5 }); R.passa(a.st); giro(a.st);
  assert.equal(a.u.conto, 3); a.u.pv = 2; giro(a.st); assert.ok(a.u.svolta && a.u.conto <= 2); while (!a.u.avviso) giro(a.st); const pv = a.io.pv; R.passa(a.st); assert.equal(a.io.pv, pv); // dietro il muro non arriva
});
prova('capi: su ogni mappa vera nessuno finisce dentro un muro o addosso a un altro', () => {
  const C = require('../campagna.js'); let viste = 0;
  for (const [id, m] of Object.entries(C.mappe)) if (m.nemici.some(n => n.mossa)) for (let seme = 1; seme < 9; seme++) {
    const st = R.creaBattaglia(C, id, C.eroi.slice(0, 6).map(R.creaEroe).map(e => R.cresciuto(e, 20, seme)), { seme, vars: { [m.nemici.find(n => n.mossa).se || 'x']: 1 } });
    for (let g = 0; g < 14 && !st.esito; g++) {
      if (g === 3) st.unita.forEach(u => { if (u.mossa) u.pv = Math.ceil(u.stat.pv / 3); });
      for (const i of R.inTurno(st)) { const u = R.trova(st, i); if (u && !u.fatto && !st.esito) R.esegui(st, u, R.decidi(st, u)); }
      if (!st.esito) R.passa(st); viste++;
      for (const u of st.unita) assert.ok(R.terreno(st, u.x, u.y).costo < 99, id + ': ' + u.nome + ' nel muro'); assert.equal(new Set(st.unita.map(u => u.x + ',' + u.y)).size, st.unita.length, id);
      for (const u of st.unita) if (u.avviso) for (const [x, y] of u.avviso.celle) assert.ok(R.terreno(st, x, y).costo < 99, id);
    }
  }
  assert.ok(viste > 500);
});
prova('in campo si va al massimo in quattro, e chi aspetta non resta indietro', () => {
  const C = require('../campagna.js'), sei = C.eroi.slice(0, 6).map(R.creaEroe); for (const id in C.mappe) assert.ok(R.creaBattaglia(C, id, sei, { seme: 1, vars: {} }).unita.filter(u => u.lato === 'noi' && !u.guida).length <= 4, id);
  assert.ok(R.creaBattaglia(C, '~', sei, { mappa: R.pattuglia(sei.slice(0, 4), 3), seme: 1 }).unita.filter(u => u.lato === 'noi').length === 4);
  const parla = n => { const st = R.creaBattaglia(C, 'granaio', sei.slice(0, n), { seme: 1, vars: {} }), io = st.unita.find(u => u.capo && u.lato === 'noi'), d = st.unita.find(u => u.lato === 'loro' && u.eroe); Object.assign(io, { x: d.x, y: d.y + 1 }); return [st, d, R.parla(st, io, d)[0]]; };
  const [st, d, e] = parla(4); assert.ok(e.tipo === 'unito' && st.unita.includes(d) && d.lato === 'noi' && d.ospite && st.vars[d.eroe + '_con_noi']); assert.equal(st.unita.filter(u => u.lato === 'noi').length, 5); // chi si convince combatte come quinto
  R.passa(st); R.passa(st); assert.ok(!st.esito && !d.fatto && R.inTurno(st).includes(d.id)); // dal turno dopo si comanda
  const alto = R.cresciuto(R.creaEroe(C.eroi[0]), 9, 1), basso = R.cresciuto(R.creaEroe(C.eroi[1]), 5, 1), vicino = R.cresciuto(R.creaEroe(C.eroi[1]), 7, 1); assert.deepEqual(R.riposo([basso, vicino], [alto], 1), [basso]); assert.deepEqual([basso.liv, vicino.liv], [6, 7]);
});
const CAMP_PEGNI = () => require('../campagna.js').storia;
prova('pegni: attacco, difesa e squadra cambiano i conti dello scontro', () => {
  const b = duo().p; assert.ok(b.d); assert.equal(duo({ pegno: 'guanto' }).p.d, null);
  const s = duo({ pegno: 'sasso' }); assert.equal(s.p.a.danno, b.a.danno + 4); assert.equal(s.p.a.primo, 4); assert.equal(R.totale({ danno: 9, volte: 2, primo: 4 }), 14); assert.equal(duo({ pegno: 'sasso' }, {}, (st, a, d) => { d.pv--; }).p.a.danno, b.a.danno);
  const o = duo({ pegno: 'dado' }).p; assert.equal(o.a.mira, b.a.mira - 10); assert.equal(o.a.crit, b.a.crit + 15); assert.equal(duo({ pegno: 'dado' }, { pegno: 'campanello' }).p.a.crit, 0);
  const veloce = (p, piu) => duo({ pegno: p }, {}, (st, a, d) => { a.stat.vel += R.velocita(d, R.arma(d)) - R.velocita(a, R.arma(a)) + piu; }).p.a.volte; assert.equal(veloce('', 2), 1); assert.equal(veloce('laccio', 2), 2); assert.equal(veloce('laccio', 1), 1);
  for (const x of ['lupo', 'corazziere', 'fuochista', 'arciere']) for (const y of ['lupo', 'corazziere', 'fuochista', 'arciere']) { const u = { classe: x }, w = { classe: y }, v = R.vantaggio(u, w); assert.equal(R.vantaggio(Object.assign({ pegno: 'medaglia' }, u), w), Math.max(0, v)); assert.equal(R.vantaggio(u, Object.assign({ pegno: 'medaglia' }, w)), Math.min(0, v)); }
  const lungo = p => duo({ classe: 'arciere', armi: ['arco'], arma: 0, x: 1 }, { pegno: p, x: 3 }).p.a.danno; assert.equal(lungo('scaglia'), Math.max(1, lungo('') - 3)); assert.equal(duo({}, { pegno: 'scaglia' }).p.a.danno, b.a.danno);
  const amico = p => duo({}, {}, (st, a) => { st.unita.push(Object.assign(R.copia(a), { id: 'z', x: 1, y: 0, pegno: p })); }).p.a.mira; assert.equal(amico('nastro'), Math.min(100, amico('') + 10));
  const lupo = p => { const { st, a } = duo({ pegno: p }), l = st.unita.find(u => u.classe === 'lupo'); return R.previsione(st, Object.assign(a, { x: 5, y: 2 }), l).a.danno; }; assert.equal(lupo('lanterna'), lupo('') + 3);
});
prova('pegni: bottone, dente, specchietto, tazza e quaderno agiscono durante lo scontro', () => {
  const certo = (st, a, d) => { a.stat.abi = 99; a.stat.for = 60; a.stat.vel = d.stat.vel; };
  let q = duo({}, { pegno: 'bottone' }, certo), ev = R.attacca(q.st, q.a, q.d); assert.equal(q.d.pv, 1); assert.ok(ev.some(e => e.tipo === 'tiene')); ev = R.attacca(q.st, q.a, q.d); assert.equal(q.d.pv, 0); // una volta sola
  q = duo({ pegno: 'dente' }, {}, (st, a, d) => { certo(st, a, d); a.pv = a.stat.pv - 9; }); R.attacca(q.st, q.a, q.d); assert.equal(q.a.pv, q.a.stat.pv - 4);
  q = duo({ classe: 'fuochista', armi: ['brace'], arma: 0 }, { pegno: 'specchietto' }, (st, a, d) => { a.stat.abi = 99; a.stat.mag = 12; d.stat.pv = d.pv = 90; d.ia = 'quieto'; }); ev = R.attacca(q.st, q.a, q.d); const c = ev.find(e => e.tipo === 'colpo'), r = ev.find(e => e.tipo === 'riflesso'); assert.equal(r.danno, Math.max(1, Math.floor(c.danno / 3)));
  const bevuta = p => { const x = duo({ pegno: p, pozioni: 1 }, {}, (st, a) => { a.stat.pv = 60; a.pv = 1; }); R.bevi(x.st, x.a); return x.a.pv; }; assert.equal(bevuta(''), 11); assert.equal(bevuta('tazza'), 16);
  const exp = p => { const x = duo({ pegno: p }, {}, certo); return R.attacca(x.st, x.a, x.d).find(e => e.tipo === 'exp').exp; }; assert.equal(exp('quaderno'), Math.round(exp('') * 1.5));
});
prova('pegni: suole, mantello, fischietto e fune cambiano i passi', () => {
  const { st, a } = duo({ pegno: 'suole' }); assert.equal(R.passi(a), R.CLASSI[a.classe].mov + 1);
  const b = R.creaBattaglia(mini(['.thw.', '.....'], [{ classe: 'lupo', x: 4, y: 1 }]), 'm', [Object.assign(eroe(), { pegno: 'mantello' })]), u = b.unita[0]; Object.assign(u, { x: 0, y: 0 }); assert.equal(R.cammini(b, u, 3)['3,0'].c, 3);
  st.unita.push(Object.assign(R.copia(a), { id: 'z', x: 1, y: 0, pegno: 'fischietto' })); a.pegno = ''; R.fischia(st); assert.equal(R.passi(a), R.CLASSI[a.classe].mov + 1); a.x = 5; R.fischia(st); assert.equal(R.passi(a), R.CLASSI[a.classe].mov);
  const f = duo({ pegno: 'fune' }), n = f.a; assert.ok(R.puoScostarsi(f.st, n)); f.d.stat.pv = f.d.pv = 90; const ev = R.esegui(f.st, n, { x: 2, y: 0, bersaglio: f.d.id, arma: 0 }); assert.ok(ev.some(e => e.tipo === 'scosta')); assert.ok(R.dist(n, f.d) > 1);
});
prova('pegni dei capi: rincorsa, rintocco, piccone, borchia, coro e penna cambiano il danno', () => {
  const b = duo().p.a.danno, con = (pa, pd, extra) => duo(pa, pd, extra).p.a.danno;
  assert.equal(con({ pegno: 'sperone', da: [2, 2] }), b + 2); assert.equal(con({ pegno: 'sperone', da: [6, 2] }), b + 4); assert.equal(con({ da: [6, 2] }), b);
  const q = duo({ pegno: 'sperone' }); assert.equal(R.previsione(Object.assign(q.st), Object.assign(q.a, { da: [0, 0] }), q.d, 0, { x: 2, y: 0 }).a.danno, b + 2);
  const turno = (t, p) => con({ pegno: p }, {}, st => { st.turno = t; }); assert.deepEqual([1, 2, 3, 4, 6].map(t => turno(t, 'batacchio') - b), [0, 0, 5, 0, 5]); assert.equal(turno(3, ''), b);
  const bosco = p => { const x = duo({ pegno: p }, {}, st => { st.righe[0] = '...t...'; }).p.a; return [x.danno, x.mira]; }; assert.ok(bosco('')[1] < bosco('piccone')[1]); assert.ok(bosco('')[0] <= bosco('piccone')[0]); assert.equal(bosco('piccone')[0], b);
  const vicino = (lato, x, p, chi) => duo(chi === 'a' ? { pegno: p } : {}, chi === 'd' ? { pegno: p } : {}, (st, a, d) => { st.unita.push(Object.assign(R.copia(lato === 'noi' ? a : d), { id: 'z', x, y: x === 2 ? 1 : 0, pegno: chi === 'z' ? p : '' })); }).p.a.danno;
  assert.equal(vicino('noi', 1, 'canto', 'z'), vicino('noi', 1, '', '') + 2); assert.equal(vicino('noi', 1, 'canto', 'a'), vicino('noi', 1, '', '')); // aiuta gli altri, non chi lo porta
  assert.equal(vicino('loro', 4, 'borchia', 'd'), Math.max(1, vicino('loro', 4, '', '') - 3)); assert.equal(con({}, { pegno: 'borchia' }), b);
  const p = duo({ pegno: 'penna' }, {}, (st, a, d) => { a.stat.abi = 99; d.stat.pv = d.pv = 90; d.stat.for = 30; }), prima = R.previsione(p.st, p.d, p.a).a.danno; const ev = R.attacca(p.st, p.a, p.d); assert.ok(tipi(ev).includes('segnato'));
  assert.equal(R.previsione(p.st, p.d, p.a).a.danno, prima - 3); R.passa(p.st); assert.ok(p.d.fiacco); R.passa(p.st); assert.ok(!p.d.fiacco); // vale nel suo turno, poi passa
});
prova('pegni dei capi: rovo, tizzone, fazzoletto e sigillo agiscono durante lo scontro', () => {
  const certo = (st, a, d) => { a.stat.abi = 99; a.stat.for = 30; a.stat.vel = d.stat.vel; a.stat.pv = a.pv = 60; d.stat.abi = 0; d.stat.pv = d.pv = 200; d.ia = 'quieto'; };
  let q = duo({}, { pegno: 'rovo' }, certo), ev = R.attacca(q.st, q.a, q.d); assert.equal(q.a.pv, 57); assert.equal(ev.find(e => e.tipo === 'riflesso').cosa, 'rovo');
  q = duo({ classe: 'arciere', armi: ['arco'], arma: 0, x: 1 }, { pegno: 'rovo' }, certo); R.attacca(q.st, q.a, q.d); assert.equal(q.a.pv, 60); // da lontano non punge
  q = duo({ pegno: 'tizzone' }, {}, certo); R.attacca(q.st, q.a, q.d); const pv = q.d.pv; assert.ok(q.d.brucia); R.passa(q.st); assert.equal(q.d.pv, pv - 3); R.passa(q.st); assert.equal(q.d.pv, pv - 3);
  q = duo({ pegno: 'tizzone' }, { classe: 'fuochista', armi: ['brace'] }, certo); R.attacca(q.st, q.a, q.d); assert.ok(!q.d.brucia); // chi lavora col fuoco non si brucia
  const amico = (st, a, d) => { certo(st, a, d); st.unita.push(Object.assign(R.copia(d), { id: 'z', x: 4, y: 0, pegno: '' })); };
  q = duo({}, { pegno: 'fazzoletto' }, amico); assert.ok(q.p.a.para); assert.equal(R.totale(q.p.a), 0); assert.equal(R.totale({ danno: 9, volte: 2, primo: 4, para: true }), 9); ev = R.attacca(q.st, q.a, q.d); assert.equal(q.d.pv, 200); assert.ok(tipi(ev).includes('parato')); R.attacca(q.st, q.a, q.d); assert.ok(q.d.pv < 200); // una volta sola
  assert.ok(!duo({}, { pegno: 'fazzoletto' }).p.a.para); // da solo non funziona
  q = duo({ pegno: 'sigillo' }, {}, (st, a, d) => { certo(st, a, d); d.pv = 1; }); ev = R.attacca(q.st, q.a, q.d); assert.ok(tipi(ev).includes('ancora') && !q.a.fatto); const l = q.st.unita.find(u => u.classe === 'lupo'); Object.assign(l, { x: 2, y: 1, pv: 1 }); R.attacca(q.st, q.a, l); assert.ok(q.a.fatto);
});
prova('pegni dei capi: il gettone ferma chi arriva accanto, e i pegni vecchi proteggono dalle mosse', () => {
  const passa = p => { const { st, a, d } = duo({ x: 0, y: 1 }, { x: 3, y: 0, pegno: p }); st.unita = [a, d]; return R.raggiungibili(st, Object.assign(a, { stat: a.stat })); };
  assert.ok(passa('')['4,1']); const g = passa('gettone'); assert.ok(g['3,1']); assert.ok(!g['4,1']); // si arriva accanto, non oltre
  const { st, a } = duo({ x: 2, y: 1 }, { x: 3, y: 1, pegno: 'gettone' }); assert.ok(R.raggiungibili(st, a)['1,1']); // chi parte già accanto si può allontanare
  const colpito = (mossa, p) => { const t = capo(mossa, Array(6).fill('.......')); t.io.pegno = p; Object.assign(t.io, { x: 3, y: 2 }); t.u.avviso = { tipo: mossa, danno: 6, celle: [[3, 2]] }; R.passa(t.st); return [40 - t.io.pv, !!t.io.sepolto]; };
  assert.equal(colpito('rintocco', '')[0], 6); assert.equal(colpito('rintocco', 'campanello')[0], 0); assert.equal(colpito('spine', 'mantello')[0], 0); assert.ok(colpito('spine', '')[0]); assert.deepEqual([colpito('scavo', '')[1], colpito('scavo', 'fune')[1]], [true, false]); assert.equal(colpito('fuoco', 'tizzone')[0], 0);
});
prova('promozioni: cinque classi fanno in piccolo la mossa di un capo, e il pegno uguale non si somma', () => {
  for (const [c, p] of [['rintoccante', 'batacchio'], ['picchiere', 'gettone'], ['spaccamonti', 'piccone'], ['ariete', 'sperone'], ['roveto', 'rovo']]) { const u = { classe: c, lato: 'noi' }; assert.ok(R.sa(u, p) && !R.ha(u, p)); assert.ok(R.PEGNI[p]); }
  const b = R.copia(duo({ classe: 'ariete', armi: ['lancia'], arma: 0, da: [2, 2] }).p.a), c = duo({ classe: 'ariete', armi: ['lancia'], arma: 0, da: [2, 2], pegno: 'sperone' }).p.a, z = duo({ classe: 'ariete', armi: ['lancia'], arma: 0, da: [2, 0] }).p.a; assert.equal(b.danno, z.danno + 2); assert.equal(c.danno, b.danno);
  for (const cl in R.CLASSI) if (R.CLASSI[cl].da) assert.ok(R.TALENTI[R.CLASSI[cl].talento], cl);
});
prova('pegni: chi cade tra i nemici lo lascia, e una battaglia rigiocata non lo raddoppia', () => {
  const camp = mini(['.....', '.....'], [{ classe: 'spadaccino', x: 1, y: 0, pegno: 'suole' }, { classe: 'lupo', x: 4, y: 1 }]), st = R.creaBattaglia(camp, 'm', [eroe()]), a = st.unita.find(u => u.lato === 'noi'), d = st.unita.find(u => u.pegno); Object.assign(a, { x: 0, y: 0 }); a.stat.for = a.stat.abi = 99; R.attacca(st, a, d);
  assert.deepEqual(st.presi.map(x => [x.pegno, x.da]), [['suole', 'm:0']]); assert.ok(!R.creaBattaglia(camp, 'm', [eroe()], { avuti: { 'm:0': 1 } }).unita.some(u => u.pegno));
  for (const [k, p] of Object.entries(R.PEGNI)) assert.ok(p.nome && p.testo, k); for (const m of [...CAMP_PEGNI().matchAll(/~ pegno_(\w+)/g)]) assert.ok(R.PEGNI[m[1]], m[1]);
});
prova('dialoghi in battaglia: una volta sola, il più preciso, condizioni e turni', () => {
  const c = mini(['...', '...'], [{ classe: 'predone', nome: 'Grubbok il Gabelliere', x: 1, y: 0 }]); c.dialoghi = [{ quando: 'cade', testo: 'x' }];
  c.mappe.m.dialoghi = [{ quando: 'scontro', chi: 'Grubbok', testo: 'a' }, { quando: 'scontro', chi: 'Grubbok', con: 'a', testo: 'b' }, { quando: 'turno', turno: 2, se: '!pace', testo: 'c' }, { quando: 'turno', turno: 3, se: 'pace', testo: 'd' }];
  const st = R.creaBattaglia(c, 'm', [eroe()], { vars: { pace: 1 } }), ch = st.unita, t = ev => (R.battuta(st, c, ev) || {}).testo;
  assert.equal(t({ quando: 'scontro', chi: ch }), 'b'); assert.equal(t({ quando: 'scontro', chi: ch }), 'a'); assert.equal(t({ quando: 'scontro', chi: ch }), undefined);
  assert.equal(t({ quando: 'turno', turno: 2 }), undefined); assert.equal(t({ quando: 'turno', turno: 3 }), 'd'); assert.equal(t({ quando: 'cade', chi: ch }), 'x');
  delete st.detti; delete st.sa; assert.equal(t({ quando: 'turno', turno: 2 }), 'c'); // partite salvate prima dei dialoghi
});
prova('dialoghi della campagna: leggibili, con voci che esistono', () => {
  for (const [id, m] of [...Object.entries(CAMP.mappe), ['ovunque', CAMP]]) for (const d of m.dialoghi) {
    const { story, errors } = E.parse('=== d\n' + d.testo), l = story.scenes.d.items; assert.deepEqual(errors.filter(e => !/finale|FINE/i.test(e.msg)), [], id); assert.equal(l.length, d.testo.split('\n').length, id + ': ' + d.testo);
    for (const i of l) { assert.ok(i.speaker, id + ': ' + i.text); assert.ok(i.text.length <= 150, i.text); assert.ok([...CAMP.eroi, ...Object.values(CAMP.mappe).flatMap(x => [...x.nemici, ...(x.scorta || [])])].some(u => u.nome && R.chiamato(Object.assign({ eroe: u.id }, u), i.speaker)), i.speaker); }
  }
});
prova('doppio attacco da 4 di velocità, il peso rallenta', () => {
  const st = R.creaBattaglia(mini(['...', '...'], [{ classe: 'spadaccino', x: 1, y: 0 }]), 'm', [eroe()]), [a, d] = st.unita;
  a.stat.vel = d.stat.vel + 3; assert.equal(R.previsione(st, a, d).a.volte, 1);
  a.stat.vel++; assert.equal(R.previsione(st, a, d).a.volte, 2);
  a.armi = ['spadone']; assert.equal(R.previsione(st, a, d).a.volte, 1);
});
prova('l’arco non risponde da vicino; il giavellotto risponde da lontano', () => {
  const st = R.creaBattaglia(mini(['....', '....'], [{ classe: 'arciere', x: 1, y: 0 }]), 'm', [eroe()]), [a, d] = st.unita;
  assert.equal(R.previsione(st, a, d).d, null);
  d.x = 2; a.armi = ['giavellotto']; assert.ok(R.previsione(st, a, d).d);
});
prova('movimento: costi, muri, nemici bloccano, compagni si attraversano', () => {
  const st = R.creaBattaglia(mini(['.#...', '..t..', '.....'], [{ classe: 'predone', x: 2, y: 2 }]), 'm', [eroe(), eroe({ id: 'b', capo: false })]);
  const r = R.raggiungibili(st, st.unita[0]);
  assert.ok(!r['1,0']); assert.ok(!r['2,2']); assert.equal(r['0,1'].libera, false); assert.equal(r['1,1'].c, 2); assert.equal(r['2,1'].c, 4);
});
prova('stesso seme, stesso risultato (serve alla clessidra)', () => {
  const st = R.creaBattaglia(mini(['...', '...'], [{ classe: 'predone', x: 1, y: 0 }]), 'm', [eroe()], { seme: 9 }), b = R.copia(st);
  assert.deepEqual(R.attacca(st, st.unita[0], st.unita[1]), R.attacca(b, b.unita[0], b.unita[1])); assert.deepEqual(st, b);
});
prova('obiettivi: resisti, raggiungi, capo squadra caduto', () => {
  let st = R.creaBattaglia(mini(['.....', '.....'], [{ classe: 'predone', x: 4, y: 0 }], { tipo: 'resisti', turni: 1 }), 'm', [eroe()]);
  R.passa(st); assert.equal(st.esito, null); R.passa(st); assert.equal(st.esito, 'vittoria');
  st = R.creaBattaglia(mini(['.....', '.....'], [{ classe: 'predone', x: 4, y: 0 }], { tipo: 'raggiungi', x: 2, y: 0 }), 'm', [eroe()]);
  R.esegui(st, st.unita[0], { x: 2, y: 0 }); assert.equal(st.esito, 'vittoria');
  st = R.creaBattaglia(mini(['...', '...'], [{ classe: 'predone', x: 1, y: 0 }]), 'm', [eroe(), eroe({ id: 'b', capo: false })]);
  st.unita[0].pv = 1; st.unita[0].stat.vel = -40; st.unita[0].stat.abi = -40; R.attacca(st, st.unita[2], st.unita[0]);
  assert.equal(st.esito, 'sconfitta'); assert.deepEqual(st.caduti, ['a']);
});
prova('parlare porta un nemico dalla nostra parte', () => {
  const st = R.creaBattaglia(CAMP, 'granaio', [R.creaEroe(CAMP.eroi[0])]), d = st.unita[0], z = st.unita.find(u => u.eroe === 'drusk');
  assert.ok(!R.convincibile(st, d, z)); d.x = z.x; d.y = z.y + 1; assert.ok(R.convincibile(st, d, z));
  R.parla(st, d, z); assert.equal(z.lato, 'noi'); assert.equal(st.vars.drusk_con_noi, 1);
});
prova('100 punti esperienza = un livello, con almeno una crescita', () => {
  const st = R.creaBattaglia(mini(['...', '...'], [{ classe: 'predone', x: 1, y: 0 }]), 'm', [eroe()]), [a, d] = st.unita;
  a.exp = 95; d.pv = 1; a.stat.abi = 60; const ev = R.attacca(st, a, d).find(e => e.tipo === 'exp');
  assert.equal(a.liv, 2); assert.ok(Object.keys(ev.su).length);
});
prova('campagna: dati validi, storia senza errori, finali tutti raggiungibili', () => {
  assert.deepEqual(R.verifica(CAMP), []);
  const { story, errors } = E.parse(CAMP.storia); assert.deepEqual(errors, []);
  const inc = [...CAMP.citta.gente, ...Object.values(CAMP.citta.campi).flatMap(k => k.gente)].filter(n => n.scena).map(n => n.scena); for (const id of inc) assert.ok(story.scenes[id], 'incontro senza scena: ' + id);
  story.scenes[story.order[0]].items.unshift(...inc.map(t => ({ type: 'goto', cond: {}, target: t }))); // si aprono parlando con qualcuno
  for (const n of CAMP.citta.gente) if (n.scena) assert.match(n.se, /(^| )(a_casa|citta_difesa)( |$)/, 'si unirebbe già nel capitolo 1: ' + n.scena);
  for (const v of Object.values(CAMP.traslochi)) assert.ok(story.scenes[v]); assert.ok(story.scenes[CAMP.prosegue]);
  assert.deepEqual(E.analyze(story), { unreachable: [], unreachableEndings: [] });
  for (const id in CAMP.mappe) assert.ok(story.scenes[id], 'manca la scena ' + id);
  assert.equal(story.endings.length, 6);
});
prova('aspetti: ogni personaggio e classe produce un codice della Forgia', () => {
  for (const e of CAMP.eroi) S.decode(A.codice(e, S, R));
  for (const c in R.CLASSI) S.decode(A.codice({ classe: c, lato: 'loro', id: 'n1' }, S, R));
});

prova('promozioni: due strade per classe, valori e doni applicati, una volta sola', () => {
  for (const c of Object.keys(R.CLASSI).filter(k => !R.CLASSI[k].da && !['lupo', 'spettro'].includes(k))) assert.equal(R.promozioni(c).length, 2, c);
  const u = eroe({ stat: R.statDi('campanara', 1) }), v = u.stat.vel; assert.ok(!R.promuovi(u, 'bronzo')); u.liv = R.COSTANTI.promozione; assert.ok(!R.promuovi(u, 'falco'));
  assert.ok(R.promuovi(u, 'bronzo')); assert.equal(u.stat.vel, v + 1); assert.ok(u.armi.includes('rintocco')); assert.ok(!R.puoPromuovere(u));
});
prova('talenti: occhio lungo, passo sicuro, scudo vivo, contro la Bruma', () => {
  const st = R.creaBattaglia(mini(['.t.....', '.......'], [{ classe: 'lupo', x: 3, y: 0 }]), 'm', [eroe({ classe: 'falco', armi: ['arco'] }), eroe({ id: 'b', capo: false })]), [a, b, d] = st.unita;
  assert.ok(R.minaccia(st, a, true).has('3,0')); a.classe = 'arciere'; assert.ok(!R.minaccia(st, a, true).has('3,0'));
  a.classe = 'errante'; assert.equal(R.raggiungibili(st, a)['1,0'].c, 1);
  a.classe = 'campanara'; a.armi = ['lama']; a.x = 2; d.stat.for = 30; const prima = R.previsione(st, d, a).a.danno; b.x = 2; b.y = 1; b.classe = 'bastione'; assert.equal(R.previsione(st, d, a).a.danno, prima - 2);
  const n = R.previsione(st, a, d).a; a.classe = 'lanternaio'; assert.ok(R.previsione(st, a, d).a.eff && !n.eff);
});
prova('legami: punti a fine turno, bonus entro due caselle', () => {
  const st = R.creaBattaglia(mini(['.....', '.....'], [{ classe: 'predone', x: 1, y: 0 }]), 'm', [eroe(), eroe({ id: 'b', capo: false })]), [a, b, d] = st.unita;
  const m = R.previsione(st, d, a).a.mira; st.gradi = { a_b: 3 }; assert.equal(R.previsione(st, d, a).a.mira, Math.max(0, m - 15)); assert.equal(R.previsione(st, a, d).a.legame, 3);
  R.passa(st); assert.deepEqual(st.punti, { a_b: 1 });
});
prova('segheria: ogni scelta porta nemici diversi, e chi parla per primo è in campo', () => {
  const noi = CAMP.eroi.slice(0, 4).map(R.creaEroe), visti = new Set();
  for (const v of ['taglio', 'difesa_bosco', 'domanda']) { const st = R.creaBattaglia(CAMP, 'segheria', noi, { vars: { [v]: 1 } }), l = st.unita.filter(u => u.lato === 'loro'); assert.ok(l.length >= 4, v); visti.add(l.map(u => u.nome).join()); const d = R.battuta(st, CAMP, { quando: 'inizio' }); assert.ok(d && st.unita.some(u => R.chiamato(u, d.testo.split(':')[0])), v); }
  assert.equal(visti.size, 3);
});
prova('soste: ogni scena esiste, e ognuno ha qualcosa da dire', () => {
  const { story } = E.parse(CAMP.storia); for (const [id, c] of Object.entries(CAMP.citta.campi)) { assert.ok(/^citta/.test(id) && story.scenes[id], id); for (const n of c.gente) { assert.ok(n.id ? CAMP.eroi.some(e => e.id === n.id) : n.nome); assert.ok(n.scena || n.dice[0][0] === ''); } }
});
prova('sciame: la campana ferisce anche gli amici fatti di Bruma', () => {
  const st = R.creaBattaglia(mini(['C......', '.......'], [{ classe: 'lupo', x: 2, y: 0 }]), 'm', [eroe(), R.creaEroe(CAMP.eroi.find(e => e.id === 'ommu'))]), t = st.unita[1], pv = t.pv;
  R.suona(st, st.unita[0]); assert.equal(t.pv, pv - 9);
});
prova('chi si unisce tardi raggiunge il livello chiesto', () => { const u = R.cresciuto(R.creaEroe(CAMP.eroi.find(e => e.id === 'tibbolt')), 9, 3); assert.equal(u.liv, 9); assert.ok(u.stat.pv > 28); });
prova('mappe con più versioni: in ognuna ci sono nemici, un capo se serve, e nessuno sopra un altro', () => {
  for (const [id, casi] of Object.entries({ processo: ['luce_difesa', 'luce_lasciata'], miniera: ['guerra', 'tregua'], cortile: ['guerra', 'tregua'], minatori: ['minatori_avvisati', 'minatori_svegli'], piazza: ['bruma_in_citta', 'bruma_al_ponte'] })) for (const v of casi) {
    const st = R.creaBattaglia(CAMP, id, CAMP.eroi.slice(0, 5).map(R.creaEroe), { vars: { [v]: 1, allarme_torre: 1 } }), l = st.unita.filter(u => u.lato === 'loro'); assert.ok(l.length >= 5, id + v); assert.equal(new Set(st.unita.map(u => u.x + ',' + u.y)).size, st.unita.length, id + v);
    if (st.obiettivo.tipo === 'capo') assert.ok(l.some(u => u.capo)); const d = R.battuta(st, CAMP, { quando: 'inizio' }); assert.ok(d, id + v);
  }
});
prova('campana senza batacchio: bussare ferma la Bruma nemica, cura quella amica e non conta come suonare', () => {
  const c = mini(['C......', '.......'], [{ classe: 'lupo', x: 2, y: 0 }, { classe: 'spadaccino', x: 3, y: 1 }]); c.mappe.m.muta = true;
  const st = R.creaBattaglia(c, 'm', [eroe(), R.creaEroe(CAMP.eroi.find(e => e.id === 'ommu'))]), [u, t, l, s] = st.unita; t.pv -= 5; const pv = l.pv;
  const ev = R.suona(st, u); assert.equal(t.pv, t.stat.pv); assert.equal(l.pv, pv); assert.equal(st.vars.suonate, 0); assert.equal(st.vars.bussate, 1); assert.equal(ev.filter(e => e.tipo === 'ascolta').length, 1);
  assert.deepEqual(R.decidi(st, l), { x: 2, y: 0 }); assert.ok(R.decidi(st, s).bersaglio || R.decidi(st, s).x !== 3); st.turno++; assert.ok(R.decidi(st, l).bersaglio);
});
prova('campana nemica: suona ogni tre turni, ferisce solo la Bruma con noi e non la abbatte', () => {
  const c = mini(['.......', '.......'], [{ classe: 'lupo', x: 6, y: 0 }]); c.mappe.m.suonaOgni = 3;
  const st = R.creaBattaglia(c, 'm', [eroe(), R.creaEroe(CAMP.eroi.find(e => e.id === 'ommu'))]), [u, t, l] = st.unita, giro = () => { R.passa(st); return R.passa(st); };
  assert.equal(R.toccaTra(st), 0); assert.ok(!giro().some(e => e.tipo === 'tocco')); assert.equal(R.toccaTra(st), 2); giro(); assert.equal(R.toccaTra(st), 1); const pv = [u.pv, t.pv, l.pv];
  assert.ok(giro().some(e => e.tipo === 'tocco')); assert.equal(st.turno, 4); assert.deepEqual([u.pv, t.pv, l.pv], [pv[0], pv[1] - 9, pv[2]]); assert.equal(st.vars.tocchi, 1); assert.equal(st.vars.suonate, 0);
  t.pv = 3; giro(); giro(); giro(); assert.equal(t.pv, 1);
});
prova('tempo: chi non vince entro il turno stabilito perde, e chi è a piedi si conta a parte', () => {
  const c = mini(['......', '......'], [{ classe: 'lupo', x: 5, y: 1, ia: 'fermo' }]); c.mappe.m.entro = 2;
  let st = R.creaBattaglia(c, 'm', [eroe()]); R.passa(st); R.passa(st); assert.equal(st.turno, 2); assert.equal(st.esito, null); R.passa(st); R.passa(st); assert.equal(st.esito, 'sconfitta'); assert.ok(st.scaduto);
  delete c.mappe.m.entro; Object.assign(c.mappe.m, { obiettivo: { tipo: 'scorta', x: 4, y: 0 }, scortati: { id: 'vecchi', testo: 'Fai passare i vecchi' }, scorta: [{ nome: 'Uno', x: 3, y: 0, liv: 5 }] });
  st = R.creaBattaglia(c, 'm', [eroe()], { vars: { carri_salvi: 3 } }); R.passa(st); assert.equal(st.vars.vecchi_salvi, 1); assert.equal(st.vars.carri_salvi, undefined);
});
prova('la campana che suona per noi spegne la Bruma nemica; chi non combatte si sposta, se nessuno lo tocca', () => {
  const c = mini(['......', '......'], [{ classe: 'lupo', x: 5, y: 1, ia: 'quieto', conta: 'spenti' }, { classe: 'predone', x: 4, y: 1, ia: 'fermo' }]); Object.assign(c.mappe.m, { suonaOgni: 2, nostra: true });
  let st = R.creaBattaglia(c, 'm', [eroe()], { vars: { spente: 4 } }); const lupo = st.unita.find(u => u.classe === 'lupo'), uomo = st.unita.find(u => u.classe === 'predone'), pv = uomo.pv; lupo.pv = 1;
  assert.equal(R.minaccia(st, lupo).size, 0); assert.deepEqual(R.decidi(st, lupo), { x: 5, y: 1 }); for (let i = 0; i < 3; i++) R.passa(st); const ev = R.passa(st);
  assert.ok(ev.some(e => e.tipo === 'spento' && e.cade)); assert.equal(st.vars.spente, 5); assert.equal(st.vars.spenti, 1); assert.equal(uomo.pv, pv); assert.equal(st.vars.tocchi, undefined);
  delete c.mappe.m.nostra; delete c.mappe.m.suonaOgni; c.mappe.m.aprono = 2; const apre = tocca => { st = R.creaBattaglia(c, 'm', [eroe()]); if (tocca) st.unita.find(u => u.classe === 'lupo').pv--; R.passa(st); R.passa(st); return !st.unita.some(u => u.classe === 'lupo'); };
  assert.equal(apre(false), true); assert.equal(apre(true), false);
  c.mappe.m.nemici[0].se = '!via'; assert.equal(R.creaBattaglia(c, 'm', [eroe()], { vars: { via: 1 } }).unita.some(u => u.classe === 'lupo'), false);
});
prova('scorta: i carri camminano da soli, contano salvi e persi, non cadono come compagni', () => {
  const c = mini(['......', '......'], [{ classe: 'lupo', x: 5, y: 1, ia: 'fermo' }]); Object.assign(c.mappe.m, { obiettivo: { tipo: 'scorta', x: 4, y: 0 }, scorta: [{ nome: 'Uno', x: 1, y: 0, liv: 5 }, { nome: 'Due', x: 1, y: 1, liv: 5 }] });
  assert.deepEqual(R.verifica(CAMP), []); const st = R.creaBattaglia(c, 'm', [eroe()], { vars: { carri_persi: 2 } }), carri = () => st.unita.filter(u => u.guida);
  assert.equal(carri().length, 2); assert.ok(carri().every(u => u.fatto)); let ev = R.passa(st); assert.equal(ev.filter(e => e.tipo === 'carro').length, 2); assert.ok(carri().every(u => u.fatto)); R.passa(st);
  const due = carri().find(u => u.nome === 'Due'); due.pv = 1; const lupo = st.unita.find(u => u.lato === 'loro'); lupo.stat.abi = 90; lupo.x = due.x; lupo.y = due.y ? 0 : 1; if (R.unitaIn(st, lupo.x, lupo.y) !== lupo) lupo.x++; R.attacca(st, lupo, due);
  assert.equal(st.vars.carri_persi, 3); assert.deepEqual(st.caduti, []); assert.equal(st.esito, null); lupo.x = 5; lupo.y = 1;
  for (let i = 0; i < 6 && !st.esito; i++) R.passa(st); assert.equal(st.esito, 'vittoria'); assert.equal(st.vars.carri_salvi, 1); assert.equal(st.vars.carri_persi, 3);
  const p = R.creaBattaglia(c, 'm', [eroe()]); for (const u of p.unita.filter(u => u.guida)) { u.pv = 1; const l = p.unita.find(o => o.lato === 'loro'); l.stat.abi = 90; l.x = u.x + 1; l.y = u.y; R.attacca(p, l, u); } assert.equal(p.esito, 'sconfitta');
});
prova('nemici che la storia conta: solo se cadono', () => {
  const c = mini(['...', '...'], [{ classe: 'predone', x: 1, y: 0, conta: 'vicini_feriti' }, { classe: 'predone', x: 2, y: 1 }]), st = R.creaBattaglia(c, 'm', [eroe({ stat: Object.assign(R.statDi('campanara', 20), { abi: 90 }) })]), [a, v] = st.unita;
  assert.ok(!st.vars.vicini_feriti); v.pv = 1; R.attacca(st, a, v); assert.equal(st.vars.vicini_feriti, 1); assert.equal(R.creaBattaglia(c, 'm', [eroe()]).vars.vicini_feriti, undefined);
});
prova('partite con i nomi vecchi: compagni, ricordi e legami passano ai nomi nuovi', () => {
  const A = require('../aspetti.js'), n = A.rinomina({ stato: { scene: 'tanti_arriva', vars: { legame_bruno_dalia: 2, tanti_con_noi: 1, rovi_in_citta: 1 } }, eroi: { bruno: { id: 'bruno', nome: 'Bruno', sprite: '@bruno' } }, persi: ['orso'], legami: { bruno_dalia: { punti: 7 }, orso_tea: { punti: 3 } }, battaglia: { mappa: 'granaio', unita: [{ nome: 'Capomastro Vanni' }] } });
  assert.deepEqual(n.eroi, { haldrek: { id: 'haldrek', nome: 'Haldrek', sprite: '@haldrek' } }); assert.deepEqual(n.persi, ['ulmgar']); assert.equal(n.battaglia.mappa, 'granaio'); assert.equal(n.battaglia.unita[0].nome, 'Capomastro Bodrik');
  assert.deepEqual(n.stato, { scene: 'ommu_arriva', vars: { ommu_con_noi: 1, rovi_in_citta: 1, legame_haldrek_maerin: 2 } }); assert.deepEqual(Object.keys(n.legami).sort(), ['haldrek_maerin', 'sirrel_ulmgar']);
  for (const e of CAMP.eroi) assert.ok(A.SPECIALI[e.sprite.slice(1)], e.id); assert.deepEqual(A.SPECIALI.bruno, A.SPECIALI.haldrek);
});
prova('nemici legati alla storia: compaiono solo se la storia li ricorda', () => {
  const chi = v => R.creaBattaglia(CAMP, 'assedio', [eroe()], { vars: v }).unita.filter(u => u.lato === 'loro' && u.eroe).map(u => u.eroe).join();
  assert.equal(chi({ villaggio_salvo: 1 }), 'kessrin'); assert.equal(chi({ campana_presa: 1 }), 'drusk'); assert.equal(chi({ campana_presa: 1, drusk_con_noi: 1 }), '');
});
prova('pattuglie: 300 mappe a caso, tutte valide e collegate', () => {
  for (let s = 0; s < 300; s++) { const sq = CAMP.eroi.map(R.creaEroe), m = R.pattuglia(sq, s * 77), c = { eroi: CAMP.eroi, mappe: { m } }; assert.deepEqual(R.verifica(c), []); const st = R.creaBattaglia(c, 'm', sq, { mappa: m }), r = R.cammini(st, st.unita[0], 999, true); st.unita.forEach(u => assert.ok(r[u.x + ',' + u.y])); }
});
prova('allenamento: un livello, senza superare chi è più avanti', () => {
  const a = eroe(), b = eroe({ liv: 5 }); assert.ok(R.puoAllenare(a, [a, b])); R.allena(a, 3); assert.equal(a.liv, 2); a.liv = 4; assert.ok(!R.puoAllenare(a, [a, b]));
});
prova('dialoghi dei legami: tre per coppia, parlano solo i due', () => {
  for (const l of CAMP.legami) { assert.equal(l.testi.length, 3); const nomi = [l.a, l.b].map(i => CAMP.eroi.find(e => e.id === i).nome); for (const t of l.testi) for (const r of t.split('\n')) assert.ok(nomi.includes(r.split(':')[0].replace(/ \(.+\)$/, '')), r); }
});

prova('la squadra: armi meno potenti e un decimo di vita in meno dei nemici', () => {
  const w = R.ARMI.lancia; assert.equal(R.potenza({ lato: 'loro' }, w), w.pot); assert.ok(R.potenza({ lato: 'noi' }, R.ARMI.lanciavecchia) < w.pot); assert.ok(R.potenza({ lato: 'noi' }, R.ARMI.brace) >= 1);
  const e = CAMP.eroi[0]; assert.equal(R.creaEroe(e).stat.pv, Math.round(e.stat.pv * .9));
});
prova('armi: si parte con le più deboli, e ogni grado in vendita rende più del precedente', () => {
  const noi = a => R.potenza({ lato: 'noi' }, R.ARMI[a]), si = () => true, no = () => false;
  for (const [tipo, l] of Object.entries(R.GRADI)) { if (tipo === 'cura') continue; for (let i = 1; i < 4; i++) assert.ok(noi(l[i]) > noi(l[i - 1]), l[i]); }
  for (const e of CAMP.eroi.filter(e => e.liv < 5)) for (const a of e.armi) assert.ok(['cura'].includes(R.ARMI[a].tipo) || a === 'giavellotto' || R.GRADI[R.ARMI[a].tipo][0] === a, e.id + ' parte con ' + a);
  assert.ok(!R.inVendita('spadavecchia', true, si)); assert.ok(R.inVendita('lama', false, no)); assert.ok(!R.inVendita('acciaio', false, si)); assert.ok(!R.inVendita('argento', true, no)); assert.ok(R.inVendita('argento', true, si));
  const u = { armi: ['arcovecchio', 'arcolungo'] }; R.rifornisci(u, 2); assert.deepEqual(u.armi, ['arcocorno', 'arcolungo']);
});
prova('capitoli: ogni partenza esiste, con ricordi di compagni veri', () => {
  const { story } = E.parse(CAMP.storia); assert.equal(CAMP.capitoli.length, 21);
  for (const k of CAMP.capitoli) { assert.ok(story.scenes[k.scena], k.scena); assert.ok(k.liv >= 1); for (const v of Object.keys(k.vars)) if (/_con_noi$/.test(v) && v !== 'luce_con_noi') assert.ok(CAMP.eroi.some(e => e.cond === v), v); }
});
prova('finali: sei, tutti compiuti, e ognuno appartiene a una strada', () => {
  const { story } = E.parse(CAMP.storia), t = story.endings.map(e => e.title).sort(); assert.equal(t.length, 6);
  assert.deepEqual(Object.keys(CAMP.compiuti).sort(), t); assert.deepEqual(CAMP.strade.flatMap(s => s.finali).sort(), t); assert.deepEqual(Object.keys(CAMP.continua), []);
});
// ---------- copri, orme, ferite, cose da tenere ----------
const pianura = (nemici, piu) => ({ eroi: CAMP.eroi, legami: [], mappe: { m: Object.assign({ nome: 'm', righe: Array(8).fill('........'), partenze: [[3, 5], [4, 5], [0, 7]], obiettivo: { tipo: 'tutti' }, nemici }, piu) } });
const coppia2 = () => ['maerin', 'haldrek'].map(i => R.creaEroe(CAMP.eroi.find(e => e.id === i)));
prova('copri: il colpo lo prende chi si è messo davanti, lo scudo ne regge due', () => {
  const st = R.creaBattaglia(pianura([{ classe: 'spadaccino', x: 3, y: 4 }, { classe: 'spadaccino', x: 2, y: 5 }, { classe: 'spadaccino', x: 3, y: 6 }]), 'm', coppia2(), { seme: 3 }), m = R.trova(st, 'maerin'), h = R.trova(st, 'haldrek'), pv = m.pv;
  R.copri(st, h, m); assert.ok(h.fatto); assert.equal(R.copertoDa(st, m), h); assert.equal(R.previsione(st, R.trova(st, 'n0'), m).copre, 'haldrek'); st.fase = 'loro';
  h.pv = h.stat.pv = 99; for (const i of ['n0', 'n1']) { const n = R.trova(st, i); n.pv = n.stat.pv = 99; assert.ok(R.attacca(st, n, m, 0).some(e => e.tipo === 'davanti')); } assert.equal(m.pv, pv);
  assert.equal(R.copertoDa(st, m), null); assert.equal(R.previsione(st, R.trova(st, 'n2'), m).copre, null);
  R.copri(st, h, m); h.x = 7; assert.equal(R.copertoDa(st, m), null); h.x = 4; assert.equal(R.copertoDa(st, m), h); R.passa(st); assert.equal(st.fase, 'noi'); assert.equal(R.copertoDa(st, m), null);
});
prova('orme: si vedono un turno prima, e chi sta sopra ritarda l\'arrivo una volta sola', () => {
  const crea = () => R.creaBattaglia(pianura([{ classe: 'lupo', x: 0, y: 0, ia: 'fermo' }, { classe: 'lupo', x: 7, y: 0, ia: 'fermo' }, { classe: 'spettro', x: 5, y: 2, turno: 2 }]), 'm', coppia2(), { seme: 3 });
  let st = crea(); assert.deepEqual(R.orme(st).map(o => o.id), ['n2']); R.passa(st); assert.ok(R.trova(st, 'n2'));
  st = crea(); Object.assign(R.trova(st, 'haldrek'), { x: 5, y: 2 }); assert.ok(R.passa(st).some(e => e.tipo === 'tappato')); assert.ok(!R.trova(st, 'n2')); R.passa(st); R.passa(st); const n = R.trova(st, 'n2'); assert.ok(n && R.dist(n, { x: 5, y: 2 }) >= 1);
});
prova('ferite ed esperienza: chi cade torna fasciato, chi ha aiutato impara', () => {
  const sq = coppia2(); sq[1].fasciato = 1; const st = R.creaBattaglia(pianura([{ classe: 'spettro', x: 3, y: 4 }, { classe: 'lupo', x: 0, y: 0 }]), 'm', sq, { seme: 3 }), m = R.trova(st, 'maerin'), h = R.trova(st, 'haldrek'), n = R.trova(st, 'n0');
  assert.equal(h.pv, Math.ceil(h.stat.pv * R.FERITO)); n.feritoDa = { haldrek: 1 }; n.pv = 1; n.stat.vel = n.stat.fort = 0; m.stat.abi = 90; const ev = R.attacca(st, m, n, 0).filter(e => e.tipo === 'exp'); assert.deepEqual(ev.map(e => e.id), ['maerin', 'haldrek']); assert.ok(ev[0].exp > ev[1].exp);
  h.pv = 1; h.stat.vel = h.stat.fort = h.stat.dif = 0; const l = R.trova(st, 'n1'); l.stat.abi = 90; l.stat.for = 60; l.x = 5; l.y = 5; R.attacca(st, l, h, 0); assert.equal(st.aterra[0].id, 'haldrek');
});
prova('chi non si muove si sveglia se lo si colpisce da lontano', () => {
  const st = R.creaBattaglia(pianura([{ classe: 'corazziere', arma: 'lancia', x: 4, y: 3, ia: 'fermo' }]), 'm', coppia2(), { seme: 3 }), h = R.trova(st, 'haldrek'), n = R.trova(st, 'n0'); h.armi = ['giavellotto']; h.stat.abi = 90; h.stat.for = 20; n.pv = n.stat.pv = 99; R.attacca(st, h, n, 0); assert.equal(n.ia, 'guardia');
});
prova('cose da tenere: un nemico sopra e sono perse, tutte perse è sconfitta', () => {
  const st = R.creaBattaglia(pianura([{ classe: 'lupo', x: 1, y: 1 }, { classe: 'lupo', x: 6, y: 1 }], { obiettivo: { tipo: 'resisti', turni: 5 }, tieni: [{ x: 1, y: 1, nome: 'Carro' }, { x: 6, y: 2, nome: 'Fuoco' }] }), 'm', coppia2(), { seme: 3 });
  R.passa(st); assert.ok(R.passa(st).some(e => e.tipo === 'persa' && e.cosa === 'Carro')); assert.equal(st.esito, null); assert.equal(R.tenute(st).length, 1); R.trova(st, 'n1').y = 2; R.passa(st); R.passa(st); assert.equal(st.esito, 'sconfitta'); assert.equal(st.vars.tieni_perse, 2);
});
prova('bussare per scelta: la prima volta ascolta, alla terza se ne va, e le suonate non cambiano', () => {
  const c = pianura([{ classe: 'lupo', x: 4, y: 3 }, { classe: 'spadaccino', x: 0, y: 0 }], { righe: ['........', '........', '........', '........', '........', '...C....', '........', '........'] }); c.bussare = 'sa';
  assert.ok(!R.creaBattaglia(c, 'm', coppia2(), { seme: 3 }).sceglie); const st = R.creaBattaglia(c, 'm', coppia2(), { seme: 3, vars: { sa: 1 } }), m = R.trova(st, 'maerin');
  assert.ok(R.suona(st, m, true).some(e => e.tipo === 'ascolta')); st.turno = 3; assert.ok(!R.suona(st, m, true).some(e => e.tipo === 'andato')); st.turno = 5; assert.ok(R.suona(st, m, true).some(e => e.tipo === 'andato')); assert.ok(!R.trova(st, 'n0')); assert.equal(st.vars.suonate, 0); assert.equal(st.vars.bussate, 3);
});
prova('le cose da tenere: i nostri ci passano ma non ci si fermano', () => {
  const st = R.creaBattaglia(pianura([{ classe: 'lupo', x: 0, y: 0 }], { obiettivo: { tipo: 'resisti', turni: 5 }, tieni: [{ x: 3, y: 5, nome: 'Carro' }] }), 'm', coppia2(), { seme: 3 }), u = st.unita.find(o => o.lato === 'noi'); Object.assign(u, { x: 3, y: 6 });
  const r = R.raggiungibili(st, u); assert.equal(r['3,5'].libera, false); assert.ok(r['3,4']); st.tieni[0].persa = 1; assert.ok(R.raggiungibili(st, u)['3,5'].libera);
});
prova('battute per chi c\'è: la riga di un compagno vince, e tace se non è in campo', () => {
  const c = pianura([{ classe: 'lupo', x: 1, y: 1 }], { dialoghi: [{ quando: 'inizio', testo: 'a' }, { quando: 'inizio', qui: 'haldrek', testo: 'b' }] });
  assert.equal(R.battuta(R.creaBattaglia(c, 'm', coppia2()), c, { quando: 'inizio' }).testo, 'b'); assert.equal(R.battuta(R.creaBattaglia(c, 'm', coppia2().slice(0, 1)), c, { quando: 'inizio' }).testo, 'a');
});
prova('cene e varianti dei legami: compagni veri, testi interi', () => {
  const id = CAMP.eroi.map(e => e.id); for (const x of CAMP.cene || []) { assert.ok(id.includes(x.a) && id.includes(x.b), x.a + x.b); assert.ok(x.testo.trim()); assert.ok(CAMP.legami.some(l => R.chiave(l.a, l.b) === R.chiave(x.a, x.b)), 'cena senza legame: ' + x.a + ' ' + x.b); }
  for (const l of CAMP.legami) for (const v of l.varianti || []) assert.equal(v.testi.length, 3);
});
prova('espressioni: solo quelle che i ritratti sanno fare', () => {
  const buone = ['grave', 'ira', 'sorriso', 'dolore', 'stupore'], testi = [CAMP.storia, ...CAMP.legami.flatMap(l => [...l.testi, ...(l.varianti || []).flatMap(v => v.testi)]), ...(CAMP.cene || []).map(c => c.testo), ...Object.values(CAMP.mappe).flatMap(m => (m.dialoghi || []).map(d => d.testo))].filter(Boolean);
  for (const t of testi) for (const m of t.matchAll(/^[A-ZÀ-Ú][^:\n(]{1,24} \(([^)\n]+)\): /gm)) assert.ok(buone.includes(m[1]), m[0]);
});
console.log(n + ' prove superate');
