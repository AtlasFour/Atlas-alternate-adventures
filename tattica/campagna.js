// Campagna d'esempio, originale: mondo, personaggi e mappe nati per questo gioco.
// Una scena della storia con lo stesso nome di una mappa comincia con quella battaglia.
(function (root, dati) {
  if (typeof module === 'object' && module.exports) module.exports = dati; else root.CAMPAGNA = dati;
})(typeof self !== 'undefined' ? self : this, {
  id: 'nona-campana', titolo: 'La nona campana',
  descrizione: 'Otto campane tengono lontana la Bruma. La nona non ha mai suonato. Una sera ne manca una, ed era il turno di Dalia.',
  prosegue: 'ultima_scelta', // la storia continuerà: ai finali la partita resta salvata e si può tornare a questa scena
  traslochi: { verita: 'porte_torre', tre_colpi: 'porte_torre', suona: 'porte_torre', bruma: 'porte_torre', fine_alba: 'porte_torre', fine_veglia: 'porte_torre', fine_silenzio: 'porte_torre', fine_cannoni: 'porte_torre' }, // scene tolte: chi era lì riparte da qui
  dallInizio: ['tea', 'orso'], // nelle partite cominciate prima del capitolo 1 nuovo erano già in squadra
  eroi: [
    { id: 'dalia', nome: 'Dalia', classe: 'campanara', liv: 1, capo: true, armi: ['stocco'], sprite: '@dalia', stat: { pv: 24, for: 6, mag: 2, abi: 8, vel: 9, fort: 8, dif: 5, res: 3 } },
    { id: 'bruno', nome: 'Bruno', classe: 'corazziere', liv: 2, armi: ['lancia', 'giavellotto'], sprite: '@bruno', stat: { pv: 28, for: 7, mag: 0, abi: 6, vel: 4, fort: 4, dif: 8, res: 1 } },
    { id: 'tea', nome: 'Tea', classe: 'arciere', liv: 1, armi: ['arco'], sprite: '@tea', cond: 'tea_con_noi', stat: { pv: 22, for: 6, mag: 1, abi: 8, vel: 7, fort: 5, dif: 4, res: 2 } },
    { id: 'orso', nome: 'Orso', classe: 'curatrice', liv: 1, armi: ['rintocco', 'brace'], sprite: '@orso', cond: 'orso_con_noi', stat: { pv: 21, for: 1, mag: 6, abi: 5, vel: 6, fort: 7, dif: 3, res: 7 } },
    { id: 'zeno', nome: 'Zeno', classe: 'predone', liv: 3, armi: ['scure', 'accetta'], sprite: '@zeno', cond: 'zeno_con_noi', stat: { pv: 29, for: 9, mag: 0, abi: 6, vel: 7, fort: 3, dif: 5, res: 1 } },
    { id: 'selce', nome: 'Selce', classe: 'fuochista', liv: 3, armi: ['brace', 'fulmine'], sprite: '@selce', cond: 'selce_con_noi', stat: { pv: 23, for: 1, mag: 9, abi: 8, vel: 7, fort: 4, dif: 3, res: 7 } },
    { id: 'nespolo', nome: 'Nespolo', classe: 'lanciere', liv: 4, armi: ['lancia', 'giavellotto'], sprite: '@nespolo', cond: 'nespolo_con_noi', stat: { pv: 31, for: 7, mag: 0, abi: 7, vel: 7, fort: 9, dif: 6, res: 2 } },
    { id: 'agata', nome: 'Agata', classe: 'curatrice', liv: 4, armi: ['rintocco', 'fulmine'], sprite: '@agata', cond: 'agata_con_noi', stat: { pv: 27, for: 2, mag: 8, abi: 7, vel: 7, fort: 7, dif: 4, res: 7 } },
    { id: 'gerbo', nome: 'Gerbo', classe: 'predone', liv: 5, armi: ['scure', 'accetta'], sprite: '@gerbo', cond: 'gerbo_con_noi', stat: { pv: 34, for: 10, mag: 0, abi: 6, vel: 6, fort: 5, dif: 6, res: 1 } },
    { id: 'lino', nome: 'Lino', classe: 'spadaccino', liv: 5, armi: ['vetro'], sprite: '@lino', cond: 'lino_con_noi', stat: { pv: 27, for: 7, mag: 2, abi: 10, vel: 11, fort: 5, dif: 4, res: 4 } },
    { id: 'amalia', nome: 'Amalia', classe: 'alfiere', liv: 8, armi: ['lancia', 'giavellotto', 'lama'], sprite: '@amalia', cond: 'amalia_con_noi', stat: { pv: 38, for: 11, mag: 1, abi: 10, vel: 9, fort: 5, dif: 10, res: 4 } },
    { id: 'tanti', nome: 'Tanti', classe: 'sciame', liv: 8, armi: ['sussurro', 'chiarore'], sprite: '@tanti', cond: 'tanti_con_noi', stat: { pv: 27, for: 1, mag: 11, abi: 10, vel: 12, fort: 9, dif: 3, res: 11 } },
    { id: 'rovo', nome: 'Rovo', classe: 'spettro', liv: 10, armi: ['fulmine', 'lama'], sprite: '@rovo', cond: 'rovo_con_noi', stat: { pv: 36, for: 10, mag: 12, abi: 9, vel: 9, fort: 1, dif: 7, res: 8 } },
  ],
  mappe: {
    campi: {
      nome: 'I campi della festa', luce: 'tramonto', premio: 40, partenze: [[3, 7], [4, 7]], obiettivo: { tipo: 'tutti' },
      righe: ['t.....tt', '..:.....', 't.:..h..', '..::....', 'c..:..t.', '...C...c', '.w.:....', '...::.t.', 't...:...', 'tt..:..t'],
      nemici: [
        { classe: 'lupo', debole: true, liv: 1, x: 5, y: 3 }, { classe: 'lupo', debole: true, liv: 1, x: 1, y: 3 }, { classe: 'lupo', debole: true, liv: 1, x: 3, y: 1 },
        { classe: 'lupo', debole: true, liv: 1, x: 7, y: 3, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Dalia: Lupi. Tre, proprio sulla strada di casa.
Bruno: Lupi veri scapperebbero dalla musica. Questi sono di Bruma.
Dalia: Allora basta una campana. Quella dei mietitori è lì, a due passi da noi.
Bruno: È piccola. Li manderà via?
Dalia: No, ma li ferisce tutti insieme. Io ci salgo e suono, tu tienimi lontano quelli che restano.` },
        { quando: 'suona', testo: `Bruno: Ha funzionato! Si sono fatti più piccoli.
Dalia: Adesso il bronzo trema. Devo lasciarlo riposare un turno, prima di suonare ancora.
Bruno: E intanto?
Dalia: Intanto si fa alla tua maniera.` },
        { quando: 'turno', turno: 2, testo: `Bruno: Lo scudo ferma la lama, e le zanne valgono come lame. Mandali da me.
Dalia: E io?
Bruno: Tu stammi accanto. In due si colpisce meglio e si schiva di più.` },
        { quando: 'rinforzi', turno: 4, testo: `Dalia: Un altro! Viene dal lato del pozzo.
Bruno: Finché manca una campana ne arriveranno sempre.
Dalia: Allora sbrighiamoci con questi, e corriamo a vedere perché manca.` },
        { quando: 'vittoria', testo: `Bruno: Era l'ultimo. La strada è libera.
Dalia: Allora corri. Voglio vedere il campanile.` },
      ],
    },
    ponte: {
      nome: 'Il ponte di Altacorda', premio: 100, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMt..:.t', 'Mt...:..', 't..h.:.t', '....::..', '..t.:..t', '~~~==~~~', '~~~==~~~', 't...:..t', '..t.:...', '....:.h.', 't...::..', 'tt...:.t'],
      nemici: [
        { classe: 'predone', liv: 1, x: 4, y: 7, ia: 'attacca' }, { classe: 'fuochista', liv: 1, x: 2, y: 4, ia: 'attacca' },
        { classe: 'spadaccino', liv: 1, x: 5, y: 3, ia: 'attacca' }, { classe: 'arciere', liv: 1, x: 3, y: 2, ia: 'guardia' },
        { classe: 'predone', nome: 'Gerbo il Gabelliere', sprite: '@gerbo', liv: 2, x: 5, y: 1, capo: true, ia: 'fermo' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Gerbo: Alt! Il ponte è chiuso per ordine del Reggente.
Dalia: Di qui è passato un carro con la mia campana. Per lui era aperto?
Gerbo: Lui aveva il permesso. Voi ce l'avete?
Bruno: Ti sta facendo perdere tempo, Dalia. Più parliamo, più il carro si allontana.
Dalia: Allora smettiamo di parlare.
Bruno: Attenti ai segni: lo scudo ferma la lama, la lama spezza l'incanto, l'incanto trapassa lo scudo.
Orso: E chi sbaglia venga da me, che lo ricucio.` },
        { quando: 'turno', turno: 2, testo: `Tea: Gerbo non viene avanti. Resta in fondo, a guardare la strada.
Dalia: Controlla quanto si è allontanato il carro. È pagato per farci arrivare tardi.` },
        { quando: 'scontro', chi: 'Gerbo', con: 'dalia', testo: `Gerbo: Una campanara? Mi fanno chiudere un ponte per una campanara?
Dalia: Suono quella campana da nove anni. Ti ho svegliato io ogni volta che dormivi a messa.
Gerbo: Eri tu! Allora adesso è una questione personale.` },
        { quando: 'scontro', chi: 'Gerbo', con: 'bruno', testo: `Gerbo: Bruno? Tu portavi la nostra divisa!
Bruno: L'ho restituita.
Gerbo: Nessuno la restituisce. Che cosa ti hanno fatto?
Bruno: A me, niente.` },
        { quando: 'scontro', chi: 'Gerbo', testo: `Gerbo: Aggredire un funzionario: trenta rintocchi di multa!` },
        { quando: 'ferito', chi: 'Gerbo', testo: `Gerbo: Sessanta! Con l'aggravante sono sessanta!` },
        { quando: 'cade', chi: 'Gerbo', testo: `Gerbo: Basta, basta! Il ponte è aperto. Niente multa.` },
        { quando: 'vittoria', testo: `Dalia: Il carro non si vede più. Quanto vantaggio ha?
Tea: Un'ora. Ma Gerbo sa dove va.` },
      ],
    },
    tagliata: {
      nome: 'Il bosco tagliato', premio: 80, partenze: [[5, 10], [4, 10], [5, 9], [4, 9]], obiettivo: { tipo: 'raggiungi', x: 6, y: 0 },
      righe: ['ttMMh.:t', 't..k.:.k', '.h..::.k', 'k..::..k', 'w.k:..h.', 'ww.:.k..', '.w.::..k', 'k.k.:..k', 'k...:.h.', '.kh.::.k', 'tk.k.:.t', 'ttk..:tt'],
      nemici: [
        { classe: 'predone', nome: 'Boscaiolo', liv: 1, x: 3, y: 6 }, { classe: 'predone', nome: 'Boscaiolo', liv: 1, x: 6, y: 5, ia: 'guardia' }, { classe: 'arciere', liv: 1, x: 2, y: 3, ia: 'guardia' },
        { classe: 'fuochista', liv: 1, x: 4, y: 4, ia: 'guardia' }, { classe: 'predone', nome: 'Capomastro Vanni', sprite: '@vanni', liv: 1, x: 5, y: 1, capo: true, ia: 'guardia' },
        { classe: 'spadaccino', liv: 1, x: 7, y: 7, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Vanni: Fermi lì! Qui si lavora. Non passa nessuno finché non abbiamo finito.
Tea: Finito che cosa? Avete già tagliato tutto!
Vanni: Non tutto. Me ne mancano quaranta, e mi pagano ad albero.
Dalia: Non siamo qui per gli alberi. Quel carro, lassù, è fermo. Fammi arrivare al carro e ce ne andiamo.
Vanni: Il carro è del Reggente. Se lo tocchi, non pagano me.
Bruno: Dalia, non serve batterli tutti. Basta che tu arrivi in cima.` },
        { quando: 'turno', turno: 2, testo: `Tea: Una settimana fa, qui, non si vedeva il cielo.
Orso: Una settimana fa c'era anche l'ombra. State bassi: adesso ci vedono da lontano.` },
        { quando: 'rinforzi', turno: 4, testo: `Bruno: Un soldato, da est. Che cosa ci fa un soldato in mezzo ai boscaioli?
Dalia: La guardia a qualcosa. Al carro, scommetto.` },
        { quando: 'scontro', chi: 'Boscaiolo', con: 'tea', testo: `Boscaiolo: Io taglio e basta, signorina! Mi pagano ad albero!
Tea: E quando finiscono gli alberi, chi ti paga?
Boscaiolo: Me lo chiede sempre anche mia moglie.` },
        { quando: 'scontro', chi: 'Vanni', con: 'dalia', testo: `Vanni: Tu sei la campanara. Dovresti ringraziarmi: la Bruma si nasconde nel bosco, e io le tolgo il bosco!
Dalia: Te l'ha detto il Reggente?
Vanni: C'è scritto sul contratto. In grande.` },
        { quando: 'scontro', chi: 'Vanni', testo: `Vanni: Quaranta alberi! Mi mancavano solo quaranta alberi!` },
        { quando: 'cade', chi: 'Vanni', testo: `Vanni: Va bene, va bene. Guardate pure nel carro. Tanto non è quello che cercate.` },
        { quando: 'vittoria', testo: `Dalia: Ci sono! Aiutatemi a togliere il telo.` },
      ],
    },
    cappella: {
      nome: 'La cappella vuota', luce: 'interno', premio: 80, partenze: [[3, 9], [4, 9], [3, 10], [4, 10]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_#__#_#', '#______#', '###__###', 't..::..t', '.t.::.h.', 't..::..t'],
      nemici: [
        { classe: 'lanciere', liv: 2, x: 3, y: 6, ia: 'guardia' }, { classe: 'spadaccino', liv: 3, x: 5, y: 6, ia: 'guardia' }, { classe: 'arciere', liv: 2, x: 1, y: 4, ia: 'guardia' },
        { classe: 'fuochista', liv: 3, x: 6, y: 4, ia: 'guardia' }, { classe: 'corazziere', nome: 'Sergente Mora', sprite: '@mora', liv: 3, x: 4, y: 2, capo: true, ia: 'fermo' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Mora: Spostate l'altare. È un batacchio di ferro, lungo un braccio: non può essersi sciolto.
Dalia: Lasciate stare quell'altare!
Mora: È un ordine del Reggente, ragazza. Torna a casa.
Dalia: Il Reggente ha già la mia campana. Qui dentro che cosa vuole ancora?
Mora: Ragazzi, accompagnatela fuori.
Bruno: Quella è Mora. Se cade lei, gli altri si fermano.` },
        { quando: 'turno', turno: 2, testo: `Tea: Bruno, tu la conosci, quella.
Bruno: Eravamo di guardia insieme, alla torre. Obbedisce sempre.
Tea: Lo dici come se fosse un difetto.
Bruno: Lo è.` },
        { quando: 'scontro', chi: 'Mora', con: 'bruno', testo: `Mora: Bruno. Sei sparito una notte, senza una parola.
Bruno: Se avessi detto una parola, non mi avreste lasciato andare.
Mora: E a lei l'hai detto, perché te ne sei andato?
Bruno: Pensa a combattere.` },
        { quando: 'scontro', chi: 'Mora', con: 'dalia', testo: `Mora: Hai la faccia di un'altra. Una che saliva quassù di notte.
Dalia: Chi? Come si chiamava?
Mora: Lascia stare. Non avrei dovuto dirlo.` },
        { quando: 'scontro', chi: 'Mora', testo: `Mora: Ho una buca da finire e una cena che si raffredda. Facciamo in fretta.` },
        { quando: 'ferito', chi: 'Mora', testo: `Mora: Non male. Ma il batacchio lo troveremo lo stesso, qui o altrove.` },
        { quando: 'cade', chi: 'Mora', testo: `Mora: Fermi tutti! Basta così. Non vale la pena morire per una buca vuota.` },
      ],
    },
    primanotte: {
      nome: 'La prima notte di Bruma', luce: 'notte', premio: 80, partenze: [[3, 7], [4, 7], [2, 7], [5, 7]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tw....wt', '..t..t..', 'w......w', '.h....t.', '...::...', 't.F::F.t', '...CC...', '.t.::...', 'w......h', '...::..w', 't.w..t..', 'tt....tt'],
      nemici: [
        { classe: 'lupo', liv: 4, x: 1, y: 2 }, { classe: 'lupo', liv: 4, x: 6, y: 2 }, { classe: 'spettro', arma: 'lama', liv: 3, x: 3, y: 1 }, { classe: 'lupo', liv: 3, x: 7, y: 9 },
        { classe: 'spettro', arma: 'brace', liv: 3, x: 4, y: 0, turno: 3 }, { classe: 'lupo', liv: 4, x: 0, y: 9, turno: 3 },
        { classe: 'lupo', liv: 4, x: 7, y: 4, turno: 4 }, { classe: 'spettro', arma: 'lancia', liv: 4, x: 3, y: 11, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Tea: Arrivano da tutte le parti. Fino al sentiero non si passa.
Dalia: Allora restiamo qui. Quanto manca all'alba?
Orso: Poco. Sei turni di guardia, se li contiamo stretti.
Bruno: Spalle ai campanelli, e nessuno resti solo. Dalia, puoi suonarli?
Dalia: Uno sì e uno no, come nei campi. Finché suono, le porte sono chiuse.` },
        { quando: 'suona', testo: `Dalia: Indietro! Tornate sui monti!
Tea: Funziona! Quelli davanti si sono piegati.
Bruno: Addosso, allora, prima che si riprendano.` },
        { quando: 'turno', turno: 2, testo: `Tea: Quanti sono? Ne cade uno e ne spuntano due.
Orso: Non contarli. Conta noi: finché siamo in quattro, va bene.
Dalia: Se passano di qui, sotto c'è Altacorda. Non devono passare.` },
        { quando: 'rinforzi', turno: 3, testo: `Bruno: Anche alle spalle! Stringete il cerchio!` },
        { quando: 'rinforzi', turno: 4, testo: `Tea: Ne arrivano ancora! Ma non dormono mai?
Orso: La Bruma non dorme. È per questo che le campane suonano ogni sera.` },
        { quando: 'turno', turno: 6, testo: `Dalia: Guardate dietro il monte, c'è una riga chiara! Ancora un giro e ci siamo!` },
        { quando: 'vittoria', testo: `Bruno: È l'alba. Se ne vanno.
Orso: Ci siamo tutti? Fatevi vedere, uno alla volta.` },
      ],
    },
    crinale: {
      nome: 'La torretta sul crinale', premio: 60, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMM..MMM', 'Mh.::.hM', 'M..F:..M', '.t.::.t.', 'h...::.h', 'Mt..::..', 'MM.::..t', 'M..::.hM', '.t..::..', 'h...::.t', 't..::..h', 'tt.::.tt'],
      nemici: [
        { classe: 'lanciere', nome: 'Caporale Nespolo', sprite: '@nespolo', liv: 4, x: 4, y: 2, capo: true, ia: 'guardia' }, { classe: 'arciere', liv: 2, x: 3, y: 2, ia: 'guardia' },
        { classe: 'lanciere', liv: 2, x: 2, y: 4 }, { classe: 'spadaccino', liv: 2, x: 5, y: 4 }, { classe: 'fuochista', liv: 2, x: 3, y: 4, ia: 'guardia' },
        { classe: 'lanciere', debole: true, liv: 2, x: 7, y: 5, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Nespolo: Alt! Di qui non si passa, il sentiero è in riparazione!
Tea: È un sentiero. Che cosa c'è da riparare?
Nespolo: I sassi. Ne mancano alcuni.
Bruno: Dalia, sulla torretta c'è uno specchio. Se lo girano verso il sole, dal carro lo vedono.
Dalia: Allora non diamogli il tempo di girarlo.` },
        { quando: 'rinforzi', turno: 3, testo: `Bruno: Un altro, da destra. Era andato a prendere l'acqua, ha ancora il secchio.` },
        { quando: 'scontro', chi: 'Nespolo', con: 'dalia', testo: `Nespolo: Tu sei la campanara. Ti facevo più alta.
Dalia: Me lo dicono tutti. È colpa del campanile.` },
        { quando: 'scontro', chi: 'Nespolo', con: 'bruno', testo: `Nespolo: Quello scudo è dei nostri! Dove l'hai preso?
Bruno: Dove danno anche il tuo. Ma io l'ho riportato fuori.` },
        { quando: 'scontro', chi: 'Nespolo', testo: `Nespolo: Tre anni su questo cucuzzolo, e succede tutto oggi!` },
        { quando: 'ferito', chi: 'Nespolo', testo: `Nespolo: Qualcuno giri quello specchio! No, dall'altra parte!` },
        { quando: 'cade', chi: 'Nespolo', testo: `Nespolo: Va bene, va bene. Il sentiero è riparato.` },
        { quando: 'vittoria', testo: `Tea: Lo specchio è ancora girato verso il muro.
Dalia: Allora il carro non sa che arriviamo.` },
      ],
    },
    granaio: {
      nome: 'Il granaio in fiamme', luce: 'notte', premio: 120, partenze: [[3, 11], [4, 11], [2, 12], [5, 12], [3, 12]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tt.:..tt', 't..:...t', '...:.c..', 'c..:....', '...:..c.', '.c.::...', '....:.t.', 't..F:F..', '.t..:..t', '..c.:.c.', '....:...', '.t..:..t', 't...:..t'],
      nemici: [
        { classe: 'lupo', liv: 3, x: 1, y: 3 }, { classe: 'lupo', liv: 3, x: 6, y: 3 }, { classe: 'spettro', arma: 'lancia', liv: 3, x: 3, y: 2 },
        { eroe: 'zeno', x: 4, y: 6, ia: 'guardia' },
        { classe: 'lupo', liv: 3, x: 2, y: 0, turno: 3 }, { classe: 'spettro', arma: 'lama', liv: 3, x: 4, y: 0, turno: 3 },
        { classe: 'lupo', liv: 3, x: 7, y: 6, turno: 4 }, { classe: 'spettro', arma: 'lama', liv: 3, x: 0, y: 6, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Tea: Quanti sono? Con questo fumo non riesco a contarli.
Bruno: Troppi per cacciarli. Ma all'alba se ne vanno da soli: basta tenere duro.
Zeno: Fuori dal mio granaio! Tutti! Quelli con quattro zampe e quelli con due!
Dalia: Calma! Siamo qui per aiutarvi!
Zeno: Lo diceva anche chi ci ha preso la campana!` },
        { quando: 'scontro', chi: 'zeno', con: 'dalia', testo: `Zeno: Venite sempre dopo. A cose bruciate, venite.
Dalia: Hai ragione. Abbassa quella scure e aiutami a non farle bruciare.` },
        { quando: 'scontro', chi: 'zeno', testo: `Zeno: Un'altra divisa, un altro bugiardo.` },
        { quando: 'parla', chi: 'zeno', testo: `Dalia: Guarda dove punto la spada. Guarda da che parte sto.
Zeno: Dalla parte del mio granaio.
Dalia: Ci stai anche tu?
Zeno: Ci sono nato. Spostati, ne arriva un altro.` },
        { quando: 'turno', turno: 2, testo: `Tea: Là in fondo c'è gente alle finestre. Ci guardano.
Bruno: Bene. Vuol dire che sono ancora in casa.` },
        { quando: 'rinforzi', turno: 3, testo: `Orso: Ne arrivano ancora. La Bruma ha fame, stanotte.
Bruno: Spalla contro spalla. Chi resta da solo diventa la cena.` },
        { quando: 'turno', turno: 4, testo: `Tea: Strano. Quel lupo è passato davanti a una porta aperta, e ha tirato dritto.
Bruno: Meglio così. Non farglielo notare.` },
        { quando: 'rinforzi', turno: 5, testo: `Tea: Un altro spettro, a ovest. Ha una spada. Perché un morto ha bisogno di una spada?
Orso: Per l'abitudine.` },
        { quando: 'turno', turno: 6, testo: `Dalia: Il cielo si schiarisce. Ancora un poco!` },
        { quando: 'vittoria', testo: `Dalia: Il sole. Guardatelo. Non è mai stato così in ritardo.
Orso: È puntualissimo. Eravamo noi ad avere fretta.` },
      ],
    },
    carro: {
      nome: 'Il carro di bronzo', premio: 150, partenze: [[1, 11], [2, 11], [1, 12], [2, 12], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 6, y: 0 },
      righe: ['MMMMh.:.', 'MMht..:.', 'Mt...::t', 't.ww.:..', '.www.:.h', '.ww..:.t', 't...::..', '..t.:..M', '.h..:.MM', '...::.tM', 't.::...t', '..:...ht', '.::..ttt'],
      nemici: [
        { classe: 'spadaccino', liv: 3, x: 4, y: 8 }, { classe: 'arciere', liv: 3, x: 2, y: 7, ia: 'guardia' }, { classe: 'lanciere', liv: 3, x: 5, y: 6 },
        { eroe: 'selce', x: 3, y: 5, ia: 'guardia' },
        { classe: 'corazziere', nome: 'Capocarro', liv: 4, x: 6, y: 1, ia: 'guardia', capo: true }, { classe: 'fuochista', liv: 3, x: 5, y: 1, ia: 'guardia' },
        { classe: 'spadaccino', liv: 3, x: 7, y: 5, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Capocarro: Chiudete il passo! Se quella campana non arriva alla torre, finiamo noi nello stampo!
Bruno: Il carro è in cima. Basta che Dalia ci metta sopra le mani.
Tea: E Selce è in mezzo. Vi prego, piano con lei.
Dalia: Le parlo io. Voi tenetemi libera la strada.` },
        { quando: 'scontro', chi: 'selce', con: 'tea', testo: `Tea: Selce! Ti ricordi di me?
Selce: Mi ricordo che dicevi di non giocare con il fuoco.
Tea: E avevo ragione!` },
        { quando: 'scontro', chi: 'selce', con: 'dalia', testo: `Selce: Non venire più vicino. Non lo tengo sempre, quando ho paura.
Dalia: Allora siamo in due. Fammi arrivare lo stesso.` },
        { quando: 'scontro', chi: 'selce', testo: `Selce: Mi dispiace. Davvero. Spostatevi, per favore.` },
        { quando: 'parla', chi: 'selce', testo: `Dalia: Selce. Tea dice che non sei lì perché ti piace.
Selce: Tea parla troppo.
Dalia: Tea ha detto anche che fai un pane buonissimo.
Selce: Questo è vero. Va bene. Da che parte brucio?` },
        { quando: 'rinforzi', turno: 4, testo: `Tea: Uno a est, tra le rocce! Corre!
Bruno: Lascialo correre. Arriverà stanco.` },
        { quando: 'scontro', chi: 'Capocarro', testo: `Capocarro: Sapete quanto pesa? Quattordici quintali! L'ho spinta io, fin quassù!` },
        { quando: 'cade', chi: 'Capocarro', testo: `Capocarro: Prendetevela. Ma la discesa la fate voi.` },
        { quando: 'vittoria', testo: `Dalia: Presa! Bruno, tieni fermi i buoi. Voglio vederla.
Bruno: La riconosci anche sotto il telo?
Dalia: Ha un otto inciso sul bordo. L'ho lucidato per nove anni.` },
      ],
    },
    segheria: {
      nome: 'La segheria', premio: 100, partenze: [[3, 8], [4, 8], [2, 7], [5, 7], [3, 9]], obiettivo: { tipo: 'tutti' },
      righe: ['tttttttt', 'tt.tt.tt', 't..t..tt', '..k..k.t', 'k.....k.', '.k.::..k', 'c..::.k.', '...::..c', '.k.::.k.', 'c..::...', '~~~==~~~', '...::...'],
      nemici: [
        { classe: 'lupo', liv: 5, x: 2, y: 2, se: 'taglio' }, { classe: 'lupo', liv: 5, x: 5, y: 2, se: 'taglio' }, { classe: 'spettro', arma: 'brace', liv: 5, x: 3, y: 1, se: 'taglio' }, { classe: 'spettro', arma: 'lama', liv: 5, x: 1, y: 3, se: 'taglio' },
        { classe: 'lupo', liv: 5, x: 7, y: 4, turno: 3, se: 'taglio' }, { classe: 'lupo', liv: 5, x: 0, y: 3, turno: 3, se: 'taglio' }, { classe: 'spettro', arma: 'lancia', liv: 5, x: 4, y: 1, turno: 4, se: 'taglio' },
        { classe: 'predone', nome: 'Capomastro Vanni', sprite: '@vanni', liv: 5, x: 4, y: 3, capo: true, ia: 'guardia', se: 'difesa_bosco' }, { classe: 'predone', nome: 'Boscaiolo', liv: 4, x: 2, y: 4, se: 'difesa_bosco' }, { classe: 'predone', nome: 'Boscaiolo', liv: 4, x: 5, y: 4, se: 'difesa_bosco' },
        { classe: 'arciere', nome: 'Boscaiolo', liv: 4, x: 1, y: 2, se: 'difesa_bosco' }, { classe: 'spadaccino', liv: 5, x: 6, y: 3, se: 'difesa_bosco' }, { classe: 'fuochista', liv: 5, x: 3, y: 4, ia: 'guardia', se: 'difesa_bosco' },
        { classe: 'fuochista', nome: 'Ispettore Bilancia', sprite: '@bilancia', liv: 5, x: 4, y: 3, capo: true, ia: 'guardia', se: 'domanda' }, { classe: 'lanciere', liv: 5, x: 3, y: 4, se: 'domanda' }, { classe: 'spadaccino', liv: 5, x: 5, y: 4, se: 'domanda' },
        { classe: 'corazziere', liv: 4, x: 2, y: 3, se: 'domanda' }, { classe: 'arciere', liv: 5, x: 6, y: 3, se: 'domanda' }, { classe: 'spadaccino', liv: 5, x: 4, y: 11, turno: 3, se: 'domanda' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'taglio', testo: `Bruno: Nebbia in pieno giorno? Non l'ho mai vista.
Orso: Prima aveva gli alberi sopra la testa.
Dalia: Allora Vanni aveva ragione: erano tutti lì dentro. Tenete la linea, dietro di noi ci sono gli operai!` },
        { quando: 'inizio', se: 'difesa_bosco', testo: `Vanni: Non ce l'ho con te, campanara. Ma ho sei uomini e una paga sola.
Dalia: Nemmeno io ce l'ho con te. Posa quella scure.
Vanni: Posa tu la spada.
Orso: Sono in piedi da ieri. Non fategli più male del necessario.` },
        { quando: 'inizio', se: 'domanda', testo: `Bilancia: La campanara ostacola un lavoro pubblico. Scrivetelo a verbale, e poi prendetela.
Dalia: Da quanto tempo lo sapevate?
Bilancia: Non sono autorizzato a rispondere.
Bruno: Vuol dire: da un pezzo.` },
        { quando: 'rinforzi', turno: 3, se: 'taglio', testo: `Tea: Escono dal mio faggio! Ho dormito lassù per otto anni, e non mi hanno mai toccata.
Bruno: Non ti avranno vista.
Tea: Per otto anni?` },
        { quando: 'turno', turno: 2, se: 'domanda', testo: `Tea: Gli uomini di Vanni non si muovono. Che cosa fanno?
Dalia: Stanno leggendo il contratto.` },
        { quando: 'rinforzi', turno: 3, se: 'domanda', testo: `Bruno: Un altro alle spalle, dal ponte!` },
        { quando: 'scontro', chi: 'Vanni', con: 'tea', testo: `Tea: In quel bosco ci vivo da otto anni!
Vanni: E io ci mangio da venti.` },
        { quando: 'scontro', chi: 'Vanni', con: 'dalia', testo: `Vanni: Due dei miei non sono tornati. Tu che cosa avresti fatto?
Dalia: Avrei portato via gli altri.
Vanni: Dove? Dimmi dove, e ci vado.` },
        { quando: 'scontro', chi: 'Boscaiolo', testo: `Boscaiolo: Stasera voglio dormire. Lasciami fare il mio lavoro!` },
        { quando: 'scontro', chi: 'Bilancia', con: 'dalia', testo: `Bilancia: Aggressione a un ispettore. Con due esse.
Dalia: Scriva anche il mio nome. Ha una elle sola.` },
        { quando: 'scontro', chi: 'Bilancia', testo: `Bilancia: Ogni colpo è una riga in più. Ho molta carta.` },
        { quando: 'cade', chi: 'Vanni', testo: `Vanni: Basta, ragazzi. Posate le scuri. Per quello che ci danno, non ne vale la pena.` },
        { quando: 'cade', chi: 'Bilancia', testo: `Bilancia: Il registro! Non bagnate il registro!` },
        { quando: 'vittoria', se: 'taglio', testo: `Bruno: Era l'ultimo. Il bosco è vuoto.
Tea: Sì. Adesso è vuoto davvero.` },
        { quando: 'vittoria', se: '!taglio', testo: `Tea: Sono ancora in piedi. Tutti quanti.
Orso: Noi o gli alberi?
Tea: Gli alberi. Ma sono contenta anche per noi.` },
      ],
    },
    ceneri: {
      nome: 'I campi bruciati', luce: 'tramonto', premio: 100, partenze: [[2, 11], [3, 11], [1, 11], [4, 11], [2, 10]], obiettivo: { tipo: 'raggiungi', x: 5, y: 0 },
      righe: ['tt.h.:.t', 'h..bb:bh', '.bbbb:bb', 'bkbb::bb', 'bbbb:bkb', 'cbkb:bbb', 'bbb::Cbb', 'bkb:bbbk', 'bbb:bbbb', 'tb::bkbb', '..:bbb.t', '..::..tt'],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 6, x: 2, y: 6 }, { classe: 'lupo', nome: 'Lupo di cenere', liv: 6, x: 6, y: 7 }, { classe: 'spettro', arma: 'brace', liv: 6, x: 3, y: 4, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 6, x: 5, y: 3 }, { classe: 'spettro', arma: 'lama', liv: 6, x: 5, y: 1, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 6, x: 0, y: 4, se: 'bosco_tagliato' }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 6, x: 0, y: 8, turno: 2, se: 'bosco_tagliato' },
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 6, x: 7, y: 9, turno: 3 }, { classe: 'spettro', arma: 'lancia', liv: 6, x: 1, y: 3, turno: 4 }, { classe: 'lupo', nome: 'Lupo di cenere', liv: 6, x: 7, y: 5, turno: 5, se: 'luce_spenta' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Bruno: Escono dalla cenere! Da sotto!
Dalia: Casa è di là, oltre la collina. Non dobbiamo batterli tutti: dobbiamo passare.
Orso: Questi non sono come quelli di ieri. Hanno più rabbia.
Tea: Allora siamo in tanti, stasera.` },
        { quando: 'suona', testo: `Bruno: Appena hai suonato, si sono girati tutti!
Dalia: Verso di me?
Bruno: Verso la campana. Scendi da lì, prima che ti arrivino addosso!` },
        { quando: 'rinforzi', turno: 2, se: 'bosco_tagliato', testo: `Tea: Quelli a sinistra vengono dal bosco.
Dalia: Come fai a dirlo?
Tea: Hanno le foglie addosso. Di faggio.` },
        { quando: 'turno', turno: 3, testo: `Tea: Laggiù c'è una casa con la luce accesa. Le passano davanti e non si fermano.
Bruno: E allora dove vanno?
Tea: Vengono da noi.` },
        { quando: 'turno', turno: 4, se: 'luce_con_noi', testo: `Dalia: Scotta!
Bruno: Che cosa?
Dalia: Niente. La tasca. Avanti, non fermatevi!` },
        { quando: 'turno', turno: 4, se: 'luce_spenta', testo: `Tea: Dalia, perché vengono tutti da te?
Dalia: Non lo so!
Orso: È quella macchia che hai sulla mano. Coprila, presto!` },
        { quando: 'vittoria', testo: `Dalia: Qui l'erba è ancora verde. Da questa parte non ci seguono!` },
      ],
    },
    lanterne: {
      nome: 'Il ponte delle lanterne', luce: 'notte', premio: 120, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['tt.::.tt', 't..::..t', '..F::F..', '.t.::.t.', '...::...', '~~~==~~~', '~~~==~~~', '...::...', '.h.::.t.', 't..::..h', '...::...', 't..::..t'],
      nemici: [
        { classe: 'alfiere', nome: 'Capitana Amalia', arma: 'lancia', sprite: '@amalia', liv: 7, x: 3, y: 2, capo: true, ia: 'fermo' },
        { classe: 'lanciere', liv: 6, x: 3, y: 5 }, { classe: 'spadaccino', liv: 6, x: 4, y: 5 }, { classe: 'arciere', liv: 6, x: 2, y: 4, ia: 'guardia' }, { classe: 'fuochista', liv: 6, x: 5, y: 4, ia: 'guardia' },
        { classe: 'predone', nome: 'Gerbo il Gabelliere', sprite: '@gerbo', liv: 6, x: 5, y: 3, ia: 'guardia', se: 'gerbo_nemico' }, { classe: 'corazziere', liv: 6, x: 4, y: 3, ia: 'guardia', se: 'gerbo_nemico' },
        { classe: 'spadaccino', liv: 6, x: 0, y: 8, turno: 4, se: 'gerbo_a_casa' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Amalia: La campanara la voglio illesa. Gli altri, giù dal ponte.
Bruno: La conosco di fama. Non ha mai perso un uomo.
Tea: E quanti ne ha di fronte, di solito?
Dalia: Se cade lei, gli altri si fermano. Al centro, e stiamo uniti.` },
        { quando: 'turno', turno: 3, testo: `Tea: Sul fiume sale la nebbia.
Bruno: Allora facciamo presto. Tra poco non ci sarà posto per litigare.` },
        { quando: 'rinforzi', turno: 4, testo: `Bruno: Ecco uno di quelli del mulino. Non mi sembra contento della passeggiata.` },
        { quando: 'scontro', chi: 'Amalia', con: 'dalia', testo: `Amalia: Ti batti bene. Perché sprecarlo contro di noi?
Dalia: Perché siete voi, quelli fermi sul mio ponte.` },
        { quando: 'scontro', chi: 'Amalia', con: 'bruno', testo: `Amalia: Bruno, della guardia alla forgia. Ti credevo morto. Avevo fatto accendere una candela.
Bruno: Allora sei stata più gentile tu di tutta la torre.` },
        { quando: 'scontro', chi: 'Amalia', con: 'selce', testo: `Amalia: Fuochista, sei fuori posto.
Selce: È la prima volta che mi sento al posto giusto.` },
        { quando: 'scontro', chi: 'Gerbo', testo: `Gerbo: La multa, con gli interessi, fa duecentoquaranta!` },
        { quando: 'cade', chi: 'Gerbo', testo: `Gerbo: Me ne torno a casa. Stavolta davvero.` },
        { quando: 'ferito', chi: 'Amalia', testo: `Amalia: Non è niente. Guardate avanti, non me.` },
        { quando: 'cade', chi: 'Amalia', testo: `Amalia: Basta! Giù le armi, tutti. Non perdo nessuno per un invito.` },
      ],
    },
    casse: {
      nome: 'Il carro dei lampioni', premio: 80, partenze: [[2, 10], [3, 10], [2, 11], [3, 11], [1, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['tt.::.tt', 't..::..t', '.h.::x..', '..:::xx.', '..::..x.', 't.::..t.', '..::....', '.k.::.h.', '..:::..t', 't.::..tt', '..::....', '..::..t.'],
      nemici: [
        { classe: 'lupo', liv: 9, x: 4, y: 2 }, { classe: 'lupo', liv: 9, x: 7, y: 3 }, { classe: 'lupo', liv: 9, x: 5, y: 4 }, { classe: 'spettro', arma: 'lancia', liv: 9, x: 2, y: 2 }, { classe: 'spettro', arma: 'brace', liv: 9, x: 6, y: 5, ia: 'guardia' },
        { classe: 'lupo', liv: 9, x: 0, y: 6, turno: 3 }, { classe: 'lupo', liv: 9, x: 7, y: 6, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Tea: Gli uomini del carro sono tutti per terra, dietro le ruote. Vivi.
Bruno: E i lupi?
Tea: Non li guardano nemmeno. Stanno graffiando le casse.
Dalia: Allora prendiamoli alle spalle, finché hanno da fare.` },
        { quando: 'turno', turno: 2, testo: `Orso: State lontani dalle casse!
Dalia: Perché? Che cosa c'è dentro?
Orso: Vetro. Ci si taglia.` },
        { quando: 'turno', turno: 2, se: 'lino_con_noi', testo: `Lino: Non rompete le casse! Vi prego, non rompetele!
Dalia: Sono solo lampioni, Lino.
Lino: Certo. Sono solo lampioni.` },
        { quando: 'rinforzi', turno: 3, testo: `Bruno: Altri due, uno per lato! Da dove sbucano, in pieno giorno?
Tea: Dal bosco. Corrono dritti qui, come se li avesse chiamati qualcuno.` },
        { quando: 'turno', turno: 4, testo: `Tea: Una cassa si è aperta. È uscita una luce, l'avete vista?
Bruno: Ho visto un lupo che voltava le spalle a me per guardarla.` },
        { quando: 'scontro', chi: 'nespolo', testo: `Nespolo: Buono! Buono! Cuccia! Non funziona, vero?` },
        { quando: 'vittoria', testo: `Dalia: Aiutate quegli uomini ad alzarsi. Poi voglio vedere una di quelle casse.` },
      ],
    },
    assedio: {
      nome: 'Notte ad Altacorda', luce: 'notte', premio: 140, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 9]], obiettivo: { tipo: 'resisti', turni: 5 },
      righe: ['##.::.##', 't..::..t', '.c.::.c.', '...::...', 'c..::..c', '..t::t..', '...FF...', '.c.::.c.', '...CC...', 'c..::..c', '...::...', '.c.::.c.'],
      nemici: [
        { classe: 'lanciere', liv: 8, x: 3, y: 2 }, { classe: 'predone', liv: 9, x: 4, y: 2 }, { classe: 'arciere', liv: 8, x: 2, y: 1 }, { classe: 'fuochista', liv: 8, x: 5, y: 1, ia: 'guardia' },
        { eroe: 'selce', liv: 8, x: 5, y: 3, ia: 'guardia', se: 'villaggio_salvo' }, { eroe: 'zeno', liv: 8, x: 2, y: 3, ia: 'guardia', se: 'campana_presa' },
        { classe: 'spadaccino', liv: 9, x: 3, y: 0, turno: 3 }, { classe: 'corazziere', liv: 8, x: 4, y: 0, turno: 3 }, { classe: 'predone', liv: 9, x: 0, y: 5, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Bruno: Chiudete le case. Chi non combatte porti acqua.
Orso: E chi ha paura?
Bruno: Porti acqua più in fretta.
Dalia: Cinque turni di guardia, e poi è mattina. Ne ho fatti di più lunghi, su un campanile, con la febbre.` },
        { quando: 'turno', turno: 2, se: 'villaggio_salvo', testo: `Tea: Vedo Selce, laggiù. Ha la torcia spenta. Fa finta di non riuscire ad accenderla.
Dalia: Buon segno. Vado a chiederle se vuole una mano.` },
        { quando: 'turno', turno: 2, se: 'campana_presa', testo: `Zeno: Altacorda! Dov'eravate, quando bruciava Granaio?
Dalia: Ce l'ha con me. E ha ragione. Fatemi passare.` },
        { quando: 'scontro', chi: 'selce', con: 'tea', testo: `Selce: Tea? Vattene. Se mi vedono parlare con te, danno a me la colpa di tutto.
Tea: Lo facevano anche a scuola. Sei ancora viva.` },
        { quando: 'scontro', chi: 'selce', con: 'dalia', testo: `Selce: Mi hanno detto che era un magazzino vuoto. Ci sono le luci accese!
Dalia: È casa mia. Spegni quella torcia.` },
        { quando: 'scontro', chi: 'zeno', con: 'dalia', testo: `Zeno: Avevate una scelta sola da fare. Una!
Dalia: Lo so. La rifaccio ogni notte.` },
        { quando: 'parla', chi: 'selce', testo: `Dalia: Dentro quelle case ci sono dei bambini.
Selce: Lo so. È un'ora che sbaglio mira.
Dalia: Vieni a sbagliare mira dalla nostra parte.` },
        { quando: 'parla', chi: 'zeno', testo: `Dalia: Non ti chiedo di perdonarmi. Ti chiedo di non farlo a loro.
Zeno: Non sono venuto per le case. Sono venuto per te.
Dalia: Sono qui.
Zeno: Lo vedo. Accidenti. Speravo che scappassi.` },
        { quando: 'rinforzi', turno: 3, testo: `Tea: Altri dalla porta nord! Uno è un corazziere!
Orso: L'incanto trapassa lo scudo. Fatemi posto, per una volta.` },
        { quando: 'turno', turno: 4, testo: `Bruno: C'è qualcosa che non torna. Fanno tanto rumore e avanzano poco.
Tea: Magari hanno paura.
Bruno: O magari vogliono che guardiamo da questa parte.` },
        { quando: 'turno', turno: 5, testo: `Bruno: Tenete ancora! Si guardano alle spalle. Chi si guarda alle spalle sta già tornando a casa.` },
        { quando: 'vittoria', testo: `Dalia: Se ne vanno. Orso, dimmi che se ne vanno.
Orso: Se ne vanno. Uno ha anche chiuso il cancello.` },
      ],
    },
    fogne: {
      nome: 'Sotto il campanile', luce: 'interno', premio: 90, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#_FF___#', '#______#', '#_~~_#_#', '#_~~___#', '#____~~#', '##_#_~~#', '#______#', '#_~~_#_#', '#_~~___#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Mora', sprite: '@mora', liv: 10, x: 3, y: 1, capo: true, ia: 'guardia' }, { classe: 'predone', nome: 'Zappatore', liv: 9, x: 2, y: 2 }, { classe: 'predone', nome: 'Zappatore', liv: 9, x: 5, y: 2 },
        { classe: 'arciere', liv: 9, x: 6, y: 1, ia: 'guardia' }, { classe: 'fuochista', liv: 9, x: 4, y: 4 }, { classe: 'spadaccino', liv: 9, x: 6, y: 7 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Zappatore: Sergente, qui sotto non c'è nessun batacchio. C'è un bambino.
Mora: Un bambino? Dategli una coperta e non parlategli. Meno vi vede in faccia, meglio è per lui.
Dalia: Mora! Lascialo andare!
Mora: Di nuovo tu. Volevo soltanto scavare un'altra buca in pace.` },
        { quando: 'turno', turno: 2, testo: `Bruno: Tutto quel baccano, stanotte alle mura, era per farvi entrare di qui.
Mora: Lo dicevi sempre anche tu: si bussa davanti e si entra da dietro.` },
        { quando: 'turno', turno: 3, testo: `Tea: Vedo Pìo, in fondo, seduto contro il muro. Non piange. Sta parlando con qualcuno.
Dalia: Con chi?
Tea: Con il muro, direi.` },
        { quando: 'scontro', chi: 'Mora', con: 'dalia', testo: `Mora: È una vita che scavo per colpa di tua madre.
Dalia: Allora smetta.
Mora: Magari. Ma tu dimmi dove l'ha messo, e smetto stasera.` },
        { quando: 'scontro', chi: 'Mora', con: 'bruno', testo: `Mora: Potevi restare, Bruno. Oggi saresti tu il sergente, e io a casa.
Bruno: E chi scaverebbe?
Mora: Tu, appunto.` },
        { quando: 'scontro', chi: 'Mora', con: 'nespolo', testo: `Mora: Nespolo? Nel rapporto c'è scritto che sei morto da eroe.
Nespolo: Davvero? L'ha scritto qualcuno di gentile.` },
        { quando: 'scontro', chi: 'Zappatore', testo: `Zappatore: Io so usare la pala! Questa è un'ascia! Non è la stessa cosa!` },
        { quando: 'ferito', chi: 'Mora', testo: `Mora: Tenete la posizione. E voi due smettete di scavare, che non serve più.` },
        { quando: 'cade', chi: 'Mora', testo: `Mora: Va bene, fermi. Il bambino è là in fondo, sano. Non sono venuta per lui.` },
      ],
    },
    rovi: {
      nome: 'I Rovi in città', luce: 'bruma', premio: 100, partenze: [[3, 9], [4, 9], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['##.::.##', 'c..::..c', '...::...', '.c.::.c.', '..t::t..', '...::...', '...FF...', '.c.::.c.', '...::...', '...::...', 'c..::..c', '.c.::.c.'],
      nemici: [
        { classe: 'spettro', nome: 'Rovo', arma: 'fulmine', sprite: '@rovo', liv: 13, x: 3, y: 1, capo: true, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 11, x: 2, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 11, x: 5, y: 3 },
        { classe: 'lupo', liv: 11, x: 1, y: 5 }, { classe: 'lupo', liv: 11, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 11, x: 4, y: 2, ia: 'guardia' },
        { classe: 'lupo', liv: 11, x: 3, y: 11, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 11, x: 7, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Rovo: Chiudono le porte. Senti? Le chiudono sempre.
Bruno: Ha parlato. La Bruma ha parlato.
Dalia: Chi siete? Che cosa volete da noi?
Rovo: Contatevi, stanotte. Noi, quando toccava a noi, non abbiamo fatto in tempo.` },
        { quando: 'turno', turno: 2, testo: `Tea: Questi entrano nelle case! Buttano giù le porte!
Amalia: Adesso capisci perché non dormo?` },
        { quando: 'turno', turno: 3, testo: `Bruno: Il Conta è fuori! L'ho visto passare con la lanterna e il registro!
Dalia: Digli di rientrare!
Bruno: Gliel'ho detto. Ha risposto che gliene manca uno.` },
        { quando: 'rinforzi', turno: 3, testo: `Tea: Alle spalle! Escono dalla botola del campanile!
Dalia: Quella che abbiamo aperto noi, stamattina.` },
        { quando: 'scontro', chi: 'Rovo', con: 'amalia', testo: `Amalia: Sei anni fa, una casa accanto al mulino. Hai bussato. Ti ricordi?
Rovo: Bussiamo a tante case. Era di qualcuno anche il mulino?` },
        { quando: 'scontro', chi: 'Rovo', con: 'dalia', testo: `Rovo: Hai l'odore del bronzo sulle mani.
Dalia: Sono una campanara. E questa è casa mia.
Rovo: Lo dicono tutti. In piedi sul tetto della nostra.` },
        { quando: 'scontro', chi: 'Rovo', testo: `Rovo: Picchia pure. Siamo più di quanti ne sai contare.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Aprite. Aprite. Aprite.` },
        { quando: 'ferito', chi: 'Rovo', testo: `Rovo: Brucia. Ma non come le campane.` },
        { quando: 'cade', chi: 'Rovo', testo: `Rovo: Torneremo. Non sappiamo dove altro andare.` },
      ],
    },
    processo: {
      nome: 'Il processo in piazza', premio: 100, partenze: [[3, 5], [4, 5], [2, 6], [5, 6], [3, 7]], obiettivo: { tipo: 'tutti' },
      righe: ['cc.::.cc', 'c..::..c', '..t::t..', '...::...', '..:::::.', '..:FF:..', '..::::..', '...::...', '.t....t.', 'c..::..c', 'c..::..c', 'cc.::.cc'],
      nemici: [
        { classe: 'fuochista', nome: 'Ispettore Bilancia', sprite: '@bilancia', liv: 12, x: 3, y: 1, capo: true, ia: 'guardia', se: 'luce_difesa' }, { classe: 'lanciere', liv: 11, x: 3, y: 2, se: 'luce_difesa' }, { classe: 'spadaccino', liv: 11, x: 5, y: 1, se: 'luce_difesa' },
        { classe: 'corazziere', liv: 10, x: 2, y: 1, se: 'luce_difesa' }, { classe: 'arciere', liv: 11, x: 6, y: 3, se: 'luce_difesa' }, { classe: 'lanciere', liv: 11, x: 3, y: 11, turno: 2, se: 'luce_difesa' }, { classe: 'spadaccino', liv: 11, x: 4, y: 11, turno: 3, se: 'luce_difesa' },
        { classe: 'lupo', liv: 11, x: 3, y: 1, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 5, y: 1, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 0, y: 4, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 7, y: 5, se: 'luce_lasciata' }, { classe: 'spettro', arma: 'lancia', liv: 11, x: 4, y: 0, se: 'luce_lasciata' },
        { classe: 'lupo', liv: 11, x: 3, y: 11, turno: 2, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 4, y: 11, turno: 3, se: 'luce_lasciata' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'luce_difesa', testo: `Bilancia: Quella luce è proprietà della torre. La campanara la restituisca, e si firma tutti e si va a pranzo.
Dalia: Non è una cosa. Non si restituisce.
Bilancia: Resistenza in luogo pubblico. Con testimoni. Prego, soldati.
Amalia: Fermi! Sono la vostra capitana! Come, non mi sentite?` },
        { quando: 'inizio', se: 'luce_lasciata', testo: `Tea: Lupi. Entrano dalla porta grande, di giorno.
Bruno: Vengono per la gente?
Tea: No. Guardano la ciotola.
Dalia: Chiudete i bambini in casa. Presto!` },
        { quando: 'rinforzi', turno: 2, se: 'luce_difesa', testo: `Bruno: Soldati anche dalla porta sud. Ci hanno chiusi in piazza.
Dalia: Intorno alla fontana, e nessuno si sposta da lì!` },
        { quando: 'turno', turno: 3, se: 'luce_lasciata', testo: `Tea: Ne ho colpito uno e non si è nemmeno girato. Va avanti e basta.
Orso: Finitela in fretta. Per favore.` },
        { quando: 'turno', turno: 3, se: 'luce_difesa', testo: `Tea: La gente non scappa. È rimasta a guardare.
Bruno: E da che parte sta?
Tea: Credo che lo stiano decidendo adesso.` },
        { quando: 'scontro', chi: 'Bilancia', con: 'amalia', testo: `Bilancia: Capitana, lei risulta in licenza.
Amalia: Allora oggi faccio quello che mi pare.` },
        { quando: 'scontro', chi: 'Bilancia', testo: `Bilancia: Questo registro ha visto campanare più educate.` },
        { quando: 'cade', chi: 'Bilancia', testo: `Bilancia: Va bene. Scriverò: «smarrita». Una luce, smarrita. Succede.` },
        { quando: 'vittoria', se: 'luce_lasciata', testo: `Bruno: Era l'ultimo. Non ha cercato nemmeno di mordere.` },
        { quando: 'vittoria', se: 'luce_difesa', testo: `Dalia: La luce! Pìo, ce l'hai ancora?
Tea: Ce l'ha. E mi sa che non è più sola.` },
      ],
    },
    miniera: {
      nome: 'La miniera di bronzo', luce: 'interno', premio: 100, partenze: [[3, 12], [4, 12], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['####_###', '#__F___#', '#_##_#_#', '#__#___#', '##___#_#', '#_~~___#', '#_~~_#_#', '#____#_#', '#_#____#', '#_#_##_#', '#______#', '##____##', '##____##'],
      nemici: [
        { classe: 'corazziere', liv: 13, x: 4, y: 2, ia: 'guardia', se: 'guerra' }, { classe: 'predone', nome: 'Guardia della miniera', liv: 14, x: 3, y: 4, se: 'guerra' }, { classe: 'lanciere', nome: 'Guardia della miniera', liv: 14, x: 4, y: 6, se: 'guerra' }, { classe: 'arciere', liv: 14, x: 6, y: 3, ia: 'guardia', se: 'guerra' }, { classe: 'fuochista', liv: 14, x: 1, y: 5, se: 'guerra' }, { classe: 'spadaccino', liv: 14, x: 1, y: 1, turno: 4, se: 'guerra' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 13, x: 4, y: 2, ia: 'guardia', se: 'tregua' }, { classe: 'lupo', liv: 14, x: 3, y: 4, se: 'tregua' }, { classe: 'lupo', liv: 14, x: 4, y: 6, se: 'tregua' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 14, x: 6, y: 3, ia: 'guardia', se: 'tregua' }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 14, x: 1, y: 5, se: 'tregua' }, { classe: 'lupo', liv: 14, x: 1, y: 1, turno: 4, se: 'tregua' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', testo: `Guardia della miniera: Chi va là? Il turno di giorno è finito!
Bruno: Siamo il turno di notte.
Guardia della miniera: Non c'è nessun turno di notte.
Bruno: Ci ho provato. Dalia, l'uscita è in alto, in fondo alla galleria. Se arrivi là, gli altri ti vengono dietro.` },
        { quando: 'inizio', se: 'tregua', testo: `Bruno: Questa era la visita guidata?
Dalia: Dov'è finito il messo?
Tea: Appena ha visto i Rovi è scappato. Ha lasciato qui anche il cappello.
Dalia: L'uscita è in alto, in fondo alla galleria. Andiamo!` },
        { quando: 'turno', turno: 2, testo: `Tea: Le pareti sono piene di buchi rotondi. Migliaia. Come un alveare.
Orso: Guarda dove metti i piedi, ragazza, non le pareti.` },
        { quando: 'turno', turno: 3, testo: `Dalia: C'è qualcuno che batte, là dietro. Sentite? Con un piccone.
Bruno: A quest'ora? Nessuno lavora di notte. Se può scegliere.` },
        { quando: 'rinforzi', turno: 4, testo: `Bruno: Un altro, vicino all'uscita! Non lasciate che la chiuda!` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia della miniera: Tornate indietro! Qui sotto non c'è niente da vedere! È un ordine: niente da vedere!` },
        { quando: 'scontro', chi: 'Spina', con: 'tanti', testo: `Spina: Voi. Con loro.
Tanti: Loro ascoltano. Un poco. Provate.
Spina: Abbiamo provato. Prima di voi.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Qui dormivamo. Qui era caldo.` },
        { quando: 'vittoria', testo: `Dalia: Aria. Finalmente. Ci siete tutti?
Bruno: Tutti. E anche due in più. Vieni a vedere.` },
      ],
    },
    vetrerie: {
      nome: 'Le vetrerie', luce: 'interno', premio: 120, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['########', '#_F__F_#', '#______#', '#x#__#x#', '#______#', '#_~__~_#', '#______#', '#x_##_x#', '#______#', '#_#__#_#', '#______#', '###__###'],
      nemici: [
        { classe: 'fuochista', nome: 'Maestro Opale', sprite: '@opale', liv: 14, x: 3, y: 1, capo: true, ia: 'guardia' }, { classe: 'fuochista', nome: 'Soffiatore', liv: 13, x: 2, y: 4 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 13, x: 5, y: 4 },
        { classe: 'corazziere', liv: 13, x: 4, y: 3, ia: 'guardia' }, { classe: 'spadaccino', liv: 13, x: 1, y: 6 }, { classe: 'lanciere', liv: 13, x: 6, y: 6 }, { classe: 'arciere', liv: 13, x: 2, y: 2, ia: 'guardia' }, { classe: 'spadaccino', liv: 14, x: 4, y: 11, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Opale: Attenti ai vasi, per carità! I soldati si pagano poco, il vetro costa.
Dalia: Quello che c'è dentro quanto costa?
Opale: Niente. È questo il bello.
Bruno: Dalia, a sinistra. Io tengo la destra.` },
        { quando: 'inizio', se: 'lino_con_noi', testo: `Opale: Lino! Ingrato! Ti ho insegnato a soffiare, e tu mi porti in casa la gente armata!
Lino: Mi ha insegnato a non chiedere che cosa ci mettevamo dentro, maestro.
Opale: Ed era la lezione più importante!
Dalia: Stagli lontano, Lino. O almeno stai vicino a me.` },
        { quando: 'turno', turno: 2, testo: `Tea: Le luci nei vasi si muovono. Ci seguono, passo per passo.
Orso: È il calore dei forni.
Tea: Il calore non volta la testa, Orso.` },
        { quando: 'rinforzi', turno: 3, testo: `Bruno: Uno alle spalle, dalla porta! Chiudete il cerchio!` },
        { quando: 'turno', turno: 4, se: 'tanti_con_noi', testo: `Tanti: Quanti. Quanti. Quanti.
Dalia: Tanti, resta con me. Dopo li contiamo.
Tanti: Non ci sono numeri così.` },
        { quando: 'scontro', chi: 'Opale', con: 'selce', testo: `Opale: Una fuochista! Potrei farti capo dei forni.
Selce: Un forno lo voglio. Ma per il pane.` },
        { quando: 'scontro', chi: 'Opale', testo: `Opale: Dopo di me questi forni si spengono. E poi rideremo, d'inverno.` },
        { quando: 'scontro', chi: 'Soffiatore', testo: `Soffiatore: Io soffio e basta! Non guardo mai dentro!` },
        { quando: 'cade', chi: 'Opale', testo: `Opale: Basta, basta. Fermatevi, prima di rompere qualcosa che poi rimpiangete.` },
        { quando: 'vittoria', testo: `Dalia: Adesso c'è silenzio. Sentite? Stanno battendo sul vetro.` },
      ],
    },
    cortile: {
      nome: 'Il cortile delle campane', luce: 'tramonto', premio: 120, partenze: [[3, 10], [4, 10], [2, 9], [5, 9], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '##_::_##', '...::...', '.t.::.t.', '...::...', '..C::...', '...::...', '...::...', '.h.::.h.', 't..::..t'],
      nemici: [
        { classe: 'lanciere', nome: 'Capitano Ferrante', liv: 14, x: 3, y: 1, capo: true, ia: 'guardia', se: 'guerra' }, { classe: 'corazziere', liv: 13, x: 3, y: 3, se: 'guerra' }, { classe: 'spadaccino', liv: 13, x: 4, y: 3, se: 'guerra' }, { classe: 'arciere', liv: 13, x: 2, y: 1, ia: 'guardia', se: 'guerra' }, { classe: 'fuochista', liv: 13, x: 5, y: 1, ia: 'guardia', se: 'guerra' }, { classe: 'predone', liv: 13, x: 1, y: 4, se: 'guerra' }, { classe: 'lanciere', liv: 13, x: 7, y: 6, turno: 3, se: 'guerra' },
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', sprite: '@rovo', liv: 14, x: 3, y: 1, capo: true, ia: 'guardia', se: 'tregua' }, { classe: 'lupo', liv: 13, x: 3, y: 3, se: 'tregua' }, { classe: 'lupo', liv: 13, x: 4, y: 3, se: 'tregua' }, { classe: 'spettro', arma: 'brace', liv: 13, x: 2, y: 1, ia: 'guardia', se: 'tregua' }, { classe: 'spettro', arma: 'lama', liv: 13, x: 5, y: 2, ia: 'guardia', se: 'tregua' }, { classe: 'lupo', liv: 13, x: 1, y: 4, se: 'tregua' }, { classe: 'lupo', liv: 13, x: 7, y: 6, turno: 3, se: 'tregua' },
        { classe: 'arciere', liv: 13, x: 6, y: 2, ia: 'guardia', se: 'allarme_torre' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', testo: `Ferrante: Il Reggente vi aspettava a cena. Voi arrivate con le spade.
Bruno: Ferrante. Ti hanno fatto capitano.
Ferrante: Il posto era il tuo. Si è liberato in una notte.
Dalia: Passiamo da lui. Dietro quella porta ci sono le scale.` },
        { quando: 'inizio', se: 'tregua', testo: `Bruno: Bella scorta d'onore. Sono scappati tutti in casa.
Tea: Guardate le campane ammucchiate laggiù. La Bruma è venuta per quelle.
Dalia: E noi siamo in mezzo. Quello grande, sulla porta, è il capo: se cade lui, gli altri si perdono.` },
        { quando: 'turno', turno: 2, testo: `Dalia: Una, due, tre, quattro… Le hanno portate qui tutte. E quella in piedi è la mia!
Bruno: La riconosci da quaggiù?
Dalia: Dall'otto. E dal graffio che ci ho fatto a dodici anni.` },
        { quando: 'suona', se: 'tanti_con_noi', testo: `Tanti: No. Dalia. No.
Dalia: Tanti! Che cos'hai? Dove ti sei fatto male?
Tanti: Meno. Siamo di meno.` },
        { quando: 'suona', se: '!tanti_con_noi', testo: `Dalia: È la mia. È lei, la sentirei fra mille.
Bruno: Dalia, la Bruma non è scappata.
Dalia: No. Si è spenta.` },
        { quando: 'rinforzi', turno: 3, testo: `Tea: Un altro, da destra! Arriva dalle stalle!` },
        { quando: 'scontro', chi: 'Ferrante', con: 'bruno', testo: `Ferrante: Quella notte ho coperto io il tuo posto. Nessuno mi ha detto perché.
Bruno: Se te l'avessi detto, saresti venuto via anche tu.
Ferrante: Avevi tanta fiducia in me?` },
        { quando: 'scontro', chi: 'Ferrante', con: 'amalia', testo: `Ferrante: Capitana, venga via da quella gente.
Amalia: Ci ho provato, Ferrante. Fanno domande a cui non so rispondere.` },
        { quando: 'scontro', chi: 'Spina', con: 'rovo', testo: `Rovo: Vecchia. Fermati. Entriamo dalla porta, stavolta.
Spina: Dalla porta. Con loro. Ti hanno tolto le spine.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Rompetele. Rompetele tutte. Prima che le attacchino di nuovo.` },
        { quando: 'cade', chi: 'Ferrante', testo: `Ferrante: Le scale sono libere. Bruno, il quarto gradino scricchiola ancora.` },
        { quando: 'cade', chi: 'Spina', testo: `Spina: Una sola. Bastava romperne una.` },
      ],
    },
    torre: {
      nome: 'Le scale della torre', luce: 'interno', premio: 100, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Mora', sprite: '@mora', liv: 15, x: 3, y: 1, ia: 'guardia', capo: true },
        { classe: 'lanciere', liv: 14, x: 3, y: 8 }, { classe: 'arciere', liv: 14, x: 2, y: 8, ia: 'guardia' }, { classe: 'spadaccino', liv: 14, x: 5, y: 8, ia: 'guardia' }, { classe: 'corazziere', liv: 13, x: 2, y: 5, ia: 'guardia' }, { classe: 'fuochista', liv: 14, x: 5, y: 4, ia: 'guardia' },
        { classe: 'lanciere', liv: 14, x: 3, y: 6, ia: 'guardia', se: 'guerra' }, { classe: 'arciere', liv: 14, x: 4, y: 3, ia: 'guardia' }, { classe: 'predone', liv: 14, x: 3, y: 10, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Mora: Lo sapevo che saresti salita. Anche tua madre non sapeva stare a letto.
Dalia: Mi faccia passare, sergente.
Mora: È l'ultima porta che mi hanno dato da guardare. Dopo questa vado in pensione.
Bruno: Conosco queste scale. Al centro, e attenti al quarto gradino.` },
        { quando: 'turno', turno: 2, testo: `Tea: Sentite? Da lassù. Tre colpi.
Bruno: Bussava così anche ai miei tempi. Tutte le notti.
Dalia: E nessuno è mai andato ad aprire?
Bruno: Non c'era niente da aprire. Veniva da dentro la campana.` },
        { quando: 'rinforzi', turno: 4, testo: `Bruno: Salgono dalle cucine! Uno solo, ma con un'ascia!` },
        { quando: 'turno', turno: 5, testo: `Orso: Fermiamoci un momento.
Dalia: Sei stanco?
Orso: No. Vorrei soltanto che queste scale fossero più lunghe.` },
        { quando: 'scontro', chi: 'Mora', con: 'dalia', testo: `Mora: Hai anche il suo modo di tenere le spalle.
Dalia: L'ha conosciuta bene?
Mora: Mezz'ora. È stata una lunga mezz'ora.` },
        { quando: 'scontro', chi: 'Mora', con: 'bruno', testo: `Mora: Tu hai fatto bene, ad andartene. Non dirlo ai ragazzi.
Bruno: Vieni via anche tu.
Mora: Alla mia età? E chi mi dà la pensione?` },
        { quando: 'scontro', chi: 'Mora', con: 'orso', testo: `Mora: Dottore. È tanto che non sale quassù.
Orso: Nove anni.
Mora: Li ha contati anche lei, allora.` },
        { quando: 'ferito', chi: 'Mora', testo: `Mora: Ancora in piedi. Purtroppo.` },
        { quando: 'cade', chi: 'Mora', testo: `Mora: Va bene. La porta è aperta. Era aperta anche prima, se ci tieni a saperlo.` },
      ],
    },
    sala: {
      nome: 'La sala del consiglio', luce: 'interno', premio: 0, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_####_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Corvino', arma: 'spadone', liv: 20, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@corvino' },
        { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 17, x: 3, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 17, x: 4, y: 3, ia: 'guardia' }, { classe: 'arciere', liv: 18, x: 1, y: 2, ia: 'guardia' }, { classe: 'fuochista', liv: 18, x: 6, y: 2, ia: 'guardia' },
        { classe: 'spadaccino', liv: 18, x: 1, y: 6 }, { classe: 'lanciere', liv: 18, x: 6, y: 6 }, { classe: 'fuochista', liv: 18, x: 4, y: 6, ia: 'guardia' }, { classe: 'spadaccino', liv: 18, x: 4, y: 12, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', testo: `Corvino: Buonasera. Ti avevo mandato un invito, e tu mi hai mandato indietro il messaggero con la pancia piena.
Dalia: Aveva fame.
Corvino: Sei gentile. Anche tua madre lo era. Guardie, fate piano: dietro di me c'è una cosa fragile.
Bruno: La nona. È lì, sotto quel telo.` },
        { quando: 'inizio', se: 'tregua', testo: `Corvino: Non riuscivi a dormire? Succede a tutti, la prima notte.
Dalia: Qualcuno bussava.
Corvino: E tu sei una che va ad aprire. Mi dispiace, Dalia. Avrei preferito parlarne a colazione.
Bruno: Sta prendendo tempo. Ha già chiamato le guardie.` },
        { quando: 'turno', turno: 2, testo: `Tea: Quel vecchio in fondo al tavolo. Combattiamo tutti, e lui non ha nemmeno girato la testa.
Orso: Non guardarlo. Non guardarlo, Tea.` },
        { quando: 'turno', turno: 3, testo: `Corvino: Sai che cosa hai in mano, campanara? Un mestiere. Io ti offro un motivo.
Dalia: Ce l'ho già. Sono le persone che dormono laggiù.
Corvino: Allora siamo d'accordo. È questo che non hai ancora capito.` },
        { quando: 'rinforzi', turno: 4, testo: `Bruno: La porta! Ne è entrato un altro alle nostre spalle!` },
        { quando: 'scontro', chi: 'Corvino', con: 'dalia', testo: `Corvino: Nove anni ogni sera sullo stesso campanile. Nessuno ha servito la valle meglio di te.
Dalia: Io non servivo lei.
Corvino: Oh, sì. Senza saperlo. È il modo migliore.` },
        { quando: 'scontro', chi: 'Corvino', con: 'bruno', testo: `Corvino: Il mio uomo migliore. Avrei dato a te le chiavi.
Bruno: Le ho ancora. Non sono mai venuto a renderle.` },
        { quando: 'scontro', chi: 'Corvino', con: 'orso', testo: `Corvino: Orso. Il tuo posto a tavola c'è ancora.
Orso: Ho perso l'appetito.
Corvino: E a loro l'hai detto, il perché?` },
        { quando: 'scontro', chi: 'Corvino', con: 'amalia', testo: `Corvino: Amalia. Anche tu. Mi fa male, sai?
Amalia: Mi dica che cosa sono i lampioni. Una frase sola, e torno al mio posto.
Corvino: Sono luce, Amalia. Per i bambini.` },
        { quando: 'scontro', chi: 'Corvino', testo: `Corvino: Un passo indietro. Non ve lo chiederò con questo tono una seconda volta.` },
        { quando: 'ferito', chi: 'Corvino', testo: `Corvino: Siete bravi. Che spreco, per tutti e due.` },
        { quando: 'cade', chi: 'Corvino', testo: `Corvino: Basta così. Guardie, uscite. Quello che resta da dire non è per voi.` },
      ],
    },
  },
  // Volti di chi parla soltanto nella storia.
  comparse: [{ nome: 'Nilde', classe: 'spadaccino', sprite: '@nilde' }, { nome: 'Tullio', classe: 'spadaccino', sprite: '@tullio' }, { nome: 'Soldato', classe: 'spadaccino' }, { nome: 'Rocco', classe: 'predone', sprite: '@rocco' }, { nome: 'Messo', classe: 'spadaccino', sprite: '@messo' }, { nome: 'Agata', classe: 'curatrice', sprite: '@agata' }],
  citta: {
    nome: 'Altacorda',
    // Soste all'aperto: la scena con questo nome apre un accampamento invece della città. "id" è un compagno, "se" decide chi c'è.
    campi: {
      citta_fiume: { nome: 'Sosta al fiume', sfondo: 'bosco', gente: [
        { nome: 'Nespolo', sprite: '@nespolo', se: '!nespolo_con_noi', scena: 'nespolo_chiede' },
        { nome: 'Agata', sprite: '@agata', se: 'villaggio_salvo e !agata_con_noi', scena: 'agata_chiede' },
        { nome: 'Zeno', sprite: '@zeno', se: 'villaggio_salvo e !zeno_con_noi', scena: 'zeno_chiede' },
        { nome: 'Selce', sprite: '@selce', se: 'campana_presa e !selce_con_noi', scena: 'selce_chiede' },
        { id: 'nespolo', dice: [['', 'Nespolo: Ho fatto la zuppa.\nDalia: Che cosa c’è dentro?\nNespolo: Acqua, un sasso pulito e molta buona volontà.\nDalia: Un sasso?\nNespolo: È per tenere fermo il resto. Quando ci sarà un resto.']] },
        { id: 'agata', dice: [['', 'Agata: Nilde l’ho fatta nascere io. Urlava così forte che è venuta a vedere anche la capra.\nDalia: Non la stessa capra.\nAgata: La nonna della capra. In quella famiglia sono tutte uguali.']] },
        { id: 'bruno', dice: [['', 'Riposati. Ti sveglio io.'], ['villaggio_salvo', 'Dalia: Ho perso la campana, Bruno.\nBruno: Sì. E ieri sera ci hai messo un attimo a decidere. Io, alla torre, ci ho messo sei anni.\nDalia: Mi stai dicendo che ho fatto bene?\nBruno: Ti sto dicendo di dormire.'], ['campana_presa', 'Bruno: La strada del carro l’ho consigliata io. E il fumo lo vedevo bene.\nDalia: Ho deciso io.\nBruno: Allora siamo in due a non dormire. Spostati, fammi posto.']] },
        { id: 'tea', dice: [['', 'Tea: Tra poco si passa dal Bosco Vecchio. Ti faccio vedere casa mia.\nDalia: Com’è?\nTea: Due piani, se conti il ramo.']] },
        { id: 'orso', dice: [['', 'Orso: Conto le bende. È un buon modo per non contare altro.\nDalia: Che cos’altro c’è da contare?\nOrso: Alla mia età? Gli errori. Bevi la tisana.'], ['luce_spenta', 'Orso: Quella macchia sulla mano non va via?\nDalia: Più la sfrego e più si allarga.\nOrso: Allora smetti di sfregare. Certe cose vanno lasciate dove sono.\nDalia: Parli della macchia?\nOrso: Di che cos’altro?']] },
        { id: 'zeno', dice: [['', 'Zeno: Nilde non ha detto una parola da stamattina. Di solito non sta zitta un minuto.\nDalia: Ha avuto paura.\nZeno: Anch’io. Ma io faccio rumore.']] },
        { id: 'selce', dice: [['', 'Selce: Vuoi sapere una cosa strana? Quando portavamo la tua campana alla zattera, i lupi ci sono corsi dietro fino alla riva.\nDalia: Hanno attaccato anche le case lungo la strada?\nSelce: Nemmeno una. Correvano dietro a noi.']] },
        { nome: 'Nilde', sprite: '@nilde', classe: 'spadaccino', se: 'villaggio_salvo', dice: [['', 'Nilde: La capra non ha un nome. Se mi stai simpatica le do il tuo.\nDalia: E se non ti sto simpatica?\nNilde: Allora chiamo così la prossima che scappa.']] },
      ] },
      citta_miniera: { nome: 'Bocca della miniera', sfondo: 'monte', gente: [
        { nome: 'Nespolo', sprite: '@nespolo', se: '!nespolo_con_noi', scena: 'nespolo_chiede' },
        { nome: 'Rocco', sprite: '@rocco', dice: [['', 'Rocco: Tre giorni a picconare. Sai qual è la cosa peggiore?\nDalia: Il buio?\nRocco: Il silenzio. Ogni tanto, dietro la roccia, sembrava che qualcuno smettesse di parlare.'], ['bosco_tagliato', 'Rocco: E così il bosco l’avete buttato giù. Per noi due.\nDalia: Credevamo che la Bruma vi avesse presi.\nRocco: Anche Vanni. Quando lo sa, gli viene un colpo. A quegli alberi parlava, di nascosto.'], ['difesa_bosco', 'Rocco: Vanni si è battuto per farvi abbattere il bosco? Lui? A quegli alberi parlava, di nascosto.\nDalia: Era sicuro che foste morti lì dentro.\nRocco: Allora gli porto indietro gli stivali. E una faccia da prendere a schiaffi.']] },
        { id: 'bruno', dice: [['', 'Bruno: Da qui si vede la mia finestra. Terza dall’alto, quella senza luce.\nDalia: Ti manca?\nBruno: Il letto era buono. Quello che si sentiva di notte, meno.'], ['sa_tutto', 'Bruno: Sei sicura di volere me davanti, domani?\nDalia: Chi altro conosce le scale?\nBruno: Non è questo. È che lassù mi salutavano tutti. E io salutavo.']] },
        { id: 'tea', dice: [['', 'Tea: Ho contato i nidi, là sotto. Mi sono fermata a duemila.\nDalia: Nidi di che cosa?\nTea: Vuoti. Non lascia impronte, chi ci abitava. Solo il posto caldo.'], ['bosco_tagliato', 'Tea: Dentro il mio faggio c’erano gli stessi fili grigi. Gli stessi nidi.\nDalia: Hai dormito otto anni accanto alla Bruma?\nTea: Sì. E le ho buttato giù la casa io, con le mie mani. Passami l’acqua, per favore.']] },
        { id: 'orso', dice: [['', 'Orso: Tua madre metteva il miele, nella tisana. Io ti ho sempre detto che era finito.\nDalia: E non era finito?\nOrso: Avevo paura che ti ricordasse lei. Tieni. Ce n’è un vasetto intero.'], ['luce_detta', 'Dalia: Avevi detto che me l’avresti spiegato, a casa.\nOrso: Lo so.\nDalia: Siamo stati a casa tre giorni.\nOrso: Domani, alla torre, lo saprai. Da me o da un altro. Stanotte lasciami essere ancora il tuo vecchio dottore.']] },
        { id: 'zeno', dice: [['', 'Zeno: Se la Bruma stava qui, prima della miniera, dov’è andata?\nDalia: Più in basso.\nZeno: Da noi. Certo. E noi, se tocca a noi, dove andiamo?\nDalia: Non lo so, Zeno.\nZeno: Pensaci. Prima di domani, se puoi.']] },
        { id: 'selce', dice: [['', 'Selce: Il bronzo di questa miniera io l’ho fuso. Tonnellate. Dicevano che era per le campane nuove.\nDalia: Al plurale?\nSelce: Al plurale. Ma lo stampo era uno solo, e ci stavo dentro in piedi.']] },
        { id: 'nespolo', dice: [['', 'Nespolo: Ho scritto a mia madre che sono diventato disertore. Ha risposto: mangi?\nDalia: E tu?\nNespolo: Le ho detto di sì. Mi passi quel pezzo di pane, così non è una bugia?']] },
        { id: 'agata', dice: [['', 'Agata: Il tuo dottore ha riempito tre tazze e non ne ha bevuta una.\nDalia: È stanco.\nAgata: Ho visto tante persone stanche. E ho visto quelli che aspettano di dire una cosa brutta. Si siedono allo stesso modo.']] },
        { id: 'gerbo', dice: [['', 'Gerbo: Ho fatto pagare il pedaggio a due soldati. In miniera!\nDalia: Gerbo, eravamo nascosti.\nGerbo: Hanno pagato in silenzio. Erano nascosti anche loro.']] },
        { id: 'lino', dice: [['', 'Lino: Domani si passa dalle vetrerie. Posso aspettare fuori?\nDalia: Se vuoi.\nLino: No. Non voglio. Però ditemi lo stesso che potevo.']] },
        { id: 'amalia', dice: [['', 'Amalia: Ho mandato qui sessanta uomini in tre anni. Mi dicevano: servono per il bronzo delle campane.\nDalia: E adesso che cosa pensi?\nAmalia: Che non ho mai chiesto perché tornassero in cinquanta.']] },
        { id: 'tanti', dice: [['', 'Tanti: Noi inverno. Qui. Tutti vicini.\nDalia: Dormivate qui?\nTanti: Dormire. Sì. E raccontare. In inverno si racconta.\nDalia: Mi racconti qualcosa?\nTanti: Finiva sempre che poi veniva primavera.']] },
        { id: 'rovo', dice: [['', 'Rovo: Ci guardano dormire. La donna di ferro. Tutta la notte.\nDalia: Ha paura di te.\nRovo: No. Conta. Anche noi contiamo.\nDalia: Che cosa contate?\nRovo: Quando smettiamo, te lo diciamo.']] },
      ] },
    },
    // Ogni frase vale se la storia ricorda quella parola ("!parola" = non la ricorda, "a e b" = tutte e due). Vince l'ultima valida.
    // "se" decide chi c'è; "scena" apre un incontro della storia che finisce con «-> citta_torna».
    gente: [
      { nome: 'Nespolo', sprite: '@nespolo', se: 'a_casa e !nespolo_con_noi', scena: 'nespolo_chiede' },
      { nome: 'Lino', sprite: '@lino', se: 'a_casa e !lino_con_noi', scena: 'lino_chiede' },
      { nome: 'Gerbo', sprite: '@gerbo', se: 'a_casa e gerbo_a_casa e !gerbo_con_noi', scena: 'gerbo_chiede' },
      { nome: 'Agata', sprite: '@agata', se: 'a_casa e villaggio_salvo e !agata_con_noi', scena: 'agata_chiede' },
      { nome: 'Agata', sprite: '@agata', se: 'citta_difesa e campana_presa e !agata_con_noi', scena: 'agata_dura' },
      { nome: 'Zeno', sprite: '@zeno', se: 'a_casa e villaggio_salvo e !zeno_con_noi', scena: 'zeno_chiede' },
      { nome: 'Zeno', sprite: '@zeno', se: 'citta_difesa e campana_presa e !zeno_con_noi', scena: 'zeno_mura' },
      { nome: 'Selce', sprite: '@selce', se: 'a_casa e campana_presa e !selce_con_noi', scena: 'selce_chiede' },
      { nome: 'Selce', sprite: '@selce', se: 'citta_difesa e villaggio_salvo e !selce_con_noi', scena: 'selce_mura' },
      { nome: 'Nilde', sprite: '@nilde', se: 'a_casa e villaggio_salvo', dice: [['', 'Qui ci sono ventidue tetti buoni da salirci. Tre dormono, sotto. La capra li ha già provati tutti.'], ['citta_difesa', 'Stanotte ho contato le torce dal tetto. Dieci, poi sette, poi zero. Zero è il mio preferito.'], ['rovi_in_citta', 'Quelli di stanotte non erano come gli altri. Gli altri tiravano dritto. Questi guardavano dentro.'], ['luce_difesa', 'La capra ha provato a mangiare il mantello di Tanti. Lui ha detto: solletico. Gliel’ho insegnata io, la parola.'], ['luce_lasciata', 'Pìo non vuole giocare. Dice che i grandi contano solo quello che gli fa comodo.']] },
      { nome: 'Berto', sprite: '@berto', dice: [['', 'Scusami, Dalia. Mi avevi lasciato una sola cosa da fare. Riportala a casa, e giuro che non ti chiedo più un cambio.'], ['seconda_sera', 'Un batacchio di ferro, continuo a pensarci. Sai chi me ne parlava, da piccolo? Tua madre.'], ['a_casa', 'Tengo pulito il gancio. Quando torna, la campana, non deve trovare ragnatele.'], ['citta_difesa', 'Stanotte ho portato quaranta secchi. Ne ho rovesciati sei. Uno addosso a un soldato, quindi vale.'], ['rovi_in_citta', 'Il cappotto ce l’avevo. L’avevo dato a un bambino. Fedele questo non lo sapeva. Se lo sapeva, restava dentro.'], ['luce_difesa', 'Quello che cammina con il mio mantello mi ha detto buongiorno. Ho risposto. Poi mi sono seduto un attimo.']] },
      { nome: 'Nonna Ghisa', sprite: '@ghisa', dice: [['', 'Stasera ne ho contate sette e ho detto: sono sorda. Poi ho visto la Bruma nell’orto. Magari fossi sorda.'], ['seconda_sera', 'L’hanno piantato stamattina, quel lampione. Regalo del Reggente, per consolarci della campana. Ma fa una luce fredda.'], ['a_casa', 'Il campanile vuoto fa corrente. Ho messo due scialli e un gatto.'], ['sei_campane', 'Due sere fa sette, ieri sei. Se continua così, tra una settimana conto fino a niente.'], ['villaggio_salvo', 'Quelli di Granaio dormono in casa mia. Russano in tre tonalità. Che bellezza.'], ['campana_presa', 'Una campana l’avete ripresa. Quelli di Granaio, però, non li sento bussare.'], ['citta_difesa', 'Stanotte ho tirato una pentola a un corazziere. La pentola sta bene.'], ['rovi_in_citta', 'Oggi ho messo un piatto in più, per sbaglio. Poi l’ho lasciato.'], ['tregua', 'Coi soldi del Reggente ho rifatto il tetto. Piove uguale, ma dentro la testa.']] },
      { nome: 'Pìo', sprite: '@pio', dice: [['', 'Ho visto il carro! Uno dei soldati mi ha fatto ciao. I ladri fanno ciao?'], ['seconda_sera', 'Vieni a sentire! Se metti l’orecchio sul lampione, ronza! Mamma dice di stare lontano, che scotta. Ma è freddo.'], ['a_casa', 'Da grande faccio il campanaro. O il lupo. Non ho deciso.'], ['zeno_con_noi', 'Zeno mi ha fatto tenere la scure! Con due mani. E lui teneva me.'], ['citta_difesa', 'Ho contato i soldati. Erano mille. Mamma dice nove.'], ['luce_difesa', 'Tanti mi ha chiesto a che cosa servono le tasche. Gli ho detto: per gli amici piccoli.'], ['luce_lasciata', 'Non ho voglia di parlare.'], ['guerra', 'Il messaggero mi ha dato un bottone. Dice che a lui non serve più.'], ['guerra e luce_lasciata', 'Il messaggero mi ha dato un bottone. L’ho messo dove c’era la luce.']] },
      { nome: 'Mastra Ildegarda', sprite: '@ildegarda', dice: [['', 'Per staccare una campana ci vogliono quattro uomini, due ore e gli attrezzi giusti. Questi non erano ladri, erano operai.'], ['seconda_sera', 'Un batacchio lungo un braccio va in una campana alta come una casa. Nella valle non ce n’è nessuna così. O mi sbaglio?'], ['a_casa', 'Una campana si fonde in un giorno e si accorda in un anno. Quelli della torre non hanno pazienza.'], ['bosco_tagliato', 'È arrivata legna di faggio dalla segheria. Vecchia, bellissima. Quando la metto nel fuoco, fischia.'], ['bosco_salvo', 'Dicono che alla segheria le seghe sono ferme. Resto senza legna, e non so se arrabbiarmi con te.'], ['selce_con_noi', 'La vostra fuochista mi ha sistemato il mantice. Non ditele che ho pianto.'], ['rovi_in_citta', 'Fedele passava ogni mattina a chiedermi quanti chiodi avevo. Oggi ne ho contati duecentododici, e non so a chi dirlo.'], ['cantiere_fucina', 'Senti che tiraggio, adesso! Questa fucina canta.'], ['sa_tutto', 'Tre colpi, dici? Mia madre li batteva sull’incudine a fine giornata. Vuol dire: tocca a te.']] },
      { nome: 'Il Conta', sprite: '@conta', se: '!rovi_in_citta', dice: [['', 'Ho scritto «campana rubata». Il messo del Reggente mi ha fatto correggere: «prelevata». È la stessa campana che manca.'], ['seconda_sera', 'Ho segnato gli orti che stanotte sono finiti sotto la Bruma: undici. Quando le campane erano otto, segnavo zero.'], ['a_casa', 'Tengo il registro di chi manca. Preferirei tenere quello delle galline.'], ['amalia_vista', 'La capitana ha pagato il pedaggio, uscendo dal ponte. L’unica in dodici anni. Non so in che colonna metterla.'], ['caduti', 'Ho scritto un nome a matita. A matita, capisci? Così si può cancellare.'], ['citta_difesa', 'Sai che ho una riga per te, ogni sera? «Dalia, ottava campana, suonata.» Sono nove anni di righe. Da quattro giorni ci metto un puntino.']] },
    ],
    // Che cosa dicono i compagni quando li incontri in piazza.
    compagni: [
      { id: 'bruno', dice: [['', 'Ho controllato le porte due volte. La terza è per abitudine.'], ['a_casa', 'Bruno: Un giorno intero senza marciare. Non so che cosa farmene dei piedi.\nDalia: Mettili a mollo.\nBruno: Ci ho provato. Nonna Ghisa ci ha buttato dentro le carote.'], ['citta_difesa', 'Bruno: Facevano rumore davanti per entrare da dietro. Glielo insegnavo io, alla torre.\nDalia: Non è colpa tua.\nBruno: No. Però funzionava bene.'], ['rovi_in_citta', 'Bruno: Il Conta mi aveva chiesto l’altezza, ieri. Per il registro. Gli ho detto: scrivi «alto».\nDalia: E lui?\nBruno: Ha scritto «dice di essere alto».']] },
      { id: 'tea', dice: [['', 'Dormo sul tetto della fucina. È caldo, e nessuno bussa.'], ['a_casa', 'Tea: Mi hanno dato un letto. Con le lenzuola.\nDalia: E com’è?\nTea: Morbido. Ho dormito per terra, accanto. Ma è stato un bel pensiero.'], ['citta_difesa', 'Tea: Quel muro dipinto. Gli alberi erano giusti, sai? Dieci specie, una per una. Chi l’ha fatto ci viveva in mezzo.'], ['rovi_in_citta', 'Tea: Lupi che tirano dritto e lupi che sfondano le porte. Non sono la stessa cosa, Dalia.\nDalia: Per chi stava dietro la porta, sì.\nTea: Lo so. È per questo che non lo dico ad alta voce.']] },
      { id: 'orso', dice: [['', 'Ho finito le bende e quasi le scuse. Siediti, che ti guardo quel taglio.'], ['a_casa', 'Orso: Hai dormito?\nDalia: Un po’. Ho sognato di suonare, e la corda non finiva mai.\nOrso: Ti preparo qualcosa di più forte.'], ['citta_difesa', 'Dalia: Tu sapevi di quel dipinto, sotto il campanile?\nOrso: È umido, là sotto. Fa male ai polmoni.\nDalia: Non hai risposto.\nOrso: No. Infatti.'], ['rovi_in_citta', 'Orso: Con Fedele giocavo a dama, il martedì. Segnava anche le partite. Trecentododici a centonovanta.\nDalia: Per chi?\nOrso: Per lui. Non gli ho mai detto che lo facevo vincere. Ci sono tante cose che non si dicono in tempo.']] },
      { id: 'zeno', dice: [['', 'Qui spaccano la legna per il verso sbagliato. Ho dovuto dirglielo. Adesso la spacco io.'], ['citta_difesa', 'Zeno: Ho rifatto la porta nord. Più spessa.\nDalia: Non te l’aveva chiesto nessuno.\nZeno: Quando brucia una casa impari a guardare le porte.'], ['rovi_in_citta', 'Zeno: Erano già dentro, e io guardavo le mura. Come l’altra volta: guardavo il fuoco davanti.\nDalia: Hai portato fuori sei persone.\nZeno: Ne ho contate sei anch’io. È il numero sbagliato, quello che resta.']] },
      { id: 'selce', dice: [['', 'La vostra fucina tira bene. Ildegarda la tratta come una figlia: la sgrida e poi le dà da mangiare.'], ['a_casa', 'Selce: Quei lampioni non hanno olio, né stoppino. Ne ho smontato uno.\nDalia: E che cosa li accende?\nSelce: Non lo so. Ma quando l’ho aperto ho avuto l’impressione di aver svegliato qualcuno. L’ho richiuso.'], ['rovi_in_citta', 'Selce: Ho acceso tutti i fuochi che potevo. Per i lupi basta. Quelli di stanotte ci passavano attraverso, piangendo.\nDalia: Piangendo?\nSelce: Non so come altro chiamarlo.']] },
      { id: 'nespolo', dice: [['', 'Ho trovato lavoro alla mensa. Poi mi hanno assaggiato. Adesso sto alla porta.'], ['citta_difesa', 'Nespolo: Stanotte ho riconosciuto tre di quelli là fuori. Uno mi doveva dei soldi.\nDalia: Te li ha ridati?\nNespolo: Me li ha tirati.'], ['rovi_in_citta', 'Nespolo: Quando ho paura faccio una battuta. Stanotte ne ho fatte undici.\nDalia: Hanno aiutato?\nNespolo: La dodicesima non mi è venuta.']] },
      { id: 'agata', dice: [['', 'Chi si è fatto fasciare da Orso passi da me. Non ha sbagliato niente, voglio solo vedere come fa.'], ['citta_difesa', 'Agata: Stanotte, in mezzo all’assedio, è nata una bambina. Terza casa a sinistra.\nDalia: Come l’hanno chiamata?\nAgata: Pace. Le ho detto di urlare lo stesso.'], ['rovi_in_citta', 'Agata: Ho chiuso gli occhi a tre persone. I due lampionai avevano forse vent’anni.\nDalia: Sapevi i loro nomi?\nAgata: No. Ma ho trovato una lettera in una tasca. La spedisco io.']] },
      { id: 'gerbo', dice: [['', 'Ho messo una sbarra davanti alla locanda. Chi vuole la zuppa paga. Nonna Ghisa ha pagato con il mestolo, sulla testa.'], ['citta_difesa', 'Gerbo: Ho venduto cipolle all’esercito che ci assediava.\nDalia: Hai fatto che cosa?\nGerbo: Erano vecchie. Stamattina correvano piano, l’hai notato?'], ['rovi_in_citta', 'Gerbo: Stanotte non ho fatto pagare nessuno.\nDalia: L’ho visto. Tenevi aperta la porta.\nGerbo: Non dirlo in giro. Rovina il mestiere.']] },
      { id: 'lino', dice: [['', 'Lino: Sto lontano dai lampioni. Non è superstizione. È che quando passo si accendono di più.'], ['citta_difesa', 'Lino: Ogni lampione che vedi, il vetro l’ho soffiato io. Li riconosco dal fondo.\nDalia: Sono belli.\nLino: Sì. È questo il guaio. Nessuno chiede niente, davanti a una cosa bella.'], ['rovi_in_citta', 'Lino: Quelli di stanotte cercavano i lampioni. Hanno preso i due che li montavano.\nDalia: Potevi esserci tu.\nLino: Fino a un mese fa, c’ero io.']] },
      { id: 'amalia', dice: [['', 'Amalia: I miei feriti guariscono. Il vostro dottore è bravo, e il pane è buono. Non rendetemelo più difficile di così.'], ['luce_difesa', 'Amalia: Quel coso con il mantello mi ha chiesto come si chiamava mio figlio.\nDalia: E tu?\nAmalia: Gliel’ho detto. L’ha ripetuto piano, tre volte. Come se volesse impararlo.'], ['luce_lasciata', 'Amalia: Credevo che mi sarei sentita meglio, dopo.\nDalia: E invece?\nAmalia: Il bambino mi guarda come guardavo io la nebbia.']] },
      { id: 'tanti', dice: [['', 'Tanti: Berto. Rivuole il mantello?\nDalia: Dice che lo puoi tenere.\nTanti: Tenere. Bella. Tenere per mano, tenere caldo, tenere a mente. Quante cose fa, una parola.'], ['guerra', 'Tanti: Andiamo alla torre?\nDalia: Domani mattina.\nTanti: Là ci sono tanti dei nostri. Li sentiamo. Parlano tutti piano, come chi è in castigo.'], ['tregua', 'Tanti: Andiamo alla torre? Con il vestito buono?\nDalia: Siamo invitati.\nTanti: Là ci sono tanti dei nostri. Li ha invitati tutti la stessa persona.']] },
    ],
  },
  // Tre dialoghi per coppia (uno per grado) e una riga per il finale.
  legami: [
    { a: 'bruno', b: 'dalia', testi: ['Bruno: Tieni lo stocco come se dovesse scappare.\nDalia: E se scappa?\nBruno: Allora lo stringi meno. Le cose che stringi troppo le perdi per stanchezza.\nDalia: Parliamo ancora di spade?\nBruno: Io parlo sempre di spade.', 'Dalia: Quello stemma che hai grattato via dallo scudo. Era della torre.\nBruno: Sei anni di guardia. Poi hanno cominciato a chiamare “bronzo” le campane.\nDalia: Perché non me l’hai detto prima?\nBruno: Perché avresti smesso di darmi le spalle in battaglia. E mi piaceva, quella fiducia.', 'Dalia: Ho paura di decidere male.\nBruno: Decidi. Se è male, siamo in due a rimediare. Se è bene, dirò che era idea mia.\nDalia: E se cado?\nBruno: Ho uno scudo largo. L’ho scelto apposta.'], epilogo: 'Bruno si fece dipingere uno stemma nuovo sullo scudo: una campana storta. L’aveva disegnata Dalia, e lui non disse mai che era storta.' },
    { a: 'dalia', b: 'orso', testi: ['Orso: Bevi. È per i nervi.\nDalia: Sa di prato.\nOrso: È un prato. Bollito.\nDalia: Funziona?\nOrso: Hai smesso di tremare per dirmi che fa schifo.', 'Dalia: Conoscevi mia madre?\nOrso: Suonava la quinta campana. Sempre mezzo battito in ritardo.\nDalia: Mi dicevano che era perfetta.\nOrso: Ti hanno mentito per gentilezza. Aspettava che l’eco della quarta finisse. Diceva che interrompere è da maleducati.', 'Orso: Ho le mani vecchie, Dalia. Qualcuno dovrà imparare a cucire la gente.\nDalia: Io so solo suonare.\nOrso: È lo stesso mestiere. Ascolti dove manca qualcosa, e stai lì finché torna.'], epilogo: 'Orso le lasciò il quaderno delle erbe. Sull’ultima pagina c’era scritto soltanto: mezzo battito, senza fretta.' },
    { a: 'dalia', b: 'tea', testi: ['Tea: Fai rumore quando cammini.\nDalia: Sono una campanara.\nTea: Appunto. Ti sentono arrivare da tre secoli.\nDalia: Insegnami.\nTea: Lezione uno: smetti di chiederlo ad alta voce.', 'Dalia: Tre passi, e nemmeno una foglia!\nTea: Una. Ma l’ho presa io al volo.\nDalia: Perché mi aiuti?\nTea: Quando ero nel bosco da sola contavo i rintocchi per non perdermi. Eri tu, l’ottava. Ti devo qualche strada di casa.', 'Tea: Se la Bruma sparisce, che cosa conterai?\nDalia: Le frecce che ti restano. Così so quando venire a riprenderti.\nTea: Ne tengo sempre una da parte.\nDalia: Per i nemici?\nTea: Per avere una scusa per tornare.'], epilogo: 'Tea ripartì tre volte e tre volte tornò, sempre con una freccia sola nella faretra.' },
    { a: 'bruno', b: 'orso', testi: ['Orso: Togli l’armatura, devo vedere quella spalla.\nBruno: Sta bene.\nOrso: Sta parlando. Scricchiola una frase intera.\nBruno: E che cosa dice?\nOrso: Che sei un testone.', 'Bruno: Quanti ne hai persi, tu?\nOrso: Di pazienti? Li ricordo tutti. Ma ogni sera ne ripeto uno guarito, prima di dormire.\nBruno: Chi tocca stasera?\nOrso: Una spalla. Parla troppo, ma si muove di nuovo.', 'Bruno: Quando finisce, apro una locanda. Porte larghe, niente gradini.\nOrso: Perché niente gradini?\nBruno: Hai le ginocchia di un secolo fa. Dove credi che ti metta, in cantina?'], epilogo: 'La locanda di Bruno non aveva gradini. Orso si lamentò per anni della zuppa, ogni sera, dallo stesso tavolo.' },
    { a: 'orso', b: 'tea', testi: ['Orso: Queste bacche dove le hai trovate?\nTea: Dove il cinghiale non le mangiava.\nOrso: Molto saggio, il cinghiale. Sono veleno.\nTea: Lo so. Volevo vedere se lo sapevi tu.', 'Tea: Non mi piace quando mi curi.\nOrso: Fa male?\nTea: No. È quello il problema. Mi abituo.\nOrso: Abituarsi a non soffrire non è un vizio, ragazza.', 'Tea: Ho raccolto un sacco di quelle radici amare. Per la tua scorta.\nOrso: È il lavoro di tre giorni.\nTea: Due. Il terzo ho dormito sotto un albero, senza svegliarmi a ogni rumore.\nOrso: Allora la medicina funziona.'], epilogo: 'Nell’orto di Orso crebbero erbe che nessun libro nominava. Tea le aveva chiamate tutte con nomi di cinghiali.' },
    { a: 'selce', b: 'tea', testi: ['Selce: Hai ancora il mio arco?\nTea: Era mio. Te l’avevo prestato.\nSelce: L’ho rotto e te ne ho fatto uno nuovo.\nTea: Lo so. Tira a sinistra.\nSelce: E lo usi ancora.\nTea: Ho imparato a mirare a destra.', 'Tea: Sei andata via senza dire niente.\nSelce: Se te l’avessi detto mi avresti fermata.\nTea: Sì.\nSelce: E avresti avuto ragione. Era quello che non volevo sentire.', 'Selce: Ho costruito un forno. Piccolo. Non brucia niente, a parte il pane.\nTea: Il pane lo bruci sempre.\nSelce: Il fondo. È la parte che piace a te.\nTea: Te lo sei ricordato.'], epilogo: 'Il forno di Selce aprì all’alba, ogni giorno. La prima pagnotta, bruciata sotto, non era mai in vendita.' },
    { a: 'dalia', b: 'zeno', testi: ['Zeno: Comandi come una che chiede scusa.\nDalia: Mi dispiace.\nZeno: Ecco.\nDalia: Come dovrei comandare?\nZeno: Uguale. Ma senza scusarti con me: io ti seguo già.', 'Dalia: Ti pesa stare qui, invece che al villaggio?\nZeno: Al villaggio taglio legna. Qui taglio la strada a chi lo brucia. È lo stesso albero.\nDalia: Mi insegni quel colpo dall’alto?\nZeno: Prima mangia. Pesi come il manico.', 'Zeno: Mia sorella ha chiamato la capra come te.\nDalia: Come… come me?\nZeno: È testarda e suona a ogni passo. È un onore. Quella capra decide per tutti.'], epilogo: 'A Granaio la capra Dalia guidò il gregge per undici anni. Dalia, quella vera, andava a trovarla ogni primavera.' },
    { a: 'orso', b: 'zeno', testi: ['Zeno: Non mi servono erbe. Ho la barba.\nOrso: La barba non ferma il sangue.\nZeno: La tua sì. Ci si perde dentro.\nOrso: Siediti, spiritoso.', 'Orso: Chi ti ha insegnato a fasciare così?\nZeno: Le capre. Si agitano meno dei soldati.\nOrso: È una buona fasciatura.\nZeno: Lo dirò alla capra.', 'Zeno: Mio padre aveva una barba come la tua. L’hanno portato via con la prima campana.\nOrso: Non posso essere lui.\nZeno: No. Ma puoi restare seduto qui finché il fuoco si spegne.\nOrso: Metti un altro ceppo, allora.'], epilogo: 'Ogni inverno Zeno portava a Orso un carro di legna, e si fermava finché non era finita.' },
    { a: 'bruno', b: 'selce', testi: ['Bruno: Tu eri alla fonderia. Io alla porta.\nSelce: Allora ci siamo già incontrati.\nBruno: Salutavi sempre. Nessuno salutava le guardie.\nSelce: Avevi l’aria di uno che voleva andarsene.', 'Selce: Come si fa a smettere di sentirsi in colpa?\nBruno: Non lo so. Io intanto porto pesi. Quando arrivo a sera, la colpa è stanca anche lei.\nSelce: E la mattina?\nBruno: La mattina c’è chi ha bisogno di una mano. Di solito basta.', 'Selce: Ho rifuso il tuo vecchio stemma. Quello della torre.\nBruno: L’avevo buttato.\nSelce: L’avevo raccolto. Adesso è una fibbia. Tiene su qualcosa, invece di pesare.\nBruno: Mi sta larga.\nSelce: Allora mangia di più.'], epilogo: 'Con il bronzo dei cannoni mai finiti Selce e Bruno fusero cento campanelli, uno per ogni porta della valle.' },
    { a: 'amalia', b: 'bruno', testi: ['Amalia: Nel rapporto c’era scritto: Bruno, disperso in servizio.\nBruno: Chi l’ha scritto?\nAmalia: Io. «Disertore» sta sulla porta della famiglia per tre generazioni.\nBruno: Non ho famiglia.\nAmalia: Non lo sapevo. Era questo il punto.', 'Bruno: Tieni la guardia troppo alta.\nAmalia: Protegge il viso.\nBruno: E scopre il ginocchio.\nAmalia: Elio mi arrivava al ginocchio. È un’abitudine: lo spazio lì lo lascio libero.\nBruno: Allora ti copro io da quel lato.', 'Amalia: Perché te ne sei andato, quella notte?\nBruno: Mi avevano dato un ordine facile. Troppo facile, per come mi tremavano le mani.\nAmalia: E io che ordini facili ne ho eseguiti cento?\nBruno: Le hai guardate, le tue mani?\nAmalia: Comincio adesso.'], epilogo: '' },
    { a: 'amalia', b: 'dalia', testi: ['Amalia: Sei l’unica che mi abbia mai mandata via da un ponte con garbo.\nDalia: Ti ho colpita con una spada.\nAmalia: Con garbo.', 'Dalia: Com’era, Elio?\nAmalia: Faceva domande. A tavola, a letto, con la bocca piena. Un giorno ne ho contate cinquanta.\nDalia: E tu rispondevi?\nAmalia: A trenta. Pago ancora le altre venti.', 'Amalia: Se domani scoprissi che ho sbagliato tutto, tu che cosa faresti?\nDalia: Al posto tuo?\nAmalia: Al posto mio.\nDalia: Verrei a dirtelo piano. E poi mi siederei vicino.\nAmalia: Bene. Allora siamo d’accordo. Vale per tutte e due.'], epilogo: '' },
    { a: 'dalia', b: 'tanti', testi: ['Tanti: Perché il giorno finisce?\nDalia: Perché il sole va dall’altra parte.\nTanti: E lì c’è qualcuno che lo aspetta?\nDalia: Credo di sì.\nTanti: Allora non finisce. Si presta.', 'Dalia: Quando dici «noi», sei sempre lo stesso?\nTanti: No. Oggi c’è uno che ha paura dell’acqua. Ieri no.\nDalia: E io con chi parlo?\nTanti: Con chi si mette davanti. Per te litigano un po’. A tutti piace la tua voce.', 'Dalia: Mia madre batteva tre colpi. Li conosci?\nTanti: Uno: sono io. Due: sono sola. Tre: puoi venire.\nDalia: Te li ha insegnati lei?\nTanti: Li abbiamo inventati insieme. Lei rideva piano, per non farsi sentire.\nDalia: Me lo dici di nuovo? Che rideva.'], epilogo: '' },
    { a: 'amalia', b: 'tanti', testi: ['Tanti: Tu ci guardi molto.\nAmalia: È il mio mestiere.\nTanti: Anche noi guardiamo te. Hai una luce dietro gli occhi. È bassa.\nAmalia: Non toccarla.\nTanti: Non si tocca. Si sta vicino.', 'Amalia: Quelli che hanno preso mio figlio. Li conoscevi?\nTanti: Uno sì. Prima era il più piccolo. Rideva di tutto.\nAmalia: E poi?\nTanti: Poi è rimasto solo. Di quattrocento, solo.\nAmalia: Non volevo saperlo.', 'Amalia: Non ti perdono.\nTanti: Non siamo stati noi.\nAmalia: Lo so. Te lo dico lo stesso, perché l’altro non viene a sentirlo.\nTanti: Allora lo teniamo noi. Quando lo vediamo, glielo portiamo.'], epilogo: '' },
    { a: 'bruno', b: 'nespolo', testi: ['Nespolo: È vero che alla torre avevi una branda tutta tua?\nBruno: Terzo piano. Con la finestra.\nNespolo: L’ho avuta io, dopo. Sotto il materasso c’era un fiore secco.\nBruno: Lascialo dov’è.\nNespolo: L’ho lasciato. Era un materasso triste, senza.', 'Bruno: La lancia si tiene con due mani.\nNespolo: E con che cosa saluto?\nBruno: Non saluti il nemico.\nNespolo: Poi per forza che si arrabbia.', 'Nespolo: Tu non hai mai paura?\nBruno: Sempre. La metto dietro lo scudo, così la vedo solo io.\nNespolo: Il mio scudo è piccolo.\nBruno: Allora mettila dietro il mio. C’è posto.'], epilogo: '' },
    { a: 'gerbo', b: 'nespolo', testi: ['Gerbo: Per stare in questa squadra si paga una quota.\nNespolo: Quanto?\nGerbo: Tre rintocchi.\nNespolo: Eccoli.\nGerbo: Davvero? Nessuno mi paga mai al primo colpo. Tieni, te ne ridò uno.', 'Nespolo: Che cosa ci fai con tutti quei pedaggi?\nGerbo: Aggiusto il ponte.\nNespolo: Ma il ponte è rotto.\nGerbo: Certo. Se lo aggiusto, chi me lo paga più?', 'Gerbo: Ho aggiustato il ponte.\nNespolo: Quando?\nGerbo: Ieri notte. Due assi. Non dirlo a Dalia, pensa che io abbia un piano.\nNespolo: E ce l’hai?\nGerbo: Sì. Passarci anch’io, quando si torna a casa.'], epilogo: '' },
    { a: 'agata', b: 'orso', testi: ['Agata: Cuci bene. Punto piccolo, mano leggera. Chi te l’ha insegnato?\nOrso: Un vecchio medico, alla torre.\nAgata: Alla torre? Credevo che avessi sempre fatto le tisane.\nOrso: Le tisane sono venute dopo.', 'Agata: Io entro nelle case quando qualcuno arriva. Tu quando qualcuno se ne va.\nOrso: Non sempre.\nAgata: No. Ma tu parli solo di quelli.\nOrso: Perché quelli non possono smentirmi.', 'Agata: Le donne, prima di partorire, mi dicono tutto. Peccati, debiti, nomi. Vuoi sapere che cosa faccio?\nOrso: Che cosa fai?\nAgata: Dico: adesso spingi.\nOrso: Non è facile, alla mia età.\nAgata: Non lo è a nessuna età. Ma dopo si respira.'], epilogo: '' },
    { a: 'lino', b: 'selce', testi: ['Selce: Tu il vetro, io il bronzo. Lavoravamo a cento passi.\nLino: Sentivo i tuoi martelli.\nSelce: E io vedevo le tue luci. Pensavo: che bel mestiere.\nLino: Anch’io. Per tre anni.', 'Lino: Come fai a usare ancora il fuoco?\nSelce: Lo guardo in faccia. E gli dico ogni volta che cosa deve bruciare.\nLino: E se sbaglia?\nSelce: Sono io che ho sbagliato. Il fuoco non ha colpe. È comodo, dargliele.', 'Lino: Ho fatto un vaso. Il primo, da quando sono scappato.\nSelce: Che cosa ci metti dentro?\nLino: Niente. È aperto sotto e sopra.\nSelce: Allora non è un vaso.\nLino: No. È un modo per guardarci attraverso.'], epilogo: '' },
    { a: 'dalia', b: 'gerbo', testi: ['Gerbo: Secondo i miei conti mi devi un elmo.\nDalia: L’hai perso scappando.\nGerbo: Scappavo da te.\nDalia: Mi sembra giusto. Uno sconto?\nGerbo: Mezzo elmo.', 'Dalia: Perché fai il gabelliere, Gerbo?\nGerbo: Mio padre faceva il ladro. Io volevo un lavoro onesto, ma simile.', 'Gerbo: Ho stracciato la tua multa.\nDalia: Quella del ponte? Perché?\nGerbo: Occupava la tasca. Ci tengo le caramelle per il bambino, adesso.\nDalia: Pìo dice che gliele vendi.\nGerbo: A un prezzo di favore!'], epilogo: '' },
    { a: 'agata', b: 'zeno', testi: ['Agata: Sei nato di piedi, lo sapevi?\nZeno: Mia madre lo diceva sempre.\nAgata: Avevi già fretta di andartene. O di arrivare, non si è mai capito.', 'Zeno: Quando ho acceso i fuochi, tu dov’eri?\nAgata: Portavo fuori i vecchi Danti.\nZeno: Li ho quasi uccisi io.\nAgata: Quasi. È una parola piccola, ma ci si sta in piedi sopra.', 'Zeno: Se rifacciamo Granaio, la tua casa la metto vicino alla nostra.\nAgata: Perché?\nZeno: Perché Nilde un giorno avrà dei figli. E io svengo.\nAgata: Sei svenuto anche alla nascita della capra.'], epilogo: '' },
    { a: 'dalia', b: 'rovo', testi: ['Dalia: Hai freddo?\nRovo: Abbiamo spine.\nDalia: Non è una risposta.\nRovo: È la nostra. Tu che cosa hai?\nDalia: Una giacca. Tieni.\nRovo: Così la rompiamo.\nDalia: Si può cucire.', 'Rovo: Perché non hai parlato, quel giorno, in piazza?\nDalia: Avevo paura di tutti quegli occhi.\nRovo: Noi abbiamo paura delle porte chiuse. Così le rompiamo.\nDalia: E dopo hai meno paura?\nRovo: No. Dopo c’è una porta rotta.', 'Rovo: Un giorno ci chiederai di smettere.\nDalia: Sì.\nRovo: E noi diremo di no.\nDalia: Lo so.\nRovo: Chiedilo lo stesso. Più di una volta.'], epilogo: '' },
  ],
  // Valgono in ogni battaglia, se la mappa non ne ha uno più preciso.
  dialoghi: [
    { quando: 'ferito', chi: 'dalia', testo: `Dalia: Sto bene. È quasi tutto sangue mio, ma sto bene.` },
    { quando: 'ferito', chi: 'bruno', testo: `Bruno: Lo scudo ha visto giorni migliori. Anch'io.` },
    { quando: 'ferito', chi: 'tea', testo: `Tea: Ahi! Orso! Quando hai un momento!` },
    { quando: 'ferito', chi: 'orso', testo: `Orso: Il guaritore ferito. Se ridete, vi lascio così.` },
    { quando: 'cade', chi: 'dalia', testo: `Dalia: Continuate a contare. Non fermatevi a sette.` },
    { quando: 'cade', chi: 'bruno', testo: `Bruno: Dalia, io mi fermo qui. Tu no.` },
    { quando: 'cade', chi: 'tea', testo: `Tea: Scusate. Non l'ho visto arrivare. Io, che vedo tutto.` },
    { quando: 'cade', chi: 'orso', testo: `Orso: Le bende sono nella borsa. Quella a sinistra. L'altra è la merenda.` },
    { quando: 'cade', chi: 'zeno', testo: `Zeno: Dite a mia sorella che ne ho buttati giù tre. Anche se erano due.` },
    { quando: 'cade', chi: 'selce', testo: `Selce: Non lasciate spegnere il forno.` },
    { quando: 'cade', chi: 'nespolo', testo: `Nespolo: Scrivete che sono morto da eroe. L'altra volta è venuto bene.` },
    { quando: 'cade', chi: 'agata', testo: `Agata: Respira. Spingi. No, aspetta, questa volta tocca a me.` },
    { quando: 'cade', chi: 'gerbo', testo: `Gerbo: Il pedaggio. Oggi. È gratis.` },
    { quando: 'cade', chi: 'lino', testo: `Lino: Non è vetro. Peccato. Il vetro, almeno, si rifonde.` },
    { quando: 'cade', chi: 'amalia', testo: `Amalia: Non guardate me. Avanti. Avanti.` },
    { quando: 'cade', chi: 'tanti', testo: `Tanti: Ci spargiamo. Un poco. Aspettateci.` },
    { quando: 'cade', chi: 'rovo', testo: `Rovo: Siamo abituati.` },
    { quando: 'ferito', chi: 'nespolo', testo: `Nespolo: Ho visto la mia vita passarmi davanti! C'era molta zuppa!` },
    { quando: 'ferito', chi: 'amalia', testo: `Amalia: È un graffio. L'ho detto anche delle ultime dodici.` },
    { quando: 'ferito', chi: 'tanti', testo: `Tanti: Uno di noi non risponde. Più piano. Per favore.` },
    { quando: 'ferito', chi: 'gerbo', testo: `Gerbo: Questo ve lo metto in conto!` },
  ],
  storia: `titolo: La nona campana
descrizione: Otto campane tengono lontana la Bruma. La nona tace.
variabili: pieta=0, ascolto=0, suonate=0
protagonista: Dalia

=== inizio
sfondo: villaggio
# Capitolo 1: Sette rintocchi
Campi bassi, a mezz'ora da Altacorda. È la sera della festa del raccolto.
Bruno: Ancora un ballo e mi cade una gamba.
Dalia: Ancora uno. È la mia prima sera libera da nove anni.
Bruno: E chi suona la campana, stasera?
Dalia: Berto. Gli ho chiesto il cambio. Ha promesso di non addormentarsi.
Il sole tocca i monti. I musicisti smettono da soli: a quest'ora si ascoltano le campane.
Sono otto, una per ogni paese della valle. Suonano insieme al tramonto, e finché suonano la Bruma resta oltre i monti.
Dalia: Sentile. Una, due, tre... Berto entra per ultimo, tocca a lui l'ottava.
Bruno: Le conti anche quando sei in festa?
Dalia: Non riesco a smettere. Cinque, sei, sette.
Dalia aspetta. L'ottava non arriva.
Bruno: Si sarà addormentato.
Dalia: Berto? No. Ha troppa paura di me.
Bruno: Allora che cosa può essere?
Dalia: Non lo so. Ma con sette campane la valle ha una porta aperta, e quella porta è casa nostra. Andiamo.
Sulla strada, tra loro e Altacorda, il grano si muove. E non c'è un filo di vento.

=== campi
sfondo: villaggio
L'ultimo lupo non cade. Si sfilaccia. Dove stava restano dei puntini di luce, che si spengono uno dopo l'altro.
Dalia: Quelle luci mi fanno venire i brividi. Berto dice che sono la gente che la Bruma si è portata via.
Bruno: Berto dice tante cose. Però non le toccare.
Dalia: Non ci penso neanche. Con otto campane, i lupi non erano mai scesi fin qui.
Bruno: E con sette ne sono arrivati quattro. Andiamo a vedere che cosa è successo alla tua.

=== casa
sfondo: torre
Altacorda, notte. In cima al campanile la corda è tagliata, e il gancio dondola vuoto.
Dalia: Non c'è. Bruno, non è rotta: non c'è proprio più.
Berto: Dalia? Sono qui dietro. Mi slegate, per favore?
Dalia: Berto! Chi è stato?
Berto: Quattro uomini con lo stemma del Reggente. L'hanno calata con le corde e messa su un carro.
Bruno: Il Reggente ha giurato di difendere le campane. Sei sicuro che fossero i suoi?
Berto: Avevano un foglio con il timbro. Me l'hanno perfino fatto firmare.
Dalia: E non ti hanno detto perché la volevano?
Berto: No. Però mi hanno fatto una domanda strana. Se avevo mai visto un batacchio di ferro, lungo un braccio.
Dalia: I nostri sono corti, e di bronzo. Che cosa se ne fanno di uno così?
Un vecchio con una borsa di erbe si è fermato in cima alle scale. A quella parola smette di cercare le bende.
Orso: Un batacchio di ferro. Hanno detto proprio così?
Berto: Proprio così. Perché, Orso, lo conosci?
Orso: No. Fammi vedere quella testa.
Dalia: Da che parte è andato il carro?
Berto: Verso il ponte. Ma con quel peso va piano: non ci arriva prima dell'alba.
Dalia: Allora all'alba ci siamo anche noi. Quella campana l'hanno affidata a me, e l'unica sera in cui non c'ero se la sono presa. La riporto indietro io.
Bruno: La riportiamo.
Orso: Tre, allora. A voi serve qualcuno che sappia ricucire, e io voglio capire che cosa ci fanno con un batacchio di ferro.
~ orso_con_noi = si
~ rintocchi + 40

=== citta_casa
sfondo: bosco
Poco prima dell'alba, sulla strada del ponte. Una ragazza con un arco sbarra il sentiero.
Tea: Se siete con quelli del carro, tornate indietro.
Dalia: Quelli del carro mi hanno rubato la campana. Li stiamo inseguendo.
Tea: A me hanno rubato il bosco. Hanno abbattuto gli alberi per farci passare le ruote.
Bruno: Hanno aperto una strada apposta? Allora è un pezzo che lo preparano.
Tea: Una settimana. Li ho contati, gli alberi. Ho smesso a trecento.
Orso: Dalia, questa è Tea. Mi porta le radici per le medicine. In quel bosco ci vive.
Tea: Ci vivevo.
Dalia: Allora cerchiamo le stesse persone. Conosci una via più corta per il ponte?
Tea: Sì, ma in cambio voglio una promessa: dopo il ponte venite con me a fermare chi taglia. Io ci ho provato da sola, e si sono messi a ridere.
Dalia: D'accordo. Prima il ponte, poi il tuo bosco.
Tea: Seguitemi. E non pestate le foglie: vi sentono da qui.
~ tea_con_noi = si
Al ponte, intanto, il carro è appena passato. Gerbo il Gabelliere guarda la strada da cui è venuto.
Soldato: Gerbo, arriva gente da Altacorda. Sono in quattro, e hanno fretta.
Gerbo: Di già? Mi hanno ordinato di tenere chiuso il ponte finché il carro non è nel bosco. Mi basta un'ora.
Soldato: E se non si fermano?
Gerbo: Prima gli facciamo la multa. Poi li fermiamo.

=== ponte
sfondo: monte
Alba, al ponte. Gerbo si siede sulle assi e si toglie l'elmo. Del carro restano soltanto i solchi.
Dalia: Dove portano la mia campana?
Gerbo: Alla torre del Reggente. Gli serve il bronzo.
Orso: Per farne che cosa?
Gerbo: Non me l'hanno detto. Dicono solo che, quando sarà pronta, la Bruma non tornerà più.
Dalia: Ma se ci toglie le campane, la Bruma torna subito! Stanotte ho trovato i lupi nei campi, a mezz'ora da casa. Quanti ne arriveranno domani?
Gerbo: Gliel'ho detto anch'io. Mi hanno risposto che è un sacrificio temporaneo.
Bruno: Da qui alla torre ci sono due giorni di strada. Con quel peso, tre.
Tea: Non sulla strada nuova. Quella taglia dritto in mezzo al mio bosco.
Dalia: Allora passiamo di lì. E con lui che cosa facciamo? Se lo lasciamo andare, avvisa gli altri.
Gerbo: Se mi legate, qui, stanotte arriva la Bruma.
~ gerbo_parla = si
* Lascialo andare -> gerbo_libero
* Legalo al ponte -> gerbo_legato

=== gerbo_libero
~ pieta + 1
~ gerbo_a_casa = si
Dalia: Vai. Ma torna a casa, non alla torre.
Gerbo: Se torno a casa, perdo il posto.
Dalia: Se resti qui, perdi di peggio. Hai sentito quante campane suonavano ieri?
Gerbo conta sulle dita, si ferma a sette e si incammina verso casa.
Bruno: Pensi che non dirà niente?
Dalia: Penso che abbia paura quanto noi.
-> dopo_ponte

=== gerbo_legato
Dalia: Legalo. Ma lento, che per stasera riesca a liberarsi.
Bruno: Così ci mette mezza giornata.
Gerbo: Mezza giornata? E se arriva qualcuno a pagare il pedaggio?
Tea: Gli dici che oggi è gratis.
-> dopo_ponte

=== dopo_ponte
sfondo: bosco
Mattina. Oltre il ponte comincia la strada nuova: larga, dritta, e ai lati soltanto ceppi.
Tea: Questo era il mio bosco.
Dalia: Tutto? In una settimana?
Tea: Prima tagliano gli alberi grandi. Quelli piccoli, senza ombra, si seccano da soli.
Bruno: La valle ha bisogno di legna, Tea. L'inverno scorso a Granaio hanno bruciato le porte.
Tea: Lo so, e per quello non ho mai fermato nessuno. Ma guarda: i tronchi li hanno lasciati qui a marcire. Non volevano la legna, volevano la strada.
Orso: Zitti un momento. Sentite?
Più avanti battono le scuri. E in cima alla salita, tra gli uomini, c'è un carro fermo.
Dalia: Eccolo! Ha una ruota rotta. È la nostra occasione.
Tea: E quelli sono i boscaioli. Avevi promesso.
Dalia: E mantengo. Andiamo a prendere tutti e due.

=== tagliata
sfondo: bosco
Sotto il telo la campana non c'è. Ci sono casse piene di paglia e, nella paglia, file di barattoli di vetro vuoti.
Dalia: Non è il carro giusto.
Vanni: Ve l'avevo detto. La campana è passata prima. Due soldati spingevano, uno bestemmiava.
Bruno: Verso la torre?
Vanni: No, su per la cappella vecchia. Si fermano lì fino a stanotte, stanno cercando qualcosa.
Dalia: Un batacchio di ferro?
Vanni: Questo non lo so. So che si sono portati le pale.
Tea, intanto, si rigira un barattolo tra le mani.
Tea: I coperchi sono tutti bucati. Perché bucare il coperchio di un barattolo?
Orso: Per far passare l'aria.
Tea: E a che cosa serve l'aria, in un barattolo?
Orso non risponde. Vanni raccoglie da terra una borsa e la stringe.
Vanni: Per oggi abbiamo chiuso, contenta? Ma questa è la paga della squadra. Sessanta rintocchi. Non prendetevi anche quella.
* Lascia la paga ai boscaioli -> paga_lasciata
* Prendila: serve per ritrovare la campana -> paga_presa

=== paga_lasciata
~ pieta + 1
Dalia: Tenetela. Però qui non si taglia più.
Vanni: Qui no. Ma domani mi mandano da un'altra parte, e io ci vado. Ho tre figli.
Tea: E quando avranno la tua età, dove li manderanno?
Vanni non sa che cosa rispondere. Carica le scuri in spalla e chiama i suoi.
-> ritorno

=== paga_presa
~ rintocchi + 60
~ paga_presa = si
Dalia: È denaro del Reggente, e il Reggente mi deve una campana.
Vanni: Al Reggente non mancherà. Mancherà a mio figlio.
Dalia: Se stanotte la Bruma arriva a casa tua, a tuo figlio mancherà ben altro.
Vanni le lascia la borsa. Mentre scendono, nessuno parla per un pezzo.
-> ritorno

=== ritorno
sfondo: villaggio
Mezzogiorno. La strada per la cappella passa da Altacorda, e si fermano un'ora a riposare.
Bruno: Mangiamo, sistemiamo le armi e saliamo. Arriveremo al tramonto.
Dalia: Proprio alla cappella vecchia. Di tutti i posti che ci sono.
Tea: Perché? Che posto è?
Dalia: È dove è morta mia madre. Suonava la quinta campana. Una notte è salita lassù, e la Bruma l'ha presa.
Tea: E che cosa ci faceva, lassù, di notte?
Dalia: Non l'ho mai saputo.
Bruno: Magari non c'è niente da sapere.
Dalia lo guarda. Bruno si è già voltato verso la fontana.
In piazza hanno acceso un lampione nuovo, in pieno giorno. La sua luce trema un poco. L'aria è ferma.
~ seconda_sera = si

=== citta_sera
sfondo: monte
Tramonto, sulla salita della cappella. Le campane cominciano, laggiù. Dalia si ferma ad ascoltare.
Dalia: Sette. Anche stasera.
Orso: Tua madre diceva che da qui si sentono tutte insieme.
Dalia: Non sapevo che la conoscessi così bene.
Orso: Le curavo le mani. Chi suona ha sempre le mani rovinate.
Dalia: E sapeva di questo posto? Sapeva che cosa ci veniva a fare?
Orso: Dalia, guarda. Alla cappella c'è luce.
Tea: E gente che scava. Ne conto cinque, sono soldati.
Bruno: Del Reggente. Il carro è lì dietro, però è vuoto.
Dalia: Allora la campana è già ripartita. Ma loro sanno dove. Entriamo.
Dentro la cappella, un soldato pianta la pala e si asciuga la fronte.
Soldato: Sergente, qui sotto c'è solo terra.
Mora: Scava lo stesso. Il Reggente è sicuro che lei l'abbia sepolto quassù, dove veniva di notte.
Soldato: Lei chi?
Mora: Una che è morta. Meno sai e meglio dormi. Scava.

=== cappella
sfondo: sala
Il Sergente Mora fa segno ai suoi di posare le armi. Dietro l'altare c'è una buca profonda. Dentro non c'è niente.
Dalia: Dov'è la mia campana?
Mora: Partita a mezzogiorno, con i cavalli buoni. Domani sera sarà alla torre.
Dalia: E voi siete rimasti a scavare. Per un batacchio.
Mora: Il Reggente lo cerca da nove anni. Dice che senza quello la campana nuova non può suonare.
Bruno: Quale campana nuova?
Mora: Tu lo sai meglio di me, Bruno. Alla torre c'eri anche tu.
Mora raduna i soldati e se ne va giù per il sentiero. Dalia aspetta che i passi siano lontani.
Dalia: Bruno. Che cosa voleva dire?
Bruno: Che per sei anni ho fatto la guardia a una porta. Dietro c'era una forgia sempre accesa. Ho chiesto una volta a che cosa serviva, e mi hanno spostato al cancello.
Dalia: E non me l'hai mai raccontato?
Bruno: Te lo sto raccontando adesso.
Tea: Scusate. Qui sul muro c'è qualcosa. Era dietro l'altare.
Sulla pietra ci sono tre tacche. Poi altre tre, e altre tre ancora, fino a terra. In fondo c'è un nome.
Dalia: Nives.
Tea: Chi è Nives?
Dalia: Mia madre. È la sua scrittura.
Tea: Queste tacche non le ha fatte in una notte sola. Ci saranno volute settimane.
Dalia: Allora non è salita qui una volta. Ci veniva sempre. Ma a fare che cosa?
Orso: Dalia, lo chiederemo domani. Guarda fuori: la Bruma sta scendendo.

=== primanotte
sfondo: bruma
Alba. La Bruma si ritira tra i sassi, piano, come acqua che trova uno scolo.
Bruno: Li abbiamo cacciati.
Tea: Per oggi. Stanotte ritornano, e magari non qui: in paese.
Bruno: Finché manca la campana, sarà così ogni notte. Muoviamoci.
-> (suonate >= 1) semi_spenti
-> luce

=== semi_spenti
Dalia: Aspettate. Che cos'è questa roba, attorno ai campanelli?
Nell'erba c'è una polvere grigia, sottile. Dalia allunga una mano.
Orso: Non toccarla! È quello che resta della Bruma. Fa venire la febbre.
Dalia: Ce n'è dappertutto. Vuol dire che i campanelli funzionano.
Orso: Sì. Funzionano. Adesso lavati le mani, per favore.
-> luce

=== luce
Gli altri raccolgono le loro cose. Dalia si siede sul gradino della cappella, davanti al nome di sua madre.
Qualcosa le si posa sulla mano. È una luce, piccola come un seme: un pezzo di Bruma rimasto indietro.
Dalia resta immobile. È fredda, e trema. Una cosa così, nove anni fa, si è presa sua madre.
Le torna in mente quello che dice Berto: che dentro quelle luci c'è la gente portata via.
Bruno: Dalia? Noi siamo pronti. Hai trovato qualcosa?
* Chiudi la mano -> luce_spenta
* Soffiaci sopra, che voli via -> luce_via
* Mettila in tasca e non dirlo a nessuno -> luce_nascosta

=== luce_spenta
~ ascolto - 1
~ luce_spenta = si
Dalia chiude la mano e stringe. Non sente niente, nemmeno un pizzico.
Dalia: No. Ce n'era ancora una.
Bruno: L'hai presa?
Dalia: Sì.
Si pulisce il palmo sul vestito della festa. Resta un segno grigio, e a sfregarlo si allarga.
-> verso_crinale

=== luce_via
Dalia soffia forte, per togliersela di dosso. La luce sbanda, prende quota e se ne va verso i monti.
Dalia: Un pezzo di Bruma. L'ho mandato via.
Bruno: Potevi schiacciarlo.
Dalia: Non volevo toccarlo. Andiamo, qui fa freddo.
-> verso_crinale

=== luce_nascosta
~ ascolto + 2
~ luce_con_noi = si
Dalia fa scivolare la luce nella tasca del vestito e chiude il bottone. Se è vero quello che dice Berto, vuole saperlo.
Dalia: No, niente. Mi riposavo.
Bruno: Hai la mano in tasca. Ti sei fatta male?
Dalia: Ho solo freddo alle dita.
Non è vero. Tiene una mano sul bottone, perché quella cosa non scappi. Se gli altri lo sapessero, la farebbero buttare.
-> verso_crinale

=== verso_crinale
sfondo: monte
Dalia: Mora ha detto che la campana arriva alla torre domani sera. Se partiamo subito, la prendiamo per strada.
Bruno: Passiamo dal crinale. Da lassù si vede tutta la valle.
Tea: E il batacchio che cercano?
Dalia: Se mia madre l'ha nascosto, non voleva che lo trovassero. Finché non so perché, non lo cerco nemmeno io.

=== capitolo_due
sfondo: monte
# Capitolo 2: Due fumi
Mattina, sul crinale. La strada passa sotto una torretta di legno. In cima alla torretta c'è uno specchio.
Soldato: Caporale, c'è gente sul sentiero. Faccio il segnale al carro?
Nespolo: Quanti sono?
Soldato: Quattro. Una ha il vestito della festa.
Nespolo: Allora è la campanara. L'ordine dice: se la vedi, avvisa il carro e poi fermala.
Soldato: Caporale, lo specchio è girato verso il muro.
Nespolo: E tu giralo, no? Intanto li fermo io.

=== crinale
sfondo: monte
Nespolo posa l'elmo sull'erba e si siede. I suoi si siedono con lui, sollevati.
Dalia: Il carro con la mia campana. Quando è passato?
Nespolo: Stanotte. Sei buoi e un telo grigio. Va piano, verso il passo e poi alla torre.
Bruno: Allora è vicino. Prima di sera lo prendiamo.
Nespolo: Io, se fossi in voi, correrei a casa. Stasera ne suoneranno sei.
Dalia: Sette. Ne manca una sola, la mia.
Nespolo: Sei. Ieri, dopo il tramonto, hanno staccato anche quella di Granaio.
Dalia si volta verso la valle, a cercare Granaio con gli occhi. Non fa fatica a trovarlo.

=== incrocio
sfondo: bosco
Mezzogiorno. Dal crinale si vedono due colonne di fumo. Una nera e larga, su Granaio. Una sottile, sulla strada della torre.
Tea: Quello nero non è un camino. A Granaio stanno bruciando qualcosa.
Orso: La paglia. Quando non hai una campana, per tenere lontana la Bruma accendi i fuochi. Con questo vento è una pazzia.
Dalia: E quello sottile?
Bruno: Il carro. Si sono fermati a mangiare. Se lo lasciamo andare, domani la tua campana è alla torre e non la riprendi più.
Dalia: Ma stanotte la Bruma scende, e a Granaio hanno soltanto quei fuochi.
Tea: Non possiamo fare tutte e due le cose?
Orso: Una strada va a destra e una a sinistra, ragazza. Dalia, dicci tu.
* Difendi il villaggio -> verso_granaio
* Insegui il carro -> verso_carro

=== verso_granaio
sfondo: villaggio
~ pieta + 1
Dalia: Prima le persone. La campana non brucia.
Bruno: E se domani non la ritroviamo?
Dalia: Allora domani sarò arrabbiata con me stessa. Stanotte no.
Arrivano che è già buio. Il vento ha portato i fuochi sul tetto del granaio, e tra le case scendono i lupi.
Davanti alla porta c'è un uomo solo, con una scure. Non lascia avvicinare nessuno, né lupi né persone.
Dalia: Lasciatelo a me. Se riesco ad arrivargli accanto, gli parlo.

=== granaio
sfondo: villaggio
~ villaggio_salvo = si
Alba. La Bruma si ritira tra le case, e i fuochi si spengono uno alla volta. Il granaio non ha più il tetto. La gente c'è ancora.
-> (zeno_con_noi) granaio_zeno
Orso: Quello con la scure è ferito, ma se la cava. Non ha voluto dirmi il suo nome.
-> granaio_alba

=== granaio_zeno
Zeno: L'altra sera sono venuti in quattro a staccare la campana. Ho chiesto: e stanotte? Mi hanno detto di stare tranquillo.
Dalia: E sei stato tranquillo?
Zeno: Ho dato fuoco alla paglia. Il resto l'ha fatto il vento.
Orso: Hai bruciato il granaio per paura dei lupi?
Zeno: Ho bruciato il tetto di tutti per paura dei lupi. Se cercate qualcuno con cui prendervela, sono qui.
Dalia: Cerco qualcuno che mi aiuti a riprendere due campane, la tua e la mia.
Zeno: Questo lo so fare. Mi chiamo Zeno.
-> granaio_alba

=== granaio_alba
Da un tetto scende una bambina, con una capra in braccio e la faccia nera di fumo.
Nilde: Io li ho contati tutti, i lupi. Sono passati davanti alla mia finestra e non l'hanno nemmeno guardata.
Tea: E dove andavano?
Nilde: Al campanile. Ma la campana non c'è più, e allora giravano in tondo. Come la capra quando le sposti la ciotola.
Orso: Vieni qui, piccola. Ti sei scottata le mani. Il resto lo racconti dopo.
Dalia: Solo una cosa. Hai visto un carro, con un telo grigio?
Nilde: Quello è per finta. La campana grossa l'hanno messa su una zattera, due notti fa. Sul bordo aveva un otto.
Dalia: È la mia. L'hanno mandata per fiume.
Bruno: Per fiume, alla torre si arriva in un giorno. Sarà già là.
Dalia non risponde subito. Conta i tetti che mancano, poi le persone sedute in strada.
Dalia: Allora la campana aspetterà. Questa gente no. Da noi ci sono delle mura: venite tutti ad Altacorda.
-> sosta

=== verso_carro
sfondo: monte
Dalia: Senza la campana la Bruma scenderà anche su Altacorda, e non per una notte sola. Andiamo al carro.
Tea: E Granaio?
Dalia: Se facciamo in fretta, ci arriviamo prima di notte.
Tea: Lo stai dicendo a me o a te?
Nel pomeriggio raggiungono il passo. Il carro è fermo in cima, con i soldati tutti attorno.
Tea: Quella con il fuoco in mano la conosco. È Selce, siamo cresciute insieme. Non è lì perché le piace.
Dalia: Allora devo arrivarle accanto, prima che ci arrivi una freccia.

=== carro
sfondo: monte
~ campana_presa = si
Dalia tira via il telo. La campana è piccola, e sul bordo non c'è un otto. C'è una spiga.
Dalia: Non è la mia.
-> (selce_con_noi) carro_selce
Capocarro: Certo che no. La tua è partita stanotte, per fiume. Questa strada la facciamo vedere apposta a chi ci segue.
Dalia: E questa di chi è?
Capocarro: Di Granaio. L'abbiamo staccata ieri sera.
-> carro_discesa

=== carro_selce
Selce: La tua è partita stanotte, per fiume. Questa strada la fanno vedere apposta a chi li segue.
Dalia: E questa di chi è?
Selce: Di Granaio. Mi avevano detto che gliene mandavano subito una nuova.
Tea: E tu ci hai creduto?
Selce: Mi avevano anche promesso un forno per il pane. Se mi volete, vengo con voi. Ho finito le cose a cui credere.
-> carro_discesa

=== carro_discesa
sfondo: torre
Bruno: Per fiume, alla torre si arriva in un giorno. La tua non la riprendiamo più, Dalia. Non oggi.
Dalia non lo ascolta. In fondo alla valle il sole è sceso, e il fumo nero adesso è rosso.
Bruno: Granaio. Stanotte non avevano né la campana né noi.
Dalia: Ce l'abbiamo noi, la loro campana. Girate questo carro. Andiamo!
Scendono per tutta la notte. Quando arrivano è l'alba, e i fuochi si sono spenti da soli.
-> granaio_spento

=== granaio_spento
sfondo: villaggio
A Granaio le case non hanno più il tetto. C'è soltanto una bambina, seduta davanti al campanile, con una capra.
Dalia: Dove sono tutti?
Nilde: Nel bosco. Siamo scappati quando il vento ha portato il fuoco sulle case. Io sono tornata a prendere la capra.
Tea: E i lupi?
Nilde: Mi sono passati davanti e non mi hanno nemmeno guardata. Andavano al campanile. Ma era vuoto, e allora giravano in tondo.
Orso: Vieni qui, piccola. Ti sei scottata le mani.
Nilde: Mio fratello dice che ieri quattro persone hanno visto il fumo, dal crinale, e sono andate dall'altra parte. È partito a cercarle con la scure.
Dalia: Eravamo noi.
Nilde: Lo so. Vi ho visti dal tetto.
Dalia guarda la campana sul carro. Non c'è più un campanile a cui appenderla.
Dalia: Vieni con noi ad Altacorda. Tu, la capra e gli altri.
Nilde: No. Io aspetto mio fratello. Voi andate, che siete bravi ad andare.
Le lasciano il pane e le bende. La campana torna sotto il telo, e nessuno sale sul carro: camminano tutti.
-> sosta

=== sosta
sfondo: bosco
Metà mattina. Sulla via di casa si fermano in riva al fiume. Nessuno ha dormito.
Bruno: Un'ora, non di più. Dobbiamo passare il ponte della segheria: è l'unico che regge un carro.
Dalia: Un'ora. Poi, a casa.
-> citta_fiume

=== citta_fiume
sfondo: bosco
Mezzogiorno. Le seghe si sentono prima ancora di vedere il ponte.
Tea: Quello è il Bosco Vecchio, l'ultimo. Casa mia è là dentro, sul faggio più alto.
Dalia: La vedo da qui.
Tea: Appunto. Fino a ieri, da qui, non si vedeva.
Vanni li aspetta davanti al ponte, con le braccia incrociate.
-> (paga_presa) vanni_rancore
-> vanni_amico

=== vanni_amico
Vanni: La campanara! L'altro giorno la mia squadra ha avuto la paga, grazie a te. Perciò ti parlo chiaro, invece di gridare.
-> vanni_patto

=== vanni_rancore
Vanni: La campanara. L'altro giorno mio figlio mi ha chiesto perché non c'era la cena. Gli ho detto che eri passata tu.
Dalia: Mi dispiace, Vanni.
Vanni: Il dispiacere non si mangia. Ma oggi ho un guaio più grosso di te.
-> vanni_patto

=== vanni_patto
Vanni: Stanotte la Bruma è uscita da quegli alberi. Mancano due dei miei.
Orso: Mancano come?
Vanni: Abbiamo trovato gli stivali. Tra poche ore è di nuovo buio. Se buttiamo giù il bosco, non ha più da dove uscire.
Tea: Se lo buttate giù, in tutta la valle non resta più un bosco.
Vanni: Ma restiamo noi, ragazza.
Dalia guarda Tea, poi gli uomini di Vanni. Qualcuno ha l'età di Berto.
* Aiutali ad abbattere il bosco -> bosco_taglia
* Mettiti davanti agli alberi -> bosco_difendi
* Chiedi perché proprio adesso -> bosco_chiedi

=== bosco_taglia
~ taglio = si
Dalia: Due uomini non sono tornati. Non posso dire agli altri di aspettare il terzo.
Tea: È casa mia, Dalia.
Dalia: Lo so. Ad Altacorda ce n'è una anche per te.
Tea: Non è la stessa cosa, e lo sai. Dammi una scure. Se il mio faggio deve cadere, lo butto giù io.
Cadono i primi alberi. Poi dal bosco, in pieno giorno, comincia a uscire la nebbia.
-> segheria

=== bosco_difendi
~ difesa_bosco = si
~ ascolto + 1
Dalia: No. Questo lo lasciate in piedi.
Vanni: E stanotte, ai miei uomini, che cosa dico?
Dalia: Di venire ad Altacorda. Dietro le mura c'è posto.
Vanni: E con quale paga? Se stasera il bosco è ancora lì, il Reggente non ci dà un soldo.
Tea: Dalia, si sono fermati. Stanno posando le seghe.
Bruno: Posano le seghe, sì. E prendono le scuri.
-> segheria

=== bosco_chiedi
~ domanda = si
~ ascolto + 1
Dalia: Questo bosco è qui da sempre. Perché lo tagliate proprio adesso?
Vanni: C'è scritto sul contratto. «Abbattere il Bosco Vecchio, perché la Bruma non vi trovi riparo.» Con il timbro.
Dalia: E sotto il timbro c'è una data. È di un mese fa.
Vanni: E allora?
Dalia: Un mese fa le campane erano otto, e la Bruma stava oltre i monti. Come faceva il Reggente a sapere che sarebbe arrivata qui?
Vanni rilegge il foglio, due volte. Dietro di lui un uomo vestito di grigio chiude un registro.
Bilancia: I contratti non si leggono, capomastro. Si eseguono. Soldati, a me!
-> segheria

=== segheria
sfondo: bosco
-> (taglio) segheria_taglio
-> (domanda) segheria_domanda
-> segheria_difesa

=== segheria_taglio
~ bosco_tagliato = si
~ rintocchi + 100
Il faggio di Tea cade per ultimo. Dentro il tronco cavo ci sono centinaia di fili grigi, intrecciati come un nido.
Dalia: Che cos'è?
Orso: Un vespaio vecchio. Lascia stare.
Tea: Ci ho dormito accanto per otto anni. Non erano vespe.
Vanni: Stanotte i miei dormono. Tieni, cento rintocchi: ve li siete guadagnati. E il ponte è vostro.
Tea raccoglie dall'erba una tazza, l'unica cosa rimasta intera. La mette nello zaino e passa il ponte per prima.
-> verso_ceneri

=== segheria_difesa
~ bosco_salvo = si
Vanni si siede su un tronco. I suoi uomini non guardano né lui né Dalia.
Dalia: Venite con noi. Dicevo davvero, delle mura.
Vanni: E domani? Tu difendi gli alberi e poi vai a casa. Io, a casa, ci devo portare la paga.
Dalia: Che cosa posso fare?
Vanni: Oggi hai già fatto. Passa, il ponte è aperto.
Tea aspetta di essere dall'altra parte, prima di parlare.
Tea: Nessuno l'aveva mai fatto, per quegli alberi. Volevo dirtelo.
Dalia: Dimmelo domattina, se quegli uomini ci sono ancora.
-> verso_ceneri

=== segheria_domanda
~ bosco_salvo = si
~ data_contratto = si
Vanni: Un mese. E io a cercare la Bruma dietro ogni albero.
Dalia: Il Reggente sapeva che sarebbe scesa. È lui che toglie le campane.
Bruno: Attenta. Questa è un'accusa.
Dalia: No. È una data.
Vanni: Per oggi le seghe stanno ferme. Ma i miei due uomini non sono tornati, e questo non è scritto su nessun foglio.
Tea: Grazie, Vanni.
Vanni: Non l'ho fatto per te. Passate, prima che ci ripensi.
-> verso_ceneri

=== verso_ceneri
sfondo: villaggio
~ sei_campane = si
Tramonto. Oltre il ponte c'erano i pascoli. Adesso è tutto nero, e la cenere è ancora calda.
Bruno: Questo non è un incendio. I bordi sono dritti: hanno bruciato con ordine.
Tea: Un altro posto dove la Bruma non deve trovare riparo.
Da lontano cominciano le campane. Nessuno parla, finché non finiscono.
Dalia: Sei. Quattro giorni fa erano otto.
Orso: Dalia. Guarda la cenere.
La cenere si muove. E non c'è un filo di vento.
-> ceneri

=== ceneri
sfondo: villaggio
Oltre la collina c'è una casa sola, con la luce accesa. Un vecchio apre la porta prima che bussino.
Tullio: Venite dentro. Quelli girano da ieri, da quando i soldati hanno bruciato i pascoli.
Dalia: I lupi? E voi state bene?
Tullio: Io e trenta pecore. Non hanno mai nemmeno bussato.
Tea: Come a Granaio. Passano davanti alle case e tirano dritto.
Bruno: Vanno dove c'è una campana. O dove c'era.
Dalia: Ha senso. Le campane li fermano. Se vuoi prendere una valle, prima togli di mezzo chi ti ferma.
Tea: Allora sono in due, a togliere le campane. La Bruma e il Reggente.
Per un momento si sente soltanto il fuoco nel camino.
Bruno: Vuoi dire che sono d'accordo?
Tea: Voglio dire che vanno a prendere le stesse cose.
Orso: E gli uomini di Vanni? Quelli non erano campane.
Nessuno sa rispondere. Tullio riempie le borracce, e indica la strada più corta per il ponte.
-> (luce_con_noi) ceneri_luce
-> verso_lanterne

=== ceneri_luce
Gli altri escono. Dalia resta indietro e sbottona la tasca. La luce c'è ancora. Tra la cenere scottava, adesso è tiepida.
Dal buio esce un lupo. È a tre passi da lei, e la spada è appoggiata al muro.
Il lupo guarda la luce. Poi si siede, come un cane davanti a una porta. E la nebbia se lo riprende.
Orso: Dalia? Vieni?
* Chiama Orso e fagli vedere la luce -> luce_detta
* Abbottona la tasca e non dire niente -> luce_taciuta

=== luce_detta
~ luce_detta = si
~ ascolto + 1
Orso guarda la luce e si appoggia al muro. Sembra più vecchio di stamattina.
Orso: Da quanto tempo ce l'hai?
Dalia: Dalla cappella. Berto dice che lì dentro c'è la gente che la Bruma si è portata via. È vero?
Orso: No. Non è vero.
Dalia: Allora che cos'è?
Orso: Tienila al caldo e non mostrarla a nessuno. Il resto te lo dirò, ma non stanotte.
Dalia: Perché non stanotte?
Orso: Perché dopo non vorrai più parlarmi, e prima voglio portarti a casa.
-> verso_lanterne

=== luce_taciuta
Dalia: Arrivo! Avevo un sasso nella scarpa.
Orso le guarda le scarpe, poi la tasca. Non dice niente.
-> verso_lanterne

=== verso_lanterne
sfondo: torre
Notte. Dalla strada si vede il ponte di Altacorda. È pieno di lanterne.
-> (gerbo_a_casa) gerbo_avvisa
~ gerbo_nemico = si
Gerbo: Sono loro, capitana! Quelli che hanno preso d'assalto il mio ponte!
-> amalia

=== gerbo_avvisa
Da un cespuglio esce Gerbo, senza elmo e con una cesta di cipolle.
Gerbo: Ssst! Sul ponte c'è la capitana Amalia, con la sua squadra. Cerca te.
Dalia: Tu non dovevi tornare a casa?
Gerbo: Ci sono tornato. Abito lì. Le ho detto che eravate passati dal mulino, e ha mandato i suoi più grossi a controllare.
Bruno: Allora ne ha meno sul ponte. Grazie, Gerbo.
Gerbo: Grazie di che cosa? Io sono qui per le cipolle.
-> amalia

=== amalia
Una donna in armatura viene avanti da sola, fino a metà del ponte.
Amalia: Dalia di Altacorda. Sono la capitana Amalia. Il Reggente ti invita alla torre. Sarai trattata bene.
Dalia: Prima mi ruba la campana, e poi mi invita?
Amalia: Con il bronzo di tutte ne sta facendo una sola. Suonerà una volta, e della Bruma non resterà niente. Gli serve una brava campanara.
Dalia: E fino a quel giorno? Stasera ne ho contate sei.
Amalia: Fino a quel giorno si tiene duro. Lo chiedo a te come lo chiedo ai miei.
Dalia: Dietro di te c'è casa mia, senza campana, ed è notte. Fammi passare.
Amalia: Prima vieni con me. È un ordine, e gli ordini io li porto a termine.
-> lanterne

=== lanterne
sfondo: torre
~ amalia_vista = si
Amalia si toglie l'elmo. Dal fiume sale la nebbia, e i suoi soldati si stringono attorno alle lanterne.
Dalia: Perché ci credi tanto, a quella campana?
Amalia: Mio figlio si chiamava Elio. Aveva sette anni. Una sera ha sentito bussare, e ha aperto.
Dalia: Chi era?
Amalia: La Bruma. Quando sono arrivata alla porta, c'era soltanto la nebbia.
Tea: Ma non guardano le case. Passano oltre.
Amalia: La mia l'hanno guardata.
Tea abbassa gli occhi. Amalia si rimette l'elmo.
Amalia: Dirò al Reggente che ti ho trovata e che avevi da fare. Posso dirlo una volta sola.
-> (villaggio_salvo) rientro_gente
-> rientro_campana

=== rientro_gente
sfondo: villaggio
Quelli di Granaio entrano ad Altacorda uno alla volta. Nonna Ghisa sta sulla porta, con una pentola in mano.
Nonna Ghisa: Quanti sono?
Dalia: Tutti.
Nonna Ghisa: Allora metto su anche l'altra pentola.
-> campanile_vuoto

=== rientro_campana
sfondo: villaggio
Berto aiuta a spingere il carro sotto il campanile. Poi vede la spiga sul bordo.
Berto: Questa non è la nostra.
Dalia: È quella di Granaio.
Berto: E quelli di Granaio dove sono?
Dalia non risponde. Berto rimette il telo sulla campana, piano, come si copre uno che dorme.
-> campanile_vuoto

=== campanile_vuoto
sfondo: torre
Dalia sale fino al gancio vuoto. Giù in piazza, il lampione del Reggente è l'unica luce accesa.
-> (luce_con_noi) campanile_luce
Berto: Domani ne montano altri dieci. Dicono che con quelli non serviranno più le campane.
Dalia: Chi lo dice?
Berto: C'è scritto sulle casse. Strane, quelle casse. Hanno dei buchi nel coperchio.
Dalia: Per far passare l'aria.
Berto: E a che cosa serve l'aria, a un lampione?
-> arrivo

=== campanile_luce
Dalia sbottona la tasca e apre la mano. La luce si riaccende piano, come se si svegliasse.
Dalia: Se sei qualcuno, batti.
La luce batte. Una, due, tre volte.
Dalia: Tre. Come le tacche di mia madre, sul muro della cappella.
Giù in piazza, il lampione si spegne e si riaccende. Una, due, tre volte.
-> arrivo

=== arrivo
sfondo: villaggio
# Capitolo 3: Altacorda
~ a_casa = si
Mattina ad Altacorda. Il gancio del campanile è ancora vuoto, ma qualcuno ci ha tolto le ragnatele.
Berto: Ieri sera ne ho contate sei. Stanotte hanno staccato anche quella del Mulino Vecchio. Stasera saranno cinque.
Dalia: E noi siamo qui a guardare un gancio.
Bruno: Noi siamo qui a dormire. Un giorno solo. Nessuno ha mai salvato una valle con gli occhi chiusi.
-> (villaggio_salvo) arrivo_gente
Berto: La campana di Granaio è sotto il telo. Ildegarda dice che in un'ora la appende al posto della nostra.
Dalia: Non è nostra.
Berto: E di chi è, se a Granaio non c'è più nessuno?
Dalia: Di una bambina con una capra. Finché non viene a prenderla, resta sotto il telo.
-> arrivo_lampioni

=== arrivo_gente
Nonna Ghisa: Quelli di Granaio sono trentuno, e i materassi sono venti. Li ho messi in fila per altezza.
Dalia: I materassi?
Nonna Ghisa: La gente. I piccoli dormono di traverso. E la capra dove le pare.
-> arrivo_lampioni

=== arrivo_lampioni
In piazza c'è un uomo vestito di grigio, con un registro. Misura le strade a passi, e a ogni dieci fa una crocetta per terra.
-> (domanda) arrivo_bilancia
Dalia: Che cosa sta facendo?
Bilancia: Ispettore Bilancia, opere pubbliche. Dieci lampioni nuovi, dono del Reggente. Uno per crocetta.
-> arrivo_dono

=== arrivo_bilancia
Dalia: Lei! Come ha il coraggio di farsi vedere qui?
Bilancia: Alla segheria ero in servizio. Anche qui sono in servizio. Dieci lampioni nuovi, dono del Reggente.
-> arrivo_dono

=== arrivo_dono
Dalia: Non li abbiamo chiesti.
Bilancia: Infatti è un dono. Il carro arriva oggi pomeriggio. Con questi, le campane non vi serviranno più.
Berto: E se il carro non arriva prima di sera?
Bilancia: I carri della torre arrivano sempre.
-> citta_rifugio

=== citta_rifugio
sfondo: villaggio
Pomeriggio. Il carro dei lampioni non è arrivato. Dal bosco sotto le mura sale un grido, poi un altro.
Tea: Lupi. In pieno giorno, sulla strada della torre.
Bruno: Quelli sul carro sono soldati del Reggente. Potremmo anche arrivare tardi.
Dalia: Sono uomini su un carro, Bruno. Prendi lo scudo.
-> casse

=== casse
sfondo: bosco
I soldati del carro si alzano uno alla volta. Hanno le ginocchia sbucciate, e nient'altro.
Dalia: Siete stati fortunati.
Soldato: Non ci hanno nemmeno guardati! Volevano le casse. Le graffiavano e piangevano, come cani fuori da una porta.
Tea porta una cassa rotta. Dentro c'è un lampione con il vetro spaccato. È spento.
Tea: Quando si è rotto è uscita una luce. È volata nel bosco, e metà dei lupi le è corsa dietro.
-> (luce_con_noi) casse_tasca
Dalia: Orso, che cosa c'è dentro un lampione?
Orso: Luce.
Dalia: Questo lo vedo.
Orso: Allora per oggi ne sai quanto basta. Rimettete il coperchio.
-> casse_ritorno

=== casse_tasca
Dalia si mette una mano sulla tasca. Quella che porta lei è uguale.
-> (luce_detta) casse_promessa
Dalia: Orso, che cosa c'è dentro un lampione?
Orso: Luce. E adesso rimettete il coperchio.
-> casse_ritorno

=== casse_promessa
Dalia: Orso. Avevi detto che me lo spiegavi a casa. Siamo a casa.
Orso: Domani.
Dalia: È quello che si dice ai bambini.
Orso: Ai bambini si dice così quando si ha paura, Dalia. Domani.
-> casse_ritorno

=== casse_ritorno
Bruno: Prima le campane, adesso le luci. La Bruma ruba tutto quello che la tiene lontana.
Tea: O si riprende qualcosa.
Bruno: Che cosa?
Tea: Non lo so. Ma io, quando rubo, non piango.
-> allarme

=== allarme
sfondo: villaggio
Sera. Suonano cinque campane. Poi il vento cambia, e porta odore di pece.
Tea: Torce, sulla strada nord. Tante. E marciano al passo.
Orso: Soldati del Reggente. Vengono a prendersi anche il gancio?
Bruno: Vengono a prendere Dalia. Amalia poteva coprirci una volta sola. Quella volta è finita.
-> (villaggio_salvo) allarme_selce
-> allarme_zeno

=== allarme_selce
-> (selce_con_noi) assedio
Tea: C'è una fuochista con loro. È Selce, siamo cresciute nella stessa strada. Quella non brucia case, Dalia. Parlale.
-> assedio

=== allarme_zeno
-> (zeno_con_noi) assedio
Bruno: Non sono solo soldati. C'è un uomo di Granaio, con una scure. Non marcia con loro: li usa come strada.
Dalia: Il fratello di Nilde. Mi cercava. Ha ragione a essere qui. Fatemi arrivare fino a lui.
-> assedio

=== assedio
~ citta_difesa = si
All'alba i soldati si ritirano. Sulle mura c'è chi ride, chi piange e chi ha già cominciato a spazzare.
-> (villaggio_salvo e selce_con_noi) dopo_selce
-> (campana_presa e zeno_con_noi) dopo_zeno
-> bandiera

=== dopo_selce
Selce: Mi avevano detto di dar fuoco al granaio. Un altro. Ho finito le scuse per farlo.
Tea: Sei in ritardo di sei anni.
Selce: Lo so. Ho portato il pane.
-> bandiera

=== dopo_zeno
Zeno: Vi ho visti dal tetto, quel giorno. Quattro schiene, dietro a un carro. Mia sorella è viva perché corre forte.
Dalia: Non ho una scusa. Ho una campana che è vostra, e un posto a tavola.
Zeno: Comincio dal posto a tavola.
-> bandiera

=== bandiera
Con il sole arriva una donna sola, a piedi, con un fazzoletto bianco legato alla lancia. È Amalia.
Amalia: Ho nove feriti sotto le vostre mura. Vi chiedo di lasciarmeli riprendere.
Dalia: Li ha mandati lei?
Amalia: No. Ho detto al Reggente che avevi da fare. Lui ha mandato altri, di notte, e a me non ha detto niente.
Orso: Due non si possono spostare. Li ho già messi alla locanda.
Amalia: Allora resto anch'io. I miei non li lascio in casa d'altri.
Nonna Ghisa: Un letto c'è. Ma la lancia sta fuori dalla porta, come gli stivali.
Amalia appoggia la lancia al muro. In quel momento Berto attraversa la piazza di corsa.
Berto: Pìo non si trova! Stanotte ho visto aperta la botola sotto il campanile. Credevo fosse il vento.
Dalia: Da piccola ci andavo anch'io. Mia madre si arrabbiava soltanto per quello. Prendete una lanterna!
-> fogne

=== fogne
sfondo: sala
Mora fa segno ai suoi di raccogliere le pale.
Mora: Tutta una battaglia sopra, per farmi scavare in pace qui sotto. E non c'è niente nemmeno qui.
Dalia: Perché mia madre avrebbe nascosto quel batacchio?
Mora: Bella domanda. Quando la fai alla torre, tutti hanno qualcosa da fare in un'altra stanza.
Se ne va per il canale, con l'acqua alle ginocchia. In fondo alla galleria Pìo è seduto davanti a un muro.
Pìo: Mi ero perso, ed era tutto buio. Poi una luce piccola mi ha fatto strada. Ha bussato, e io ho bussato.
Dalia: Bussato come?
Pìo: Tre volte. Adesso siamo amici.
Tea alza la lanterna. Il muro è dipinto, da una parte all'altra.
-> muro

=== muro
~ muro_visto = si
È la valle, con lo stesso fiume e gli stessi monti. Ma non c'è una casa, né un campanile. Ci sono prati, e migliaia di puntini gialli.
Dalia: È qui. È Altacorda, prima.
Bruno: Prima di che cosa?
Dalia: Prima di noi, credo.
Accanto a ogni prato c'era un nome, e tutti i nomi sono stati grattati via. Qualcuno, con un gesso, ne ha riscritto uno.
Dalia: «Prato Tondo». È la scrittura di mia madre. E sotto ci sono tre tacche.
Tea: Conosceva il nome di un posto che nessuno nomina più.
Orso: Il bambino ha freddo. I muri vecchi si guardano un'altra volta.
Pìo si tira su il cappuccio, anche se non piove. Per tutte le scale lo tiene chiuso con due mani.
-> citta_giorno

=== citta_giorno
sfondo: villaggio
Sera. Dalle mura contano le campane. Uno, due, tre, quattro. Aspettano ancora un po', per sicurezza.
Berto: Quattro. I lampioni però sono accesi. Fanno una luce che sembra luna.
Amalia: Funzionano. Alla torre ne abbiamo cento, e la Bruma non è mai entrata.
Tutti i lampioni della piazza tremano insieme. Poi si voltano, come fiammelle in una corrente d'aria, verso il campanile.
Tea: La nebbia. Non viene dalle mura. Viene su dalla botola.
Amalia: Datemi la lancia.
Dalia: È fuori dalla porta, accanto agli stivali.
Amalia: Allora aprite quella porta. Questi li conosco.
~ amalia_con_noi = si
-> rovi

=== rovi
sfondo: villaggio
~ rovi_in_citta = si
L'alba ci mette tanto. Quando arriva, in piazza ci sono tre lenzuola.
Berto: Due sono i lampionai del carro. Erano qui da ieri. Non so nemmeno come si chiamavano.
Dalia: E il terzo?
Berto: Il Conta. Stanotte ha fatto l'appello in cantina, e ne mancava uno. È uscito a cercarlo.
Il registro è ancora aperto. L'ultima riga è scritta a matita. «Berto. È in piazza, senza cappotto. Vado a prenderlo.»
Berto: Era venuto per me.
Dalia si siede accanto a lui. Dopo un po' prende la matita.
~ registro = si
Dalia: Come si chiamava davvero?
Nonna Ghisa: Fedele. Trent'anni che ci chiede il nome, e nessuno gli ha mai chiesto il suo.
Dalia lo scrive in fondo alla pagina. Poi chiude il registro, e lo tiene lei.
Amalia: Hanno bussato, prima di entrare. Bussano sempre. Adesso lo sapete anche voi.
-> processo_folla

=== processo_folla
Sono ancora tutti in piazza, quando il cappuccio di Pìo si mette a brillare.
Mastra Ildegarda: Ne ha una addosso! Una di quelle!
Qualcuno la fa cadere e la chiude sotto una ciotola di vetro. È grande come un seme. Batte contro il bordo, piano.
Pìo: Lasciatela! Non è stata lei! Stanotte era con me, sotto il letto. Aveva paura anche lei!
Bilancia: La consegnate a me, per favore. È materiale della torre.
Mastra Ildegarda: La consegno alla mia incudine. Fedele era amico mio.
Amalia: Basta un colpo. Non sente niente.
Ildegarda alza il martello. Poi si ferma, e guarda Dalia. La guardano tutti.
* Mettiti davanti alla ciotola -> luce_difendi
* «Chi di voi l'ha vista fare del male?» -> luce_chiedi
* (luce_con_noi) Apri la tasca, e mostra la tua -> luce_mostra
* Non dire niente -> luce_lascia

=== luce_difendi
~ luce_difesa = si
~ ascolto + 2
Dalia: No.
Mastra Ildegarda: Togliti, Dalia. Fedele è sotto quel lenzuolo.
Dalia: Lo so. Se bastasse questo a farlo alzare, il martello lo terrei io.
Ildegarda guarda il martello, come se fosse di un'altra persona. Lo posa per terra.
Bilancia: Allora la prendo io. Soldati, sgomberate la piazza!
-> processo

=== luce_chiedi
~ luce_difesa = si
~ ascolto + 1
~ pieta + 1
Mastra Ildegarda: Che domanda è? È una di loro.
Dalia: Ti ho chiesto se l'hai vista. Lei, questa. Qualcuno l'ha vista?
In piazza non risponde nessuno. Ognuno guarda quello accanto.
Nonna Ghisa: Io ho visto lui, sotto il letto, che le raccontava una storia per farla smettere di tremare.
Bilancia: Tutto molto toccante. Ma è materiale della torre, e lo porto via. Soldati!
-> processo

=== luce_mostra
~ luce_difesa = si
~ luce_mostrata = si
~ ascolto + 3
Dalia apre la mano. La luce che teneva in tasca si alza di un dito, e resta lì.
Bruno: Dalia. Da quanto tempo?
Dalia: Da quando siamo partiti. Ha dormito accanto a me ogni notte. Se uccidono tutte, io perché sono qui?
Le due luci si vedono attraverso il vetro. Battono insieme, tre volte. La piazza fa un passo indietro.
Bilancia: Due. Sono due. Materiale della torre sottratto e nascosto. Soldati!
-> processo

=== luce_lascia
~ luce_lasciata = si
Dalia apre la bocca. Pensa a Fedele, a Berto, a tutti quegli occhi. E non dice niente.
Pìo: Dalia! Diglielo tu!
Sotto la ciotola la luce batte tre colpi. Aspetta. Ne batte altri tre.
Il martello cade una volta sola.
Per un momento c'è un gran silenzio. Poi, dalla porta grande, arriva un ululato.
-> processo

=== processo
sfondo: villaggio
-> (luce_difesa) tanti_arriva
~ piazza_muta = si
L'ultimo lupo si trascina fino all'incudine. Annusa i pezzi di vetro. Si sdraia lì accanto, e si scioglie.
Bruno: Non ci ha attaccati. Eravamo noi, in mezzo.
Dalia: Pìo. Mi dispiace.
Pìo: Mi aveva riportato a casa.
Dalia: Lo so.
Pìo: No. Se lo sapevi, lo dicevi.
Amalia raccoglie il vetro con le mani, un pezzo alla volta. Non spiega perché.
Amalia: Vengo con voi. Alla torre ho una domanda da fare, e qui non riesco più a stare.
-> consiglio

=== tanti_arriva
Dalia solleva la ciotola. La luce non scappa. Dalla botola, dagli orti, dai tetti, ne arrivano altre. Dieci, cento, tutte piccole.
Sulla fontana c'è il mantello di Berto. Le luci ci entrano dalle maniche, e il mantello si alza in piedi.
Berto: Quello è il mio!
Tanti: Freddo. Fuori è freddo. Scusa.
Dalia: Parli.
Tanti: Parliamo. Poco. Impariamo.
Dalia: Come ti chiami?
Tanti: Quanti?
Pìo: Tanti!
Tanti: Tanti. Sì. È bello, averne uno.
Amalia ha ancora la lancia in mano.
Amalia: Stanotte eravate voi?
Tanti: No. I Rovi. Erano noi, prima. Poi arrabbiati. Tu e la torre siete uguali?
Amalia non risponde, ma abbassa la lancia di un palmo.
Dalia: Tanti, perché venite qui, ogni sera? Che cosa volete?
Tanti: Casa.
Dalia: E dov'è, casa vostra?
Il mantello guarda in basso, e con la manica indica le pietre della piazza. Orso si alza e se ne va, senza prendere la borsa.
-> tanti_parola

=== tanti_parola
~ tanti_con_noi = si
Tanti: C'è una parola che ci manca. Quando suona la campana, uno di noi… Come si dice?
Dalia: Scappa? Si spaventa?
Tanti: No. Un'altra parola. Non ce la dice nessuno.
Dalia cerca Orso con gli occhi. Orso è già in fondo alla strada.
Dalia: La cerchiamo insieme. Resta con noi.
Amalia: Resto anch'io. Qualcuno deve tenerlo d'occhio.
Tanti: Tenere d'occhio. È come tenere per mano?
Amalia: No. Ma cammina davanti a me, così non ti perdi.
-> consiglio

=== consiglio
sfondo: villaggio
Nel pomeriggio arriva un messo della torre, solo e disarmato. Ha una borsa di denaro e una lettera con il timbro.
Messo: Il Reggente è addolorato per l'altra notte. Offre una tregua, il denaro per i danni e un invito a cena per la campanara.
Tea: Prima ci manda le torce, poi la cena.
Messo: Dice che c'è una campana nuova, e che vorrebbe un parere da chi se ne intende.
Bruno: Se entriamo da invitati, nessuno ci ferma alla porta. Lo dico, e non ne vado fiero.
Orso: Oppure restiamo qui, Dalia. Potremmo anche restare qui.
Tutti guardano Dalia. Nessuno, stavolta, prova a contare per lei.
* Accetta la tregua e il denaro -> tregua
* Rimanda indietro il messaggero -> guerra
* (legame_bruno_dalia >= 2) Bruno, tu in quella torre ci hai vissuto. Che cosa non ci stai dicendo? -> confessione

=== tregua
~ tregua = si
~ rintocchi + 120
Dalia: Prendiamo il denaro, serve per i tetti. E digli che a cena ci vengo, con tutti i miei.
Tea: Questa non è una tregua. È una bugia con il timbro.
Dalia: Lo so. Me la porto io.
-> citta_vigilia

=== guerra
~ guerra = si
~ pieta + 1
Dalia: Di' al Reggente che Altacorda non è in vendita. Ci vado io da lui, quando dico io. E adesso siediti e mangia.
Il messo mangia in silenzio. Alla porta si volta, come se volesse dire grazie, e invece saluta da soldato.
-> citta_vigilia

=== confessione
~ guerra = si
~ sa_tutto = si
Bruno: Montavo la guardia alla campana nuova. Di notte, da dentro il bronzo, qualcuno batteva tre colpi. Come chi bussa.
Dalia: E tu?
Bruno: Una volta ho risposto. Ha smesso per un mese. Credo che gli bastasse sapere che c'era qualcuno.
Dalia: Allora non andiamo a cena. Andiamo ad aprire.
-> citta_vigilia

=== citta_vigilia
sfondo: villaggio
È l'ultima sera ad Altacorda. Al tramonto salgono tutti sulle mura, a contare.
Aspettano a lungo. Non suona niente.
Berto: Zero.
Qualcuno ha appeso una pentola di rame sopra la porta. Quando tira vento, la si sente fino in piazza.
-> porte_torre

=== porte_torre
sfondo: monte
# Capitolo 4: La torre muta
Mattina. Dalle mura si vede tutta la strada. Prima la miniera, poi le vetrerie, e in fondo la torre.
Berto: E se non torni?
Dalia: Allora stasera suoni tu.
Berto: Che cosa suono?
Dalia: La pentola. L'importante è che qualcuno conti.
-> (tregua) via_tregua
Bruno: Dalla strada ci vedrebbero. La miniera passa sotto il monte, ed esce accanto alle vetrerie.
Tea: E chi la sorveglia?
Bruno: Gente che ha sempre guardato verso fuori. Noi arriviamo da dentro.
-> miniera

=== via_tregua
Il messo li aspetta con un carro coperto e i cuscini.
Messo: Il Reggente desidera che lungo la strada vediate la miniera. È il nostro vanto.
Bruno: Quando ero di guardia, la miniera non si poteva nemmeno nominare.
Messo: Adesso siete ospiti. Agli ospiti si mostra tutto.
Tea: Tutto quello che ha pulito stamattina.
-> miniera

=== miniera
sfondo: monte
Vicino all'uscita ci sono due uomini, con un piccone in mano e i piedi nudi.
Rocco: Vi manda Vanni?
Dalia: Voi siete i due della segheria! Vanni ha trovato i vostri stivali. Vi crede morti.
Rocco: Gli stivali ce li hanno tolti loro. Scalzi, sulla ghiaia, non si scappa.
Bruno: Loro chi?
Rocco: I soldati. Quella notte li abbiamo visti uscire dal bosco con delle casse. Brillavano. Ci hanno detto: da oggi lavorate qui.
-> (bosco_tagliato) miniera_bosco
Tea: Vanni voleva buttare giù un bosco intero, per loro due.
Dalia: E non era stata la Bruma.
-> miniera_nidi

=== miniera_bosco
Tea: Il mio bosco. L'abbiamo buttato giù per loro due.
Dalia: Tea.
Tea: Sono contenta che siano vivi. Lo sono davvero. Dammi solo un minuto.
-> miniera_nidi

=== miniera_nidi
Dietro i due uomini la roccia è piena di buchi tondi, lisci come tazze. Sono foderati di fili grigi. Tutti vuoti.
-> (tanti_con_noi) miniera_tanti
Tea: Sono nidi. Ci dormiva qualcuno, d'inverno. Migliaia.
Dalia: E poi sono arrivati i picconi.
-> (luce_lasciata) rovo_arriva
-> citta_miniera

=== miniera_tanti
Tanti entra in uno dei buchi con una manica. Ci sta giusto.
Tanti: Questo. Questo era di uno che cantava.
Dalia: Dormivate qui?
Tanti: L'inverno. Poi hanno cominciato a bussare con il ferro. Noi abbiamo risposto. Non era quel tipo di bussare.
Dalia: E dove siete andati?
Tanti: Giù. Da voi.
-> citta_miniera

=== rovo_arriva
Dal nido più grande esce una spina, poi un braccio, poi un mantello di rovi. Tutti prendono le armi.
Rovo: Tu sei quella che è stata zitta.
Dalia: Sì.
Rovo: Almeno non dici che ti dispiace. Quelli che gli dispiace sono i peggiori.
Dalia: Che cosa vuoi?
Rovo: La torre. Tengono i nostri nel vetro. Voi andate lì. È la stessa strada.
Amalia: Quello ha ucciso Fedele. E due ragazzi di vent'anni. E mio figlio.
Rovo: Sì. E tu, donna di ferro, li conti i nostri? Fallo. Poi facciamo cambio.
* Lascialo venire -> rovo_si
* Mandalo via -> rovo_no

=== rovo_si
~ rovo_con_noi = si
~ ascolto + 1
Dalia: Fino alla torre. Se tocchi qualcuno dei miei, ti fermo io.
Rovo: Se suoni, ti fermiamo noi.
Amalia: Io cammino dietro di lui. Tutto il tempo.
Dalia: Va bene.
Amalia: Non va bene. Ma ci cammino.
-> citta_miniera

=== rovo_no
Dalia: No. Fedele è morto ieri, davanti a casa nostra. Non ti voglio vicino.
Rovo: Giusto. Anche noi non ti vogliamo vicino. Eppure ogni sera ci sei.
Dalia: Che cosa vuol dire?
Rovo: Chiedilo al vecchio.
Le spine rientrano nella roccia. Orso sta guardando la borsa delle bende, che è chiusa.
-> citta_miniera

=== citta_miniera
sfondo: monte
Notte. È la seconda sera senza nemmeno una campana, la seconda in tre secoli. Nessuno riesce a dormire, in tutto quel silenzio.
All'alba i due boscaioli partono verso casa, con gli stivali di riserva di Bruno. Gli altri salgono verso i camini delle vetrerie.
-> vetrerie_porta

=== vetrerie_porta
sfondo: sala
Dentro fa caldo come d'estate. Ci sono scaffali fino al soffitto, e su ogni scaffale centinaia di vasi pieni di luce.
Opale: Benvenuti! Maestro Opale, vetraio del Reggente. Non toccate niente, che scotta. Anche se è freddo.
Dalia: Come funziona un lampione?
Opale: Vetro mio, luce loro. Una luce dura una stagione. Poi si stanca, e si cambia.
Dalia: Si cambia con che cosa?
Opale: Con una nuova. Ne abbiamo la cantina piena.
Dalia appoggia la mano su un vaso. La luce batte tre colpi. Poi lo fanno anche le altre, uno scaffale dopo l'altro.
Dalia: Sono vive.
Opale: Sono accese. È diverso.
Dalia: Apra questi vasi.
Opale: Ah. Siete di quelli. Ragazzi! Chiudete la porta!
-> vetrerie

=== vetrerie
sfondo: sala
-> (lino_con_noi) vetrerie_lino
-> vetrerie_conto

=== vetrerie_lino
Lino: Questo vaso l'ho soffiato io. Il giorno del mio compleanno. Ero così orgoglioso.
Dalia: Quando l'hai capito?
Lino: Una sera ne ho sentita una cantare. Ho chiesto al maestro se le luci cantano. Ha detto: è il vetro che si raffredda.
Lino: Ci ho creduto per altri due mesi. Era comodo.
-> vetrerie_conto

=== vetrerie_conto
Opale si siede su una cassa e si asciuga la fronte. Non sembra un uomo cattivo. Sembra uno stanco.
Opale: Prima di fare gli eroi, guardate quelle boccette là in fondo.
Dalia: Che cosa sono?
Opale: Medicine. Per la tosse d'inverno. Si cuociono solo con questo calore, con la legna vengono acqua sporca.
Dalia: Orso, è vero?
Orso: È vero. Le hai prese anche tu, a sei anni. Senza, quell'inverno non lo passavi.
Opale: Aprite i vasi, su. E poi andate a dirlo voi, alle madri.
Le luci hanno smesso di battere. Aspettano.
* Apri tutti i vasi -> vasi_aperti
* Salva prima le medicine già pronte, poi apri i vasi -> vasi_meta
* Lascia tutto com'è -> vasi_chiusi

=== vasi_aperti
~ vasi_aperti = si
~ ascolto + 2
Dalia rompe il primo vaso con l'elsa. Gli altri li aprono tutti insieme, scaffale dopo scaffale.
Le luci salgono piano verso il camino. Prima di uscire, ognuna si ferma un momento davanti a Dalia.
Orso: E a gennaio, quando tossiscono?
Dalia: A gennaio ci sediamo, e troviamo un altro modo.
Orso: Non sempre c'è un altro modo.
Dalia: Allora almeno questo non lo chiameremo medicina.
-> strada_torre

=== vasi_meta
~ vasi_aperti = si
~ medicine = si
~ allarme_torre = si
~ ascolto + 1
~ pieta + 1
Dalia: Quanto ci vuole a portare via le boccette?
Opale: Un'ora, se vi aiuto. E in un'ora alla torre lo sanno anche i gatti.
Dalia: Allora ci aiuti.
Riempiono due ceste per Altacorda e una per Granaio. Poi, uno alla volta, aprono i vasi.
Le luci salgono piano verso il camino. Lontano, dalla torre, risponde un corno.
Bruno: Ecco. Adesso ci aspettano in uno di più.
-> strada_torre

=== vasi_chiusi
~ medicine = si
Dalia toglie la mano dal vaso.
Dalia: Ci sono bambini che quest'inverno tossiranno. Non posso decidere io per loro, in cinque minuti.
Tea: Lo stai facendo.
Dalia: Lo so.
Quando escono, le luci si spengono una dopo l'altra, dal fondo verso la porta. Come quando qualcuno si gira dall'altra parte.
-> strada_torre

=== strada_torre
sfondo: torre
Tramonto. La torre del Reggente è l'unica della valle senza suono. In cima, sotto un telo grigio, c'è una sagoma alta come una casa.
Bruno: È lei. La nona.
Dalia: Berto a quest'ora batte la pentola.
Bruno: Da qui non si sente.
Dalia: Lo so. Ma a quest'ora la batte.
-> (tregua) cortile_ospiti
Bruno: Il cortile, poi le scale, poi la sala. Io vado avanti. A me, prima di colpirmi, guarderanno la faccia.
-> cortile

=== cortile_ospiti
Messo: La scorta d'onore vi aspetta in cortile. Vi prego di non far caso alla nebbia.
Tea: Quale nebbia?
Il messo guarda verso il cancello. Poi si toglie il cappello, lo appoggia per terra e comincia a correre.
-> cortile

=== cortile
sfondo: torre
In mezzo al cortile ci sono le otto campane della valle. Sette sono rovesciate, con dentro la pioggia. Una è già sul carro della fonderia.
Dalia passa la mano sull'otto della sua. È fredda, e più piccola di come la ricordava.
Bruno: La riportiamo a casa?
Dalia: Dopo. Prima voglio sapere a che cosa serviva.
-> (tregua) cena
-> scale_notte

=== cena
sfondo: sala
Corvino li aspetta in piedi, davanti a una tavola apparecchiata. Dice che ha cucinato lui.
Corvino: Dalia. Finalmente. Hai le mani di tua madre.
Dalia: La conosceva?
Corvino: Era la migliore. Siediti, che si raffredda.
Dalia: Perché ha fatto togliere le campane?
Corvino: Perché sono stanco di vedervi suonare ogni sera. Con quel bronzo ne ho fatta una che basta per sempre. Una volta sola.
Dalia: E vuole che la suoni io.
Corvino: Voglio che la suoni qualcuno che ama questa valle. Non devi rispondere adesso. Dormici sopra.
In fondo alla tavola c'è un vecchio magrissimo, con una luce in un bicchiere. Quando respira, la luce si abbassa.
Dalia: Lui chi è?
Corvino: Il consigliere più anziano. Mangia poco.
-> scale_notte

=== scale_notte
sfondo: torre
Notte. Nella torre non suona niente. Poi, da molto in alto, arrivano tre colpi.
Dalia: Tre. Come le tacche di mia madre.
Bruno: È la nona. Lo faceva anche quando c'ero io.
Orso: Dalia, aspetta. Prima di salire vorrei dirti una cosa.
Dalia: Dimmela.
Orso apre la bocca, e la richiude. Da lassù bussano ancora.
Orso: Attenta al quarto gradino.
-> torre

=== torre
sfondo: sala
Mora si siede sull'ultimo gradino. Si toglie i guanti, un dito alla volta.
Mora: Nove anni fa ho accompagnato tua madre su per queste scale. Camminava davanti lei.
Dalia: Mia madre è morta alla cappella. L'ha presa la Bruma.
Mora: Così c'è scritto sul foglio.
Dalia: Quale foglio?
Mora: Quello che dice di che cosa si muore. Lo scrive un medico. Chiedigli se quella notte l'ha vista, la Bruma.
Dalia: Chi era il medico?
Mora guarda dietro di lei, poi si rimette i guanti.
Mora: Uno con una bella scrittura. Vai, è aperto.
-> sala

=== sala
sfondo: sala
Corvino posa lo spadone sul tavolo e si siede. Non ha l'aria di uno che ha perso.
Corvino: Bravi. Avete vinto. E adesso che cosa fate?
Dalia: Adesso lei mi dice che cosa fanno davvero le campane.
Corvino: Io? C'è un uomo, dietro di te, che lo sa da quarant'anni. Lo hai a cena tutte le sere.
Nessuno si volta. Non subito.
Corvino: Orso. Vuoi dirglielo tu, o comincio io?
-> confessione_orso

=== confessione_orso
Orso posa la borsa. Ci mette molto, come se dentro ci fosse qualcosa che si rompe.
Dalia: Orso?
Orso: Da giovane curavo il consiglio. Parlavano davanti a me come davanti a un mobile.
Dalia: E che cosa dicevano?
Orso: Che la Bruma c'era prima di noi. In tutta la valle. Che gliel'abbiamo presa un prato alla volta, e che quando torna, torna a casa.
Dalia: Ma le campane la tengono lontana.
Orso: No.
Dalia: Orso. Io suono da nove anni. Che cosa fanno le campane?
Orso: La Bruma è fatta di luci. Ogni volta che una campana suona, le più vicine si spengono.
Dalia: Si spengono. E poi si riaccendono.
Orso: No, Dalia.
-> (tanti_con_noi) parola
Orso: Si spengono come noi.
-> il_numero

=== parola
Il mantello di Berto fa un passo avanti. Dentro, le luci sono immobili.
Tanti: Allora la parola è quella. L'ha detta Pìo, per Fedele.
Dalia: Tanti, no.
Tanti: Morire. Sì. Era quella che ci mancava.
-> il_numero

=== il_numero
Dalia si guarda le mani. Poi apre il registro di Fedele, dall'inizio.
C'è una riga per ogni sera. «Dalia, ottava campana. Suonata.» E sotto, un'altra. E sotto, un'altra.
Bruno: Non farlo. Dalia, non contare.
Dalia: Ho sempre contato.
Volta le pagine a una a una. Nella sala non si muove nessuno. Ci vuole tanto tempo.
# Le sere in cui Dalia ha suonato: 3287
-> (suonate >= 1) numero_battaglia
-> (luce_spenta) numero_mano
-> nives

=== numero_battaglia
Mancano quelle in battaglia, sulle campane dei campi. Non le ha scritte nessuno. Dalia se le ricorda da sola.
-> (luce_spenta) numero_mano
-> nives

=== numero_mano
E ne manca una, che non era una campana. Dalia chiude la mano, dove c'è la macchia.
-> nives

=== nives
Dalia: Mia madre lo sapeva?
Orso: L'aveva capito da sola. Allora ha smesso. Saliva sul campanile e batteva tre colpi sul legno. Voleva dire: sono io, stasera non suono.
Dalia: E la Bruma l'ha uccisa lo stesso.
Orso: No.
Dalia aspetta. Orso non alza gli occhi dalla borsa.
Orso: Aveva preso il batacchio della nona, e l'aveva nascosto. L'hanno portata qui. Le hanno chiesto dov'era, tutta la notte. Non l'ha detto.
Dalia: Sul foglio c'è scritto che è stata la Bruma.
Orso: Sì.
Dalia: Chi l'ha scritto?
Orso: Io. Ho scritto il foglio, e ho portato il suo scialle alla cappella, perché lo trovaste lì.
Nessuno respira.
Dalia: Mi hai fatto la tisana. Ogni sera, prima che salissi a suonare.
Orso: Ogni sera ti guardavo salire. E ogni sera pensavo: domani glielo dico.
Bruno mette una mano sulla spalla di Dalia. Lei non se ne accorge.
-> (amalia_con_noi) amalia_domanda
-> l_offerta

=== amalia_domanda
Amalia: E mio figlio? È scritto su un foglio anche lui?
Orso: No. Quello è vero. I Rovi uccidono davvero, Amalia.
Amalia: Allora non cambia niente.
Tea: Cambia chi ha cominciato.
Amalia: A lui non cambia.
-> l_offerta

=== l_offerta
Corvino: Adesso lo sai. Io lo so da trent'anni, e ti assicuro che si riesce anche a dormire.
Dalia: Perché mi racconta tutto?
Corvino: Perché quello che viene dopo si può fare solo a occhi aperti. Vieni alla finestra.
Laggiù si vedono le luci delle case. Granaio, il mulino, Altacorda. Sembrano poche.
Corvino: Quattromila persone. Nessuna ha rubato niente. Ci sono nate, come te. Se la terra torna alla Bruma, dove le metto?
Dalia: Anche la Bruma c'è nata.
Corvino: Certo. E la terra è una. Per questo una sera di campane non basta mai, e l'anno dopo c'è un'altra bambina che sale le scale.
Toglie il telo dalla nona. È così grande che la voce ci torna indietro. Da dentro, qualcuno bussa tre volte.
Corvino: Un rintocco solo. Poi mai più campane, mai più lampioni, mai più bambine. Aiutami a finire. Oppure dimmi tu che cosa devo fare.
-> ultima_scelta

=== ultima_scelta
sfondo: sala
Nessuno, nella sala, dice a Dalia che cosa fare. Bruno la guarda. Orso non ci riesce.
* (ascolto >= 3) «È casa loro. Gliela restituiamo.» -> strada_radici
* «Metà per uno. Costi quello che costi.» -> strada_guado
* «Lo dirò in piazza. Deciderà la valle.» -> strada_rivolta
* (ascolto <= 6) «Una volta sola. E poi più nessuna bambina.» -> strada_nona

=== strada_radici
~ strada = radici
Corvino: Tutta? E a quei quattromila lo dici tu?
Dalia: Sì. Lo dico io.
Corvino: Sei come lei. Non arriverai nemmeno in fondo alle scale.
Bruno: Questo lo vediamo.
Dalia va alla nona e bussa tre volte. Da sotto il bronzo escono le luci, a centinaia. La finestra si riempie di nebbia.
Tea: Dalia. La nebbia è solida. Ci si può camminare sopra.
Bruno: Dove andiamo?
Dalia: Dove andava mia madre, di notte. Ai prati alti. Voglio vederli, finalmente, quelli a cui suonavo.
Dietro di lei, Orso non sa se può seguirla. Dalia non si volta. Ma lascia aperta la finestra.
FINE: Le radici

=== strada_guado
~ strada = guado
Corvino ride, ma senza cattiveria.
Corvino: Metà. Hai idea di che cosa vale mezzo campo, a ottobre?
Dalia: No. Ma conosco gente che lo sa. Lo chiederò a loro, una porta alla volta.
Corvino: Non ti ringrazierà nessuno. Né di qua né di là.
Dalia: Non suonavo per farmi ringraziare.
Si riprende il registro e strappa una pagina bianca. In alto scrive due parole, una accanto all'altra. «Noi». «Noi».
Orso: Posso venire?
Dalia: No. Sì. Non lo so. Cammina dietro, e non parlarmi.
Orso raccoglie la borsa. Corvino li lascia andare. Dalla finestra li guarda attraversare il cortile, e poi chiama il capo delle guardie.
FINE: Il guado

=== strada_rivolta
~ strada = rivolta
Corvino: In piazza. E credi che ti ringrazieranno?
Dalia: Credo che abbiano diritto di saperlo. Orso, quel foglio. C'è una copia?
Orso: Nel terzo cassetto. Con la mia firma.
Dalia la prende. Quando arrivano ad Altacorda è ancora notte, e il campanile è vuoto.
Dalia stacca la pentola di rame dalla porta e sale lo stesso. La batte finché non si accendono tutte le finestre.
Berto: Dalia! Che cosa succede? È la Bruma?
Dalia: No, Berto. Siamo noi.
La piazza è piena. Ci sono Ildegarda, Nonna Ghisa, i bambini in coperta. Dalia alza il foglio alla luce del lampione.
Dalia: Mi chiamo Dalia. Per nove anni ho suonato l'ottava campana. Adesso vi dico che cosa ho fatto.
FINE: La rivolta

=== strada_nona
~ strada = nona
Bruno: Dalia. Dimmi che è un trucco.
Dalia: È una volta sola, Bruno. Una. Io l'ho fatto tremila volte.
Bruno: E pensi che una in più le cancelli?
Dalia: Penso che dopo di me non lo farà più nessuno.
Corvino le mette in mano una chiave. È calda, come se l'avesse tenuta in tasca per anni.
Corvino: Benvenuta. Ci manca soltanto il batacchio.
In fondo al tavolo il vecchio magrissimo apre gli occhi. La luce nel suo bicchiere si spegne. Lui, per la prima volta, sorride.
Corvino: Tua madre non ci ha mai detto dov'era. Ma tu sai dove andava, di notte. Vero?
Da dentro la nona bussano tre volte. Dalia mette una mano sul bronzo, e il rumore smette.
FINE: La nona campana

=== citta_torna
Si torna dagli altri.
-> citta_rifugio

=== nespolo_chiede
-> (nespolo_visto) nespolo_ancora
Nespolo: Non tirate! Sono solo! Ho lasciato giù anche la lancia. No, ce l'ho in mano. Scusate, è l'abitudine.
Dalia: Caporale Nespolo. Che cosa ci fai qui?
Nespolo: Non sono più caporale. Nel rapporto ho scritto che vi avevo fermati. Poi mi hanno chiesto: e dove sono?
Bruno: E tu?
Nespolo: Ho detto: torno subito. È stato tre giorni fa, o quasi.
Dalia: Che cosa sai fare?
Nespolo: Tengo la lancia, cucino male e dormo leggero. E se qualcuno ha paura, di solito ne ho di più io. Aiuta.
* «C'è posto anche per te.» -> nespolo_si
* «Torna a casa, Nespolo.» -> nespolo_no

=== nespolo_ancora
Nespolo è ancora seduto dov'era. Si è fatto un cuscino con il mantello.
Dalia: Non eri tornato a casa?
Nespolo: Stavo per alzarmi. Poi ho pensato: se passano di nuovo, magari ci ripensano. Ci avete ripensato?
* «Sì. Vieni con noi.» -> nespolo_si
* «No. Torna a casa.» -> nespolo_no

=== agata_ancora
Agata ha disfatto metà della borsa. L'altra metà è ancora piena.
Agata: Te l'avevo detto, che le disfo piano. Allora?
* «Rifalla. Vieni con noi.» -> agata_si
* «Non ancora.» -> agata_no

=== agata_telo_ancora
Agata è ancora accanto al telo. Qualcuno le ha portato una sedia.
Agata: Hai cambiato idea, o passavi soltanto?
* «Ho cambiato idea. Ve la riporto io, quando rifarete il campanile.» -> agata_campana
* «Passavo soltanto.» -> agata_via

=== lino_ancora
Lino è dietro la fucina, seduto al buio.
Lino: Non ho ancora trovato il modo di dirtelo. Ci sto provando.
* «Vieni lo stesso. Me lo dirai quando puoi.» -> lino_si
* «Allora torno quando l'hai trovato.» -> lino_no

=== zeno_ancora
Zeno cammina avanti e indietro. Si vede che non ha riposato.
Zeno: Allora? Vi serve uno senza pazienza, o ne avete trovato un altro?
* «Ci servi tu. Vieni.» -> zeno_si
* «Riposati ancora un po'.» -> zeno_no

=== selce_ancora
Selce sta soffiando su una brace piccola, tenuta fra due sassi.
Selce: Sono ancora qui. E non ho bruciato niente, puoi chiedere in giro.
* «L'ho chiesto. Vieni con noi.» -> selce_si
* «Aspetta ancora.» -> selce_no

=== gerbo_ancora
Gerbo è sempre sulla fontana. Accanto a lui c'è un cartello: «Cento».
Gerbo: Come vedi, il prezzo non è salito. È un'offerta.
* (rintocchi >= 100) Dagli cento rintocchi -> gerbo_paga
* (pieta >= 2) «Ti ho già lasciato andare una volta. Siamo pari.» -> gerbo_pari
* «Ancora no.» -> gerbo_no

=== nespolo_si
~ nespolo_con_noi = si
Nespolo: Davvero? Così? Alla torre c'era una prova scritta.
Bruno: Come l'hai passata?
Nespolo: Ho copiato.
-> citta_torna

=== nespolo_no
~ nespolo_visto = si
Nespolo: A casa. Certo. Allora mi siedo qui un momento, e poi vado.
Non si alza.
-> citta_torna

=== agata_chiede
-> (agata_visto) agata_ancora
Agata: Tu sei Dalia. Io sono Agata. A Granaio faccio nascere la gente. L'altra notte, grazie a voi, non ho dovuto fare il mestiere opposto.
Dalia: Abbiamo fatto quello che si doveva.
Agata: Sì. E avete un medico solo per tutti, a cui tremano le mani.
Dalia: A Orso? Non gli ho mai visto tremare le mani.
Agata: Gli tremano quando qualcuno dice «Bruma». Guardale, la prossima volta.
Dalia: Vuoi venire con noi?
Agata: Voglio che torniate tutti interi. Se per farlo devo venire, vengo.
* «Prendi la borsa, allora.» -> agata_si
* «La tua gente ha più bisogno di te.» -> agata_no

=== agata_si
~ agata_con_noi = si
Agata: È già pronta. Era pronta prima che me lo chiedessi.
-> citta_torna

=== agata_no
~ agata_visto = si
Agata: Forse. Pensaci ancora, però. Io le borse le disfo piano.
-> citta_torna

=== agata_dura
-> (agata_telo_visto) agata_telo_ancora
Una donna con una borsa di cuoio guarda il telo sotto il campanile. Non guarda Dalia.
Agata: Quella è la campana di Granaio. L'ho sentita ogni volta che nasceva qualcuno.
Dalia: L'abbiamo tolta ai soldati. Ma quando siamo tornati era tardi.
Agata: Lo so. Ero nel bosco, con quaranta persone e due coperte. Ci abbiamo messo due giorni ad arrivare fin qui.
Dalia: Stanno tutti bene?
Agata: Adesso me lo chiedi. Che cosa ne fate, di quella campana?
* «È vostra. Quando rifarete il campanile, la porto io.» -> agata_campana
* «Ad Altacorda ne serve una, adesso.» -> agata_via

=== agata_campana
~ agata_con_noi = si
Agata: La porti tu. A piedi.
Dalia: A piedi.
Agata: Allora vengo a controllare che ci arrivi viva. Fammi vedere quel braccio. E non dirmi che non fa male.
-> citta_torna

=== agata_via
~ agata_telo_visto = si
Agata: Già. Serve sempre a qualcun altro.
Si siede accanto al telo, con la borsa sulle ginocchia. Come chi ha tempo.
-> citta_torna

=== lino_chiede
-> (lino_visto) lino_ancora
Dietro la fucina c'è un ragazzo pallido. Quando vede un lampione acceso, cambia lato della strada.
Dalia: Ti nascondi da qualcuno?
Lino: Da quello con il registro. Sono Lino. Lavoravo alle vetrerie. Sono uscito a prendere aria un mese fa, e non sono rientrato.
Dalia: Ti trattavano male?
Lino: No. Bene. È questo che non riesco a spiegare.
Dalia: Che cosa facevi, là dentro?
Lino: I vasi. Li soffiavo io. Per favore, non chiedermi che cosa ci mettevano. Non sono sicuro. E ho paura di esserlo.
Ha una spada lunga e sottile, trasparente. L'ha fatta con l'ultimo vetro.
* «Resta con noi. Quando vuoi dirmelo, me lo dici.» -> lino_si
* «Se non mi dici la verità, non posso aiutarti.» -> lino_no

=== lino_si
~ lino_con_noi = si
Lino: E se non te lo dico mai?
Dalia: Allora avrò un amico che non mi dice una cosa. Ne ho già altri.
Lino: Grazie. Non bacio nessuno, sono pieno di fuliggine.
-> citta_torna

=== lino_no
~ lino_visto = si
Lino: Hai ragione. È quello che mi dico anch'io.
Torna dietro la fucina, dove la luce dei lampioni non arriva.
-> citta_torna

=== gerbo_chiede
-> (gerbo_visto) gerbo_ancora
Gerbo è seduto sulla fontana. Ha un elmo nuovo e una cesta vuota.
Gerbo: Le cipolle sono finite, e alla torre hanno saputo che vi ho avvisati. Sono disoccupato.
Dalia: Mi dispiace, Gerbo.
Gerbo: A me no. Ho deciso di assumervi. Cioè, di farmi assumere. Costo cento rintocchi.
Dalia: Cento rintocchi? E che cosa sai fare?
Gerbo: Sto in mezzo a una strada, e nessuno passa. Ti sembra poco? Hai visto quanto è difficile spostarmi.
* (rintocchi >= 100) Dagli cento rintocchi -> gerbo_paga
* (pieta >= 2) «Ti ho già lasciato andare una volta. Siamo pari.» -> gerbo_pari
* «Adesso no.» -> gerbo_no

=== gerbo_paga
~ gerbo_con_noi = si
~ rintocchi - 100
Gerbo conta le monete due volte. Poi ne ridà una a Dalia.
Gerbo: Questa è falsa. Dalla a qualcuno della torre.
-> citta_torna

=== gerbo_pari
~ gerbo_con_noi = si
Gerbo: Pari? Un gabelliere non è mai pari con nessuno.
Dalia: Allora mi devi qualcosa.
Gerbo: Ecco, vedi? Lo sapevo che eri portata. E va bene. Ma il vitto è a carico tuo.
-> citta_torna

=== gerbo_no
~ gerbo_visto = si
Gerbo: Come vuoi. Resto qui. Se cambi idea, il prezzo è lo stesso. Forse.
-> citta_torna

=== zeno_chiede
-> (zeno_visto) zeno_ancora
Zeno ha un braccio fasciato e la scure appoggiata alle ginocchia.
Zeno: Tu sei quella che l'altra notte continuava a dirmi di calmarmi.
Dalia: Ti sei calmato?
Zeno: Mi avete dovuto stendere. Però, quando mi sono svegliato, il granaio aveva ancora le porte. E Nilde anche la capra.
Dalia: Siamo venuti per aiutarvi.
Zeno: Lo dicevate mentre vi tiravo la scure. Ci vuole pazienza. Se vi serve uno che non ne ha, eccomi.
* «Vieni.» -> zeno_si
* «Prima guarisci.» -> zeno_no

=== zeno_mura
-> (zeno_visto) zeno_ancora
Zeno è seduto sotto le mura, senza la scure. Gliel'ha presa Nonna Ghisa, per la legna.
Zeno: Potevi lasciarmi là fuori. Ero venuto a farti del male.
Dalia: Lo so. Ne avevi motivo.
Zeno: Mia sorella ha aspettato una notte intera, davanti a un campanile vuoto. Poi mi ha detto che le hai lasciato il pane.
Dalia: Era poco.
Zeno: Era poco. Ma lei l'ha diviso con la capra, quindi le è bastato. Che cosa vuoi da me?
* «Aiutami a non arrivare più tardi.» -> zeno_si
* «Niente. Riposati.» -> zeno_no

=== zeno_si
~ zeno_con_noi = si
Zeno: Va bene. Ma cammino davanti io. Così, se cambiate strada, me ne accorgo.
-> citta_torna

=== zeno_no
~ zeno_visto = si
Zeno: Io sto bene. È la scure che si annoia.
-> citta_torna

=== selce_chiede
-> (selce_visto) selce_ancora
Selce ha i polsi legati con un nastro. Si potrebbe slegare da sola, e non lo fa.
Tea: Ti ho portato l'acqua. Non è avvelenata.
Selce: Peccato. Avrei saputo che cosa meritavo.
Dalia: Perché lavoravi per loro?
Selce: Mi avevano promesso un forno. Per il pane. Prima, però, c'era sempre un'altra cosa da fondere.
Tea: Dalia, garantisco io per lei. Male, ma garantisco.
* «Slegala.» -> selce_si
* «Non ancora.» -> selce_no

=== selce_mura
-> (selce_visto) selce_ancora
Selce è alla fucina, sorvegliata da Ildegarda. Più che sorvegliata, sta attizzando il fuoco.
Selce: Stanotte non sono riuscita ad accendere la torcia. Io, che accendo anche i sassi bagnati.
Dalia: Me ne sono accorta.
Selce: Tea dice che posso restare solo se me lo chiedi tu.
Dalia: E tu che cosa vuoi?
Selce: Un posto dove il fuoco serva a scaldare qualcosa.
* «Allora resta.» -> selce_si
* «Devo pensarci.» -> selce_no

=== selce_si
~ selce_con_noi = si
Selce: Non ti prometto di essere coraggiosa. Ti prometto di chiedere ogni volta che cosa stiamo bruciando.
-> citta_torna

=== selce_no
~ selce_visto = si
Selce: Hai ragione a non fidarti. Io aspetto. So aspettare: ho lievitato pane per anni.
-> citta_torna
`,
});
