// Aiuti per chi comincia: un biglietto sopra i comandi, uno alla volta, quando la cosa di cui parla è lì davanti.
// Non ferma il gioco. Sparisce con «Capito», o da solo quando il giocatore è passato oltre `volte` volte.
// quando(c): c = { st, fase, sel, bers, p, ... } preparato da battaglia.js. Il primo adatto e non ancora visto vince.
const Aiuti = {
  elenco: [
    { id: 'posti', titolo: 'I posti', testo: 'Davanti chi porta lo scudo, dietro chi tira o cura. Poi tocca «Si combatte».', quando: c => c.schiera },
    { id: 'numeri', titolo: 'Prima di colpire', testo: 'Sotto le barre c’è la vita prima e dopo i colpi. Se non ti conviene, tocca «Indietro».', quando: c => c.fase === 'previsione', volte: 2 },
    { id: 'segno', titolo: 'Il vantaggio', testo: 'Scudo batte lama, lama batte tiro, tiro batte incanto, incanto batte scudo. Chi è in vantaggio colpisce più spesso e più forte.', quando: c => c.fase === 'previsione' && c.p && c.p.a.tri },
    { id: 'parla', titolo: 'Parlare', testo: 'Chi ha un fumetto sulla testa si può convincere. Meglio provarci prima di colpirlo.', quando: c => c.fase === 'azione' && c.amico },
    { id: 'campana', titolo: 'La campana', testo: '«Suona» ferisce tutta la Bruma nel cerchio d’oro, senza che possa rispondere. Poi la campana deve riposare un turno.', quando: c => c.fase === 'azione' && c.suona },
    { id: 'attacca', titolo: 'Attaccare', testo: 'C’è un nemico a tiro. «Attacca» ti mostra prima come andrebbe a finire: puoi ancora cambiare idea.', quando: c => c.fase === 'azione' && c.tiro },
    { id: 'cura', titolo: 'Curare', testo: 'C’è un ferito vicino: il tasto col suo nome dice quanta vita gli torna.', quando: c => c.fase === 'azione' && c.feriti },
    { id: 'pozione', titolo: 'La pozione', testo: 'Bere una pozione occupa il turno, ma chi è ridotto così male rischia di cadere al prossimo colpo.', quando: c => c.fase === 'azione' && c.beve },
    { id: 'copri', titolo: 'Coprire', testo: '«Copri» fa prendere a chi è scelto il prossimo colpo diretto a un compagno accanto. Chi ha lo scudo ne prende due.', quando: c => c.fase === 'azione' && c.copre },
    { id: 'aspetta', titolo: 'Restare qui', testo: 'Da qui non si arriva a nessuno. «Aspetta» chiude il suo turno, «Indietro» lo riporta dov’era.', quando: c => c.fase === 'azione' && !c.tiro && !c.feriti && !c.copre },
    { id: 'muovi', titolo: 'Muoversi', testo: 'Tocca un cerchio chiaro per andarci, oppure subito un nemico nella zona rossa.', quando: c => c.fase === 'scelto' },
    { id: 'alla_campana', titolo: 'Una campana vicina', testo: 'Il capo squadra ci arriva in questo turno: «Alla campana» ce lo porta. Solo lui può suonarla.', quando: c => c.fase === 'scelto' && c.vicina },
    { id: 'riparo', titolo: 'Al riparo', testo: 'Bosco, collina e fortino fanno mancare più colpi a chi ci sta sopra. Entrarci costa più passi.', quando: c => c.fase === 'scelto' && c.riparo },
    { id: 'scegli', titolo: 'Tocca a te', testo: 'Tocca uno dei tuoi, sulla mappa o qui sotto. Ognuno si muove e agisce una volta per turno, nell’ordine che vuoi.', quando: c => c.riposo && c.pronti, volte: 2 },
    { id: 'segnate', titolo: 'Caselle segnate', testo: 'Il capo prepara qualcosa: succederà lì, alla fine di questo turno. Tocca una casella segnata per sapere che cosa.', quando: c => c.riposo && c.segnate },
    { id: 'orme', titolo: 'Orme rosse', testo: 'Da lì arriva qualcuno alla fine del turno. Se metti un compagno sulle orme, dovrà aspettare.', quando: c => c.riposo && c.orme },
    { id: 'clessidra', titolo: 'La clessidra', testo: 'È andata male? La clessidra torna indietro di una mossa, anche dopo il turno dei nemici. Il numero dice quante ne restano.', quando: c => c.riposo && c.male },
    { id: 'traguardo', titolo: 'L’obiettivo', testo: 'Non serve batterli tutti: qui basta che il capo squadra arrivi al traguardo. L’obiettivo è sempre scritto in alto.', quando: c => c.riposo && c.meta === 'raggiungi' },
    { id: 'resisti', titolo: 'L’obiettivo', testo: 'Non serve batterli tutti: qui basta che il capo squadra sia in piedi quando finiscono i turni scritti in alto.', quando: c => c.riposo && c.meta === 'resisti' },
    { id: 'comandante', titolo: 'L’obiettivo', testo: 'Non serve batterli tutti: se cade chi ha la corona, la battaglia è vinta.', quando: c => c.riposo && c.meta === 'capo' },
    { id: 'occhio', titolo: 'Dove colpiscono', testo: 'L’occhio in alto mostra dove i nemici possono colpire. Tocca un nemico per vedere solo le sue caselle.', quando: c => c.riposo && c.st.turno > 1 },
  ],
  visti: null, ora: null,
  leggi() { return this.visti || (this.visti = Mem.leggi('aiuti', {})); },
  segna(id, n) { const v = this.leggi(); v[id] = n; Mem.scrivi('aiuti', v); },
  daVedere(a) { return (this.leggi()[a.id] || 0) < (a.volte || 1); },
  azzera() { this.visti = {}; this.ora = null; Mem.scrivi('aiuti', {}); },
  // Il biglietto giusto per questo momento, o niente. Cambiare momento conta come averlo visto.
  biglietto(c, ridisegna) {
    if (!c) return null; // mentre qualcosa si muove, o qualcuno parla, il momento resta quello di prima
    const a = Opz.aiuti ? this.elenco.find(a => this.daVedere(a) && a.quando(c)) : null, prima = this.ora; this.ora = a ? a.id : null;
    if (prima && prima !== this.ora) { this.segna(prima, (this.leggi()[prima] || 0) + 1); }
    return a ? el('div', { className: 'aiuto', role: 'note' }, el('p', {}, el('b', {}, a.titolo + '. '), a.testo), btn('Capito', () => { this.ora = null; this.segna(a.id, 9); ridisegna(); }, 'stretto')) : null;
  },
  // Tutte le regole insieme, da rileggere quando si vuole.
  regole() {
    const parte = (t, ...ids) => [el('h3', {}, t), ...ids.map(i => { const a = this.elenco.find(a => a.id === i); return el('p', { className: 'regola' }, el('b', {}, a.titolo + '. '), a.testo); })];
    const altro = (t, x) => el('p', { className: 'regola' }, el('b', {}, t + '. '), x);
    foglio('Come si gioca', ...parte('Il turno', 'scegli', 'muovi', 'aspetta', 'clessidra'),
      ...parte('Lo scontro', 'numeri'), el('p', { className: 'regola' }, el('b', {}, 'Il vantaggio. '), ...Object.keys(R.SEGNI).flatMap((s, i) => [i ? ' ' : '', D.bollo(s), ` ${R.SEGNI[s].testo}.`]), ' Vale la classe, non l’arma. Con un compagno scelto, una freccia accanto ai nemici dice con chi conviene.'),
      altro('Due colpi', 'Chi ha almeno 4 di velocità in più colpisce due volte.'), altro('Vicini', 'Accanto a un compagno si colpisce e si schiva meglio. Un cuore segna chi ha un legame: entro due caselle si aiutano di più.'),
      ...parte('In aiuto', 'copri', 'cura', 'parla'), ...parte('La mappa', 'riparo', 'occhio', 'orme', 'segnate'),
      altro('La campana', 'In piedi su una campana, il capo squadra può suonarla un turno sì e uno no, e ferire la Bruma entro 4 caselle.'), altro('La corona', 'Segna i capi. Se cade il tuo capo squadra, la battaglia è persa.'),
      btn('Mostrami di nuovo gli aiuti in battaglia', () => { this.azzera(); Opz.aiuti = true; Mem.scrivi('opzioni', Opz); avviso('Li rivedrai uno alla volta, mentre giochi'); chiudi(); if (App.schermo && App.schermo.ridisegna) App.schermo.ridisegna(); }), btn('Chiudi', chiudi, 'si'));
  },
};
// La difficoltà: tre voci con la loro spiegazione. cambia(quale) dice che cosa farne.
const difficoltaDi = c => R.DIFFICOLTA[(c || {}).difficolta] ? c.difficolta : 'normale';
function scegliDifficolta(ora, cambia) {
  const spiega = el('p', { className: 'tenue', style: 'margin:0;min-height:5.2em' }), voci = el('div', { className: 'tre-livelli', role: 'radiogroup', 'aria-label': 'Difficoltà' });
  const mostra = q => { spiega.textContent = R.DIFFICOLTA[q].testo; voci.replaceChildren(...Object.keys(R.DIFFICOLTA).map(k => el('button', { type: 'button', role: 'radio', 'aria-checked': String(k === q), className: k === q ? 'si' : '', onclick: () => { cambia(k); mostra(k); } }, R.DIFFICOLTA[k].nome))); };
  mostra(ora); return el('div', { className: 'pila' }, voci, spiega);
}
