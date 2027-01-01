// Schermata di battaglia: disegna lo stato di Regole e traduce i tocchi in mosse.
// La mappa con un margine attorno: il terreno del bordo prosegue, le case e i segni no, e gli alberi si infittiscono.
function oltre(righe, fx, fy) {
  const w = righe[0].length, h = righe.length, lim = (v, n) => Math.max(0, Math.min(n - 1, v)), caso = (x, y) => ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1;
  return Array.from({ length: h + 2 * fy }, (_, j) => Array.from({ length: w + 2 * fx }, (_, i) => {
    const x = i - fx, y = j - fy, qx = lim(x, w), qy = lim(y, h), c = righe[qy][qx], via = Math.abs(x - qx) + Math.abs(y - qy); if (!via) return c;
    if (c === '_' || c === '#') return '#'; if ('~w:=Mb'.includes(c)) return c === 'M' && caso(x, y) > .7 ? 't' : c;
    return D.suolo(righe, qx, qy) === 'sasso' ? '#' : caso(x, y) < .3 + via * .08 ? 't' : '.';
  }).join(''));
}
const romano = n => { let s = ''; for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; } return s; };
function Battaglia(camp, st, fine, salva, prova) {
  let fase = 'libero', sel = null, reach = null, bers = null, origine = null, mostraMinacce = false, vivo = true, occupato = false, guarda = null;
  const vuota = () => ({ muovi: new Set(), colpi: new Set(), cure: new Set(), suono: new Set() });
  let zone = vuota(), attore = null, minacce = null, cam = { x: 0, y: 0 }, lato = 48, dpr = 1;
  const foto = [], viste = {}; // foto: stati precedenti per la clessidra; viste: posizione disegnata di ogni unità
  const mappaCamp = camp.mappe[st.mappa] || {}, acqua = /~/.test(st.righe.join(''));
  // Il mondo continua oltre il bordo della mappa, più scuro: così la battaglia riempie lo schermo. FX e FY sono le caselle aggiunte per lato.
  const FX = 6, FY = 14, largo = oltre(st.righe, FX, FY), fondi = [D.mappa(largo, 0, true), acqua && !FERMO ? D.mappa(largo, 1, true) : null], velo = D.luce(largo, mappaCamp.luce);
  const cose = D.oggetti(largo).map(c => Object.assign(c, { x: c.x - FX * D.T, y: c.y - FY * D.T, base: c.base - FY }));
  let parlante = null, prosegui = null; // chi parla ora sulla mappa; cosa fa il prossimo tocco durante un dialogo
  const onde = []; // cerchi che si allargano dalla campana
  const lampi = [], ombre = []; // numeri e scintille sulla mappa; chi è appena caduto
  const tela = el('canvas', { 'aria-label': 'Mappa della battaglia' }), campo = el('div', { id: 'campo' }, tela), pop = el('div', { id: 'pop' }), pan = el('div', { id: 'pannello' }), fila = el('div', { id: 'fila', role: 'group', 'aria-label': 'La tua squadra' }), basso = el('div', { id: 'basso' }, fila, el('div', { className: 'banco' }, pop, pan));
  const bPiu = el('button', { type: 'button', 'aria-label': 'Ingrandisci la mappa', onclick: () => scatto(1.3) }, Arte.icona('piu')), bMeno = el('button', { type: 'button', 'aria-label': 'Rimpicciolisci la mappa', onclick: () => scatto(1 / 1.3) }, Arte.icona('meno'));
  const zoom = el('div', { id: 'zoom' }, bPiu, bMeno);
  const obT = el('div', { className: 'ob' }), bMin = el('button', { type: 'button', title: 'Zone pericolose', 'aria-label': 'Mostra le caselle che i nemici possono colpire', 'aria-pressed': 'false', onclick: () => { mostraMinacce = !mostraMinacce; bMin.setAttribute('aria-pressed', mostraMinacce); ricalcola(); } }, Arte.icona('occhio'));
  const nodo = el('section', { id: 'battaglia', className: 'piena' }, campo, el('div', { className: 'testa' }, obT, el('div', { className: 'arnesi' }, bMin, el('button', { type: 'button', 'aria-label': 'Menu', onclick: menu }, Arte.icona('menu')), zoom)), basso);
  // I ritratti stanno sul bordo del foglio, dalla parte del pollice, oppure in colonna: lo decide il giocatore.
  function disponi() { nodo.classList.toggle('di-lato', Opz.fila === 'lato'); $('app').classList.toggle('mancino', Opz.mano === 'sx'); }
  disponi();
  const g = tela.getContext('2d');
  const nome = u => u.nome, v = u => viste[u.id] || (viste[u.id] = { x: u.x, y: u.y, anim: 'idle', t: Math.random() * 700, gira: u.lato === 'loro' });
  const cod = {}; const codice = u => cod[u.id + u.sprite + u.classe + (u.armi || [])[u.arma || 0]] || (cod[u.id + u.sprite + u.classe + (u.armi || [])[u.arma || 0]] = Sprite.codice(u));

  // ---------- disegno ----------
  // Zoom: due dita, rotella o pulsanti. Il punto (px, py) dello schermo resta fermo. Il livello vale anche per le battaglie dopo.
  let base = 48, minimo = 40, dprPrima = 1;
  const MASSIMO = 120, limita = n => Math.max(minimo, Math.min(MASSIMO, n));
  function ingrandisci(nuovo, px, py) {
    const n = Math.floor(limita(nuovo) * dpr) / dpr, x = (cam.x + px) / lato, y = (cam.y + py) / lato; lato = n; cam.x = x * n - px; cam.y = y * n - py; ferma(); Opz.zoom = n / base;
    bPiu.disabled = n >= MASSIMO - 1; bMeno.disabled = n <= minimo + .5;
  }
  const scatto = k => { const t = sel || (guarda && guarda.unita), W = tela.width / dpr, H = tela.height / dpr; if (t) centra(t.x, t.y, true); ingrandisci(lato * k, t ? (t.x + .5) * lato - cam.x : W / 2, t ? (t.y + .5) * lato - cam.y : H / 2); if (t) centra(t.x, t.y, true); Mem.scrivi('opzioni', Opz); };
  function misura() {
    const r = campo.getBoundingClientRect(); if (!r.width) return;
    dpr = Math.min(2, devicePixelRatio || 1); // oltre 2 non si vede la differenza e il telefono scalda
    base = Math.max(38, Math.min(72, r.width / st.w));
    minimo = Math.min(base, Math.max(18, Math.min(r.width / st.w, r.height / st.h))); const cx = (cam.x + tela.width / dprPrima / 2) / lato, cy = (cam.y + tela.height / dprPrima / 2) / lato; dprPrima = dpr;
    lato = Math.floor(limita(base * (Opz.zoom || 1)) * dpr) / dpr; cam.x = cx * lato - r.width / 2; cam.y = cy * lato - r.height / 2;
    tela.width = r.width * dpr; tela.height = r.height * dpr; tela.style.width = r.width + 'px'; tela.style.height = r.height + 'px'; ferma(); bPiu.disabled = lato >= MASSIMO - 1; bMeno.disabled = lato <= minimo + .5;
  }
  // Quanto coprono, sopra e sotto, i comandi che galleggiano sulla mappa.
  const margini = () => ({ su: nodo.querySelector('.testa').offsetHeight, giu: basso.lastChild.offsetHeight + (nodo.classList.contains('di-lato') ? 6 : 34) });
  // La visuale tiene conto del pannello più alto visto finora, non di quello del momento: così, quando il pannello cresce
  // per lo scontro e poi si riabbassa, la mappa non si sposta.
  let giuMax = 0; const coperto = () => { const H = tela.height / dpr, { su, giu } = margini(); giuMax = Math.min(H * .62, Math.max(giuMax, giu, H * .4, Opz.scontri === 'riquadro' ? tela.width / dpr * .41 + 156 : 0)); return { su, giu: giuMax }; };
  let meta = null; // dove sta scivolando la visuale
  function dentro(c) { // la mappa si ferma dove finiscono i comandi; se è più piccola resta al centro dello spazio libero
    const W = tela.width / dpr, H = tela.height / dpr, mw = st.w * lato, mh = st.h * lato, { su, giu } = coperto(), libero = H - su - giu;
    c.x = mw <= W ? (mw - W) / 2 : Math.max(0, Math.min(mw - W, c.x));
    c.y = mh <= libero ? -su - (libero - mh) / 2 : Math.max(-su, Math.min(mh - H + giu, c.y)); return c;
  }
  function ferma() { meta = null; dentro(cam); }
  // Sposta la visuale solo se serve, e solo quanto basta perché tutti i punti dati si vedano. L'ultimo è il più importante.
  function inquadra(...punti) {
    const W = tela.width / dpr, H = tela.height / dpr, { su, giu } = coperto(), c = Object.assign({}, meta || cam), m = lato * .25;
    for (const p of punti.filter(Boolean)) {
      c.x = Math.min(p.x * lato - m, Math.max((p.x + 1) * lato + m - W, c.x)); c.y = Math.min((p.y - .35) * lato - su - m, Math.max((p.y + 1) * lato + m - H + giu, c.y));
    }
    dentro(c); if (Math.abs(c.x - cam.x) < 1 && Math.abs(c.y - cam.y) < 1) { meta = null; return; } if (FERMO || !prima) { meta = null; Object.assign(cam, c); } else meta = c;
  }
  const inVista = u => { const X = (u.x + .5) * lato - cam.x, Y = (u.y + .5) * lato - cam.y; return X > 0 && X < tela.width / dpr && Y > margini().su && Y < tela.height / dpr - margini().giu; };
  function centra(x, y, seFuori) {
    if (seFuori) return inquadra({ x, y }); const W = tela.width / dpr, H = tela.height / dpr, { su, giu } = coperto();
    cam.x = (x + .5) * lato - W / 2; cam.y = (y + .5) * lato - su - (H - su - giu) / 2; ferma();
  }
  // Il posto dove si può andare: un cerchio di carta tratteggiato. Si disegna una volta per misura.
  let _posa = null; function posa(L) {
    if (_posa && _posa.width === Math.ceil(L)) return _posa; const c = _posa = D.tela(Math.ceil(L), Math.ceil(L)), h = c.getContext('2d'), r = L * .34; h.translate(L / 2, L / 2);
    h.fillStyle = 'rgba(251,243,223,.36)'; h.beginPath(); h.arc(0, 0, r, 0, 7); h.fill(); h.setLineDash([2 * Math.PI * r / 20, 2 * Math.PI * r / 20]);
    for (const [k, w] of [['rgba(51,36,26,.55)', 3], ['#fbf3df', 1.7]]) { h.strokeStyle = k; h.lineWidth = w * dpr; h.beginPath(); h.arc(0, 0, r, 0, 2 * Math.PI); h.stroke(); } return c;
  }
  let prima = 0;
  // Finché lo scontro si vede, sulla mappa restano i due com'erano prima: chi cade sparisce solo alla fine.
  let scontro = null; const inCampo = () => scontro ? [...st.unita.map(u => scontro.find(x => x.id === u.id) || u), ...scontro.filter(x => !st.unita.some(u => u.id === x.id))] : st.unita;
  // Quello che vola negli attacchi da lontano: freccia, lancia, ascia o incanto. Il disegno guarda a destra, ang lo gira.
  const tiri = [];
  function proietto(g, tipo, arma, x, y, ang, k, t) {
    const pz = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(a * k, b * k, w * k, h * k); }; g.save(); g.translate(x, y);
    if (tipo === 'magia') {
      const [a, b, c] = arma === 'fulmine' ? ['#8fb8ff', '#dfeaff', '#fff'] : arma === 'chiarore' ? ['#6fe0a8', '#d6ffe8', '#fff'] : ['#e2502c', '#ffb347', '#fff2c4']; g.rotate(ang); const p = Math.sin(t / 30) > 0 ? 1 : 0;
      for (let i = 3; i > 0; i--) { g.globalAlpha = .7 - i * .17; pz(i > 1 ? a : b, -5 * i - 2, -2 + (i + p) % 2, 5, 4 - (i > 2 ? 1 : 0)); } g.globalAlpha = 1; pz(a, -4, -3, 8, 6); pz(a, -3, -4, 6, 8); pz(b, -3, -2, 6, 5); pz(c, -1 + p, -1, 3, 3);
    } else if (tipo === 'ascia') { g.rotate(ang + t / 45); pz('#1c1420', -7, -2, 14, 4); pz('#8a5a34', -6, -1, 12, 2); pz('#1c1420', 2, -6, 6, 8); pz('#dfe6ee', 3, -5, 4, 6); }
    else { const l = tipo === 'lancia' ? 13 : 8; g.rotate(ang); pz('#1c1420', -l - 1, -1.5, 2 * l + 3, 3); pz('#c79a5e', -l, -.5, 2 * l, 1); pz('#eef3f8', l - 2, -1.5, 4, 3); if (tipo !== 'lancia') pz('#f4e9d0', -l - 1, -2, 4, 4); }
    g.restore();
  }
  const chiave = (x, y) => x + ',' + y;
  function disegna(ora) {
    if (!vivo) return; requestAnimationFrame(disegna);
    const dt = Math.min(60, ora - prima); prima = ora;
    if (meta) { const k = 1 - Math.exp(-dt / 85); cam.x += (meta.x - cam.x) * k; cam.y += (meta.y - cam.y) * k; if (Math.abs(meta.x - cam.x) + Math.abs(meta.y - cam.y) < .8) { cam.x = meta.x; cam.y = meta.y; meta = null; } }
    const L = lato * dpr, ox = Math.round(-cam.x * dpr), oy = Math.round(-cam.y * dpr), P = L / D.T, onda = FERMO ? .5 : .5 + .5 * Math.sin(ora / 260);
    g.imageSmoothingEnabled = false; g.fillStyle = '#2b2118'; g.fillRect(0, 0, tela.width, tela.height);
    g.drawImage((fondi[1] && ora % 1400 > 700 ? fondi[1] : fondi[0]), ox - FX * L, oy - FY * L, L * (st.w + 2 * FX), L * (st.h + 2 * FY));
    // Una zona: velo sulle caselle, tratteggio facoltativo, contorno solo verso l'esterno.
    const zona = (set, colore, bordo, spesso, tratto) => {
      for (const k of set) {
        const [x, y] = k.split(',').map(Number), X = ox + x * L, Y = oy + y * L; if (X < -L || Y < -L || X > tela.width || Y > tela.height) continue;
        g.fillStyle = colore; g.fillRect(X, Y, L, L);
        if (tratto) { g.save(); g.beginPath(); g.rect(X, Y, L, L); g.clip(); g.strokeStyle = tratto; g.lineWidth = 1.5 * dpr; g.beginPath(); for (let i = -1; i < 4; i++) { g.moveTo(X + i * L / 2, Y); g.lineTo(X + (i - 2) * L / 2, Y + L); } g.stroke(); g.restore(); }
        g.fillStyle = bordo; const s = spesso * dpr;
        if (!set.has(chiave(x, y - 1))) g.fillRect(X, Y, L, s); if (!set.has(chiave(x, y + 1))) g.fillRect(X, Y + L - s, L, s); if (!set.has(chiave(x - 1, y))) g.fillRect(X, Y, s, L); if (!set.has(chiave(x + 1, y))) g.fillRect(X + L - s, Y, s, L);
      }
    };
    for (const t of R.tenute(st)) { zona(new Set([chiave(t.x, t.y)]), `rgba(255,214,90,${.16 + .14 * onda})`, '#ffd65a', 3); }
    if (!occupato) for (const o of R.orme(st)) orma(o, ox + o.x * L, oy + o.y * L, L, onda);
    for (const s of st.segni || []) ingombro(s, ox + s.x * L, oy + s.y * L, L);
    if (zone.muovi.size) { zona(zone.muovi, 'rgba(251,243,223,.1)', 'rgba(251,243,223,.5)', 1); const p = posa(L); for (const k of zone.muovi) { const [x, y] = k.split(',').map(Number); g.drawImage(p, ox + x * L, oy + y * L); } }
    if (zone.colpi.size) zona(zone.muovi.size ? new Set([...zone.colpi].filter(k => !zone.muovi.has(k))) : zone.colpi, 'rgba(163,39,28,.34)', '#d4402c', 2, 'rgba(255,214,190,.24)');
    if (zone.cure.size) zona(zone.muovi.size ? new Set([...zone.cure].filter(k => !zone.muovi.has(k))) : zone.cure, 'rgba(38,122,84,.36)', '#a8e6bf', 2, 'rgba(226,255,236,.26)');
    if (zone.suono.size) zona(zone.suono, 'rgba(255,214,90,.24)', '#ffe08a', 2);
    if (st.schiera) zona(new Set(st.schiera.map(p => chiave(...p))), `rgba(70,150,255,${.24 + .12 * onda})`, '#a9dcff', 2);
    if (minacce) zona(minacce, 'rgba(214,60,170,.16)', '#ff7ad0', 2);
    for (const u of st.unita) if (u.avviso) { const g2 = u.avviso.chi && R.trova(st, u.avviso.chi), largo = ['multa', 'rintocco'].includes(u.avviso.tipo); zona(new Set(g2 ? [chiave(g2.x, g2.y)] : R.celleVive(st, u).map(c => chiave(...c))), `rgba(255,138,20,${largo ? .1 + .08 * onda : .2 + .16 * onda})`, '#ffb13d', 3, largo ? 'rgba(40,20,8,.25)' : 'rgba(40,20,8,.5)'); }
    if (!occupato && fase !== 'azione' && fase !== 'previsione') for (const c of campane) { zona(new Set([chiave(c.x, c.y)]), `rgba(255,214,90,${.12 + .22 * onda})`, '#ffe08a', 2); }
    const o = st.obiettivo; if (R.conTraguardo(o)) { const X = ox + o.x * L, Y = oy + o.y * L; zona(new Set([chiave(o.x, o.y)]), `rgba(255,214,90,${.3 + .2 * onda})`, '#fff0b0', 2); const f = g.createLinearGradient(0, Y - L * 1.6, 0, Y + L); f.addColorStop(0, 'rgba(255,232,150,0)'); f.addColorStop(1, `rgba(255,232,150,${.35 + .2 * onda})`); g.fillStyle = f; g.fillRect(X + L * .12, Y - L * 1.6, L * .76, L * 2.5); }
    if (sel) zona(new Set([chiave(sel.x, sel.y)]), 'rgba(255,255,255,.2)', '#fff', 2); if (guarda) zona(new Set([chiave(guarda.x, guarda.y)]), 'rgba(255,255,255,.14)', '#ffe9c9', 2);
    // Alberi, case e persone insieme, da dietro in avanti.
    const L2 = L * 1.5, k = L2 / 64, tutti = [...cose.map(c => ({ y: c.base, c })), ...inCampo().map(u => ({ y: v(u).y + .5, u })), ...ombre.map(m => ({ y: m.y + .5, m }))].sort((a, b) => a.y - b.y);
    for (const { c, u, m } of tutti) {
      if (c) { cosa(c, ox, oy, P, ora); continue; }
      if (m) { m.t += dt; const cx = ox + (m.x + .5) * L, base = oy + (m.y + .93) * L; g.globalAlpha = Math.max(0, 1 - m.t / 900); g.drawImage(Sprite.di(m.cod, 'death', Sprite.fotogramma('death', m.t), m.gira), Math.round(cx - L2 / 2), Math.round(base - 59 * k), Math.round(L2), Math.round(L2)); g.globalAlpha = 1; continue; }
      const q = v(u); if (!FERMO || q.anim !== 'idle') q.t += dt; if (q.colpito > 0) q.colpito -= dt;
      const cx = ox + (q.x + .5) * L + (q.colpito > 0 && !FERMO ? Math.sin(ora / 16) * 2.5 * dpr : 0), base = oy + (q.y + .93) * L, fermo = u.fatto && !u.guida && u.lato === st.fase;
      { g.fillStyle = u.lato === 'noi' ? 'rgba(24,96,176,.72)' : 'rgba(206,34,20,.8)'; g.beginPath(); g.ellipse(cx, base - 2 * dpr, L * .43, L * .17, 0, 0, 7); g.fill(); g.strokeStyle = u.lato === 'noi' ? '#a9dcff' : '#ffb09c'; g.lineWidth = dpr; g.stroke(); }
      if (q.colpito > 260) g.filter = 'brightness(2.4)'; else if (fermo) g.filter = 'grayscale(1) brightness(.92)'; if (fermo) g.globalAlpha = .78; if (u.finto) g.globalAlpha = FERMO ? .55 : ora % 1500 < 520 ? (Math.floor(ora / 65) % 2 ? .28 : .7) : .92; // il falso di un coro tremola
      if (u.guida && !mappaCamp.scortati) carretto(cx + L * .3, base - L * .06, Math.max(1, Math.round(L / 17)));
      g.drawImage(Sprite.bordato(codice(u), q.anim, Sprite.fotogramma(q.anim, q.t), q.gira, u.lato), Math.round(cx - L2 / 2 - k), Math.round(base - 60 * k), Math.round(L2 + 2 * k), Math.round(L2 + 2 * k)); g.filter = 'none'; g.globalAlpha = 1;
    }
    if (velo) { g.globalCompositeOperation = 'multiply'; g.imageSmoothingEnabled = true; g.drawImage(velo, ox - FX * L, oy - FY * L, L * (st.w + 2 * FX), L * (st.h + 2 * FY)); g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; }
    if (!FERMO && ['notte', 'bruma', 'interno'].includes(mappaCamp.luce)) for (let i = 0; i < 12; i++) { const a = ora / 2600 + i * 2.4, x = ((i * 173) % 997) / 997 * st.w + Math.sin(a) * .7, y = ((i * 389) % 991) / 991 * st.h + Math.cos(a * .8) * .6, f = Math.max(0, Math.sin(ora / 700 + i * 1.7)), z = 3 * dpr; g.fillStyle = `rgba(255,232,140,${.25 * f})`; g.fillRect(ox + x * L - z, oy + y * L - z, z * 3, z * 3); g.fillStyle = `rgba(255,248,200,${.9 * f})`; g.fillRect(ox + x * L, oy + y * L, z, z); }
    { // fuori dai bordi cala l'ombra, e un filo chiaro dice dove finisce la mappa
      const a = ox, b = oy, c = ox + L * st.w, d = oy + L * st.h, W = tela.width, H = tela.height; g.fillStyle = 'rgba(38,24,14,.5)';
      if (b > 0) g.fillRect(0, 0, W, b); if (d < H) g.fillRect(0, d, W, H - d); if (a > 0) g.fillRect(0, b, a, d - b); if (c < W) g.fillRect(c, b, W - c, d - b);
      g.strokeStyle = 'rgba(251,243,223,.55)'; g.lineWidth = 1.5 * dpr; g.strokeRect(a, b, c - a, d - b);
    }
    for (const t of st.tieni || []) cosaDaTenere(t, ox + t.x * L, oy + t.y * L - (R.unitaIn(st, t.x, t.y) ? L * .7 : 0), L);
    // Sopra a tutto: vita, corone, bersagli, numeri.
    for (const u of inCampo()) {
      const q = v(u), cx = ox + (q.x + .5) * L, base = oy + (q.y + .93) * L;
      // Segno della classe e vita, uno accanto all'altra. La vita dei nemici è rossa.
      const loro = u.lato === 'loro', sg = Math.round(L * .4), sx = Math.round(cx - L * .5), sy = Math.round(base + 5 * dpr - sg), bx = sx + sg - dpr, bw = L * .98 - sg, bh = 4 * dpr, f = u.pv / u.stat.pv; g.fillStyle = '#1c1420'; g.fillRect(bx - dpr, base - dpr, bw + 2 * dpr, bh + 2 * dpr); g.fillStyle = loro ? '#ff5540' : f > .6 ? '#6fd07e' : f > .3 ? '#f2bd4b' : '#ff7a55'; g.fillRect(bx, base, bw * f, bh);
      g.imageSmoothingEnabled = true; g.drawImage(D.segno(R.segno(u), u.lato), sx, sy, sg, sg); g.imageSmoothingEnabled = false;
      if (loro && u.pegno && u.daDove) { const z = L * .13, X = cx - L * .4, Y = base - L * .96 - onda * 2 * dpr; for (const [c, r] of [['#1c1420', z + 1.5 * dpr], ['#ffd65a', z], ['#fff6dc', z * .4]]) { g.fillStyle = c; g.beginPath(); g.moveTo(X, Y - r); g.lineTo(X + r, Y); g.lineTo(X, Y + r); g.lineTo(X - r, Y); g.closePath(); g.fill(); } } // porta un pegno
      const rif = sel || (guarda && guarda.unita), van = rif && rif.lato !== u.lato ? (loro ? R.vantaggio(rif, u, st) : R.vantaggio(u, rif, st)) : 0; if (van) freccia(sx + sg / 2, sy - L * .16 - onda * 2 * dpr, L * .15, van > 0);
      if (u.capo || u.corona) { const s = 3 * dpr, x = cx + L * .27, y = base - L * .98; g.fillStyle = '#1c1420'; g.fillRect(x - s, y - s, s * 5, s * 4); g.fillStyle = u.lato === 'noi' ? '#ffe08a' : '#ff9a7d'; for (const i of [0, 1, 2]) g.fillRect(x + i * s * 1.05, y, s * .8, s); g.fillRect(x, y + s, s * 3, s); }
      if (sel && sel !== u && sel.eroe && u.eroe && u.lato === 'noi' && (st.gradi || {})[R.chiave(sel.eroe, u.eroe)]) { const s = Math.max(1, L * .05 | 0), x = cx - L * .42, y = base - L * .95; [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]].forEach(([i, j]) => { g.fillStyle = '#ff6f7d'; g.fillRect(x + i * s, y + j * s, s, s); }); }
      if (sel && sel.capo && R.convincibile(st, sel, u) || (!sel && u.lato === 'loro' && u.eroe)) { g.fillStyle = '#fff6dc'; g.fillRect(cx - L * .38, base - L, L * .3, L * .2); g.fillStyle = '#1c2f36'; for (const i of [0, 1, 2]) g.fillRect(cx - L * .33 + i * L * .08, base - L * .92, L * .04, L * .05); }
      const chiama = loro && st.unita.some(o => o.avviso && o.avviso.chi === u.id), nostro = u.lato === 'noi' && st.fase === 'noi' && !u.guida, male = nostro && R.pericolo(st, u, u.x, u.y), tappa = nostro && st.unita.some(o => o.avviso && ['coro', 'tana', 'muro'].includes(o.avviso.tipo) && o.avviso.celle.some(c => c[0] === u.x && c[1] === u.y));
      const altro = u.multa || (nostro && st.unita.some(o => o.avviso && o.avviso.multe && o.avviso.multe.includes(u.id) && R.dist(o, u) <= 3)) ? ['Multa', u.multa ? 'muro' : ''] : loro && u.conto ? [String(u.conto), ''] : R.protetto(st, u) ? ['Protetto', 'muro'] : loro && st.unita.some(o => o.difeso === u.id && R.protetto(st, o)) ? ['Scudo', ''] : R.copertoDa(st, u) ? ['Coperto', 'muro'] : null; if (altro && !male) allarme(cx, base - L * 1.12 - onda * 2 * dpr, L, ...altro);
      const scudi = R.nelMuro(st, u); if ((!altro || male) && (chiama || u.doppio || male || tappa || scudi)) allarme(cx, base - L * 1.12 - onda * 2 * dpr, L, scudi && !chiama && !u.doppio ? '½' : male ? '−' + male + (R.inBuca(st, u, u.x, u.y) ? ' e fermo' : '') : tappa ? 'Chiude' : '×2', scudi && !chiama && !u.doppio ? 'muro' : !male && tappa);
      const qui = chiave(u.x, u.y), rosso = sel && u.lato !== sel.lato && (zone.colpi.has(qui) || (fase === 'azione' && bersagli(sel).includes(u))), verde = sel && u !== sel && u.lato === sel.lato && u.pv < u.stat.pv && (zone.cure.has(qui) || (fase === 'azione' && curabili(sel).includes(u)));
      if (rosso || verde) mirino(ox + q.x * L, oy + q.y * L, L, verde ? '#8dffc0' : bers === u ? '#fff' : '#ffd0c2', onda * 3 * dpr);
      if (attore && attore.id === u.id) mirino(ox + q.x * L, oy + q.y * L, L, '#ffe08a', onda * 3 * dpr);
    }
    for (let i = tiri.length - 1; i >= 0; i--) { const e = tiri[i], p = (e.t += dt) / e.dura; if (p >= 1) { tiri.splice(i, 1); continue; } const X = a => ox + (a.x + .5) * L, Y = a => oy + (a.y + .4) * L; proietto(g, e.tipo, e.arma, X(e.da) + (X(e.a) - X(e.da)) * p, Y(e.da) + (Y(e.a) - Y(e.da)) * p, Math.atan2(e.a.y - e.da.y, e.a.x - e.da.x), P * .9, e.t); }
    if (!occupato && !st.vars.suonate && fase !== 'azione' && fase !== 'previsione') for (const c of campane) if (!R.unitaIn(st, c.x, c.y)) freccia(ox + (c.x + .5) * L, oy + (c.y - .28) * L + onda * 4 * dpr, L * .2, false, '#ffe08a');
    for (let i = onde.length - 1; i >= 0; i--) { const o = onde[i]; o.t += dt; if (o.t > 1100) { onde.splice(i, 1); continue; } g.lineWidth = 4 * dpr; for (const r of [0, 180, 360]) { const p = (o.t - r) / 740; if (p <= 0 || p > 1) continue; g.strokeStyle = `rgba(255,224,130,${.9 * (1 - p)})`; g.beginPath(); g.arc(ox + (o.x + .5) * L, oy + (o.y + .5) * L, p * L * (R.COSTANTI.rintocco.raggio + .5), 0, 7); g.stroke(); } }
    if (parlante) { // il resto della mappa si abbassa, chi parla resta in luce
      const q = v(parlante), X = ox + (q.x + .5) * L, Y = oy + (q.y + .35) * L, f = g.createRadialGradient(X, Y, L * .75, X, Y, L * 2.6); f.addColorStop(0, 'rgba(16,10,26,0)'); f.addColorStop(1, 'rgba(16,10,26,.58)'); g.fillStyle = f; g.fillRect(0, 0, tela.width, tela.height);
      const w = L * .5, h = L * .3, a = X + L * .16, b = Y - L * 1.02 - onda * 2 * dpr; g.fillStyle = '#1c1420'; g.fillRect(a - 2 * dpr, b - 2 * dpr, w + 4 * dpr, h + 4 * dpr); g.fillStyle = '#fff6dc'; g.fillRect(a, b, w, h); g.fillRect(a + w * .16, b + h, w * .2, L * .09); g.fillStyle = '#1c2f36'; for (const i of [0, 1, 2]) if (FERMO || ora / 260 % 4 > i) g.fillRect(a + w * (.18 + i * .25), b + h * .4, w * .14, w * .14);
    }
    for (let i = lampi.length - 1; i >= 0; i--) {
      const e = lampi[i]; e.t += dt; if (e.t > 1000) { lampi.splice(i, 1); continue; } const a = Math.min(1, (1000 - e.t) / 300), X = ox + (e.x + .5) * L, Y = oy + (e.y + .1) * L - Math.min(1, e.t / 350) * L * .45;
      g.globalAlpha = a; if (!FERMO) for (let j = 0; j < 8; j++) { const w = j * .785 + e.x, d = Math.min(1, e.t / 450) * L * .7, s = (e.t < 500 ? 4 : 2) * dpr; g.fillStyle = e.col; g.fillRect(X + Math.cos(w) * d - s / 2, oy + (e.y + .45) * L + Math.sin(w) * d * .8 - s / 2, s, s); }
      g.font = `700 ${Math.round(L * .56)}px "Grenze Gotisch",serif`; g.textAlign = 'center'; g.lineWidth = 4 * dpr; g.strokeStyle = '#1c1420'; g.lineJoin = 'round'; g.strokeText(e.testo, X, Y); g.fillStyle = e.col; g.fillText(e.testo, X, Y); g.globalAlpha = 1;
    }
  }
  // Il cartellino arancione: chi agirà due volte, o quanta vita si perde restando lì.
  function allarme(x, y, L, testo, bene) { g.font = `700 ${Math.round(L * .3)}px "Alegreya",serif`; const w = g.measureText(testo).width + L * .16, h = L * .32; g.fillStyle = '#1c1420'; g.fillRect(x - w / 2 - 1.5 * dpr, y - h / 2 - 1.5 * dpr, w + 3 * dpr, h + 3 * dpr); g.fillStyle = bene === 'muro' ? '#c9d6f2' : bene ? '#8dffc0' : '#ffb13d'; g.fillRect(x - w / 2, y - h / 2, w, h); g.fillStyle = '#1c1420'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(testo, x, y + dpr); g.textBaseline = 'alphabetic'; }
  // Da qui entra qualcuno alla fine del turno: impronte per la gente, un velo chiaro per la Bruma.
  function orma(o, X, Y, L, onda) {
    const k = L / 16, pz = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(X + x * k), Math.round(Y + y * k), Math.ceil(w * k), Math.ceil(h * k)); };
    g.fillStyle = `rgba(212,64,44,${.16 + .16 * onda})`; g.fillRect(X, Y, L, L); g.strokeStyle = '#ffb09c'; g.lineWidth = 2 * dpr; g.setLineDash([4 * dpr, 3 * dpr]); g.strokeRect(X + dpr, Y + dpr, L - 2 * dpr, L - 2 * dpr); g.setLineDash([]);
    if (bruma(o)) for (const [x, y, w] of [[2, 5, 8], [6, 8, 8], [3, 11, 9]]) { pz('rgba(28,20,32,.5)', x, y + 1, w, 1); pz('rgba(240,232,250,.92)', x, y, w, 1); }
    else for (const [x, y] of [[4, 9], [9, 6], [5, 3]]) { pz('#1c1420', x - 1, y - 1, 5, 6); pz('#fff0dc', x, y, 3, 2); pz('#fff0dc', x, y + 3, 3, 1); }
  }
  // Le cose da tenere: una bandierina, spezzata quando sono perse.
  function cosaDaTenere(t, X, Y, L) {
    const k = L / 16, pz = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(X + x * k), Math.round(Y + y * k), Math.ceil(w * k), Math.ceil(h * k)); };
    if (t.persa) { pz('#1c1420', 3, 11, 10, 3); pz('#7a5a3c', 4, 12, 8, 1); return; }
    pz('#1c1420', 1, 0, 3, 15); pz('#a87a4a', 2, 1, 1, 13); pz('#1c1420', 3, 0, 9, 7); pz('#ffd65a', 4, 1, 7, 5); pz('#b3261a', 6, 2, 3, 3);
  }
  // Quello che i capi lasciano per terra, a quadretti come il resto del mondo.
  function ingombro(s, X, Y, L) {
    const k = L / 16, pz = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(X + x * k), Math.round(Y + y * k), Math.ceil(w * k), Math.ceil(h * k)); };
    if (s.tipo === 'sbarra') { pz('rgba(20,12,8,.35)', 0, 11, 16, 2); pz('#1c1420', 0, 5, 16, 6); for (let i = 0; i < 4; i++) pz(i % 2 ? '#f4e9d0' : '#c8321f', i * 4, 6, 4, 4); for (let i = 0; i < 4; i++) pz(i % 2 ? '#fffaf0' : '#e8604a', i * 4, 6, 4, 1); return; }
    if (s.tipo === 'scavo') { pz('rgba(120,84,50,.9)', 2, 4, 12, 9); pz('#5a3a22', 3, 5, 10, 7); pz('#1c1210', 4, 6, 8, 5); pz('#0c0708', 5, 7, 6, 3); for (const [x, y] of [[1, 5], [13, 11], [12, 3], [3, 13]]) pz('#a87a4a', x, y, 2, 1); return; }
    if (s.tipo === 'fuoco') {
      pz('rgba(30,10,8,.55)', 1, 3, 14, 12); for (const [x, y] of [[2, 12], [6, 14], [10, 12], [13, 14], [4, 5], [11, 4]]) pz('#ff7a2a', x, y, 2, 1);
      const t = FERMO ? 0 : Math.floor(performance.now() / 130) + s.x * 3 + s.y * 5;
      for (const [i, [x, y, h]] of [[4, 9, 6], [11, 8, 5], [7, 13, 9], [2, 14, 6], [12, 14, 7]].entries()) { const a = h + [0, 1, 2, 1][(t + i * 3) % 4] - 1; for (const [c, w, q] of [['#b3261a', 4, 1], ['#ff7a2a', 3, .75], ['#ffd65a', 1.5, .45]]) for (let j = 0; j < a * q; j++) { const l = Math.max(1, Math.round(w * (1 - j / (a * q)))); pz(c, x - l / 2, y - j, l, 1); } }
      return;
    }
    for (const [x, y, h] of [[3, 13, 7], [7, 10, 8], [11, 14, 9], [13, 8, 5], [5, 7, 4]]) { pz('rgba(20,8,24,.4)', x - 2, y, 5, 1); for (let i = 0; i < h; i++) { const w = i > h * .6 ? 1 : i > h * .25 ? 2 : 3; pz('#1c1420', x - 1, y - i, w + 2, 1); pz(i > h * .6 ? '#e7d3f2' : '#7a4f92', x, y - i, w, 1); } }
  }
  // Un albero, una cassa o una roccia davanti a qualcuno diventano trasparenti.
  const copre = c => { const p = D.PEZZI[c.nome]; return st.unita.some(u => { const q = v(u), x = (q.x + .5) * D.T, y = (q.y + .5) * D.T; return q.y + .5 < c.base && x > c.x - 4 && x < c.x + p[2] + 4 && y > c.y - 8 && y < c.y + p[3]; }); };
  function cosa(c, ox, oy, P, ora) { // un pezzo del mondo; gli alberi ondeggiano appena in cima
    const p = D.PEZZI[c.nome], a = D.atlante; if (!a.naturalWidth) return; const X = ox + c.x * P, Y = oy + c.y * P, K = P * (c.k || 1), W = p[2] * K, H = p[3] * K; if (X > tela.width || Y > tela.height || X + W < 0 || Y + H < 0) return;
    const t = c.vivo && !FERMO ? Math.round(Math.sin(ora / 900 + c.x * .7 + c.y)) * P * .5 : 0, h = Math.round(p[3] * .55);
    g.save(); if ((c.vivo || c.h >= 40) && copre(c)) g.globalAlpha = c.vivo ? .42 : .5; g.translate(X + (c.gira ? W : 0), Y); if (c.gira) g.scale(-1, 1); g.drawImage(a, p[0], p[1], p[2], h, c.gira ? -t : t, 0, W, h * K); g.drawImage(a, p[0], p[1] + h, p[2], p[3] - h, 0, h * K, W, H - h * K); g.restore();
  }
  // Il carretto di chi scappa: due stanghe, il telo e una ruota.
  const CARRO = ['...ttttt...', '..tttttttt.', '..tTTTTTTt.', '.llllllllll', '.lLLLLLLLLl', '...lrrrl...', '...rRRRr...', '...rRrRr...', '....rrr....'], TINTE = { t: '#e6d5ae', T: '#bfa878', l: '#8a5a34', L: '#5f3b22', r: '#2b1b18', R: '#a87a4a' };
  function carretto(cx, base, k) { const x = Math.round(cx - 5.5 * k), y = Math.round(base - 9 * k); CARRO.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') { g.fillStyle = TINTE[c]; g.fillRect(x + i * k, y + j * k, k, k); } })); }
  function mirino(X, Y, L, col, m) {
    const s = 3 * dpr, l = L * .26, a = X + m, b = Y + m, z = L - 2 * m;
    for (const [c, d] of [['#1c1420', dpr], [col, 0]]) { g.fillStyle = c; for (const i of [0, 1]) for (const j of [0, 1]) { const x = a + i * z, y = b + j * z; g.fillRect((i ? x - l : x) - d, (j ? y - s : y) - d, l + 2 * d, s + 2 * d); g.fillRect((i ? x - s : x) - d, (j ? y - l : y) - d, s + 2 * d, l + 2 * d); } }
  }
  // Verde in su: per noi è uno scontro buono. Rosso in giù: cattivo.
  function freccia(x, y, r, su, col) { const d = su ? -1 : 1; g.beginPath(); g.moveTo(x, y + d * r); g.lineTo(x + r * 1.1, y - d * r * .7); g.lineTo(x - r * 1.1, y - d * r * .7); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 4 * dpr; g.strokeStyle = '#1c1420'; g.stroke(); g.fillStyle = col || (su ? '#7dfba0' : '#ff8a72'); g.fill(); }
  const lampo = (x, y, testo, col) => lampi.push({ x, y, testo: String(testo), col, t: 0 });

  // ---------- pannello ----------
  // Busto in una nicchia ad arco, con un pezzo di panorama dietro.
  const busto = (u, espr) => arco(u, D.dietro(st.righe, u.x, u.y) || { bruma: 'bruma', notte: 'torre', interno: 'sala' }[mappaCamp.luce] || 'bosco', u.lato, espr);
  // Barra della vita. Con "poi" mostra quanta ne resterebbe: la parte che si perde lampeggia.
  const barra = (u, poi) => { const f = u.pv / u.stat.pv, p = poi === undefined ? f : poi / u.stat.pv; return el('div', { className: 'barra-vita' + (f <= .3 ? ' poca' : f <= .6 ? ' media' : '') }, el('i', { className: 'persa', style: `width:${Math.max(0, f * 100)}%` }), el('i', { style: `width:${Math.max(0, p * 100)}%` })); };
  const dato = (icona, nome, val) => el('span', { className: 'dato' }, icona && Arte.icona(icona), nome && el('small', {}, nome), el('b', {}, String(val)));
  const azione = (icona, testo, fn, classe) => el('button', { type: 'button', className: 'az ' + (classe || ''), onclick: fn }, icona && Arte.icona(icona), el('span', {}, testo));
  let toccata = -1e3; // quando si è toccata la mappa: il pannello può salire sotto il dito, e quel tocco non è per lui
  function riga(u) {
    const w = R.arma(u) || R.ARMI[u.armi[0]], magico = w.tipo === 'magia' || w.tipo === 'cura', loro = u.lato === 'loro', cl = R.CLASSI[u.classe].nome;
    return el('button', { type: 'button', className: 'unita ' + u.lato, 'aria-label': 'Scheda di ' + nome(u), onclick: () => { if (performance.now() - toccata > 400) scheda(u); } }, loro && busto(u), el('span', { className: 'chi' },
      el('span', { className: 'targa' }, el('b', { className: 'px' }, nome(u)), el('span', { className: 'grado' }, D.bollo(R.segno(u), u.lato, 'Segno: ' + R.SEGNI[R.segno(u)].nome), `${cl !== nome(u) ? cl + ', l' : 'L'}iv. ${u.liv}`)),
      el('span', { className: 'pv' }, barra(u), el('b', {}, `${u.pv} su ${u.stat.pv}`), dato(magico ? 'magia' : 'spada', '', u.stat[magico ? 'mag' : 'for']), dato('scudo', '', u.stat.dif), dato('piede', '', R.passi(u)))));
  }
  const stat = u => el('div', { className: 'stat' }, R.STAT.slice(1).map(k => el('span', {}, { for: 'Forza', mag: 'Magia', abi: 'Abil.', vel: 'Vel.', fort: 'Fort.', dif: 'Difesa', res: 'Resist.' }[k], el('b', {}, String(u.stat[k])))), el('span', {}, 'Passi', el('b', {}, String(R.passi(u)))));
  // «Batte Lama, teme Incanto», con i segni disegnati.
  const temuto = s => Object.keys(R.SEGNI).find(k => R.SEGNI[k].batte === s), regolaSegno = u => { const s = R.segno(u); return el('p', { className: 'segni' }, D.bollo(s), el('b', {}, R.SEGNI[s].nome), 'batte', D.bollo(R.SEGNI[s].batte), R.SEGNI[R.SEGNI[s].batte].nome + ', teme', D.bollo(temuto(s)), R.SEGNI[temuto(s)].nome); };
  const portaPegno = u => { const l = [...(u.pegno ? [[u.pegno, '']] : []), ...R.insieme(st, u).map(p => [p, `, con ${nomeDi(R.PEGNI[p].coppia.find(c => c !== u.eroe))}`])]; return l.length ? el('div', { className: 'pila stretta' }, l.map(([p, c]) => el('p', { className: 'segni porta' }, Arte.icona(p), el('span', {}, el('b', {}, R.PEGNI[p].nome + c + ': '), R.PEGNI[p].testo)))) : null; };
  const capoMossa = (u, breve) => { const m = u.lato === 'loro' && R.MOSSE[u.mossa]; return m ? el('p', { className: 'segni porta mossa' }, Arte.icona('bandiera'), el('span', {}, el('b', {}, m.nome + ': '), u.svolta && breve ? m.svolta : m.testo + (breve ? '' : ' ' + m.svolta))) : null; };
  // Scheda completa: tocco sul ritratto, o pressione lunga nella fila.
  function scheda(u) {
    const t = R.TALENTI[R.CLASSI[u.classe].talento];
    foglio(nome(u), riga(u), regolaSegno(u), stat(u), u.ospite && el('p', { className: 'tenue', style: 'margin:0' }, 'Ospite: combatte con te in questo scontro, oltre ai quattro della squadra.'), t && el('p', { style: 'margin:0' }, el('b', {}, t.nome + ': '), t.testo), capoMossa(u), u.pegno && segnoPegno(u.pegno), ...R.insieme(st, u).map(p => segnoPegno(p)), el('div', { className: 'elenco' }, u.armi.map(a => { const w = R.ARMI[a]; return el('div', { className: 'arsenale' }, Arte.icona(w.tipo), el('b', {}, w.nome), el('div', { className: 'tenue' }, w.tipo === 'cura' ? `cura ${R.potereCura(u, st)}, ${gittata(u, a)}` : `potenza ${R.potenza(u, w)}, mira ${w.mira}, critico ${w.crit || 0}, ${gittata(u, a)}`, w.con ? ', ' + vicinoA(w) : '')); })), btn('Chiudi', chiudi, 'si'));
    $('foglio').querySelector('.unita').disabled = true;
  }
  const gittata = (u, a) => { const w = R.ARMI[a], p = w.tipo === 'cura' ? { min: 1, max: R.raggioCura(u) } : R.portata(u, w); return 'distanza ' + (p.min === p.max ? p.max : `${p.min}–${p.max}`); };
  // La distanza a quadretti: pieni quelli a cui l'arma arriva.
  const tacche = (u, a) => { const w = R.ARMI[a], p = w.tipo === 'cura' ? { min: 1, max: R.raggioCura(u) } : R.portata(u, w); return el('span', { className: 'tacche' }, Array.from({ length: Math.max(2, p.max) }, (_, i) => el('i', { className: i + 1 >= p.min && i + 1 <= p.max ? 'si' : '' }))); };
  // Le armi sempre a portata di dito: mentre si muove, prima di agire e nella previsione.
  function armi() {
    const lontano = i => fase === 'previsione' && !R.aTiro(sel, R.ARMI[sel.armi[i]], R.dist(sel, bers));
    return el('div', { className: 'armi', role: 'group', 'aria-label': 'Arma in mano' }, sel.armi.map((a, i) => { const w = R.ARMI[a], cura = w.tipo === 'cura'; return Object.assign(el('button', { type: 'button', className: cura ? 'cura' : '', 'aria-pressed': sel.arma === i, 'aria-label': `${w.nome}, ${gittata(sel, a)}`, onclick: () => { sel.arma = origine.arma = i; if (fase === 'scelto') zonaMossa(); else if (fase === 'azione') zonaBersagli(); ui(); } }, Arte.icona(w.tipo), el('span', {}, el('b', {}, w.nome), el('small', {}, tacche(sel, a), cura ? `cura ${R.potereCura(sel, st)}` : `pot. ${R.potenza(sel, w)}`))), { disabled: lontano(i) }); }));
  }
  // La squadra di lato: grigio chi ha già agito. Un tocco lo prende in mano, tenendo premuto si apre la scheda.
  function laterale() {
    const noi = inCampo().filter(u => u.lato === 'noi' && !u.guida), mio = st.fase === 'noi' && !occupato, pronti = noi.filter(u => !u.fatto);
    const poi = () => { const i = noi.indexOf(sel), dopo = [...noi.slice(i + 1), ...noi.slice(0, i + 1)].find(u => !u.fatto && u !== sel); if (dopo) prendi(dopo); };
    const su = fila.firstChild ? [fila.firstChild.scrollLeft, fila.firstChild.scrollTop] : [0, 0]; fila.replaceChildren(el('div', {}, noi.map(u => {
      const f = u.pv / u.stat.pv, fatto = u.fatto && st.fase === 'noi', b = el('button', { type: 'button', className: (fatto ? 'fatto' : '') + (sel === u || (guarda && guarda.unita === u) ? ' preso' : ''), 'aria-label': `${nome(u)}, vita ${u.pv} su ${u.stat.pv}${fatto ? ', ha già agito' : ''}` }, Sprite.volto(u), D.bollo(R.segno(u), 'noi'), el('i', { style: `--v:${f * 100}%;--c:${f > .6 ? '#4f8a4a' : f > .3 ? '#cf8a1d' : '#c22f1f'}` }));
      let t = 0, lungo = false; b.onpointerdown = () => { lungo = false; t = setTimeout(() => { lungo = true; if (!st.schiera) prendi(u); scheda(u); }, 650); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(t); b.oncontextmenu = e => e.preventDefault(); b.onclick = () => { if (!lungo) prendi(u); }; return b;
    })), Object.assign(el('button', { type: 'button', className: 'poi', 'aria-label': 'Prossimo compagno pronto', onclick: poi }, Arte.icona('prossimo')), { disabled: !mio || !!st.schiera || !pronti.some(u => u !== sel) })); [fila.firstChild.scrollLeft, fila.firstChild.scrollTop] = su;
  }
  function prendi(u) {
    centra(u.x, u.y, true); if (occupato || st.fase !== 'noi' || st.esito || sel === u) return;
    if (st.schiera) return disponiti(u.x, u.y);
    if (fase === 'scosta') return finisciScosta();
    if (sel) { const n = nome(sel); if (rimetti()) avviso(`${n} torna al suo posto`); }
    lascia(); if (!u.fatto) return scegli(u); guarda = { x: u.x, y: u.y, unita: u }; ui();
  }
  const chiBatte = () => foglio('Chi batte chi', ...Object.keys(R.SEGNI).map(s => el('p', { className: 'segni' }, D.bollo(s), ` ${R.SEGNI[s].testo}.`)), el('p', { className: 'tenue' }, 'Chi è in vantaggio colpisce più spesso e più forte. Il segno è accanto alla vita di ciascuno.'), btn('Chiudi', chiudi, 'si'));
  const ruota = (pronti, nemici) => el('button', { type: 'button', className: 'ruota', 'aria-label': `${pronti} pronti, ${nemici} nemici. Chi batte chi: scudo batte lama, lama batte tiro, tiro batte incanto, incanto batte scudo`, onclick: chiBatte }, el('span', { className: 'conta' }, el('b', {}, String(pronti)), pronti === 1 ? ' pronto, ' : ' pronti, ', el('b', {}, String(nemici)), nemici === 1 ? ' nemico' : ' nemici'), el('span', { className: 'giro' }, ...[...Object.keys(R.SEGNI), 'scudo'].flatMap((s, i) => [i ? el('i', {}, '›') : '', D.bollo(s)])));
  function testa() {
    const o = st.obiettivo, t = o.tipo === 'resisti' ? (ancora => ancora === 1 ? 'Resisti ancora questo turno' : `Resisti ancora ${ancora} turni`)(o.turni - st.turno + 1) : R.OBIETTIVI[o.tipo], tra = st.suonaOgni ? R.toccaTra(st) || st.suonaOgni : 0, manca = st.entro ? st.entro - st.turno + 1 : 0;
    const sotto = o.tipo === 'scorta' ? `${(mappaCamp.scortati || {}).conto || 'Fai passare i carri'}: ${st.salvi} ${st.salvi === 1 ? 'salvo' : 'salvi'}, ${st.unita.filter(u => u.guida).length} in strada` : manca ? (manca === 1 ? t + ' ora!' : t) : tra ? `${o.tipo === 'raggiungi' ? 'Al traguardo' : t} · suona tra ${tra}` : st.tieni ? st.tieni.map(x => x.nome + (x.persa ? ' ✗' : ' ✓')).join(' · ') : t;
    obT.replaceChildren(el('b', { className: 'romano', 'aria-hidden': 'true' }, romano(st.turno)), el('span', {}, el('b', {}, manca ? `Turno ${st.turno} di ${st.entro}` : st.fase === 'loro' ? 'Turno nemico' : st.schiera ? 'Scegli i posti' : st.tieni && o.tipo === 'resisti' ? t.replace('Resisti ancora', 'Ancora') : 'Il tuo turno'), el('i', {}, sotto)));
  }
  // Che cosa ha davanti il giocatore in questo momento: serve a scegliere il biglietto d'aiuto.
  function momento() {
    if (prova || occupato || prosegui || st.fase !== 'noi' || st.esito || mappaCamp.corda) return null;
    const noi = st.unita.filter(u => u.lato === 'noi' && !u.guida), c = { st, fase: st.schiera ? '' : fase, schiera: !!st.schiera, riposo: !st.schiera && fase === 'libero' && !guarda, pronti: noi.some(u => !u.fatto), meta: st.obiettivo.tipo };
    if (c.riposo) Object.assign(c, { orme: R.orme(st).length > 0, segnate: st.unita.some(u => u.avviso && (u.avviso.celle || []).length), male: foto.length > 0 && st.clessidre > 0 && (st.caduti.length > 0 || noi.some(u => u.pv <= u.stat.pv * .4)) });
    if (c.fase === 'scelto') Object.assign(c, { vicina: !!vicina(), riparo: Object.values(reach).some(p => p.libera && R.terreno(st, p.x, p.y).schiva >= 15) });
    if (c.fase === 'azione') Object.assign(c, { tiro: bersagli(sel).length > 0, amico: st.unita.some(u => R.convincibile(st, sel, u)), feriti: curabili(sel).length > 0, copre: R.copribili(st, sel).length > 0, beve: sel.pozioni > 0 && sel.pv <= sel.stat.pv * .5,
      suona: !st.bussa && campane.length > 0 && R.allaCampana(st, sel) && !R.campanaMuta(st) && R.udita(st, sel).some(o => o.lato !== sel.lato) });
    if (c.fase === 'previsione') c.p = R.previsione(st, sel, bers);
    return c;
  }
  // In basso c'è un foglio: comandi in fondo, e sopra i particolari, solo quando servono.
  const mostra = (sopra, ...sotto) => { pop.replaceChildren(...[Aiuti.biglietto(momento(), ui), ...[].concat(sopra)].filter(Boolean)); pan.replaceChildren(...sotto.filter(Boolean)); if (sel) inquadra(sel, bers); };
  // Le campane che il capo squadra può usare in questa battaglia.
  const bruma = u => (R.CLASSI[u.classe].tag || []).includes('bruma'), capo = () => st.unita.find(u => u.capo && u.lato === 'noi');
  const campane = capo() && [...st.unita, ...st.rinforzi].some(u => u.lato === 'loro' && bruma(u)) ? st.righe.flatMap((r, y) => [...r].flatMap((c, x) => c === 'C' ? [{ x, y }] : [])) : [];
  const vicina = () => sel && sel.capo && !R.campanaMuta(st) && campane.filter(c => reach && reach[chiave(c.x, c.y)] && reach[chiave(c.x, c.y)].libera).map(c => ({ c, n: R.udita(st, Object.assign({}, sel, c)).filter(o => o.lato !== sel.lato).length })).sort((a, b) => b.n - a.n)[0];
  function ui() {
    if (mappaCamp.corda && !prosegui) return corda.ui();
    testa(); laterale(); nodo.classList.toggle('attende', occupato || st.fase !== 'noi');
    pan.dataset.fase = occupato || st.fase !== 'noi' ? 'attesa' : fase; const bot = (...b) => { b = b.filter(Boolean); return el('div', { className: 'bottoni' + (b.length > 3 ? ' fitti' : '') + (b.length > 5 ? ' tanti' : '') }, ...(Opz.mano === 'sx' ? b : b.reverse())); }; // l'azione più importante sta sotto il pollice
    if (occupato || st.fase !== 'noi') return mostra(attore && riga(attore), el('p', { className: 'nota' }, st.fase === 'loro' ? 'Turno nemico…' : ''));
    if (st.schiera) {
      const dritta = el('p', { className: 'suggerimento' }, sel ? `Dove va ${nome(sel)}? Tocca il posto o un compagno.` : 'Tocca due compagni per scambiarli di posto.');
      return mostra([sel ? riga(sel) : guarda && guarda.unita && [riga(guarda.unita), regolaSegno(guarda.unita), portaPegno(guarda.unita)], dritta].flat(), bot(azione('bandiera', 'Si combatte', inizia, 'rosso'), sel && azione('indietro', 'Lascia', lascia)));
    }
    if (fase === 'scelto') {
      const q = vicina();
      return mostra([riga(sel), armi()], bot(azione('spada', q ? 'Agisci qui' : 'Agisci da qui', () => { apriAzione(); }, q ? '' : 'oro'), q && azione('campana', 'Alla campana', async () => { await muovi(q.c.x, q.c.y); apriAzione(); }, 'oro'), azione('indietro', 'Lascia', lascia)));
    }
    if (fase === 'azione') {
      const b = [], bz = bersagli(sel), feriti = curabili(sel), amico = st.unita.find(u => R.convincibile(st, sel, u)), vicini = R.copribili(st, sel), qui = campane.length && R.allaCampana(st, sel); let nota = null;
      if (bz.length) b.push(azione(R.ARMI[sel.armi[R.attiva(sel)]].tipo, 'Attacca', () => scegliBersaglio(bz[0]), 'rosso'));
      if (qui) {
        const n = R.udita(st, sel).filter(o => o.lato !== sel.lato).length, muta = R.campanaMuta(st), k = R.COSTANTI.rintocco; b.push(Object.assign(azione(st.bussa ? 'pugno' : 'campana', st.bussa ? 'Bussa' : 'Suona', () => agisci(() => R.suona(st, sel)), 'oro'), { disabled: !n || !!muta }));
        if (st.sceglie && !st.bussa) b.push(Object.assign(azione('pugno', 'Bussa', () => agisci(() => R.suona(st, sel, true)), 'oro'), { disabled: !n || !!muta }));
        nota = el('p', { className: 'suggerimento' }, st.bussa ? (muta ? `Aspetta che rispondano: si potrà bussare tra ${muta === 1 ? 'un turno' : muta + ' turni'}.` : n ? `Bussa tre volte: ${n === 1 ? 'un nemico' : n + ' nemici'} di Bruma nel cerchio d’oro si ferma${n === 1 ? '' : 'no'} ad ascoltare e per questo turno non attacca${n === 1 ? '' : 'no'}. Alla terza volta se ne va; i capi restano.` : `Nessuna creatura di Bruma entro ${k.raggio} caselle.`) : muta ? `La campana vibra ancora: si potrà suonare tra ${muta === 1 ? 'un turno' : muta + ' turni'}.` : n ? `Suona: toglie ${R.rintocco(sel)} di vita alla Bruma nel cerchio d’oro (${n === 1 ? 'un nemico' : n + ' nemici'}).${st.sceglie ? ' Bussa: per un turno si ferma ad ascoltare. Alla terza volta se ne va, i capi no.' : ''}` : `Nessuna creatura di Bruma entro ${k.raggio} caselle. Aspetta qui che si avvicinino.`);
      }
      if (amico) b.push(azione('parla', 'Parla con ' + nome(amico), () => agisci(() => R.parla(st, sel, amico)), 'oro'));
      feriti.slice(0, 3).forEach(f => b.push(azione('cura', `${feriti.length > 1 ? '' : 'Cura '}${nome(f)} +${Math.min(R.rende(f, R.potereCura(sel, st), st), f.stat.pv - f.pv)}`, () => agisci(() => R.cura(st, sel, f)), 'verde')));
      if (sel.pozioni > 0 && sel.pv < sel.stat.pv) b.push(azione('pozione', `Pozione ${sel.pozioni}`, () => agisci(() => R.bevi(st, sel))));
      if (vicini.length) b.push(azione('scudo', vicini.length > 1 || b.length > 1 ? 'Copri' : 'Copri ' + nome(vicini[0]), () => { if (vicini.length === 1) return copri(vicini[0]); fase = 'copri'; ui(); }));
      b.push(azione('attesa', 'Aspetta', attendi), azione('indietro', 'Indietro', annulla, 'indietro'));
      if (!nota) nota = allerta(sel.x, sel.y, sel);
      return mostra([nota, riga(sel), sel.armi.length > 1 && armi()], bot(...b));
    }
    if (fase === 'copri') {
      const n = R.segno(sel) === 'scudo' ? 'i prossimi due colpi' : 'il prossimo colpo';
      return mostra([el('p', { className: 'suggerimento' }, `${nome(sel)} resta accanto e prende ${n} al suo posto. Chi copre?`), riga(sel)], bot(...R.copribili(st, sel).slice(0, 4).map(o => azione('scudo', nome(o), () => copri(o), 'oro')), azione('indietro', 'Indietro', () => { fase = 'azione'; ui(); }, 'indietro')));
    }
    if (fase === 'previsione') {
      const scelto = bers, p = R.previsione(st, sel, scelto), davanti = p.copre && R.trova(st, p.copre);
      return anteprima(p, davanti || scelto, davanti);
    }
    function anteprima(p, bers, davanti) {
      const resta = R.resto(bers, p.a, st), mio = p.d && (p.a.danno < bers.pv || resta) ? R.resto(sel, p.d, st) : sel.pv;
      const nota = davanti ? ['male', `Si mette davanti ${nome(davanti)}`] : !p.d && R.ha(sel, 'guanto', st) ? ['bene', 'Non può rispondere'] : p.a.salvo ? ['male', 'Protetto: nessun danno'] : p.a.para ? ['male', 'Il fazzoletto ferma un colpo'] : R.dist(sel, bers) === 1 && R.sa(bers, 'rovo', st) ? ['male', 'Punge chi lo colpisce: −3'] : p.a.muro ? ['male', 'Muro: danno a metà'] : p.a.eff ? ['bene', 'Efficace!'] : p.a.tri ? [p.a.tri > 0 ? 'bene' : 'male', R.SEGNI[R.segno(p.a.tri > 0 ? sel : bers)].testo] : R.inCoppia(st, sel, p.armaA) ? ['bene', `Con ${nomeDi(p.armaA.con)}: +${R.COSTANTI.coppia}`] : R.insieme(st, sel).length ? ['bene', `${R.PEGNI[R.insieme(st, sel)[0]].nome}: in due`] : p.a.legame ? ['bene', `Legame +${p.a.legame * 5}`] : ['', 'contro'];
      const parte = (u, x, poi, w) => el('div', { className: 'parte ' + u.lato }, el('div', { className: 'capo' }, busto(u), el('div', {}, el('b', { className: 'nome' }, D.bollo(R.segno(u), u.lato), nome(u)), barra(u, poi), el('div', { className: 'conto' }, String(u.pv), ' › ', el('b', { className: poi ? '' : 'zero' }, String(poi))))),
        x ? el('div', { className: 'tre' }, [['Danno', x.para ? (x.volte > 1 ? '0+' + x.danno : 0) : x.volte > 1 ? (x.primo ? `${x.danno}+${x.danno - x.primo}` : x.danno + '×2') : x.danno], ['Mira', x.mira + '%'], ['Critico', x.crit + '%']].map(([k, n]) => el('span', {}, el('small', {}, k), el('b', {}, n)))) : el('div', { className: 'tre muto' }, w ? 'Non risponde' : 'Disarmato'));
      return mostra([el('div', { className: 'scontro' }, parte(sel, p.a, mio, p.armaA), parte(bers, p.d, resta, p.armaD), el('span', { className: 'esito ' + nota[0] }, nota[1])), sel.armi.length > 1 && armi()],
        bot(azione(p.armaA.tipo, 'Attacca!', combatti, 'rosso'), azione('indietro', 'Indietro', () => { fase = 'azione'; sel.arma = origine.arma; lasciaBersaglio(); zonaBersagli(); ui(); })));
    }
    if (fase === 'scosta') return mostra([riga(sel), el('p', { className: 'suggerimento' }, 'Puoi spostarti ancora di 2 caselle.')], bot(azione('attesa', 'Resta qui', () => finisciScosta(), 'oro')));
    const pronti = st.unita.filter(u => u.lato === 'noi' && !u.fatto).length;
    const nemici = st.unita.filter(u => u.lato === 'loro').length, t = guarda && !guarda.unita && R.terreno(st, guarda.x, guarda.y);
    const info = guarda && guarda.unita ? [riga(guarda.unita), regolaSegno(guarda.unita), capoMossa(guarda.unita, true), R.protetto(st, guarda.unita) ? el('p', { className: 'suggerimento' }, `Davanti c’è ${nome(R.trova(st, guarda.unita.difeso))}: finché è in piedi, qui i colpi non fanno danno.`) : st.unita.filter(o => o.difeso === guarda.unita.id && R.protetto(st, o)).map(o => el('p', { className: 'suggerimento' }, `Fa da scudo a ${nome(o)}: se cade, il capo resta scoperto.`))[0], guarda.unita.multa && el('p', { className: 'suggerimento' }, 'In multa: niente pegno e 3 danni in meno. Si toglie finendo il turno a più di tre caselle da chi l’ha scritta.'), guarda.unita.fiacco && el('p', { className: 'suggerimento' }, 'Segnato dalla penna rossa: fa 3 danni in meno fino alla fine del suo prossimo turno.'), guarda.unita.brucia && el('p', { className: 'suggerimento' }, 'Brucia: a fine turno perde 3 di vita.'), R.nelMuro(st, guarda.unita) && el('p', { className: 'suggerimento' }, 'Nel muro: si fa male la metà, salvo con l’incanto o se è preso da due lati.'), portaPegno(guarda.unita)]
      : t ? [el('div', { className: 'unita luogo' }, el('span', { className: 'busto' }, (() => { const c = D.tela(32, 32); c.getContext('2d').drawImage(D.mappa(largo.slice(guarda.y + FY - 1, guarda.y + FY + 2).map(r => r.slice(guarda.x + FX - 1, guarda.x + FX + 2))), -32, -32); return c; })()), el('span', { className: 'chi' }, el('span', { className: 'targa' }, el('b', { className: 'px' }, t.nome)), el('span', { className: 'dati' }, t.costo > 90 ? el('span', { className: 'dato' }, 'Non si passa') : [dato('piede', 'Costo', t.costo), dato('', 'Schivata', '+' + t.schiva), dato('scudo', 'Difesa', '+' + t.dif), t.cura ? dato('cura', '', 'Cura ogni turno') : null]))), t && allerta(guarda.x, guarda.y)]
      : null;
    const oro = azione('clessidra', String(st.clessidre), riavvolgi, 'stretto'); oro.disabled = !foto.length || !st.clessidre; oro.setAttribute('aria-label', `Clessidra: torna indietro di una mossa, ne restano ${st.clessidre}`);
    const passa = azione('bandiera', 'Fine turno', () => pronti ? conferma('Finire il turno?', `${pronti === 1 ? 'Un compagno può' : pronti + ' compagni possono'} ancora agire.`, 'Fine turno', turnoNemico) : turnoNemico(), pronti ? '' : 'rosso'), pezzi = [ruota(pronti, nemici), oro, passa];
    mostra(info, el('div', { className: 'riposo' }, ...(Opz.mano === 'sx' ? pezzi.reverse() : pezzi)));
  }
  // Che cosa succede su una casella segnata.
  function allerta(x, y, chi) {
    const u = st.unita.find(u => u.avviso && u.avviso.celle.some(c => c[0] === x && c[1] === y)), s = R.segnoIn(st, x, y), n = u && u.avviso.danno;
    const arriva = R.orme(st).find(o => o.x === x && o.y === y), tieni = R.tenute(st).find(t => t.x === x && t.y === y);
    if (arriva) return el('p', { className: 'suggerimento' }, chi ? 'Orme: chi arriva di qui dovrà aspettare un turno, finché il posto è occupato.' : arriva.atteso ? 'Orme: alla fine del turno arriva qualcuno, anche se il posto è occupato.' : `Orme: alla fine del turno da qui arriva ${bruma(arriva) ? 'qualcosa' : 'qualcuno'}. Occupa la casella e lo fermi per un turno.`);
    if (tieni) return el('p', { className: 'suggerimento' }, `${tieni.nome}: non lasciare che un nemico si fermi qui, o lo perdi. Persi tutti, è finita. I tuoi non possono starci sopra: mettili accanto.`);
    const tipo = u && u.avviso.tipo, m = chi ? R.pericolo(st, chi, x, y) : n;
    const t = tipo === 'multa' ? (chi && u.avviso.multe.includes(chi.id) ? `Qui la multa arriva: a fine turno ${nome(chi)} deve stare a più di tre caselle.` : chi ? '' : `L’ufficio di ${nome(u)}: la multa vale solo qui dentro.`) : tipo === 'muro' ? (chi ? 'Posto occupato: qui la guardia non arriva.' : 'Qui si mette una guardia a fine turno. Occupa la casella e il muro resta aperto.') : tipo === 'tana' ? (chi ? 'Uscita chiusa: chi scava resta dov’è.' : `Da qui sbuca ${nome(u)} a fine turno. Occupa la casella e resta dov’è.`) : tipo === 'coro' ? (chi ? 'Posto occupato: da qui non esce nessuno.' : 'Da qui esce uno spettro a fine turno, se il posto è libero.') : u && (m || !chi) ? `${R.MOSSE[u.mossa].qui} a fine turno: −${m} di vita${chi ? ' a ' + nome(chi) : ' a chi ci resta'}${tipo === 'scavo' ? ', che salta il turno dopo' : tipo === 'carica' && (!chi || R.segno(chi) === 'scudo') ? (chi ? ', e la carica si ferma' : '. Uno Scudo la ferma') : tipo === 'rintocco' && !chi ? '. Dietro un muro o una cassa si è al riparo' : ''}.` : s && s.tipo === 'scavo' ? 'Buca: attraversarla costa un passo in più.' : s ? (s.tipo === 'sbarra' ? 'La sbarra è giù: si riapre a fine turno.' : s.tipo === 'fuoco' ? 'Fuoco: costa un passo in più, e chi si ferma perde 3 di vita. I fuochisti non si bruciano.' : 'Spine: costano un passo in più, e chi si ferma perde 3 di vita.') : '';
    return t ? el('p', { className: 'suggerimento' }, t) : null;
  }
  const bersagli = u => st.unita.filter(o => o.lato !== u.lato && u.armi.some(a => R.aTiro(u, R.ARMI[a], R.dist(u, o)))).sort((a, b) => a.pv - b.pv);
  const curabili = u => R.potereCura(u) ? st.unita.filter(o => o.lato === u.lato && o.id !== u.id && o.pv < o.stat.pv && R.dist(o, u) <= R.raggioCura(u)).sort((a, b) => a.pv / a.stat.pv - b.pv / b.stat.pv) : [];
  // Caselle raggiunte dall'arma in mano partendo dai posti dati. I muri vuoti non contano.
  function portata(posti) {
    const w = R.arma(sel), cura = w && w.tipo === 'cura', p = cura ? { min: 1, max: R.raggioCura(sel) } : R.portata(sel, w), out = new Set();
    for (const q of posti) for (let dx = -p.max; dx <= p.max; dx++) for (let dy = -p.max; dy <= p.max; dy++) { const d = Math.abs(dx) + Math.abs(dy), x = q.x + dx, y = q.y + dy; if (d < p.min || d > p.max || x < 0 || y < 0 || x >= st.w || y >= st.h) continue; if (R.terreno(st, x, y).costo > 90 && !R.unitaIn(st, x, y)) continue; out.add(chiave(x, y)); }
    return { colpi: cura ? new Set() : out, cure: cura ? out : new Set() };
  }
  function zonaMossa() { zone = Object.assign(vuota(), { muovi: new Set(Object.keys(reach).filter(k => reach[k].libera)) }, portata(Object.values(reach).filter(p => p.libera))); }
  function zonaBersagli() {
    zone = Object.assign(vuota(), portata([sel])); const k = R.COSTANTI.rintocco.raggio;
    if (campane.length && R.allaCampana(st, sel) && !R.campanaMuta(st)) for (let y = 0; y < st.h; y++) for (let x = 0; x < st.w; x++) if (R.dist(sel, { x, y }) <= k) zone.suono.add(chiave(x, y));
  }
  const visibili = set => new Set([...set].filter(k => { const [x, y] = k.split(',').map(Number); return R.terreno(st, x, y).costo <= 90 || R.unitaIn(st, x, y); }));
  function ricalcola() { minacce = null; if (mostraMinacce) { minacce = new Set(); st.unita.filter(u => u.lato === 'loro').forEach(u => visibili(R.minaccia(st, u, u.ia === 'fermo')).forEach(k => minacce.add(k))); } }

  // ---------- comandi ----------
  function scegli(u) {
    sel = u; origine = { x: u.x, y: u.y, arma: u.arma }; reach = R.raggiungibili(st, u); fase = 'scelto'; guarda = null;
    zonaMossa(); v(u).anim = 'walk'; ui();
  }
  function lascia() { if (sel) { v(sel).anim = 'idle'; } sel = bers = null; fase = 'libero'; zone = vuota(); ui(); }
  function annulla() { const u = sel; Object.assign(u, origine); Object.assign(v(u), { x: u.x, y: u.y, anim: 'idle' }); lascia(); scegli(u); }
  let apertoIl = 0; // per non scambiare un doppio tocco sulla casella d'arrivo con un «aspetta»
  const lasciaBersaglio = () => { bers = null; };
  const attendi = () => agisci(() => R.attendi(st, sel)), copri = o => agisci(() => R.copri(st, sel, o));
  function apriAzione() { fase = 'azione'; apertoIl = performance.now(); v(sel).anim = 'idle'; zonaBersagli(); ui(); }
  async function cammina(u, passi) {
    const q = v(u); q.anim = passi.length > 4 ? 'run' : 'walk'; const ms = Opz.veloce ? 55 : passi.length > 4 ? 90 : 110; // le strade lunghe si fanno di corsa
    for (let i = 1; i < passi.length && vivo; i++) {
      const [x0, y0] = passi[i - 1], [x, y] = passi[i]; if (x !== x0) q.gira = x < x0; if (!Opz.veloce || i % 2) Suono.passo(D.suolo(st.righe, x, y));
      if (FERMO) { q.x = x; q.y = y; continue; }
      const t0 = performance.now(); let p = 0; while (p < 1 && vivo) { await new Promise(requestAnimationFrame); p = Math.min(1, (performance.now() - t0) / ms); q.x = x0 + (x - x0) * p; q.y = y0 + (y - y0) * p; }
    }
    q.anim = 'idle';
  }
  async function muovi(x, y) { occupato = true; ui(); zone = vuota(); await cammina(sel, R.percorso(reach, x, y)); sel.x = x; sel.y = y; occupato = false; }
  function scegliBersaglio(o) {
    bers = o; fase = 'previsione'; const r = R.dist(sel, o), ok = i => { const w = R.ARMI[sel.armi[i]]; return w && R.aTiro(sel, w, r); };
    const corpo = R.daVicino(st, sel, o); if (corpo >= 0) { sel.arma = corpo; avviso(`${nome(sel)} impugna: ${R.ARMI[sel.armi[corpo]].nome}`); } // accanto non si tira: dal riquadro si può sempre cambiare
    if (!ok(sel.arma)) sel.arma = sel.armi.findIndex((a, i) => ok(i));
    zone = Object.assign(vuota(), { colpi: new Set([o.x + ',' + o.y]) }); v(sel).gira = o.x < sel.x || (o.x === sel.x && v(sel).gira); ui();
  }
  function scatta() { // stato prima della mossa, con l'unità ancora al punto di partenza
    const c = R.copia(st), u = sel && c.unita.find(o => o.id === sel.id); if (u) Object.assign(u, origine); foto.push(c); if (foto.length > 40) foto.shift();
  }
  async function agisci(f) { if (occupato || !sel) return; scatta(); occupato = true; zone = vuota(); const u = sel; const ev = f(); scontro = ev.duello || null; v(u).anim = 'idle'; sel = bers = null; fase = 'libero'; ui(); await racconta(ev); dopo(); }
  const combatti = () => { if (occupato || !sel || !bers) return; const a = sel, d = bers, pr = [R.copia(a), R.copia(R.copertoDa(st, d) || d)]; return agisci(() => { const ev = R.attacca(st, a, d, a.arma); ev.duello = pr; if (R.puoScostarsi(st, a)) slancio = a.id; return ev; }); };
  let slancio = null; // chi ha la fune da carro, dopo il colpo, ha ancora due passi
  async function finisciScosta(x, y) { const u = sel; if (x !== undefined) { occupato = true; zone = vuota(); ui(); await cammina(u, R.percorso(reach, x, y)); R.scosta(st, u, x, y); } lascia(); return dopo(); }
  async function dopo() {
    occupato = false; ricalcola(); const s = slancio && R.trova(st, slancio); slancio = null; if (st.esito) return finita(); salva(st);
    if (s) { sel = s; origine = { x: s.x, y: s.y, arma: s.arma }; reach = R.cammini(st, s, 2); if (Object.values(reach).filter(p => p.libera).length > 1) { fase = 'scosta'; zone = Object.assign(vuota(), { muovi: new Set(Object.keys(reach).filter(k => reach[k].libera)) }); return ui(); } sel = null; }
    ui(); if (Opz.passa && st.unita.filter(u => u.lato === 'noi').every(u => u.fatto)) turnoNemico(); }

  // Un dialogo sulla mappa: la vista va su chi parla, il testo prende il posto dei comandi. Non parte se chi lo apre non è in campo.
  async function parlano(ev, altri) {
    const gente = [...st.unita, ...(altri || [])], trova = n => gente.find(u => R.chiamato(u, n)), noti = [...camp.eroi, ...(mappaCamp.nemici || []).filter(n => n.nome), ...(mappaCamp.scorta || [])];
    const voci = d => E.parse('=== d\n' + d.testo).story.scenes.d.items.filter(i => i.type === 'text'), manca = it => it.speaker && !trova(it.speaker) && noti.some(u => R.chiamato(u, it.speaker));
    const d = vivo && R.battuta(st, camp, ev, d => { const l = voci(d); return l.length && !manca(l[0]); }); if (!d) return;
    const prima = occupato; occupato = true; guarda = null; zone = vuota(); ui(); let salta = false;
    const dette = voci(d).filter(i => !manca(i)); let i = 0;
    for (const it of dette) { if (salta || !vivo) break; await dice(it, it.speaker && trova(it.speaker), () => { salta = true; }, trattoDi(dette, i++)); }
    parlante = prosegui = riquadro = null; occupato = prima; if (vivo) ui();
  }
  // Il riquadro resta lo stesso finché parla la stessa persona: cambia solo il testo, e il segno dice se continua lei.
  let riquadro = null, viaOra = null, duella = false; // duella: durante uno scontro la visuale non insegue chi parla
  function dice(it, u, basta, tratto) {
    return new Promise(fine => {
      parlante = u || null; if (u && !duella) centra(v(u).x, v(u).y, true);
      const chi = u && u.nome.length <= 24 ? u.nome : it.speaker, stesso = riquadro && riquadro.isConnected && riquadro.chi === (it.speaker || '') && it.speaker;
      const b = stesso ? riquadro : el('div', { role: 'button', tabIndex: 0, className: 'parlato ' + (u ? u.lato : 'nessuno'), onclick: () => prosegui && prosegui(), onkeydown: e => { if (frecce(e, b.querySelector('.detto'))) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (prosegui) prosegui(); } } }, u && busto(u, it.expr), el('span', { className: 'dentro' }, chi && el('b', { className: 'px' }, chi), el('span', { className: 'detto' })), el('span', {}));
      b.chi = it.speaker || ''; b.setAttribute('aria-label', (chi ? chi + ': ' : '') + it.text); b.classList.remove('finita'); b.lastChild.replaceWith(segnoDi(tratto || [1, 1]));
      if (stesso && u && (b.espr || '') !== (it.expr || '')) b.firstChild.replaceWith(busto(u, it.expr)); b.espr = it.expr;
      if (!stesso) { riquadro = b; pan.dataset.fase = 'dialogo'; mostra(b, el('div', { className: 'bottoni' }, el('p', { className: 'nota' }, 'Tocca per continuare'), azione('', 'Salta', () => { basta(); if (viaOra) viaOra(); }))); }
      const scritto = scrittura(b.querySelector('.detto'), it.text, () => b.classList.add('finita'), it.speaker, () => { const c = b.querySelector('.busto'); if (c) { c.classList.remove('scossa'); void c.offsetWidth; c.classList.add('scossa'); } }), orologio = setInterval(() => { if (!vivo) via(); }, 200);
      const via = viaOra = () => { clearInterval(orologio); scritto.ferma(); prosegui = viaOra = null; fine(); };
      prosegui = () => { if (!scritto.finito()) scritto.completa(); else via(); };
      if (u && !duella) centra(v(u).x, v(u).y, true); b.focus({ preventScroll: true });
    });
  }
  function riletti() { // i dialoghi già sentiti in questa battaglia
    const l = R.dialoghiDi(st, camp), righe = (st.detti || []).map(k => (l.find(x => x[0] === k) || [])[1]).filter(Boolean).flatMap(d => E.parse('=== d\n' + d.testo).story.scenes.d.items.filter(i => i.type === 'text'));
    foglio('Dialoghi', el('div', { className: 'pila' }, righe.length ? righe.map(i => el('p', { style: 'margin:0' }, i.speaker && el('b', {}, i.speaker + ': '), i.text)) : el('p', {}, 'Qui nessuno ha ancora parlato.')), btn('Chiudi', chiudi, 'si'));
  }

  // Un gesto che dura un momento e poi torna fermo, se nel frattempo non ha fatto altro.
  function gesto(u, anim, dura) { const q = v(u); if (FERMO || !q) return; q.anim = anim; q.t = 0; setTimeout(() => { if (q.anim === anim) q.anim = 'idle'; }, dura || S.ANIMS[anim].frames * S.ANIMS[anim].ms + 160); }
  async function racconta(ev) {
    scontro = ev.duello || null;
    if (ev.some(e => e.tipo === 'suona')) await parlano({ quando: 'suona', chi: st.unita.filter(u => ev.some(e => e.id === u.id)) });
    for (const e of ev) if (e.tipo === 'davanti') { const c = R.trova(st, e.id) || (ev.duello || [])[1]; if (c) { lampo(v(c).x, v(c).y, 'Copre!', '#c9d6f2'); avviso(`${nome(c)} si mette davanti`); await attesa(Opz.veloce ? 200 : 550); } }
    if (ev.duello) {
      const [a, d] = ev.duello; duella = true; inquadra(a, d); await parlano({ quando: 'scontro', chi: [a, d] }, [a, d]); await duello(a, d, ev); scontro = null; if (!vivo) return;
      for (const u of [a, d]) if (!R.trova(st, u.id)) { const q = v(u); ombre.push({ x: q.x, y: q.y, cod: codice(u), gira: q.gira, t: 0 }); setTimeout(() => ombre.shift(), 900); Suono.fai('caduta'); await attesa(FERMO ? 0 : Opz.veloce ? 200 : 450); if (u.finto) avviso('Era solo un’eco: quello vero è l’altro'); else if (!u.eco) await parlano({ quando: 'cade', chi: [u] }, [u]); }
      for (const x of [a, d]) { const u = R.trova(st, x.id); if (u && u.pv <= u.stat.pv / 2) await parlano({ quando: 'ferito', chi: [u] }); }
      duella = false;
    }
    for (const x of st.presi || []) if (!x.detto) { x.detto = 1; Suono.fai('monete', .6); avviso(`${x.chi} lascia: ${R.PEGNI[x.pegno].nome}`); await attesa(Opz.veloce ? 350 : 900); }
    for (const e of ev) {
      if (e.tipo === 'carro') { const u = R.trova(st, e.id) || (ev.find(s => s.tipo === 'salvo' && s.chi.id === e.id) || {}).chi; if (!u) continue; const via = !R.trova(st, u.id); if (via) st.unita.push(u); centra(u.x, u.y, true); await cammina(u, e.strada); if (via) st.unita = st.unita.filter(o => o !== u); continue; }
      if (e.tipo === 'salvo') { lampo(e.chi.x, e.chi.y, 'Salvo', '#8dffc0'); avviso(`${nome(e.chi)} è al sicuro`); testa(); await attesa(Opz.veloce ? 250 : 700); await parlano({ quando: 'salvo', chi: [e.chi] }, [e.chi]); continue; }
      if (e.tipo === 'suona') { const u = R.trova(st, e.id); if (!u) continue; Suono.fai(e.bussa ? 'botta' : 'campana', .9); centra(u.x, u.y, true); if (!FERMO) onde.push({ x: u.x, y: u.y, t: 0 }); await attesa(Opz.veloce ? 200 : 500); continue; }
      if (e.tipo === 'tocco') { const o = mappaCamp.campana || st.obiettivo, x = o.x || 0, y = o.y || 0; centra(x, y, true); if (!FERMO) onde.push({ x, y, t: 0 }); avviso('La campana suona'); Suono.fai('campana'); ui(); await attesa(Opz.veloce ? 250 : 800); await parlano({ quando: 'tocco' }); continue; }
      if (e.tipo === 'apre') { avviso('Si fanno da parte'); testa(); await attesa(Opz.veloce ? 250 : 700); await parlano({ quando: 'apre' }, e.chi); continue; }
      if (e.tipo === 'copre') { const u = R.trova(st, e.id), o = R.trova(st, e.chi); if (u && o) { lampo(o.x, o.y, 'Coperto', '#c9d6f2'); Suono.fai('botta', .25); avviso(`${nome(u)} copre ${nome(o)}`); await attesa(Opz.veloce ? 150 : 450); } continue; }
      if (e.tipo === 'sveglio') { const u = R.trova(st, e.id); if (u) { lampo(u.x, u.y, '!', '#ffb13d'); avviso(`${nome(u)} non resta più fermo`); await attesa(Opz.veloce ? 200 : 600); } continue; }
      if (e.tipo === 'andato') { const o = e.chi, q = v(o); lampo(q.x, q.y, 'Se ne va', '#8dffc0'); ombre.push({ x: q.x, y: q.y, cod: codice(o), gira: q.gira, t: 0 }); setTimeout(() => ombre.shift(), 900); await attesa(FERMO ? 0 : 260); continue; }
      if (e.tipo === 'tappato') { const u = R.trova(st, e.id); if (u) { centra(u.x, u.y, true); lampo(u.x, u.y, 'Fermi!', '#8dffc0'); avviso(`${nome(u)} sbarra il passo: chi arrivava aspetta un turno`); await attesa(Opz.veloce ? 250 : 700); } continue; }
      if (e.tipo === 'persa') { centra(e.x, e.y, true); lampo(e.x, e.y, 'Perso', '#ffb0a0'); Suono.fai('gong', .5); avviso(`${e.cosa}: perduto`); testa(); await attesa(Opz.veloce ? 300 : 900); continue; }
      if (e.tipo === 'ascolta') { const o = R.trova(st, e.id), q = o && v(o); if (q) lampo(q.x, q.y, 'Ascolta', '#8dffc0'); await attesa(FERMO ? 0 : 160); continue; }
      if (e.tipo === 'spento') { const o = e.chi, q = v(o); q.colpito = 340; lampo(q.x, q.y, e.danno, '#ffe08a'); if (e.cade) { ombre.push({ x: q.x, y: q.y, cod: codice(o), gira: q.gira, t: 0 }); setTimeout(() => ombre.shift(), 900); } await attesa(FERMO ? 0 : 160); continue; }
      if (e.tipo === 'svolta') { const u = R.trova(st, e.id); if (!u) continue; Suono.fai('gong', .7); centra(u.x, u.y, true); if (e.falso) { const f = R.trova(st, e.falso); for (const w of [u, f]) if (w) { Object.assign(v(w), { x: w.x, y: w.y, anim: 'idle', colpito: 340 }); lampo(w.x, w.y, '?', '#e7d3f2'); } } else lampo(u.x, u.y, '!', '#ffb13d'); v(u).colpito = 340; await attesa(Opz.veloce ? 300 : 800); await parlano({ quando: 'svolta', chi: [u] }); avviso(R.MOSSE[u.mossa].svolta.replace('A metà vita', nome(u)).split('. ')[0]); ui(); continue; }
      if (e.tipo === 'annuncio') { const u = R.trova(st, e.id), g2 = e.chi && R.trova(st, e.chi); if (!u) continue; Suono.fai('corno', .3); inquadra(...(u.avviso && !['multa', 'rintocco'].includes(e.cosa) ? u.avviso.celle.map(([x, y]) => ({ x, y })) : []), ...(u.avviso && u.avviso.multe || []).map(i => R.trova(st, i)), g2, u); await parlano({ quando: 'annuncio', chi: [u] }); avviso(e.cosa === 'seguace' ? `${nome(g2)} fa da scudo a ${nome(u)}` : e.cosa === 'conto' ? `${nome(u)} conta: ${e.conto}` : e.cosa === 'rintocco' ? 'Sta per suonare: al riparo!' : e.cosa === 'multa' ? `${nome(u)} vuole multare ${u.avviso.multe.map(i => nome(R.trova(st, i))).join(' e ')}` : g2 ? `${nome(g2)} agirà due volte` : e.cosa === 'respinge' ? `${nome(u)} sta per ricacciare chi gli è vicino` : e.cosa === 'tana' ? `${nome(u)} scava un cunicolo: occupa l’uscita` : e.cosa === 'coro' ? `${nome(u)} chiama: occupa le caselle` : e.cosa === 'muro' ? `${nome(u)} serra i ranghi` : e.oltre ? 'Il fuoco si allarga' : e.cosa === 'fuoco' ? `${nome(u)} accende il fuoco` : `${nome(u)} prepara: ${R.MOSSE[u.mossa].nome}`); ui(); await attesa(Opz.veloce ? 300 : 900); continue; }
      if (e.tipo === 'mossa') { const u = R.trova(st, e.id), g2 = e.chi && R.trova(st, e.chi); if (!u) continue; inquadra(...(e.cosa === 'rintocco' ? [] : e.celle || []).map(([x, y]) => ({ x, y })), g2, u); Suono.fai(e.cosa === 'ordine' ? 'corno' : e.cosa === 'rintocco' ? 'campana' : 'botta', .6); if (e.cosa === 'rintocco' && !FERMO) onde.push({ x: u.x, y: u.y, t: 0 }); lampo((g2 || u).x, (g2 || u).y, g2 ? 'Due volte!' : { sbarra: 'Chiuso!', respinge: 'Indietro!', spine: 'Kss!', scavo: 'Crolla!', tana: 'Giù!', chiusa: 'Bloccato', carica: 'Carica!', coro: 'Venite', muro: 'Serrate!', fuoco: 'Brucia!', multa: 'Multa!', vuoto: 'Assente', rintocco: 'Dong!' }[e.cosa], '#ffb13d'); await attesa(Opz.veloce ? 250 : 700); continue; }
      if (e.tipo === 'sbuca') { const u = R.trova(st, e.id), q = v(u); q.anim = 'idle'; Object.assign(q, { x: e.a[0], y: e.a[1], colpito: 340 }); Suono.fai('botta', .5); centra(u.x, u.y, true); lampo(u.x, u.y, 'Su!', '#ffb13d'); await attesa(Opz.veloce ? 200 : 600); continue; }
      if (e.tipo === 'corre') { const u = R.trova(st, e.id); if (u) await cammina(u, e.strada); continue; }
      if (e.tipo === 'eco') { const u = R.trova(st, e.id); if (!u) continue; centra(u.x, u.y, true); v(u).colpito = 340; lampo(u.x, u.y, 'Eccoci', '#e7d3f2'); ui(); await attesa(Opz.veloce ? 200 : 500); continue; }
      if (e.tipo === 'multato' || e.tipo === 'saldata') { const u = R.trova(st, e.id), via = e.tipo === 'saldata'; if (u) { lampo(u.x, u.y, via ? 'Libero' : 'Multa', via ? '#8dffc0' : '#ffb13d'); avviso(via ? `${nome(u)}: la multa non vale più` : `${nome(u)} è in multa: niente pegno, e colpisce più piano`); ui(); await attesa(Opz.veloce ? 200 : 700); } continue; }
      if (e.tipo === 'sepolto') { const u = R.trova(st, e.id); if (u) { lampo(u.x, u.y, 'Fermo', '#ffb13d'); avviso(`${nome(u)} esce dalla buca: salta questo turno`); ui(); await attesa(Opz.veloce ? 250 : 800); } continue; }
      if (e.tipo === 'urto') { const u = R.trova(st, e.id); if (!u) continue; const q = v(u); q.colpito = 340; lampo(q.x, q.y, e.danno, '#ffb0a0'); if (e.ferma) avviso(`${nome(u)} ferma la carica`); ui(); await attesa(Opz.veloce ? 120 : 320); continue; }
      if (e.tipo === 'spinta') { const u = R.trova(st, e.id); if (u) await cammina(u, e.strada); continue; }
      if (e.tipo === 'scosta') { const u = R.trova(st, e.id); if (u) await cammina(u, e.strada); continue; }
      if (e.tipo === 'tiene' || e.tipo === 'riflesso') { const u = R.trova(st, e.id); if (!u) continue; const q = v(u); if (e.tipo === 'tiene') { lampo(q.x, q.y, 'Tiene!', '#ffe08a'); avviso(`${nome(u)} resta in piedi con 1 di vita`); } else { q.colpito = 340; lampo(q.x, q.y, e.danno, '#cfe6ff'); avviso(e.cosa === 'rovo' ? `Il rovo punge ${nome(u)}` : `Il vetro rimanda ${e.danno} danni`); } ui(); await attesa(Opz.veloce ? 250 : 650); continue; }
      if (e.tipo === 'parato' || e.tipo === 'segnato' || e.tipo === 'ancora') {
        const u = R.trova(st, e.id); if (!u) continue; const t = { parato: ['Parato!', '#cfe6ff', `${nome(u)}: il fazzoletto ferma il colpo`], fiacco: ['Segnato', '#ffb0a0', `${nome(u)} fa 3 danni in meno`], brucia: ['Brucia', '#ffb13d', `${nome(u)} brucia fino a fine turno`], ancora: ['Ancora!', '#ffe08a', `${nome(u)} può agire ancora`] }[e.cosa || e.tipo];
        lampo(u.x, u.y, t[0], t[1]); avviso(t[2]); ui(); await attesa(Opz.veloce ? 200 : 600); continue;
      }
      const u = R.trova(st, e.id || e.a);
      if (e.tipo === 'cura' && e.quanto) { const chi = e.da && e.da !== e.a && R.trova(st, e.da); if (chi) gesto(chi, 'cast'); u && centra(u.x, u.y, true); lampo(u.x, u.y, '+' + e.quanto, '#8dffc0'); avviso(`${nome(u)} recupera ${e.quanto} di vita`); Suono.fai('cura', .8); ui(); await attesa(Opz.veloce ? 250 : 600); }
      if (e.tipo === 'unito') { delete viste[e.id]; await parlano({ quando: 'parla', chi: [u] }); avviso(`${nome(u)} combatte con te: dal prossimo turno decidi tu le sue mosse`); Suono.fai('unito', .7); await attesa(900); }
      if (e.tipo === 'arriva') { centra(u.x, u.y, true); avviso(`Rinforzi nemici: ${nome(u)}`); Suono.fai('corno', .4); await attesa(Opz.veloce ? 350 : 750); }
      if (e.tipo === 'exp' && e.livello && u) gesto(u, 'sorriso', 1200);
      if (e.tipo === 'exp' && e.livello && u) await new Promise(r => {
        Suono.fai('livello', .8);
        foglio(`${nome(u)} sale al livello ${e.livello}`, el('div', { className: 'scheda' }, Sprite.volto(u), el('div', { className: 'stat', style: 'grid-template-columns:1fr 1fr;font-size:16px' }, R.STAT.map(k => el('span', {}, el('span', {}, R.NOMI_STAT[k]), el('b', { style: e.su[k] ? 'color:var(--rosso)' : '' }, u.stat[k] + (e.su[k] ? ' +1' : '')))))), btn('Avanti', chiudi, 'si')); allaChiusura = r;
      });
    }
  }

  // La corda: Haldrek posa lo scudo e non risponde. C'è un comando solo. «Fermati» compare a chi tocca altrove o aspetta,
  // e nessuno lo suggerisce. Ogni colpo resta salvato: qui la clessidra non serve.
  const corda = (() => {
    const FRASI = ['Fai ancora quella cosa con il polso. Te l’ho detto cento volte.', 'Là fuori ci sono dei bambini, Maerin. Sono piccoli come semi.', 'Anche a me avevano dato un ordine. Per anni ho detto che era solo un ordine.', 'Se la suoni non torna più indietro. Nemmeno tu.', 'Va bene. Sono qui. Non ti lascio sola a farlo.'];
    let ferma = false, attende = 0;
    const lui = () => st.unita.find(u => u.lato === 'loro'), lei = () => st.unita.find(u => u.lato === 'noi'), colpi = () => st.vars.colpi_dati || 0;
    const mostraFerma = () => { if (vivo && !ferma && !occupato && !prosegui && !st.esito) { ferma = true; ui(); } };
    function pannello() {
      obT.replaceChildren(el('span', {}, el('b', { className: 'px' }, 'La corda'))); bMin.hidden = true; fila.replaceChildren(); pan.dataset.fase = 'libero'; zone = vuota(); clearTimeout(attende); if (!occupato && !ferma) attende = setTimeout(mostraFerma, 12000);
      const h = lui(); if (!h || st.esito) return mostra(null, el('p', { className: 'nota' }, '')); nodo.classList.toggle('corda', true);
      mostra(el('div', { className: 'alla-corda' }, busto(h), el('div', { style: 'flex:1' }, el('b', { className: 'px' }, 'Haldrek'), barra(h))), !occupato && el('div', { className: 'bottoni' }, ferma && azione('', 'Fermati', smetti), azione('', 'Attacca', colpo)));
    }
    async function colpo() {
      if (occupato || st.esito) return; occupato = true; ferma = false; ui(); const m = lei(), h = lui();
      if (R.dist(m, h) > 1) { const r = R.raggiungibili(st, m), p = Object.values(r).filter(p => p.libera && R.dist(p, h) === 1).sort((a, b) => a.c - b.c)[0]; if (p) { await cammina(m, R.percorso(r, p.x, p.y)); m.x = p.x; m.y = p.y; } else { m.x = v(m).x = h.x; m.y = v(m).y = h.y + 1; } }
      v(m).anim = 'attack'; v(m).t = 0; Suono.colpo('spada'); await attesa(FERMO ? 0 : 380); const n = colpi() + 1, male = n > FRASI.length ? h.pv : Math.floor(h.stat.pv / 6.2);
      v(h).colpito = 340; h.pv = Math.max(0, h.pv - male); lampo(h.x, h.y, male, '#ffb0a0'); st.vars.colpi_dati = n; await attesa(FERMO ? 0 : 420); v(m).anim = 'idle';
      if (n > FRASI.length) { const q = v(h); ombre.push({ x: q.x, y: q.y, cod: codice(h), gira: q.gira, t: 0 }); setTimeout(() => ombre.shift(), 900); st.unita = st.unita.filter(u => u !== h); st.vars.haldrek_caduto = 1; return chiude(); }
      salva(st); await dice({ speaker: 'Haldrek', text: FRASI[n - 1] }, h, () => { }); parlante = prosegui = null; occupato = false; if (vivo) ui();
    }
    function smetti() { if (occupato || st.esito) return; occupato = true; st.vars.fermata = 1; chiude(); }
    async function chiude() { st.esito = 'vittoria'; ui(); await attesa(FERMO ? 0 : 1600); if (vivo) fine(st); }
    return { ui: pannello, tocca: mostraFerma };
  })();

  const arrivati = ev => { const chi = ev.filter(e => e.tipo === 'arriva').map(e => R.trova(st, e.id)).filter(Boolean); return chi.length ? parlano({ quando: 'rinforzi', turno: Math.max(...chi.map(u => u.turno || 0)), chi }) : null; };

  // Scontro ravvicinato, con i due sprite in grande. Un tocco lo accelera.
  async function duello(a, d, ev) {
    inquadra(a, d);
    const qualeDi = id => (u => u.armi[R.attiva(u)] || u.armi[0])(id === a.id ? a : d), armaDi = id => (R.ARMI[qualeDi(id)] || {}).tipo;
    const daLontano = id => ['arco', 'magia'].includes(armaDi(id)) || R.dist(a, d) > 1, colpi = ev.filter(e => e.tipo === 'colpo'), exp = ev.find(e => e.tipo === 'exp');
    if (Opz.scontri === 'mappa' || FERMO || (Opz.scontriDi === 'miei' && a.lato === 'loro')) {
      const dati = {};
      for (const c of colpi) {
        const q = viste[c.da], z = viste[c.a], tipo = armaDi(c.da), tira = daLontano(c.da), fretta = Opz.veloce ? .5 : 1, ms = Sprite.mossa(c.da === a.id ? a : d, tipo, tira, dati[c.da] || 0, c.critico); dati[c.da] = (dati[c.da] || 0) + 1; if (q) { q.anim = ms.anim; q.t = 0; }
        if (tira && !FERMO) { await attesa((ms.colpo - 40) * fretta); Suono.colpo(tipo); if (q && z) tiri.push({ da: { x: q.x, y: q.y }, a: { x: z.x, y: z.y }, tipo, arma: qualeDi(c.da), t: 0, dura: 210 * fretta }); await attesa(210 * fretta); Suono.arriva(tipo, c); }
        else { Suono.colpo(tipo); setTimeout(() => Suono.arriva(tipo, c), 110); }
        if (z && c.colpito) { z.anim = 'hurt'; z.t = 0; z.colpito = 340; } if (z) lampo(z.x, z.y, c.colpito ? c.danno : 'Mancato', c.critico ? '#ffe08a' : c.colpito ? '#ffd0c2' : '#fff'); if (c.colpito) (c.a === a.id ? a : d).pv = c.pv;
        avviso(c.colpito ? `${nome(c.da === a.id ? a : d)}: ${c.danno} danni${c.critico ? ', critico!' : ''}` : `${nome(c.da === a.id ? a : d)} manca il colpo`); await attesa(Opz.veloce ? 300 : 650); for (const w of [q, z]) if (w) w.anim = 'idle';
      }
      return;
    }
    let ritmo = Opz.veloce ? 2.2 : 1, corre = true;
    const sx = a.lato === 'noi' ? a : d, dx = sx === a ? d : a; // noi sempre a sinistra
    const pose = { [sx.id]: { u: sx, x: 0, anim: 'idle', t: 0 }, [dx.id]: { u: dx, x: 1, anim: 'idle', t: 300 } };
    const W = D.LS, H = 118, TERRA = 86, c = el('canvas', { width: W, height: H }), scena = el('div', { className: 'scena' }, c), sotto = el('div', { className: 'sotto' }), mini = Opz.scontri !== 'grande', box = el('div', { id: 'duello', className: mini ? 'mini' : '', onclick: () => { ritmo = 4; } }, scena, sotto); if (mini) { pop.replaceChildren(box); inquadra(a, d); } else nodo.append(box);
    const stato = () => sotto.replaceChildren(...[sx, dx].map(u => el('div', { className: u.lato }, el('div', { className: 'n', style: 'font-weight:700' }, nome(u)), vita(u.pv, u.stat.pv), el('div', { className: 'tenue' }, `${Math.max(0, u.pv)}/${u.stat.pv} · ${(R.ARMI[u.armi[R.attiva(u)]] || R.ARMI[u.armi[0]]).nome}`)))); stato();
    const x2 = c.getContext('2d'); let t0 = performance.now(), scossa = 0, lampoB = 0, volo = null; const scintille = [];
    // Il palco si dipinge una volta: panorama scelto dal terreno, suolo sotto i piedi di ciascuno, qualcosa ai lati.
    const palco = D.tela(W + 8, H), pg = palco.getContext('2d'), qui = u => (st.righe[u.y] || '')[u.x], conta = c => st.righe.join('').split(c).length - 1;
    const bg = D.dietro(st.righe, d.x, d.y) || D.dietro(st.righe, a.x, a.y) || (mappaCamp.luce === 'bruma' ? 'bruma' : conta('_') > 9 ? 'torre' : conta('c') > 5 ? 'villaggio' : conta('M') > 5 ? 'monte' : 'bosco');
    pg.imageSmoothingEnabled = false; pg.drawImage(D.sfondo(bg), 0, D.PALCO[bg], W, TERRA + 4, 0, 0, W + 8, TERRA + 4);
    [sx, dx].forEach((u, i) => { const m = D.suolo(st.righe, u.x, u.y), r = { terra: ':::::', sasso: '_____', acqua: '=====', erba: '.....' }[m], t = D.mappa([r, r, r], 0, true), X = i ? (W + 8) / 2 : 0; pg.drawImage(t, 32, 32, 92, 32, X, TERRA, 92, 32); const lato = { t: 'alb0g', c: 'casah', F: 'forte', M: 'roc0', C: 'campana', h: 'col0' }[qui(u)]; if (lato) D.piedi(pg, lato, i ? W - 6 : 14, TERRA + 6, i === 1); });
    pg.fillStyle = 'rgba(20,14,30,.3)'; pg.fillRect(0, TERRA, W + 8, 2); if (mappaCamp.luce === 'notte') { pg.globalCompositeOperation = 'multiply'; pg.fillStyle = '#8c94d0'; pg.fillRect(0, 0, W + 8, H); }
    const quadro = t => {
      if (!corre) return; requestAnimationFrame(quadro); const dt = (t - t0) * ritmo; t0 = t; x2.imageSmoothingEnabled = false; const s = scossa > 0 ? (scossa -= dt, Math.sin(t / 18) * 2 | 0) : 0;
      x2.drawImage(palco, s - 4, 0);
      for (const id of [dx.id, sx.id]) { const q = pose[id]; q.t += dt; const avanti = q.passo ? Math.sin(Math.min(1, q.t / q.passo) * Math.PI) * 34 : 0, X = (q.x ? W - 74 - avanti : 10 + avanti) + s | 0; if (q.via) continue; x2.fillStyle = 'rgba(16,10,26,.35)'; x2.fillRect(X + 18, TERRA + 13, 28, 3); x2.fillRect(X + 22, TERRA + 12, 20, 5); if (q.anim === 'hurt' && q.t < 90) x2.filter = 'brightness(2.6)'; x2.drawImage(Sprite.di(codice(q.u), q.anim, Sprite.fotogramma(q.anim, q.t), q.x === 1), X, TERRA + 15 - 59); x2.filter = 'none'; }
      if (volo) { volo.t += dt; const p = volo.t / 230, da = volo.x ? W - 66 : 66, a = volo.x ? 42 : W - 42, X = da + (a - da) * p; if (volo.manca ? p > 1.6 : p >= 1) volo = null; else proietto(x2, volo.tipo, volo.arma, X, TERRA - 18 - (volo.tipo === 'magia' ? 0 : 7 * Math.sin(Math.min(1, p) * Math.PI)) - (volo.manca ? 9 * p : 0), volo.x ? Math.PI : 0, 1, volo.t); }
      for (let i = scintille.length - 1; i >= 0; i--) { const e = scintille[i]; e.t += dt; e.x += e.vx * dt; e.y += e.vy * dt; e.vy += .0004 * dt; if (e.t > 520) scintille.splice(i, 1); else { x2.fillStyle = e.c; x2.fillRect(e.x | 0, e.y | 0, e.t < 260 ? 3 : 2, e.t < 260 ? 3 : 2); } }
      if (lampoB > 0) { lampoB -= dt; x2.fillStyle = `rgba(255,250,230,${Math.max(0, lampoB / 260)})`; x2.fillRect(0, 0, W, H); }
    };
    requestAnimationFrame(quadro); const passo = ms => attesa(ms / ritmo); await passo(420);
    const dati = {};
    for (const k of colpi) {
      const q = pose[k.da], z = pose[k.a], posa = (o, n) => { o.anim = n; o.t = 0; o.passo = 0; };
      const tipo = armaDi(k.da);
      // da lontano si resta fermi: si mira, si tira, e il colpo arriva quando arriva la freccia
      const lontano = daLontano(k.da), ms = Sprite.mossa(q.u, tipo, lontano, dati[k.da] || 0, k.critico); dati[k.da] = (dati[k.da] || 0) + 1;
      if (lontano) { posa(q, ms.anim); await passo(ms.colpo - 10); Suono.colpo(tipo); volo = { x: q.x, tipo, arma: qualeDi(k.da), manca: !k.colpito, t: 0 }; await passo(230); } else { posa(q, ms.anim); q.passo = ms.colpo * 2; Suono.colpo(tipo); await passo(ms.colpo - 5); }
      Suono.arriva(tipo, k);
      const num = el('div', { className: 'num px', style: z.x ? 'right:16%' : 'left:16%' }, k.colpito ? (k.critico ? 'Critico ' : '') + k.danno : 'Mancato'); scena.append(num);
      if (k.colpito) { posa(z, 'hurt'); if (k.danno) { scossa = k.critico ? 380 : 160; if (k.critico) lampoB = 200; for (let i = 0; i < (k.critico ? 22 : 11); i++) scintille.push({ x: z.x ? W - 44 : 42, y: TERRA - 16, vx: (Math.random() - .5) * .16, vy: -.12 * Math.random(), t: 0, c: ['#fff6dc', '#ffd65a', '#ff8a4c'][i % 3] }); } z.u.pv = k.pv; stato(); }
      await passo(420); posa(q, 'idle'); if (z.u.pv <= 0) { posa(z, 'death'); await passo(800); } else posa(z, 'idle'); num.remove(); await passo(120);
    }
    if (exp) { scena.append(el('div', { className: 'num px', style: 'left:0;right:0;text-align:center;font-size:24px' }, `+${exp.exp} esperienza`)); await passo(650); }
    corre = false; box.remove(); ferma();
  }

  async function annuncia(t, col) { if (col === 'loro') Suono.fai('gong', .5); if (FERMO) { avviso(t); return; } const f = el('div', { id: 'fase', className: 'px ' + col }, t); campo.append(f); await attesa(Opz.veloce ? 600 : 1100); f.remove(); }
  async function turnoNemico() {
    if (occupato || st.esito) return; scatta(); lascia(); guarda = null; occupato = true;
    const ev = R.passa(st), carri = ev.filter(e => e.tipo === 'carro' || e.tipo === 'salvo');
    if (carri.length) { for (const e of carri) if (e.tipo === 'carro') { const [x, y] = e.strada[0]; Object.assign(viste[e.id] || {}, { x, y }); } await racconta(carri); if (!vivo) return; if (st.esito) { occupato = false; ricalcola(); return finita(); } }
    ui(); await annuncia('Turno nemico', 'loro'); await racconta(ev.filter(e => !carri.includes(e))); await arrivati(ev);
    const giro = R.inTurno(st); for (const id of giro) {
      const u = R.trova(st, id); if (!vivo) return; if (!u || u.fatto || st.esito) continue;
      attore = u; ui(); const m = R.decidi(st, u), r = R.raggiungibili(st, u);
      const dove = m.bersaglio && R.trova(st, m.bersaglio); if (dove) inquadra(u, m, dove); // una sola inquadratura per tutta la mossa
      if (m.x !== u.x || m.y !== u.y) { if (!dove) inquadra(u, m); await cammina(u, R.percorso(r, m.x, m.y)); }
      const d = m.bersaglio && R.trova(st, m.bersaglio), pr = d && !m.cura ? [R.copia(Object.assign({}, u, { x: m.x, y: m.y, arma: m.arma })), R.copia(R.copertoDa(st, d) || d)] : null;
      if (d) v(u).gira = d.x < m.x || (d.x === m.x && v(u).gira);
      const e2 = R.esegui(st, u, m); if (pr) e2.duello = pr; await racconta(e2); if (e2.some(e => e.tipo === 'ancora')) giro.push(id);
    }
    attore = null;
    if (!vivo) return;
    if (!st.esito) { const e3 = R.passa(st); if (st.esito) await racconta(e3.filter(e => e.tipo === 'persa')); if (!st.esito) { ricalcola(); testa(); await annuncia('Tocca a te', 'noi'); await racconta(e3); attore = null; await parlano({ quando: 'turno', turno: st.turno }); } }
    occupato = false; ricalcola(); if (st.esito) return finita(); salva(st); if (!st.unita.some(u => u.lato === 'noi' && inVista(u))) { const c = st.unita.find(u => u.lato === 'noi' && u.capo) || st.unita[0]; centra(c.x, c.y, true); } ui();
  }
  function riavvolgi() {
    if (!foto.length || !st.clessidre) return; Suono.brano(musicaBattaglia(camp, st.mappa)); const n = st.clessidre - 1, detti = st.detti, livello = st.difficolta, p = foto.pop();
    for (const k of Object.keys(st)) delete st[k]; Object.assign(st, p, { clessidre: n, detti }); R.tara(st, livello); for (const k in viste) delete viste[k];
    occupato = false; guarda = attore = null; ombre.length = 0; lascia(); ricalcola(); salva(st); ui(); avviso('Un passo indietro');
  }
  async function finita() {
    const vinta = st.esito === 'vittoria'; if (vinta) await parlano({ quando: 'vittoria' }); if (!vivo) return; if (!FERMO) for (const u of st.unita) if (u.lato === (vinta ? 'noi' : 'loro') || !vinta) { const q = v(u); if (q) { q.anim = u.lato === 'noi' && !vinta ? 'grave' : 'sorriso'; q.t = Math.random() * 500; } } salva(st); Suono.brano(vinta ? 'vittoria' : 'triste'); $('foglio').dataset.fisso = '1'; const via = f => () => { delete $('foglio').dataset.fisso; chiudi(); f(); };
    const m = camp.mappe[st.mappa] || {}, patt = st.mappa === '~pattuglia';
    const turni = st.obiettivo.tipo === 'resisti' ? Math.min(st.turno, st.obiettivo.turni) : st.turno, persi = (st.tieni || []).filter(t => t.persa), premio = Math.round((m.premio || 50) / (persi.length ? 2 : 1));
    const caduti = st.caduti.map(id => (rosa().find(e => e.id === id) || {}).nome).filter(Boolean);
    foglio(vinta ? 'Vittoria' : 'Sconfitta', el('p', {}, vinta ? `In ${turni} ${turni === 1 ? 'turno' : 'turni'}. ${caduti.length ? `${caduti.length === 1 ? 'È caduto' : 'Sono caduti'}: ${caduti.join(', ')}. ${!prova && !corsa.clemente ? '' : caduti.length === 1 ? 'Si rialza fasciato: comincia la prossima battaglia con tre quarti della vita.' : 'Si rialzano fasciati: cominciano la prossima battaglia con tre quarti della vita.'}` : 'Tutti in piedi.'}${persi.length ? ` Perduto: ${persi.map(t => t.nome).join(', ')}.` : ''}${!prova && (m.premio || patt) ? ` Ricevi ${premio} rintocchi${persi.length ? ', la metà' : ''}.` : ''}` : st.arreso ? 'Non è rimasto niente da difendere.' : st.scaduto ? mappaCamp.scaduto || 'Il tempo è finito.' : 'Il capo squadra è caduto.'), ...(vinta ? (st.presi || []).map(x => segnoPegno(x.pegno)) : []),
      el('div', { className: 'pila' }, vinta && btn('Continua', via(() => fine(st)), 'si'), !vinta && foto.length > 0 && st.clessidre > 0 && btn(`Usa la clessidra (${st.clessidre})`, via(riavvolgi), 'si'), !vinta && btn('Ricomincia la battaglia', via(() => fine(null, 'riprova'))), !vinta && patt && btn('Torna in città', via(() => fine(null, 'ritirata'))), !vinta && m.sconfitta && !prova && btn('Accetta la sconfitta e vai avanti', via(() => fine(st, 'sconfitta')))));
  }
  function menu() {
    if (occupato) return;
    foglio('Menu', el('div', { className: 'pila' }, btn('Come si gioca', () => Aiuti.regole()), btn('Rileggi i dialoghi', riletti), !prova && Diario.ce() && btn('Diario', () => Diario.apri(null)), btn('Chi batte chi', chiBatte), !mappaCamp.corda && btn('Ricomincia la battaglia', () => conferma('Ricominciare?', 'Perdi i progressi di questa battaglia.', 'Ricomincia', () => fine(null, 'riprova'))), btn(prova ? 'Torna all’editor' : 'Esci (la partita resta salvata)', () => { chiudi(); fine(null, 'esci'); })),
      !prova && !mappaCamp.corda && el('h3', {}, 'Difficoltà'), !prova && !mappaCamp.corda && scegliDifficolta(difficoltaDi(st), q => { corsa.difficolta = q; R.tara(st, q); ricalcola(); salva(st); ui(); avviso('Vale da subito. Le clessidre cambiano dalla prossima battaglia'); }),
      el('h3', {}, 'Opzioni'), ...vociOpzioni(() => { disponi(); misura(); ui(); }), el('div', { className: 'lente' }, el('span', {}, 'Mappa'), btn('Più lontana', () => scatto(1 / 1.3)), btn('Più vicina', () => scatto(1.3))), btn('Chiudi', chiudi, 'si'));
  }

  // Chi si era già spostato torna da dove era partito.
  function rimetti() { const u = sel; if (!u) return false; if (u.x === origine.x && u.y === origine.y) { u.arma = origine.arma; return false; } Object.assign(u, origine); Object.assign(v(u), { x: u.x, y: u.y }); return true; }
  // Prima di combattere: un tocco su un compagno, uno sul posto nuovo o su chi deve lasciarglielo.
  function disponiti(x, y) {
    const u = R.unitaIn(st, x, y), mio = u && u.lato === 'noi' && !u.guida, prima = sel;
    if (prima && u === prima) return lascia();
    if (prima && R.scambia(st, prima, x, y)) { for (const w of [prima, u]) if (w) Object.assign(v(w), { x: w.x, y: w.y }); Suono.passo(D.suolo(st.righe, x, y)); guarda = null; lascia(); ricalcola(); return salva(st); }
    lascia(); if (mio) { sel = u; origine = { x: u.x, y: u.y, arma: u.arma }; guarda = null; v(u).anim = 'walk'; return ui(); }
    guarda = x < 0 || y < 0 || x >= st.w || y >= st.h ? null : { x, y, unita: u }; if (u && u.lato === 'loro') zone = Object.assign(vuota(), { colpi: visibili(R.minaccia(st, u, u.ia === 'fermo')) }); ui();
  }
  function inizia() {
    st.posti = {}; for (const u of st.unita) if (u.lato === 'noi' && u.eroe) st.posti[u.eroe] = [u.x, u.y];
    delete st.schiera; guarda = null; lascia(); salva(st); apertura();
  }
  // Dopo le prime parole la visuale torna sui nostri.
  const apertura = () => parlano({ quando: 'inizio' }).then(() => { if (!vivo) return; salva(st); if (!sel) inquadra(...st.unita.filter(u => u.lato === 'noi' && !u.guida), capo() || st.unita[0]); });
  async function tocca(x, y) {
    if (prosegui) return prosegui();
    if (mappaCamp.corda) return corda.tocca();
    if (occupato || st.fase !== 'noi' || st.esito) return;
    if (st.schiera) return disponiti(x, y);
    if (fase === 'scosta' && (x < 0 || y < 0 || x >= st.w || y >= st.h)) return finisciScosta();
    if (x < 0 || y < 0 || x >= st.w || y >= st.h) { rimetti(); return sel || guarda ? (guarda = null, lascia()) : undefined; }
    const u = R.unitaIn(st, x, y), k = x + ',' + y;
    if (fase === 'scosta') return reach[k] && reach[k].libera && u !== sel ? finisciScosta(x, y) : finisciScosta();
    if (fase === 'previsione') { if (u && u.id === bers.id) return combatti(); if (u && bersagli(sel).includes(u)) return scegliBersaglio(u); if (u === sel) { fase = 'azione'; sel.arma = origine.arma; apertoIl = performance.now(); bers = null; zonaBersagli(); return ui(); } }
    if (fase === 'copri' && u && R.copribili(st, sel).includes(u)) return copri(u);
    if (fase === 'azione' || fase === 'previsione' || fase === 'copri') {
      if (u && bersagli(sel).includes(u)) return scegliBersaglio(u); if (u && curabili(sel).includes(u)) return agisci(() => R.cura(st, sel, u)); if (u && u === sel) return performance.now() - apertoIl > 350 ? attendi() : undefined; // un altro tocco su chi si è mosso: resta lì e aspetta
      const prima = nome(sel), tornato = rimetti(); // uno spazio libero, o un'altra persona: chi era scelto si lascia
      if (tornato) avviso(`${prima} torna al suo posto`); lascia(); if (!u) return;
    }
    if (fase === 'scelto') {
      if (u && u.id === sel.id) return apriAzione();
      if (u && u.lato === 'loro' && R.minaccia(st, sel).has(k)) { // tocco diretto sul nemico: trova da solo la casella migliore
        let m = null; const giusta = R.arma(sel); // prima l'arma che il giocatore ha in mano, poi le altre
        for (const solo of [true, false]) if (!m) for (const p of Object.values(reach)) if (p.libera) sel.armi.forEach((a, i) => { const w = R.ARMI[a]; if (solo && w !== giusta) return; const r = R.dist(p, u); if (!R.aTiro(sel, w, r)) return; const f = R.previsione(st, sel, u, i, { x: p.x, y: p.y, arma: i }), val = f.a.danno * f.a.mira * f.a.volte / 100 - (f.d ? f.d.danno * f.d.mira * f.d.volte / 100 : 0) + R.terreno(st, p.x, p.y).schiva / 15 - p.c * .05; if (!m || val > m.val) m = { val, p, i }; });
        if (m) { await muovi(m.p.x, m.p.y); sel.arma = m.i; return scegliBersaglio(u); }
      }
      if (u && u.lato === 'noi' && u.pv < u.stat.pv && zone.cure.has(k)) { // con la cura in mano, un tocco sul ferito porta accanto a lui
        const p = Object.values(reach).filter(p => p.libera && R.dist(p, u) >= 1 && R.dist(p, u) <= R.raggioCura(sel)).sort((a, b) => a.c - b.c)[0];
        if (p) { await muovi(p.x, p.y); return apriAzione(); }
      }
      if (reach[k] && reach[k].libera) { await muovi(x, y); return apriAzione(); }
      lascia(); if (!u) return;
    }
    if (u && u.lato === 'noi' && !u.fatto) return scegli(u);
    guarda = { x, y, unita: u }; zone = Object.assign(vuota(), { colpi: u && u.lato === 'loro' ? visibili(R.minaccia(st, u, u.ia === 'fermo')) : new Set() }); ui();
  }
  // Un dito trascina o tocca, due dita ingrandiscono.
  let giu = null, pizzico = null; const dita = new Map(), qui = e => { const r = tela.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const coppia = () => { const [a, b] = [...dita.values()]; return { d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  const presa = (p, id, tira) => { giu = { x: p.x, y: p.y, cx: cam.x, cy: cam.y, id, tira }; };
  tela.onpointerdown = e => {
    const p = qui(e); try { tela.setPointerCapture(e.pointerId); } catch (x) { /* dito già alzato */ } dita.set(e.pointerId, p);
    meta = null; if (dita.size === 2) { giu = null; pizzico = Object.assign(coppia(), { lato }); } else if (dita.size === 1) presa(p, e.pointerId, false);
  };
  tela.onpointermove = e => {
    if (!dita.has(e.pointerId)) return; const p = qui(e); dita.set(e.pointerId, p);
    if (pizzico && dita.size === 2) { const c = coppia(); cam.x -= c.x - pizzico.x; cam.y -= c.y - pizzico.y; pizzico.x = c.x; pizzico.y = c.y; return ingrandisci(pizzico.lato * c.d / pizzico.d, c.x, c.y); }
    if (!giu || giu.id !== e.pointerId) return; const dx = p.x - giu.x, dy = p.y - giu.y; if (giu.tira || Math.hypot(dx, dy) > 9) { giu.tira = true; cam.x = giu.cx - dx; cam.y = giu.cy - dy; ferma(); }
  };
  const alza = (e, valido) => {
    if (!dita.delete(e.pointerId)) return; const t = giu;
    if (pizzico) { if (dita.size < 2) { pizzico = null; Mem.scrivi('opzioni', Opz); } if (dita.size === 1) { const [id, p] = [...dita][0]; presa(p, id, true); } return; } // il dito rimasto trascina, non tocca
    if (!t || t.id !== e.pointerId) return; giu = null; if (t.tira || !valido) return; toccata = performance.now(); const p = qui(e); tocca(Math.floor((p.x + cam.x) / lato), Math.floor((p.y + cam.y) / lato));
  };
  tela.addEventListener('touchend', e => { if (e.cancelable) e.preventDefault(); }, { passive: false }); // niente clic di riporto su quello che compare sotto il dito
  tela.onpointerup = e => alza(e, true); tela.onpointercancel = e => alza(e, false);
  tela.addEventListener('wheel', e => { e.preventDefault(); const p = qui(e); ingrandisci(lato * Math.exp(-e.deltaY * .0015), p.x, p.y); }, { passive: false });

  const ro = new ResizeObserver(misura); ro.observe(campo);
  Suono.brano(musicaBattaglia(camp, st.mappa));
  const lontane = mappaCamp.corda ? setInterval(() => Suono.fai('lontana', .5), 11000) : 0; // alla corda niente musica: vento, e ogni tanto una campana
  nodo.ridisegna = () => { if (vivo) ui(); };
  nodo.via = () => { vivo = false; clearInterval(lontane); ro.disconnect(); };
  nodo.st = st; nodo.visuale = () => Object.assign({ lato, giu: margini().giu, giuMax, su: margini().su, H: tela.height / dpr }, cam); nodo.tocca = tocca; nodo.punto = (x, y) => { const r = tela.getBoundingClientRect(); return [r.left + (x + .5) * lato - cam.x, r.top + (y + .5) * lato - cam.y]; };
  App.mostra(nodo); misura(); const c = st.unita.find(u => u.lato === 'noi' && u.capo) || st.unita[0]; centra(c.x, c.y); ui(); requestAnimationFrame(disegna);
  if (st.esito) finita(); else if (st.schiera) inquadra(...st.schiera.map(([x, y]) => ({ x, y })), c); else { if (st.fase === 'loro') { st.fase = 'noi'; ui(); } if (st.turno === 1) apertura(); }
  return nodo;
}
