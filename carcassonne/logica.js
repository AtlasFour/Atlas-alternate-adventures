// Funzioni senza interfaccia: si provano con node tests/logica.test.js
(function (root) {
  const { CATALOGO, INCROCI } = root.CARCA;
  const MAX = 999;
  const lim = (x, a = 0, b = MAX) => Math.max(a, Math.min(b, Math.trunc(+x) || 0));
  const nuovoId = () => Math.random().toString(36).slice(2, 9);

  function statoIniziale() {
    const mie = {};
    const loro = {}; // la nuova edizione regalata agli amici
    for (const e of CATALOGO) if (!e.ed) mie[e.id] = { ed: 'c2', via: [] }; else if (['torri25', 'messaggeri25', 'tornei25', 'circo25'].includes(e.id)) loro[e.id] = { ed: e.ed, via: [] };
    return {
      v: 1,
      collezioni: [{ id: 'casa', nome: 'Casa nostra', poss: mie }, { id: 'amici', nome: 'Amici', poss: loro }],
      extra: [], note: {}, amici: [], storico: [],
      partita: {
        col: ['casa'], moduli: ['base', 'fiume', 'abate', 'loc-tess', 'loc-grande'],
        gioc: [{ id: 'g1', nome: 'Giocatore 1', col: 1 }, { id: 'g2', nome: 'Giocatore 2', col: 0 }],
        log: [], beni: {}, segni: {}, spunte: {}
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
    const senza = ['fiume', 'con-fiume', 'con-conte', 'nebbie', 'te-tornei', 'as-assedio'].some(i => mod.some(m => m.id === i)) && mod.some(m => m.id === 'base');
    const tess = mod.reduce((t, m) => t + (m.tess || 0), 0) - (senza ? 1 : 0); // la tessera iniziale torna nella scatola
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
    if (s.partita.gioc.length > 5 && !disponibili(s).some(d => d.moduli.some(m => m.id === 'loc-sesto' || m.id === 'lo5-sesto'))) a.push('In 6 serve il sesto colore, che sta in Locande e Cattedrali.');
    const eds = new Set(att.flatMap(d => d.eds));
    const nomi = id => (att.find(d => d.esp.id === id && d.moduli.length) || { esp: {} }).esp.nome;
    for (const [v, n] of root.CARCA.COPPIE) if (nomi(v) && nomi(n)) a.push(`«${nomi(v)}» e «${nomi(n)}» sono la vecchia e la nuova versione dello stesso numero: giocatene una sola.`);
    if (eds.size > 1) a.push('Edizioni miste: confronta i dorsi delle tessere prima di mescolarle.');
    return a;
  }

  // Sceglie espansioni intere a caso senza superare il limite di tessere.
  function aCaso(s, limite, caso = Math.random) {
    const d = disponibili(s), out = d.filter(x => x.esp.id === 'base').flatMap(x => x.moduli);
    let tot = out.reduce((t, m) => t + (m.tess || 0), 0);
    const resto = d.filter(x => x.esp.id !== 'base').map(x => [caso(), x]).sort((a, b) => a[0] - b[0]);
    const presi = new Set(), doppio = id => root.CARCA.COPPIE.some(([v, n]) => (id === v && presi.has(n)) || (id === n && presi.has(v)));
    for (const [, x] of resto) {
      if (doppio(x.esp.id)) continue; // mai vecchia e nuova versione insieme
      const t = x.moduli.reduce((k, m) => k + (m.tess || 0), 0);
      if (tot + t <= limite) { presi.add(x.esp.id); out.push(...x.moduli); tot += t; }
    }
    return out.map(m => m.id);
  }

  // Punti di una zona. o: n, stemmi, completa, locanda, cattedrale, mago, strega, vigne, maiale, castelli, ponti, nuova (locande del 2025)
  function punti(tipo, o) {
    const n = lim(o.n), st = lim(o.stemmi), cast = lim(o.castelli);
    let p;
    if (tipo === 'strada') p = (o.locanda ? (o.completa ? 2 * n : o.nuova ? n : 0) : n) + lim(o.ponti) * (o.completa ? 3 : 1);
    else if (tipo === 'citta') p = o.cattedrale ? (o.completa ? 3 * (n + st) : o.nuova ? n + st : 0) : (o.completa ? 2 : 1) * (n + st);
    else if (tipo === 'monastero') return o.completa ? 9 + 3 * lim(o.vigne, 0, 8) : 1 + Math.min(8, n);
    else if (tipo === 'campo') return n * (o.maiale ? 4 : 3) + cast * (o.maiale ? 5 : 4);
    else if (tipo === 'fienile') return n * 4 + cast * 5;
    else if (tipo === 'oro') return n * (n > 9 ? 4 : n > 6 ? 3 : n > 3 ? 2 : 1);
    else return lim(o.n, -MAX);
    if (o.mago) p += n; // anche su locanda o cattedrale incompleta
    if (p && o.strega) p = Math.ceil(p / 2);
    return p;
  }

  // Dopo un punteggio: la figura è da sola sullo 0 o su un multiplo di 5?
  function messaggio(s, id, m) {
    const c = f => ((totale(s, f[0], f[1]) % 50) + 50) % 50, qui = c([id, m]);
    return qui % 5 === 0 && !s.partita.gioc.some(g => g.id !== id && [false, true].some(x => c([g.id, x]) === qui));
  }

  // Regole visibili di un modulo, tolte quelle superate da altri moduli in gioco.
  function regole(s, m, tutte) {
    const on = new Set(tutte ? [] : attivi(s).flatMap(d => d.moduli.map(x => x.id)));
    return m.regole.filter(r => !(r[2] || []).some(i => on.has(i)));
  }

  // fig: undefined = totale, false = segnapunti, true = messaggera
  const totale = (s, id, fig) => s.partita.log.reduce((t, r) => t + (r.g.includes(id) && (fig === undefined || !!r.m === fig) ? r.p : 0), 0);

  // Posizioni in classifica con pari merito: [{ g, p, pos }]
  function ordine(s) {
    const v = s.partita.gioc.map(g => ({ g, p: totale(s, g.id) })).sort((a, b) => b.p - a.p);
    return v.map(x => ({ ...x, pos: v.findIndex(y => y.p === x.p) + 1 }));
  }

  // Bonus finali dai beni raccolti e da re e predone.
  function bonus(s) {
    const P = s.partita, on = new Set(attivi(s).flatMap(d => d.moduli.map(m => m.id))), out = [];
    const b = (g, k) => lim((P.beni[g.id] || {})[k]);
    if (on.has('mer-merci') || on.has('co5-merci')) for (const [k, t] of [['vino', on.has('mer-merci') ? 'Vino' : 'Pollo'], ['grano', 'Grano'], ['stoffa', 'Stoffa']]) {
      const max = Math.max(0, ...P.gioc.map(g => b(g, k)));
      if (max) out.push({ g: P.gioc.filter(g => b(g, k) === max).map(g => g.id), p: 10, che: t });
    }
    if (on.has('oro')) for (const g of P.gioc) if (b(g, 'oro')) out.push({ g: [g.id], p: punti('oro', { n: b(g, 'oro') }), che: 'Lingotti' });
    if (on.has('predoni')) for (const g of P.gioc) if (b(g, 'pred')) out.push({ g: [g.id], p: 3, che: 'Predone rimasto' });
    if (on.has('con-re')) for (const [k, t] of [['re', 'Re'], ['ladro', 'Predone']]) {
      const x = P.segni[k];
      if (x && P.gioc.some(g => g.id === x.g) && lim(x.n)) out.push({ g: [x.g], p: lim(x.n), che: t });
    }
    return out.map(r => ({ ...r, fin: true }));
  }

  // Classifica di sempre, per nome.
  function classifica(storico) {
    const m = new Map();
    for (const p of storico) {
      const max = Math.max(...p.gioc.map(g => g.p));
      for (const g of p.gioc) {
        const k = g.nome.trim().toLowerCase(), r = m.get(k) || { nome: g.nome.trim(), partite: 0, vinte: 0, tot: 0, max: -Infinity };
        r.partite++; r.tot += g.p; r.max = Math.max(r.max, g.p); if (g.p === max) r.vinte++;
        m.set(k, r);
      }
    }
    return [...m.values()].map(r => ({ ...r, media: Math.round(r.tot / r.partite) })).sort((a, b) => b.vinte - a.vinte || b.media - a.media);
  }

  // Ricerca senza accenti: devono comparire tutte le parole.
  const norma = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const trova = (testo, q) => { const t = norma(testo); return norma(q).split(/\s+/).every(w => t.includes(w)); };

  // Accetta solo un backup con la forma attesa; altrimenti lancia un errore.
  function leggiBackup(testo) {
    const s = JSON.parse(testo), arr = Array.isArray, str = (x, n = 80) => typeof x === 'string' && x.length <= n;
    const obj = x => !!x && typeof x === 'object' && !arr(x), num = Number.isFinite;
    const pezzi = v => v === undefined || arr(v) && v.every(x => arr(x) && num(x[0]) && str(x[1]));
    const colore = c => Number.isInteger(c) && !!root.CARCA.COLORI[c];
    const strs = v => arr(v) && v.every(x => str(x));
    const modulo = m => obj(m) && str(m.id) && str(m.nome) && (m.tess === undefined || num(m.tess)) && pezzi(m.g) && pezzi(m.c) &&
      arr(m.regole) && m.regole.every(r => arr(r) && root.CARCA.FASI[r[0]] && str(r[1], 2000) && r[2] === undefined);
    if (!obj(s) || !obj(s.partita)) throw new Error('formato');
    s.amici ??= []; s.storico ??= []; s.partita.beni ??= {}; s.partita.segni ??= {}; s.partita.spunte ??= {};
    const P = s.partita;
    const ok = s.v === 1 && arr(s.collezioni) && s.collezioni.length &&
      s.collezioni.every(c => obj(c) && str(c.id) && str(c.nome) && obj(c.poss) && Object.values(c.poss).every(p => obj(p) && str(p.ed) && root.CARCA.EDIZIONI[p.ed] && strs(p.via))) &&
      arr(s.extra) && s.extra.every(e => obj(e) && str(e.id) && str(e.nome) && str(e.gruppo) && arr(e.moduli) && e.moduli.every(modulo)) &&
      obj(s.note) && Object.values(s.note).every(n => str(n, 20000)) && strs(P.col) && strs(P.moduli) &&
      arr(P.gioc) && P.gioc.length <= 6 && P.gioc.every(g => obj(g) && str(g.id) && str(g.nome) && colore(g.col)) &&
      arr(P.log) && P.log.every(r => obj(r) && strs(r.g) && num(r.p) && str(r.che)) &&
      obj(P.beni) && Object.values(P.beni).every(b => obj(b) && Object.values(b).every(num)) &&
      obj(P.segni) && Object.values(P.segni).every(x => obj(x) && str(x.g) && num(x.n)) && obj(P.spunte) &&
      arr(s.amici) && s.amici.every(a => obj(a) && str(a.nome) && colore(a.col)) &&
      arr(s.storico) && s.storico.every(p => obj(p) && str(p.id) && num(p.t) && num(p.tess) && strs(p.esp) && arr(p.gioc) && p.gioc.length && p.gioc.every(g => obj(g) && str(g.nome) && colore(g.col) && num(g.p)));
    if (!ok) throw new Error('formato');
    return s;
  }

  root.LOGICA = { lim, nuovoId, statoIniziale, catalogo, disponibili, attivi, riepilogo, incroci, avvisi, aCaso, punti, regole, totale, messaggio, ordine, bonus, classifica, trova, leggiBackup };
})(typeof window !== 'undefined' ? window : globalThis);
