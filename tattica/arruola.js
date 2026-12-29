// I personaggi fatti nell'editor entrano nella storia come compagni: si arruolano in città e nelle soste.
// Combattono, crescono, portano pegni e si promuovono come tutti. Non hanno dialoghi né legami scritti.
const Assunti = {
  id: k => 'mio_' + k,
  // In una storia può valere solo da un certo capitolo (arruolaDal). Chi è già arruolato resta, e si può sempre congedare.
  aperto() { return !camp.arruolaDal || +(doveSiamo(corsa).match(/\d+/) || [1])[0] >= camp.arruolaDal; },
  mostra() { return Assunti.aperto() || !!(corsa.assunti || []).length; },
  // La Bruma entra in squadra solo quando la storia l'ha già fatta entrare.
  bruma(e) { return e.figura.specie === 'bruma' || (R.CLASSI[e.classe].tag || []).includes('bruma'); },
  brumaConNoi() { return camp.id !== CAMPAGNA.id || eroiDisponibili().some(e => (R.CLASSI[e.classe].tag || []).includes('bruma')); },
  // Arriva con le armi scelte nell'editor, se in città si trovano già: altrimenti con quella di base della sua classe.
  armi(e) {
    const tempra = (corsa.cantieri || []).includes('fucina'), si = a => R.ARMI[a].prezzo ? R.inVendita(a, tempra, c => ricorda(c, corsa.stato.vars)) : e.classe === 'sciame', l = e.armi.filter(si);
    return l.length ? l : [R.armaBase(e.classe)];
  },
  scheda(k) { const e = Figure.eroe(k, 1); e.id = Assunti.id(k); e.scelte = e.armi; e.armi = Assunti.armi(e); return e; },
  prezzo: e => e.armi.reduce((a, x) => a + (R.ARMI[x].prezzo || 40), 0), // le armi, a prezzo pieno: rivenderle non conviene
  // Perché non si può arruolare, oppure niente.
  no(e) { return perNome(e.nome) ? 'Nella storia c’è già qualcuno con questo nome: cambiaglielo nell’editor.' : Assunti.bruma(e) && !Assunti.brumaConNoi() ? 'Una creatura della Bruma qui non la fanno entrare.' : ''; },
  prendi(e) { const { scelte, ...def } = e; (corsa.assunti = corsa.assunti || []).push(def); arrivi(); salvaCorsa(); },
  congeda(id) { corsa.stato.vars[id + '_via'] = 1; trovati(); arrivi(); salvaCorsa(); },
  richiama(id) { delete corsa.stato.vars[id + '_via']; arrivi(); salvaCorsa(); },
};
function Arruola(torna) {
  const vars = corsa.stato.vars, soldi = vars.rintocchi || 0, presi = corsa.assunti || [], aperto = Assunti.aperto(), liberi = !aperto ? [] : Object.keys(Figure.mie()).filter(k => Figure.nuova(k) && !presi.some(e => e.id === Assunti.id(k))).map(Assunti.scheda), qui = () => Arruola(torna);
  const nomi = l => l.map(a => R.ARMI[a].nome).join(', '), via = () => { chiudi(); torna(); };
  const riga = (e, sotto, fn) => el('button', { type: 'button', className: 'voce', disabled: !fn, onclick: fn || null }, arco(e, corsa.sfondo), el('span', {}, el('b', {}, e.nome), el('div', { className: 'tenue' }, sotto)));
  const offerta = e => {
    const no = Assunti.no(e), costo = Assunti.prezzo(e), manca = e.scelte.filter(a => !e.armi.includes(a)), classe = R.CLASSI[e.classe].nome; if (no) return riga(e, no);
    return riga(e, `${classe} · ${nomi(e.armi)} · ${costo} rintocchi`, () => {
      const s = Sprite.copia(e); s.style.cssText = 'width:128px;height:128px;margin:auto';
      foglio(`Arruolare ${e.nome}?`, s, el('p', { style: 'margin:0' }, `${classe}. Porta: ${nomi(e.armi)}. Parte vicino al livello della squadra, e resta con te anche nei prossimi capitoli.`),
        !!manca.length && el('p', { className: 'tenue', style: 'margin:0' }, `Senza ${nomi(manca)}: ${manca.every(a => R.ARMI[a].prezzo) ? 'si trova solo con la fucina ampliata' : 'qui non si trova'}.`),
        Object.assign(btn(`Arruola per ${costo} rintocchi`, () => { vars.rintocchi = soldi - costo; Assunti.prendi(e); Suono.fai('unito', .6); torna(); qui(); }, 'si'), { disabled: soldi < costo }), soldi < costo && el('p', { className: 'tenue', style: 'margin:0' }, `Hai ${soldi} rintocchi.`), btn('Indietro', qui, 'no'));
    });
  };
  const mio = e => {
    const x = corsa.eroi[e.id] || e, fuori = vars[e.id + '_via']; if (corsa.persi.includes(e.id)) return riga(x, 'Ferito: non combatte più');
    return riga(x, `${R.CLASSI[x.classe].nome}, livello ${x.liv} · ${fuori ? 'congedato, tocca per richiamarlo' : 'in squadra, tocca per congedarlo'}`, () => fuori ? (Assunti.richiama(e.id), torna(), qui()) : conferma(`Congedare ${e.nome}?`, 'Lascia la squadra e rimette il suo pegno nella borsa. Lo puoi richiamare in città o in una sosta, senza pagare di nuovo.', 'Congeda', () => { Assunti.congeda(e.id); torna(); qui(); }));
  };
  foglio('Arruola', el('p', { className: 'tenue', style: 'margin:0' }, `Hai ${soldi} rintocchi`),
    liberi.length ? el('div', { className: 'elenco' }, liberi.map(offerta)) : el('p', { style: 'margin:0' }, !aperto ? `Per arruolare altri si aspetta il capitolo ${camp.arruolaDal}.` : presi.length ? 'I tuoi personaggi sono già tutti arruolati.' : 'Qui trovi i personaggi che crei nell’editor. Non ne hai ancora nessuno.'),
    !!presi.length && el('h3', {}, 'Già arruolati'), !!presi.length && el('div', { className: 'elenco' }, presi.map(mio)),
    aperto && btn('Crea un personaggio', () => { salvaCorsa(); chiudi(); EditorFigure(); }), btn('Chiudi', via, 'no'));
}
