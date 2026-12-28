// L'editor dei ritratti: si scelgono parti e colori, il motore disegna sempre con le stesse regole.
// Quello che si salva resta su questo dispositivo e si vede subito nel gioco.
function EditorRitratti(chi) {
  const RI = Ritratti, V = RI.VOCI, NOMI = { scrivano: 'Lo Scrivano', campanaro: 'Primo Campanaro', spina_vecchia: 'Spina vecchia', donna: 'Una donna', luce: 'Una luce', bambina: 'La bambina', vicina: 'La vicina', vicino: 'Il vicino' };
  const nomeDi = k => NOMI[k] || k[0].toUpperCase() + k.slice(1), copia = o => JSON.parse(JSON.stringify(o)), pronto = k => RI.propri()[k] || RICETTE[k];
  if (!chi) { // la galleria
    const g = el('div', { className: 'galleria' }, Object.keys(RICETTE).map(k => { const c = D.tela(64, 64); c.getContext('2d').drawImage(RI.posa(pronto(k)), 0, 0); return el('button', { type: 'button', className: RI.propri()[k] ? 'mio' : '', onclick: () => EditorRitratti(k) }, c, el('span', {}, nomeDi(k))); }));
    App.mostra(el('section', { id: 'ritratti', className: 'piena' }, el('div', { className: 'testa' }, btn('Indietro', () => (corsa ? riprendi() : titolo())), el('b', { className: 'px' }, 'Ritratti'), btn('Altro', altro)), el('div', { className: 'corpo' }, el('p', { className: 'nota' }, 'Tocca un volto per cambiarlo. Quelli segnati li hai modificati tu.'), g)));
    return;
  }
  function altro() {
    const miei = Object.keys(RI.propri()).length;
    foglio('Ritratti', el('p', {}, miei ? `Hai modificato ${miei === 1 ? 'un ritratto' : miei + ' ritratti'}.` : 'Non hai ancora modificato nessun ritratto.'), el('div', { className: 'pila' },
      btn('Copia i miei ritratti', async () => { try { await navigator.clipboard.writeText(JSON.stringify(RI.propri())); avviso('Copiati: incollali dove vuoi'); } catch (e) { avviso('Copia non riuscita'); } }), btn('Incolla dei ritratti', incolla),
      miei ? btn('Rimetti tutti gli originali', () => conferma('Rimettere gli originali?', 'Le tue modifiche a tutti i ritratti vanno perse.', 'Rimetti', () => { for (const k of Object.keys(RI.propri())) RI.salva(k); EditorRitratti(); })) : null, btn('Chiudi', chiudi, 'si')));
  }
  function incolla() {
    const a = el('textarea', { rows: 6, placeholder: 'Incolla qui il testo copiato', 'aria-label': 'Testo dei ritratti' });
    foglio('Incolla dei ritratti', a, el('div', { className: 'due' }, btn('Annulla', chiudi, 'no'), btn('Incolla', () => {
      let n = 0; try { const o = JSON.parse(a.value); for (const k in o) { const r = Object.hasOwn(RICETTE, k) && RI.valida(o[k]); if (r) { if (!RI.salva(k, r)) return avviso('Memoria del telefono piena: non salvato'); n++; } } } catch (e) { return avviso('Questo testo non va bene'); }
      if (!n) return avviso('Non c’è nessun ritratto in questo testo'); chiudi(); EditorRitratti(); avviso(n === 1 ? 'Un ritratto aggiunto' : n + ' ritratti aggiunti');
    }, 'si')));
  }
  // ---------- un volto ----------
  let ric = copia(pronto(chi)), tab = 'viso', giro = 0, sporco = false, tinta = 'pelle', espr = '', vivi = [], accesi = [], turno = 0; const storico = [];
  const quadro = Object.assign(D.tela(64, 64), { className: 'quadro' }), mini = D.tela(40, 45), mostra = el('div', { className: 'mostra' }, fondale('villaggio'), quadro, el('span', { className: 'busto' }, mini)), pannello = el('div', { className: 'corpo', role: 'tabpanel' }), schede = el('div', { className: 'schede', role: 'tablist' });
  const TAB = { viso: 'Viso', testa: 'Testa', vesti: 'Vesti', colori: 'Colori', posa: 'Posa' };
  for (const k in TAB) schede.append(el('button', { type: 'button', role: 'tab', onclick: () => { tab = k; espr = ''; monta(true); } }, TAB[k]));
  const bSalva = btn('Salva', () => { if (RI.salva(chi, copia(ric))) { sporco = false; bSalva.disabled = true; avviso('Salvato: lo vedi già nel gioco'); } else avviso('Memoria del telefono piena: non salvato'); }, 'si'), bAnnulla = btn('Annulla', () => { if (!storico.length) return; ric = JSON.parse(storico.pop()); sporco = true; monta(); });
  App.mostra(el('section', { id: 'ritratto', className: 'piena' }, el('div', { className: 'testa' }, btn('Indietro', () => (sporco ? conferma('Uscire senza salvare?', 'Le ultime modifiche a questo ritratto vanno perse.', 'Esci', () => EditorRitratti()) : EditorRitratti())), el('b', { className: 'px' }, nomeDi(chi)), bAnnulla, bSalva), mostra, schede, pannello));
  const id = FERMO ? 0 : setInterval(() => { giro++; figura(); }, 480); App.schermo.via = () => { clearInterval(id); turno++; };
  const cieco = () => RI.cieco(ric), ricorda = () => { storico.push(JSON.stringify(ric)); if (storico.length > 60) storico.shift(); sporco = true; };
  function cambia(fn, rifai) { ricorda(); fn(ric); rifai ? monta() : rinfresca(); }
  function figura() {
    const c = RI.posa(ric, false, giro % 9 === 8 ? 3 : giro % 3, espr), g = quadro.getContext('2d'), m = mini.getContext('2d'); g.clearRect(0, 0, 64, 64); g.drawImage(c, 0, 0); m.clearRect(0, 0, 40, 45); m.drawImage(c, -c.viso[0], -c.viso[1]); bAnnulla.disabled = !storico.length; bSalva.disabled = !sporco;
  }
  // Le miniature si ridisegnano poche per volta, così il dito non aspetta.
  function rinfresca() {
    figura(); for (const [b, t] of accesi) b.setAttribute('aria-pressed', String(!!t(ric))); const mio = ++turno, coda = vivi.slice();
    const passo = () => { if (mio !== turno) return; const fine = performance.now() + 9; while (coda.length && performance.now() < fine) coda.shift()(); if (coda.length) requestAnimationFrame(passo); }; passo();
  }
  function monta(daCapo) { const su = daCapo ? 0 : pannello.scrollTop, lati = daCapo ? [] : [...pannello.querySelectorAll('.provini')].map(x => x.scrollLeft); vivi = []; accesi = []; [...schede.children].forEach((b, i) => b.setAttribute('aria-selected', String(Object.keys(TAB)[i] === tab))); pannello.replaceChildren(...PANNELLI[tab]().filter(Boolean)); pannello.scrollTop = su; pannello.querySelectorAll('.provini').forEach((x, i) => { x.scrollLeft = lati[i] || 0; }); rinfresca(); if (daCapo) pannello.querySelectorAll('.provini').forEach(x => { const b = x.querySelector('[aria-pressed=true]'); if (b) x.scrollLeft = b.offsetLeft - x.offsetLeft - x.clientWidth / 2 + b.offsetWidth / 2; }); }
  // ---------- i comandi ----------
  const riga = (t, ...f) => el('div', { className: 'campo-r' }, el('h3', {}, t), ...f), preme = (b, t) => { accesi.push([b, t]); return b; };
  // Le scelte si vedono già addosso al personaggio. «zona»: quale parte del ritratto inquadrare.
  const ZONE = { occhi: c => [c.viso[0] + 6, c.viso[1] + 17, 28, 14], bocca: c => [c.viso[0] + 8, c.viso[1] + 24, 28, 16], testa: c => [c.viso[0], Math.max(0, c.viso[1] - 5), 40, 44], tutto: () => [0, 0, 64, 64] };
  function provini(t, voci, zona, uguale, metti, rifai) {
    return riga(t, el('div', { className: 'provini' }, Object.entries(voci).map(([v, nome]) => {
      const o = D.tela(8, 8); vivi.push(() => { const r = copia(ric); metti(r, v); const c = Motore.tela(r, {}), z = ZONE[zona](c); o.width = z[2]; o.height = z[3]; o.getContext('2d').drawImage(c, -z[0], -z[1]); });
      return preme(el('button', { type: 'button', onclick: () => cambia(r => metti(r, v), rifai) }, o, el('small', {}, nome)), r => uguale(r) === v);
    })));
  }
  const parte = (t, k, zona, base) => provini(t, V[k], zona, r => r[k] || base || '', (r, v) => { r[k] = v; });
  const chips = (t, voci, uguale, metti, rifai) => riga(t, el('div', { className: 'bottoni' }, Object.entries(voci).map(([v, nome]) => preme(el('button', { type: 'button', onclick: () => cambia(r => metti(r, v), rifai) }, nome), r => String(uguale(r)) === v))));
  const spunta = (t, k, base) => preme(el('button', { type: 'button', onclick: () => cambia(r => { r[k] = !(r[k] === undefined ? base : r[k]); }) }, t), r => (r[k] === undefined ? base : r[k]));
  function cursore(t, k, passo, base, scritto) {
    const [min, max] = RI.NUMERI[k], val = ric[k] === undefined ? base : ric[k], o = el('output', {}, scritto(val)); let primo = true;
    return el('label', { className: 'cursore' }, el('span', {}, t), o, el('input', { type: 'range', min, max, step: passo, value: val, oninput: e => { const v = +e.target.value; o.textContent = scritto(v); if (primo) { ricorda(); primo = false; } ric[k] = v; figura(); }, onchange: () => { primo = true; rinfresca(); } }));
  }
  const TINTE = ['#f3d3bd', '#e6ad86', '#c98a5b', '#a0673f', '#7a4630', '#54301f', '#eee6d2', '#d9cba6', '#c9973c', '#b9832c', '#96401f', '#6a4226', '#4a2c20', '#221a24', '#666a76', '#939bab', '#dfe2e6', '#cf2a32', '#84182a', '#ee7a2b', '#e0c050', '#5d7a34', '#1f8a54', '#2cb5b0', '#17606b', '#34508a', '#4c9be0', '#5a2a5a', '#8a5aa8', '#b19be0', '#d98aa0', '#3a3d48'];
  const PARTI = { pelle: 'Pelle', capelli: 'Capelli', iride: 'Occhi', labbra: 'Labbra', veste: 'Veste', cuoio: 'Cuoio', metallo: 'Metallo', orlo: 'Orli', mantello: 'Mantello', fodera: 'Fodera', lume: 'Luci' };
  const perc = x => Math.round(x * 100) + '%', segno = x => (x > 0 ? '+' : '') + x, verso = (a, b) => x => (x ? Math.abs(x) + ' ' + (x < 0 ? a : b) : 'nel mezzo');
  const PANNELLI = {
    viso() {
      const specie = chips('Chi è', V.specie, r => r.specie, (r, v) => { r.specie = v; Object.assign(r, RI.valida(r)); }, true);
      if (cieco()) return [specie, ric.specie === 'bruma' && parte('Le luci', 'sciame', 'testa', 'quieto'), ric.specie === 'bruma' && btn('Rimescola le luci', () => cambia(r => { r.seme = (r.seme || 7) * 3 % 9973 + 1; }))];
      const ci = (r, i) => [].concat(r.ciglia || 'dritte', r.ciglia || 'dritte')[Array.isArray(r.ciglia) ? Math.min(i, r.ciglia.length - 1) : 0], lato = i => (r, v) => { const l = [ci(r, 0), ci(r, 1)]; l[i] = v; r.ciglia = l; };
      return [specie, chips('Età', { 0: 'Giovane', 1: 'Maturo', 2: 'Anziano' }, r => r.eta || 0, (r, v) => { r.eta = +v; }), parte('Occhi', 'occhi', 'occhi', 'normali'), provini('Sopracciglio vicino', V.ciglia, 'occhi', r => ci(r, 0), lato(0)), provini('Sopracciglio lontano', V.ciglia, 'occhi', r => ci(r, 1), lato(1)),
        el('div', { className: 'bottoni' }, spunta('Sopracciglia folte', 'cigliaFolte', false), spunta('Labbra colorate', 'labbra', true), spunta('Rossetto', 'rossetto', false)), parte('Naso', 'naso', 'bocca', 'dritto'), parte('Bocca', 'bocca', 'bocca', 'neutra'),
        riga('Segni', el('div', { className: 'bottoni' }, Object.entries(V.segni).map(([v, n]) => preme(el('button', { type: 'button', onclick: () => cambia(r => { const s = r.segni || []; r.segni = s.includes(v) ? s.filter(x => x !== v) : s.concat(v); }) }, n), r => (r.segni || []).includes(v))))),
        riga('Forma', cursore('Larghezza', 'largo', .01, 1, perc), cursore('Mascella', 'mascella', .05, .5, perc), cursore('Mento', 'mento', .1, 0, segno), cursore('Guance scavate', 'scavo', .1, 0, perc))];
    },
    testa() {
      if (cieco()) return [provini('Cappuccio', V.cappucci, 'testa', r => r.capo, (r, v) => { r.capo = v; })]; const h = r => (r.capelli = r.capelli || { taglio: 'spazzola', vol: 0 });
      return [provini('Capelli', V.taglio, 'testa', r => h(r).taglio, (r, v) => { h(r).taglio = v; }), provini('Coda', V.coda, 'testa', r => h(r).coda || '', (r, v) => { if (v) h(r).coda = v; else delete h(r).coda; }), chips('Volume', { 0: 'Poco', 1: 'Medio', 2: 'Tanto' }, r => h(r).vol || 0, (r, v) => { h(r).vol = +v; }),
        parte('Barba', 'barba', 'testa', 'nessuna'), el('div', { className: 'bottoni' }, spunta('Baffi', 'baffi', false)), parte('In testa', 'capo', 'testa', 'niente'), el('div', { className: 'bottoni' }, spunta('Piuma sul cappello', 'piuma', false))];
    },
    vesti() {
      if (cieco()) return [parte('Dietro la spalla', 'oggetto', 'tutto'), riga('Corpo', cursore('Spalle', 'spalle', 1, 22, String))];
      return [parte('Veste', 'veste', 'tutto', 'tunica'), parte('Sulle spalle', 'mantello', 'tutto', 'nessuno'), parte('Spallacci', 'spallacci', 'tutto'), parte('Fermaglio', 'fermaglio', 'tutto'), parte('Oggetto', 'oggetto', 'tutto'), el('div', { className: 'bottoni' }, spunta('Tracolla', 'tracolla', false)), riga('Corpo', cursore('Spalle', 'spalle', 1, Motore.CANONE[ric.specie].sp, String), cursore('Collo', 'collo', .5, Motore.CANONE[ric.specie].co, String))];
    },
    colori() {
      const dove = Object.keys(PARTI).filter(k => (ric.specie === 'bruma' ? ['mantello', 'veste', 'orlo', 'lume', 'cuoio', 'metallo'] : ric.specie === 'teschio' ? ['pelle', 'capelli', 'mantello', 'veste', 'orlo', 'lume', 'cuoio', 'metallo'] : k === 'lume' ? [] : Object.keys(PARTI)).includes(k)); if (!dove.includes(tinta)) tinta = dove[0];
      const tacca = k => { const i = el('i', { className: 'tacca' }); vivi.push(() => { i.style.background = ric.colori[k] || 'transparent'; }); return i; }, metti = c => cambia(r => { r.colori[tinta] = c; });
      return [riga('Che cosa', el('div', { className: 'bottoni' }, dove.map(k => preme(el('button', { type: 'button', onclick: () => { tinta = k; rinfresca(); } }, tacca(k), PARTI[k]), () => tinta === k)))), riga('Di che colore', el('p', { className: 'nota' }, 'Scegli una tinta sola: luci e ombre le mette il disegno.'), el('div', { className: 'tinte' }, TINTE.map(c => preme(el('button', { type: 'button', style: `background:${c}`, 'aria-label': 'Colore ' + c, onclick: () => metti(c) }), r => r.colori[tinta] === c)), el('label', { className: 'libera' }, 'Un altro colore', el('input', { type: 'color', value: ric.colori[tinta] || '#884444', onchange: e => metti(e.target.value) })))),
        btn('Colori di partenza', () => cambia(r => { r.colori = copia(RICETTE[chi].colori); }))];
    },
    posa() {
      const E = { '': 'A riposo', grave: 'Serio', ira: 'Ira', sorriso: 'Sorriso', dolore: 'Dolore', stupore: 'Stupore' };
      return [riga('Testa', cursore('Inclinazione', 'china', 1, 0, verso('su', 'giù')), cursore('In avanti', 'sporge', 1, 0, verso('indietro', 'avanti')), cursore('Altezza', 'alto', 1, 0, verso('su', 'giù'))),
        !cieco() && chips('Sguardo', { '-1': 'Verso di te', 0: 'Dritto', 1: 'Verso l’altro' }, r => r.sguardo || 0, (r, v) => { r.sguardo = +v; }), !cieco() && el('div', { className: 'bottoni' }, preme(el('button', { type: 'button', onclick: () => cambia(r => { if (r.palpebre) delete r.palpebre; else r.palpebre = 'mezze'; }) }, 'Palpebre basse'), r => r.palpebre === 'mezze')),
        !cieco() && riga('Prova un’espressione', el('p', { className: 'nota' }, 'Solo per vederla: non cambia il ritratto.'), el('div', { className: 'bottoni' }, Object.entries(E).map(([k, n]) => preme(el('button', { type: 'button', onclick: () => { espr = k; rinfresca(); } }, n), () => espr === k)))),
        btn('Rimetti l’originale', () => cambia(r => { for (const k of Object.keys(r)) delete r[k]; Object.assign(r, copia(RICETTE[chi])); }, true))];
    },
  };
  monta(true);
}
