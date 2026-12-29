// Il diario di Maerin: si riempie da solo, e dice solo quello che lei sa in quel momento.
// I testi stanno in diario-testi.js. Una riga compare quando la sua scena è finita; `se` è una condizione sui ricordi, come nelle mappe.
const Diario = (() => {
  const casa = typeof module === 'object' ? require('./diario-testi.js') : DIARIO;
  // Di ogni strada, le scene che si raggiungono solo da lì.
  const rami = new WeakMap();
  function ramiDi(st) {
    if (rami.has(st)) return rami.get(st);
    const inizi = st.order.filter(id => /^strada_(radici|guado|rivolta|nona)$/.test(id)), porte = new Set(inizi);
    const giro = (da, ferma) => { const visti = new Set(), coda = [da]; while (coda.length) { const id = coda.pop(); if (visti.has(id) || !st.scenes[id] || ferma && porte.has(id)) continue; visti.add(id);
      const items = st.scenes[id].items; let cade = true; for (const i of items) { if (i.target) coda.push(i.target); if (i.type === 'end' || i.type === 'goto' && !i.cond) { cade = false; break; } if (i.type === 'choice') cade = false; } if (cade) { const k = st.order[st.order.indexOf(id) + 1]; if (k) coda.push(k); } } return visti; };
    const comuni = giro(st.order[0], true), m = {}; for (const i of inizi) for (const id of giro(i)) if (!comuni.has(id)) (m[id] = m[id] || []).push(i.slice(7)); rami.set(st, m); return m;
  }
  const posti = new WeakMap(), pos = (st, id) => { let m = posti.get(st); if (!m) posti.set(st, m = new Map(st.order.map((k, i) => [k, i]))); return m.has(id) ? m.get(id) : -1; };
  const vale = (se, v) => !se || se.split(' e ').every(p => (p = p.trim(), p[0] === '!' ? !v[p.slice(1)] : !!v[p]));
  const incontri = ['persone', 'luoghi', 'domande'].flatMap(q => casa[q].flatMap(s => s.righe.filter(r => !r[0])));
  // Prima volta: quello che viene prima di questo punto si ricostruisce dai ricordi.
  function avvia(c, st) {
    if (c.diario) return c.diario; let da = c.stato.scene; const limite = pos(st, 'citta_torna');
    if (limite >= 0 && pos(st, da) >= limite) da = c.ritorno || st.order[0]; // un incontro in città: conta la città
    return c.diario = { viste: {}, da, ora: c.stato.scene };
  }
  // Si chiama a ogni passo: la scena da cui si è usciti è finita.
  function segna(c, st, fine) { const d = avvia(c, st); if (d.ora !== c.stato.scene) { d.viste[d.ora] = 1; d.ora = c.stato.scene; } if (fine) d.viste[d.ora] = 1;
    for (const r of incontri) if (vale(r[2].se, c.stato.vars)) d.viste['?' + r[2].se] = 1; } // chi se ne va resta nel diario
  // Si torna all'ultima scelta: quello che è successo sulla strada non è più successo.
  function dimentica(c, st, scena) { const d = avvia(c, st), m = ramiDi(st); for (const k in d.viste) if (m[k] || k[0] === '?') delete d.viste[k]; delete d.viste[scena]; if (m[d.da]) d.da = scena; d.ora = scena; }
  function visibile(c, st, [scena, , x = {}]) {
    const v = c.stato.vars, d = avvia(c, st); if (!scena) return !!d.viste['?' + x.se] || vale(x.se, v); if (!vale(x.se, v)) return false; const r = ramiDi(st)[scena]; if (r && !r.includes(String(v.strada || ''))) return false;
    return !!d.viste[scena] || !x.visto && pos(st, scena) >= 0 && pos(st, scena) < pos(st, d.da);
  }
  // Il capitolo di una scena: l'ultimo titolo prima di lei, senza contare quelli delle altre strade.
  const capitoloDi = (st, scena) => { const m = ramiDi(st), sue = m[scena] || []; for (let i = pos(st, scena); i >= 0; i--) { const id = st.order[i], x = (!m[id] || m[id].some(s => sue.includes(s))) && st.scenes[id].items.find(x => x.heading && /^Capitolo/.test(x.text)); if (x) return x.text; } return ''; };
  const giorni = (c, st) => casa.giorni.filter(r => visibile(c, st, r)).sort((a, b) => pos(st, a[0]) - pos(st, b[0]));
  const schede = (c, st, quali) => casa[quali].map(s => ({ nome: s.nome, righe: s.righe.filter(r => visibile(c, st, r)) })).filter(s => s.righe.length).map(s => ({ ...s, nome: (s.righe.filter(r => r[2] && r[2].nome).pop() || [, , s])[2].nome, chi: s.nome, risolta: s.righe.some(r => r[2] && r[2].fine) }));
  const adesso = (c, st) => { const r = giorni(c, st).filter(r => r[2] && r[2].poi).pop(); return r ? r[2].poi : ''; };
  const ce = () => camp.id === CAMPAGNA.id;

  // ---------- le pagine ----------
  const scrivi = t => t.replace(/'/g, '’');
  const segnalibro = t => el('p', { className: 'adesso' }, el('b', {}, 'Adesso: '), scrivi(t));
  let pagina = 'giorni';
  const PAGINE = { giorni: 'Giorni', persone: 'Persone', luoghi: 'Luoghi', domande: 'Domande' };
  function apri(torna, quale) {
    pagina = quale || pagina; const c = corsa, st = storia, d = avvia(c, st), prima = d.letti, letti = {};
    for (const q of ['persone', 'luoghi', 'domande']) for (const s of schede(c, st, q)) letti[q + '/' + s.chi] = s.righe.length;
    const nuova = (q, s) => prima && (prima[q + '/' + s.chi] || 0) < s.righe.length; if (!prima) d.letti = letti;
    const nuove = q => q !== 'giorni' && schede(c, st, q).some(s => nuova(q, s)), segno = si => si ? el('i', { className: 'segnala' }, '!') : '';
    const righe = s => s.righe.map(r => el('p', {}, scrivi(r[1]))), vuota = t => el('p', { className: 'tenue' }, t);
    const corpo = {
      giorni() {
        const per = new Map(); for (const r of giorni(c, st)) { const k = capitoloDi(st, r[0]); per.set(k, [...(per.get(k) || []), r]); }
        const poi = adesso(c, st); if (!per.size) return [vuota('Pagina bianca. Si riempie giocando.')];
        return [poi && segnalibro(poi), ...[...per].reverse().map(([k, l], i) => el('details', { open: i === 0 }, el('summary', {}, el('b', {}, k.replace(/^Capitolo (\d+): /, (_, n) => romano(+n) + '. '))), ...l.map(r => el('p', {}, scrivi(r[1])))))];
      },
      persone() { const l = schede(c, st, 'persone'); return l.length ? l.map(s => { const u = perNome(s.chi); return el('details', { className: 'ritratta' }, el('summary', {}, u ? arco(u, 'villaggio') : el('span', { className: 'busto vuoto', 'aria-hidden': 'true' }), el('b', {}, s.nome), segno(nuova('persone', s))), ...righe(s)); }) : [vuota('Ancora nessuno.')]; },
      luoghi() { const l = schede(c, st, 'luoghi'); return l.length ? l.map(s => el('details', {}, el('summary', {}, el('b', {}, s.nome), segno(nuova('luoghi', s))), ...righe(s))) : [vuota('Ancora nessuno.')]; },
      domande() { const l = schede(c, st, 'domande').sort((a, b) => a.risolta - b.risolta); return l.length ? l.map(s => el('details', { open: !s.risolta }, el('summary', {}, el('b', {}, scrivi(s.nome)), s.risolta ? el('small', {}, 'risolta') : '', segno(nuova('domande', s))), ...righe(s))) : [vuota('Per ora nessuna.')]; },
    };
    const uscita = () => { chiudi(); if (torna) torna(); };
    const box = foglio('Diario', el('div', { className: 'pagine', role: 'tablist' }, Object.keys(PAGINE).map(q => el('button', { type: 'button', role: 'tab', 'aria-selected': String(q === pagina), className: q === pagina ? 'si' : '', onclick: () => apri(torna, q) }, PAGINE[q], segno(q !== pagina && nuove(q))))), el('div', { className: 'diario' }, ...corpo[pagina]()), btn('Chiudi', uscita, 'no'));
    if (prima) for (const k in letti) if (k.startsWith(pagina + '/')) prima[k] = letti[k]; // letta questa pagina, le sue novità non lo sono più
    if (corsa === c && posto) Mem.scrivi(chiaveCorsa(posto), c); return box;
  }
  const novita = () => { if (!ce()) return false; const p = avvia(corsa, storia).letti || {}; return !!corsa.diario.letti && ['persone', 'luoghi', 'domande'].some(q => schede(corsa, storia, q).some(s => (p[q + '/' + s.chi] || 0) < s.righe.length)); };
  // «Dove eravamo rimasti»: dopo qualche ora di pausa, prima di riprendere.
  const PAUSA = 8 * 3600e3;
  function rimasti(vai) {
    const l = ce() ? giorni(corsa, storia) : []; if (!l.length || Date.now() - (corsa.quando || 0) < PAUSA) return vai();
    const poi = adesso(corsa, storia), via = () => { chiudi(); vai(); };
    foglio('Dove eravamo rimasti', el('h3', {}, doveSiamo(corsa)), el('div', { className: 'diario' }, ...l.slice(-3).map(r => el('p', {}, scrivi(r[1]))), poi && segnalibro(poi)), btn('Riprendi', via, 'si'), btn('Apri il diario', () => apri(vai, 'giorni')));
  }
  return { casa, segna, avvia, dimentica, visibile, capitoloDi, giorni, schede, adesso, ramiDi, apri, rimasti, ce, novita };
})();
if (typeof module === 'object') module.exports = Diario;
