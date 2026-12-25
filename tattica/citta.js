// La città: si apre nelle scene "citta…" e resta finché il giocatore non riparte.
const CANTIERI = {
  fucina: { nome: 'Fucina', costo: 120, testo: 'Sblocca le armi temprate.', px: [6, 118, 44, 40] },
  erbe: { nome: 'Erbe', costo: 90, testo: 'Tre pozioni a testa in ogni battaglia, invece di due.', px: [112, 112, 42, 44] },
  campanile: { nome: 'Campanile', costo: 150, testo: 'Una clessidra in più in ogni battaglia.', px: [58, 28, 44, 78] },
  locanda: { nome: 'Locanda', costo: 90, testo: 'Le cene insieme valgono il doppio per i legami.', px: [104, 58, 50, 42] },
};
function disegnaCitta(fatti, difesa) {
  const W = 160, H = 224, c = D.tela(W, H), g = c.getContext('2d'), p = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x | 0, y | 0, Math.ceil(w), Math.ceil(h)); };
  ['#3d4766', '#6e5273', '#b96a77', '#e58f78', '#f0b48a', '#f6d9a0'].forEach((k, i) => { p(k, 0, i * 13, W, 14); if (i) for (let x = 0; x < W; x += 4) p(k, x, i * 13 - 2, 2, 2); });
  p('#fbf0cd', 20, 26, 12, 16); p('#fbf0cd', 18, 28, 16, 12);
  for (let x = 0; x < W; x++) { const y = 60 - Math.sin(x / 19) * 7 - Math.sin(x / 7 + 1) * 3; p('#8b7f8c', x, y, 1, 60); const z = 76 - Math.sin(x / 26 + 2) * 6; p('#5f8a6d', x, z, 1, 40); }
  p('#7fa653', 0, 98, W, 126); for (let i = 0; i < 190; i++) p(i % 3 ? '#769c4d' : '#8bb15d', (i * 53) % W, 99 + (i * 37) % 120, 3, 1);
  // strade in pietra
  const via = (x, y, w, h) => { p('#d9c198', x, y, w, h); for (let i = 0; i < w * h / 26; i++) p('#bb9f72', x + (i * 17) % Math.max(1, w - 3), y + (i * 11) % h, 3, 1); };
  via(70, 100, 20, 124); via(26, 158, 110, 14); via(40, 102, 82, 9); via(48, 168, 64, 34);
  const casa = (x, y, w, h, tetto, buio, luci) => {
    p('rgba(28,47,54,.3)', x + 3, y + h, w, 3); p('#ead9b2', x, y, w, h); p('#c3ab7e', x + w - 7, y, 7, h); p('#5a3b26', x, y, 2, h); p('#5a3b26', x + w - 9, y, 2, h); p('#5a3b26', x, y + h - 2, w, 2);
    const th = Math.min(18, w / 2.6 | 0); for (let k = 0; k < th; k++) p(k % 4 === 3 ? buio : tetto, x - 4 + k, y - k, w + 8 - k * 2, 1); p(buio, x - 4, y, w + 8, 2);
    for (const [a, b] of luci) { p('#5a3b26', x + a - 1, y + b - 1, 8, 9); p('#ffd77a', x + a, y + b, 6, 7); p('#5a3b26', x + a + 3, y + b, 1, 7); }
  };
  const porta = (x, y) => { p('#5a3b26', x, y, 9, 13); p('#3b2618', x + 1, y + 1, 7, 12); p('#efcf7a', x + 6, y + 6, 1, 2); };
  const ponteggio = (x, y, w, h) => { for (let i = 0; i <= w; i += w / 2) p('#8a6238', x + i, y, 2, h); for (let j = 4; j < h; j += 12) p('#b98a52', x - 2, y + j, w + 6, 2); };
  // case di sfondo
  casa(8, 88, 24, 16, '#8d6f86', '#6e5273', [[5, 4]]); casa(34, 92, 16, 12, '#b7654a', '#8d3527', [[4, 3]]);
  // campanile
  p('rgba(28,47,54,.3)', 66, 104, 34, 3); p('#8ba4a3', 66, 48, 28, 57); p('#5d7f86', 86, 48, 8, 57); p('#c2cfc6', 66, 48, 3, 57); for (let y = 54; y < 104; y += 8) for (let x = 0; x < 3; x++) p('#6f8d90', 70 + x * 8 + (y / 8 % 2 | 0) * 4 - 2, y, 5, 1);
  p('#24414b', 62, 44, 36, 5); for (let k = 0; k < 18; k++) p(k % 4 === 3 ? '#7a2f27' : '#b7452f', 64 + k, 44 - k, 32 - k * 2 > 0 ? 32 - k * 2 : 1, 1); p('#efcf7a', 79, 20, 2, 7);
  p('#24414b', 72, 54, 16, 18); p('#f0b48a', 73, 55, 14, 16); p('#5a3b26', 79, 55, 2, 5);
  if (fatti.includes('campanile')) { p('#7d5a22', 74, 67, 12, 2); p('#c9983c', 76, 60, 8, 7); p('#efcf7a', 76, 60, 2, 6); p('#7d5a22', 79, 69, 2, 2); } else p('#8d8674', 78, 60, 4, 2);
  porta(75, 92);
  // locanda
  casa(108, 72, 42, 28, '#c4532f', '#8d3527', [[4, 7], [26, 7]]); porta(124, 87); p('#5a3b26', 104, 78, 1, 8); p('#efcf7a', 100, 80, 6, 7);
  if (fatti.includes('locanda')) { p('#c4532f', 112, 92, 9, 3); p('#fff6dc', 114, 92, 2, 3); p('#fff6dc', 118, 92, 2, 3); for (let i = 0; i < 6; i++) p(['#efcf7a', '#ff9a7d', '#8cd0c8'][i % 3], 110 + i * 7, 70 + (i % 2), 3, 3); } else ponteggio(138, 62, 14, 38);
  // fucina
  casa(10, 134, 36, 24, '#5d6f78', '#3b4d57', [[4, 5]]); p('#3b2618', 26, 142, 14, 16); p('#e2662f', 28, 148, 10, 10); p('#ffd77a', 31, 152, 5, 6); p('#5d6f78', 34, 106, 8, 18); p('#3b4d57', 40, 106, 2, 18);
  if (fatti.includes('fucina')) for (let i = 0; i < 5; i++) p(`rgba(255,246,220,${.6 - i * .1})`, 35 + i * 2 + (i % 2) * 2, 100 - i * 6, 6 + i, 4); else ponteggio(8, 124, 14, 34); p('#1c2f36', 48, 152, 8, 3); p('#1c2f36', 50, 155, 4, 4);
  // erboristeria
  casa(116, 130, 32, 26, '#3f8a5e', '#2f6b4c', [[4, 6]]); porta(131, 143); for (let i = 0; i < 6; i++) { p('#4a3626', 112 + i * 7, 160, 6, 4); p(fatti.includes('erbe') ? '#4b8a55' : '#8d9a52', 113 + i * 7, 156, 4, 4); if (fatti.includes('erbe')) p(['#ff9a7d', '#fff6dc', '#c79be0'][i % 3], 114 + i * 7, 155, 2, 2); } if (!fatti.includes('erbe')) ponteggio(140, 118, 12, 38);
  // piazza e mercato
  for (const [x, a] of [[44, '#c4532f'], [98, '#3a8a94']]) { p('#5a3b26', x, 180, 2, 14); p('#5a3b26', x + 18, 180, 2, 14); for (let i = 0; i < 5; i++) p(i % 2 ? '#fff6dc' : a, x - 1 + i * 4.4, 174, 5, 7); p('#9a6b41', x, 188, 20, 6); for (let i = 0; i < 5; i++) p(['#d9694a', '#efcf7a', '#4b8a55'][i % 3], x + 1 + i * 4, 185, 3, 3); }
  // mura
  p('#5d7f86', 0, 206, W, 18); p('#8ba4a3', 0, 204, W, 4); for (let x = 0; x < W; x += 10) p('#8ba4a3', x, 199, 6, 6); for (let y = 211; y < 224; y += 5) for (let x = 0; x < W; x += 12) p('#48686f', x + (y % 2) * 6, y, 9, 1);
  p('#24414b', 64, 196, 32, 28); p('#8ba4a3', 62, 194, 36, 4); p('#d9c198', 69, 203, 22, 21); if (difesa) { p('#c4432b', 56, 186, 1, 14); p('#c4432b', 57, 186, 8, 5); p('#c4432b', 102, 186, 1, 14); p('#c4432b', 103, 186, 8, 5); }
  return c;
}

