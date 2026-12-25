// Schermata di battaglia: disegna lo stato di Regole e traduce i tocchi in mosse.
function Battaglia(camp, st, fine, salva, prova) {
  let fase = 'libero', sel = null, reach = null, bers = null, origine = null, mostraMinacce = false, vivo = true, occupato = false, guarda = null;
  const vuota = () => ({ muovi: new Set(), colpi: new Set(), cure: new Set() });
  let zone = vuota(), attore = null, minacce = null, cam = { x: 0, y: 0 }, lato = 48, dpr = 1;
  const foto = [], viste = {}; // foto: stati precedenti per la clessidra; viste: posizione disegnata di ogni unità
  const mappaCamp = camp.mappe[st.mappa] || {}, acqua = /~/.test(st.righe.join('')), fondi = [D.mappa(st.righe, 0, true), acqua && !FERMO ? D.mappa(st.righe, 1, true) : null], cose = D.oggetti(st.righe), velo = D.luce(st.righe, mappaCamp.luce);
  const lampi = [], ombre = []; // numeri e scintille sulla mappa; chi è appena caduto
  const tela = el('canvas', { 'aria-label': 'Mappa della battaglia' }), campo = el('div', { id: 'campo' }, tela), pan = el('div', { id: 'pannello' }), fila = el('div', { id: 'fila', role: 'group', 'aria-label': 'La tua squadra' }), mezzo = el('div', { id: 'mezzo' }, fila, campo);
  const obT = el('div', { className: 'ob' }), bMin = el('button', { type: 'button', title: 'Zone pericolose', 'aria-label': 'Mostra le caselle che i nemici possono colpire', 'aria-pressed': 'false', onclick: () => { mostraMinacce = !mostraMinacce; bMin.setAttribute('aria-pressed', mostraMinacce); ricalcola(); } }, 'Pericoli');
  const nodo = el('section', { id: 'battaglia', className: 'piena' }, el('div', { className: 'testa' }, obT, bMin, el('button', { type: 'button', 'aria-label': 'Menu', onclick: menu }, 'Menu')), mezzo, pan);
  const g = tela.getContext('2d');
  const nome = u => u.nome, v = u => viste[u.id] || (viste[u.id] = { x: u.x, y: u.y, anim: 'idle', t: Math.random() * 700, gira: u.lato === 'loro' });
  const cod = {}; const codice = u => cod[u.id + u.sprite + u.classe] || (cod[u.id + u.sprite + u.classe] = Sprite.codice(u));

  // ---------- disegno ----------
  function misura() {
    const r = campo.getBoundingClientRect(); if (!r.width) return;
    dpr = Math.min(2, devicePixelRatio || 1); // oltre 2 non si vede la differenza e il telefono scalda
    lato = Math.max(40, Math.min(72, r.width / st.w, Math.max(r.height / st.h, r.width / st.w * .8))); lato = Math.floor(lato * dpr) / dpr;
    tela.width = r.width * dpr; tela.height = r.height * dpr; tela.style.width = r.width + 'px'; tela.style.height = r.height + 'px'; ferma();
  }
  function ferma() { // la mappa non esce dallo schermo; se è più piccola resta al centro
    const W = tela.width / dpr, H = tela.height / dpr, mw = st.w * lato, mh = st.h * lato;
    cam.x = mw <= W ? (mw - W) / 2 : Math.max(0, Math.min(mw - W, cam.x)); cam.y = mh <= H ? (mh - H) / 2 : Math.max(0, Math.min(mh - H, cam.y));
  }
  function centra(x, y, seFuori) {
    const W = tela.width / dpr, H = tela.height / dpr, px = (x + .5) * lato - cam.x, py = (y + .5) * lato - cam.y;
    if (seFuori && px > lato && px < W - lato && py > lato * 1.5 && py < H - lato) return;
    cam.x = (x + .5) * lato - W / 2; cam.y = (y + .5) * lato - H / 2; ferma();
  }
  let prima = 0;
  const chiave = (x, y) => x + ',' + y;
  function disegna(ora) {
    if (!vivo) return; requestAnimationFrame(disegna);
    const dt = Math.min(60, ora - prima); prima = ora;
    const L = lato * dpr, ox = Math.round(-cam.x * dpr), oy = Math.round(-cam.y * dpr), P = L / D.T, onda = FERMO ? .5 : .5 + .5 * Math.sin(ora / 260);
    g.imageSmoothingEnabled = false; g.fillStyle = '#18323b'; g.fillRect(0, 0, tela.width, tela.height);
    g.drawImage((fondi[1] && ora % 1400 > 700 ? fondi[1] : fondi[0]), ox, oy, L * st.w, L * st.h);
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
    if (zone.muovi.size) { zona(zone.muovi, 'rgba(34,84,236,.46)', '#d6efff', 1.5); g.fillStyle = 'rgba(214,239,255,.28)'; for (const k of zone.muovi) { const [x, y] = k.split(',').map(Number); g.fillRect(ox + (x + 1) * L - dpr, oy + y * L, dpr, L); g.fillRect(ox + x * L, oy + (y + 1) * L - dpr, L, dpr); } }
    if (zone.colpi.size) zona(zone.muovi.size ? new Set([...zone.colpi].filter(k => !zone.muovi.has(k))) : zone.colpi, 'rgba(226,58,36,.36)', '#ff9c84', 2, 'rgba(255,190,170,.3)');
    if (zone.cure.size) zona(zone.muovi.size ? new Set([...zone.cure].filter(k => !zone.muovi.has(k))) : zone.cure, 'rgba(46,200,120,.38)', '#b8ffd8', 2, 'rgba(210,255,230,.3)');
    if (minacce) zona(minacce, 'rgba(214,60,170,.16)', '#ff7ad0', 2);
    const o = st.obiettivo; if (o.tipo === 'raggiungi') { const X = ox + o.x * L, Y = oy + o.y * L; zona(new Set([chiave(o.x, o.y)]), `rgba(255,214,90,${.3 + .2 * onda})`, '#fff0b0', 2); const f = g.createLinearGradient(0, Y - L * 1.6, 0, Y + L); f.addColorStop(0, 'rgba(255,232,150,0)'); f.addColorStop(1, `rgba(255,232,150,${.35 + .2 * onda})`); g.fillStyle = f; g.fillRect(X + L * .12, Y - L * 1.6, L * .76, L * 2.5); }
    if (sel) zona(new Set([chiave(sel.x, sel.y)]), 'rgba(255,255,255,.2)', '#fff', 2); if (guarda) zona(new Set([chiave(guarda.x, guarda.y)]), 'rgba(255,255,255,.14)', '#ffe9c9', 2);
    // Alberi, case e persone insieme, da dietro in avanti.
    const L2 = L * 1.5, k = L2 / 64, tutti = [...cose.map(c => ({ y: c.base, c })), ...st.unita.map(u => ({ y: v(u).y + .5, u })), ...ombre.map(m => ({ y: m.y + .5, m }))].sort((a, b) => a.y - b.y);
    for (const { c, u, m } of tutti) {
      if (c) { cosa(c, ox, oy, P, ora); continue; }
      if (m) { m.t += dt; const cx = ox + (m.x + .5) * L, base = oy + (m.y + .93) * L; g.globalAlpha = Math.max(0, 1 - m.t / 900); g.drawImage(Sprite.di(m.cod, 'death', Sprite.fotogramma('death', m.t), m.gira), Math.round(cx - L2 / 2), Math.round(base - 59 * k), Math.round(L2), Math.round(L2)); g.globalAlpha = 1; continue; }
      const q = v(u); if (!FERMO || q.anim !== 'idle') q.t += dt; if (q.colpito > 0) q.colpito -= dt;
      const cx = ox + (q.x + .5) * L + (q.colpito > 0 && !FERMO ? Math.sin(ora / 16) * 2.5 * dpr : 0), base = oy + (q.y + .93) * L, fermo = u.fatto && u.lato === st.fase;
      g.fillStyle = u.lato === 'noi' ? 'rgba(20,84,150,.7)' : 'rgba(150,28,18,.72)'; g.beginPath(); g.ellipse(cx, base - 2 * dpr, L * .35, L * .14, 0, 0, 7); g.fill(); g.strokeStyle = u.lato === 'noi' ? '#a9dcff' : '#ffb09c'; g.lineWidth = dpr; g.stroke();
      if (q.colpito > 260) g.filter = 'brightness(2.4)'; else if (fermo) g.filter = 'grayscale(1) brightness(.92)'; if (fermo) g.globalAlpha = .78;
      g.drawImage(Sprite.di(codice(u), q.anim, Sprite.fotogramma(q.anim, q.t), q.gira), Math.round(cx - L2 / 2), Math.round(base - 59 * k), Math.round(L2), Math.round(L2)); g.filter = 'none'; g.globalAlpha = 1;
    }
    if (velo) { g.globalCompositeOperation = 'multiply'; g.imageSmoothingEnabled = true; g.drawImage(velo, ox, oy, L * st.w, L * st.h); g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; }
    if (!FERMO && ['notte', 'bruma', 'interno'].includes(mappaCamp.luce)) for (let i = 0; i < 12; i++) { const a = ora / 2600 + i * 2.4, x = ((i * 173) % 997) / 997 * st.w + Math.sin(a) * .7, y = ((i * 389) % 991) / 991 * st.h + Math.cos(a * .8) * .6, f = Math.max(0, Math.sin(ora / 700 + i * 1.7)), z = 3 * dpr; g.fillStyle = `rgba(255,232,140,${.25 * f})`; g.fillRect(ox + x * L - z, oy + y * L - z, z * 3, z * 3); g.fillStyle = `rgba(255,248,200,${.9 * f})`; g.fillRect(ox + x * L, oy + y * L, z, z); }
    // Sopra a tutto: vita, corone, bersagli, numeri.
    for (const u of st.unita) {
      const q = v(u), cx = ox + (q.x + .5) * L, base = oy + (q.y + .93) * L;
      const bw = L * .72, bh = 4 * dpr, f = u.pv / u.stat.pv; g.fillStyle = '#1c1420'; g.fillRect(cx - bw / 2 - dpr, base - dpr, bw + 2 * dpr, bh + 2 * dpr); g.fillStyle = f > .6 ? '#6fd07e' : f > .3 ? '#f2bd4b' : '#ff7a55'; g.fillRect(cx - bw / 2, base, bw * f, bh);
      if (u.capo) { const s = 3 * dpr, x = cx + L * .27, y = base - L * .98; g.fillStyle = '#1c1420'; g.fillRect(x - s, y - s, s * 5, s * 4); g.fillStyle = u.lato === 'noi' ? '#ffe08a' : '#ff9a7d'; for (const i of [0, 1, 2]) g.fillRect(x + i * s * 1.05, y, s * .8, s); g.fillRect(x, y + s, s * 3, s); }
      if (sel && sel !== u && sel.eroe && u.eroe && u.lato === 'noi' && (st.gradi || {})[R.chiave(sel.eroe, u.eroe)]) { const s = Math.max(1, L * .05 | 0), x = cx - L * .42, y = base - L * .95; [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]].forEach(([i, j]) => { g.fillStyle = '#ff6f7d'; g.fillRect(x + i * s, y + j * s, s, s); }); }
      if (sel && sel.capo && R.convincibile(st, sel, u) || (!sel && u.lato === 'loro' && u.eroe)) { g.fillStyle = '#fff6dc'; g.fillRect(cx - L * .38, base - L, L * .3, L * .2); g.fillStyle = '#1c2f36'; for (const i of [0, 1, 2]) g.fillRect(cx - L * .33 + i * L * .08, base - L * .92, L * .04, L * .05); }
      const qui = chiave(u.x, u.y), rosso = sel && u.lato !== sel.lato && (zone.colpi.has(qui) || (fase === 'azione' && bersagli(sel).includes(u))), verde = sel && u !== sel && u.lato === sel.lato && u.pv < u.stat.pv && (zone.cure.has(qui) || (fase === 'azione' && curabili(sel).includes(u)));
      if (rosso || verde) mirino(ox + q.x * L, oy + q.y * L, L, verde ? '#8dffc0' : bers === u ? '#fff' : '#ffd0c2', onda * 3 * dpr);
      if (attore === u) mirino(ox + q.x * L, oy + q.y * L, L, '#ffe08a', onda * 3 * dpr);
    }
    for (let i = lampi.length - 1; i >= 0; i--) {
      const e = lampi[i]; e.t += dt; if (e.t > 1000) { lampi.splice(i, 1); continue; } const a = Math.min(1, (1000 - e.t) / 300), X = ox + (e.x + .5) * L, Y = oy + (e.y + .1) * L - Math.min(1, e.t / 350) * L * .45;
      g.globalAlpha = a; if (!FERMO) for (let j = 0; j < 8; j++) { const w = j * .785 + e.x, d = Math.min(1, e.t / 450) * L * .7, s = (e.t < 500 ? 4 : 2) * dpr; g.fillStyle = e.col; g.fillRect(X + Math.cos(w) * d - s / 2, oy + (e.y + .45) * L + Math.sin(w) * d * .8 - s / 2, s, s); }
      g.font = `700 ${Math.round(L * .5)}px "Pixelify Sans",sans-serif`; g.textAlign = 'center'; g.lineWidth = 4 * dpr; g.strokeStyle = '#1c1420'; g.lineJoin = 'round'; g.strokeText(e.testo, X, Y); g.fillStyle = e.col; g.fillText(e.testo, X, Y); g.globalAlpha = 1;
    }
  }
  function cosa(c, ox, oy, P, ora) { // un pezzo del mondo; gli alberi ondeggiano appena in cima
    const p = D.PEZZI[c.nome], a = D.atlante; if (!a.naturalWidth) return; const X = ox + c.x * P, Y = oy + c.y * P, W = p[2] * P, H = p[3] * P; if (X > tela.width || Y > tela.height || X + W < 0 || Y + H < 0) return;
    const t = c.vivo && !FERMO ? Math.round(Math.sin(ora / 900 + c.x * .7 + c.y)) * P * .5 : 0, h = Math.round(p[3] * .55);
    g.save(); g.translate(X + (c.gira ? W : 0), Y); if (c.gira) g.scale(-1, 1); g.drawImage(a, p[0], p[1], p[2], h, c.gira ? -t : t, 0, W, h * P); g.drawImage(a, p[0], p[1] + h, p[2], p[3] - h, 0, h * P, W, H - h * P); g.restore();
  }
  function mirino(X, Y, L, col, m) {
    const s = 3 * dpr, l = L * .26, a = X + m, b = Y + m, z = L - 2 * m;
    for (const [c, d] of [['#1c1420', dpr], [col, 0]]) { g.fillStyle = c; for (const i of [0, 1]) for (const j of [0, 1]) { const x = a + i * z, y = b + j * z; g.fillRect((i ? x - l : x) - d, (j ? y - s : y) - d, l + 2 * d, s + 2 * d); g.fillRect((i ? x - s : x) - d, (j ? y - l : y) - d, s + 2 * d, l + 2 * d); } }
  }
  const lampo = (x, y, testo, col) => lampi.push({ x, y, testo: String(testo), col, t: 0 });

  // ---------- pannello ----------
  function riga(u) {
    const w = R.arma(u) || R.ARMI[u.armi[0]];
    return el('button', { type: 'button', className: 'scheda ' + u.lato, 'aria-label': 'Scheda di ' + nome(u), onclick: () => scheda(u) }, Sprite.volto(u, u.lato === 'loro'), el('div', {}, el('div', { className: 'n' }, el('span', {}, nome(u)), el('span', {}, 'Liv ' + u.liv)), vita(u.pv, u.stat.pv), el('div', { className: 'tenue' }, `Vita ${u.pv}/${u.stat.pv} · ${R.CLASSI[u.classe].nome} · ${w.nome}`)));
  }
  const stat = u => el('div', { className: 'stat', title: R.CLASSI[u.classe].talento ? R.TALENTI[R.CLASSI[u.classe].talento].testo : '' }, R.STAT.slice(1).map(k => el('span', {}, el('span', { className: 'tenue' }, { for: 'Forza', mag: 'Magia', abi: 'Abil.', vel: 'Vel.', fort: 'Fort.', dif: 'Difesa', res: 'Resist.' }[k]), el('b', {}, String(u.stat[k])))), el('span', {}, el('span', { className: 'tenue' }, 'Passi'), el('b', {}, String(R.CLASSI[u.classe].mov))));
  // Scheda completa: tocco sul ritratto, o pressione lunga nella fila.
  function scheda(u) {
    const t = R.TALENTI[R.CLASSI[u.classe].talento];
    foglio(nome(u), riga(u), stat(u), t && el('p', { style: 'margin:0' }, el('b', {}, t.nome + ': '), t.testo), el('div', { className: 'elenco' }, u.armi.map(a => { const w = R.ARMI[a]; return el('div', {}, el('b', {}, w.nome), el('div', { className: 'tenue' }, w.tipo === 'cura' ? `cura ${R.potereCura(u)}, ${gittata(u, a)}` : `potenza ${w.pot}, mira ${w.mira}, critico ${w.crit || 0}, ${gittata(u, a)}`)); })), btn('Chiudi', chiudi, 'si'));
    $('foglio').querySelector('.scheda').disabled = true;
  }
  const gittata = (u, a) => { const w = R.ARMI[a], p = w.tipo === 'cura' ? { min: 1, max: R.raggioCura(u) } : R.portata(u, w); return 'distanza ' + (p.min === p.max ? p.max : `${p.min}–${p.max}`); };
  // Le armi sempre a portata di dito: mentre si muove, prima di agire e nella previsione.
  function armi() {
    const lontano = i => fase === 'previsione' && !R.aTiro(sel, R.ARMI[sel.armi[i]], R.dist(sel, bers));
    return el('div', { className: 'armi', role: 'group', 'aria-label': 'Arma in mano' }, sel.armi.map((a, i) => { const w = R.ARMI[a], cura = w.tipo === 'cura'; return Object.assign(el('button', { type: 'button', className: cura ? 'cura' : '', 'aria-pressed': sel.arma === i, 'aria-label': `${w.nome}, ${gittata(sel, a)}`, onclick: () => { sel.arma = origine.arma = i; if (fase === 'scelto') zonaMossa(); else if (fase === 'azione') zonaBersagli(); ui(); } }, el('b', {}, w.nome), el('span', {}, (cura ? 'cura, ' : '') + gittata(sel, a))), { disabled: lontano(i) }); }));
  }
  // La squadra di lato: grigio chi ha già agito. Un tocco lo prende in mano, tenendo premuto si apre la scheda.
  function laterale() {
    const noi = st.unita.filter(u => u.lato === 'noi'), mio = st.fase === 'noi' && !occupato, pronti = noi.filter(u => !u.fatto);
    const poi = () => { const i = noi.indexOf(sel), dopo = [...noi.slice(i + 1), ...noi.slice(0, i + 1)].find(u => !u.fatto && u !== sel); if (dopo) prendi(dopo); };
    const su = fila.scrollTop; fila.replaceChildren(el('div', {}, noi.map(u => {
      const f = u.pv / u.stat.pv, fatto = u.fatto && st.fase === 'noi', b = el('button', { type: 'button', className: (fatto ? 'fatto' : '') + (sel === u || (guarda && guarda.unita === u) ? ' preso' : ''), 'aria-label': `${nome(u)}, vita ${u.pv} su ${u.stat.pv}${fatto ? ', ha già agito' : ''}` }, Sprite.volto(u), el('i', { style: `--v:${f * 100}%;--c:${f > .6 ? '#6fd07e' : f > .3 ? '#f2bd4b' : '#ff7a55'}` }), fatto && el('span', { 'aria-hidden': 'true' }, '✓'));
      let t = 0, lungo = false; b.onpointerdown = () => { lungo = false; t = setTimeout(() => { lungo = true; scheda(u); }, 450); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(t); b.oncontextmenu = e => e.preventDefault(); b.onclick = () => { if (!lungo) prendi(u); }; return b;
    })), Object.assign(el('button', { type: 'button', className: 'poi', 'aria-label': 'Prossimo compagno pronto', onclick: poi }, '▶'), { disabled: !mio || !pronti.some(u => u !== sel) })); fila.scrollTop = su;
  }
  function prendi(u) {
    centra(u.x, u.y, true); if (occupato || st.fase !== 'noi' || st.esito || sel === u) return;
    if (sel && (sel.x !== origine.x || sel.y !== origine.y)) { avviso(`${nome(sel)} torna al suo posto`); Object.assign(sel, origine); Object.assign(v(sel), { x: sel.x, y: sel.y }); }
    lascia(); if (!u.fatto) return scegli(u); guarda = { x: u.x, y: u.y, unita: u }; ui();
  }
  function testa() {
    const o = st.obiettivo, t = o.tipo === 'resisti' ? `Resisti fino al turno ${o.turni}` : R.OBIETTIVI[o.tipo];
    obT.replaceChildren(el('b', {}, 'Turno ' + st.turno), el('div', {}, t));
  }
  function ui() {
    testa(); laterale();
    const bot = (...b) => el('div', { className: 'bottoni' }, ...b);
    if (occupato || st.fase !== 'noi') return pan.replaceChildren(...(attore ? [riga(attore), el('p', { className: 'tenue' }, attore.lato === 'loro' ? 'Turno nemico' : '')] : [el('p', { className: 'tenue' }, st.fase === 'loro' ? 'Muovono i nemici…' : '')]));
    if (fase === 'scelto') return pan.replaceChildren(riga(sel), armi(), bot(btn('Agisci da qui', () => { apriAzione(); }), btn('Lascia', lascia, 'no')));
    if (fase === 'azione') {
      const b = [], bz = bersagli(sel), feriti = curabili(sel), amico = st.unita.find(u => R.convincibile(st, sel, u));
      if (bz.length) b.push(btn('Attacca', () => scegliBersaglio(bz[0]), 'si'));
      if (amico) b.push(btn('Parla con ' + nome(amico), () => agisci(() => R.parla(st, sel, amico)), 'si'));
      feriti.slice(0, 3).forEach(f => b.push(btn(`Cura ${nome(f)} (+${Math.min(R.potereCura(sel), f.stat.pv - f.pv)})`, () => agisci(() => R.cura(st, sel, f)), 'si')));
      if (sel.pozioni > 0 && sel.pv < sel.stat.pv) b.push(btn(`Pozione (${sel.pozioni})`, () => agisci(() => R.bevi(st, sel))));
      b.push(btn('Aspetta', () => agisci(() => R.attendi(st, sel))), btn('Indietro', annulla, 'no indietro'));
      return pan.replaceChildren(riga(sel), armi(), bot(...b));
    }
    if (fase === 'previsione') {
      const p = R.previsione(st, sel, bers), c = (x, k) => x ? k === 'danno' ? x.danno + (x.volte > 1 ? ' ×2' : '') : x[k] + '%' : '–';
      const nota = p.a.eff ? 'efficace!' : p.a.tri > 0 ? '▲ vantaggio' : p.a.tri < 0 ? '▼ svantaggio' : p.a.legame ? `legame +${p.a.legame * 5}` : 'vita';
      return pan.replaceChildren(el('div', { className: 'prev' },
        el('b', { className: 'noi' }, `${nome(sel)}, ${sel.pv}`), el('span', { className: 'c' }, nota), el('b', { className: 'loro' }, `${nome(bers)}, ${bers.pv}`),
        el('b', {}, c(p.a, 'danno')), el('span', { className: 'c' }, 'danno'), el('b', {}, p.d ? c(p.d, 'danno') : p.armaD ? 'non risponde' : 'disarmato'),
        el('b', {}, c(p.a, 'mira')), el('span', { className: 'c' }, 'colpisce'), el('b', {}, c(p.d, 'mira')),
        el('b', {}, c(p.a, 'crit')), el('span', { className: 'c' }, 'critico'), el('b', {}, c(p.d, 'crit'))),
      armi(), bot(btn('Attacca!', combatti, 'si'), btn('Indietro', () => { fase = 'azione'; bers = null; zonaBersagli(); ui(); }, 'no')));
    }
    const pronti = st.unita.filter(u => u.lato === 'noi' && !u.fatto).length;
    const info = guarda && guarda.unita ? el('div', {}, riga(guarda.unita), stat(guarda.unita)) : guarda ? (t => el('p', {}, el('b', {}, t.nome), t.costo > 90 ? ': non si passa.' : `: passi ${t.costo}, schivata +${t.schiva}, difesa +${t.dif}${t.cura ? ', cura ogni turno' : ''}.`))(R.terreno(st, guarda.x, guarda.y)) : el('div', {}, el('p', {}, pronti ? `Tocca un compagno per muoverlo. ${pronti === 1 ? 'Ne resta uno' : 'Ne restano ' + pronti}.` : 'Hanno agito tutti.'), el('div', { className: 'legenda' }, el('span', { className: 'a' }, 'dove arrivi'), el('span', { className: 'b' }, 'chi colpisci'), el('span', { className: 'c' }, 'chi curi'), el('span', { className: 'd' }, 'pericoli')));
    pan.replaceChildren(info, bot(btn('Fine turno', () => pronti ? conferma('Finire il turno?', `${pronti === 1 ? 'Un compagno può' : pronti + ' compagni possono'} ancora agire.`, 'Fine turno', turnoNemico) : turnoNemico(), pronti ? '' : 'si'), btn(`Clessidra (${st.clessidre})`, riavvolgi)));
    pan.querySelectorAll('button')[1].disabled = !foto.length || !st.clessidre;
  }
  const bersagli = u => st.unita.filter(o => o.lato !== u.lato && u.armi.some(a => R.aTiro(u, R.ARMI[a], R.dist(u, o)))).sort((a, b) => a.pv - b.pv);
  const curabili = u => R.potereCura(u) ? st.unita.filter(o => o.lato === u.lato && o.id !== u.id && o.pv < o.stat.pv && R.dist(o, u) <= R.raggioCura(u)).sort((a, b) => a.pv / a.stat.pv - b.pv / b.stat.pv) : [];
  // Caselle raggiunte dall'arma in mano partendo dai posti dati. I muri vuoti non contano.
  function portata(posti) {
    const w = R.arma(sel), cura = w && w.tipo === 'cura', p = cura ? { min: 1, max: R.raggioCura(sel) } : R.portata(sel, w), out = new Set();
    for (const q of posti) for (let dx = -p.max; dx <= p.max; dx++) for (let dy = -p.max; dy <= p.max; dy++) { const d = Math.abs(dx) + Math.abs(dy), x = q.x + dx, y = q.y + dy; if (d < p.min || d > p.max || x < 0 || y < 0 || x >= st.w || y >= st.h) continue; if (R.terreno(st, x, y).costo > 90 && !R.unitaIn(st, x, y)) continue; out.add(chiave(x, y)); }
    return { colpi: cura ? new Set() : out, cure: cura ? out : new Set() };
  }
  function zonaMossa() { zone = Object.assign({ muovi: new Set(Object.keys(reach).filter(k => reach[k].libera)) }, portata(Object.values(reach).filter(p => p.libera))); }
  function zonaBersagli() { zone = Object.assign({ muovi: new Set() }, portata([sel])); }
  const visibili = set => new Set([...set].filter(k => { const [x, y] = k.split(',').map(Number); return R.terreno(st, x, y).costo <= 90 || R.unitaIn(st, x, y); }));
  function ricalcola() { minacce = null; if (mostraMinacce) { minacce = new Set(); st.unita.filter(u => u.lato === 'loro').forEach(u => visibili(R.minaccia(st, u, u.ia === 'fermo')).forEach(k => minacce.add(k))); } }

  // ---------- comandi ----------
  function scegli(u) {
    sel = u; origine = { x: u.x, y: u.y, arma: u.arma }; reach = R.raggiungibili(st, u); fase = 'scelto'; guarda = null;
    zonaMossa(); v(u).anim = 'walk'; ui();
  }
  function lascia() { if (sel) { v(sel).anim = 'idle'; } sel = bers = null; fase = 'libero'; zone = vuota(); ui(); }
  function annulla() { const u = sel; Object.assign(u, origine); Object.assign(v(u), { x: u.x, y: u.y, anim: 'idle' }); lascia(); scegli(u); }
  function apriAzione() { fase = 'azione'; v(sel).anim = 'idle'; zonaBersagli(); ui(); }
  async function cammina(u, passi) {
    const q = v(u); q.anim = 'walk'; const ms = Opz.veloce ? 55 : 110;
    for (let i = 1; i < passi.length && vivo; i++) {
      const [x0, y0] = passi[i - 1], [x, y] = passi[i]; if (x !== x0) q.gira = x < x0;
      if (FERMO) { q.x = x; q.y = y; continue; }
      const t0 = performance.now(); let p = 0; while (p < 1 && vivo) { await new Promise(requestAnimationFrame); p = Math.min(1, (performance.now() - t0) / ms); q.x = x0 + (x - x0) * p; q.y = y0 + (y - y0) * p; }
    }
    q.anim = 'idle';
  }
  async function muovi(x, y) { occupato = true; ui(); zone = vuota(); await cammina(sel, R.percorso(reach, x, y)); sel.x = x; sel.y = y; occupato = false; }
  function scegliBersaglio(o) {
    bers = o; fase = 'previsione'; const r = R.dist(sel, o), ok = i => { const w = R.ARMI[sel.armi[i]]; return w && R.aTiro(sel, w, r); };
    if (!ok(sel.arma)) sel.arma = sel.armi.findIndex((a, i) => ok(i));
    zone = Object.assign(vuota(), { colpi: new Set([o.x + ',' + o.y]) }); v(sel).gira = o.x < sel.x || (o.x === sel.x && v(sel).gira); ui();
  }
  function scatta() { // stato prima della mossa, con l'unità ancora al punto di partenza
    const c = R.copia(st), u = sel && c.unita.find(o => o.id === sel.id); if (u) Object.assign(u, origine); foto.push(c); if (foto.length > 40) foto.shift();
  }
  async function agisci(f) { if (occupato || !sel) return; scatta(); occupato = true; zone = vuota(); const u = sel; const ev = f(); v(u).anim = 'idle'; sel = bers = null; fase = 'libero'; ui(); await racconta(ev); dopo(); }
  const combatti = () => { if (occupato || !sel || !bers) return; const a = sel, d = bers, pr = [R.copia(a), R.copia(d)]; return agisci(() => { const ev = R.attacca(st, a, d, a.arma); ev.duello = pr; return ev; }); };
  async function dopo() { occupato = false; ricalcola(); if (st.esito) return finita(); salva(st); ui(); if (st.unita.filter(u => u.lato === 'noi').every(u => u.fatto)) turnoNemico(); }

  async function racconta(ev) {
    if (ev.duello) {
      const [a, d] = ev.duello; await duello(a, d, ev);
      for (const u of [a, d]) if (!R.trova(st, u.id)) { const q = v(u); ombre.push({ x: q.x, y: q.y, cod: codice(u), gira: q.gira, t: 0 }); setTimeout(() => ombre.shift(), 900); await attesa(FERMO ? 0 : Opz.veloce ? 200 : 450); }
    }
    for (const e of ev) {
      const u = R.trova(st, e.id || e.a);
      if (e.tipo === 'cura' && e.quanto) { u && centra(u.x, u.y, true); lampo(u.x, u.y, '+' + e.quanto, '#8dffc0'); avviso(`${nome(u)} recupera ${e.quanto} di vita`); ui(); await attesa(Opz.veloce ? 250 : 600); }
      if (e.tipo === 'unito') { delete viste[e.id]; avviso(`${nome(u)} si unisce a te!`); await attesa(900); }
      if (e.tipo === 'arriva') { centra(u.x, u.y); avviso(`Rinforzi nemici: ${nome(u)}`); await attesa(Opz.veloce ? 350 : 750); }
      if (e.tipo === 'exp' && e.livello && u) await new Promise(r => {
        foglio(`${nome(u)} sale al livello ${e.livello}`, el('div', { className: 'scheda' }, Sprite.volto(u), el('div', { className: 'stat', style: 'grid-template-columns:1fr 1fr;font-size:16px' }, R.STAT.map(k => el('span', {}, el('span', {}, R.NOMI_STAT[k]), el('b', { style: e.su[k] ? 'color:var(--rosso)' : '' }, u.stat[k] + (e.su[k] ? ' +1' : '')))))), btn('Avanti', chiudi, 'si')); allaChiusura = r;
      });
    }
  }

  // Scontro ravvicinato, con i due sprite in grande. Un tocco lo accelera.
  async function duello(a, d, ev) {
    centra(d.x, d.y, true);
    const colpi = ev.filter(e => e.tipo === 'colpo'), exp = ev.find(e => e.tipo === 'exp');
    if (!Opz.duelli || FERMO) {
      for (const c of colpi) { const q = viste[c.da], z = viste[c.a]; if (q) { q.anim = 'attack'; q.t = 0; } if (z && c.colpito) { z.anim = 'hurt'; z.t = 0; z.colpito = 340; } if (z) lampo(z.x, z.y, c.colpito ? c.danno : 'Mancato', c.critico ? '#ffe08a' : c.colpito ? '#ffd0c2' : '#fff'); avviso(c.colpito ? `${nome(c.da === a.id ? a : d)}: ${c.danno} danni${c.critico ? ', critico!' : ''}` : `${nome(c.da === a.id ? a : d)} manca il colpo`); await attesa(Opz.veloce ? 300 : 650); for (const w of [q, z]) if (w) w.anim = 'idle'; }
      return;
    }
    let ritmo = Opz.veloce ? 2.2 : 1, corre = true;
    const sx = a.lato === 'noi' ? a : d, dx = sx === a ? d : a; // noi sempre a sinistra
    const pose = { [sx.id]: { u: sx, x: 0, anim: 'idle', t: 0 }, [dx.id]: { u: dx, x: 1, anim: 'idle', t: 300 } };
    const W = D.LS, H = 118, TERRA = 86, c = el('canvas', { width: W, height: H }), scena = el('div', { className: 'scena' }, c), sotto = el('div', { className: 'sotto' }), box = el('div', { id: 'duello', onclick: () => { ritmo = 4; } }, scena, sotto); mezzo.append(box);
    const stato = () => sotto.replaceChildren(...[sx, dx].map(u => el('div', { className: u.lato }, el('div', { className: 'n', style: 'font-weight:700' }, nome(u)), vita(u.pv, u.stat.pv), el('div', { className: 'tenue' }, `${Math.max(0, u.pv)}/${u.stat.pv} · ${(R.ARMI[u.armi[R.attiva(u)]] || R.ARMI[u.armi[0]]).nome}`)))); stato();
    const x2 = c.getContext('2d'); let t0 = performance.now(), scossa = 0, lampoB = 0; const scintille = [];
    // Il palco si dipinge una volta: panorama scelto dal terreno, suolo sotto i piedi di ciascuno, qualcosa ai lati.
    const palco = D.tela(W + 8, H), pg = palco.getContext('2d'), qui = u => (st.righe[u.y] || '')[u.x], conta = c => st.righe.join('').split(c).length - 1;
    const bg = D.dietro(st.righe, d.x, d.y) || D.dietro(st.righe, a.x, a.y) || (mappaCamp.luce === 'bruma' ? 'bruma' : conta('_') > 9 ? 'torre' : conta('c') > 5 ? 'villaggio' : conta('M') > 5 ? 'monte' : 'bosco');
    pg.imageSmoothingEnabled = false; pg.drawImage(D.sfondo(bg), 0, { torre: 168, bosco: 176, villaggio: 146, monte: 160, sala: 118, bruma: 176 }[bg], W, TERRA + 4, 0, 0, W + 8, TERRA + 4);
    [sx, dx].forEach((u, i) => { const m = D.suolo(st.righe, u.x, u.y), r = { terra: ':::::', sasso: '_____', acqua: '=====', erba: '.....' }[m], t = D.mappa([r, r, r], 0, true), X = i ? (W + 8) / 2 : 0; pg.drawImage(t, 32, 32, 92, 32, X, TERRA, 92, 32); const lato = { t: 'alb0g', c: 'casah', F: 'forte', M: 'roc0', C: 'campana', h: 'col0' }[qui(u)]; if (lato) D.piedi(pg, lato, i ? W - 6 : 14, TERRA + 6, i === 1); });
    pg.fillStyle = 'rgba(20,14,30,.3)'; pg.fillRect(0, TERRA, W + 8, 2); if (mappaCamp.luce === 'notte') { pg.globalCompositeOperation = 'multiply'; pg.fillStyle = '#8c94d0'; pg.fillRect(0, 0, W + 8, H); }
    const quadro = t => {
      if (!corre) return; requestAnimationFrame(quadro); const dt = (t - t0) * ritmo; t0 = t; x2.imageSmoothingEnabled = false; const s = scossa > 0 ? (scossa -= dt, Math.sin(t / 18) * 2 | 0) : 0;
      x2.drawImage(palco, s - 4, 0);
      for (const id of [dx.id, sx.id]) { const q = pose[id]; q.t += dt; const avanti = q.anim === 'attack' ? Math.sin(Math.min(1, q.t / 510) * Math.PI) * 34 : 0, X = (q.x ? W - 74 - avanti : 10 + avanti) + s | 0; if (q.via) continue; x2.fillStyle = 'rgba(16,10,26,.35)'; x2.fillRect(X + 18, TERRA + 13, 28, 3); x2.fillRect(X + 22, TERRA + 12, 20, 5); if (q.anim === 'hurt' && q.t < 90) x2.filter = 'brightness(2.6)'; x2.drawImage(Sprite.di(codice(q.u), q.anim, Sprite.fotogramma(q.anim, q.t), q.x === 1), X, TERRA + 15 - 59); x2.filter = 'none'; }
      for (let i = scintille.length - 1; i >= 0; i--) { const e = scintille[i]; e.t += dt; e.x += e.vx * dt; e.y += e.vy * dt; e.vy += .0004 * dt; if (e.t > 520) scintille.splice(i, 1); else { x2.fillStyle = e.c; x2.fillRect(e.x | 0, e.y | 0, e.t < 260 ? 3 : 2, e.t < 260 ? 3 : 2); } }
      if (lampoB > 0) { lampoB -= dt; x2.fillStyle = `rgba(255,250,230,${Math.max(0, lampoB / 260)})`; x2.fillRect(0, 0, W, H); }
    };
    requestAnimationFrame(quadro); const passo = ms => attesa(ms / ritmo); await passo(420);
    for (const k of colpi) {
      const q = pose[k.da], z = pose[k.a], posa = (o, n) => { o.anim = n; o.t = 0; };
      posa(q, 'attack'); await passo(250);
      const num = el('div', { className: 'num px', style: z.x ? 'right:16%' : 'left:16%' }, k.colpito ? (k.critico ? 'Critico ' : '') + k.danno : 'Mancato'); scena.append(num);
      if (k.colpito) { posa(z, 'hurt'); if (k.danno) { scossa = k.critico ? 380 : 160; if (k.critico) lampoB = 200; for (let i = 0; i < (k.critico ? 22 : 11); i++) scintille.push({ x: z.x ? W - 44 : 42, y: TERRA - 16, vx: (Math.random() - .5) * .16, vy: -.12 * Math.random(), t: 0, c: ['#fff6dc', '#ffd65a', '#ff8a4c'][i % 3] }); } z.u.pv = k.pv; stato(); }
      await passo(420); posa(q, 'idle'); if (z.u.pv <= 0) { posa(z, 'death'); await passo(800); } else posa(z, 'idle'); num.remove(); await passo(120);
    }
    if (exp) { scena.append(el('div', { className: 'num px', style: 'left:0;right:0;text-align:center;font-size:24px' }, `+${exp.exp} esperienza`)); await passo(650); }
    corre = false; box.remove();
  }

  async function annuncia(t, col) { if (FERMO) { avviso(t); return; } const f = el('div', { id: 'fase', className: 'px', style: 'background:' + col }, t); campo.append(f); await attesa(Opz.veloce ? 600 : 1100); f.remove(); }
  async function turnoNemico() {
    if (occupato || st.esito) return; scatta(); lascia(); guarda = null; occupato = true;
    const ev = R.passa(st); ui(); await annuncia('Turno nemico', 'rgba(184,58,37,.92)'); await racconta(ev);
    for (const id of st.unita.filter(u => u.lato === 'loro' && !u.fatto).map(u => u.id)) {
      const u = R.trova(st, id); if (!vivo) return; if (!u || st.esito) continue;
      attore = u; ui(); const m = R.decidi(st, u), r = R.raggiungibili(st, u);
      if (m.x !== u.x || m.y !== u.y) { centra(u.x, u.y, true); await cammina(u, R.percorso(r, m.x, m.y)); }
      const d = m.bersaglio && R.trova(st, m.bersaglio), pr = d && !m.cura ? [R.copia(Object.assign({}, u, { x: m.x, y: m.y, arma: m.arma })), R.copia(d)] : null;
      if (d) v(u).gira = d.x < m.x || (d.x === m.x && v(u).gira);
      const e2 = R.esegui(st, u, m); if (pr) e2.duello = pr; await racconta(e2);
    }
    attore = null;
    if (!vivo) return;
    if (!st.esito) { const e3 = R.passa(st); if (!st.esito) { ricalcola(); testa(); await annuncia('Tocca a te', 'rgba(31,107,138,.94)'); await racconta(e3); } }
    occupato = false; ricalcola(); if (st.esito) return finita(); salva(st); const c = st.unita.find(u => u.lato === 'noi' && u.capo) || st.unita[0]; centra(c.x, c.y, true); ui();
  }
  function riavvolgi() {
    if (!foto.length || !st.clessidre) return; const n = st.clessidre - 1, p = foto.pop();
    for (const k of Object.keys(st)) delete st[k]; Object.assign(st, p, { clessidre: n }); for (const k in viste) delete viste[k];
    occupato = false; guarda = attore = null; ombre.length = 0; lascia(); ricalcola(); salva(st); ui(); avviso('Un passo indietro');
  }
  function finita() {
    const vinta = st.esito === 'vittoria'; salva(st); $('foglio').dataset.fisso = '1'; const via = f => () => { delete $('foglio').dataset.fisso; chiudi(); f(); };
    const m = camp.mappe[st.mappa] || {}, patt = st.mappa === '~pattuglia';
    const caduti = st.caduti.map(id => (camp.eroi.find(e => e.id === id) || {}).nome).filter(Boolean);
    foglio(vinta ? 'Vittoria' : 'Sconfitta', el('p', {}, vinta ? `In ${st.turno} ${st.turno === 1 ? 'turno' : 'turni'}. ${caduti.length ? 'Caduti: ' + caduti.join(', ') + '.' : 'Tutti in piedi.'}${!prova && (m.premio || patt) ? ` Ricevi ${m.premio || 50} rintocchi.` : ''}` : 'Il capo squadra è caduto.'),
      el('div', { className: 'pila' }, vinta && btn('Continua', via(() => fine(st)), 'si'), !vinta && foto.length > 0 && st.clessidre > 0 && btn(`Usa la clessidra (${st.clessidre})`, via(riavvolgi), 'si'), !vinta && btn('Ricomincia la battaglia', via(() => fine(null, 'riprova'))), !vinta && patt && btn('Torna in città', via(() => fine(null, 'ritirata'))), !vinta && m.sconfitta && !prova && btn('Accetta la sconfitta e vai avanti', via(() => fine(st, 'sconfitta')))));
  }
  function menu() {
    if (occupato) return;
    const interr = (t, k) => el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: Opz[k], onchange: e => { Opz[k] = e.target.checked; Mem.scrivi('opzioni', Opz); } }), t);
    foglio('Menu', interr('Mostra gli scontri in grande', 'duelli'), interr('Animazioni veloci', 'veloce'), el('p', { className: 'tenue' }, 'Spada batte ascia, ascia batte lancia, lancia batte spada. Chi ha almeno 4 di velocità in più colpisce due volte. Stare accanto a un compagno aiuta a colpire e a schivare. La corona segna i capi. Con un fumetto sulla testa si può parlare. Un cuore segna i compagni con un legame: entro due caselle si aiutano di più.'),
      el('div', { className: 'pila' }, btn('Ricomincia la battaglia', () => conferma('Ricominciare?', 'Perdi i progressi di questa battaglia.', 'Ricomincia', () => fine(null, 'riprova'))), btn(prova ? 'Torna all’editor' : 'Esci (la partita resta salvata)', () => { chiudi(); fine(null, 'esci'); }), btn('Chiudi', chiudi, 'no')));
  }

  async function tocca(x, y) {
    if (occupato || st.fase !== 'noi' || st.esito || x < 0 || y < 0 || x >= st.w || y >= st.h) return;
    const u = R.unitaIn(st, x, y), k = x + ',' + y;
    if (fase === 'previsione') { if (u && u.id === bers.id) return combatti(); if (u && bersagli(sel).includes(u)) return scegliBersaglio(u); fase = 'azione'; bers = null; zonaBersagli(); return ui(); }
    if (fase === 'azione') { if (u && bersagli(sel).includes(u)) return scegliBersaglio(u); if (u && curabili(sel).includes(u)) return agisci(() => R.cura(st, sel, u)); if (u && u === sel) return; const i = pan.querySelector('.indietro'); if (i) { i.classList.remove('lampo'); void i.offsetWidth; i.classList.add('lampo'); } return; }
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
    guarda = { x, y, unita: u }; zone = { muovi: new Set(), colpi: u && u.lato === 'loro' ? visibili(R.minaccia(st, u, u.ia === 'fermo')) : new Set(), cure: new Set() }; ui();
  }
  let giu = null;
  tela.onpointerdown = e => { giu = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, id: e.pointerId }; tela.setPointerCapture(e.pointerId); };
  tela.onpointermove = e => { if (!giu || giu.id !== e.pointerId) return; const dx = e.clientX - giu.x, dy = e.clientY - giu.y; if (giu.tira || Math.hypot(dx, dy) > 9) { giu.tira = true; cam.x = giu.cx - dx; cam.y = giu.cy - dy; ferma(); } };
  tela.onpointerup = e => { if (!giu) return; const t = giu; giu = null; if (t.tira) return; const r = tela.getBoundingClientRect(); tocca(Math.floor((e.clientX - r.left + cam.x) / lato), Math.floor((e.clientY - r.top + cam.y) / lato)); };
  tela.onpointercancel = () => { giu = null; };

  const ro = new ResizeObserver(misura); ro.observe(campo);
  nodo.via = () => { vivo = false; ro.disconnect(); };
  nodo.st = st; nodo.tocca = tocca; nodo.punto = (x, y) => { const r = tela.getBoundingClientRect(); return [r.left + (x + .5) * lato - cam.x, r.top + (y + .5) * lato - cam.y]; };
  App.mostra(nodo); misura(); const c = st.unita.find(u => u.lato === 'noi' && u.capo) || st.unita[0]; centra(c.x, c.y); ui(); requestAnimationFrame(disegna);
  if (st.esito) finita(); else if (st.fase === 'loro') { st.fase = 'noi'; ui(); }
  return nodo;
}
