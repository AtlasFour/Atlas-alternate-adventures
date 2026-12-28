// Porta dentro campagna.js le battute cambiate dal gioco («Modifiche → Copia tutte»).
// node tattica/tests/unisci-ritocchi.js modifiche.json [--prova]
const fs = require('fs'), path = require('path'), assert = require('assert'), FILE = path.join(__dirname, '../campagna.js');
global.StoryEngine = require('../../engine.js'); global.Mem = { leggi: (k, d) => d, scrivi: () => true }; global.leggiStoria = c => StoryEngine.parse(c.storia);
const Q = require('../copione.js'), copia = o => JSON.parse(JSON.stringify(o)), carica = src => { const m = { exports: {} }; new Function('module', 'exports', 'require', 'self', src)(m, m.exports, require, {}); return m.exports.CAMPAGNA || m.exports; };
let src = fs.readFileSync(FILE, 'utf8'); const orig = carica(src), nuova = copia(orig), l = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).battute;
Q.avvia(nuova); for (const x of l) { const t = Q.testo(orig, x.k); assert(t && t[x.n] === x.da, `Non torna: ${x.k} riga ${x.n}: ${x.da}`); } Q.posa(l); assert.equal(Q.persi().length, 0); assert.equal(Q.lista().length, l.filter(x => x.a.length !== 1 || x.a[0] !== x.da).length, 'qualche modifica non è entrata');
const grezza = t => t.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${'), forme = t => ['"', "'"].map(a => a + t.replace(/\\/g, '\\\\').split(a).join('\\' + a).replace(/\n/g, '\\n') + a);
const cambia = (da, a, k) => { const n = src.split(da).length - 1; assert.equal(n, 1, `${k}: ${n} volte nel file`); src = src.replace(da, () => a); };
if (nuova.storia !== orig.storia) cambia(grezza(orig.storia), grezza(nuova.storia), 'storia');
for (const k of new Set(l.map(x => x.k))) if (!k.startsWith('s/')) { const v = Q.testo(orig, k).join('\n'), n = Q.testo(nuova, k).join('\n'), f = forme(v).filter(x => src.includes(x)); if (v === n) continue; assert.equal(f.length, 1, `${k}: non trovo il testo nel file`); cambia(f[0], forme(n)[0], k); }
assert.deepEqual(copia(carica(src)), copia(nuova)); assert.deepEqual(StoryEngine.parse(nuova.storia).errors, []);
if (!process.argv.includes('--prova')) fs.writeFileSync(FILE, src); console.log(`${l.length} modifiche unite`);
