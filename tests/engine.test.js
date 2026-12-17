const assert = require('assert');
const fs = require('fs');
const path = require('path');
const E = require('../engine.js');

// Carica la storia di esempio.
const sandbox = {};
new Function('window', fs.readFileSync(path.join(__dirname, '../esempio.js'), 'utf8'))(sandbox);
const { story, errors } = E.parse(sandbox.STORIA_ESEMPIO);
assert.deepStrictEqual(errors, []);
assert.strictEqual(story.meta.titolo, 'La Torre dei Quattro Venti');
assert.strictEqual(story.endings.length, 3);

function play(picks) {
  const st = E.newState(story);
  const seen = [];
  for (let n = 0; n < 500; n++) {
    const s = E.step(story, st);
    if (s.kind === 'text') { seen.push(s.item); st.index++; continue; }
    if (s.kind === 'choices') { E.choose(st, s.choices[picks.shift()]); continue; }
    return { end: s.item, vars: st.vars, seen };
  }
  throw new Error('loop');
}
// Ascolto -> fiducia 1 -> rivelazione -> patto
let r = play([1, 1]);
assert.strictEqual(r.end.title, 'Il patto dei venti');
assert.strictEqual(r.vars.fiducia, 1);
// Coraggioso -> niente rivelazione, la scelta 0 è il sacrificio
r = play([0, 0]);
assert.strictEqual(r.end.title, 'Il guardiano solitario');
assert.strictEqual(r.vars.sigillo, 1);
r = play([0, 1]);
assert.strictEqual(r.end.title, 'Il cielo senza catene');

// Errori: scena inesistente.
assert.ok(E.parse('=== a\n* vai -> b').errors.some(e => e.msg.includes('"b"')));
// Dialoghi incollati + scorrimento alla scena successiva.
const lin = E.parse(E.linearImport('Anna: Ciao.\nUn rumore.\n* non è una scelta', 'x') + '\n=== y\nFINE: Ok');
assert.deepStrictEqual(lin.errors, []);
const st = E.newState(lin.story); const items = [];
let s; while ((s = E.step(lin.story, st)).kind === 'text') { items.push(s.item); st.index++; }
assert.strictEqual(items[0].speaker, 'Anna');
assert.strictEqual(items[2].text, '* non è una scelta');
assert.strictEqual(s.item.title, 'Ok');
// Condizioni composte.
assert.ok(E.checkCondition(E.parse('=== a\n-> (x >= 2 e !y) a').story.scenes.a.items[0].cond, { x: 2, y: 0 }));
// Ritratti ed espressioni.
const img = E.parse('immagini: Lia Felice=http://x/f.png\n=== a\nLia (felice): Evviva!\nLia (triste): Uff.\nOren: Ciao.').story;
const [l1, l2, o] = img.scenes.a.items;
assert.strictEqual(l1.speaker, 'Lia'); assert.strictEqual(l1.expr, 'felice');
const avail = { ...img.images, lia: 'blob:lia' };
assert.strictEqual(E.portraitFor(l1, avail), 'http://x/f.png');
assert.strictEqual(E.portraitFor(l2, avail), 'blob:lia');
assert.strictEqual(E.portraitFor(o, avail), null);
assert.strictEqual(E.imageName('Lia Felice.PNG'), 'lia_felice');
// Capitoli separati da "----".
const cap = E.parse('titolo: X\n' + E.linearImport('Uno.\n----\nDue.\n------ Il viaggio ------\nAnna: Tre.\n---', 'capitolo')).story;
assert.deepStrictEqual(cap.order, ['capitolo_1', 'capitolo_2', 'capitolo_3']);
assert.strictEqual(cap.scenes.capitolo_3.items[0].text, 'Il viaggio');
assert.strictEqual(cap.scenes.capitolo_3.items[1].speaker, 'Anna');
assert.strictEqual(cap.scenes.capitolo_3.items[2].text, '---');
assert.deepStrictEqual(E.parse(E.linearImport('Solo.', 'x')).story.order, ['x']);
assert.strictEqual(cap.scenes.capitolo_3.items[0].heading, true);
assert.strictEqual(E.parse(E.linearImport('# non è un titolo', 'x')).story.scenes.x.items[0].heading, undefined);

// Titoli di capitolo e protagonista.
const hd = E.parse('protagonista: Isaac\n=== a\n# Capitolo 1: L\'inizio\nIsaac: Ciao.').story;
assert.strictEqual(hd.meta.protagonista, 'Isaac');
assert.deepStrictEqual([hd.scenes.a.items[0].heading, hd.scenes.a.items[0].text], [true, 'Capitolo 1: L\'inizio']);

