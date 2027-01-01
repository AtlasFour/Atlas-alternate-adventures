// Il mondo a caselle da 32 pixel. I pezzi stanno in mondo.png, fondali.png e citta.png (autori e licenze in CREDITI.md):
// qui si decide solo dove vanno. Rive e bordi dei sentieri si raccordano da soli, un quarto di casella alla volta.
(function (root) {
  'use strict';
  const T = 32, Q = 16;
  // nome: [x, y, larghezza, altezza] dentro mondo.png
  const PEZZI = {ceppo:[84,2,18,16],torre0:[0,610,78,172],torre1:[80,610,78,172],pinog:[160,610,85,104],muroalto:[247,610,64,96],murot:[313,610,96,96],alb0g:[411,610,94,93],alb1g:[0,784,94,93],fontana:[96,784,64,82],locanda:[162,784,94,80],lampione:[258,784,18,80],fucina:[278,784,82,74],erbe:[362,784,74,72],casag:[438,784,64,64],casah:[0,879,60,64],cassa:[62,879,32,64],roc0:[96,879,40,57],cip0:[138,879,29,57],pino0:[169,879,44,54],nudo:[215,879,40,54],can0:[257,879,25,53],can1:[284,879,27,53],felce:[313,879,55,51],alb0:[370,879,46,46],pino1:[418,879,38,46],aut0:[458,879,46,46],roc1:[0,945,37,46],alb1:[39,945,44,44],casa1:[85,945,42,43],casa2:[129,945,40,43],casa0:[171,945,40,42],forte:[213,945,36,42],campana:[251,945,36,42],banco0:[289,945,48,42],banco1:[339,945,48,42],erba0:[389,945,22,41],barile:[413,945,28,37],roc2:[443,945,39,35],ces0:[0,993,32,32],assi:[34,993,32,32],ringh:[68,993,7,32],pav0:[77,993,32,32],pav1:[111,993,32,32],pav2:[145,993,32,32],falo:[179,993,128,32],staccio:[309,993,96,32],ces1:[407,993,32,31],muro:[441,993,64,30],col0:[0,1027,36,27],sas0:[38,1027,31,26],fio0:[71,1027,16,21],fio1:[89,1027,16,21],fio2:[107,1027,16,21],fio3:[125,1027,16,21],fio4:[143,1027,16,21],fio5:[161,1027,16,21],incudine:[179,1027,30,20],giu0:[211,1027,13,18],sas1:[226,1027,29,16],nin0:[257,1027,26,16],giu1:[285,1027,12,16],nin1:[299,1027,17,13]};
  const SFONDI = { torre: 0, bosco: 1, villaggio: 2, monte: 3, sala: 4, bruma: 5, locanda: 6 }, LS = 176, HS = 340;
  const TINTE = { erba: '#3a4a46', terra: '#6b4c54', acqua: '#24305a', sasso: '#4a4060', muro: '#2a2240' };
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const foto = src => { const i = new Image(); i.pronta = new Promise(ok => { i.onload = i.onerror = ok; }); i.src = src; return i; };
  const mondo = foto('mondo.png'), fondali = foto('fondali.png'), citta = foto('citta.png'), ok = i => i.complete && i.naturalWidth > 0;
  const pronto = Promise.all([mondo.pronta, fondali.pronta, citta.pronta]);
  const caso = (x, y, n) => { let h = (x + 7) * 374761393 + (y + 3) * 668265263; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) % n; };

  function pezzo(g, nome, x, y, gira, k) {
    const p = PEZZI[nome]; if (!p || !ok(mondo)) return;
    if (!gira) return g.drawImage(mondo, p[0], p[1], p[2], p[3], x, y, p[2] * (k || 1), p[3] * (k || 1));
    g.save(); g.translate(x + p[2], y); g.scale(-1, 1); g.drawImage(mondo, p[0], p[1], p[2], p[3], 0, 0, p[2], p[3]); g.restore();
  }
  const piedi = (g, nome, cx, base, gira) => pezzo(g, nome, Math.round(cx - PEZZI[nome][2] / 2), base - PEZZI[nome][3], gira);

  // Che cosa c'è sotto i piedi in una casella. I segni che stanno sopra (forte, campana) prendono il terreno dei vicini.
  function suolo(righe, x, y) {
    const c = (righe[y] || '')[x]; if (c === undefined) return null;
    if (c === '~' || c === '=') return 'acqua'; if (c === ':') return 'terra'; if (c === '_' || c === '#') return 'sasso';
    if (c === 'F' || c === 'C' || c === 'x') { const v = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => (righe[y + b] || '')[x + a]); if (v.some(k => k === '_' || k === '#')) return 'sasso'; }
    return 'erba';
  }
  // Acqua chiusa tra pavimenti e muri.
  function vasca(righe, x, y) { const visti = new Set(), coda = [[x, y]]; let sasso = 0, altro = 0; while (coda.length) { const [a, b] = coda.pop(), k = a + ',' + b; if (visti.has(k)) continue; visti.add(k); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const s = suolo(righe, a + i, b + j); if (s === 'acqua') coda.push([a + i, b + j]); else if (s === 'sasso') sasso++; else altro++; } } return sasso > altro; }
  // Un quarto di casella scelto guardando i tre vicini da quella parte. (bx, by) è il blocco 3×3, (ix, iy) quello 2×2 degli angoli interni.
  function quarto(g, px, py, qx, qy, o, v, d, bx, by, ix, iy) {
    let cx, cy;
    if (!o && !v) { if (!d) return; cx = ix + 1 - qx; cy = iy + 1 - qy; } else { cx = bx + (o ? qx * 2 : 1); cy = by + (v ? qy * 2 : 1); }
    g.drawImage(mondo, cx * T + qx * Q, cy * T + qy * Q, Q, Q, px + qx * Q, py + qy * Q, Q, Q);
  }
  const cella = (g, cx, cy, x, y) => g.drawImage(mondo, cx * T, cy * T, T, T, x, y, T, T);

  function pavimenta(g, righe, x, y, passo) {
    const m = suolo(righe, x, y), px = x * T, py = y * T, n = caso(x, y, 97), qui = (righe[y] || '')[x];
    g.fillStyle = TINTE[m]; g.fillRect(px, py, T, T); if (!ok(mondo)) { if (qui === '#') { g.fillStyle = TINTE.muro; g.fillRect(px, py, T, T); } return; }
    const vic = (dx, dy) => suolo(righe, x + dx, y + dy) || m;
    if (m === 'terra' || m === 'erba') cella(g, 3 + n % 3, 3 + (n >> 2) % 2, px, py);
    if (m === 'erba') {
      let intero = true; const terra = (dx, dy) => vic(dx, dy) === 'terra';
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) if (terra(a, b)) intero = false;
      if (intero) cella(g, n % 5 ? 4 : 3 + n % 3, n % 5 ? 1 : 1 + n % 2, px, py);
      else { cella(g, 1, 1, px, py); g.fillStyle = '#000'; for (const qx of [0, 1]) for (const qy of [0, 1]) { const sx = qx * 2 - 1, sy = qy * 2 - 1, o = terra(sx, 0), v = terra(0, sy), d = terra(sx, sy); if (o || v || d) { g.drawImage(mondo, 4 * T + qx * Q, 3 * T + qy * Q, Q, Q, px + qx * Q, py + qy * Q, Q, Q); quarto(g, px, py, qx, qy, o, v, d, 0, 0, 0, 6); } } }
      if (qui === 'w') palude(g, px, py, n); if (arso(righe, x, y)) cenere(g, righe, x, y, px, py, n);
    }
    if (m === 'acqua') {
      const f = passo ? 3 : 0; cella(g, 12 + x % 2, 16 + y % 2, px, py); g.fillStyle = '#6a86a8'; for (let i = 0; i < 2; i++) { const k = caso(x * 3 + i, y * 5 + i, 500), l = 4 + k % 5; g.fillRect(px + 3 + k % 18 + (passo ? 2 : 0), py + 6 + (k >> 3) % 20, l, 1); g.fillRect(px + 5 + k % 18 - (passo ? 1 : 0), py + 7 + (k >> 3) % 20, l - 2, 1); }
      if (vasca(righe, x, y)) { // acqua dentro un edificio: bordo di pietra, niente erba
        const v = (a, b) => suolo(righe, x + a, y + b) !== 'acqua'; g.fillStyle = 'rgba(16,14,40,.45)'; g.fillRect(px, py, T, T);
        for (const [si, a, b, w, h] of [[v(0, -1), 0, 0, T, 7], [v(0, 1), 0, T - 4, T, 4], [v(-1, 0), 0, 0, 4, T], [v(1, 0), T - 4, 0, 4, T]]) if (si) { g.fillStyle = '#5c4c68'; g.fillRect(px + a, py + b, w, h); }
        if (v(0, -1)) { g.fillStyle = '#3c3046'; g.fillRect(px + (v(-1, 0) ? 4 : 0), py + 7, T - (v(-1, 0) ? 4 : 0) - (v(1, 0) ? 4 : 0), 5); } return;
      }
      const riva = (dx, dy) => { const k = vic(dx, dy); return k !== 'acqua' && k; };
      for (const qx of [0, 1]) for (const qy of [0, 1]) { const sx = qx * 2 - 1, sy = qy * 2 - 1, o = riva(sx, 0), v = riva(0, sy), d = riva(sx, sy), t = (o || v || d) === 'terra' ? 6 : 0; quarto(g, px, py, qx, qy, o, v, d, t + f, 10, t + f, 13); }
      if (qui === '~' && n % 11 === 0 && !riva(0, 1) && !riva(1, 0) && !riva(-1, 0)) pezzo(g, 'nin' + n % 2, px + 4, py + 9);
      if (qui === '=') ponte(g, righe, x, y, px, py);
    }
    if (m === 'sasso') {
      pezzo(g, 'pav0', px, py); if (n % 5 === 0) { g.fillStyle = 'rgba(255,240,214,.07)'; g.fillRect(px, py, T, T); } if (qui === '#') return muro(g, righe, x, y, px, py);
      g.fillStyle = 'rgba(28,20,44,.38)'; if ((righe[y - 1] || '')[x] === '#') g.fillRect(px, py, T, 7); if ((righe[y] || '')[x - 1] === '#') g.fillRect(px, py, 5, T);
      g.fillStyle = '#1c1530'; if (vic(0, 1) !== 'sasso') { g.fillRect(px, py + T - 5, T, 5); g.fillStyle = '#7d6a80'; g.fillRect(px, py + T - 6, T, 1); }
    }
  }
  // Anche ceppi, case e campane in mezzo al bruciato hanno la cenere sotto.
  const arso = (righe, x, y) => { const c = (a, b) => (righe[y + b] || '')[x + a]; return c(0, 0) === 'b' || 'kcC'.includes(c(0, 0)) && [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => c(a, b) === 'b').length > 1; };
  function cenere(g, righe, x, y, px, py, n) { // erba bruciata: bordi irregolari verso il verde, qualche brace ancora accesa
    const b = (a, c) => { const k = (righe[y + c] || '')[x + a]; return k === undefined || arso(righe, x + a, y + c); }, su = b(0, -1), giu = b(0, 1), sx = b(-1, 0), dx = b(1, 0);
    for (let j = 0; j < T; j += 2) for (let i = 0; i < T; i += 2) {
      const r = caso(px + i, py + j, 9), o = Math.min(sx ? 99 : i, dx ? 99 : T - 2 - i, su ? 99 : j, giu ? 99 : T - 2 - j); if (o < 2 + r) continue;
      g.fillStyle = r < 2 ? '#3c2f40' : r < 7 ? '#2a2032' : '#1d1626'; g.fillRect(px + i, py + j, 2, 2);
    }
    for (let i = 0; i < 3; i++) { const k = caso(x * 5 + i, y * 7 + i, 800), a = px + 5 + k % 20, c = py + 6 + (k >> 4) % 18; g.fillStyle = '#6a5c70'; g.fillRect(a, c, 4, 1); g.fillRect(a + 1, c - 1, 2, 1); }
    if (n % 4 === 0) { g.fillStyle = '#c4432b'; g.fillRect(px + 9 + n % 12, py + 12 + n % 9, 2, 2); g.fillStyle = '#ffb04a'; g.fillRect(px + 9 + n % 12, py + 12 + n % 9, 1, 1); }
  }
  function palude(g, px, py, n) {
    const macchia = (cx, cy, a, b) => { for (const [col, k] of [['#1c2436', 2], ['#2c3f58', 0], ['#44607a', -3]]) { g.fillStyle = col; for (let y = -b - k; y <= b + k; y++) { const w = (a + k) * Math.sqrt(1 - (y / (b + k + .5)) ** 2) | 0; g.fillRect(px + cx - w, py + cy + y, w * 2, 1); } } };
    macchia(12 + n % 5, 12, 9, 5); macchia(17 - n % 4, 22, 11, 6); pezzo(g, 'giu' + n % 2, px + 1 + n % 6, py - 1); pezzo(g, 'giu' + (n + 1) % 2, px + 19, py + 11); if (n % 2) pezzo(g, 'nin1', px + 7, py + 16);
  }
  function ponte(g, righe, x, y, px, py) {
    const acqua = (a, b) => { const c = (righe[y + b] || '')[x + a]; return c === '~' || c === '='; }, solo = (a, b) => (righe[y + b] || '')[x + a] === '=';
    const lungo = !(acqua(0, -1) && acqua(0, 1) && !acqua(-1, 0)) && !(solo(-1, 0) && solo(1, 0)); // il fiume scorre di traverso: si passa dall'alto in basso
    g.save(); if (!lungo) { g.translate(px + T, py); g.rotate(Math.PI / 2); px = py = 0; }
    pezzo(g, 'assi', px, py); if (!solo(...(lungo ? [-1, 0] : [0, 1]))) pezzo(g, 'ringh', px, py); if (!solo(...(lungo ? [1, 0] : [0, -1]))) pezzo(g, 'ringh', px + 25, py); g.restore();
  }
  function muro(g, righe, x, y, px, py) {
    const m = (a, b) => { const c = (righe[y + b] || '')[x + a]; return c === '#' || c === undefined; }, sotto = m(0, 1), p = PEZZI.muroalto, f = sotto ? T : 11;
    g.fillStyle = '#2e2544'; g.fillRect(px, py, T, f); g.fillStyle = '#3b3054'; for (let i = 0; i < 5; i++) { const k = caso(x * 7 + i, y * 5 + i, 700); g.fillRect(px + k % 26, py + (k >> 3) % Math.max(1, f - 3), 6, 2); }
    if (!sotto) { g.drawImage(mondo, p[0] + (x % 2) * T, p[1] + 14, T, 21, px, py + 11, T, 21); g.fillStyle = 'rgba(30,18,44,.35)'; g.fillRect(px, py + 27, T, 5); g.fillStyle = '#9a7c8a'; g.fillRect(px, py + 9, T, 2); }
    g.fillStyle = '#120d20'; if (!m(0, -1)) g.fillRect(px, py, T, 2); if (!m(-1, 0)) g.fillRect(px, py, 2, T); if (!m(1, 0)) g.fillRect(px + T - 2, py, 2, T);
  }

  // Le cose alte (alberi, case, rocce) stanno a parte: chi ci passa dietro resta coperto. base = riga dei piedi, in caselle.
  function oggetti(righe) {
    const conta = c => righe.join('').split(c).length - 1, bruma = conta('w') >= 9, monte = conta('M') >= 6, paese = conta('c') >= 6, fuori = [];
    const alberi = conta('b') >= 9 || bruma ? ['nudo', 'pino1', 'nudo', 'pino0'] : monte ? ['pino0', 'pino1', 'alb1', 'pino0'] : paese ? ['alb0', 'alb1', 'aut0', 'alb0'] : ['alb0', 'alb1', 'alb0', 'pino1'];
    const agg = (nome, x, y, dx, dy, vivo) => { const p = PEZZI[nome]; fuori.push({ nome, x: x * T + 16 + (dx || 0) - Math.floor(p[2] / 2), y: y * T + 31 + (dy || 0) - p[3], w: p[2], h: p[3], base: y + .4, gira: nome[0] !== 'c' && nome !== 'forte' && caso(x, y, 2) === 1, vivo }); };
    righe.forEach((r, y) => [...r].forEach((c, x) => {
      const n = caso(x, y, 97);
      if (c === 't') agg(alberi[n % 4], x, y, 0, 0, true);
      else if (c === 'x') agg('cassa', x, y, 0, -4);
      else if (c === 'k') agg('ceppo', x, y, n % 5 - 2, -5);
      else if (c === 'M') agg('roc' + n % 3, x, y, 0, 0); else if (c === 'h') { agg('col0', x, y, 0, -1); if (n % 2) agg('sas1', x, y, 9, 0); }
      else if (c === 'c') agg('casa' + n % 3, x, y); else if (c === 'F') agg('forte', x, y); else if (c === 'C') {
        const alta = i => r[i] === 'C' && (righe[y - 1] || '')[i] === '#'; // due campane contro il muro sono una campana sola, enorme
        if (alta(x) && alta(x + 1)) fuori.push({ nome: 'campana', x: x * T - 4, y: (y + 1) * T - 84, w: 72, h: 84, base: y + .4, k: 2 }); else if (!(alta(x) && alta(x - 1))) agg('campana', x, y, 0, -1);
      }
      else if (c === '.' && suolo(righe, x, y) === 'erba') { if (n % 7 === 0) agg('fio' + (bruma ? 3 : n % 6), x, y, n % 13 - 6, -4 - n % 8); else if (n % 19 === 1) agg('erba0', x, y, n % 9 - 4, -3); else if (n % 23 === 2) agg('ces1', x, y, -5, -6); }
    }));
    return fuori;
  }
  const ombra = (g, o) => { g.fillStyle = 'rgba(8,4,20,.42)'; const w = Math.min(o.w, 34) * .9 | 0, cx = o.x + o.w / 2; if (o.h < 24) return; for (let i = -3; i <= 3; i++) { const k = Math.sqrt(1 - (i / 4) ** 2) * w / 2 | 0; g.fillRect(cx - k + 3 | 0, o.y + o.h - 3 + i, k * 2, 1); } };
  // La mappa intera. senza = true lascia fuori le cose alte, che la battaglia disegna insieme alle persone.
  function mappa(righe, passo, senza) {
    const w = Math.max(...righe.map(r => r.length)), c = tela(w * T, righe.length * T), g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    righe.forEach((r, y) => [...r].forEach((k, x) => pavimenta(g, righe, x, y, passo)));
    const cose = oggetti(righe); cose.forEach(o => ombra(g, o)); if (!senza) cose.forEach(o => pezzo(g, o.nome, o.x, o.y, o.gira, o.k)); return c;
  }
  const mem = {};
  function casella(ch, x, y) { // una casella da sola, per la tavolozza dell'editor
    const k = ch + caso(x || 0, y || 0, 9); if (mem[k]) return mem[k]; const c = tela(T, T), m = mappa([ch.repeat(3), ch.repeat(3), ch.repeat(3)].map((r, i) => i === 1 || '~_:'.includes(ch) ? r : '...'), 0);
    c.getContext('2d').drawImage(m, -T, -T); return ok(mondo) ? mem[k] = c : c;
  }
  const PIENO = { torre: ['#5b3357', '#2a1a30'], bosco: ['#2a1738', '#150d22'], villaggio: ['#a85660', '#2a1c3a'], monte: ['#b85c62', '#1f1228'], sala: ['#1d1a30', '#221d38'], bruma: ['#55466a', '#1b152c'], locanda: ['#4a2c3c', '#33202c'] };
  // Gli sfondi rifatti dal giocatore (sfondi.js) prendono il posto di quelli del gioco. «citta» e «citta2» sono Aldervane prima e dopo i lavori.
  const miei = {}, LC = 480, HC = 672, PALCO = { torre: 168, bosco: 176, villaggio: 146, monte: 160, sala: 118, bruma: 176 }; // PALCO: da che altezza si taglia lo sfondo negli scontri
  const cambia = (nome, c) => { if (c) miei[nome] = c; else delete miei[nome]; };
  // Un pezzo della piazza; falso se il disegno non c'è.
  function piazza(g, dopo, x, y, w, h) { const m = miei[dopo ? 'citta2' : 'citta']; if (m) g.drawImage(m, x, y, w, h, x, y, w, h); else if (ok(citta)) g.drawImage(citta, x + (dopo ? LC : 0), y, w, h, x, y, w, h); else return false; return true; }
  function originale(nome) { const m = miei[nome]; delete miei[nome]; let c; if (nome.startsWith('citta')) { c = tela(LC, HC); piazza(c.getContext('2d'), nome === 'citta2', 0, 0, LC, HC); } else c = sfondo(nome); if (m) miei[nome] = m; return c; }
  function sfondo(nome) {
    const n = SFONDI[nome] === undefined ? 'torre' : nome, c = tela(LS, HS), g = c.getContext('2d'); if (miei[n]) { g.drawImage(miei[n], 0, 0); return c; }
    if (ok(fondali)) g.drawImage(fondali, SFONDI[n] * LS, 0, LS, HS, 0, 0, LS, HS); else PIENO[n].forEach((k, i) => { g.fillStyle = k; g.fillRect(0, i * 250, LS, 250); });
    return c;
  }

  // Luce della mappa: una velatura moltiplicata, con aloni caldi dove ci sono case, campane e forti.
  const LUCI = { giorno: 'Giorno', tramonto: 'Tramonto', notte: 'Notte', bruma: 'Bruma', interno: 'Interno' }, VELO = { tramonto: '#ffe2cc', notte: '#c0c0f0', bruma: '#ccd4e2', interno: '#dccfe6' };
  function luce(righe, quale) {
    const v = VELO[quale]; if (!v) return null; const w = righe[0].length, c = tela(w * 16, righe.length * 16), g = c.getContext('2d'); g.fillStyle = v; g.fillRect(0, 0, c.width, c.height); if (quale === 'bruma') return c;
    righe.forEach((r, y) => [...r].forEach((k, x) => { if (!'cCF'.includes(k)) return; const a = g.createRadialGradient(x * 16 + 8, y * 16 + 8, 1, x * 16 + 8, y * 16 + 8, 34); a.addColorStop(0, 'rgba(255,226,170,.85)'); a.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = a; g.fillRect(x * 16 - 28, y * 16 - 28, 72, 72); })); return c;
  }
  // Quale panorama sta dietro a uno scontro.
  const dietro = (righe, x, y) => { const c = (righe[y] || '')[x]; return suolo(righe, x, y) === 'sasso' ? 'sala' : c === 'M' || c === 'h' ? 'monte' : c === 'c' || c === 'F' || c === 'C' ? 'villaggio' : c === 'w' ? 'bruma' : c === 't' ? 'bosco' : null; };

  // Icone 14×14 con contorno automatico. Colori: s S acciaio, w W legno, g G oro, r R rosso, b B blu, v V verde, p P carta.
  const TINTA = { s: '#eef3f0', S: '#9fb0b8', w: '#b9793f', W: '#7a4a28', g: '#ffd76a', G: '#c78a2c', r: '#ff7a50', R: '#c4432b', b: '#8fd0ff', B: '#3f7fd0', v: '#8df0b4', V: '#2f9a63', p: '#fff6dc', P: '#d8c49a' };
  const SEGNI = {
    spada: '............ss|...........ssS|..........ssS.|.........ssS..|........ssS...|.......ssS....|......ssS.....|.gg..ssS......|..ggssS.......|...ggS........|..wwgg........|.ww..gg.......|ww....g.......|w.............',
    ascia: '....sss.......|..sssSSww.....|.sssSSSwwss...|.ssSSSSwwSSs..|.ssSSSSwwSSs..|.sssSSSwwss...|..sssSSww.....|....ssSww.....|.......ww.....|.......ww.....|.......wW.....|.......wW.....|.......wW.....|.......WW.....',
    lancia: '............ss|..........ssss|........sssss.|.......ssssS..|.......sssSS..|.......ssSS...|......wwS.....|.....ww.......|....ww........|...ww.........|..ww..........|.ww...........|ww............|w.............',
    arco: '....www.......|..wwP.ww......|.....P..ww....|......P..ww...|.......P..w...|........P.ww..|ssg......P.w..|sswwwwwwwwwwsS|ssg......P.w..|........P.ww..|.......P..w...|......P..ww...|.....P..ww....|..wwwwww......',
    magia: '......r.......|.....rr.......|.....rrr..r...|..r..rrrr.r...|..rr.rrrrrr...|..rrrrggrrr...|.rrrrggggrrr..|.rrrggggggrr..|.rrggppggrrr..|.rrggppppgrr..|.Rrggppppgrr..|..Rrgppppgr...|...Rrgppgr....|....RRrrR.....',
    cura: '......gg......|.....gppg.....|.....gggG.....|....ggggGG....|...gpgggGGG...|...gpgggGGG...|...gpgggGGG...|...gpgggGGG...|..ggpggggGGG..|.gggggggggGGG.|.GGGGGGGGGGGG.|......gG......|.....gggG.....|......GG......',
    artigli: '..s...s....s..|..ss..ss...ss.|..ss..ss...ss.|..sss.sss..ss.|...ss..ss..ss.|...ss..ss..ss.|...sS..sS..sS.|...sS..sS.ss..|..ssS.ssS.sS..|..sS..sS..sS..|..sS..sS.sS...|.sS..sS..s....|.s...s........|..............',
    attesa: '.gggggggggggg.|..GppppppppG..|..GppppppppG..|...GrrrrrrG...|....GrrrrG....|.....GrrG.....|......gg......|.....GrpG.....|....GpprpG....|...GppprppG...|..GppprrrppG..|..GprrrrrrpG..|..GrrrrrrrrG..|.gggggggggggg.',
    indietro: '..............|....pp........|...ppp........|..ppp.........|.pppppppppp...|pppppppppppp..|.pppppppppppp.|..ppp......pp.|...ppp.....ppp|....pp.....ppp|...........pp.|......pppppp..|......ppppp...|..............',
    pozione: '.....wwww.....|.....WwwW.....|......pp......|......pp......|.....p..p.....|....p....p....|...prrrrrrp...|..prrrrrrrrp..|..prprrrrrrp..|..prprrrrrRp..|..prrrrrrrRp..|..prrrrrrRRp..|...pRRRRRRp...|....pppppp....',
    parla: '..............|..pppppppppp..|.pppppppppppp.|.pppppppppppp.|.ppBBppBBppBB.|.ppBBppBBppBB.|.pppppppppppp.|.pppppppppppp.|..pppppppppp..|....ppp.......|....pp........|...pp.........|...p..........|..............',
    piede: '..............|..ww....WW....|..www...WW....|..wwww..WW....|..wwwwwwWW....|..wwwwwwWW....|..wwwwwwWW....|..wwwwwwWWW...|..wwwwwwwWWW..|..wwwwwwwwwWWW|..gggggggggggg|..WWWWWWWWWWWW|..............|..............',
    scudo: '..............|.BBBBBBBBBBBB.|.BbbbbbBBBBBB.|.BbbbggGGBBBB.|.BbbbggGGBBBB.|.BbggggGGGGBB.|.BbggggGGGGBB.|.BbbbggGGBBBB.|..BbbggGGBBB..|..BbbggGGBBB..|...BbbbBBBB...|....BbbBBB....|.....BbBB.....|......BB......',
  };
  const fatte = {};
  function icona(nome) {
    const c = tela(16, 16), g = c.getContext('2d'); if (!SEGNI[nome]) return c;
    if (!fatte[nome]) { const m = fatte[nome] = tela(16, 16), h = m.getContext('2d'), punti = []; SEGNI[nome].split('|').forEach((r, y) => [...r].forEach((k, x) => { if (TINTA[k]) punti.push([x + 1, y + 1, TINTA[k]]); })); h.fillStyle = '#20131a'; for (const [x, y] of punti) { h.fillRect(x - 1, y, 3, 1); h.fillRect(x, y - 1, 1, 3); } for (const [x, y, k] of punti) { h.fillStyle = k; h.fillRect(x, y, 1, 1); } }
    g.drawImage(fatte[nome], 0, 0); c.className = 'icona'; c.setAttribute('aria-hidden', 'true'); return c;
  }

  // Il segno di una classe: scudo, lama, tiro o incanto. Il fondo dice quale, il bordo da che parte sta. Disegnato in grande: resta netto a ogni misura.
  const FONDO = { scudo: '#b9781a', lama: '#1f7566', tiro: '#34589c', incanto: '#7a3a94' }, fatti = {};
  function segno(nome, lato) {
    const k = nome + (lato || ''); if (fatti[k]) return fatti[k];
    const c = fatti[k] = tela(72, 72), g = c.getContext('2d'), r = (col, i, t) => { g.fillStyle = col; g.beginPath(); if (g.roundRect) g.roundRect(i, i, 72 - 2 * i, 72 - 2 * i, t); else g.rect(i, i, 72 - 2 * i, 72 - 2 * i); g.fill(); };
    r('#2a1a12', 0, 17); r(lato === 'loro' ? '#ff6a4c' : lato === 'noi' ? '#8fd0ff' : '#f0dcae', 4, 14); r(FONDO[nome], 10, 9); g.translate(6, 6); g.scale(2.5, 2.5); g.fillStyle = '#fff4dc'; g.fill(new Path2D(Arte.PIENI[nome])); return c;
  }
  // Copia da mettere nella pagina.
  function bollo(nome, lato, testo) { const c = tela(72, 72); c.getContext('2d').drawImage(segno(nome, lato), 0, 0); c.className = 'bollo'; if (testo) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', testo); } else c.setAttribute('aria-hidden', 'true'); return c; }

  root.Disegni = { T, icona, segno, bollo, SEGNI, LUCI, luce, dietro, pronto, PEZZI, pezzo, piedi, casella, mappa, oggetti, suolo, sfondo, piazza, cambia, originale, PALCO, SFONDI, LC, HC, fogli: { mondo, fondali, citta }, LS, HS, tela, atlante: mondo };
})(typeof self !== 'undefined' ? self : this);
