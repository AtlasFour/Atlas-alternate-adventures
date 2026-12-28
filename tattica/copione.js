// Il copione: tutte le conversazioni del gioco, per capitolo e per luogo, da leggere come una chat e da cambiare toccandole.
// La storia del gioco non si riscrive: le battute cambiate stanno a parte («ritocchi») e si posano sopra l'originale a ogni avvio.
// Un blocco è un gruppo di righe con un indirizzo: «s/ponte» è una scena, «mappe/ponte/dialoghi/3/testo» un dialogo in battaglia.
const Copione = (() => {
  const E = typeof StoryEngine !== 'undefined' ? StoryEngine : require('../engine.js'), ESPR = { '': 'Normale', sorriso: 'Sorriso', ira: 'Ira', stupore: 'Stupore', dolore: 'Dolore', grave: 'Grave' };
  const copia = o => JSON.parse(JSON.stringify(o)), sua = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  let camp0 = null, base = null, rit = {}, persi = []; // la storia del gioco, com'era scritta, i ritocchi {blocco: {riga: {da, a:[]}}}, quelli che non trovano più la loro riga

  // ---------- leggere e scrivere i blocchi ----------
  let mem = [];
  function scene(src) { // dove comincia e finisce ogni scena, a numeri di riga (da zero)
    const gia = mem.find(x => x.src === src); if (gia) return gia.s;
    const righe = src.split('\n'), dove = new Map(); let id = null;
    righe.forEach((r, i) => { const m = r.trim().match(/^={2,}\s*(.+?)\s*=*$/); if (m) { if (id !== null) dove.get(id)[1] = i; id = m[1].trim().toLowerCase().replace(/\s+/g, '_'); dove.set(id, [i + 1, righe.length]); } });
    mem = [{ src, s: { righe, dove } }, ...mem].slice(0, 3); return mem[0].s;
  }
  function posto(c, k) { let o = c; const p = k.split('/'), f = p.pop(); for (const x of p) { if (!o || typeof o !== 'object' || !sua(o, x)) return null; o = o[x]; } return o && typeof o === 'object' && sua(o, f) && typeof o[f] === 'string' ? [o, f] : null; }
  function testo(c, k) {
    if (k.startsWith('s/')) { const { righe, dove } = scene(c.storia), d = dove.get(k.slice(2)); return d ? righe.slice(d[0], d[1]) : null; }
    const p = posto(c, k); return p ? p[0][p[1]].split('\n') : null;
  }
  function scrivi(c, cambi) { // {blocco: righe}
    const { righe, dove } = scene(c.storia), l = Object.keys(cambi).filter(k => k.startsWith('s/') && dove.has(k.slice(2))).map(k => [...dove.get(k.slice(2)), cambi[k]]).sort((a, b) => b[0] - a[0]);
    if (l.length) { const n = righe.slice(); for (const [da, a, nuove] of l) n.splice(da, a - da, ...nuove); c.storia = n.join('\n'); }
    for (const k in cambi) if (!k.startsWith('s/')) { const p = posto(c, k); if (p) p[0][p[1]] = cambi[k].join('\n'); }
  }

  // ---------- una riga ----------
  const COMANDO = /^(={2,}|[~*#@>]|->|\/\/|FINE\b)|^sfondo\s*:/, SFONDO = /^sfondo\s*:/i, PARLA = /^([^:]{1,32}?)\s*:\s*(.+)$/;
  const parlante = t => { const m = t.match(PARLA); return m && !/[.!?]$/.test(m[1]) && m[1].split(/\s+/).length <= 4 ? m : null; };
  // «voce»: chi parla quando la riga non lo dice (gli abitanti della città).
  function leggi(grezza, voce) {
    const t = grezza.trim(); let m;
    if (!t || t.startsWith('//')) return { tipo: 'niente' };
    if (SFONDO.test(t)) return { tipo: 'niente' };
    if (t[0] === '~') return { tipo: 'ricordo', testo: t.slice(1).trim() };
    if (t[0] === '*') { m = t.slice(1).trim().match(/^(?:\((.+?)\)\s*)?(.+?)\s*->\s*(.+)$/); return m ? { tipo: 'scelta', se: m[1] || '', testo: m[2].trim(), verso: m[3].trim() } : { tipo: 'niente' }; }
    if (t.startsWith('->')) { m = t.slice(2).trim().match(/^(?:\((.+?)\)\s*)?(.+)$/); return m ? { tipo: 'salto', se: m[1] || '', verso: m[2].trim() } : { tipo: 'niente' }; }
    if ((m = t.match(/^FINE\b\s*:?\s*(.*)$/))) return { tipo: 'fine', testo: m[1] || 'Fine' };
    if (t[0] === '#') return { tipo: 'titolo', testo: t.replace(/^#+\s*/, '') };
    if (t[0] === '@') return { tipo: 'niente' };
    if (t[0] === '>') return { tipo: 'narra', testo: t.slice(1).trim() };
    if ((m = parlante(t))) { const x = m[1].trim().match(/^(.+?)\s*\((.+)\)$/); return { tipo: 'battuta', chi: x ? x[1].trim() : m[1].trim(), espr: x ? x[2].trim() : '', testo: m[2].trim() }; }
    return voce ? { tipo: 'battuta', chi: voce, espr: '', testo: t, sottinteso: true } : { tipo: 'narra', testo: t };
  }
  const pulito = t => String(t).replace(/\s+/g, ' ').trim();
  const nomeBuono = n => { n = pulito(n).replace(/[:()]/g, '').trim(); return n && n.length <= 24 && !/[.!?]$/.test(n) && n.split(' ').length <= 4 && !COMANDO.test(n) && !SFONDO.test(n + ':') ? n : ''; };
  function componi(r) {
    const t = pulito(r.testo);
    if (r.tipo === 'battuta') return r.sottinteso && !r.espr && !parlante(t) && !COMANDO.test(t) && !SFONDO.test(t) ? t : `${r.chi}${r.espr ? ` (${r.espr})` : ''}: ${t}`;
    if (r.tipo === 'titolo') return '# ' + t.replace(/^#+\s*/, '');
    if (r.tipo === 'scelta') { const s = t.replace(/\s*->\s*/g, ' '); return `* ${r.se ? `(${r.se}) ` : ''}${!r.se && s[0] === '(' ? '«' + s + '»' : s} -> ${r.verso}`; }
    return COMANDO.test(t) || SFONDO.test(t) || parlante(t) ? '> ' + t : t;
  }

  // ---------- i ritocchi ----------
  const nostra = c => c === camp0;
  function originale() { return base || (base = copia(camp0)); }
  // Le righe di un blocco come sono adesso. n: la riga d'origine, j: quale delle righe che ne hanno preso il posto.
  function righe(c, k) {
    if (!nostra(c) || !rit[k]) return (testo(c, k) || []).map((t, i) => ({ t, i, n: i, j: 0 }));
    const out = []; let i = 0;
    testo(originale(), k).forEach((t, n) => { const m = rit[k][n]; if (!m) out.push({ t, i: i++, n, j: 0 }); else if (!m.a.length) out.push({ t: m.da, tolta: true, i, n, j: 0 }); else m.a.forEach((x, j) => out.push({ t: x, i: i++, n, j, nuova: x !== m.da })); });
    return out;
  }
  const lista = () => [...Object.keys(rit).flatMap(k => Object.keys(rit[k]).map(n => ({ k, n: +n, da: rit[k][n].da, a: rit[k][n].a }))), ...persi];
  function conserva(c) {
    if (nostra(c)) return Mem.scrivi('ritocchi', lista());
    const l = Mem.leggi('campagne', []), i = l.findIndex(x => x.id === c.id); if (i < 0) l.push(c); else l[i] = c; return Mem.scrivi('campagne', l);
  }
  // Cambia un blocco e, se il numero di passi della scena è diverso, sposta il segnalibro delle partite ferme lì dentro.
  function metti(c, k, fn) {
    const id = k.startsWith('s/') && k.slice(2), prima = testo(c, k), passi = id && leggiStoria(c).story.scenes[id].items, inizio = id && scene(c.storia).dove.get(id)[0]; fn(); const dopo = testo(c, k);
    if (id && prima.length !== dopo.length) {
      let p = 0; while (p < prima.length && p < dopo.length && prima[p] === dopo[p]) p++; let f = 0; while (f < prima.length - p && f < dopo.length - p && prima[prima.length - 1 - f] === dopo[dopo.length - 1 - f]) f++;
      const primaDi = passi.filter(x => x.line <= inizio + p).length, vecchi = passi.filter(x => x.line > inizio + p && x.line <= inizio + prima.length - f).length, scarto = leggiStoria(c).story.scenes[id].items.length - passi.length;
      const sposta = s => { if (!s || !s.stato || s.stato.scene !== id || s.stato.index < primaDi + vecchi) return false; s.stato.index += scarto; return true; };
      for (const n of ['', '~2', '~3']) { const s = Mem.leggi('corsa-' + c.id + n, null); if (sposta(s)) Mem.scrivi('corsa-' + c.id + n, s); }
    }
    return conserva(c);
  }
  const rifai = (c, k) => { const o = testo(originale(), k), m = rit[k] || {}; scrivi(c, { [k]: o.flatMap((t, n) => m[n] ? m[n].a : [t]) }); };
  // Al posto della riga r vanno le righe nuove: una per cambiarla, due per aggiungere, nessuna per toglierla.
  function cambia(c, k, r, nuove) {
    return metti(c, k, () => {
      if (!nostra(c)) { const l = testo(c, k); l.splice(r.i, 1, ...nuove); return scrivi(c, { [k]: l }); }
      const da = testo(originale(), k)[r.n], b = rit[k] = rit[k] || {}, a = b[r.n] ? b[r.n].a.slice() : [da]; a.splice(r.j, r.tolta ? 0 : 1, ...nuove);
      if (a.length === 1 && a[0] === da) delete b[r.n]; else b[r.n] = { da, a }; if (!Object.keys(b).length) delete rit[k]; rifai(c, k);
    });
  }
  const comEra = (c, k, n) => metti(c, k, () => { if (rit[k]) { delete rit[k][n]; if (!Object.keys(rit[k]).length) delete rit[k]; rifai(c, k); } });
  const foto = (c, k) => nostra(c) ? JSON.stringify(rit[k] || null) : JSON.stringify(testo(c, k));
  const riporta = (c, k, f) => metti(c, k, () => { const v = JSON.parse(f); if (!nostra(c)) return scrivi(c, { [k]: v }); if (v) rit[k] = v; else delete rit[k]; rifai(c, k); });
  // Ogni ritocco cerca la sua riga: al suo posto, poi vicino, poi in tutto il gioco. Così un aggiornamento della storia non lo perde.
  const nuda = t => t.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
  // Se la riga di prima c'è ancora, il confronto è esatto: anche cambiare solo la punteggiatura è un ritocco.
  function gia(o, x) { if (o[x.n] === x.da) return x.a.length > 0 && x.a.every((t, j) => o[+x.n + j] === t); if (!x.a.length) return !o.includes(x.da); if (x.a.length === 1 && x.a[0] === x.da) return true; const come = o.includes(x.da) ? t => t : nuda, v = o.map(come), a = x.a.map(come); return v.some((_, i) => a.every((t, j) => v[i + j] === t)); }
  function posa(l) {
    let altrove = null; const tocchi = new Set(); let messi = 0;
    for (const x of Array.isArray(l) ? l : []) {
      if (!x || typeof x.k !== 'string' || typeof x.da !== 'string' || !Array.isArray(x.a) || !x.a.every(t => typeof t === 'string' && !/\n/.test(t) && !/^\s*={2,}/.test(t))) continue;
      let k = x.k, o = testo(originale(), k), n = +x.n;
      if (o && gia(o, x)) continue; // è già entrato nel gioco con un aggiornamento
      if (!o || o[n] !== x.da) {
        const vicini = o ? o.map((t, i) => t === x.da ? i : -1).filter(i => i >= 0).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)) : [];
        if (vicini.length) n = vicini[0]; else {
          if (!altrove) { altrove = new Map(); for (const b of blocchi(originale())) testo(originale(), b).forEach((t, i) => altrove.set(t, altrove.has(t) ? null : [b, i])); }
          const q = altrove.get(x.da); if (!q) { if (!persi.some(p => p.da === x.da && p.k === x.k)) persi.push({ k: x.k, n: x.n, da: x.da, a: x.a }); continue; } [k, n] = q;
        }
      }
      (rit[k] = rit[k] || {})[n] = { da: x.da, a: x.a.slice() }; tocchi.add(k); messi++;
    }
    if (tocchi.size) { const cambi = {}; for (const k of tocchi) cambi[k] = testo(originale(), k).flatMap((t, n) => rit[k][n] ? rit[k][n].a : [t]); scrivi(camp0, cambi); }
    return messi;
  }
  function avvia(c) { camp0 = c; base = null; rit = {}; persi = []; const l = Mem.leggi('ritocchi', []); if (l.length) posa(l); }
  function azzera() { const c = camp0; for (const k of Object.keys(rit)) metti(c, k, () => { delete rit[k]; rifai(c, k); }); persi = []; return conserva(c); }

  // ---------- l'indice ----------
  const maiuscola = s => s ? s[0].toUpperCase() + s.slice(1) : '', LUOGHI = { villaggio: 'Al villaggio', torre: 'Alla torre', bosco: 'Nel bosco', monte: 'Sui monti', sala: 'Nella sala', bruma: 'Nella Bruma' };
  const MOM = ['inizio', 'suona', 'turno', 'rinforzi', 'apre', 'scontro', 'ferito', 'tocco', 'parla', 'salvo', 'cade', 'vittoria'];
  const nomeDi = (c, k) => { const s = String(k), e = c.eroi.find(e => e.id === s); return e ? e.nome : maiuscola(s); };
  // Una condizione della storia, in parole.
  function inParole(c, se) {
    if (!se) return '';
    return 'se ' + se.split(/\s+e\s+/).map(p => {
      p = p.trim(); const m = p.match(/^(\S+)\s*(>=|<=|==|!=|=|>|<)\s*(.+)$/), parla = v => v.replace(/_/g, ' '); if (m) return `${parla(m[1])} ${{ '>=': 'è almeno', '<=': 'è al massimo', '==': 'è', '=': 'è', '!=': 'non è', '>': 'è più di', '<': 'è meno di' }[m[2]]} ${parla(m[3])}`;
      const no = p[0] === '!', v = no ? p.slice(1).trim() : p, q = v.match(/^(.+)_con_noi$/), w = v.match(/^caduto_(.+)$/); return q ? `${nomeDi(c, q[1])} ${no ? 'non è' : 'è'} con noi` : w ? `${nomeDi(c, w[1])} ${no ? 'non è caduto' : 'è caduto'}` : `${no ? 'non ' : ''}«${parla(v)}»`;
    }).join(' e ');
  }
  function nomeScena(c, id) { return c.mappe[id] ? c.mappe[id].nome : /^citta/.test(id) ? (((c.citta || {}).campi || {})[id] || c.citta || {}).nome || maiuscola(id.replace(/_/g, ' ')) : maiuscola(id.replace(/_/g, ' ')); }
  function indice(c) {
    const { story } = leggiStoria(c), sc = story.scenes, citta = c.citta || {}, campi = citta.campi || {}, capitoli = [];
    const persone = [...(citta.gente || []), ...Object.values(campi).flatMap(x => x.gente || [])], incontri = persone.filter(n => n.scena && sc[n.scena]);
    const giro = da => { const v = new Set(), l = da.slice(); while (l.length) { const id = l.pop(); if (!sc[id] || v.has(id)) continue; v.add(id); let chiusa = false; for (const x of sc[id].items) { if (x.target && x.type !== 'fx') l.push(x.target); if (x.type === 'end' || (x.type === 'goto' && !x.cond)) { chiusa = true; break; } } if (!chiusa) { const n = story.order[story.order.indexOf(id) + 1]; const u = sc[id].items[sc[id].items.length - 1]; if (n && !(u && u.type === 'choice' && !u.cond)) l.push(n); } } return v; };
    const principale = giro([story.order[0], ...(c.capitoli || []).map(k => k.scena), ...Object.values(c.mappe).map(m => m.sconfitta).filter(Boolean)]), aParte = new Map();
    for (const n of incontri) for (const id of giro([n.scena])) if (!principale.has(id) && !aParte.has(id)) aParte.set(id, n.nome);
    // da dove si arriva in ogni scena
    const arrivi = {}; for (const id of story.order) for (const x of sc[id].items) if (x.target && x.type !== 'fx') (arrivi[x.target] = arrivi[x.target] || []).push(x);
    const grezze = {}; { const { righe: r } = scene(c.storia); for (const id in arrivi) grezze[id] = arrivi[id].map(x => leggi(r[x.line - 1])); }
    const arrivo = id => { const l = grezze[id] || [], s = [...new Set(l.filter(x => x.tipo === 'scelta').map(x => x.testo))], p = [...new Set(l.filter(x => x.tipo === 'salto' && x.se).map(x => inParole(c, x.se)))]; return s.length ? 'Se si sceglie: ' + s.slice(0, 2).join(' oppure ') + (s.length > 2 ? '…' : '') : p.length ? maiuscola(p.slice(0, 2).join(' oppure ')) + (p.length > 2 ? '…' : '') : ''; };
    const gente = (l, pre) => (l || []).flatMap((n, i) => (n.dice || []).map((d, j) => ({ k: `${pre}/${i}/dice/${j}/1`, voce: n.id ? nomeDi(c, n.id) : n.nome, testa: `Parlando con ${n.id ? nomeDi(c, n.id) : n.nome}${d[0] ? ', ' + inParole(c, d[0]) : ''}` })));
    const quando = d => { const n = [d.chi, d.con].filter(Boolean).map(k => nomeDi(c, k)), t = { inizio: 'All’inizio', suona: 'Quando si suona la campana', turno: `Turno ${d.turno}`, rinforzi: 'Arrivano rinforzi' + (d.turno ? `, turno ${d.turno}` : ''), apre: 'Chi non combatte si sposta', scontro: n.length > 1 ? `${n[0]} contro ${n[1]}` : `${n[0] || 'Qualcuno'} si batte`, ferito: `${n[0] || 'Qualcuno'} è a metà vita`, tocco: 'La campana della mappa suona', parla: `${n[0] || 'Un nemico'} passa con noi`, salvo: 'Un carro è al sicuro', cade: `${n[0] || 'Qualcuno'} cade`, vittoria: 'Alla vittoria', annuncio: `${n[0] || 'Un capo'} prepara la mossa`, svolta: `${n[0] || 'Un capo'} cambia a metà vita` }[d.quando] || maiuscola(d.quando || ''); return t + (d.se ? ', ' + inParole(c, d.se) : ''); };
    let cap = null, luogo = null, sfondo = null, ultimo = 0, strada = '';
    const nuovoCap = (titolo, s) => { cap = { id: capitoli.length, titolo, strada: s, luoghi: [] }; capitoli.push(cap); luogo = null; return cap; }, nuovoLuogo = (titolo, tipo, sf) => { luogo = { titolo, tipo, sfondo: sf, blocchi: [] }; cap.luoghi.push(luogo); return luogo; };
    for (const id of story.order) {
      if (id === 'citta_torna' || aParte.has(id)) continue; const s = sc[id], h = s.items.find(x => x.heading && /^Capitolo/i.test(x.text)), m = c.mappe[id], sosta = /^citta/.test(id) && !m;
      if (h) { const n = +(h.text.match(/\d+/) || [0])[0], k = (c.capitoli || []).find(k => k.scena === id); if (k) strada = k.strada || ''; else if (n && n <= ultimo) strada = 'Un’altra strada'; ultimo = n; nuovoCap(h.text, strada); } else if (!cap) nuovoCap('L’inizio', '');
      const sf = s.background || sfondo; if (m) nuovoLuogo(m.nome, 'battaglia', sf); else if (sosta) nuovoLuogo((campi[id] || citta).nome || 'Città', 'sosta', (campi[id] || {}).sfondo || 'villaggio'); else if (!luogo || (s.background && s.background !== sfondo) || h) nuovoLuogo(h ? 'L’inizio del capitolo' : LUOGHI[sf] || maiuscola(sf || 'Altrove'), 'storia', sf); sfondo = sf;
      if (m) luogo.blocchi.push(...(m.dialoghi || []).map((d, i) => ({ d, i })).sort((a, b) => MOM.indexOf(a.d.quando) - MOM.indexOf(b.d.quando) || (a.d.turno || 0) - (b.d.turno || 0)).map(({ d, i }) => ({ k: `mappe/${id}/dialoghi/${i}/testo`, testa: quando(d), lotta: true })));
      if (sosta && campi[id]) luogo.blocchi.push(...gente(campi[id].gente, `citta/campi/${id}/gente`));
      luogo.blocchi.push({ k: 's/' + id, scena: id, testa: m ? 'Dopo la battaglia' : sosta ? 'Quando si riparte' : arrivo(id) });
    }
    const raccolta = (titolo, voci) => { voci = voci.filter(v => v.blocchi.length); if (voci.length) capitoli.push({ id: capitoli.length, titolo, strada: 'Fuori dai capitoli', luoghi: voci }); };
    const gruppi = (l, chiave) => { const g = new Map(); l.forEach((x, i) => { const k = chiave(x); if (k !== null) { if (!g.has(k)) g.set(k, []); g.get(k).push([x, i]); } }); return [...g]; }, coppia = x => `${nomeDi(c, x.a)} e ${nomeDi(c, x.b)}`;
    raccolta('Incontri e nuovi compagni', gruppi([...aParte], x => x[1]).map(([t, l]) => ({ titolo: t, tipo: 'storia', sfondo: 'bosco', blocchi: l.map(([[id]]) => ({ k: 's/' + id, scena: id, testa: arrivo(id) })) })));
    raccolta(citta.nome || 'In città', gruppi([...(citta.gente || []).map((n, i) => ({ n, i, p: 'gente' })), ...(citta.compagni || []).map((n, i) => ({ n, i, p: 'compagni' }))], x => x.n.id ? nomeDi(c, x.n.id) : x.n.nome).map(([t, l]) => ({ titolo: t, tipo: 'sosta', sfondo: 'villaggio', blocchi: l.flatMap(([{ n, i, p }]) => gente([n], '§').map(b => ({ ...b, k: b.k.replace('§/0/', `citta/${p}/${i}/`) }))) })));
    raccolta('Legami tra compagni', gruppi(c.legami || [], coppia).map(([t, l]) => ({ titolo: t, tipo: 'legame', sfondo: 'bosco', blocchi: l.flatMap(([x, i]) => [...(x.testi || []).map((_, j) => ({ k: `legami/${i}/testi/${j}`, testa: `Legame ${['I', 'II', 'III', 'IV'][j] || j + 1}` })), ...(x.varianti || []).flatMap((v, q) => (v.testi || []).map((_, j) => ({ k: `legami/${i}/varianti/${q}/testi/${j}`, testa: `Legame ${['I', 'II', 'III', 'IV'][j] || j + 1}, ${inParole(c, v.se)}` }))), ...(typeof x.epilogo === 'string' ? [{ k: `legami/${i}/epilogo`, testa: 'Nel finale', solo: true }] : [])]) })));
    raccolta('Cene insieme', gruppi(c.cene || [], coppia).map(([t, l]) => ({ titolo: t, tipo: 'legame', sfondo: 'villaggio', blocchi: l.map(([x, i], q) => ({ k: `cene/${i}/testo`, testa: `Cena ${q + 1}${x.se ? ', ' + inParole(c, x.se) : ''}` })) })));
    raccolta('In tutte le battaglie', gruppi(c.dialoghi || [], d => nomeDi(c, d.chi || 'chiunque')).map(([t, l]) => ({ titolo: t, tipo: 'battaglia', sfondo: 'torre', blocchi: l.map(([d, i]) => ({ k: `dialoghi/${i}/testo`, testa: quando(d), lotta: true })) })));
    raccolta('Nei finali', gruppi([...Object.keys(c.epiloghi || {}).flatMap(f => Object.keys(c.epiloghi[f]).map(p => [f, `epiloghi/${f}/${p}`, p.split('-').map(x => nomeDi(c, x)).join(' e ')])), ...Object.keys(c.compiuti || {}).map(f => [f, `compiuti/${f}`, 'Ultima pagina']), ...Object.keys(c.continua || {}).map(f => [f, `continua/${f}`, 'Ultima pagina'])], x => x[0]).map(([t, l]) => ({ titolo: t, tipo: 'finale', sfondo: 'sala', blocchi: l.filter(([[, k]]) => testo(c, k)).map(([[, k, q]]) => ({ k, testa: q, solo: true })) })));
    for (const k of capitoli) for (const l of k.luoghi) l.blocchi = l.blocchi.filter(b => testo(c, b.k)); // nelle varianti dei legami i gradi uguali restano vuoti
    for (const k of capitoli) { k.luoghi = k.luoghi.filter(l => l.blocchi.some(b => righe(c, b.k).some(r => VISTE.includes(leggi(r.t, b.voce).tipo)))); const n = {}; for (const l of k.luoghi) { n[l.titolo] = (n[l.titolo] || 0) + 1; if (n[l.titolo] > 1) l.titolo += ` (${n[l.titolo]})`; } }
    return capitoli.filter(k => k.luoghi.length);
  }
  const VISTE = ['battuta', 'narra', 'titolo', 'scelta'];
  const blocchi = c => indice(c).flatMap(k => k.luoghi.flatMap(l => l.blocchi.map(b => b.k)));
  // Le righe di un blocco già lette: la voce sottintesa vale solo per la prima.
  const lette = (c, b) => righe(c, b.k).map((r, i) => Object.assign(r, b.solo ? { tipo: 'narra', testo: r.t } : leggi(r.t, i ? '' : b.voce)));

  // ---------- lo schermo ----------
  function apri(c, dove, torna) {
    camp = c; storia = leggiStoria(c).story; const esci = torna || (() => titolo(c.id)), ann = [], ini = storia.meta.protagonista || (c.eroi.find(e => e.capo) || c.eroi[0] || {}).nome;
    let libro = indice(c), aperto = null, sospesa = 0; const mio = nostra(c);
    const salvaOk = ok => ok || avviso('Memoria del telefono piena: modifica non salvata');
    const luoghiTutti = () => libro.flatMap(k => k.luoghi.map(l => ({ k, l }))), trovaLuogo = k => luoghiTutti().find(x => x.l.blocchi.some(b => b.k === k));
    const fermi = {}, pagina = (testa, corpo, piede, chiave) => { const n = el('section', { id: 'copione', className: 'piena' }, el('div', { className: 'testa' }, ...testa), corpo, piede || ''); n.via = () => { if (chiave) fermi[chiave] = corpo.scrollTop; chiudiModifica(); }; App.mostra(n); if (fermi[chiave]) corpo.scrollTop = fermi[chiave]; };
    const contaRit = () => lista().length, titoloCap = t => { const m = t.match(/^Capitolo\s+(\d+)\s*:\s*(.*)$/i); return m ? [romano(+m[1]), m[2]] : ['', t]; };
    const volto = (chi, espr, sf) => { const u = chi && perNome(chi); return u ? arco(u, sf, '', espr) : el('span', { className: 'busto vuoto', 'aria-hidden': 'true' }, chi ? chi[0] : '…'); };

    // I capitoli, con la ricerca in cima.
    function capitoli() {
      chiudiModifica(); libro = indice(c); const cerca = el('input', { type: 'search', id: 'cerca-battute', placeholder: 'Cerca una parola o un nome', 'aria-label': 'Cerca una parola o un nome', oninput: () => { clearTimeout(sospesa); sospesa = setTimeout(filtra, 220); } }), sotto = el('div', { className: 'pila' }), corpo = el('div', { className: 'corpo' }, cerca, sotto);
      const elenco = () => [...new Set(libro.map(k => k.strada))].flatMap(s => [el('h3', {}, s || (libro.some(k => k.strada && k.strada !== 'Fuori dai capitoli') ? 'La strada comune' : 'La storia')), el('div', { className: 'indice' }, libro.filter(k => k.strada === s).map(k => { const [n, t] = titoloCap(k.titolo); return el('button', { type: 'button', className: 'capo', onclick: () => luoghi(k) }, n && el('i', {}, n), el('span', {}, t)); }))]);
      const segna = (t, q) => { const i = t.toLowerCase().indexOf(q); return i < 0 ? [t.slice(0, 120)] : [(i > 40 ? '…' : '') + t.slice(Math.max(0, i - 40), i), el('mark', {}, t.slice(i, i + q.length)), t.slice(i + q.length, i + q.length + 70)]; };
      function filtra() {
        const q = pulito(cerca.value).toLowerCase(); if (q.length < 2) return sotto.replaceChildren(...elenco()); const out = []; let tot = 0;
        for (const { k, l } of luoghiTutti()) for (const b of l.blocchi) for (const r of lette(c, b)) if (!r.tolta && VISTE.includes(r.tipo) && (r.testo.toLowerCase().includes(q) || (r.chi || '').toLowerCase() === q)) { tot++; if (out.length < 60) out.push(el('button', { type: 'button', className: 'trovata', onclick: () => chat(k, l, b.k, r.i) }, el('small', {}, [titoloCap(k.titolo).filter(Boolean).join(' · '), l.titolo].join(' · ')), el('span', {}, r.chi && el('b', {}, r.chi + ': '), ...segna(r.testo, q)))); }
        sotto.replaceChildren(el('p', { className: 'nota' }, tot ? `${tot} ${tot === 1 ? 'battuta trovata' : 'battute trovate'}${tot > 60 ? ', ecco le prime 60' : ''}` : 'Nessuna battuta con queste parole.'), ...out);
      }
      sotto.append(...elenco()); pagina([btn('Esci', () => { chiudiModifica(); esci(); }), el('b', {}, 'Dialoghi'), mio ? btn(contaRit() ? `Modifiche ${contaRit()}` : 'Modifiche', modifiche) : ''], corpo, null, 'indice');
    }
    // I luoghi di un capitolo, nell'ordine in cui si attraversano.
    function luoghi(k) {
      chiudiModifica(); const [n, t] = titoloCap(k.titolo), NOMI = { battaglia: 'Battaglia', sosta: 'Sosta', storia: 'Storia', legame: 'Insieme', finale: 'Finale' };
      pagina([btn('Indietro', capitoli), el('b', {}, t), el('span', { className: 'numero' }, n)], el('div', { className: 'corpo' }, k.strada && k.strada !== 'Fuori dai capitoli' ? el('p', { className: 'nota' }, k.strada) : '', el('div', { className: 'elenco' }, k.luoghi.map(l => {
        const r = l.blocchi.flatMap(b => lette(c, b)).filter(r => !r.tolta && VISTE.includes(r.tipo) && r.tipo !== 'titolo'), voci = [...new Set(r.filter(x => x.chi).map(x => x.chi))], primo = r[0], ha = mio && l.blocchi.some(b => rit[b.k]);
        return el('button', { type: 'button', className: 'voce', onclick: () => chat(k, l) }, volto(voci.find(v => v !== ini) || voci[0], '', l.sfondo), el('span', {}, el('b', {}, l.titolo), el('small', {}, `${NOMI[l.tipo]} · ${r.length} ${r.length === 1 ? 'battuta' : 'battute'}${ha ? ' · ritoccato' : ''}`), primo && el('small', { className: 'assaggio' }, (primo.chi ? primo.chi + ': ' : '') + primo.testo)));
      }))), null, k.titolo + k.strada);
    }

    // ---------- la chat ----------
    let ora = null; // la chat aperta: {k, l, corpo, nodi}
    function chat(k, l, blocco, riga) {
      chiudiModifica(); const tutti = luoghiTutti(), i = tutti.findIndex(x => x.l === l), corpo = el('div', { className: 'corpo chat' }), vai = d => { const x = tutti[i + d]; return x ? btn(d < 0 ? 'Luogo prima' : 'Luogo dopo', () => chat(x.k, x.l), d > 0 ? 'si' : '') : btn(d < 0 ? 'Luogo prima' : 'Luogo dopo', () => {}, 'spento'); };
      ora = { k, l, corpo, nodi: new Map() }; const undo = btn('Annulla', annulla); undo.id = 'annulla-battuta'; undo.disabled = !ann.length;
      for (const b of l.blocchi) { const n = el('div', { className: 'blocco' }); ora.nodi.set(b.k, n); disegna(b); corpo.append(n); }
      const piede = el('div', { className: 'piede due' }, vai(-1), vai(1)); piede.querySelectorAll('.spento').forEach(b => { b.disabled = true; });
      pagina([btn('Indietro', () => luoghi(k)), el('span', { className: 'dove' }, el('b', {}, l.titolo), el('small', {}, titoloCap(k.titolo).filter(Boolean).join(' · '))), undo], corpo, piede); corpo.scrollTop = 0;
      if (blocco) { const n = ora.nodi.get(blocco), q = n && (riga === undefined ? n : n.querySelector(`[data-i="${riga}"]`) || n); if (q) { corpo.scrollTop += q.getBoundingClientRect().top - corpo.getBoundingClientRect().top - corpo.clientHeight * .3; if (q !== n) q.classList.add('eccola'); } }
    }
    const saltaA = id => { const x = trovaLuogo('s/' + id); if (x) chat(x.k, x.l, 's/' + id); };
    const segnaAnnulla = () => { const b = $('annulla-battuta'); if (b) b.disabled = !ann.length; };
    function annulla() { chiudiModifica(); const x = ann.pop(); if (!x) return; salvaOk(riporta(c, x.k, x.f)); segnaAnnulla(); const b = ora.l.blocchi.find(b => b.k === x.k); if (b) { disegna(b); const n = ora.nodi.get(x.k).querySelector(`[data-i="${x.i}"]`); if (n) { n.scrollIntoView({ block: 'nearest' }); n.classList.add('eccola'); } } }
    const fa = (b, r, nuove) => { const f = foto(c, b.k); const ok = cambia(c, b.k, r, nuove); ann.push({ k: b.k, f, i: r.i }); salvaOk(ok); segnaAnnulla(); };

    function disegna(b) {
      const nodo = ora.nodi.get(b.k), l = lette(c, b), voci = [...new Set(l.filter(r => r.chi).map(r => r.chi))], destra = voci.includes(ini) ? ini : voci[1], out = [], marca = (r, p, ...figli) => { const n = el('div', p, ...figli); n.dataset.i = r.i; return n; }; let ultimo = null;
      const vicina = b.scena && storia.order[storia.order.indexOf(b.scena) + 1];
      for (const r of l) {
        if (r.tolta) { if (VISTE.includes(r.tipo)) out.push(el('p', { className: 'appunto tolta' }, el('s', {}, r.testo), btn('Rimetti', () => { const f = foto(c, b.k); salvaOk(comEra(c, b.k, r.n)); ann.push({ k: b.k, f, i: r.i }); segnaAnnulla(); disegna(b); }))); continue; }
        const tocca = classe => el('button', { type: 'button', className: classe + (r.nuova ? ' nuova' : ''), 'aria-label': `Modifica: ${r.chi ? r.chi + ': ' : ''}${r.testo}`, onclick: () => modifica(b, r.i) }, r.testo);
        if (r.tipo === 'battuta') {
          const dx = r.chi === destra, capo = r.chi !== ultimo; ultimo = r.chi;
          out.push(marca(r, { className: `riga-chat ${dx ? 'dx' : 'sx'}${capo ? ' prima' : ''}` }, volto(r.chi, r.espr, ora.l.sfondo), el('div', { className: 'detta' }, capo && el('b', { className: 'px' }, r.chi), tocca('fumetto'), r.espr && el('small', {}, (ESPR[r.espr] || r.espr).toLowerCase())))); continue;
        }
        if (r.tipo === 'narra' || r.tipo === 'titolo') { ultimo = null; out.push(marca(r, { className: 'riga-chat narra' }, tocca(r.tipo === 'titolo' ? 'racconto capo-cap' : 'racconto'))); continue; }
        if (r.tipo === 'scelta') { ultimo = null; const id = r.verso.toLowerCase().replace(/\s+/g, '_'); out.push(marca(r, { className: 'riga-chat bivio' }, el('div', { className: 'detta' }, r.se && el('small', {}, inParole(c, r.se)), tocca('fumetto')), el('button', { type: 'button', className: 'segui', 'aria-label': `Segui la scelta: ${r.testo}`, onclick: () => saltaA(id) }, Arte.icona('avanti')))); continue; }
        if (r.tipo === 'salto') { const id = r.verso.toLowerCase().replace(/\s+/g, '_'); if (id === 'citta_torna' || (!r.se && id === vicina) || !storia.scenes[id]) continue; out.push(el('button', { type: 'button', className: 'appunto', onclick: () => saltaA(id) }, `${r.se ? maiuscola(inParole(c, r.se)) + ', si va a' : 'Continua in'}: `, el('b', {}, nomeScena(c, id)))); continue; }
        if (r.tipo === 'ricordo') { const m = r.testo.match(/^rintocchi\s*([+-])\s*(\d+)/); if (m) out.push(el('p', { className: 'appunto' }, `${m[1] === '+' ? 'Si ricevono' : 'Si pagano'} ${m[2]} rintocchi`)); continue; }
        if (r.tipo === 'fine') out.push(el('p', { className: 'appunto' }, 'Finale: ', el('b', {}, r.testo)));
      }
      nodo.replaceChildren(...(out.length ? [b.testa ? el('h4', {}, b.testa) : '', ...out] : []));
    }

    // Toccata una battuta, il fumetto diventa la casella in cui si scrive. Si salva da sola mentre si scrive.
    function modifica(b, i) {
      if (aperto && aperto.b === b && aperto.i === i) return; chiudiModifica(); const r = lette(c, b).find(r => r.i === i && !r.tolta), nodo = ora.nodi.get(b.k).querySelector(`[data-i="${i}"]`); if (!r || !nodo) return;
      const quante = lette(c, b).filter(x => !x.tolta && VISTE.includes(x.tipo)).length, area = el('textarea', { value: r.testo, rows: 1, 'aria-label': r.chi ? `Battuta di ${r.chi}` : 'Testo', enterKeyHint: 'done' }), alta = () => { area.style.height = 'auto'; area.style.height = area.scrollHeight + 4 + 'px'; };
      aperto = { b, i, r, area, f: foto(c, b.k), scritto: r.t }; area.oninput = () => { alta(); clearTimeout(aperto.t); aperto.t = setTimeout(scriviOra, 500); };
      area.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); chiudiModifica(); } else if (e.key === 'Escape') { e.stopPropagation(); chiudiModifica(); } };
      const una = b.solo || r.tipo === 'titolo' || r.tipo === 'scelta', nostro = mio && r.nuova;
      const attrezzi = el('div', { className: 'attrezzi' }, btn('Fatto', () => chiudiModifica(), 'si'), !una && btn('Chi parla', () => chiParla(b, i)), !una && btn('Aggiungi', () => { chiudiModifica(); const x = lette(c, b).find(x => x.i === i && !x.tolta); fa(b, x, [x.t, componi(x.tipo === 'battuta' ? { tipo: 'battuta', chi: x.chi, espr: '', testo: '…' } : { tipo: 'narra', testo: '…' })]); disegna(b); modifica(b, i + 1); aperto.area.select(); }),
        !una && quante > 1 && btn('Togli', () => { chiudiModifica(); fa(b, lette(c, b).find(x => x.i === i && !x.tolta), []); disegna(b); avviso('Tolta. «Annulla» la rimette.'); }), nostro && btn('Com’era', () => { chiudiModifica(); const f = foto(c, b.k); salvaOk(comEra(c, b.k, r.n)); ann.push({ k: b.k, f, i }); segnaAnnulla(); disegna(b); }));
      const vecchio = nodo.querySelector('.fumetto,.racconto'); nodo.classList.add('scrive'); area.className = vecchio.className; vecchio.replaceWith(area); nodo.after(attrezzi); aperto.attrezzi = attrezzi; alta(); area.focus({ preventScroll: true }); area.setSelectionRange(area.value.length, area.value.length); const q = ora.corpo, su = nodo.getBoundingClientRect().top - q.getBoundingClientRect().top; if (su > q.clientHeight * .3) q.scrollTop += su - q.clientHeight * .2; // in alto, dove la tastiera non arriva
    }
    function scriviOra() {
      const a = aperto; if (!a) return; clearTimeout(a.t); const t = pulito(a.area.value); if (!t || t === pulito(a.r.testo)) return a.scritto !== a.r.t && t ? riscrivi(a, a.r.t) : undefined; riscrivi(a, a.b.solo ? t : componi({ ...a.r, testo: t }));
    }
    function riscrivi(a, t) { if (t === a.scritto) return; const x = lette(c, a.b).find(x => x.i === a.i && !x.tolta); salvaOk(cambia(c, a.b.k, x, [t])); a.scritto = t; }
    function chiudiModifica() {
      const a = aperto; if (!a) return; scriviOra(); aperto = null; if (!pulito(a.area.value)) avviso('Per togliere una battuta usa «Togli»'); if (foto(c, a.b.k) !== a.f) { ann.push({ k: a.b.k, f: a.f, i: a.i }); segnaAnnulla(); } if (a.area.isConnected) { a.attrezzi.remove(); disegna(a.b); }
    }
    function chiParla(b, i) {
      chiudiModifica(); const r = lette(c, b).find(x => x.i === i && !x.tolta), qui = [...new Set([b, ...ora.l.blocchi].flatMap(q => lette(c, q)).filter(x => x.chi).map(x => x.chi))], tutti = [...new Set([...c.eroi, ...(c.comparse || [])].map(u => u.nome).concat(luoghiTutti().flatMap(x => x.l === ora.l ? [] : x.l.blocchi.flatMap(q => lette(c, q).filter(y => y.chi).map(y => y.chi)))))].filter(n => !qui.includes(n)).sort((a, z) => a.localeCompare(z));
      // Chi è già in scena si sceglie dal volto, prima quelli di questa conversazione; tutti gli altri stanno in un elenco a parte.
      let nome = r.chi || ''; const altro = el('input', { maxLength: 24, placeholder: 'Nome', 'aria-label': 'Nome', hidden: true }), espr = el('select', {}, Object.entries(ESPR).map(([k, t]) => el('option', { value: k }, t))), mostra = el('span', {}), agg = () => { altro.hidden = chi.value !== '*'; espr.disabled = !nome && altro.hidden; mostra.replaceChildren(volto(altro.hidden ? nome : nomeBuono(altro.value), espr.value, ora.l.sfondo)); for (const f of facce.children) f.setAttribute('aria-pressed', altro.hidden && f.nome === nome); };
      const chi = el('select', { id: 'chi-parla', onchange: () => { nome = chi.value === '*' ? '' : chi.value || r.chi || ''; agg(); if (chi.value === '*') altro.focus(); } }, el('option', { value: '' }, 'Scegli dall’elenco'), tutti.map(n => el('option', { value: n }, n)), el('option', { value: '*' }, 'Un altro nome…'));
      const facce = el('div', { className: 'in-scena' }, [...qui, ''].map(n => { const f = el('button', { type: 'button', 'aria-label': n || 'Il racconto', onclick: () => { nome = n; chi.value = ''; agg(); } }, volto(n, '', ora.l.sfondo), el('span', {}, n || 'Il racconto')); f.nome = n; return f; }));
      espr.value = r.espr || ''; espr.onchange = altro.oninput = agg; agg();
      foglio('Chi parla', el('h3', {}, 'Già in scena'), facce, el('div', { className: 'chi-parla' }, mostra, el('div', { className: 'pila' }, el('label', {}, 'Gli altri', chi), altro, el('label', {}, 'Espressione', espr))), b.lotta && i === 0 ? el('p', { className: 'nota' }, 'In battaglia questa conversazione parte solo se chi apre bocca per primo è sulla mappa.') : '', el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Va bene', () => {
        const n = chi.value === '*' ? nomeBuono(altro.value) : nome; if (chi.value === '*' && !n) return avviso('Questo nome non va: corto, senza punti né parentesi'); chiudi(); const t = componi(n ? { tipo: 'battuta', chi: n, espr: espr.value, testo: r.testo, sottinteso: r.sottinteso && n === r.chi } : { tipo: 'narra', testo: r.testo }); if (t !== r.t) { fa(b, r, [t]); disegna(b); } if (r.testo === '…') { modifica(b, i); aperto.area.select(); } // una battuta appena aggiunta è ancora da scrivere
      }, 'si')));
    }

    // ---------- le modifiche, da rileggere, portare via o cancellare ----------
    function modifiche() {
      const l = lista(), t = () => JSON.stringify({ ritocchi: c.id, versione: 1, battute: lista() }, null, 1), copiaTesto = async () => { try { await navigator.clipboard.writeText(t()); avviso('Copiate'); } catch (e) { avviso('Copia non riuscita'); } };
      const mostra = s => { const r = leggi(s); return r.testo ? (r.chi ? r.chi + ': ' : '') + r.testo : s; };
      foglio('Le tue modifiche', el('p', { style: 'margin:0' }, l.length ? 'Valgono subito nel gioco, su questo dispositivo. La storia originale resta sotto: puoi sempre tornarci.' : 'Ancora nessuna. Tocca una battuta e riscrivila: vale subito nel gioco.'),
        l.length ? el('div', { className: 'elenco modifiche' }, l.map(x => { const q = trovaLuogo(x.k); return el('button', { type: 'button', className: 'trovata', disabled: !q || persi.includes(x), onclick: () => { chiudi(); const r = righe(c, x.k).find(r => r.n === x.n); chat(q.k, q.l, x.k, r && !r.tolta ? r.i : undefined); } }, el('small', {}, persi.includes(x) || !q ? 'Non trova più la sua battuta' : [titoloCap(q.k.titolo).filter(Boolean).join(' · '), q.l.titolo].join(' · ')), ...(x.a[0] === x.da ? [el('span', { className: 'tenue' }, 'Dopo: ' + mostra(x.da)), ...x.a.slice(1).map(t => el('span', {}, 'Aggiunta: ' + mostra(t)))] : [el('s', {}, mostra(x.da)), ...(x.a.length ? x.a.map(t => el('span', {}, mostra(t))) : [el('span', {}, 'Tolta')])])); })) : '',
        l.length ? el('div', { className: 'due' }, btn('Copia tutte', copiaTesto), btn('Salva come file', () => scarica('dialoghi-modificati.json', t()))) : '', btn('Aggiungi da un altro dispositivo', incolla), l.length ? btn('Torna ai testi originali', () => conferma('Tornare ai testi originali?', `${l.length === 1 ? 'La battuta cambiata torna' : `Le ${l.length} battute cambiate tornano`} com’era scritto nel gioco. Se non le hai copiate, si perdono.`, 'Torna agli originali', () => { azzera(); ann.length = 0; capitoli(); }), 'no') : '', btn('Chiudi', chiudi, 'si'));
    }
    function incolla() {
      const t = el('textarea', { rows: 6, placeholder: 'Incolla qui le modifiche copiate', style: 'width:100%' }), f = el('input', { type: 'file', accept: '.json,application/json', onchange: async () => { if (f.files[0]) t.value = await f.files[0].text(); } });
      foglio('Aggiungi modifiche', el('label', {}, 'Da un file', f), el('label', {}, 'Oppure incolla il testo', t), el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Aggiungi', () => { let l; try { l = JSON.parse(t.value).battute; if (!Array.isArray(l)) throw 0; } catch (e) { return avviso('Questo non è un elenco di modifiche ai dialoghi'); } const n = posa(l); salvaOk(conserva(c)); ann.length = 0; chiudi(); capitoli(); avviso(n === 1 ? 'Una modifica aggiunta' : `${n} modifiche aggiunte`); }, 'si')));
    }
    const x = dove && trovaLuogo(dove.k); if (x) chat(x.k, x.l, dove.k, dove.i); else capitoli();
  }
  const rigaDi = (c, k) => scene(c.storia).dove.get(k.slice(2))[0] + 1; // la prima riga di una scena, contata da uno
  return { avvia, apri, rigaDi, indice, blocchi, testo, righe, leggi, componi, nomeBuono, inParole, cambia, comEra, foto, riporta, posa, azzera, lista, persi: () => persi };
})();
if (typeof module !== 'undefined') module.exports = Copione; else Copione.avvia(CAMPAGNA);
