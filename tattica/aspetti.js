// Collega le unità alla Forgia dei personaggi (sprite-forge.js).
// `sprite` può essere un codice della Forgia oppure "@nome" per gli aspetti qui sotto.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.Aspetti = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const C = { skin: 9, outline: 0 };
  const SPECIALI = {
    maerin: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'cuoio', shoulders: 'nessuno', cloak: 'lungo', weapon: 'spada', offhand: 'niente', colors: { ...C, skin: 10, hair: 20, eyes: 39, cloth: 37, armor: 11, trim: 17, pants: 1, boots: 14, gloves: 14, belt: 17, cloak: 36, lining: 5, blade: 6, hilt: 17 } },
    haldrek: { species: 'umano', hair: 'corti', beard: 'corta', head: 'niente', torso: 'piastre', shoulders: 'tondi', cloak: 'nessuno', weapon: 'lancia', offhand: 'scudo tondo', colors: { ...C, skin: 12, hair: 13, eyes: 0, cloth: 37, armor: 3, trim: 11, pants: 1, boots: 1, gloves: 2, belt: 15, blade: 6, hilt: 15, shield: 37 } },
    // Haldrek davanti alla corda: senza scudo e senza lancia.
    haldrek_solo: { species: 'umano', hair: 'corti', beard: 'corta', head: 'niente', torso: 'piastre', shoulders: 'tondi', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 12, hair: 13, eyes: 0, cloth: 37, armor: 3, trim: 11, pants: 1, boots: 1, gloves: 2, belt: 15, blade: 6, hilt: 15, shield: 37 } },
    sirrel: { species: 'elfo', hair: 'lunghi', beard: 'nessuna', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'arco', offhand: 'niente', colors: { ...C, skin: 8, hair: 13, eyes: 34, cloth: 39, armor: 13, trim: 5, pants: 15, boots: 14, gloves: 14, belt: 15, blade: 4, hilt: 15 } },
    ulmgar: { species: 'nano', hair: 'corti', beard: 'lunga', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'niente', colors: { ...C, skin: 9, hair: 5, eyes: 32, cloth: 5, armor: 37, trim: 36, pants: 14, boots: 14, gloves: 9, belt: 37, hilt: 15, magic: 36 } },
    drusk: { species: 'umano', hair: 'corti', beard: 'lunga', head: 'niente', torso: 'nudo', shoulders: 'a punte', cloak: 'nessuno', weapon: 'ascia', offhand: 'niente', colors: { ...C, skin: 10, hair: 15, eyes: 0, cloth: 36, armor: 14, trim: 11, pants: 37, boots: 14, gloves: 14, belt: 15, blade: 4, hilt: 15 } },
    kessrin: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'tomo', colors: { ...C, skin: 12, hair: 0, eyes: 21, cloth: 24, armor: 1, trim: 21, pants: 1, boots: 13, gloves: 12, belt: 21, hilt: 15, magic: 21 } },
    yrsel: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'lungo', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 9, hair: 4, eyes: 32, cloth: 25, armor: 14, trim: 5, pants: 1, boots: 13, gloves: 9, belt: 14, cloak: 30, lining: 28 } },
    pikkin: { species: 'bimbo', hair: 'corti', beard: 'nessuna', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 10, hair: 13, eyes: 0, cloth: 45, armor: 14, trim: 22, pants: 33, boots: 14, gloves: 10, belt: 15 } },
    jorrin: { species: 'umano', hair: 'corti', beard: 'nessuna', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 9, hair: 13, eyes: 0, cloth: 41, armor: 14, trim: 7, pants: 15, boots: 13, gloves: 9, belt: 14 } },
    angrith: { species: 'nano', hair: 'cresta', beard: 'nessuna', head: 'niente', torso: 'cuoio', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'mazza', offhand: 'niente', colors: { ...C, skin: 12, hair: 22, eyes: 0, cloth: 5, armor: 14, trim: 19, pants: 1, boots: 13, gloves: 13, belt: 13, blade: 3, hilt: 15 } },
    scrivano: { species: 'umano', hair: 'corti', beard: 'corta', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'tomo', colors: { ...C, skin: 8, hair: 2, eyes: 32, cloth: 32, armor: 1, trim: 4, pants: 1, boots: 1, gloves: 8, belt: 4, magic: 5 } },
    caldrecht: { species: 'umano', hair: 'lunghi', beard: 'corta', head: 'corona', torso: 'piastre', shoulders: 'a punte', cloak: 'lungo', weapon: 'spadone', offhand: 'niente', colors: { ...C, skin: 8, hair: 0, eyes: 23, cloth: 25, armor: 1, trim: 17, pants: 13, boots: 1, gloves: 1, belt: 17, cloak: 24, lining: 0, blade: 6, hilt: 17 } },
    ardreth: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'piastre', shoulders: 'tondi', cloak: 'lungo', weapon: 'lancia', offhand: 'niente', colors: { ...C, skin: 9, hair: 18, eyes: 0, cloth: 23, armor: 6, trim: 17, pants: 25, boots: 3, gloves: 3, belt: 17, cloak: 23, lining: 17, blade: 6, hilt: 17 } },
    bodrik: { species: 'umano', hair: 'lunghi', beard: 'lunga', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'ascia', offhand: 'niente', colors: { ...C, skin: 10, hair: 13, eyes: 0, cloth: 21, armor: 16, trim: 15, pants: 13, boots: 13, gloves: 14, belt: 15, blade: 4, hilt: 15 } },
    nyssel: { species: 'bimbo', hair: 'lunghi', beard: 'nessuna', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 9, hair: 19, eyes: 0, cloth: 36, armor: 14, trim: 5, pants: 15, boots: 14, gloves: 9, belt: 15 } },
    morwick: { species: 'umano', hair: 'corti', beard: 'lunga', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'lungo', weapon: 'bastone', offhand: 'niente', colors: { ...C, skin: 11, hair: 6, eyes: 0, cloth: 41, armor: 14, trim: 16, pants: 13, boots: 13, gloves: 11, belt: 15, cloak: 14, lining: 15, hilt: 15, magic: 15 } },
    pellwick: { species: 'umano', hair: 'corti', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'tomo', colors: { ...C, skin: 8, hair: 15, eyes: 0, cloth: 2, armor: 1, trim: 23, pants: 1, boots: 1, gloves: 1, belt: 23, hilt: 1, magic: 22 } },
    tibbolt: { species: 'umano', hair: 'corti', beard: 'corta', head: 'elmo aperto', torso: 'cuoio', shoulders: 'tondi', cloak: 'nessuno', weapon: 'arco', offhand: 'niente', colors: { ...C, skin: 9, hair: 13, eyes: 0, cloth: 41, armor: 18, trim: 16, pants: 14, boots: 13, gloves: 14, belt: 15 } },
    wenlow: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'niente', colors: { ...C, skin: 12, hair: 13, eyes: 0, cloth: 5, armor: 14, trim: 18, pants: 14, boots: 13, gloves: 12, belt: 22 } },
    grubbok: { species: 'nano', hair: 'nessuno', beard: 'lunga', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'ascia', offhand: 'niente', colors: { ...C, skin: 9, hair: 20, eyes: 0, cloth: 18, armor: 14, trim: 25, pants: 1, boots: 13, gloves: 14, belt: 17 } },
    nevrin: { species: 'umano', hair: 'lunghi', beard: 'nessuna', head: 'niente', torso: 'cuoio', shoulders: 'nessuno', cloak: 'lungo', weapon: 'spada', offhand: 'niente', colors: { ...C, skin: 8, hair: 4, eyes: 34, cloth: 34, armor: 14, trim: 6, pants: 32, boots: 13, gloves: 9, belt: 14, cloak: 32, lining: 34, blade: 35, hilt: 36 } },
    ommu: { species: 'umano', hair: 'nessuno', beard: 'nessuna', head: 'cappuccio', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'lungo', weapon: 'nessuna', offhand: 'sfera', colors: { ...C, skin: 45, hair: 45, eyes: 6, cloth: 41, armor: 16, trim: 45, pants: 15, boots: 45, gloves: 45, belt: 17, cloak: 41, lining: 45, magic: 45 } },
    skarth: { species: 'scheletro', hair: 'nessuno', beard: 'nessuna', head: 'cappuccio', torso: 'veste lunga', shoulders: 'a punte', cloak: 'strappato', weapon: 'falce', offhand: 'niente', colors: { ...C, skin: 20, hair: 20, eyes: 45, cloth: 24, armor: 20, trim: 23, pants: 25, boots: 13, gloves: 20, belt: 23, cloak: 28, lining: 24, blade: 22, magic: 21, bone: 20 } },
    ghesk: { species: 'umano', hair: 'corti', beard: 'nessuna', head: 'niente', torso: 'piastre', shoulders: 'tondi', cloak: 'nessuno', weapon: 'lancia', offhand: 'scudo a goccia', colors: { ...C, skin: 10, hair: 0, eyes: 0, cloth: 25, armor: 2, trim: 18, pants: 1, boots: 13, gloves: 14, belt: 14, shield: 25 } },
    orlisk: { species: 'umano', hair: 'nessuno', beard: 'corta', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'sfera', colors: { ...C, skin: 8, hair: 4, eyes: 36, cloth: 36, armor: 6, trim: 17, pants: 32, boots: 13, gloves: 5, belt: 17, magic: 35 } },
    messo: { species: 'umano', hair: 'corti', beard: 'nessuna', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'lungo', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 11, hair: 1, eyes: 0, cloth: 25, armor: 5, trim: 17, pants: 1, boots: 0, gloves: 6, belt: 17, cloak: 24, lining: 17 } },
    durrag: { species: 'umano', hair: 'corti', beard: 'lunga', head: 'niente', torso: 'nudo', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'mazza', offhand: 'niente', colors: { ...C, skin: 10, hair: 14, eyes: 0, cloth: 15, armor: 14, trim: 16, pants: 14, boots: 14, gloves: 10, belt: 15 } },
    anuun: { species: 'umano', hair: 'nessuno', beard: 'nessuna', head: 'cappello a punta', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'lungo', weapon: 'nessuna', offhand: 'sfera', colors: { ...C, skin: 45, hair: 45, eyes: 6, cloth: 16, armor: 16, trim: 17, pants: 15, boots: 45, gloves: 45, belt: 17, cloak: 41, lining: 45, magic: 45 } },
    thessik: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'cuoio', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'mazza', offhand: 'niente', colors: { ...C, skin: 10, hair: 2, eyes: 0, cloth: 24, armor: 14, trim: 16, pants: 1, boots: 14, gloves: 14, belt: 15 } },
    bambina: { species: 'bimbo', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 10, hair: 13, eyes: 0, cloth: 24, armor: 14, trim: 16, pants: 13, boots: 14, gloves: 10, belt: 15 } },
    vicino: { species: 'umano', hair: 'corti', beard: 'corta', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'mazza', offhand: 'niente', colors: { ...C, skin: 9, hair: 15, eyes: 0, cloth: 32, armor: 14, trim: 5, pants: 13, boots: 13, gloves: 9, belt: 15, blade: 4, hilt: 15 } },
    tarrob: { species: 'umano', hair: 'corti', beard: 'lunga', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'lancia', offhand: 'niente', colors: { ...C, skin: 9, hair: 2, eyes: 0, cloth: 36, armor: 14, trim: 15, pants: 13, boots: 13, gloves: 9, belt: 15, blade: 4, hilt: 15 } },
    hanneth: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 10, hair: 17, eyes: 0, cloth: 28, armor: 14, trim: 16, pants: 13, boots: 13, gloves: 10, belt: 15, blade: 4, hilt: 15 } },
    dorrek: { species: 'umano', hair: 'corti', beard: 'corta', head: 'niente', torso: 'cuoio', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'mazza', offhand: 'niente', colors: { ...C, skin: 9, hair: 0, eyes: 0, cloth: 1, armor: 15, trim: 17, pants: 13, boots: 13, gloves: 14, belt: 15, blade: 4, hilt: 15 } },
    veldrin: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'elmo aperto', torso: 'piastre', shoulders: 'nessuno', cloak: 'corto', weapon: 'lancia', offhand: 'scudo a goccia', colors: { ...C, skin: 8, hair: 18, eyes: 0, cloth: 30, armor: 3, trim: 6, pants: 13, boots: 13, gloves: 1, belt: 15, blade: 4, hilt: 15, cloak: 30, lining: 1, shield: 30 } },
    maelvorn: { species: 'umano', hair: 'nessuno', beard: 'lunga', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'lungo', weapon: 'bastone', offhand: 'niente', colors: { ...C, skin: 11, hair: 4, eyes: 0, cloth: 25, armor: 14, trim: 17, pants: 13, boots: 13, gloves: 11, belt: 15, blade: 4, hilt: 15, cloak: 24, lining: 17 } },
    ottwin: { species: 'umano', hair: 'corti', beard: 'lunga', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'lungo', weapon: 'bastone', offhand: 'niente', colors: { ...C, skin: 9, hair: 5, eyes: 0, cloth: 30, armor: 14, trim: 16, pants: 13, boots: 13, gloves: 9, belt: 15, cloak: 13, lining: 15, hilt: 15, magic: 15 } },
    griselka: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'lungo', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 11, hair: 4, eyes: 0, cloth: 21, armor: 14, trim: 5, pants: 13, boots: 13, gloves: 11, belt: 15, cloak: 24, lining: 15 } },
    hobrik: { species: 'umano', hair: 'nessuno', beard: 'lunga', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'niente', colors: { ...C, skin: 11, hair: 6, eyes: 0, cloth: 41, armor: 14, trim: 4, pants: 15, boots: 13, gloves: 11, belt: 13, hilt: 15, magic: 15 } },
    luce: { species: 'umano', hair: 'nessuno', beard: 'nessuna', head: 'cappuccio', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'sfera', colors: { ...C, skin: 45, hair: 45, eyes: 6, cloth: 45, armor: 45, trim: 45, pants: 45, boots: 45, gloves: 45, belt: 45, cloak: 45, lining: 45, magic: 45 } },
    donna: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 9, hair: 15, eyes: 0, cloth: 41, armor: 14, trim: 16, pants: 13, boots: 13, gloves: 9, belt: 15 } },
    lattaio: { species: 'umano', hair: 'corti', beard: 'corta', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'nessuna', offhand: 'niente', colors: { ...C, skin: 11, hair: 17, eyes: 0, cloth: 5, armor: 14, trim: 4, pants: 13, boots: 13, gloves: 11, belt: 15, blade: 4, hilt: 15 } },
    brinna: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'cuoio', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'mazza', offhand: 'niente', colors: { ...C, skin: 9, hair: 0, eyes: 0, cloth: 24, armor: 14, trim: 16, pants: 13, boots: 13, gloves: 14, belt: 15, blade: 4, hilt: 15 } },
    vicina: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'falce', offhand: 'niente', colors: { ...C, skin: 11, hair: 13, eyes: 0, cloth: 21, armor: 14, trim: 16, pants: 13, boots: 13, gloves: 11, belt: 15, blade: 4, hilt: 15 } },
    campanaro: { species: 'scheletro', hair: 'nessuno', beard: 'lunga', head: 'cappuccio', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'strappato', weapon: 'falce', offhand: 'niente', colors: { ...C, skin: 7, hair: 4, eyes: 36, cloth: 2, armor: 2, trim: 36, pants: 1, boots: 1, gloves: 7, belt: 11, cloak: 47, lining: 1, blade: 35, hilt: 13, magic: 36 } },
  };
  // Divise dei nemici: chiare e diverse per classe, così si riconoscono da lontano anche sul verde.
  const ROSSI = { pants: 'Vino', boots: 'Ebano', gloves: 'Cuoio', belt: 'Oro', hilt: 'Oro', blade: 'Bianco', trim: 'Oro' };
  const TINTE = {
    spadaccino: { ...ROSSI, cloth: 'Scarlatto', armor: 'Corallo' }, ombra: { ...ROSSI, cloth: 'Magenta', armor: 'Rosa', cloak: 'Magenta' }, arciere: { ...ROSSI, cloth: 'Arancio', armor: 'Sabbia', pants: 'Ruggine' },
    predone: { ...ROSSI, cloth: 'Rame', armor: 'Avorio', pants: 'Scarlatto' }, lanciere: { ...ROSSI, cloth: 'Scarlatto', armor: 'Avorio', pants: 'Ruggine' }, corazziere: { ...ROSSI, cloth: 'Scarlatto', armor: 'Argento', pants: 'Acciaio', boots: 'Acciaio', shield: 'Scarlatto' },
    fuochista: { ...ROSSI, cloth: 'Corallo', armor: 'Giallo', magic: 'Giallo' }, curatrice: { ...ROSSI, cloth: 'Rosa', armor: 'Avorio', magic: 'Lime' }, campanara: { ...ROSSI, cloth: 'Scarlatto', armor: 'Sabbia' },
    lupo: { skin: 'Ghiaccio', hair: 'Bianco', cloth: 'Ghiaccio', eyes: 'Scarlatto' }, spettro: { cloth: 'Lavanda', cloak: 'Lavanda', lining: 'Viola', armor: 'Argento', trim: 'Bianco', pants: 'Viola', belt: 'Bianco', eyes: 'Scarlatto', blade: 'Ghiaccio', magic: 'Ghiaccio', boots: 'Viola', gloves: 'Avorio', bone: 'Bianco' },
  };
  // Un copricapo per classe: la corona resta ai comandanti con un aspetto loro.
  const TESTE = { spadaccino: 'niente', lanciere: 'elmo cornuto', predone: 'niente', arciere: 'cappuccio', fuochista: 'cappello a punta', curatrice: 'niente', campanara: 'niente' };
  // La gente comune non porta la divisa del Reggente: abiti da lavoro, senza oro né spallacci.
  const LAVORO = /^(Minator|Boscaiol|Fonditor|Soffiator|Carrettier|Operai|Contadin|Vicin|Zappator|Mugnai|Uomo|Donna)/, PANNI = [{ cloth: 'Petrolio', armor: 'Cuoio' }, { cloth: 'Muschio', armor: 'Sabbia' }, { cloth: 'Prugna', armor: 'Cuoio' }, { cloth: 'Blu notte', armor: 'Legno' }];
  // Chi ha un nome suo ha sempre la stessa faccia, nei dialoghi e in battaglia; chi porta un nome di mestiere cambia da persona a persona.
  const COMUNI = /^(Spina|Lupo|Guardia|Soldat|Doganier|Sorveglian|Servitor|Attendent|Quieto|Capocarro|Scorta|Rovo|Armiger|Recluta)/;
  // Che cosa si vede in mano a chi porta ogni tipo di arma.
  const IN_MANO = { spada: ['spada', 'spadone', 'pugnale'], ascia: ['ascia', 'mazza'], lancia: ['lancia'], arco: ['arco'], magia: ['bastone', 'falce', 'nessuna'] };
  const armaDi = (u, R) => R.ARMI[Array.isArray(u.armi) && u.armi.length ? u.armi[u.arma || 0] || u.armi[0] : u.arma];
  const semeDi = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  // Codice della Forgia per un'unità o un personaggio.
  // Chi è promosso guadagna spallacci o mantello: si vede a colpo d'occhio.
  // `figura`: l'aspetto già pronto di chi viene dall'editor dei personaggi.
  function codice(u, S, R, figura) {
    const c = figura ? S.encode(figura) : codiceBase(u, S, R); if (!R.CLASSI[u.classe] || !R.CLASSI[u.classe].da || !u.sprite) return c;
    const h = S.decode(c);
    if (h.cloak === 'nessuno') { h.cloak = 'lungo'; h.colors.cloak = h.colors.cloth; h.colors.lining = h.colors.trim; } else if (h.shoulders === 'nessuno') h.shoulders = 'tondi';
    return S.encode(h);
  }
  function codiceBase(u, S, R) {
    if (u.sprite && u.sprite[0] === '@' && SPECIALI[u.sprite.slice(1)]) {
      const h = Object.assign(S.random(1), SPECIALI[u.sprite.slice(1)], { colors: Object.assign({}, S.random(1).colors, SPECIALI[u.sprite.slice(1)].colors) }), w = armaDi(u, R), v = w && IN_MANO[w.tipo];
      if (v && u.sprite !== '@haldrek_solo' && !v.includes(h.weapon)) { h.weapon = v[0]; if (w.tipo === 'arco') h.offhand = 'niente'; } // in mano si vede l'arma che usa davvero
      return S.encode(h);
    }
    if (u.sprite && u.sprite[0] !== '@') { try { S.decode(u.sprite); return u.sprite; } catch (e) { /* codice rovinato: aspetto di classe */ } }
    const look = R.CLASSI[u.classe].look, w = armaDi(u, R), arma = {}, lavora = LAVORO.test(u.nome || ''), suo = u.nome && u.nome !== R.CLASSI[u.classe].nome && !lavora && !COMUNI.test(u.nome);
    if (u.classe === 'spettro' && w) arma.weapon = { magia: 'falce', spada: 'spada', lancia: 'lancia' }[w.tipo];
    if (['corazziere', 'bastione', 'ariete'].includes(u.classe) && w && w.tipo === 'ascia') arma.weapon = 'ascia';
    const capo = TESTE[u.classe] || TESTE[R.CLASSI[u.classe].da], h = S.random(semeDi(u.classe + (suo ? u.nome : u.id || u.nome || '')), Object.assign({}, capo && { head: capo }, look, arma), 'Luna rossa'), t = TINTE[u.classe] || TINTE[R.CLASSI[u.classe].da] || {};
    for (const k in t) { const i = S.COLORS.findIndex(c => (c.name || c[0]) === t[k]); if (i >= 0) h.colors[k] = i; }
    const tinta = n => S.COLORS.findIndex(c => (c.name || c[0]) === n), bruma = (R.CLASSI[u.classe].tag || []).includes('bruma');
    if (!bruma && ['Turchese', 'Scarlatto'].some(n => tinta(n) === h.colors.hair)) h.colors.hair = tinta('Castagna');
    if (lavora) { const p = PANNI[semeDi(u.id || u.nome) % PANNI.length]; h.shoulders = h.cloak = 'nessuno'; if (h.head !== 'cappuccio' && h.head !== 'cappello a punta') h.head = 'niente'; Object.assign(h.colors, { cloth: tinta(p.cloth), armor: tinta(p.armor), trim: tinta('Sabbia'), pants: tinta('Legno'), boots: tinta('Ebano'), gloves: tinta('Cuoio'), belt: tinta('Legno') }); }
    return S.encode(h);
  }
  // I nomi di prima e quelli di adesso: servono a chi ha una partita o una copia della storia cominciata con i nomi vecchi.
  const VECCHI = { Dalia: 'Maerin', Bruno: 'Haldrek', Tea: 'Sirrel', Orso: 'Ulmgar', Zeno: 'Drusk', Selce: 'Kessrin', Nespolo: 'Tibbolt', Agata: 'Wenlow', Gerbo: 'Grubbok', Lino: 'Nevrin', Amalia: 'Ardreth', Tanti: 'Ommu', Rovo: 'Skarth', Mora: 'Ghesk', Corvino: 'Caldrecht', Vanni: 'Bodrik', Bilancia: 'Pellwick', Opale: 'Orlisk', Ferrante: 'Strannoc', Nilde: 'Nyssel', Berto: 'Jorrin', Ghisa: 'Yrsel', Ildegarda: 'Angrith', Fedele: 'Emmerel', Nives: 'Elowis', Elio: 'Ollin', Tullio: 'Morwick', Rocco: 'Durrag', Danti: 'Wendrell', Altacorda: 'Aldervane', Granaio: 'Brannoth', Pìo: 'Pikkin' }, IDS = { dalia: 'maerin', bruno: 'haldrek', tea: 'sirrel', orso: 'ulmgar', zeno: 'drusk', selce: 'kessrin', nespolo: 'tibbolt', agata: 'wenlow', gerbo: 'grubbok', lino: 'nevrin', amalia: 'ardreth', tanti: 'ommu', rovo: 'skarth', mora: 'ghesk', corvino: 'caldrecht', vanni: 'bodrik', bilancia: 'pellwick', opale: 'orlisk', ferrante: 'strannoc', nilde: 'nyssel', berto: 'jorrin', ghisa: 'yrsel', ildegarda: 'angrith', tullio: 'morwick', rocco: 'durrag', pio: 'pikkin', conta: 'scrivano' };
  for (const k in IDS) if (!SPECIALI[k] && SPECIALI[IDS[k]]) SPECIALI[k] = SPECIALI[IDS[k]];
  function rinomina(salvata) { // rilegge una partita salvata con i nomi nuovi
    const nomi = new RegExp('\\b(' + Object.keys(VECCHI).join('|') + ')\\b', 'g'), ids = new RegExp('(["@_])(' + Object.keys(IDS).join('|') + ')(?=["_])', 'g');
    const c = JSON.parse(JSON.stringify(salvata).replace(/Il Conta/g, 'Lo Scrivano').replace(nomi, (m, k) => VECCHI[k]).replace(ids, (m, a, k) => a + IDS[k]));
    const ordina = (o, p) => { for (const k of Object.keys(o || {})) { const [x, y] = k.startsWith(p) ? k.slice(p.length).split('_') : []; if (y && x > y) { o[p + y + '_' + x] = o[k]; delete o[k]; } } };
    ordina(c.legami, ''); if (c.stato) ordina(c.stato.vars, 'legame_'); if (c.battaglia) { ordina(c.battaglia.punti, ''); ordina(c.battaglia.vars, 'legame_'); ordina(c.battaglia.legami, ''); }
    c.nomi = 2; return c;
  }
  // Tibbolt era un lanciere: chi lo ha già in squadra lo ritrova arciere, con archi al posto delle lance e lo stesso livello.
  function alTiro(u) {
    if (!u || (u.eroe !== 'tibbolt' && u.id !== 'tibbolt' && u.sprite !== '@tibbolt')) return;
    const cl = { lanciere: 'arciere', alfiere: 'battitore', picchiere: 'falco' }[u.classe]; if (!cl) return;
    u.classe = cl; const archi = ['arco', 'arcolungo', 'arcocorno']; u.armi = [...new Set((u.armi || []).map(a => archi.includes(a) || (a === 'lama' && cl === 'battitore') ? a : { lancia: 'arco', giavellotto: 'arcolungo' }[a] || 'arcocorno'))]; u.arma = 0;
  }
  return { SPECIALI, codice, rinomina, alTiro };
});
