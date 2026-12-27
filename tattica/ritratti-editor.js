// L'editor dei ritratti: si parte da una base, si sceglie quanto semplificarla, si disegnano i lineamenti, si cambiano i colori e si ritocca a matita.
// Quello che si salva resta su questo dispositivo e si vede subito nel gioco.
function EditorRitratti(chi, sched) {
  const RI = Ritratti, NOMI = { scrivano: 'Lo Scrivano', campanaro: 'Primo Campanaro', spina_vecchia: 'Spina vecchia', donna: 'Una donna', luce: 'Una luce', bambina: 'La bambina', vicina: 'La vicina', vicino: 'Il vicino' };
  const nomeDi = k => NOMI[k] || k[0].toUpperCase() + k.slice(1), copia = o => JSON.parse(JSON.stringify(o)), uscita = () => (corsa ? riprendi() : titolo());
  const pronto = k => RI.propri()[k] || VOLTI[k], cornice = (nodo, id) => App.mostra(el('section', { id, className: 'piena' }, nodo));
  if (!chi) { // la galleria
    const g = el('div', { className: 'galleria' }, Object.keys(RICETTE).map(k => { const c = RI.disegna(pronto(k)); return el('button', { type: 'button', className: RI.propri()[k] ? 'mio' : '', onclick: () => EditorRitratti(k) }, c, el('span', {}, nomeDi(k))); }));
    App.mostra(el('section', { id: 'ritratti', className: 'piena' }, el('div', { className: 'testa' }, btn('Indietro', uscita), el('b', { className: 'px' }, 'Ritratti'), btn('Altro', altro)), el('div', { className: 'corpo' }, el('p', { className: 'nota' }, 'Tocca un volto per cambiarlo. Quelli segnati li hai modificati tu.'), g)));
    return;
  }
  function altro() {
    const miei = Object.keys(RI.propri()).length;
    foglio('Ritratti', el('p', {}, miei ? `Hai modificato ${miei === 1 ? 'un ritratto' : miei + ' ritratti'}.` : 'Non hai ancora modificato nessun ritratto.'), el('div', { className: 'pila' },
      btn('Copia i miei ritratti', async () => { const t = JSON.stringify(Object.fromEntries(Object.entries(RI.propri()).map(([k, r]) => [k, r.ric]))); try { await navigator.clipboard.writeText(t); avviso('Copiati: incollali dove vuoi'); } catch (e) { avviso('Copia non riuscita'); } }), btn('Incolla dei ritratti', incolla),
      miei ? btn('Rimetti tutti gli originali', () => conferma('Rimettere gli originali?', 'Le tue modifiche a tutti i ritratti vanno perse.', 'Rimetti', () => { for (const k of Object.keys(RI.propri())) RI.salva(k); EditorRitratti(); })) : null, btn('Chiudi', chiudi, 'si')));
  }
  function incolla() {
    const a = el('textarea', { rows: 6, placeholder: 'Incolla qui il testo copiato', 'aria-label': 'Testo dei ritratti' });
    foglio('Incolla dei ritratti', a, el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Incolla', async () => {
      let n = 0; try { const o = JSON.parse(a.value); for (const k in o) if (Object.hasOwn(RICETTE, k) && Object.hasOwn(BASI_RITRATTI, o[k].base)) { const r = await Forno.cuoci(o[k]); delete r.orig; r.ric = o[k]; if (!RI.salva(k, r)) throw 0; n++; } } catch (e) { return avviso('Questo testo non va bene'); }
      if (!n) return avviso('Non c’è nessun ritratto in questo testo'); chiudi(); EditorRitratti(); avviso(n === 1 ? 'Un ritratto aggiunto' : n + ' ritratti aggiunti');
    }, 'si')));
  }
  // ---------- un volto ----------
  let ric = copia((RI.propri()[chi] || {}).ric || RICETTE[chi]), cotto = null, tab = sched || 'volto', giro = 0, sporco = false, tono = null, attrezzo = 'matita', scelti = new Set(), lente = 1, vista = [0, 0], corsaDito = false; const storico = [];
  ric.stile = Object.assign({}, Forno.STILE, ric.stile); ric.v = Object.assign({}, ric.v); ric.colori = ric.colori || []; ric.t = ric.t || [];
  const quadro = Object.assign(RI.tela(64), { className: 'quadro' }), piccolo = el('span', { className: 'busto' }), mostra = el('div', { className: 'mostra' }, fondale('villaggio'), quadro, piccolo), pannello = el('div', { className: 'corpo', role: 'tabpanel' }), schede = el('div', { className: 'schede', role: 'tablist' });
  const TAB = { volto: 'Volto', colori: 'Colori', stile: 'Stile', base: 'Base', matita: 'Matita' };
  for (const k in TAB) schede.append(el('button', { type: 'button', role: 'tab', onclick: () => { tab = k; lente = k === 'matita' ? 2 : 1; pan(); vai(); } }, TAB[k]));
  const bSalva = btn('Salva', salva, 'si'), bAnnulla = btn('Annulla', () => { if (!storico.length) return; ric = storico.pop(); sporco = true; cuoci(); });
  App.mostra(el('section', { id: 'ritratto', className: 'piena' }, el('div', { className: 'testa' }, btn('Indietro', () => (sporco ? conferma('Uscire senza salvare?', 'Le ultime modifiche a questo ritratto vanno perse.', 'Esci', () => EditorRitratti()) : EditorRitratti())), el('b', { className: 'px' }, nomeDi(chi)), bAnnulla, bSalva), mostra, schede, pannello));
  const id = FERMO ? 0 : setInterval(() => { giro++; if (tab !== 'matita') ridisegna(); }, 480); App.schermo.via = () => clearInterval(id);
  function cambia(fn) { storico.push(copia(ric)); if (storico.length > 60) storico.shift(); fn(ric); sporco = true; }
  async function cuoci(soloFigura) { const n = ++cuoci.n, r = await Forno.cuoci(ric); if (n !== cuoci.n) return; cotto = r; ridisegna(); if (!soloFigura) vai(); } cuoci.n = 0;
  function ridisegna() {
    if (!cotto) return; const c = RI.disegna(cotto, giro % 4, giro % 9 === 8 && tab !== 'volto'), n = cotto.n; if (quadro.width !== n) quadro.width = quadro.height = n; const g = quadro.getContext('2d'); g.clearRect(0, 0, n, n); g.drawImage(c, 0, 0);
    const e = cotto.v.e, x = Math.round((e[0][0] + e[1][0]) / 2 - 20 * n / 64), y = Math.round((e[0][1] + e[1][1]) / 2 - 20 * n / 64), w = Math.round(40 * n / 64), h = Math.round(45 * n / 64), b = piccolo.firstChild || piccolo.appendChild(RI.tela(8)); b.width = w; b.height = h; b.getContext('2d').drawImage(c, -Math.max(0, x), -Math.max(0, y)); bAnnulla.disabled = !storico.length; bSalva.disabled = !sporco;
  }
  function pan() { const m = 50 - 50 / lente; vista = vista.map(v => Math.max(-m, Math.min(m, v))); quadro.style.transform = `scale(${lente}) translate(${vista[0]}%,${vista[1]}%)`; quadro.classList.toggle('foglio-px', tab === 'matita'); }
  function salva() { const r = Object.assign({}, cotto); delete r.orig; r.ric = copia(ric); if (RI.salva(chi, r)) { sporco = false; bSalva.disabled = true; avviso('Salvato: lo vedi già nel gioco'); } else avviso('Memoria del telefono piena: non salvato'); }
  const riga = (t, ...f) => el('div', { className: 'campo-r' }, el('h3', {}, t), ...f);
  // Le scelte del volto si vedono già addosso al personaggio.
  function provini(t, k, voci, dove) {
    const q = cotto.n / 64, e = cotto.v.e, m = cotto.v.m, mx = (e[0][0] + e[1][0]) / 2 + (m[0] - (e[0][0] + e[1][0]) / 2) * .5, ey = (e[0][1] + e[1][1]) / 2, y0 = { occhi: ey - 6, naso: ey - 2, bocca: m[1] - 6, tutto: ey - 9 }[dove], h = dove === 'tutto' ? 24 : 12;
    return riga(t, el('div', { className: 'provini' }, Object.entries(voci).map(([v, nome]) => { const c = RI.disegna(Object.assign({}, cotto, { t: undefined, v: Object.assign({}, cotto.v, { [k]: v }) }), 0), o = RI.tela(8), W = 24; o.width = W; o.height = h; o.getContext('2d').drawImage(c, -Math.round(mx - W / 2), -Math.round(y0)); return el('button', { type: 'button', 'aria-pressed': String((cotto.v[k] || 'niente') === v), onclick: () => { cambia(r => { r.v[k] = v; }); cuoci(); } }, o, el('small', {}, nome)); })));
  }
  const nomi = o => Object.fromEntries(Object.keys(o).filter(k => !['luci', 'sciame', 'chiusi'].includes(k)).map(k => [k, k[0].toUpperCase() + k.slice(1)]));
  const freccia = (t, nome, fn) => el('button', { type: 'button', 'aria-label': nome, onclick: () => { cambia(fn); cuoci(true); } }, t), croce = (fx, fy) => el('div', { className: 'croce' }, freccia('◀', 'A sinistra', r => fx(r, -1)), freccia('▲', 'In alto', r => fy(r, -1)), freccia('▼', 'In basso', r => fy(r, 1)), freccia('▶', 'A destra', r => fx(r, 1)));
  const cursore = (t, val, min, max, passo, fn, scritto) => { const o = el('output', {}, scritto(val)); let primo = true; return el('label', { className: 'cursore' }, el('span', {}, t), o, el('input', { type: 'range', min, max, step: passo, value: val, oninput: e => { const v = +e.target.value; o.textContent = scritto(v); if (primo) { cambia(() => {}); primo = false; } fn(ric, v); sporco = true; cuoci(true); }, onchange: () => { primo = true; } })); };
  const TINTE = ['#f2d6c0', '#e0ac88', '#c48c68', '#a0603c', '#7a4630', '#54301f', '#1d141c', '#4a2a1c', '#7a3a1c', '#b04a24', '#c87830', '#d8b060', '#e8dcc8', '#9a929c', '#5c5664', '#8c2430', '#b84a5a', '#7a3a6a', '#4a3a78', '#34508a', '#4a86a8', '#3a7a6a', '#4a7a3a', '#8a8a3a'];
  const tinte = fn => el('div', { className: 'tinte' }, TINTE.map(c => el('button', { type: 'button', style: `background:${c}`, 'aria-label': 'Colore ' + c, onclick: () => fn(c) })), el('label', { className: 'libera' }, 'Altro', el('input', { type: 'color', value: '#884444', 'aria-label': 'Un altro colore', onchange: e => fn(e.target.value) })));
  const lum = c => { const [r, g, b] = RI.rgb(c); return .3 * r + .59 * g + .11 * b; }, conLuce = (c, l) => { const m = lum(c); return l < m ? RI.hex(RI.rgb(c).map(x => x * l / (m || 1))) : RI.mischia(c, '#ffffff', (l - m) / (256 - m)); };
  const PANNELLI = {
    volto() {
      const sp = r => (r.v.sposta = (r.v.sposta || [0, 0]).slice());
      if (cotto.v.occhi === 'sciame' || cotto.v.occhi === 'luci') return [riga(cotto.v.occhi === 'sciame' ? 'Le luci' : 'Gli occhi accesi', tinte(c => { cambia(r => { r.v.lume = c; }); cuoci(); }), cotto.v.occhi === 'sciame' && btn('Rimescola le luci', () => { cambia(r => { r.v.seme = (r.v.seme || 7) * 3 % 9973 + 1; }); cuoci(); })), riga('Sposta', croce((r, d) => { sp(r)[0] += d; }, (r, d) => { sp(r)[1] += d; }))];
      return [provini('Occhi', 'occhi', nomi(RI.OCCHI), 'occhi'), provini('Sopracciglia', 'ciglia', nomi(RI.CIGLIA), 'occhi'), provini('Naso', 'naso', nomi(RI.NASO), 'naso'), provini('Bocca', 'bocca', nomi(RI.BOCCA), 'bocca'), provini('Segni', 'segno', RI.SEGNI, 'tutto'),
        riga('Sposta i lineamenti', croce((r, d) => { sp(r)[0] += d; }, (r, d) => { sp(r)[1] += d; })), riga('Distanze', el('div', { className: 'bottoni' }, freccia('Occhi vicini', 'Occhi più vicini', r => { r.v.apri = (r.v.apri || 0) - .5; }), freccia('Occhi lontani', 'Occhi più lontani', r => { r.v.apri = (r.v.apri || 0) + .5; }), freccia('Bocca su', 'Bocca più in alto', r => { r.v.giu = (r.v.giu || 0) - 1; }), freccia('Bocca giù', 'Bocca più in basso', r => { r.v.giu = (r.v.giu || 0) + 1; })))];
    },
    colori() {
      const parti = { pelle: 'Pelle', crine: 'Sopracciglia', iride: 'Occhi', labbra: 'Labbra' }; if (!parti[tono]) tono = 'pelle'; const spenti = cotto.v.occhi === 'sciame' || cotto.v.occhi === 'luci';
      const applica = fn => { if (!scelti.size) return avviso('Tocca prima uno o più colori del ritratto'); cambia(r => { for (const o of scelti) { const ora = (r.colori.find(x => x[0] === o) || [o, o])[1]; r.colori = r.colori.filter(x => x[0] !== o); r.colori.push([o, fn(ora)]); } }); cuoci(); };
      return [!spenti && riga('Viso', el('div', { className: 'bottoni' }, Object.entries(parti).map(([k, t]) => el('button', { type: 'button', 'aria-pressed': String(tono === k), onclick: () => { tono = k; vai(); } }, el('i', { className: 'tacca', style: `background:${cotto.v[k] || { iride: '#6b4a2e', labbra: '#a03a40' }[k]}` }), t))), tinte(c => { cambia(r => { if (tono === 'pelle') r.pelle = c; else r.v[tono] = c; }); cuoci(); })),
        riga('Capelli, vesti e metallo', el('p', { className: 'nota' }, 'Tocca i colori da cambiare, qui o sul ritratto, poi scegli la tinta: luci e ombre restano al loro posto.'),
          el('div', { className: 'tavolozza' }, cotto.orig.map((o, i) => el('button', { type: 'button', style: `background:${cotto.p[i]}`, 'aria-label': 'Colore ' + (i + 1), 'aria-pressed': String(scelti.has(o)), onclick: () => { scelti.has(o) ? scelti.delete(o) : scelti.add(o); vai(); } }))),
          tinte(c => applica(ora => conLuce(c, lum(ora)))), el('div', { className: 'bottoni' }, btn('Più chiari', () => applica(o => RI.mischia(o, '#fff4e0', .15))), btn('Più scuri', () => applica(o => RI.mischia(o, '#140a18', .18))), btn('Più spenti', () => applica(o => RI.mischia(o, conLuce('#8a8088', lum(o)), .35))), btn('Togli la scelta', () => { scelti.clear(); vai(); })))];
    },
    stile() {
      const s = ric.stile, PRE = { 'Da console': { n: 48, colori: 12, semplice: 4 }, 'Disegnato': { n: 64, colori: 16, semplice: 2 }, 'Dettagliato': { n: 88, colori: 26, semplice: 1 } }, perc = x => Math.round(x * 100) + '%';
      return [el('div', { className: 'bottoni tre' }, Object.entries(PRE).map(([t, p]) => el('button', { type: 'button', 'aria-pressed': String(Object.keys(p).every(k => p[k] === s[k])), onclick: () => { cambia(r => grana(r, p)); cuoci(); } }, t))),
        cursore('Pixel', s.n, 40, 96, 8, (r, v) => grana(r, { n: v }), v => v + ' di lato'), cursore('Colori', s.colori, 6, 30, 1, (r, v) => { r.stile.colori = v; }, v => v), cursore('Semplicità', s.semplice, 0, 7, 1, (r, v) => { r.stile.semplice = v; }, v => ['nessuna', 'minima', 'poca', 'media', 'tanta', 'molta', 'forte', 'massima'][v]),
        cursore('Luce del crepuscolo', s.luce, 0, 1, .05, (r, v) => { r.stile.luce = v; }, perc), cursore('Contrasto', s.contrasto, .7, 1.7, .05, (r, v) => { r.stile.contrasto = v; }, perc), cursore('Colore', s.colore, 0, 2, .05, (r, v) => { r.stile.colore = v; }, perc),
        el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: !!s.bordo, onchange: e => { const v = e.target.checked ? 1 : 0; cambia(r => { r.stile.bordo = v; }); cuoci(true); } }), 'Contorno scuro'),
        btn('Usa pixel, colori e semplicità per tutti', perTutti)];
    },
    base() {
      return [riga('Inquadratura', el('div', { className: 'campo-r' }, croce((r, d) => { r.x = (r.x || 0) + d; }, (r, d) => { r.y = (r.y || 0) + d; }), el('div', { className: 'croce' }, freccia('− Allontana', 'Più piccolo', r => { r.z = Math.max(.6, +((r.z || 1) - .05).toFixed(2)); }), freccia('+ Avvicina', 'Più grande', r => { r.z = Math.min(1.8, +((r.z || 1) + .05).toFixed(2)); })))),
        riga('Disegno di partenza', el('p', { className: 'nota' }, 'Lineamenti e stile restano; i colori cambiati e i ritocchi a matita no.'), el('div', { className: 'basi' }, Object.keys(BASI_RITRATTI).map(k => el('button', { type: 'button', 'aria-pressed': String(ric.base === k), 'aria-label': 'Base ' + k.replace(/_/g, ' '), onclick: () => { cambia(r => { r.base = k; r.colori = []; r.t = []; delete r.via; delete r.pelle; delete r.v.sposta; delete r.v.crine; if (k === 'bruma') r.v.occhi = 'sciame'; else if (r.v.occhi === 'sciame') Object.assign(r.v, { occhi: 'normali', ciglia: 'dritte', naso: 'dritto', bocca: 'neutra' }); }); scelti.clear(); cuoci(); } }, el('img', { src: BASI_RITRATTI[k].i, alt: '', loading: 'lazy' })))))];
    },
    matita() {
      if (!tono || tono[0] !== '#') tono = cotto.p[cotto.p.length >> 1]; const A = { matita: 'Matita', gomma: 'Gomma', prendi: 'Prendi colore', mano: 'Sposta' };
      return [el('div', { className: 'bottoni' }, Object.entries(A).map(([k, t]) => el('button', { type: 'button', 'aria-pressed': String(attrezzo === k), onclick: () => { attrezzo = k; vai(); } }, k === 'matita' && el('i', { className: 'tacca', style: `background:${tono}` }), t)), btn('Zoom ' + lente + '×', () => { lente = lente % 4 + 1; pan(); vai(); })),
        el('div', { className: 'tavolozza' }, [...new Set([...cotto.p, cotto.v.iride, cotto.v.crine, '#fbf4ea'].filter(Boolean))].map(c => el('button', { type: 'button', style: `background:${c}`, 'aria-label': 'Colore ' + c, 'aria-pressed': String(tono === c), onclick: () => { tono = c; attrezzo = 'matita'; vai(); } }))), tinte(c => { tono = c; attrezzo = 'matita'; vai(); }),
        el('p', { className: 'nota' }, 'Disegna sul ritratto con il dito. «Annulla», in alto, toglie un tratto per volta.'), ric.t.length ? btn('Togli tutti i ritocchi', () => { cambia(r => { r.t = []; }); cuoci(); }) : null];
    },
  };
  function grana(r, p) { if (p.n && p.n !== r.stile.n && r.t.length) { r.t = []; avviso('I ritocchi a matita non seguono la nuova misura: tolti'); } Object.assign(r.stile, p); }
  function perTutti() {
    conferma('Cambiare tutti i ritratti?', `Tutti e ${Object.keys(RICETTE).length} prendono questa misura dei pixel, questi colori e questa semplicità. Il resto non cambia.`, 'Cambia tutti', async () => {
      avviso('Ridisegno tutti…'); const { n, colori, semplice } = ric.stile; let ok = true;
      for (const k of Object.keys(RICETTE)) { const x = k === chi ? copia(ric) : copia((RI.propri()[k] || {}).ric || RICETTE[k]); if (k !== chi && (x.stile || {}).n !== n) x.t = []; x.stile = Object.assign({}, x.stile, { n, colori, semplice }); const r = await Forno.cuoci(x); delete r.orig; r.ric = x; ok = RI.salva(k, r) && ok; }
      sporco = !ok; avviso(ok ? 'Fatto: tutti i ritratti hanno questo stile' : 'Memoria del telefono piena: non salvati tutti'); if (App.schermo.id === 'ritratto') ridisegna();
    });
  }
  function vai() { const su = pannello.dataset.tab === tab ? pannello.scrollTop : 0, lati = [...pannello.querySelectorAll('.provini')].map(x => x.scrollLeft), stessa = pannello.dataset.tab === tab; [...schede.children].forEach((b, i) => b.setAttribute('aria-selected', String(Object.keys(TAB)[i] === tab))); pannello.replaceChildren(...PANNELLI[tab]().filter(Boolean)); pannello.dataset.tab = tab; pannello.scrollTop = su; if (stessa) pannello.querySelectorAll('.provini').forEach((x, i) => { x.scrollLeft = lati[i] || 0; }); ridisegna(); }
  // ---------- il dito sul ritratto ----------
  const punto = e => { const r = quadro.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * cotto.n), Math.floor((e.clientY - r.top) / r.height * cotto.n)]; }, colore = ([x, y]) => { const d = quadro.getContext('2d').getImageData(x, y, 1, 1).data; return d[3] ? RI.hex([d[0], d[1], d[2]]) : null; };
  let ultimo = null; const segna = ([x, y]) => { const n = cotto.n; if (x < 0 || y < 0 || x >= n || y >= n) return; ric.t = ric.t.filter(p => p[0] !== x || p[1] !== y); ric.t.push([x, y, attrezzo === 'gomma' ? 0 : tono]); };
  mostra.onpointerdown = e => {
    if (!cotto) return; if (tab === 'colori') { const p = punto(e), i = p[1] * cotto.n + p[0], a = RI.scompatta(cotto.d, cotto.n)[i]; if (a) { const o = cotto.orig[a - 1]; scelti.has(o) ? scelti.delete(o) : scelti.add(o); vai(); } return; }
    if (tab !== 'matita') return; e.preventDefault(); mostra.setPointerCapture(e.pointerId); ultimo = attrezzo === 'mano' ? [e.clientX, e.clientY] : punto(e); corsaDito = true;
    if (attrezzo === 'prendi') { const c = colore(ultimo.map(v => Math.max(0, Math.min(cotto.n - 1, v)))); if (c) { tono = c; attrezzo = 'matita'; } corsaDito = false; return vai(); }
    if (attrezzo !== 'mano') { cambia(() => {}); segna(ultimo); cotto.t = ric.t; ridisegna(); }
  };
  mostra.onpointermove = e => {
    if (!corsaDito) return; if (attrezzo === 'mano') { const r = quadro.getBoundingClientRect(); vista = [vista[0] + (e.clientX - ultimo[0]) / r.width * 100, vista[1] + (e.clientY - ultimo[1]) / r.height * 100]; ultimo = [e.clientX, e.clientY]; return pan(); }
    const p = punto(e), k = Math.max(Math.abs(p[0] - ultimo[0]), Math.abs(p[1] - ultimo[1])); if (!k) return; for (let i = 1; i <= k; i++) segna([Math.round(ultimo[0] + (p[0] - ultimo[0]) * i / k), Math.round(ultimo[1] + (p[1] - ultimo[1]) * i / k)]); ultimo = p; cotto.t = ric.t; ridisegna();
  };
  mostra.onpointerup = mostra.onpointercancel = () => { if (corsaDito) { corsaDito = false; if (attrezzo !== 'mano') vai(); } };
  cuoci();
}
