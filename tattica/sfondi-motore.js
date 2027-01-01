// I ferri per ritoccare gli sfondi: solo conti sui pixel, niente schermo. Un pixel è un numero a 32 bit (come lo dà ImageData): 0 è trasparente.
(function (root) {
  'use strict';
  const da = (r, g, b) => (255 << 24 | b << 16 | g << 8 | r) >>> 0, rgb = c => [c & 255, c >> 8 & 255, c >> 16 & 255], lim = v => v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
  const esa = c => '#' + rgb(c).map(v => v.toString(16).padStart(2, '0')).join(''), daEsa = s => da(parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16));
  const chiaro = c => { const [r, g, b] = rgb(c); return r * .299 + g * .587 + b * .114; }, lontano = (a, b) => { const p = rgb(a), q = rgb(b), m = (p[0] + q[0]) / 2, x = p[0] - q[0], y = p[1] - q[1], z = p[2] - q[2]; return (2 + m / 256) * x * x + 4 * y * y + (2 + (255 - m) / 256) * z * z; };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16), grana = (x, y) => BAYER[(y & 3) * 4 + (x & 3)], scacchi = (x, y) => !(x + y & 1);

  // I colori che ci sono, dal più usato.
  function colori(px) { const m = new Map(); for (const c of px) if (c) m.set(c, (m.get(c) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1]); }
  function inFila(l) { // vicini tra loro quelli che si somigliano: prima per tinta, poi dal buio alla luce
    const t = c => { const [r, g, b] = rgb(c), M = Math.max(r, g, b), d = M - Math.min(r, g, b); if (d < 14) return -1; const h = M === r ? (g - b) / d : M === g ? 2 + (b - r) / d : 4 + (r - g) / d; return Math.floor((h + 6.5) % 6); };
    return l.slice().sort((a, b) => t(a) - t(b) || chiaro(a) - chiaro(b));
  }

  // Un tratto da un punto all'altro: «fn(indice, x, y)» tocca ogni pixel al massimo una volta finché «gia» è la stessa.
  function tratto(w, h, x0, y0, x1, y1, grosso, gia, fn) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), a = -Math.floor((grosso - 1) / 2), r = grosso / 2;
    for (let i = 0; i <= n; i++) {
      const cx = Math.round(x0 + (x1 - x0) * i / n), cy = Math.round(y0 + (y1 - y0) * i / n);
      for (let j = 0; j < grosso; j++) for (let k = 0; k < grosso; k++) {
        if (grosso > 3 && (k + .5 - r) ** 2 + (j + .5 - r) ** 2 > r * r + .3) continue;
        const x = cx + a + k, y = cy + a + j, p = y * w + x; if (x < 0 || y < 0 || x >= w || y >= h || gia[p]) continue; gia[p] = 1; fn(p, x, y);
      }
    }
  }
  // Riempie la macchia di colore toccata. «larghezza» 0 = solo quel colore esatto; più alta, prende anche i colori simili.
  function macchia(px, w, h, x, y, larghezza) {
    const s = px[y * w + x], m = new Uint8Array(w * h), coda = [y * w + x], L = larghezza * larghezza * 9, ok = new Map(), va = c => { if (!ok.has(c)) ok.set(c, c === s || lontano(c, s) <= L); return ok.get(c); }; m[coda[0]] = 1;
    while (coda.length) { const p = coda.pop(), a = p % w; for (const q of [a ? p - 1 : -1, a < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < w * h && !m[q] && va(px[q])) { m[q] = 1; coda.push(q); } }
    return m;
  }
  // Il gradino dopo, più chiaro (+1) o più scuro (-1), tra i colori che lo sfondo usa già: così la tavolozza non cresce.
  function gradini(tav, verso) {
    const m = new Map(); return c => { if (m.has(c)) return m.get(c); const l = chiaro(c); let meglio = c, v = 1e9; for (const t of tav) { const d = (chiaro(t) - l) * verso; if (d < 5) continue; const q = Math.abs(d - 16) * 14 + lontano(t, c) * .35; if (q < v) { v = q; meglio = t; } } m.set(c, meglio); return meglio; };
  }

  // Luce, ombra e nebbia: «forza» dice quanto arriva su ogni pixel (0-1), e i passaggi si fanno a retino.
  const LUCI = { calda: { nome: 'Luce calda', c: [255, 176, 92], tipo: 'piu', k: .62 }, fredda: { nome: 'Luce fredda', c: [140, 170, 255], tipo: 'piu', k: .5 }, rossa: { nome: 'Brace', c: [255, 84, 60], tipo: 'piu', k: .5 }, ombra: { nome: 'Ombra', c: [70, 52, 104], tipo: 'per', k: .85 }, nebbia: { nome: 'Nebbia', c: [150, 128, 170], tipo: 'verso', k: .55, piatta: 3.2 } };
  function spargi(forza, w, h, cx, cy, raggio, quale) {
    const p = LUCI[quale].piatta || 1, rx = raggio * (p > 1 ? 1.6 : 1), ry = rx / p; let su = 1e9, giu = -1;
    for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(h - 1, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(w - 1, cx + rx); x++) { const t = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (t > forza[y * w + x]) { forza[y * w + x] = t; su = Math.min(su, y); giu = y; } }
    return [su, giu];
  }
  function illumina(prima, px, w, forza, quale, su, giu) {
    const L = LUCI[quale], [r, g, b] = L.c, G = 4;
    for (let y = su; y <= giu; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x; if (!forza[p] || !prima[p]) continue; const k = Math.min(G, Math.floor(forza[p] * G + grana(x, y))) / G * L.k, c = rgb(prima[p]); if (!k) { px[p] = prima[p]; continue; }
      const m = L.tipo === 'piu' ? (v, t) => v + t * k * (.35 + v / 255 * .65) : L.tipo === 'per' ? (v, t) => v * (1 - k + k * t / 255) : (v, t) => v + (t - v) * k; px[p] = da(lim(m(c[0], r)), lim(m(c[1], g)), lim(m(c[2], b)));
    }
  }

  // Le manopole: luce, contrasto, colore, calore (da -100 a 100) e tinta (gradi). Ogni colore cambia allo stesso modo ovunque, quindi restano tanti quanti erano.
  const MISCELE = { alba: { nome: 'Alba', luce: 14, contrasto: -8, colore: 4, calore: 22, tinta: 0 }, tramonto: { nome: 'Tramonto', luce: 2, contrasto: 12, colore: 24, calore: 26, tinta: -6 }, notte: { nome: 'Notte', luce: -26, contrasto: 6, colore: -18, calore: -40, tinta: 0 }, nebbioso: { nome: 'Nebbioso', luce: 10, contrasto: -38, colore: -42, calore: -8, tinta: 0 } };
  function regola(px, o, dove) {
    const m = new Map(), T = (o.tinta || 0) * Math.PI / 180, cs = Math.cos(T), sn = Math.sin(T), s = 1 + (o.colore || 0) / 100, k = 1 + (o.contrasto || 0) / 100, l = (o.luce || 0) * 1.1, q = (o.calore || 0) * .45;
    const nuovo = c => { let [r, g, b] = rgb(c); const y = .299 * r + .587 * g + .114 * b; let i = .596 * r - .274 * g - .322 * b, u = .211 * r - .523 * g + .312 * b; [i, u] = [(i * cs - u * sn) * s, (i * sn + u * cs) * s]; const Y = (y - 92) * k + 92 + l, f = .35 + Math.min(1, y / 140) * .65; return da(lim(Y + .956 * i + .621 * u + q * f), lim(Y - .272 * i - .647 * u + q * f * .15), lim(Y - 1.106 * i + 1.703 * u - q * f)); };
    const f = px.slice(); for (let p = 0; p < px.length; p++) { const c = px[p]; if (!c || dove && !dove[p]) continue; if (!m.has(c)) m.set(c, nuovo(c)); f[p] = m.get(c); } return f;
  }
  const adatta = (px, tav) => { const m = new Map(); return px.map(c => { if (!c) return 0; if (!m.has(c)) { let b = tav[0], v = 1e12; for (const t of tav) { const d = lontano(c, t); if (d < v) { v = d; b = t; } } m.set(c, b); } return m.get(c); }); };
  // Riduce a «n» colori: taglia la nuvola dei colori nel verso più lungo, poi la assesta con qualche giro.
  function riduci(px, n) {
    const tutti = colori(px); if (tutti.length <= n) return px.slice(); const S = new Map(); for (const [c, q] of tutti) { const k = tutti.length > 4000 ? (c & 0xfff8f8f8) >>> 0 : c, v = S.get(k) || [0, 0, 0, 0], t = rgb(c); for (let i = 0; i < 3; i++) v[i] += t[i] * q; v[3] += q; S.set(k, v); }
    const P = [...S.values()].map(v => [v[0] / v[3], v[1] / v[3], v[2] / v[3], v[3]]), largo = l => { let b = [0, 0]; for (let i = 0; i < 3; i++) { let a = 255, z = 0; for (const p of l) { a = Math.min(a, p[i]); z = Math.max(z, p[i]); } if ((z - a) * [1, 1.3, .9][i] > b[0]) b = [(z - a) * [1, 1.3, .9][i], i]; } return b; };
    let gruppi = [P]; while (gruppi.length < n) { let w = -1, v = 0, asse = 0; gruppi.forEach((l, i) => { if (l.length < 2) return; const [d, a] = largo(l), t = d * Math.sqrt(Math.sqrt(l.reduce((s, p) => s + p[3], 0))); if (t > v) { v = t; w = i; asse = a; } }); if (w < 0) break; const l = gruppi[w].sort((a, b) => a[asse] - b[asse]), meta = l.reduce((s, p) => s + p[3], 0) / 2; let s = 0, i = 0; while (i < l.length - 1 && (s += l[i][3]) < meta) i++; i = Math.max(1, Math.min(l.length - 1, i)); gruppi.splice(w, 1, l.slice(0, i), l.slice(i)); }
    const media = l => { const q = l.reduce((s, p) => s + p[3], 0); return [0, 1, 2].map(i => l.reduce((s, p) => s + p[i] * p[3], 0) / q); }; let C = gruppi.map(media);
    for (let giro = 0; giro < 4; giro++) { const G = C.map(() => []); for (const p of P) { let b = 0, v = 1e9; C.forEach((c, i) => { const d = (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 * 1.6 + (c[2] - p[2]) ** 2; if (d < v) { v = d; b = i; } }); G[b].push(p); } C = C.map((c, i) => G[i].length ? media(G[i]) : c); }
    return adatta(px, [...new Set(C.map(c => da(lim(c[0]), lim(c[1]), lim(c[2]))))]);
  }

  // ---------- pezzi ----------
  const ritaglia = (px, w, [x, y, a, b]) => { const f = new Uint32Array(a * b); for (let j = 0; j < b; j++) f.set(px.subarray((y + j) * w + x, (y + j) * w + x + a), j * a); return { px: f, w: a, h: b }; };
  const specchia = p => { const f = new Uint32Array(p.px.length); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) f[y * p.w + x] = p.px[y * p.w + p.w - 1 - x]; return { px: f, w: p.w, h: p.h }; };
  function scala(p, k) { const w = Math.max(1, Math.round(p.w * k)), h = Math.max(1, Math.round(p.h * k)), f = new Uint32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) f[y * w + x] = p.px[Math.min(p.h - 1, Math.floor((y + .5) / k)) * p.w + Math.min(p.w - 1, Math.floor((x + .5) / k))]; return { px: f, w, h }; }
  function incolla(px, w, h, p, X, Y, dove) { for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) { const c = p.px[y * p.w + x], a = X + x, b = Y + y; if (c && a >= 0 && b >= 0 && a < w && b < h && (!dove || dove[b * w + a])) px[b * w + a] = c; } }
  // Fa sparire quello che c'è in un riquadro: prolunga a specchio quello che sta attorno. «lato»: lati (tutti e due, con una cucitura sfrangiata), sinistra, destra, sopra, sotto.
  function sparisci(px, w, h, [X, Y, a, b], dove, lato) {
    const f = px.slice(), c = { sinistra: X, destra: w - X - a, sopra: Y, sotto: h - Y - b }, giro = (d, max) => { const t = d % (2 * max); return t < max ? t : 2 * max - 1 - t; };
    let da = lato && lato !== 'lati' ? [lato] : ['sinistra', 'destra'].filter(k => c[k] > 2); da = da.filter(k => c[k] > 0); if (!da.length) da = [Object.keys(c).sort((i, j) => c[j] - c[i])[0]]; if (!c[da[0]]) return f;
    for (let y = Y; y < Y + b; y++) for (let x = X; x < X + a; x++) {
      const p = y * w + x; if (dove && !dove[p]) continue; const k = da[1] && (x - X + .5) / a + (grana(x, y) - .5) * Math.min(.5, 10 / a) >= .5 ? da[1] : da[0];
      f[p] = k === 'sinistra' ? px[y * w + X - 1 - giro(x - X, X)] : k === 'destra' ? px[y * w + X + a + giro(X + a - 1 - x, c.destra)] : k === 'sopra' ? px[(Y - 1 - giro(y - Y, Y)) * w + x] : px[(Y + b + giro(Y + b - 1 - y, c.sotto)) * w + x];
    }
    return f;
  }
  const M = { da, rgb, esa, daEsa, chiaro, lontano, grana, scacchi, colori, inFila, tratto, macchia, gradini, LUCI, spargi, illumina, MISCELE, regola, adatta, riduci, ritaglia, specchia, scala, incolla, sparisci };
  if (typeof module !== 'undefined') module.exports = M; else root.Ferri = M;
})(typeof self !== 'undefined' ? self : this);
