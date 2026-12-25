// Disegni originali: un simbolo 48x48 per espansione e le icone dell'interfaccia.
(function (root) {
  const R = '#b8321f', C = '#f6e9c9', B = '#5b3519', O = '#e9b11c', M = '#c98a4b', W = '#2f72b8', N = '#24304a', V = '#4d8538';
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, l = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const o = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const OMINO = 'M12 2a4 4 0 0 0-3.800 5.200C5 8.300 1.500 10 1.500 12c0 1.500 3 2 5.500 2-1 3-3.500 5-3.500 7 0 .7.500 1 1.200 1h5.300c1 0 1-3 2-3s1 3 2 3h5.300c.7 0 1.200-.3 1.200-1 0-2-2.500-4-3.500-7 2.500 0 5.500-.5 5.500-2 0-2-3.500-3.700-6.700-4.800A4 4 0 0 0 12 2z';
  const om = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="${OMINO}" fill="${f}"/>`;
  const S = {
    base: p('M9 20h30v20H9z', M) + p('M6 14h9v26H6zM33 14h9v26h-9z', '#dba062') + p('M4 15l6.500-9 6.500 9zM31 15l6.500-9 6.500 9z', R) + p('M20 40v-8a4 4 0 0 1 8 0v8z', B) + p('M15 20v-4h4v4zM22 20v-4h4v4zM29 20v-4h4v4z', M),
    fiume: l('M8 6C30 12 8 26 24 28S42 34 38 44', W, 9) + l('M10 7C30 13 10 26 25 28.500', '#9fd0f3', 2),
    abate: p('M12 22h18v19H12z', C) + p('M30 14h8v27h-8z', C) + p('M9 23l4-8h16l4 8zM28 15l6-10 6 10z', R) + p('M18 41v-8a3 3 0 0 1 6 0v8z', B) + o(34, 20, 2, B),
    locande: p('M10 20h22v20H10z', C) + p('M7 21l14-12 14 12z', R) + p('M18 40V30h7v10z', B) + l('M34 22h9M40 22v4', B, 2.500) + p('M36 26h9v9h-9z', O),
    mercanti: p('M8 24h32v14H8z', '#8a5628') + l('M8 31h32', B, 2) + o(15, 40, 4, B) + o(33, 40, 4, B) + o(16, 19, 6, '#7b2447') + o(26, 18, 7, O) + o(35, 21, 4, W),
    macchine: p('M4 20q20-14 40 0q-10-3-20 3Q14 17 4 20z', C) + l('M24 22v12M14 19l10 15 10-15', B, 2) + p('M18 34h12l-2 6h-8z', '#8a5628'),
    messaggi: p('M8 14h32v22H8z', C) + l('M8 15l16 12 16-12', B, 2.500) + o(24, 32, 5, R),
    traghetti: p('M4 32h40v10H4z', W) + p('M9 27h30l-5 9H14z', '#8a5628') + l('M24 27V8', B, 2.500) + p('M26 9l12 14H26z', C),
    oro: p('M12 30h12l3 9H9zM26 30h12l3 9H23zM19 18h12l3 9H16z', O) + p('M12 30h12l1 3H11zM26 30h12l1 3H25zM19 18h12l1 3H18z', '#ffe07a'),
    mago: p('M24 5l9 25H15z', '#5c3f94') + p('M8 31q16-7 32 0-16 7-32 0z', '#432c70') + p('M24 14l1.500 3.500 3.700.3-2.800 2.500.9 3.700-3.300-2-3.300 2 .9-3.700-2.800-2.500 3.700-.3z', O) + l('M34 44l8-10', B, 3),
    predoni: om(8, 6, 1.350, N) + p('M12 12h25v5H12z', R) + l('M37 14l6 5', R, 3),
    cerchi: o(24, 24, 18, O) + o(24, 24, 13, V) + o(24, 24, 9, O) + o(24, 24, 4, V) + o(24, 4, 3, O) + o(24, 44, 3, O),
    drago: p('M6 38q2-14 14-15-6-3-5-9 6 5 11 4 1-9 11-9l6 6-8 3q2 12-6 17-10 6-23 3z', R) + p('M20 23l-9-13 14 7z', '#8d2114') + o(36, 13, 1.600, '#fff') + l('M41 20l5 3', O, 2.500),
    torre: p('M15 14h18v28H15z', M) + p('M12 8h5v4h4V8h6v4h4V8h5v9H12z', '#dba062') + p('M21 42v-9a3 3 0 0 1 6 0v9zM22 21h4v6h-4z', B) + l('M15 30h18', '#a86d35', 1.500),
    abbazia: p('M7 24h26v17H7z', C) + p('M4 25l16-12 16 12z', R) + p('M32 41V21a5 5 0 0 1 10 0v20z', C) + l('M37 6v9M34 9h6', B, 2.500) + p('M16 41V32a4 4 0 0 1 8 0v9z', B),
    conte: p('M7 36l-2-22 11 9 8-15 8 15 11-9-2 22z', O) + p('M7 36h34v5H7z', '#c98f10') + o(24, 29, 3.500, R) + o(14, 30, 2.500, W) + o(34, 30, 2.500, W),
    catapulta: l('M10 38h30M16 38l8-16 8 16', B, 4) + l('M34 32L12 12', '#8a5628', 4) + o(11, 10, 5, N) + o(14, 41, 4, B) + o(35, 41, 4, B),
    ponti: p('M4 32h40v10H4z', W) + p('M4 22q20-14 40 0v8h-6a14 12 0 0 0-28 0H4z', M) + l('M4 21q20-14 40 0', '#8a5628', 3),
    pecore: o(18, 22, 8, C) + o(27, 20, 8, C) + o(31, 27, 7, C) + o(20, 29, 7, C) + p('M8 19q7-4 8 3 0 8-5 8-5-2-3-11z', N) + l('M20 35v6M30 34v7', N, 3) + o(11.500, 23, 1.200, '#fff'),
    circo: p('M24 9L5 24h38z', R) + p('M24 9l-6 15h12z', C) + p('M8 24h32v17H8z', C) + p('M8 24h7v17H8zM33 24h7v17h-7z', R) + p('M20 41l4-14 4 14z', B) + p('M24 3l8 3-8 3z', O),
    nebbie: p('M13 40V20a11 11 0 0 1 22 0v20l-4-4-3.500 4-3.500-4-3.500 4-3.500-4z', '#fff') + o(20, 20, 2.200, N) + o(28, 20, 2.200, N) + l('M4 34h12M32 38h12', '#c4d2e6', 3),
    locande25: p('M10 20h22v20H10z', C) + p('M7 21l14-12 14 12z', R) + p('M18 40V30h7v10z', B) + l('M34 22h9M40 22v4', B, 2.500) + p('M36 26h9v9h-9z', O),
    commercianti25: p('M8 24h32v14H8z', '#8a5628') + l('M8 31h32', B, 2) + o(15, 40, 4, B) + o(33, 40, 4, B) + o(16, 19, 6, '#7b2447') + o(26, 18, 7, O) + o(35, 21, 4, W),
    fata25: p('M6 38q2-14 14-15-6-3-5-9 6 5 11 4 1-9 11-9l6 6-8 3q2 12-6 17-10 6-23 3z', R) + p('M20 23l-9-13 14 7z', '#8d2114') + o(36, 13, 1.600, '#fff') + l('M41 20l5 3', O, 2.500) + p('M38 30l2 5 5 .5-4 3.500 1.500 5-4.500-2.700-4.500 2.700 1.500-5-4-3.500 5-.5z', O),
    assedio25: l('M10 38h30M16 38l8-16 8 16', B, 4) + l('M34 32L12 12', '#8a5628', 4) + o(11, 10, 5, N) + o(14, 41, 4, B) + o(35, 41, 4, B),
    castelli25: p('M4 32h40v10H4z', W) + p('M4 22q20-14 40 0v8h-6a14 12 0 0 0-28 0H4z', M) + l('M4 21q20-14 40 0', '#8a5628', 3),
    pastori25: o(18, 22, 8, C) + o(27, 20, 8, C) + o(31, 27, 7, C) + o(20, 29, 7, C) + p('M8 19q7-4 8 3 0 8-5 8-5-2-3-11z', N) + l('M20 35v6M30 34v7', N, 3) + o(11.500, 23, 1.200, '#fff'),
    torri25: p('M9 16h15v26H9z', M) + p('M6 10h5v4h3v-4h5v4h3v-4h5v9H6z', '#dba062') + p('M14 42v-8a3 3 0 0 1 6 0v8z', B) + om(24, 20, 0.950, N) + p('M29 27h13v3H29z', R),
    messaggeri25: l('M24 16v27M9 24h30', '#8a5628', 4) + p('M16 22h16l3 14H13z', R) + o(24, 14, 7, C) + p('M13 11h22l-6-2-2-6h-6l-2 6z', O) + o(21.500, 14, 1.200, B) + o(26.500, 14, 1.200, B),
    tornei25: p('M9 7h30v16q0 13-15 20Q9 36 9 23z', W) + p('M24 7h15v16q0 13-15 20z', R) + p('M14 26l-2-12 6 5 6-8 6 8 6-5-2 12z', O),
    circo25: p('M24 9L5 24h38z', W) + p('M24 9l-6 15h12z', C) + p('M8 24h32v17H8z', C) + p('M8 24h7v17H8zM33 24h7v17h-7z', W) + om(16, 25, 0.660, R) + p('M24 3l8 3-8 3z', O),
    extra: l('M24 12v24M12 24h24', C, 6),
    // Parti delle espansioni grandi
    grande: om(3, 3, 1.750, W),
    sesto: om(1, 14, .8, R) + om(28, 14, .8, V) + om(14, 14, .85, O) + om(8, 26, .8, W) + om(21, 26, .8, N) + om(14, 2, .8, '#e0709c'),
    costruttore: om(4, 8, 1.450, W) + p('M11 13a10 9 0 0 1 20 0z', O) + p('M9 12h24v3H9z', '#c98f10') + l('M34 40l5-20', B, 3) + p('M32 13l14 4-2 6-14-4z', '#8f9bb0'),
    maiale: p('M7 25q2-11 17-11 16 0 17 12 0 8-7 10v6h-5v-4H18v4h-5v-6q-6-3-6-11z', '#f0a5b0') + p('M10 17l1-8 7 5z', '#d97b8c') + p('M5 23h7v8H5z', '#d97b8c') + o(7, 26, 1, B) + o(7, 29, 1, B) + o(16, 22, 1.700, B) + l('M41 22q5-1 3-5', '#d97b8c', 2.500),
    fata: p('M22 20Q4 4 6 18q1 9 15 7zM26 20Q44 4 42 18q-1 9-15 7z', '#d5ecff') + p('M24 18l9 24H15z', '#8b5fb8') + o(24, 14, 5.500, '#f3cfa8') + p('M18 13q0-8 6-8t6 8q-6-4-12 0z', O) + l('M33 27l7-4', B, 2) + p('M41 17l1.500 3.500 3.500 1.500-3.500 1.500L41 27l-1.500-3.500L36 22l3.500-1.500z', O),
    princ: p('M24 22l12 20H12z', '#d0508a') + p('M14 14q0-9 10-9t10 9v16H14z', '#b5651d') + o(24, 17, 7, '#f3cfa8') + p('M15 11l-1-9 6 4 4-5 4 5 6-4-1 9z', O) + o(21.500, 17, 1.100, B) + o(26.500, 17, 1.100, B) + l('M22 20.500q2 1.500 4 0', R, 1.300),
    port: p('M8 42V22a16 16 0 0 1 32 0v20z', '#8f9bb0') + p('M14 42V23a10 10 0 0 1 20 0v19z', '#4a2f86') + l('M24 20a6 6 0 1 1-6 8 9 9 0 0 0 11 8', '#b69bf0', 2.500) + p('M24 5l5 5-5 5-5-5z', O),
    inpiu: p('M8 14l22-6 6 22-22 6z', '#6d4a2a') + p('M14 16h24v24H14z', '#79ad48') + p('M14 16h24q-3 10-12 10T14 16z', M) + l('M26 40V31', C, 4) + l('M14 16h24v24H14z', C, 2),
    borgo: om(6, 12, 1.450, V) + p('M12 15q0-10 11-10t12 10z', N) + p('M9 14h28v4H9z', N) + p('M12 12h22v3H12z', O) + l('M14 29l8 6 9-6', O, 2.500) + o(22, 36, 2.500, O),
    carro: p('M10 24V14q14-10 28 0v10z', C) + l('M19 10v14M29 10v14', '#d6c395', 2) + p('M7 23h34l-3 10H10z', '#8a5628') + o(15, 36, 6, B) + o(33, 36, 6, B) + o(15, 36, 2.500, O) + o(33, 36, 2.500, O),
    fienile: p('M8 22h32v20H8z', R) + p('M4 23L12 9l12-5 12 5 8 14-7-1-5-9-8-4-8 4-5 9z', '#7a1c10') + p('M17 42V28h14v14z', C) + l('M17 28l14 14M31 28L17 42', R, 2) + p('M21 15h6v6h-6z', B),
    re: p('M8 38L5 13l10 9 9-15 9 15 10-9-3 25z', O) + p('M8 34h32v6H8z', '#c98f10') + o(24, 37, 2, R) + o(5, 13, 2.500, '#ffe07a') + o(24, 7, 2.500, '#ffe07a') + o(43, 13, 2.500, '#ffe07a') + o(15, 37, 1.500, W) + o(33, 37, 1.500, W),
    sant: p('M9 42V24l15-9 15 9v18z', '#8f9bb0') + p('M6 25L24 13l18 12-3 3-15-9-15 9z', '#5b6478') + p('M20 42V32a4 4 0 0 1 8 0v10z', N) + p('M24 2q6 6 0 12-6-6 0-12z', '#ff8a2a') + p('M24 6q3 4 0 7-3-3 0-7z', '#ffe07a'),
    fiume2: l('M24 4v14M24 18Q8 24 8 44M24 18q16 6 16 26', W, 9) + l('M24 5v13Q10 24 9 42', '#9fd0f3', 2),
    castello: p('M8 18h32v24H8z', '#8f9bb0') + p('M8 18v-7h6v4h5v-4h10v4h5v-4h6v7z', '#a9b4c6') + p('M31 11h9v31h-9z', '#6c788e') + p('M19 42V32a5 5 0 0 1 10 0v10z', N) + l('M24 11V3', B, 2) + p('M24 3l11 3-11 4z', R),
    bazar: p('M8 22h32v20H8z', '#8a5628') + p('M5 10h38l2 12H3z', C) + p('M5 10h8l-1 12H3zM20 10h8l1 12H19zM35 10h8l2 12h-9z', R) + p('M12 28h24v5H12z', B) + o(16, 28, 3, O) + o(23, 28, 3, R) + o(30, 28, 3, V),
    vigne: l('M12 42V14M36 42V14M8 18h32M8 28h32', '#8a5628', 2.500) + [[18, 21], [23, 21], [20.500, 25], [27, 31], [32, 31], [29.500, 35], [14, 32], [19, 32], [16.500, 36]].map(q => o(q[0], q[1], 3, '#6b2a6b')).join('') + p('M24 16q6-8 12-2-5 6-12 2z', V),
    acro: om(3, 24, .950, R) + om(22, 24, .950, W) + om(12, 5, .950, O),
    direttore: om(5, 11, 1.500, R) + p('M15 3h16v11H15z', N) + p('M10 13h26v3H10z', N) + p('M15 9h16v3H15z', O) + l('M38 38q8-12-2-18', B, 2),
    municipio: p('M8 20h32v22H8z', C) + p('M5 21l7-10h24l7 10z', W) + p('M19 12h10v10H19z', C) + p('M17 12l7-9 7 9z', W) + o(24, 16, 3, '#fff') + l('M24 14.500V16h1.500', N, 1) + p('M20 42V32h8v10z', B) + p('M12 26h5v5h-5zM31 26h5v5h-5z', O),
    messo: om(3, 9, 1.500, O) + p('M26 24h18v12H26z', C) + l('M26 25l9 6 9-6', B, 2) + p('M12 10l18-4-6 6z', V),
    granaio: p('M9 24h30v18H9z', '#a86d35') + p('M4 25L24 7l20 18z', '#7a4a20') + p('M18 42V29h12v13z', O) + l('M20 33h8M20 37h8', '#c98f10', 1.500) + o(24, 19, 3, B),
    ocavigna: p('M12 26q0-9 12-8l2-8q1-6 6-6 6 0 6 6l-3 14q-2 12-14 12-9 0-9-10z', '#fff') + p('M37 8l8 2-8 3z', '#ff8a2a') + o(34, 8.500, 1.200, N) + p('M14 26q8 8 14 0-2 8-8 7-5 0-6-7z', '#d5dbe6') + l('M20 36v7M26 35v8', '#ff8a2a', 2.500)
  };
  // Le parti che usano il disegno di un'altra o della loro espansione.
  const COME = {
    'loc-tess': 'locande', 'lo5-tess': 'locande', 'loc-grande': 'grande', 'lo5-grande': 'grande', 'loc-sesto': 'sesto', 'lo5-sesto': 'sesto',
    'mer-merci': 'mercanti', 'co5-merci': 'mercanti', 'mer-costruttore': 'costruttore', 'co5-costr': 'costruttore', 'mer-maiale': 'maiale', 'co5-maiale': 'maiale',
    'dra-drago': 'drago', 'fa5-drago': 'drago', 'dra-fata': 'fata', 'fa5-fata': 'fata', 'dra-princ': 'princ', 'dra-port': 'port', 'fa5-port': 'port',
    'abb-tess': 'inpiu', 'ms-tess': 'inpiu', 'cp5-tess': 'inpiu', 'abb-abb': 'abbazia', 'abb-borgo': 'borgo', 'ms-sind': 'borgo', 'abb-carro': 'carro', 'abb-fien': 'fienile',
    'con-conte': 'conte', 'con-re': 're', 'con-sant': 'sant', 'con-fiume': 'fiume2', 'pon-ponti': 'ponti', 'cp5-ponti': 'ponti', 'pon-cast': 'castello', 'cp5-cast': 'castello', 'pon-bazar': 'bazar',
    'pec-tess': 'vigne', 'pa5-tess': 'ocavigna', 'pec-past': 'pecore', 'pa5-past': 'pecore', 'cir-circo': 'circo', 'ca-circo': 'circo25', 'cir-acro': 'acro', 'ca-acro': 'acro', 'cir-dir': 'direttore', 'ca-dir': 'direttore',
    'ms-muni': 'municipio', 'ms-spav': 'messaggeri25', 'ms-mess': 'messo', 'cp5-gran': 'granaio', 'tl-torri': 'torri25', 'te-tornei': 'tornei25', 'as-assedio': 'assedio25'
  };
  // Terreno della tessera: prato con luce da sinistra, più strada o città sui bordi.
  const albero = (x, y) => `<ellipse cx="${x + 2}" cy="${y + 4}" rx="5" ry="2" fill="#0002"/>` + o(x, y, 4.500, '#3f7a35') + o(x - 1.300, y - 1.300, 2.400, '#66a24a');
  const casa = (x, y) => p(`M${x} ${y}h6v5h-6z`, C) + p(`M${x - 1} ${y}l4-4 4 4z`, R);
  const muro = d => p(d, '#d9a566') + `<path d="${d}" fill="none" stroke="#8a5628" stroke-width="2.200"/>`;
  const strada = d => l(d, '#b99b5e', 8) + l(d, '#fbf1d6', 5.500);
  const TERRE = [
    strada('M-3 50Q30 40 63 52') + albero(8, 11) + albero(53, 17),
    muro('M-2-2h64v4Q44 16 30 15T-2 2z') + casa(8, 5) + casa(46, 5) + strada('M30 63V50') + albero(7, 50),
    strada('M50-3Q42 30 63 44') + albero(8, 50) + albero(16, 55) + albero(8, 12),
    muro('M62-2v64h-4Q46 44 46 30T58-2z') + casa(51, 8) + casa(51, 48) + albero(7, 9) + albero(9, 52),
    muro('M-2 62h64v-4Q44 45 30 46T-2 58z') + casa(6, 52) + casa(47, 52) + albero(9, 9) + strada('M50-3v14')
  ];
  const terra = id => { let n = 7; for (const c of id) n = (n * 31 + c.charCodeAt(0)) % 997; return TERRE[n % TERRE.length]; };
  const figura = id => S[id] || S[COME[id]] || S.extra;
  const linea = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // Paesaggio di tessere viste dall'alto, che si ripete dietro ai riquadri. Di notte le case sono accese.
  function sfondo(notte) {
    const c = notte ? { p: '#22361b', q: '#1d2f18', b: '#152410', s: '#8d7d58', o: '#4b3f28', m: '#5a3b1e', k: '#38230f', t: '#7d2b1d', f: '#1b2c4a' }
      : { p: '#9dbb62', q: '#93b259', b: '#6f9243', s: '#f1e4bd', o: '#c4ad74', m: '#d2a567', k: '#8a5a2b', t: '#b5402b', f: '#6ba3cf' };
    const via = d => l(d, c.o, 13) + l(d, c.s, 8), citta = d => `<path d="${d}" fill="${c.m}" stroke="${c.k}" stroke-width="5"/>`;
    const casetta = (x, y) => (notte ? o(x, y + 4, 17, 'url(#g)') : '') + p(`M${x - 8} ${y}h16v13h-16z`, notte ? '#f0c465' : '#f6e9c9') + p(`M${x - 11} ${y}l11-11 11 11z`, c.t);
    let s = ''; for (let i = 0; i < 9; i++) s += p(`M${i % 3 * 120} ${(i / 3 | 0) * 120}h120v120h-120z`, i % 2 ? c.p : c.q);
    s += l('M240-5Q255 60 300 80T365 130M-5 130Q30 150 60 180', c.f, 13)
      + via('M60 65V295M60 180H120Q180 180 180 240V300Q180 330 240 330H365M-5 330H60V365M60 330H110M60-5V20M300 240V330M300 240Q300 200 365 200M-5 200Q30 200 60 220')
      + citta('M125-8Q130 50 180 52T235-8zM125 368Q130 312 180 310T235 368z') + citta('M126 90Q180 150 234 90 200 70 180 72 150 72 126 90z') + citta('M246 126Q250 176 300 178T354 126Q300 108 246 126z') + citta('M66 246Q110 252 112 292T66 316z')
      + [[165, 14], [198, 20], [160, 100], [196, 98], [280, 146], [318, 144], [300, 128], [86, 272], [84, 296], [180, 340]].map(q => casetta(q[0], q[1])).join('')
      + [[20, 40], [32, 60], [100, 130], [150, 210], [230, 200], [250, 280], [340, 280], [330, 40], [340, 58], [20, 270], [130, 300], [270, 30], [215, 262], [22, 100]].map(q => o(q[0], q[1], 10, c.b) + o(q[0] + 9, q[1] + 5, 7, c.b)).join('');
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360"><defs><radialGradient id="g"><stop stop-color="#ffcf6b" stop-opacity=".75"/><stop offset="1" stop-color="#ffb13d" stop-opacity="0"/></radialGradient></defs>${s}</svg>`)}")`;
  }
  root.DISEGNI = {
    sfondo,
    tessera: id => `<svg class="terra" viewBox="0 0 60 60" aria-hidden="true">${p('M0 0h60v60H0z', '#79ad48')}${p('M0 0h60L0 60z', '#8bbd57')}${terra(id)}<ellipse cx="31" cy="49" rx="17" ry="4" fill="#1b2a1033"/><g transform="translate(8 7) scale(.920)">${figura(id)}</g></svg>`,
    haFigura: id => !!(S[id] || S[COME[id]]),
    omino: (colore, cl = '') => `<svg class="omino ${cl}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${colore}" d="${OMINO}"/></svg>`,
    forma: OMINO,
    ico: {
      aspetto: linea('M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM10.300 3h3.400l.5 2.600 1.700 1 2.500-.9 1.700 3-2 1.700v2l2 1.700-1.700 3-2.500-.9-1.700 1-.5 2.600h-3.400l-.5-2.600-1.700-1-2.500.9-1.700-3 2-1.700v-2l-2-1.700 1.700-3 2.500.9 1.700-1z'),
      partita: linea('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.500 13.500v6M13.500 16.500h6'),
      regole: linea('M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14'),
      punti: linea('M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M2 20h20'),
      scatole: linea('M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9'),
      storico: linea('M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8')
    }
  };
})(window);
