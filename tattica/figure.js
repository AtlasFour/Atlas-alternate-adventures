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
    if (!r.veste || (r.veste === 'ombra' && !cieco(r))) r.veste = 'tunica'; if (typeof R !== 'undefined' && ha(R.CLASSI, o.classe) && classi().includes(o.classe)) { r.classe = o.classe; const a = Array.isArray(o.armi) ? [...new Set(o.armi)].filter(x => armiPer(o.classe).includes(x)).slice(0, 2) : []; if (a.length) r.armi = a; } r.colori = {}; for (const k in TINTE) if (/^#[0-9a-f]{6}$/i.test((o.colori || {})[k])) r.colori[k] = o.colori[k].toLowerCase(); return r;
  }
  // ---------- in battaglia: classe, arma e sprite della Forgia ----------
  // Si scelgono solo le classi di partenza: quelle avanzate si raggiungono giocando. Le armi con un padrone restano a lui.
  const classi = () => Object.keys(R.CLASSI).filter(k => !R.CLASSI[k].da && k !== 'lupo'), armiPer = c => Object.keys(R.ARMI).filter(k => R.CLASSI[c].armi.includes(R.ARMI[k].tipo) && !R.ARMI[k].di && !R.ARMI[k].vecchia);
  const porta = (r, ...l) => [].concat(r.dietro || [], r.davanti || []).some(x => l.includes(x));
  // Chi non ha ancora scelto prende la classe che si legge dal ritratto.
  function lotta(r) {
    const c = r.classe && classi().includes(r.classe) ? r.classe : r.specie === 'bruma' ? (porta(r, 'falce', 'lancia', 'spada', 'spada nuda', 'spadone') ? 'spettro' : 'sciame') : r.specie === 'teschio' ? 'spettro' : porta(r, 'arco', 'frecce') ? 'arciere' : r.veste === 'corazza' && porta(r, 'scudo', 'scudo graffiato', 'scudo tondo') ? 'corazziere' : porta(r, 'lancia') ? 'lanciere' : porta(r, 'ascia', 'alabarda', 'mazza', 'mazza chiodata', 'piccone') ? 'predone' : porta(r, 'bastone', 'pastorale', 'libro', 'falce') ? 'fuochista' : 'spadaccino';
    const l = armiPer(c), scelte = [...new Set((r.armi || []).filter(a => l.includes(a)))].slice(0, 2); return { classe: c, armi: scelte.length ? scelte : R.CLASSI[c].armi[0] === 'cura' ? ['rintocco', 'brace'] : [R.armaBase(c)] };
  }
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), tinte = new Map();
  // La figura è cupa, lo sprite si guarda piccolo sull'erba: la tinta sale di luce e di forza, poi prende il colore più vicino tra quelli della Forgia.
  // Il confronto si fa in OKLab, dove conta di più restare dello stesso colore che avere la stessa luce.
  const ok = h => { const [R, G, B] = rgb(h).map(x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4), l = Math.cbrt(.4122 * R + .5363 * G + .0515 * B), m = Math.cbrt(.2119 * R + .6807 * G + .1074 * B), s = Math.cbrt(.0883 * R + .2817 * G + .63 * B); return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s]; };
  function vicino(h, tra, su = 1.3) {
    const k = h + tra + su; if (tinte.has(k)) return tinte.get(k); const [l, a, b] = ok(h), c = Math.hypot(a, b), forza = c < .018 ? 1 : 1.9, v = [Math.min(.97, l * su), a * forza, b * forza]; let m = tra[0], d = 1e9;
    for (const i of tra) { const q = ok(SpriteForge.COLORS[i][1]), x = (q[0] - v[0]) ** 2 * (c < .018 ? 1 : .45) + 3.2 * ((q[1] - v[1]) ** 2 + (q[2] - v[2]) ** 2); if (x < d) { d = x; m = i; } } tinte.set(k, m); return m;
  }
  const TUTTI = Array.from({ length: 48 }, (_, i) => i), PELLI = [8, 9, 10, 11, 12], CHIOME = [0, 1, 2, 3, 4, 5, 6, 12, 13, 14, 15, 16, 17, 18, 19, 20], METALLI = [1, 2, 3, 4, 17, 18, 19], CUOI = [0, 13, 14, 15, 16];
  function sprite(r, u) {
    const c = r.colori || {}, l = lotta(r), arma = R.ARMI[u ? (u.armi || [])[u.arma || 0] || u.arma : l.armi[0]] || R.ARMI[l.armi[0]], classe = (u && u.classe) || l.classe, buio = r.specie === 'bruma', osso = r.specie === 'teschio', t = (k, d, tra, su) => vicino(c[k] || d, tra || TUTTI, su), da = (o, d) => o[d] || Object.values(o)[0];
    const nome = Object.keys(R.ARMI).find(k => R.ARMI[k] === arma), spada = nome === 'spadone' ? 'spadone' : /^ombra|notturno|funambolo/.test(classe) ? 'pugnale' : 'spada', spettrale = /^(spettro|roveto|spina)$/.test(classe), bastone = buio && !spettrale ? 'nessuna' : porta(r, 'falce') || ((osso || spettrale) && !porta(r, 'bastone', 'pastorale')) ? 'falce' : 'bastone';
    const h = { species: buio ? 'umano' : osso ? 'scheletro' : r.specie, hair: buio || osso ? 'nessuno' : da({ '': 'nessuno', corti: 'corti', arruffati: 'corti', ricci: 'corti', tirati: 'corti', calvo: 'nessuno', caschetto: 'lunghi', lunghi: 'lunghi', vento: 'lunghi', criniera: 'lunghi', treccia: 'coda', crocchia: 'coda', cresta: 'cresta' }, r.capelli || ''),
      beard: { fazzoletto: 'fazzoletto', becco: 'becco', ferro: 'maschera di ferro' }[r.maschera] || { baffi: 'corta', pizzo: 'corta', corta: 'corta', piena: 'lunga', lunga: 'lunga', treccine: 'lunga' }[r.barba] || 'nessuna',
      head: { tesa: 'cappello a tesa', piuma: 'cappello a tesa', basso: 'cappello a tesa', tricorno: 'cappello a tesa', cilindro: 'cilindro', berretto: 'berretto', cuffia: 'berretto', velo: 'cappuccio', cappuccio: 'cappuccio', punta: 'cappuccio', lacero: 'cappuccio', fascia: 'fascia', occhialoni: 'fascia', corona: 'corona', ferro: 'cappello a tesa', elmo: 'elmo aperto', piumato: 'elmo aperto', cornuto: 'elmo cornuto', celata: 'elmo chiuso' }[r.capo] || (buio ? 'cappuccio' : 'niente'),
      torso: { tunica: 'tunica', giubba: 'tunica', cappotto: 'veste lunga', veste: 'veste lunga', cuoio: 'cuoio', corazza: 'piastre', nudo: 'nudo', ombra: 'veste lunga' }[r.veste] || 'tunica', shoulders: { tondi: 'tondi', punte: 'a punte' }[r.spallacci] || (r.mantello === 'rovi' ? 'a punte' : 'nessuno'), cloak: !r.mantello || r.mantello === 'scialle' ? 'nessuno' : r.usura === 'lacera' || r.mantello === 'rovi' ? 'strappato' : 'lungo',
      weapon: { spada, ascia: nome === 'maglio' || (nome !== 'accetta' && porta(r, 'mazza', 'mazza chiodata', 'piccone')) ? 'mazza' : 'ascia', lancia: 'lancia', arco: 'arco', magia: bastone, cura: bastone }[arma.tipo] || 'nessuna',
      offhand: arma.tipo === 'arco' || spada === 'spadone' && arma.tipo === 'spada' ? 'niente' : porta(r, 'scudo tondo') ? 'scudo tondo' : porta(r, 'scudo', 'scudo graffiato') ? 'scudo a goccia' : porta(r, 'libro') ? 'tomo' : buio && !spettrale && ['magia', 'cura'].includes(arma.tipo) ? 'sfera' : porta(r, 'lanterna') ? 'torcia' : /^(corazziere|bastione|ariete)$/.test(classe) ? 'scudo tondo' : 'niente' };
    const pelle = buio ? 0 : osso ? 7 : t('pelle', '#94705c', PELLI, 1.32), veste = t('veste', '#4a4652'), cuoio = t('cuoio', '#5b4236', CUOI, 1.12), metallo = t('metallo', '#5d6672', METALLI, 1.35), tesaFerro = r.capo === 'ferro', lume = c.lume ? t('lume', '#ff7a3a', undefined, 1.05) : t('accento', '#7a3428'), accento = t('accento', '#7a3428'), manto = r.mantello ? t('mantello', '#3f3348') : t('capo', '#363140');
    if (u && !(u.armi || []).length && !u.arma) h.weapon = porta(r, 'spada', 'spada nuda') ? 'spada' : porta(r, 'falce') ? 'falce' : porta(r, 'bastone', 'pastorale') ? 'bastone' : porta(r, 'lancia') ? 'lancia' : porta(r, 'mazza', 'mazza chiodata', 'piccone') ? 'mazza' : porta(r, 'ascia', 'alabarda') ? 'ascia' : 'nessuna'; // chi non combatte tiene quello che ha nel ritratto
    if (u && u.sprite === '@haldrek_solo') { h.weapon = 'nessuna'; h.offhand = 'niente'; }
    h.colors = { outline: 0, skin: pelle, hair: osso ? 4 : buio ? 0 : t('capelli', '#4a342c', CHIOME, 1.22), eyes: buio || osso ? lume : 0, cloth: r.veste === 'ombra' ? 0 : r.mantello === 'scialle' ? manto : veste, armor: r.veste === 'corazza' || r.spallacci || /ferro|elmo|piumato|cornuto|celata/.test(r.capo) || r.maschera === 'ferro' ? metallo : cuoio, trim: r.capo === 'corona' ? 17 : tesaFerro ? metallo : accento, pants: t('veste', '#4a4652', undefined, 1), boots: 13, gloves: buio ? 0 : r.veste === 'corazza' ? 1 : cuoio, belt: cuoio, cloak: manto, lining: tesaFerro ? metallo : r.capo ? t('capo', '#363140', undefined, 1.2) : accento, blade: 4, hilt: 15, magic: lume, shield: h.offhand === 'scudo tondo' ? accento : r.mantello ? manto : veste, bone: 5, base: 0 };
    return h;
  }
  // L'aspetto in battaglia segue sempre la figura, così volto e sprite sono la stessa persona. Fanno eccezione i nemici senza nome
  // (guardie, minatori, spine…), che tengono la divisa della loro classe, e chi in una storia ha un codice della Forgia scelto a mano.
  const conNome = k => nuova(k) || Object.keys(FIGURE).indexOf(k) < 33; // compagni e capi: vedi l'ordine in figure-ricette.js
  const pulite = new WeakMap(), sua = u => { if (!u.figura || typeof u.figura !== 'object') return null; if (!pulite.has(u.figura)) pulite.set(u.figura, valida(u.figura)); return pulite.get(u.figura); };
  const perNome = u => { const n = slug(u.nome || ''), k = n && Object.keys(mie()).find(k => slug(mie()[k].nome) === n); return k ? mie()[k] : null; };
  // «@figura» segue le modifiche fatte dopo; «@bozza», nelle prove, mostra anche quelle non ancora salvate.
  function abito(u) { if (!u || (u.sprite && u.sprite[0] !== '@')) return null; if (u.sprite === '@bozza') return sua(u); if (u.sprite === '@figura') return perNome(u) || sua(u); const k = chiave(u); return k && (u.sprite || conNome(k)) ? pronta(k) : null; }
  // Il personaggio come lo vuole una storia: i valori sono quelli della classe, uguali per tutti.
  function eroe(k, liv = 1) { const r = pronta(k), l = lotta(r); return { id: /^[a-z_]/.test(k) ? k : 'p_' + k, nome: r.nome, classe: l.classe, liv, armi: l.armi, sprite: '@figura', figura: JSON.parse(JSON.stringify(r)), stat: R.statDi(l.classe, liv) }; }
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
    if (u.sprite === '@bozza') return null;
    const nome = u.nome || '', n = slug(nome), corto = slug(nome.replace(TITOLO, '')), s = (u.sprite || '')[0] === '@' ? u.sprite.slice(1) : '', mio = n && Object.keys(mie()).find(k => slug(mie()[k].nome) === n);
    if (mio) return mio; if (u.figura) return null; for (const k of [n, NOMI[n], corto, NOMI[corto], s, NOMI[s], n.startsWith('guardia') ? 'guardia' : '']) if (k && pronta(k)) return k; return null;
  }
  function di(u) {
    if (!u || typeof Opz === 'undefined' || Opz.ritratti === false) return null; const k = chiave(u); if (!k) return sua(u); let r = pronta(k);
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
  return { VOCI, POSTI, TINTE, TAVOLE, cieco, valida, oggetto, metti, mie, pronta, nuova, salva, libero, chiave, di, posa, aCaso, classi, armiPer, lotta, sprite, abito, eroe, porta };
})();
if (typeof module !== 'undefined') module.exports = Figure;
