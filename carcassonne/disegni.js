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
    extra: l('M24 12v24M12 24h24', C, 6)
  };
  const linea = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  root.DISEGNI = {
    simbolo: id => `<svg class="simb" viewBox="0 0 48 48" aria-hidden="true">${S[id] || S.extra}</svg>`,
    omino: (colore, cl = '') => `<svg class="omino ${cl}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${colore}" d="${OMINO}"/></svg>`,
    forma: OMINO,
    ico: {
      partita: linea('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.500 13.500v6M13.500 16.500h6'),
      regole: linea('M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14'),
      punti: linea('M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M2 20h20'),
      scatole: linea('M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9'),
      storico: linea('M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8')
    }
  };
})(window);
