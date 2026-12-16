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
console.log('Tutti i test superati');
