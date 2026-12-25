// Schermata di battaglia: disegna lo stato di Regole e traduce i tocchi in mosse.
function Battaglia(camp, st, fine, salva, prova) {
  let fase = 'libero', sel = null, reach = null, bers = null, origine = null, mostraMinacce = false, vivo = true, occupato = false, guarda = null;
  let zone = { muovi: new Set(), colpi: new Set() }, minacce = null, cam = { x: 0, y: 0 }, lato = 48, dpr = 1;
  const foto = [], viste = {}; // foto: stati precedenti per la clessidra; viste: posizione disegnata di ogni unità
  const fondo = D.mappa(st.righe);
  const tela = el('canvas', { 'aria-label': 'Mappa della battaglia' }), campo = el('div', { id: 'campo' }, tela), pan = el('div', { id: 'pannello' });
  const obT = el('div', { className: 'ob' }), bMin = el('button', { type: 'button', title: 'Zone pericolose', 'aria-label': 'Mostra le caselle che i nemici possono colpire', 'aria-pressed': 'false', onclick: () => { mostraMinacce = !mostraMinacce; bMin.setAttribute('aria-pressed', mostraMinacce); ricalcola(); } }, 'Pericoli');
  const nodo = el('section', { id: 'battaglia', className: 'piena' }, el('div', { className: 'testa' }, obT, bMin, el('button', { type: 'button', 'aria-label': 'Menu', onclick: menu }, 'Menu')), campo, pan);
  const g = tela.getContext('2d');
  const nome = u => u.nome, v = u => viste[u.id] || (viste[u.id] = { x: u.x, y: u.y, anim: 'idle', t: Math.random() * 700, gira: u.lato === 'loro' });
  const cod = {}; const codice = u => cod[u.id + u.sprite + u.classe] || (cod[u.id + u.sprite + u.classe] = Sprite.codice(u));

  // ---------- disegno ----------
  function misura() {
    const r = campo.getBoundingClientRect(); if (!r.width) return;
    dpr = Math.min(3, devicePixelRatio || 1);
    lato = Math.max(40, Math.min(72, r.width / st.w, Math.max(r.height / st.h, r.width / st.w * .8)));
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
  function disegna(ora) {
    if (!vivo) return; requestAnimationFrame(disegna);
    const dt = Math.min(60, ora - prima); prima = ora;
    const L = lato * dpr, ox = -cam.x * dpr, oy = -cam.y * dpr;
    g.imageSmoothingEnabled = false; g.fillStyle = '#18323b'; g.fillRect(0, 0, tela.width, tela.height);
    g.drawImage(fondo, Math.round(ox), Math.round(oy), Math.round(L * st.w), Math.round(L * st.h));
    const casella = (k, col, bordo) => { const [x, y] = k.split(',').map(Number); g.fillStyle = col; g.fillRect(ox + x * L + dpr, oy + y * L + dpr, L - 2 * dpr, L - 2 * dpr); if (bordo) { g.strokeStyle = bordo; g.lineWidth = 2 * dpr; g.strokeRect(ox + x * L + 2 * dpr, oy + y * L + 2 * dpr, L - 4 * dpr, L - 4 * dpr); } };
    if (minacce) minacce.forEach(k => casella(k, 'rgba(150,30,90,.34)'));
    zone.colpi.forEach(k => { if (!zone.muovi.has(k)) casella(k, 'rgba(200,50,30,.42)'); });
    zone.muovi.forEach(k => casella(k, 'rgba(30,110,170,.5)', 'rgba(200,235,250,.35)'));
    const o = st.obiettivo; if (o.tipo === 'raggiungi') casella(o.x + ',' + o.y, `rgba(255,214,90,${FERMO ? .5 : .4 + .2 * Math.sin(ora / 300)})`, '#fff0b0');
    if (sel) casella(sel.x + ',' + sel.y, 'rgba(255,255,255,.18)', '#fff'); if (guarda) casella(guarda.x + ',' + guarda.y, 'rgba(255,255,255,.12)', '#ffd9c9');
    const L2 = L * 1.5, k = L2 / 64;
    for (const u of [...st.unita].sort((a, b) => v(a).y - v(b).y)) {
      const q = v(u); if (!FERMO || q.anim !== 'idle') q.t += dt;
      const cx = ox + (q.x + .5) * L, base = oy + (q.y + .93) * L;
      g.fillStyle = u.lato === 'noi' ? 'rgba(22,76,104,.75)' : 'rgba(130,28,18,.75)'; g.beginPath(); g.ellipse(cx, base - 2 * dpr, L * .33, L * .13, 0, 0, 7); g.fill();
      if (u.fatto && u.lato === st.fase) g.filter = 'grayscale(.9) brightness(.75)';
      g.drawImage(Sprite.di(codice(u), q.anim, Sprite.fotogramma(q.anim, q.t), q.gira), Math.round(cx - L2 / 2), Math.round(base - 59 * k), Math.round(L2), Math.round(L2)); g.filter = 'none';
      const bw = L * .7, bh = 4 * dpr, f = u.pv / u.stat.pv; g.fillStyle = '#1c2f36'; g.fillRect(cx - bw / 2 - dpr, base + dpr, bw + 2 * dpr, bh + dpr); g.fillStyle = f > .6 ? '#6fd07e' : f > .3 ? '#f2bd4b' : '#ff7a55'; g.fillRect(cx - bw / 2, base + dpr, bw * f, bh);
      if (u.capo) { const s = 3 * dpr, x = cx + L * .27, y = base - L * .98; g.fillStyle = '#1c2f36'; g.fillRect(x - s, y - s, s * 5, s * 4); g.fillStyle = u.lato === 'noi' ? '#ffe08a' : '#ff9a7d'; for (const i of [0, 1, 2]) g.fillRect(x + (i - .0) * s * 1.05, y, s * .8, s); g.fillRect(x, y + s, s * 3, s); }
      if (sel && sel !== u && sel.eroe && u.eroe && u.lato === 'noi' && (st.gradi || {})[R.chiave(sel.eroe, u.eroe)]) { const s = Math.max(1, L * .05 | 0), x = cx - L * .42, y = base - L * .95; [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]].forEach(([i, j]) => { g.fillStyle = '#ff6f7d'; g.fillRect(x + i * s, y + j * s, s, s); }); }
      if (sel && sel.capo && R.convincibile(st, sel, u) || (!sel && u.lato === 'loro' && u.eroe)) { g.fillStyle = '#fff6dc'; g.fillRect(cx - L * .38, base - L, L * .3, L * .2); g.fillStyle = '#1c2f36'; for (const i of [0, 1, 2]) g.fillRect(cx - L * .33 + i * L * .08, base - L * .92, L * .04, L * .05); }
    }
  }

  // ---------- pannello ----------
  function riga(u) {
    const w = R.arma(u) || R.ARMI[u.armi[0]];
    return el('div', { className: 'scheda ' + u.lato }, Sprite.volto(u, u.lato === 'loro'), el('div', {}, el('div', { className: 'n' }, el('span', {}, nome(u)), el('span', {}, 'Liv ' + u.liv)), vita(u.pv, u.stat.pv), el('div', { className: 'tenue' }, `Vita ${u.pv}/${u.stat.pv} · ${R.CLASSI[u.classe].nome} · ${w.nome}`)));
  }
  const stat = u => el('div', { className: 'stat', title: R.CLASSI[u.classe].talento ? R.TALENTI[R.CLASSI[u.classe].talento].testo : '' }, R.STAT.slice(1).map(k => el('span', {}, el('span', { className: 'tenue' }, { for: 'Forza', mag: 'Magia', abi: 'Abil.', vel: 'Vel.', fort: 'Fort.', dif: 'Difesa', res: 'Resist.' }[k]), el('b', {}, String(u.stat[k])))), el('span', {}, el('span', { className: 'tenue' }, 'Passi'), el('b', {}, String(R.CLASSI[u.classe].mov))));
  function testa() {
    const o = st.obiettivo, t = o.tipo === 'resisti' ? `Resisti fino al turno ${o.turni}` : R.OBIETTIVI[o.tipo];
    obT.replaceChildren(el('b', {}, 'Turno ' + st.turno), el('div', {}, t));
  }
  function ui() {
    testa();
    const bot = (...b) => el('div', { className: 'bottoni' }, ...b);
    if (occupato || st.fase !== 'noi') return pan.replaceChildren(el('p', { className: 'tenue' }, st.fase === 'loro' ? 'Muovono i nemici…' : ''));
    if (fase === 'scelto') return pan.replaceChildren(riga(sel), stat(sel), bot(btn('Agisci da qui', () => { apriAzione(); }), btn('Lascia', lascia, 'no')));
    if (fase === 'azione') {
      const b = [], bz = bersagli(sel), feriti = curabili(sel), amico = st.unita.find(u => R.convincibile(st, sel, u));
      if (bz.length) b.push(btn('Attacca', () => scegliBersaglio(bz[0]), 'si'));
      if (amico) b.push(btn('Parla con ' + nome(amico), () => agisci(() => R.parla(st, sel, amico)), 'si'));
      feriti.slice(0, 3).forEach(f => b.push(btn(`Cura ${nome(f)} (+${Math.min(R.potereCura(sel), f.stat.pv - f.pv)})`, () => agisci(() => R.cura(st, sel, f)), 'si')));
      if (sel.pozioni > 0 && sel.pv < sel.stat.pv) b.push(btn(`Pozione (${sel.pozioni})`, () => agisci(() => R.bevi(st, sel))));
      b.push(btn('Aspetta', () => agisci(() => R.attendi(st, sel))), btn('Indietro', annulla, 'no'));
      return pan.replaceChildren(riga(sel), bot(...b));
    }
    if (fase === 'previsione') {
      const p = R.previsione(st, sel, bers), c = (x, k) => x ? k === 'danno' ? x.danno + (x.volte > 1 ? ' ×2' : '') : x[k] + '%' : '–';
      const usabili = sel.armi.map((a, i) => i).filter(i => R.aTiro(sel, R.ARMI[sel.armi[i]], R.dist(sel, bers)));
      const segno = p.a.tri > 0 ? ' ▲' : p.a.tri < 0 ? ' ▼' : '';
      return pan.replaceChildren(el('div', { className: 'prev' },
        el('b', { className: 'noi' }, `${nome(sel)}, ${sel.pv}`), el('span', { className: 'c' }, 'vita'), el('b', { className: 'loro' }, `${nome(bers)}, ${bers.pv}`),
        el('span', {}, p.armaA.nome + segno), el('span', { className: 'c' }, p.a.eff ? 'efficace!' : p.a.legame ? `legame +${p.a.legame * 5}` : 'arma'), el('span', {}, p.armaD ? p.armaD.nome : '–'),
        el('b', {}, c(p.a, 'danno')), el('span', { className: 'c' }, 'danno'), el('b', {}, p.d ? c(p.d, 'danno') : 'non risponde'),
        el('b', {}, c(p.a, 'mira')), el('span', { className: 'c' }, 'colpisce'), el('b', {}, c(p.d, 'mira')),
        el('b', {}, c(p.a, 'crit')), el('span', { className: 'c' }, 'critico'), el('b', {}, c(p.d, 'crit'))),
      bot(btn('Attacca!', combatti, 'si'), usabili.length > 1 && btn('Cambia arma', () => { sel.arma = usabili[(usabili.indexOf(sel.arma) + 1) % usabili.length]; ui(); }), btn('Indietro', () => { fase = 'azione'; bers = null; zonaBersagli(); ui(); }, 'no')));
    }
    const pronti = st.unita.filter(u => u.lato === 'noi' && !u.fatto).length;
    const info = guarda && guarda.unita ? el('div', {}, riga(guarda.unita), stat(guarda.unita)) : guarda ? (t => el('p', {}, el('b', {}, t.nome), t.costo > 90 ? ': non si passa.' : `: passi ${t.costo}, schivata +${t.schiva}, difesa +${t.dif}${t.cura ? ', cura ogni turno' : ''}.`))(R.terreno(st, guarda.x, guarda.y)) : el('p', {}, pronti ? `Tocca un compagno per muoverlo. ${pronti === 1 ? 'Ne resta uno' : 'Ne restano ' + pronti}.` : 'Hanno agito tutti.');
    pan.replaceChildren(info, bot(btn('Fine turno', () => pronti ? conferma('Finire il turno?', `${pronti === 1 ? 'Un compagno può' : pronti + ' compagni possono'} ancora agire.`, 'Fine turno', turnoNemico) : turnoNemico(), pronti ? '' : 'si'), btn(`Clessidra (${st.clessidre})`, riavvolgi)));
    pan.querySelectorAll('button')[1].disabled = !foto.length || !st.clessidre;
  }
  const bersagli = u => st.unita.filter(o => o.lato !== u.lato && u.armi.some(a => R.aTiro(u, R.ARMI[a], R.dist(u, o)))).sort((a, b) => a.pv - b.pv);
  const curabili = u => R.potereCura(u) ? st.unita.filter(o => o.lato === u.lato && o.id !== u.id && o.pv < o.stat.pv && R.dist(o, u) <= R.raggioCura(u)).sort((a, b) => a.pv / a.stat.pv - b.pv / b.stat.pv) : [];
  function zonaBersagli() { zone = { muovi: new Set(), colpi: new Set(bersagli(sel).map(o => o.x + ',' + o.y)) }; }
  function ricalcola() { minacce = null; if (mostraMinacce) { minacce = new Set(); st.unita.filter(u => u.lato === 'loro').forEach(u => R.minaccia(st, u, u.ia === 'fermo').forEach(k => minacce.add(k))); } }

  // ---------- comandi ----------
  function scegli(u) {
    sel = u; origine = { x: u.x, y: u.y, arma: u.arma }; reach = R.raggiungibili(st, u); fase = 'scelto'; guarda = null;
    zone = { muovi: new Set(Object.keys(reach).filter(k => reach[k].libera)), colpi: R.minaccia(st, u) }; v(u).anim = 'walk'; ui();
  }
  function lascia() { if (sel) { v(sel).anim = 'idle'; } sel = bers = null; fase = 'libero'; zone = { muovi: new Set(), colpi: new Set() }; ui(); }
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
  async function muovi(x, y) { occupato = true; ui(); zone = { muovi: new Set(), colpi: new Set() }; await cammina(sel, R.percorso(reach, x, y)); sel.x = x; sel.y = y; occupato = false; }
  function scegliBersaglio(o) {
    bers = o; fase = 'previsione'; const r = R.dist(sel, o), ok = i => { const w = R.ARMI[sel.armi[i]]; return w && R.aTiro(sel, w, r); };
    if (!ok(sel.arma)) sel.arma = sel.armi.findIndex((a, i) => ok(i));
    zone = { muovi: new Set(), colpi: new Set([o.x + ',' + o.y]) }; v(sel).gira = o.x < sel.x || (o.x === sel.x && v(sel).gira); ui();
  }
  function scatta() { // stato prima della mossa, con l'unità ancora al punto di partenza
    const c = R.copia(st), u = sel && c.unita.find(o => o.id === sel.id); if (u) Object.assign(u, origine); foto.push(c); if (foto.length > 40) foto.shift();
  }
  async function agisci(f) { scatta(); occupato = true; zone = { muovi: new Set(), colpi: new Set() }; const u = sel; const ev = f(); v(u).anim = 'idle'; sel = bers = null; fase = 'libero'; await racconta(ev); dopo(); }
  const combatti = () => { const a = sel, d = bers, pr = [R.copia(a), R.copia(d)]; return agisci(() => { const ev = R.attacca(st, a, d, a.arma); ev.duello = pr; return ev; }); };
  async function dopo() { occupato = false; ricalcola(); if (st.esito) return finita(); salva(st); ui(); if (st.unita.filter(u => u.lato === 'noi').every(u => u.fatto)) turnoNemico(); }

  async function racconta(ev) {
    if (ev.duello) await duello(ev.duello[0], ev.duello[1], ev);
    for (const e of ev) {
      const u = R.trova(st, e.id || e.a);
      if (e.tipo === 'cura' && e.quanto) { u && centra(u.x, u.y, true); avviso(`${nome(u)} recupera ${e.quanto} di vita`); ui(); await attesa(Opz.veloce ? 250 : 600); }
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
      for (const c of colpi) { const q = viste[c.da], z = viste[c.a]; if (q) { q.anim = 'attack'; q.t = 0; } if (z && c.colpito) { z.anim = 'hurt'; z.t = 0; } avviso(c.colpito ? `${nome(c.da === a.id ? a : d)}: ${c.danno} danni${c.critico ? ', critico!' : ''}` : `${nome(c.da === a.id ? a : d)} manca il colpo`); await attesa(Opz.veloce ? 300 : 650); for (const w of [q, z]) if (w) w.anim = 'idle'; }
      return;
    }
    let ritmo = Opz.veloce ? 2.2 : 1, corre = true;
    const sx = a.lato === 'noi' ? a : d, dx = sx === a ? d : a; // noi sempre a sinistra
    const pose = { [sx.id]: { u: sx, x: 0, anim: 'idle', t: 0 }, [dx.id]: { u: dx, x: 1, anim: 'idle', t: 300 } };
    const c = el('canvas', { width: 150, height: 108 }), scena = el('div', { className: 'scena' }, c), sotto = el('div', { className: 'sotto' }), box = el('div', { id: 'duello', onclick: () => { ritmo = 4; } }, scena, sotto); campo.append(box);
    const stato = () => sotto.replaceChildren(...[sx, dx].map(u => el('div', { className: u.lato }, el('div', { className: 'n', style: 'font-weight:700' }, nome(u)), vita(u.pv, u.stat.pv), el('div', { className: 'tenue' }, `${Math.max(0, u.pv)}/${u.stat.pv} · ${(R.arma(u) || R.ARMI[u.armi[0]]).nome}`)))); stato();
    const x2 = c.getContext('2d'), terra = u => D.casella(st.righe[u.y][u.x], u.x, u.y); let t0 = performance.now(), scossa = 0;
    const cielo = st.righe[sx.y][sx.x] === '_' || st.righe[sx.y][sx.x] === 'C' ? 'sala' : 'bosco';
    const quadro = t => {
      if (!corre) return; requestAnimationFrame(quadro); const dt = (t - t0) * ritmo; t0 = t; x2.imageSmoothingEnabled = false; const s = scossa > 0 ? (scossa -= dt, Math.sin(t / 18) * 2 | 0) : 0;
      x2.drawImage(D.sfondo(cielo), 0, 18, 112, 88, s, 0, 150, 84); for (let i = 0; i < 10; i++) for (const r of [0, 1]) x2.drawImage(terra(i < 5 ? sx : dx), i * 16 - 5 + s, 78 + r * 16);
      for (const id of [dx.id, sx.id]) { const q = pose[id]; q.t += dt; const avanti = q.anim === 'attack' ? Math.sin(Math.min(1, q.t / 510) * Math.PI) * 26 : 0; if (q.via) continue; x2.drawImage(Sprite.di(codice(q.u), q.anim, Sprite.fotogramma(q.anim, q.t), q.x === 1), (q.x ? 80 - avanti : 6 + avanti) + s | 0, 34); }
    };
    requestAnimationFrame(quadro); const passo = ms => attesa(ms / ritmo); await passo(420);
    for (const k of colpi) {
      const q = pose[k.da], z = pose[k.a], posa = (o, n) => { o.anim = n; o.t = 0; };
      posa(q, 'attack'); await passo(250);
      const num = el('div', { className: 'num px', style: z.x ? 'right:16%' : 'left:16%' }, k.colpito ? (k.critico ? 'Critico ' : '') + k.danno : 'Mancato'); scena.append(num);
      if (k.colpito) { posa(z, 'hurt'); if (k.danno) scossa = k.critico ? 380 : 160; z.u.pv = k.pv; stato(); }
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
      const m = R.decidi(st, u), r = R.raggiungibili(st, u);
      if (m.x !== u.x || m.y !== u.y) { centra(u.x, u.y, true); await cammina(u, R.percorso(r, m.x, m.y)); }
      const d = m.bersaglio && R.trova(st, m.bersaglio), pr = d && !m.cura ? [R.copia(Object.assign({}, u, { x: m.x, y: m.y, arma: m.arma })), R.copia(d)] : null;
      if (d) v(u).gira = d.x < m.x || (d.x === m.x && v(u).gira);
      const e2 = R.esegui(st, u, m); if (pr) e2.duello = pr; await racconta(e2);
    }
    if (!vivo) return;
    if (!st.esito) { const e3 = R.passa(st); if (!st.esito) { ricalcola(); testa(); await annuncia('Tocca a te', 'rgba(31,107,138,.94)'); await racconta(e3); } }
    occupato = false; ricalcola(); if (st.esito) return finita(); salva(st); const c = st.unita.find(u => u.lato === 'noi' && u.capo) || st.unita[0]; centra(c.x, c.y, true); ui();
  }
  function riavvolgi() {
    if (!foto.length || !st.clessidre) return; const n = st.clessidre - 1, p = foto.pop();
    for (const k of Object.keys(st)) delete st[k]; Object.assign(st, p, { clessidre: n }); for (const k in viste) delete viste[k];
    occupato = false; guarda = null; lascia(); ricalcola(); salva(st); ui(); avviso('Un passo indietro');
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
    if (fase === 'azione') { if (u && bersagli(sel).includes(u)) return scegliBersaglio(u); return annulla(); }
    if (fase === 'scelto') {
      if (u && u.id === sel.id) return apriAzione();
      if (u && u.lato === 'loro' && zone.colpi.has(k)) { // tocco diretto sul nemico: trova da solo la casella migliore
        let m = null;
        for (const p of Object.values(reach)) if (p.libera) sel.armi.forEach((a, i) => { const w = R.ARMI[a], r = R.dist(p, u); if (!R.aTiro(sel, w, r)) return; const f = R.previsione(st, sel, u, i, { x: p.x, y: p.y, arma: i }), val = f.a.danno * f.a.mira * f.a.volte / 100 - (f.d ? f.d.danno * f.d.mira * f.d.volte / 100 : 0) + R.terreno(st, p.x, p.y).schiva / 15 - p.c * .05; if (!m || val > m.val) m = { val, p, i }; });
        if (m) { await muovi(m.p.x, m.p.y); sel.arma = m.i; return scegliBersaglio(u); }
      }
      if (reach[k] && reach[k].libera) { await muovi(x, y); return apriAzione(); }
      lascia(); if (!u) return;
    }
    if (u && u.lato === 'noi' && !u.fatto) return scegli(u);
    guarda = { x, y, unita: u }; zone = { muovi: new Set(), colpi: u && u.lato === 'loro' ? R.minaccia(st, u, u.ia === 'fermo') : new Set() }; ui();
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