// Posizioni in scena: protagonista a sinistra, interlocutori a destra.
function stages(names) {
  let st = null; const out = [];
  for (const n of names) { st = E.nextStage(st, n === '#' ? { heading: true } : { speaker: n || undefined }, 'Isaac'); out.push(`${st.left || '-'}|${st.right || '-'}`); }
  return out;
}
assert.deepStrictEqual(stages(['Dora', 'Isaac', 'Dora', 'Isaac']), ['-|Dora', 'Isaac|Dora', 'Isaac|Dora', 'Isaac|Dora']);
// Isaac parla con Dora, poi arriva Garet a parlare con Isaac: Garet prende la destra.
assert.deepStrictEqual(stages(['Isaac', 'Dora', 'Isaac', 'Garet']).slice(-1), ['Isaac|Garet']);
// Dora e Kyle parlano tra loro: Kyle prende il posto di Isaac; Isaac torna a sinistra, Kyle (ultimo) resta a destra.
assert.deepStrictEqual(stages(['Isaac', 'Dora', 'Kyle', 'Dora', 'Kyle', 'Isaac']).slice(2), ['Kyle|Dora', 'Kyle|Dora', 'Kyle|Dora', 'Isaac|Kyle']);
// La narrazione non cambia nulla, un titolo di capitolo svuota la scena.
assert.deepStrictEqual(stages(['Isaac', 'Dora', '', '#']).slice(2), ['Isaac|Dora', '-|-']);
// Senza protagonista: il primo a destra, il secondo a sinistra.
assert.deepStrictEqual(E.nextStage(E.nextStage(null, { speaker: 'A' }), { speaker: 'B' }), { left: 'B', right: 'A', last: 'B' });
// Analisi: scene e finali che non si possono raggiungere.
assert.deepStrictEqual(E.analyze(story), { unreachable: [], unreachableEndings: [] });
const an = E.parse([
  '=== a', '* Vai -> c', '* (k) Forse -> d',          // blocco con scelta libera: non prosegue in b
  '=== b', 'FINE: Mai',                                 // irraggiungibile
  '=== c', '-> (k) d', 'Testo.',                        // salto condizionato: prosegue anche in d
  '=== d', '-> f',
  '=== e', 'FINE: Nemmeno',                             // dopo un salto sempre valido: irraggiungibile
  '=== f', 'FINE: Sì',
].join('\n')).story;
assert.deepStrictEqual(E.analyze(an), { unreachable: ['b', 'e'], unreachableEndings: ['Mai', 'Nemmeno'] });
// Solo scelte condizionate: se nessuna vale si prosegue nella scena dopo.
assert.deepStrictEqual(E.analyze(E.parse('=== a\n* (k) X -> c\n=== b\nFINE: B\n=== c\nFINE: C').story).unreachable, []);
// Effetti "@": vengono consegnati insieme al passo successivo da mostrare.
const fxs = E.parse('=== a\n@ lampo\n@ trema Garet\nGaret: Ahi!\n@ dissolvenza\nFINE: x').story;
const fst = E.newState(fxs);
const s1 = E.step(fxs, fst);
assert.deepStrictEqual(s1.fx.map(f => [f.fx, f.target]), [['lampo', ''], ['trema', 'Garet']]);
assert.strictEqual(s1.item.speaker, 'Garet');
assert.strictEqual(E.step(fxs, fst).fx, undefined); // ridisegnare la stessa riga non ripete gli effetti
fst.index++;
const s2 = E.step(fxs, fst);
assert.deepStrictEqual([s2.kind, s2.fx.length], ['end', 1]);
assert.strictEqual(E.parse('=== a\n@ balla').errors.length, 1);
assert.strictEqual(E.parse('=== a\n@ salta').errors.length, 1);
assert.strictEqual(E.parse('=== a\n@ lampo Garet').errors.length, 1);
assert.strictEqual(E.parse(E.linearImport('@ non è un effetto', 'x')).story.scenes.x.items[0].type, 'text');

// Mappa dei bivi: livelli, collegamenti e cicli.
const gr = E.graph(E.parse([
  '=== a', '# Capitolo 1: Inizio', '* Sinistra -> b', '* Destra -> c',
  '=== b', '-> d', '=== c', 'Testo.', '-> d', '=== d', '* Ancora -> a', '* Basta -> e', '=== e', 'FINE: Fine buona',
].join('\n')).story);
const lay = Object.fromEntries(gr.nodes.map(n => [n.id, n.layer]));
assert.deepStrictEqual(lay, { a: 0, b: 1, c: 1, d: 2, e: 3 });
assert.deepStrictEqual(gr.edges.filter(e => e.back).map(e => e.from + '>' + e.to), ['d>a']);
assert.deepStrictEqual(gr.edges.filter(e => e.from === 'a').map(e => e.label), ['Sinistra', 'Destra']);
assert.strictEqual(gr.nodes.find(n => n.id === 'a').heading, 'Capitolo 1: Inizio');
assert.deepStrictEqual(gr.nodes.find(n => n.id === 'e').endings.map(x => x.title), ['Fine buona']);
assert.strictEqual(gr.nodes.find(n => n.id === 'b').transit, true);
console.log('Tutti i test superati');
