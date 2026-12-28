// MOTORE DEI RITRATTI — un solo canone, parti disegnate, niente foto. Funzioni pure: stessa ricetta, stessi pixel.
// Motore.genera(ricetta, { posa: 0..3, chiusi, espr }) -> { n: 64, dati: RGBA, viso: [x, y, 40, 45], orfani }
// Motore.tela(ricetta, { ..., gira }) -> canvas · Motore.pose(ricetta, gira) -> 4 canvas (la quarta a occhi chiusi) · Motore.controlla(ricetta) -> pixel isolati non voluti (deve dare 0)
//
// PARAMETRI DI UNA RICETTA (dati semplici: stringhe, numeri, liste. I valori tra parentesi sono quelli di partenza)
//   specie    'umano' | 'elfo' | 'nano' | 'bimbo' | 'bruma' | 'teschio'
//   eta       0 giovane · 1 maturo · 2 anziano (0)
//   largo .9–1.15 (1) · mascella 0–1 (.5) · mento -1–2 (0) · scavo 0–1 (0) · alto ±px (0) · spalle, collo: px di mezza larghezza
//   china     gradi, da -8 a 8 (0): più = testa china in avanti, meno = mento in su       sporge  px (0): testa avanti o indietro rispetto al busto
//   occhi     'normali' | 'grandi' | 'stretti' | 'duri' | 'stanchi' | 'ridenti'      palpebre 'mezze'      sguardo -1 verso chi guarda · 0 · 1 verso l'altro
//   ciglia    'dritte' | 'severe' | 'tristi' | 'alte' | 'folte' | 'arco', oppure una coppia [vicino, lontano]      cigliaFolte true
//   naso      'piccolo' | 'dritto' | 'lungo' | 'grosso' | 'adunco'
//   bocca     'neutra' | 'ferma' | 'sorriso' | 'mezza' | 'broncio' | 'piena' | 'riso' | 'piccola'
//   segni     lista di 'cicatrice' | 'lentiggini' | 'rughe' | 'occhiaie' | 'benda' | 'pittura'
//   capelli   { taglio: 'spazzola' | 'ciuffo' | 'lunghi' | 'tirati' | 'arruffati' | 'calvo' | 'criniera' | 'cresta' | 'caschetto' | 'ricci' | 'nessuno', coda: 'bassa' | 'alta' | 'treccia' | 'crocchia', vol: 0–2 }
//   barba     'nessuna' | 'ombra' | 'pizzo' | 'piena' | 'lunga' | 'fluente'     baffi: true
//   veste     'tunica' | 'veste' | 'cuoio' | 'piastre' | 'nudo'     spallacci: 'tondi' | 'punte'     tracolla: true
//   mantello  'nessuno' | 'spalle' | 'collo alto' | 'pelliccia' | 'scialle'     fermaglio: 'campana' | 'tondo' | 'catena'
//   capo      'niente' | 'corona' | 'occhialoni' | 'fascia' | 'elmo' | 'elmo chiuso' | 'elmo cornuto' | 'cappello' | 'paglia' | 'berretto' | 'velo' | 'cappuccio' | 'cuffia'
//             per bruma e teschio: 'cappuccio tondo' | 'cappuccio a punta' | 'cappuccio a campana' | 'cappello a punta' | 'ombra'
//   oggetto   'ascia' | 'faretra' | 'bastone' | 'lancia' | 'arco' | 'falce' | 'bicchiere' | 'mazza' | 'spada'
//   sciame    'quieto' | 'furia' | 'antico'      seme: numero (dispone le luci)
//   colori    { pelle, capelli, iride, labbra, veste, cuoio, metallo, orlo, mantello, fodera, lume }   esadecimali: le rampe le fa il motore
const Motore = (() => {
  const LATO = 64, INCHIOSTRO = '#170c1e', VIOLA = '#2c1438', CALDA = '#ffd9a0', LAMPO = '#fff2d0', CREPUSCOLO = '#6a4058', CONTROLUCE = '#f0708a';
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = c => '#' + c.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, q) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * q)); };
  // ---------- rampe: 6 toni per materiale. 0 contorno · 1 ombra fonda · 2 ombra · 3 base · 4 luce · 5 lampo ----------
  function rampa(base, tipo) {
    const b = tipo === 'lume' ? base : mix(base, CREPUSCOLO, tipo === 'pelle' ? .08 : .16);
    if (tipo === 'pelle') return [mix(b, INCHIOSTRO, .78), mix(b, '#431a3a', .58), mix(b, '#6e2a4a', .30), b, mix(b, CALDA, .34), mix(b, LAMPO, .62)];
    if (tipo === 'metallo') return [mix(b, INCHIOSTRO, .82), mix(b, VIOLA, .70), mix(b, VIOLA, .40), b, mix(b, LAMPO, .45), mix(b, '#ffffff', .82)];
    if (tipo === 'lume') return [mix(b, INCHIOSTRO, .8), mix(b, VIOLA, .78), mix(b, VIOLA, .55), b, mix(b, '#ffffff', .5), '#ffffff'];
    if (tipo === 'vuoto') return [INCHIOSTRO, mix(b, INCHIOSTRO, .5), b, b, mix(b, VIOLA, .5), mix(b, CREPUSCOLO, .5)];
    if (tipo === 'crine') return [mix(b, INCHIOSTRO, .80), mix(b, VIOLA, .68), mix(b, VIOLA, .38), b, mix(b, CALDA, .36), mix(b, LAMPO, .62)];
    return [mix(b, INCHIOSTRO, .80), mix(b, VIOLA, .66), mix(b, VIOLA, .36), b, mix(b, CALDA, .28), mix(b, LAMPO, .54)];
  }
  // ---------- curve ----------
  function curva(p, aperta) { // Catmull-Rom. Un punto [x, y, 1] è uno spigolo.
    const o = [], n = p.length, T = 5;
    for (let i = 0; i < (aperta ? n - 1 : n); i++) {
      const at = j => aperta ? p[Math.max(0, Math.min(n - 1, j))] : p[(j + n) % n], p1 = at(i), p2 = at(i + 1), p0 = p1[2] ? p1 : at(i - 1), p3 = p2[2] ? p2 : at(i + 2);
      for (let k = 0; k < T; k++) { const t = k / T, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t3))); }
    }
    if (aperta) o.push(p[n - 1].slice(0, 2)); return o;
  }
  const interp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * (y - t[i - 1][0]) / (t[i][0] - t[i - 1][0]); return t[t.length - 1][1]; };
  // ---------- la tela: materiale e tono per pixel ----------
  function Tela(mat, N, S) {
    const m = new Uint8Array(N * N), t = new Uint8Array(N * N), fisso = new Uint8Array(N * N), nomi = Object.keys(mat), id = k => nomi.indexOf(k) + 1;
    const dentro = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
    function maschera(pts) { // poligono pari-dispari, campionato al centro del pixel
      const a = new Uint8Array(N * N);
      for (let y = 0; y < N; y++) { const yc = y + .5, xs = []; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [x1, y1] = pts[i], [x2, y2] = pts[j]; if ((y1 <= yc) !== (y2 <= yc)) xs.push(x1 + (yc - y1) * (x2 - x1) / (y2 - y1)); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.max(0, Math.ceil(xs[k] - .5)); x <= Math.min(N - 1, Math.floor(xs[k + 1] - .5)); x++) a[y * N + x] = 1; }
      return a;
    }
    // Una forma: riempie, poi la regola della luce: «b» px di luce sul bordo in alto a destra, «a» px d'ombra sul bordo in basso a sinistra (il primo terzo è ombra fonda).
    // «getta»: 1 o 2 px d'ombra portata su quello che sta sotto.
    function forma(pts, k, o) {
      o = Object.assign({ a: 3, b: 2, base: 3, getta: 1, liscia: 1, fondo: 1 }, o); const a = maschera(o.liscia ? curva(pts) : pts), i0 = id(k), M = (x, y) => dentro(x, y) && a[y * N + x], A = Math.round(o.a * S), Bv = Math.round(o.b * S);
      if (o.getta) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!a[y * N + x] && m[y * N + x] && (M(x + 1, y - 1) || M(x, y - 1) || (o.getta > 1 && (M(x + 1, y) || M(x + 2, y - 2) || M(x, y - 2)))) && !fisso[y * N + x]) t[y * N + x] = Math.max(1, t[y * N + x] - 1);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (a[y * N + x]) {
        let om = 0, lu = 0; for (let q = 1; q <= A; q++) if (!M(x - q, y + q)) { om = o.fondo && A > 2 && q <= A / 3 ? 2 : 1; break; } for (let q = 1; q <= Bv; q++) if (!M(x + q, y - q)) lu = 1;
        m[y * N + x] = i0; fisso[y * N + x] = 0; t[y * N + x] = Math.max(1, Math.min(5, o.base + (lu && !om ? 1 : 0) - om));
      }
      return a;
    }
    function zona(su, fn, tono, nuovo, ferma) { const s = [].concat(su).map(id); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; if (s.includes(m[i]) && !fisso[i] && fn(x, y)) { const v = typeof tono === 'function' ? tono(t[i]) : tono; if (v) t[i] = v; if (nuovo) m[i] = id(nuovo); if (ferma) fisso[i] = ferma; } } }
    function punto(x, y, k, tono, f) { x = Math.round(x); y = Math.round(y); if (!dentro(x, y)) return; const i = y * N + x; if (k) m[i] = id(k); else if (!m[i]) return; t[i] = tono; if (f) fisso[i] = 1; }
    function linea(pts, k, tono, su, f) { // 1 px; con «su» ritocca soltanto i pixel di quei materiali (ciocche, pieghe)
      const s = su ? [].concat(su).map(id) : null;
      for (let i = 0; i + 1 < pts.length; i++) { let [x0, y0] = pts[i].map(Math.floor), [x1, y1] = pts[i + 1].map(Math.floor); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (; ;) { if (dentro(x0, y0) && (!s || s.includes(m[y0 * N + x0])) && !fisso[y0 * N + x0]) { const j = y0 * N + x0; if (k) m[j] = id(k); t[j] = typeof tono === 'function' ? tono(t[j]) : tono; if (f) fisso[j] = 1; } if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
    }
    // Fascia di luce: spessa 2 px al centro (col lampo in mezzo), 1 in punta. Macchie, non fili.
    function fascia(pts, tono, su) { const s = [].concat(su).map(id), n = pts.length; pts.forEach(([x, y], i) => { for (let d = 0; d < (i > n * .2 && i < n * .8 ? 2 : 1); d++) { const X = Math.floor(x), Y = Math.floor(y) + d; if (dentro(X, Y) && s.includes(m[Y * N + X]) && !fisso[Y * N + X]) t[Y * N + X] = tono + (d === 0 && i > n * .42 && i < n * .58 && tono < 5 ? 1 : 0); } }); }
    const mat_ = (x, y) => dentro(x, y) ? nomi[m[y * N + x] - 1] : undefined, tono_ = (x, y) => t[y * N + x];
    // Un pixel è isolato se nessuno degli 8 vicini ha il suo stesso materiale e tono. Quelli messi apposta (lineamenti, luci) sono «fissi» e non contano.
    const isolato = (x, y, M, T) => { const i = y * N + x; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && dentro(x + a, y + b) && M[(y + b) * N + x + a] === M[i] && T[(y + b) * N + x + a] === T[i]) return 0; return 1; };
    function orfani(dove) { let n = 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (m[y * N + x] && !(fisso[y * N + x] & 3 && fisso[y * N + x] !== 3) && isolato(x, y, m, t)) { n++; if (dove) dove.push([x, y, nomi[m[y * N + x] - 1], t[y * N + x]]); } return n; }
    function pulisci() { // chi è isolato prende materiale e tono più comuni intorno; si ripete finché non ne resta nessuno
      for (let giro = 0; giro < 8 && orfani(); giro++) { const m0 = m.slice(), t0 = t.slice(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; if (!m0[i] || (fisso[i] && fisso[i] !== 3) || !isolato(x, y, m0, t0)) continue; const c = {}; let top = null; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { const X = x + a, Y = y + b; if (!dentro(X, Y)) continue; const j = Y * N + X, k = m0[j] * 8 + t0[j]; if (m0[j] && !fisso[j] && !isolato(X, Y, m0, t0)) { c[k] = (c[k] || 0) + (m0[j] === m0[i] ? 1.5 : 1); if (!top || c[k] > c[top]) top = k; } } if (top) { m[i] = top >> 3; t[i] = top & 7; } else { let j = -1; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (dentro(x + a, y + b) && m0[(y + b) * N + x + a] === m0[i]) j = (y + b) * N + x + a; if (j >= 0) t[i] = t0[j]; else m[i] = 0; } } }
    }
    // Colori finali. Contorno: 1 px fuori dalla sagoma, col tono 0 del materiale che tocca. Controluce: il bordo sinistro e quello in alto a sinistra prendono il rosa del crepuscolo.
    function rgba() {
      const d = new Uint8ClampedArray(N * N * 4), R = nomi.map(k => mat[k].map(rgb)), metti = (i, c) => { d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; }, vuoto = (x, y) => !dentro(x, y) || !m[y * N + x] || nomi[m[y * N + x] - 1] === 'lume' && fisso[y * N + x] === 2;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = y * N + x; if (m[i]) { const k = nomi[m[i] - 1], bordo = x > 0 && y < N - 1 && (vuoto(x - 1, y) || (vuoto(x, y - 1) && vuoto(x - 1, y - 1) && x < N * .45)); metti(i, bordo && k !== 'lume' && k !== 'vuoto' && t[i] < (k === 'pelle' ? 3 : 4) ? rgb(mix(mat[k][Math.max(2, t[i])], CONTROLUCE, .5)) : R[m[i] - 1][t[i]]); continue; }
        let v = 0; for (const [a, b] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) { const X = x + a, Y = y + b; if (dentro(X, Y) && m[Y * N + X] && !(fisso[Y * N + X] === 2)) { v = m[Y * N + X]; break; } } if (v) metti(i, R[v - 1][0]);
      }
      return d;
    }
    return { maschera, forma, zona, punto, linea, fascia, pulisci, orfani, rgba, mat: mat_, tono: tono_, m, t, fisso, N };
  }
  // ---------- il canone ----------
  // cx, ey: centro del viso e riga degli occhi su una tela di 64 (si guarda verso destra). w: larghezza · su/giu: scala sopra e sotto gli occhi.
  // sp: mezza larghezza delle spalle · ys: dove comincia il busto · co: mezza larghezza del collo.
  const CANONE = {
    umano: { cx: 32, ey: 27, w: 1, su: 1, giu: 1, sp: 23, ys: 46, co: 5.5 },
    elfo: { cx: 32, ey: 27, w: .93, su: 1, giu: 1.05, sp: 20, ys: 47, co: 4.5 },
    nano: { cx: 32, ey: 30, w: 1.14, su: .94, giu: .92, sp: 28, ys: 45, co: 8 },
    bimbo: { cx: 32, ey: 34, w: .95, su: .98, giu: .74, sp: 14, ys: 50, co: 3.5 },
    bruma: { cx: 32, ey: 30, w: 1, su: 1, giu: 1, sp: 22, ys: 48, co: 5 },
    teschio: { cx: 32, ey: 27, w: .95, su: 1, giu: 1, sp: 19, ys: 48, co: 3 },
  };
  function canone(r, S) {
    const c = Object.assign({ S }, CANONE[r.specie || 'umano']); c.w *= r.largo || 1; c.ey += r.alto || 0; c.ys += r.alto || 0; if (r.spalle) c.sp = r.spalle; if (r.collo) c.co = r.collo;
    const an = (r.china || 0) * Math.PI / 180, co = Math.cos(an), si = Math.sin(an), py = 13, sp = r.sporge || 0;
    const F = (x, y) => { const X = x * c.w, Y = y * (y < 0 ? c.su : c.giu) - py; return [c.cx + sp + X * co - Y * si, c.ey + py + X * si + Y * co]; };
    c.P = ([x, y, s]) => { const [X, Y] = F(x, y); return [(X + .5) * S, (Y + .5) * S, s]; }; c.pt = (x, y) => { const [X, Y] = F(x, y); return [Math.floor((X + .5) * S), Math.floor((Y + .5) * S)]; };
    c.inv = (px, py2) => { const u = px / S - c.cx - sp, v = py2 / S - c.ey - py, X = u * co + v * si, Y = -u * si + v * co + py; return [X / c.w, Y / (Y < 0 ? c.su : c.giu)]; };
    return c;
  }
  // ---------- oggetti: stanno dietro la spalla e raccontano il mestiere ----------
  function oggetto(g, r, c, dy) {
    const S = c.S, y0 = c.ys + dy, bx = c.cx - 2, sp = c.sp, B = ([x, y, s]) => [(bx + x + .5) * S, (y0 + y + .5) * S, s], k = r.oggetto, F = (p, K, o) => g.forma(p.map(B), K, Object.assign({ a: 1, b: 1, getta: 0, liscia: 0 }, o)), asta = (x1, y1, x2, y2, K) => F([[x1 - 1, y1], [x1 + 1, y1], [x2 + 1, y2], [x2 - 1, y2]], K || 'cuoio', { a: 1, b: 0 });
    const xs = Math.max(-sp + 1, 15 - bx);
    if (k === 'ascia') { const x = xs; asta(x + 4, 20, x - 3, -19); F([[x - 2, -18], [x - 8, -21, 1], [x - 12, -15], [x - 12.6, -8], [x - 8, -3, 1], [x - 4.4, -9], [x - 1, -10]], 'metallo', { a: 2, b: 2, liscia: 1 }); g.linea([[x - 11, -15], [x - 11.6, -9], [x - 8.6, -5]].map(B), null, 5, 'metallo'); }
    if (k === 'mazza') { const x = xs; asta(x + 4, 20, x - 2, -14); F([[x - 5.6, -21], [x + 1, -22], [x + 3, -17], [x + 1, -12], [x - 5, -11], [x - 7.6, -16]], 'metallo', { a: 2, b: 2, liscia: 1 }); }
    if (k === 'faretra') { const x = -sp + 3; F([[x - 4, -6], [x + 2, -8], [x + 5, 8], [x - 1, 10]], 'cuoio', { a: 2, b: 1 }); for (const [dx, h] of [[-4, -15], [-1.4, -18], [1.4, -14]]) { g.linea([[x + dx + 1, -7], [x + dx, h + 4]].map(B), 'cuoio', 2); F([[x + dx - 1.4, h + 5], [x + dx, h, 1], [x + dx + 1.6, h + 5]], 'fodera', { a: 1, b: 1 }); } g.linea([[x - 4, -5], [x + 2, -7]].map(B), 'orlo', 3, 'cuoio'); }
    if (k === 'arco') { const x = -sp + 2; g.linea(curva([[x + 6, 20], [x - 2, 6], [x - 6, -8], [x - 4.6, -20], [x - 1, -24]].map(B), 1), 'cuoio', 3); g.linea(curva([[x + 7, 20], [x - 1, 6], [x - 5, -8], [x - 3.6, -20], [x, -24]].map(B), 1), 'cuoio', 2); g.linea([[x, -24], [x + 9, 20]].map(B), 'fodera', 2); }
    if (k === 'bastone') { const x = sp * .84 + 2; asta(x, 20, x + 1, -34); g.forma([[x - 2, -34], [x + 1, -39], [x + 4.6, -37], [x + 5, -32], [x + 2, -30.6], [x + 2.6, -34]].map(B), 'cuoio', { a: 1, b: 1, getta: 0 }); }
    if (k === 'lancia') { const x = sp * .84 + 2; asta(x, 20, x + 1, -34); F([[x - 1.6, -33, 1], [x + 1, -43, 1], [x + 3.6, -33, 1], [x + 1, -30.6, 1]], 'metallo', { a: 1, b: 1 }); g.linea([[x - 1, -30], [x + 3, -30]].map(B), 'orlo', 3); }
    if (k === 'spada') { const x = -sp + 2; F([[x - 3, -12], [x - 1, -13], [x + 4, 12], [x + 2, 13]], 'cuoio', { a: 1, b: 0 }); F([[x - 6.6, -12], [x + 2, -15], [x + 2.6, -13], [x - 6, -10]], 'orlo', { a: 1, b: 1 }); asta(x - 2, -13, x - 4, -20, 'cuoio'); g.forma([[x - 5.6, -22.6], [x - 3, -23], [x - 2.4, -20.4], [x - 5, -20]].map(B), 'orlo', { a: 1, b: 1, getta: 0 }); }
    if (k === 'falce') { const x = sp * .84 + 3; asta(x, 20, x, -36); F([[x + 1, -36, 1], [x - 6, -41], [x - 16, -39], [x - 24, -31, 1], [x - 15, -35], [x - 6, -35.6], [x + 1, -32, 1]], 'metallo', { a: 1, b: 2, liscia: 1 }); }
  }
  function bicchiere(g, r, c, dy) { // la luce nel bicchiere: sta davanti, in basso verso la luce
    const S = c.S, x = Math.round((c.cx + c.sp * .5) * S), y = Math.round((c.ys + dy + 6) * S);
    for (let b = 0; b < 9; b++) for (let a = 0; a < 7; a++) { const bordo = a === 0 || a === 6 || b === 8; g.punto(x + a, y + b, bordo || b < 2 ? 'metallo' : 'vuoto', bordo ? (a === 6 ? 4 : 2) : b < 2 ? 1 : 2, 1); }
    for (const [a, b, t] of [[3, 5, 5], [2, 5, 4], [4, 5, 4], [3, 4, 4], [3, 6, 4], [2, 4, 2], [4, 4, 2], [2, 6, 2], [4, 6, 2], [3, 3, 2], [3, 7, 2], [1, 5, 2], [5, 5, 2]]) g.punto(x + a, y + b, 'lume', t, 1);
  }
  // ---------- busto e vesti ----------
  // Nel tre quarti la spalla lontana (a destra) è più corta e un filo più alta: il busto non è mai simmetrico.
  function busto(g, r, c, dy) {
    const S = c.S, y0 = c.ys + dy, sp = c.sp, bx = c.cx - 2, co = c.co, B = ([x, y, s]) => [(bx + (x > 0 ? x * .84 : x * 1.04) + .5) * S, (y0 + y - (x > 0 ? Math.min(1, x / sp) * 1.2 : 0) + .5) * S, s];
    const nudo = r.veste === 'nudo', V = nudo ? 'pelle' : r.veste === 'cuoio' ? 'cuoio' : r.veste === 'piastre' ? 'metallo' : 'veste', L = (p, K, t, su) => g.linea(p.map(B), K, t, su), piega = (p, su, t) => g.linea(curva(p.map(B), 1), null, t || 2, su || V);
    g.forma([[-co - 1, -2], [co + 1, -2], [sp * .5, .6], [sp - 4, 3], [sp, 6.4], [sp + 1.6, 13], [sp + 2, 22, 1], [-sp - 2, 22, 1], [-sp - 1.6, 13], [-sp, 6.4], [-sp + 4, 3], [-sp * .5, .6]].map(B), V, { a: 4, b: 2 });
    const sc = r.scollo == null ? 4 : r.scollo;
    if (r.veste === 'tunica') { // scollo a V con l'orlo, cucitura della spalla, pieghe che scendono dalla spalla
      g.forma([[-sc, -3, 1], [sc, -3, 1], [.5, sc + 2, 1]].map(B), 'pelle', { a: 0, b: 0, liscia: 0, base: 2, getta: 0 });
      L([[-sc - 1, -3], [0, sc + 2], [1, sc + 2], [sc + 1, -3]], 'orlo', 3); L([[-sc - 2, -3], [-1, sc + 3], [1, sc + 3]], null, 2, 'veste'); if (sc > 2) { L([[0, sc + 4], [0, sc + 7]], 'orlo', 2); L([[1, sc + 4], [2, sc + 6]], 'orlo', 3); }
      piega([[-sp * .7, 5], [-sp * .5, 11], [-sp * .52, 19]]); piega([[-sp * .3, 6], [-sp * .2, 13], [-sp * .26, 19]]); piega([[sp * .6, 6], [sp * .44, 13], [sp * .48, 19]]); piega([[-sp + 3, 5], [-sp * .62, 2], [-sp * .4, 2.6]], V, 4);
    } else if (r.veste === 'veste') { // collo alto che gira, mantellina sulle spalle con l'orlo, pieghe lunghe
      g.forma([[-co - 2.6, -6], [-co + 1, -5], [-1, 1], [1, 5, 1], [-4, 5], [-co - 4, 0]].map(B), 'veste', { a: 2, b: 1, getta: 2 }); g.forma([[co + 2.6, -6], [co - 1, -5], [2.6, 1], [1, 5, 1], [6, 5], [co + 4, 0]].map(B), 'veste', { a: 1, b: 2, getta: 2 });
      L([[-co - 2.6, -6], [-co, -5], [-1, 2], [0, 4]], 'orlo', 3); L([[co + 2.6, -6], [co, -5], [2.4, 2], [1, 4]], 'orlo', 4);
      g.forma([[-sp - 1.4, 9], [-sp + 1, 4], [-sp * .5, .6], [-5, 5], [0, 7], [6, 5], [sp * .5, .6], [sp - 1, 4], [sp + 1.4, 9], [sp * .6, 12.6], [1, 14.4], [-sp * .6, 12.6]].map(B), 'veste', { a: 2, b: 2, getta: 2 });
      L(curva([[-sp - 1, 9], [-sp * .6, 12], [1, 13.8], [sp * .6, 12], [sp + 1, 9]], 1), 'orlo', 3, 'veste'); L([[0, 15], [0, 21]], 'orlo', 3); L([[1, 15], [1, 21]], 'orlo', 2);
      piega([[-sp * .7, 14], [-sp * .6, 21]]); piega([[-sp * .3, 15], [-sp * .28, 21]]); piega([[sp * .56, 14], [sp * .5, 21]]);
    } else if (r.veste === 'cuoio') { // farsetto aperto sulla camicia, cuciture alle spalle, due borchie
      g.forma([[-4, -3, 1], [5, -3, 1], [3, 21, 1], [-2, 21, 1]].map(B), 'veste', { a: 0, b: 0, liscia: 0, getta: 0 }); g.forma([[-3, -3, 1], [4, -3, 1], [.5, 4, 1]].map(B), 'pelle', { a: 0, b: 0, liscia: 0, base: 2, getta: 0 });
      L([[-4.6, -3], [-2, 21]], 'cuoio', 1); L([[5.6, -3], [3.4, 21]], 'cuoio', 4); L([[-3, -3], [.5, 4.6], [1.5, 4.6], [4.6, -3]], 'veste', 4);
      for (let y = 8; y < 19; y += 5) { L([[-1.4, y], [2.4, y + 3]], 'orlo', 3); L([[2.4, y], [-1.4, y + 3]], 'orlo', 2); }
      piega([[-sp + 2, 6], [-sp * .66, 3], [-sp * .36, 3.6]], 'cuoio', 4); piega([[-sp * .7, 8], [-sp * .5, 14], [-sp * .5, 20]], 'cuoio'); piega([[sp * .7, 8], [sp * .56, 14], [sp * .56, 20]], 'cuoio'); g.punto((bx - 7) * S, (y0 + 9) * S, 'orlo', 4, 1); g.punto((bx - 7) * S, (y0 + 14) * S, 'orlo', 4, 1);
    } else if (r.veste === 'piastre') { // gorgiera a due lame, petto con la costola, ammaccature
      g.forma([[-co - 3.6, -5], [co + 3.6, -5], [co + 5, 0], [1, 4], [-co - 5, 0]].map(B), 'metallo', { a: 2, b: 2, getta: 2 }); L(curva([[-co - 4.4, -2], [1, 1], [co + 4.4, -2]], 1), null, 2, 'metallo'); L(curva([[-co - 5, .6], [1, 4.4], [co + 5, .6]], 1), 'orlo', 3);
      L([[1, 6], [1, 21]], null, 4, 'metallo'); L([[0, 6], [0, 21]], null, 2, 'metallo'); piega([[-sp * .66, 10], [-5, 14], [0, 15]], 'metallo'); piega([[2, 15], [6, 14], [sp * .66, 10]], 'metallo');
      g.zona('metallo', (x, y) => { const X = x / S - bx, Y = y / S - y0; return Y >= 7 && Y < 10 && X >= 4 && X < 9 && X + Y < 16; }, 5);
      L([[-sp * .5, 16], [-sp * .34, 18]], null, 2, 'metallo'); L([[-sp * .5 + 1, 16], [-sp * .34 + 1, 18]], null, 4, 'metallo'); // un'ammaccatura
    } else if (nudo) { // clavicole, solco del petto, cinghia di traverso
      piega([[-sp * .56, 3], [-3, 5]], 'pelle'); piega([[4, 5], [sp * .56, 3]], 'pelle'); L([[.5, 8], [.5, 21]], null, 2, 'pelle'); piega([[-sp * .6, 14], [-4, 17], [0, 16]], 'pelle'); piega([[2, 16], [5, 17], [sp * .6, 14]], 'pelle');
    }
    if (r.tracolla) { g.forma([[-sp + 1, 4], [-sp + 5, 2], [sp * .36, 21], [sp * .36 - 5, 21]].map(B), 'cuoio', { a: 1, b: 1, liscia: 0, getta: 2 }); g.punto((bx - 4) * S, (y0 + 10) * S, 'orlo', 4, 1); g.punto((bx - 3) * S, (y0 + 11) * S, 'orlo', 3, 1); }
    // mantello sulle spalle
    const man = r.mantello || 'nessuno';
    if (man !== 'nessuno') {
      const K = man === 'pelliccia' ? 'fodera' : 'mantello', o = { a: 4, b: 2, getta: 2 }, alto = man === 'collo alto' ? 5 : 0;
      if (man === 'pelliccia') { // un collo di pelo a ciuffi, più alto dietro
        g.forma([[-co - 3, -6], [-co, -2], [-4, 5], [-7, 10, 1], [-9, 7], [-12, 13, 1], [-14, 9], [-18, 15, 1], [-19, 10], [-sp - 1, 16, 1], [-sp - 3, 9], [-sp - 1, 4], [-sp + 3, 3, 1], [-sp + 4, -1], [-sp * .6, .6, 1], [-sp * .55, -4], [-co - 5, -3, 1]].map(B), K, o);
        g.forma([[co + 3, -6], [co, -2], [5, 5], [8, 10, 1], [10, 7], [14, 13, 1], [16, 8], [sp + 1, 14, 1], [sp + 3, 7], [sp + 1, 3], [sp - 3, 2, 1], [sp - 4, -2], [sp * .6, 0, 1], [sp * .5, -4.6], [co + 5, -3, 1]].map(B), K, o);
        for (const [x, y] of [[-sp * .8, 4], [-sp * .5, 3], [-sp * .3, 5], [sp * .4, 3], [sp * .75, 4]]) piega([[x, y], [x + 1, y + 4]], K); for (const [x, y] of [[-sp * .66, 1], [-sp * .36, 0], [sp * .56, 0]]) g.fascia(curva([[x - 2, y + 2], [x, y], [x + 2.6, y + 1]].map(B), 1), 4, K);
      } else if (man === 'scialle') { // uno scialle incrociato sul petto
        g.forma([[-co - 2, -4], [-2, 2], [5, 12], [3, 22, 1], [-sp - 3, 22, 1], [-sp - 2, 8], [-sp + 2, 3], [-sp * .5, 0]].map(B), K, o); g.forma([[co + 2, -4], [3, 1], [-4, 11], [-2, 15], [8, 22, 1], [sp + 3, 22, 1], [sp + 2, 8], [sp - 2, 3], [sp * .5, 0]].map(B), K, o);
        piega([[-sp * .7, 6], [-6, 9], [2, 14]], K); piega([[sp * .7, 6], [6, 8], [-2, 12]], K); L(curva([[-co - 1, -3], [-1, 3], [5.4, 12]], 1), 'fodera', 3, K);
      } else {
        g.forma([[-co - 2.6, -3 - alto], [-co + 1, -1], [-5, 6], [-10, 22, 1], [-sp - 3, 22, 1], [-sp - 2.4, 9], [-sp + 1, 3], [-sp * .6, -.6 - alto * .3]].map(B), K, o); g.forma([[co + 2.6, -3 - alto], [co - 1, -1], [7, 6], [12, 22, 1], [sp + 3, 22, 1], [sp + 2.4, 9], [sp - 1, 3], [sp * .6, -.6 - alto * .3]].map(B), K, o);
        L(curva([[-co + 1, -1], [-5, 6], [-10, 22]], 1), 'fodera', 3); L(curva([[co - 1, -1], [7, 6], [12, 22]], 1), 'fodera', 4); piega([[-sp + 2, 8], [-sp * .7, 14], [-sp * .66, 21]], K); piega([[-sp * .5, 4], [-sp * .44, 12], [-sp * .46, 21]], K); piega([[sp - 3, 8], [sp * .7, 14], [sp * .7, 21]], K); g.fascia(curva([[-sp + 3, 5], [-sp * .6, 2.6], [-sp * .4, 4]].map(B), 1), 4, K);
        if (alto) { L([[-co - 2.6, -3 - alto], [-co + 1, -1]], 'fodera', 3); L([[co + 2.6, -3 - alto], [co - 1, -1]], 'fodera', 4); }
        else { g.forma([[-sp * .66, -1], [-co - 4, -5], [-co - 1, -6], [-co + 1, -2], [-co - 3, 1], [-sp * .5, 2]].map(B), K, { a: 2, b: 1, getta: 2 }); } // il cappuccio arrotolato dietro il collo
      }
    }
    // spallacci: a due lame, con l'orlo
    if (r.spallacci) for (const s of [-1, 1]) {
      const x = s * (sp - 3), tondo = [[x - 8, 4], [x - 5, -2], [x + 1, -3.6], [x + 7, -1], [x + 9, 6], [x + 8, 11], [x, 12], [x - 7, 10]], punte = [[x - s * 7, 5], [x - s * 5, 0], [x, -3], [x + s * 4, -4], [x + s * 8, -11, 1], [x + s * 8, 0], [x + s * 9, 5], [x + 7 * s, 10], [x - s * 6, 10]];
      g.forma((r.spallacci === 'punte' ? punte : tondo).map(B), 'metallo', { a: 3, b: 2, getta: 2, liscia: r.spallacci !== 'punte' });
      if (r.spallacci === 'tondi') { L(curva([[x - 7, 5], [x, 4], [x + 8.6, 6]], 1), null, 2, 'metallo'); L(curva([[x - 7, 10], [x, 11.6], [x + 8, 10.6]], 1), 'orlo', 3, 'metallo'); g.zona('metallo', (px, py) => { const X = px / S - bx - (x > 0 ? x * .84 : x * 1.04), Y = py / S - y0; return X >= 1 && X < 4 && Y >= -1 && Y < 1.6; }, 5); }
      else { L([[x - 6 * s, 10], [x + 7 * s, 10]], 'orlo', 3, 'metallo'); L([[x - s * 5, 1], [x, -2], [x + s * 4, -3], [x + s * 7.4, -9]], 'orlo', s > 0 ? 4 : 3, 'metallo'); }
    }
    if (r.fermaglio) { // il fermaglio: l'unico gioiello
      const [fx, fy] = B([man !== 'nessuno' ? 7 : 1, man !== 'nessuno' ? 4 : 6]).map(Math.floor);
      if (r.fermaglio === 'campana') for (const [x, y, t] of [[0, -2, 3], [-1, -1, 3], [0, -1, 4], [1, -1, 5], [-1, 0, 3], [0, 0, 4], [1, 0, 4], [-1, 1, 2], [0, 1, 3], [1, 1, 4], [-2, 2, 2], [-1, 2, 3], [0, 2, 3], [1, 2, 4], [2, 2, 3], [0, 3, 1]]) g.punto(fx + x, fy + y, 'orlo', t, 1);
      else if (r.fermaglio === 'catena') { for (let i = -7; i <= 7; i++) g.punto(fx - 6 + i, Math.floor(fy + 4 - Math.abs(i) * .5), 'orlo', i % 2 ? 4 : 2, 1); for (const [x, y, t] of [[0, 0, 4], [1, 0, 5], [0, 1, 3], [1, 1, 4]]) g.punto(fx - 6 + x, fy + 5 + y, 'lume', t, 1); }
      else for (const [x, y, t] of [[0, 0, 4], [1, 0, 5], [0, 1, 2], [1, 1, 3]]) g.punto(fx + x, fy + y, 'orlo', t, 1);
    }
  }
  function collo(g, r, c, dy) {
    const S = c.S, y0 = c.ys + dy, co = c.co, a = c.P([-4.6 - co * .6, 9]), b = c.P([co * .9 - .6, 12]), bx = c.cx - 2;
    g.forma([[a[0], a[1]], [b[0], b[1]], [(bx + co + 1) * S, (y0 + 1) * S], [(bx + 1) * S, (y0 + 4) * S], [(bx - co - 1.6) * S, (y0 + 1) * S]], 'pelle', { a: 0, b: 0, liscia: 0, getta: 0, base: 2 });
    g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return Y > 9 && Y < 20.6 + (r.mento || 0) - (X > 1 ? 1 : 0) && y < (y0 + 4) * S; }, 1); // l'ombra del mento
    g.zona('pelle', () => true, t => t, null, 3); // il collo resta com'è: le ombre del viso non lo toccano
  }
  // ---------- testa ----------
  function orecchio(g, r, c) {
    const P = c.P;
    if (r.specie === 'elfo') { g.forma([[-9.6, 3.6], [-12, 4.6], [-13.6, 1], [-16, -3], [-20.6, -8.6, 1], [-14, -6.4], [-10.6, -3.6]].map(P), 'pelle', { a: 1, b: 1, getta: 2, fondo: 0 }); g.linea(curva([[-11.6, 1.6], [-14, -2.6], [-17.6, -6]].map(P), 1), null, 2, 'pelle'); }
    else { g.forma([[-11, -3], [-13.6, -2.5], [-14.4, 0], [-13.6, 3.5], [-11.6, 4.5], [-10, 3]].map(P), 'pelle', { a: 1, b: 0, getta: 0, fondo: 0 }); g.linea([[-13, -1], [-12.5, 2]].map(P), null, 2, 'pelle'); }
  }
  function testa(g, r, c) {
    const P = c.P, mas = r.mascella == null ? .5 : r.mascella, men = r.mento || 0, sca = r.scavo || 0, eta = r.eta || 0;
    if (r.specie !== 'elfo') orecchio(g, r, c);
    g.forma([[0, -17], [6, -16], [9.8, -11], [10.9, -5], [9.6, -1], [11, 3.4], [8.4 + mas * 1.4, 9], [5.2 + mas * 2.4, 13.2 + men * .6], [3.2, 16 + men], [-.6 - mas * .6, 16 + men], [-4.2 - mas * 3, 13.2 + men * .5], [-8.4 - mas * 2.1, 8 + mas], [-11.4, 2], [-12, -5], [-10.5, -12], [-6, -16]].map(P), 'pelle', { a: 0, b: 0, getta: 0 });
    const lato = [[-17, -5], [-6, -6.6], [1, -7.8 + sca], [5, -6.4 + sca * 2.5], [9, -3.4 + sca * 2], [12, -1 + sca], [14, 1.6], [17 + men, 3]], chiaro = [[-17, 2.5], [-9, 1], [-4, 3.5], [1, 5], [5, 6], [8, 4.5 + sca], [11, 2.5], [14, 1.5], [17, 1]];
    g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return Y > -20 && Y < 18 + men && X < interp(lato, Y) && X > -12.6; }, 2); // il lato lontano dalla luce
    g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return Y < 17 + men && X > interp(chiaro, Y); }, 4); // il lato verso la luce: fronte, zigomo, mento
    g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return X > 9 && Y > 7 && Y < 17 + men; }, 2); // la guancia lontana gira
    g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return Y > 13.6 + men && Y < 17 + men && X < 1.6 - (Y - 14 - men) * .2; }, t => Math.max(1, t - 1)); // sotto la mascella
    if (sca > .4 || eta > 1) g.linea([[8.6, 5], [6.4, 9.5]].map(P), null, 3, 'pelle');
  }
  // Lineamenti: pochi pixel presi dalle rampe della pelle e dei capelli, mai colori estranei.
  // L'occhio si compone: ciglia, iride scura sopra e colorata sotto, lampo dal lato della luce, palpebra di sotto. «sg» sposta l'iride.
  function occhio(i, tipo, sg, mezze) {
    const w = i ? 4 : 5, s = Math.max(0, Math.min(w - 3, 1 + (sg || 0))), riga = (a, b, cc, W) => { let o = ''; for (let x = 0; x < w; x++) o += x < s || x > s + 2 ? W : x === s ? a : x === s + 1 ? b : cc; return o; };
    const pre = k => i ? '' : k, post = k => i ? k : '', R = [];
    if (tipo === 'chiusi') return [pre('.') + '.'.repeat(w) + post('.'), pre('.') + 'K'.repeat(w) + post('K'), pre('K') + '.ooo'.slice(0, w) + (i ? '' : '.') + post('.')].map(x => x.slice(0, w + 1));
    if (tipo === 'ridenti') return [pre('.') + (i ? 'KKK.' : '.KKK.') + post('.'), pre('K') + (i ? '...K' : 'K...K').slice(i ? 0 : 0, w) + post('K'), pre('.') + '.'.repeat(w) + post('.')].map(x => x.slice(0, w + 1));
    R.push(pre(tipo === 'duri' || tipo === 'stretti' ? 'K' : '.') + 'K'.repeat(w) + post('K'));
    if (tipo === 'stretti') { R.push(pre('.') + riga('I', 'D', 'H', 'W').replace(/W$/, i ? 'W' : 'o') + post('.')); R.push(pre('.') + '.ooo.'.slice(0, w) + post('.')); return R; }
    if (!mezze) R.push(pre(tipo === 'duri' ? '.' : 'K') + riga('D', 'D', 'H', 'W') + post('K')); else R[0] = pre('K') + 'K'.repeat(w) + post('K');
    if (tipo === 'grandi') R.push(pre('K') + riga('D', 'D', 'D', 'W') + post('K'));
    R.push(pre('.') + riga('I', 'I', 'I', tipo === 'stanchi' || tipo === 'duri' ? 'o' : 'W').replace(/^W/, i ? 'o' : 'W').replace(/W$/, i ? '.' : 'o') + post('.'));
    if (tipo !== 'duri' && tipo !== 'grandi') R.push(pre('.') + (i ? '.oo.' : '.ooo.') + post('.')); if (tipo === 'stanchi') R.push(pre('.') + (i ? '.oo.' : '..oo.') + post('.'));
    if (mezze) R.splice(1, 0, R[0]), R[0] = pre('.') + 'o'.repeat(w) + post('.');
    return R;
  }
  const CIGLIA = { dritte: [0, 0, 0, 0, 0, 0, 0], severe: [-1, -1, 0, 0, 0, 1, 1], tristi: [1, 0, 0, 0, -1, -1, -1], alte: [0, -1, -1, -1, -1, -1, 0], folte: [0, 0, 0, 0, 0, 0, 0], arco: [1, 0, -1, -1, -1, 0, 0] };
  const ESPR = { neutra: {}, grave: { ciglia: 'severe', bocca: 'ferma' }, ira: { ciglia: 'severe', giu: 1, bocca: 'broncio' }, sorriso: { bocca: 'sorriso', ciglia: 'alte' }, dolore: { ciglia: 'tristi', bocca: 'broncio' }, stupore: { ciglia: 'alte', su: 1, bocca: 'aperta' } };
  function lineamenti(g, r, c, o) {
    const e = ESPR[o.espr] || {}, pt = c.pt, tipo = o.chiusi ? 'chiusi' : r.occhi || 'normali', eta = r.eta || 0, cgr = e.ciglia ? [e.ciglia, e.ciglia] : [].concat(r.ciglia || 'dritte', r.ciglia || 'dritte').slice(0, 2), folte = r.cigliaFolte || cgr.includes('folte');
    const scuri = r.capelliScuri, lash = scuri ? ['capelli', 0] : ['pelle', 0], pk = { K: lash, W: ['bianco', 3], D: ['iride', 1], I: ['iride', 3], H: ['bianco', 5], o: ['pelle', 2] }, su = tipo === 'grandi' ? 1 : 0;
    const oc = [pt(-7, 0), pt(4, 0)], mezze = r.palpebre === 'mezze' && !o.chiusi;
    [0, 1].forEach(i => occhio(i, tipo, r.sguardo, mezze).forEach((riga, y) => [...riga].forEach((k, x) => { if (k !== '.') g.punto(oc[i][0] + x, oc[i][1] - 1 - su + y - (mezze ? 1 : 0), ...pk[k], 1); })));
    if ((r.segni || []).includes('benda')) { const [bx, by] = pt(4, 0); for (let y = -3; y < 3; y++) for (let x = -1; x < 6; x++) g.punto(bx + x, by + y, 'cuoio', y === -3 ? 2 : 1, 1); g.linea([pt(-12, -6), pt(4, -3)], 'cuoio', 1, ['pelle', 'capelli']); g.linea([pt(9, -2), pt(11, -3)], 'cuoio', 1, ['pelle']); }
    // sopracciglia: 7 px il vicino, 5 il lontano, tono dei capelli; ognuno può avere la sua forma
    const bt = scuri ? 1 : 2, dyb = -(e.su || 0) + (e.giu || 0) + (r.occhi === 'duri' ? 1 : 0) - su, b0 = pt(-8, -4), b1 = pt(8, -4), c0 = CIGLIA[cgr[0]] || CIGLIA.dritte, c1 = CIGLIA[cgr[1]] || CIGLIA.dritte;
    for (let i = 0; i < 7; i++) { g.punto(b0[0] + i, b0[1] + dyb + c0[i], 'capelli', bt, 1); if (folte && i > 1) g.punto(b0[0] + i, b0[1] + dyb + c0[i] - 1, 'capelli', bt, 1); }
    if (!(r.segni || []).includes('benda')) for (let i = 0; i < 5; i++) { g.punto(b1[0] - i, b1[1] + dyb + c1[i + 1], 'capelli', bt, 1); if (folte && i > 0) g.punto(b1[0] - i, b1[1] + dyb + c1[i + 1] - 1, 'capelli', bt, 1); }
    g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return Y > -3.4 + dyb && Y < -1.2 - su && ((X >= -7.4 && X <= -1.6) || (eta && X >= 3.6 && X <= 8.6)); }, t => Math.max(2, t - 1)); // l'orbita
    // naso: si legge dall'ombra, non da una riga. Ombra accanto al dorso dall'angolo dell'occhio, luce sulla punta, narice.
    const [nx, ny] = pt(3, 6), n = r.naso || 'dritto', om = (x, y, t) => g.punto(nx + x, ny + y, null, t || 2, 1);
    if (n === 'piccolo') { om(-2, -7); om(-1, -6); om(-1, -5); om(-1, -1); om(-1, 0); om(0, 0); om(1, 0, 1); om(2, -1); om(1, -1, 4); om(0, -1, 4); om(0, -2, 4); }
    else if (n === 'grosso') { for (const [x, y] of [[-2, -1], [-2, 0], [-1, 1], [0, 1], [1, 1], [2, 1], [3, 0], [-1, -6], [-1, -5], [-1, -4], [-1, -3], [-1, -2], [-2, -7]]) om(x, y); om(-1, 1, 1); om(2, 1, 1); for (const [x, y] of [[0, -3], [0, -2], [1, -1], [0, -1], [1, 0], [2, 0], [2, -1], [0, 0]]) om(x, y, 4); om(1, -1, 5); }
    else { const l = n === 'lungo' ? 1 : 0, ad = n === 'adunco'; for (let y = -6; y < l; y++) om(-1, y); om(-2, -7); om(-2, -6); om(-1, -7); for (let y = -2; y < l; y++) om(ad ? 1 : 0, y, 4); om(1, l - 1, 4); om(-1, l); om(0, l); om(1, l, 1); om(2, l); om(2, l - 1); if (ad) { om(0, -4, 4); om(0, -3, 4); om(1, -3, 4); } }
    // bocca: una riga scura, il labbro di sotto, l'ombra sotto il labbro
    const [mx, my] = pt(2.5, 10.5), b = e.bocca || r.bocca || 'neutra', lab = r.labbra !== false && !['ferma', 'riso'].includes(b);
    const riga = { neutra: [0, 0, 0, 0, 0, 0], ferma: [0, 0, 0, 0, 0, 0, 0], sorriso: [-1, 0, 0, 0, 0, 0, -1], mezza: [0, 0, 0, 0, 0, -1, -1], broncio: [1, 0, 0, 0, 0, 1], piena: [0, 0, 0, 0, 0, 0], aperta: [0, 0, 0, 0, 0], riso: [-1, 0, 0, 0, 0, 0, -1], piccola: [0, 0, 0, 0] }[b] || [0, 0, 0, 0, 0, 0], L = riga.length;
    riga.forEach((d, i) => g.punto(mx - 3 + i, my + d, 'pelle', i === 0 || i === L - 1 ? 1 : 0, 1));
    if (b === 'aperta') for (let i = 1; i < L - 1; i++) g.punto(mx - 3 + i, my + 1, 'pelle', 0, 1);
    if (b === 'riso') { for (let i = 1; i < L - 1; i++) g.punto(mx - 3 + i, my + 1, 'bianco', 4, 1); for (let i = 2; i < L - 2; i++) g.punto(mx - 3 + i, my + 2, 'pelle', 0, 1); }
    if (lab) for (let i = 2; i < L - 2; i++) g.punto(mx - 3 + i, my + 1 + (b === 'aperta' ? 1 : 0), 'labbra', 3, 1);
    if (b === 'piena' || r.rossetto) for (let i = 1; i < L - 1; i++) g.punto(mx - 3 + i, my - 1, 'labbra', 2, 1);
    for (let i = -1; i < 2; i++) g.punto(mx + i, my + 3 + (b === 'riso' ? 1 : 0), null, 2);
    const Sg = r.segni || [];
    if (Sg.includes('cicatrice')) { g.linea([pt(8, -7), pt(7, -3)], 'pelle', 5, 'pelle', 1); g.linea([pt(7, 2), pt(6, 6)], 'pelle', 5, 'pelle', 1); g.linea([pt(9, -7), pt(8, -3)], 'pelle', 2, 'pelle', 1); }
    if (Sg.includes('lentiggini')) for (const [x, y] of [[-4, 4], [-2, 5], [6, 4], [8, 5]]) g.punto(...pt(x, y), null, 2, 1);
    if (Sg.includes('pittura')) for (const x of [-6, -4, 5, 7]) g.linea([pt(x, 3), pt(x, 6)], 'orlo', 2, 'pelle', 1);
    if (Sg.includes('occhiaie') || eta > 1) { g.linea([pt(-6, 3), pt(-3, 3)], null, 2, 'pelle', 1); g.linea([pt(5, 3), pt(7, 3)], null, 3, 'pelle', 1); }
    if (Sg.includes('rughe') || eta > 1) { g.linea([pt(0, -12), pt(7, -12)], null, 3, 'pelle'); g.linea([pt(-1, 7), pt(-2, 10)], null, 2, 'pelle'); g.linea([pt(7, 7), pt(7.4, 10)], null, 3, 'pelle'); }
  }
  // ---------- capelli: masse, non fili. Ogni massa prende la regola della luce; le ciocche sono righe d'ombra, le luci sono fasce. Le punte rompono il contorno. ----------
  function capelli(g, r, c, fase, K0) {
    const h = r.capelli || {}, P = c.P, v = h.vol == null ? 1 : h.vol, K = K0 || 'capelli', F = (pts, o) => g.forma(pts.map(P), K, Object.assign({ a: 3, b: 2, getta: 2 }, o)), ci = (pts, t) => t === 4 ? g.fascia(curva(pts.map(P), 1), 4, K) : g.linea(curva(pts.map(P), 1), null, t || 2, K);
    const t = K0 ? 'lunghi' : h.taglio || 'spazzola';
    if (fase === 'dietro') {
      if (h.coda === 'bassa') { F([[-12, -12], [-17 - v, -9], [-20.6 - v, -1], [-21 - v, 9], [-19, 17], [-20.6, 23, 1], [-16, 20], [-14, 24, 1], [-12, 14], [-14, 4], [-11, -3]], { a: 4 }); ci([[-16, -6], [-18, 4], [-16.6, 16]]); ci([[-18.6, -3], [-19.6, 6], [-18, 14]], 4); for (const y of [-5, -4]) g.linea([[-19.6, y - 1], [-13, y + 1]].map(P), 'orlo', y === -5 ? 4 : 2, K); }
      if (h.coda === 'alta') { F([[-9, -15], [-12, -22], [-17, -25.6, 1], [-19.6, -22], [-24.6, -19, 1], [-23, -13], [-25, -5, 1], [-21.6, -6], [-20, 4, 1], [-18, -4], [-16, -10], [-13, -12]], { a: 4 }); ci([[-15, -20], [-20, -13], [-21, -4]]); ci([[-17.6, -22.6], [-21.6, -16]], 4); g.linea([[-13.6, -19], [-10.6, -15]].map(P), 'orlo', 3, K); }
      if (h.coda === 'crocchia') { F([[-10, -15], [-12, -21], [-17, -23.6], [-21.6, -19], [-21, -13], [-16, -9.5], [-12, -11]], { a: 3 }); ci([[-14, -20], [-18, -18], [-19, -14]]); ci([[-15.6, -22], [-19.6, -19.6]], 4); }
      if (t === 'lunghi') F([[-11, -14], [-16 - v, -8], [-17.6 - v, 4], [-19.6 - v, 14], [-21 - v, 22, 1], [-17, 19], [-16, 30, 1], [-3, 30, 1], [-6, 14], [0, 2], [9, 0], [13 + v * .5, 8], [13.6 + v, 18], [12, 30, 1], [16 + v, 30, 1], [17 + v, 15], [14, 0], [12, -10]], { a: 4 });
      if (t === 'criniera' || t === 'ricci') F([[-11, -14], [-17 - v, -9], [-20 - v, -1], [-22 - v, 6, 1], [-18, 6], [-19.6, 13, 1], [-15, 11], [-13, 16, 1], [-8, 8], [9, 6], [12.5, 11, 1], [13.6, 5], [16.6, 4, 1], [14, -8]], { a: 4 });
      if (t === 'caschetto') F([[-11, -14], [-16 - v, -8], [-17 - v, 2], [-16.6, 10], [-12, 12.6, 1], [-8, 8], [9, 5], [11, 10.6, 1], [14, 8], [14, -4], [12, -10]], { a: 4 });
      return;
    }
    if (t === 'nessuno') return;
    if (t === 'spazzola') { // corti: attaccatura a tre punte, basetta, due ciuffi in cima
      F([[-13.6, -2], [-14.6, -9], [-12.4, -16], [-7, -20.4 - v], [-2, -21 - v], [1, -23 - v, 1], [3, -20.6 - v], [6, -21.6 - v, 1], [7.6, -18.6], [11, -15], [12.4, -10], [11.4, -6, 1], [9.8, -9.6], [7, -12.8, 1], [3.6, -11.4], [.6, -13.4, 1], [-3, -12.4], [-6.4, -10.4, 1], [-8.4, -6], [-8.6, -1.6], [-10.2, 2.6, 1], [-11.6, -1]], { a: 3, b: 2 });
      ci([[-12, -6], [-11.4, -13], [-7, -18]]); ci([[-5, -13.6], [-2, -17.6], [3, -19]]); ci([[-3, -19.6], [-8, -17], [-11.6, -12]], 4);
    }
    if (t === 'calvo') { // corona di capelli ai lati, cranio nudo con un lampo
      F([[-11, -9], [-15, -9], [-18.6 - v, -6, 1], [-17 - v, -2], [-19.6 - v, 2, 1], [-16 - v, 4], [-16, 9, 1], [-12.5, 7], [-11, 3], [-10, -3]]); F([[10.4, -8], [12.6, -6], [14.6 + v, -3, 1], [13 + v, 0], [13.6, 4, 1], [11.6, 3], [10.6, -1]], { a: 1, b: 1 }); ci([[-13, -6], [-15, 0], [-13.5, 5]]); ci([[-13.6, -7.6], [-16.6, -4]], 4);
      g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return ((X - 3) / 4.5) ** 2 + ((Y + 14.4) / 1.5) ** 2 < 1; }, 5);
    }
    if (t === 'ciuffo') { // riga da una parte, il ciuffo scende sulla fronte a tre punte, una ciocca davanti all'orecchio
      F([[-13.6, 2], [-15.5 - v, -6], [-13.5 - v, -15], [-7, -20.5 - v], [0, -22.6 - v, 1], [2, -21 - v], [6, -22 - v, 1], [9, -19], [12.8, -13], [13.4, -5], [11.6, .6, 1], [9.4, -8.6, 1], [8.6, -5.4, 1], [5.4, -10, 1], [3.6, -7, 1], [0, -10.4], [-4, -12.6, 1], [-7, -9], [-8.8, -3], [-9, 4], [-10.4, 9.6, 1], [-12.6, 6]]);
      ci([[-3, -19.6], [3, -15.5], [8.6, -9]]); ci([[-5, -19], [-9, -14.5], [-10.4, -7], [-10.6, 4]]); ci([[-11.6, -15], [-13.6, -7], [-12.4, 2]]); ci([[2, -20], [7.6, -17], [11, -11.6]], 4); ci([[-6, -18.6], [-10.6, -15], [-12.6, -10]], 4);
    }
    if (t === 'tirati') { // tirati indietro: fronte scoperta, attaccatura netta, due ciocche sfuggite
      F([[-13.4, 0], [-14.6, -8], [-12.6, -15.5], [-6, -19.6 - v], [3, -19.8 - v], [8.6, -17.2], [11.4, -12], [11.4, -7, 1], [9.4, -10.6], [8, -12.2], [3, -14], [-3, -13.4], [-7.4, -10], [-8.8, -5], [-9.2, 1], [-10, 6.6, 1], [-11.4, 2.4]], { b: 2 });
      ci([[7, -14], [0, -17.4], [-8, -15], [-12.6, -9]]); ci([[3, -15], [-4, -14.4], [-9.6, -9], [-11.6, -3]]); ci([[5, -18.4], [-3, -19], [-10, -15.4]], 4);
    }
    if (t === 'lunghi') { // riga in mezzo, due cortine che scendono oltre le spalle e finiscono a punte
      const w = K0 ? 1.6 : 0;
      F([[-9.6, 13], [-11.6, 19, 1], [-13.5 - v - w, 14], [-15.6 - v - w, 2], [-15 - v - w, -8], [-11.6 - w, -16.5 - w], [-5, -20.6 - v * .5 - w], [3, -21 - v * .5 - w], [9.4, -18 - w], [12.8 + w, -11], [13.4 + v * .4 + w, -2], [13.6 + v * .6 + w, 8], [13, 17, 1], [11.6, 10], [10.2, -1], [9, -5.6], [6, -10.4], [2.6, -14, 1], [-1.6, -11], [-5.6, -8.6], [-8, -3.4], [-9.2, 6]], { a: 3 });
      ci([[2.2, -19.6], [-5, -15], [-10.4, -6], [-11.6, 6], [-11, 14]]); ci([[-10, -15], [-13.4, -6], [-13.6, 6]]); ci([[3.4, -19.6], [8, -14.6], [11.4, -6], [12.2, 6]]); ci([[0, -20], [-6, -18], [-11, -13]], 4); if (!K0) ci([[-12.6, -2], [-13, 6], [-12, 12]], 4);
    }
    if (t === 'caschetto') { // frangia dritta e caschetto al mento
      F([[-10, 10], [-13.6, 11, 1], [-15.6 - v, 2], [-15 - v, -8], [-11.6, -16.5], [-5, -20.6 - v], [3, -21 - v], [9.4, -18], [12.8, -11], [13.4, -2], [12.6, 8.6, 1], [10.6, 6], [10.4, -6], [7, -7, 1], [5, -5.6], [2, -7.4, 1], [-1, -5.6], [-4, -7.4, 1], [-6.6, -5.6], [-8.4, -4.4], [-9, 4]], { a: 3 });
      ci([[1, -19.6], [-1, -13], [-1.4, -7]]); ci([[5, -19], [7.6, -12], [8, -7]]); ci([[-6, -18.6], [-11, -11], [-12.4, 2]]); ci([[-2, -20], [-8, -17.4], [-12.4, -11]], 4);
    }
    if (t === 'arruffati') { // corti e spettinati, punte che escono dalla sagoma
      F([[-13.6, 1], [-16, -3, 1], [-14.4, -6], [-17, -11, 1], [-13, -13.4], [-13.6, -19, 1], [-8.4, -18.6], [-6, -23.5, 1], [-1.6, -20], [3.4, -24, 1], [5, -19.6], [10.6, -20.6, 1], [10.6, -15.4], [14.4, -12, 1], [12.2, -9], [12.6, -4, 1], [10.4, -6.4], [8.6, -10.4, 1], [5.6, -8, 1], [3, -11.6, 1], [-.6, -8.4, 1], [-3.4, -11, 1], [-6.6, -6.6, 1], [-8.6, -8, 1], [-9.4, -1], [-11.4, 2.4]], { a: 3, b: 2 });
      ci([[-3, -19], [-7, -14], [-10, -9]]); ci([[2, -19.5], [5.4, -15], [8.6, -12]]); ci([[-11.6, -11], [-12.6, -5]]); ci([[-1, -20], [-6, -18.6], [-10, -15]], 4);
    }
    if (t === 'criniera' || t === 'ricci') { // folta e mossa: si allarga ai lati, ciocche che cadono sulla fronte
      const ri = t === 'ricci';
      F([[-11.4, 9], [-14, 12, 1], [-15.6 - v, 6], [-19 - v, 3, 1], [-17.5 - v, -3], [-19.6 - v, -9, 1], [-15.5 - v, -13], [-14, -19, 1], [-9, -20.5 - v], [-5, -24 - v, 1], [-1, -22.5 - v], [4, -24.6 - v, 1], [7.4, -20.5], [12, -19, 1], [12.4, -15], [16, -10, 1], [14.4, -7], [14.6, -1, 1], [12.6, 1], [11.4, -5], [9.4, -9.4], [7, -7, 1], [5.4, -11.4], [2.4, -8, 1], [-1, -12.4, 1], [-4.4, -9.4], [-6.6, -5.4, 1], [-8, -7.4], [-9.4, -1], [-9.6, 5]], { a: 4, b: 2 });
      ci([[-2, -20.5], [-9, -14], [-12.4, -5], [-12.6, 5]]); ci([[2, -21], [8, -15.5], [11.6, -8]]); ci([[-12, -15], [-15.6, -6], [-15, 3]]); ci([[0, -21], [-6, -19], [-11.6, -14]], 4); ci([[-14, -4], [-15.6, 2]], 4);
      if (ri) for (const [x, y] of [[-14, -10], [-6, -16], [4, -17], [10, -12], [-15, 0]]) ci([[x - 2, y], [x, y - 2], [x + 2, y], [x, y + 2]]);
    }
    if (t === 'cresta') { // i lati rasati, una cresta alta che cade in avanti
      g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return Y < -8.6 - Math.max(0, -X - 6) * .9 + Math.max(0, X - 6) * .5 || (X < -8.6 && Y < 0); }, tt => tt, 'ispido');
      F([[-10, -12], [-13, -19, 1], [-8, -20], [-7, -25.6 - v, 1], [-2.6, -22.6], [1, -27 - v, 1], [3.6, -22.6], [8, -25 - v, 1], [9, -19], [12.6, -17, 1], [9.6, -12], [6, -13.6, 1], [3, -11.4], [-3, -13.6]], { a: 3, b: 2 }); ci([[-5, -14], [-3, -20], [0, -24]]); ci([[3, -13], [5, -19], [7, -22.6]]); ci([[-8, -18], [-5, -21.6]], 4);
    }
    if (h.coda === 'treccia') { // la treccia scende sulla spalla, davanti
      F([[-10.4, 2], [-13.6, 5], [-13.8, 12], [-12.6, 20], [-10.6, 27], [-9, 31, 1], [-7.6, 27.5], [-8.4, 20], [-9.4, 12], [-8.8, 6]], { a: 2, b: 1 });
      for (let y = 7; y < 27; y += 4) { g.linea([[-13.4, y], [-9.4, y + 2.6]].map(P), null, 2, K); g.linea([[-12.6, y - 1.6], [-9.6, y + .4]].map(P), null, 4, K); } g.linea([[-11.6, 25], [-8, 26]].map(P), 'orlo', 4, K);
    }
  }
  function barba(g, r, c) {
    const P = c.P, b = r.barba || 'nessuna', K = 'capelli', men = r.mento || 0, ci = (pts, t) => t === 4 ? g.fascia(curva(pts.map(P), 1), 4, K) : g.linea(curva(pts.map(P), 1), null, t || 2, K);
    if (b === 'ombra') g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return Y > 7.4 && (Y > 12.4 || X < -4 || X > 7.4 || (Y > 7.6 && Y < 9.4 && X > -1 && X < 6.4)) && Y < 17.5 + men; }, t => t, 'ispido');
    if (b === 'pizzo') g.forma([[.6, 13.4], [4.6, 13.4], [5.4, 15.6], [3.6, 19.4 + men, 1], [1.4, 19.4 + men, 1], [-.2, 15.6]].map(P), K, { a: 1, b: 1, getta: 0, fondo: 0 });
    if (b === 'piena') { g.forma([[-11.4, 1, 1], [-9.4, 5], [-6, 8.4], [-1.4, 8.6], [.6, 12.6], [4.6, 12.6], [6.4, 8.4], [9.4, 7], [10.8, 3, 1], [10.6, 10], [8.6, 15], [9, 18, 1], [6, 17], [4.4, 20.6 + men, 1], [1, 18.6 + men], [-3, 20 + men, 1], [-4, 17], [-9, 17, 1], [-9, 13], [-12.6, 10, 1]].map(P), K, { a: 3, b: 1, getta: 2 }); ci([[-8, 9], [-5, 14], [-1, 17]]); ci([[7.6, 10], [5.6, 15]]); ci([[2, 14], [4, 16.6]], 4); }
    if (b === 'lunga' || b === 'fluente') { // dalla guancia al petto: una massa sola che finisce a punte, tre ciocche e una fascia di luce
      const l = b === 'fluente' ? 35 : 27, w = b === 'fluente' ? 1.6 : 0;
      g.forma([[-11.6, 0, 1], [-9.6, 5], [-6, 8], [-1.4, 8.4], [.6, 12.4], [4.6, 12.4], [6.6, 8.2], [9.6, 6.6], [11, 2, 1], [12 + w, 10], [14 + w, 15, 1], [10.6 + w, 16], [11 + w, 22, 1], [7, l - 6], [6, l, 1], [3, l - 3], [1, l + 2, 1], [-2, l - 3], [-6, l - 1, 1], [-7, 22], [-12 - w, 23, 1], [-10 - w, 16], [-14.6 - w, 13, 1], [-12.4 - w, 8]].map(P), K, { a: 4, b: 2, getta: 2 });
      ci([[-8, 9], [-6.4, 17], [-3, l - 4]]); ci([[-2, 14], [0, 20], [1, l - 1]]); ci([[8.6, 9], [7.4, 16], [5, l - 5]]); ci([[2.6, 13.6], [5, 18], [4.6, 23]], 4); ci([[-9.6, 10], [-10, 15]], 4);
    }
    if (r.baffi) g.forma([[-2.6, 9.6], [-.6, 7.6], [2.4, 8.2], [4.4, 7.6], [7.4, 9.4], [8.6, 12, 1], [5.4, 10.4], [2.6, 9.8], [-1, 10.6], [-4, 12.6, 1]].map(P), K, { a: 1, b: 1, getta: 0, fondo: 0 });
    else if (b !== 'pizzo' && b !== 'nessuna' && b !== 'ombra') g.forma([[-2.4, 9.6], [-.4, 7.8], [2.4, 8.4], [4.6, 7.8], [7, 9.6], [5, 9.6], [2.4, 10], [0, 9.8]].map(P), K, { a: 1, b: 1, getta: 0, fondo: 0 });
    if (b === 'piena' || b === 'lunga' || b === 'fluente') { const [x, y] = c.pt(1, 10.5); for (let i = 0; i < 4; i++) g.punto(x + i, y, 'pelle', i % 3 ? 0 : 1, 1); for (let i = 1; i < 3; i++) g.punto(x + i, y + 1, 'labbra', 3, 1); }
  }
  // ---------- copricapi ----------
  function capo(g, r, c, fase) {
    const P = c.P, k = r.capo || 'niente', F = (p, K, o) => g.forma(p.map(P), K, Object.assign({ a: 2, b: 2, getta: 2 }, o)), L = (p, K, t, su) => g.linea(curva(p.map(P), 1), K, t, su);
    if (fase === 'dietro') {
      if (k === 'cappuccio' || k === 'velo') F([[-11, -16], [-17, -10], [-19, 2], [-20, 14], [-17, 24], [0, 24], [15, 22], [17, 8], [16, -4], [12, -14], [3, -20]], k === 'velo' ? 'fodera' : 'mantello', { a: 4 });
      if (k === 'cappello' || k === 'paglia') F([[-22, -11], [-14, -15.6], [0, -17], [12, -15.6], [19.6, -11.6], [12, -9], [0, -8], [-14, -8.6]], k === 'paglia' ? 'orlo' : 'mantello', { a: 2, b: 1 }); // la tesa, dietro
      return;
    }
    if (k === 'corona') { // cerchio d'oro con tre punte: sta sui capelli, segue la fronte
      F([[-13.6, -12], [-8, -14.6], [0, -15.6], [7, -14.8], [12.4, -12.4], [12.4, -9.8], [7, -12], [0, -12.8], [-8, -11.8], [-13.6, -9.4]], 'orlo', { a: 1, b: 1, liscia: 0 });
      for (const [x, y, h] of [[-8, -14.6, 3], [1, -15.8, 5], [9, -14.4, 3]]) F([[x - 1.6, y + .6, 1], [x, y - h, 1], [x + 1.6, y + .6, 1]], 'orlo', { a: 0, b: 1, getta: 0, liscia: 0 });
      const [gx, gy] = c.pt(1, -13.6); g.punto(gx, gy, 'lume', 3, 1); g.punto(gx, gy - 1, 'lume', 4, 1);
    }
    if (k === 'fascia') { F([[-13.6, -11.6], [-6, -13.6], [3, -14], [12, -12.4], [12, -10], [3, -11.4], [-6, -11], [-13.6, -9]], 'mantello', { a: 1, b: 1, liscia: 0 }); L([[-12, -10.6], [-4, -12.4], [4, -12.6], [11, -11.4]], null, 4, 'mantello'); }
    if (k === 'occhialoni') { // occhialoni da fuochista alzati sulla fronte
      F([[-12.4, -11.4], [11.6, -12.6], [11.6, -10.2], [-12.4, -9]], 'cuoio', { a: 0, b: 1, getta: 1, liscia: 0 });
      for (const x of [-3.4, 5.6]) { F([[x - 3, -11.4], [x, -14.2], [x + 3, -11.6], [x + 2.6, -8.4], [x, -7.2], [x - 2.6, -8.4]], 'orlo', { a: 1, b: 1 }); F([[x - 1.6, -11.2], [x, -12.4], [x + 1.6, -11.2], [x + 1.4, -9.6], [x, -8.8], [x - 1.4, -9.6]], 'lume', { a: 1, b: 1, getta: 0, base: 2, fondo: 0 }); }
    }
    if (k === 'elmo' || k === 'elmo cornuto') { // calotta con la cresta e il bordo, guanciale dal lato vicino
      F([[-14.6, -5], [-15, -12], [-11.6, -19], [-4, -22.6], [4, -22.4], [10, -18.6], [13, -12], [12.6, -7], [8, -9.4], [1, -10.4], [-6, -9], [-9.4, -6], [-9.6, 4], [-11, 9, 1], [-13.6, 6]], 'metallo', { a: 3, b: 3 });
      L([[-9.4, -6], [-6, -9], [1, -10.4], [8, -9.4], [12.6, -7]], 'orlo', 3, 'metallo'); L([[1, -22], [1.6, -10.6]], null, 5, 'metallo'); L([[0, -22], [.6, -10.6]], null, 2, 'metallo'); L([[1.4, -10], [2, -4.6]], 'metallo', 3); L([[2.4, -10], [3, -4.6]], 'metallo', 4);
      if (k === 'elmo cornuto') for (const s of [-1, 1]) F([[s * 11 - 1, -15], [s * 15, -17], [s * 18.6, -25.6, 1], [s * 13.6, -19.6], [s * 10, -18.6]], 'fodera', { a: 1, b: 1 });
    }
    if (k === 'elmo chiuso') { // elmo intero: niente volto, una fessura
      F([[-13, 12], [-14.6, 2], [-14.6, -10], [-11, -18.6], [-4, -22], [4, -22], [10, -18.6], [13, -10], [12.6, 2], [9.6, 12], [3, 17.6, 1], [-6, 15]], 'metallo', { a: 4, b: 3 });
      F([[-9, -2.6], [2.4, -1], [10.6, -2.6], [10.6, .6], [2.4, 2.4], [-9, .6]], 'vuoto', { a: 0, b: 0, getta: 0, base: 1, liscia: 0 }); L([[2.4, -20], [2.6, -1.6]], null, 5, 'metallo'); L([[1.4, -20], [1.6, -1.6]], null, 2, 'metallo'); L([[2.4, 3], [3, 16]], null, 2, 'metallo');
      for (const y of [6, 9, 12]) { g.punto(...c.pt(5, y), 'vuoto', 1, 1); g.punto(...c.pt(7, y), 'vuoto', 1, 1); } L([[-13.6, -6], [-6, -5], [2.4, -3.6], [11.6, -5.6]], 'orlo', 3, 'metallo');
    }
    if (k === 'cappello' || k === 'paglia') { // tesa larga e cupola; la tesa davanti passa sulla fronte
      const K = k === 'paglia' ? 'orlo' : 'mantello';
      F([[-11, -13], [-10, -21], [-5, -25 - (k === 'paglia' ? 0 : 2)], [3, -25.6 - (k === 'paglia' ? 0 : 2)], [9, -21], [10.6, -13]], K, { a: 3, b: 2 });
      F([[-23, -10], [-13, -14], [0, -14.6], [12, -14], [21.6, -11.6], [20, -8.6], [10, -10.6], [0, -10], [-12, -9], [-21.6, -6.6]], K, { a: 2, b: 1 }); L([[-10.6, -15], [0, -16.4], [10.4, -15]], k === 'paglia' ? null : 'orlo', k === 'paglia' ? 2 : 3, K);
      if (r.piuma) { F([[-9, -17], [-13, -24], [-19.6, -29, 1], [-21, -21], [-16, -15], [-11, -13.6]], 'fodera', { a: 2, b: 2 }); L([[-10, -15], [-15, -20], [-19, -26]], null, 2, 'fodera'); }
    }
    if (k === 'berretto') { F([[-13, -10], [-16.6, -15], [-15, -21.6], [-7, -24.6], [3, -23.6], [10, -19.6], [12.4, -13], [11.6, -9.6], [4, -12.6], [-5, -12.6]], 'mantello', { a: 3, b: 2 }); L([[-12.6, -10.6], [-5, -13], [4, -13], [11.4, -10.4]], 'orlo', 3, 'mantello'); L([[-10, -20], [-13.6, -16]], null, 2, 'mantello'); }
    if (k === 'cuffia') { F([[-13.6, 1], [-15, -8], [-12.6, -16], [-6, -20.6], [3, -21], [9.4, -18], [12.4, -12], [12, -8, 1], [8, -11.6], [2, -13], [-4, -12.4], [-8, -9], [-9.2, -3], [-9.6, 4], [-11, 8, 1]], 'fodera', { a: 3, b: 2 }); L([[-8, -17], [-12, -10], [-12.4, -2]], null, 2, 'fodera'); L([[11.6, -9], [8, -12], [2, -13.4], [-4, -12.8], [-8.4, -9.4], [-9.6, -3]], 'orlo', 3, 'fodera'); }
    if (k === 'cappuccio' || k === 'velo') { capelli(g, Object.assign({}, r, { capelli: { vol: 1 } }), c, 'davanti', k === 'velo' ? 'fodera' : 'mantello'); if (k === 'cappuccio') g.linea(curva([[-9.4, 6], [-8.4, -3], [-5.6, -8.4], [-1.6, -10.8], [2.6, -13.6], [6, -10], [9.2, -5.4], [10.4, 0]].map(P), 1), null, 2, 'mantello'); }
  }
  // ---------- la Bruma e il teschio: un cappuccio con dentro il buio, e nel buio le luci ----------
  function cappuccio(g, r, c, dy) {
    const S = c.S, P = c.P, k = r.capo, punta = k === 'cappuccio a punta', camp = k === 'cappuccio a campana', ombra = k === 'ombra', strega = k === 'cappello a punta', K = 'mantello', B = ([x, y, s]) => [(c.cx + x + .5) * S, (c.ys + dy + y + .5) * S, s], sp = c.sp;
    const ci = (pts, t, su) => t === 4 ? g.fascia(curva(pts.map(P), 1), 4, su || K) : g.linea(curva(pts.map(P), 1), null, t || 2, su || K);
    if (punta || ombra) { // mantello a brandelli; i Rovi hanno le spine sulle spalle
      g.forma([[-6, -3], [6, -3], [sp * .6, 0], [sp - 1, 3], [sp + 2, 10], [sp + 3, 22, 1], [-sp - 3, 22, 1], [-sp - 2, 10], [-sp + 1, 3], [-sp * .6, 0]].map(B), 'veste', { a: 4, b: 2 });
      for (const [x, y, dx, dy2] of punta ? [[-sp + 3, 3, -5, -7], [-sp * .55, 1, -2, -6], [sp - 4, 3, 6, -6], [sp * .5, 0, 3, -6], [-sp - 1, 9, -5, -3], [sp + 1, 9, 5, -4]] : [[-sp - 1, 8, -4, 4], [sp + 1, 7, 4, 5], [-sp + 2, 3, -4, -2]]) g.forma([[x - 2, y + 1, 1], [x + dx, y + dy2, 1], [x + 2.4, y + 1, 1]].map(B), 'veste', { a: 1, b: 1, getta: 0, liscia: 0, fondo: 0 });
      for (const x of [-sp * .6, -sp * .2, sp * .3, sp * .66]) g.linea(curva([[x, 5], [x * .86, 12], [x * .9, 20]].map(B), 1), null, 2, 'veste');
    } else {
      g.forma([[-6, -3], [6, -3], [sp * .6, 1], [sp - 1, 5], [sp + 2, 12], [sp + 3, 22, 1], [-sp - 3, 22, 1], [-sp - 2, 12], [-sp + 1, 5], [-sp * .6, 1]].map(B), 'veste', { a: 4, b: 2 });
      for (const x of [-sp * .6, -sp * .25, sp * .3, sp * .66]) g.linea(curva([[x, 7], [x * .84, 13], [x * .88, 21]].map(B), 1), null, 2, 'veste');
      if (camp) { g.forma([[-sp - 2, 13], [-sp + 1, 5], [-sp * .6, 1], [-6, 6], [0, 8], [6, 6], [sp * .6, 1], [sp - 1, 5], [sp + 2, 13], [sp * .6, 16], [0, 18], [-sp * .6, 16]].map(B), 'veste', { a: 3, b: 2, getta: 2 }); g.linea(curva([[-sp - 1, 13], [-sp * .6, 15.6], [0, 17.4], [sp * .6, 15.6], [sp + 1, 13]].map(B), 1), 'orlo', 3, 'veste'); }
    }
    const fuori = punta ? [[-13, 17], [-16.6, 8], [-18, -2], [-16, -11], [-12.4, -17], [-13, -24], [-17.6, -29.6, 1], [-9, -26.6], [-2, -22.6], [6, -20.6], [12.4, -15], [15.6, -6], [16, 4], [13.6, 13], [9.6, 19], [-8, 20]]
      : camp ? [[-13, 18], [-16, 10], [-17, 0], [-16, -10], [-13.4, -18], [-8, -24.6], [-2, -29], [1, -33.6, 1], [3.6, -29], [9, -24.6], [13.4, -18], [15.6, -10], [16.4, 0], [15.6, 10], [13, 18], [8, 22], [-8, 22]]
        : ombra ? [[-12, 18], [-15.6, 12, 1], [-14.6, 6], [-19, 1, 1], [-16.6, -4], [-18.6, -12, 1], [-13.6, -14], [-12.6, -21, 1], [-7, -20], [-3, -25.6, 1], [1, -21], [7, -23.6, 1], [9, -18], [14.6, -16, 1], [14, -9], [18, -3, 1], [15, 2], [16.6, 10, 1], [12.6, 14], [9, 20], [-8, 20]]
          : strega ? [[-14, 16], [-17, 6], [-17.6, -4], [-15, -11], [-21.6, -10, 1], [-13, -15.6], [-8, -19], [-5, -27], [-7.6, -35.6, 1], [1, -29], [7, -20], [12, -16.6], [20.6, -12.6, 1], [14.6, -11], [16.6, -2], [16, 8], [13.6, 15], [9, 20], [-9, 20.6]]
            : [[-14.6, 17], [-18.6, 8], [-20, -3], [-17.6, -13], [-12, -20.6], [-5, -23.6], [3, -23], [10.6, -19.4], [16, -12], [18.4, -2], [17.6, 8], [14, 15], [9.4, 20], [-9, 21]];
    g.forma(fuori.map(P), K, { a: 5, b: 3, getta: 2 });
    if (punta) { ci([[-15, -26], [-11, -20], [-13.4, -10], [-15, 0], [-13.6, 11]]); ci([[2, -20], [9.6, -15], [13, -6]]); ci([[-10, -24.6], [-3, -20.6], [3, -19.4]], 4); for (const [x, y, dx] of [[-18, 0, -3], [-16.6, 9, -3.6], [16, 5, 3.4]]) g.forma([[x, y - 2, 1], [x + dx, y + 2.6, 1], [x, y + 2, 1]].map(P), K, { a: 1, b: 0, getta: 0, liscia: 0, fondo: 0 }); }
    else if (camp) { ci([[-3, -27], [-10, -19], [-14, -8], [-14.6, 6]]); ci([[5, -26], [10.6, -18], [13.6, -8], [14, 6]]); ci([[-1, -28], [-6, -24.6], [-10.6, -18]], 4); for (const d of [0, 1]) g.linea(curva([[-16.6, -11 + d], [-9, -15.6 + d], [0, -17 + d], [9, -15.6 + d], [15.6, -11 + d]].map(P), 1), 'orlo', d ? 2 : 4, K); }
    else if (strega) { ci([[-4, -27], [-9, -20], [-14, -12]]); ci([[-2, -22], [5, -17], [11, -14]], 4); g.linea(curva([[-14, -13.6], [-6, -17], [3, -17.6], [12, -15]].map(P), 1), 'orlo', 3, K); ci([[-14, -8], [-15.6, 2], [-14, 12]]); }
    else if (ombra) { ci([[-6, -19], [-12.6, -12], [-15, -2], [-13, 10]]); ci([[4, -19.6], [10.6, -14], [13.6, -5]]); }
    else { ci([[-7, -21], [-14.6, -13], [-17, -2], [-16, 10]]); ci([[5, -21.6], [12, -15], [15.4, -5]]); ci([[-12, -18], [-17, -8]]); ci([[-2, -22], [-9, -19], [-14.6, -12]], 4); ci([[10, -17], [14, -10]], 4); }
    // l'apertura, con l'orlo del cappuccio che gira intorno
    const ap = punta ? [[-6.4, 12], [-9.6, 4], [-9.4, -6], [-5, -13.6], [1.6, -16, 1], [8.6, -12], [12, -5], [11.6, 4], [8, 12], [1, 16.6, 1]] : camp ? [[-6.6, 13], [-9.6, 4], [-10, -6], [-7, -12.6], [1, -14.6], [8, -12.4], [11, -6], [10.6, 4], [8, 13], [1, 15.6]] : ombra ? [[-6, 11], [-10, 3], [-9, -7], [-4, -12.6], [3, -13], [9, -9.6], [11.6, -2], [10, 7], [5, 13.6], [0, 14]] : [[-7.6, 13], [-11.6, 4], [-11, -6], [-6, -12.6], [1.6, -14], [9, -11.6], [12.6, -5], [12.4, 4], [9, 13], [1, 16.6]];
    const mx = 1, my = 1, orlo = ap.map(([x, y, s]) => [mx + (x - mx) * 1.22 + (x < mx ? -.6 : .2), my + (y - my) * 1.15, s]);
    if (!ombra) g.forma(orlo.map(P), K, { a: 2, b: 0, base: 4, getta: 0, fondo: 0 }); g.forma(ap.map(P), 'vuoto', { a: 0, b: 0, getta: 0, base: 2 });
    g.zona('vuoto', (x, y) => { const [X, Y] = c.inv(x, y); return Y < -8 + Math.abs(X - 1) * .3 || X < -7.4; }, 1); // il buio più fondo sotto l'orlo
  }
  function luci(g, r, c, o) {
    const S = c.S, pt = c.pt, tipo = r.sciame || 'quieto', furia = tipo === 'furia', posa = o.posa || 0; let s = r.seme || 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const vuoto = (x, y) => g.mat(x, y) === 'vuoto', metti = (x, y, t) => { if (g.mat(x, y) === 'vuoto' || (g.mat(x, y) === 'lume' && g.tono(x, y) < t)) g.punto(x, y, 'lume', t, 1); };
    // una luce: 1 = un pixel acceso con l'alone, 2 = a croce con l'alone largo
    const luce = (x, y, gr) => { if (!vuoto(x, y) && g.mat(x, y) !== 'lume') return; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) metti(x + a, y + b, gr > 1 ? 3 : 2); if (gr > 1) for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, 1], [1, -1], [-1, -1]]) metti(x + a, y + b, 2); metti(x, y, gr > 1 ? 5 : 4); };
    // lo sciame: sempre gli stessi posti, che a ogni posa girano di un pixel. Poche luci, tutte con l'alone: nessun puntino sperduto.
    const n = furia ? 3 : tipo === 'antico' ? 9 : 6; for (let i = 0; i < n * 3 && i < 40; i++) { const an = rnd() * 6.28, q = .35 + .65 * Math.sqrt(rnd()), d = rnd() * 6.28, px = 1.5 + 7 * q * Math.cos(an), py = (furia ? 8 : 6) + (furia ? 4.6 : 7) * q * Math.sin(an); if (i >= n * 3 || (py < 4.6 && Math.abs(px - 1) < 9) || i % 3) continue; const [X, Y] = pt(px, py); luce(X + Math.round(.8 * Math.cos(d + posa * 1.57)), Y + Math.round(.8 * Math.sin(d + posa * 1.57)), 1); }
    const oy = furia ? 0 : tipo === 'antico' ? 0 : 2, ox = furia ? [-4.6, 5.4] : tipo === 'antico' ? [-4, 6] : [-5, 6.6];
    if (o.chiusi) { for (const x of ox) { const [X, Y] = pt(x, oy); for (let a = -1; a < 2; a++) metti(X + a, Y + 1, a ? 2 : 3); } return; }
    if (furia) ox.forEach((x, i) => { // due braci a fessura, inclinate verso il naso
      const [ex, ey] = pt(x, oy), d = i ? -1 : 1; for (const [a, b, t] of [[-2, -1, 3], [-1, -1, 4], [-1, 0, 5], [0, 0, 5], [1, 0, 5], [1, 1, 4], [2, 1, 3], [0, -1, 3], [0, 1, 3], [-2, 0, 2], [2, 0, 2], [-3, -1, 2], [3, 1, 2], [-2, -2, 2], [1, 2, 2], [2, 2, 2], [-1, 1, 2], [1, -1, 2]]) metti(ex + a * d, ey + b, t);
    }); else for (const x of ox) { // due occhi tondi e larghi, bassi nel cappuccio: guardano in su
      const [ex, ey] = pt(x, oy); for (const [a, b, t] of [[0, 0, 5], [1, 0, 5], [0, 1, 5], [1, 1, 4], [0, -1, 4], [1, -1, 4], [-1, 0, 4], [2, 0, 4], [-1, 1, 3], [2, 1, 3], [0, 2, 3], [1, 2, 3], [-1, -1, 2], [2, -1, 2], [-1, 2, 2], [2, 2, 2], [-2, 0, 2], [3, 0, 2], [-2, 1, 2], [3, 1, 2], [0, -2, 2], [1, -2, 2], [0, 3, 2], [1, 3, 2]]) metti(ex + a, ey + b, tipo === 'antico' && t > 3 ? t - 1 + (a === 0 && b === 0 ? 1 : 0) : t);
    }
  }
  // Le luci che escono dal cappuccio e gli girano intorno: stanno fuori dalla sagoma, senza contorno.
  function lucciole(g, r, c, o) {
    let s = (r.seme || 7) * 31 + 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, S = c.S, N = g.N, posa = o.posa || 0;
    for (const [x, y] of r.lucciole || []) { const X = Math.round(x * S) + Math.round(Math.cos(rnd() * 6.28 + posa * 1.57)), Y = Math.round(y * S) + Math.round(Math.sin(rnd() * 6.28 + posa * 1.57)); for (const [a, b, t] of [[0, 0, 5], [1, 0, 3], [-1, 0, 3], [0, 1, 3], [0, -1, 3]]) { const px = X + a, py = Y + b; if (px >= 0 && py >= 0 && px < N && py < N && (!g.m[py * N + px] || g.fisso[py * N + px] === 2)) { g.punto(px, py, 'lume', t, 1); g.fisso[py * N + px] = 2; } } }
  }
  function teschio(g, r, c, o) { // il Campanaro: un volto rinsecchito color osso nel buio del cappuccio, lungo e severo, due luci in fondo alle orbite
    const P = c.P, pt = c.pt, lin = (pts, t) => g.linea(pts.map(P), null, t, 'pelle');
    g.forma([[0, -12.6], [5, -11.6], [8.4, -7], [9, -1], [8, 3], [6.4, 6], [6.4, 11], [5, 16], [1.6, 18, 1], [-1.6, 16], [-3.6, 10], [-6.4, 5], [-8.4, 0], [-8.4, -6], [-5, -11]].map(P), 'pelle', { a: 3, b: 2, getta: 0 });
    g.zona('pelle', (x, y) => { const [X, Y] = c.inv(x, y); return X < -3 - Y * .16; }, tt => Math.max(1, tt - 1)); g.zona('pelle', (x, y) => c.inv(x, y)[1] < -9.6, tt => Math.max(1, tt - 1));
    g.forma([[-7, -2.4], [-1.6, -.6, 1], [-2, 1.6], [-4.6, 2.4], [-7, 1]].map(P), 'vuoto', { a: 0, b: 0, getta: 0, base: 1 }); g.forma([[3.6, -.6, 1], [8.4, -2.4], [8.4, 1], [6, 2.4], [3.8, 1.6]].map(P), 'vuoto', { a: 0, b: 0, getta: 0, base: 1 });
    lin([[-8, -4], [-1, -2.2]], 4); lin([[3, -2.2], [9, -4]], 5); lin([[-8, -3], [-1, -1.2]], 1); lin([[3, -1.2], [9, -3]], 1);
    lin([[1.4, 4], [1, 7.6]], 1); lin([[3, 4.6], [3.4, 7.6]], 1); lin([[2.2, 1], [2.2, 4]], 4); // il naso: due fessure
    lin([[7, 4], [5, 9], [5.4, 14]], 2); lin([[-5.6, 5], [-2.4, 10], [-1.4, 15]], 1); lin([[-4.6, 5.6], [-1.6, 10.6]], 1); // guance scavate
    lin([[-1.6, 11.6], [5, 11.6]], 1); for (const x of [0, 2, 4]) g.punto(...pt(x, 12.6), 'pelle', 2, 1);
    lin([[2, -11.6], [3, -8]], 2); lin([[2.4, -9], [1.6, -6]], 2);
    if (!o.chiusi) for (const x of [-4.4, 6]) { const [ex, ey] = pt(x, 0); g.punto(ex, ey, 'lume', 5, 1); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (g.mat(ex + a, ey + b) === 'vuoto') g.punto(ex + a, ey + b, 'lume', 2, 1); }
  }
  function barbaSecca(g, r, c) { // la barba del Campanaro: lunga e stretta, a tre punte, cade fuori dal cappuccio
    const P = c.P, K = 'capelli'; g.forma([[-3.4, 14], [-1, 17.6], [4.6, 17.6], [6.6, 13.6], [8, 20], [7, 28], [5.6, 37, 1], [3.6, 31], [1.6, 40, 1], [-.6, 31], [-3.6, 36, 1], [-5, 26], [-5.4, 18]].map(P), K, { a: 3, b: 1, getta: 2 });
    g.linea(curva([[-1, 19], [-1.6, 26], [-1, 34]].map(P), 1), null, 2, K); g.linea(curva([[3.6, 19], [4.4, 26], [4, 33]].map(P), 1), null, 2, K); g.fascia(curva([[1.6, 19], [2.4, 25], [2, 31]].map(P), 1), 4, K);
  }
  // ---------- il ritratto ----------
  function genera(r, o) {
    o = Object.assign({ posa: 0, chiusi: false, espr: 'neutra', lato: LATO }, o); const N = o.lato, S = N / LATO, C = Object.assign({ pelle: '#c98a5b', capelli: '#4a2c20', iride: '#5a3a22', labbra: '#a8484a', veste: '#5a4a52', cuoio: '#8a5a33', metallo: '#939bab', orlo: '#e8b43a', mantello: '#551530', fodera: '#eee6d2', lume: '#ffe9a0' }, r.colori);
    const lum = h => { const [a, b, d] = rgb(h); return .3 * a + .59 * b + .11 * d; };
    const mat = { pelle: rampa(C.pelle, 'pelle'), capelli: rampa(C.capelli, 'crine'), ispido: null, bianco: null, iride: rampa(C.iride), labbra: null, veste: rampa(C.veste), cuoio: rampa(C.cuoio), metallo: rampa(C.metallo, 'metallo'), orlo: rampa(C.orlo, 'metallo'), mantello: rampa(C.mantello), fodera: rampa(C.fodera), lume: rampa(C.lume, 'lume'), vuoto: rampa('#1d1026', 'vuoto') };
    mat.ispido = mat.pelle.map((p, i) => mix(p, mat.capelli[Math.max(1, i - 1)], .42)); mat.bianco = mat.pelle.map((p, i) => mix(p, '#f4ecec', i > 3 ? .85 : .62)); mat.labbra = mat.pelle.map(p => mix(p, C.labbra, .5));
    r = Object.assign({}, r, { capelliScuri: lum(C.capelli) < 90 });
    const g = Tela(mat, N, S), c = canone(r, S), dy = o.posa === 1 || o.posa === 2 ? 1 : 0; // il respiro: il busto scende di 1 px nelle pose 1 e 2
    if (r.specie === 'bruma' || r.specie === 'teschio') {
      if (r.oggetto) oggetto(g, r, c, dy); cappuccio(g, r, c, dy); if (r.specie === 'teschio') { teschio(g, r, c, o); if (r.barba) barbaSecca(g, r, c); } else luci(g, r, c, o); if (r.oggetto === 'bicchiere') bicchiere(g, r, c, dy);
    } else {
      const chiuso = r.capo === 'elmo chiuso';
      capo(g, r, c, 'dietro'); capelli(g, r, c, 'dietro'); if (r.oggetto) oggetto(g, r, c, dy); busto(g, r, c, dy); collo(g, r, c, dy); testa(g, r, c); if (!chiuso) { lineamenti(g, r, c, o); barba(g, r, c); if (!['cappuccio', 'velo'].includes(r.capo)) capelli(g, r, c, 'davanti'); if (r.specie === 'elfo') orecchio(g, r, c); } capo(g, r, c, 'davanti');
    }
    g.pulisci(); const dove = [], orfani = g.orfani(dove); if (r.lucciole) lucciole(g, r, c, o);
    return { n: N, dati: g.rgba(), viso: [Math.max(0, Math.min(N - 40, Math.round((c.cx + (r.sporge || 0)) * S) - 20)), Math.max(0, Math.min(N - 45, Math.round(c.ey * S) - 25)), 40, 45], orfani, dove };
  }
  const controlla = r => [0, 1, 2, 3].reduce((n, i) => n + genera(r, { posa: i, chiusi: i === 3 }).orfani, 0);
  const specchia = im => { const d = new Uint8ClampedArray(im.dati.length), n = im.n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let k = 0; k < 4; k++) d[(y * n + n - 1 - x) * 4 + k] = im.dati[(y * n + x) * 4 + k]; return Object.assign({}, im, { dati: d, viso: [n - im.viso[0] - im.viso[2], im.viso[1], im.viso[2], im.viso[3]] }); };
  function tela(r, o) { const im = o && o.gira ? specchia(genera(r, o)) : genera(r, o), cv = document.createElement('canvas'); cv.width = cv.height = im.n; cv.getContext('2d').putImageData(new ImageData(im.dati, im.n, im.n), 0, 0); cv.viso = im.viso; return cv; }
  const pose = (r, gira) => [0, 1, 2, 3].map(i => tela(r, { posa: i, chiusi: i === 3, gira }));
  return { LATO, CANONE, CIGLIA, ESPR, rampa, genera, controlla, specchia, tela, pose, mix };
})();
if (typeof module !== 'undefined') module.exports = Motore;