function Citta(idScena) {
  const vars = corsa.stato.vars, citta = camp.citta || { nome: 'Città', gente: [] };
  if (!corsa.visita || corsa.visita.scena !== idScena) { corsa.visita = { scena: idScena, pattuglia: false, cena: false, seme: (corsa.seme = (corsa.seme * 31 + 71) | 0) }; salvaCorsa(); }
  const torna = () => Citta(idScena), soldi = () => vars.rintocchi || 0;
  const paga = n => { if (soldi() < n) { avviso(`Servono ${n} rintocchi`); return false; } vars.rintocchi = soldi() - n; salvaCorsa(); return true; };
  const eroi = () => eroiDisponibili().map(e => eroeInCorsa(e.id));
  const borsa = () => el('p', { className: 'tenue', style: 'margin:0' }, `Hai ${soldi()} rintocchi`);
  const cantiere = (id, riapri) => { const k = CANTIERI[id]; return corsa.cantieri.includes(id) ? el('p', { className: 'tenue', style: 'margin:0' }, 'Ampliata: ' + k.testo) : btn(`Amplia per ${k.costo}: ${k.testo}`, () => { if (paga(k.costo)) { corsa.cantieri.push(id); vars['cantiere_' + id] = 1; salvaCorsa(); torna(); riapri(); avviso(k.nome + ': lavori finiti'); } }); };
  const chiusa = () => btn('Chiudi', () => { chiudi(); torna(); }, 'no');

  function campanile() {
    const tutti = eroi(), alti = tutti.filter(R.puoPromuovere), indietro = tutti.filter(e => R.puoAllenare(e, tutti));
    foglio('Campanile', borsa(), el('h3', {}, 'Promozioni'), alti.length ? el('div', { className: 'elenco' }, alti.map(e => voceEroe(e, 'Scegli la nuova classe', () => promuovi(e)))) : el('p', { style: 'margin:0' }, `Dal livello ${R.COSTANTI.promozione} un compagno può cambiare classe, una volta sola.`),
      el('h3', {}, 'Cortile d’armi'), indietro.length ? el('div', { className: 'elenco' }, indietro.map(e => voceEroe(e, 'Allena per 40: sale di un livello', () => { if (paga(40)) { const ev = R.allena(e, corsa.seme = (corsa.seme * 31 + 5) | 0); salvaCorsa(); campanile(); avviso(`${e.nome} sale al livello ${ev.livello}`); } }))) : el('p', { className: 'tenue', style: 'margin:0' }, 'Nessuno è rimasto indietro.'), cantiere('campanile', campanile), chiusa());
  }
  const voceEroe = (e, sotto, fn) => el('button', { type: 'button', className: 'voce', onclick: fn }, Sprite.copia(e), el('span', {}, el('b', {}, `${e.nome}, livello ${e.liv}`), el('div', { className: 'tenue' }, `${R.CLASSI[e.classe].nome} · ${sotto}`)));
  function promuovi(e) {
    foglio('Promuovi ' + e.nome, el('p', { style: 'margin:0' }, 'La scelta è definitiva.'), ...R.promozioni(e.classe).map(id => {
      const c = R.CLASSI[id], dopo = Object.assign(R.copia(e), { classe: id }), su = R.STAT.map((k, i) => c.bonus[i] ? `${R.NOMI_STAT[k]} +${c.bonus[i]}` : '').filter(Boolean), passi = c.mov - R.CLASSI[e.classe].mov; if (passi) su.push(`Passi +${passi}`);
      return el('div', { style: 'border:2px solid var(--riga);border-radius:4px;padding:10px;display:grid;gap:6px' }, el('div', { className: 'scheda' }, Sprite.copia(dopo), el('div', {}, el('h3', {}, c.nome), el('div', {}, el('b', {}, R.TALENTI[c.talento].nome + ': '), R.TALENTI[c.talento].testo))), el('div', { className: 'tenue' }, su.join(', ') + '. Usa: ' + c.armi.map(a => R.TIPI[a].toLowerCase()).join(', ') + '.'),
        btn('Diventa ' + c.nome, () => { R.promuovi(e, id); salvaCorsa(); $('foglio').replaceChildren(); torna(); festa(e); }, 'si'));
    }), btn('Non ora', campanile, 'no'));
  }
  function festa(e) { const s = Sprite.copia(e); s.style.cssText = 'width:192px;height:192px;margin:auto'; foglio(`${e.nome}: ${R.CLASSI[e.classe].nome}`, s, el('p', { style: 'text-align:center' }, 'Gli attrezzi del campanile suonano tutti insieme, per una volta.'), btn('Continua', campanile, 'si')); }

  function fucina() { foglio('Fucina', borsa(), el('p', { style: 'margin:0' }, 'Per chi lavoriamo?'), el('div', { className: 'elenco' }, eroi().map(e => voceEroe(e, e.armi.map(a => R.ARMI[a].nome).join(', '), () => banco(e)))), cantiere('fucina', fucina), chiusa()); }
  function banco(e) {
    const usa = R.CLASSI[e.classe].armi, tempra = corsa.cantieri.includes('fucina');
    const riga = a => { const w = R.ARMI[a], p = w.max > w.min ? `${w.min}–${w.max}` : w.max; return `${w.tipo === 'cura' ? 'Cura' : 'Potenza'} ${w.pot}, mira ${w.mira}, peso ${w.peso}, gittata ${p}${w.contro ? `, forte contro ${w.contro === 'pesante' ? 'i corazzati' : 'le bestie'}` : ''}`; };
    const voce = (a, testo, fn, no) => el('div', { style: 'display:flex;gap:8px;align-items:center' }, el('div', { style: 'flex:1' }, el('b', {}, R.ARMI[a].nome), el('div', { className: 'tenue' }, riga(a))), Object.assign(btn(testo, fn), { disabled: !!no }));
    foglio(e.nome, borsa(), el('h3', {}, `Porta con sé (${e.armi.length} su ${R.COSTANTI.maxArmi})`), ...e.armi.map((a, i) => voce(a, `Vendi ${R.ARMI[a].prezzo / 2 | 0}`, () => { vars.rintocchi = soldi() + (R.ARMI[a].prezzo / 2 | 0); e.armi.splice(i, 1); e.arma = 0; salvaCorsa(); banco(e); }, e.armi.length < 2)),
      el('h3', {}, 'In vendita'), ...Object.keys(R.ARMI).filter(a => usa.includes(R.ARMI[a].tipo) && R.ARMI[a].prezzo && !e.armi.includes(a) && (tempra || !R.ARMI[a].fucina)).map(a => voce(a, String(R.ARMI[a].prezzo), () => { if (paga(R.ARMI[a].prezzo)) { e.armi.push(a); salvaCorsa(); banco(e); } }, e.armi.length >= R.COSTANTI.maxArmi)), btn('Indietro', fucina, 'no'));
  }
  function erbe() { foglio('Erboristeria', borsa(), el('p', { style: 'margin:0' }, `Prima di ogni battaglia ciascuno riceve ${corsa.cantieri.includes('erbe') ? 3 : 2} pozioni.`), cantiere('erbe', erbe), chiusa()); }
  function locanda() {
    const vivi = new Set(eroi().map(e => e.id)), coppie = (camp.legami || []).filter(l => vivi.has(l.a) && vivi.has(l.b)), quanto = corsa.cantieri.includes('locanda') ? 6 : 3;
    foglio('Locanda', el('p', { style: 'margin:0' }, corsa.visita.cena ? 'La cena di stasera è finita. Restano le briciole e due chiacchiere.' : `Chi ceni con chi? Una coppia a visita, +${quanto} punti legame.`), ...(corsa.visita.cena ? [] : [el('div', { className: 'elenco' }, coppie.filter(l => (corsa.legami[R.chiave(l.a, l.b)] || {}).visti !== 3).map(l => btn(`${nomeDi(l.a)} e ${nomeDi(l.b)}`, () => { const k = R.chiave(l.a, l.b), x = corsa.legami[k] = corsa.legami[k] || { punti: 0, visti: 0 }; x.punti += quanto; corsa.visita.cena = true; salvaCorsa(); locanda(); avviso('Una buona cena'); })))]),
      btn('Legami e conversazioni', () => Citta.legami(torna), 'si'), cantiere('locanda', locanda), chiusa());
  }
  function piazza() {
    const vale = c => !c || (c[0] === '!' ? !vars[c.slice(1)] : !!vars[c]);
    foglio('Piazza', el('div', { className: 'elenco' }, (citta.gente || []).map(n => el('button', { type: 'button', className: 'voce', onclick: () => { const d = n.dice.filter(x => vale(x[0])).pop(); chiudi(); if (d) dialogo(`${n.nome}: ${d[1]}`, 'villaggio', () => { torna(); piazza(); }); } }, Sprite.copia(gente(n)), el('span', {}, el('b', {}, n.nome))))), !(citta.gente || []).length && el('p', {}, 'La piazza è vuota.'), chiusa());
  }
  const gente = n => Object.assign({ classe: 'spadaccino', id: n.nome }, n);
  function porta() {
    foglio('Porta della città', el('p', { style: 'margin:0' }, corsa.visita.pattuglia ? 'La pattuglia di oggi è già rientrata.' : 'Una pattuglia fuori dalle mura dà esperienza, legami e 50 rintocchi. Una per visita.'), !corsa.visita.pattuglia && btn('Esci in pattuglia', () => { chiudi(); prepara('~pattuglia'); }), btn('Riparti con la storia', () => { chiudi(); corsa.stato.index++; avanti(); }, 'si'), btn('Resta', chiudi, 'no'));
  }
  // ---------- quadro ----------
  const nuovi = Citta.pronti().length, promo = eroi().some(R.puoPromuovere), apri = { campanile, fucina, erbe, locanda };
  const quadro = el('div', { className: 'quadro' }, disegnaCitta(corsa.cantieri, vars.citta_difesa));
  const posto = (nome, [x, y, w, h], fn, novita) => quadro.append(el('button', { type: 'button', className: 'posto', style: `left:${x / 1.6}%;top:${y / 2.24}%;width:${w / 1.6}%;height:${h / 2.24}%`, 'aria-label': nome + (novita ? ', novità' : ''), onclick: fn }, el('span', { className: 'px' }, nome, novita ? el('i', {}, '!') : '')));
  for (const k in CANTIERI) posto(CANTIERI[k].nome, CANTIERI[k].px, apri[k], (k === 'locanda' && nuovi) || (k === 'campanile' && promo));
  posto('Piazza', [44, 168, 74, 26], piazza); posto('Porta', [54, 197, 52, 27], porta);
  App.mostra(el('section', { id: 'citta', className: 'piena' }, el('div', { className: 'testa' }, btn('Titolo', () => titolo()), el('div', { className: 'ob' }, el('b', {}, citta.nome), el('div', {}, `${soldi()} rintocchi`)), btn('Squadra', () => foglio('Squadra', el('div', { className: 'elenco' }, eroi().map(e => schedaEroe(e))), btn('Chiudi', chiudi, 'si')))), el('div', { className: 'attorno' }, quadro),
    el('div', { className: 'sottocitta' }, el('div', { className: 'tenue' }, nuovi ? `${nuovi === 1 ? 'C’è una conversazione nuova' : `Ci sono ${nuovi} conversazioni nuove`} alla locanda.` : promo ? 'Qualcuno è pronto per una promozione, al campanile.' : 'Tocca un edificio per entrare.'), btn('Riparti', porta, 'si'))));
}
const nomeDi = id => (camp.eroi.find(e => e.id === id) || { nome: id }).nome;
Citta.coppia = k => (camp.legami || []).find(l => R.chiave(l.a, l.b) === k);
Citta.pronti = () => { const vivi = new Set(eroiDisponibili().map(e => e.id)); return (camp.legami || []).filter(l => { const x = corsa.legami[R.chiave(l.a, l.b)]; return x && vivi.has(l.a) && vivi.has(l.b) && R.grado(x.punti) > x.visti && l.testi[x.visti]; }); };
Citta.legami = function (torna) {
  const vivi = new Set(eroiDisponibili().map(e => e.id)), pronti = Citta.pronti();
  const l = (camp.legami || []).filter(x => vivi.has(x.a) && vivi.has(x.b)).sort((a, b) => pronti.includes(b) - pronti.includes(a));
  foglio('Legami', el('p', { className: 'tenue', style: 'margin:0' }, 'Crescono finendo il turno vicini, curandosi e cenando insieme. Entro due caselle, ogni grado dà +5 a colpire e a schivare.'),
    el('div', { className: 'elenco' }, l.map(x => {
      const k = R.chiave(x.a, x.b), s = corsa.legami[k] || { punti: 0, visti: 0 }, si = pronti.includes(x), soglia = R.COSTANTI.legami[s.visti];
      return el('div', { className: 'voce legame' }, Sprite.copia(eroeInCorsa(x.a)), Sprite.copia(eroeInCorsa(x.b), true), el('span', {}, el('b', {}, `${nomeDi(x.a)} e ${nomeDi(x.b)}`), el('div', { className: 'tenue' }, s.visti >= 3 ? 'Legame completo' : `Grado ${s.visti} · ${Math.min(s.punti, soglia)} di ${soglia} punti`)), si ? btn('Parla', () => { chiudi(); dialogo(x.testi[s.visti], 'villaggio', () => { s.visti++; corsa.stato.vars['legame_' + k] = s.visti; salvaCorsa(); torna(); Citta.legami(torna); avviso(`${nomeDi(x.a)} e ${nomeDi(x.b)}: grado ${s.visti}`); }); }, 'si') : '');
    })), !l.length && el('p', {}, 'In questa storia non ci sono legami.'), btn('Chiudi', chiudi, 'no'));
};
