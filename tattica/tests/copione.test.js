// Il copione: ogni battuta del gioco ci sta, e cambiarne una tocca solo quella.
const assert = require('assert'), E = require('../../engine.js'); global.StoryEngine = E;
const mem = {}; global.Mem = { leggi: (k, d) => k in mem ? JSON.parse(mem[k]) : d, scrivi: (k, v) => { mem[k] = JSON.stringify(v); return true; }, togli: k => { delete mem[k]; } };
global.leggiStoria = c => { const r = E.parse(c.storia); for (const id of r.story.order) if (/^citta/.test(id) && !c.mappe[id]) r.story.scenes[id].items.unshift({ type: 'text', citta: id, text: '', line: r.story.scenes[id].line }); for (const id in c.mappe) if (r.story.scenes[id]) r.story.scenes[id].items.unshift({ type: 'text', battaglia: id, text: '', line: r.story.scenes[id].line }); return r; };
const Q = require('../copione.js'), R = require('../regole.js'), m = require('../campagna.js'), ORIG = m.CAMPAGNA || m, copia = o => JSON.parse(JSON.stringify(o));
let n = 0; const prova = (t, f) => { for (const k in mem) delete mem[k]; f(); n++; console.log('ok', t); }, nuovo = l => { const c = copia(ORIG); if (l) mem.ritocchi = JSON.stringify(l); Q.avvia(c); return c; };
const righeVere = (c, k) => Q.righe(c, k).filter(r => !r.tolta), trova = (c, k, tipo) => righeVere(c, k).find(r => Q.leggi(r.t).tipo === tipo);
prova('ogni testo della storia e dei dialoghi compare una volta sola', () => {
  const c = nuovo(), b = Q.blocchi(c); assert.equal(new Set(b).size, b.length); const attesi = [], ha = new Set(b);
  for (const id of E.parse(c.storia).story.order) if (id !== 'citta_torna') attesi.push('s/' + id);
  (function giro(o, p) { if (typeof o === 'string') { const f = p[p.length - 1]; if (f === 'testo' && p[p.length - 2] !== 'scortati' || p.includes('testi') || f === 'epilogo' || ['epiloghi', 'compiuti'].includes(p[0]) || (p[p.length - 3] === 'dice' && f === '1')) attesi.push(p.join('/')); } else if (o && typeof o === 'object') for (const k in o) giro(o[k], [...p, k]); })(Object.fromEntries(Object.entries(c).filter(([k]) => k !== 'storia')), []);
  const vuote = attesi.filter(k => !ha.has(k)); assert.deepEqual(vuote.filter(k => (Q.testo(c, k) || []).some(t => ['battuta', 'narra', 'scelta', 'titolo'].includes(Q.leggi(t).tipo))), []); assert(b.length > 1500, b.length); assert.deepEqual(b.filter(k => !Q.testo(c, k)), []);
});
prova('ogni riga si legge come la legge il gioco, e riscritta resta uguale', () => {
  const c = nuovo(), { story, errors } = E.parse(c.storia), righe = c.storia.split('\n'); assert.deepEqual(errors, []);
  for (const id of story.order) for (const x of story.scenes[id].items) { const r = Q.leggi(righe[x.line - 1]); if (x.type === 'text') { assert.equal(r.testo, x.text); assert.equal(r.chi, x.speaker); assert.equal(r.espr || '', x.expr || ''); assert.equal(r.tipo, x.heading ? 'titolo' : x.speaker ? 'battuta' : 'narra'); } else if (x.type === 'choice') { assert.equal(r.testo, x.text); assert.equal(r.verso.toLowerCase(), x.target); } if (['battuta', 'narra', 'titolo', 'scelta'].includes(r.tipo)) assert.equal(Q.componi(r), righe[x.line - 1].trim()); }
});
prova('cambiare una battuta tocca una riga sola e resta dopo un riavvio', () => {
  const c = nuovo(), r = trova(c, 's/campi', 'battuta'), l = Q.leggi(r.t); Q.cambia(c, 's/campi', r, [Q.componi({ ...l, testo: 'Prova: una battuta nuova.' })]); const a = ORIG.storia.split('\n'), b = c.storia.split('\n'); assert.equal(a.length, b.length); assert.equal(a.filter((x, i) => x !== b[i]).length, 1); assert.deepEqual(E.parse(c.storia).errors, []); assert.deepEqual(copia({ ...c, storia: 0 }), copia({ ...ORIG, storia: 0 }));
  const d = nuovo(JSON.parse(mem.ritocchi)); assert.equal(d.storia, c.storia); Q.azzera(); assert.equal(d.storia, ORIG.storia); assert.deepEqual(Q.lista(), []);
});
prova('aggiungere, togliere, annullare; le mappe restano valide', () => {
  const c = nuovo(), k = 'mappe/campi/dialoghi/0/testo', prima = Q.testo(c, k).slice(); let r = righeVere(c, k)[0]; const f = Q.foto(c, k); Q.cambia(c, k, r, [r.t, 'Haldrek: Una in più.']); assert.equal(Q.testo(c, k).length, prima.length + 1); assert.equal(Q.testo(c, k)[1], 'Haldrek: Una in più.');
  Q.cambia(c, k, righeVere(c, k)[1], []); assert.deepEqual(Q.testo(c, k), prima); assert.deepEqual(Q.lista(), []); Q.cambia(c, k, righeVere(c, k)[1], []); assert.equal(Q.testo(c, k).length, prima.length - 1); assert(Q.righe(c, k)[1].tolta); assert.deepEqual(R.verifica(c), []); Q.riporta(c, k, f); assert.deepEqual(c, ORIG);
});
prova('le partite ferme restano sulla stessa battuta', () => {
  const c = nuovo(), items = () => leggiStoria(c).story.scenes.casa.items; for (const [n, i] of [['', 1], ['~2', 6], ['~3', 12]]) mem['corsa-' + c.id + n] = JSON.stringify({ stato: { scene: 'casa', index: i } });
  const dove = () => ['', '~2', '~3'].map(n => { const x = items()[JSON.parse(mem['corsa-' + c.id + n]).stato.index]; return x.text || x.type; }), prima = dove(), r = righeVere(c, 's/casa').filter(r => Q.leggi(r.t).tipo === 'battuta')[2]; assert(items().findIndex(x => x.text === Q.leggi(r.t).testo) < 6);
  Q.cambia(c, 's/casa', r, [r.t, 'Maerin: Uno.', 'Maerin: Due.']); assert.deepEqual(dove(), prima); Q.comEra(c, 's/casa', r.n); assert.deepEqual(dove(), prima); Q.cambia(c, 's/casa', r, []); assert.deepEqual(dove(), prima); Q.cambia(c, 's/casa', Q.righe(c, 's/casa').find(x => x.tolta), [r.t]); assert.equal(c.storia, ORIG.storia); assert.deepEqual(dove(), prima);
});
prova('se la storia si aggiorna, il ritocco ritrova la sua battuta; se non c’è più, non si perde', () => {
  let c = nuovo(); const r = trova(c, 's/ponte', 'battuta'); Q.cambia(c, 's/ponte', r, ['Maerin: Ritoccata.']); const l = JSON.parse(mem.ritocchi); c = nuovo([{ ...l[0], n: l[0].n + 3 }]); assert.equal(Q.testo(c, 's/ponte')[r.n], 'Maerin: Ritoccata.');
  c = nuovo([{ k: 's/ponte', n: 2, da: 'Riga che non c’è mai stata.', a: ['x'] }, { k: 'mappe/__proto__/x', n: 0, da: 'a', a: ['b'] }, { k: 's/ponte', n: r.n, da: r.t, a: ['=== furba'] }, null]); assert.equal(c.storia, ORIG.storia); assert.equal(Q.persi().length, 2); assert.equal(Q.lista().length, 2);
});
prova('un ritocco già entrato nel gioco non si ripete e non resta appeso', () => {
  const o = Q.testo(ORIG, 's/ponte'), i = o.findIndex((t, i) => Q.leggi(t).tipo === 'battuta' && Q.leggi(o[i + 1]).tipo === 'battuta'); const c = nuovo([{ k: 's/ponte', n: i, da: 'Vecchia riga.', a: [o[i].replace(/\.$/, ''), o[i + 1]] }, { k: 's/ponte', n: i, da: o[i], a: [o[i], o[i + 1]] }, { k: 's/ponte', n: 1, da: 'Riga tolta.', a: [] }]);
  assert.equal(c.storia, ORIG.storia); assert.deepEqual(Q.lista(), []);
  const d = nuovo([{ k: 's/ponte', n: i, da: o[i], a: [o[i].replace(/\.$/, '...')] }]); assert.equal(Q.testo(d, 's/ponte')[i], o[i].replace(/\.$/, '...'));
});
prova('quello che si scrive non diventa mai un comando', () => {
  for (const t of ['* una scelta -> casa', '~ soldi + 900', '=== casa', '-> casa', 'FINE: qui', '# titolo', '// zitto', '@ lampo', '> freccia', 'sfondo: torre', 'Nota: due punti', 'Riga\ndoppia', '(piano) andiamo']) for (const r of [{ tipo: 'narra' }, { tipo: 'battuta', chi: 'Maerin', espr: 'ira' }, { tipo: 'battuta', chi: 'Yrsel', espr: '', sottinteso: true }, { tipo: 'scelta', se: '', verso: 'casa' }]) {
    const g = Q.componi({ ...r, testo: t }), p = E.parse('=== x\n' + (r.sottinteso && !/^Yrsel: /.test(g) ? 'Yrsel: ' : '') + g + '\n=== casa\nciao'), i = p.story.scenes.x.items; assert.equal(i.length, 1, g); assert.deepEqual(p.errors, [], g); assert.equal(i[0].speaker, r.chi, g); assert.equal(i[0].type, r.tipo === 'scelta' ? 'choice' : 'text', g); assert(!i[0].cond, g); if (r.tipo !== 'scelta') assert.equal(i[0].text, t.replace(/\s+/g, ' '), g); }
  for (const s of ['', 'Ciao.', 'uno due tre quattro cinque', '~x', '//']) assert.equal(Q.nomeBuono(s), '', s); assert.equal(Q.nomeBuono(' Nonna  Yrsel '), 'Nonna Yrsel');
});
prova('nelle storie proprie si scrive direttamente', () => {
  nuovo(); const c = { ...copia(ORIG), id: 'mia-x' }, k = 's/campi', r = trova(c, k, 'narra'); mem.campagne = JSON.stringify([{ id: 'mia-x' }]); Q.cambia(c, k, r, ['Tutto diverso.', 'E una riga in più.']); assert.equal(JSON.parse(mem.campagne)[0].storia, c.storia); assert(!mem.ritocchi); assert.equal(c.storia.split('\n').length, ORIG.storia.split('\n').length + 1);
});
prova('l’indice è diviso per capitoli, strade e luoghi', () => {
  const c = nuovo(), i = Q.indice(c), s = [...new Set(i.map(k => k.strada))]; assert.equal(i.filter(k => /^Capitolo/.test(k.titolo)).length, 20); assert.equal(s.length, 6); for (const k of i) for (const l of k.luoghi) assert(l.titolo && l.blocchi.length);
  if (process.argv[2] === '--indice') for (const k of i) console.log(`${k.strada} / ${k.titolo}: ` + k.luoghi.map(l => `${l.titolo} [${l.blocchi.length}]`).join(' · '));
});
console.log(n + ' prove passate');
