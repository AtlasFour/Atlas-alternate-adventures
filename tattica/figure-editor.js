// L'editor dei personaggi: si scelgono pezzi e colori, le proporzioni le tiene il motore e non si possono rompere.
// Quello che si salva resta su questo dispositivo. Un personaggio nuovo compare nelle scene di chi porta il suo stesso nome.
function EditorFigure(chi, bozza) {
  const F = Figure, V = F.VOCI, copia = o => JSON.parse(JSON.stringify(o)), W = Figura.W, H = Figura.H;
  const testa = (tit, ...b) => el('div', { className: 'testa' }, b[0], el('b', { className: 'px' }, tit), ...b.slice(1)), ritaglio = (c, x, y, w, h, dove) => { const o = dove || D.tela(w, h); o.width = w; o.height = h; o.getContext('2d').drawImage(c, -x, -y); return o; };
  // Le figure in elenco si disegnano poche per volta, partendo da quelle in cima.
  const coda = []; let avviata = false;
  const ritrattino = k => { const o = D.tela(W, H); coda.push(() => ritaglio(F.posa(F.pronta(k)), 0, 0, W, H, o)); if (!avviata) { avviata = true; requestAnimationFrame(function passo() { const fine = performance.now() + 9; while (coda.length && performance.now() < fine) coda.shift()(); if (coda.length) requestAnimationFrame(passo); else avviata = false; }); } return o; };
  if (!chi) { // la galleria
    const scheda = k => { const r = F.pronta(k); return el('button', { type: 'button', className: F.mie()[k] ? 'mio' : '', onclick: () => EditorFigure(k) }, ritrattino(k), el('span', {}, r.nome)); };
    const miei = Object.keys(F.mie()).filter(F.nuova), storia = Object.keys(FIGURE), gruppo = (t, l) => l.length ? [el('h3', {}, t), el('div', { className: 'galleria alta' }, l.map(scheda))] : [];
    App.mostra(el('section', { id: 'ritratti', className: 'piena figure' }, testa('Personaggi', btn('Indietro', () => (corsa ? riprendi() : titolo())), btn('Altro', altro)), el('div', { className: 'corpo' },
      el('p', { className: 'nota' }, 'Tocca un personaggio per cambiarlo, oppure creane uno. Le proporzioni restano sempre le stesse.'), btn('Nuovo personaggio', () => nuovo(), 'si'), ...gruppo('Creati da te', miei), ...gruppo('Compagni', storia.slice(0, 15)), ...gruppo('Capi', storia.slice(15, 33)), ...gruppo('Comparse', storia.slice(33)))));
    return;
  }
  function chiediNome(titolo, prima, fn) { const i = el('input', { type: 'text', maxLength: 24, value: prima || '', placeholder: 'Nome', 'aria-label': 'Nome', autocomplete: 'off' }), ok = () => { const n = i.value.trim(); if (!n) return avviso('Scrivi un nome'); chiudi(); fn(n); }; i.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); }); foglio(titolo, i, el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Avanti', ok, 'si'))); }
  function nuovo() {
    chiediNome('Nuovo personaggio', '', nome => { const via = r => EditorFigure(F.libero(nome), Object.assign(copia(r), { nome })); foglio(`Da dove parte ${nome}?`, el('div', { className: 'pila' }, btn('Da zero', () => { chiudi(); via({ specie: 'umano', fisico: 'normale', eta: 0, naso: 'dritto', capelli: 'corti', veste: 'tunica', colori: { pelle: '#94705c', capelli: '#4a342c', occhi: '#d6c79a', veste: '#4a4652', mantello: '#3f3348', capo: '#363140', accento: '#7a3428', metallo: '#5d6672', cuoio: '#5b4236', lume: '#ff7a3a' } }); }, 'si'), btn('A caso', () => { chiudi(); via(F.aCaso(nome)); }), btn('Da uno che c’è già', () => foglio('Quale?', el('div', { className: 'galleria alta' }, [...Object.keys(F.mie()).filter(F.nuova), ...Object.keys(FIGURE)].map(k => el('button', { type: 'button', onclick: () => { chiudi(); via(F.pronta(k)); } }, ritrattino(k), el('span', {}, F.pronta(k).nome)))), btn('Annulla', chiudi, 'no'))), btn('Annulla', chiudi, 'no'))); });
  }
  function altro() {
    const n = Object.keys(F.mie()).length;
    foglio('Personaggi', el('p', {}, n ? `Su questo dispositivo ce ne ${n === 1 ? 'è 1 tuo' : 'sono ' + n + ' tuoi'}, tra nuovi e cambiati.` : 'Non hai ancora creato o cambiato nessun personaggio.'), el('div', { className: 'pila' }, n ? btn('Copia i miei personaggi', async () => { try { await navigator.clipboard.writeText(JSON.stringify(F.mie())); avviso('Copiati: incollali dove vuoi'); } catch (e) { avviso('Copia non riuscita'); } }) : null, btn('Incolla dei personaggi', incolla), btn('Chiudi', chiudi, 'si')));
  }
  function incolla() {
    const a = el('textarea', { rows: 6, placeholder: 'Incolla qui il testo copiato', 'aria-label': 'Testo dei personaggi' });
    foglio('Incolla dei personaggi', a, el('p', { className: 'nota' }, 'Quelli con lo stesso nome prendono il posto dei tuoi.'), el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Incolla', () => {
      let n = 0; try { const o = JSON.parse(a.value); for (const k of Object.keys(o).slice(0, 200)) { const r = /^[a-z0-9_]{1,40}$/.test(k) && F.valida(o[k]); if (r) { if (!F.salva(k, r)) return avviso('Memoria del telefono piena: non salvato'); n++; } } } catch (e) { return avviso('Questo testo non va bene'); }
      if (!n) return avviso('Non c’è nessun personaggio in questo testo'); chiudi(); EditorFigure(); avviso(n === 1 ? 'Un personaggio aggiunto' : n + ' personaggi aggiunti');
    }, 'si')));
  }
  // ---------- un personaggio ----------
  let ric = copia(bozza || F.pronta(chi)), tab = 'chi', giro = 0, sporco = !!bozza, tinta = 'veste', espr = '', gira = false, vivi = [], accesi = [], turno = 0; const storico = [], cieco = () => F.cieco(ric);
  const quadro = Object.assign(D.tela(W, H), { className: 'quadro' }), mini = D.tela(40, 45), mostra = el('div', { className: 'mostra' }, fondale('villaggio'), quadro, el('span', { className: 'busto' }, mini), el('button', { type: 'button', className: 'volta', onclick: () => { gira = !gira; figura(); } }, 'Gira')), pannello = el('div', { className: 'corpo', role: 'tabpanel' }), schede = el('div', { className: 'schede', role: 'tablist' });
  const TAB = { chi: 'Chi è', testa: 'Testa', abiti: 'Abiti', oggetti: 'Oggetti', colori: 'Colori' };
  for (const k in TAB) schede.append(el('button', { type: 'button', role: 'tab', onclick: () => { tab = k; espr = ''; monta(true); } }, TAB[k]));
  const nomeSu = el('b', { className: 'px' }, ric.nome), bSalva = btn('Salva', () => { const v = F.valida(ric); if (F.salva(chi, v)) { sporco = false; bSalva.disabled = true; avviso(F.nuova(chi) ? 'Salvato' : 'Salvato: lo vedi già nel gioco'); if (F.nuova(chi) && tab === 'chi') monta(); } else avviso('Memoria del telefono piena: non salvato'); }, 'si'), bAnnulla = btn('Annulla', () => { if (!storico.length) return; ric = JSON.parse(storico.pop()); sporco = true; nomeSu.textContent = ric.nome; monta(); });
  App.mostra(el('section', { id: 'ritratto', className: 'piena figure' }, el('div', { className: 'testa' }, btn('Indietro', () => (sporco ? conferma('Uscire senza salvare?', 'Le ultime modifiche a questo personaggio vanno perse.', 'Esci', () => EditorFigure()) : EditorFigure())), nomeSu, bAnnulla, bSalva), mostra, schede, pannello));
  const id = FERMO ? 0 : setInterval(() => { giro++; figura(); }, 480); App.schermo.via = () => { clearInterval(id); turno++; };
  const ricorda = () => { storico.push(JSON.stringify(ric)); if (storico.length > 60) storico.shift(); sporco = true; }, cambia = (fn, rifai) => { ricorda(); fn(ric); rifai ? monta() : rinfresca(); };
  function figura() { const c = F.posa(ric, gira, giro % 9 === 8 ? 3 : [0, 1, 2, 1][giro % 4], espr), f = F.posa(ric, false, 0, espr), g = quadro.getContext('2d'), m = mini.getContext('2d'); g.clearRect(0, 0, W, H); g.drawImage(c, 0, 0); m.clearRect(0, 0, 40, 45); m.drawImage(f, -f.viso[0], -f.viso[1]); bAnnulla.disabled = !storico.length; bSalva.disabled = !sporco; }
  // Le miniature si ridisegnano poche per volta, così il dito non aspetta.
  function rinfresca() { figura(); for (const [b, t] of accesi) b.setAttribute('aria-pressed', String(!!t(ric))); const mio = ++turno, coda = vivi.slice(); const passo = () => { if (mio !== turno) return; const fine = performance.now() + 9; while (coda.length && performance.now() < fine) coda.shift()(); if (coda.length) requestAnimationFrame(passo); }; passo(); }
  function monta(daCapo) { const su = daCapo ? 0 : pannello.scrollTop, lati = daCapo ? [] : [...pannello.querySelectorAll('.provini')].map(x => x.scrollLeft); vivi = []; accesi = []; [...schede.children].forEach((b, i) => b.setAttribute('aria-selected', String(Object.keys(TAB)[i] === tab))); pannello.replaceChildren(...PANNELLI[tab]().filter(Boolean)); rinfresca(); pannello.scrollTop = su; pannello.querySelectorAll('.provini').forEach((x, i) => { const b = daCapo && x.querySelector('[aria-pressed=true]'); x.scrollLeft = b ? b.offsetLeft - x.offsetLeft - x.clientWidth / 2 + b.offsetWidth / 2 : lati[i] || 0; }); }
  const riga = (t, ...f) => el('div', { className: 'campo-r' }, el('h3', {}, t), ...f), preme = (b, t) => { accesi.push([b, t]); return b; };
  // Ogni scelta si vede già addosso al personaggio: da vicino per la testa, intera per abiti e oggetti.
  function provini(t, voci, vicino, uguale, metti, rifai) {
    return riga(t, el('div', { className: 'provini' + (vicino ? '' : ' interi') }, Object.entries(voci).map(([v, nome]) => { const o = D.tela(8, 8); vivi.push(() => { const r = copia(ric); metti(r, v); const c = Figura.tela(r); if (vicino) ritaglio(c, c.viso[0] - 8, Math.max(0, c.viso[1] - 6), 56, 56, o); else ritaglio(c, 0, 0, W, H, o); }); return preme(el('button', { type: 'button', onclick: () => cambia(r => metti(r, v), rifai) }, o, el('small', {}, nome)), r => uguale(r) === v); })));
  }
  const parte = (t, k, vicino, base, voci) => provini(t, voci || V[k], vicino, r => r[k] || base || '', (r, v) => { if (v) r[k] = v; else delete r[k]; }), senza = (o, ...l) => Object.fromEntries(Object.entries(o).filter(([k]) => !l.includes(k)));
  const chips = (t, voci, uguale, metti, rifai) => riga(t, el('div', { className: 'bottoni' }, Object.entries(voci).map(([v, n]) => preme(el('button', { type: 'button', onclick: () => cambia(r => metti(r, v), rifai) }, n), r => String(uguale(r)) === v)))), posto = p => provini(F.POSTI[p][1], F.POSTI[p][2], false, r => F.oggetto(r, p), (r, v) => F.metti(r, p, v));
  const PALETTE = [...F.TAVOLE.pelle, '#c49a7c', '#a39a86', '#7d7469', ...F.TAVOLE.capelli, ...F.TAVOLE.stoffa, ...F.TAVOLE.accento, ...F.TAVOLE.occhi, ...F.TAVOLE.lume, '#5d6672', '#4a4d58', '#c090ff'];
  const PANNELLI = {
    chi() {
      const E = { '': 'A riposo', grave: 'Serio', ira: 'Ira', sorriso: 'Sorriso', dolore: 'Dolore', stupore: 'Stupore' };
      return [el('div', { className: 'bottoni' }, btn('Cambia nome', () => chiediNome('Cambia nome', ric.nome, n => { cambia(r => { r.nome = n; }); nomeSu.textContent = ric.nome; })), btn('Mischia tutto', () => cambia(r => { const n = r.nome; for (const k of Object.keys(r)) delete r[k]; Object.assign(r, F.aCaso(n)); }, true))),
        provini('Chi è', V.specie, false, r => r.specie, (r, v) => { r.specie = v; if (!F.cieco(r) && r.veste === 'ombra') r.veste = 'tunica'; }, true), chips('Corporatura', V.fisico, r => r.fisico || 'normale', (r, v) => { r.fisico = v; }), !cieco() && chips('Età', { 0: 'Giovane', 1: 'Maturo', 2: 'Anziano' }, r => r.eta || 0, (r, v) => { r.eta = +v; }),
        riga('Prova un’espressione', el('p', { className: 'nota' }, 'Solo per vederla: nel gioco la sceglie la scena.'), el('div', { className: 'bottoni' }, Object.entries(E).map(([k, n]) => preme(el('button', { type: 'button', onclick: () => { espr = k; rinfresca(); } }, n), () => espr === k)))),
        F.mie()[chi] && (F.nuova(chi) ? btn('Elimina il personaggio', () => conferma(`Eliminare ${ric.nome}?`, 'Non si può recuperare.', 'Elimina', () => { F.salva(chi); EditorFigure(); }), 'no') : btn('Rimetti l’originale', () => conferma('Rimettere l’originale?', 'Le tue modifiche a questo personaggio vanno perse.', 'Rimetti', () => { F.salva(chi); EditorFigure(chi); }), 'no'))];
    },
    testa() {
      if (cieco()) return [ric.specie === 'bruma' && parte('Le luci', 'luci', true, 'fessure'), parte('In testa', 'capo', true, 'cappuccio', senza(V.capo, '', 'celata', 'cuffia', 'velo', 'occhialoni', 'fascia')), ric.specie === 'teschio' && parte('Barba', 'barba', true, '', senza(V.barba, 'ombra'))];
      return [parte('In testa', 'capo', true, '', senza(V.capo, 'punta', 'lacero')), parte('Capelli', 'capelli', true), parte('Barba', 'barba', true), parte('Maschera', 'maschera', true), parte('Naso', 'naso', true, 'dritto'), riga('Segni', el('div', { className: 'bottoni' }, Object.entries(V.segni).map(([v, n]) => preme(el('button', { type: 'button', onclick: () => cambia(r => { const s = r.segni || []; r.segni = s.includes(v) ? s.filter(x => x !== v) : s.concat(v); }) }, n), r => (r.segni || []).includes(v)))))];
    },
    abiti() { return [parte('Veste', 'veste', false, 'tunica', cieco() ? V.veste : senza(V.veste, 'ombra')), parte('Mantello', 'mantello', false), chips('Stoffa del mantello', V.usura, r => r.usura || 'consumata', (r, v) => { r.usura = v; }), parte('Al collo', 'collo', false), parte('Spallacci', 'spallacci', false)]; },
    oggetti() { return Object.keys(F.POSTI).map(posto); },
    colori() {
      const via = ric.specie === 'bruma' ? ['pelle', 'capelli', 'occhi'] : ric.specie === 'teschio' ? ['occhi'] : [], dove = Object.keys(F.TINTE).filter(k => !via.includes(k)); if (!dove.includes(tinta)) tinta = dove[0];
      const tacca = k => { const i = el('i', { className: 'tacca' }); vivi.push(() => { i.style.background = (ric.colori || {})[k] || 'transparent'; }); return i; }, metti = c => cambia(r => { (r.colori = r.colori || {})[tinta] = c; });
      return [riga('Che cosa', el('div', { className: 'bottoni' }, dove.map(k => preme(el('button', { type: 'button', onclick: () => { tinta = k; rinfresca(); } }, tacca(k), F.TINTE[k]), () => tinta === k)))), riga('Di che colore', el('p', { className: 'nota' }, 'Scegli una tinta sola: luci, ombre e toni spenti li mette il disegno.'), el('div', { className: 'tinte' }, [...new Set(PALETTE)].map(c => preme(el('button', { type: 'button', style: `background:${c}`, 'aria-label': 'Colore ' + c, onclick: () => metti(c) }), r => (r.colori || {})[tinta] === c)), el('label', { className: 'libera' }, 'Un altro colore', el('input', { type: 'color', value: (ric.colori || {})[tinta] || '#884444', onchange: e => metti(e.target.value) }))))];
    },
  };
  monta(true);
}
