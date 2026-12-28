// La città: si apre nelle scene "citta…" e resta finché il giocatore non riparte.
const CANTIERI = {
  fucina: { nome: 'Fucina', costo: 120, testo: 'Sblocca le armi temprate.', px: [2, 128, 58, 50] },
  erbe: { nome: 'Erbe', costo: 90, testo: 'Tre pozioni a testa in ogni battaglia, invece di due.', px: [104, 128, 54, 50] },
  campanile: { nome: 'Campanile', costo: 150, testo: 'Una clessidra in più in ogni battaglia.', px: [52, 16, 48, 90] },
  locanda: { nome: 'Locanda', costo: 90, testo: 'Le cene insieme valgono il doppio per i legami.', px: [104, 50, 54, 56] },
};
// Il quadro è largo 160×224 unità: ogni unità vale tre pixel. In citta.png ci sono due città, prima e dopo i lavori:
// da quella finita si ritaglia solo ciò che il giocatore ha ampliato.
const LAVORI = { campanile: [140, 0, 170, 334], locanda: [310, 0, 170, 334], fucina: [0, 336, 192, 226], erbe: [300, 368, 180, 194] };
function disegnaCitta(fatti, difesa) {
  const c = D.tela(480, 672), g = c.getContext('2d'); g.fillStyle = '#713e57'; g.fillRect(0, 0, 480, 672); if (!(D.citta.complete && D.citta.naturalWidth)) return c;
  g.drawImage(D.citta, 0, 0, 480, 672, 0, 0, 480, 672); for (const k of fatti) if (LAVORI[k]) { const [x, y, w, h] = LAVORI[k]; g.drawImage(D.citta, 480 + x, y, w, h, x, y, w, h); }
  if (difesa) for (const x of [136, 330]) { g.fillStyle = '#1a1024'; g.fillRect(x, 292, 4, 66); g.fillStyle = '#8c2230'; g.fillRect(x + 4, 294, 26, 34); g.fillStyle = '#5a1424'; g.fillRect(x + 4, 324, 26, 4); g.fillStyle = '#ffb35c'; g.fillRect(x + 13, 304, 8, 9); }
  return c;
}

