// Campagna d'esempio, originale: mondo, personaggi e mappe nati per questo gioco.
// Una scena della storia con lo stesso nome di una mappa comincia con quella battaglia.
(function (root, dati) {
  if (typeof module === 'object' && module.exports) module.exports = dati; else root.CAMPAGNA = dati;
})(typeof self !== 'undefined' ? self : this, {
  id: 'nona-campana', titolo: 'La nona campana',
  descrizione: 'Otto campane tengono lontana la Bruma. La nona tace da cent’anni, e il Reggente vuole fonderle tutte.',
  eroi: [
    { id: 'dalia', nome: 'Dalia', classe: 'campanara', liv: 1, capo: true, armi: ['stocco'], sprite: '@dalia', stat: { pv: 20, for: 6, mag: 2, abi: 8, vel: 9, fort: 8, dif: 5, res: 3 } },
    { id: 'bruno', nome: 'Bruno', classe: 'corazziere', liv: 2, armi: ['lancia', 'giavellotto'], sprite: '@bruno', stat: { pv: 24, for: 8, mag: 0, abi: 6, vel: 4, fort: 4, dif: 10, res: 1 } },
    { id: 'tea', nome: 'Tea', classe: 'arciere', liv: 1, armi: ['arco'], sprite: '@tea', stat: { pv: 18, for: 6, mag: 1, abi: 8, vel: 7, fort: 5, dif: 4, res: 2 } },
    { id: 'orso', nome: 'Orso', classe: 'curatrice', liv: 1, armi: ['rintocco', 'brace'], sprite: '@orso', stat: { pv: 17, for: 1, mag: 6, abi: 5, vel: 6, fort: 7, dif: 3, res: 7 } },
    { id: 'zeno', nome: 'Zeno', classe: 'predone', liv: 3, armi: ['scure', 'accetta'], sprite: '@zeno', cond: 'zeno_con_noi', stat: { pv: 25, for: 9, mag: 0, abi: 6, vel: 7, fort: 3, dif: 5, res: 1 } },
    { id: 'selce', nome: 'Selce', classe: 'fuochista', liv: 3, armi: ['brace', 'fulmine'], sprite: '@selce', cond: 'selce_con_noi', stat: { pv: 19, for: 1, mag: 9, abi: 8, vel: 7, fort: 4, dif: 3, res: 7 } },
  ],
  mappe: {
    ponte: {
      nome: 'Il ponte di Altacorda', premio: 100, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMt..:.t', 'Mt...:..', 't..h.:.t', '....::..', '..t.:..t', '~~~==~~~', '~~~==~~~', 't...:..t', '..t.:...', '....:.h.', 't...::..', 'tt...:.t'],
      nemici: [
        { classe: 'predone', liv: 1, x: 4, y: 7, ia: 'attacca' }, { classe: 'fuochista', liv: 1, x: 2, y: 4, ia: 'attacca' },
        { classe: 'spadaccino', liv: 1, x: 5, y: 3, ia: 'attacca' }, { classe: 'arciere', liv: 1, x: 3, y: 2, ia: 'guardia' },
        { classe: 'predone', nome: 'Gerbo il Gabelliere', liv: 2, x: 5, y: 1, capo: true, ia: 'fermo' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Gerbo: Il ponte è chiuso. Ordine del Reggente. C'è una multa anche per chi si lamenta.
Dalia: Quella campana non è vostra.
Gerbo: Nemmeno vostra. Chi l'ha fusa è morto da tre secoli e non ha lasciato la ricevuta.
Bruno: Cinque di loro, quattro di noi. Ricordate l'addestramento: lo scudo ferma la lama, la lama spezza l'incanto, l'incanto trapassa lo scudo.
Tea: E Orso?
Orso: Io rimetto in piedi chi si è confuso.` },
        { quando: 'turno', turno: 2, testo: `Tea: Dal carro non scende nessuno. Stanno prendendo tempo.
Dalia: Allora non regaliamoglielo.` },
        { quando: 'scontro', chi: 'Gerbo', con: 'dalia', testo: `Gerbo: Una campanara. Mi mandano contro una campanara.
Dalia: Ti ho sentito russare, a messa. Ti ho svegliato io per dieci anni.
Gerbo: Eri tu? Adesso è una questione personale.` },
        { quando: 'scontro', chi: 'Gerbo', con: 'bruno', testo: `Gerbo: Bruno? Tu portavi la nostra divisa!
Bruno: Stringeva sul collo.` },
        { quando: 'scontro', chi: 'Gerbo', testo: `Gerbo: Vi avverto, ho il registro delle multe e so usarlo.` },
        { quando: 'ferito', chi: 'Gerbo', testo: `Gerbo: Piano! Sono un funzionario!` },
        { quando: 'cade', chi: 'Gerbo', testo: `Gerbo: Basta, basta! Il ponte è aperto. Aperto!` },
        { quando: 'vittoria', testo: `Bruno: Tutti interi?
Orso: Quasi. Tea ha perso il cappello.
Tea: Io non avevo un cappello.
Orso: Allora tutti interi.` },
      ],
    },
    granaio: {
      nome: 'Il granaio in fiamme', luce: 'tramonto', premio: 120, partenze: [[3, 11], [4, 11], [2, 12], [5, 12], [3, 12]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tt.:..tt', 't..:...t', '...:.c..', 'c..:....', '...:..c.', '.c.::...', '....:.t.', 't..F:F..', '.t..:..t', '..c.:.c.', '....:...', '.t..:..t', 't...:..t'],
      nemici: [
        { classe: 'lupo', liv: 1, x: 1, y: 3 }, { classe: 'lupo', liv: 1, x: 6, y: 3 }, { classe: 'spettro', arma: 'lancia', liv: 1, x: 3, y: 2 },
        { eroe: 'zeno', x: 4, y: 6, ia: 'guardia' },
        { classe: 'lupo', liv: 1, x: 2, y: 0, turno: 3 }, { classe: 'spettro', arma: 'lama', liv: 1, x: 4, y: 0, turno: 3 },
        { classe: 'lupo', liv: 1, x: 7, y: 6, turno: 4 }, { classe: 'spettro', arma: 'lama', liv: 1, x: 0, y: 6, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Orso: Quelli non sono lupi. Guardategli attraverso.
Tea: Appunto. Preferivo i lupi.
Dalia: Resistiamo fino all'alba. La Bruma non sopporta il sole.
Zeno: Fuori dal mio granaio! Tutti! Quelli con quattro zampe e quelli con due!
Dalia: Quello con la scure lasciatelo a me. Devo solo arrivargli accanto.` },
        { quando: 'scontro', chi: 'zeno', con: 'dalia', testo: `Zeno: Venite sempre dopo. A cose bruciate, venite.
Dalia: Hai ragione. Abbassa quella scure e aiutami a non farle bruciare.` },
        { quando: 'scontro', chi: 'zeno', testo: `Zeno: Un'altra divisa, un altro bugiardo.` },
        { quando: 'parla', chi: 'zeno', testo: `Dalia: Zeno, vero? Guarda dove punto la spada. Guarda da che parte sto.
Zeno: Dalla parte del mio granaio.
Dalia: Ci stai anche tu?
Zeno: Ci sono nato. Spostati, ne arriva un altro.` },
        { quando: 'turno', turno: 2, testo: `Tea: Là in fondo c'è gente alle finestre. Ci guardano.
Bruno: Bene. Vuol dire che sono ancora in casa.` },
        { quando: 'rinforzi', turno: 3, testo: `Orso: Ne arrivano ancora. La Bruma ha fame, stanotte.
Bruno: Spalla contro spalla. Chi resta da solo diventa la cena.` },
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
        { classe: 'spadaccino', liv: 1, x: 4, y: 8 }, { classe: 'arciere', liv: 1, x: 2, y: 7, ia: 'guardia' }, { classe: 'lanciere', liv: 1, x: 5, y: 6 },
        { eroe: 'selce', x: 3, y: 5, ia: 'guardia' },
        { classe: 'corazziere', nome: 'Capocarro', liv: 2, x: 6, y: 1, ia: 'guardia', capo: true }, { classe: 'fuochista', liv: 1, x: 5, y: 1, ia: 'guardia' },
        { classe: 'spadaccino', liv: 1, x: 7, y: 5, turno: 4 },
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
        { quando: 'vittoria', testo: `Dalia: Ecco. Ti ho presa.
Bruno: Stai parlando con una campana.
Dalia: Lei ascolta. È già più di quanto facciano certi reggenti.` },
      ],
    },
    assedio: {
      nome: 'Notte ad Altacorda', luce: 'notte', premio: 140, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 9]], obiettivo: { tipo: 'resisti', turni: 5 },
      righe: ['##.::.##', 't..::..t', '.c.::.c.', '...::...', 'c..::..c', '..t::t..', '...FF...', '.c.::.c.', '...CC...', 'c..::..c', '...::...', '.c.::.c.'],
      nemici: [
        { classe: 'lanciere', liv: 2, x: 3, y: 2 }, { classe: 'predone', liv: 3, x: 4, y: 2 }, { classe: 'arciere', liv: 2, x: 2, y: 1, ia: 'attacca' },
        { eroe: 'selce', x: 5, y: 3, ia: 'guardia', se: 'villaggio_salvo' }, { eroe: 'zeno', x: 2, y: 3, ia: 'guardia', se: 'campana_presa' },
        { classe: 'spadaccino', liv: 3, x: 3, y: 0, turno: 3 }, { classe: 'corazziere', liv: 2, x: 4, y: 0, turno: 3 }, { classe: 'predone', liv: 3, x: 0, y: 5, turno: 4 },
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
        { classe: 'lanciere', liv: 3, x: 3, y: 9 }, { classe: 'arciere', liv: 3, x: 2, y: 8, ia: 'guardia' }, { classe: 'spadaccino', liv: 3, x: 5, y: 8, ia: 'guardia' },
        { classe: 'corazziere', liv: 3, x: 2, y: 5, ia: 'guardia' }, { classe: 'fuochista', liv: 3, x: 5, y: 4, ia: 'guardia' },
        { classe: 'lanciere', liv: 4, x: 3, y: 6, ia: 'guardia', se: 'guerra' }, { classe: 'arciere', liv: 4, x: 4, y: 3, ia: 'guardia', se: 'guerra' },
        { classe: 'spadaccino', nome: 'Il Reggente Corvino', arma: 'spadone', liv: 5, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@corvino' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Corvino: Vi ho lasciato la porta aperta. Era una cortesia. Il resto non lo sarà.
Bruno: Conosco queste scale. Dodici anni di guardia. Il quarto gradino scricchiola.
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
        { classe: 'lupo', liv: 6, x: 1, y: 7 }, { classe: 'lupo', liv: 6, x: 6, y: 7 }, { classe: 'spettro', arma: 'lancia', liv: 6, x: 3, y: 5, ia: 'guardia' },
        { classe: 'spettro', arma: 'brace', liv: 6, x: 5, y: 3, ia: 'guardia' }, { classe: 'spettro', arma: 'lama', liv: 6, x: 2, y: 3, ia: 'guardia' },
        { classe: 'spettro', nome: 'Il Primo Campanaro', arma: 'fulmine', liv: 13, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@campanaro' },
        { classe: 'corazziere', nome: 'Guardia di bruma', liv: 7, x: 3, y: 2, ia: 'guardia' }, { classe: 'spettro', arma: 'brace', liv: 6, x: 4, y: 2, ia: 'guardia' },
        { classe: 'lupo', liv: 7, x: 0, y: 8, turno: 3 }, { classe: 'lupo', liv: 7, x: 7, y: 8, turno: 3 },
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
  citta: {
    nome: 'Altacorda',
    // Ogni frase vale se la storia ricorda quella parola ("!parola" = non la ricorda). Vince l'ultima valida.
    gente: [
      { nome: 'Nonna Ghisa', sprite: '@ghisa', dice: [['', 'Il campanile vuoto fa corrente. Ho messo due scialli e un gatto.'], ['villaggio_salvo', 'Quelli di Granaio dormono in casa mia. Russano in tre tonalità. Che bellezza.'], ['campana_presa', 'Una campana l’avete ripresa. Quelli di Granaio, però, non li sento bussare.'], ['citta_difesa', 'Stanotte ho tirato una pentola a un corazziere. La pentola sta bene.'], ['tregua', 'Coi soldi del Reggente ho rifatto il tetto. Piove uguale, ma dentro la testa.']] },
      { nome: 'Pìo', sprite: '@pio', dice: [['', 'Da grande faccio il campanaro. O il lupo. Non ho deciso.'], ['zeno_con_noi', 'Zeno mi ha fatto tenere la scure! Con due mani. E lui teneva me.'], ['citta_difesa', 'Ho contato i soldati. Erano mille. Mamma dice nove.'], ['guerra', 'Il messaggero mi ha dato un bottone. Dice che a lui non serve più.']] },
      { nome: 'Mastra Ildegarda', sprite: '@ildegarda', dice: [['', 'Una campana si fonde in un giorno e si accorda in un anno. Quelli della torre non hanno pazienza.'], ['selce_con_noi', 'La vostra fuochista mi ha sistemato il mantice. Non ditele che ho pianto.'], ['cantiere_fucina', 'Senti che tiraggio, adesso! Questa fucina canta.'], ['sa_tutto', 'Tre colpi, dici? Mia madre li batteva sull’incudine a fine giornata. Vuol dire: tocca a te.']] },
      { nome: 'Il Conta', sprite: '@conta', dice: [['', 'Tengo il registro di chi manca. Preferirei tenere quello delle galline.'], ['caduti', 'Ho scritto un nome a matita. A matita, capisci? Così si può cancellare.'], ['tregua', 'Ho messo la tregua tra le entrate. Poi l’ho spostata tra i debiti.'], ['guerra', 'Altacorda non è in vendita. L’ho scritto grande, che si legga dalla torre.']] },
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
variabili: pieta=0
protagonista: Dalia

=== inizio
sfondo: torre
# Capitolo 1: Il ponte di Altacorda
Ogni sera, da tre secoli, otto campane suonano nella valle. Finché suonano, la Bruma resta oltre i monti.
Dalia: Sette. Ne ho contate sette, stasera.
Bruno: Hai contato male.
Dalia: Faccio la campanara, Bruno. Se c'è una cosa che so fare è contare fino a otto.
Tea: Ha ragione lei. Hanno tirato giù quella di Altacorda. C'è un carro sul ponte, e uomini del Reggente.
Orso: Il Reggente protegge le campane. Lo dice il giuramento.
Dalia: Allora andiamo a ricordarglielo.

=== ponte
Gerbo cade in ginocchio sulle assi del ponte. Il carro, però, è già lontano.
Dalia: Dove portate la campana?
Gerbo: Alla fonderia della torre. Il Reggente ci fa i cannoni. Meglio i cannoni che le ninne nanne, dice.
~ gerbo_parla = si
* Lascialo andare -> gerbo_libero
* Legalo al ponte -> gerbo_legato

=== gerbo_libero
~ pieta + 1
Dalia: Vattene. E se incontri la Bruma, prova a spararle.
-> incrocio

=== gerbo_legato
Bruno: Nodo da marinaio. Ne avrà fino a domattina.
-> incrocio

=== incrocio
sfondo: bosco
# Capitolo 2: Due fumi
Dal crinale si vedono due colonne di fumo. Una nera, sul villaggio di Granaio. Una sottile, sulla strada della torre: il carro.
Tea: Quel fumo nero non è un camino. La Bruma è già scesa, laggiù.
Bruno: Se perdiamo il carro perdiamo la campana. E senza campana la Bruma scenderà dappertutto.
Orso: Non possiamo stare in due posti.
* Difendi il villaggio -> verso_granaio
* Insegui il carro -> verso_carro

=== verso_granaio
sfondo: villaggio
~ pieta + 1
Dalia: Prima le persone. Il bronzo non brucia.
Un uomo con la scure sbarra la strada, tra gente che scappa e lupi fatti di nebbia.
Zeno: Altri soldati? Avanti il primo.
Dalia: Lasciatelo a me. Se riesco ad arrivargli vicino, gli parlo.

=== granaio
~ villaggio_salvo = si
Il primo sole passa tra le case. La Bruma si ritira a malincuore, come una marea.
-> (zeno_con_noi) granaio_zeno
Orso: Abbiamo salvato quasi tutti. Quasi.
-> arrivo

=== granaio_zeno
Zeno: Credevo foste gente del Reggente. Mi hanno portato via la campana e poi mi hanno detto di stare tranquillo.
Dalia: E sei stato tranquillo?
Zeno: Per niente.
-> arrivo

=== verso_carro
sfondo: monte
Dalia: Se riprendiamo la campana, il villaggio avrà un'altra notte. È il conto migliore che so fare.
Tea: Con loro c'è una fuochista. La conosco: è Selce. Non è lì perché le piace.
Dalia: Allora devo arrivarle vicino, prima che lo faccia una freccia.

=== carro
~ campana_presa = si
Il carro è fermo in cima al passo. Sotto il telo, il bronzo è ancora tiepido di sole.
-> (selce_con_noi) carro_selce
Bruno: Una campana su otto. È un inizio.
-> arrivo

=== carro_selce
Selce: Mi avevano promesso un forno per il pane. Poi ho visto cosa ci mettevano dentro.
Dalia: Ti serve ancora, un forno?
Selce: Mi serve dormire la notte. Vengo con voi.
-> arrivo

=== arrivo
sfondo: villaggio
# Capitolo 3: Altacorda
Altacorda è una città costruita attorno a un vuoto: il gancio del campanile, senza più campana.
Bruno: Qui abbiamo un tetto e una fucina. E gente che ci guarda come se sapessimo che cosa fare.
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
