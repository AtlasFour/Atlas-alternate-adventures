// node tattica/tests/regole.test.js        (con --bilancio stampa le percentuali di vittoria)
const assert = require('assert');
const R = require('../regole.js'), E = require('../../engine.js'), CAMP = require('../campagna.js'), S = require('../sprite-forge.js'), A = require('../aspetti.js');
let n = 0; const prova = (nome, f) => { f(); n++; console.log('ok  ' + nome); };
const mini = (righe, nemici, ob) => ({ eroi: [], mappe: { m: { nome: 'm', righe, partenze: [[0, 0], [0, 1]], nemici, obiettivo: ob || { tipo: 'tutti' } } } });
const eroe = (o) => R.creaEroe(Object.assign({ id: 'a', nome: 'A', classe: 'campanara', armi: ['lama'], capo: true }, o));

prova('campana: ferisce solo la Bruma vicina, conta le volte, niente esperienza', () => {
  const st = R.creaBattaglia(mini(['C......', '.......'], [{ classe: 'lupo', x: 2, y: 0 }, { classe: 'lupo', x: 6, y: 0 }, { classe: 'predone', x: 1, y: 1 }]), 'm', [eroe()], { vars: { suonate: 2 } }), d = st.unita[0], pv = st.unita.map(u => u.pv);
  d.y = 1; assert.equal(R.allaCampana(st, d), false); assert.deepEqual(R.suona(st, d), []); d.y = 0; assert.equal(R.udita(st, d).length, 1);
  R.suona(st, d); assert.deepEqual(st.unita.map((u, i) => pv[i] - u.pv), [0, 9, 0, 0]); assert.equal(st.vars.suonate, 3); assert.equal(d.exp, 0); assert.ok(d.fatto);
  d.fatto = false; assert.equal(R.campanaMuta(st), 2); assert.deepEqual(R.suona(st, d), []); st.turno += 2; assert.equal(R.campanaMuta(st), 0);
  for (let i = 0; i < 2; i++) { R.suona(st, d); st.turno += 2; } assert.equal(st.unita.length, 3); // tre rintocchi per spegnere un lupo
});
prova('danni: al livello 1 un nemico comune regge almeno tre colpi, e mai un attacco doppio lo abbatte', () => {
  for (const e of CAMP.eroi.filter(e => e.liv <= 2)) for (const c of ['lupo', 'predone', 'lanciere', 'spadaccino', 'arciere', 'fuochista', 'spettro', 'corazziere']) {
    const a = Object.assign(R.creaEroe(e), { lato: 'noi', x: 0, y: 0, pv: 20 }), dove = e.armi.includes('arco') ? 2 : 1, d = { id: 'n', nome: c, classe: c, liv: 1, stat: R.statDi(c, 1), armi: ['lama'], arma: 0, lato: 'loro', x: dove, y: 0 }; d.pv = d.stat.pv;
    const p = R.previsione({ righe: ['.....'], w: 5, h: 1, unita: [a, d], gradi: {} }, a, d).a, n = Math.ceil(d.pv / p.danno); assert.ok(n >= 3, `${e.nome} contro ${c}: ${n} colpi`); assert.ok(p.danno * p.volte < d.pv, `${e.nome} abbatte ${c} con un attacco`);
  }
});
prova('segni: scudo > lama > incanto > scudo, qualunque sia l’arma', () => {
  for (const [a, b] of [['lanciere', 'spadaccino'], ['spadaccino', 'fuochista'], ['fuochista', 'corazziere'], ['bastione', 'ombra'], ['falco', 'spettro']]) {
    const st = R.creaBattaglia(mini(['...', '...'], [{ classe: b, x: 1, y: 0 }]), 'm', [eroe({ classe: a, armi: [R.armaBase(a)] })]), [x, y] = st.unita;
    assert.equal(R.vantaggio(x, y), 1); assert.equal(R.vantaggio(y, x), -1); assert.equal(R.previsione(st, x, y).a.tri, 1);
    const pari = R.copia(y); pari.classe = a; assert.equal(R.vantaggio(x, pari), 0);
  }
  for (const c in R.CLASSI) assert.ok(R.SEGNI[R.CLASSI[c].segno], c + ' senza segno');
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
  assert.equal(story.endings.length, 4);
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
prova('chi si unisce tardi raggiunge il livello chiesto', () => { const u = R.cresciuto(R.creaEroe(CAMP.eroi.find(e => e.id === 'tibbolt')), 9, 3); assert.equal(u.liv, 9); assert.ok(u.stat.pv > 31); });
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
  for (const l of CAMP.legami) { assert.equal(l.testi.length, 3); const nomi = [l.a, l.b].map(i => CAMP.eroi.find(e => e.id === i).nome); for (const t of l.testi) for (const r of t.split('\n')) assert.ok(nomi.includes(r.split(':')[0]), r); }
});

