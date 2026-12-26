// Campagna d'esempio, originale: mondo, personaggi e mappe nati per questo gioco.
// Una scena della storia con lo stesso nome di una mappa comincia con quella battaglia.
(function (root, dati) {
  if (typeof module === 'object' && module.exports) module.exports = dati; else root.CAMPAGNA = dati;
})(typeof self !== 'undefined' ? self : this, {
  id: 'nona-campana', titolo: 'La nona campana',
  descrizione: 'Otto campane tengono lontana la Bruma. La nona non ha mai suonato. Una sera ne manca una, ed era il turno di Dalia.',
  dallInizio: ['tea', 'orso'], // nelle partite cominciate prima del capitolo 1 nuovo erano già in squadra
  eroi: [
    { id: 'dalia', nome: 'Dalia', classe: 'campanara', liv: 1, capo: true, armi: ['stocco'], sprite: '@dalia', stat: { pv: 24, for: 6, mag: 2, abi: 8, vel: 9, fort: 8, dif: 5, res: 3 } },
    { id: 'bruno', nome: 'Bruno', classe: 'corazziere', liv: 2, armi: ['lancia', 'giavellotto'], sprite: '@bruno', stat: { pv: 28, for: 7, mag: 0, abi: 6, vel: 4, fort: 4, dif: 8, res: 1 } },
    { id: 'tea', nome: 'Tea', classe: 'arciere', liv: 1, armi: ['arco'], sprite: '@tea', cond: 'tea_con_noi', stat: { pv: 22, for: 6, mag: 1, abi: 8, vel: 7, fort: 5, dif: 4, res: 2 } },
    { id: 'orso', nome: 'Orso', classe: 'curatrice', liv: 1, armi: ['rintocco', 'brace'], sprite: '@orso', cond: 'orso_con_noi', stat: { pv: 21, for: 1, mag: 6, abi: 5, vel: 6, fort: 7, dif: 3, res: 7 } },
    { id: 'zeno', nome: 'Zeno', classe: 'predone', liv: 3, armi: ['scure', 'accetta'], sprite: '@zeno', cond: 'zeno_con_noi', stat: { pv: 29, for: 9, mag: 0, abi: 6, vel: 7, fort: 3, dif: 5, res: 1 } },
    { id: 'selce', nome: 'Selce', classe: 'fuochista', liv: 3, armi: ['brace', 'fulmine'], sprite: '@selce', cond: 'selce_con_noi', stat: { pv: 23, for: 1, mag: 9, abi: 8, vel: 7, fort: 4, dif: 3, res: 7 } },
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
        { classe: 'predone', nome: 'Gerbo il Gabelliere', liv: 2, x: 5, y: 1, capo: true, ia: 'fermo' },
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
        { classe: 'fuochista', liv: 3, x: 6, y: 4, ia: 'guardia' }, { classe: 'corazziere', nome: 'Sergente Mora', liv: 3, x: 4, y: 2, capo: true, ia: 'fermo' },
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
        { classe: 'corazziere', nome: 'Caporale Nespolo', liv: 3, x: 4, y: 2, capo: true, ia: 'guardia' }, { classe: 'arciere', liv: 2, x: 3, y: 2, ia: 'guardia' },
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
        { classe: 'predone', nome: 'Gerbo il Gabelliere', liv: 6, x: 5, y: 3, ia: 'guardia', se: 'gerbo_nemico' }, { classe: 'corazziere', liv: 6, x: 4, y: 3, ia: 'guardia', se: 'gerbo_nemico' },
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
    assedio: {
      nome: 'Notte ad Altacorda', luce: 'notte', premio: 140, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 9]], obiettivo: { tipo: 'resisti', turni: 5 },
      righe: ['##.::.##', 't..::..t', '.c.::.c.', '...::...', 'c..::..c', '..t::t..', '...FF...', '.c.::.c.', '...CC...', 'c..::..c', '...::...', '.c.::.c.'],
      nemici: [
        { classe: 'lanciere', liv: 6, x: 3, y: 2 }, { classe: 'predone', liv: 7, x: 4, y: 2 }, { classe: 'arciere', liv: 6, x: 2, y: 1, ia: 'attacca' },
        { eroe: 'selce', x: 5, y: 3, ia: 'guardia', se: 'villaggio_salvo' }, { eroe: 'zeno', x: 2, y: 3, ia: 'guardia', se: 'campana_presa' },
        { classe: 'spadaccino', liv: 7, x: 3, y: 0, turno: 3 }, { classe: 'corazziere', liv: 6, x: 4, y: 0, turno: 3 }, { classe: 'predone', liv: 7, x: 0, y: 5, turno: 4 },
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
        { quando: 'scontro', chi: 'selce', testo: `Selce: Mi hanno detto che era un magazzino vuoto. Ci sono le luci accese!` },
        { quando: 'scontro', chi: 'zeno', con: 'dalia', testo: `Zeno: Avevate una scelta sola da fare. Una!
Dalia: Lo so. La rifaccio ogni notte.` },
        { quando: 'scontro', chi: 'zeno', testo: `Zeno: Non ce l'ho con te. Ma sei in mezzo.` },
        { quando: 'parla', chi: 'selce', testo: `Dalia: Dentro quelle case ci sono dei bambini.
Selce: Lo so. È un'ora che sbaglio mira.
Dalia: Vieni a sbagliare mira dalla nostra parte.` },
        { quando: 'parla', chi: 'zeno', testo: `Dalia: Non ti chiedo di perdonarmi. Ti chiedo di non farlo a loro.
Zeno: Non sono venuto per le case. Sono venuto per te.
Dalia: Sono qui.
Zeno: Lo vedo. Accidenti. Speravo che scappassi.` },
        { quando: 'rinforzi', turno: 3, testo: `Tea: Altri dalla porta nord! Uno è un corazziere!
Orso: L'incanto trapassa lo scudo. Fatemi posto, per una volta.` },
        { quando: 'turno', turno: 5, testo: `Bruno: Tenete ancora! Si guardano alle spalle. Chi si guarda alle spalle sta già tornando a casa.` },
        { quando: 'vittoria', testo: `Dalia: Se ne vanno. Orso, dimmi che se ne vanno.
Orso: Se ne vanno. Uno ha anche chiuso il cancello.` },
      ],
    },
    torre: {
      nome: 'La torre muta', luce: 'interno', premio: 100, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', 't..::..t', '.t.::.t.', 'h..::..h', 't..::..t'],
      nemici: [
        { classe: 'lanciere', liv: 7, x: 3, y: 9 }, { classe: 'arciere', liv: 7, x: 2, y: 8, ia: 'guardia' }, { classe: 'spadaccino', liv: 7, x: 5, y: 8, ia: 'guardia' },
        { classe: 'corazziere', liv: 7, x: 2, y: 5, ia: 'guardia' }, { classe: 'fuochista', liv: 7, x: 5, y: 4, ia: 'guardia' },
        { classe: 'lanciere', liv: 8, x: 3, y: 6, ia: 'guardia', se: 'guerra' }, { classe: 'arciere', liv: 8, x: 4, y: 3, ia: 'guardia', se: 'guerra' },
        { classe: 'spadaccino', nome: 'Il Reggente Corvino', arma: 'spadone', liv: 9, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@corvino' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Corvino: Vi ho lasciato la porta aperta. Era una cortesia. Il resto non lo sarà.
Bruno: Conosco queste scale. Sei anni di guardia. Il quarto gradino scricchiola.
Tea: Utile, contro gli arcieri.
Bruno: Utile per tornare tardi.
Dalia: Lui è lassù, con la nona. Saliamo.` },
        { quando: 'turno', turno: 2, se: 'guerra', testo: `Corvino: Avevate una tregua sul tavolo. Pensateci, a ogni gradino.` },
        { quando: 'turno', turno: 2, se: 'tregua', testo: `Corvino: Avete preso il mio denaro. Mi aspettavo almeno che bussaste.
Dalia: Ho bussato. Non hai sentito, con tutto questo silenzio.` },
        { quando: 'turno', turno: 4, testo: `Orso: C'è qualcosa sotto quel drappo. Lo sentite, nei denti?
Tea: Credevo fosse la paura.
Orso: Anche.` },
        { quando: 'scontro', chi: 'Corvino', con: 'dalia', testo: `Corvino: Sai che cosa hai in mano, campanara? Una ninna nanna. Io cerco un'arma.
Dalia: La valle ci dorme da trecento anni, con quella ninna nanna.
Corvino: Appunto. È ora che si svegli.` },
        { quando: 'scontro', chi: 'Corvino', con: 'bruno', testo: `Corvino: Il mio uomo migliore. Avrei dato a te le chiavi.
Bruno: Le ho ancora. Non sono mai venuto a renderle.` },
        { quando: 'scontro', chi: 'Corvino', testo: `Corvino: Un passo indietro. Non ve lo chiederò con questo tono una seconda volta.` },
        { quando: 'ferito', chi: 'Corvino', testo: `Corvino: Non capite. Se mi fermate voi, dopo di me arriva lui.` },
        { quando: 'cade', chi: 'Corvino', testo: `Corvino: Basta così. Fermi. Ascoltatemi, almeno.` },
      ],
    },
    bruma: {
      nome: 'Dentro la Bruma', luce: 'bruma', partenze: [[3, 12], [4, 12], [2, 12], [5, 12], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['wtt~~ttw', 't.wCCw.t', '..w..w..', 't......t', '~~.hh.~~', '~~....~~', 'w..tt..w', '..w..w..', 't......t', '~.h..h.~', '~......~', 't......t', 'tt....tt'],
      nemici: [
        { classe: 'lupo', liv: 9, x: 1, y: 7 }, { classe: 'lupo', liv: 9, x: 6, y: 7 }, { classe: 'spettro', arma: 'lancia', liv: 9, x: 3, y: 5, ia: 'guardia' },
        { classe: 'spettro', arma: 'brace', liv: 9, x: 5, y: 3, ia: 'guardia' }, { classe: 'spettro', arma: 'lama', liv: 9, x: 2, y: 3, ia: 'guardia' },
        { classe: 'spettro', nome: 'Il Primo Campanaro', arma: 'fulmine', liv: 16, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@campanaro' },
        { classe: 'corazziere', nome: 'Guardia di bruma', liv: 10, x: 3, y: 2, ia: 'guardia' }, { classe: 'spettro', arma: 'brace', liv: 9, x: 4, y: 2, ia: 'guardia' },
        { classe: 'lupo', liv: 10, x: 0, y: 8, turno: 3 }, { classe: 'lupo', liv: 10, x: 7, y: 8, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Dalia: State vicini. Contatevi ad alta voce.
Bruno: Uno.
Orso: Due. Tre. No, quello non era dei nostri.
Il Primo Campanaro: È già l'ora del cambio?
Tea: Ha parlato. Ditemi che lo avete sentito anche voi.` },
        { quando: 'rinforzi', turno: 3, testo: `Tea: Lupi, da tutte e due le parti!
Bruno: Contro i lupi, scudi avanti. E nessuno resti indietro.` },
        { quando: 'turno', turno: 2, testo: `Il Primo Campanaro: Ho suonato tutta la notte. Poi un'altra notte. Nessuno è salito a dirmi di smettere.` },
        { quando: 'turno', turno: 4, testo: `Dalia: Sta contando i rintocchi. Lo faccio anch'io, quando non riesco a dormire.
Orso: Dalia, non affezionarti a quello che ci sta uccidendo.
Dalia: Troppo tardi.` },
        { quando: 'scontro', chi: 'Campanaro', con: 'dalia', testo: `Il Primo Campanaro: Hai i calli della corda. Sulle due mani.
Dalia: Sono venuta a darti il cambio.
Il Primo Campanaro: Lo dicevano anche i lupi.` },
        { quando: 'scontro', chi: 'Campanaro', con: 'bruno', testo: `Il Primo Campanaro: Tu. Tu una volta mi hai risposto.
Bruno: Avrei dovuto aprire. Scusa il ritardo.` },
        { quando: 'scontro', chi: 'Campanaro', testo: `Il Primo Campanaro: Più piano. Così li svegliate.` },
        { quando: 'ferito', chi: 'Campanaro', testo: `Il Primo Campanaro: È tardi. Com'è diventato tardi.` },
        { quando: 'cade', chi: 'Campanaro', testo: `Il Primo Campanaro: Senti? Non suona più niente. Che bel silenzio.` },
      ],
    },
  },
  // Volti di chi parla soltanto nella storia.
  comparse: [{ nome: 'Nilde', classe: 'spadaccino', sprite: '@nilde' }, { nome: 'Tullio', classe: 'spadaccino', sprite: '@tullio' }, { nome: 'Soldato', classe: 'spadaccino' }],
  citta: {
    nome: 'Altacorda',
    // Soste all'aperto: la scena con questo nome apre un accampamento invece della città. "id" è un compagno, "se" decide chi c'è.
    campi: {
      citta_fiume: { nome: 'Sosta al fiume', sfondo: 'bosco', gente: [
        { id: 'bruno', dice: [['', 'Riposati. Ti sveglio io.'], ['villaggio_salvo', 'Dalia: Ho perso la campana, Bruno.\nBruno: Sì. E ieri sera ci hai messo un attimo a decidere. Io, alla torre, ci ho messo sei anni.\nDalia: Mi stai dicendo che ho fatto bene?\nBruno: Ti sto dicendo di dormire.'], ['campana_presa', 'Bruno: La strada del carro l’ho consigliata io. E il fumo lo vedevo bene.\nDalia: Ho deciso io.\nBruno: Allora siamo in due a non dormire. Spostati, fammi posto.']] },
        { id: 'tea', dice: [['', 'Tea: Tra poco si passa dal Bosco Vecchio. Ti faccio vedere casa mia.\nDalia: Com’è?\nTea: Due piani, se conti il ramo.']] },
        { id: 'orso', dice: [['', 'Orso: Conto le bende. È un buon modo per non contare altro.\nDalia: Che cos’altro c’è da contare?\nOrso: Alla mia età? Gli errori. Bevi la tisana.'], ['luce_spenta', 'Orso: Quella macchia sulla mano non va via?\nDalia: Più la sfrego e più si allarga.\nOrso: Allora smetti di sfregare. Certe cose vanno lasciate dove sono.\nDalia: Parli della macchia?\nOrso: Di che cos’altro?']] },
        { id: 'zeno', dice: [['', 'Zeno: Nilde non ha detto una parola da stamattina. Di solito non sta zitta un minuto.\nDalia: Ha avuto paura.\nZeno: Anch’io. Ma io faccio rumore.']] },
        { id: 'selce', dice: [['', 'Selce: Vuoi sapere una cosa strana? Quando portavamo la tua campana alla zattera, i lupi ci sono corsi dietro fino alla riva.\nDalia: Hanno attaccato anche le case lungo la strada?\nSelce: Nemmeno una. Correvano dietro a noi.']] },
        { nome: 'Nilde', sprite: '@nilde', classe: 'spadaccino', se: 'villaggio_salvo', dice: [['', 'Nilde: La capra non ha un nome. Se mi stai simpatica le do il tuo.\nDalia: E se non ti sto simpatica?\nNilde: Allora chiamo così la prossima che scappa.']] },
      ] },
    },
    // Ogni frase vale se la storia ricorda quella parola ("!parola" = non la ricorda). Vince l'ultima valida.
    gente: [
      { nome: 'Berto', sprite: '@berto', dice: [['', 'Scusami, Dalia. Mi avevi lasciato una sola cosa da fare. Riportala a casa, e giuro che non ti chiedo più un cambio.'], ['seconda_sera', 'Un batacchio di ferro, continuo a pensarci. Sai chi me ne parlava, da piccolo? Tua madre.'], ['a_casa', 'Tengo pulito il gancio. Quando torna, la campana, non deve trovare ragnatele.']] },
      { nome: 'Nonna Ghisa', sprite: '@ghisa', dice: [['', 'Stasera ne ho contate sette e ho detto: sono sorda. Poi ho visto la Bruma nell’orto. Magari fossi sorda.'], ['seconda_sera', 'L’hanno piantato stamattina, quel lampione. Regalo del Reggente, per consolarci della campana. Ma fa una luce fredda.'], ['a_casa', 'Il campanile vuoto fa corrente. Ho messo due scialli e un gatto.'], ['sei_campane', 'Due sere fa sette, ieri sei. Se continua così, tra una settimana conto fino a niente.'], ['villaggio_salvo', 'Quelli di Granaio dormono in casa mia. Russano in tre tonalità. Che bellezza.'], ['campana_presa', 'Una campana l’avete ripresa. Quelli di Granaio, però, non li sento bussare.'], ['citta_difesa', 'Stanotte ho tirato una pentola a un corazziere. La pentola sta bene.'], ['tregua', 'Coi soldi del Reggente ho rifatto il tetto. Piove uguale, ma dentro la testa.']] },
      { nome: 'Pìo', sprite: '@pio', dice: [['', 'Ho visto il carro! Uno dei soldati mi ha fatto ciao. I ladri fanno ciao?'], ['seconda_sera', 'Vieni a sentire! Se metti l’orecchio sul lampione, ronza! Mamma dice di stare lontano, che scotta. Ma è freddo.'], ['a_casa', 'Da grande faccio il campanaro. O il lupo. Non ho deciso.'], ['zeno_con_noi', 'Zeno mi ha fatto tenere la scure! Con due mani. E lui teneva me.'], ['citta_difesa', 'Ho contato i soldati. Erano mille. Mamma dice nove.'], ['guerra', 'Il messaggero mi ha dato un bottone. Dice che a lui non serve più.']] },
      { nome: 'Mastra Ildegarda', sprite: '@ildegarda', dice: [['', 'Per staccare una campana ci vogliono quattro uomini, due ore e gli attrezzi giusti. Questi non erano ladri, erano operai.'], ['seconda_sera', 'Un batacchio lungo un braccio va in una campana alta come una casa. Nella valle non ce n’è nessuna così. O mi sbaglio?'], ['a_casa', 'Una campana si fonde in un giorno e si accorda in un anno. Quelli della torre non hanno pazienza.'], ['bosco_tagliato', 'È arrivata legna di faggio dalla segheria. Vecchia, bellissima. Quando la metto nel fuoco, fischia.'], ['bosco_salvo', 'Dicono che alla segheria le seghe sono ferme. Resto senza legna, e non so se arrabbiarmi con te.'], ['selce_con_noi', 'La vostra fuochista mi ha sistemato il mantice. Non ditele che ho pianto.'], ['cantiere_fucina', 'Senti che tiraggio, adesso! Questa fucina canta.'], ['sa_tutto', 'Tre colpi, dici? Mia madre li batteva sull’incudine a fine giornata. Vuol dire: tocca a te.']] },
      { nome: 'Il Conta', sprite: '@conta', dice: [['', 'Ho scritto «campana rubata». Il messo del Reggente mi ha fatto correggere: «prelevata». È la stessa campana che manca.'], ['seconda_sera', 'Ho segnato gli orti che stanotte sono finiti sotto la Bruma: undici. Quando le campane erano otto, segnavo zero.'], ['a_casa', 'Tengo il registro di chi manca. Preferirei tenere quello delle galline.'], ['amalia_vista', 'La capitana ha pagato il pedaggio, uscendo dal ponte. L’unica in dodici anni. Non so in che colonna metterla.'], ['caduti', 'Ho scritto un nome a matita. A matita, capisci? Così si può cancellare.'], ['tregua', 'Ho messo la tregua tra le entrate. Poi l’ho spostata tra i debiti.'], ['guerra', 'Altacorda non è in vendita. L’ho scritto grande, che si legga dalla torre.']] },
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
Bruno: Un tetto, una fucina, e gente che ci guarda come se sapessimo che cosa fare.
Dalia: Allora facciamo finta di saperlo. Di solito funziona fino a cena.

=== citta_rifugio
sfondo: villaggio
La terza sera il vento cambia. Porta odore di pece.
Tea: Torce, sulla strada nord. Tante. E marciano al passo.
Orso: Soldati del Reggente. Vengono a prendersi anche il gancio?
-> (villaggio_salvo) allarme_selce
-> allarme_zeno

=== allarme_selce
Tea: C'è una fuochista con loro. È Selce, siamo cresciute nella stessa strada. Quella non brucia case, Dalia. Parlale.
-> assedio

=== allarme_zeno
Bruno: Non sono solo soldati. C'è un uomo di Granaio, con una scure. Dietro di lui, il fumo.
Dalia: Il villaggio che non abbiamo aiutato. Ha ragione a essere qui. Fatemi arrivare fino a lui.
-> assedio

=== assedio
~ citta_difesa = si
All'alba i soldati si ritirano. Sulle mura c'è chi ride, chi piange e chi ha già cominciato a spazzare.
-> (villaggio_salvo e selce_con_noi) dopo_selce
-> (campana_presa e zeno_con_noi) dopo_zeno
-> consiglio

=== dopo_selce
Selce: Mi hanno detto di dar fuoco al granaio. Un altro. Ho finito le scuse per farlo.
Tea: Sei in ritardo di sei anni.
Selce: Lo so. Ho portato il pane.
-> consiglio

=== dopo_zeno
Zeno: Abbiamo visto le vostre schiene andare dietro a un carro. Mia sorella è viva perché corre forte, non grazie a voi.
Dalia: Non ho una scusa. Ho una campana e un posto a tavola.
Zeno: Comincio dal posto a tavola.
-> consiglio

=== consiglio
Con il sole arriva un messaggero, solo e disarmato. Il Reggente offre una tregua: denaro per i danni, se Altacorda gli lascia la nona campana.
Orso: Se accettiamo, stanotte si dorme. Non è poco. Ho visto le facce dei bambini.
Tea: Se accettiamo, la prossima volta sapranno quanto costiamo.
Bruno: La torre avrà meno guardie, con una tregua. Lo dico e non ne vado fiero.
Tutti guardano Dalia. Nessuno, stavolta, prova a contare per lei.
* Accetta la tregua e il denaro -> tregua
* Rimanda indietro il messaggero -> guerra
* (legame_bruno_dalia >= 2) Bruno, tu in quella torre ci hai vissuto. Che cosa non ci stai dicendo? -> confessione

=== tregua
~ tregua = si
~ rintocchi + 120
Dalia: Prendiamo il denaro. Servirà a rifare i tetti. Poi andremo a parlare con lui, tregua o no.
Tea: Questa non è una tregua. È una bugia con il timbro.
Dalia: Lo so. Me la porto io.
-> citta_vigilia

=== guerra
~ guerra = si
~ pieta + 1
Dalia: Di' al Reggente che Altacorda non è in vendita. E dagli da mangiare, prima che riparta.
Il messaggero mangia in silenzio. Alla porta si volta, come se volesse dire grazie, e invece saluta da soldato.
-> citta_vigilia

=== confessione
~ guerra = si
~ sa_tutto = si
Bruno: Montavo la guardia alla nona campana. Di notte qualcuno, dall'altra parte, batteva tre colpi. Come chi bussa.
Dalia: E tu?
Bruno: Una volta ho risposto. Ha smesso per un mese. Non è un mostro, là dentro. È uno che aspetta il cambio.
-> citta_vigilia

=== citta_vigilia
sfondo: villaggio
È l'ultima sera ad Altacorda. Qualcuno ha appeso una pentola di rame sopra la porta delle mura. Quando tira vento, suona.
-> porte_torre

=== porte_torre
sfondo: torre
# Capitolo 4: La torre muta
La torre del Reggente è l'unica della valle senza suono. In cima, coperta da un drappo, c'è la nona campana.
Bruno: È qui che finisce, allora.
Dalia: È qui che ricomincia a suonare.

=== torre
sfondo: sala
Il Reggente lascia cadere lo spadone. Il rumore è quello di una campana incrinata.
Corvino: Credi che non sappia che cosa fanno? Le otto tengono fuori la Bruma. La nona la chiama. Chi l'ha costruita è ancora là dentro, e aspetta.
Dalia: E i cannoni?
Corvino: Per quando smetterà di aspettare.
* Fondi la nona campana, come voleva lui -> fine_cannoni
* (pieta >= 1) Tendigli la mano e chiedi tutta la verità -> verita
* (sa_tutto) Digli dei tre colpi che ha sentito Bruno -> tre_colpi
* Suona la nona ed entra nella Bruma -> suona

=== verita
Corvino: Il Primo Campanaro. Ha legato la Bruma al suo rimpianto. Se qualcuno lo liberasse non servirebbero più campane. Né reggenti.
~ sa_tutto = si
-> suona

=== tre_colpi
Corvino: Li sentivate anche voi. Credevo di essere io a impazzire.
Dalia: Bussa da cent'anni. Nessuno ha mai pensato di aprire.
-> suona

=== suona
sfondo: bruma
# Capitolo 5: Dentro la Bruma
La nona campana ha una voce bassissima. La si sente nelle ossa. Poi la nebbia si apre come una porta.
Dalia: State vicini. Qui dentro chi resta solo si perde.

=== bruma
Il Primo Campanaro abbassa le braccia. Sotto il cappuccio c'è soltanto un vecchio molto stanco.
-> (sa_tutto e villaggio_salvo) fine_alba
-> (sa_tutto) fine_veglia
-> fine_silenzio

=== fine_alba
sfondo: villaggio
Dalia: Il tuo turno è finito. Qui sono tutti vivi. Puoi andare.
All'alba, per la prima volta in tre secoli, la valle si sveglia senza campane. E senza Bruma.
FINE: L'alba senza campane

=== fine_veglia
Dalia: Il tuo turno è finito. Resto io, finché non sarà davvero mattina.
Nella valle dicono che, certe notti, la nona campana suoni ancora. Ma sembra una che canta sottovoce.
FINE: La veglia di Dalia

=== fine_silenzio
La Bruma si scioglie, ma nessuno sa perché. E ciò che non si capisce, prima o poi, ritorna.
Dalia: Continueremo a contare. Fino a nove, stavolta.
FINE: Contare fino a nove

=== fine_cannoni
sfondo: sala
Il bronzo cola negli stampi. Quella notte i cannoni sparano nella nebbia fino all'alba.
Bruno: Ha funzionato?
Dalia: Ascolta.
Nessuno, nella valle, ricorda più che suono faceva la sera.
FINE: La valle dei cannoni
`,
});
