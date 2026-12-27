// I ritratti: ogni ricetta ha la sua base, ogni volto è pronto, chi parla trova il suo.
const fs = require('fs'), vm = require('vm'), assert = require('assert'), T = require('path').join(__dirname, '..') + '/';
const c = vm.createContext({ module: undefined }); for (const [f, n] of [['ritratti-basi', 'BASI_RITRATTI'], ['ritratti-ricette', 'RICETTE'], ['ritratti-volti', 'VOLTI'], ['ritratti', 'Ritratti']]) vm.runInContext(fs.readFileSync(T + f + '.js', 'utf8') + `;globalThis.${n}=${n}`, c);
const { BASI_RITRATTI: B, RICETTE: K, VOLTI: V, Ritratti: RI } = c, C = require('../campagna.js'); let n = 0; const prova = (t, f) => { f(); n++; console.log('ok', t); };
prova('ogni ricetta ha base e lineamenti che esistono', () => { for (const k in K) { const r = K[k]; assert(B[r.base], k); assert(RI.OCCHI[r.v.occhi] && RI.CIGLIA[r.v.ciglia] && RI.NASO[r.v.naso] && RI.BOCCA[r.v.bocca] && RI.SEGNI[r.v.segno], k); } });
prova('ritratti-volti.js è aggiornato alle ricette', () => { assert.deepEqual(Object.keys(V), Object.keys(K)); for (const k in K) for (const x in K[k].v) assert.deepEqual(JSON.stringify(V[k].v[x]), JSON.stringify(K[k].v[x]), k + ' ' + x); });
prova('i pixel tornano uguali dopo averli compressi', () => { for (const k in V) { const a = RI.scompatta(V[k].d, V[k].n); assert.equal(a.length, V[k].n ** 2); assert.equal(RI.compatta(a), V[k].d, k); assert(Math.max(...a) <= V[k].p.length, k); } });
prova('gli eroi e le comparse hanno un ritratto', () => { const senza = [...C.eroi, ...C.comparse].filter(u => !RI.chiave(u)).map(u => u.nome); assert.deepEqual(senza, [], 'senza: ' + senza); });
prova('Spina vecchia non prende il volto di Skarth', () => { assert.equal(RI.chiave({ nome: 'Spina vecchia', sprite: '@skarth' }), 'spina_vecchia'); assert.equal(RI.chiave({ nome: 'Capitano Strannoc' }), 'strannoc'); assert.equal(RI.chiave({ nome: 'Uno qualunque' }), null); });
console.log(n + ' prove passate');