// Il computer gioca da solo tutti i percorsi: nessun blocco, e le battaglie devono essere vincibili.
function simula(id, squadra, seme, vars) {
  const st = R.creaBattaglia(CAMP, id, squadra, { seme, vars });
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
  const N = 80, tot = {};
  const NUOVI = { segheria: ['tibbolt'], assedio: ['wenlow'], rovi: ['ardreth'], miniera: ['ommu'], cava: ['thessik'], mura: ['ardreth'], locanda: ['ghesk'] };
  const CAP1 = ['campi', 'ponte', 'tagliata', 'cappella', 'primanotte', 'crinale'], DOPO = ['segheria', 'ceneri', 'lanterne', 'casse', 'assedio', 'fogne', 'rovi', 'processo', 'miniera', 'vetrerie', 'cortile', 'torre', 'sala', 'passo', 'minatori', 'nido', 'raccoglitori', 'suilen', 'covoni', 'cantina', 'seghe', 'riva', 'piazza', 'carri', 'cava', 'frontiera', 'mura', 'locanda', 'vecchi', 'fonderia', 'platea', 'bicchieri', 'nona'], BOSCO = ['taglio', 'difesa_bosco', 'domanda'];
  const NONA = ['vetrata', 'lampade', 'gancio', 'cerchio', 'sassi'], PRIMA = DOPO.slice(0, DOPO.indexOf('passo'));
  for (const via of [[...CAP1, 'granaio', ...DOPO], [...CAP1, 'carro', ...DOPO], [...CAP1, 'granaio', ...PRIMA, ...NONA]]) for (let s = 1; s <= (via.includes('vetrata') ? N / 2 : N); s++) {
    let sq = CAMP.eroi.filter(e => !e.cond).map(R.creaEroe); const vars = { [via.includes('granaio') ? 'villaggio_salvo' : 'campana_presa']: 1, [s % 2 ? 'guerra' : 'tregua']: 1, [s % 4 < 2 ? 'luce_difesa' : 'luce_lasciata']: 1, [BOSCO[s % 3]]: 1, [s % 2 ? 'grubbok_nemico' : 'grubbok_a_casa']: 1, [s % 4 ? 'luce_spenta' : 'luce_con_noi']: 1 }; if (vars.taglio) vars.bosco_tagliato = 1;
    for (const id of via) {
      if (id === 'ponte') sq.push(...CAMP.dallInizio.map(i => R.creaEroe(CAMP.eroi.find(e => e.id === i)))); // Ulmgar e Sirrel arrivano dopo i campi
      const media = () => sq.reduce((a, e) => a + e.liv, 0) / sq.length; for (const n of NUOVI[id] || []) { const l = Math.round(media()) - 1; sq.push(R.cresciuto(R.creaEroe(CAMP.eroi.find(e => e.id === n)), l, s)); } sq.sort((a, b) => (b.capo ? 99 : b.liv) - (a.capo ? 99 : a.liv)); // in campo vanno i più forti
      if (id === 'vetrata') { sq = sq.filter(e => e.id !== 'ommu'); vars[s % 2 ? 'ommu_andato' : 'skarth_andato'] = 1; } if (id === 'cerchio') sq = sq.filter(e => e.id !== 'sirrel');
      if (id === 'nido') sq = sq.filter(e => e.id !== 'ardreth'); if (id === 'mura') sq = sq.filter(e => e.id !== 'drusk'); if (id === 'platea') vars.dal_portone = s % 2; if (id === 'locanda') sq = sq.filter(e => e.id !== 'ardreth'); if (id === 'minatori') vars[s % 2 ? 'minatori_avvisati' : 'minatori_svegli'] = 1;
      if (id === 'piazza') vars[s % 4 < 2 ? 'bruma_in_citta' : 'bruma_al_ponte'] = 1;
      let st, k = 0; const nota = id + ({ segheria: ' ' + BOSCO[s % 3], processo: vars.luce_difesa ? ' difesa' : ' lasciata', miniera: vars.guerra ? ' guerra' : ' tregua', cortile: vars.guerra ? ' guerra' : ' tregua', minatori: vars.minatori_svegli ? ' svegli' : ' avvisati', piazza: vars.bruma_in_citta ? ' insieme' : ' da soli' }[id] || ''), t = tot[nota] = tot[nota] || { v: 0, n: 0, turni: 0, caduti: 0 }; vars.tocchi = vars.vicini_feriti = 0;
      do { st = simula(id, sq, s * 1000 + k, vars); t.n++; if (!st.esito) t.stalli = (t.stalli || 0) + 1; } while (st.esito !== 'vittoria' && ++k < 25);
      if (st.esito !== 'vittoria') break;
      t.v++; t.turni += st.turno; t.caduti += st.caduti.length; if (st.obiettivo.tipo === 'scorta') t.carri = (t.carri || 0) + 1 - st.salvi / CAMP.mappe[id].scorta.length;
      const vivi = {}; st.unita.filter(u => u.lato === 'noi' && u.eroe).forEach(u => { vivi[u.eroe] = u; });
      sq = sq.map(e => vivi[e.id] ? Object.assign(R.copia(vivi[e.id]), { id: e.id }) : e);
      for (const x in vivi) if (!sq.some(e => e.id === x)) sq.push(Object.assign(R.copia(vivi[x]), { id: x }));
      Object.assign(vars, st.vars); if (!CAP1.includes(id)) sq.forEach(u => { if (R.puoPromuovere(u)) R.promuovi(u, R.promozioni(u.classe)[s % 2]); }); // come nelle visite in città
    }
  }
  for (const id in tot) { const t = tot[id]; if (process.argv.includes('--bilancio')) console.log('   ', id, 'vinte', Math.round(100 * t.v / t.n) + '%', 'turni', (t.turni / t.v).toFixed(1), 'caduti', (t.caduti / t.v).toFixed(1), 'stalli', t.stalli || 0, ...(t.carri === undefined ? [] : ['carri persi', Math.round(100 * t.carri / t.v) + '%'])); assert.ok((t.stalli || 0) / t.n < 0.05, id + ' si blocca spesso'); assert.ok(t.v / t.n > 0.15, id + ' troppo difficile'); }
});
console.log(n + ' prove superate');
