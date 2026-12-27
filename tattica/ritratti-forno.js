// Dal disegno di partenza al ritratto a pixel: si semplifica, si ripulisce il viso, si riducono i colori. I lineamenti li disegna poi ritratti.js.
const Forno = (() => {
  const { rgb, hex, mischia, tela } = Ritratti, LUM = (r, g, b) => .3 * r + .59 * g + .11 * b, lette = {};
  const STILE = { n: 64, colori: 16, semplice: 2, luce: .3, contrasto: 1.18, colore: 1.25, bordo: 1 };
  function base(k) { return lette[k] || (lette[k] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = BASI_RITRATTI[k].i; })); }
  // Filtro di Kuwahara: ogni punto prende la media del quarto più uniforme lì attorno. Le sfumature diventano macchie, i bordi restano.
  function spiana(d, w, r) {
    const W = w + 1, S = [0, 1, 2, 3, 4].map(() => new Float64Array(W * W)), out = new Uint8ClampedArray(d);
    for (let y = 0; y < w; y++) { const riga = [0, 0, 0, 0, 0]; for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, al = d[i + 3] / 255, l = LUM(d[i], d[i + 1], d[i + 2]), v = [d[i] * al, d[i + 1] * al, d[i + 2] * al, l * l * al, al]; for (let k = 0; k < 5; k++) { riga[k] += v[k]; S[k][(y + 1) * W + x + 1] = S[k][y * W + x + 1] + riga[k]; } } }
    for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4; if (!d[i + 3]) continue; let meglio = 1e12, col;
      for (const [ax, ay] of [[x - r, y - r], [x, y - r], [x - r, y], [x, y]]) {
        const x0 = Math.max(0, ax), y0 = Math.max(0, ay), x1 = Math.min(w, ax + r + 1), y1 = Math.min(w, ay + r + 1), s = S.map(t => t[y1 * W + x1] - t[y0 * W + x1] - t[y1 * W + x0] + t[y0 * W + x0]), q = s[4]; if (q < 1) continue;
        const c = [s[0] / q, s[1] / q, s[2] / q], l = LUM(...c), va = s[3] / q - l * l; if (va < meglio) { meglio = va; col = c; }
      }
      if (col) { out[i] = col[0]; out[i + 1] = col[1]; out[i + 2] = col[2]; }
    }
    return out;
  }
  const dist = (a, b) => { const m = (a[0] + b[0]) / 2, r = a[0] - b[0], g = a[1] - b[1], c = a[2] - b[2]; return (2 + m / 256) * r * r + 4 * g * g + (2 + (255 - m) / 256) * c * c; };
  function tavolozza(px, k) { // colori scelti lontani tra loro, poi assestati
    if (!px.length) return ['#000000']; const conta = new Map(); for (const c of px) { const q = (c[0] >> 3) << 10 | (c[1] >> 3) << 5 | c[2] >> 3, v = conta.get(q) || [0, 0, 0, 0]; v[0] += c[0]; v[1] += c[1]; v[2] += c[2]; v[3]++; conta.set(q, v); }
    const L = [...conta.values()].map(v => [v[0] / v[3], v[1] / v[3], v[2] / v[3], v[3]]).sort((a, b) => b[3] - a[3]); let C = [L[0].slice(0, 3)];
    while (C.length < Math.min(k, L.length)) { let m = -1, s; for (const c of L) { let d = 1e12; for (const x of C) d = Math.min(d, dist(c, x)); d *= Math.sqrt(c[3]); if (d > m) { m = d; s = c; } } C.push(s.slice(0, 3)); }
    for (let g = 0; g < 8; g++) { const S = C.map(() => [0, 0, 0, 0]); for (const c of L) { let m = 1e12, j = 0; C.forEach((x, i) => { const d = dist(c, x); if (d < m) { m = d; j = i; } }); for (let q = 0; q < 3; q++) S[j][q] += c[q] * c[3]; S[j][3] += c[3]; } C = S.map((s, i) => s[3] ? s.slice(0, 3).map(v => v / s[3]) : C[i]); }
    return C.sort((a, b) => LUM(...a) - LUM(...b)).map(hex);
  }
  // ricetta: { base, x, y, z, stile: {...}, v: lineamenti, colori: [[da, a]...], t: matita }
  async function cuoci(ric) {
    const B = BASI_RITRATTI[ric.base], st = Object.assign({}, STILE, ric.stile), n = st.n, q = n / 64, im = await base(ric.base), z = ric.z || 1, dx = ric.x || 0, dy = ric.y || 0;
    // quadro da 64 unità dentro le 80 della base, spostabile e ingrandibile attorno al viso
    const W = 192, c = tela(W), g = c.getContext('2d', { willReadFrequently: true }), k = W / 64 * z, cx = 32, cy = 30; g.imageSmoothingQuality = 'high';
    g.drawImage(im, W / 2 + (dx - 8 - cx) * k, W * cy / 64 + dy * W / 64 + (-8 - cy) * k, 80 * k, 80 * k); const map = ([x, y]) => [((x - cx + dx) * z + 32) * q, ((y - cy) * z + cy + dy) * q];
    if (dx) { g.clearRect(0, 0, W, W); g.drawImage(im, W / 2 + (-8 - cx + dx) * k, W * cy / 64 + dy * W / 64 + (-8 - cy) * k, 80 * k, 80 * k); }
    const v = Object.assign({ occhi: 'normali', ciglia: 'dritte', naso: 'dritto', bocca: 'neutra', segno: 'niente' }, ric.v), sp = v.sposta || [0, 0], e = B.e.map(map).map(p => [p[0] + sp[0], p[1] + sp[1]]), m = map(B.m).map((x, i) => x + sp[i]); m[1] += v.giu || 0;
    if (v.apri) { e[0][0] -= v.apri; e[1][0] += v.apri; }
    { const gi = m[0] - (e[0][0] + e[1][0]) / 2; if (gi > 2.2 * q) e[1][0] -= 1.2 * q; else if (gi < -2.2 * q) e[0][0] += 1.2 * q; } // di tre quarti l'occhio lontano sta più vicino al naso
    let d = g.getImageData(0, 0, W, W).data; const r = Math.round(st.semplice); for (let i = 0; i < (r ? 2 : 0); i++) d = spiana(d, W, r);
    // riduzione: media dei pixel pieni
    const s = W / n, px = new Float64Array(n * n * 3), pieno = new Uint8Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let a = 0, R = 0, G = 0, Bb = 0, t = 0; for (let j = Math.floor(y * s); j < (y + 1) * s; j++) for (let i = Math.floor(x * s); i < (x + 1) * s; i++) { const o = (j * W + i) * 4, w = d[o + 3] / 255; a += w; R += d[o] * w; G += d[o + 1] * w; Bb += d[o + 2] * w; t++; } if (a / t > .5) { pieno[y * n + x] = 1; px.set([R / a, G / a, Bb / a], (y * n + x) * 3); } }
    for (const [x0, y0, l, h] of ric.via || []) for (let y = Math.round(y0 * q); y < (y0 + h) * q && y < n; y++) for (let x = Math.round(x0 * q); x < (x0 + l) * q && x < n; x++) pieno[y * n + x] = 0;
    if (!ric.intero) for (let y = n >> 1; y < n; y++) { const k = Math.min(6 * q, Math.sqrt(n - 1 - y) * 1.5 * Math.sqrt(q)); for (let x = 0; x < k; x++) pieno[y * n + x] = pieno[y * n + n - 1 - x] = 0; } // le spalle che arrivano al bordo si arrotondano
    { // via i pezzetti staccati dalla figura
      const visto = new Uint8Array(n * n); for (let i = 0; i < n * n; i++) if (pieno[i] && !visto[i]) { const l = [i]; visto[i] = 1; for (let j = 0; j < l.length; j++) { const k = l[j], x = k % n; for (const o of [x ? k - 1 : -1, x < n - 1 ? k + 1 : -1, k - n, k + n]) if (o >= 0 && o < n * n && pieno[o] && !visto[o]) { visto[o] = 1; l.push(o); } } if (l.length < 110 * q * q) for (const k of l) pieno[k] = 0; }
    }
    // luce e colore: ombre viola, luci calde, come i fondali
    const OM = [30, 16, 48], ME = [138, 88, 100], CH = [255, 228, 196];
    for (let i = 0; i < n * n; i++) if (pieno[i]) { const c = [px[i * 3], px[i * 3 + 1], px[i * 3 + 2]], l = LUM(...c), f = l / 255, t = [0, 1, 2].map(j => f < .5 ? OM[j] + (ME[j] - OM[j]) * f * 2 : ME[j] + (CH[j] - ME[j]) * (f - .5) * 2); for (let j = 0; j < 3; j++) { let x = l + (c[j] - l) * st.colore; x += (t[j] - x) * st.luce; px[i * 3 + j] = Math.max(0, Math.min(255, (x - 118) * st.contrasto + 118)); } }
    // il viso: si toglie quello che c'era (occhi, naso, bocca) e restano tre toni di pelle
    const ey = (e[0][1] + e[1][1]) / 2, ex = (e[0][0] + e[1][0]) / 2, h = m[1] - ey, ap = Math.abs(e[1][0] - e[0][0]) / 2, giro = m[0] - ex, senza = v.occhi === 'nessuno' || v.occhi === 'sciame' || (v.occhi === 'luci' && !v.pulisci), barba = B.barba || v.barbaBase;
    const campi = []; for (let y = Math.round(ey + 1); y < m[1] - 1; y++) for (let x = Math.round(ex - ap); x <= ex + ap; x++) { const i = y * n + x; if (pieno[i]) campi.push([px[i * 3], px[i * 3 + 1], px[i * 3 + 2]]); }
    campi.sort((a, b) => LUM(...a) - LUM(...b)); const pel = campi.length ? campi[Math.floor(campi.length * .6)] : [200, 150, 120], pelle = ric.pelle || hex(pel);
    if (!senza && campi.length) {
      const P = rgb(pelle), lm = LUM(...pel), toni = [mischia(pelle, '#42203c', .34), pelle, mischia(pelle, '#fff0d8', .2)].map(rgb), X = ex + giro * .45, Y = ey + h * .42, rx = ap + 4.2 * q, ry = h * .5 + 6.2 * q, copia = px.slice(), fondo = barba ? m[1] - 3 * q : 99;
      const nel = (x, y) => ((x - X) / rx) ** 2 + ((y - Y) / ry) ** 2;
      const media = (x, y) => { let t = 0, a = 0; for (let j = -3; j < 4; j++) for (let i = -2; i < 3; i++) { const o = (y + j) * n + x + i; if (y + j >= 0 && y + j < n && x + i >= 0 && x + i < n && pieno[o] && nel(x + i, y + j) < 1) { a += LUM(copia[o * 3], copia[o * 3 + 1], copia[o * 3 + 2]); t++; } } return t ? a / t : lm; };
      if (ric.mento) for (let y = Math.round(m[1]); y < n && y < m[1] + 12 * q; y++) for (let x = Math.round(X - ap - 3 * q); x < X + ap + 3 * q; x++) { const i = y * n + x; if (pieno[i] && nel(x, y) > .8) px.set([0, 1, 2].map(j => px[i * 3 + j] + (toni[0][j] - px[i * 3 + j]) * .75), i * 3); } // sotto il mento c'è pelle in ombra, non barba
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const i = y * n + x, w = nel(x, y); if (!pieno[i] || w > 1 || y > fondo) continue; const c = [copia[i * 3], copia[i * 3 + 1], copia[i * 3 + 2]], di = dist(c, pel), vicino = Math.hypot(x - e[0][0], (y - e[0][1]) * 1.2) < 3.6 * q || Math.hypot(x - e[1][0], (y - e[1][1]) * 1.2) < 3.6 * q || (Math.abs(x - m[0]) < 4.5 * q && Math.abs(y - m[1]) < 2.6 * q);
        if (w > .5 && di > 14000 && !(vicino && w < .82)) continue; // capelli, elmo, bordo del viso
        const l = media(x, y) / lm, t = toni[l < .74 ? 0 : l > 1.13 ? 2 : 1]; px.set(t, i * 3);
      }
    }
    // tavolozza e pulizia dei punti isolati
    const tutti = []; for (let i = 0; i < n * n; i++) if (pieno[i]) tutti.push([px[i * 3], px[i * 3 + 1], px[i * 3 + 2]]); let p = tavolozza(tutti, st.colori), pr = p.map(rgb); const a = new Uint8Array(n * n);
    for (let i = 0; i < n * n; i++) if (pieno[i]) { let mm = 1e12; pr.forEach((x, j) => { const d = dist([px[i * 3], px[i * 3 + 1], px[i * 3 + 2]], x); if (d < mm) { mm = d; a[i] = j + 1; } }); }
    for (let g = 0; g < 2; g++) { const o = a.slice(); for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; if (!o[i]) continue; const vi = [o[i - 1], o[i + 1], o[i - n], o[i + n]]; if (vi.includes(o[i])) continue; const w = vi.filter(Boolean).sort((q, z) => vi.filter(t => t === z).length - vi.filter(t => t === q).length)[0]; if (w) a[i] = w; } }
    if (st.bordo) { p.push('#1a0f20'); const o = a.slice(); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; if (o[i]) continue; if ((x && o[i - 1]) || (x < n - 1 && o[i + 1]) || (y && o[i - n]) || (y < n - 1 && o[i + n])) a[i] = p.length; } }
    // il colore dei capelli, per le sopracciglia: il più scuro che si trova poco sopra la fronte
    let crine = v.crine; if (!crine) { const l = []; for (let y = Math.max(0, Math.round(ey - 13 * q)); y < ey - 7 * q; y++) for (let x = Math.round(ex - ap - 3); x < ex + ap + 3; x++) { const i = y * n + x; if (a[i] && a[i] <= pr.length) l.push(p[a[i] - 1]); } l.sort((x, y) => LUM(...rgb(x)) - LUM(...rgb(y))); crine = mischia(l[l.length >> 2] || '#3a2420', '#1b0f1e', .35); if (LUM(...rgb(crine)) > LUM(...rgb(pelle)) * .72) crine = mischia(pelle, '#2a1420', .6); }
    const orig = p.slice(); for (const [da, al] of ric.colori || []) { let mm = 9000, j = -1; orig.forEach((x, i) => { const d = dist(rgb(x), rgb(da)); if (d < mm) { mm = d; j = i; } }); if (j >= 0) p[j] = al; }
    const nuova = o => { const c = (ric.colori || []).find(x => x[0] === o); return c ? c[1] : o; };
    const due = x => x.map(k => Math.round(k * 10) / 10); return { n, p, d: Ritratti.compatta(a), v: Object.assign({}, v, { e: e.map(due), m: due(m), pelle: ric.pelle || nuova(pelle), crine }), t: ric.t && ric.t.length ? ric.t : undefined, orig };
  }
  return { STILE, cuoci, base, dist };
})();
