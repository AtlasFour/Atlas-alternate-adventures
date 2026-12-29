// Il computer gioca da solo tutte le strade: nessun blocco, e le battaglie devono essere vincibili.
// node partite.test.js [strada] [partite] [--bilancio] [--racconto|--difficile]   strade: radici, guado, rivolta, nona. Senza strada le prova tutte.
const assert = require('node:assert'), R = require('../regole.js'), CAMP = require('../campagna.js');
const [soloStrada, quante] = process.argv.slice(2).filter(a => a[0] !== '-'), N = +quante || 24, mostra = process.argv.includes('--bilancio');
// --racconto, --difficile: le stesse partite a un'altra difficoltà.
const difficolta = process.argv.includes('--racconto') ? 'racconto' : process.argv.includes('--difficile') ? 'difficile' : 'normale';
const CAP1 = ['campi', 'ponte', 'tagliata', 'cappella', 'primanotte', 'crinale'], BOSCO = ['taglio', 'difesa_bosco', 'domanda'];
const COMUNE = ['segheria', 'ceneri', 'lanterne', 'casse', 'assedio', 'fogne', 'rovi', 'processo', 'miniera', 'vetrerie', 'cortile', 'torre', 'sala'];
const STRADE = {
  radici: ['passo', 'minatori', 'nido', 'raccoglitori', 'suilen', 'covoni', 'cantina', 'seghe', 'riva', 'piazza', 'carri', 'cava', 'frontiera', 'mura', 'locanda', 'vecchi', 'fonderia', 'platea', 'bicchieri', 'nona'],
  guado: ['guardie_strada', 'lume_riva', 'mulino_riga', 'galleria_bassa', 'casa_nyssel', 'tavolo_acqua', 'carro_nona', 'buca_grande', 'sassi_bianchi'],
  rivolta: ['piazza_alba', 'copie_strada', 'fucine_consiglio', 'miniera_sale', 'ponte_ardreth', 'verita_notte', 'silenzio_notte', 'porta_torre', 'cortile_rivolta', 'sala_rivolta'],
  nona: ['vetrata', 'lampade', 'gancio', 'cerchio', 'sassi', 'covoni_nona', 'carro_campane', 'nido_fuoco', 'bosco_sirrel', 'forno_nona', 'cantina_ulmgar', 'seggio_nona', 'portone_nona', 'scale_nona'],
};
// Chi arriva e chi se ne va prima di una battaglia, e che cosa ricorda la storia. s = numero della partita.
const FATTI = {
  piazza_alba: { senza: ['ardreth'] }, fucine_consiglio: { con: ['kessrin'] }, ponte_ardreth: { con: ['thessik'] }, porta_torre: { senza: ['drusk', 'ommu'], vars: s => ({ [s % 2 ? 'rivolta_vero' : 'rivolta_tace']: 1 }) },
  lume_riva: { senza: ['ardreth'] }, casa_nyssel: { senza: ['drusk'] }, buca_grande: { con: ['kessrin'] },
  segheria: { con: ['tibbolt'] }, assedio: { con: ['wenlow'] }, rovi: { con: ['ardreth'] }, miniera: { con: ['ommu'] }, nido: { senza: ['ardreth'] }, cava: { con: ['thessik'] }, mura: { con: ['ardreth'], senza: ['drusk'] }, locanda: { con: ['ghesk'], senza: ['ardreth'] },
  platea: { vars: s => ({ dal_portone: s % 2 }) }, minatori: { vars: s => ({ [s % 2 ? 'minatori_avvisati' : 'minatori_svegli']: 1 }) }, piazza: { vars: s => ({ [s % 4 < 2 ? 'bruma_in_citta' : 'bruma_al_ponte']: 1 }) },
  vetrata: { senza: ['ommu'], vars: s => ({ [s % 2 ? 'ommu_andato' : 'skarth_andato']: 1 }) }, cerchio: { senza: ['sirrel'], con: ['thessik'] }, sassi: { con: ['sirrel'] },
  covoni_nona: { con: ['drusk'] }, bosco_sirrel: { senza: ['sirrel'] }, forno_nona: { senza: ['kessrin', 'nevrin'] }, cantina_ulmgar: { senza: ['ulmgar', 'wenlow'] },
  portone_nona: { con: ['ghesk'], senza: ['tibbolt', 'grubbok', 'thessik'], vars: s => ({ thessik_andata: s % 2 }) }, scale_nona: { senza: ['haldrek'], vars: () => ({ haldrek_via: 1 }) },
};
const DONI = { cappella: ['suole'], granaio: ['nastro'], carro: ['nastro'], lanterne: ['quaderno'], processo: ['bottone'] };
// --legami: i legami crescono come in partita, con una cena ogni due battaglie. --doni: in più, al terzo grado arriva l'oggetto della coppia.
// --ruota: in campo vanno ogni volta quattro compagni diversi, invece dei più forti.
const ruota = process.argv.includes('--ruota');
const conDoni = process.argv.includes('--doni'), conLegami = conDoni || process.argv.includes('--legami');
function cresce(punti, dati, sq, st, giro) {
  for (const k in st.punti || {}) punti[k] = (punti[k] || 0) + st.punti[k];
  const qui = i => sq.find(e => e.id === i), coppie = CAMP.legami.filter(l => qui(l.a) && qui(l.b)), p = l => punti[R.chiave(l.a, l.b)] || 0;
  if (giro % 2) { const l = coppie.filter(l => p(l) < 12).sort((a, b) => p(b) - p(a))[0]; if (l) punti[R.chiave(l.a, l.b)] = p(l) + 3; }
  if (conDoni) for (const l of coppie) if (R.grado(p(l)) >= 3 && !dati[l.dono]) {
    const w = R.ARMI[l.dono]; if (w) { const e = qui(w.di); if (e.armi.length > 2) e.armi.splice(1, 1); e.armi.unshift(l.dono); e.arma = 0; dati[l.dono] = 1; continue; }
    const e = [qui(l.a), qui(l.b)].find(e => !e.pegno) || [qui(l.a), qui(l.b)].find(e => !R.PEGNI[e.pegno].coppia); if (e) { e.pegno = l.dono; dati[l.dono] = 1; }
  }
}
// Le armi: si comprano nelle soste, prima di queste battaglie, con sei decimi dei premi (il resto va in pegni, lavori e bende). --senza-armi: non si compra mai.
const senzaArmi = process.argv.includes('--senza-armi');
const SOSTE = ['ponte', 'cappella', 'segheria', 'casse', 'rovi', 'miniera', 'vetrerie'];
function compra(sq, borsa, via, id) {
  const passato = x => via.indexOf(id) >= via.indexOf(x), tetto = passato('sala') ? 3 : passato('rovi') ? 2 : 1;
  for (const e of sq.slice(0, R.COSTANTI.inCampo + 1)) for (let g = tetto; g > 0; g--) {
    const i = e.armi.findIndex(a => R.ARMI[a].tipo !== 'cura' && !R.ARMI[a].di), l = i >= 0 && R.GRADI[R.ARMI[e.armi[i]].tipo], ora = l ? l.indexOf(e.armi[i]) : 9, costo = l && R.ARMI[l[g]].prezzo - (R.ARMI[e.armi[i]].prezzo / 2 | 0);
    if (ora < 0 || ora >= g || costo > borsa.soldi || e.armi.includes(l[g])) continue; borsa.soldi -= costo; e.armi[i] = l[g]; break;
  }
}
const gradi = punti => Object.fromEntries(Object.entries(punti).map(([k, n]) => [k, R.grado(n)]));
function simula(id, squadra, seme, vars, legami) {
  const st = R.creaBattaglia(CAMP, id, squadra, { seme, vars, legami, difficolta });
  for (let g = 0; g < 80 && !st.esito; g++) {
    const turno = R.inTurno(st); for (const uid of turno) {
      const u = R.trova(st, uid); if (!u || st.esito || u.fatto) continue;
      const vicino = st.unita.find(o => R.convincibile(st, u, o)); if (vicino) { R.parla(st, u, vicino); continue; }
      if (R.esegui(st, u, R.decidi(st, u)).some(e => e.tipo === 'ancora')) turno.push(uid);
    }
    if (!st.esito) R.passa(st);
  }
  return st;
}
const nuovo = i => R.creaEroe(CAMP.eroi.find(e => e.id === i));
for (const strada of soloStrada ? [soloStrada] : Object.keys(STRADE)) {
  const tot = {}; let doniTot = 0;
  for (let s = 1; s <= N; s++) {
    let sq = CAMP.eroi.filter(e => !e.cond).map(R.creaEroe); const bivio = s % 2 ? 'granaio' : 'carro', via = [...CAP1, bivio, ...COMUNE, ...STRADE[strada]];
    const vars = { [s % 2 ? 'villaggio_salvo' : 'campana_presa']: 1, [s % 2 ? 'guerra' : 'tregua']: 1, [s % 4 < 2 ? 'luce_difesa' : 'luce_lasciata']: 1, [BOSCO[s % 3]]: 1, [s % 2 ? 'grubbok_nemico' : 'grubbok_a_casa']: 1, [s % 4 ? 'luce_spenta' : 'luce_con_noi']: 1 }; if (vars.taglio) vars.bosco_tagliato = 1;
    const punti = {}, dati = {}, borsa = { soldi: 0 }; let visite = 0; let giro = 0, giri = 0;
    for (const id of via) {
      const f = FATTI[id] || {}, media = () => sq.reduce((a, e) => a + e.liv, 0) / sq.length;
      if (id === 'ponte') sq.push(...CAMP.dallInizio.map(nuovo)); // Ulmgar e Sirrel arrivano dopo i campi
      for (const n of f.con || []) if (!sq.some(e => e.id === n)) { sq.push(R.cresciuto(nuovo(n), Math.round(media()) - 1, s)); vars[n + '_con_noi'] = 1; }
      const fuori = sq.filter(e => (f.senza || []).includes(e.id)); sq = sq.filter(e => !fuori.includes(e)); fuori.forEach(e => { vars[e.id + '_con_noi'] = 0; }); if (f.vars) Object.assign(vars, f.vars(s));
      sq.sort((a, b) => (b.capo ? 99 : b.liv) - (a.capo ? 99 : a.liv));
      if (!senzaArmi && (via.indexOf(id) > via.indexOf('sala') ? ++visite % 3 === 1 : SOSTE.includes(id))) compra(sq, borsa, via, id);
      if (ruota) { let q = s * 7 + giri++; const r = e => e.capo ? -1 : R.caso({ seme: q * 131 + CAMP.eroi.findIndex(x => x.id === e.id) * 7919 }); const o = new Map(sq.map(e => [e.id, r(e)])); sq.sort((a, b) => o.get(a.id) - o.get(b.id)); }
      let st, k = 0; const t = tot[id] = tot[id] || { v: 0, n: 0, turni: 0, caduti: 0, liv: 0, prima: 0 }; vars.tocchi = vars.vicini_feriti = 0; t.liv += media(); t.m = (t.m || 0) + 1;
      do { st = simula(id, sq, s * 1000 + k, vars, conLegami ? gradi(punti) : undefined); t.n++; if (!st.esito) t.stalli = (t.stalli || 0) + 1; if (!k && st.esito === 'vittoria') t.prima++; } while (st.esito !== 'vittoria' && ++k < 25);
      if (st.esito !== 'vittoria') break;
      t.v++; t.turni += st.turno; t.caduti += st.caduti.length; if (st.obiettivo.tipo === 'scorta') t.carri = (t.carri || 0) + 1 - st.salvi / CAMP.mappe[id].scorta.length;
      const vivi = {}; st.unita.filter(u => u.lato === 'noi' && u.eroe).forEach(u => { vivi[u.eroe] = u; });
      const giu = {}; for (const u of st.aterra || []) if (u.eroe) giu[u.eroe] = u;
      sq.forEach(e => delete e.fasciato); sq = sq.map(e => giu[e.id] ? Object.assign(R.copia(giu[e.id]), { id: e.id, fasciato: s % 2 }) : e); // una sosta su due c'è chi lo fascia
      sq = sq.map(e => vivi[e.id] ? Object.assign(R.copia(vivi[e.id]), { id: e.id }) : e);
      for (const x in vivi) if (!sq.some(e => e.id === x)) sq.push(Object.assign(R.copia(vivi[x]), { id: x }));
      const trovati = [...(st.presi || []).map(x => x.pegno), ...(DONI[id] || [])]; for (const p of trovati) { const chi = p === 'lanterna' ? sq.filter(e => !e.pegno && !e.capo).sort((a, b) => b.stat.dif - a.stat.dif)[0] : sq.find(e => !e.pegno); if (chi) chi.pegno = p; } // i pegni trovati vanno a chi non ne ha
      R.riposo(sq.filter(e => !vivi[e.id] && !st.caduti.includes(e.id)), sq.filter(e => vivi[e.id]), s * 1000 + k);
      if (conLegami) cresce(punti, dati, sq, st, giro++);
      borsa.soldi += (CAMP.mappe[id].premio || 0) * .6;
      Object.assign(vars, st.vars); if (!CAP1.includes(id)) sq.forEach(u => { if (R.puoPromuovere(u)) R.promuovi(u, R.promozioni(u.classe)[s % 2]); }); // come nelle visite in città
    }
    doniTot += Object.keys(dati).length;
  }
  if (mostra && conDoni) console.log(strada, 'doni a partita', (doniTot / N).toFixed(1));
  for (const id in tot) {
    const t = tot[id]; if (mostra) console.log(strada.padEnd(8), id.padEnd(14), 'vinte', (Math.round(100 * t.v / t.n) + '%').padStart(4), 'al primo', Math.round(100 * t.prima / t.m) + '%', 'livello', (t.liv / t.m).toFixed(1).padStart(4), 'turni', (t.turni / t.v).toFixed(1), 'caduti', (t.caduti / t.v).toFixed(1), ...(t.stalli ? ['stalli ' + t.stalli] : []), ...(t.carri === undefined ? [] : ['persi per strada', Math.round(100 * t.carri / t.v) + '%']));
    if (mostra) continue; assert.ok((t.stalli || 0) / t.n < 0.05, id + ' si blocca spesso'); assert.ok(t.v / t.n > 0.15, id + ' troppo difficile');
  }
  console.log(strada + ': tutte le battaglie finiscono e si possono vincere');
}