function Citta(idScena) {
  const vars = corsa.stato.vars, citta = camp.citta || { nome: 'Città', gente: [] }, campo = (citta.campi || {})[idScena]; // campo = una sosta all'aperto, senza edifici
  corsa.brano = null; Suono.brano(((camp.musiche || {}).scene || {})[idScena] || (campo ? 'campo' : 'citta'));
  if (!corsa.visita || corsa.visita.scena !== idScena) { corsa.visita = { scena: idScena, pattuglia: false, cena: false, seme: (corsa.seme = (corsa.seme * 31 + 71) | 0) }; salvaCorsa(); }
  { // attorno al fuoco c'è chi sa fasciare: le ferite si sistemano da sole
    const feriti = eroiDisponibili().filter(e => e.fasciato), mani = campo ? eroiDisponibili().filter(e => ['ulmgar', 'wenlow'].includes(e.id)) : [];
    if (feriti.length && mani.length) { const chi = mani[0]; for (const e of feriti) delete eroeInCorsa(e.id).fasciato; salvaCorsa(); const altri = feriti.filter(e => e !== chi).map(e => e.nome); setTimeout(() => avviso(altri.length ? `${chi.nome} rifà le fasciature a ${altri.join(' e ')}` : `${chi.nome} si rifà la fasciatura da sé`), 400); }
  }
  const torna = () => Citta(idScena), soldi = () => vars.rintocchi || 0;
  const paga = n => { if (soldi() < n) { avviso(`Servono ${n} rintocchi`); return false; } vars.rintocchi = soldi() - n; salvaCorsa(); Suono.fai('monete', .6); return true; };
  const eroi = () => eroiDisponibili().map(e => eroeInCorsa(e.id));
  const borsa = () => el('p', { className: 'tenue', style: 'margin:0' }, `Hai ${soldi()} rintocchi`);
  const cantiere = (id, riapri) => { const k = CANTIERI[id]; return campo ? '' : corsa.cantieri.includes(id) ? el('p', { className: 'tenue', style: 'margin:0' }, 'Ampliata: ' + k.testo) : btn(`Amplia per ${k.costo}: ${k.testo}`, () => { if (paga(k.costo)) { corsa.cantieri.push(id); vars['cantiere_' + id] = 1; salvaCorsa(); Suono.fai('fucina', .5); torna(); riapri(); avviso(k.nome + ': lavori finiti'); } }); };
  const testa = nome => el('div', { className: 'testa' }, el('div', { className: 'ob' }, el('span', {}, el('b', { className: 'px' }, nome), el('i', {}, `${soldi()} rintocchi`))), el('div', { className: 'arnesi' }, el('button', { type: 'button', 'aria-label': 'Titolo', onclick: () => titolo() }, Arte.icona('casa'))));
  const chiusa = () => btn('Chiudi', () => { chiudi(); torna(); }, 'no');

  function campanile() {
    const tutti = eroi(), alti = tutti.filter(R.puoPromuovere), indietro = tutti.filter(e => R.puoAllenare(e, tutti));
    foglio(campo ? 'Allenamento' : 'Campanile', borsa(), el('h3', {}, 'Promozioni'), alti.length ? el('div', { className: 'elenco' }, alti.map(e => voceEroe(e, 'Scegli la nuova classe', () => promuovi(e)))) : el('p', { style: 'margin:0' }, `Dal livello ${R.COSTANTI.promozione} un compagno può cambiare classe, una volta sola.`),
      el('h3', {}, campo ? 'Esercizi' : 'Cortile d’armi'), indietro.length ? el('div', { className: 'elenco' }, indietro.map(e => voceEroe(e, 'Allena per 60: sale di un livello', () => { if (paga(60)) { const ev = R.allena(e, corsa.seme = (corsa.seme * 31 + 5) | 0); salvaCorsa(); Suono.fai('livello', .8); campanile(); avviso(`${e.nome} sale al livello ${ev.livello}`); } }))) : el('p', { className: 'tenue', style: 'margin:0' }, 'Nessuno è rimasto indietro.'), cantiere('campanile', campanile), chiusa());
  }
  const voceEroe = (e, sotto, fn) => el('button', { type: 'button', className: 'voce', onclick: fn }, arco(e, corsa.sfondo), el('span', {}, el('b', {}, `${e.nome}, livello ${e.liv}`), el('div', { className: 'tenue' }, `${R.CLASSI[e.classe].nome} · ${sotto}`)));
  function promuovi(e) {
    foglio('Promuovi ' + e.nome, el('p', { style: 'margin:0' }, 'La scelta è definitiva.'), ...R.promozioni(e.classe).map(id => {
      const c = R.CLASSI[id], dopo = Object.assign(R.copia(e), { classe: id }), su = R.STAT.map((k, i) => c.bonus[i] ? `${R.NOMI_STAT[k]} +${c.bonus[i]}` : '').filter(Boolean), passi = c.mov - R.CLASSI[e.classe].mov; if (passi) su.push(`Passi +${passi}`);
      return el('div', { className: 'riquadro' }, el('div', { className: 'scheda' }, Sprite.copia(dopo), el('div', {}, el('h3', {}, c.nome), el('div', {}, el('b', {}, R.TALENTI[c.talento].nome + ': '), R.TALENTI[c.talento].testo))), el('div', { className: 'tenue' }, su.join(', ') + '. Usa: ' + c.armi.map(a => R.TIPI[a].toLowerCase()).join(', ') + '.'),
        btn('Diventa ' + c.nome, () => { R.promuovi(e, id); salvaCorsa(); $('foglio').replaceChildren(); torna(); festa(e); }, 'si'));
    }), btn('Non ora', campanile, 'no'));
  }
  function festa(e) { Suono.fai('livello', .9); const s = Sprite.copia(e); s.style.cssText = 'width:192px;height:192px;margin:auto'; foglio(`${e.nome}: ${R.CLASSI[e.classe].nome}`, s, el('p', { style: 'text-align:center' }, campo ? 'Attorno al fuoco battono tutti le mani. Uno batte i cucchiai.' : 'Gli attrezzi del campanile suonano tutti insieme, per una volta.'), btn('Continua', campanile, 'si')); }

  function fucina() { foglio(campo ? 'Il carro delle armi' : 'Fucina', borsa(), el('p', { style: 'margin:0' }, campo ? 'Chi vuole cambiare arma?' : 'Per chi lavoriamo?'), el('div', { className: 'griglia' }, eroi().map(e => persona(e, { sotto: D.bollo(R.segno(e)), onclick: () => banco(e) }))), campo && btn('Pegni in vendita', mercato), cantiere('fucina', fucina), chiusa()); }
  function banco(e) {
    const usa = R.CLASSI[e.classe].armi, tempra = corsa.cantieri.includes('fucina');
    const riga = a => { const w = R.ARMI[a], p = w.max > w.min ? `${w.min}–${w.max}` : w.max; return `${w.tipo === 'cura' ? 'Cura' : 'Potenza'} ${R.potenza(e, w)}, mira ${w.mira}, peso ${w.peso}, gittata ${p}${w.contro ? `, forte contro ${w.contro === 'pesante' ? 'i corazzati' : 'le bestie'}` : ''}${w.con ? ', ' + vicinoA(w) : ''}`; };
    const voce = (a, testo, fn, no) => el('div', { style: 'display:flex;gap:8px;align-items:center' }, el('div', { style: 'flex:1' }, el('b', {}, R.ARMI[a].nome), el('div', { className: 'tenue' }, riga(a))), Object.assign(btn(testo, fn), { disabled: !!no }));
    foglio(e.nome, borsa(), el('h3', {}, `Porta con sé (${e.armi.length} su ${R.COSTANTI.maxArmi})`), ...e.armi.map((a, i) => voce(a, R.ARMI[a].prezzo ? `Vendi ${R.ARMI[a].prezzo / 2 | 0}` : 'Sua', () => { vars.rintocchi = soldi() + (R.ARMI[a].prezzo / 2 | 0); Suono.fai('monete', .6); e.armi.splice(i, 1); e.arma = 0; salvaCorsa(); banco(e); }, e.armi.length < 2 || !R.ARMI[a].prezzo)),
      ...(corsa.daParte || []).filter(a => R.ARMI[a].di === e.id).map(a => voce(a, 'Prendi', () => { corsa.daParte.splice(corsa.daParte.indexOf(a), 1); e.armi.push(a); salvaCorsa(); Suono.fai('fucina', .4); banco(e); }, e.armi.length >= R.COSTANTI.maxArmi)),
      e.armi.length >= R.COSTANTI.maxArmi && (corsa.daParte || []).some(a => R.ARMI[a].di === e.id) && el('p', { className: 'tenue', style: 'margin:0' }, 'Per prenderla vendi prima una delle altre.'),
      el('h3', {}, 'In vendita'), ...Object.keys(R.ARMI).filter(a => usa.includes(R.ARMI[a].tipo) && R.ARMI[a].prezzo && !e.armi.includes(a) && (tempra || !R.ARMI[a].fucina)).map(a => voce(a, String(R.ARMI[a].prezzo), () => { if (paga(R.ARMI[a].prezzo)) { e.armi.push(a); salvaCorsa(); Suono.fai('fucina', .4); banco(e); } }, e.armi.length >= R.COSTANTI.maxArmi)), btn('Indietro', fucina, 'no'));
  }
  // Il banco delle cose piccole: ogni pegno è uno solo, e una volta venduto non torna.
  function mercato() {
    const l = ((camp.citta || {}).mercato || []).map((x, i) => Object.assign({ k: 'mercato:' + i }, x)).filter(x => ricorda(x.se, vars) && !(corsa.avuti || {})[x.k]);
    foglio(campo ? 'Il sacco dell’ambulante' : 'Mercato', borsa(), el('p', { style: 'margin:0' }, l.length ? 'Un banco di cose piccole. Di ognuna ce n’è una sola.' : 'Il banco è vuoto: hai già preso tutto quello che valeva la pena.'),
      ...l.map(x => el('div', { className: 'vendita' }, segnoPegno(x.pegno), btn(String(x.prezzo), () => { if (paga(x.prezzo)) { ricevi(x.pegno, x.k); salvaCorsa(); mercato(); avviso(R.PEGNI[x.pegno].nome + ': nella borsa'); } }))), btn('Chi porta che cosa', () => pegni(torna)), chiusa());
  }
  function erbe() { foglio('Erboristeria', borsa(), el('p', { style: 'margin:0' }, `Prima di ogni battaglia ciascuno riceve ${corsa.cantieri.includes('erbe') ? 3 : 2} pozioni.`), ...eroi().filter(e => e.fasciato).map(e => voceEroe(e, 'Bende nuove per 20: torna in forze', () => { if (paga(20)) { delete e.fasciato; salvaCorsa(); erbe(); avviso(`${e.nome} è di nuovo in forze`); } })), cantiere('erbe', erbe), chiusa()); }
  // Due parole a tavola: ogni coppia ha le sue, e non le ripete finché ce ne sono di nuove.
  function cena(l) {
    const sentite = corsa.cene = corsa.cene || [], c = (camp.cene || []).map((x, i) => [x, i]).filter(([x, i]) => R.chiave(x.a, x.b) === R.chiave(l.a, l.b) && ricorda(x.se, vars) && !sentite.includes(i))[0];
    if (!c) return null; sentite.push(c[1]); return c[0];
  }
  function locanda() {
    const vivi = new Set(eroi().map(e => e.id)), coppie = (camp.legami || []).filter(l => vivi.has(l.a) && vivi.has(l.b)), quanto = corsa.cantieri.includes('locanda') ? 6 : 3;
    foglio(campo ? 'Attorno al fuoco' : 'Locanda', el('p', { style: 'margin:0' }, corsa.visita.cena ? 'La cena di stasera è finita. Restano le briciole e due chiacchiere.' : `Chi ceni con chi? Una coppia a visita, +${quanto} punti legame.`), ...(corsa.visita.cena ? [] : [el('div', { className: 'elenco' }, coppie.filter(l => (corsa.legami[R.chiave(l.a, l.b)] || {}).visti !== 3).map(l => btn(`${nomeDi(l.a)} e ${nomeDi(l.b)}`, () => { const k = R.chiave(l.a, l.b), x = corsa.legami[k] = corsa.legami[k] || { punti: 0, visti: 0 }; x.punti += quanto; corsa.visita.cena = true; const d = cena(l), poi = () => { locanda(); avviso(`${nomeDi(l.a)} e ${nomeDi(l.b)}: una buona cena`); }; salvaCorsa(); if (!d) return poi(); chiudi(); dialogo(d.testo, campo ? campo.sfondo || 'bosco' : 'villaggio', () => { torna(); poi(); }); })))]),
      btn('Legami e conversazioni', () => Citta.legami(torna), 'si'), cantiere('locanda', locanda), chiusa());
  }
  function piazza() {
    const voci = l => el('div', { className: 'griglia' }, l.map(x => persona(x.e, { nota: x.n.scena ? '!' : nuovo(x) ? '•' : '', spento: !nuovo(x), onclick: () => { chiudi(); parla(x, () => { torna(); piazza(); }); } })));
    const tutti = [...presenti(citta.gente), ...presenti(citta.compagni)], vuole = tutti.filter(x => x.n.scena), altri = l => presenti(l).filter(x => !x.n.scena), g = altri(citta.gente), c = altri(citta.compagni);
    foglio('Piazza', ...[['Vuole parlarti', vuole], ['Gente del posto', g], ['I tuoi compagni', c]].filter(([, l]) => l.length).flatMap(([t, l]) => [el('h3', {}, t), voci(l)]),
      tutti.length ? tutti.some(x => nuovo(x) && !x.n.scena) && el('p', { className: 'tenue' }, 'Il puntino rosso segna chi ha qualcosa di nuovo da dire.') : el('p', {}, 'La piazza è vuota.'), Assunti.mostra() && btn('Arruola un tuo personaggio', () => Arruola(torna)), chiusa());
  }
  const gente = n => Object.assign({ classe: 'spadaccino', id: n.nome }, n);
  // Chi c'è adesso ("se"), che cosa dice (vince l'ultima frase valida) e se l'abbiamo già sentita.
  const presenti = l => (l || []).filter(n => ricorda(n.se, vars)).map(n => ({ n, e: n.id ? eroi().find(e => e.id === n.id) : gente(n) })).filter(x => x.e);
  const frase = n => (n.dice || []).filter(x => ricorda(x[0], vars)).pop();
  const nuovo = ({ n, e }) => !!n.scena || !!frase(n) && (corsa.sentiti || {})[e.nome] !== frase(n)[1].slice(0, 60);
  // "scena" è un incontro scritto nella storia: finisce con «-> citta_torna» e riporta qui.
  function parla({ n, e }, poi) {
    if (n.scena) { corsa.ritorno = idScena; corsa.palco = null; corsa.stato.scene = n.scena; corsa.stato.index = 0; return avanti(); }
    const d = frase(n); if (!d) return poi(); (corsa.sentiti = corsa.sentiti || {})[e.nome] = d[1].slice(0, 60); salvaCorsa();
    dialogo(d[1].split('\n').map((r, i) => i || /^[^:]{1,20}: /.test(r) ? r : `${e.nome}: ${r}`).join('\n'), campo ? campo.sfondo || 'bosco' : 'villaggio', poi);
  }
  function porta() {
    foglio(campo ? 'Il sentiero' : 'Alla porta della città', el('p', { style: 'margin:0' }, corsa.visita.pattuglia ? 'La pattuglia di oggi è già rientrata.' : 'Una pattuglia nei dintorni dà esperienza, legami e 50 rintocchi. Una per visita.'), !corsa.visita.pattuglia && btn('Esci in pattuglia', () => { chiudi(); prepara('~pattuglia'); }), btn('Riparti con la storia', () => { chiudi(); corsa.stato.index++; avanti(); }, 'si'), btn('Resta', chiudi, 'no'));
  }
  // ---------- quadro ----------
  const novita = si => si ? el('i', { className: 'segnala' }, '!') : '';
  const nuovi = Citta.pronti().length, promo = eroi().some(R.puoPromuovere);
  if (campo) {
    const qui = presenti(campo.gente);
    const falo = D.tela(48, 40), g = falo.getContext('2d'); falo.className = 'falo'; falo.setAttribute('aria-hidden', 'true');
    const TF = { r: '#c4432b', o: '#ff7a50', g: '#ffd76a', b: '#fff6dc', w: '#7a4a28', W: '#4a2d28', s: '#939bab', S: '#5a5866' };
    '.......r........|.......rr.......|......rrr..r....|...r..rorr.r....|...rr.roorrr....|...rrroooorr....|..rroooogoorr...|..rrooggggoor...|..roogggggoorr..|..roogbbggoor...|...rogbbbgorr...|.W.wrogbbgorw.W.|.wwwwwwwwwwwwww.|SsWWwwwwwwwwWWsS|.SsSsSsSsSsSsS..'.split('|').forEach((r, y) => [...r].forEach((k, x) => { if (TF[k]) { g.fillStyle = TF[k]; g.fillRect(x * 3, y * 2.6 | 0, 3, 3); } }));
    return App.mostra(el('section', { id: 'citta', className: 'piena accampamento' }, testa(campo.nome),
      el('div', { className: 'radura' + (qui.length > 6 ? ' folla' : '') }, D.sfondo(campo.sfondo || 'bosco'), el('div', { className: 'cerchio' }, falo, ...qui.map(x => el('button', { type: 'button', className: 'seduto', 'aria-label': 'Parla con ' + x.e.nome, onclick: () => parla(x, torna) }, Sprite.copia(x.e), el('span', { className: 'px' }, x.e.nome, x.n.scena ? el('i', {}, '!') : nuovo(x) ? el('i', { className: 'punto' }) : ''))))),
      el('div', { className: 'sottocampo' }, ...[['cuore', 'Cena', locanda, nuovi], ['stella', 'Allena', campanile, promo], ['spada', 'Armi', fucina], ['squadra', 'Squadra', () => squadra(torna, true), pegnoLibero()]].map(([i, t, f, n]) => el('button', { type: 'button', onclick: f }, Arte.icona(i), t, novita(n))), btn('Riparti', porta, 'si'))));
  }
  const apri = { campanile, fucina, erbe, locanda };
  const quadro = el('div', { className: 'quadro' }, disegnaCitta(corsa.cantieri, vars.citta_difesa));
  const posto = (nome, [x, y, w, h], fn, novita) => quadro.append(el('button', { type: 'button', className: 'posto', style: `left:${x / 1.6}%;top:${y / 2.24}%;width:${w / 1.6}%;height:${h / 2.24}%`, 'aria-label': nome + (novita ? ', novità' : ''), onclick: fn }, el('span', { className: 'px' }, nome, novita ? el('i', {}, '!') : '')));
  for (const k in CANTIERI) posto(CANTIERI[k].nome, CANTIERI[k].px, apri[k], (k === 'locanda' && nuovi) || (k === 'campanile' && promo));
  posto('Mercato', [112, 186, 44, 32], mercato);
  // in piazza si vede chi c'è: prima chi ha qualcosa da dire
  const inPiazza = [...presenti(citta.gente), ...presenti(citta.compagni)], folla = el('span', { className: 'gente', 'aria-hidden': 'true' }, inPiazza.slice().sort((a, b) => !!b.n.scena - !!a.n.scena || nuovo(b) - nuovo(a)).slice(0, 3).map(x => Sprite.copia(x.e)));
  posto('Piazza', [30, 176, 88, 42], piazza, inPiazza.some(x => x.n.scena)); quadro.lastChild.prepend(folla);
  App.mostra(el('section', { id: 'citta', className: 'piena' }, testa(citta.nome), el('div', { className: 'attorno' }, quadro),
    el('div', { className: 'sottocitta' }, el('div', { className: 'tenue' }, nuovi ? `${nuovi === 1 ? 'C’è una conversazione nuova' : `Ci sono ${nuovi} conversazioni nuove`} alla locanda.` : promo ? 'Qualcuno è pronto per una promozione, al campanile.' : inPiazza.some(nuovo) ? 'In piazza c’è chi ha qualcosa di nuovo da dire.' : 'Tocca un edificio per entrare.'), btn([Arte.icona('squadra'), 'Squadra', novita(pegnoLibero())], () => squadra(torna, true)), btn('Riparti', porta, 'si'))));
}
const nomeDi = id => (rosa().find(e => e.id === id) || { nome: id }).nome;
Citta.coppia = k => (camp.legami || []).find(l => R.chiave(l.a, l.b) === k);
// Un legame può dipendere dalla storia: "se" apre la conversazione, "varianti" ne cambia il testo.
Citta.testo = (l, i) => { const v = (l.varianti || []).filter(x => ricorda(x.se, corsa.stato.vars) && x.testi[i]).pop(); return v ? v.testi[i] : l.testi[i]; };
Citta.aperto = l => ricorda(l.se, corsa.stato.vars);
Citta.pronti = () => { const vivi = new Set(eroiDisponibili().map(e => e.id)); return (camp.legami || []).filter(l => { const x = corsa.legami[R.chiave(l.a, l.b)]; return x && vivi.has(l.a) && vivi.has(l.b) && Citta.aperto(l) && R.grado(x.punti) > x.visti && l.testi[x.visti]; }); };
Citta.legami = function (torna) {
  const vivi = new Set(eroiDisponibili().map(e => e.id)), pronti = Citta.pronti();
  const l = (camp.legami || []).filter(x => vivi.has(x.a) && vivi.has(x.b)).sort((a, b) => pronti.includes(b) - pronti.includes(a));
  foglio('Legami', el('p', { className: 'tenue', style: 'margin:0' }, 'Crescono finendo il turno vicini, curandosi e cenando insieme. Entro due caselle, ogni grado dà +5 a colpire e a schivare. Al terzo grado la coppia riceve un oggetto tutto suo.'),
    el('div', { className: 'elenco' }, l.map(x => {
      const k = R.chiave(x.a, x.b), s = corsa.legami[k] || { punti: 0, visti: 0 }, si = pronti.includes(x), soglia = R.COSTANTI.legami[s.visti];
      return el('div', { className: 'voce legame' }, arco(eroeInCorsa(x.a), 'villaggio'), arco(eroeInCorsa(x.b), 'villaggio'), el('span', {}, el('b', {}, `${nomeDi(x.a)} e ${nomeDi(x.b)}`), el('div', { className: 'tenue' }, s.visti >= 3 ? 'Legame completo' : `Grado ${s.visti} · ${Math.min(s.punti, soglia)} di ${soglia}`), x.dono && el('div', { className: 'tenue dono' }, Arte.icona(R.ARMI[x.dono] ? R.ARMI[x.dono].tipo : x.dono), s.visti >= 3 ? (R.ARMI[x.dono] || R.PEGNI[x.dono]).nome : R.ARMI[x.dono] ? 'Al terzo: un’arma' : 'Al terzo: un pegno')), si ? btn('Parla', () => { chiudi(); dialogo(Citta.testo(x, s.visti), 'villaggio', () => { s.visti++; corsa.stato.vars['legame_' + k] = s.visti; salvaCorsa(); torna(); Citta.legami(torna); avviso(`${nomeDi(x.a)} e ${nomeDi(x.b)}: grado ${s.visti}`); if (s.visti === 3) { premia(); salvaCorsa(); if (daVedere.length) cartaPegno(daVedere.splice(0), `Un ricordo di ${nomeDi(x.a)} e ${nomeDi(x.b)}.`); } }); }, 'si') : '');
    })), !l.length && el('p', {}, 'In questa storia non ci sono legami.'), btn('Chiudi', chiudi, 'no'));
};
