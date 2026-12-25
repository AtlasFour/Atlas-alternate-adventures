// Funzioni senza interfaccia: si provano con node tests/logica.test.js
(function (root) {
  const { CATALOGO, INCROCI } = root.CARCA;
  const nuovoId = () => Math.random().toString(36).slice(2, 9);

  function statoIniziale() {
    const mie = {};
    for (const e of CATALOGO) if (e.gruppo !== 'Altre edizioni') mie[e.id] = { ed: 'c2', via: [] };
    return {
      v: 1,
      collezioni: [{ id: 'casa', nome: 'Casa nostra', poss: mie }, { id: 'amici', nome: 'Amici', poss: {} }],
      extra: [], note: {},
      partita: {
        col: ['casa'], moduli: ['base', 'fiume', 'abate', 'loc-tess', 'loc-grande'],
        gioc: [{ id: 'g1', nome: 'Giocatore 1', col: 1 }, { id: 'g2', nome: 'Giocatore 2', col: 0 }],
        log: []
      }
    };
  }

  const catalogo = s => CATALOGO.concat(s.extra);

  // Espansioni disponibili unendo le collezioni scelte: [{ esp, eds, moduli }]
  function disponibili(s) {
    const cols = s.collezioni.filter(c => s.partita.col.includes(c.id));
    return catalogo(s).map(esp => {
      const p = cols.map(c => c.poss[esp.id]).filter(Boolean);
      return { esp, eds: [...new Set(p.map(x => x.ed))], moduli: esp.moduli.filter(m => p.some(x => !x.via.includes(m.id))) };
    }).filter(d => d.moduli.length);
  }

  function attivi(s) {
    const on = new Set(s.partita.moduli);
    return disponibili(s).map(d => ({ ...d, moduli: d.moduli.filter(m => on.has(m.id)) })).filter(d => d.moduli.length);
  }

  function riepilogo(s) {
    const mod = attivi(s).flatMap(d => d.moduli);
    const n = s.partita.gioc.length;
    const tess = mod.reduce((t, m) => t + (m.tess || 0), 0);
    return {
      tess, aTesta: n ? Math.floor(tess / n) : 0,
      giocatore: mod.flatMap(m => m.g || []), comuni: mod.flatMap(m => m.c || [])
    };
  }

  function incroci(s) {
    const on = new Set(attivi(s).flatMap(d => d.moduli.map(m => m.id)));
    return INCROCI.filter(([ids]) => ids.every(i => on.has(i))).map(x => x[1]);
  }

  function avvisi(s) {
    const a = [], att = attivi(s), on = new Set(att.flatMap(d => d.moduli.map(m => m.id)));
    if (!on.has('base')) a.push('Manca il gioco base.');
    if (s.partita.gioc.length > 5 && !on.has('loc-sesto')) a.push('In 6 serve il modulo «Sesto giocatore» di Locande e Cattedrali.');
    const eds = new Set(att.flatMap(d => d.eds));
    if (eds.size > 1) a.push('Edizioni miste: confronta i dorsi delle tessere prima di mescolarle.');
    return a;
  }

  // Sceglie espansioni intere a caso senza superare il limite di tessere.
  function aCaso(s, limite, caso = Math.random) {
    const d = disponibili(s), out = d.filter(x => x.esp.id === 'base').flatMap(x => x.moduli);
    let tot = out.reduce((t, m) => t + (m.tess || 0), 0);
    const resto = d.filter(x => x.esp.id !== 'base').map(x => [caso(), x]).sort((a, b) => a[0] - b[0]);
    for (const [, x] of resto) {
      const t = x.moduli.reduce((k, m) => k + (m.tess || 0), 0);
      if (tot + t <= limite) { out.push(...x.moduli); tot += t; }
    }
    return out.map(m => m.id);
  }

  // Punti di una zona. o: n, stemmi, completa, locanda, cattedrale, mago, strega, vigne, maiale, castelli
  function punti(tipo, o) {
    const n = Math.max(0, o.n | 0), st = Math.max(0, o.stemmi | 0);
    let p;
    if (tipo === 'strada') p = o.locanda ? (o.completa ? 2 * n : 0) : n;
    else if (tipo === 'citta') p = o.cattedrale ? (o.completa ? 3 * (n + st) : 0) : (o.completa ? 2 : 1) * (n + st);
    else if (tipo === 'monastero') return o.completa ? 9 + 3 * (o.vigne | 0) : 1 + Math.min(8, n);
    else if (tipo === 'campo') return n * (o.maiale ? 4 : 3) + (o.castelli | 0) * (o.maiale ? 5 : 4);
    else if (tipo === 'fienile') return n * 4 + (o.castelli | 0) * 5;
    else if (tipo === 'oro') return n * (n > 9 ? 4 : n > 6 ? 3 : n > 3 ? 2 : 1);
    else return o.n | 0;
    if (p && o.mago) p += n;
    if (p && o.strega) p = Math.ceil(p / 2);
    return p;
  }

  const totale = (s, id) => s.partita.log.reduce((t, r) => t + (r.g.includes(id) ? r.p : 0), 0);

  // Accetta solo un backup con la forma attesa; altrimenti lancia un errore.
  function leggiBackup(testo) {
    const s = JSON.parse(testo), str = x => typeof x === 'string', arr = Array.isArray;
    const ok = s && s.v === 1 && arr(s.collezioni) && s.collezioni.length &&
      s.collezioni.every(c => str(c.id) && str(c.nome) && c.poss && Object.values(c.poss).every(p => str(p.ed) && arr(p.via))) &&
      arr(s.extra) && s.extra.every(e => str(e.id) && str(e.nome) && arr(e.moduli) && e.moduli.every(m => str(m.id) && str(m.nome) && arr(m.regole) && m.regole.every(r => arr(r) && str(r[1])))) &&
      s.note && typeof s.note === 'object' && s.partita && arr(s.partita.col) && arr(s.partita.moduli) &&
      arr(s.partita.gioc) && s.partita.gioc.every(g => str(g.id) && str(g.nome) && root.CARCA.COLORI[g.col]) &&
      arr(s.partita.log) && s.partita.log.every(r => arr(r.g) && Number.isFinite(r.p) && str(r.che));
    if (!ok) throw new Error('formato');
    return s;
  }

  root.LOGICA = { nuovoId, statoIniziale, catalogo, disponibili, attivi, riepilogo, incroci, avvisi, aCaso, punti, totale, leggiBackup };
})(typeof window !== 'undefined' ? window : globalThis);
