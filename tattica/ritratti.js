// Ritratti a pixel per i dialoghi. Qui c'è solo quello che serve per mostrarli: i volti pronti stanno in ritratti-volti.js,
// e per farne di nuovi c'è l'editor (ritratti-editor.js), che parte dalle basi di ritratti-basi.js.
// Un ritratto: { n: lato, p: tavolozza, d: pixel, v: { e: [[x,y],[x,y]], m: [x,y], pelle, crine, occhi, ... }, t: ritocchi a matita }
const Ritratti = (() => {
  const LATO = 64, ZITTI = { occhi: 'nessuno', ciglia: 'nessuna', naso: 'nessuno', bocca: 'nessuna' };
  // ---------- colori ----------
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = c => '#' + c.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
  const mischia = (a, b, q) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * q)); };
  // ---------- lineamenti ----------
  // Disegnati per l'occhio di sinistra, dall'angolo esterno a quello interno. K ciglia, B bianco, I iride, P pupilla, O ombra della pelle, L luce.
  const OCCHI = {
    normali: ['KKKKK', 'KBIPB', '.OOO.'], grandi: ['.KKK.', 'KBPPK', 'KBIPB', '.BIB.'], sottili: ['KKKKK', 'OBIPO'], duri: ['OKK..', 'KBIPK', '.OOO.'],
    stanchi: ['.OOO.', 'KKKKK', '.BIPO', '.OOO.'], gentili: ['.KKK.', 'KBIPK', '.BIO.', '..O..'], tristi: ['..KKK', 'KKIPB', '.BIPO', '..OO.'], vecchi: ['.OOO.', 'KKKKK', 'OBPBO', '.OOO.'], nascosti: ['KKKKK', 'KKKKK'],
    chiusi: ['.....', 'KKKKK', '.OOO.'], luci: ['.a.', 'aLa', '.a.'], sciame: [], nessuno: [],
  };
  // Ogni riga: da dove parte (0 esterno) e quanto sale verso l'interno.
  const CIGLIA = { dritte: [[0, 0], [1, 0], [2, 0], [3, 0]], severe: [[0, -1], [1, 0], [2, 0], [3, 1], [4, 1]], tristi: [[0, 1], [1, 0], [2, 0], [3, -1]], alte: [[0, 0], [1, -1], [2, -1], [3, -1]], folte: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 1], [1, -1], [2, -1], [3, -1]], sottili: [[1, 0], [2, 0], [3, 0]], nessuna: [] };
  const NASO = { piccolo: [[0, 0, 'O'], [1, 0, 'O']], dritto: [[1, -3, 'O'], [1, -2, 'O'], [1, -1, 'O'], [0, 0, 'S'], [1, 0, 'S']], lungo: [[1, -4, 'O'], [1, -3, 'O'], [1, -2, 'O'], [2, -1, 'O'], [0, 0, 'S'], [1, 0, 'S'], [2, 0, 'S']], grosso: [[1, -3, 'O'], [2, -2, 'O'], [2, -1, 'O'], [-1, -1, 'L'], [0, -1, 'L'], [-1, 0, 'S'], [0, 0, 'S'], [1, 0, 'S'], [2, 0, 'S']], nessuno: [] };
  const BOCCA = {
    neutra: ['.KKKKK.', '..RRR..'], ferma: ['KKKKK'], sorriso: ['K....K', '.KKKK.', '..RR..'], broncio: ['.KKKK.', 'K....K'], piena: ['.RRRR.', 'KKKKKK', '.RRRR.'], piccola: ['KKKK', '.RR.'], mezza: ['....K', 'KKKK.', '.RR..'],
    denti: ['KKKKK', 'BBBBB', '.KKK.'], aperta: ['.KKK.', 'KRRRK', '.KKK.'], nessuna: [],
  };
  const SEGNI = { niente: 'Niente', cicatrice: 'Cicatrice', lentiggini: 'Lentiggini', rughe: 'Rughe', barba: 'Barba corta', baffi: 'Baffi', pittura: 'Pittura', benda: 'Benda' };
  // ---------- disegno ----------
  function tela(n) { const c = document.createElement('canvas'); c.width = c.height = n; return c; }
  function scompatta(d, n) { const o = new Uint8Array(n * n); let k = 0; for (const m of d.matchAll(/(\d*)([A-Za-z.])/g)) { const v = m[2] === '.' ? 0 : m[2] < 'a' ? m[2].charCodeAt(0) - 64 : m[2].charCodeAt(0) - 70; k += o.fill(v, k, k + (+m[1] || 1)) && (+m[1] || 1); } return o; }
  function compatta(a) { let s = ''; for (let i = 0; i < a.length;) { let j = i; while (j < a.length && a[j] === a[i]) j++; s += (j - i > 1 ? j - i : '') + (a[i] ? String.fromCharCode(a[i] < 27 ? a[i] + 64 : a[i] + 70) : '.'); i = j; } return s; }
  // I pixel dei lineamenti: [x, y, colore]. «posa» muove le luci della Bruma, «chiusi» abbassa le palpebre.
  function lineamenti(v, posa, chiusi) {
    const out = [], P = v.pelle || '#c89878', C = { K: mischia(P, '#170b18', .84), S: mischia(P, '#3a1420', .42), O: mischia(P, '#5a2230', .24), L: mischia(P, '#fff2dc', .3), B: mischia(P, '#fbf4ea', .8), P: '#1b0f1e', I: v.iride || '#6b4a2e', R: mischia(P, v.labbra || '#a03a40', .5) };
    const punto = (x, y, c) => out.push([Math.round(x), Math.round(y), c]), [a, b] = v.e, m = v.m, mx = (a[0] + b[0]) / 2, ey = (a[1] + b[1]) / 2, giro = m[0] - mx, lum = v.lume || '#ffe9a0';
    if (v.occhi === 'sciame') { // tante lucine al posto del viso
      let s = v.seme || 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, luce = (x, y, g) => { const k = mischia(lum, '#5a3a4a', .45); if (g) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) punto(x + i, y + j, k); punto(x, y, lum); };
      for (let i = 0; i < 16; i++) { const an = r() * 6.28, q = Math.sqrt(r()), d = r() * 6.28; luce(mx + 7 * q * Math.cos(an) + 1.2 * Math.cos(d + posa * 1.57), ey + 6 + 11 * q * Math.sin(an) + 1.2 * Math.sin(d + posa * 1.57), i % 5 === 0); }
      for (const [x, y] of [a, b]) { luce(x, y, 1); punto(x, y - 1, '#fffbe8'); } return out;
    }
    const forma = chiusi && !['luci', 'nessuno'].includes(v.occhi) ? OCCHI.chiusi : OCCHI[v.occhi] || [];
    [a, b].forEach((o, i) => {
      const s = i ? -1 : 1, lontano = i ? giro > 2.2 : giro < -2.2; if (v.segno === 'benda' && i === 1) { for (let y = -2; y < 4; y++) for (let x = -3; x < 3; x++) punto(o[0] + x, o[1] + y, y === -2 ? '#3a2a34' : '#1d121e'); return; }
      if (v.occhi === 'luci') { forma.forEach((r, y) => [...r].forEach((k, x) => { if (k !== '.') punto(o[0] + x - 1, o[1] + y - 1, k === 'L' ? mischia(lum, '#ffffff', .6) : lum); })); return; }
      forma.forEach((r, y) => [...r].forEach((k, x) => { if (k === '.' || (lontano && x === 0)) return; const w = r.length, px = i ? Math.round(o[0]) + Math.floor(w / 2) - 1 - x + (w % 2) : Math.round(o[0]) - Math.floor(w / 2) + x; punto(px, Math.round(o[1]) - 1 + y - (r.length && forma.length > 3 && v.occhi === 'stanchi' ? 1 : 0), C[k]); }));
      const alt = Math.round(o[1]) - 4 - (v.alza || 0); for (const [x, y] of CIGLIA[v.ciglia] || []) if (!(lontano && x === 0)) punto(Math.round(o[0]) - s * 2 + s * x - (i ? 0 : 0), alt + y, v.crine || '#3a2420');
    });
    const h = m[1] - ey, nx = Math.round(mx + giro * .62), ny = Math.round(ey + h * .58), g = giro < -1 ? 1 : -1; // l'ombra del naso sta dalla parte lontana dalla luce
    for (const [x, y, c] of NASO[v.naso] || []) punto(nx - g * x * -1 - (g > 0 ? 0 : 0), ny + y, C[c]);
    const bo = BOCCA[v.bocca] || []; bo.forEach((r, y) => [...r].forEach((k, x) => { if (k !== '.') punto(Math.round(m[0]) - (r.length >> 1) + x, Math.round(m[1]) - (bo.length > 1 ? 1 : 0) + y, C[k]); }));
    const X = Math.round(mx), Y = Math.round(ey), M = m.map(Math.round), cr = mischia(P, v.crine || '#3a2420', .5);
    if (v.segno === 'cicatrice') for (let i = 0; i < 7; i++) punto(b[0] + 2 - (i >> 1), Y - 5 + i + (i > 3 ? 1 : 0), i % 3 === 2 ? C.L : C.S);
    if (v.segno === 'lentiggini') for (const [x, y] of [[-5, 4], [-3, 3], [-2, 5], [3, 3], [5, 4], [2, 5]]) punto(X + x + giro * .4, Y + y, C.O);
    if (v.segno === 'rughe') { for (const [x, y] of [[-3, -8], [-2, -8], [-1, -8], [0, -8], [1, -8], [2, -8], [-2, -10], [-1, -10], [0, -10], [1, -10]]) punto(X + x + giro * .5, Y + y, C.O); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) punto(M[0] + s * (4 + (i > 1 ? 1 : 0)), M[1] - 3 + i, C.O); }
    if (v.segno === 'barba') for (let y = -1; y < 6; y++) for (let x = -6; x < 7; x++) if ((y > 1 || Math.abs(x) > 3) && (x + y) & 1 && Math.abs(x) + y < 9) punto(M[0] + x, M[1] + y, cr);
    if (v.segno === 'baffi') for (const [x, y] of [[-3, 0], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [-4, 1], [3, 0], [4, 1]]) punto(M[0] + x, M[1] - 1 + y, v.crine || '#3a2420');
    if (v.segno === 'pittura') for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { punto((s < 0 ? a : b)[0] + s * (i - 1), Y + 3 + (i >> 1), '#8f2433'); punto((s < 0 ? a : b)[0] + s * (i - 1), Y + 4 + (i >> 1), '#8f2433'); }
    return out;
  }
  // Il fondo si tiene in memoria, i lineamenti si aggiungono a ogni posa.
  function disegna(r, posa, chiusi) {
    const n = r.n, c = tela(n), g = c.getContext('2d'), im = g.createImageData(n, n), a = r._a || (Object.defineProperty(r, '_a', { value: scompatta(r.d, n), configurable: true }), r._a), col = r.p.map(rgb);
    for (let i = 0; i < a.length; i++) if (a[i]) { const k = col[a[i] - 1]; im.data.set([k[0], k[1], k[2], 255], i * 4); }
    const v = Object.assign({}, r.v), sciame = v.occhi === 'sciame';
    for (const [x, y, h] of lineamenti(v, posa || 0, chiusi)) { const i = y * n + x; if (x >= 0 && y >= 0 && x < n && y < n && (a[i] || sciame)) im.data.set([...rgb(h), 255], i * 4); }
    for (const [x, y, h] of r.t || []) { const i = (y * n + x) * 4; if (h) im.data.set([...rgb(h), 255], i); else im.data[i + 3] = 0; }
    g.putImageData(im, 0, 0); return c;
  }
  // ---------- chi ha un ritratto ----------
  // Prima il nome, poi il disegno: «Spina vecchia» porta lo stesso sprite di Skarth ma ha un volto suo.
  const NOMI = { vhorr: 'vhorr', hessur: 'hessur', sorrhun: 'sorrhun', spina: 'spina', 'spina vecchia': 'spina_vecchia', soldato: 'soldato', strannoc: 'strannoc', dunnel: 'dunnel', ragazzina: 'bambina', haldrek_solo: 'haldrek', lattaio: 'dunnel', caposquadra: 'soldato', capoposto: 'guardia', zappatore: 'vicino', capocarro: 'vicino', bruddin: 'soldato', 'mastro delle armi': 'strannoc' };
  let miei = null; const memoria = new Map();
  const propri = () => miei || (miei = typeof Mem === 'undefined' ? {} : Mem.leggi('ritratti', {}));
  function chiave(u) {
    const n = (u.nome || '').toLowerCase().replace(/^(il reggente|capitan[oa]|cancelliere|ispettore|caporale|mastra|nonna|lo) /, ''), s = (u.sprite || '')[0] === '@' ? u.sprite.slice(1) : '';
    for (const k of [NOMI[n], NOMI[s], s, n.startsWith('guardia') ? 'guardia' : '', n.replace(/ /g, '_')]) if (k && Object.hasOwn(VOLTI, k)) return k;
    return null;
  }
  const di = u => { if (typeof Opz !== 'undefined' && Opz.ritratti === false) return null; const k = u && chiave(u); return k ? propri()[k] || VOLTI[k] : null; };
  // Le quattro pose del respiro: la quarta ha gli occhi chiusi. Le basi guardano da parti diverse: «gira» le volta quando serve.
  function pose(r, gira) {
    const k = r.n + r.d.length + (gira ? '<' : '>') + JSON.stringify([r.v, r.p, r.t || 0]) + r.d.slice(0, 200); if (memoria.has(k)) return memoria.get(k);
    const verso = (r.v.m[0] - (r.v.e[0][0] + r.v.e[1][0]) / 2) < -.8 ? -1 : 1, volta = (gira ? 1 : -1) === verso; // chi sta a sinistra guarda a destra, e viceversa
    const l = [0, 1, 2, 3].map(i => { const c = disegna(r, i, i === 3); if (!volta) return c; const o = tela(r.n), g = o.getContext('2d'); g.translate(r.n, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); return o; });
    l.volta = volta; if (memoria.size > 200) memoria.clear(); memoria.set(k, l); return l;
  }
  function salva(k, r) { const p = propri(); if (r) p[k] = r; else delete p[k]; memoria.clear(); return Mem.scrivi('ritratti', p); }
  return { LATO, ZITTI, OCCHI, CIGLIA, NASO, BOCCA, SEGNI, rgb, hex, mischia, tela, compatta, scompatta, lineamenti, disegna, chiave, di, pose, salva, propri };
})();
