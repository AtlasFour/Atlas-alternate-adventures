// Regole di battaglia: nessun riferimento alla pagina, così si provano anche in Node.
// Lo stato (`st`) è JSON puro: si salva, si copia e si riavvolge senza sorprese.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.Regole = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Numeri da ritoccare per cambiare il ritmo del gioco.
  const COSTANTI = {
    doppio: 4,          // differenza di velocità che dà il secondo attacco
    critico: 2,         // moltiplicatore del colpo critico
    efficace: 1.5,      // moltiplicatore della potenza contro il bersaglio giusto
    triMira: 15, triDanno: 2, triMeno: 1, // vantaggio di segno: mira e danno in più; chi è in svantaggio perde la stessa mira e triMeno di danno
    intesa: 10,         // mira e schivata in più accanto a un compagno
    livelloMax: 40,
    promozione: 5,      // livello minimo per cambiare classe
    legami: [3, 7, 12], // punti per i tre gradi di legame
    maxArmi: 3, coppia: 3,
    inCampo: 4, // quanti compagni combattono insieme; gli altri aspettano, e si allenano per conto loro
    loro: { vita: liv => liv < 4 ? 1 : liv < 16 ? 1.1 : 1.2, forza: liv => liv < 4 ? 0 : liv < 14 ? 1 : 2 }, // i nemici: un po' più di vita e di forza man mano che si va avanti; all'inizio cadono in tre attacchi. Alzare i livelli non basta: anche i nostri imparano di più
    nostre: { arma: .75, vita: .9 }, // la squadra: un decimo di vita in meno dei nemici, e armi meno potenti ("noi" nell'arma, altrimenti questa quota)
    rintocco: { danno: 9, ogni: 3, raggio: 4, riposo: 2 }, // la campana suonata in battaglia, contro la Bruma
  };

  // La difficoltà si può cambiare anche a partita iniziata: tocca solo i nemici e le clessidre. «Normale» è il gioco com'è scritto qui sopra.
  // vita: moltiplica; forza e mira: si sommano (forza anche alla magia), in base al livello del nemico. scaltri: giocano meglio, vedi decidi().
  const DIFFICOLTA = {
    racconto: { nome: 'Racconto', testo: 'Nemici più deboli e cinque clessidre a battaglia. Per chi vuole la storia, o non ha mai provato un gioco così.', vita: .8, forza: liv => liv < 8 ? -1 : -2, abi: -2, clessidre: 5 },
    normale: { nome: 'Normale', testo: 'Il gioco com’è pensato: ogni mossa conta, e tre clessidre a battaglia per rimediare.', vita: 1, forza: () => 0, abi: 0, clessidre: 3 },
    difficile: { nome: 'Difficile', testo: 'I nemici ragionano: finiscono chi è ferito, cercano il posto da cui non puoi rispondere e avanzano al riparo. Una sola clessidra.', vita: 1.1, forza: liv => liv < 4 ? 0 : 1, abi: 1, clessidre: 1, scaltri: true },
  };
  // Mette i nemici alla difficoltà data, da qualunque altra: prima toglie quello che aveva aggiunto.
  function stara(u) { if (!u.tara) return; const p = u.pv / u.stat.pv; for (const k in u.tara) u.stat[k] -= u.tara[k]; u.pv = Math.max(1, Math.round(u.stat.pv * p)); delete u.tara; }
  function tara(st, quale) {
    const q = DIFFICOLTA[quale] ? quale : 'normale', d = DIFFICOLTA[q]; st.difficolta = q;
    for (const u of [...st.unita, ...st.rinforzi]) if (u.lato === 'loro') {
      stara(u); if (q === 'normale') continue; const p = u.pv / u.stat.pv, f = d.forza(u.liv), t = u.tara = {}; // niente scende sotto zero, o sotto uno di vita
      for (const [k, n] of [['pv', Math.round(u.stat.pv * d.vita) - u.stat.pv], ['for', f], ['mag', f], ['abi', d.abi]]) { t[k] = Math.max(-u.stat[k] + (k === 'pv' ? 1 : 0), n); u.stat[k] += t[k]; }
      u.pv = Math.max(1, Math.round(u.stat.pv * p));
    }
    return st;
  }

  // Chi si mette davanti a un compagno: quanti colpi prende per lui, e chi porta lo scudo ne prende di più.
  const COPRE = { uno: 1, scudo: 2 };
  const FERITO = .75; // chi è caduto torna fasciato: comincia la battaglia dopo con tre quarti della vita
  const AIUTO = .4;   // la parte d'esperienza che va a chi ha ferito il nemico, quando lo abbatte un altro

  const STAT = ['pv', 'for', 'mag', 'abi', 'vel', 'fort', 'dif', 'res'];
  const NOMI_STAT = { pv: 'Vita', for: 'Forza', mag: 'Magia', abi: 'Abilità', vel: 'Velocità', fort: 'Fortuna', dif: 'Difesa', res: 'Resistenza' };

  // costo 99 = non si passa
  const TERRENI = {
    '.': { nome: 'Prato', costo: 1, schiva: 0, dif: 0 },
    ':': { nome: 'Strada', costo: 1, schiva: 0, dif: 0 },
    't': { nome: 'Bosco', costo: 2, schiva: 20, dif: 1, aspro: 1 },
    'b': { nome: 'Terra bruciata', costo: 1, schiva: 0, dif: 0 },
    'k': { nome: 'Ceppi', costo: 1, schiva: 10, dif: 0 },
    'x': { nome: 'Casse', costo: 99, schiva: 0, dif: 0 },
    'h': { nome: 'Collina', costo: 3, schiva: 25, dif: 1, aspro: 1 },
    'w': { nome: 'Palude', costo: 3, schiva: 0, dif: 0, aspro: 1 },
    '=': { nome: 'Ponte', costo: 1, schiva: 0, dif: 0 },
    '_': { nome: 'Pavimento', costo: 1, schiva: 0, dif: 0 },
    'F': { nome: 'Fortino', costo: 1, schiva: 15, dif: 2, cura: 0.2 },
    'C': { nome: 'Campana', costo: 1, schiva: 15, dif: 2, cura: 0.1 },
    'M': { nome: 'Montagna', costo: 99, schiva: 0, dif: 0 },
    '~': { nome: 'Acqua', costo: 99, schiva: 0, dif: 0 },
    '#': { nome: 'Muro', costo: 99, schiva: 0, dif: 0 },
    'c': { nome: 'Casa', costo: 99, schiva: 0, dif: 0 },
  };

  // Un cerchio di quattro: ogni classe porta un segno, ne batte uno, ne teme un altro ed è alla pari col terzo, e il segno decide il vantaggio (l'arma no).
  const SEGNI = {
    scudo: { nome: 'Scudo', batte: 'lama', testo: 'Lo scudo ferma la lama' },
    lama: { nome: 'Lama', batte: 'tiro', testo: 'La lama arriva addosso a chi tira' },
    tiro: { nome: 'Tiro', batte: 'incanto', testo: 'La freccia parte prima dell’incanto' },
    incanto: { nome: 'Incanto', batte: 'scudo', testo: 'L’incanto trapassa lo scudo' },
  };
  const TIPI = { spada: 'Spada', ascia: 'Ascia', lancia: 'Lancia', arco: 'Arco', magia: 'Magia', cura: 'Cura', artigli: 'Artigli' };
  const ARMI = {
    lama: { nome: 'Lama di ferro', tipo: 'spada', pot: 4, mira: 90, crit: 0, peso: 5, min: 1, max: 1, prezzo: 40, noi: 4 },
    stocco: { nome: 'Stocco', tipo: 'spada', pot: 5, mira: 95, crit: 10, peso: 4, min: 1, max: 1, contro: 'pesante', prezzo: 90, noi: 4 },
    spadone: { nome: 'Spadone', tipo: 'spada', pot: 7, mira: 75, crit: 0, peso: 11, min: 1, max: 1, prezzo: 80, noi: 6 },
    lancia: { nome: 'Lancia di ferro', tipo: 'lancia', pot: 5, mira: 80, crit: 0, peso: 8, min: 1, max: 1, prezzo: 40, noi: 5 },
    giavellotto: { nome: 'Giavellotto', tipo: 'lancia', pot: 3, mira: 65, crit: 0, peso: 10, min: 1, max: 2, prezzo: 70, noi: 3 },
    spiedo: { nome: 'Spiedo da caccia', tipo: 'lancia', pot: 4, mira: 80, crit: 0, peso: 8, min: 1, max: 1, contro: 'bestia', prezzo: 80, noi: 4 },
    scure: { nome: 'Scure', tipo: 'ascia', pot: 6, mira: 75, crit: 0, peso: 9, min: 1, max: 1, prezzo: 40, noi: 6 },
    accetta: { nome: 'Accetta da lancio', tipo: 'ascia', pot: 4, mira: 60, crit: 0, peso: 11, min: 1, max: 2, prezzo: 70, noi: 4 },
    maglio: { nome: 'Maglio', tipo: 'ascia', pot: 7, mira: 65, crit: 0, peso: 13, min: 1, max: 1, contro: 'pesante', prezzo: 100, noi: 7 },
    arco: { nome: 'Arco corto', tipo: 'arco', pot: 5, mira: 85, crit: 0, peso: 5, min: 2, max: 2, prezzo: 40, noi: 5 },
    arcolungo: { nome: 'Arco lungo', tipo: 'arco', pot: 4, mira: 70, crit: 0, peso: 9, min: 2, max: 3, prezzo: 90, noi: 4 },
    brace: { nome: 'Brace', tipo: 'magia', pot: 3, mira: 90, crit: 0, peso: 4, min: 1, max: 2, prezzo: 40, noi: 2 },
    fulmine: { nome: 'Fulmine', tipo: 'magia', pot: 6, mira: 75, crit: 5, peso: 7, min: 1, max: 2, prezzo: 100, noi: 5 },
    rintocco: { nome: 'Rintocco', tipo: 'cura', pot: 10, mira: 100, crit: 0, peso: 2, min: 1, max: 1, prezzo: 40 },
    acciaio: { nome: 'Lama temprata', tipo: 'spada', pot: 6, mira: 88, crit: 0, peso: 7, min: 1, max: 1, prezzo: 160, fucina: 1, noi: 7 },
    alabarda: { nome: 'Alabarda', tipo: 'lancia', pot: 8, mira: 75, crit: 0, peso: 10, min: 1, max: 1, prezzo: 160, fucina: 1, noi: 8 },
    bipenne: { nome: 'Bipenne', tipo: 'ascia', pot: 9, mira: 70, crit: 5, peso: 11, min: 1, max: 1, prezzo: 160, fucina: 1, noi: 9 },
    arcocorno: { nome: 'Arco di corno', tipo: 'arco', pot: 7, mira: 85, crit: 0, peso: 7, min: 2, max: 2, prezzo: 160, fucina: 1, noi: 7 },
    vampa: { nome: 'Vampa', tipo: 'magia', pot: 7, mira: 85, crit: 0, peso: 6, min: 1, max: 2, prezzo: 170, fucina: 1, noi: 7 },
    carillon: { nome: 'Carillon', tipo: 'cura', pot: 18, mira: 100, crit: 0, peso: 3, min: 1, max: 1, prezzo: 120, fucina: 1 },
    sussurro: { nome: 'Sussurro', tipo: 'cura', pot: 11, mira: 100, crit: 0, peso: 0, min: 1, max: 1 },
    chiarore: { nome: 'Chiarore', tipo: 'magia', pot: 5, mira: 90, crit: 0, peso: 2, min: 1, max: 2 },
    vetro: { nome: 'Lama di vetro', tipo: 'spada', pot: 6, mira: 90, crit: 10, peso: 4, min: 1, max: 1, noi: 5 },
    // Le armi migliori: si trovano solo quando la storia è uscita dalla valle ("se"), e servono i lavori alla fucina.
    argento: { nome: 'Lama d’argento', tipo: 'spada', pot: 9, noi: 10, mira: 90, crit: 5, peso: 7, min: 1, max: 1, prezzo: 320, fucina: 1, se: 'strada' },
    partigiana: { nome: 'Partigiana', tipo: 'lancia', pot: 10, noi: 11, mira: 80, crit: 0, peso: 10, min: 1, max: 1, prezzo: 320, fucina: 1, se: 'strada' },
    mannaia: { nome: 'Mannaia nera', tipo: 'ascia', pot: 11, noi: 12, mira: 72, crit: 5, peso: 11, min: 1, max: 1, prezzo: 320, fucina: 1, se: 'strada' },
    arcotasso: { nome: 'Arco di tasso', tipo: 'arco', pot: 9, noi: 10, mira: 85, crit: 5, peso: 7, min: 2, max: 2, prezzo: 320, fucina: 1, se: 'strada' },
    folgore: { nome: 'Folgore', tipo: 'magia', pot: 9, noi: 10, mira: 82, crit: 5, peso: 7, min: 1, max: 2, prezzo: 340, fucina: 1, se: 'strada' },
    // Le armi con cui si parte: non si comprano, e sono le più deboli che ci siano.
    spadavecchia: { nome: 'Spada vecchia', tipo: 'spada', pot: 4, noi: 3, mira: 88, crit: 0, peso: 5, min: 1, max: 1, prezzo: 10, vecchia: 1 },
    lanciavecchia: { nome: 'Lancia ammaccata', tipo: 'lancia', pot: 4, noi: 3, mira: 80, crit: 0, peso: 8, min: 1, max: 1, prezzo: 10, vecchia: 1 },
    scurevecchia: { nome: 'Scure da legna', tipo: 'ascia', pot: 5, noi: 4, mira: 75, crit: 0, peso: 9, min: 1, max: 1, prezzo: 10, vecchia: 1 },
    arcovecchio: { nome: 'Arco da caccia', tipo: 'arco', pot: 4, noi: 3, mira: 84, crit: 0, peso: 5, min: 2, max: 2, prezzo: 10, vecchia: 1 },
    // Armi nate da un legame di terzo grado: "di" chi la usa, "con" l'altro. Non si comprano e non si vendono.
    lamacapitana: { nome: 'Spada della capitana', tipo: 'spada', pot: 8, mira: 90, crit: 5, peso: 5, min: 1, max: 1, di: 'maerin', con: 'ardreth', noi: 10 },
    arcostorto: { nome: 'Arco storto', tipo: 'arco', pot: 8, mira: 80, crit: 20, peso: 5, min: 2, max: 2, di: 'sirrel', con: 'kessrin', noi: 9 },
    scurepadre: { nome: 'Scure del padre', tipo: 'ascia', pot: 10, mira: 75, crit: 0, peso: 9, min: 1, max: 1, di: 'drusk', con: 'ulmgar', noi: 12 },
    mezzavanga: { nome: 'Mezza vanga', tipo: 'ascia', pot: 9, mira: 80, crit: 0, peso: 10, min: 1, max: 1, contro: 'pesante', di: 'ghesk', con: 'ulmgar', noi: 11 },
    bollitore: { nome: 'Bollitore', tipo: 'cura', pot: 22, mira: 100, crit: 0, peso: 2, min: 1, max: 1, di: 'ulmgar', con: 'maerin' },
    mestolo: { nome: 'Mestolo di Brannoth', tipo: 'cura', pot: 21, mira: 100, crit: 0, peso: 2, min: 1, max: 1, di: 'wenlow', con: 'drusk' },
    zanne: { nome: 'Zanne', tipo: 'artigli', pot: 5, mira: 85, crit: 5, peso: 0, min: 1, max: 1 },
    // Per chi combatte a mani nude.
    pugni: { nome: 'Mani nude', tipo: 'artigli', pot: 4, noi: 3, mira: 90, crit: 5, peso: 0, min: 1, max: 1 },
    fasce: { nome: 'Fasce da lotta', tipo: 'artigli', pot: 5, noi: 4, mira: 92, crit: 5, peso: 2, min: 1, max: 1, prezzo: 50 },
    tirapugni: { nome: 'Tirapugni', tipo: 'artigli', pot: 7, noi: 7, mira: 88, crit: 5, peso: 4, min: 1, max: 1, prezzo: 160, fucina: 1 },
    artiglione: { nome: 'Artigli d’acciaio', tipo: 'artigli', pot: 9, noi: 10, mira: 88, crit: 10, peso: 5, min: 1, max: 1, prezzo: 320, fucina: 1, se: 'strada' },
  };

  // base: valori al livello 1 per i nemici; cres: crescita percentuale per livello.
  const CLASSI = {
    campanara: { nome: 'Campanara', segno: 'lama', mov: 4, cos: 6, armi: ['spada'], base: [23, 5, 2, 7, 8, 6, 4, 2], cres: [75, 45, 20, 50, 55, 55, 30, 30], look: { weapon: 'spada', torso: 'cuoio', species: 'umano', offhand: 'niente', shoulders: 'nessuno' } },
    spadaccino: { nome: 'Spadaccino', segno: 'lama', mov: 4, cos: 7, armi: ['spada'], base: [24, 4, 0, 7, 8, 2, 3, 1], cres: [70, 40, 5, 50, 55, 30, 20, 20], look: { weapon: 'spada', torso: 'cuoio', species: 'umano', offhand: 'niente', shoulders: 'nessuno' } },
    lanciere: { nome: 'Lanciere', segno: 'scudo', mov: 4, cos: 9, armi: ['lancia'], base: [24, 5, 0, 5, 5, 2, 4, 1], cres: [80, 45, 5, 40, 35, 30, 35, 15], look: { weapon: 'lancia', torso: 'cuoio', species: 'umano', offhand: 'niente' } },
    predone: { nome: 'Predone', segno: 'scudo', mov: 4, cos: 11, armi: ['ascia'], base: [25, 6, 0, 3, 4, 0, 3, 0], cres: [85, 50, 5, 30, 30, 20, 25, 10], look: { weapon: 'ascia', torso: 'nudo', species: 'umano', offhand: 'niente' } },
    corazziere: { nome: 'Corazziere', segno: 'scudo', mov: 3, cos: 13, armi: ['lancia', 'ascia'], tag: ['pesante'], base: [26, 7, 0, 4, 2, 1, 8, 1], cres: [85, 45, 5, 30, 20, 25, 50, 15], look: { weapon: 'lancia', torso: 'piastre', head: 'elmo chiuso', offhand: 'scudo tondo', species: 'umano' } },
    arciere: { nome: 'Arciere', segno: 'tiro', mov: 4, cos: 7, armi: ['arco'], base: [24, 5, 1, 6, 5, 2, 3, 2], cres: [70, 45, 10, 50, 40, 30, 20, 20], look: { species: 'umano', weapon: 'arco', torso: 'cuoio', offhand: 'niente', shoulders: 'nessuno' } },
    ombra: { nome: 'Ombra', segno: 'lama', mov: 5, cos: 6, armi: ['spada'], base: [21, 4, 1, 8, 10, 4, 2, 2], cres: [65, 35, 10, 55, 60, 40, 15, 25], look: { weapon: 'pugnale', head: 'cappuccio', torso: 'cuoio', species: 'umano', offhand: 'niente', shoulders: 'nessuno' } },
    fuochista: { nome: 'Fuochista', segno: 'incanto', mov: 4, cos: 5, armi: ['magia'], base: [23, 1, 6, 5, 5, 3, 2, 5], cres: [55, 10, 55, 45, 40, 35, 15, 45], look: { species: 'umano', weapon: 'bastone', torso: 'veste lunga', offhand: 'tomo', shoulders: 'nessuno' } },
    curatrice: { nome: 'Erborista', segno: 'incanto', mov: 4, cos: 5, armi: ['cura', 'magia'], base: [21, 1, 5, 4, 6, 5, 2, 6], cres: [55, 10, 50, 35, 45, 55, 15, 50], look: { weapon: 'bastone', torso: 'veste lunga', species: 'umano', offhand: 'niente', shoulders: 'nessuno' } },
    lupo: { nome: 'Lupo della Bruma', segno: 'lama', mov: 5, cos: 8, armi: ['artigli'], tag: ['bestia', 'bruma'], base: [25, 6, 0, 5, 8, 0, 2, 0], cres: [75, 45, 5, 40, 50, 15, 20, 10], look: { species: 'lupo', weapon: 'nessuna', offhand: 'niente', head: 'niente', torso: 'nudo', shoulders: 'nessuno', cloak: 'nessuno' } },
    spettro: { nome: 'Spettro', segno: 'incanto', tag: ['bruma'], mov: 3, cos: 8, armi: ['magia', 'spada', 'lancia'], base: [22, 5, 6, 4, 5, 0, 3, 4], cres: [70, 40, 45, 35, 35, 15, 25, 35], look: { species: 'scheletro', cloak: 'strappato', offhand: 'niente', head: 'cappuccio' } },
  };

  // Lo sciame è fatto di Bruma: le campane feriscono anche lui.
  CLASSI.sciame = { nome: 'Sciame di luci', segno: 'incanto', tag: ['bruma'], mov: 5, cos: 3, armi: ['cura', 'magia'], base: [21, 1, 6, 6, 7, 6, 1, 6], cres: [50, 5, 50, 45, 50, 50, 10, 50], look: { weapon: 'nessuna', torso: 'veste lunga', head: 'cappuccio', offhand: 'sfera' } };

  // Le classi venute da Nickdora SAGA. «arma» è quella con cui si parte quando la prima della lista non va bene.
  const veste = (species, torso, x) => Object.assign({ species, torso, offhand: 'niente', shoulders: 'nessuno', cloak: 'nessuno', head: 'niente' }, x);
  Object.assign(CLASSI, {
    guerriero: { nome: 'Guerriero', segno: 'lama', mov: 4, cos: 9, armi: ['spada', 'ascia'], base: [25, 5, 0, 6, 5, 2, 5, 1], cres: [80, 45, 5, 45, 40, 30, 30, 15], look: veste('umano', 'piastre', { weapon: 'spada', shoulders: 'tondi' }) },
    barbaro: { nome: 'Barbaro', segno: 'scudo', mov: 5, cos: 12, armi: ['ascia', 'spada'], arma: 'scure', base: [27, 7, 0, 4, 6, 1, 2, 0], cres: [90, 55, 0, 35, 40, 20, 20, 10], look: veste('mezzorco', 'nudo', { weapon: 'ascia', shoulders: 'pelliccia' }) },
    paladino: { nome: 'Paladino', segno: 'scudo', mov: 4, cos: 11, armi: ['spada', 'cura'], tag: ['pesante'], base: [25, 5, 3, 4, 3, 3, 6, 3], cres: [75, 40, 25, 35, 25, 40, 40, 35], look: veste('umano', 'tabarda', { weapon: 'spada', shoulders: 'tondi', cloak: 'lungo', offhand: 'scudo a goccia' }) },
    ladro: { nome: 'Ladro', segno: 'lama', mov: 5, cos: 6, armi: ['spada'], base: [21, 4, 1, 8, 9, 6, 2, 1], cres: [65, 35, 10, 50, 60, 55, 15, 20], look: veste('halfling', 'cuoio', { weapon: 'pugnale', head: 'cappuccio' }) },
    ranger: { nome: 'Ranger', segno: 'tiro', mov: 5, cos: 7, armi: ['arco', 'spada'], arma: 'arco', base: [23, 4, 1, 6, 7, 3, 3, 2], cres: [70, 40, 10, 45, 50, 35, 20, 20], look: veste('elfo', 'cuoio', { weapon: 'arco', cloak: 'lungo' }) },
    mago: { nome: 'Mago', segno: 'incanto', mov: 4, cos: 5, armi: ['magia'], base: [20, 1, 7, 6, 5, 3, 1, 6], cres: [45, 5, 60, 50, 40, 35, 10, 50], look: veste('gnomo', 'veste lunga', { weapon: 'bastone', head: 'cappello a punta' }) },
    stregone: { nome: 'Stregone', segno: 'incanto', mov: 4, cos: 6, armi: ['magia'], base: [22, 1, 7, 4, 6, 4, 2, 3], cres: [55, 10, 60, 35, 45, 45, 15, 30], look: veste('tiefling', 'giacca', { weapon: 'bastone' }) },
    warlock: { nome: 'Warlock', segno: 'incanto', mov: 4, cos: 7, armi: ['magia'], base: [23, 3, 6, 5, 4, 1, 3, 4], cres: [65, 25, 50, 40, 35, 15, 25, 35], look: veste('tiefling', 'veste lunga', { weapon: 'bastone', head: 'cappuccio', cloak: 'lungo', offhand: 'sfera' }) },
    chierico: { nome: 'Chierico', segno: 'scudo', mov: 4, cos: 9, armi: ['ascia', 'cura'], arma: 'scure', base: [24, 4, 4, 4, 3, 4, 5, 4], cres: [70, 35, 40, 35, 25, 45, 35, 40], look: veste('nano', 'tabarda', { weapon: 'mazza', head: 'elmo aperto', offhand: 'scudo tondo' }) },
    druido: { nome: 'Druido', segno: 'incanto', mov: 4, cos: 7, armi: ['magia', 'cura'], base: [22, 2, 5, 4, 5, 4, 3, 5], cres: [65, 15, 50, 35, 40, 45, 25, 45], look: veste('elfo', 'tunica', { weapon: 'bastone', head: 'corna di cervo', shoulders: 'pelliccia' }) },
    bardo: { nome: 'Bardo', segno: 'lama', mov: 5, cos: 6, armi: ['spada', 'cura'], arma: 'stocco', base: [24, 5, 4, 7, 7, 6, 3, 3], cres: [60, 40, 35, 45, 50, 60, 15, 30], look: veste('mezzelfo', 'giacca', { weapon: 'stocco', head: 'cappello piumato', cloak: 'lungo' }) },
    monaco: { nome: 'Monaco', segno: 'lama', mov: 5, cos: 8, armi: ['artigli'], arma: 'pugni', base: [23, 5, 1, 7, 9, 3, 2, 3], cres: [70, 45, 10, 50, 60, 35, 20, 30], look: veste('umano', 'kimono', { weapon: 'nessuna', head: 'fascia' }) },
    cavaliere: { nome: 'Cavaliere', segno: 'scudo', mov: 4, cos: 13, armi: ['lancia', 'spada'], arma: 'lancia', tag: ['pesante'], base: [26, 6, 0, 5, 3, 2, 7, 1], cres: [80, 45, 5, 40, 25, 30, 45, 15], look: veste('umano', 'piastre', { weapon: 'lancia', head: 'elmo chiuso', shoulders: 'tondi', offhand: 'scudo a goccia', cloak: 'lungo' }) },
    vampiro: { nome: 'Vampiro', segno: 'lama', mov: 5, cos: 8, armi: ['spada', 'magia'], base: [24, 5, 4, 6, 7, 0, 3, 3], cres: [70, 45, 35, 45, 50, 5, 20, 30], look: veste('umano', 'giacca', { weapon: 'stocco', shoulders: 'a punte', cloak: 'strappato', hair: 'lunghi', beard: 'nessuna' }) },
    negromante: { nome: 'Negromante', segno: 'incanto', mov: 4, cos: 6, armi: ['magia'], base: [21, 1, 7, 5, 4, 0, 3, 6], cres: [55, 5, 60, 45, 30, 10, 20, 50], look: veste('scheletro', 'veste lunga', { weapon: 'falce', head: 'cappuccio', cloak: 'strappato', offhand: 'tomo' }) },
    mannaro: { nome: 'Lupo mannaro', segno: 'lama', mov: 5, cos: 11, armi: ['artigli'], arma: 'zanne', tag: ['bestia'], base: [26, 6, 0, 5, 8, 1, 2, 0], cres: [80, 50, 5, 40, 50, 15, 20, 10], look: veste('lupo', 'nudo', { weapon: 'nessuna', shoulders: 'pelliccia' }) },
  });
  const NUOVE = ['guerriero', 'barbaro', 'paladino', 'ladro', 'ranger', 'mago', 'stregone', 'warlock', 'chierico', 'druido', 'bardo', 'monaco', 'cavaliere', 'vampiro', 'negromante', 'mannaro'];

  // Talenti delle classi avanzate: una regola in più per ciascuna.
  const TALENTI = {
    eco: { nome: 'Eco', testo: 'A inizio turno i compagni accanto recuperano 3 di vita.' },
    scudo: { nome: 'Scudo vivo', testo: 'I compagni accanto subiscono 2 danni in meno.' },
    falco: { nome: 'Occhio lungo', testo: 'Tira con l’arco una casella più lontano.' },
    passo: { nome: 'Passo sicuro', testo: 'Boschi, colline e paludi costano un solo passo.' },
    furia: { nome: 'Furia', testo: 'Sotto metà vita fa 4 danni in più.' },
    solitario: { nome: 'Solitario', testo: 'Senza compagni accanto: +15 a colpire e +15 al critico.' },
    mani: { nome: 'Mani lunghe', testo: 'Cura anche a due caselle di distanza.' },
    ardore: { nome: 'Ardore', testo: 'Le magie fanno 3 danni in più.' },
    agile: { nome: 'Agile', testo: 'Schiva il 15% dei colpi in più.' },
    // Questi fanno in piccolo la mossa di un capo, come il pegno scritto in "fa". Pegno e talento uguali non si sommano.
    rintocchi: { nome: 'Al rintocco', fa: 'batacchio', testo: 'Nei turni 3, 6, 9 e così via fa 5 danni in più.' },
    rincorsa: { nome: 'Rincorsa', fa: 'sperone', testo: 'Più lontano parte, più colpisce forte: +1 danno a casella, fino a 4.' },
    sbarramento: { nome: 'Di qui non si passa', fa: 'gettone', testo: 'I nemici che gli arrivano accanto si fermano lì.' },
    breccia: { nome: 'Breccia', fa: 'piccone', testo: 'Boschi, colline e muri di scudi non proteggono chi colpisce.' },
    rovi: { nome: 'Rovi', fa: 'rovo', testo: 'Chi lo colpisce da vicino perde 3 di vita. Non uccide.' },
    luce: { nome: 'Contro la Bruma', testo: 'Potenza aumentata di metà contro lupi e spettri della Bruma.' },
  };
  // [classe di partenza, id, nome, talento, bonus ai valori, extra]
  const V = (pv, fo, mag, abi, vel, fort, dif, res) => [pv, fo, mag, abi, vel, fort, dif, res];
  [
    ['campanara', 'bronzo', 'Voce di bronzo', 'eco', V(3, 1, 3, 1, 1, 2, 1, 3), { armi: ['spada', 'cura'], dono: 'rintocco' }],
    ['campanara', 'rintoccante', 'Lama che rintocca', 'rintocchi', V(3, 3, 0, 3, 2, 0, 1, 1), { armi: ['spada'], mov: 5 }],
    ['spadaccino', 'duellante', 'Duellante', 'solitario', V(3, 2, 0, 3, 2, 1, 1, 1), {}],
    ['spadaccino', 'errante', 'Lama errante', 'passo', V(3, 2, 0, 2, 2, 1, 2, 1), { mov: 5 }],
    ['lanciere', 'alfiere', 'Alfiere', 'scudo', V(4, 2, 0, 1, 1, 2, 2, 2), { armi: ['lancia', 'spada'], dono: 'lama' }],
    ['lanciere', 'picchiere', 'Picchiere', 'sbarramento', V(4, 3, 0, 2, 2, 0, 1, 0), {}],
    ['predone', 'spaccamonti', 'Spaccamonti', 'breccia', V(5, 3, 0, 1, 1, 1, 2, 0), { mov: 5 }],
    ['predone', 'furente', 'Furente', 'furia', V(4, 4, 0, 2, 2, 0, 0, 0), {}],
    ['corazziere', 'bastione', 'Bastione', 'scudo', V(5, 1, 0, 1, 0, 1, 4, 3), {}],
    ['corazziere', 'ariete', 'Ariete', 'rincorsa', V(4, 4, 0, 2, 2, 0, 1, 0), { mov: 4 }],
    ['arciere', 'falco', 'Occhio di falco', 'falco', V(3, 2, 0, 3, 1, 1, 1, 1), {}],
    ['arciere', 'battitore', 'Battitore', 'passo', V(4, 2, 0, 1, 3, 1, 2, 1), { armi: ['arco', 'spada'], dono: 'lama', mov: 5 }],
    ['ombra', 'notturno', 'Lama notturna', 'solitario', V(2, 3, 0, 3, 1, 1, 0, 1), {}],
    ['ombra', 'funambolo', 'Funambolo', 'agile', V(3, 1, 0, 2, 3, 2, 1, 1), { mov: 6 }],
    ['fuochista', 'piromante', 'Piromante', 'ardore', V(3, 0, 3, 2, 1, 1, 1, 2), {}],
    ['fuochista', 'lanternaio', 'Portalanterna', 'luce', V(4, 0, 2, 1, 1, 2, 2, 3), { armi: ['magia', 'cura'], dono: 'rintocco' }],
    ['curatrice', 'maestrerbe', 'Mano d’oro', 'mani', V(4, 0, 3, 1, 1, 2, 1, 3), {}],
    ['curatrice', 'esorcista', 'Esorcista', 'luce', V(3, 0, 4, 3, 1, 1, 1, 2), {}],
    ['sciame', 'costellazione', 'Costellazione', 'eco', V(4, 0, 2, 1, 1, 2, 2, 3), {}],
    ['sciame', 'bufera', 'Bufera di luci', 'agile', V(3, 0, 3, 2, 2, 1, 1, 1), {}],
    ['spettro', 'roveto', 'Roveto', 'rovi', V(4, 3, 3, 1, 1, 0, 2, 1), {}],
    ['spettro', 'spina', 'Spina', 'solitario', V(3, 2, 2, 3, 3, 0, 1, 1), { mov: 4 }],
    ['guerriero', 'campione', 'Campione', 'solitario', V(3, 3, 0, 2, 2, 1, 1, 0), {}],
    ['guerriero', 'maestrodarmi', 'Maestro d’armi', 'breccia', V(4, 2, 0, 2, 1, 1, 2, 0), { armi: ['spada', 'ascia', 'lancia'], dono: 'lancia' }],
    ['barbaro', 'berserker', 'Berserker', 'furia', V(4, 4, 0, 2, 2, 0, 0, 0), {}],
    ['barbaro', 'totem', 'Guerriero del totem', 'passo', V(5, 2, 0, 1, 2, 1, 2, 0), {}],
    ['paladino', 'crociato', 'Crociato', 'luce', V(3, 3, 1, 2, 1, 1, 1, 1), {}],
    ['paladino', 'custode', 'Custode', 'scudo', V(5, 1, 1, 0, 0, 2, 3, 2), {}],
    ['ladro', 'assassino', 'Assassino', 'solitario', V(2, 3, 0, 3, 2, 1, 0, 1), {}],
    ['ladro', 'acrobata', 'Acrobata', 'agile', V(3, 1, 0, 2, 3, 2, 1, 1), { mov: 6 }],
    ['ranger', 'cacciatore', 'Cacciatore', 'falco', V(3, 3, 0, 3, 1, 0, 1, 1), {}],
    ['ranger', 'esploratore', 'Esploratore', 'passo', V(4, 2, 0, 1, 3, 1, 1, 1), { mov: 6 }],
    ['mago', 'arcimago', 'Arcimago', 'ardore', V(2, 0, 4, 2, 1, 1, 0, 3), {}],
    ['mago', 'evocatore', 'Evocatore', 'eco', V(4, 0, 2, 1, 1, 2, 2, 2), { armi: ['magia', 'cura'], dono: 'rintocco' }],
    ['stregone', 'draconico', 'Sangue di drago', 'ardore', V(5, 0, 3, 1, 1, 0, 2, 1), {}],
    ['stregone', 'tempesta', 'Anima di tempesta', 'agile', V(2, 0, 3, 2, 3, 2, 0, 1), { mov: 5 }],
    ['warlock', 'pattolama', 'Lama del patto', 'solitario', V(3, 3, 1, 2, 2, 0, 1, 1), { armi: ['magia', 'spada'], dono: 'lama' }],
    ['warlock', 'pattocupo', 'Patto cupo', 'rovi', V(4, 1, 3, 1, 1, 0, 2, 2), {}],
    ['chierico', 'sacerdote', 'Gran sacerdote', 'mani', V(4, 0, 3, 1, 1, 2, 1, 2), {}],
    ['chierico', 'inquisitore', 'Martello sacro', 'luce', V(4, 3, 1, 2, 0, 1, 2, 1), {}],
    ['druido', 'rovaio', 'Signore dei rovi', 'rovi', V(5, 1, 2, 1, 1, 1, 2, 1), {}],
    ['druido', 'vocebosco', 'Voce del bosco', 'passo', V(3, 0, 3, 1, 2, 2, 1, 2), { mov: 5 }],
    ['bardo', 'cantore', 'Cantore', 'eco', V(3, 1, 3, 1, 1, 3, 1, 2), {}],
    ['bardo', 'schermitore', 'Schermitore', 'agile', V(2, 3, 0, 3, 3, 1, 1, 0), {}],
    ['monaco', 'pugnoferro', 'Pugno di ferro', 'breccia', V(4, 3, 0, 1, 1, 0, 3, 1), {}],
    ['monaco', 'ventocorsa', 'Passo del vento', 'agile', V(2, 2, 0, 2, 4, 1, 0, 2), { mov: 6 }],
    ['cavaliere', 'templare', 'Templare', 'sbarramento', V(5, 1, 0, 1, 0, 1, 4, 2), {}],
    ['cavaliere', 'giostratore', 'Giostratore', 'rincorsa', V(3, 4, 0, 2, 2, 0, 1, 0), { mov: 5 }],
    ['vampiro', 'conte', 'Conte della notte', 'furia', V(3, 3, 2, 2, 1, 0, 1, 1), {}],
    ['vampiro', 'pipistrello', 'Ala di pipistrello', 'agile', V(2, 2, 1, 2, 4, 0, 0, 2), { mov: 6 }],
    ['negromante', 'lich', 'Lich', 'rovi', V(4, 0, 4, 1, 0, 0, 2, 3), {}],
    ['negromante', 'ossario', 'Signore delle ossa', 'sbarramento', V(5, 0, 2, 1, 1, 0, 3, 2), {}],
    ['mannaro', 'capobranco', 'Capobranco', 'eco', V(5, 2, 0, 1, 2, 1, 2, 0), {}],
    ['mannaro', 'belva', 'Belva furiosa', 'furia', V(3, 4, 0, 2, 3, 0, 0, 0), { mov: 6 }],
  ].forEach(([da, id, nome, talento, bonus, x]) => {
    const c = CLASSI[da];
    CLASSI[id] = { nome, segno: c.segno, da, talento, bonus, dono: x.dono, mov: x.mov || c.mov, cos: c.cos + 1, armi: x.armi || c.armi, arma: c.arma, tag: c.tag, base: c.base.map((v, i) => v + bonus[i]), cres: c.cres, look: Object.assign({}, c.look, { shoulders: 'tondi', cloak: 'lungo' }) }; if (NUOVE.includes(da)) NUOVE.push(id);
  });
  const promozioni = cl => Object.keys(CLASSI).filter(k => CLASSI[k].da === cl);
  const puoPromuovere = u => u.liv >= COSTANTI.promozione && promozioni(u.classe).length > 0;
  function promuovi(u, nuova) {
    if (!puoPromuovere(u) || CLASSI[nuova].da !== u.classe) return false;
    u.classe = nuova; const c = CLASSI[nuova];
    STAT.forEach((k, i) => { u.stat[k] += c.bonus[i]; });
    if (c.dono && !u.armi.includes(c.dono) && u.armi.length < COSTANTI.maxArmi) u.armi.push(c.dono);
    return true;
  }
  const talento = (u, t) => CLASSI[u.classe].talento === t;
  // La potenza di un'arma in mano a chi la porta: i nostri fanno un po' meno male.
  const potenza = (u, w) => u.lato === 'loro' || w.tipo === 'cura' ? w.pot : w.noi || Math.max(1, Math.round(w.pot * COSTANTI.nostre.arma));
  // I quattro gradi di ogni tipo d'arma. rifornisci: chi comincia da un capitolo avanzato non ha più le armi vecchie.
  const GRADI = { spada: ['spadavecchia', 'lama', 'acciaio', 'argento'], lancia: ['lanciavecchia', 'lancia', 'alabarda', 'partigiana'], ascia: ['scurevecchia', 'scure', 'bipenne', 'mannaia'], arco: ['arcovecchio', 'arco', 'arcocorno', 'arcotasso'], magia: ['brace', 'fulmine', 'vampa', 'folgore'], cura: ['rintocco', 'rintocco', 'carillon', 'carillon'], artigli: ['pugni', 'fasce', 'tirapugni', 'artiglione'] };
  const rifornisci = (u, grado) => { u.armi = [...new Set(u.armi.map(a => { const g = (GRADI[ARMI[a].tipo] || []).indexOf(a); return g >= 0 && g < grado ? GRADI[ARMI[a].tipo][grado] : a; }))]; return u; };
  // Quello che si compra adesso: tempra = la fucina è ampliata, se = la storia lo permette.
  const inVendita = (a, tempra, se) => { const w = ARMI[a]; return !!w.prezzo && !w.vecchia && (!w.fucina || !!tempra) && (!w.se || !!se(w.se)); };
  const portata = (u, w) => ({ min: w.min, max: w.max + (w.tipo === 'arco' && talento(u, 'falco') ? 1 : 0) });
  const aTiro = (u, w, d) => { const p = portata(u, w); return w.tipo !== 'cura' && d >= p.min && d <= p.max; };
  const raggioCura = u => talento(u, 'mani') ? 2 : 1;

  // Legami: chiave con i due nomi in ordine alfabetico, "haldrek_maerin".
  // I pegni: piccoli oggetti, uno a testa, che danno una passiva a chi li porta. Si scambiano fuori dalla battaglia; chi cade tra i nemici lo lascia.
  const PEGNI = {
    guanto: { nome: 'Guanto di velluto', gruppo: 'Attacco', testo: 'Chi attacchi non può contrattaccare.' },
    sasso: { nome: 'Sasso di fiume', gruppo: 'Attacco', testo: '+4 danni al primo colpo su chi ha la vita piena.' },
    dente: { nome: 'Dente di lupo', gruppo: 'Attacco', testo: 'Quando abbatti qualcuno recuperi 5 di vita.' },
    dado: { nome: 'Dado truccato', gruppo: 'Attacco', testo: '+15 al critico, ma −10 alla mira.' },
    laccio: { nome: 'Laccio rosso', gruppo: 'Attacco', testo: 'Per colpire due volte ti bastano 2 punti di velocità in più, invece di 4.' },
    medaglia: { nome: 'Medaglia rovesciata', gruppo: 'Difesa', testo: 'Annulla lo svantaggio contro la classe che ti batte.' },
    bottone: { nome: 'Bottone di Emmerel', gruppo: 'Difesa', testo: 'Una volta a battaglia, un colpo mortale ti lascia con 1 di vita.' },
    scaglia: { nome: 'Scaglia di bronzo', gruppo: 'Difesa', testo: '−3 danni dagli attacchi a distanza.' },
    specchietto: { nome: 'Specchietto', gruppo: 'Difesa', testo: 'Rimanda un terzo del danno a chi ti colpisce con la magia. Non uccide.' },
    campanello: { nome: 'Campanello muto', gruppo: 'Difesa', testo: 'Nessuno può colpirti con un critico, e il rintocco dei capi non ti ferisce.' },
    suole: { nome: 'Suole di feltro', gruppo: 'Movimento', testo: '+1 passo.' },
    fune: { nome: 'Fune da carro', gruppo: 'Movimento', testo: 'Dopo aver attaccato puoi spostarti ancora di 2 caselle. Dalle buche esci subito.' },
    mantello: { nome: 'Mantello del guado', gruppo: 'Movimento', testo: 'Boschi, colline e paludi costano un passo solo, e le spine non ti feriscono.' },
    fischietto: { nome: 'Fischietto', gruppo: 'Movimento', testo: 'I compagni accanto a te a inizio turno hanno +1 passo.' },
    nastro: { nome: 'Nastro della festa', gruppo: 'Squadra', testo: 'I compagni accanto a te hanno +10 alla mira.' },
    tazza: { nome: 'Tazza sbeccata', gruppo: 'Squadra', testo: 'Cure e pozioni ti rendono la metà in più.' },
    quaderno: { nome: 'Quaderno a righe', gruppo: 'Squadra', testo: '+50% di esperienza.' },
    lanterna: { nome: 'Lanterna cieca', gruppo: 'Squadra', testo: '+3 danni contro la Bruma, ma le sue creature cercano te.' },
    // Presi ai capi: ognuno fa in piccolo la mossa di chi lo portava.
    gettone: { nome: 'Gettone del pedaggio', gruppo: 'Difesa', testo: 'I nemici che ti arrivano accanto si fermano lì.' },
    sperone: { nome: 'Sperone', gruppo: 'Attacco', testo: 'Più lontano parti, più colpisci forte: +1 danno a casella, fino a 4.' },
    piccone: { nome: 'Piccone corto', gruppo: 'Attacco', testo: 'Boschi, colline e muri di scudi non proteggono chi colpisci.' },
    rovo: { nome: 'Ramo di rovo', gruppo: 'Difesa', testo: 'Chi ti colpisce da vicino perde 3 di vita. Non uccide.' },
    tizzone: { nome: 'Tizzone', gruppo: 'Attacco', testo: 'Chi colpisci brucia, e a fine turno perde 3 di vita. Non uccide. Il fuoco non ti ferisce.' },
    borchia: { nome: 'Borchia di scudo', gruppo: 'Difesa', testo: 'Con un compagno accanto, −3 danni dai colpi che non sono incanti.' },
    sigillo: { nome: 'Sigillo del Reggente', gruppo: 'Attacco', testo: 'Una volta a battaglia, se attacchi e abbatti qualcuno puoi agire ancora.' },
    canto: { nome: 'Foglio del coro', gruppo: 'Squadra', testo: 'I compagni accanto a te fanno 2 danni in più.' },
    penna: { nome: 'Penna rossa', gruppo: 'Attacco', testo: 'Chi colpisci fa 3 danni in meno fino alla fine del suo prossimo turno.' },
    fazzoletto: { nome: 'Fazzoletto annodato', gruppo: 'Difesa', testo: 'Una volta a battaglia, con un compagno accanto, un colpo non ti fa danno.' },
    batacchio: { nome: 'Batacchio spaiato', gruppo: 'Attacco', testo: 'Nei turni 3, 6, 9 e così via fai 5 danni in più.' },
  };
  // I pegni di coppia nascono da un legame di terzo grado. Li porta uno dei due; se stanno entro due caselle valgono per tutti e due.
  // "fa": gli effetti, con i nomi dei pegni qui sopra o di quelli nuovi (ristoro, filo, lume). "piu": punti in più nello scontro.
  const VICINI = 'Entro due caselle vale per tutti e due.';
  const coppia = (a, b, nome, testo, fa, piu) => ({ nome, gruppo: 'Coppia', testo, coppia: [a, b], fa: fa || [], piu: piu || {} });
  Object.assign(PEGNI, {
    cinghia: coppia('haldrek', 'maerin', 'Cinghia dello scudo', '−2 danni subiti. Nessun critico contro di te, e il rintocco dei capi non ti ferisce.', ['campanello'], { difesa: 2 }),
    foglia: coppia('maerin', 'sirrel', 'Sasso con la foglia', '+4 danni al primo colpo su chi ha la vita piena, e +10 alla mira.', ['sasso'], { mira: 10 }),
    chiave: coppia('haldrek', 'ulmgar', 'Chiave della locanda', 'A inizio turno recuperi 4 di vita.', ['ristoro']),
    benda: coppia('ulmgar', 'sirrel', 'Benda annodata', 'Una volta a battaglia, un colpo mortale ti lascia con 1 di vita.', ['bottone']),
    campanaccio: coppia('maerin', 'drusk', 'Campanaccio della capra', '+1 passo.', ['suole']),
    fibbia: coppia('haldrek', 'kessrin', 'Fibbia rifusa', '−1 danno subito, e altri −3 dagli attacchi a distanza.', ['scaglia'], { difesa: 1 }),
    gavetta: coppia('ardreth', 'haldrek', 'Gavetta calda', 'Cure e pozioni ti rendono la metà in più, e subisci 1 danno in meno.', ['tazza'], { difesa: 1 }),
    tondo: coppia('maerin', 'ommu', 'Bottone tondo', '+15 a schivare.', [], { schiva: 15 }),
    scheggia: coppia('ardreth', 'ommu', 'Scheggia dei due passi', 'Dopo aver attaccato puoi spostarti ancora di 2 caselle. Dalle buche esci subito.', ['fune']),
    fiore: coppia('haldrek', 'tibbolt', 'Fiore nell’elmo', '+10 alla mira. Nessun critico contro di te, e il rintocco dei capi non ti ferisce.', ['campanello'], { mira: 10 }),
    ricevuta: coppia('grubbok', 'tibbolt', 'Ricevuta numero uno', '+50% di esperienza e +10 al critico.', ['quaderno'], { crit: 10 }),
    rocchetto: coppia('wenlow', 'ulmgar', 'Rocchetto buono', 'Le cure che fai rendono 5 in più.', ['filo']),
    vasetto: coppia('nevrin', 'kessrin', 'Vasetto storto', '+10 alla mira, e rimanda un terzo del danno a chi ti colpisce con la magia.', ['specchietto'], { mira: 10 }),
    multa: coppia('maerin', 'grubbok', 'Multa stracciata', 'Annulla lo svantaggio contro la classe che ti batte, e nessuno può multarti.', ['medaglia', 'esente']),
    lampada: coppia('maerin', 'thessik', 'Lampada da fronte', '+3 danni contro la Bruma e +10 alla mira.', ['lume'], { mira: 10 }),
    cucchiaio: coppia('ghesk', 'haldrek', 'Cucchiaio con il nome', 'I compagni accanto a te a inizio turno hanno +1 passo.', ['fischietto']),
    pigna: coppia('haldrek', 'sirrel', 'Pigna numero due', '+4 danni al primo colpo su chi ha la vita piena, e −1 danno subito.', ['sasso'], { difesa: 1 }),
    diapason: coppia('maerin', 'kessrin', 'Diapason di bronzo', '+3 danni contro la Bruma, e −1 danno subito.', ['lume'], { difesa: 1 }),
    giacca: coppia('maerin', 'skarth', 'Giacca senza strappi', 'Boschi, colline e paludi costano un passo solo, le spine non ti feriscono, e +10 a schivare.', ['mantello'], { schiva: 10 }),
  });
  const puoPortare = (eroe, p) => !PEGNI[p].coppia || PEGNI[p].coppia.includes(eroe);
  // I pegni di coppia che un compagno vicino divide con u in questo momento.
  const insieme = (st, u) => !st || !st.unita || !u.eroe || u.lato !== 'noi' || u.multa ? [] : st.unita.filter(o => o.id !== u.id && o.eroe && o.lato === 'noi' && o.pegno && !o.multa && o.pegno !== u.pegno && (PEGNI[o.pegno].coppia || []).includes(u.eroe) && PEGNI[o.pegno].coppia.includes(o.eroe) && dist(o, u) <= 2).map(o => o.pegno);
  const suoi = (u, st) => [...(PEGNI[u.pegno] && !u.multa ? [u.pegno] : []), ...insieme(st, u)];
  const ha = (u, p, st) => suoi(u, st).some(k => k === p || (PEGNI[k].fa || []).includes(p));
  const sa = (u, p, st) => ha(u, p, st) || TALENTI[CLASSI[u.classe].talento || 'eco'].fa === p; // dal pegno o dalla classe
  const piu = (u, k, st) => suoi(u, st).reduce((s, p) => s + ((PEGNI[p].piu || {})[k] || 0), 0);
  // Le armi nate da un legame colpiscono più forte (o curano di più) con l'altro vicino.
  const inCoppia = (st, u, w) => !!(w && w.con && st && st.unita && st.unita.some(o => o.eroe === w.con && o.lato === u.lato && dist(o, u) <= 2));
  const passi = u => CLASSI[u.classe].mov + (ha(u, 'suole') ? 1 : 0) + (u.fischio ? 1 : 0);
  const chiave = (a, b) => [a, b].sort().join('_');
  const grado = punti => COSTANTI.legami.filter(s => punti >= s).length;

  const IA = { attacca: 'Avanza sempre', guardia: 'Attacca chi si avvicina', fermo: 'Non si muove', quieto: 'Non combatte' };
  const OBIETTIVI = { tutti: 'Sconfiggi tutti i nemici', capo: 'Sconfiggi il comandante', resisti: 'Resisti', raggiungi: 'Porta il capo squadra al traguardo', scorta: 'Porta i carri al traguardo' };

  const copia = o => JSON.parse(JSON.stringify(o));
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));
  const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

  function caso(st) { // mulberry32, seme dentro lo stato
    st.seme = (st.seme + 0x6D2B79F5) | 0;
    let t = Math.imul(st.seme ^ (st.seme >>> 15), 1 | st.seme);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // ---------- unità ----------
  function statDi(classe, liv) {
    const c = CLASSI[classe], s = {};
    STAT.forEach((k, i) => { s[k] = c.base[i] + Math.round(c.cres[i] * (liv - 1) / 100); });
    return s;
  }
  function creaEroe(def) {
    const s = copia(def.stat || statDi(def.classe, def.liv || 1)); s.pv = Math.round(s.pv * COSTANTI.nostre.vita);
    return { id: def.id, eroe: def.id, nome: def.nome, classe: def.classe, liv: def.liv || 1, exp: 0, stat: copia(s), armi: def.armi.slice(), arma: 0, pozioni: 2, sprite: def.sprite || '', capo: !!def.capo, ...(def.figura ? { figura: def.figura } : null) };
  }
  // Chi si unisce tardi non resta indietro: sale fino al livello chiesto.
  function cresciuto(u, liv, seme) { for (let k = 0; u.liv < Math.min(liv || 1, COSTANTI.livelloMax); k++) allena(u, (seme || 0) * 97 + k * 13 + 5); return u; }
  const arma = u => ARMI[u.armi[u.arma]];
  const attiva = u => { const i = u.armi.findIndex(a => ARMI[a].tipo !== 'cura'); return arma(u) && arma(u).tipo !== 'cura' ? u.arma : i; };

  // ---------- battaglia ----------
  // Un nemico con "se" c'è solo se la storia ricorda quella cosa; con "!" davanti, solo se non la ricorda.
  const presente = (n, vs) => !n.se || (n.se[0] === '!' ? !(vs || {})[n.se.slice(1)] : !!(vs || {})[n.se]);
  // Prima di combattere si scelgono i posti, tranne in un'imboscata: vera sempre, o solo se la storia ricorda qualcosa.
  const imboscata = (m, vs) => !!m.imboscata && (m.imboscata === true || presente({ se: m.imboscata }, vs));
  function scambia(st, u, x, y) { // va su una casella di partenza; chi c'era prende il suo posto
    if (!(st.schiera || []).some(p => p[0] === x && p[1] === y) || !st.schiera.some(p => p[0] === u.x && p[1] === u.y)) return false;
    const o = st.unita.find(k => k.x === x && k.y === y); if (o && (o === u || o.lato !== 'noi' || o.guida)) return false;
    if (o) { o.x = u.x; o.y = u.y; o.da = [o.x, o.y]; } u.x = x; u.y = y; u.da = [x, y]; return true;
  }
  function creaBattaglia(camp, idMappa, squadra, opz) {
    const m = (opz && opz.mappa) || camp.mappe[idMappa], vs = (opz && opz.vars) || {};
    const st = {
      mappa: idMappa, w: m.righe[0].length, h: m.righe.length, righe: m.righe.slice(), obiettivo: copia(m.obiettivo),
      unita: [], rinforzi: [], gradi: (opz && opz.gradi) || {}, punti: {}, turno: 1, fase: 'noi', seme: (opz && opz.seme) || 1, clessidre: ((DIFFICOLTA[(opz || {}).difficolta] || DIFFICOLTA.normale).clessidre) + ((opz && opz.clessidreInPiu) || 0), esito: null, vars: Object.assign({ suonate: vs.suonate || 0 }, m.nostra ? { spente: vs.spente || 0 } : null), caduti: [], presi: [], detti: [], bussa: !!m.muta, suonaOgni: m.suonaOgni || 0, nostra: !!m.nostra, aprono: m.aprono || 0, entro: m.entro || 0, sa: Object.fromEntries(Object.keys(vs).filter(k => vs[k]).map(k => [k, 1])),
    };
    squadra.slice(0, Math.min(COSTANTI.inCampo, m.partenze.length)).forEach((e, i) => {
      const u = copia(e); for (const k of ['multa', 'fiacco', 'brucia', 'parato', 'bis', 'cucito', 'da', 'copre', 'colpi']) delete u[k];
      Object.assign(u, { lato: 'noi', x: m.partenze[i][0], y: m.partenze[i][1], pv: u.fasciato ? Math.ceil(u.stat.pv * FERITO) : u.stat.pv, fatto: false });
      u.arma = Math.max(0, u.arma || 0);
      st.unita.push(u);
    });
    if (m.obiettivo.tipo === 'scorta') { // gente con un carro: cammina da sola a fine turno, si difende appena
      st.salvi = 0; st.chi = (m.scortati || {}).id || 'carri'; for (const k of ['_salvi', '_persi']) st.vars[st.chi + k] = vs[st.chi + k] || 0; // "scortati": gente a piedi invece dei carri
      (m.scorta || []).forEach((c, i) => { const stat = statDi('lanciere', c.liv || 1); stat.for = Math.max(1, stat.for - 6); stat.pv = Math.ceil(stat.pv * .65); st.unita.push({ id: 'c' + i, nome: c.nome, classe: 'lanciere', liv: c.liv || 1, exp: 0, stat, pv: stat.pv, armi: ['lancia'], arma: 0, pozioni: 0, sprite: c.sprite || '', lato: 'noi', x: c.x, y: c.y, guida: true, fatto: true, conta: c.conta }); });
    }
    m.nemici.forEach((n, i) => {
      // "se" fa comparire il nemico solo se la storia ricorda quella cosa; chi è già con noi (o è caduto) non torna.
      if (!presente(n, vs)) return;
      if (n.eroe && (vs[n.eroe + '_con_noi'] || vs['caduto_' + n.eroe])) return;
      const eroe = n.eroe && (camp.eroi || []).find(e => e.id === n.eroe);
      const u = eroe ? cresciuto(creaEroe(eroe), n.liv, i) : { nome: n.nome || CLASSI[n.classe].nome, classe: n.classe, liv: n.liv || 1, exp: 0, stat: statDi(n.classe, n.liv || 1), armi: [n.arma || armaBase(n.classe)], arma: 0, pozioni: 0, sprite: n.sprite || '', ...(n.figura ? { figura: n.figura } : null) };
      Object.assign(u, { id: 'n' + i, lato: 'loro', x: n.x, y: n.y, pv: u.stat.pv, fatto: false, ia: n.ia || 'attacca', capo: !!n.capo }, n.conta ? { conta: n.conta } : {}, n.mossa ? { mossa: n.mossa } : {}, n.dal ? { prossima: n.dal } : {});
      const kp = idMappa + ':' + i; if (n.pegno && !((opz && opz.avuti) || {})[kp]) Object.assign(u, { pegno: n.pegno, daDove: kp }); // chi rigioca una battaglia non trova lo stesso pegno due volte
      if (n.debole) for (const k of ['for', 'abi', 'vel']) u.stat[k] = Math.max(1, u.stat[k] - 2); // colpisce piano ma regge come gli altri: per le prime battaglie
      if (!eroe) { u.stat.pv = Math.round(u.stat.pv * COSTANTI.loro.vita(u.liv)); const f = COSTANTI.loro.forza(u.liv); u.stat.for += f; u.stat.mag += f; u.pv = u.stat.pv; }
      if (n.capo && !eroe) { u.stat.pv += 6; u.stat.dif += 1; u.stat.res += 1; u.pv = u.stat.pv; }
      if (n.turno > 1) st.rinforzi.push(Object.assign(u, { turno: n.turno })); else st.unita.push(u);
    });
    if (camp.bussare && vs[camp.bussare]) st.sceglie = true; // da un certo punto della storia si può scegliere: suonare o bussare
    if (m.tieni) st.tieni = m.tieni.map(t => ({ x: t.x, y: t.y, nome: t.nome }));
    tara(st, opz && opz.difficolta); fischia(st); return st;
  }
  // Il fischietto vale per tutto il turno di chi, all'inizio, ce l'aveva accanto.
  // "da": dove comincia il turno, per chi colpisce di rincorsa.
  function fischia(st) { for (const u of st.unita) if (u.lato === st.fase) u.da = [u.x, u.y]; else delete u.da; for (const u of st.unita) if (u.lato === st.fase && !u.guida && (st.unita.some(o => o.id !== u.id && o.lato === u.lato && ha(o, 'fischietto', st) && dist(o, u) === 1) || (!ha(u, 'suole') && ha(u, 'suole', st)))) u.fischio = 1; else delete u.fischio; }
  const armaBase = cl => CLASSI[cl].arma || Object.keys(ARMI).find(a => CLASSI[cl].armi.includes(ARMI[a].tipo) && ARMI[a].tipo !== 'cura');

  const terreno = (st, x, y) => TERRENI[(st.righe[y] || '')[x]] || TERRENI.M;
  const dentro = (st, x, y) => x >= 0 && y >= 0 && x < st.w && y < st.h;
  const unitaIn = (st, x, y) => st.unita.find(u => u.x === x && u.y === y);
  const trova = (st, id) => st.unita.find(u => u.id === id);
  // ---------- mosse dei capi ----------
  // Un nemico con "mossa" la annuncia all'inizio del nostro turno (u.avviso, con le caselle), e la fa appena il turno finisce. A metà vita c'è la svolta.
  // Il colpo non abbatte mai: lascia almeno 1 di vita. "ogni" e "dopo": turni tra un annuncio e l'altro, prima e dopo la svolta.
  const MOSSE = {
    sbarra: { nome: 'Sbarra del pedaggio', ogni: 3, dopo: 2, testo: 'Cala la sbarra sul ponte: per un turno non si passa. Chi resta sul ponte la tiene aperta, ma si fa male.', svolta: 'A metà vita viene avanti e chiude più spesso.', qui: 'Qui cala la sbarra', danno: u => 4 + Math.floor(u.liv / 5) },
    ordine: { nome: 'Ordine del Reggente', ogni: 3, dopo: 2, testo: 'Indica una guardia: nel suo turno agirà due volte.', svolta: 'A metà vita ricaccia indietro chi gli sta attorno.', qui: 'Qui si viene respinti', danno: u => 5 + Math.floor(u.liv / 5) },
    spine: { nome: 'Spine', ogni: 2, dopo: 2, testo: 'Fa crescere le spine attorno a sé, a croce e poi negli angoli. Restano un turno: rallentano e feriscono chi ci si ferma.', svolta: 'A metà vita fa crescere le spine anche sotto i piedi dei più vicini.', qui: 'Qui crescono le spine', danno: u => 4 + Math.floor(u.liv / 5) },
    scavo: { nome: 'Buche', ogni: 4, dopo: 3, testo: 'Fa cedere la terra sotto il più vicino e attorno a lui. Chi cade nella buca salta il turno dopo.', svolta: 'A metà vita scava un cunicolo e sbuca altrove, riprendendo fiato. Se l’uscita è occupata, resta dov’è.', qui: 'Qui cede la terra', danno: u => 2 + Math.floor(u.liv / 6) },
    carica: { nome: 'Carica', ogni: 3, dopo: 2, testo: 'Corre lungo la linea segnata e travolge chi trova. Una classe Scudo la ferma, e si fa male la metà.', svolta: 'A metà vita carica due volte di fila.', qui: 'Qui passa la carica', danno: u => 3 + Math.floor(u.liv / 4) },
    coro: { nome: 'Coro', ogni: 3, dopo: 3, testo: 'Chiama uno spettro da ogni casella segnata. Se la casella è occupata, non arriva nessuno.', svolta: 'A metà vita si sdoppia: il falso tremola, e svanisce al primo colpo.', qui: 'Da qui esce uno spettro', danno: () => 0 },
    muro: { nome: 'Muro di scudi', ogni: 3, dopo: 2, testo: 'Chiama le guardie vicine accanto a sé. Per un turno, chi sta nel muro si fa male la metà. L’incanto ci passa, e chi è preso da due lati resta scoperto. Se occupi un posto segnato, lì non arriva nessuno.', svolta: 'A metà vita rompe la fila e attacca da solo, due volte per turno.', qui: 'Qui si mette una guardia', danno: () => 0 },
    fuoco: { nome: 'Fuoco', ogni: 1, dopo: 1, testo: 'Dà fuoco alla terra sotto il più vicino, poi per due turni le fiamme si allargano. Bruciano anche i suoi, ma non i fuochisti.', svolta: 'A metà vita accende due fuochi insieme.', qui: 'Qui arriva il fuoco', danno: u => 3 + Math.floor(u.liv / 6) },
    multa: { nome: 'Multa', ogni: 3, dopo: 3, testo: 'Multa uno dei tuoi, se a fine turno è ancora entro tre caselle. Chi è multato non può usare il pegno e colpisce più piano, finché non finisce un turno più lontano o il capo non cade.', svolta: 'A metà vita multa due persone insieme.', qui: 'Qui arriva la multa', danno: () => 0 },
    seguace: { nome: 'Gente fidata', ogni: 1, dopo: 1, testo: 'Uno dei suoi gli fa da scudo: finché quello è in piedi, il capo non si ferisce. Può chiederlo due volte a battaglia.', svolta: 'A metà vita resta senza scudo, ma colpisce più forte.', qui: '', danno: () => 0 },
    rintocco: { nome: 'Rintocco', ogni: 1, dopo: 1, testo: 'Conta tre turni, poi suona e colpisce chiunque riesca a vedere. Dietro un muro o una cassa si è al riparo.', svolta: 'A metà vita conta solo fino a due.', qui: 'Qui arriva il rintocco', danno: u => 5 + Math.floor(u.liv / 4) },
  };
  const SCUDI = 2, UFFICIO = 3, PENALE = 3; // quante volte ci si può far difendere; quanto è larga la zona di una multa, e quanto danno toglie
  const ECHI = 4; // quanti spettri può chiamare un coro in tutta la battaglia
  const PUNGE = 3, brumoso = u => (CLASSI[u.classe].tag || []).includes('bruma');
  const segnoIn = (st, x, y) => (st.segni || []).find(s => s.x === x && s.y === y);
  const ignifugo = u => u.mossa === 'fuoco' || ha(u, 'tizzone') || ['fuochista', 'piromante', 'lanternaio'].includes(u.classe);
  // Le spine sono di Bruma, e la Bruma ci passa in mezzo. Il fuoco non guarda da che parte stai, ma chi lo maneggia per mestiere non si brucia.
  const colpibile = (u, tipo) => !u.guida && (tipo === 'fuoco' ? !ignifugo(u) && u.ia !== 'quieto' : u.lato === 'noi' && !(tipo === 'spine' && (brumoso(u) || ha(u, 'mantello'))) && !(tipo === 'rintocco' && ha(u, 'campanello')));
  const scotta = s => s && (s.tipo === 'spine' || s.tipo === 'fuoco');
  const protetto = (st, u) => !!u.difeso && u.lato === 'loro' && st.unita.some(o => o.id === u.difeso && o.lato === 'loro');
  // Da una casella all'altra, senza muri né casse in mezzo. L'acqua non copre.
  function siVedono(st, a, b) {
    const n = Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) * 4;
    for (let i = 1; i < n; i++) { const x = Math.round(a.x + (b.x - a.x) * i / n), y = Math.round(a.y + (b.y - a.y) * i / n), t = (st.righe[y] || '')[x]; if (!(x === a.x && y === a.y) && !(x === b.x && y === b.y) && t !== '~' && terreno(st, x, y).costo >= 99) return false; }
    return true;
  }
  const sgombre = st => st.righe.flatMap((r, y) => [...r].map((_, x) => [x, y])).filter(([x, y]) => calpestabile(st, x, y));
  // Chi è nel muro: ha accanto un altro del muro, e non più di uno dei nostri.
  const nelMuro = (st, u) => !!u.serrato && st.unita.some(o => o.id !== u.id && o.serrato && dist(o, u) === 1) && st.unita.filter(o => o.lato !== u.lato && !o.guida && dist(o, u) === 1).length < 2;
  // Chi può andare in quali posti del muro: per ogni casella libera la guardia più vicina, con la strada.
  function fila(st, u, posti) {
    const g = st.unita.filter(o => o.lato === 'loro' && o.id !== u.id && !o.capo && !o.mossa && !o.guida && o.ia !== 'quieto' && !brumoso(o) && dist(o, u) <= 5), usati = new Set(), out = [];
    for (const [x, y] of posti) { const o = unitaIn(st, x, y); if (o && g.includes(o)) { usati.add(o.id); out.push({ o, strada: [[x, y]] }); } }
    for (const [x, y] of posti) if (!unitaIn(st, x, y)) {
      const m = g.filter(o => !usati.has(o.id)).map(o => { const c = cammini(st, o, 6); return { o, c, n: c[x + ',' + y] }; }).filter(k => k.n).sort((a, b) => a.n.c - b.n.c)[0];
      if (m) { usati.add(m.o.id); out.push({ o: m.o, strada: percorso(m.c, x, y) }); }
    }
    return out;
  }
  const calpestabile = (st, x, y) => dentro(st, x, y) && terreno(st, x, y).costo < 99;
  // I posti dove si arriva davvero a piedi: niente muri e niente acqua (cammini li conta come carissimi, non come chiusi).
  const liberi = (st, u) => Object.values(cammini(st, u, 98, true)).filter(p => calpestabile(st, p.x, p.y));
  // La strada di una carica: dritta verso il bersaglio e due caselle oltre, finché il terreno lo permette.
  function linea(st, da, a) {
    const dx = Math.abs(a.x - da.x), dy = Math.abs(a.y - da.y), sx = Math.sign(a.x - da.x), sy = Math.sign(a.y - da.y), out = []; let x = da.x, y = da.y, i = 0, j = 0;
    for (let k = dx + dy + 2; k > 0; k--) { if (dx && (!dy || (i + .5) / dx <= (j + .5) / dy)) { x += sx; i++; } else { y += sy; j++; } if (!calpestabile(st, x, y)) break; out.push([x, y]); }
    return out;
  }
  // Le caselle su cui la mossa arriva davvero, adesso: uno Scudo sulla strada ferma la carica lì.
  function celleVive(st, u, a = u.avviso) {
    if (a.tipo !== 'carica') return a.celle; const out = [];
    for (const l of a.linee) for (const c of l) { out.push(c); const o = unitaIn(st, c[0], c[1]); if (o && colpibile(o, 'carica') && segno(o) === 'scudo') return out; }
    return out;
  }
  const quanto = (o, a) => a.tipo === 'carica' && segno(o) === 'scudo' ? Math.ceil(a.danno / 2) : a.danno;
  function mira(st, u) { // cosa farà, o null se per ora non serve
    const noi = st.unita.filter(o => o.lato === 'noi' && !o.guida).sort((a, b) => dist(a, u) - dist(b, u)), M = MOSSE[u.mossa], danno = M.danno(u); if (!noi.length) return null;
    const buone = l => l.filter(([x, y], i) => calpestabile(st, x, y) && !(x === u.x && y === u.y) && l.findIndex(q => q[0] === x && q[1] === y) === i);
    if (u.mossa === 'sbarra') {
      const file = st.righe.flatMap((r, y) => r.includes('=') ? [y] : []).sort((a, b) => Math.abs(a - u.y) - Math.abs(b - u.y)); if (!file.length) return null;
      return { tipo: 'sbarra', danno, celle: [...st.righe[file[0]]].flatMap((c, x) => c === '=' ? [[x, file[0]]] : []) };
    }
    if (u.mossa === 'ordine') {
      const g = st.unita.filter(o => o.lato === 'loro' && o.id !== u.id && !o.capo && o.ia !== 'quieto').map(o => ({ o, d: Math.min(...noi.map(n => dist(n, o) - passi(o))) })).sort((a, b) => a.d - b.d)[0];
      const respinge = u.svolta && dist(noi[0], u) <= 3 && (!g || u.giri % 2 === 0);
      if (g && !respinge) return { tipo: 'ordine', chi: g.o.id, celle: [] };
      return dist(noi[0], u) > 3 ? null : { tipo: 'respinge', danno, celle: buone([-1, 0, 1].flatMap(a => [-1, 0, 1].map(b => [u.x + a, u.y + b]))) };
    }
    if (u.mossa === 'scavo') {
      if (u.svolta && u.giri === 0) { // l'uscita: il posto libero più lontano dai nostri, senza andare troppo in là
        const p = liberi(st, u).filter(p => dist(p, u) >= 2 && dist(p, u) <= 7 && !unitaIn(st, p.x, p.y)).map(p => ({ p, d: Math.min(5, ...noi.map(n => dist(n, p))) })).sort((a, b) => b.d - a.d || dist(a.p, u) - dist(b.p, u))[0];
        if (p) return { tipo: 'tana', danno: 0, celle: [[p.p.x, p.p.y]] };
      }
      const n = noi[0]; return dist(n, u) > 5 ? null : { tipo: 'scavo', danno, celle: buone([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [n.x + a, n.y + b])) };
    }
    if (u.mossa === 'carica') {
      const verso = (da, l) => { for (const n of l) if (dist(n, da) <= 5) { const c = linea(st, da, n); if (c.some(q => q[0] === n.x && q[1] === n.y)) return { n, c }; } return null; };
      const una = verso(u, noi); if (!una) return null; const linee = [una.c];
      if (u.svolta) { const f = una.c[una.c.length - 1], due = verso({ x: f[0], y: f[1] }, noi.filter(n => n !== una.n && !(n.x === f[0] && n.y === f[1])).concat(una.n)); if (due) linee.push(due.c); }
      return { tipo: 'carica', danno, linee, celle: buone(linee.flat()) };
    }
    if (u.mossa === 'coro') {
      const n = Math.min(2, ECHI - (u.chiamati || 0)), da = u.svolta ? st.unita.find(o => o.finto === u.id && caso(st) < .5) || u : u; if (n <= 0 || dist(noi[0], u) > 6) return null; // dopo la svolta non si capisce chi dei due chiama
      const p = liberi(st, da).filter(p => dist(p, da) >= 2 && dist(p, da) <= 3 && !unitaIn(st, p.x, p.y)).map(p => ({ p, d: Math.min(...noi.map(n => dist(n, p))) })).sort((a, b) => a.d - b.d);
      const uno = p[0], due = n > 1 && p.find(q => uno && dist(q.p, uno.p) >= 2); return uno ? { tipo: 'coro', danno: 0, celle: [uno, due].filter(Boolean).map(q => [q.p.x, q.p.y]) } : null;
    }
    if (u.mossa === 'multa') {
      const multe = noi.filter(o => !o.multa && !ha(o, 'esente', st) && dist(o, u) <= UFFICIO + 2).sort((a, b) => !!b.pegno - !!a.pegno).slice(0, u.svolta ? 2 : 1).map(o => o.id);
      return multe.length ? { tipo: 'multa', danno: 0, multe, celle: sgombre(st).filter(([x, y]) => dist({ x, y }, u) <= UFFICIO) } : null;
    }
    if (u.mossa === 'rintocco') return { tipo: 'rintocco', danno, celle: sgombre(st).filter(([x, y]) => !(x === u.x && y === u.y) && siVedono(st, u, { x, y })) };
    if (u.mossa === 'muro') {
      if (dist(noi[0], u) > 6) return null; if (u.svolta) return { tipo: 'ordine', chi: u.id, celle: [] };
      const posti = [[0, 1], [1, 0], [-1, 0], [0, -1]].map(([a, b]) => [u.x + a, u.y + b]).filter(([x, y]) => { const o = calpestabile(st, x, y) && unitaIn(st, x, y); return calpestabile(st, x, y) && (!o || o.lato === 'loro'); }).sort((a, b) => dist({ x: a[0], y: a[1] }, noi[0]) - dist({ x: b[0], y: b[1] }, noi[0])).slice(0, 3);
      const celle = fila(st, u, posti).map(f => f.strada[f.strada.length - 1]); return celle.length ? { tipo: 'muro', danno: 0, celle } : null;
    }
    if (u.mossa === 'fuoco') {
      const croce = ([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]], vicino = ([x, y]) => Math.min(...noi.map(n => dist(n, { x, y }))), acceso = ([x, y]) => (segnoIn(st, x, y) || {}).tipo === 'fuoco';
      const fiamme = (st.segni || []).filter(s => s.tipo === 'fuoco').map(s => [s.x, s.y]);
      if (u.giri && fiamme.length) { const celle = buone(fiamme.flatMap(croce)).filter(c => !acceso(c)).sort((a, b) => vicino(a) - vicino(b)).slice(0, u.svolta ? 6 : 4); return celle.length ? { tipo: 'fuoco', danno, celle, oltre: 1 } : null; }
      u.giri = 0; if (dist(noi[0], u) > 5) return null;
      const altro = u.svolta && noi.find(n => dist(n, noi[0]) >= 2 && dist(n, u) <= 8), da = [noi[0], altro].filter(Boolean).map(n => [n.x, n.y]);
      return { tipo: 'fuoco', danno, celle: buone(da.flatMap(c => [c, ...buone(croce(c)).sort((a, b) => vicino(a) - vicino(b)).slice(0, 2)])) };
    }
    if (dist(noi[0], u) > 5) return null;
    const giro = u.giri % 2 ? [[1, 1], [2, 2], [1, 2], [2, 1]].flatMap(([a, b]) => [[a, b], [-a, b], [a, -b], [-a, -b]]) : [1, 2, 3].flatMap(k => [[k, 0], [-k, 0], [0, k], [0, -k]]);
    return { tipo: 'spine', danno, celle: buone([...giro.map(([a, b]) => [u.x + a, u.y + b]), ...(u.svolta ? noi.filter(o => colpibile(o, 'spine')).slice(0, 3).map(o => [o.x, o.y]) : [])]) };
  }
  function annunciano(st) {
    const ev = [];
    for (const u of st.unita) if (u.mossa && !u.finto && u.lato === 'loro' && st.turno >= (u.prossima || 2)) {
      if (u.mossa === 'seguace') {
        if (u.svolta || protetto(st, u)) continue;
        if (u.difeso) { delete u.difeso; continue; } // il turno in cui lo scudo è caduto resta scoperto
        const g = (u.scudi || 0) < SCUDI && st.unita.filter(o => o.lato === 'loro' && o.id !== u.id && !o.capo && !o.mossa && !o.eroe && o.ia !== 'quieto' && dist(o, u) <= 6).sort((a, b) => dist(a, u) - dist(b, u))[0];
        if (g) { u.difeso = g.id; u.scudi = (u.scudi || 0) + 1; ev.push({ tipo: 'annuncio', id: u.id, cosa: 'seguace', chi: g.id }); } continue;
      }
      if (u.mossa === 'rintocco') {
        u.conto = u.conto ? u.conto - 1 : u.svolta ? 2 : 3; if (u.conto > 1) { ev.push({ tipo: 'annuncio', id: u.id, cosa: 'conto', conto: u.conto }); continue; }
      }
      u.giri = u.giri || 0; const a = mira(st, u); if (!a) continue;
      u.avviso = a; u.giri++; u.prossima = st.turno + MOSSE[u.mossa][u.svolta ? 'dopo' : 'ogni']; ev.push({ tipo: 'annuncio', id: u.id, cosa: a.tipo, chi: a.chi, oltre: a.oltre });
      if (u.mossa === 'fuoco' && u.giri >= 3) { u.giri = 0; u.prossima = st.turno + 2; } // si accende, si allarga due volte, poi un turno di respiro
    }
    return ev;
  }
  const ferisce = (u, n) => { const d = Math.min(n, u.pv - 1); u.pv -= d; return d; };
  function compiono(st) { // finisce il nostro turno: pungono le spine già cresciute, poi si compie quello che era annunciato
    const ev = [];
    for (const s of st.segni || []) { const o = scotta(s) && unitaIn(st, s.x, s.y); if (o && colpibile(o, s.tipo)) { const d = ferisce(o, PUNGE); if (d) ev.push({ tipo: 'urto', id: o.id, danno: d }); } }
    st.segni = (st.segni || []).filter(s => s.fino > st.turno); for (const u of st.unita) delete u.serrato;
    for (const o of st.unita) if (o.multa) { const u = trova(st, o.multa); if (!u || dist(u, o) > UFFICIO) { delete o.multa; ev.push({ tipo: 'saldata', id: o.id }); } }
    for (const u of st.unita) if (u.avviso) {
      const a = u.avviso; delete u.avviso; if (u.lato !== 'loro') continue;
      if (a.tipo === 'ordine') { const g = trova(st, a.chi); if (g && g.lato === 'loro') { g.doppio = 1; ev.push({ tipo: 'mossa', id: u.id, cosa: a.tipo, chi: g.id }); } continue; }
      if (a.tipo === 'multa') {
        const presi = a.multe.map(i => trova(st, i)).filter(o => o && o.lato === 'noi' && dist(o, u) <= UFFICIO); ev.push({ tipo: 'mossa', id: u.id, cosa: presi.length ? 'multa' : 'vuoto' });
        for (const o of presi) { o.multa = u.id; ev.push({ tipo: 'multato', id: o.id }); } continue;
      }
      if (a.tipo === 'rintocco') { delete u.conto; u.prossima = st.turno + 2; }
      if (a.tipo === 'muro') {
        const f = fila(st, u, a.celle); ev.push({ tipo: 'mossa', id: u.id, cosa: f.length ? 'muro' : 'chiusa', celle: a.celle }); if (f.length) u.serrato = 1;
        for (const { o, strada } of f) { const [x, y] = strada[strada.length - 1]; o.x = x; o.y = y; o.serrato = 1; if (strada.length > 1) ev.push({ tipo: 'corre', id: o.id, strada }); }
        continue;
      }
      if (a.tipo === 'tana') {
        const [x, y] = a.celle[0]; if (unitaIn(st, x, y)) { ev.push({ tipo: 'mossa', id: u.id, cosa: 'chiusa', celle: a.celle }); continue; }
        const q = Math.min(Math.ceil(u.stat.pv * .15), u.stat.pv - u.pv), da = [u.x, u.y]; u.x = x; u.y = y; u.pv += q; ev.push({ tipo: 'mossa', id: u.id, cosa: 'tana', celle: a.celle }, { tipo: 'sbuca', id: u.id, da, a: [x, y] }); if (q) ev.push({ tipo: 'cura', da: u.id, a: u.id, quanto: q }); continue;
      }
      if (a.tipo === 'coro') {
        ev.push({ tipo: 'mossa', id: u.id, cosa: 'coro', celle: a.celle });
        for (const [x, y] of a.celle) if (!unitaIn(st, x, y)) {
          const liv = Math.max(1, u.liv - 4), stat = statDi('spettro', liv); stat.pv = Math.ceil(stat.pv * .55); st.echi = (st.echi || 0) + 1; u.chiamati = (u.chiamati || 0) + 1;
          const e = { nome: 'Voce del coro', classe: 'spettro', liv, exp: 0, stat, armi: ['lancia'], arma: 0, pozioni: 0, sprite: '', id: 'e' + st.echi, lato: 'loro', x, y, pv: stat.pv, fatto: true, ia: 'attacca', capo: false, eco: 1 };
          st.unita.push(e); ev.push({ tipo: 'eco', id: e.id });
        }
        continue;
      }
      const vive = celleVive(st, u, a), presi = new Set(); ev.push({ tipo: 'mossa', id: u.id, cosa: a.tipo, celle: a.celle });
      if (a.tipo === 'carica') { // si ferma sull'ultima casella libera della strada
        const f = vive.map((c, i) => [c, i]).filter(([c]) => { const o = unitaIn(st, c[0], c[1]); return !o || o === u; }).pop(), strada = f && [[u.x, u.y], ...vive.slice(0, f[1] + 1)];
        if (f) { u.x = f[0][0]; u.y = f[0][1]; ev.push({ tipo: 'corre', id: u.id, strada }); }
      }
      for (const [x, y] of vive) {
        const o = unitaIn(st, x, y); if (o && colpibile(o, a.tipo) && !presi.has(o.id)) { presi.add(o.id); const d = ferisce(o, quanto(o, a)); ev.push({ tipo: 'urto', id: o.id, danno: d, ferma: a.tipo === 'carica' && segno(o) === 'scudo' }); if (a.tipo === 'scavo' && !ha(o, 'fune', st)) o.sepolto = 1; }
        if (a.tipo === 'spine' || a.tipo === 'scavo' || a.tipo === 'fuoco' || (a.tipo === 'sbarra' && !o)) { st.segni = st.segni.filter(s => s.x !== x || s.y !== y); st.segni.push({ x, y, tipo: a.tipo, fino: st.turno + (a.tipo === 'fuoco' ? 2 : 1) }); }
      }
      const via = (o, p) => (p.x - o.x) * (o.x - u.x) + (p.y - o.y) * (o.y - u.y); // dritto all'indietro, se si può
      if (a.tipo === 'respinge') for (const o of a.celle.map(([x, y]) => unitaIn(st, x, y)).filter(o => o && colpibile(o, a.tipo)).sort((p, q) => dist(q, u) - dist(p, u))) {
        const p = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([i, j]) => ({ x: o.x + i, y: o.y + j })).filter(p => dist(p, u) > dist(o, u) && calpestabile(st, p.x, p.y) && !unitaIn(st, p.x, p.y)).sort((a, b) => via(o, b) - via(o, a))[0];
        if (p) { ev.push({ tipo: 'spinta', id: o.id, strada: [[o.x, o.y], [p.x, p.y]] }); o.x = p.x; o.y = p.y; }
      }
    }
    return ev;
  }
  // Il doppio di un coro: uguale in tutto, ma sulla mappa tremola. Una volta su due è quello vero a cambiare posto.
  function sdoppia(st, u) {
    const p = liberi(st, u).filter(p => dist(p, u) >= 1 && dist(p, u) <= 3 && !unitaIn(st, p.x, p.y)).sort((a, b) => a.c - b.c)[0]; if (!p) return null;
    const f = Object.assign(copia(u), { id: u.id + 'f', finto: u.id, x: p.x, y: p.y, corona: u.capo, capo: false }); delete f.conta; delete f.avviso;
    if (caso(st) < .5) { f.x = u.x; f.y = u.y; u.x = p.x; u.y = p.y; }
    st.unita.splice(st.unita.indexOf(u) + (caso(st) < .5 ? 0 : 1), 0, f); return f;
  }
  function svolte(st) {
    const ev = [];
    for (const u of st.unita.slice()) if (u.mossa && !u.finto && u.lato === 'loro' && !u.svolta && u.pv <= u.stat.pv / 2) { u.svolta = 1; u.giri = 0; u.prossima = Math.min(u.prossima || 2, st.turno + 1); if (u.mossa === 'sbarra' || u.mossa === 'muro') u.ia = 'attacca'; if (u.mossa === 'muro') { delete u.serrato; delete u.avviso; } if (u.mossa === 'seguace') { delete u.difeso; u.furore = 3 + Math.floor(u.liv / 10); } if (u.mossa === 'rintocco' && u.conto > 2) u.conto = 2; const e = { tipo: 'svolta', id: u.id }, f = u.mossa === 'coro' && sdoppia(st, u); if (f) e.falso = f.id; ev.push(e); }
    return ev;
  }
  // Quanta vita si perde restando qui a fine turno.
  function pericolo(st, u, x, y) {
    const s = segnoIn(st, x, y); let n = scotta(s) && colpibile(u, s.tipo) ? PUNGE : 0, w = null;
    for (const o of st.unita) if (o.avviso && o.avviso.danno && colpibile(u, o.avviso.tipo) && o.avviso.celle.some(c => c[0] === x && c[1] === y)) {
      if (o.avviso.tipo === 'carica' && !(u.x === x && u.y === y)) w = w || Object.assign({}, st, { unita: st.unita.map(k => k.id === u.id ? Object.assign({}, u, { x, y }) : k) }); // come sarebbe con u in quel posto
      if (celleVive(o.avviso.tipo === 'carica' && w || st, o).some(c => c[0] === x && c[1] === y)) n += quanto(u, o.avviso);
    }
    return n;
  }
  // Vero se restare qui vuol dire cadere in una buca, e saltare il turno dopo.
  const inBuca = (st, u, x, y) => u.lato === 'noi' && !u.guida && !ha(u, 'fune', st) && st.unita.some(o => o.avviso && o.avviso.tipo === 'scavo' && o.avviso.celle.some(c => c[0] === x && c[1] === y));
  // Chi muove nel turno nemico, in ordine: chi ha ricevuto un ordine compare due volte.
  const inTurno = st => st.unita.filter(u => u.lato === st.fase && !u.fatto).flatMap(u => u.doppio ? [u.id, u.id] : [u.id]);

  function costo(st, u, x, y) {
    const t = terreno(st, x, y), s = u.lato === 'noi' && !u.guida && st.segni && segnoIn(st, x, y);
    if (s && s.tipo === 'sbarra') return 99;
    if (s && colpibile(u, s.tipo)) return t.costo + 1;
    if (t.aspro && (talento(u, 'passo') || ha(u, 'mantello', st))) return 1;
    return t.costo + (t.aspro && (CLASSI[u.classe].tag || []).includes('pesante') ? 1 : 0);
  }

  // Dijkstra. Si attraversano i compagni ma non i nemici. Ritorna { 'x,y': {x,y,c,da,libera} }
  function cammini(st, u, max, ignora, ferma) {
    const ganci = ferma ? st.unita.filter(o => o.lato !== u.lato && sa(o, 'gettone', st)) : []; // accanto a loro ci si ferma
    const res = {}, coda = [{ x: u.x, y: u.y, c: 0, da: null }];
    while (coda.length) {
      let k = 0;
      for (let i = 1; i < coda.length; i++) if (coda[i].c < coda[k].c) k = i;
      const n = coda.splice(k, 1)[0], key = n.x + ',' + n.y;
      if (res[key]) continue;
      const chi = unitaIn(st, n.x, n.y);
      n.libera = (!chi && !(u.lato === 'noi' && tenute(st).some(t => t.x === n.x && t.y === n.y))) || (!!chi && chi.id === u.id); // le cose da tenere si difendono standoci accanto, non sopra
      res[key] = n; if (n.da && ganci.some(o => dist(o, n) === 1)) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = n.x + dx, y = n.y + dy;
        if (!dentro(st, x, y) || res[x + ',' + y]) continue;
        const o = unitaIn(st, x, y);
        if (o && o.lato !== u.lato && !ignora) continue;
        const c = n.c + costo(st, u, x, y);
        if (c <= max) coda.push({ x, y, c, da: key });
      }
    }
    return res;
  }
  const raggiungibili = (st, u) => cammini(st, u, passi(u), false, true);
  function percorso(mappa, x, y) {
    const p = []; let k = x + ',' + y;
    while (k && mappa[k]) { p.unshift([mappa[k].x, mappa[k].y]); k = mappa[k].da; }
    return p;
  }
  // Caselle che l'unità può colpire muovendosi (o da ferma se `fermo`).
  function minaccia(st, u, fermo) {
    if (u.ia === 'quieto') return new Set();
    const out = new Set(), r = fermo ? { a: { x: u.x, y: u.y, libera: true } } : raggiungibili(st, u);
    const ws = u.armi.map(a => ARMI[a]).filter(a => a.tipo !== 'cura');
    for (const w of ws) { const { min, max } = portata(u, w);
      for (const k in r) if (r[k].libera) for (let dx = -max; dx <= max; dx++) for (let dy = -max; dy <= max; dy++) {
        const d = Math.abs(dx) + Math.abs(dy);
        if (d >= min && d <= max && dentro(st, r[k].x + dx, r[k].y + dy)) out.add((r[k].x + dx) + ',' + (r[k].y + dy));
      }
    }
    return out;
  }

  const segno = u => CLASSI[u.classe].segno;
  const vantaggio = (a, b, st) => SEGNI[segno(a)].batte === segno(b) ? (ha(b, 'medaglia', st) ? 0 : 1) : SEGNI[segno(b)].batte === segno(a) ? (ha(a, 'medaglia', st) ? 0 : -1) : 0;
  const velocita = (u, w) => u.stat.vel - Math.max(0, (w ? w.peso : 0) - CLASSI[u.classe].cos);
  const accanto = (st, u, t) => st.unita.some(o => o.id !== u.id && o.lato === u.lato && dist(o, u) === 1 && (!t || talento(o, t)));
  // Somma dei gradi di legame con i compagni entro due caselle (al massimo 4).
  const legame = (st, u) => !u.eroe || u.lato !== 'noi' ? 0 : Math.min(4, st.unita.reduce((s, o) => s + (o.id !== u.id && o.eroe && o.lato === 'noi' && dist(o, u) <= 2 ? (st.gradi || {})[chiave(u.eroe, o.eroe)] || 0 : 0), 0));
  const intesa = (st, u) => st.unita.some(o => o.id !== u.id && o.lato === u.lato && dist(o, u) === 1) ? COSTANTI.intesa : 0;

  function colpoDi(st, a, d, wa, wd) {
    const buca = sa(a, 'piccone', st), t = buca ? { dif: 0, schiva: 0 } : terreno(st, d.x, d.y), tri = vantaggio(a, d, st), magia = wa.tipo === 'magia';
    const la = legame(st, a), ld = legame(st, d), solo = talento(a, 'solitario') && !accanto(st, a) ? 15 : 0, tagD = CLASSI[d.classe].tag || [];
    const eff = (wa.contro && tagD.includes(wa.contro)) || (talento(a, 'luce') && tagD.includes('bruma'));
    const forza = (magia ? a.stat.mag : a.stat.for) + Math.round(potenza(a, wa) * (eff ? COSTANTI.efficace : 1)) + (tri > 0 ? COSTANTI.triDanno : tri * COSTANTI.triMeno)
      + (la >= 3 ? 1 : 0) + (magia && talento(a, 'ardore') ? 3 : 0) + (talento(a, 'furia') && a.pv <= a.stat.pv / 2 ? 4 : 0) + ((ha(a, 'lanterna', st) || ha(a, 'lume', st)) && tagD.includes('bruma') ? 3 : 0) + (inCoppia(st, a, wa) ? COSTANTI.coppia : 0) + (a.furore || 0) - (a.multa || a.fiacco ? PENALE : 0)
      + (sa(a, 'batacchio', st) && st.turno % 3 === 0 ? 5 : 0) + (a.da && sa(a, 'sperone', st) ? Math.min(4, dist(a, { x: a.da[0], y: a.da[1] })) : 0) + (st.unita.some(o => o.id !== a.id && o.lato === a.lato && ha(o, 'canto', st) && dist(o, a) === 1) ? 2 : 0);
    const riparo = (ld >= 3 ? 1 : 0) + (accanto(st, d, 'scudo') ? 2 : 0) + (ha(d, 'scaglia', st) && dist(a, d) > 1 ? 3 : 0) + (!magia && ha(d, 'borchia', st) && accanto(st, d) ? 3 : 0) + piu(d, 'difesa', st);
    const mira = wa.mira + a.stat.abi * 2 + Math.floor(a.stat.fort / 2) + tri * COSTANTI.triMira + intesa(st, a) + la * 5 + solo + piu(a, 'mira', st) - (ha(a, 'dado', st) ? 10 : 0) + (st.unita.some(o => o.id !== a.id && o.lato === a.lato && ha(o, 'nastro', st) && dist(o, a) === 1) ? 10 : 0);
    const schiva = velocita(d, wd) * 2 + d.stat.fort + t.schiva + intesa(st, d) + ld * 5 + (talento(d, 'agile') ? 15 : 0) + piu(d, 'schiva', st);
    const netto = forza - (magia ? d.stat.res : d.stat.dif) - t.dif - riparo, muro = !magia && !buca && nelMuro(st, d), salvo = protetto(st, d), mezzo = n => salvo ? 0 : Math.max(1, muro ? Math.ceil(n / 2) : n), danno = mezzo(netto + (ha(a, 'sasso', st) && d.pv >= d.stat.pv ? 4 : 0));
    return {
      danno, primo: danno - mezzo(netto), // "primo": la parte che vale solo finché la vita è piena
      mira: limita(mira - schiva, 0, 100),
      crit: ha(d, 'campanello', st) ? 0 : limita(wa.crit + Math.floor(a.stat.abi / 2) + solo + (ha(a, 'dado', st) ? 15 : 0) + piu(a, 'crit', st) - d.stat.fort, 0, 100),
      tri, eff: !!eff, legame: la, muro, salvo, para: !salvo && ha(d, 'fazzoletto', st) && !d.parato && accanto(st, d),
      volte: velocita(a, wa) - velocita(d, wd) >= (ha(a, 'laccio', st) ? 2 : COSTANTI.doppio) ? 2 : 1,
    };
  }
  // Danno di tutti i colpi, se vanno a segno. "resto": la vita che rimane a chi li prende.
  const totale = c => c ? c.para ? (c.volte > 1 ? c.danno : 0) : c.danno * c.volte - (c.volte > 1 ? c.primo : 0) : 0;
  const resto = (u, c, st) => { const r = u.pv - totale(c); return r > 0 ? r : salvabile(u, st) && (c.volte < 2 || c.para || c.danno < u.pv) ? 1 : 0; };
  const salvabile = (u, st) => ha(u, 'bottone', st) && !u.cucito;
  // Che cosa succede se `a` attacca `d` da dove si trova ora (o da pos).
  // Chi ha in mano un'arma che tira e il bersaglio accanto passa a quella da vicino, se ce l'ha: la più utile. -1 se non c'è niente da cambiare.
  function daVicino(st, a, d) {
    const ora = ARMI[a.armi[a.arma]]; if (dist(a, d) !== 1 || (ora && ora.tipo !== 'cura' && portata(a, ora).max === 1)) return -1;
    let m = -1, quanto = -1; a.armi.forEach((k, i) => { const w = ARMI[k]; if (w.tipo === 'cura' || portata(a, w).max > 1) return; const p = previsione(st, a, d, i).a, val = p.danno * p.mira * p.volte; if (val > quanto) { quanto = val; m = i; } });
    return m;
  }
  // «Copri»: chi resta accanto a un compagno prende al suo posto il primo colpo (due, se porta lo scudo) fino al proprio turno dopo.
  const copribili = (st, u) => u.guida || u.ia === 'quieto' ? [] : st.unita.filter(o => o.id !== u.id && o.lato === u.lato && !o.finto && !o.guida && o.ia !== 'quieto' && dist(o, u) === 1 && !copertoDa(st, o) && o.copre !== u.id).sort((a, b) => a.pv - b.pv);
  const copertoDa = (st, d) => st.unita.find(o => o.copre === d.id && o.colpi > 0 && o.pv > 0 && o.lato === d.lato && dist(o, d) === 1) || null;
  function copri(st, u, d) { u.copre = d.id; u.colpi = segno(u) === 'scudo' ? COPRE.scudo : COPRE.uno; u.fatto = true; if (u.eroe && d.eroe) avvicina(st, u, d, 1); controlla(st); return [{ tipo: 'copre', id: u.id, chi: d.id }]; }
  function previsione(st, a0, d, indice, pos) {
    const a = Object.assign({}, a0, pos || {});
    const st2 = pos ? Object.assign({}, st, { unita: st.unita.map(u => u.id === a.id ? a : u) }) : st;
    const wa = ARMI[a.armi[indice === undefined ? attiva(a) : indice]];
    const mira = d, c = copertoDa(st2, d); if (c) d = c; // il colpo lo prende chi si è messo davanti, e risponde lui
    const id = attiva(d), wd = id >= 0 ? ARMI[d.armi[id]] : null, r = dist(a, mira);
    const risponde = !!wd && !ha(a, 'guanto', st) && d.ia !== 'quieto' && aTiro(d, wd, r);
    const colpo = colpoDi(st2, a, d, wa, wd), g = c && c.eroe && mira.eroe ? (st.gradi || {})[chiave(c.eroe, mira.eroe)] || 0 : 0;
    if (g && !colpo.salvo) colpo.danno = Math.max(1, colpo.danno - g); // chi si conosce bene si copre meglio
    return { a: colpo, d: risponde ? colpoDi(st2, d, a, wd, wa) : null, armaA: wa, armaD: wd, copre: c ? c.id : null };
  }

  function guadagna(st, u, exp) { // ritorna l'evento per la schermata
    if (u.lato !== 'noi' || u.guida || u.pv <= 0 || u.liv >= COSTANTI.livelloMax) return null;
    exp = limita(Math.round(exp * (ha(u, 'quaderno', st) ? 1.5 : 1)), 1, 100);
    const ev = { tipo: 'exp', id: u.id, exp, da: u.exp };
    u.exp += exp;
    if (u.exp >= 100) {
      u.exp -= 100; u.liv++;
      const su = {}, cres = CLASSI[u.classe].cres;
      STAT.forEach((k, i) => { if (caso(st) * 100 < cres[i] * (k === 'pv' ? COSTANTI.nostre.vita : 1)) su[k] = 1; });
      if (!Object.keys(su).length) su[STAT[cres.indexOf(Math.max(...cres))]] = 1;
      for (const k in su) u.stat[k] += 1;
      if (su.pv) u.pv++;
      ev.livello = u.liv; ev.su = su;
    }
    return ev;
  }

  // Allenamento in città: un livello a chi è rimasto indietro rispetto al più esperto.
  const puoAllenare = (u, squadra) => u.liv < Math.max(...squadra.map(o => o.liv)) - 1;
  function allena(u, seme) { const s = { seme }, f = Object.assign({}, u, { lato: 'noi', pv: 1, stat: u.stat }), exp = f.exp; f.exp = 0; const ev = guadagna(s, f, 100); u.liv = f.liv; u.exp = exp; return ev; }

  // Chi resta ad aspettare non viene lasciato indietro: dopo una vittoria sale di un livello se è più di due sotto a chi ha combattuto.
  function riposo(attesa, campo, seme) {
    if (!campo.length) return []; const m = campo.reduce((a, u) => a + u.liv, 0) / campo.length;
    return attesa.filter((u, i) => u.liv < m - 2 && !!allena(u, (seme + i * 97) | 0));
  }
  function attacca(st, a, d, indice) {
    if (indice !== undefined) a.arma = indice;
    const p = previsione(st, a, d, attiva(a)), ev = [], danni = {};
    if (p.copre) { const c = trova(st, p.copre); ev.push({ tipo: 'davanti', id: c.id, chi: d.id }); d = c; if (!--d.colpi) { delete d.copre; delete d.colpi; } }
    const giro = [[a, d, p.a]];
    if (p.d) giro.push([d, a, p.d]);
    if (p.a.volte === 2) giro.push([a, d, p.a]);
    else if (p.d && p.d.volte === 2) giro.push([d, a, p.d]);
    for (const [x, y, c] of giro) {
      if (x.pv <= 0 || y.pv <= 0) break;
      // Media di due tiri: le percentuali alte sono più affidabili, quelle basse meno.
      const colpito = (caso(st) + caso(st)) * 50 < c.mira;
      const critico = colpito && caso(st) * 100 < c.crit;
      let danno = colpito ? Math.min(y.pv, (c.danno - (y.pv < y.stat.pv ? c.primo : 0)) * (critico ? COSTANTI.critico : 1)) : 0;
      const parato = colpito && c.para && !y.parato; if (parato) { danno = 0; y.parato = 1; }
      const tiene = danno >= y.pv && salvabile(y, st); if (tiene) { danno = y.pv - 1; y.cucito = 1; }
      if (danno && y.finto) y.pv = danno; // il falso svanisce al primo colpo
      y.pv -= danno; danni[x.id] = (danni[x.id] || 0) + danno; if (danno && y.lato === 'loro' && x.eroe) (y.feritoDa = y.feritoDa || {})[x.id] = 1;
      ev.push({ tipo: 'colpo', da: x.id, a: y.id, colpito, critico, danno, pv: y.pv }); if (tiene) ev.push({ tipo: 'tiene', id: y.id }); if (parato) ev.push({ tipo: 'parato', id: y.id });
      if (danno && ha(y, 'specchietto', st) && (x === a ? p.armaA : p.armaD).tipo === 'magia') { const q = Math.min(x.pv - 1, Math.max(1, Math.floor(danno / 3))); x.pv -= q; if (q) ev.push({ tipo: 'riflesso', id: x.id, danno: q, pv: x.pv }); }
      if (danno && dist(x, y) === 1 && sa(y, 'rovo', st)) { const q = ferisce(x, PUNGE); if (q) ev.push({ tipo: 'riflesso', cosa: 'rovo', id: x.id, danno: q, pv: x.pv }); }
      if (danno && y.pv > 0 && ha(x, 'penna', st)) { if (!y.fiacco) ev.push({ tipo: 'segnato', cosa: 'fiacco', id: y.id }); y.fiacco = y.lato === st.fase ? 2 : 1; } // chi sta già giocando lo porta anche nel turno dopo
      if (danno && y.pv > 0 && ha(x, 'tizzone', st) && !ignifugo(y) && !y.brucia) { y.brucia = 1; ev.push({ tipo: 'segnato', cosa: 'brucia', id: y.id }); }
    }
    for (const [x, y] of [[a, d], [d, a]]) {
      if (x.lato !== 'noi' || x.pv <= 0) continue;
      const diff = y.liv - x.liv;
      let e = y.pv <= 0 ? 24 + diff * 4 + (y.capo ? 24 : 0) : danni[x.id] ? 5 + diff : 1; if (y.finto) e = 4; else if (y.eco) e = Math.ceil(e / 3); // chiamarne altri non deve diventare un allenamento
      const altri = y.pv <= 0 && !y.finto && !y.eco ? Object.keys(y.feritoDa || {}).filter(i => i !== x.id).map(i => trova(st, i)).filter(o => o && o.lato === 'noi' && o.pv > 0) : [];
      const g = guadagna(st, x, altri.length ? e * (1 - AIUTO) : e); if (g) ev.push(g);
      for (const o of altri) { const h = guadagna(st, o, e * AIUTO / altri.length); if (h) ev.push(h); }
    }
    if (d.lato === 'loro' && d.ia === 'fermo' && d.pv > 0 && danni[a.id] && !p.d) { d.ia = 'guardia'; ev.push({ tipo: 'sveglio', id: d.id }); } // chi viene colpito senza poter rispondere non resta lì a farsi colpire
    for (const u of [a, d]) if (u.pv <= 0) { ev.push({ tipo: 'cade', id: u.id }); togli(st, u); }
    for (const [x, y] of [[a, d], [d, a]]) if (y.pv <= 0 && x.pv > 0 && ha(x, 'dente', st)) { const q = Math.min(5, x.stat.pv - x.pv); x.pv += q; if (q) ev.push({ tipo: 'cura', da: x.id, a: x.id, quanto: q }); }
    a.fatto = true; if (d.pv <= 0 && a.pv > 0 && !a.bis && ha(a, 'sigillo', st)) { a.bis = 1; a.fatto = false; a.da = [a.x, a.y]; }
    controlla(st); if (!st.esito) { if (!a.fatto) ev.push({ tipo: 'ancora', id: a.id }); ev.push(...svolte(st)); }
    return ev;
  }
  // Con la fune da carro, dopo l'attacco restano due passi.
  const puoScostarsi = (st, u) => !st.esito && !(u.bis && !u.fatto) && ha(u, 'fune', st) && u.pv > 0 && u.ia !== 'fermo';
  function scosta(st, u, x, y) { u.x = x; u.y = y; controlla(st); return []; }
  const lascia = (st, u) => { if (u.pegno && u.daDove && !u.finto) { (st.presi = st.presi || []).push({ pegno: u.pegno, da: u.daDove, chi: u.nome }); delete u.pegno; } };
  function togli(st, u) {
    if (u.lato === 'loro') lascia(st, u); for (const o of st.unita) if (o.multa === u.id) delete o.multa;
    if (u.ia === 'quieto') st.toccati = true;
    st.unita = st.unita.filter(o => o.id !== u.id && o.finto !== u.id); // senza quello vero, anche il falso se ne va
    if (u.guida) st.vars[(st.chi || 'carri') + '_persi'] = (st.vars[(st.chi || 'carri') + '_persi'] || 0) + 1; else if (u.lato === 'noi') { st.caduti.push(u.eroe); (st.aterra = st.aterra || []).push(u); }
    if (u.conta && (u.guida || u.lato !== 'noi')) st.vars[u.conta] = (st.vars[u.conta] || 0) + 1; // la storia ricorda quanti ne abbiamo abbattuti
    if (u.capo) st[u.lato === 'noi' ? 'capoPerso' : 'capoVinto'] = true;
  }
  // Chi combatte vicino impara a conoscersi: punti legame raccolti durante la battaglia.
  function avvicina(st, a, b, n) {
    if (!st.punti || !a.eroe || !b.eroe || a.eroe === b.eroe || a.lato !== 'noi' || b.lato !== 'noi') return;
    const k = chiave(a.eroe, b.eroe); st.punti[k] = Math.min(6, (st.punti[k] || 0) + n); // al massimo 6 a battaglia
  }
  const potereCura = (u, st) => { const w = u.armi.map(a => ARMI[a]).filter(a => a.tipo === 'cura').sort((a, b) => b.pot - a.pot)[0]; return w ? w.pot + Math.floor(u.stat.mag / 2) + (ha(u, 'filo', st) ? 5 : 0) + (inCoppia(st, u, w) ? 5 : 0) : 0; };
  const rende = (u, q, st) => ha(u, 'tazza', st) ? Math.round(q * 1.5) : q; // quanto vale una cura per chi la riceve
  function cura(st, a, d) {
    const q = Math.min(rende(d, potereCura(a, st), st), d.stat.pv - d.pv); d.pv += q; a.fatto = true;
    const ev = [{ tipo: 'cura', da: a.id, a: d.id, quanto: q }], g = guadagna(st, a, 12); if (g) ev.push(g); avvicina(st, a, d, 2);
    controlla(st); return ev;
  }
  function bevi(st, u) {
    const q = Math.min(rende(u, 10, st), u.stat.pv - u.pv); u.pv += q; u.pozioni--; u.fatto = true; controlla(st);
    return [{ tipo: 'cura', da: u.id, a: u.id, quanto: q }];
  }
  const rintocco = u => COSTANTI.rintocco.danno + Math.floor(u.liv / COSTANTI.rintocco.ogni); // cresce con chi suona
  // La campana: chi comanda, in piedi su una campana, ferisce tutta la Bruma vicina. Non insegna niente (nessuna esperienza) e la storia tiene il conto.
  const allaCampana = (st, u) => !!u.capo && u.lato === 'noi' && (st.righe[u.y] || '')[u.x] === 'C';
  const udita = (st, u) => st.unita.filter(o => (CLASSI[o.classe].tag || []).includes('bruma') && dist(o, u) <= COSTANTI.rintocco.raggio);
  // Dopo un rintocco il bronzo vibra ancora: si può risuonare due turni dopo. Ritorna i turni d'attesa.
  const campanaMuta = st => st.suonata ? Math.max(0, st.suonata + COSTANTI.rintocco.riposo - st.turno) : 0;
  // Chi sente bussare tre volte nella stessa battaglia se ne va da solo.
  function suona(st, u, bussa) {
    const ev = [{ tipo: 'suona', id: u.id }]; if (!allaCampana(st, u) || campanaMuta(st)) return []; st.suonata = st.turno;
    if (st.bussa || (bussa && st.sceglie)) { ev[0].bussa = 1; // campana senza batacchio: tre colpi con le nocche. La Bruma nemica si ferma ad ascoltare, quella amica si riprende
      for (const o of udita(st, u)) { if (o.lato !== u.lato) { o.ascolta = st.turno; o.sentiti = (o.sentiti || 0) + 1; if (o.sentiti > 2 && !o.capo && !o.mossa && !o.finto && !o.eroe) { st.unita = st.unita.filter(k => k !== o); lascia(st, o); ev.push({ tipo: 'andato', chi: o }); } else ev.push({ tipo: 'ascolta', id: o.id }); } else { const q = Math.min(rintocco(u), o.stat.pv - o.pv); o.pv += q; if (q) ev.push({ tipo: 'cura', da: u.id, a: o.id, quanto: q }); } }
      st.vars.bussate = (st.vars.bussate || 0) + 1; u.fatto = true; controlla(st); return ev;
    }
    for (const o of udita(st, u)) { const d = o.finto ? o.pv : Math.min(o.pv, rintocco(u)); o.pv -= d; ev.push({ tipo: 'spento', chi: o, danno: d, cade: o.pv <= 0 }); if (o.pv <= 0) togli(st, o); }
    st.vars.suonate = (st.vars.suonate || 0) + 1; u.fatto = true; controlla(st); if (!st.esito) ev.push(...svolte(st)); return ev;
  }
  // Un nemico che è anche un eroe della campagna si può convincere: solo il capo squadra può parlargli.
  const convincibile = (st, a, d) => a.capo && a.lato === 'noi' && d.lato === 'loro' && !!d.eroe && dist(a, d) === 1;
  function parla(st, a, d) {
    lascia(st, d); stara(d); for (const o of st.unita) if (o.multa === d.id) delete o.multa;
    // ospite: ai nostri ordini per questo scontro, senza occupare uno dei quattro posti
    Object.assign(d, { lato: 'noi', id: d.eroe, fatto: true, capo: false, ospite: 1 }); for (const k of ['serrato', 'difeso', 'furore', 'conto', 'avviso']) delete d[k]; st.vars[d.eroe + '_con_noi'] = 1; a.fatto = true;
    controlla(st);
    return [{ tipo: 'unito', id: d.id }];
  }
  // ---------- dialoghi in battaglia ----------
  // Un dialogo è { quando, turno?, chi?, con?, qui?, se?, testo }. "qui": parte solo se quell'eroe è in campo con noi. "se" è un ricordo della storia, "!nome" il suo contrario.
  const MOMENTI = { inizio: 'All’inizio', turno: 'All’inizio di un turno', rinforzi: 'Quando arrivano rinforzi', scontro: 'Quando due si affrontano', ferito: 'Quando qualcuno è a metà vita', annuncio: 'Quando un capo annuncia la sua mossa', svolta: 'Quando un capo cambia a metà vita', cade: 'Quando qualcuno cade', parla: 'Quando un nemico passa con noi', suona: 'Quando si suona la campana', tocco: 'Quando la campana della mappa suona', apre: 'Quando chi non combatte si sposta', salvo: 'Quando un carro è al sicuro', vittoria: 'Alla vittoria' };
  // "Grubbok" indica anche «Grubbok il Gabelliere», "Caldrecht" anche «Il Reggente Caldrecht».
  const chiamato = (u, n) => { const a = u.nome.toLowerCase(), b = n.toLowerCase(); return u.eroe === n || a === b || a.startsWith(b + ' ') || a.endsWith(' ' + b); };
  const dialoghiDi = (st, camp) => [...((camp.mappe[st.mappa] || {}).dialoghi || []).map((d, i) => ['m' + i, d]), ...(camp.dialoghi || []).map((d, i) => ['c' + i, d])];
  // Il dialogo da mostrare ora, una volta sola a battaglia. ev: { quando, turno?, chi: [unità] }. Vince il più preciso.
  function battuta(st, camp, ev, valido) {
    const detti = st.detti || (st.detti = []), sa = st.sa || {}, chi = ev.chi || [], preciso = d => !!d.chi + !!d.con + !!d.qui, presente = i => st.unita.some(u => u.eroe === i && u.lato === 'noi');
    const ok = ([k, d]) => d.quando === ev.quando && !detti.includes(k) && (!d.turno || d.turno === ev.turno) && (!d.se || (d.se[0] === '!' ? !sa[d.se.slice(1)] : !!sa[d.se]))
      && ['chi', 'con'].every(c => !d[c] || chi.some(u => chiamato(u, d[c]))) && (!d.qui || presente(d.qui)) && (!valido || valido(d));
    const r = dialoghiDi(st, camp).filter(ok).sort((a, b) => preciso(b[1]) - preciso(a[1]))[0];
    if (!r) return null; detti.push(r[0]); return r[1];
  }
  const conTraguardo = o => o.tipo === 'raggiungi' || o.tipo === 'scorta';
  function attendi(st, u) { u.fatto = true; controlla(st); return []; }

  function controlla(st) {
    if (st.esito) return st.esito;
    const noi = st.unita.filter(u => u.lato === 'noi' && !u.guida), loro = st.unita.filter(u => u.lato === 'loro'), o = st.obiettivo;
    if (o.tipo === 'scorta' && !st.capoPerso) { // strada libera, oppure ultimo carro passato: basta averne salvato uno
      const carri = st.unita.filter(u => u.guida);
      if (carri.length && !loro.length && !st.rinforzi.length) { st.salvi += carri.length; st.vars[(st.chi || 'carri') + '_salvi'] += carri.length; return st.esito = 'vittoria'; }
      if (!carri.length) return st.esito = st.salvi ? 'vittoria' : 'sconfitta';
    }
    if (st.capoPerso || !noi.length) return st.esito = 'sconfitta';
    if (!loro.length && !st.rinforzi.length) return st.esito = 'vittoria';
    if (o.tipo === 'capo' && st.capoVinto) return st.esito = 'vittoria';
    if (o.tipo === 'raggiungi' && noi.some(u => u.capo && u.fatto && u.x === o.x && u.y === o.y)) return st.esito = 'vittoria';
    return null;
  }

  // Turni che mancano al prossimo tocco della campana nemica (0 = suona adesso).
  const toccaTra = st => st.suonaOgni ? (st.suonaOgni - (st.turno - 1) % st.suonaOgni) % st.suonaOgni : 0;
  // I carri fanno due passi verso il traguardo, il più vicino per primo. Chi arriva esce dalla mappa.
  function avanza(st) {
    const o = st.obiettivo, k = o.x + ',' + o.y, ev = [], via = u => cammini(st, u, 999, true);
    for (const u of st.unita.filter(u => u.guida).map(u => ({ u, c: (via(u)[k] || { c: 999 }).c })).sort((a, b) => a.c - b.c).map(q => q.u)) {
      const vicini = cammini(st, u, 2), passi = percorso(via(u), o.x, o.y); let meta = null;
      for (const [x, y] of passi) { const q = vicini[x + ',' + y]; if (q && q.libera) meta = q; }
      if (meta && (meta.x !== u.x || meta.y !== u.y)) { const strada = percorso(vicini, meta.x, meta.y); u.x = meta.x; u.y = meta.y; ev.push({ tipo: 'carro', id: u.id, strada }); }
      if (u.x === o.x && u.y === o.y) { st.unita = st.unita.filter(w => w !== u); st.salvi++; st.vars[(st.chi || 'carri') + '_salvi']++; ev.push({ tipo: 'salvo', chi: u }); }
    }
    controlla(st); return ev;
  }
  // Le orme: le caselle da cui, finito questo turno, entra qualcuno.
  const orme = st => st.fase === 'noi' && !st.esito ? st.rinforzi.filter(r => r.turno <= st.turno + 1) : [];
  // Le cose da tenere: se un nemico ci finisce sopra il suo turno sono perse. Perse tutte, è persa la battaglia.
  const tenute = st => (st.tieni || []).filter(t => !t.persa);
  function perdute(st) {
    const ev = []; for (const t of tenute(st)) { const o = unitaIn(st, t.x, t.y); if (o && o.lato === 'loro' && o.ia !== 'quieto') { t.persa = 1; st.vars.tieni_perse = (st.vars.tieni_perse || 0) + 1; ev.push({ tipo: 'persa', cosa: t.nome, x: t.x, y: t.y, id: o.id }); } }
    if (ev.length && !tenute(st).length) { st.arreso = true; st.esito = st.esito || 'sconfitta'; } return ev;
  }
  // Passa la mano. Ritorna gli eventi d'inizio fase (cure del terreno, rinforzi).
  function passa(st) {
    const ev = [];
    for (const u of st.unita) { u.fatto = !!u.guida; if (u.fiacco && u.lato === st.fase && !--u.fiacco) delete u.fiacco; if (u.brucia) { delete u.brucia; const d = ferisce(u, PUNGE); if (d) ev.push({ tipo: 'urto', id: u.id, danno: d }); } }
    if (st.fase === 'noi') {
      if (st.obiettivo.tipo === 'scorta') { ev.push(...avanza(st)); if (st.esito) return ev; }
      const noi = st.unita.filter(u => u.lato === 'noi' && u.eroe);
      noi.forEach((a, i) => noi.slice(i + 1).forEach(b => { if (dist(a, b) === 1) avvicina(st, a, b, 1); }));
      st.fase = 'loro'; ev.push(...compiono(st));
      const accantoA = r => liberi(st, r).filter(p => !unitaIn(st, p.x, p.y)).sort((a, b) => dist(a, r) - dist(b, r))[0];
      st.rinforzi = st.rinforzi.filter(r => {
        if (r.turno > st.turno + 1) return true;
        const o = unitaIn(st, r.x, r.y); // casella occupata: aspetta un turno, poi entra lì accanto
        if (o) { if (!r.atteso) { r.atteso = 1; if (o.lato === 'noi') ev.push({ tipo: 'tappato', id: o.id }); return true; } const p = accantoA(r); if (!p) return true; r.x = p.x; r.y = p.y; }
        r.fatto = true; st.unita.push(r); ev.push({ tipo: 'arriva', id: r.id }); return false;
      });
      // Campo vuoto, o quasi: l'ondata che viene dopo non si fa aspettare. Se il suo posto è occupato entra lì accanto.
      if (!ev.some(e => e.tipo === 'arriva') && st.rinforzi.length && st.unita.filter(u => u.lato === 'loro' && u.ia !== 'quieto').length <= 1) {
        const primo = Math.min(...st.rinforzi.map(r => r.turno));
        st.rinforzi = st.rinforzi.filter(r => {
          if (r.turno !== primo) return true;
          if (r.atteso && r.turno <= st.turno + 1) return true; if (unitaIn(st, r.x, r.y)) { const p = accantoA(r); if (!p) return true; r.x = p.x; r.y = p.y; }
          r.fatto = true; st.unita.push(r); ev.push({ tipo: 'arriva', id: r.id }); return false;
        });
      }
    } else {
      ev.push(...perdute(st)); if (st.esito) return ev;
      st.fase = 'noi'; st.turno++; for (const u of st.unita) if (u.sepolto) { delete u.sepolto; if (u.lato === 'noi') { u.fatto = true; ev.push({ tipo: 'sepolto', id: u.id }); } }
      if (st.entro && st.turno > st.entro) { st.scaduto = true; st.esito = st.esito || 'sconfitta'; return ev; } // il tempo è finito
      if (st.obiettivo.tipo === 'resisti' && st.turno > st.obiettivo.turni) { st.esito = st.esito || 'vittoria'; return ev; }
      const quieti = st.aprono && st.turno >= st.aprono ? st.unita.filter(u => u.ia === 'quieto') : [];
      if (quieti.length && !st.toccati && quieti.every(u => u.pv >= u.stat.pv)) { st.unita = st.unita.filter(u => u.ia !== 'quieto'); ev.push({ tipo: 'apre', chi: quieti }); } // chi non viene toccato, alla fine si sposta da solo
      if (st.nostra && !toccaTra(st)) { // la campana suona per noi: ogni rintocco spegne la Bruma, ovunque sia. La storia tiene il conto
        ev.push({ tipo: 'tocco' });
        for (const o of st.unita.filter(o => o.lato === 'loro' && (CLASSI[o.classe].tag || []).includes('bruma'))) { const d = o.finto ? o.pv : Math.min(o.pv, COSTANTI.rintocco.danno); o.pv -= d; ev.push({ tipo: 'spento', chi: o, danno: d, cade: o.pv <= 0 }); if (o.pv <= 0) { if (!o.finto && !o.eco) st.vars.spente = (st.vars.spente || 0) + 1; togli(st, o); } }
        controlla(st); if (st.esito) return ev;
      } else if (st.suonaOgni && !st.nostra && !toccaTra(st)) { // qualcuno suona contro di noi: soffre solo la Bruma che ci accompagna, e non ne muore qui
        st.vars.tocchi = (st.vars.tocchi || 0) + 1; ev.push({ tipo: 'tocco' });
        for (const o of st.unita) if (o.lato === 'noi' && (CLASSI[o.classe].tag || []).includes('bruma')) { const d = Math.min(o.pv - 1, COSTANTI.rintocco.danno); o.pv -= d; if (d) ev.push({ tipo: 'spento', chi: o, danno: d, cade: false }); }
      }
    }
    for (const u of st.unita) if (u.lato === st.fase && u.copre) { delete u.copre; delete u.colpi; }
    if (st.fase === 'noi') ev.push(...svolte(st), ...annunciano(st));
    fischia(st);
    st.unita.filter(u => u.lato === st.fase).forEach(u => {
      const t = terreno(st, u.x, u.y), q = Math.min((t.cura ? Math.ceil(u.stat.pv * t.cura) : 0) + (accanto(st, u, 'eco') ? 3 : 0) + (ha(u, 'ristoro', st) ? 4 : 0), u.stat.pv - u.pv);
      if (q > 0) { u.pv += q; ev.push({ tipo: 'cura', da: u.id, a: u.id, quanto: q }); }
    });
    return ev;
  }

  // ---------- mosse del computer ----------
  // Ritorna { x, y, bersaglio, arma, cura }. Vale per entrambi i lati (serve alle prove automatiche).
  function decidi(st, u) {
    if (u.ia === 'quieto') return { x: u.x, y: u.y }; // non combatte: sta in mezzo
    if (u.lato === 'loro' && u.ascolta === st.turno) return { x: u.x, y: u.y }; // sta ascoltando i tre colpi
    const r = u.ia === 'fermo' || u.serrato ? { q: { x: u.x, y: u.y, libera: true, c: 0 } } : raggiungibili(st, u);
    const posti = Object.values(r).filter(p => p.libera);
    let best = null;
    const scaltro = u.lato === 'loro' && !!(DIFFICOLTA[st.difficolta] || {}).scaltri; // in Difficile
    const prova = (v, o) => { v -= o.rischia || 0; if (!best || v > best.v) best = Object.assign({ v }, o); };
    // Certi nemici sanno che cosa cercare: chi non è di Bruma mira a chi sta alla campana, la Bruma ci si siede sopra; e metà di loro va dritta alle cose da tenere.
    const cosa = u.lato === 'loro' && tenute(st).length && u.ia !== 'guardia' && !u.capo && +u.id.replace(/\D/g, '') % 2 === 0, bruma = (CLASSI[u.classe].tag || []).includes('bruma');
    const guida = u.lato === 'loro' && st.unita.find(o => o.capo && o.lato === 'noi'), suCampana = p => (st.righe[p.y] || '')[p.x] === 'C', diBruma = st.unita.some(o => o.lato === 'loro' && (CLASSI[o.classe].tag || []).includes('bruma'));
    const mete = (p, d) => (cosa && tenute(st).some(t => t.x === p.x && t.y === p.y) ? 10 : 0) + (guida && bruma && suCampana(p) && dist(p, guida) <= 5 ? 5 : 0) + (guida && !bruma && diBruma && d && d.capo && suCampana(d) ? 5 : 0);
    if (cosa) for (const p of posti) if (tenute(st).some(t => t.x === p.x && t.y === p.y)) prova(8 - p.c * .01, { x: p.x, y: p.y });
    const pc = potereCura(u);
    if (pc) for (const o of st.unita) if (o.lato === u.lato && o.id !== u.id && o.pv < o.stat.pv * 0.7)
      for (const p of posti) if (dist(p, o) >= 1 && dist(p, o) <= raggioCura(u)) prova(20 + o.stat.pv - o.pv, { x: p.x, y: p.y, bersaglio: o.id, cura: true });
    for (const d of st.unita) if (d.lato !== u.lato) for (const p of posti) {
      const k = dist(p, d);
      u.armi.forEach((id, i) => {
        const w = ARMI[id];
        if (!aTiro(u, w, k)) return;
        const f = previsione(st, u, d, i, { x: p.x, y: p.y, arma: i }), m = f.a.mira / 100, chi = f.copre ? trova(st, f.copre) : d; // il colpo può prenderlo chi copre
        if (f.a.salvo) return; // colpirlo non serve: prima chi gli fa da scudo
        const att = totale(f.a) * m, sub = !f.d ? 0 : (f.d.para ? totale(f.d) : f.d.danno * f.d.volte) * f.d.mira / 100;
        const uccide = f.a.para ? (totale(f.a) >= chi.pv ? 15 * m * m : 0) : f.a.danno >= chi.pv ? 25 * m : f.a.danno * f.a.volte >= chi.pv ? 15 * m * m : 0;
        const rischio = u.lato === 'noi' && u.capo ? 1.2 : scaltro ? .7 : .4, preda = scaltro && !uccide ? 5 * (1 - chi.pv / chi.stat.pv) : 0; // chi è già ferito si finisce
        prova(att + uccide + preda - sub * rischio + (chi.capo ? 3 : d.guida ? 9 : 0) + mete(p, d) + (ha(d, 'lanterna', st) && (CLASSI[u.classe].tag || []).includes('bruma') ? 4 : 0) + terreno(st, p.x, p.y).schiva / 20 - p.c * 0.01, { x: p.x, y: p.y, bersaglio: d.id, arma: i, rischia: u.lato === 'noi' ? pericolo(st, u, p.x, p.y) * .6 + (inBuca(st, u, p.x, p.y) ? 7 : 0) : scotta(segnoIn(st, p.x, p.y)) && colpibile(u, segnoIn(st, p.x, p.y).tipo) ? 2 : 0 });
      });
    }
    if (u.capo && u.lato === 'noi' && !campanaMuta(st)) for (const p of posti) if (allaCampana(st, Object.assign({}, u, { x: p.x, y: p.y }))) { const n = udita(st, Object.assign({}, u, { x: p.x, y: p.y })).reduce((a, o) => a + (o.lato === u.lato ? (st.bussa ? 0 : -2) : 1), 0); if (n > 0) prova(n * rintocco(u), { x: p.x, y: p.y, suona: true }); }
    // La guardia di un capo malridotto gli si mette davanti.
    if (u.lato === 'loro' && u.ia === 'guardia' && !u.capo && !bruma) { const c = st.unita.find(o => o.capo && o.lato === 'loro' && o.id !== u.id && o.pv <= o.stat.pv / 2 && !o.difeso && !copertoDa(st, o) && dist(o, u) === 1); if (c && (!best || best.v < 20)) return { x: u.x, y: u.y, copri: c.id }; }
    if (best && (best.cura || best.v + (best.rischia || 0) > -5)) return best;
    if (u.ia === 'attacca' || !u.ia) { // nessuno a tiro: verso il più vicino, evitando gli ostacoli
      const tutto = cammini(st, u, 999, true);
      const o = st.obiettivo;
      let meta = null;
      if (u.lato === 'noi' && u.capo && o.tipo === 'raggiungi') meta = tutto[o.x + ',' + o.y];
      if (cosa) for (const t of tenute(st)) { const q = tutto[t.x + ',' + t.y]; if (q && !unitaIn(st, t.x, t.y) && (!meta || q.c < meta.c)) meta = q; }
      if (!meta) for (const d of st.unita) if (d.lato !== u.lato) { const t = tutto[d.x + ',' + d.y]; if (t && (!meta || t.c < meta.c)) meta = t; }
      if (meta) {
        const passi = percorso(tutto, meta.x, meta.y);
        for (let i = passi.length - 1; i >= 0; i--) { const q = r[passi[i][0] + ',' + passi[i][1]]; if (q && q.libera) {
          // chi è scaltro, a parità di strada o quasi, si ferma dove è più difficile colpirlo
          const riparo = p => terreno(st, p.x, p.y).schiva + terreno(st, p.x, p.y).dif * 5, vicino = scaltro ? posti.filter(p => { const t = tutto[p.x + ',' + p.y]; return dist(p, q) <= 1 && t && dist(p, meta) <= dist(q, meta); }).sort((a, b) => riparo(b) - riparo(a))[0] : null;
          const m = vicino && riparo(vicino) > riparo(q) ? vicino : q; return ripara(st, u, { x: m.x, y: m.y });
        } }
      }
    }
    return ripara(st, u, { x: u.x, y: u.y });
  }
  // Quando gioca il computer per noi: chi non ha altro da fare copre il più debole che ha accanto.
  function ripara(st, u, m) { if (u.lato !== 'noi') return m; const c = copribili(st, Object.assign({}, u, m)).filter(o => o.stat.dif < u.stat.dif && u.pv > u.stat.pv / 2)[0]; if (c) m.copri = c.id; return m; }
  function esegui(st, u, m) { const ev = mossa(st, u, m); if (u.doppio && u.fatto) { delete u.doppio; if (u.pv > 0) u.fatto = false; } return ev; }
  function mossa(st, u, m) {
    u.x = m.x; u.y = m.y; if (m.suona) return suona(st, u);
    if (m.copri) { const c = trova(st, m.copri); return c ? copri(st, u, c) : attendi(st, u); }
    const d = m.bersaglio && trova(st, m.bersaglio);
    if (!d) return attendi(st, u);
    if (m.cura) return cura(st, u, d);
    const ev = attacca(st, u, d, m.arma);
    if (puoScostarsi(st, u)) { // colpisce e si tira indietro, più lontano che può da chi gli può rispondere
      const r = cammini(st, u, 2), lontano = p => Math.min(...st.unita.filter(o => o.lato !== u.lato).map(o => dist(o, p)));
      const p = Object.values(r).filter(p => p.libera).sort((a, b) => lontano(b) - lontano(a) || a.c - b.c)[0];
      if (p && (p.x !== u.x || p.y !== u.y)) { ev.push({ tipo: 'scosta', id: u.id, strada: percorso(r, p.x, p.y) }); scosta(st, u, p.x, p.y); }
    }
    return ev;
  }

  // Pattuglia fuori dalle mura: una mappa piccola, diversa a ogni seme, tarata sulla squadra.
  function pattuglia(squadra, seme) {
    const s = { seme }, w = 8, h = 10, righe = [];
    for (let y = 0; y < h; y++) { let r = ''; for (let x = 0; x < w; x++) { const c = caso(s); r += y > 7 || y < 2 ? (c < .12 ? 't' : '.') : c < .2 ? 't' : c < .27 ? 'h' : c < .33 ? 'w' : '.'; } righe.push(r); }
    const liv = Math.max(1, Math.round(squadra.reduce((a, u) => a + u.liv, 0) / squadra.length) - 1), n = Math.min(6, squadra.length), nemici = [];
    for (let i = 0; i < n; i++) { const lupo = caso(s) < .6; nemici.push({ classe: lupo ? 'lupo' : 'spettro', arma: lupo ? 'zanne' : ['lancia', 'brace', 'lama'][caso(s) * 3 | 0], liv, x: 1 + i, y: i % 2 ? 2 : 0, ia: i % 2 ? 'attacca' : 'guardia' }); }
    if (caso(s) < .35) nemici[nemici.length - 1].pegno = ['suole', 'sasso', 'dente', 'scaglia', 'campanello', 'nastro', 'tazza', 'lanterna'][caso(s) * 8 | 0]; // ogni tanto qualcuno, là fuori, porta qualcosa
    return { nome: 'Pattuglia nella nebbia', righe, partenze: [[2, 8], [3, 8], [4, 8], [5, 8]], obiettivo: { tipo: 'tutti' }, nemici, premio: 50 };
  }

  // Controlla una campagna e ritorna gli errori in parole semplici.
  function verifica(camp) {
    const err = [];
    const capi = camp.eroi.filter(e => e.capo);
    if (capi.length !== 1) err.push('Serve un solo capo squadra tra i personaggi');
    for (const e of camp.eroi) {
      if (!/^[a-zà-ú_][a-zà-ú0-9_]*$/.test(e.id)) err.push(`${e.nome}: nome interno non valido`);
      if (!e.armi.length) err.push(`${e.nome} non ha armi`);
      e.armi.forEach(a => { if (!ARMI[a] || !CLASSI[e.classe].armi.includes(ARMI[a].tipo)) err.push(`${e.nome} (${CLASSI[e.classe].nome}) non sa usare ${ARMI[a] ? ARMI[a].nome : a}`); });
    }
    for (const l of camp.legami || []) for (const k of ['a', 'b']) if (!camp.eroi.some(e => e.id === l[k])) err.push(`Un legame cita «${l[k]}», che non esiste`);
    for (const l of camp.legami || []) if (l.dono && !(PEGNI[l.dono] || {}).coppia && !(ARMI[l.dono] || {}).di) err.push(`Il legame tra ${l.a} e ${l.b} regala «${l.dono}», che non esiste`);
    for (const id in camp.mappe) {
      const m = camp.mappe[id], w = m.righe[0].length, dove = `Mappa «${m.nome}»: `;
      const passa = (x, y) => y >= 0 && y < m.righe.length && x >= 0 && x < w && (TERRENI[m.righe[y][x]] || TERRENI.M).costo < 99;
      if (m.righe.some(r => r.length !== w)) err.push(dove + 'righe di lunghezza diversa');
      if (!m.partenze.length) err.push(dove + 'manca una casella di partenza');
      const viste = new Set();
      m.partenze.forEach(([x, y]) => { if (!passa(x, y)) err.push(dove + 'una partenza è su un ostacolo'); viste.add(x + ',' + y); });
      m.nemici.forEach(n => {
        const k = n.x + ',' + n.y, chi = n.nome || (n.classe && CLASSI[n.classe].nome) || n.eroe;
        if (!passa(n.x, n.y)) err.push(dove + chi + ' è su un ostacolo');
        if (!(n.turno > 1) && !n.se) { if (viste.has(k)) err.push(dove + 'due unità sulla stessa casella (' + chi + ')'); viste.add(k); }
        if (n.eroe && !camp.eroi.some(e => e.id === n.eroe)) err.push(dove + 'il personaggio ' + n.eroe + ' non esiste');
        if (!n.eroe && n.arma && !CLASSI[n.classe].armi.includes(ARMI[n.arma].tipo)) err.push(dove + `${chi} non sa usare ${ARMI[n.arma].nome}`);
        if (n.mossa && !MOSSE[n.mossa]) err.push(dove + `${chi} ha una mossa che non esiste`); if (n.mossa === 'sbarra' && !m.righe.some(r => r.includes('='))) err.push(dove + `${chi} ha la sbarra, ma qui non c'è un ponte`);
        if (n.pegno && !PEGNI[n.pegno]) err.push(dove + `${chi} porta un pegno che non esiste`);
      });
      (m.dialoghi || []).forEach((d, i) => {
        const q = dove + `dialogo ${i + 1}: `; if (!MOMENTI[d.quando]) err.push(q + 'momento sconosciuto'); if (!String(d.testo || '').trim()) err.push(q + 'manca il testo');
        if (d.qui && !camp.eroi.some(e => e.id === d.qui)) err.push(q + `«${d.qui}» non è un compagno`);
        for (const c of ['chi', 'con']) if (d[c] && ![...camp.eroi.map(e => ({ nome: e.nome, eroe: e.id })), ...m.nemici.filter(n => n.nome), ...(m.scorta || [])].some(u => chiamato(u, d[c]))) err.push(q + `«${d[c]}» non esiste`);
      });
      if (m.obiettivo.tipo === 'scorta') {
        if (!(m.scorta || []).length) err.push(dove + 'non c’è nessun carro da scortare');
        (m.scorta || []).forEach(c => { const k = c.x + ',' + c.y; if (!passa(c.x, c.y)) err.push(dove + c.nome + ' è su un ostacolo'); if (viste.has(k)) err.push(dove + 'due unità sulla stessa casella (' + c.nome + ')'); viste.add(k); });
      }
      (m.tieni || []).forEach(t => { if (!passa(t.x, t.y)) err.push(dove + `«${t.nome}», da tenere, è su un ostacolo`); });
      if (!m.nemici.length) err.push(dove + 'non ci sono nemici');
      if (m.obiettivo.tipo === 'capo' && !m.nemici.some(n => n.capo)) err.push(dove + 'l’obiettivo è il comandante, ma nessun nemico lo è');
      if (conTraguardo(m.obiettivo)) {
        if (!passa(m.obiettivo.x, m.obiettivo.y)) err.push(dove + 'il traguardo è su un ostacolo');
        else if (m.partenze.length && passa(...m.partenze[0])) {
          const st = { w, h: m.righe.length, righe: m.righe, unita: [] }, r = cammini(st, { x: m.partenze[0][0], y: m.partenze[0][1], classe: 'campanara', id: '?' }, 999, true);
          if (!r[m.obiettivo.x + ',' + m.obiettivo.y]) err.push(dove + 'il traguardo non si può raggiungere');
        }
      }
    }
    return err;
  }

  return { NUOVE, DIFFICOLTA, tara, GRADI, rifornisci, inVendita, FERITO, copribili, copertoDa, copri, orme, tenute, rintocco, MOSSE, nelMuro, protetto, siVedono, celleVive, inBuca, pericolo, segnoIn, inTurno, PEGNI, VICINI, puoPortare, insieme, inCoppia, piu, ha, sa, passi, rende, totale, resto, puoScostarsi, scosta, fischia, imboscata, scambia, daVicino, COSTANTI, TALENTI, promozioni, puoPromuovere, promuovi, talento, portata, aTiro, raggioCura, chiave, grado, legame, pattuglia, puoAllenare, allena, riposo, cresciuto, STAT, NOMI_STAT, TERRENI, TIPI, ARMI, CLASSI, IA, OBIETTIVI, SEGNI, segno, vantaggio, copia, dist, caso, statDi, creaEroe, creaBattaglia, presente, potenza, armaBase, arma, attiva, terreno, unitaIn, trova, cammini, raggiungibili, percorso, minaccia, previsione, velocita, attacca, potereCura, cura, bevi, allaCampana, udita, campanaMuta, toccaTra, conTraguardo, avanza, suona, convincibile, parla, MOMENTI, chiamato, dialoghiDi, battuta, attendi, controlla, passa, decidi, esegui, verifica };
});
