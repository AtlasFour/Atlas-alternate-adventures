// Disegni a pixel fatti dal codice: caselle 16×16, fondali delle scene, segni sulla mappa.
(function (root) {
  'use strict';
  const T = 16, cache = {};
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const rnd = s => () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  const ERBA = ['#7fa653', '#769c4d', '#8bb15d'];

  function erba(p, r) { p(ERBA[0], 0, 0, 16, 16); for (let i = 0; i < 7; i++) p(ERBA[1 + (i % 2)], r() * 15 | 0, r() * 15 | 0, 2, 1); }
  const PENNELLO = {
    '.': (p, r) => { erba(p, r); if (r() > .82) { const x = 3 + r() * 9 | 0, y = 3 + r() * 9 | 0; p('#f2e6b8', x, y, 1, 1); p('#d9694a', x + 2, y + 1, 1, 1); } },
    ':': (p, r) => { p('#cbb083', 0, 0, 16, 16); for (let i = 0; i < 9; i++) p(i % 2 ? '#bb9f72' : '#d9c198', r() * 14 | 0, r() * 15 | 0, 2, 1); },
    't': (p, r) => { erba(p, r); const alb = (x, y) => { p('#4a3626', x + 3, y + 8, 2, 3); p('#1f4a3d', x, y + 3, 8, 5); p('#1f4a3d', x + 1, y + 1, 6, 8); p('#2f6b4c', x + 1, y + 2, 6, 4); p('#4b8a55', x + 2, y + 2, 3, 2); }; alb(7, 0); alb(0, 4); },
    'h': (p, r) => { erba(p, r); for (let y = 0; y < 9; y++) { const w = 4 + y * 1.3 | 0; p(y < 2 ? '#a9c26c' : '#8d9a52', 8 - w / 2 - 1 | 0, 4 + y, w + 1, 1); p('#66793f', 8 + w / 2 - 2 | 0, 4 + y, 3, 1); } p('#5a6b3a', 1, 13, 14, 1); },
    'w': (p, r) => { p('#6a7f55', 0, 0, 16, 16); for (let i = 0; i < 5; i++) { const x = r() * 11 | 0, y = r() * 14 | 0; p('#4c6b62', x, y, 5, 2); p('#87a79a', x + 1, y, 2, 1); } p('#39503f', 4, 2, 1, 4); p('#39503f', 12, 8, 1, 4); },
    '~': (p, r) => { p('#3a8a94', 0, 0, 16, 16); for (let i = 0; i < 5; i++) { const x = r() * 11 | 0, y = r() * 15 | 0; p(i % 2 ? '#5fb0b0' : '#2f7580', x, y, 4, 1); } },
    '=': p => { p('#2f7580', 0, 0, 16, 16); p('#9a6b41', 1, 0, 14, 16); for (let y = 0; y < 16; y += 4) p('#6f492c', 1, y + 3, 14, 1); p('#57381f', 0, 0, 2, 16); p('#57381f', 14, 0, 2, 16); },
    '_': (p, r) => { p('#a8a08c', 0, 0, 16, 16); p('#8d8674', 0, 7, 16, 1); p('#8d8674', 0, 15, 16, 1); p('#8d8674', 7, 0, 1, 8); p('#8d8674', 3, 8, 1, 8); p('#8d8674', 11, 8, 1, 8); if (r() > .7) p('#bab29d', 9, 2, 4, 3); },
    '#': p => { p('#33505a', 0, 0, 16, 16); p('#5d7f86', 0, 0, 16, 9); p('#7b9ba0', 0, 0, 16, 2); p('#24414b', 0, 9, 16, 1); p('#24414b', 5, 10, 1, 3); p('#24414b', 12, 10, 1, 3); p('#24414b', 0, 12, 16, 1); p('#24414b', 8, 13, 1, 3); },
    'M': (p, r) => { p('#5f7a4b', 0, 0, 16, 16); for (let y = 0; y < 14; y++) { const w = 1 + y; p('#77898a', 8 - w / 2 | 0, 1 + y, Math.ceil(w / 2), 1); p('#4c6167', 8, 1 + y, Math.ceil(w / 2), 1); } p('#eef0e6', 7, 1, 2, 3); p('#eef0e6', 6, 3, 2, 2); },
    'c': (p, r) => { erba(p, r); p('#e2d2ac', 2, 7, 12, 7); p('#b8a37a', 11, 7, 3, 7); p('#7a2f27', 1, 3, 14, 1); p('#b7452f', 1, 4, 14, 4); p('#d4653f', 2, 4, 9, 1); p('#4a2f1f', 6, 10, 3, 4); p('#f4c25a', 10, 9, 2, 2); },
    'F': (p, r) => { erba(p, r); p('#24414b', 1, 3, 14, 11); p('#8ba4a3', 2, 4, 12, 9); p('#c2cfc6', 2, 4, 12, 2); for (let x = 1; x < 15; x += 4) p('#8ba4a3', x, 1, 2, 3); p('#33505a', 5, 8, 6, 5); p('#c4432b', 7, 0, 1, 4); p('#c4432b', 8, 0, 4, 2); },
    'C': p => { PENNELLO._(p, () => 0); p('#5a4326', 2, 2, 12, 2); p('#5a4326', 2, 2, 2, 13); p('#5a4326', 12, 2, 2, 13); p('#7d5a22', 5, 10, 6, 2); p('#c9983c', 6, 5, 4, 5); p('#efcf7a', 6, 5, 1, 5); p('#7d5a22', 7, 12, 2, 1); },
  };
  function casella(ch, x, y) {
    const v = (x * 7 + y * 13) % 5, k = ch + v;
    if (!cache[k]) { const c = cache[k] = tela(T, T), g = c.getContext('2d'); (PENNELLO[ch] || PENNELLO.M)((col, a, b, w, h) => { g.fillStyle = col; g.fillRect(a, b, w, h); }, rnd(v * 977 + ch.charCodeAt(0) * 31 + 5)); }
    return cache[k];
  }
  function mappa(righe) { // tutta la mappa a 16 px per casella, con le rive e l'ombra dei muri
    const h = righe.length, w = righe[0].length, c = tela(w * T, h * T), g = c.getContext('2d');
    const a = (x, y) => (righe[y] || '')[x];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ch = a(x, y); g.drawImage(casella(ch, x, y), x * T, y * T);
      if (ch === '~') { const su = a(x, y - 1); if (su && su !== '~' && su !== '=') { g.fillStyle = '#a99467'; g.fillRect(x * T, y * T, T, 2); g.fillStyle = '#8cd0c8'; g.fillRect(x * T, y * T + 2, T, 1); } }
      if (ch !== '#' && a(x, y - 1) === '#') { g.fillStyle = 'rgba(16,36,44,.35)'; g.fillRect(x * T, y * T, T, 4); }
    }
    return c;
  }

  // Fondali per la storia (112×150, ingranditi). Nomi usabili in "sfondo:".
  const SFONDI = {
    torre: { cielo: ['#f0b48a', '#e58f78', '#b96a77', '#6e5273', '#3d4766'], terra: '#24414b', cosa: 'torre' },
    bosco: { cielo: ['#cfe3c0', '#a9d0b4', '#7fb8a8', '#549a95', '#3a7a80'], terra: '#1f4a3d', cosa: 'alberi' },
    villaggio: { cielo: ['#f6d9a0', '#f0b981', '#dc8c6c', '#a7657a', '#5e4f78'], terra: '#40603c', cosa: 'case' },
    monte: { cielo: ['#f4ead0', '#d5dfd2', '#a5c9cb', '#73a9b6', '#4b859c'], terra: '#4f6b4b', cosa: 'monti' },
    sala: { cielo: ['#4f7077', '#456670', '#3a5a65', '#2f4d59', '#24414b'], terra: '#8d8674', cosa: 'colonne' },
    bruma: { cielo: ['#dfe9e2', '#b9d2cd', '#8db5b5', '#5f9099', '#3b6a77'], terra: '#37535a', cosa: 'bruma' },
  };
  function sfondo(nome) {
    const s = SFONDI[nome] || SFONDI.torre, W = 112, H = 150, k = 'bg' + (SFONDI[nome] ? nome : 'torre');
    if (cache[k]) return cache[k];
    const c = cache[k] = tela(W, H), g = c.getContext('2d'), r = rnd(nome ? nome.length * 91 : 7);
    const p = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x | 0, y | 0, Math.ceil(w), Math.ceil(h)); };
    const n = s.cielo.length, f = 104;
    for (let i = 0; i < n; i++) { const y0 = f - (i + 1) * f / n; p(s.cielo[i], 0, y0, W, f / n + 1); if (i < n - 1) for (let x = 0; x < W; x += 2) p(s.cielo[i], x, y0 - 1 - (x % 4 ? 0 : 1), 1, 2); }
    if (s.cosa === 'colonne') {
      for (let y = 0; y < f; y += 8) for (let x = (y / 8 % 2) * 8; x < W; x += 16) p('rgba(15,35,43,.25)', x, y, 15, 1);
      p('#f3cf83', 46, 18, 20, 44); p('#f9e6ad', 49, 14, 14, 48); p('#24414b', 55, 14, 2, 48); p('#24414b', 46, 36, 20, 2);
      for (const x of [8, 90]) { p('#8ba4a3', x, 0, 14, f); p('#c2cfc6', x + 1, 0, 3, f); p('#5d7f86', x + 11, 0, 3, f); p('#c2cfc6', x - 2, f - 6, 18, 6); p('#a83224', x + (x < 50 ? 18 : -14), 8, 10, 40); p('#d2563a', x + (x < 50 ? 18 : -14), 8, 3, 40); }
    } else {
      p('#fbf0cd', 78, 24, 10, 14); p('#fbf0cd', 76, 26, 14, 10);
      const colle = (base, amp, col, f1) => { for (let x = 0; x < W; x++) { const y = base - (Math.sin(x / f1) + Math.sin(x / (f1 * .43) + 2) * .5) * amp; p(col, x, y, 1, H - y); } };
      const mischia = (a) => `rgba(36,65,75,${a})`;
      if (s.cosa === 'monti') for (const [mx, my, l] of [[24, 34, 60], [70, 48, 46], [104, 30, 64]]) for (let y = 0; y < l; y++) { p('#7c98a2', mx - y * .6, my + y, y * .6 + 1, 1); p('#567682', mx, my + y, y * .6, 1); if (y < 10) p('#f4f1e2', mx - y * .5, my + y, y * .8 + 1, 1); }
      colle(88, 5, mischia(.35), 14); colle(97, 4, mischia(.55), 9);
      if (s.cosa === 'torre') { const tx = 26; p('#24414b', tx, 62, 20, 42); p('#33505a', tx + 2, 64, 8, 40); p('#24414b', tx - 3, 58, 26, 5); for (let y = 0; y < 14; y++) p('#7a2f27', tx + 10 - y, 44 + y, y * 2, 1); p('#f0b981', tx + 6, 66, 8, 10); p('#c9983c', tx + 8, 68, 4, 5); p('#7d5a22', tx + 7, 73, 6, 1); p('#f3cf83', tx + 8, 86, 3, 5); }
      if (s.cosa === 'alberi') for (let i = 0; i < 13; i++) { const x = i * 9 + r() * 5 - 4, h = 34 + r() * 34; for (let y = 0; y < h; y++) { const w = 2 + (y % 11) * .75 + y * .12; p(i % 2 ? '#1f4a3d' : '#2f6b4c', x + 6 - w / 2, 108 - h + y, w, 1); } }
      if (s.cosa === 'case') for (const [x, y, w] of [[6, 78, 26], [38, 84, 20], [84, 76, 24]]) { p('#e2d2ac', x, y, w, 26); p('#b8a37a', x + w - 5, y, 5, 26); for (let k = 0; k < 9; k++) p(k % 3 ? '#b7452f' : '#8d3527', x - 3 + k, y - k, w + 6 - k * 2, 1); p('#f4c25a', x + 5, y + 7, 5, 5); p('#4a2f1f', x + w - 12, y + 13, 5, 13); }
      if (s.cosa === 'bruma') for (let i = 0; i < 9; i++) p('rgba(240,247,240,.28)', r() * 60 - 20, 40 + i * 7, 60 + r() * 40, 3 + r() * 4);
    }
    p(s.terra, 0, f, W, H - f); for (let i = 0; i < 40; i++) p(i % 2 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.14)', r() * W, f + 1 + r() * (H - f), 5, 1);
    return c;
  }
  root.Disegni = { T, casella, mappa, sfondo, SFONDI, tela };
})(window);
