// Chi porta quale figura, che cosa si può scegliere e che cosa è vietato. A disegnare è figure-motore.js.
const Figure = (() => {
  const no = t => ({ '': t || 'Niente' });
  const VOCI = {
    specie: { umano: 'Umano', elfo: 'Elfo', nano: 'Nano', bimbo: 'Bambino', bruma: 'Bruma', teschio: 'Teschio' }, fisico: { esile: 'Esile', normale: 'Normale', robusta: 'Robusta' }, naso: { dritto: 'Dritto', grosso: 'Grosso', adunco: 'Adunco' },
    segni: { cicatrice: 'Cicatrice', lentiggini: 'Lentiggini', occhiaie: 'Occhiaie', fuliggine: 'Fuliggine', pittura: 'Pittura' }, luci: { fessure: 'Fessure', tonde: 'Tonde', una: 'Una sola', sciame: 'Sciame' },
    barba: { ...no('Nessuna'), ombra: 'Incolta', baffi: 'Baffi', pizzo: 'Pizzo', corta: 'Corta', piena: 'Piena', lunga: 'Lunghissima', treccine: 'A trecce' },
    capelli: { ...no('Rasato'), corti: 'Corti', arruffati: 'Arruffati', ricci: 'Ricci', caschetto: 'Caschetto', tirati: 'Tirati', crocchia: 'Crocchia', treccia: 'Treccia', vento: 'Al vento', lunghi: 'Lunghi', criniera: 'Criniera', cresta: 'Cresta', calvo: 'Stempiato' },
    capo: { ...no(), tesa: 'Tesa larga', piuma: 'Con la piuma', basso: 'Basso', tricorno: 'Tricorno', cilindro: 'Cilindro', berretto: 'Berretto', cuffia: 'Cuffia', velo: 'Velo', cappuccio: 'Cappuccio', punta: 'A punta', lacero: 'Lacero', fascia: 'Fascia', occhialoni: 'Occhialoni', corona: 'Corona', ferro: 'Cappello di ferro', elmo: 'Elmo', piumato: 'Elmo piumato', cornuto: 'Elmo cornuto', celata: 'Elmo chiuso' },
    maschera: { ...no(), fazzoletto: 'Fazzoletto', becco: 'A becco', ferro: 'Di ferro', benda: 'Benda', occhiali: 'Occhiali' },
    veste: { tunica: 'Tunica', giubba: 'Giubba', cappotto: 'Cappotto', veste: 'Veste lunga', cuoio: 'Cuoio', corazza: 'Corazza', nudo: 'Petto nudo', ombra: 'Solo buio' },
    mantello: { ...no(), mantellina: 'Mantellina', lungo: 'Lungo', spalla: 'Su una spalla', chiuso: 'Chiuso', 'collo alto': 'Collo alto', scialle: 'Scialle', pelliccia: 'Pelliccia', piume: 'Di piume', rovi: 'Di rovi' },
    usura: { nuova: 'Nuova', consumata: 'Consumata', lacera: 'Lacera' }, spallacci: { ...no(), tondi: 'Tondi', punte: 'A punte' }, collo: { ...no(), colletto: 'Colletto', sciarpa: 'Sciarpa', sciarpone: 'Sciarpone', gorgiera: 'Gorgiera', gala: 'Gala' },
  };
  // Oggetti: ogni posto ne tiene uno solo, così due cose non finiscono mai nella stessa mano.
  const POSTI = {
    arma: ['dietro', 'Arma', { ...no(), lancia: 'Lancia', alabarda: 'Alabarda', falce: 'Falce', ascia: 'Ascia', mazza: 'Martello', 'mazza chiodata': 'Mazza', piccone: 'Piccone', arco: 'Arco', bastone: 'Bastone', pastorale: 'Pastorale' }],
    schiena: ['dietro', 'Sulla schiena', { ...no(), zaino: 'Zaino', mantice: 'Mantice', frecce: 'Frecce', spadone: 'Spadone' }],
    destra: ['davanti', 'Mano che si vede', { ...no(), spada: 'Spada al fianco', 'spada nuda': 'Spada in mano', lanterna: 'Lanterna', calice: 'Calice' }],
    sinistra: ['davanti', 'Al braccio', { ...no(), scudo: 'Scudo', 'scudo graffiato': 'Scudo graffiato', 'scudo tondo': 'Scudo tondo', libro: 'Libro' }],
    petto: ['davanti', 'Sul petto', { ...no(), campana: 'Campana', catena: 'Catena', tracolla: 'Tracolla' }], cinta: ['davanti', 'Alla cintura', { ...no(), chiavi: 'Chiavi' }],
  };
  const TINTE = { pelle: 'Pelle', capelli: 'Capelli', occhi: 'Occhi', veste: 'Veste', mantello: 'Mantello', capo: 'Cappello', accento: 'Accento', metallo: 'Metallo', cuoio: 'Cuoio', lume: 'Luci' };
  const cieco = r => Figura.CIECHI.includes(r.specie), ha = (o, v) => typeof v === 'string' && Object.hasOwn(o, v), oggetto = (r, p) => (r[POSTI[p][0]] || []).find(x => x && Object.hasOwn(POSTI[p][2], x)) || '';
  function metti(r, p, v) { const [dove, , voci] = POSTI[p], l = (r[dove] || []).filter(x => !Object.hasOwn(voci, x)); if (v) l.push(v); if (l.length) r[dove] = l; else delete r[dove]; }
  // Una ricetta che arriva da fuori: resta solo quello che il motore conosce, e le misure non si possono nemmeno scrivere.
  function valida(o) {
    if (!o || typeof o !== 'object' || !ha(VOCI.specie, o.specie)) return null; const r = { nome: String(o.nome || 'Senza nome').replace(/[<>&"\n]/g, '').trim().slice(0, 24) || 'Senza nome', specie: o.specie };
    for (const k in VOCI) if (k !== 'specie' && k !== 'segni' && o[k] && ha(VOCI[k], o[k])) r[k] = o[k]; if ([0, 1, 2].includes(o.eta)) r.eta = o.eta;
    if (Array.isArray(o.segni)) { const s = [...new Set(o.segni.filter(x => ha(VOCI.segni, x)))]; if (s.length) r.segni = s; } for (const p in POSTI) { const l = [].concat(o[POSTI[p][0]] || []).filter(x => x && ha(POSTI[p][2], x)); if (l.length) metti(r, p, l[0]); }
    if (!r.veste || (r.veste === 'ombra' && !cieco(r))) r.veste = 'tunica'; r.colori = {}; for (const k in TINTE) if (/^#[0-9a-f]{6}$/i.test((o.colori || {})[k])) r.colori[k] = o.colori[k].toLowerCase(); return r;
  }
  // ---------- quelle fatte o cambiate su questo dispositivo ----------
  let miei = null; const memoria = new Map(), slug = t => t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, ' ').trim().replace(/ /g, '_');
  function mie() { if (miei) return miei; miei = {}; const o = typeof Mem === 'undefined' ? {} : Mem.leggi('figure', {}); for (const k in o) if (/^[a-z0-9_]{1,40}$/.test(k)) { const r = valida(o[k]); if (r) miei[k] = r; } return miei; }
  const pronta = k => (Object.hasOwn(mie(), k) ? mie()[k] : Object.hasOwn(FIGURE, k) ? FIGURE[k] : null), nuova = k => !Object.hasOwn(FIGURE, k);
  function salva(k, r) { const m = mie(), prima = m[k]; if (r) m[k] = r; else delete m[k]; if (Mem.scrivi('figure', m) !== false) return true; if (prima) m[k] = prima; else delete m[k]; return false; }
  function libero(nome) { const b = (slug(nome) || 'personaggio').slice(0, 30); let k = b, n = 2; while (pronta(k)) k = b + '_' + n++; return k; }
  // Prima il nome, poi il disegno: «Spina vecchia» porta lo stesso sprite di Skarth ma ha un volto suo.
  const NOMI = { ragazzina: 'bambina', lattaio: 'dunnel', caposquadra: 'soldato', mastro_delle_armi: 'strannoc', haldrek_solo: 'haldrek', luce_persa: 'luce' };
  const TITOLO = /^(il reggente|capitan[oa]|tenente|cancelliere|ispettore|caporale|sergente|maestro|mastra|nonna|lo|capomastro|capocava|sovrastante|capoposto) (?=\S)/i;
  function chiave(u) {
    const nome = u.nome || '', n = slug(nome), corto = slug(nome.replace(TITOLO, '')), s = (u.sprite || '')[0] === '@' ? u.sprite.slice(1) : '', mio = n && Object.keys(mie()).find(k => slug(mie()[k].nome) === n);
    if (mio) return mio; for (const k of [n, NOMI[n], corto, NOMI[corto], s, NOMI[s], n.startsWith('guardia') ? 'guardia' : '']) if (k && pronta(k)) return k; return null;
  }
  function di(u) {
    if (!u || typeof Opz === 'undefined' || Opz.ritratti === false) return null; const k = chiave(u); if (!k) return null; let r = pronta(k);
    if (u.sprite === '@haldrek_solo') { r = Object.assign({}, r); delete r.dietro; delete r.davanti; } return r; // davanti alla corda, senza scudo e senza lancia
  }
  function posa(r, gira, i, espr) { const k = JSON.stringify(r) + (gira ? '<' : '>') + (i || 0) + (espr || ''); if (memoria.has(k)) return memoria.get(k); const c = Figura.tela(r, { posa: i || 0, chiusi: i === 3, gira, espr }); if (memoria.size > 240) memoria.clear(); memoria.set(k, c); return c; }
  // ---------- un personaggio a caso, ma credibile ----------
  const TAVOLE = { pelle: ['#a08a7c', '#94705c', '#8a6048', '#6e4e3e', '#5e4034'], capelli: ['#262028', '#4a342c', '#5a3c28', '#7a3428', '#937848', '#8a8488'], stoffa: ['#3a5448', '#3f4f68', '#602534', '#4a4652', '#5b4236', '#525a3a', '#3f3348', '#7d7469', '#3a5a5c', '#2e2a36'], accento: ['#7a3428', '#937848', '#3a6e70', '#8c2c34', '#76608c', '#a9552f'], occhi: ['#a9c08a', '#d6c79a', '#a8d0dc', '#d8a870'], lume: ['#ff7a3a', '#ffe08a', '#6ae0e0', '#ff4a5a'] };
  function aCaso(nome, caso = Math.random) {
    const uno = l => l[Math.floor(caso() * l.length)], forse = (p, l) => (caso() < p ? uno(l) : ''), voce = (k, salvo = []) => uno(Object.keys(VOCI[k]).filter(x => x && !salvo.includes(x))), specie = uno(['umano', 'umano', 'umano', 'elfo', 'nano', 'bruma', 'teschio']), c = specie === 'bruma' || specie === 'teschio', T = TAVOLE;
    const r = { nome, specie, fisico: voce('fisico'), eta: uno([0, 1, 1, 2]), naso: voce('naso'), capelli: c ? '' : voce('capelli'), veste: specie === 'bruma' ? 'ombra' : voce('veste', ['ombra']), mantello: specie === 'bruma' ? uno(['chiuso', 'rovi', 'piume']) : forse(.7, ['mantellina', 'lungo', 'spalla', 'chiuso', 'collo alto', 'scialle', 'pelliccia', 'piume']), usura: voce('usura'), capo: c ? uno(['cappuccio', 'punta', 'lacero', 'basso', 'cornuto']) : forse(.75, Object.keys(VOCI.capo).filter(x => x && !['punta', 'lacero', 'corona'].includes(x))), luci: voce('luci') };
    if (!c) { r.barba = forse(.35, ['ombra', 'baffi', 'pizzo', 'corta', 'piena', 'treccine']); r.maschera = r.barba ? '' : forse(.35, ['fazzoletto', 'becco', 'ferro', 'benda', 'occhiali']); r.collo = ['chiuso', 'pelliccia'].includes(r.mantello) ? '' : forse(.6, ['colletto', 'sciarpa', 'sciarpone', 'gala']); r.segni = [forse(.3, ['cicatrice', 'occhiaie', 'lentiggini'])]; if (r.veste === 'corazza') { r.spallacci = forse(.7, ['tondi', 'punte']); r.collo = forse(.5, ['gorgiera', 'sciarpone']); } }
    metti(r, 'arma', forse(.6, Object.keys(POSTI.arma[2]).filter(Boolean))); if (!r.dietro) { metti(r, 'schiena', forse(.4, ['zaino', 'spadone'])); metti(r, 'destra', forse(.7, ['spada', 'spada nuda', 'lanterna'])); } metti(r, 'sinistra', forse(.25, ['scudo', 'scudo tondo', 'libro'])); if (specie !== 'bruma') metti(r, 'petto', forse(.3, ['catena', 'tracolla']));
    r.colori = { pelle: specie === 'teschio' ? '#94887a' : uno(T.pelle), capelli: r.eta === 2 ? '#a39a86' : uno(T.capelli), occhi: uno(T.occhi), veste: uno(T.stoffa), mantello: uno(T.stoffa), capo: uno(['#363140', '#5a4a38', '#2e2a36']), accento: uno(T.accento), metallo: uno(['#5d6672', '#4a4d58', '#6a7280']), cuoio: uno(['#5b4236', '#4a3630', '#574337']), lume: uno(T.lume) }; return valida(r);
  }
  return { VOCI, POSTI, TINTE, TAVOLE, cieco, valida, oggetto, metti, mie, pronta, nuova, salva, libero, chiave, di, posa, aCaso };
})();
if (typeof module !== 'undefined') module.exports = Figure;
