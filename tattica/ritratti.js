// Ritratti dei dialoghi: chi ha quale volto, e i disegni pronti. A disegnare è ritratti-motore.js, a partire dalle ricette di ritratti-ricette.js.
// Una ricetta sono solo parole, numeri e colori: per questo i volti sono tutti della stessa mano, compresi quelli fatti con l'editor.
const Ritratti = (() => {
  // Tutto quello che si può scegliere, con il nome che si legge nell'editor. Serve anche a scartare i testi incollati che non vanno.
  const VOCI = {
    specie: { umano: 'Umano', elfo: 'Elfo', nano: 'Nano', bimbo: 'Bambino', bruma: 'Bruma', teschio: 'Teschio' },
    occhi: { normali: 'Normali', grandi: 'Grandi', stretti: 'Stretti', duri: 'Duri', stanchi: 'Stanchi', ridenti: 'Ridenti' },
    ciglia: { dritte: 'Dritte', severe: 'Severe', tristi: 'Tristi', alte: 'Alte', arco: 'Ad arco' },
    naso: { piccolo: 'Piccolo', dritto: 'Dritto', lungo: 'Lungo', grosso: 'Grosso', adunco: 'Adunco' },
    bocca: { neutra: 'Neutra', ferma: 'Ferma', sorriso: 'Sorriso', mezza: 'Mezzo sorriso', riso: 'Risata', broncio: 'Broncio', piena: 'Piena', piccola: 'Piccola' },
    segni: { cicatrice: 'Cicatrice', lentiggini: 'Lentiggini', rughe: 'Rughe', occhiaie: 'Occhiaie', benda: 'Benda', pittura: 'Pittura' },
    taglio: { spazzola: 'Corti', ciuffo: 'Ciuffo', arruffati: 'Arruffati', ricci: 'Ricci', caschetto: 'Caschetto', tirati: 'Tirati', lunghi: 'Lunghi', criniera: 'Criniera', cresta: 'Cresta', calvo: 'Stempiato', nessuno: 'Rasato' },
    coda: { '': 'Nessuna', bassa: 'Bassa', alta: 'Alta', treccia: 'Treccia', crocchia: 'Crocchia' },
    barba: { nessuna: 'Nessuna', ombra: 'Incolta', pizzo: 'Pizzo', piena: 'Piena', lunga: 'Lunga', fluente: 'Lunghissima' },
    capo: { niente: 'Niente', fascia: 'Fascia', occhialoni: 'Occhialoni', corona: 'Corona', berretto: 'Berretto', cuffia: 'Cuffia', cappello: 'Cappello', paglia: 'Di paglia', velo: 'Velo', cappuccio: 'Cappuccio', elmo: 'Elmo', 'elmo cornuto': 'Cornuto', 'elmo chiuso': 'Chiuso' },
    cappucci: { 'cappuccio tondo': 'Tondo', 'cappuccio a punta': 'A punta', 'cappello a punta': 'Con la tesa', 'cappuccio a campana': 'A campana', ombra: 'Lacero' },
    veste: { tunica: 'Tunica', veste: 'Veste', cuoio: 'Cuoio', piastre: 'Piastre', nudo: 'Petto nudo' },
    mantello: { nessuno: 'Niente', spalle: 'Mantello', 'collo alto': 'Collo alto', pelliccia: 'Pelliccia', scialle: 'Scialle' },
    spallacci: { '': 'Niente', tondi: 'Tondi', punte: 'A punte' }, fermaglio: { '': 'Niente', campana: 'Campana', tondo: 'Tondo', catena: 'Catena' },
    oggetto: { '': 'Niente', spada: 'Spada', ascia: 'Ascia', lancia: 'Lancia', mazza: 'Mazza', arco: 'Arco', faretra: 'Faretra', bastone: 'Bastone', falce: 'Falce', bicchiere: 'Bicchiere' },
    sciame: { quieto: 'Quieto', furia: 'Furioso', antico: 'Antico' },
  };
  const NUMERI = { eta: [0, 2], largo: [.85, 1.2], mascella: [0, 1], mento: [-1, 2], scavo: [0, 1], alto: [-4, 8], spalle: [12, 30], collo: [3, 10], china: [-8, 8], sporge: [-3, 3], sguardo: [-1, 1], seme: [1, 9999], scollo: [0, 4] }, SINO = ['cigliaFolte', 'labbra', 'rossetto', 'baffi', 'tracolla', 'piuma'];
  const TINTE = ['pelle', 'capelli', 'iride', 'labbra', 'veste', 'cuoio', 'metallo', 'orlo', 'mantello', 'fodera', 'lume'], cieco = r => r.specie === 'bruma' || r.specie === 'teschio';
  // Una ricetta che arriva da fuori: resta solo quello che il motore conosce.
  function valida(o) {
    if (!o || !Object.hasOwn(VOCI.specie, o.specie)) return null; const r = { specie: o.specie }, c = {}, num = (v, [a, b]) => (Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : undefined), in_ = (k, v) => typeof v === 'string' && Object.hasOwn(VOCI[k], v);
    for (const k in NUMERI) { const v = num(o[k], NUMERI[k]); if (v !== undefined) r[k] = v; } for (const k of SINO) if (typeof o[k] === 'boolean') r[k] = o[k];
    for (const k of ['occhi', 'naso', 'bocca', 'veste', 'mantello', 'spallacci', 'fermaglio', 'oggetto', 'sciame']) if (in_(k, o[k])) r[k] = o[k];
    const ci = [].concat(o.ciglia || []).slice(0, 2).filter(x => in_('ciglia', x)); if (ci.length) r.ciglia = ci; if (o.palpebre === 'mezze') r.palpebre = 'mezze'; if (Array.isArray(o.segni)) r.segni = o.segni.filter(x => in_('segni', x));
    if (in_('barba', o.barba) || (o.barba === 'secca' && o.specie === 'teschio')) r.barba = o.barba; r.capo = in_(cieco(o) ? 'cappucci' : 'capo', o.capo) ? o.capo : cieco(o) ? 'cappuccio tondo' : 'niente';
    const h = o.capelli || {}; r.capelli = { taglio: in_('taglio', h.taglio) ? h.taglio : 'spazzola', vol: num(h.vol, [0, 2]) || 0 }; if (h.coda && in_('coda', h.coda)) r.capelli.coda = h.coda;
    if (Array.isArray(o.lucciole)) r.lucciole = o.lucciole.slice(0, 8).filter(p => Array.isArray(p) && p.every(Number.isFinite)).map(p => [num(p[0], [0, 63]), num(p[1], [0, 63])]);
    for (const k of TINTE) if (/^#[0-9a-f]{6}$/i.test((o.colori || {})[k])) c[k] = o.colori[k]; r.colori = c; return r;
  }
  // ---------- chi ha un ritratto ----------
  // Prima il nome, poi il disegno: «Spina vecchia» porta lo stesso sprite di Skarth ma ha un volto suo.
  const NOMI = { 'spina vecchia': 'spina_vecchia', ragazzina: 'bambina', haldrek_solo: 'haldrek', lattaio: 'dunnel', caposquadra: 'soldato', capoposto: 'guardia', zappatore: 'vicino', capocarro: 'vicino', bruddin: 'soldato', 'mastro delle armi': 'strannoc' };
  let miei = null; const memoria = new Map();
  function propri() { if (miei) return miei; miei = {}; const o = typeof Mem === 'undefined' ? {} : Mem.leggi('volti', {}); for (const k in o) { const r = Object.hasOwn(RICETTE, k) && valida(o[k]); if (r) miei[k] = r; } return miei; }
  function chiave(u) {
    const n = (u.nome || '').toLowerCase().replace(/^(il reggente|capitan[oa]|cancelliere|ispettore|caporale|mastra|nonna|lo) /, ''), s = (u.sprite || '')[0] === '@' ? u.sprite.slice(1) : '';
    for (const k of [NOMI[n], NOMI[s], n.replace(/ /g, '_'), s, n.startsWith('guardia') ? 'guardia' : '']) if (k && Object.hasOwn(RICETTE, k)) return k;
    return null;
  }
  const di = u => { if (typeof Opz !== 'undefined' && Opz.ritratti === false) return null; const k = u && chiave(u); return k ? propri()[k] || RICETTE[k] : null; };
  // Le quattro pose del respiro (la quarta ha gli occhi chiusi) si disegnano quando servono e restano in memoria.
  function posa(r, gira, i, espr) {
    const k = JSON.stringify(r) + (gira ? '<' : '>') + (i || 0) + (espr || ''); if (memoria.has(k)) return memoria.get(k);
    const c = Motore.tela(r, { posa: i || 0, chiusi: i === 3, gira, espr }); if (memoria.size > 300) memoria.clear(); memoria.set(k, c); return c;
  }
  function salva(k, r) { const p = propri(); if (r) p[k] = r; else delete p[k]; return Mem.scrivi('volti', p); }
  return { VOCI, NUMERI, TINTE, cieco, valida, chiave, di, posa, salva, propri };
})();
