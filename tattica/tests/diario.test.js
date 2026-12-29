// Il diario: dice solo cose già successe, su ogni strada, e chi riprende una partita vecchia non trova altro.
const assert = require('assert'), E = require('../../engine.js'), CAMPAGNA = require('../campagna.js'), D = require('../diario.js');
const st = E.parse(CAMPAGNA.storia).story, { casa } = D, m = D.ramiDi(st); let n = 0; const prova = (t, f) => { f(); n++; console.log('ok', t); };
const SEZIONI = ['persone', 'luoghi', 'domande'], tutte = [...casa.giorni, ...SEZIONI.flatMap(q => casa[q].flatMap(s => s.righe))];
// ricordi scritti dalle battaglie, qui messi a caso
const BATTAGLIE = ['fermata', 'colpi_dati', 'ommu_spento', 'quieti_spenti', 'contadini_feriti'];
const ricordi = new Set(CAMPAGNA.eroi.map(e => e.id + '_con_noi')); for (const id of st.order) for (const i of st.scenes[id].items) if (i.type === 'set') ricordi.add(i.v);
prova('ogni riga ha una scena vera, con del testo, e ricordi che esistono', () => {
  for (const r of tutte) { const [s, t, x = {}] = r; assert(s || x.se, 'né scena né condizione: ' + t); assert(!s || st.scenes[s], 'scena ' + s); assert(!s || CAMPAGNA.mappe[s] || st.scenes[s].items.some(i => i.type === 'text' || i.type === 'choice'), 'scena muta: ' + s);
    if (x.se) for (const p of x.se.split(' e ')) assert(ricordi.has(p.replace('!', '').trim()), 'ricordo ' + p + ' in ' + s); assert(t.length <= 230, 'troppo lunga: ' + t); assert(!/pietà|ascolto \d|punteggio/i.test(t)); }
  for (const q of SEZIONI) assert.equal(new Set(casa[q].map(s => s.nome)).size, casa[q].length); for (const r of casa.giorni) assert(r[0]);
});
// Tante partite a caso: ogni riga che si vede ricostruendo si deve vedere anche giocando.
const viste = new Set(); let finite = 0, seme = 7; const caso = k => { let t = seme = seme + 0x6D2B79F5 | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) % k; };
function partita(strada) {
  const c = { stato: E.newState(st) }, eroi = ['tibbolt', 'wenlow', 'nevrin', 'grubbok', 'drusk', 'kessrin']; for (const id of CAMPAGNA.dallInizio || []) c.stato.vars[id + '_con_noi'] = 1; for (const k of BATTAGLIE) if (caso(2)) c.stato.vars[k] = 1; c.stato.vars.suonate = caso(2); for (const l of CAMPAGNA.legami) if (caso(2)) c.stato.vars['legame_' + [l.a, l.b].sort().join('_')] = 3; let passi = 0, prima = '';
  while (passi++ < 6000) {
    const p = E.step(st, c.stato); D.segna(c, st, p.kind === 'end');
    if (prima !== c.stato.scene || p.kind === 'end') { prima = c.stato.scene; const v = c.stato.vars;
      const f = { stato: c.stato }; for (const r of tutte) { const si = D.visibile(c, st, r); if (si) viste.add(r); else if (D.visibile(f, st, r)) assert(si, `ricostruita ma mai successa, a ${prima} (${v.strada || 'comune'}): ${r[0]}: ${r[1]}`); }
      for (const q of SEZIONI) for (const s of D.schede(c, st, q)) assert(s.nome); }
    if (p.kind === 'end') { finite++; return c; }
    if (p.kind === 'choices') { let l = p.choices; const s = l.find(x => x.target === 'strada_' + strada); if (c.stato.scene === CAMPAGNA.prosegue && s) l = [s]; E.choose(c.stato, l[caso(l.length)]); continue; }
    if (!c.stato.index || p.item && p.item === st.scenes[c.stato.scene].items.find(i => i.type === 'text')) { if (CAMPAGNA.mappe[c.stato.scene]) for (const id of ['drusk', 'kessrin']) if (!caso(9)) c.stato.vars[id + '_con_noi'] = 1;
    if (/^citta/.test(c.stato.scene) && !caso(3)) c.stato.vars[eroi[caso(eroi.length)] + '_con_noi'] = 1; }
    c.stato.index++;
  }
  throw Error('partita senza fine in ' + c.stato.scene);
}
prova('ricostruito e giocato vanno d’accordo, in ottocento partite a caso', () => { for (let i = 0; i < 800; i++) partita(['radici', 'guado', 'rivolta', 'nona'][i % 4]); });
prova('ogni riga prima o poi si legge', () => { const mai = tutte.filter(r => !viste.has(r)); assert.deepEqual(mai.map(r => r[0] + ': ' + r[1].slice(0, 60)), []); });
prova('chi torna all’ultima scelta dimentica la strada', () => {
  const c = partita('nona'), v = c.stato.vars; delete v.strada; c.stato.scene = CAMPAGNA.prosegue; D.dimentica(c, st, CAMPAGNA.prosegue); assert(Object.keys(c.diario.viste).length > 40); assert(Object.keys(c.diario.viste).every(k => !m[k])); v.strada = 'nona'; assert(!casa.giorni.some(r => m[r[0]] && D.visibile(c, st, r)));
});
prova('un incontro in città non apre pagine del futuro', () => { const c = { ritorno: 'arrivo', stato: { scene: 'tibbolt_chiede', index: 0, vars: { strada: 0 } } }; assert(!D.visibile(c, st, ['nives', ''])); assert(D.visibile(c, st, ['casa', ''])); });
prova('ogni capitolo ha pagine sue e un «adesso»', () => {
  const capi = st.order.filter(id => st.scenes[id].items.some(i => i.heading && /^Capitolo/.test(i.text))), di = s => capi.filter(k => st.order.indexOf(k) <= st.order.indexOf(s)).pop();
  for (const k of capi) { const l = casa.giorni.filter(r => di(r[0]) === k); assert(l.length >= 3, 'poche pagine: ' + k); assert(l.some(r => r[2] && r[2].poi), 'manca il poi: ' + k); }
});
console.log(`${n} prove, ${finite} partite, ${tutte.length} righe`);
