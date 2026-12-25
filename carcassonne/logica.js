// Funzioni senza interfaccia: si provano con node tests/logica.test.js
(function (root) {
  const { CATALOGO, INCROCI, CONTRO, VARIANTI, EDIZIONI: EDR } = root.CARCA;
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
        col: ['casa'], moduli: ['base', 'fiume', 'abate', 'loc-tess', 'loc-grande'], solo: [],
        gioc: [{ id: 'g1', nome: 'Giocatore 1', col: 1 }, { id: 'g2', nome: 'Giocatore 2', col: 0 }],
        log: [], beni: {}, segni: {}, spunte: {}, regEd: '', regEsp: {}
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

  // Il fiume e la base non si possono giocare senza le loro regole.
  const puoSolo = m => m.tess > 0 && m.regole.length > 0 && !['base', 'fiume', 'con-fiume', 'nebbie'].includes(m.id);

  // Parti in gioco. Quelle in "solo" danno le tessere al mazzo, ma niente pezzi né regole.
  function attivi(s) {
    const on = new Set(s.partita.moduli), solo = new Set(s.partita.solo);
    return disponibili(s).map(d => ({ ...d, moduli: d.moduli.filter(m => on.has(m.id)).map(m => solo.has(m.id) && puoSolo(m) ? { ...m, g: [], c: [], regole: [], solo: true } : m) })).filter(d => d.moduli.length);
  }
  // Edizione delle regole: quella scelta per l'espansione, poi quella della partita, poi quella stampata sulla scatola.
  const PARTI = new Map(CATALOGO.flatMap(e => e.moduli.map(m => [m.id, { esp: e, m }])));
  const natia = esp => esp.ed || 'c2';
  const scatole = (s, id) => [...new Set(s.collezioni.filter(c => s.partita.col.includes(c.id)).map(c => c.poss[id]?.ed).filter(Boolean))];
  function edVoluta(s, esp) {
    const eds = scatole(s, esp.id);
    return s.partita.regEsp[esp.id] || s.partita.regEd || (!eds.length || eds.includes(natia(esp)) ? natia(esp) : eds[0]);
  }
  // Regole di una parte in un'edizione, o null se lì non esiste. id = parte di cui valgono le regole.
  function inEdizione(id, ed) {
    const { esp, m } = PARTI.get(id), v = (VARIANTI[id] || {})[ed];
    if (ed === natia(esp) || v === '=') return { id, regole: m.regole };
    if (!v) return null;
    if (typeof v === 'object') return { id: v.id || id, regole: v.regole || v, cambiate: true };
    const g = inEdizione(v, ed); // della gemella non serve la preparazione: le tessere sono quelle della nostra scatola
    return { id: g.id, regole: m.regole.filter(r => r[0] === 'prep').concat(g.regole.filter(r => r[0] !== 'prep')), gemella: true };
  }
  function versione(s, m) {
    const p = PARTI.get(m.id); if (!p) return { id: m.id, regole: m.regole };
    const vuole = edVoluta(s, p.esp), v = inEdizione(m.id, vuole);
    return v ? { ...v, ed: vuole } : { id: m.id, regole: p.m.regole, ed: natia(p.esp), manca: vuole };
  }
  // Edizioni tra cui si può scegliere per un'espansione.
  const scelteEd = esp => Object.keys(EDR).filter(k => k === natia(esp) || esp.moduli.some(m => (VARIANTI[m.id] || {})[k]));
  const edDi = (s, id) => versione(s, PARTI.get(id).m).ed;

  // Parti in gioco con le loro regole. Se valgono quelle della parte gemella, c'è il suo id.
  const accesi = s => new Set(attivi(s).flatMap(d => d.moduli.filter(m => !m.solo).map(m => versione(s, m).id)));

  function riepilogo(s) {
    const mod = attivi(s).flatMap(d => d.moduli);
    const n = s.partita.gioc.length;
    const senza = ['fiume', 'con-fiume', 'con-conte', 'nebbie', 'te-tornei', 'as-assedio'].some(i => mod.some(m => m.id === i && !m.solo)) && mod.some(m => m.id === 'base');
    const tess = mod.reduce((t, m) => t + (m.tess || 0), 0) - (senza ? 1 : 0); // la tessera iniziale torna nella scatola
    return {
      tess, aTesta: n ? Math.floor(tess / n) : 0,
      fiume: mod.reduce((t, m) => t + (['fiume', 'con-fiume'].includes(m.id) ? m.tess : 0), 0), iniziale: !senza && mod.some(m => m.id === 'base') ? 1 : 0, // non si mescolano
      giocatore: mod.flatMap(m => m.g || []), comuni: mod.flatMap(m => m.c || [])
    };
  }

  function incroci(s) {
    const on = accesi(s);
    const c = i => i.split('|').some(x => on.has(x));
    return INCROCI.filter(([ids, , no]) => ids.every(c) && !(no && edDi(s, ids[0]) === no)).map(x => x[1]);
  }

  function avvisi(s) {
    const a = [], att = attivi(s), on = new Set(att.flatMap(d => d.moduli.map(m => m.id)));
    if (!on.has('base')) a.push('Manca il gioco base.');
    if (s.partita.gioc.length > 5 && !disponibili(s).some(d => d.moduli.some(m => m.id === 'loc-sesto' || m.id === 'lo5-sesto'))) a.push('In 6 serve il sesto colore, che sta in Locande e Cattedrali.');
    for (const d of att) for (const m of d.moduli) {
      const x = root.CARCA.SERVE[m.id];
      if (x && !on.has(x)) a.push(`«${m.nome}» usa le tessere di «${d.esp.moduli.find(y => y.id === x).nome}»: mettile in gioco.`);
    }
    for (const [ids, t] of CONTRO) if (ids.every(i => att.some(d => d.moduli.some(m => m.id === i && !m.solo)))) a.push(t);
    const eds = new Set(att.flatMap(d => d.eds));
    const nomi = id => (att.find(d => d.esp.id === id && d.moduli.length) || { esp: {} }).esp.nome;
    for (const [v, n] of root.CARCA.COPPIE) if (nomi(v) && nomi(n)) a.push(`«${nomi(v)}» e «${nomi(n)}» sono la vecchia e la nuova versione dello stesso numero: giocatene una sola.`);
    if (eds.size > 1) a.push('Edizioni miste: confronta i dorsi delle tessere prima di mescolarle.');
    return a;
  }

  // Sorteggia le singole parti senza superare il limite di tessere.
  function aCaso(s, limite, caso = Math.random) {
    const tutte = disponibili(s).flatMap(d => d.moduli.map(m => ({ m, e: d.esp.id }))), t = m => m.tess || 0;
    const out = tutte.filter(x => x.e === 'base').map(x => x.m), presi = new Set(), ids = new Set(out.map(m => m.id));
    let tot = out.reduce((k, m) => k + t(m), 0);
    const doppio = id => root.CARCA.COPPIE.some(([v, n]) => (id === v && presi.has(n)) || (id === n && presi.has(v)));
    const resto = tutte.filter(x => x.e !== 'base').map(x => [caso(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    for (const { m, e } of resto) {
      const serve = tutte.find(x => x.m.id === root.CARCA.SERVE[m.id] && !ids.has(x.m.id)), nuovi = serve ? [serve.m, m] : [m];
      if (ids.has(m.id) || doppio(e) || CONTRO.some(([x]) => x.includes(m.id) && x.some(y => ids.has(y))) || (root.CARCA.SERVE[m.id] && !serve && !ids.has(root.CARCA.SERVE[m.id]))) continue; // mai vecchia e nuova versione insieme
      if (/-sesto$/.test(m.id) ? s.partita.gioc.length < 6 : !t(m) && caso() > .35) continue; // i pezzi senza tessere non riempiono il mazzo: ne esce circa uno su tre
      const n = nuovi.reduce((k, x) => k + t(x), 0);
      if (tot + n > limite) continue;
      tot += n; presi.add(e); for (const x of nuovi) { ids.add(x.id); out.push(x); }
    }
    return out.map(m => m.id);
  }

  // Nomi da mostrare: l'espansione se è in gioco intera, altrimenti le sue parti.
  function inGioco(s) {
    return attivi(s).flatMap(d => {
      const nome = d.esp.nome, tess = d.esp.moduli.filter(m => m.tess).length;
      if (d.moduli.every(m => m.solo) && d.moduli.length === tess) return [nome + ' (solo tessere)'];
      return d.moduli.length === d.esp.moduli.length && !d.moduli.some(m => m.solo) ? [nome] : d.moduli.map(m => m.nome + (m.solo ? ' (solo tessere)' : ''));
    });
  }

  // Punti di una zona. o: n, stemmi, completa, locanda, cattedrale, mago, strega, vigne, maiale, castelli, ponti, nuova (locande del 2025), piccola (città da 2 tessere della prima edizione)
  function punti(tipo, o) {
    const n = lim(o.n), st = lim(o.stemmi), cast = lim(o.castelli);
    let p;
    if (tipo === 'strada') p = (o.locanda ? (o.completa ? 2 * n : o.nuova ? n : 0) : n) + lim(o.ponti) * (o.completa ? 3 : 1);
    else if (tipo === 'citta' && o.piccola && o.completa && n === 2 && !o.cattedrale) p = 2 + st;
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

  // Dopo un punteggio: la figura è sullo 0 o su un multiplo di 5? Con le regole 2017 deve anche essere da sola.
  function messaggio(s, id, m) {
    const c = f => ((totale(s, f[0], f[1]) % 50) + 50) % 50, qui = c([id, m]);
    return qui % 5 === 0 && (edDi(s, 'messaggi') !== 'c2' || !s.partita.gioc.some(g => g.id !== id && [false, true].some(x => c([g.id, x]) === qui)));
  }

  // Regole visibili di un modulo, tolte quelle superate da altri moduli in gioco.
  function regole(s, m, tutte) {
    if (m.solo) return [];
    const on = tutte ? new Set() : accesi(s);
    return versione(s, m).regole.filter(r => !(r[2] || []).some(i => on.has(i)));
  }

  // fig: undefined = totale, false = segnapunti, true = messaggera
  const totale = (s, id, fig) => s.partita.log.reduce((t, r) => t + (r.g.includes(id) && (fig === undefined || !!r.m === fig) ? r.p : 0), 0);

  // Posizioni in classifica con pari merito: [{ g, p, pos }]. conBonus = totale finale.
  function ordine(s, conBonus) {
    const b = conBonus ? bonus(s) : [];
    const v = s.partita.gioc.map(g => ({ g, p: totale(s, g.id) + b.reduce((t, r) => t + (r.g.includes(g.id) ? r.p : 0), 0) })).sort((a, b) => b.p - a.p);
    return v.map(x => ({ ...x, pos: v.findIndex(y => y.p === x.p) + 1 }));
  }

  // Bonus finali dai beni raccolti e da re e predone.
  function bonus(s) {
    const P = s.partita, on = accesi(s), out = [];
    const b = (g, k) => lim((P.beni[g.id] || {})[k]);
    if (on.has('mer-merci') || on.has('co5-merci')) for (const [k, t] of [['vino', on.has('mer-merci') ? 'Vino' : 'Pollo'], ['grano', 'Grano'], ['stoffa', 'Stoffa']]) {
      const max = Math.max(0, ...P.gioc.map(g => b(g, k)));
      if (max) out.push({ g: P.gioc.filter(g => b(g, k) === max).map(g => g.id), p: 10, che: t });
    }
    if (on.has('oro')) for (const g of P.gioc) if (b(g, 'oro')) out.push({ g: [g.id], p: punti('oro', { n: b(g, 'oro') }), che: 'Lingotti' });
    if (on.has('predoni') && edDi(s, 'predoni') !== 'c1') for (const g of P.gioc) if (b(g, 'pred')) out.push({ g: [g.id], p: 3, che: 'Predone rimasto' });
    if (on.has('con-re')) for (const [k, t] of [['re', 'Re'], ['ladro', 'Tessera predone']]) {
      const x = P.segni[k];
      if (x && P.gioc.some(g => g.id === x.g) && lim(x.n)) out.push({ g: [x.g], p: lim(x.n), che: t });
    }
    return out;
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

  // Ricerca senza accenti: devono comparire tutte le parole, al singolare o al plurale.
  const SINONIMI = { pareggio: 'parita', pareggi: 'parita', pari: 'parita', prato: 'campo', prati: 'campo', pedina: 'meeple', pedine: 'meeple', omino: 'meeple', omini: 'meeple', chiesa: 'monastero', castello: 'castell', bandiera: 'stemma', scudo: 'stemma', ladro: 'predon', fattore: 'contadin' };
  const VUOTE = new Set('il lo la i gli le un uno una di a da in con su per e o che chi come cosa quando quanto quanti quale vale valgono si puo posso del della dei delle al alla nel nella sul sulla'.split(' '));
  const radice = w => { w = SINONIMI[w] || w; return w.length > 4 ? w.replace(/[aeio]+$/, '') : w; };
  const norma = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const trova = (testo, q) => { const t = norma(testo); const p = norma(q).split(/[^a-z0-9]+/).filter(Boolean), u = p.filter(w => !VUOTE.has(w)); return (u.length ? u : p).every(w => t.includes(w) || t.includes(radice(w))); };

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
    s.amici ??= []; s.storico ??= []; s.partita.beni ??= {}; s.partita.segni ??= {}; s.partita.spunte ??= {}; s.partita.solo ??= []; s.partita.regEd ??= ''; s.partita.regEsp ??= {};
    const P = s.partita;
    const ok = s.v === 1 && arr(s.collezioni) && s.collezioni.length &&
      s.collezioni.every(c => obj(c) && str(c.id) && str(c.nome) && obj(c.poss) && Object.values(c.poss).every(p => obj(p) && str(p.ed) && root.CARCA.EDIZIONI[p.ed] && strs(p.via))) &&
      arr(s.extra) && s.extra.every(e => obj(e) && str(e.id) && str(e.nome) && str(e.gruppo) && arr(e.moduli) && e.moduli.every(modulo)) &&
      obj(s.note) && Object.values(s.note).every(n => str(n, 20000)) && strs(P.col) && strs(P.moduli) && strs(P.solo) &&
      arr(P.gioc) && P.gioc.length <= 6 && P.gioc.every(g => obj(g) && str(g.id) && str(g.nome) && colore(g.col)) &&
      arr(P.log) && P.log.every(r => obj(r) && strs(r.g) && num(r.p) && str(r.che) && (r.i === undefined || str(r.i)) && (r.da === undefined || str(r.da))) &&
      obj(P.beni) && Object.values(P.beni).every(b => obj(b) && Object.values(b).every(num)) &&
      obj(P.segni) && Object.values(P.segni).every(x => obj(x) && str(x.g) && num(x.n)) && obj(P.spunte) &&
      (P.regEd === '' || Object.hasOwn(EDR, P.regEd)) && obj(P.regEsp) && Object.values(P.regEsp).every(x => typeof x === 'string' && Object.hasOwn(EDR, x)) &&
      arr(s.amici) && s.amici.every(a => obj(a) && str(a.nome) && colore(a.col)) &&
      arr(s.storico) && s.storico.every(p => obj(p) && str(p.id) && num(p.t) && num(p.tess) && strs(p.esp) && arr(p.gioc) && p.gioc.length && p.gioc.every(g => obj(g) && str(g.nome) && colore(g.col) && num(g.p)));
    if (!ok) throw new Error('formato');
    P.log = P.log.filter(r => !r.fin); // prima i bonus finali si aggiungevano alle mosse; ora si calcolano sempre
    for (const r of P.log) r.i ??= nuovoId();
    // Gli appunti erano per espansione, ora sono per parte.
    for (const e of CATALOGO) if (s.note[e.id] !== undefined && !e.moduli.some(m => m.id === e.id)) {
      for (const m of e.moduli) s.note[m.id] ||= s.note[e.id];
      delete s.note[e.id];
    }
    return s;
  }

  // Applica alla partita una mossa, anche arrivata da un altro telefono. da = giocatore che la manda, '' = chi ospita.
  function applica(s, a, da) {
    const P = s.partita, c = id => typeof id === 'string' && P.gioc.some(g => g.id === id), testo = (x, n) => typeof x === 'string' && x.trim() && x.length <= n;
    if (!a || typeof a !== 'object') return false;
    if (a.t === 'segna') {
      const r = a.righe;
      if (!Array.isArray(r) || !r.length || r.length > 3 || !r.every(x => x && Array.isArray(x.g) && x.g.length && x.g.every(c) && new Set(x.g).size === x.g.length && Number.isInteger(x.p) && Math.abs(x.p) <= 9999 && testo(x.che, 80) && testo(x.i, 20))) return false;
      for (const x of r) if (!P.log.some(y => y.i === x.i)) P.log.push({ i: x.i, g: [...x.g], p: x.p, che: x.che, ...(x.m === true ? { m: true } : {}), ...(da ? { da } : {}) });
      return true;
    }
    if (a.t === 'togli') {
      if (!Array.isArray(a.ids)) return false;
      const n = P.log.length; P.log = P.log.filter(r => !(a.ids.includes(r.i) && (!da || r.da === da))); return P.log.length < n;
    }
    if (a.t === 'bene') { if (!c(a.g) || (da && a.g !== da) || !['vino', 'grano', 'stoffa', 'oro', 'pred'].includes(a.k)) return false; (P.beni[a.g] ??= {})[a.k] = lim(a.n); return true; }
    if (a.t === 'segno') { if (!['re', 'ladro'].includes(a.k) || (a.g !== '' && !c(a.g))) return false; P.segni[a.k] = { g: a.g, n: lim(a.n) }; return true; }
    if (a.t === 'nuovo') {
      if (!testo(a.id, 20) || !testo(a.nome, 30) || P.gioc.length >= 6 || P.gioc.some(g => g.id === a.id)) return false;
      const usati = P.gioc.map(g => g.col); P.gioc.push({ id: a.id, nome: a.nome.trim(), col: root.CARCA.COLORI.findIndex((_, k) => !usati.includes(k)) }); return true;
    }
    return false;
  }

  root.LOGICA = { natia, versione, edVoluta, edDi, scelteEd, puoSolo, accesi, applica, lim, nuovoId, statoIniziale, catalogo, disponibili, attivi, riepilogo, incroci, avvisi, aCaso, inGioco, punti, regole, totale, messaggio, ordine, bonus, classifica, trova, leggiBackup };
})(typeof window !== 'undefined' ? window : globalThis);
