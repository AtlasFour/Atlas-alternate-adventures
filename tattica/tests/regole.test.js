// node tattica/tests/regole.test.js        (con --bilancio stampa le percentuali di vittoria)
const assert = require('assert');
const R = require('../regole.js'), E = require('../../engine.js'), CAMP = require('../campagna.js'), S = require('../sprite-forge.js'), A = require('../aspetti.js');
let n = 0; const prova = (nome, f) => { f(); n++; console.log('ok  ' + nome); };
const mini = (righe, nemici, ob) => ({ eroi: [], mappe: { m: { nome: 'm', righe, partenze: [[0, 0], [0, 1]], nemici, obiettivo: ob || { tipo: 'tutti' } } } });
const eroe = (o) => R.creaEroe(Object.assign({ id: 'a', nome: 'A', classe: 'campanara', armi: ['lama'], capo: true }, o));

prova('triangolo: spada > ascia > lancia > spada', () => {
  for (const [a, b] of [['lama', 'scure'], ['scure', 'lancia'], ['lancia', 'lama']]) {
    const st = R.creaBattaglia(mini(['...', '...'], [{ classe: 'corazziere', x: 1, y: 0 }]), 'm', [eroe({ armi: [a] })]);
    st.unita[1].armi = [b]; const p = R.previsione(st, st.unita[0], st.unita[1]);
    assert.equal(p.a.tri, 1); assert.equal(p.d.tri, -1);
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
  const st = R.creaBattaglia(CAMP, 'granaio', [R.creaEroe(CAMP.eroi[0])]), d = st.unita[0], z = st.unita.find(u => u.eroe === 'zeno');
  assert.ok(!R.convincibile(st, d, z)); d.x = z.x; d.y = z.y + 1; assert.ok(R.convincibile(st, d, z));
  R.parla(st, d, z); assert.equal(z.lato, 'noi'); assert.equal(st.vars.zeno_con_noi, 1);
});
prova('100 punti esperienza = un livello, con almeno una crescita', () => {
  const st = R.creaBattaglia(mini(['...', '...'], [{ classe: 'predone', x: 1, y: 0 }]), 'm', [eroe()]), [a, d] = st.unita;
  a.exp = 95; d.pv = 1; a.stat.abi = 60; const ev = R.attacca(st, a, d).find(e => e.tipo === 'exp');
  assert.equal(a.liv, 2); assert.ok(Object.keys(ev.su).length);
});
prova('campagna: dati validi, storia senza errori, finali tutti raggiungibili', () => {
  assert.deepEqual(R.verifica(CAMP), []);
  const { story, errors } = E.parse(CAMP.storia); assert.deepEqual(errors, []);
  assert.deepEqual(E.analyze(story), { unreachable: [], unreachableEndings: [] });
  for (const id in CAMP.mappe) assert.ok(story.scenes[id], 'manca la scena ' + id);
  assert.equal(story.endings.length, 4);
});
prova('aspetti: ogni personaggio e classe produce un codice della Forgia', () => {
  for (const e of CAMP.eroi) S.decode(A.codice(e, S, R));
  for (const c in R.CLASSI) S.decode(A.codice({ classe: c, lato: 'loro', id: 'n1' }, S, R));
});

// Il computer gioca da solo tutti i percorsi: nessun blocco, e le battaglie devono essere vincibili.
function simula(id, squadra, seme) {
  const st = R.creaBattaglia(CAMP, id, squadra, { seme });
  for (let g = 0; g < 80 && !st.esito; g++) {
    for (const uid of st.unita.filter(u => u.lato === st.fase).map(u => u.id)) {
      const u = R.trova(st, uid); if (!u || st.esito || u.fatto) continue;
      const vicino = st.unita.find(o => R.convincibile(st, u, o)); if (vicino) { R.parla(st, u, vicino); continue; }
      R.esegui(st, u, R.decidi(st, u));
    }
    if (!st.esito) R.passa(st);
  }
  return st;
}
prova('partite automatiche: ogni battaglia finisce e si può vincere', () => {
  const N = 150, tot = {};
  for (const via of [['ponte', 'granaio', 'torre', 'bruma'], ['ponte', 'carro', 'torre', 'bruma']]) for (let s = 1; s <= N; s++) {
    let sq = CAMP.eroi.filter(e => !e.cond).map(R.creaEroe);
    for (const id of via) {
      let st, k = 0; const t = tot[id] = tot[id] || { v: 0, n: 0, turni: 0, caduti: 0 };
      do { st = simula(id, sq, s * 1000 + k); t.n++; if (!st.esito) t.stalli = (t.stalli || 0) + 1; } while (st.esito !== 'vittoria' && ++k < 25);
      if (st.esito !== 'vittoria') break;
      t.v++; t.turni += st.turno; t.caduti += st.caduti.length;
      const vivi = {}; st.unita.filter(u => u.lato === 'noi').forEach(u => { vivi[u.eroe] = u; });
      sq = sq.map(e => vivi[e.id] ? Object.assign(R.copia(vivi[e.id]), { id: e.id }) : e);
      for (const x in vivi) if (!sq.some(e => e.id === x)) sq.push(Object.assign(R.copia(vivi[x]), { id: x }));
    }
  }
  for (const id in tot) { const t = tot[id]; if (process.argv.includes('--bilancio')) console.log('   ', id, 'vinte', Math.round(100 * t.v / t.n) + '%', 'turni', (t.turni / t.v).toFixed(1), 'caduti', (t.caduti / t.v).toFixed(1), 'stalli', t.stalli || 0); assert.ok((t.stalli || 0) / t.n < 0.05, id + ' si blocca spesso'); assert.ok(t.v / t.n > 0.15, id + ' troppo difficile'); }
});
console.log(n + ' prove superate');
