// Editor sul telefono: mappe, personaggi, storia a bivi, condivisione.
function Editor(orig, scheda) {
  let c = orig;
  if (orig.id === CAMPAGNA.id) { // la storia del gioco non si tocca: si lavora su una copia
    c = R.copia(orig); c.id = 'mia-' + Date.now().toString(36); c.titolo = orig.titolo + ' (copia)';
    return foglio('Editor', el('p', {}, 'Crea una copia da modificare, oppure parti da zero. La storia originale resta com’è.'), el('div', { className: 'pila' }, btn('Copia «' + orig.titolo + '»', () => { chiudi(); tieni(c); Editor(c); }, 'si'), btn('Storia nuova', () => { chiudi(); const n = Editor.vuota(); tieni(n); Editor(n); }), btn('Annulla', chiudi, 'no')));
  }
  let tab = scheda || 'mappe', mid = Object.keys(c.mappe)[0], strumento = 't', annulla = [], scelto = null;
  function tieni(x) { const l = Mem.leggi('campagne', []), i = l.findIndex(k => k.id === x.id); if (i < 0) l.push(x); else l[i] = x; if (!Mem.scrivi('campagne', l)) avviso('Memoria del telefono piena: modifica non salvata'); }
  const salva = () => tieni(c);
  const corpo = el('div', { className: 'corpo' }), schede = el('div', { className: 'schede', role: 'tablist' });
  const TAB = { mappe: 'Mappe', gente: 'Squadra', citta: 'Città', storia: 'Storia', altro: 'Altro' };
  for (const k in TAB) schede.append(el('button', { type: 'button', role: 'tab', id: 'tab-' + k, onclick: () => { tab = k; vai(); } }, TAB[k]));
  App.mostra(el('section', { id: 'editor', className: 'piena' }, el('div', { className: 'testa' }, btn('Esci', () => titolo(c.id)), el('div', { className: 'ob' }, el('b', {}, 'Editor'), el('div', {}, c.titolo)), btn('Controlla', controlla)), schede, corpo));
  const campo = (etichetta, valore, fn, tipo) => el('label', {}, etichetta, el('input', Object.assign({ value: valore, onchange: e => { fn(e.target.value); salva(); } }, tipo || {})));
  const scelta = (etichetta, voci, valore, fn) => { const s = el('select', { onchange: e => { fn(e.target.value); salva(); } }, Object.entries(voci).map(([k, t]) => el('option', { value: k }, t))); s.value = valore; return el('label', {}, etichetta, s); };
  const nomiClassi = () => Object.fromEntries(Object.entries(R.CLASSI).map(([k, x]) => [k, x.nome + (x.da ? ' (avanzata)' : '')]));
  const nomi = (o) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, x.nome]));
  const armiDi = cl => Object.fromEntries(Object.entries(R.ARMI).filter(([, a]) => R.CLASSI[cl].armi.includes(a.tipo)).map(([k, a]) => [k, a.nome]));
  const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$|^\d+/g, '') || 'nuovo';
  const unico = (s, usati) => { let k = s, i = 2; while (usati.includes(k)) k = s + '_' + i++; return k; };

  function errori() {
    const { story, errors } = leggiStoria(c), a = E.analyze(incontri(c, story));
    return [...R.verifica(c), ...errors.map(e => `Storia, riga ${e.line}: ${e.msg}`), ...Object.keys(c.mappe).filter(id => !story.scenes[id]).map(id => `La mappa «${c.mappe[id].nome}» non si gioca mai: manca la scena «=== ${id}»`), ...a.unreachable.map(id => `Nessun percorso porta alla scena «${id}»`), ...c.eroi.filter(e => e.cond && !c.storia.toLowerCase().includes(e.cond) && !Object.values(c.mappe).some(m => m.nemici.some(n => n.eroe + '_con_noi' === e.cond))).map(e => `${e.nome} non può mai unirsi: «${e.cond}» non compare nella storia`)];
  }
  function controlla() { const e = errori(); foglio(e.length ? 'Da sistemare' : 'Tutto a posto', e.length ? el('ul', { style: 'margin:0;padding-left:20px' }, e.map(t => el('li', {}, t))) : el('p', {}, 'Mappe, squadra e bivi sono coerenti.'), btn('Chiudi', chiudi, 'si')); }
  function vai() { for (const k in TAB) $('tab-' + k).setAttribute('aria-selected', k === tab); corpo.replaceChildren(); ({ mappe, gente, citta, storia: testo, altro })[tab](); corpo.scrollTop = 0; }

  // ---------- mappe ----------
  function mappe() {
    const m = c.mappe[mid]; if (!m) return corpo.append(btn('Nuova mappa', nuovaMappa, 'si'));
    const tela = el('canvas', { id: 'tela', 'aria-label': 'Mappa: tocca o trascina per disegnare' }), W = () => m.righe[0].length, H = () => m.righe.length;
    const pezzo = el('div', { className: 'pila' });
    const disegna = () => {
      const f = D.mappa(m.righe), k = 48; tela.width = W() * k; tela.height = H() * k; const g = tela.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(f, 0, 0, tela.width, tela.height);
      g.strokeStyle = 'rgba(20,40,48,.22)'; g.beginPath(); for (let x = 1; x < W(); x++) { g.moveTo(x * k, 0); g.lineTo(x * k, H() * k); } for (let y = 1; y < H(); y++) { g.moveTo(0, y * k); g.lineTo(W() * k, y * k); } g.stroke();
      g.font = '800 24px Alegreya,serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      m.partenze.forEach(([x, y], i) => { g.fillStyle = 'rgba(31,107,138,.88)'; g.fillRect(x * k + 5, y * k + 5, k - 10, k - 10); g.fillStyle = '#fff'; g.fillText(i + 1, (x + .5) * k, (y + .54) * k); });
      const o = m.obiettivo; if (R.conTraguardo(o)) { g.strokeStyle = '#ffd65a'; g.lineWidth = 6; g.strokeRect(o.x * k + 4, o.y * k + 4, k - 8, k - 8); }
      if (o.tipo === 'scorta') (m.scorta || []).forEach(q => { g.fillStyle = 'rgba(138,90,52,.92)'; g.fillRect(q.x * k + 5, q.y * k + 5, k - 10, k - 10); g.fillStyle = '#fff'; g.fillText('C', (q.x + .5) * k, (q.y + .54) * k); });
      m.nemici.forEach((n, i) => { const u = n.eroe ? c.eroi.find(e => e.id === n.eroe) : Object.assign({ id: 'n' + i, armi: [n.arma || R.armaBase(n.classe)] }, n); if (n.turno > 1) g.globalAlpha = .6; if (u) g.drawImage(Sprite.di(Sprite.codice(u), 'idle', 0, true), n.x * k - 10, n.y * k - 20, 68, 68); g.globalAlpha = 1; if (n.turno > 1) { g.fillStyle = '#1c2f36'; g.fillRect(n.x * k, n.y * k, 26, 24); g.fillStyle = '#fff'; g.fillText(n.turno, n.x * k + 13, n.y * k + 13); } if (n === scelto) { g.strokeStyle = '#b83a25'; g.lineWidth = 5; g.strokeRect(n.x * k + 2, n.y * k + 2, k - 4, k - 4); } });
    };
    const ricorda = () => { annulla.push([mid, JSON.stringify(m)]); if (annulla.length > 40) annulla.shift(); };
    const metti = (x, y, ch) => { m.righe[y] = m.righe[y].slice(0, x) + ch + m.righe[y].slice(x + 1); };
    const cella = e => { const r = tela.getBoundingClientRect(); return [Math.floor((e.clientX - r.left - 3) / (r.width - 6) * W()), Math.floor((e.clientY - r.top - 3) / (r.height - 6) * H())]; };
    let dip = false, porta = null;
    const usa = (e, inizio) => {
      const [x, y] = cella(e); if (x < 0 || y < 0 || x >= W() || y >= H()) return;
      if (porta) { if (porta.x !== x || porta.y !== y) { porta.x = x; porta.y = y; disegna(); } return; }
      if (strumento === 'partenza') { if (!inizio) return; const i = m.partenze.findIndex(p => p[0] === x && p[1] === y); if (i >= 0) m.partenze.splice(i, 1); else m.partenze.push([x, y]); }
      else if (strumento === 'carro') { if (!inizio) return; const l = m.scorta = m.scorta || [], i = l.findIndex(q => q.x === x && q.y === y); if (i >= 0) l.splice(i, 1); else l.push({ nome: 'Carro ' + (l.length + 1), liv: Math.max(1, ...m.nemici.map(n => n.liv || 1)), x, y }); }
      else if (strumento === 'traguardo') Object.assign(m.obiettivo, { x, y });
      else if (strumento === 'nemico') { if (!inizio) return; const n = m.nemici.find(k => k.x === x && k.y === y); if (n) { scelto = porta = n; } else { scelto = { classe: scelto && scelto.classe || 'predone', liv: scelto && scelto.liv || 1, x, y, ia: 'attacca' }; if (scelto.classe && R.CLASSI[scelto.classe]) scelto.arma = R.armaBase(scelto.classe); m.nemici.push(scelto); } schedaNemico(); }
      else { if (m.righe[y][x] === strumento) return; metti(x, y, strumento); }
      disegna();
    };
    tela.onpointerdown = e => { ricorda(); dip = true; tela.setPointerCapture(e.pointerId); usa(e, true); }; tela.onpointermove = e => { if (dip) usa(e, false); }; tela.onpointerup = tela.onpointercancel = () => { if (!dip) return; dip = false; porta = null; salva(); };
    const tav = el('div', { className: 'tavolozza' }), voce = (k, testo, disegno) => el('button', { type: 'button', 'aria-pressed': strumento === k, onclick: () => { strumento = k; [...tav.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); schedaNemico(); } }, disegno, testo);
    const segno = (t, col) => { const q = D.tela(16, 16), g = q.getContext('2d'); g.fillStyle = col; g.fillRect(1, 1, 14, 14); g.fillStyle = '#fff'; g.font = 'bold 12px sans-serif'; g.textAlign = 'center'; g.fillText(t, 8, 12); return q; };
    const agg = (k, t, d) => { const b = voce(k, t, d); b.dataset.k = k; tav.append(b); };
    agg('nemico', 'Nemici', segno('N', '#b83a25')); agg('partenza', 'Partenze', segno('1', '#1f6b8a')); if (R.conTraguardo(m.obiettivo)) agg('traguardo', 'Traguardo', segno('T', '#a87a10')); if (m.obiettivo.tipo === 'scorta') agg('carro', 'Carri', segno('C', '#8a5a34'));
    if ((strumento === 'traguardo' && !R.conTraguardo(m.obiettivo)) || (strumento === 'carro' && m.obiettivo.tipo !== 'scorta')) strumento = 't';
    for (const k in R.TERRENI) { const d = D.tela(32, 32); d.getContext('2d').drawImage(D.casella(k, 1, 1), 0, 0); agg(k, R.TERRENI[k].nome, d); }
    [...tav.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === strumento));
    function schedaNemico() {
      const n = scelto && m.nemici.includes(scelto) && strumento === 'nemico' ? scelto : null; pezzo.replaceChildren();
      if (!n) { if (strumento === 'nemico') pezzo.append(el('p', { className: 'tenue' }, 'Tocca una casella vuota per aggiungere un nemico, uno esistente per modificarlo o spostarlo.')); return; }
      const dopo = () => { disegna(); schedaNemico(); }, chi = Object.assign({ '': 'Nemico comune' }, Object.fromEntries(c.eroi.filter(e => !e.capo).map(e => [e.id, e.nome + ' (si può convincere)'])));
      pezzo.append(el('h3', {}, 'Nemico scelto'), scelta('Chi è', chi, n.eroe || '', v => { if (v) { n.eroe = v; delete n.classe; delete n.arma; } else { delete n.eroe; n.classe = 'predone'; n.arma = 'scure'; n.liv = 1; } dopo(); }));
      if (!n.eroe) pezzo.append(el('div', { className: 'due' }, scelta('Classe', nomiClassi(), n.classe, v => { n.classe = v; n.arma = R.armaBase(v); dopo(); }), scelta('Arma', armiDi(n.classe), n.arma || R.armaBase(n.classe), v => { n.arma = v; dopo(); }), campo('Livello', n.liv || 1, v => { n.liv = Math.max(1, Math.min(20, +v || 1)); dopo(); }, { type: 'number', min: 1, max: 20 }), campo('Nome (facoltativo)', n.nome || '', v => { if (v.trim()) n.nome = v.trim(); else delete n.nome; })), el('div', { className: 'due' }, btn(n.figura ? 'Cambia volto e aspetto' : 'Dagli un volto', () => scegliFigura(k => { ricorda(); const e = Figure.eroe(k); Object.assign(n, { nome: e.nome, classe: e.classe, arma: e.armi[0], sprite: e.sprite, figura: e.figura }); salva(); dopo(); })), n.figura && btn('Togli il volto', () => { ricorda(); delete n.figura; delete n.sprite; delete n.nome; salva(); dopo(); }, 'no')));
      pezzo.append(el('div', { className: 'due' }, scelta('Comportamento', R.IA, n.ia || 'attacca', v => { n.ia = v; }), campo('Arriva al turno', n.turno || 1, v => { if (+v > 1) n.turno = +v; else delete n.turno; dopo(); }, { type: 'number', min: 1, max: 30 }), scelta('Mossa da capo', Object.assign({ '': 'Nessuna' }, Object.fromEntries(Object.entries(R.MOSSE).map(([k, x]) => [k, x.nome]))), n.mossa || '', v => { if (v) n.mossa = v; else delete n.mossa; }), campo('Solo se la storia ricorda', n.se || '', v => { v = v.trim().toLowerCase(); if (v) n.se = v; else delete n.se; }, { placeholder: 'nome_ricordo' })), el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: !!n.capo, onchange: e => { n.capo = e.target.checked; salva(); } }), 'È il comandante'), scelta('Porta un pegno, e lo lascia se cade', Object.assign({ '': 'Nessuno' }, Object.fromEntries(Object.keys(R.PEGNI).filter(p => !R.PEGNI[p].coppia).map(p => [p, R.PEGNI[p].nome]))), n.pegno || '', v => { if (v) n.pegno = v; else delete n.pegno; dopo(); }), btn('Togli questo nemico', () => { ricorda(); m.nemici.splice(m.nemici.indexOf(n), 1); scelto = null; salva(); dopo(); }));
    }
    // Dialoghi che si aprono sulla mappa: quando, tra chi, e le battute nel formato della storia.
    const parole = el('div', { className: 'pila' }), titoloDi = d => R.MOMENTI[d.quando] + (d.turno ? ` (turno ${d.turno})` : '') + (d.chi || d.con ? ': ' + [d.chi, d.con].filter(Boolean).map(k => (c.eroi.find(e => e.id === k) || {}).nome || k).join(' e ') : '');
    let aperto = -1;
    function dialoghi() {
      const l = m.dialoghi || [], persone = Object.assign({ '': 'Chiunque' }, Object.fromEntries(c.eroi.map(e => [e.id, e.nome])), Object.fromEntries([...m.nemici, ...(m.scorta || [])].filter(n => n.nome).map(n => [n.nome, n.nome])));
      const metti = (d, k, v) => { if (v) d[k] = v; else delete d[k]; dialoghi(); }, chi = (d, k, t) => scelta(t, d[k] && !persone[d[k]] ? Object.assign({ [d[k]]: d[k] }, persone) : persone, d[k] || '', v => metti(d, k, v));
      parole.replaceChildren(l.length ? '' : el('p', { className: 'tenue' }, 'Nessuno. Qui puoi far parlare i personaggi durante la battaglia.'), ...l.map((d, i) => {
        const t = el('button', { type: 'button', 'aria-expanded': aperto === i, style: 'text-align:left', onclick: () => { aperto = aperto === i ? -1 : i; dialoghi(); } }, (aperto === i ? '▾ ' : '▸ ') + titoloDi(d)); if (aperto !== i) return t;
        return el('div', { className: 'pila' }, t, scelta('Quando', R.MOMENTI, d.quando, v => { d.quando = v; if (!['turno', 'rinforzi'].includes(v)) delete d.turno; if (['inizio', 'turno', 'vittoria'].includes(v)) delete d.chi; if (v !== 'scontro') delete d.con; if (v === 'turno') d.turno = d.turno || 2; dialoghi(); }),
          el('div', { className: 'due' }, ['turno', 'rinforzi'].includes(d.quando) && campo('Turno', d.turno || '', v => metti(d, 'turno', Math.max(0, Math.min(40, +v || 0))), { type: 'number', min: 1, max: 40 }), ['rinforzi', 'scontro', 'ferito', 'cade', 'parla', 'salvo'].includes(d.quando) && chi(d, 'chi', d.quando === 'scontro' ? 'Uno dei due' : 'Chi'), d.quando === 'scontro' && chi(d, 'con', 'L’altro'), campo('Solo se la storia ricorda', d.se || '', v => metti(d, 'se', v.trim().toLowerCase()), { placeholder: 'nome_ricordo' })),
          el('label', {}, 'Battute, una per riga', el('textarea', { value: d.testo, rows: 5, style: 'width:100%', onchange: e => { d.testo = e.target.value; salva(); } })), btn('Togli questo dialogo', () => { l.splice(i, 1); if (!l.length) delete m.dialoghi; aperto = -1; salva(); dialoghi(); }, 'no'));
      }), btn('Aggiungi dialogo', () => { (m.dialoghi = m.dialoghi || []).push({ quando: 'inizio', testo: (c.eroi[0] ? c.eroi[0].nome : 'Voce') + ': Eccoci.' }); aperto = m.dialoghi.length - 1; salva(); dialoghi(); }), el('p', { className: 'tenue' }, 'Scrivi «Nome: battuta». Senza nome è il narratore. Se chi parla per primo non è in campo, il dialogo non parte.'));
    }
    const misura = (w, h) => { ricorda(); w = Math.max(6, Math.min(16, w)); h = Math.max(6, Math.min(24, h)); m.righe = Array.from({ length: h }, (_, y) => ((m.righe[y] || '') + '.'.repeat(w)).slice(0, w)); m.partenze = m.partenze.filter(p => p[0] < w && p[1] < h); m.nemici = m.nemici.filter(n => n.x < w && n.y < h); if (m.scorta) m.scorta = m.scorta.filter(q => q.x < w && q.y < h); if (R.conTraguardo(m.obiettivo)) { m.obiettivo.x = Math.min(m.obiettivo.x, w - 1); m.obiettivo.y = Math.min(m.obiettivo.y, h - 1); } vai(); };
    const scene = Object.assign({ '': 'Ricomincia e basta' }, Object.fromEntries(leggiStoria(c).story.order.map(s => [s, 'Vai alla scena ' + s])));
    corpo.append(el('div', { style: 'display:flex;gap:8px;align-items:end' }, el('div', { style: 'flex:1' }, scelta('Mappa', nomi(c.mappe), mid, v => { mid = v; scelto = null; vai(); })), btn('Nuova', nuovaMappa)),
      tav, tela, el('div', { className: 'bottoni' }, btn('Annulla', () => { const p = annulla.pop(); if (!p) return avviso('Niente da annullare'); if (c.mappe[p[0]]) { c.mappe[p[0]] = JSON.parse(p[1]); mid = p[0]; } scelto = null; salva(); vai(); }), btn('Prova la battaglia', () => { const e = R.verifica(c); if (e.length) return foglio('Prima sistema questo', el('ul', {}, e.map(t => el('li', {}, t))), btn('Chiudi', chiudi, 'si')); provaMappa(); }, 'si')), pezzo,
      el('h3', {}, 'Regole della mappa'), campo('Nome', m.nome, v => { m.nome = v || 'Senza nome'; }), scelta('Luce', D.LUCI, m.luce || 'giorno', v => { m.luce = v; }), scelta('Obiettivo', R.OBIETTIVI, m.obiettivo.tipo, v => { m.obiettivo = v === 'resisti' ? { tipo: v, turni: 6 } : R.conTraguardo({ tipo: v }) ? { tipo: v, x: 0, y: 0 } : { tipo: v }; if (R.conTraguardo({ tipo: v })) strumento = 'traguardo'; vai(); }),
      m.obiettivo.tipo === 'resisti' ? campo('Turni da resistere', m.obiettivo.turni, v => { m.obiettivo.turni = Math.max(1, +v || 1); }, { type: 'number', min: 1, max: 40 }) : '',
      campo('Turni a disposizione (0 = senza limite)', m.entro || 0, v => { v = Math.max(0, Math.min(40, +v || 0)); if (v) m.entro = v; else delete m.entro; }, { type: 'number', min: 0, max: 40 }),
      el('div', { className: 'due' }, campo('Una campana suona ogni… turni (0 = mai)', m.suonaOgni || 0, v => { v = Math.max(0, Math.min(20, +v || 0)); if (v) m.suonaOgni = v; else { delete m.suonaOgni; delete m.nostra; } }, { type: 'number', min: 0, max: 20 }),
        scelta('Quella campana suona', { loro: 'Contro di noi', noi: 'Per noi' }, m.nostra ? 'noi' : 'loro', v => { if (v === 'noi') m.nostra = true; else delete m.nostra; })),
      campo('Chi non combatte si sposta al turno (0 = mai)', m.aprono || 0, v => { v = Math.max(0, Math.min(40, +v || 0)); if (v) m.aprono = v; else delete m.aprono; }, { type: 'number', min: 0, max: 40 }),
      el('label', { className: 'riga' }, el('input', { type: 'checkbox', checked: !!m.imboscata, onchange: e => { if (e.target.checked) m.imboscata = true; else delete m.imboscata; salva(); } }), 'Imboscata: non si scelgono i posti'),
      campo('Premio in rintocchi', m.premio || 0, v => { m.premio = Math.max(0, +v || 0); }, { type: 'number', min: 0, max: 999 }),
      scelta('Se la battaglia è persa', scene, m.sconfitta || '', v => { if (v) m.sconfitta = v; else delete m.sconfitta; }),
      el('div', { className: 'due' }, campo('Larghezza', W(), v => misura(+v || W(), H()), { type: 'number', min: 6, max: 16 }), campo('Altezza', H(), v => misura(W(), +v || H()), { type: 'number', min: 6, max: 24 })),
      el('h3', {}, 'Dialoghi in battaglia'), parole,
      el('p', { className: 'tenue' }, `Per giocarla scrivi nella storia una scena che si chiama «=== ${mid}»: comincia con questa battaglia e prosegue dopo la vittoria.`),
      btn('Elimina la mappa', () => conferma('Eliminare la mappa?', `«${m.nome}» verrà tolta dalla storia.`, 'Elimina', () => { delete c.mappe[mid]; mid = Object.keys(c.mappe)[0]; salva(); vai(); }), 'no'));
    disegna(); schedaNemico(); dialoghi();
  }
  function nuovaMappa() {
    const n = el('input', { value: 'Nuova battaglia', id: 'nome-mappa' });
    foglio('Nuova mappa', el('label', {}, 'Nome', n), el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Crea', () => { const nome = n.value.trim() || 'Battaglia'; mid = unico(slug(nome), [...Object.keys(c.mappe), ...leggiStoria(c).story.order]); c.mappe[mid] = mappaVuota(nome); scelto = null; chiudi(); salva(); vai(); }, 'si')));
  }
  function provaMappa() { const id = mid; camp = c; corsa = { stato: { vars: {} }, eroi: {}, persi: [], clemente: true, legami: {}, cantieri: [], seme: Date.now() | 0 }; for (const e of c.eroi) if (e.cond && !c.mappe[id].nemici.some(n => n.eroe === e.id)) corsa.stato.vars[e.cond] = 1; prepara(id, () => { Editor(c); }); }

  // ---------- squadra ----------
  function gente() {
    corpo.append(el('p', { className: 'tenue' }, 'Chi arriva dall’editor dei personaggi porta con sé volto, classe e armi. Gli altri si vestono qui sotto, pezzo per pezzo.'), el('div', { className: 'elenco' }, c.eroi.map(e => el('button', { type: 'button', className: 'voce', onclick: () => persona(e) }, Sprite.copia(e), el('span', {}, el('b', {}, e.nome + (e.capo ? ' (capo squadra)' : '')), el('div', { className: 'tenue' }, `${R.CLASSI[e.classe].nome}, livello ${e.liv || 1}${e.cond ? ' · si unisce dopo' : ''}`))))),
      btn('Prendi un personaggio dall’editor', () => scegliFigura(k => { const e = Figure.eroe(k); e.id = unico(e.id, c.eroi.map(x => x.id)); c.eroi.push(e); salva(); persona(e); }), 'si'), btn('Nuovo personaggio', () => { const e = { id: unico('nuovo', c.eroi.map(x => x.id)), nome: 'Nuovo', classe: 'spadaccino', liv: 1, armi: ['lama'], sprite: S.encode(S.random(null, R.CLASSI.spadaccino.look)), stat: R.statDi('spadaccino', 1) }; c.eroi.push(e); salva(); persona(e); }));
  }
  // L'elenco delle figure: prima quelle create qui.
  function scegliFigura(fn) { foglio('Quale personaggio?', el('div', { className: 'galleria alta' }, [...Object.keys(Figure.mie()).filter(Figure.nuova), ...Object.keys(FIGURE)].map(k => { const o = D.tela(64, 64), e = Figure.eroe(k); o.getContext('2d').drawImage(Sprite.di(Sprite.codice(e), 'idle', 0), 0, 0); return el('button', { type: 'button', onclick: () => { chiudi(); fn(k); } }, o, el('span', {}, e.nome)); })), btn('Annulla', chiudi, 'no')); }
  function persona(e) {
    corpo.replaceChildren(); corpo.scrollTop = 0; const N = { species: 'Specie', hair: 'Capelli', beard: 'Barba o maschera', head: 'Testa', torso: 'Busto', shoulders: 'Spalle', cloak: 'Mantello', weapon: 'Arma', offhand: 'Altra mano' };
    e.stat = e.stat || R.statDi(e.classe, e.liv || 1);
    const palco = D.tela(64, 64); palco.style.cssText = 'width:192px;height:192px;margin:auto;background:var(--carta2);border-radius:6px'; const cod = el('input', { id: 'codice-sprite', spellcheck: false, autocomplete: 'off' });
    const eroe = () => S.decode(Sprite.codice(e)), mostra = () => { const g = palco.getContext('2d'); g.clearRect(0, 0, 64, 64); g.drawImage(S.toCanvas(Sprite.codice(e)), 0, 0); cod.value = Sprite.codice(e); };
    const cambia = f => { const h = eroe(); f(h); e.sprite = S.encode(h); salva(); persona(e); };
    const PC = { hair: 'Capelli', skin: 'Pelle', cloth: 'Stoffa', armor: 'Armatura', cloak: 'Mantello', trim: 'Finiture', pants: 'Pantaloni', magic: 'Magia' }, colori = Object.fromEntries(S.COLORS.map((k, i) => [i, k[0]])), h = eroe();
    const temi = Object.assign({ '': 'Scegli…' }, Object.fromEntries(Object.keys(S.THEMES).map(t => [t, t])));
    corpo.append(btn('Torna alla squadra', () => { vai(); }, 'no'), palco, el('div', { className: 'bottoni' }, btn('A caso', () => { e.sprite = S.encode(S.random(null, { weapon: h.weapon })); salva(); persona(e); }), scelta('Tavolozza', temi, '', t => { if (t) { e.sprite = S.encode(S.applyTheme(eroe(), t)); persona(e); } })),
      el('div', { className: 'due' }, campo('Nome', e.nome, v => { const vecchio = e.id; e.nome = v.trim() || 'Senza nome'; if (/^nuovo/.test(e.id)) { e.id = unico(slug(e.nome), c.eroi.filter(x => x !== e).map(x => x.id)); Object.values(c.mappe).forEach(m => m.nemici.forEach(n => { if (n.eroe === vecchio) n.eroe = e.id; })); if (e.cond === vecchio + '_con_noi') e.cond = e.id + '_con_noi'; } }), scelta('Classe', nomiClassi(), e.classe, v => { e.classe = v; e.armi = [R.armaBase(v)]; if (R.CLASSI[v].armi[0] === 'cura') e.armi.unshift('rintocco'); e.stat = R.statDi(v, e.liv || 1); persona(e); }),
        scelta('Prima arma', armiDi(e.classe), e.armi[0], v => { e.armi[0] = v; }), scelta('Seconda arma', Object.assign({ '': 'Nessuna' }, armiDi(e.classe)), e.armi[1] || '', v => { e.armi = v ? [e.armi[0], v] : [e.armi[0]]; }), campo('Livello', e.liv || 1, v => { e.liv = Math.max(1, Math.min(20, +v || 1)); e.stat = R.statDi(e.classe, e.liv); persona(e); }, { type: 'number', min: 1, max: 20 }),
        scelta('Quando si unisce', { '': 'Dall’inizio', _: 'Dopo una scelta o parlandogli' }, e.cond ? '_' : '', v => { if (v) e.cond = e.id + '_con_noi'; else delete e.cond; persona(e); })),
      e.cond ? el('p', { className: 'tenue' }, `Si unisce quando nella storia scrivi «~ ${e.cond} = si», oppure se il capo squadra gli parla in una battaglia in cui è un nemico.`) : '',
      el('h3', {}, 'Valori'), el('div', { className: 'quattro' }, R.STAT.map(k => campo(R.NOMI_STAT[k], e.stat[k], v => { e.stat[k] = Math.max(k === 'pv' ? 1 : 0, Math.min(60, +v || 0)); }, { type: 'number', min: 0, max: 60 }))),
      el('h3', {}, 'Aspetto'), el('div', { className: 'due' }, Object.keys(N).map(k => scelta(N[k], Object.fromEntries(S.OPTIONS[k].map(o => [o, o[0].toUpperCase() + o.slice(1)])), h[k], v => cambia(q => { q[k] = v; })))),
      el('h3', {}, 'Colori'), el('div', { className: 'due' }, Object.keys(PC).map(k => scelta(PC[k], colori, h.colors[k], v => cambia(q => { q.colors[k] = +v; })))),
      el('label', {}, 'Codice della Forgia', cod), el('div', { className: 'due' }, btn('Usa questo codice', () => { try { S.decode(cod.value.trim()); e.sprite = cod.value.trim(); salva(); persona(e); avviso('Aspetto cambiato'); } catch (x) { avviso('Codice non valido: copialo tutto dalla Forgia'); } }), btn('Copia il codice', () => copiaTesto(cod.value))),
      !e.capo ? el('div', { className: 'due' }, btn('Fai capo squadra', () => { c.eroi.forEach(x => { x.capo = x === e; }); delete e.cond; salva(); persona(e); }), btn('Elimina', () => conferma('Eliminare ' + e.nome + '?', 'Verrà tolto anche dalle mappe.', 'Elimina', () => { c.eroi.splice(c.eroi.indexOf(e), 1); Object.values(c.mappe).forEach(m => { m.nemici = m.nemici.filter(n => n.eroe !== e.id); }); salva(); vai(); }), 'no')) : '');
    mostra();
  }

  // ---------- città e legami ----------
  function citta() {
    c.citta = c.citta || { nome: 'Città', gente: [] }; c.legami = c.legami || [];
    const area = (et, v, fn, righe) => el('label', {}, et, el('textarea', { value: v, rows: righe || 4, style: 'width:100%', onchange: e => { fn(e.target.value.trim()); salva(); } }));
    const eroi = Object.fromEntries(c.eroi.map(e => [e.id, e.nome])), box = f => el('details', { className: 'carta', style: 'padding:6px 12px' }, ...f);
    const tit = s => el('summary', { style: 'min-height:44px;padding-top:10px;font-weight:700' }, s);
    corpo.append(el('p', { className: 'tenue' }, 'La città si apre nelle scene della storia il cui nome comincia con «citta», per esempio «=== citta_1».'), campo('Nome della città', c.citta.nome, v => { c.citta.nome = v || 'Città'; }),
      el('h3', {}, 'Legami'), ...c.legami.map((l, i) => box([tit(`${eroi[l.a] || l.a} e ${eroi[l.b] || l.b}`), el('div', { className: 'pila' }, el('div', { className: 'due' }, scelta('Primo', eroi, l.a, v => { l.a = v; }), scelta('Secondo', eroi, l.b, v => { l.b = v; })), ...[0, 1, 2].map(g => area(`Dialogo di grado ${g + 1}`, l.testi[g] || '', v => { l.testi[g] = v; }, 5)), area('Riga per il finale (facoltativa)', l.epilogo || '', v => { l.epilogo = v; }, 2), btn('Elimina il legame', () => { c.legami.splice(i, 1); salva(); vai(); }, 'no'))])),
      btn('Nuovo legame', () => { const p = c.eroi.flatMap((a, i) => c.eroi.slice(i + 1).map(b => [a.id, b.id])).find(([a, b]) => !c.legami.some(l => R.chiave(l.a, l.b) === R.chiave(a, b))); if (!p) return avviso('Tutte le coppie hanno già un legame'); const [A, B] = p.map(x => eroi[x]); c.legami.push({ a: p[0], b: p[1], testi: [`${A}: …\n${B}: …`, `${B}: …\n${A}: …`, `${A}: …\n${B}: …`], epilogo: '' }); salva(); vai(); }),
      el('h3', {}, 'Abitanti'), ...c.citta.gente.map((n, i) => box([tit(n.nome), el('div', { className: 'pila' }, campo('Nome', n.nome, v => { n.nome = v || 'Abitante'; }), campo('Codice della Forgia', n.sprite || '', v => { n.sprite = v.trim(); }), campo('C’è solo se la storia ricorda (facoltativo)', n.se || '', v => { if (v.trim()) n.se = v.trim(); else delete n.se; }), campo('Scena della storia che apre (facoltativa)', n.scena || '', v => { if (v.trim()) n.scena = v.trim(); else delete n.scena; }),
        area('Frasi: una per riga. «ricordo | frase» vale solo se la storia ricorda quella parola', (n.dice || []).map(d => (d[0] ? d[0] + ' | ' : '') + d[1]).join('\n'), v => { n.dice = v.split('\n').filter(Boolean).map(s => { const m = s.match(/^\s*(!?[\p{L}0-9_]+(?:\s+e\s+!?[\p{L}0-9_]+)*)\s*\|\s*(.+)$/u); return m ? [m[1].toLowerCase(), m[2]] : ['', s.trim()]; }); }, 6), btn('Elimina', () => { c.citta.gente.splice(i, 1); salva(); vai(); }, 'no'))])),
      btn('Nuovo abitante', () => { c.citta.gente.push({ nome: 'Abitante ' + (c.citta.gente.length + 1), sprite: S.encode(S.random(null, { weapon: 'nessuna', torso: 'tunica', shoulders: 'nessuno', head: 'niente' })), dice: [['', 'Buona giornata.']] }); salva(); vai(); }));
  }

  // ---------- storia ----------
  function testo() {
    const t = el('textarea', { id: 'testo-storia', value: c.storia, spellcheck: false, autocapitalize: 'off', oninput: () => { c.storia = t.value; clearTimeout(testo.t); testo.t = setTimeout(salva, 400); } });
    const inserisci = s => { const i = t.selectionStart, prima = t.value.slice(0, i), a = prima && !prima.endsWith('\n') ? '\n' : ''; t.setRangeText(a + s + '\n', i, t.selectionEnd, 'end'); c.storia = t.value; salva(); t.focus(); };
    const vaiA = riga => { const righe = t.value.split('\n'), pos = righe.slice(0, riga - 1).join('\n').length + (riga > 1 ? 1 : 0); t.focus(); t.setSelectionRange(pos, pos + righe[riga - 1].length); t.scrollTop = Math.max(0, (riga - 3) * (t.scrollHeight / righe.length)); };
    const pezzi = { 'Scena': '\n=== nome_scena\nsfondo: bosco', 'Battuta': (c.eroi[0] || { nome: 'Nome' }).nome + ': …', 'Città': '\n=== citta_1\nsfondo: villaggio', 'Bivio': '* Prima strada -> scena_a\n* Seconda strada -> scena_b', 'Condizione': '-> (caduti == 0) scena_se_tutti_vivi', 'Ricorda': '~ nome_ricordo = si', 'Finale': 'FINE: Titolo del finale' };
    const grafo = el('div', { className: 'mappa-bivi' });
    const disegnaBivi = () => {
      const { story } = leggiStoria(c), G = E.graph(story), LX = 150, LY = 92, max = Math.max(1, ...G.layers.map(l => l.length)), w = Math.max(320, max * LX + 20), pos = {};
      G.nodes.forEach(n => { pos[n.id] = [w / 2 + (n.pos - (G.layers[n.layer].length - 1) / 2) * LX, 34 + n.layer * LY]; });
      const corto = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
      grafo.innerHTML = `<svg width="${w}" height="${G.layers.length * LY}" role="img" aria-label="Mappa dei bivi">` + G.edges.map(a => { const [x, y] = pos[a.from], [X, Y] = pos[a.to]; return `<path d="M${x} ${y + 24}C${x} ${y + 54} ${X} ${Y - 54} ${X} ${Y - 24}" fill="none" stroke="${a.kind === 'choice' ? '#b83a25' : '#5d7f86'}" stroke-width="2.500"${a.back ? ' stroke-dasharray="5 4"' : ''}/>`; }).join('') + G.nodes.map(n => { const [x, y] = pos[n.id], b = c.mappe[n.id], q = /^citta/.test(n.id), f = n.endings.length; return `<g data-r="${n.line}" tabindex="0" role="button" aria-label="Vai alla scena ${esc(n.id)}"><rect x="${x - 68}" y="${y - 24}" width="136" height="48" rx="4" fill="${b ? '#24414b' : q ? '#bcd7a0' : f ? '#efcf7a' : '#f3ead3'}" stroke="#7d6a41" stroke-width="2"/><text x="${x}" y="${y - 4}" text-anchor="middle" font-size="14" font-weight="700" fill="${b ? '#fff6dc' : '#1c2f36'}">${esc(corto(n.id, 17))}</text><text x="${x}" y="${y + 14}" text-anchor="middle" font-size="13" fill="${b ? '#cfe0dc' : '#4d5a56'}">${esc(corto(b ? 'Battaglia' : q ? 'Città' : f ? n.endings[0].title : n.heading || n.first || '', 20))}</text></g>`; }).join('') + '</svg>';
      grafo.querySelectorAll('g').forEach(q => { q.onclick = () => vaiA(+q.dataset.r); q.onkeydown = e => { if (e.key === 'Enter') vaiA(+q.dataset.r); }; }); grafo.scrollLeft = (w - grafo.clientWidth) / 2;
    };
    corpo.append(btn('Leggi e cambia i dialoghi', () => { clearTimeout(testo.t); salva(); Copione.apri(c, null, () => Editor(c, 'storia')); }, 'si'), el('div', { className: 'bottoni' }, Object.keys(pezzi).map(k => btn(k, () => inserisci(pezzi[k])))), t, el('div', { className: 'due' }, btn('Aggiorna i bivi', disegnaBivi), btn('Controlla', controlla, 'si')), el('h3', {}, 'Mappa dei bivi'), el('p', { className: 'tenue' }, 'Tocca una scena per andare al suo testo. Le linee rosse sono scelte del giocatore, i riquadri scuri battaglie.'), grafo,
      el('details', {}, el('summary', { style: 'min-height:44px;padding-top:10px' }, 'Come si scrive'), el('p', {}, 'È lo stesso formato del lettore di avventure di Atlas. In più: una scena con il nome di una mappa comincia con quella battaglia.'), el('p', {}, 'Dopo ogni battaglia puoi usare nelle condizioni: turni, caduti, caduto_nome, nome_con_noi, rintocchi (il denaro) e legame_primo_secondo, con i nomi in ordine alfabetico.'), el('p', {}, 'Sfondi disponibili: ' + Object.keys(D.SFONDI).join(', ') + '.')));
    disegnaBivi();
  }

  // ---------- altro ----------
  const copiaTesto = async t => { try { await navigator.clipboard.writeText(t); avviso('Copiato'); } catch (e) { avviso('Copia non riuscita'); } };
  function altro() {
    corpo.append(campo('Titolo', c.titolo, v => { c.titolo = v.trim() || 'Senza titolo'; }), campo('Descrizione', c.descrizione || '', v => { c.descrizione = v; }), btn('Gioca questa storia', () => titolo(c.id), 'si'), el('h3', {}, 'Condividi e metti al sicuro'), el('p', { className: 'tenue' }, 'Le tue storie stanno solo su questo dispositivo. Esportale ogni tanto.'),
      el('div', { className: 'due' }, btn('Salva come file', () => scarica(slug(c.titolo) + '.json', JSON.stringify(c, null, 1))), btn('Copia tutto', () => copiaTesto(JSON.stringify(c)))), btn('Importa una storia', () => Editor.importa()),
      btn('Elimina questa storia', () => conferma('Eliminare la storia?', `«${c.titolo}» verrà cancellata da questo dispositivo. Non si può annullare.`, 'Elimina', () => { Mem.scrivi('campagne', Mem.leggi('campagne', []).filter(x => x.id !== c.id)); Mem.togli('corsa-' + c.id); for (const n of [2, 3]) Mem.togli('corsa-' + c.id + '~' + n); Mem.togli('finali-' + c.id); titolo(CAMPAGNA.id); }), 'no'));
  }
  vai();
}
function mappaVuota(nome) { return { nome, partenze: [[3, 10], [4, 10], [2, 10], [5, 10]], obiettivo: { tipo: 'tutti' }, righe: Array(12).fill('........'), nemici: [{ classe: 'predone', liv: 1, x: 3, y: 2, ia: 'attacca', arma: 'scure' }] }; }
Editor.vuota = function () {
  return { id: 'mia-' + Date.now().toString(36), titolo: 'Storia nuova', descrizione: '', eroi: [{ id: 'eroe', nome: 'Eroe', classe: 'campanara', liv: 1, capo: true, armi: ['stocco'], sprite: S.encode(S.random(null, { species: 'umano', weapon: 'spada' })), stat: R.statDi('campanara', 1) }], mappe: { prima: mappaVuota('La prima battaglia') }, storia: 'titolo: Storia nuova\nprotagonista: Eroe\n\n=== inizio\nsfondo: bosco\n# Capitolo 1: L\'inizio\nEroe: Da qui comincia tutto.\n\n=== prima\nEroe: È andata.\nFINE: Il primo passo\n' };
};
Editor.importa = function () {
  const t = el('textarea', { id: 'testo-import', rows: 6, placeholder: 'Incolla qui la storia esportata', style: 'width:100%' }), f = el('input', { type: 'file', id: 'file-import', accept: '.json,application/json', onchange: async () => { if (f.files[0]) t.value = await f.files[0].text(); } });
  foglio('Importa una storia', el('label', {}, 'Da un file', f), el('label', {}, 'Oppure incolla il testo', t), el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Importa', () => {
    let c; try { c = JSON.parse(t.value); if (!c.eroi.length || !Object.values(c.mappe).every(m => m.righe.length && m.nemici && m.partenze) || typeof c.storia !== 'string') throw 0; R.verifica(c); Sprite.codice(c.eroi[0]); } catch (e) { return avviso('Questo non è il file di una storia del gioco'); }
    c.id = 'mia-' + Date.now().toString(36); const l = Mem.leggi('campagne', []); l.push(c); if (!Mem.scrivi('campagne', l)) return avviso('Memoria del telefono piena'); chiudi(); titolo(c.id); avviso('Storia importata');
  }, 'si')));
};
