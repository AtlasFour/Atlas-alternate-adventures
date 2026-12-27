// Disegni fatti dal codice: il logo del titolo, la campana, le cornici di carta e i ritratti di chi parla.
// Niente file esterni: tutto nasce da piccole griglie di punti, così funziona anche aprendo index.html dal disco.
(function (root) {
  'use strict';
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const griglia = (w, h) => Array.from({ length: h }, () => new Uint8Array(w));

  // ---- Lettere: maiuscole da iscrizione, aste grosse e grazie corte. Ogni lettera è una prova «questo punto è pieno?».
  // Misure in parti dell'altezza; T asta grossa, t asta sottile.
  const LETTERE = {
    L: { w: .6, f: (x, y, W, T, t) => (x >= .06 && x < .06 + T) || (y > 1 - t * 1.25 && x >= .06 && x < W - .02) || (x > W - .02 - t * .8 && x < W - .02 && y > 1 - t * 2.6) || (y < t * .7 && x < .06 + T + .07) },
    A: { w: .82, f: (x, y, W, T, t) => { const c = W / 2, a = (W / 2 - .03) * y, sx = c - a - t * .55, dx = c + a + t * .55; // gambe che si aprono dall'alto
      return (x >= sx && x < sx + t * 1.25 && y > .0) || (x <= dx && x > dx - T * 1.05) || (y > .58 && y < .58 + t && x > sx && x < dx) || (y < t * .9 && Math.abs(x - c) < T * .62) || (y > 1 - t * .7 && (Math.abs(x - sx - t * .6) < t * 1.5 || Math.abs(x - dx + T * .5) < T * .95)); } },
    N: { w: .8, f: (x, y, W, T, t) => { const a = .05, b = W - .05, d = a + (b - a - T * 1.05) * y; return (x >= a && x < a + t * 1.3) || (x <= b && x > b - t * 1.3) || (x >= d && x < d + T * 1.05) || (y < t * .7 && x < a + t * 1.3 + .06) || (y > 1 - t * .7 && x < a + t * 1.3 + .08) || (y < t * .7 && x > b - t * 1.3 - .08); } },
    O: { w: .86, f: (x, y, W, T, t) => { const u = (x - W / 2) / (W / 2 - .02), v = (y - .5) / .52, i = (x - W / 2) / (W / 2 - .02 - T), j = (y - .5) / (.52 - t * 1.1); return u * u + v * v <= 1 && i * i + j * j > 1; } },
    C: { w: .8, f: (x, y, W, T, t) => { const k = W * 1.1, u = (x - k / 2) / (k / 2 - .02), v = (y - .5) / .52, i = (x - k / 2) / (k / 2 - .02 - T), j = (y - .5) / (.52 - t * 1.1); const anello = u * u + v * v <= 1 && i * i + j * j > 1;
      return (anello && !(x > W * .6 && y > .3 && y < .7) && x < W - .02) || (x > W - .02 - t * 1.1 && x < W - .02 && ((y > .1 && y < .34) || (y > .68 && y < .9))); } },
    M: { w: 1.06, f: (x, y, W, T, t) => { const a = .05, b = W - .05, c = W / 2, yy = Math.min(y, .8) / .8, s = a + t * .4 + (c - T * .5 - a - t * .4) * yy, d = b - t * .4 - (b - t * .4 - c - T * .5) * yy; return (x >= a && x < a + t * 1.3) || (x <= b && x > b - T) || (y <= .8 && x >= s && x < s + T) || (y <= .8 && x <= d && x > d - t * 1.3) || (y > .7 && y <= .8 && Math.abs(x - c) < T * .5) || (y > 1 - t * .7 && (x < a + t * 1.3 + .07 || x > b - T - .07)) || (y < t * .7 && x < a + .04); } },
    D: { w: .84, f: (x, y, W, T, t) => { const a = .06, rx = W * .52, cx = W - .02 - rx, u = (x - cx) / rx, v = (y - .5) / .5, i = (x - cx) / (rx - T), j = (y - .5) / (.5 - t * 1.1); return (x >= a && x < a + T) || (x >= a && x <= cx && (y < t * 1.1 || y > 1 - t * 1.1)) || (x > cx && u * u + v * v <= 1 && i * i + j * j > 1) || ((y < t * .7 || y > 1 - t * .7) && x < a); } },
    E: { w: .64, f: (x, y, W, T, t) => (x >= .06 && x < .06 + T) || ((y < t * 1.2 || y > 1 - t * 1.2) && x >= .06 && x < W - .02) || (Math.abs(y - .48) < t * .6 && x >= .06 && x < W * .78) || (x > W - .02 - t * .8 && x < W - .02 && (y < t * 2.5 || y > 1 - t * 2.5)) || ((y < t * .7 || y > 1 - t * .7) && x < .06) },
    R: { w: .8, f: (x, y, W, T, t) => { const a = .06, h = .54, cx = W - .08 - h / 2, u = (x - cx) / (h / 2), v = (y - h / 2) / (h / 2), i = (x - cx) / (h / 2 - T * .95), j = (y - h / 2) / (h / 2 - t * 1.1), q = Math.max(0, (y - h + t)) / (1 - h + t), g = a + T + .04 + (W - .02 - T - a - T - .04) * q; return (x >= a && x < a + T) || (x >= a && x <= cx && (y < t * 1.1 || (y > h - t * 1.1 && y < h))) || (x > cx && u * u + v * v <= 1 && i * i + j * j > 1) || (y >= h - t && x >= g && x < g + T) || (y > 1 - t * .7 && x < a + T + .07) || (y < t * .7 && x < a); } },
    V: { w: .82, f: (x, y, W, T, t) => { const c = W / 2, a = (W / 2 - .03) * (1 - y) * .92, sx = c - a - T * .6, dx = c + a + t * .7; return (x >= sx && x < sx + T * 1.05) || (x <= dx && x > dx - t * 1.3) || (y < t * .7 && (Math.abs(x - sx - T * .5) < T * .95 || Math.abs(x - dx + t * .6) < t * 1.5)); } },
    H: { w: .82, f: (x, y, W, T, t) => (x >= .06 && x < .06 + T) || (x <= W - .06 && x > W - .06 - T) || (Math.abs(y - .48) < t * .6 && x > .06 && x < W - .06) || ((y < t * .7 || y > 1 - t * .7) && (x < .06 + T + .06 || x > W - .12 - T)) },
    I: { w: .4, f: (x, y, W, T, t) => (Math.abs(x - W / 2) < T / 2) || ((y < t * .7 || y > 1 - t * .7) && Math.abs(x - W / 2) < T / 2 + .08) },
    P: { w: .7, f: (x, y, W, T, t) => { const a = .06, h = .56, cx = W - .02 - h / 2, u = (x - cx) / (h / 2), v = (y - h / 2) / (h / 2), i = (x - cx) / (h / 2 - T * .95), j = (y - h / 2) / (h / 2 - t * 1.1); return (x >= a && x < a + T) || (x >= a && x <= cx && (y < t * 1.1 || (y > h - t * 1.1 && y < h))) || (x > cx && u * u + v * v <= 1 && i * i + j * j > 1) || (y > 1 - t * .7 && x < a + T + .08) || (y < t * .7 && x < a); } },
  };
  // Una lettera alta H punti: ogni punto si prova in nove posti, e resta pieno se lo sono almeno cinque.
  function lettera(ch, H, grosso) {
    const L = LETTERE[ch], T = grosso / H, t = Math.max(1.6, grosso * .5) / H, w = Math.round(L.w * H), m = griglia(w, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { let n = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (L.f((x + (a + .5) / 3) / H, (y + (b + .5) / 3) / H, w / H, T, t)) n++; m[y][x] = n >= 5 ? 1 : 0; }
    return m;
  }
  function parola(testo, H, grosso, stacco) {
    const pezzi = [...testo].map(ch => ch === ' ' ? griglia(Math.round(H * .42), H) : lettera(ch, H, grosso)), w = pezzi.reduce((a, p) => a + p[0].length + stacco, -stacco), m = griglia(w, H); let x0 = 0;
    for (const p of pezzi) { for (let y = 0; y < H; y++) for (let x = 0; x < p[0].length; x++) if (p[y][x]) m[y][x0 + x] = 1; x0 += p[0].length + stacco; }
    return m;
  }

  // ---- Metallo: faccia a fasce con una riga d'orizzonte, filo chiaro in alto, spessore sotto, contorno scuro.
  const BRONZO = { alto: ['#fff6cf', '#ffe08a', '#f6c356', '#e39f3a'], basso: ['#b9642a', '#d98a35', '#f0b04a', '#c9772f'], luce: '#fffbe6', ombra: '#7a3c1c', fianco: ['#6b2f1b', '#4a1f18'], bordo: '#1d0f1c' };
  const FERRO = { alto: ['#fffbea', '#fff1cf', '#f6e2b4', '#e6cb96'], basso: ['#b48c5c', '#cfab76', '#ead29f', '#cfab76'], luce: '#ffffff', ombra: '#6e5238', fianco: ['#4c3a33', '#33252a'], bordo: '#1d0f1c' };
  function metallo(g, m, x0, y0, tinta, fondo) {
    const H = m.length, W = m[0].length, c = (x, y) => y >= 0 && y < H && x >= 0 && x < W && m[y][x], P = (x, y, k) => { g.fillStyle = k; g.fillRect(x0 + x, y0 + y, 1, 1); };
    // contorno e ombra: ogni punto pieno, o sceso di «fondo», allarga una macchia scura
    g.fillStyle = 'rgba(20,10,30,.45)'; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) g.fillRect(x0 + x - 1, y0 + y + fondo + 1, 3, 3);
    g.fillStyle = tinta.bordo; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) g.fillRect(x0 + x - 1, y0 + y - 1, 3, 3 + fondo);
    for (let k = fondo; k >= 1; k--) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) P(x, y + k, tinta.fianco[k > fondo / 2 ? 1 : 0]);
    const oriz = Math.round(H * .54);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) {
      const su = y < oriz, f = su ? tinta.alto : tinta.basso, q = su ? y / oriz : (y - oriz) / (H - oriz); let k = f[Math.min(3, Math.floor(q * 4 + (H < 20 ? 0 : (x + y) % 2 ? .18 : -.18)))] || f[0];
      if (!c(x, y - 1)) k = tinta.luce; else if (!c(x, y + 1) || (H >= 20 && !c(x + 1, y))) k = tinta.ombra; else if (!c(x - 1, y) && su) k = tinta.alto[0];
      P(x, y, k);
    }
  }

  // Scritta piccola: tinta piena con contorno scuro e un filo d'ombra sotto. Il metallo, a questa misura, la impasta.
  function piatto(g, m, x0, y0, chiaro, scuro) {
    const H = m.length, W = m[0].length;
    g.fillStyle = 'rgba(20,10,30,.45)'; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) g.fillRect(x0 + x - 1, y0 + y + 1, 3, 3);
    g.fillStyle = '#1d0f1c'; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) g.fillRect(x0 + x - 1, y0 + y - 1, 3, 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x]) { g.fillStyle = y >= H - 3 ? scuro : chiaro; g.fillRect(x0 + x, y0 + y, 1, 1); }
  }

  // ---- La campana: il profilo è una curva, l'ombra gira come su un vaso. «piega» la fa pendere di qualche punto.
  const CAMP = { w: 47, h: 58 };
  function campana(g, cx, y0, piega, cifra) {
    const P = (x, y, k) => { g.fillStyle = k; g.fillRect(Math.round(x), Math.round(y), 1, 1); }, alt = 35, top = y0 + 9;
    const mezza = v => v < .12 ? 7 + 5 * Math.sqrt(v / .12) : v < .7 ? 12 + 3 * ((v - .12) / .58) : 15 + 8.5 * Math.pow((v - .7) / .3, 1.6); // spalla, fianco, labbro
    const sposta = y => Math.round(piega * (y - y0) / CAMP.h * 1.0);
    const toni = ['#fff3c0', '#ffd772', '#eeb04a', '#d08a34', '#a9642a', '#7c4322', '#572c1c'];
    // batacchio: pende in ritardo, dall'altra parte
    const bx = cx + Math.round(piega * 1.6); g.fillStyle = '#1d0f1c'; g.fillRect(bx - 3, top + alt - 2, 7, 9); g.fillStyle = '#6b3a20'; g.fillRect(bx - 2, top + alt - 1, 5, 7); g.fillStyle = '#c9843a'; g.fillRect(bx - 2, top + alt, 2, 4); g.fillStyle = '#f2c060'; g.fillRect(bx - 1, top + alt + 1, 1, 2);
    for (let y = -1; y <= alt; y++) {
      const v = Math.max(0, Math.min(1, y / (alt - 1))), r = Math.round(mezza(v)), dx = sposta(top + y);
      for (let x = -r - 1; x <= r + 1; x++) {
        const bordo = y < 0 || y >= alt || Math.abs(x) > r; let k = '#1d0f1c';
        if (!bordo) { const u = (x + r) / (2 * r); let i = u < .1 ? 3 : u < .2 ? 1 : u < .3 ? 0 : u < .46 ? 1 : u < .64 ? 2 : u < .8 ? 3 : u < .92 ? 4 : 5;
          if ((x + y) % 2 && (u > .44 && u < .5 || u > .62 && u < .68 || u > .78 && u < .84)) i++;
          if (v > .93) i = Math.max(0, i - 1); if (y === Math.round(alt * .2) || y === Math.round(alt * .2) + 2 || y === Math.round(alt * .8)) i = Math.min(6, i + 2); if (y === Math.round(alt * .8) + 1) i = Math.max(0, i - 1);
          if (y === alt - 1) i = Math.min(6, i + 2); k = toni[i]; }
        P(cx + x + dx, top + y, k);
      }
    }
    // la cifra incisa: IX, la nona
    if (cifra) { const yy = top + Math.round(alt * .42), dx = sposta(yy + 4), k = '#572c1c', l = '#ffe9a0'; const riga = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(cx + dx + x, yy + y, w, h); };
      riga(-6, 0, 2, 9, k); riga(-7, 0, 4, 1, k); riga(-7, 8, 4, 1, k); for (let i = 0; i < 9; i++) { riga(-1 + Math.round(i * .75), i, 2, 1, k); riga(5 - Math.round(i * .75), i, 2, 1, k); } riga(-2, 0, 3, 1, k); riga(4, 0, 4, 1, k); riga(-2, 8, 3, 1, k); riga(4, 8, 4, 1, k);
      riga(-4, 1, 1, 7, l); }
    // maniglie e ceppo di legno con le staffe di ferro
    g.fillStyle = '#1d0f1c'; g.fillRect(cx - 5, y0 + 4, 10, 6); g.fillStyle = '#a9642a'; g.fillRect(cx - 4, y0 + 5, 8, 4); g.fillStyle = '#572c1c'; g.fillRect(cx - 2, y0 + 6, 4, 3); g.fillStyle = '#eeb04a'; g.fillRect(cx - 4, y0 + 5, 2, 1);
    g.fillStyle = '#1d0f1c'; g.fillRect(cx - 19, y0 - 1, 38, 8); g.fillStyle = '#6a3d22'; g.fillRect(cx - 18, y0, 36, 6); g.fillStyle = '#8f5a30'; g.fillRect(cx - 18, y0, 36, 2); g.fillStyle = '#4a2817'; g.fillRect(cx - 18, y0 + 5, 36, 1);
    for (const x of [-13, 10]) { g.fillStyle = '#2a2030'; g.fillRect(cx + x, y0 - 1, 4, 8); g.fillStyle = '#8d8a96'; g.fillRect(cx + x + 1, y0, 1, 6); }
  }

  // ---- Il logo. Torna un nodo con due tele: la campana dietro, che oscilla a scatti, e le scritte davanti.
  // In alto la campana, poi «LE CRONACHE DI» piccolo, «ALDERVANE» grande di bronzo, e il sottotitolo sul nastro rosso.
  function logo() {
    const su = parola('LE CRONACHE DI', 11, 2, 2), giu = parola('ALDERVANE', 23, 5, 1), sotto = parola('LA NONA CAMPANA', 11, 2, 1), W = Math.max(giu[0].length, sotto[0].length + 24) + 8, ys = 48, yg = ys + 11 + 5, yn = yg + 23 + 10, Hh = yn + 11 + 8;
    const dietro = tela(W, Hh), davanti = tela(W, Hh), g = davanti.getContext('2d'), cx = W >> 1;
    piatto(g, su, (W - su[0].length) >> 1, ys, '#fff6dc', '#e9cf9c');
    // nastro rosso sotto la parola grande, con le code a punta
    const nw = sotto[0].length + 24, nx = (W - nw) >> 1, ny = yn - 4, nh = 20, mz = ny + 10; g.fillStyle = '#1d0f1c'; g.fillRect(nx, ny, nw, nh); g.fillStyle = '#7f2416'; g.fillRect(nx + 1, ny + 1, nw - 2, nh - 2); g.fillStyle = '#b83a25'; g.fillRect(nx + 1, ny + 1, nw - 2, nh - 5); g.fillStyle = '#d9583c'; g.fillRect(nx + 1, ny + 1, nw - 2, 1); g.fillStyle = '#e6b655'; g.fillRect(nx + 3, ny + 2, nw - 6, 1); g.fillRect(nx + 3, ny + nh - 5, nw - 6, 1);
    for (let i = 0; i < 7; i++) for (const y of [mz - i - 1, mz + i]) { g.clearRect(nx, y, 7 - i, 1); g.clearRect(nx + nw - 7 + i, y, 7 - i, 1); g.fillStyle = '#1d0f1c'; g.fillRect(nx + 7 - i, y, 1, 1); g.fillRect(nx + nw - 8 + i, y, 1, 1); }
    piatto(g, sotto, (W - sotto[0].length) >> 1, yn, '#fff6dc', '#f0d9a8');
    metallo(g, giu, (W - giu[0].length) >> 1, yg, BRONZO, 4);
    const disegna = p => { const h = dietro.getContext('2d'); h.clearRect(0, 0, W, Hh); campana(h, cx, 1, p, true); }; disegna(0);
    dietro.className = 'logo-campana'; davanti.className = 'logo-scritta';
    // il riflesso passa solo sulle lettere di bronzo: la loro sagoma fa da maschera
    const sagoma = tela(W, Hh), q = sagoma.getContext('2d'), gx = (W - giu[0].length) >> 1; q.fillStyle = '#fff'; giu.forEach((r, y) => r.forEach((v, x) => { if (v) q.fillRect(gx + x, yg + y, 1, 1); }));
    const lampo = document.createElement('i'); lampo.className = 'logo-lampo'; const u = `url(${sagoma.toDataURL()})`; lampo.style.webkitMaskImage = u; lampo.style.maskImage = u;
    const nodo = document.createElement('div'); nodo.className = 'logo'; nodo.style.setProperty('--lw', W); nodo.style.setProperty('--lh', Hh); nodo.append(dietro, davanti, lampo); nodo.setAttribute('aria-hidden', 'true');
    nodo.oscilla = disegna; nodo.largo = W; nodo.alto = Hh;
    return nodo;
  }

  // ---- Bruma: una striscia di nebbia a puntini che si ripete senza giunta, da far scorrere piano.
  function nebbia(seme) {
    const W = 192, H = 30, c = tela(W, H), g = c.getContext('2d'), k = 2 * Math.PI / W, s = seme || 0;
    // strisce orizzontali: ogni riga accende i tratti dove l'onda è alta, più fitte verso il centro
    for (let y = 0; y < H; y++) { const cuore = 1 - Math.abs(y - H / 2) / (H / 2), soglia = 1.25 - cuore * 1.5;
      for (let x = 0; x < W; x++) { const v = Math.sin(x * k * 2 + s + y * .21) + Math.sin(x * k * 5 + s * 2 - y * .37) * .6 + Math.sin(x * k * 11 + y * 1.7 + s * 3) * .35;
        if (v > soglia) { g.fillStyle = v > soglia + .7 ? 'rgba(255,236,224,.3)' : 'rgba(226,190,206,.17)'; g.fillRect(x, y, 1, 1); } } }
    c.className = 'nebbia'; c.setAttribute('aria-hidden', 'true'); return c;
  }

  // ---- Cornici e carta: piccole immagini che il foglio di stile stira lungo i bordi.
  // Angoli smussati, filo scuro, legno, filo d'oro. Il centro resta vuoto: lo riempie lo sfondo dell'elemento.
  function cornice(legno, legno2, oro) {
    const n = 15, c = tela(n, n), g = c.getContext('2d'), anello = (i, k) => { g.fillStyle = k; g.fillRect(i, i, n - 2 * i, n - 2 * i); };
    anello(0, '#1d0f1c'); anello(1, legno2); anello(2, legno); anello(3, oro); anello(4, '#1d0f1c'); g.clearRect(5, 5, n - 10, n - 10);
    // smusso: via il punto d'angolo, e una borchia d'oro in ogni canto
    for (const [x, y] of [[0, 0], [n - 1, 0], [0, n - 1], [n - 1, n - 1]]) g.clearRect(x, y, 1, 1);
    for (const [x, y] of [[1, 1], [n - 4, 1], [1, n - 4], [n - 4, n - 4]]) { g.fillStyle = '#1d0f1c'; g.fillRect(x, y, 3, 3); g.fillStyle = oro; g.fillRect(x + (x > 2 ? 0 : 1), y + (y > 2 ? 0 : 1), 2, 2); g.fillStyle = '#fff3c0'; g.fillRect(x + 1, y + 1, 1, 1); }
    return c.toDataURL();
  }
  // Grana della carta: pochi puntini più scuri e più chiari, sempre gli stessi.
  function grana() {
    const n = 48, c = tela(n, n), g = c.getContext('2d'); const caso = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < 130; i++) { const x = Math.floor(caso(i) * n), y = Math.floor(caso(i + 500) * n), q = Math.floor(caso(i + 900) * 5); g.fillStyle = q < 3 ? 'rgba(120,84,40,.1)' : 'rgba(255,255,255,.3)'; g.fillRect(x, y, q === 0 ? 2 : 1, 1); }
    return c.toDataURL();
  }
  // Fregio: due righe con un rombo al centro, per i titoli.
  function fregio(tinta) {
    const c = tela(61, 7), g = c.getContext('2d'); g.fillStyle = tinta || '#e6b655'; g.fillRect(0, 3, 24, 1); g.fillRect(37, 3, 24, 1); g.fillRect(0, 2, 1, 3); g.fillRect(60, 2, 1, 3); for (let i = 0; i < 4; i++) { g.fillRect(30 - i, i, 2 * i + 1, 1); g.fillRect(30 - i, 6 - i, 2 * i + 1, 1); } g.fillRect(25, 3, 2, 1); g.fillRect(34, 3, 2, 1); g.clearRect(30, 3, 1, 1);
    c.className = 'fregio'; c.setAttribute('aria-hidden', 'true'); return c;
  }
  function veste() {
    const r = document.documentElement.style;
    r.setProperty('--cornice', `url(${cornice('#4a2d1c', '#7a4c2a', '#e6b655')})`); r.setProperty('--cornice-notte', `url(${cornice('#18323b', '#2f5360', '#e6b655')})`); r.setProperty('--grana', `url(${grana()})`);
  }
  if (typeof document !== 'undefined') try { veste(); } catch (e) { /* senza cornici si gioca lo stesso */ }

  // Campanella piccola, per i pulsanti e gli elenchi.
  const CAMPANELLA = ['....nn....', '...nkkn...', '..nkllkn..', '..nlgggn..', '.nlggggdn.', '.nlggggdn.', '.nlggggdn.', 'nllggggddn', 'nkkkkkkkkn', '.nnnkknnn.', '....nn....'];
  const TINTE = { n: '#1d0f1c', k: '#a9642a', l: '#fff3c0', g: '#eeb04a', d: '#7c4322' };
  function sonaglio(spenta) {
    const c = tela(10, 11), g = c.getContext('2d'); CAMPANELLA.forEach((r, y) => [...r].forEach((k, x) => { if (TINTE[k]) { g.fillStyle = spenta && k !== 'n' ? { k: '#6f6a66', l: '#b9b3a8', g: '#938d84', d: '#5a5552' }[k] : TINTE[k]; g.fillRect(x, y, 1, 1); } }));
    c.className = 'sonaglio'; c.setAttribute('aria-hidden', 'true'); return c;
  }

  root.Arte = { logo, nebbia, sonaglio, fregio, campana, parola, metallo, lettera, BRONZO, FERRO, tela };
})(window);
