// Campagna d'esempio, originale: mondo, personaggi e mappe nati per questo gioco.
// Una scena della storia con lo stesso nome di una mappa comincia con quella battaglia.
(function (root, dati) {
  if (typeof module === 'object' && module.exports) module.exports = dati; else root.CAMPAGNA = dati;
})(typeof self !== 'undefined' ? self : this, {
  id: 'nona-campana', titolo: 'La nona campana',
  descrizione: 'Otto campane tengono lontana la Bruma. La nona non ha mai suonato. Una sera ne manca una, ed era il turno di Maerin.',
  continua: {}, // che cosa si legge ai finali provvisori: adesso non ce ne sono più
  compiuti: {
    'I prati tornano': 'La strada delle radici è finita. Le altre tre partono dalla stessa sala, con una scelta diversa.',
    'Metà campo': 'La strada del guado è finita. Le altre tre partono dalla stessa sala, con una scelta diversa.',
    'La terra resa': 'La strada della rivolta è finita. Sotto la torre, però, Maerin poteva anche dire: «Non ancora».',
    'Un altro nome': 'La strada della rivolta è finita. Sotto la torre, però, Maerin poteva anche dire: «È dopo».',
    'La corda tagliata': 'La strada della nona campana è finita qui, un passo prima. Ha anche un’altra fine.',
    'Che bel silenzio': 'La strada della nona campana è finita. Haldrek ha detto sei frasi. Ogni volta c’era il tempo di fermarsi.',
  }, // finali veri: la partita resta salvata, e si può provare un'altra strada
  strade: [
    { id: 'radici', nome: 'Le radici', finali: ['I prati tornano'] }, { id: 'guado', nome: 'Il guado', finali: ['Metà campo'] },
    { id: 'rivolta', nome: 'La rivolta', finali: ['La terra resa', 'Un altro nome'] }, { id: 'nona', nome: 'La nona campana', finali: ['La corda tagliata', 'Che bel silenzio'] },
  ],
  // Per cominciare da un capitolo senza rigiocare gli altri: squadra e ricordi già pronti ("ricordi" vale per tutti).
  ricordi: { ulmgar_con_noi: 1, sirrel_con_noi: 1, suonate: 6, a_casa: 1 },
  capitoli: [
    { nome: '1 · Sette rintocchi', scena: 'inizio', liv: 1, vars: {  } },
    { nome: '2 · Due fumi', scena: 'capitolo_due', liv: 5, vars: { villaggio_salvo: 1, luce_con_noi: 1 } },
    { nome: '3 · Aldervane', scena: 'arrivo', liv: 8, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1 } },
    { nome: '4 · La torre muta', scena: 'porte_torre', liv: 11, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1 } },
    { nome: '5 · I prati alti', scena: 'ponte_nebbia', strada: 'Le radici', liv: 13, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici' } },
    { nome: '6 · L’altra riva', scena: 'discesa', strada: 'Le radici', liv: 20, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici', batacchio_nido: 1 } },
    { nome: '7 · Nove giorni', scena: 'conta', strada: 'Le radici', liv: 23, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici', bruma_in_citta: 1, gente_via: 1 } },
    { nome: '8 · Stasera non suono', scena: 'mattina_nona', strada: 'Le radici', liv: 24, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici', ghesk_con_noi: 1, thessik_con_noi: 1, jorrin_alla_torre: 1, gente_sa: 1 } },
    { nome: '5 · Noi e noi', scena: 'foglio_due', strada: 'Il guado', liv: 16, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado' } },
    { nome: '6 · Una porta alla volta', scena: 'porta_prima', strada: 'Il guado', liv: 18, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado', guado_ardreth: 1 } },
    { nome: '7 · Da due parti', scena: 'due_parti', strada: 'Il guado', liv: 21, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado', guado_ardreth: 1, thessik_con_noi: 1, drusk_partito: 1, brannoth_data: 1 } },
    { nome: '8 · Metà campo', scena: 'firma_mattina', strada: 'Il guado', liv: 22, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado', guado_ardreth: 1, thessik_con_noi: 1, drusk_partito: 1, brannoth_data: 1 } },
    { nome: '5 · Una pentola in piazza', scena: 'piazza_notte', strada: 'La rivolta', liv: 14, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta' } },
    { nome: '6 · Pentole', scena: 'rivolta_fucine', strada: 'La rivolta', liv: 16, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta' } },
    { nome: '7 · L’altra metà', scena: 'veglia_torre', strada: 'La rivolta', liv: 21, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta', thessik_con_noi: 1 } },
    { nome: '8 · Bussare (dopo aver detto tutto)', scena: 'torre_mattina', strada: 'La rivolta', liv: 17, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta', rivolta_vero: 1, drusk_perso: 1, thessik_con_noi: 1 } },
    { nome: '8 · Bussare (dopo aver taciuto)', scena: 'torre_mattina', strada: 'La rivolta', liv: 22, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 0, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta', rivolta_tace: 1, ulmgar_lasciato: 1, ommu_lasciato: 1, thessik_con_noi: 1, ulmgar_con_noi: 0 } },
    { nome: '5 · Il posto a tavola', scena: 'seggio', strada: 'La nona campana', liv: 14, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, strada: 'nona' } },
    { nome: '6 · Un prestito', scena: 'prestito', strada: 'La nona campana', liv: 22, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 0, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, strada: 'nona', ommu_andato: 1, thessik_con_noi: 1, miniera_libera: 1, campana_data: 1, quieti_spenti: 1 } },
    { nome: '7 · Quelli che mancano', scena: 'uno_solo', strada: 'La nona campana', liv: 24, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 0, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, strada: 'nona', ommu_andato: 1, fuoco_mio: 1, jorrin_vero: 1, contadini_feriti: 1, sirrel_andata: 1, sirrel_con_noi: 0, thessik_andata: 1 } },
    { nome: '8 · L’ultima sera', scena: 'ultima_mattina', strada: 'La nona campana', liv: 28, vars: { strada: 'nona', drusk_con_noi: 1, ardreth_con_noi: 1, ghesk_con_noi: 1, ommu_andato: 1, jorrin_vero: 1, sirrel_libera: 1, foglio_in_tasca: 1, thessik_andata: 1, contadini_feriti: 1, ulmgar_con_noi: 0, sirrel_con_noi: 0 } },
  ],
  epiloghi: { 'Metà campo': {
    'haldrek-maerin': 'Haldrek e Maerin fecero il giro della riga ogni sera, per anni. Lui diceva che era per i sassi.',
    'maerin-ulmgar': 'La stanza di Ulmgar ha due porte e tre tazze. La terza la lava anche quando Maerin non viene.',
    'maerin-sirrel': 'Una notte Sirrel tornò a vedere il suo bosco. Chiese permesso. Le diedero una ghianda, e la piantò di qua.',
    'haldrek-kessrin': 'Kessrin mise un cartello dove è sepolta la nona: «Qui sotto non c’è niente». Haldrek ci aggiunse: «Per fortuna».',
    'maerin-thessik': 'Thessik aprì un forno con i suoi ottanta. Il pane viene duro come la roccia. Lo comprano tutti, da tutte e due le parti.',
  }, 'La terra resa': {
    'haldrek-maerin': 'Haldrek costruì una panca davanti al campanile vuoto. Ci stanno in due. Di solito ci stanno in due.',
    'maerin-ulmgar': 'Ulmgar scrisse un foglio nuovo, con dentro tutto. È lungo quaranta pagine. Maerin corresse solo una virgola.',
    'maerin-sirrel': 'Sirrel insegnò ai bambini a camminare senza fare rumore. Alle luci, invece, insegnò a farne un poco.',
    'maerin-thessik': 'Quando si discute, a Dunmarrow, Thessik cade ancora per terra apposta. Funziona sempre.',
    'haldrek-kessrin': 'Con le trecento lance rimaste Kessrin fece una ringhiera lunga fino ai prati. Haldrek la provò tutta, appoggiandosi.',
  }, 'I prati tornano': { // che fine fanno i legami arrivati al terzo grado, al posto dell'epilogo comune
    'haldrek-maerin': 'Haldrek aprì una locanda oltre il passo. Sull’insegna c’è una campana storta. L’aveva disegnata Maerin, e lui non disse mai che era storta.',
    'maerin-sirrel': 'Sirrel attraversò il passo tre volte in un anno, e ogni volta con una freccia sola nella faretra. Le altre le aveva piantate: erano di frassino.',
    'maerin-drusk': 'La quarantunesima porta Drusk la fece senza che nessuno l’avesse ordinata. È appoggiata a un muro. Dietro c’è scritto: per quando sai dove metterla.',
    'ulmgar-drusk': 'Ogni inverno Drusk portava a Ulmgar un carro di legna, oltre il passo, e si fermava finché non era finita.',
    'ulmgar-sirrel': 'Sirrel gli portava erbe che nessun libro nominava. Ulmgar le lasciò chiamare tutte con nomi di cinghiali.',
    'haldrek-kessrin': 'Con mezza nona Kessrin e Haldrek fusero trecento campanelli, uno per ogni porta di Karrowen. Suonano solo se qualcuno bussa.',
  } },
  prosegue: 'ultima_scelta', // la storia continuerà: ai finali la partita resta salvata e si può tornare a questa scena
  traslochi: { verita: 'porte_torre', tre_colpi: 'porte_torre', suona: 'porte_torre', bruma: 'porte_torre', fine_alba: 'porte_torre', fine_veglia: 'porte_torre', fine_silenzio: 'porte_torre', fine_cannoni: 'porte_torre' }, // scene tolte: chi era lì riparte da qui
  dallInizio: ['sirrel', 'ulmgar'], // nelle partite cominciate prima del capitolo 1 nuovo erano già in squadra
  eroi: [
    { id: 'maerin', nome: 'Maerin', classe: 'campanara', liv: 1, capo: true, armi: ['stocco'], sprite: '@maerin', stat: { pv: 24, for: 6, mag: 2, abi: 8, vel: 9, fort: 8, dif: 5, res: 3 } },
    { id: 'haldrek', nome: 'Haldrek', classe: 'corazziere', liv: 2, armi: ['lancia', 'giavellotto'], sprite: '@haldrek', stat: { pv: 28, for: 7, mag: 0, abi: 6, vel: 4, fort: 4, dif: 8, res: 1 } },
    { id: 'sirrel', nome: 'Sirrel', classe: 'arciere', liv: 1, armi: ['arco'], sprite: '@sirrel', cond: 'sirrel_con_noi', stat: { pv: 22, for: 6, mag: 1, abi: 8, vel: 7, fort: 5, dif: 4, res: 2 } },
    { id: 'ulmgar', nome: 'Ulmgar', classe: 'curatrice', liv: 1, armi: ['rintocco', 'brace'], sprite: '@ulmgar', cond: 'ulmgar_con_noi', stat: { pv: 21, for: 1, mag: 6, abi: 5, vel: 6, fort: 7, dif: 3, res: 7 } },
    { id: 'drusk', nome: 'Drusk', classe: 'predone', liv: 3, armi: ['scure', 'accetta'], sprite: '@drusk', cond: 'drusk_con_noi', stat: { pv: 29, for: 9, mag: 0, abi: 6, vel: 7, fort: 3, dif: 5, res: 1 } },
    { id: 'kessrin', nome: 'Kessrin', classe: 'fuochista', liv: 3, armi: ['brace', 'fulmine'], sprite: '@kessrin', cond: 'kessrin_con_noi', stat: { pv: 23, for: 1, mag: 9, abi: 8, vel: 7, fort: 4, dif: 3, res: 7 } },
    { id: 'tibbolt', nome: 'Tibbolt', classe: 'lanciere', liv: 4, armi: ['lancia', 'giavellotto'], sprite: '@tibbolt', cond: 'tibbolt_con_noi', stat: { pv: 31, for: 7, mag: 0, abi: 7, vel: 7, fort: 9, dif: 6, res: 2 } },
    { id: 'wenlow', nome: 'Wenlow', classe: 'curatrice', liv: 4, armi: ['rintocco', 'fulmine'], sprite: '@wenlow', cond: 'wenlow_con_noi', stat: { pv: 27, for: 2, mag: 8, abi: 7, vel: 7, fort: 7, dif: 4, res: 7 } },
    { id: 'grubbok', nome: 'Grubbok', classe: 'predone', liv: 5, armi: ['scure', 'accetta'], sprite: '@grubbok', cond: 'grubbok_con_noi', stat: { pv: 34, for: 10, mag: 0, abi: 6, vel: 6, fort: 5, dif: 6, res: 1 } },
    { id: 'nevrin', nome: 'Nevrin', classe: 'spadaccino', liv: 5, armi: ['vetro'], sprite: '@nevrin', cond: 'nevrin_con_noi', stat: { pv: 27, for: 7, mag: 2, abi: 10, vel: 11, fort: 5, dif: 4, res: 4 } },
    { id: 'ardreth', nome: 'Ardreth', classe: 'alfiere', liv: 8, armi: ['lancia', 'giavellotto', 'lama'], sprite: '@ardreth', cond: 'ardreth_con_noi', stat: { pv: 38, for: 11, mag: 1, abi: 10, vel: 9, fort: 5, dif: 10, res: 4 } },
    { id: 'ommu', nome: 'Ommu', classe: 'sciame', liv: 8, armi: ['sussurro', 'chiarore'], sprite: '@ommu', cond: 'ommu_con_noi', stat: { pv: 27, for: 1, mag: 11, abi: 10, vel: 12, fort: 9, dif: 3, res: 11 } },
    { id: 'skarth', nome: 'Skarth', classe: 'spettro', liv: 10, armi: ['fulmine', 'lama'], sprite: '@skarth', cond: 'skarth_con_noi', stat: { pv: 36, for: 10, mag: 12, abi: 9, vel: 9, fort: 1, dif: 7, res: 8 } },
    { id: 'thessik', nome: 'Thessik', classe: 'predone', liv: 20, armi: ['scure', 'accetta'], sprite: '@thessik', cond: 'thessik_con_noi', stat: { pv: 43, for: 17, mag: 1, abi: 10, vel: 10, fort: 4, dif: 9, res: 3 } },
    { id: 'ghesk', nome: 'Ghesk', classe: 'corazziere', liv: 22, armi: ['lancia', 'giavellotto', 'scure'], sprite: '@ghesk', cond: 'ghesk_con_noi', stat: { pv: 46, for: 17, mag: 0, abi: 11, vel: 7, fort: 5, dif: 19, res: 5 } },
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
        { quando: 'inizio', testo: `Maerin: Lupi. Tre, proprio sulla strada di casa.
Haldrek: Lupi veri scapperebbero dalla musica. Questi sono di Bruma.
Maerin: Allora basta una campana. Quella dei mietitori è lì, a due passi da noi.
Haldrek: È piccola. Li manderà via?
Maerin: No, ma li ferisce tutti insieme. Io ci salgo e suono, tu tienimi lontano quelli che restano.` },
        { quando: 'suona', testo: `Haldrek: Ha funzionato! Si sono fatti più piccoli.
Maerin: Adesso il bronzo trema. Devo lasciarlo riposare un turno, prima di suonare ancora.
Haldrek: E intanto?
Maerin: Intanto si fa alla tua maniera.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Lo scudo ferma la lama, e le zanne valgono come lame. Mandali da me.
Maerin: E io?
Haldrek: Tu stammi accanto. In due si colpisce meglio e si schiva di più.` },
        { quando: 'rinforzi', turno: 4, testo: `Maerin: Un altro! Viene dal lato del pozzo.
Haldrek: Finché manca una campana ne arriveranno sempre.
Maerin: Allora sbrighiamoci con questi, e corriamo a vedere perché manca.` },
        { quando: 'vittoria', testo: `Haldrek: Era l'ultimo. La strada è libera.
Maerin: Allora corri. Voglio vedere il campanile.` },
      ],
    },
    ponte: {
      nome: 'Il ponte di Aldervane', premio: 100, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMt..:.t', 'Mt...:..', 't..h.:.t', '....::..', '..t.:..t', '~~~==~~~', '~~~==~~~', 't...:..t', '..t.:...', '....:.h.', 't...::..', 'tt...:.t'],
      nemici: [
        { classe: 'predone', liv: 1, x: 4, y: 7, ia: 'attacca' }, { classe: 'fuochista', liv: 1, x: 2, y: 4, ia: 'attacca' },
        { classe: 'spadaccino', liv: 1, x: 5, y: 3, ia: 'attacca' }, { classe: 'arciere', liv: 1, x: 3, y: 2, ia: 'guardia' },
        { classe: 'predone', nome: 'Grubbok il Gabelliere', sprite: '@grubbok', liv: 2, x: 5, y: 1, capo: true, ia: 'fermo' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Grubbok: Alt! Il ponte è chiuso per ordine del Reggente.
Maerin: Di qui è passato un carro con la mia campana. Per lui era aperto?
Grubbok: Lui aveva il permesso. Voi ce l'avete?
Haldrek: Ti sta facendo perdere tempo, Maerin. Più parliamo, più il carro si allontana.
Maerin: Allora smettiamo di parlare.
Haldrek: Attenti ai segni: lo scudo ferma la lama, la lama spezza l'incanto, l'incanto trapassa lo scudo.
Ulmgar: E chi sbaglia venga da me, che lo ricucio.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Grubbok non viene avanti. Resta in fondo, a guardare la strada.
Maerin: Controlla quanto si è allontanato il carro. È pagato per farci arrivare tardi.` },
        { quando: 'scontro', chi: 'Grubbok', con: 'maerin', testo: `Grubbok: Una campanara? Mi fanno chiudere un ponte per una campanara?
Maerin: Suono quella campana da nove anni. Ti ho svegliato io ogni volta che dormivi a messa.
Grubbok: Eri tu! Allora adesso è una questione personale.` },
        { quando: 'scontro', chi: 'Grubbok', con: 'haldrek', testo: `Grubbok: Haldrek? Tu portavi la nostra divisa!
Haldrek: L'ho restituita.
Grubbok: Nessuno la restituisce. Che cosa ti hanno fatto?
Haldrek: A me, niente.` },
        { quando: 'scontro', chi: 'Grubbok', testo: `Grubbok: Aggredire un funzionario: trenta rintocchi di multa!` },
        { quando: 'ferito', chi: 'Grubbok', testo: `Grubbok: Sessanta! Con l'aggravante sono sessanta!` },
        { quando: 'cade', chi: 'Grubbok', testo: `Grubbok: Basta, basta! Il ponte è aperto. Niente multa.` },
        { quando: 'vittoria', testo: `Maerin: Il carro non si vede più. Quanto vantaggio ha?
Sirrel: Un'ora. Ma Grubbok sa dove va.` },
      ],
    },
    tagliata: {
      nome: 'Il bosco tagliato', premio: 80, partenze: [[5, 10], [4, 10], [5, 9], [4, 9]], obiettivo: { tipo: 'raggiungi', x: 6, y: 0 },
      righe: ['ttMMh.:t', 't..k.:.k', '.h..::.k', 'k..::..k', 'w.k:..h.', 'ww.:.k..', '.w.::..k', 'k.k.:..k', 'k...:.h.', '.kh.::.k', 'tk.k.:.t', 'ttk..:tt'],
      nemici: [
        { classe: 'predone', nome: 'Boscaiolo', liv: 1, x: 3, y: 6 }, { classe: 'predone', nome: 'Boscaiolo', liv: 1, x: 6, y: 5, ia: 'guardia' }, { classe: 'arciere', liv: 1, x: 2, y: 3, ia: 'guardia' },
        { classe: 'fuochista', liv: 1, x: 4, y: 4, ia: 'guardia' }, { classe: 'predone', nome: 'Capomastro Bodrik', sprite: '@bodrik', liv: 1, x: 5, y: 1, capo: true, ia: 'guardia' },
        { classe: 'spadaccino', liv: 1, x: 7, y: 7, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Bodrik: Fermi lì! Qui si lavora. Non passa nessuno finché non abbiamo finito.
Sirrel: Finito che cosa? Avete già tagliato tutto!
Bodrik: Non tutto. Me ne mancano quaranta, e mi pagano ad albero.
Maerin: Non siamo qui per gli alberi. Quel carro, lassù, è fermo. Fammi arrivare al carro e ce ne andiamo.
Bodrik: Il carro è del Reggente. Se lo tocchi, non pagano me.
Haldrek: Maerin, non serve batterli tutti. Basta che tu arrivi in cima.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Una settimana fa, qui, non si vedeva il cielo.
Ulmgar: Una settimana fa c'era anche l'ombra. State bassi: adesso ci vedono da lontano.` },
        { quando: 'rinforzi', turno: 4, testo: `Haldrek: Un soldato, da est. Che cosa ci fa un soldato in mezzo ai boscaioli?
Maerin: La guardia a qualcosa. Al carro, scommetto.` },
        { quando: 'scontro', chi: 'Boscaiolo', con: 'sirrel', testo: `Boscaiolo: Io taglio e basta, signorina! Mi pagano ad albero!
Sirrel: E quando finiscono gli alberi, chi ti paga?
Boscaiolo: Me lo chiede sempre anche mia moglie.` },
        { quando: 'scontro', chi: 'Bodrik', con: 'maerin', testo: `Bodrik: Tu sei la campanara. Dovresti ringraziarmi: la Bruma si nasconde nel bosco, e io le tolgo il bosco!
Maerin: Te l'ha detto il Reggente?
Bodrik: C'è scritto sul contratto. In grande.` },
        { quando: 'scontro', chi: 'Bodrik', testo: `Bodrik: Quaranta alberi! Mi mancavano solo quaranta alberi!` },
        { quando: 'cade', chi: 'Bodrik', testo: `Bodrik: Va bene, va bene. Guardate pure nel carro. Tanto non è quello che cercate.` },
        { quando: 'vittoria', testo: `Maerin: Ci sono! Aiutatemi a togliere il telo.` },
      ],
    },
    cappella: {
      nome: 'La cappella vuota', luce: 'interno', premio: 80, partenze: [[3, 9], [4, 9], [3, 10], [4, 10]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_#__#_#', '#______#', '###__###', 't..::..t', '.t.::.h.', 't..::..t'],
      nemici: [
        { classe: 'lanciere', liv: 2, x: 3, y: 6, ia: 'guardia' }, { classe: 'spadaccino', liv: 3, x: 5, y: 6, ia: 'guardia' }, { classe: 'arciere', liv: 2, x: 1, y: 4, ia: 'guardia' },
        { classe: 'fuochista', liv: 3, x: 6, y: 4, ia: 'guardia' }, { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 3, x: 4, y: 2, capo: true, ia: 'fermo' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Ghesk: Spostate l'altare. È un batacchio di ferro, lungo un braccio: non può essersi sciolto.
Maerin: Lasciate stare quell'altare!
Ghesk: È un ordine del Reggente, ragazza. Torna a casa.
Maerin: Il Reggente ha già la mia campana. Qui dentro che cosa vuole ancora?
Ghesk: Ragazzi, accompagnatela fuori.
Haldrek: Quella è Ghesk. Se cade lei, gli altri si fermano.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Haldrek, tu la conosci, quella.
Haldrek: Eravamo di guardia insieme, alla torre. Obbedisce sempre.
Sirrel: Lo dici come se fosse un difetto.
Haldrek: Lo è.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: `Ghesk: Haldrek. Sei sparito una notte, senza una parola.
Haldrek: Se avessi detto una parola, non mi avreste lasciato andare.
Ghesk: E a lei l'hai detto, perché te ne sei andato?
Haldrek: Pensa a combattere.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: `Ghesk: Hai la faccia di un'altra. Una che saliva quassù di notte.
Maerin: Chi? Come si chiamava?
Ghesk: Lascia stare. Non avrei dovuto dirlo.` },
        { quando: 'scontro', chi: 'Ghesk', testo: `Ghesk: Ho una buca da finire e una cena che si raffredda. Facciamo in fretta.` },
        { quando: 'ferito', chi: 'Ghesk', testo: `Ghesk: Non male. Ma il batacchio lo troveremo lo stesso, qui o altrove.` },
        { quando: 'cade', chi: 'Ghesk', testo: `Ghesk: Fermi tutti! Basta così. Non vale la pena morire per una buca vuota.` },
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
        { quando: 'inizio', testo: `Sirrel: Arrivano da tutte le parti. Fino al sentiero non si passa.
Maerin: Allora restiamo qui. Quanto manca all'alba?
Ulmgar: Poco. Sei turni di guardia, se li contiamo stretti.
Haldrek: Spalle ai campanelli, e nessuno resti solo. Maerin, puoi suonarli?
Maerin: Uno sì e uno no, come nei campi. Finché suono, le porte sono chiuse.` },
        { quando: 'suona', testo: `Maerin: Indietro! Tornate sui monti!
Sirrel: Funziona! Quelli davanti si sono piegati.
Haldrek: Addosso, allora, prima che si riprendano.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Quanti sono? Ne cade uno e ne spuntano due.
Ulmgar: Non contarli. Conta noi: finché siamo in quattro, va bene.
Maerin: Se passano di qui, sotto c'è Aldervane. Non devono passare.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Anche alle spalle! Stringete il cerchio!` },
        { quando: 'rinforzi', turno: 4, testo: `Sirrel: Ne arrivano ancora! Ma non dormono mai?
Ulmgar: La Bruma non dorme. È per questo che le campane suonano ogni sera.` },
        { quando: 'turno', turno: 6, testo: `Maerin: Guardate dietro il monte, c'è una riga chiara! Ancora un giro e ci siamo!` },
        { quando: 'vittoria', testo: `Haldrek: È l'alba. Se ne vanno.
Ulmgar: Ci siamo tutti? Fatevi vedere, uno alla volta.` },
      ],
    },
    crinale: {
      nome: 'La torretta sul crinale', premio: 60, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMM..MMM', 'Mh.::.hM', 'M..F:..M', '.t.::.t.', 'h...::.h', 'Mt..::..', 'MM.::..t', 'M..::.hM', '.t..::..', 'h...::.t', 't..::..h', 'tt.::.tt'],
      nemici: [
        { classe: 'lanciere', nome: 'Caporale Tibbolt', sprite: '@tibbolt', liv: 4, x: 4, y: 2, capo: true, ia: 'guardia' }, { classe: 'arciere', liv: 2, x: 3, y: 2, ia: 'guardia' },
        { classe: 'lanciere', liv: 2, x: 2, y: 4 }, { classe: 'spadaccino', liv: 2, x: 5, y: 4 }, { classe: 'fuochista', liv: 2, x: 3, y: 4, ia: 'guardia' },
        { classe: 'lanciere', debole: true, liv: 2, x: 7, y: 5, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Tibbolt: Alt! Di qui non si passa, il sentiero è in riparazione!
Sirrel: È un sentiero. Che cosa c'è da riparare?
Tibbolt: I sassi. Ne mancano alcuni.
Haldrek: Maerin, sulla torretta c'è uno specchio. Se lo girano verso il sole, dal carro lo vedono.
Maerin: Allora non diamogli il tempo di girarlo.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Un altro, da destra. Era andato a prendere l'acqua, ha ancora il secchio.` },
        { quando: 'scontro', chi: 'Tibbolt', con: 'maerin', testo: `Tibbolt: Tu sei la campanara. Ti facevo più alta.
Maerin: Me lo dicono tutti. È colpa del campanile.` },
        { quando: 'scontro', chi: 'Tibbolt', con: 'haldrek', testo: `Tibbolt: Quello scudo è dei nostri! Dove l'hai preso?
Haldrek: Dove danno anche il tuo. Ma io l'ho riportato fuori.` },
        { quando: 'scontro', chi: 'Tibbolt', testo: `Tibbolt: Tre anni su questo cucuzzolo, e succede tutto oggi!` },
        { quando: 'ferito', chi: 'Tibbolt', testo: `Tibbolt: Qualcuno giri quello specchio! No, dall'altra parte!` },
        { quando: 'cade', chi: 'Tibbolt', testo: `Tibbolt: Va bene, va bene. Il sentiero è riparato.` },
        { quando: 'vittoria', testo: `Sirrel: Lo specchio è ancora girato verso il muro.
Maerin: Allora il carro non sa che arriviamo.` },
      ],
    },
    granaio: {
      nome: 'Il granaio in fiamme', luce: 'notte', premio: 120, partenze: [[3, 11], [4, 11], [2, 12], [5, 12], [3, 12]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tt.:..tt', 't..:...t', '...:.c..', 'c..:....', '...:..c.', '.c.::...', '....:.t.', 't..F:F..', '.t..:..t', '..c.:.c.', '....:...', '.t..:..t', 't...:..t'],
      nemici: [
        { classe: 'lupo', liv: 2, x: 1, y: 3 }, { classe: 'lupo', liv: 2, x: 6, y: 3 }, { classe: 'spettro', arma: 'lancia', liv: 2, x: 3, y: 2 },
        { eroe: 'drusk', x: 4, y: 6, ia: 'guardia' },
        { classe: 'lupo', liv: 2, x: 2, y: 0, turno: 3 }, { classe: 'spettro', arma: 'lama', liv: 2, x: 4, y: 0, turno: 3 },
        { classe: 'lupo', liv: 2, x: 7, y: 6, turno: 4 }, { classe: 'spettro', arma: 'lama', liv: 2, x: 0, y: 6, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Sirrel: Quanti sono? Con questo fumo non riesco a contarli.
Haldrek: Troppi per cacciarli. Ma all'alba se ne vanno da soli: basta tenere duro.
Drusk: Fuori dal mio granaio! Tutti! Quelli con quattro zampe e quelli con due!
Maerin: Calma! Siamo qui per aiutarvi!
Drusk: Lo diceva anche chi ci ha preso la campana!` },
        { quando: 'scontro', chi: 'drusk', con: 'maerin', testo: `Drusk: Venite sempre dopo. A cose bruciate, venite.
Maerin: Hai ragione. Abbassa quella scure e aiutami a non farle bruciare.` },
        { quando: 'scontro', chi: 'drusk', testo: `Drusk: Un'altra divisa, un altro bugiardo.` },
        { quando: 'parla', chi: 'drusk', testo: `Maerin: Guarda dove punto la spada. Guarda da che parte sto.
Drusk: Dalla parte del mio granaio.
Maerin: Ci stai anche tu?
Drusk: Ci sono nato. Spostati, ne arriva un altro.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Là in fondo c'è gente alle finestre. Ci guardano.
Haldrek: Bene. Vuol dire che sono ancora in casa.` },
        { quando: 'rinforzi', turno: 3, testo: `Ulmgar: Ne arrivano ancora. La Bruma ha fame, stanotte.
Haldrek: Spalla contro spalla. Chi resta da solo diventa la cena.` },
        { quando: 'turno', turno: 4, testo: `Sirrel: Strano. Quel lupo è passato davanti a una porta aperta, e ha tirato dritto.
Haldrek: Meglio così. Non farglielo notare.` },
        { quando: 'rinforzi', turno: 5, testo: `Sirrel: Un altro spettro, a ovest. Ha una spada. Perché un morto ha bisogno di una spada?
Ulmgar: Per l'abitudine.` },
        { quando: 'turno', turno: 6, testo: `Maerin: Il cielo si schiarisce. Ancora un poco!` },
        { quando: 'vittoria', testo: `Maerin: Il sole. Guardatelo. Non è mai stato così in ritardo.
Ulmgar: È puntualissimo. Eravamo noi ad avere fretta.` },
      ],
    },
    carro: {
      nome: 'Il carro di bronzo', premio: 150, partenze: [[1, 11], [2, 11], [1, 12], [2, 12], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 6, y: 0 },
      righe: ['MMMMh.:.', 'MMht..:.', 'Mt...::t', 't.ww.:..', '.www.:.h', '.ww..:.t', 't...::..', '..t.:..M', '.h..:.MM', '...::.tM', 't.::...t', '..:...ht', '.::..ttt'],
      nemici: [
        { classe: 'spadaccino', liv: 3, x: 4, y: 8 }, { classe: 'arciere', liv: 3, x: 2, y: 7, ia: 'guardia' }, { classe: 'lanciere', liv: 3, x: 5, y: 6 },
        { eroe: 'kessrin', x: 3, y: 5, ia: 'guardia' },
        { classe: 'corazziere', nome: 'Capocarro', liv: 4, x: 6, y: 1, ia: 'guardia', capo: true }, { classe: 'fuochista', liv: 3, x: 5, y: 1, ia: 'guardia' },
        { classe: 'spadaccino', liv: 3, x: 7, y: 5, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Capocarro: Chiudete il passo! Se quella campana non arriva alla torre, finiamo noi nello stampo!
Haldrek: Il carro è in cima. Basta che Maerin ci metta sopra le mani.
Sirrel: E Kessrin è in mezzo. Vi prego, piano con lei.
Maerin: Le parlo io. Voi tenetemi libera la strada.` },
        { quando: 'scontro', chi: 'kessrin', con: 'sirrel', testo: `Sirrel: Kessrin! Ti ricordi di me?
Kessrin: Mi ricordo che dicevi di non giocare con il fuoco.
Sirrel: E avevo ragione!` },
        { quando: 'scontro', chi: 'kessrin', con: 'maerin', testo: `Kessrin: Non venire più vicino. Non lo tengo sempre, quando ho paura.
Maerin: Allora siamo in due. Fammi arrivare lo stesso.` },
        { quando: 'scontro', chi: 'kessrin', testo: `Kessrin: Mi dispiace. Davvero. Spostatevi, per favore.` },
        { quando: 'parla', chi: 'kessrin', testo: `Maerin: Kessrin. Sirrel dice che non sei lì perché ti piace.
Kessrin: Sirrel parla troppo.
Maerin: Sirrel ha detto anche che fai un pane buonissimo.
Kessrin: Questo è vero. Va bene. Da che parte brucio?` },
        { quando: 'rinforzi', turno: 4, testo: `Sirrel: Uno a est, tra le rocce! Corre!
Haldrek: Lascialo correre. Arriverà stanco.` },
        { quando: 'scontro', chi: 'Capocarro', testo: `Capocarro: Sapete quanto pesa? Quattordici quintali! L'ho spinta io, fin quassù!` },
        { quando: 'cade', chi: 'Capocarro', testo: `Capocarro: Prendetevela. Ma la discesa la fate voi.` },
        { quando: 'vittoria', testo: `Maerin: Presa! Haldrek, tieni fermi i buoi. Voglio vederla.
Haldrek: La riconosci anche sotto il telo?
Maerin: Ha un otto inciso sul bordo. L'ho lucidato per nove anni.` },
      ],
    },
    segheria: {
      nome: 'La segheria', premio: 100, partenze: [[3, 8], [4, 8], [2, 7], [5, 7], [3, 9]], obiettivo: { tipo: 'tutti' },
      righe: ['tttttttt', 'tt.tt.tt', 't..t..tt', '..k..k.t', 'k.....k.', '.k.::..k', 'c..::.k.', '...::..c', '.k.::.k.', 'c..::...', '~~~==~~~', '~~~==~~~'],
      nemici: [
        { classe: 'lupo', liv: 6, x: 2, y: 2, se: 'taglio' }, { classe: 'lupo', liv: 6, x: 5, y: 2, se: 'taglio' }, { classe: 'spettro', arma: 'brace', liv: 6, x: 3, y: 1, se: 'taglio' }, { classe: 'spettro', arma: 'lama', liv: 6, x: 1, y: 3, se: 'taglio' },
        { classe: 'lupo', liv: 6, x: 7, y: 4, turno: 3, se: 'taglio' }, { classe: 'lupo', liv: 6, x: 0, y: 3, turno: 3, se: 'taglio' }, { classe: 'spettro', arma: 'lancia', liv: 6, x: 4, y: 1, turno: 4, se: 'taglio' },
        { classe: 'predone', nome: 'Capomastro Bodrik', sprite: '@bodrik', liv: 6, x: 4, y: 3, capo: true, ia: 'guardia', se: 'difesa_bosco' }, { classe: 'predone', nome: 'Boscaiolo', liv: 5, x: 2, y: 4, se: 'difesa_bosco' }, { classe: 'predone', nome: 'Boscaiolo', liv: 5, x: 5, y: 4, se: 'difesa_bosco' },
        { classe: 'arciere', nome: 'Boscaiolo', liv: 5, x: 1, y: 2, se: 'difesa_bosco' }, { classe: 'spadaccino', liv: 6, x: 6, y: 3, se: 'difesa_bosco' }, { classe: 'fuochista', liv: 6, x: 3, y: 4, ia: 'guardia', se: 'difesa_bosco' },
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 6, x: 4, y: 3, capo: true, ia: 'guardia', se: 'domanda' }, { classe: 'lanciere', liv: 6, x: 3, y: 4, se: 'domanda' }, { classe: 'spadaccino', liv: 6, x: 5, y: 4, se: 'domanda' },
        { classe: 'corazziere', liv: 5, x: 2, y: 3, se: 'domanda' }, { classe: 'arciere', liv: 6, x: 6, y: 3, se: 'domanda' }, { classe: 'spadaccino', liv: 6, x: 4, y: 11, turno: 3, se: 'domanda' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'taglio', testo: `Haldrek: Nebbia in pieno giorno? Non l'ho mai vista.
Ulmgar: Prima aveva gli alberi sopra la testa.
Maerin: Allora Bodrik aveva ragione: erano tutti lì dentro. Tenete la linea, dietro di noi ci sono gli operai!` },
        { quando: 'inizio', se: 'difesa_bosco', testo: `Bodrik: Non ce l'ho con te, campanara. Ma ho sei uomini e una paga sola.
Maerin: Nemmeno io ce l'ho con te. Posa quella scure.
Bodrik: Posa tu la spada.
Ulmgar: Sono in piedi da ieri. Non fategli più male del necessario.` },
        { quando: 'inizio', se: 'domanda', testo: `Pellwick: La campanara ostacola un lavoro pubblico. Scrivetelo a verbale, e poi prendetela.
Maerin: Da quanto tempo lo sapevate?
Pellwick: Non sono autorizzato a rispondere.
Haldrek: Vuol dire: da un pezzo.` },
        { quando: 'rinforzi', turno: 3, se: 'taglio', testo: `Sirrel: Escono dal mio faggio! Ho dormito lassù per otto anni, e non mi hanno mai toccata.
Haldrek: Non ti avranno vista.
Sirrel: Per otto anni?` },
        { quando: 'turno', turno: 2, se: 'domanda', testo: `Sirrel: Gli uomini di Bodrik non si muovono. Che cosa fanno?
Maerin: Stanno leggendo il contratto.` },
        { quando: 'rinforzi', turno: 3, se: 'domanda', testo: `Haldrek: Un altro alle spalle, dal ponte!` },
        { quando: 'scontro', chi: 'Bodrik', con: 'sirrel', testo: `Sirrel: In quel bosco ci vivo da otto anni!
Bodrik: E io ci mangio da venti.` },
        { quando: 'scontro', chi: 'Bodrik', con: 'maerin', testo: `Bodrik: Due dei miei non sono tornati. Tu che cosa avresti fatto?
Maerin: Avrei portato via gli altri.
Bodrik: Dove? Dimmi dove, e ci vado.` },
        { quando: 'scontro', chi: 'Boscaiolo', testo: `Boscaiolo: Stasera voglio dormire. Lasciami fare il mio lavoro!` },
        { quando: 'scontro', chi: 'Pellwick', con: 'maerin', testo: `Pellwick: Aggressione a un ispettore. Con due esse.
Maerin: Scriva anche il mio nome. Finisce con la enne.` },
        { quando: 'scontro', chi: 'Pellwick', testo: `Pellwick: Ogni colpo è una riga in più. Ho molta carta.` },
        { quando: 'cade', chi: 'Bodrik', testo: `Bodrik: Basta, ragazzi. Posate le scuri. Per quello che ci danno, non ne vale la pena.` },
        { quando: 'cade', chi: 'Pellwick', testo: `Pellwick: Il registro! Non bagnate il registro!` },
        { quando: 'vittoria', se: 'taglio', testo: `Haldrek: Era l'ultimo. Il bosco è vuoto.
Sirrel: Sì. Adesso è vuoto davvero.` },
        { quando: 'vittoria', se: '!taglio', testo: `Sirrel: Sono ancora in piedi. Tutti quanti.
Ulmgar: Noi o gli alberi?
Sirrel: Gli alberi. Ma sono contenta anche per noi.` },
      ],
    },
    ceneri: {
      nome: 'I campi bruciati', luce: 'tramonto', premio: 100, partenze: [[2, 11], [3, 11], [1, 11], [4, 11], [2, 10]], obiettivo: { tipo: 'raggiungi', x: 5, y: 0 },
      righe: ['tt.h.:.t', 'h..bb:bh', '.bbbb:bb', 'bkbb::bb', 'bbbb:bkb', 'cbkb:bbb', 'bbb::Cbb', 'bkb:bbbk', 'bbb:bbbb', 'tb::bkbb', '..:bbb.t', '..::..tt'],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 7, x: 2, y: 6 }, { classe: 'lupo', nome: 'Lupo di cenere', liv: 7, x: 6, y: 7 }, { classe: 'spettro', arma: 'brace', liv: 7, x: 3, y: 4, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 7, x: 5, y: 3 }, { classe: 'spettro', arma: 'lama', liv: 7, x: 5, y: 1, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 7, x: 0, y: 4, se: 'bosco_tagliato' }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 7, x: 0, y: 8, turno: 2, se: 'bosco_tagliato' },
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 7, x: 7, y: 9, turno: 3 }, { classe: 'spettro', arma: 'lancia', liv: 7, x: 1, y: 3, turno: 4 }, { classe: 'lupo', nome: 'Lupo di cenere', liv: 7, x: 7, y: 5, turno: 5, se: 'luce_spenta' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Escono dalla cenere! Da sotto!
Maerin: Casa è di là, oltre la collina. Non dobbiamo batterli tutti: dobbiamo passare.
Ulmgar: Questi non sono come quelli di ieri. Hanno più rabbia.
Sirrel: Allora siamo in tanti, stasera.` },
        { quando: 'suona', testo: `Haldrek: Appena hai suonato, si sono girati tutti!
Maerin: Verso di me?
Haldrek: Verso la campana. Scendi da lì, prima che ti arrivino addosso!` },
        { quando: 'rinforzi', turno: 2, se: 'bosco_tagliato', testo: `Sirrel: Quelli a sinistra vengono dal bosco.
Maerin: Come fai a dirlo?
Sirrel: Hanno le foglie addosso. Di faggio.` },
        { quando: 'turno', turno: 3, testo: `Sirrel: Laggiù c'è una casa con la luce accesa. Le passano davanti e non si fermano.
Haldrek: E allora dove vanno?
Sirrel: Vengono da noi.` },
        { quando: 'turno', turno: 4, se: 'luce_con_noi', testo: `Maerin: Scotta!
Haldrek: Che cosa?
Maerin: Niente. La tasca. Avanti, non fermatevi!` },
        { quando: 'turno', turno: 4, se: 'luce_spenta', testo: `Sirrel: Maerin, perché vengono tutti da te?
Maerin: Non lo so!
Ulmgar: È quella macchia che hai sulla mano. Coprila, presto!` },
        { quando: 'vittoria', testo: `Maerin: Qui l'erba è ancora verde. Da questa parte non ci seguono!` },
      ],
    },
    lanterne: {
      nome: 'Il ponte delle lanterne', luce: 'notte', premio: 120, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['tt.::.tt', 't..::..t', '..F::F..', '.t.::.t.', '...::...', '~~~==~~~', '~~~==~~~', '...::...', '.h.::.t.', 't..::..h', '...::...', 't..::..t'],
      nemici: [
        { classe: 'alfiere', nome: 'Capitana Ardreth', arma: 'lancia', sprite: '@ardreth', liv: 8, x: 3, y: 2, capo: true, ia: 'fermo' },
        { classe: 'lanciere', liv: 7, x: 3, y: 5 }, { classe: 'spadaccino', liv: 7, x: 4, y: 5 }, { classe: 'arciere', liv: 7, x: 2, y: 4, ia: 'guardia' }, { classe: 'fuochista', liv: 7, x: 5, y: 4, ia: 'guardia' },
        { classe: 'predone', nome: 'Grubbok il Gabelliere', sprite: '@grubbok', liv: 7, x: 5, y: 3, ia: 'guardia', se: 'grubbok_nemico' }, { classe: 'corazziere', liv: 7, x: 4, y: 3, ia: 'guardia', se: 'grubbok_nemico' },
        { classe: 'spadaccino', liv: 7, x: 0, y: 8, turno: 4, se: 'grubbok_a_casa' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Ardreth: La campanara la voglio illesa. Gli altri, giù dal ponte.
Haldrek: La conosco di fama. Non ha mai perso un uomo.
Sirrel: E quanti ne ha di fronte, di solito?
Maerin: Se cade lei, gli altri si fermano. Al centro, e stiamo uniti.` },
        { quando: 'turno', turno: 3, testo: `Sirrel: Sul fiume sale la nebbia.
Haldrek: Allora facciamo presto. Tra poco non ci sarà posto per litigare.` },
        { quando: 'rinforzi', turno: 4, testo: `Haldrek: Ecco uno di quelli del mulino. Non mi sembra contento della passeggiata.` },
        { quando: 'scontro', chi: 'Ardreth', con: 'maerin', testo: `Ardreth: Ti batti bene. Perché sprecarlo contro di noi?
Maerin: Perché siete voi, quelli fermi sul mio ponte.` },
        { quando: 'scontro', chi: 'Ardreth', con: 'haldrek', testo: `Ardreth: Haldrek, della guardia alla forgia. Ti credevo morto. Avevo fatto accendere una candela.
Haldrek: Allora sei stata più gentile tu di tutta la torre.` },
        { quando: 'scontro', chi: 'Ardreth', con: 'kessrin', testo: `Ardreth: Fuochista, sei fuori posto.
Kessrin: È la prima volta che mi sento al posto giusto.` },
        { quando: 'scontro', chi: 'Grubbok', testo: `Grubbok: La multa, con gli interessi, fa duecentoquaranta!` },
        { quando: 'cade', chi: 'Grubbok', testo: `Grubbok: Me ne torno a casa. Stavolta davvero.` },
        { quando: 'ferito', chi: 'Ardreth', testo: `Ardreth: Non è niente. Guardate avanti, non me.` },
        { quando: 'cade', chi: 'Ardreth', testo: `Ardreth: Basta! Giù le armi, tutti. Non perdo nessuno per un invito.` },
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
        { quando: 'inizio', testo: `Sirrel: Gli uomini del carro sono tutti per terra, dietro le ruote. Vivi.
Haldrek: E i lupi?
Sirrel: Non li guardano nemmeno. Stanno graffiando le casse.
Maerin: Allora prendiamoli alle spalle, finché hanno da fare.` },
        { quando: 'turno', turno: 2, testo: `Ulmgar: State lontani dalle casse!
Maerin: Perché? Che cosa c'è dentro?
Ulmgar: Vetro. Ci si taglia.` },
        { quando: 'turno', turno: 2, se: 'nevrin_con_noi', testo: `Nevrin: Non rompete le casse! Vi prego, non rompetele!
Maerin: Sono solo lampioni, Nevrin.
Nevrin: Certo. Sono solo lampioni.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Altri due, uno per lato! Da dove sbucano, in pieno giorno?
Sirrel: Dal bosco. Corrono dritti qui, come se li avesse chiamati qualcuno.` },
        { quando: 'turno', turno: 4, testo: `Sirrel: Una cassa si è aperta. È uscita una luce, l'avete vista?
Haldrek: Ho visto un lupo che voltava le spalle a me per guardarla.` },
        { quando: 'scontro', chi: 'tibbolt', testo: `Tibbolt: Buono! Buono! Cuccia! Non funziona, vero?` },
        { quando: 'vittoria', testo: `Maerin: Aiutate quegli uomini ad alzarsi. Poi voglio vedere una di quelle casse.` },
      ],
    },
    assedio: {
      nome: 'Notte ad Aldervane', luce: 'notte', premio: 140, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 9]], obiettivo: { tipo: 'resisti', turni: 5 },
      righe: ['##.::.##', 't..::..t', '.c.::.c.', '...::...', 'c..::..c', '..t::t..', '...FF...', '.c.::.c.', '...CC...', 'c..::..c', '...::...', '.c.::.c.'],
      nemici: [
        { classe: 'lanciere', liv: 8, x: 3, y: 2 }, { classe: 'predone', liv: 9, x: 4, y: 2 }, { classe: 'arciere', liv: 8, x: 2, y: 1 }, { classe: 'fuochista', liv: 8, x: 5, y: 1, ia: 'guardia' },
        { eroe: 'kessrin', liv: 8, x: 5, y: 3, ia: 'guardia', se: 'villaggio_salvo' }, { eroe: 'drusk', liv: 8, x: 2, y: 3, ia: 'guardia', se: 'campana_presa' },
        { classe: 'spadaccino', liv: 9, x: 3, y: 0, turno: 3 }, { classe: 'corazziere', liv: 8, x: 4, y: 0, turno: 3 }, { classe: 'predone', liv: 9, x: 0, y: 5, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Chiudete le case. Chi non combatte porti acqua.
Ulmgar: E chi ha paura?
Haldrek: Porti acqua più in fretta.
Maerin: Cinque turni di guardia, e poi è mattina. Ne ho fatti di più lunghi, su un campanile, con la febbre.` },
        { quando: 'turno', turno: 2, se: 'villaggio_salvo', testo: `Sirrel: Vedo Kessrin, laggiù. Ha la torcia spenta. Fa finta di non riuscire ad accenderla.
Maerin: Buon segno. Vado a chiederle se vuole una mano.` },
        { quando: 'turno', turno: 2, se: 'campana_presa', testo: `Drusk: Aldervane! Dov'eravate, quando bruciava Brannoth?
Maerin: Ce l'ha con me. E ha ragione. Fatemi passare.` },
        { quando: 'scontro', chi: 'kessrin', con: 'sirrel', testo: `Kessrin: Sirrel? Vattene. Se mi vedono parlare con te, danno a me la colpa di tutto.
Sirrel: Lo facevano anche a scuola. Sei ancora viva.` },
        { quando: 'scontro', chi: 'kessrin', con: 'maerin', testo: `Kessrin: Mi hanno detto che era un magazzino vuoto. Ci sono le luci accese!
Maerin: È casa mia. Spegni quella torcia.` },
        { quando: 'scontro', chi: 'drusk', con: 'maerin', testo: `Drusk: Avevate una scelta sola da fare. Una!
Maerin: Lo so. La rifaccio ogni notte.` },
        { quando: 'parla', chi: 'kessrin', testo: `Maerin: Dentro quelle case ci sono dei bambini.
Kessrin: Lo so. È un'ora che sbaglio mira.
Maerin: Vieni a sbagliare mira dalla nostra parte.` },
        { quando: 'parla', chi: 'drusk', testo: `Maerin: Non ti chiedo di perdonarmi. Ti chiedo di non farlo a loro.
Drusk: Non sono venuto per le case. Sono venuto per te.
Maerin: Sono qui.
Drusk: Lo vedo. Accidenti. Speravo che scappassi.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Altri dalla porta nord! Uno è un corazziere!
Ulmgar: L'incanto trapassa lo scudo. Fatemi posto, per una volta.` },
        { quando: 'turno', turno: 4, testo: `Haldrek: C'è qualcosa che non torna. Fanno tanto rumore e avanzano poco.
Sirrel: Magari hanno paura.
Haldrek: O magari vogliono che guardiamo da questa parte.` },
        { quando: 'turno', turno: 5, testo: `Haldrek: Tenete ancora! Si guardano alle spalle. Chi si guarda alle spalle sta già tornando a casa.` },
        { quando: 'vittoria', testo: `Maerin: Se ne vanno. Ulmgar, dimmi che se ne vanno.
Ulmgar: Se ne vanno. Uno ha anche chiuso il cancello.` },
      ],
    },
    fogne: {
      nome: 'Sotto il campanile', luce: 'interno', premio: 90, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#_FF___#', '#______#', '#_~~_#_#', '#_~~___#', '#____~~#', '##_#_~~#', '#______#', '#_~~_#_#', '#_~~___#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 10, x: 3, y: 1, capo: true, ia: 'guardia' }, { classe: 'predone', nome: 'Zappatore', liv: 9, x: 2, y: 2 }, { classe: 'predone', nome: 'Zappatore', liv: 9, x: 5, y: 2 },
        { classe: 'arciere', liv: 9, x: 6, y: 1, ia: 'guardia' }, { classe: 'fuochista', liv: 9, x: 4, y: 4 }, { classe: 'spadaccino', liv: 9, x: 6, y: 7 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Zappatore: Sergente, qui sotto non c'è nessun batacchio. C'è un bambino.
Ghesk: Un bambino? Dategli una coperta e non parlategli. Meno vi vede in faccia, meglio è per lui.
Maerin: Ghesk! Lascialo andare!
Ghesk: Di nuovo tu. Volevo soltanto scavare un'altra buca in pace.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Tutto quel baccano, stanotte alle mura, era per farvi entrare di qui.
Ghesk: Lo dicevi sempre anche tu: si bussa davanti e si entra da dietro.` },
        { quando: 'turno', turno: 3, testo: `Sirrel: Vedo Pikkin, in fondo, seduto contro il muro. Non piange. Sta parlando con qualcuno.
Maerin: Con chi?
Sirrel: Con il muro, direi.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: `Ghesk: È una vita che scavo per colpa di tua madre.
Maerin: Allora smetta.
Ghesk: Magari. Ma tu dimmi dove l'ha messo, e smetto stasera.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: `Ghesk: Potevi restare, Haldrek. Oggi saresti tu il sergente, e io a casa.
Haldrek: E chi scaverebbe?
Ghesk: Tu, appunto.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'tibbolt', testo: `Ghesk: Tibbolt? Nel rapporto c'è scritto che sei morto da eroe.
Tibbolt: Davvero? L'ha scritto qualcuno di gentile.` },
        { quando: 'scontro', chi: 'Zappatore', testo: `Zappatore: Io so usare la pala! Questa è un'ascia! Non è la stessa cosa!` },
        { quando: 'ferito', chi: 'Ghesk', testo: `Ghesk: Tenete la posizione. E voi due smettete di scavare, che non serve più.` },
        { quando: 'cade', chi: 'Ghesk', testo: `Ghesk: Va bene, fermi. Il bambino è là in fondo, sano. Non sono venuta per lui.` },
      ],
    },
    rovi: {
      nome: 'I Rovi in città', luce: 'bruma', premio: 100, partenze: [[3, 9], [4, 9], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['##.::.##', 'c..::..c', '...::...', '.c.::.c.', '..t::t..', '...::...', '...FF...', '.c.::.c.', '...::...', '...::...', 'c..::..c', '.c.::.c.'],
      nemici: [
        { classe: 'spettro', nome: 'Skarth', arma: 'fulmine', sprite: '@skarth', liv: 14, x: 3, y: 1, capo: true, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 12, x: 2, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 12, x: 5, y: 3 },
        { classe: 'lupo', liv: 12, x: 1, y: 5 }, { classe: 'lupo', liv: 12, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 12, x: 4, y: 2, ia: 'guardia' },
        { classe: 'lupo', liv: 12, x: 3, y: 11, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 12, x: 7, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Skarth: Chiudono le porte. Senti? Le chiudono sempre.
Haldrek: Ha parlato. La Bruma ha parlato.
Maerin: Chi siete? Che cosa volete da noi?
Skarth: Contatevi, stanotte. Noi, quando toccava a noi, non abbiamo fatto in tempo.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Questi entrano nelle case! Buttano giù le porte!
Ardreth: Adesso capisci perché non dormo?` },
        { quando: 'turno', turno: 3, testo: `Haldrek: Lo Scrivano è fuori! L'ho visto passare con la lanterna e il registro!
Maerin: Digli di rientrare!
Haldrek: Gliel'ho detto. Ha risposto che gliene manca uno.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Alle spalle! Escono dalla botola del campanile!
Maerin: Quella che abbiamo aperto noi, stamattina.` },
        { quando: 'scontro', chi: 'Skarth', con: 'ardreth', testo: `Ardreth: Sei anni fa, una casa accanto al mulino. Hai bussato. Ti ricordi?
Skarth: Bussiamo a tante case. Era di qualcuno anche il mulino?` },
        { quando: 'scontro', chi: 'Skarth', con: 'maerin', testo: `Skarth: Hai l'odore del bronzo sulle mani.
Maerin: Sono una campanara. E questa è casa mia.
Skarth: Lo dicono tutti. In piedi sul tetto della nostra.` },
        { quando: 'scontro', chi: 'Skarth', testo: `Skarth: Picchia pure. Siamo più di quanti ne sai contare.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Aprite. Aprite. Aprite.` },
        { quando: 'ferito', chi: 'Skarth', testo: `Skarth: Brucia. Ma non come le campane.` },
        { quando: 'cade', chi: 'Skarth', testo: `Skarth: Torneremo. Non sappiamo dove altro andare.` },
      ],
    },
    processo: {
      nome: 'Il processo in piazza', premio: 100, partenze: [[3, 5], [4, 5], [2, 6], [5, 6], [3, 7]], obiettivo: { tipo: 'tutti' },
      righe: ['cc.::.cc', 'c..::..c', '..t::t..', '...::...', '..:::::.', '..:FF:..', '..::::..', '...::...', '.t....t.', 'c..::..c', 'c..::..c', 'cc.::.cc'],
      nemici: [
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 12, x: 3, y: 1, capo: true, ia: 'guardia', se: 'luce_difesa' }, { classe: 'lanciere', liv: 11, x: 3, y: 2, se: 'luce_difesa' }, { classe: 'spadaccino', liv: 11, x: 5, y: 1, se: 'luce_difesa' },
        { classe: 'corazziere', liv: 10, x: 2, y: 1, se: 'luce_difesa' }, { classe: 'arciere', liv: 11, x: 6, y: 3, se: 'luce_difesa' }, { classe: 'lanciere', liv: 11, x: 3, y: 11, turno: 2, se: 'luce_difesa' }, { classe: 'spadaccino', liv: 11, x: 4, y: 11, turno: 3, se: 'luce_difesa' },
        { classe: 'lupo', liv: 11, x: 3, y: 1, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 5, y: 1, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 0, y: 4, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 7, y: 5, se: 'luce_lasciata' }, { classe: 'spettro', arma: 'lancia', liv: 11, x: 4, y: 0, se: 'luce_lasciata' },
        { classe: 'lupo', liv: 11, x: 3, y: 11, turno: 2, se: 'luce_lasciata' }, { classe: 'lupo', liv: 11, x: 4, y: 11, turno: 3, se: 'luce_lasciata' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'luce_difesa', testo: `Pellwick: Quella luce è proprietà della torre. La campanara la restituisca, e si firma tutti e si va a pranzo.
Maerin: Non è una cosa. Non si restituisce.
Pellwick: Resistenza in luogo pubblico. Con testimoni. Prego, soldati.
Ardreth: Fermi! Sono la vostra capitana! Come, non mi sentite?` },
        { quando: 'inizio', se: 'luce_lasciata', testo: `Sirrel: Lupi. Entrano dalla porta grande, di giorno.
Haldrek: Vengono per la gente?
Sirrel: No. Guardano la ciotola.
Maerin: Chiudete i bambini in casa. Presto!` },
        { quando: 'rinforzi', turno: 2, se: 'luce_difesa', testo: `Haldrek: Soldati anche dalla porta sud. Ci hanno chiusi in piazza.
Maerin: Intorno alla fontana, e nessuno si sposta da lì!` },
        { quando: 'turno', turno: 3, se: 'luce_lasciata', testo: `Sirrel: Ne ho colpito uno e non si è nemmeno girato. Va avanti e basta.
Ulmgar: Finitela in fretta. Per favore.` },
        { quando: 'turno', turno: 3, se: 'luce_difesa', testo: `Sirrel: La gente non scappa. È rimasta a guardare.
Haldrek: E da che parte sta?
Sirrel: Credo che lo stiano decidendo adesso.` },
        { quando: 'scontro', chi: 'Pellwick', con: 'ardreth', testo: `Pellwick: Capitana, lei risulta in licenza.
Ardreth: Allora oggi faccio quello che mi pare.` },
        { quando: 'scontro', chi: 'Pellwick', testo: `Pellwick: Questo registro ha visto campanare più educate.` },
        { quando: 'cade', chi: 'Pellwick', testo: `Pellwick: Va bene. Scriverò: «smarrita». Una luce, smarrita. Succede.` },
        { quando: 'vittoria', se: 'luce_lasciata', testo: `Haldrek: Era l'ultimo. Non ha cercato nemmeno di mordere.` },
        { quando: 'vittoria', se: 'luce_difesa', testo: `Maerin: La luce! Pikkin, ce l'hai ancora?
Sirrel: Ce l'ha. E mi sa che non è più sola.` },
      ],
    },
    miniera: {
      nome: 'La miniera di bronzo', luce: 'interno', premio: 100, partenze: [[3, 12], [4, 12], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['####_###', '#__F___#', '#_##_#_#', '#__#___#', '##___#_#', '#_~~___#', '#_~~_#_#', '#____#_#', '#_#____#', '#_#_##_#', '#______#', '##____##', '##____##'],
      nemici: [
        { classe: 'corazziere', liv: 14, x: 4, y: 2, ia: 'guardia', se: 'guerra' }, { classe: 'predone', nome: 'Guardia della miniera', liv: 15, x: 3, y: 4, se: 'guerra' }, { classe: 'lanciere', nome: 'Guardia della miniera', liv: 15, x: 4, y: 6, se: 'guerra' }, { classe: 'arciere', liv: 15, x: 6, y: 3, ia: 'guardia', se: 'guerra' }, { classe: 'fuochista', liv: 15, x: 1, y: 5, se: 'guerra' }, { classe: 'spadaccino', liv: 15, x: 1, y: 1, turno: 4, se: 'guerra' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 14, x: 4, y: 2, ia: 'guardia', se: 'tregua' }, { classe: 'lupo', liv: 15, x: 3, y: 4, se: 'tregua' }, { classe: 'lupo', liv: 15, x: 4, y: 6, se: 'tregua' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 15, x: 6, y: 3, ia: 'guardia', se: 'tregua' }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 15, x: 1, y: 5, se: 'tregua' }, { classe: 'lupo', liv: 15, x: 1, y: 1, turno: 4, se: 'tregua' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', testo: `Guardia della miniera: Chi va là? Il turno di giorno è finito!
Haldrek: Siamo il turno di notte.
Guardia della miniera: Non c'è nessun turno di notte.
Haldrek: Ci ho provato. Maerin, l'uscita è in alto, in fondo alla galleria. Se arrivi là, gli altri ti vengono dietro.` },
        { quando: 'inizio', se: 'tregua', testo: `Haldrek: Questa era la visita guidata?
Maerin: Dov'è finito il messo?
Sirrel: Appena ha visto i Rovi è scappato. Ha lasciato qui anche il cappello.
Maerin: L'uscita è in alto, in fondo alla galleria. Andiamo!` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Le pareti sono piene di buchi rotondi. Migliaia. Come un alveare.
Ulmgar: Guarda dove metti i piedi, ragazza, non le pareti.` },
        { quando: 'turno', turno: 3, testo: `Maerin: C'è qualcuno che batte, là dietro. Sentite? Con un piccone.
Haldrek: A quest'ora? Nessuno lavora di notte. Se può scegliere.` },
        { quando: 'rinforzi', turno: 4, testo: `Haldrek: Un altro, vicino all'uscita! Non lasciate che la chiuda!` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia della miniera: Tornate indietro! Qui sotto non c'è niente da vedere! È un ordine: niente da vedere!` },
        { quando: 'scontro', chi: 'Spina', con: 'ommu', testo: `Spina: Voi. Con loro.
Ommu: Loro ascoltano. Un poco. Provate.
Spina: Abbiamo provato. Prima di voi.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Qui dormivamo. Qui era caldo.` },
        { quando: 'vittoria', testo: `Maerin: Aria. Finalmente. Ci siete tutti?
Haldrek: Tutti. E anche due in più. Vieni a vedere.` },
      ],
    },
    vetrerie: {
      nome: 'Le vetrerie', luce: 'interno', premio: 120, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['########', '#_F__F_#', '#______#', '#x#__#x#', '#______#', '#_~__~_#', '#______#', '#x_##_x#', '#______#', '#_#__#_#', '#______#', '###__###'],
      nemici: [
        { classe: 'fuochista', nome: 'Maestro Orlisk', sprite: '@orlisk', liv: 14, x: 3, y: 1, capo: true, ia: 'guardia' }, { classe: 'fuochista', nome: 'Soffiatore', liv: 13, x: 2, y: 4 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 13, x: 5, y: 4 },
        { classe: 'corazziere', liv: 13, x: 4, y: 3, ia: 'guardia' }, { classe: 'spadaccino', liv: 13, x: 1, y: 6 }, { classe: 'lanciere', liv: 13, x: 6, y: 6 }, { classe: 'arciere', liv: 13, x: 2, y: 2, ia: 'guardia' }, { classe: 'spadaccino', liv: 14, x: 4, y: 11, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Orlisk: Attenti ai vasi, per carità! I soldati si pagano poco, il vetro costa.
Maerin: Quello che c'è dentro quanto costa?
Orlisk: Niente. È questo il bello.
Haldrek: Maerin, a sinistra. Io tengo la destra.` },
        { quando: 'inizio', se: 'nevrin_con_noi', testo: `Orlisk: Nevrin! Ingrato! Ti ho insegnato a soffiare, e tu mi porti in casa la gente armata!
Nevrin: Mi ha insegnato a non chiedere che cosa ci mettevamo dentro, maestro.
Orlisk: Ed era la lezione più importante!
Maerin: Stagli lontano, Nevrin. O almeno stai vicino a me.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Le luci nei vasi si muovono. Ci seguono, passo per passo.
Ulmgar: È il calore dei forni.
Sirrel: Il calore non volta la testa, Ulmgar.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Uno alle spalle, dalla porta! Chiudete il cerchio!` },
        { quando: 'turno', turno: 4, se: 'ommu_con_noi', testo: `Ommu: Quanti. Quanti. Quanti.
Maerin: Ommu, resta con me. Dopo li contiamo.
Ommu: Non ci sono numeri così.` },
        { quando: 'scontro', chi: 'Orlisk', con: 'kessrin', testo: `Orlisk: Una fuochista! Potrei farti capo dei forni.
Kessrin: Un forno lo voglio. Ma per il pane.` },
        { quando: 'scontro', chi: 'Orlisk', testo: `Orlisk: Dopo di me questi forni si spengono. E poi rideremo, d'inverno.` },
        { quando: 'scontro', chi: 'Soffiatore', testo: `Soffiatore: Io soffio e basta! Non guardo mai dentro!` },
        { quando: 'cade', chi: 'Orlisk', testo: `Orlisk: Basta, basta. Fermatevi, prima di rompere qualcosa che poi rimpiangete.` },
        { quando: 'vittoria', testo: `Maerin: Adesso c'è silenzio. Sentite? Stanno battendo sul vetro.` },
      ],
    },
    cortile: {
      nome: 'Il cortile delle campane', luce: 'tramonto', premio: 120, partenze: [[3, 10], [4, 10], [2, 9], [5, 9], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '##_::_##', '...::...', '.t.::.t.', '...::...', '..C::...', '...::...', '...::...', '.h.::.h.', 't..::..t'],
      nemici: [
        { classe: 'lanciere', nome: 'Capitano Strannoc', liv: 15, x: 3, y: 1, capo: true, ia: 'guardia', se: 'guerra' }, { classe: 'corazziere', liv: 14, x: 3, y: 3, se: 'guerra' }, { classe: 'spadaccino', liv: 14, x: 4, y: 3, se: 'guerra' }, { classe: 'arciere', liv: 14, x: 2, y: 1, ia: 'guardia', se: 'guerra' }, { classe: 'fuochista', liv: 14, x: 5, y: 1, ia: 'guardia', se: 'guerra' }, { classe: 'predone', liv: 14, x: 1, y: 4, se: 'guerra' }, { classe: 'lanciere', liv: 14, x: 7, y: 6, turno: 3, se: 'guerra' },
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', sprite: '@skarth', liv: 15, x: 3, y: 1, capo: true, ia: 'guardia', se: 'tregua' }, { classe: 'lupo', liv: 14, x: 3, y: 3, se: 'tregua' }, { classe: 'lupo', liv: 14, x: 4, y: 3, se: 'tregua' }, { classe: 'spettro', arma: 'brace', liv: 14, x: 2, y: 1, ia: 'guardia', se: 'tregua' }, { classe: 'spettro', arma: 'lama', liv: 14, x: 5, y: 2, ia: 'guardia', se: 'tregua' }, { classe: 'lupo', liv: 14, x: 1, y: 4, se: 'tregua' }, { classe: 'lupo', liv: 14, x: 7, y: 6, turno: 3, se: 'tregua' },
        { classe: 'arciere', liv: 14, x: 6, y: 2, ia: 'guardia', se: 'allarme_torre' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', testo: `Strannoc: Il Reggente vi aspettava a cena. Voi arrivate con le spade.
Haldrek: Strannoc. Ti hanno fatto capitano.
Strannoc: Il posto era il tuo. Si è liberato in una notte.
Maerin: Passiamo da lui. Dietro quella porta ci sono le scale.` },
        { quando: 'inizio', se: 'tregua', testo: `Haldrek: Bella scorta d'onore. Sono scappati tutti in casa.
Sirrel: Guardate le campane ammucchiate laggiù. La Bruma è venuta per quelle.
Maerin: E noi siamo in mezzo. Quello grande, sulla porta, è il capo: se cade lui, gli altri si perdono.` },
        { quando: 'turno', turno: 2, testo: `Maerin: Una, due, tre, quattro… Le hanno portate qui tutte. E quella in piedi è la mia!
Haldrek: La riconosci da quaggiù?
Maerin: Dall'otto. E dal graffio che ci ho fatto a dodici anni.` },
        { quando: 'suona', se: 'ommu_con_noi', testo: `Ommu: No. Maerin. No.
Maerin: Ommu! Che cos'hai? Dove ti sei fatto male?
Ommu: Meno. Siamo di meno.` },
        { quando: 'suona', se: '!ommu_con_noi', testo: `Maerin: È la mia. È lei, la sentirei fra mille.
Haldrek: Maerin, la Bruma non è scappata.
Maerin: No. Si è spenta.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Un altro, da destra! Arriva dalle stalle!` },
        { quando: 'scontro', chi: 'Strannoc', con: 'haldrek', testo: `Strannoc: Quella notte ho coperto io il tuo posto. Nessuno mi ha detto perché.
Haldrek: Se te l'avessi detto, saresti venuto via anche tu.
Strannoc: Avevi tanta fiducia in me?` },
        { quando: 'scontro', chi: 'Strannoc', con: 'ardreth', testo: `Strannoc: Capitana, venga via da quella gente.
Ardreth: Ci ho provato, Strannoc. Fanno domande a cui non so rispondere.` },
        { quando: 'scontro', chi: 'Spina', con: 'skarth', testo: `Skarth: Vecchia. Fermati. Entriamo dalla porta, stavolta.
Spina: Dalla porta. Con loro. Ti hanno tolto le spine.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Rompetele. Rompetele tutte. Prima che le attacchino di nuovo.` },
        { quando: 'cade', chi: 'Strannoc', testo: `Strannoc: Le scale sono libere. Haldrek, il quarto gradino scricchiola ancora.` },
        { quando: 'cade', chi: 'Spina', testo: `Spina: Una sola. Bastava romperne una.` },
      ],
    },
    torre: {
      nome: 'Le scale della torre', luce: 'interno', premio: 100, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 16, x: 3, y: 1, ia: 'guardia', capo: true },
        { classe: 'lanciere', liv: 15, x: 3, y: 8 }, { classe: 'arciere', liv: 15, x: 2, y: 8, ia: 'guardia' }, { classe: 'spadaccino', liv: 15, x: 5, y: 8, ia: 'guardia' }, { classe: 'corazziere', liv: 14, x: 2, y: 5, ia: 'guardia' }, { classe: 'fuochista', liv: 15, x: 5, y: 4, ia: 'guardia' },
        { classe: 'lanciere', liv: 15, x: 3, y: 6, ia: 'guardia', se: 'guerra' }, { classe: 'arciere', liv: 15, x: 4, y: 3, ia: 'guardia' }, { classe: 'predone', liv: 15, x: 3, y: 10, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Ghesk: Lo sapevo che saresti salita. Anche tua madre non sapeva stare a letto.
Maerin: Mi faccia passare, sergente.
Ghesk: È l'ultima porta che mi hanno dato da guardare. Dopo questa vado in pensione.
Haldrek: Conosco queste scale. Al centro, e attenti al quarto gradino.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Sentite? Da lassù. Tre colpi.
Haldrek: Bussava così anche ai miei tempi. Tutte le notti.
Maerin: E nessuno è mai andato ad aprire?
Haldrek: Non c'era niente da aprire. Veniva da dentro la campana.` },
        { quando: 'rinforzi', turno: 4, testo: `Haldrek: Salgono dalle cucine! Uno solo, ma con un'ascia!` },
        { quando: 'turno', turno: 5, testo: `Ulmgar: Fermiamoci un momento.
Maerin: Sei stanco?
Ulmgar: No. Vorrei soltanto che queste scale fossero più lunghe.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: `Ghesk: Hai anche il suo modo di tenere le spalle.
Maerin: L'ha conosciuta bene?
Ghesk: Mezz'ora. È stata una lunga mezz'ora.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: `Ghesk: Tu hai fatto bene, ad andartene. Non dirlo ai ragazzi.
Haldrek: Vieni via anche tu.
Ghesk: Alla mia età? E chi mi dà la pensione?` },
        { quando: 'scontro', chi: 'Ghesk', con: 'ulmgar', testo: `Ghesk: Dottore. È tanto che non sale quassù.
Ulmgar: Nove anni.
Ghesk: Li ha contati anche lei, allora.` },
        { quando: 'ferito', chi: 'Ghesk', testo: `Ghesk: Ancora in piedi. Purtroppo.` },
        { quando: 'cade', chi: 'Ghesk', testo: `Ghesk: Va bene. La porta è aperta. Era aperta anche prima, se ci tieni a saperlo.` },
      ],
    },
    sala: {
      nome: 'La sala del consiglio', luce: 'interno', premio: 0, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_####_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', arma: 'spadone', liv: 20, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@caldrecht' },
        { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 17, x: 3, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 17, x: 4, y: 3, ia: 'guardia' }, { classe: 'arciere', liv: 18, x: 1, y: 2, ia: 'guardia' }, { classe: 'fuochista', liv: 18, x: 6, y: 2, ia: 'guardia' },
        { classe: 'spadaccino', liv: 18, x: 1, y: 6 }, { classe: 'lanciere', liv: 18, x: 6, y: 6 }, { classe: 'fuochista', liv: 18, x: 4, y: 6, ia: 'guardia' }, { classe: 'spadaccino', liv: 18, x: 4, y: 12, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', testo: `Caldrecht: Buonasera. Ti avevo mandato un invito, e tu mi hai mandato indietro il messaggero con la pancia piena.
Maerin: Aveva fame.
Caldrecht: Sei gentile. Anche tua madre lo era. Guardie, fate piano: dietro di me c'è una cosa fragile.
Haldrek: La nona. È lì, sotto quel telo.` },
        { quando: 'inizio', se: 'tregua', testo: `Caldrecht: Non riuscivi a dormire? Succede a tutti, la prima notte.
Maerin: Qualcuno bussava.
Caldrecht: E tu sei una che va ad aprire. Mi dispiace, Maerin. Avrei preferito parlarne a colazione.
Haldrek: Sta prendendo tempo. Ha già chiamato le guardie.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Quel vecchio in fondo al tavolo. Combattiamo tutti, e lui non ha nemmeno girato la testa.
Ulmgar: Non guardarlo. Non guardarlo, Sirrel.` },
        { quando: 'turno', turno: 3, testo: `Caldrecht: Sai che cosa hai in mano, campanara? Un mestiere. Io ti offro un motivo.
Maerin: Ce l'ho già. Sono le persone che dormono laggiù.
Caldrecht: Allora siamo d'accordo. È questo che non hai ancora capito.` },
        { quando: 'rinforzi', turno: 4, testo: `Haldrek: La porta! Ne è entrato un altro alle nostre spalle!` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'maerin', testo: `Caldrecht: Nove anni ogni sera sullo stesso campanile. Nessuno ha servito la valle meglio di te.
Maerin: Io non servivo lei.
Caldrecht: Oh, sì. Senza saperlo. È il modo migliore.` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'haldrek', testo: `Caldrecht: Il mio uomo migliore. Avrei dato a te le chiavi.
Haldrek: Le ho ancora. Non sono mai venuto a renderle.` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ulmgar', testo: `Caldrecht: Ulmgar. Il tuo posto a tavola c'è ancora.
Ulmgar: Ho perso l'appetito.
Caldrecht: E a loro l'hai detto, il perché?` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ardreth', testo: `Caldrecht: Ardreth. Anche tu. Mi fa male, sai?
Ardreth: Mi dica che cosa sono i lampioni. Una frase sola, e torno al mio posto.
Caldrecht: Sono luce, Ardreth. Per i bambini.` },
        { quando: 'scontro', chi: 'Caldrecht', testo: `Caldrecht: Un passo indietro. Non ve lo chiederò con questo tono una seconda volta.` },
        { quando: 'ferito', chi: 'Caldrecht', testo: `Caldrecht: Siete bravi. Che spreco, per tutti e due.` },
        { quando: 'cade', chi: 'Caldrecht', testo: `Caldrecht: Basta così. Guardie, uscite. Quello che resta da dire non è per voi.` },
      ],
    },
    passo: {
      nome: 'Il passo dei sassi bianchi', luce: 'tramonto', premio: 110, partenze: [[3, 12], [4, 12], [2, 12], [5, 12], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['MMMM:MMM', 'MM.::hMM', 'Mh.:F.MM', 'M..::..M', 'MMh:MM.M', 'MM.:hM.M', 'M..::..M', 'Mt.M:.hM', 'M..M:..M', 'Mh.::t.M', 'MM.::.MM', 'MM.::..M', 'MM::::MM'],
      nemici: [
        { classe: 'corazziere', liv: 18, x: 4, y: 2, ia: 'guardia' }, { classe: 'lanciere', liv: 18, x: 3, y: 4 }, { classe: 'arciere', liv: 18, x: 5, y: 3, ia: 'guardia' }, { classe: 'spadaccino', liv: 18, x: 5, y: 6 },
        { classe: 'fuochista', liv: 18, x: 2, y: 5, ia: 'guardia' }, { classe: 'predone', liv: 18, x: 1, y: 8 }, { classe: 'alfiere', liv: 18, x: 3, y: 12, turno: 3 }, { classe: 'spadaccino', liv: 18, x: 4, y: 12, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Sirrel: Il sentiero passa per quel fortino. Altre strade non ne vedo.
Haldrek: Non dobbiamo batterli tutti. Basta che Maerin arrivi in cima.
Maerin: Basta che ci arriviamo tutti. Andiamo.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Dalla torre stanno salendo i cavalli. Tra poco li abbiamo alle spalle.
Maerin: Allora non guardiamoci le spalle. Avanti.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Eccolo, il primo cavallo! In fondo al sentiero!` },
        { quando: 'turno', turno: 4, testo: `Maerin: Haldrek, di' a Ulmgar di stare più indietro.
Ulmgar: Sto già indietro.
Haldrek: Dice che sta già indietro.` },
        { quando: 'ferito', chi: 'ulmgar', testo: `Ulmgar: Non è niente.
Maerin: Fasciati quel braccio! Non farmelo dire a Haldrek.` },
        { quando: 'vittoria', testo: `Haldrek: Dentro, dentro! Passate tra i sassi!` },
      ],
    },
    minatori: {
      nome: 'Il paese dei minatori', premio: 110, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['MM.::.MM', 'Mc.::.cM', '..:::x..', 'c..::..c', '..x::...', 'c..::x.c', '...::...', '.xc::c..', '...::..x', 'c..::..c', '...::...', 'MM.::.MM'],
      nemici: [
        { classe: 'predone', nome: 'Capocava Thessik', sprite: '@thessik', liv: 21, x: 3, y: 1, ia: 'fermo', capo: true }, { classe: 'predone', nome: 'Minatore', liv: 19, x: 4, y: 4 }, { classe: 'predone', nome: 'Minatore', liv: 19, x: 3, y: 2, ia: 'guardia' }, { classe: 'lanciere', nome: 'Minatore', liv: 19, x: 4, y: 2, ia: 'guardia' }, { classe: 'arciere', nome: 'Minatore', liv: 19, x: 1, y: 6, ia: 'guardia' },
        { classe: 'spadaccino', nome: 'Minatore', liv: 19, x: 6, y: 6, se: 'minatori_svegli' }, { classe: 'predone', nome: 'Minatore', liv: 19, x: 3, y: 0, turno: 2, se: 'minatori_svegli' }, { classe: 'lanciere', nome: 'Minatore', liv: 19, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'minatori_avvisati', testo: `Thessik: Grazie di averlo detto prima. Adesso torna indietro.
Maerin: Non posso. Devo arrivare ai prati.
Thessik: E io devo arrivare a domani, con tutta la mia gente. Ragazzi, in mezzo alla strada.` },
        { quando: 'inizio', se: 'minatori_svegli', testo: `Thessik: Chi va in giro con la Bruma dietro?
Maerin: Aspetti! Non vi fa niente, sta con noi!
Thessik: Appunto. Addosso!` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Non sono soldati. Picchiate piano.
Sirrel: Diglielo tu, a quello col piccone.` },
        { quando: 'turno', turno: 3, testo: `Thessik: Attenti alla nebbia! Non respiratela!
Ulmgar: Signora, è solo umida. Al massimo vi fa male alle ginocchia.
Thessik: E tu chi sei?
Ulmgar: Uno che per quarant'anni vi ha detto il contrario.` },
        { quando: 'rinforzi', turno: 4, testo: `Sirrel: Ne esce un altro! Ha ancora il tovagliolo al collo!` },
        { quando: 'scontro', chi: 'Thessik', con: 'drusk', testo: `Thessik: Tu hai le mani di uno che lavora. Che ci fai con loro?
Drusk: Me lo chiedo ogni mattina. Poi mi alzo.` },
        { quando: 'scontro', chi: 'Thessik', con: 'maerin', testo: `Thessik: In fondo alla miniera ho lasciato un marito. Fuori dalla porta ho la Bruma. Dimmi tu dove vado.
Maerin: Non lo so. Ma non voglio passarle sopra.` },
        { quando: 'scontro', chi: 'Minatore', testo: `Minatore: Di là ci sono i miei figli! Di qua non si passa!` },
        { quando: 'ferito', chi: 'Thessik', testo: `Thessik: Ho tirato su questo paese un sasso alla volta. Ci vuole altro.` },
        { quando: 'cade', chi: 'Thessik', testo: `Thessik: Basta. Giù i picconi. Se dovevano mangiarci, l'avevano già fatto.` },
      ],
    },
    nido: {
      nome: 'La campana senza batacchio', luce: 'bruma', premio: 110, muta: true, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['t.h..h.t', '...tt...', 'h..F...h', '...:....', '.t.:.t..', '...:....', 't.::..t.', '..:C:...', '..:::..h', 't..:..t.', '...::...', 'h.t::t.h'],
      nemici: [
        { classe: 'spettro', nome: 'Vhorr', arma: 'fulmine', liv: 22, x: 3, y: 2, ia: 'guardia', capo: true }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 2, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 5, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 1, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 6, y: 1, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 0, y: 8, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 7, y: 7, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Vhorr: La senti? È lei. L'ottava. Abbiamo imparato a riconoscere la mano.
Maerin: Sono io. Non sono venuta a suonare.
Vhorr: Lo dici tu. Il bronzo è lì, dietro di te.
Maerin: Non ha il batacchio. Ci si può soltanto bussare.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Quelle tacche sulla campana. Se tua madre bussava, qualcuno le rispondeva.
Maerin: Allora ci provo. Copritemi, finché ci arrivo.` },
        { quando: 'suona', testo: `Vhorr: Tre colpi. Con le nocche. Quello non lo faceva più nessuno.
Maerin: Me l'ha insegnato lei. Solo che non sapevo che cosa voleva dire.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Un lupo, da sinistra! Ha i rovi anche sulla schiena!` },
        { quando: 'scontro', chi: 'Vhorr', con: 'maerin', testo: `Vhorr: Ogni sera, quando smettevi, ci chiamavamo per nome. Per vedere chi rispondeva.
Maerin: Io andavo a cena.
Vhorr: Lo sappiamo. Vedevamo la finestra.` },
        { quando: 'scontro', chi: 'Vhorr', con: 'skarth', testo: `Vhorr: Tu! Con lei?
Skarth: Fino a che non suona.
Vhorr: E poi?
Skarth: Poi avevi ragione tu.` },
        { quando: 'scontro', chi: 'Vhorr', con: 'ommu', testo: `Ommu: Noi siamo della parte che non ha smesso di giocare.
Vhorr: Beati voi. A noi hanno spento quelli con cui giocavamo.` },
        { quando: 'scontro', chi: 'Vhorr', testo: `Vhorr: Spostati. Vogliamo solo lei.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Ottava. Ottava. Ottava.` },
        { quando: 'ferito', chi: 'Vhorr', testo: `Vhorr: Qualcuno di noi sta zitto. Chi è? Chi è che non risponde?` },
        { quando: 'cade', chi: 'Vhorr', testo: `Vhorr: Aspettate. Aspettate. Non sento più nessuno.` },
      ],
    },
    raccoglitori: {
      nome: 'Le reti di vetro', luce: 'tramonto', premio: 120, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['h..::..h', '...::x..', '.x.::...', '....:..t', '~~~==~~~', '~~~==~~~', '....:...', 't..::.t.', '...:....', '.h.::..h', '...::...', 't..::..t'],
      nemici: [
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 22, x: 4, y: 1, ia: 'guardia', capo: true }, { classe: 'lanciere', liv: 21, x: 4, y: 3 }, { classe: 'spadaccino', liv: 21, x: 2, y: 3 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 21, x: 6, y: 2 },
        { classe: 'arciere', liv: 21, x: 2, y: 2, ia: 'guardia' }, { classe: 'predone', nome: 'Soffiatore', liv: 21, x: 5, y: 7 }, { classe: 'spadaccino', nome: 'Soffiatore', liv: 21, x: 1, y: 7 }, { classe: 'corazziere', liv: 21, x: 3, y: 0, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Pellwick: Con calma, signori. Si prendono dal basso, e non si stringe. Quelle rotte non me le pagano.
Maerin: Pellwick! Le lasci andare!
Pellwick: Campanara. Lei compare in tutti i miei registri. Mai nella colonna giusta.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Una rete è piena. Battono contro il vetro, tutte insieme.
Haldrek: Finché teniamo impegnati loro, non ne riempiono altre.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Ne arriva uno grosso, dal carro! Attenti al ponte!` },
        { quando: 'scontro', chi: 'Pellwick', con: 'nevrin', testo: `Pellwick: Nevrin. Lei risulta assente da quaranta giorni.
Nevrin: Segni pure quarantuno.` },
        { quando: 'scontro', chi: 'Pellwick', con: 'ommu', testo: `Ommu: Noi quanti lampioni siamo?
Pellwick: A occhio, uno e mezzo. Perché?
Ommu: Per sapere quanto ci guardavi.` },
        { quando: 'scontro', chi: 'Pellwick', con: 'maerin', testo: `Pellwick: Ho il permesso, il timbro e la controfirma.
Maerin: Di chi abita qui?
Pellwick: Non è previsto il campo.` },
        { quando: 'scontro', chi: 'Soffiatore', con: 'nevrin', testo: `Soffiatore: Nevrin? Ti hanno sostituito con due. Non sono bravi.
Nevrin: Menomale.` },
        { quando: 'scontro', chi: 'Soffiatore', testo: `Soffiatore: Piano con quelle armi! È tutto vetro, qui!` },
        { quando: 'ferito', chi: 'Pellwick', testo: `Pellwick: Mi ha macchiato il modulo.` },
        { quando: 'cade', chi: 'Pellwick', testo: `Pellwick: Il registro! No, lasci. Tanto non tornavano i conti.` },
        { quando: 'vittoria', testo: `Sirrel: Le reti! Aprite le reti!` },
      ],
    },
    suilen: {
      nome: 'Suilen', luce: 'notte', premio: 130, partenze: [[3, 8], [4, 8], [2, 9], [5, 9], [3, 9]], obiettivo: { tipo: 'capo' },
      righe: ['h..::..h', 't..::..t', '...::...', '.t..:.t.', '........', '..h..h..', '........', '........', '..h..h..', '.t....t.', 't......t', '........'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 22, x: 3, y: 0, ia: 'fermo', capo: true }, { classe: 'lanciere', liv: 20, x: 2, y: 2 }, { classe: 'spadaccino', liv: 20, x: 5, y: 2 }, { classe: 'predone', nome: 'Zappatore', liv: 20, x: 4, y: 1 },
        { classe: 'arciere', liv: 20, x: 6, y: 2, ia: 'guardia' }, { classe: 'fuochista', liv: 20, x: 1, y: 2 }, { classe: 'predone', nome: 'Zappatore', liv: 20, x: 0, y: 11, turno: 3 }, { classe: 'alfiere', liv: 20, x: 7, y: 11, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Ghesk: Buonasera, Maerin. Spostati da quel prato, che dobbiamo scavare.
Maerin: Qui no.
Ghesk: Me lo dicono dappertutto. Perché qui no?
Maerin: Perché c'è mia madre.` },
        { quando: 'turno', turno: 2, testo: `Zappatore: Sergente, se c'è una tomba, io non scavo.
Ghesk: Nessuno scava finché non lo dico io. Intanto spostate loro.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Uno è salito dal ruscello, alle nostre spalle! Ha la pala!` },
        { quando: 'turno', turno: 4, testo: `Haldrek: Le luci non scappano. Si sono messe attorno ai sassi, tutte.
Maerin: Lo so. Facciamo come loro.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: `Ghesk: Fammi finire questo lavoro, ragazza. È l'unico che ho.
Maerin: Nove anni di buche, sergente. Che cosa sperava di trovarci?
Ghesk: La fine.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: `Haldrek: Oltre i sassi bianchi non si poteva venire.
Ghesk: Stavolta non ho chiesto. Vedi? Sto imparando da te.` },
        { quando: 'scontro', chi: 'Ghesk', con: 'ulmgar', testo: `Ghesk: Dottore. Lei l'ha scritto, e io l'ho portata. E adesso siamo qui tutti e due.
Ulmgar: Sì. Io però sono seduto dalla sua parte.` },
        { quando: 'scontro', chi: 'Zappatore', testo: `Zappatore: Scusate. Permesso. Scusate.` },
        { quando: 'ferito', chi: 'Ghesk', testo: `Ghesk: Lo sapevo che faceva male, qui.` },
        { quando: 'cade', chi: 'Ghesk', testo: `Ghesk: Fermi tutti. Posate le pale. Piano: non sul prato.` },
      ],
    },
    covoni: {
      nome: 'I covoni di Brannoth', premio: 130, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['c..::..c', '..b::b..', '.b.::.b.', '...::...', 'b.b::..b', '...::.h.', '.h.::...', '...::..t', 't..::.h.', '.w.::...', '...::...', 't..::..t'],
      nemici: [
        { classe: 'corazziere', nome: 'Tenente Brask', liv: 21, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'fuochista', nome: 'Attendente', liv: 19, x: 4, y: 2 }, { classe: 'fuochista', liv: 19, x: 1, y: 3 }, { classe: 'lanciere', liv: 19, x: 3, y: 4 },
        { classe: 'spadaccino', liv: 19, x: 5, y: 3 }, { classe: 'arciere', liv: 19, x: 6, y: 4 }, { classe: 'alfiere', liv: 19, x: 7, y: 6, turno: 3 }, { classe: 'fuochista', liv: 19, x: 0, y: 6, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Brask: L'ordine dice: «Appiccare il fuoco all'arrivo della nebbia». La nebbia è arrivata?
Attendente: È lì, signore. Davanti c'è una ragazza con un cappello.
Brask: Scrivi: «La nebbia ha bruciato il grano.»
Maerin: Guardi che la sentiamo.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: La nebbia sta andando sulle fiamme. È bagnata: le soffoca.
Maerin: Chi gliel'ha detto?
Sirrel: Nessuno. Credo che la conoscano, la gente che brucia i campi.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Un cavallo, da destra! Tenetelo lontano dai covoni!` },
        { quando: 'scontro', chi: 'Brask', con: 'drusk', testo: `Drusk: Quel campo l'ha seminato mio padre.
Brask: Si vede. Brucia benissimo.` },
        { quando: 'scontro', chi: 'Brask', con: 'maerin', testo: `Brask: Lei mi è utilissima, signorina. Se non fosse venuta, toccava inventarla.
Maerin: E quest'inverno che cosa mangeranno?
Brask: La rabbia. Riempie.` },
        { quando: 'scontro', chi: 'Attendente', testo: `Attendente: Io scrivo e basta! Ho anche la calligrafia brutta!` },
        { quando: 'ferito', chi: 'Brask', testo: `Brask: Continuate con le torce! Di me mi occupo io!` },
        { quando: 'cade', chi: 'Brask', testo: `Brask: Pazienza. Il fumo si vede già da tutta la valle.` },
        { quando: 'vittoria', testo: `Haldrek: Le torce! Spegnete le torce!` },
      ],
    },
    cantina: {
      nome: 'La cantina delle vetrerie', luce: 'interno', premio: 130, partenze: [[3, 6], [4, 6], [2, 6], [5, 6], [3, 7]], obiettivo: { tipo: 'resisti', turni: 5 },
      righe: ['###__###', '#______#', '#x#__#x#', '#______#', '#______#', '#______#', '#__F___#', '#______#', '#_x__x_#', '#______#', '#x#__#x#', '###__###'],
      nemici: [
        { classe: 'corazziere', liv: 24, x: 3, y: 1 }, { classe: 'spadaccino', liv: 24, x: 4, y: 1 }, { classe: 'predone', nome: 'Carrettiere', liv: 24, x: 2, y: 3 }, { classe: 'arciere', liv: 24, x: 5, y: 1 },
        { classe: 'lanciere', liv: 24, x: 3, y: 11, turno: 2 }, { classe: 'fuochista', liv: 24, x: 4, y: 11, turno: 2 }, { classe: 'spadaccino', liv: 24, x: 4, y: 0, turno: 3 }, { classe: 'predone', nome: 'Carrettiere', liv: 24, x: 3, y: 11, turno: 4 }, { classe: 'lanciere', liv: 24, x: 3, y: 0, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Due porte, una davanti e una dietro. Entrano da tutte e due.
Maerin: Orlisk ha le chiavi degli scaffali. Quanto gli serve?
Haldrek: Poco. Ma dev'essere un poco tranquillo. Mettiamoci in mezzo, e non passa nessuno.` },
        { quando: 'rinforzi', turno: 2, testo: `Sirrel: Eccoli, dalla porta di dietro!` },
        { quando: 'turno', turno: 3, testo: `Sirrel: Il primo scaffale è vuoto! Salgono dal camino!
Maerin: Quanti ne mancano?
Sirrel: Tu continua a combattere.` },
        { quando: 'turno', turno: 4, se: 'ommu_con_noi', testo: `Ommu: Dicono grazie. Alcuni dicono altre cose.
Maerin: Quali altre cose?
Ommu: Quelle che si dicono dopo tanto buio.` },
        { quando: 'turno', turno: 4, se: '!ommu_con_noi', testo: `Sirrel: Quelli dell'ultimo scaffale non vanno verso il camino.
Maerin: E dove vanno?
Sirrel: Da nessuna parte. Guardano i soldati.` },
        { quando: 'scontro', chi: 'Carrettiere', con: 'nevrin', testo: `Carrettiere: Nevrin? Ma tu qui ci lavoravi!
Nevrin: Appunto. So anche dov'è l'uscita. È dietro di te.` },
        { quando: 'scontro', chi: 'Carrettiere', testo: `Carrettiere: Devo consegnare prima dell'alba! Se faccio tardi mi trattengono la paga!` },
        { quando: 'vittoria', testo: `Haldrek: Se ne vanno! Hanno lasciato i carri vuoti!` },
      ],
    },
    seghe: {
      nome: 'Quelli dello scaffale in fondo', luce: 'bruma', premio: 130, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['k..tt..k', '.k....k.', '..x..x..', 'c......c', '.k.::.k.', '...::...', 'x..::..x', '~~~==~~~', '~~~==~~~', '...::...', '.k.::.k.', 't..::..t'],
      nemici: [
        { classe: 'spettro', nome: 'Hessur', arma: 'fulmine', liv: 27, x: 4, y: 2, ia: 'guardia', capo: true }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 3, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 25, x: 5, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 1, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 25, x: 2, y: 3, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 0, y: 9, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 25, x: 7, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Hessur: Con quella legna ci scaldavano il vetro. Adesso tocca a chi la tagliava.
Maerin: Questi uomini non sapevano a che cosa serviva!
Hessur: Nemmeno noi sapevamo perché ci prendevano. Ci hanno presi lo stesso.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Bodrik e i suoi sono chiusi nella baracca. La porta regge ancora.
Maerin: Li abbiamo fatti uscire noi, Haldrek.
Haldrek: Lo so. Adesso facciamo in modo che escano anche gli altri.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Dal fiume! Ce n'è uno sulla nostra riva!` },
        { quando: 'scontro', chi: 'Hessur', con: 'maerin', testo: `Hessur: Tu hai aperto il vaso. Spostati, e siamo pari.
Maerin: Non siamo pari. È per questo che non mi sposto.` },
        { quando: 'scontro', chi: 'Hessur', con: 'skarth', testo: `Skarth: Eravamo come voi.
Hessur: Eravate?
Skarth: Ci stiamo provando.` },
        { quando: 'scontro', chi: 'Hessur', con: 'ommu', testo: `Ommu: Venite su. C'è ancora l'erba.
Hessur: Ce la ricordiamo, l'erba. Ce la siamo ricordata tutte le sere.` },
        { quando: 'scontro', chi: 'Hessur', con: 'nevrin', testo: `Hessur: Questo odore. Vetro.
Nevrin: Sì. Lo soffiavo io.
Hessur: E lo dici così?
Nevrin: Non ho trovato un altro modo.` },
        { quando: 'scontro', chi: 'Hessur', testo: `Hessur: Togliti. Non sei tu quello che cerchiamo.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Caldo. Caldo. Basta caldo.` },
        { quando: 'ferito', chi: 'Hessur', testo: `Hessur: Undici inverni su uno scaffale. Da lì si vedeva il camino.` },
        { quando: 'cade', chi: 'Hessur', testo: `Hessur: Nel vetro no. Tutto, ma non rimetteteci nel vetro.` },
        { quando: 'vittoria', testo: `Maerin: Basta così. Nessuno li tocchi più.` },
      ],
    },
    riva: {
      nome: 'Il ponte, dall’altra parte', luce: 'tramonto', premio: 140, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['c..::..c', '...::...', 't..::..t', '.F.::.F.', '...::...', '~~~==~~~', '~~~==~~~', '~~~==~~~', '...::...', 't..::..h', '.h.::...', 't..::..t'],
      nemici: [
        { classe: 'alfiere', nome: 'Capitana Ardreth', arma: 'lancia', sprite: '@ardreth', liv: 25, x: 4, y: 3, ia: 'fermo', capo: true }, { classe: 'corazziere', nome: 'Guardia del ponte', liv: 23, x: 3, y: 5 }, { classe: 'corazziere', nome: 'Guardia del ponte', liv: 23, x: 4, y: 5 }, { classe: 'arciere', liv: 23, x: 2, y: 4, ia: 'guardia' },
        { classe: 'fuochista', liv: 23, x: 5, y: 4, ia: 'guardia' }, { classe: 'spadaccino', liv: 23, x: 3, y: 2 }, { classe: 'alfiere', liv: 23, x: 3, y: 0, turno: 3 }, { classe: 'lanciere', liv: 23, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Ardreth: Tenete il ponte, e basta. Se si ritirano, nessuno li insegua.
Haldrek: Una volta stava alla mia sinistra.
Maerin: Ti manca?
Haldrek: È ancora alla mia sinistra. È solo girata.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Il sole tocca i monti.
Maerin: Quanto ci resta?
Sirrel: Meno di quello che ci serve.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Un cavallo, dalla porta della città!` },
        { quando: 'scontro', chi: 'Ardreth', con: 'maerin', testo: `Ardreth: Alza quella guardia. Non voglio farti male per distrazione.
Maerin: Me l'hai insegnato tu.
Ardreth: E allora ascoltami, almeno su questo.` },
        { quando: 'scontro', chi: 'Ardreth', con: 'haldrek', testo: `Haldrek: Ti scopri a sinistra.
Ardreth: Di solito lì c'eri tu.` },
        { quando: 'scontro', chi: 'Ardreth', con: 'ommu', testo: `Ommu: Ollin. Ollin. Ollin. Lo teniamo a mente.
Ardreth: Non adesso.
Ommu: Dopo, allora. Ma lo teniamo.` },
        { quando: 'scontro', chi: 'Ardreth', con: 'skarth', testo: `Ardreth: Con te il garbo non serve.
Skarth: No. Con noi non serve.` },
        { quando: 'scontro', chi: 'Ardreth', testo: `Ardreth: Non ce l'ho con te. Torna dall'altra parte.` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia: Il vostro dottore mi ha ricucito una gamba, il mese scorso. Mi dispiace.` },
        { quando: 'ferito', chi: 'Ardreth', testo: `Ardreth: Sto in piedi. È la cosa che mi riesce meglio.` },
        { quando: 'cade', chi: 'Ardreth', testo: `Ardreth: Fermi. Giù le armi, tutti. Per un ponte non muore nessuno.` },
        { quando: 'vittoria', testo: `Sirrel: Il sole! Maerin, il sole!` },
      ],
    },
    piazza: {
      nome: 'L’ottava campana', luce: 'tramonto', premio: 140, suonaOgni: 3, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['cc####cc', 'c.._:..c', '...::...', 'x..::..x', '..t::t..', 'c.:::..c', '..:FF:..', '..::::..', '.x.::...', 'c..::..c', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'predone', nome: 'Mastra Angrith', sprite: '@angrith', liv: 25, x: 3, y: 2, ia: 'fermo', capo: true, conta: 'vicini_feriti' }, { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 21, x: 2, y: 5, ia: 'guardia', conta: 'vicini_feriti' }, { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 21, x: 6, y: 7, ia: 'guardia', conta: 'vicini_feriti' },
        { classe: 'arciere', nome: 'Vicino', sprite: '@vicino', liv: 21, x: 1, y: 3, ia: 'guardia', conta: 'vicini_feriti', se: 'bruma_in_citta' }, { classe: 'predone', nome: 'Vicina', sprite: '@vicina', liv: 21, x: 6, y: 4, ia: 'guardia', conta: 'vicini_feriti', se: 'bruma_in_citta' },
        { classe: 'corazziere', liv: 23, x: 4, y: 5 }, { classe: 'spadaccino', liv: 23, x: 5, y: 3 }, { classe: 'arciere', liv: 23, x: 5, y: 1, ia: 'guardia' }, { classe: 'lanciere', liv: 23, x: 4, y: 7 }, { classe: 'spadaccino', liv: 23, x: 0, y: 2, turno: 3 }, { classe: 'lanciere', liv: 23, x: 7, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Angrith: Ferma lì. Sopra questa porta c'è un ragazzo che ci tiene vivi tutti.
Maerin: Non è quello che fa, Angrith. Lasciami salire.
Angrith: Emmerel è morto su queste pietre. Tu c'eri.
Haldrek: Non dobbiamo batterli. Basta che tu arrivi alla porta, prima che lui suoni.` },
        { quando: 'turno', turno: 2, testo: `Maerin: I vicini lasciateli stare, se potete. Pensate ai soldati.
Haldrek: E se i vicini non lasciano stare noi?
Maerin: Allora corriamo.` },
        { quando: 'turno', turno: 3, testo: `Sirrel: Si sente la corda. La sta provando.
Maerin: Conta fino a tre, prima di tirare. Gliel'ho insegnato io.` },
        { quando: 'tocco', se: 'ommu_con_noi', testo: `Ommu: Fa male. Come tutte le sere.
Maerin: Lo so. No. Non lo sapevo.` },
        { quando: 'tocco', testo: `Haldrek: È lei? È la tua?
Maerin: Sì. Da sotto non l'avevo mai sentita.` },
        { quando: 'tocco', testo: `Haldrek: Suona ancora! La porta, Maerin, la porta!` },
        { quando: 'scontro', chi: 'Angrith', con: 'maerin', testo: `Angrith: Quella campana l'ho rimontata io. Con le mie mani.
Maerin: È montata bene.
Angrith: Non farmi i complimenti mentre ti picchio.` },
        { quando: 'scontro', chi: 'Angrith', con: 'kessrin', testo: `Angrith: Ti ho prestato il mio mantice!
Kessrin: E io te l'ho riparato. Fammi passare.` },
        { quando: 'scontro', chi: 'Vicina', con: 'maerin', testo: `Vicina: Ti ho tenuta in braccio, io.
Maerin: Lo so. Spostati, ti prego.` },
        { quando: 'scontro', chi: 'Vicina', testo: `Vicina: Siete entrati con quella roba! In piazza! Con i bambini!` },
        { quando: 'scontro', chi: 'Vicino', testo: `Vicino: Dietro di me c'è casa mia. Dove vuoi che vada?` },
        { quando: 'cade', chi: 'Angrith', testo: `Angrith: E va bene. Sali. Ma guardalo in faccia, quando lo fermi.` },
        { quando: 'cade', chi: 'Vicino', testo: `Vicino: Per dodici anni ti ho salutata tutte le mattine.` },
        { quando: 'vittoria', testo: `Maerin: Jorrin! Lascia la corda!` },
      ],
    },
    carri: {
      nome: 'Il guado senza chiodi', premio: 140, partenze: [[3, 8], [4, 8], [2, 9], [5, 9], [3, 9]], obiettivo: { tipo: 'scorta', x: 4, y: 0 },
      righe: ['tt..:.tt', 't..::..t', '.h.:...t', '...:..h.', 't..::...', '~~~==~~~', '~~~==~~~', 't..::..t', '...:....', '.t.:..t.', '...::...', 't..::..t'],
      scorta: [{ nome: 'Tarrob', sprite: '@tarrob', liv: 24, x: 3, y: 10 }, { nome: 'Hanneth', sprite: '@hanneth', liv: 24, x: 4, y: 10 }, { nome: 'Bodrik', sprite: '@bodrik', liv: 25, x: 3, y: 11 }],
      nemici: [
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 26, x: 4, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 26, x: 2, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 26, x: 5, y: 2, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 26, x: 6, y: 1 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 0, y: 10, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 7, y: 9, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 25, x: 3, y: 11, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Tarrob: Io là non ci passo. Ci sono le spine.
Maerin: Noi andiamo davanti. Voi venite avanti a due passi per volta, senza fermarvi.
Hanneth: E se ci fermano loro?
Maerin: Allora ci mettiamo in mezzo noi.` },
        { quando: 'inizio', se: 'skarth_con_noi', testo: `Spina: Skarth. Che ci fate con quelli?
Skarth: Strada. La facciamo fare a loro.
Spina: Trecento anni, e adesso gli spianate la strada.
Skarth: Per andarsene. Pensateci: è quello che volevamo.` },
        { quando: 'turno', turno: 3, testo: `Bodrik: Questo ponte l'ho fatto io. Con i chiodi, però.
Maerin: Tiene?
Bodrik: Se nessuno starnutisce.` },
        { quando: 'rinforzi', turno: 2, testo: `Hanneth: Dietro! Ce ne sono altri due dietro!
Maerin: Non lasciate soli gli ultimi!` },
        { quando: 'scontro', chi: 'Spina', con: 'maerin', testo: `Spina: Tu ci hai aperto il vaso.
Maerin: Sì. Per farvi tornare a casa.
Spina: Quale casa? C'è una strada sopra.` },
        { quando: 'scontro', chi: 'Spina', con: 'ommu', testo: `Ommu: Se ne stanno andando. Lasciateli andare.
Spina: Anche noi ce ne andavamo. Ci correvano dietro lo stesso.` },
        { quando: 'scontro', chi: 'Spina', con: 'Tarrob', testo: `Tarrob: Via! Sciò! Sono solo rape!` },
        { quando: 'scontro', chi: 'Hanneth', testo: `Hanneth: Lontano da loro! Quattro! Sono quattro, e restano quattro!` },
        { quando: 'salvo', chi: 'Hanneth', testo: `Hanneth: Uno, due, tre, quattro. Ci siamo tutti.` },
        { quando: 'salvo', chi: 'Tarrob', testo: `Tarrob: Passato! E non ho perso nemmeno una rapa!` },
        { quando: 'cade', chi: 'Tarrob', testo: `Tarrob: Il carro! No, no, lasciatelo. Correte, voi, correte!` },
        { quando: 'cade', chi: 'Hanneth', testo: `Hanneth: Giù tutti! Lasciate la roba! Datemi la mano!` },
        { quando: 'cade', chi: 'Bodrik', testo: `Bodrik: Il carro è andato. Era anche brutto. Ragazzi, a piedi!` },
        { quando: 'vittoria', testo: `Maerin: Avanti, avanti, fino agli alberi!` },
      ],
    },
    cava: {
      nome: 'Nove giorni di lavoro', luce: 'interno', premio: 150, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['##____##', '#__FF__#', '#_x__x_#', '#__##__#', '##____##', '#_x__x_#', '#______#', '###__###', '#x____x#', '#__##__#', '#______#', '##____##'],
      nemici: [
        { classe: 'predone', nome: 'Sovrastante Dorrek', sprite: '@dorrek', liv: 33, x: 3, y: 1, ia: 'fermo', capo: true }, { classe: 'corazziere', liv: 31, x: 4, y: 2, ia: 'guardia' }, { classe: 'arciere', liv: 31, x: 5, y: 1, ia: 'guardia' }, { classe: 'fuochista', liv: 31, x: 2, y: 4 },
        { classe: 'predone', nome: 'Sorvegliante', liv: 31, x: 5, y: 6 }, { classe: 'lanciere', liv: 31, x: 2, y: 6 }, { classe: 'spadaccino', liv: 31, x: 4, y: 7, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Dorrek: Avanti con quei cesti! Il Reggente vi ha offerto il viaggio, e voi battete la fiacca!
Maerin: Il viaggio dove?
Dorrek: Fin qui. C'è scritto sul retro.
Haldrek: Quelli lungo le pareti sono i passeggeri. State attenti a dove colpite.` },
        { quando: 'turno', turno: 2, testo: `Sorvegliante: Nessuno posi il piccone! Chi lo posa, ricomincia i nove giorni!` },
        { quando: 'turno', turno: 3, testo: `Ulmgar: Hanno le mani fasciate con le tende di casa. Quella a fiori era dei Wendrell.
Maerin: Dopo le curiamo. Prima apriamo.` },
        { quando: 'scontro', chi: 'Dorrek', con: 'maerin', testo: `Dorrek: Li hai fatti scappare di casa tu. Io gli ho dato un lavoro.
Maerin: Li hai chiusi a chiave.
Dorrek: Sennò la gente si distrae.` },
        { quando: 'scontro', chi: 'Dorrek', con: 'thessik', testo: `Dorrek: Thessik! Sei venuta a farti assumere?
Thessik: Sono venuta a prendere diciannove persone. Conta con me.` },
        { quando: 'scontro', chi: 'Sorvegliante', testo: `Sorvegliante: Fuori di qui! Avete la ricevuta?` },
        { quando: 'scontro', chi: 'thessik', testo: `Thessik: Conosco ogni sasso di questa miniera. E tu ci stai appoggiato.` },
        { quando: 'ferito', chi: 'Dorrek', testo: `Dorrek: Questo ve lo metto in conto!` },
        { quando: 'cade', chi: 'Dorrek', testo: `Dorrek: Le chiavi sono sul chiodo. Quando avranno fame, spiegateglielo voi.` },
        { quando: 'vittoria', testo: `Maerin: Posate i picconi! Si esce!` },
      ],
    },
    frontiera: {
      nome: 'La sbarra di Karrowen', luce: 'giorno', premio: 160, partenze: [[3, 8], [4, 8], [3, 9], [2, 9], [4, 9]], obiettivo: { tipo: 'scorta', x: 3, y: 0 },
      righe: ['MMM::MMM', 'MMF::FMM', 'MM.::.MM', 'M..:..hM', 'Mh.::..M', 'MM..:.MM', 'M..::..M', 'M.h:..tM', 'MM.::.MM', 'M..:...M', 'Mt.::..M', 'M..::.tM', 'MM.::.MM'],
      scorta: [{ nome: 'Nyssel', sprite: '@nyssel', liv: 28, x: 3, y: 10 }, { nome: 'Hanneth', sprite: '@hanneth', liv: 28, x: 4, y: 10 }, { nome: 'Tarrob', sprite: '@tarrob', liv: 28, x: 4, y: 11 }, { nome: 'Bodrik', sprite: '@bodrik', liv: 29, x: 3, y: 11 }],
      nemici: [
        { classe: 'corazziere', nome: 'Capoposto Veldrin', sprite: '@veldrin', liv: 30, x: 3, y: 2, capo: true, ia: 'guardia' }, { classe: 'lanciere', nome: 'Doganiere', liv: 28, x: 4, y: 3 }, { classe: 'arciere', nome: 'Doganiere', liv: 28, x: 5, y: 1, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Doganiere', liv: 28, x: 2, y: 4 },
        { classe: 'spadaccino', liv: 28, x: 2, y: 12, turno: 2 }, { classe: 'lanciere', liv: 28, x: 5, y: 12, turno: 2 }, { classe: 'fuochista', liv: 28, x: 2, y: 12, turno: 3 }, { classe: 'arciere', liv: 28, x: 5, y: 12, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Veldrin: State indietro! Oltre questa sbarra siete invasori!
Haldrek: L'ha detto davvero.
Maerin: L'ho detto anch'io, per nove anni. Stesso tono.` },
        { quando: 'rinforzi', turno: 2, testo: `Bodrik: Arrivano! Sono sotto l'ultimo carro!
Maerin: Metà davanti, metà dietro. I carri non si fermano!` },
        { quando: 'turno', turno: 3, testo: `Nyssel: La capra non vuole salire!
Haldrek: Spingila!
Nyssel: Spingila tu!` },
        { quando: 'scontro', chi: 'Veldrin', con: 'maerin', testo: `Veldrin: Se ne faccio passare trecento oggi, domani ne arrivano tremila.
Maerin: No. Siamo solo questi. Dietro non c'è più nessuno.` },
        { quando: 'scontro', chi: 'Veldrin', con: 'drusk', testo: `Drusk: Io faccio porte. Ve ne serve una?
Veldrin: Ce l'ho già. È questa, e tu la stai spaccando.` },
        { quando: 'scontro', chi: 'Veldrin', con: 'ommu', testo: `Veldrin: E quello che cos'è?
Ommu: Siamo quelli di prima. Voi siete quelli di dopo?` },
        { quando: 'scontro', chi: 'Doganiere', testo: `Doganiere: Indietro! C'è una lista! Bisogna essere sulla lista!` },
        { quando: 'scontro', chi: 'Nyssel', testo: `Nyssel: Giù le mani dalla capra!` },
        { quando: 'salvo', chi: 'Nyssel', testo: `Nyssel: Siamo di là! Drusk… Siamo di là!` },
        { quando: 'salvo', chi: 'Hanneth', testo: `Hanneth: Quattro. Ancora quattro.` },
        { quando: 'cade', chi: 'Nyssel', testo: `Nyssel: Il carro lasciatelo! La capra no! La capra no!` },
        { quando: 'cade', chi: 'Tarrob', testo: `Tarrob: Tenetevelo, il carro. Le gambe me le porto.` },
        { quando: 'cade', chi: 'Hanneth', testo: `Hanneth: Lasciate tutto. Io ho già in braccio quello che mi serve.` },
        { quando: 'cade', chi: 'Veldrin', testo: `Veldrin: Basta. Alzate la sbarra, prima che la rompano.
Maerin: L'abbiamo già rotta.` },
        { quando: 'vittoria', testo: `Haldrek: Quelli della torre tornano indietro. Il confine non lo passano.` },
      ],
    },
    mura: {
      nome: 'Il cancello che non c’è', luce: 'notte', premio: 170, partenze: [[3, 5], [4, 5], [2, 6], [5, 6], [3, 6]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['..t::t..', '.h.::...', 't..::..t', '...::...', '##F::F##', 'c..::..c', '...::...', '.x....x.', 'c..FF..c', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'spettro', nome: 'Sorrhun', arma: 'fulmine', liv: 32, x: 3, y: 0, ia: 'guardia', capo: true }, { classe: 'lupo', nome: 'Lupo di spine', liv: 30, x: 1, y: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 30, x: 6, y: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 30, x: 4, y: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 30, x: 3, y: 1 },
        { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 30, x: 4, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 30, x: 0, y: 1, turno: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 30, x: 5, y: 1, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Sorrhun: Niente campana. Niente porta. Ci avete lasciato aperto.
Maerin: Dentro ci sono solo vecchi e bambini. Non hanno mai suonato niente.
Sorrhun: Nemmeno i nostri.` },
        { quando: 'turno', turno: 2, testo: `Ardreth: Il cancello era largo quattro passi. State in mezzo, e nessuno passa di lato.
Maerin: L'hai misurato a passi.
Ardreth: Io misuro tutto. Così so quanto mi tocca coprire.` },
        { quando: 'turno', turno: 4, testo: `Sirrel: A est il cielo è già più chiaro. Con la luce si ritirano.
Maerin: Quanto manca?
Sirrel: Poco. Ma lo dicevo anche prima.` },
        { quando: 'scontro', chi: 'Sorrhun', con: 'ardreth', testo: `Ardreth: Questa voce io la conosco.
Sorrhun: Anche noi conosciamo la tua. Quella sera gridavi un nome.` },
        { quando: 'scontro', chi: 'Sorrhun', con: 'maerin', testo: `Sorrhun: Vi riprendete la valle anche dopo averla lasciata.
Maerin: Non la riprendo. Sto solo sulla porta.` },
        { quando: 'scontro', chi: 'Sorrhun', con: 'skarth', testo: `Sorrhun: Eravate dei nostri.
Skarth: Lo siamo. È per questo che facciamo male.` },
        { quando: 'scontro', chi: 'Spina', con: 'ardreth', testo: `Ardreth: Avanti. Uno alla volta. Ho tempo fino a domattina.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Fuori! Tocca a voi stare fuori!` },
        { quando: 'cade', chi: 'Sorrhun', testo: `Sorrhun: Le spine. Senza le spine siamo così pochi.` },
        { quando: 'vittoria', testo: `Maerin: Il sole. È finita. Non inseguiteli.` },
      ],
    },
    locanda: {
      nome: 'La locanda di notte', luce: 'interno', premio: 180, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 8]], obiettivo: { tipo: 'tutti' },
      righe: ['###__###', '#______#', '#_x__x_#', '#______#', '#x____x#', '#______#', '#_x__x_#', '#______#', '#_F__F_#', '#______#', '####_###'],
      nemici: [
        { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', liv: 32, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', liv: 30, x: 4, y: 2 }, { classe: 'spadaccino', liv: 30, x: 2, y: 3 }, { classe: 'lanciere', liv: 30, x: 5, y: 3 }, { classe: 'arciere', liv: 30, x: 4, y: 0, ia: 'guardia' },
        { classe: 'ombra', liv: 30, x: 4, y: 10, turno: 3 }, { classe: 'spadaccino', liv: 30, x: 3, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Maelvorn: Buonasera. Cerchiamo un ragazzo che sa suonare le campane.
Maerin: Le campane sono finite.
Maelvorn: Ne resta una. Fatevi da parte, e nessuno si fa male. Nemmeno i piatti.` },
        { quando: 'turno', turno: 2, testo: `Ghesk: Attenti alla cucina. Se li ho addestrati bene, uno passa di là.
Haldrek: E li hai addestrati bene?
Ghesk: Stasera spero di no.` },
        { quando: 'rinforzi', turno: 3, testo: `Ulmgar: Dalla cucina! Ne è entrato uno dalla cucina!
Maerin: Lontano dal bancone! Tutti attorno al bancone!` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'maerin', testo: `Maelvorn: Nove anni di servizio impeccabile, signorina. Nel suo fascicolo non c'è una macchia.
Maerin: Ne aggiunga una.` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ghesk', testo: `Maelvorn: Sergente! Lei ha un ordine!
Ghesk: Sì, signore. È ancora chiuso.` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ulmgar', testo: `Maelvorn: Dottore. Quella bella firma ci servirebbe ancora.
Ulmgar: Mi si è rotta la mano.
Maelvorn: Non mi pare.
Ulmgar: Quella con cui firmavo.` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'haldrek', testo: `Maelvorn: Lei risulta disperso da anni.
Haldrek: Continui a cercarmi.` },
        { quando: 'scontro', chi: 'ghesk', testo: `Ghesk: Mi dispiace, ragazzo. Domani, se ti chiedono, di' che ero più alta.` },
        { quando: 'ferito', chi: 'Maelvorn', testo: `Maelvorn: Questa veste è di seta! Avete idea di quanto costa?` },
        { quando: 'cade', chi: 'Maelvorn', testo: `Maelvorn: Basta così. Voi continuate. Io devo raccogliere i miei fogli.` },
        { quando: 'vittoria', testo: `Haldrek: Giù le armi. E rimettete a posto le sedie.` },
      ],
    },
    vecchi: {
      nome: 'Quelli a piedi', luce: 'giorno', premio: 170, partenze: [[3, 8], [4, 8], [2, 9], [5, 9], [3, 7]], obiettivo: { tipo: 'scorta', x: 3, y: 0 }, scortati: { id: 'vecchi', testo: 'Fai passare i vecchi', conto: 'Vecchi' },
      scorta: [{ nome: 'Ottwin', sprite: '@ottwin', conta: 'ottwin_preso', liv: 27, x: 3, y: 9 }, { nome: 'Griselka', sprite: '@griselka', conta: 'griselka_presa', liv: 27, x: 4, y: 10 }, { nome: 'Dunnel', sprite: '@lattaio', conta: 'dunnel_preso', liv: 27, x: 3, y: 11 }, { nome: 'Hobrik', sprite: '@hobrik', conta: 'hobrik_preso', liv: 27, x: 4, y: 12 }],
      righe: ['..t::t..', '.h.::...', '...::.t.', 't..::...', '...:::..', '.k..::.h', '..t.::..', 'h..::...', '...::.t.', '.t.::...', '...::..t', '..:::...', '.t.::.t.'],
      nemici: [
        { classe: 'spadaccino', nome: 'Caporale Bruddin', liv: 31, x: 4, y: 2, ia: 'guardia', capo: true }, { classe: 'lanciere', nome: 'Guardia', liv: 29, x: 2, y: 4 }, { classe: 'arciere', nome: 'Guardia', liv: 29, x: 5, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia', liv: 29, x: 5, y: 4 },
        { classe: 'spadaccino', nome: 'Guardia', liv: 29, x: 2, y: 12, turno: 2 }, { classe: 'lanciere', nome: 'Guardia', liv: 29, x: 5, y: 12, turno: 2 }, { classe: 'alfiere', nome: 'Guardia', liv: 29, x: 6, y: 11, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Bruddin: Signori, per favore! Risalite sul carro! C'è la banda!
Ottwin: Sono anni che cammino verso qualcosa, giovanotto. Oggi so anche dove.
Haldrek: Fanno due passi per volta. Davanti serve la strada libera.` },
        { quando: 'rinforzi', turno: 2, testo: `Griselka: Ce ne sono altri dietro! Io però non mi giro, che mi fa male il collo!
Maerin: Non serve. Guardi avanti, ai tetti… agli alberi.` },
        { quando: 'turno', turno: 3, testo: `Hobrik: Ci fermiamo un momento?
Haldrek: No, Hobrik.
Hobrik: Chiedevo per lui. Mi sembra stanco.` },
        { quando: 'scontro', chi: 'Bruddin', con: 'maerin', testo: `Bruddin: Lei è sulla lista! Ha un posto riservato!
Maerin: Dove?
Bruddin: Alla corda.` },
        { quando: 'scontro', chi: 'Bruddin', con: 'ghesk', testo: `Bruddin: Sergente! Ma lei non era in pensione?
Ghesk: Ci sto andando, Bruddin. Ti togli?` },
        { quando: 'scontro', chi: 'Bruddin', con: 'haldrek', testo: `Bruddin: Sono solo quattro vecchi! Perché ci tiene tanto?
Haldrek: Perché sono solo quattro vecchi.` },
        { quando: 'scontro', chi: 'Ottwin', testo: `Ottwin: Giù le mani! Ho una bottiglia, e so usarla!` },
        { quando: 'scontro', chi: 'Griselka', testo: `Griselka: Vergogna! Tua madre lo sa che cosa fai?` },
        { quando: 'salvo', chi: 'Ottwin', testo: `Ottwin: Arrivato. Avvisate le mie ginocchia, che sono ancora indietro.` },
        { quando: 'salvo', chi: 'Griselka', testo: `Griselka: Ecco. E adesso chi mi restituisce il fiato?` },
        { quando: 'salvo', chi: 'Hobrik', testo: `Hobrik: Sono ultimo? Bene. Ultimo si vede meglio.` },
        { quando: 'salvo', chi: 'Dunnel', testo: `Dunnel: Nemmeno una bottiglia rotta. Una, ma era vuota.` },
        { quando: 'cade', chi: 'Hobrik', testo: `Hobrik: Va bene, va bene, salgo sul carro. Almeno ha i cuscini?` },
        { quando: 'cade', chi: 'Griselka', testo: `Griselka: Non mi spingere, che so sedermi da sola.` },
        { quando: 'cade', chi: 'Ottwin', testo: `Ottwin: Andate avanti! Io vi faccio il tifo dal carro!` },
        { quando: 'cade', chi: 'Dunnel', testo: `Dunnel: Va bene, mi fermo! Ma il latte lasciatelo all'ombra!` },
        { quando: 'cade', chi: 'Bruddin', testo: `Bruddin: E adesso come glielo spiego, quattro sedie vuote?` },
        { quando: 'vittoria', testo: `Haldrek: Basta così. Fateli sedere. Loro, intendo.` },
      ],
    },
    fonderia: {
      nome: 'La fonderia', luce: 'interno', premio: 180, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '#_x__x_#', '#______#', '##_xx_##', '#______#', '#x____x#', '#______#', '#__xx__#', '#______#', '###__###'],
      nemici: [
        { classe: 'predone', nome: 'Mastra Brinna', sprite: '@brinna', liv: 31, x: 3, y: 1, ia: 'fermo', capo: true }, { classe: 'fuochista', nome: 'Fonditore', liv: 29, x: 2, y: 2, ia: 'guardia' }, { classe: 'predone', nome: 'Fonditore', liv: 29, x: 5, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 29, x: 2, y: 6 }, { classe: 'lanciere', nome: 'Guardia', liv: 29, x: 5, y: 6, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia', liv: 29, x: 5, y: 2, ia: 'guardia' },
        { classe: 'fuochista', nome: 'Fonditore', liv: 29, x: 4, y: 0, turno: 3 }, { classe: 'predone', nome: 'Fonditore', liv: 29, x: 3, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Brinna: Chiudete quella porta! Il bronzo prende freddo!
Maerin: La nona è già appesa. Qui che cosa vi resta da fare?
Brinna: Restare. Finché il fuoco è acceso, nessuno mi chiede dove vado.` },
        { quando: 'turno', turno: 2, testo: `Kessrin: Guarda che tiraggio. Tre bocche d'aria, e nemmeno uno sbuffo di fumo.
Maerin: Kessrin.
Kessrin: Lo so, lo so. Prima la battaglia.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Ne scendono altri, dalle scale in fondo! Hanno ancora il grembiule!` },
        { quando: 'scontro', chi: 'Brinna', con: 'maerin', testo: `Brinna: Diciannove colate, per averla senza una bolla. Diciannove!
Maerin: E bussava anche alla prima?
Brinna: Taci, e fatti sotto.` },
        { quando: 'scontro', chi: 'Brinna', con: 'kessrin', testo: `Brinna: Tu di fuoco ne capisci. Dimmi se ne hai mai vista una così.
Kessrin: Mai. È bellissima. È per questo che mi viene da piangere.` },
        { quando: 'scontro', chi: 'Brinna', con: 'thessik', testo: `Thessik: Quel bronzo l'hanno scavato i miei.
Brinna: E io l'ho fatto cantare. Ognuno fa la sua parte.
Thessik: I miei la loro l'hanno finita sotto un sasso.` },
        { quando: 'scontro', chi: 'Brinna', con: 'ghesk', testo: `Brinna: Se è per la paga, sergente, sei in ritardo di tre mesi.` },
        { quando: 'ferito', chi: 'Brinna', testo: `Brinna: Ho le braccia di una che batte da quarant'anni. Vi conviene insistere.` },
        { quando: 'scontro', chi: 'Fonditore', testo: `Fonditore: Attenti a dove pestate! Quello stampo è ancora umido!` },
        { quando: 'cade', chi: 'Brinna', testo: `Brinna: Basta. Basta, che mi rompete gli stampi.` },
      ],
    },
    platea: {
      nome: 'Quaranta sedie', luce: 'tramonto', premio: 190, partenze: [[3, 9], [4, 9], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '..x..x..', '..::::..', '..x..x..', '...::...', '..x..x..', '...::...', '.t.::.t.', '...::...', 't..::..t'],
      nemici: [
        { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', liv: 32, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', nome: 'Guardia d’onore', liv: 29, x: 3, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia d’onore', liv: 29, x: 4, y: 4 }, { classe: 'lanciere', nome: 'Guardia d’onore', liv: 29, x: 1, y: 5 }, { classe: 'spadaccino', nome: 'Guardia d’onore', liv: 29, x: 6, y: 5 }, { classe: 'arciere', nome: 'Guardia d’onore', liv: 29, x: 5, y: 1, ia: 'guardia' },
        { classe: 'arciere', nome: 'Guardia d’onore', liv: 29, x: 2, y: 2, ia: 'guardia', se: 'dal_portone' }, { classe: 'alfiere', nome: 'Guardia d’onore', liv: 29, x: 7, y: 8, turno: 3, se: 'dal_portone' }, { classe: 'lanciere', nome: 'Guardia d’onore', liv: 29, x: 0, y: 8, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'dal_portone', testo: `Maelvorn: La campanara! Con un giorno di preavviso le avrei fatto scrivere un discorso.
Maerin: Ne ho uno corto. Fermate la nona.
Maelvorn: Guardie d'onore! Con garbo! C'è gente seduta!` },
        { quando: 'inizio', se: '!dal_portone', testo: `Maelvorn: Chi ha fatto entrare il formaggio?
Sirrel: Il formaggio è entrato da solo.
Maelvorn: Guardie d'onore! Con garbo! C'è gente seduta!` },
        { quando: 'turno', turno: 2, testo: `Ghesk: Attenti alle panche. Lì c'è chi non può alzarsi.
Maerin: Restiamo sulla strada. Nel mezzo.` },
        { quando: 'rinforzi', turno: 3, testo: `Sirrel: Dal fianco! Uno ha ancora la bandierina in mano!` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'maerin', testo: `Maelvorn: Ha idea di quanto costa spostare quaranta sedie?
Maerin: Lei ne ha spostate quattromila.` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ulmgar', testo: `Maelvorn: Dottore! Come va la mano?
Ulmgar: Guarita. Adesso scrive solo cose vere, ed è lentissima.` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ghesk', testo: `Maelvorn: Lei è una disertrice!
Ghesk: Ho dato le dimissioni. Le ha sotto la zuppa.` },
        { quando: 'scontro', chi: 'Maelvorn', con: 'haldrek', testo: `Maelvorn: Lei! Ma la smetta di ricomparire!
Haldrek: Le avevo detto di continuare a cercarmi.` },
        { quando: 'ferito', chi: 'Maelvorn', testo: `Maelvorn: La banda! Fate suonare la banda! Che non si accorgano!` },
        { quando: 'cade', chi: 'Maelvorn', testo: `Maelvorn: Il programma… Qualcuno annunci che c'è un cambio nel programma.` },
        { quando: 'vittoria', testo: `Maerin: State tutti bene? Restate seduti. È finita.` },
      ],
    },
    bicchieri: {
      nome: 'La stanza dei bicchieri', luce: 'interno', premio: 200, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#_F__F_#', '#______#', '#x_xx_x#', '#______#', '##_##_##', '#______#', '#x____x#', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'fuochista', nome: 'Primo Campanaro', sprite: '@campanaro', arma: 'fulmine', liv: 37, x: 3, y: 1, ia: 'fermo', capo: true }, { classe: 'ombra', nome: 'Servitore', liv: 33, x: 2, y: 4 }, { classe: 'ombra', nome: 'Servitore', liv: 33, x: 5, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 33, x: 3, y: 6, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia', liv: 33, x: 1, y: 6, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia', liv: 33, x: 5, y: 2, ia: 'guardia' },
        { classe: 'ombra', nome: 'Servitore', liv: 33, x: 3, y: 11, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Primo Campanaro: Avete bussato. Non lo fa più nessuno.
Maerin: Ce l'ha insegnato mia madre.
Primo Campanaro: No, ragazza. Bussare in questa valle l'ho insegnato io. Poi ho insegnato il resto.` },
        { quando: 'turno', turno: 2, testo: `Ommu: Sugli scaffali. Ci siamo noi, sugli scaffali. Tanti, tanti giorni di noi.
Maerin: Ommu, guarda me. Non guardare lì.
Ommu: Uno solo che beve. Tutti questi per uno solo.` },
        { quando: 'turno', turno: 3, testo: `Ulmgar: Ho visitato quest'uomo quarant'anni fa. Era già così. Identico.
Sirrel: E non ti sei chiesto come faceva?
Ulmgar: Mi hanno detto: buona salute.` },
        { quando: 'rinforzi', turno: 4, testo: `Sirrel: Dietro! Dalle scale, senza un rumore!` },
        { quando: 'scontro', chi: 'Campanaro', con: 'maerin', testo: `Primo Campanaro: Tiri con le gambe. Bene. Chi te l'ha insegnato?
Maerin: Emmerel.
Primo Campanaro: E a lui un altro, e a quello un altro. Alla fine sono sempre io.` },
        { quando: 'scontro', chi: 'Campanaro', con: 'ommu', testo: `Primo Campanaro: Ah. Una che parla.
Ommu: Parlavamo anche prima. Avevi la bocca piena.` },
        { quando: 'scontro', chi: 'Campanaro', con: 'skarth', testo: `Skarth: Trecento anni che cerchiamo la tua faccia.
Primo Campanaro: E com'è?
Skarth: Piccola.` },
        { quando: 'scontro', chi: 'Campanaro', con: 'haldrek', testo: `Haldrek: Io le portavo il bicchiere. Tutte le mattine, dritto, per non rovesciarlo.
Primo Campanaro: Mai versata una goccia. Un ottimo ragazzo.` },
        { quando: 'scontro', chi: 'Campanaro', con: 'ghesk', testo: `Ghesk: Tre anni di quel servizio. Potevo farlo cadere una volta.
Primo Campanaro: Ne avreste portato un altro.` },
        { quando: 'ferito', chi: 'Campanaro', testo: `Primo Campanaro: Che strano. Mi ero dimenticato che faceva male.` },
        { quando: 'cade', chi: 'Campanaro', testo: `Primo Campanaro: Fermi. Fermi, che cadono i bicchieri.` },
      ],
    },
    nona: {
      nome: 'La nona', luce: 'tramonto', premio: 0, muta: true, entro: 7, scaduto: 'Il sole è sceso, e la nona ha suonato.', partenze: [[3, 9], [4, 9], [2, 9], [5, 9], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '#_x__x_#', '#______#', '#______#', '#_F__F_#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', arma: 'spadone', sprite: '@caldrecht', liv: 36, x: 3, y: 2, ia: 'fermo', capo: true }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 32, x: 3, y: 4, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 32, x: 4, y: 4, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 32, x: 1, y: 3, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 32, x: 6, y: 3, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 32, x: 1, y: 6 }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 32, x: 6, y: 6 }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 32, x: 4, y: 10, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'jorrin_alla_torre', testo: `Caldrecht: Resta lì. Al ragazzo ho detto che lo fa per te. Non gli rovinare la sera.
Maerin: Lei l'ha sentito, quel vecchio. Sa che cosa fa questa campana!
Caldrecht: So che cosa ho fatto io per averla. Se adesso non suona, l'ho fatto per niente.` },
        { quando: 'inizio', se: '!jorrin_alla_torre', testo: `Caldrecht: Lo so, a che cosa serve. L'ho sentito quando l'hai sentito tu.
Maerin: Allora lasci quella corda!
Caldrecht: Trent'anni, Maerin. Se adesso non suona, li ho fatti per niente.` },
        { quando: 'turno', turno: 3, testo: `Sirrel: Il sole! È a un dito dai monti!
Maerin: Non guardatelo. Avanti!` },
        { quando: 'turno', turno: 5, testo: `Ulmgar: Senti? Bussano ancora, là dentro.
Maerin: Arrivo. Diglielo, che arrivo.` },
        { quando: 'turno', turno: 7, testo: `Sirrel: Sta toccando la cima! Maerin!` },
        { quando: 'suona', testo: `Maerin: Sono io. Resta lì ancora un momento.
Haldrek: Con chi parli?
Maerin: Con qualcuno che non ha mai smesso di bussare.` },
        { quando: 'rinforzi', turno: 3, testo: `Ghesk: Alle spalle! Sono gli ultimi, sotto non c'è più nessuno!` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'maerin', testo: `Caldrecht: Di' la verità. Se funzionasse davvero, una volta sola, l'avresti suonata.
Maerin: Ci ho pensato una notte intera.
Caldrecht: E poi?
Maerin: Poi hanno bussato.` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'haldrek', testo: `Caldrecht: Con te accanto avrei dormito meglio.
Haldrek: Dormiva già troppo bene.` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ulmgar', testo: `Caldrecht: Siamo rimasti in due, a quel tavolo.
Ulmgar: Uno.` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ghesk', testo: `Caldrecht: Il mio ordine era chiarissimo.
Ghesk: Non l'ho mai aperto. Che cosa diceva?` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ommu', testo: `Caldrecht: Non sapevo nemmeno che aveste una voce.
Ommu: Chi suona non sente.` },
        { quando: 'scontro', chi: 'Caldrecht', con: 'skarth', testo: `Skarth: Tu eri il prossimo della lista. Dopo il vecchio.
Caldrecht: E adesso?
Skarth: Adesso ti tieni quello che hai fatto. È più lungo.` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia del consiglio: È vero, quello che dicevano sulle scale? Del bicchiere?` },
        { quando: 'ferito', chi: 'Caldrecht', testo: `Caldrecht: Manca così poco. Lasciatemi almeno finire.` },
        { quando: 'cade', chi: 'Caldrecht', testo: `Caldrecht: Basta. Lasciate stare le guardie. Non sono stati loro.` },
      ],
    },
    vetrata: {
      nome: 'La notte dei vetri', luce: 'interno', premio: 130, suonaOgni: 2, nostra: true, campana: { x: 3, y: 12 }, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#______#', '#x____x#', '#______#', '#______#', '##_##_##', '#______#', '#x____x#', '#__xx__#', '#______#', '#______#', '#______#', '###CC###'],
      nemici: [
        { classe: 'spettro', nome: 'Vhorr', arma: 'fulmine', liv: 22, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 2, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 5, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 2, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 5, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 4, y: 3, ia: 'guardia' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 3, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Vhorr: Rompete i vetri! Tutti! Prima quelli in basso, che ci sono i piccoli!
Ardreth: Stanno facendo a pezzi le casse. Ci sono i miei, là sotto!
Maerin: Tenete la porta. La campana farà il resto.` },
        { quando: 'tocco', testo: `Maerin: Suonano. State indietro, e lasciatela lavorare.
Haldrek: Non abbiamo fatto niente. E loro cadono lo stesso.` },
        { quando: 'rinforzi', turno: 3, testo: `Haldrek: Altri, dallo scarico! Con le mani piene di vetro!` },
        { quando: 'scontro', chi: 'Vhorr', con: 'maerin', testo: `Vhorr: Ti conosciamo. Tutte le sere, alla stessa ora.
Maerin: Ancora per poco.
Vhorr: Sì. È quello che abbiamo sentito.` },
        { quando: 'scontro', chi: 'Vhorr', con: 'ardreth', testo: `Ardreth: Hanno vent'anni, quei due sulle scale!
Vhorr: I nostri quanti ne hanno? Li vedi, nel vetro? Contali.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Fuori! Escono tutti! Fuori!` },
        { quando: 'cade', chi: 'Vhorr', testo: `Vhorr: Ne mancavano tre. Tre vasi soltanto.` },
      ],
    },
    lampade: {
      nome: 'Le finestre inchiodate', luce: 'notte', premio: 130, partenze: [[3, 6], [4, 6], [2, 7], [5, 7], [3, 7]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['MM.::.MM', 'Mt.::.tM', '...::...', 't..::..h', '.x.::.x.', 'c..::..c', 'c..FF..c', '...::...', 'c..::..c', '..x::x..', 'c..::..c', 'MM.::.MM'],
      nemici: [
        { classe: 'spettro', nome: 'Spina', arma: 'fulmine', liv: 21, x: 3, y: 1 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 2, y: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 5, y: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 4, y: 0 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 3, y: 11 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 4, y: 11, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 4, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 3, y: 0, turno: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 3, y: 11, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Maerin: Dentro tutti! Chiudete le porte!
Haldrek: Qui non c'è una campana. Si fa alla vecchia maniera.
Ardreth: Schiena contro schiena, in mezzo alla strada. Fino all'alba.` },
        { quando: 'turno', turno: 2, testo: `Sirrel: Una casa ha la porta aperta! Quella con la gallina!
Maerin: Ci penso dopo, alla gallina!` },
        { quando: 'turno', turno: 3, testo: `Drusk: Una campana sola. Se avessero avuto una campana sola, qui dormivano.
Haldrek: Colpisci, Drusk. Poi ne parliamo.` },
        { quando: 'rinforzi', turno: 4, testo: `Sirrel: Dall'alto! Un lupo, e sta puntando le case!` },
        { quando: 'turno', turno: 5, testo: `Maerin: Da dietro quella finestra ci guarda una bambina.
Haldrek: Allora facciamole vedere che stiamo in piedi.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Questi buchi erano nostri! Il freddo, adesso, tocca a voi!` },
        { quando: 'vittoria', testo: `Haldrek: Il sole. Se ne vanno. Aprite, è finita.` },
      ],
    },
    gancio: {
      nome: 'Il settimo batacchio', luce: 'bruma', premio: 140, muta: true, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 2 },
      righe: ['h.t..t.h', '..:::...', 't.:C:..h', '..:::.t.', 'h..:...h', '.t.:.t..', '...::...', 't..h:..t', '...::...', '.t.:..h.', 'h..::...', '...::..t', 't..::.t.'],
      nemici: [
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 22, x: 4, y: 3, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 2, y: 3, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 2, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 5, y: 4, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 1, y: 4 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 0, y: 8, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 7, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: È quella, in cima. Che cosa bisogna fare?
Maerin: Arrivarci sotto, e girare una vite. La giro io. Voi apritemi la strada.
Haldrek: Dove vai tu, vado io.` },
        { quando: 'suona', testo: `Ulmgar: Hai bussato. Si sono fermati ad ascoltare. Credono che sia lei.
Maerin: Lo so. Passiamo, adesso, finché ci credono.` },
        { quando: 'turno', turno: 3, testo: `Sirrel: Non ci inseguono. Stanno tutti davanti alla campana.
Maerin: Sanno che cos'ho nella sacca.` },
        { quando: 'rinforzi', turno: 4, testo: `Thessik: Ne salgono altri, dal lato della frana!` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: `Spina vecchia: Una come te veniva qui a toglierli. Tu che cosa porti?
Maerin: Quello che mancava.` },
        { quando: 'scontro', chi: 'Spina', con: 'thessik', testo: `Thessik: Dodici anni fuori dalla mia porta! Dodici!
Spina: Era la nostra, la porta.` },
        { quando: 'cade', chi: 'Spina vecchia', testo: `Spina vecchia: Sotto ci sono quelli che dormono. Fate piano, almeno.` },
      ],
    },
    cerchio: {
      nome: 'Quelli che non si spostano', luce: 'bruma', premio: 0, aprono: 5, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 3 },
      righe: ['h..t.t.h', '..h..h..', '........', '........', '........', '........', 't......t', '.h....h.', '........', 't..t...t', '........', '........', 'h......h'],
      nemici: [
        { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 14, x: 2, y: 2, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Anuun', sprite: '@anuun', liv: 22, x: 3, y: 2, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 14, x: 4, y: 2, ia: 'quieto', conta: 'quieti_spenti' },
        { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 14, x: 2, y: 3, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 14, x: 4, y: 3, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 14, x: 3, y: 4, ia: 'quieto', conta: 'quieti_spenti', se: '!ommu_andato' }, { classe: 'sciame', nome: 'Ommu', sprite: '@luce', liv: 16, x: 3, y: 4, ia: 'quieto', conta: 'ommu_spento', se: 'ommu_andato' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 21, x: 1, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 6, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 0, y: 4, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 7, y: 5, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 21, x: 7, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Anuun: Mettetevi vicini, piccoli. Così sentite meno freddo.
Haldrek: Non hanno armi. Non fanno niente. Stanno lì.
Maerin: Il ferro è in mezzo a loro. Attenti ai Rovi, arrivano dai lati.` },
        { quando: 'turno', turno: 3, testo: `Haldrek: Le luci mi guardano. Non si sono ancora mosse.` },
        { quando: 'apre', testo: `Anuun: Avanti, fatele posto. Ha fretta, poverina.
Haldrek: Si spostano. Maerin, si spostano da sole.` },
        { quando: 'scontro', chi: 'Quieto', testo: `Quieto: Scusa. Siamo in mezzo?` },
        { quando: 'scontro', chi: 'Ommu', testo: `Ommu: Scusa. Siamo in mezzo. Non sappiamo dove metterci.` },
        { quando: 'cade', chi: 'Ommu', testo: `Ommu: Adesso siamo di meno.` },
        { quando: 'scontro', chi: 'Anuun', testo: `Anuun: Hai le mani fredde. Te l'avevo detto, di coprirti.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Loro non si difendono! Lo facciamo noi, per loro!` },
        { quando: 'cade', chi: 'Quieto', testo: `Haldrek: Non ha fatto rumore. Maerin, non ha fatto nemmeno rumore.` },
        { quando: 'cade', chi: 'Anuun', testo: `Anuun: Non è niente. Non è niente. Finisci pure.` },
      ],
    },
    sassi: {
      nome: 'Le mani occupate', luce: 'tramonto', premio: 150, suonaOgni: 2, nostra: true, campana: { x: 3, y: 12 }, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['MMM.::MM', 'MMh.:.MM', 'Mt..::hM', 'M..::..M', 'Mh.:...M', 'M..::.tM', 'MM.::..M', 'M..:h..M', 'Mt.::..M', 'M...::.M', 'Mh..::hM', 'M..::..M', 'MM.::.MM'],
      nemici: [
        { classe: 'spettro', nome: 'Sorrhun', arma: 'fulmine', liv: 23, x: 4, y: 2, ia: 'guardia', capo: true, se: '!skarth_andato' }, { classe: 'spettro', nome: 'Skarth', sprite: '@skarth', arma: 'fulmine', liv: 23, x: 4, y: 2, ia: 'guardia', capo: true, se: 'skarth_andato' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 3, y: 3, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 5, y: 3, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 2, y: 5 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 5, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 3, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 1, y: 7 },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 6, y: 9, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 4, y: 1, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 1, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: '!skarth_andato', testo: `Sorrhun: Rimettetelo dov'era.
Maerin: Fateci passare. Tra poco non sentirete più niente.
Sorrhun: Sì. È proprio quello.` },
        { quando: 'inizio', se: 'skarth_andato', testo: `Skarth: Te l'avevamo detto. Se suoni, ti fermiamo.
Maerin: Skarth, togliti. Non voglio.
Skarth: Nemmeno noi. Eppure eccoci qua, tutti e due.` },
        { quando: 'tocco', testo: `Maerin: Eccola. La sentite? Ci apre la strada.
Haldrek: La sento. La sentono tutti.` },
        { quando: 'turno', turno: 3, testo: `Haldrek: Con questo coso in spalla non posso alzare lo scudo come si deve.
Maerin: Stammi dietro. Per una volta.` },
        { quando: 'scontro', chi: 'Sorrhun', con: 'maerin', testo: `Sorrhun: Quel ferro stava sopra una dei tuoi. L'hai tolto anche a lei.` },
        { quando: 'scontro', chi: 'Sorrhun', con: 'ardreth', testo: `Ardreth: Questa voce io la conosco.
Sorrhun: Anche noi conosciamo la tua.
Ardreth: Bene. Allora sai perché.` },
        { quando: 'scontro', chi: 'Skarth', con: 'maerin', testo: `Skarth: La giacca che ci hai dato. L'abbiamo tenuta.
Maerin: Non parlarmi. Ti prego.` },
        { quando: 'scontro', chi: 'Skarth', con: 'ardreth', testo: `Ardreth: Ho camminato dietro di te per giorni. Aspettavo questo.
Skarth: Lo sappiamo. Ti sentivamo contare.` },
        { quando: 'cade', chi: 'Sorrhun', testo: `Sorrhun: Eravamo tanti. Adesso si dice «sono».` },
        { quando: 'cade', chi: 'Skarth', testo: `Skarth: Avevi promesso di chiedercelo più di una volta. Di smettere.` },
      ],
    },
    covoni_nona: {
      nome: 'I forconi', luce: 'tramonto', premio: 150, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '...::...', '.w.::...', 't..::.h.', '...::..t', '.h.::...', '...::.h.', 'b.b::..b', '...::...', '.b.::.b.', '..b::b..', 'c..::..c'],
      nemici: [
        { classe: 'predone', nome: 'Tarrob', sprite: '@tarrob', liv: 22, x: 3, y: 1, ia: 'guardia', capo: true, conta: 'contadini_feriti' }, { classe: 'arciere', nome: 'Cacciatore', liv: 21, x: 6, y: 2, ia: 'guardia', conta: 'contadini_feriti' }, { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 21, x: 1, y: 4, conta: 'contadini_feriti' }, { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 21, x: 3, y: 5, conta: 'contadini_feriti' },
        { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 21, x: 4, y: 3, conta: 'contadini_feriti' }, { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 21, x: 2, y: 3, conta: 'contadini_feriti' }, { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 21, x: 1, y: 6, ia: 'guardia', conta: 'contadini_feriti' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 21, x: 6, y: 5, turno: 2 },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 21, x: 7, y: 3, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 21, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Tarrob: Buttate giù quella porta e vi buttiamo fuori noi! Con questi!
Haldrek: Sono forconi, Maerin.
Maerin: Lo vedo. Basta fermare Tarrob. Gli altri tornano a casa.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Ogni forcone che cade è uno che a novembre non raccoglie.` },
        { quando: 'rinforzi', turno: 2, testo: `Haldrek: Rovi, dal bosco! Hanno sentito che qui non suona più niente.` },
        { quando: 'scontro', chi: 'Tarrob', con: 'maerin', testo: `Tarrob: Io ti ho dato una mela, quest'estate!
Maerin: Me la ricordo.
Tarrob: Allora ridammi quella!` },
        { quando: 'scontro', chi: 'Tarrob', con: 'drusk', testo: `Tarrob: Drusk! La tua casa era quella là!
Drusk: Lo so qual era la mia casa.` },
        { quando: 'scontro', chi: 'Vicina', testo: `Vicina: Ce l'hanno riportata con il nastro! Con il nastro!` },
        { quando: 'cade', chi: 'Vicino', testo: `Vicino: Ahi! La gamba! Ma sei quella che suonava, tu?` },
        { quando: 'cade', chi: 'Tarrob', testo: `Tarrob: Basta. Basta! Mettete giù. Che se la prendano.` },
      ],
    },
    carro_campane: {
      nome: 'Il carro che suona', luce: 'bruma', premio: 160, scortati: { id: 'campane', testo: 'Fai passare i carri delle campane', conto: 'Carri' }, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'scorta', x: 3, y: 0 },
      righe: ['t..::..t', '...::...', '.t.:..t.', '...:....', 't..::..t', '~~~==~~~', '~~~==~~~', 't..::...', '...:..h.', '.h.:...t', 't..::..t', 'tt..:.tt'],
      scorta: [{ nome: 'Primo carro', sprite: '@vicino', liv: 24, x: 1, y: 11 }, { nome: 'Secondo carro', sprite: '@vicino', liv: 24, x: 6, y: 11 }, { nome: 'Terzo carro', sprite: '@vicina', liv: 24, x: 0, y: 11 }],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 1, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 5, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 7, y: 4 },
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 23, x: 0, y: 2, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 0, y: 8, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 22, x: 7, y: 2, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 7, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Ci hanno sentiti arrivare da mezz'ora. A ogni buca facciamo din.
Maerin: Allora non fermate i carri. Mai.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: I lupi mordono le ruote. Non i cavalli: le ruote.` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: `Spina vecchia: Sette, tutte insieme. Non le avevamo mai viste dormire.
Maerin: Guardatele bene. Dopo non ci saranno più.
Spina vecchia: E tu dici che è una buona notizia.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Buttatele nel fiume! Nel fiume!` },
        { quando: 'cade', chi: 'Spina vecchia', testo: `Spina vecchia: Andrai avanti anche senza braccia. Le abbiamo viste, quelle come te.` },
        { quando: 'salvo', testo: `Haldrek: Uno è passato. Senti come trema.` },
      ],
    },
    nido_fuoco: {
      nome: 'Prima del disgelo', luce: 'notte', premio: 150, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['h..tt..h', '...::...', 'k..::..k', '..k.....', '.t....t.', 'k..t...k', '...:....', '.k.:..k.', '...::..t', 't..:....', '...::.k.', 'k..::..t', '...::...', 't..::..t'],
      nemici: [
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 27, x: 0, y: 0, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 2, y: 1, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 4, y: 2, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 3, y: 5 },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 1, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 25, x: 2, y: 3, ia: 'guardia' }, { classe: 'sciame', nome: 'Piccolo', sprite: '@luce', liv: 19, x: 0, y: 3, ia: 'quieto', conta: 'piccoli_spenti' }, { classe: 'sciame', nome: 'Piccolo', sprite: '@luce', liv: 19, x: 6, y: 5, ia: 'quieto', conta: 'piccoli_spenti' },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 1, y: 7, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 25, x: 0, y: 10, turno: 3 }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 7, y: 4, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Maerin: È quell'albero, in cima. Arrivo io, con la torcia. Una volta sola, e poi più niente.
Haldrek: Una volta sola. L'hai detto anche ai prati.` },
        { quando: 'inizio', se: 'sirrel_con_noi', testo: `Sirrel: Vi porto io. Così almeno non calpestate niente, prima.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Quelle due luci non scappano. Credo che abbiano appena imparato a volare.` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: `Spina vecchia: Sono centomila, là dentro. Il più grande ha un mese.
Maerin: Lo so.
Spina vecchia: No. Se lo sapevi, eri già tornata indietro.` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'sirrel', testo: `Spina vecchia: Tu ci passavi in mezzo in punta di piedi.
Sirrel: Sì. Sta' zitto. Per favore, sta' zitto.` },
        { quando: 'scontro', chi: 'Piccolo', testo: `Piccolo: È mattina?` },
        { quando: 'cade', chi: 'Piccolo', testo: `Haldrek: Era la metà della mia mano.` },
        { quando: 'cade', chi: 'Spina vecchia', testo: `Spina vecchia: Dormono. Non svegliateli, almeno.` },
        { quando: 'vittoria', testo: `Haldrek: Ci siamo. Adesso, però, tocca a te.` },
      ],
    },
    bosco_sirrel: {
      nome: 'L’ultima freccia', luce: 'notte', premio: 150, partenze: [[5, 10], [4, 10], [5, 9], [4, 9]], obiettivo: { tipo: 'capo' },
      righe: ['ttMMh.:t', 't..k.:.k', '.h..::.k', 'k..::..k', 'w.k:..h.', 'ww.:.k..', '.w.::..k', 'k.k.:..k', 'k...:.h.', '.kh.::.k', 'tk.k.:.t', 'ttk..:tt'],
      nemici: [
        { classe: 'arciere', nome: 'Sirrel', sprite: '@sirrel', arma: 'arcolungo', liv: 27, x: 6, y: 1, ia: 'guardia', capo: true }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 1, y: 4 }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 6, y: 3 },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 4, y: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 25, x: 1, y: 0, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 0, y: 3, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 25, x: 6, y: 5, turno: 3 },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 1, y: 7, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Sirrel: Fermatevi lì. Ho una freccia per uno, e una in più.
Maerin: Sirrel, non voglio farti male.
Sirrel: Neanche a loro volevi farne. Eppure guarda come sei brava.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Le tira ai piedi. Non ne ha ancora messa una addosso a nessuno.` },
        { quando: 'turno', turno: 4, testo: `Sirrel: Senti che silenzio, Maerin? Qui prima c'erano le civette. Mangiavano le zanzare. Le zanzare mangiavano loro.
Maerin: Non capisco.
Sirrel: Lo so.` },
        { quando: 'scontro', chi: 'Sirrel', con: 'maerin', testo: `Sirrel: Camminavi così piano, l'estate scorsa. Te l'avevo insegnato io.` },
        { quando: 'scontro', chi: 'Sirrel', con: 'haldrek', testo: `Haldrek: Sirrel. Mangia qualcosa, almeno. Sei magra.
Sirrel: Vieni con me, Haldrek. Non sei come lei.
Haldrek: No. Per questo resto.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Lei ci ha messo nella faretra. Nella faretra! Per scaldarci!` },
        { quando: 'cade', chi: 'Sirrel', testo: `Sirrel: Va bene. Basta. Metto giù l'arco. Gli altri lasciali stare.` },
      ],
    },
    forno_nona: {
      nome: 'La fonderia fredda', luce: 'interno', premio: 170, entro: 9, scaduto: 'Il bronzo si è raffreddato, e la nona si è crepata.', partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '#_x__x_#', '#______#', '##_xx_##', '#______#', '#x____x#', '#______#', '#__xx__#', '#______#', '###__###'],
      nemici: [
        { classe: 'fuochista', nome: 'Kessrin', sprite: '@kessrin', arma: 'vampa', liv: 25, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'spadaccino', nome: 'Nevrin', sprite: '@nevrin', arma: 'vetro', liv: 24, x: 6, y: 2, ia: 'guardia' }, { classe: 'predone', nome: 'Fonditore', liv: 23, x: 1, y: 4 }, { classe: 'predone', nome: 'Fonditore', liv: 23, x: 3, y: 3 },
        { classe: 'fuochista', nome: 'Soffiatore', liv: 23, x: 5, y: 4 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 23, x: 2, y: 5 }, { classe: 'lanciere', nome: 'Fonditore', liv: 23, x: 1, y: 6, ia: 'guardia' }, { classe: 'predone', nome: 'Fonditore', liv: 23, x: 1, y: 9, turno: 3 },
        { classe: 'spadaccino', nome: 'Soffiatore', liv: 23, x: 6, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Kessrin: Tardi, Maerin! Senti che bel fresco!
Maerin: Kessrin, chiudi le prese d'aria.
Kessrin: Vieni a chiuderle tu. Sono tutte dietro di me.` },
        { quando: 'turno', turno: 3, testo: `Haldrek: Il bronzo sta cambiando colore. Quanto tempo abbiamo?
Maerin: Poco. Fino al nono turno, forse.` },
        { quando: 'turno', turno: 7, testo: `Maerin: Si sente già scricchiolare. Avanti!` },
        { quando: 'scontro', chi: 'Kessrin', con: 'maerin', testo: `Kessrin: Ho passato la vita a fare cose che poi scoppiavano. Una volta la voglio rompere io, e apposta.` },
        { quando: 'scontro', chi: 'Kessrin', con: 'drusk', testo: `Drusk: Con quel bronzo si torna a casa, Kessrin!
Kessrin: Quale casa? Io ti ho fatto un tetto. Tu sai fare solo il muro intorno.` },
        { quando: 'scontro', chi: 'Nevrin', testo: `Nevrin: Ho le mani che tremano da vent'anni. Oggi no.` },
        { quando: 'scontro', chi: 'Fonditore', testo: `Fonditore: L'abbiamo colata noi! La rompiamo noi!` },
        { quando: 'cade', chi: 'Nevrin', testo: `Nevrin: Nella cantina. Andate a vedere. Mille vasi. Chiedetevi a che servono.` },
        { quando: 'cade', chi: 'Kessrin', testo: `Kessrin: Chiudetele, allora. Tanto lo sai anche tu che non doveva venire bene.` },
      ],
    },
    cantina_ulmgar: {
      nome: 'I tappi', luce: 'interno', premio: 160, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#x#__#x#', '#______#', '#_x__x_#', '#______#', '#__F___#', '#______#', '#______#', '#______#', '#x#__#x#', '#______#', '###__###'],
      nemici: [
        { classe: 'curatrice', nome: 'Ulmgar', sprite: '@ulmgar', arma: 'brace', liv: 26, x: 3, y: 1, ia: 'guardia', capo: true, conta: 'ulmgar_colpito' }, { classe: 'curatrice', nome: 'Wenlow', sprite: '@wenlow', arma: 'fulmine', liv: 25, x: 6, y: 2, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 24, x: 1, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 24, x: 3, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 24, x: 4, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 24, x: 6, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 24, x: 1, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 24, x: 1, y: 8, turno: 2 },
        { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 24, x: 6, y: 7, turno: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 24, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Ulmgar: Duecentonovantuno. Aspetta un momento, Maerin, che perdo il conto.
Maerin: Che cosa stai facendo?
Ulmgar: Quello che dovevo fare prima che tu nascessi. Duecentonovantadue.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Quelli con le spine gli girano intorno. Lui continua a svitare.` },
        { quando: 'turno', turno: 4, testo: `Ulmgar: Trecentosei. Scusate le mani, sono lente.` },
        { quando: 'scontro', chi: 'Ulmgar', con: 'maerin', testo: `Ulmgar: Tieni il gomito basso. Così. Brava.
Maerin: Smettila!
Ulmgar: Non posso. È l'unica cosa che so fare con te.` },
        { quando: 'scontro', chi: 'Ulmgar', con: 'haldrek', testo: `Ulmgar: Tu lo sai, vero, che dopo di me tocca a te?
Haldrek: Sì.` },
        { quando: 'scontro', chi: 'Wenlow', testo: `Wenlow: Ho fatto nascere mezza valle! Non mi metto a dormire adesso!` },
        { quando: 'cade', chi: 'Wenlow', testo: `Wenlow: Sto bene. Sto bene. La lampada, che non si rompa.` },
        { quando: 'cade', chi: 'Ulmgar', testo: `Ulmgar: Ecco. L'ultimo è duro. Lascialo, lo apro da seduto.` },
      ],
    },
    seggio_nona: {
      nome: 'Una firma sola', luce: 'interno', premio: 200, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_####_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', sprite: '@caldrecht', arma: 'spadone', liv: 26, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 23, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 23, x: 4, y: 2, ia: 'guardia' }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 23, x: 3, y: 3 },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 23, x: 1, y: 5 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 23, x: 3, y: 6 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 23, x: 4, y: 4, ia: 'guardia' }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 23, x: 6, y: 5, turno: 2 },
        { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 23, x: 1, y: 7, turno: 3 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 23, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Il Reggente Caldrecht: Consiglieri, la nona non si suona. Chi è d'accordo rimanga seduto.
Haldrek: Non si alza nessuno. Maerin, dormono.
Maerin: Dormono sempre. Io sono in piedi.` },
        { quando: 'turno', turno: 3, testo: `Il Reggente Caldrecht: Bada, ragazza. Quella sedia è comodissima. Non ci si alza più.` },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'maerin', testo: `Il Reggente Caldrecht: Mi hai chiesto se ci si abitua. Ti ricordi che cosa ti ho risposto?
Maerin: Di no.
Il Reggente Caldrecht: Ho mentito.` },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'haldrek', testo: `Il Reggente Caldrecht: Haldrek. Anche tu contro di me. Lo sai dove porta?
Haldrek: So dove sta lei. Il resto lo vedo quando ci arrivo.` },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'ardreth', testo: `Il Reggente Caldrecht: Capitana, un ordine è un ordine.
Ardreth: Sì. Ma il suo è di fermarsi.` },
        { quando: 'scontro', chi: 'Guardia del consiglio', testo: `Guardia del consiglio: Chi comanda, adesso? Qualcuno mi dica chi comanda!` },
        { quando: 'cade', chi: 'Il Reggente Caldrecht', testo: `Il Reggente Caldrecht: Basta. Aprite le porte. È sua.` },
      ],
    },
    portone_nona: {
      nome: 'Davanti al portone', luce: 'tramonto', premio: 180, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['t..::..t', '.h.::.h.', '...::...', '...::...', '..C::...', '...::...', '.t.::.t.', '...::...', '##_::_##', '#______#', '#_F__F_#', '###__###'],
      nemici: [
        { classe: 'predone', nome: 'Tarrob', sprite: '@tarrob', liv: 23, x: 3, y: 1, ia: 'guardia', capo: true, se: '!thessik_andata', conta: 'contadini_feriti' }, { classe: 'predone', nome: 'Capocava Thessik', sprite: '@thessik', liv: 24, x: 3, y: 1, ia: 'guardia', capo: true, se: 'thessik_andata' }, { classe: 'predone', nome: 'Minatore', liv: 22, x: 0, y: 1 }, { classe: 'predone', nome: 'Minatore', liv: 22, x: 2, y: 2 },
        { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 22, x: 1, y: 5, conta: 'contadini_feriti' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 6, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 0, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 2, y: 4 },
        { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 22, x: 1, y: 7, turno: 2, conta: 'contadini_feriti' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 6, y: 6, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 2, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 4, y: 1, turno: 3 },
        { classe: 'arciere', nome: 'Minatore', liv: 22, x: 6, y: 2, turno: 4 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 23, x: 7, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Il portone deve tenere fino a sera. Dopo, dici tu, non servirà più.
Maerin: Dopo non servirà più niente di tutto questo.
Haldrek: No. Niente.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Guarda là. Quel lupo si è messo davanti alla donna con la falce. Per ripararla.
Maerin: Sta' attento al fianco.` },
        { quando: 'turno', turno: 5, testo: `Haldrek: Non gridano nemmeno. Hai notato?` },
        { quando: 'scontro', chi: 'Tarrob', testo: `Tarrob: Mi sono raddrizzato il forcone! Ci ho messo tutta la settimana!` },
        { quando: 'scontro', chi: 'Capocava Thessik', con: 'maerin', testo: `Capocava Thessik: Le ho detto che era in prestito! Le ho detto una bugia, per te!
Maerin: Domani potrà dormire con la finestra aperta.
Capocava Thessik: Non ci dorme, con la finestra aperta! Voleva suonare!` },
        { quando: 'scontro', chi: 'Vicina', testo: `Vicina: Rivoglio la nebbia! Mi senti? Rivoglio la nebbia!` },
        { quando: 'scontro', chi: 'Spina', con: 'ardreth', testo: `Spina: Hai ancora il pupazzo, donna di ferro?
Ardreth: Non parlare di lui!
Spina: Neanche noi dormiamo, sai?` },
        { quando: 'vittoria', testo: `Haldrek: Se ne vanno. È sera, Maerin.` },
      ],
    },
    scale_nona: {
      nome: 'Novantanove gradini', luce: 'interno', premio: 0, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'spettro', nome: 'Skarth', sprite: '@skarth', arma: 'fulmine', liv: 30, x: 1, y: 3, ia: 'guardia', se: 'skarth_andato' }, { classe: 'spettro', nome: 'Sorrhun', arma: 'fulmine', liv: 30, x: 2, y: 1, ia: 'guardia', se: '!skarth_andato' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 28, x: 1, y: 4, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 28, x: 6, y: 3, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 28, x: 4, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 28, x: 3, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 28, x: 1, y: 6 }, { classe: 'sciame', nome: 'Luce persa', sprite: '@luce', liv: 26, x: 5, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 28, x: 2, y: 10, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 28, x: 1, y: 2, turno: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 28, x: 6, y: 1, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'haldrek_via', testo: `Maerin: Haldrek? Haldrek, sei tu?
Ghesk: Non è lui, signora. Sono entrati dalle fogne. Quelli che restano.
Maerin: Allora passiamo. Mi aspetta di sopra.` },
        { quando: 'turno', turno: 2, testo: `Maerin: Copritemi a sinistra. No. A sinistra non c'è nessuno. Lo so.` },
        { quando: 'scontro', chi: 'Skarth', con: 'maerin', testo: `Skarth: Siamo l'ultima cosa che dice di no?
Maerin: Quasi.` },
        { quando: 'scontro', chi: 'Sorrhun', con: 'maerin', testo: `Sorrhun: Siamo l'ultima cosa che dice di no?
Maerin: Quasi.` },
        { quando: 'scontro', chi: 'Luce persa', testo: `Luce persa: Mi sono persa. Dov'è su?` },
        { quando: 'scontro', chi: 'Spina', con: 'ardreth', testo: `Ardreth: Questo è per Ollin. Anche questo. Anche questo!` },
        { quando: 'cade', chi: 'Skarth', testo: `Skarth: Eravamo tuoi amici per nove giorni. È stato bello.` },
        { quando: 'cade', chi: 'Sorrhun', testo: `Sorrhun: Adesso siamo pochi. Domani non si potrà più nemmeno dire «siamo».` },
        { quando: 'cade', chi: 'Luce persa', testo: `Luce persa: Ah. Era su.` },
      ],
    },
    corda_nona: {
      nome: 'Haldrek', luce: 'tramonto', premio: 0, corda: true, partenze: [[3, 12], [4, 12], [3, 11], [4, 11], [2, 11]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '###__###'],
      nemici: [
        { classe: 'corazziere', nome: 'Haldrek', sprite: '@haldrek_solo', liv: 30, x: 3, y: 2, ia: 'fermo', capo: true },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Non alzo lo scudo. L'ho scelto largo per te, ti ricordi?` },
      ],
    },
    guardie_strada: {
      nome: 'Fin dove non ha detto', luce: 'bruma', premio: 130, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['tt.::.tt', 't..::..h', 'h...::.t', '.t..::..', 'M..::.hM', 'MM.::..t', 'Mt..::..', 'h...::.h', '.t.::.t.', 'M..F:..M', 'Mh.::.hM', 'MMM..MMM'],
      nemici: [
        { classe: 'lanciere', nome: 'Capitano Strannoc', liv: 17, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', nome: 'Guardia', liv: 15, x: 3, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 15, x: 1, y: 4 }, { classe: 'spadaccino', nome: 'Guardia', liv: 15, x: 6, y: 3 },
        { classe: 'arciere', nome: 'Guardia', liv: 15, x: 0, y: 2, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia', liv: 15, x: 1, y: 0, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia', liv: 15, x: 5, y: 5 }, { classe: 'lanciere', nome: 'Guardia', liv: 15, x: 7, y: 8, turno: 2 },
        { classe: 'spadaccino', nome: 'Guardia', liv: 15, x: 1, y: 7, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Capitano Strannoc: Fermi lì! Ho l'ordine di accompagnarvi.
Maerin: Dove?
Capitano Strannoc: L'ordine non lo dice. Dice solo di accompagnarvi forte.` },
        { quando: 'turno', turno: 3, testo: `Haldrek: Combattono da stanchi. Hanno fatto tutta la notte di corsa per arrivarci.` },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'maerin', testo: `Capitano Strannoc: Metà! Mio nonno ci è morto, per quella valle intera!
Maerin: E il mio ci è vissuto. Forse. Non lo so.` },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'haldrek', testo: `Capitano Strannoc: Haldrek. Ti insegnavo io a tenere lo scudo.
Haldrek: Più alto, dicevate. L'ho sempre tenuto più largo.` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia: Che cosa c'è scritto sul foglio? No, davvero. Non ce l'hanno detto!` },
        { quando: 'cade', chi: 'Capitano Strannoc', testo: `Capitano Strannoc: Basta! Basta. L'elmo. Chi ha visto il mio elmo?` },
      ],
    },
    lume_riva: {
      nome: 'Quelli sbagliati', luce: 'notte', premio: 130, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'resisti', turni: 5 },
      righe: ['tt.::.tt', 't..::..t', '..F::F..', '.t.::.t.', '...::...', '~~~==~~~', '~~~==~~~', '...::...', '.h.::.t.', 't..::..h', '...::...', 't..::..t'],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 1, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 0, y: 1 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 2, y: 2 },
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 21, x: 3, y: 0, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 1, y: 0 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 7, y: 2, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 5, y: 2, turno: 3 },
        { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 6, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Maerin: Nessuno insegua nessuno. Teniamo il lume acceso, e basta.
Haldrek: E se lo spengono loro?
Maerin: Lo riaccendo.` },
        { quando: 'turno', turno: 3, testo: `Haldrek: Dietro di loro ci sono delle luci piccole. Non fanno niente. Guardano chi vince.
Maerin: No. Guardano come.` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: `Spina vecchia: Hai portato la carta. L'ultima volta era una pentola.` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'skarth', testo: `Spina vecchia: Stai dalla parte del lume, adesso?
Skarth: Fa meno freddo.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Metà? La metà di che cosa? La metà di che cosa!` },
        { quando: 'vittoria', testo: `Haldrek: Se ne vanno. Il lume c'è ancora.` },
      ],
    },
    mulino_riga: {
      nome: 'Mezza macina', luce: 'tramonto', premio: 140, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '...::...', '~~~==~~~', '~~~==~~~', '.b..::.b', '...::...', '..c::c..', 't..::..t', '.b.::.b.', '...::...', '~~~==~~~', '~~~==~~~', '..t::t..', '...::...'],
      nemici: [
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 20, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'fuochista', nome: 'Incendiario', liv: 18, x: 0, y: 6 }, { classe: 'fuochista', nome: 'Incendiario', liv: 18, x: 1, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 18, x: 5, y: 0, ia: 'guardia' },
        { classe: 'predone', nome: 'Incendiario', liv: 18, x: 4, y: 3 }, { classe: 'predone', nome: 'Incendiario', liv: 18, x: 3, y: 6 }, { classe: 'arciere', nome: 'Guardia', liv: 18, x: 5, y: 5, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia', liv: 18, x: 0, y: 9, turno: 2 },
        { classe: 'predone', nome: 'Incendiario', liv: 18, x: 7, y: 1, turno: 3 }, { classe: 'fuochista', nome: 'Incendiario', liv: 18, x: 1, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Ispettore Pellwick: Il mulino sta sulla vostra riga. Senza mulino, niente riga. È aritmetica!
Maerin: C'è gente, lì dentro!
Ispettore Pellwick: Ho fatto bussare. Due volte. È il regolamento.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Prima quelli con le torce. Il resto può aspettare.` },
        { quando: 'scontro', chi: 'Ispettore Pellwick', con: 'maerin', testo: `Ispettore Pellwick: Ho qui un modulo per gli incendi. Vuole firmarlo lei?` },
        { quando: 'scontro', chi: 'Ispettore Pellwick', con: 'kessrin', testo: `Kessrin: Quella miscela è bagnata, ispettore. Un lavoro fatto male è un'offesa anche per chi brucia.` },
        { quando: 'scontro', chi: 'Incendiario', testo: `Incendiario: Mi pagano a torcia! A torcia!` },
        { quando: 'cade', chi: 'Ispettore Pellwick', testo: `Ispettore Pellwick: Annoti. «Incendio sospeso, causa opposizione.»` },
      ],
    },
    galleria_bassa: {
      nome: 'La miccia', luce: 'interno', premio: 150, entro: 9, scaduto: 'La miccia è arrivata in fondo, e la galleria è crollata.', partenze: [[3, 12], [4, 12], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['####_###', '#__F___#', '#_##_#_#', '#__#___#', '##___#_#', '#_~~___#', '#_~~_#_#', '#____#_#', '#_#____#', '#_#_##_#', '#______#', '##____##', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Guardia della miniera', liv: 20, x: 1, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia della miniera', liv: 20, x: 3, y: 4, ia: 'guardia' }, { classe: 'predone', nome: 'Guardia della miniera', liv: 20, x: 5, y: 5 }, { classe: 'predone', nome: 'Guardia della miniera', liv: 20, x: 6, y: 3 },
        { classe: 'fuochista', nome: 'Artificiere', liv: 21, x: 4, y: 3, ia: 'guardia' }, { classe: 'lanciere', nome: 'Guardia della miniera', liv: 20, x: 4, y: 7 }, { classe: 'spadaccino', nome: 'Guardia della miniera', liv: 20, x: 1, y: 6, turno: 3 }, { classe: 'arciere', nome: 'Guardia della miniera', liv: 20, x: 1, y: 1, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Maerin: La polvere è in fondo. Abbiamo nove turni, credo. Forse meno.
Haldrek: Come lo sai?
Maerin: Thessik ha guardato la miccia e ha contato con le dita. Ne ha usate nove.` },
        { quando: 'turno', turno: 4, testo: `Haldrek: La sento sfrigolare. È già dietro l'angolo.` },
        { quando: 'turno', turno: 7, testo: `Maerin: Correte! Chi è davanti vada, non mi aspetti!` },
        { quando: 'scontro', chi: 'Artificiere', testo: `Artificiere: L'ho già accesa! Non è che si può disaccendere!` },
        { quando: 'scontro', chi: 'Guardia della miniera', testo: `Guardia della miniera: Se la chiudono, resto senza lavoro anch'io! Ma prima mi pagano!` },
        { quando: 'cade', chi: 'Artificiere', testo: `Artificiere: Il secchio. Usate il secchio. Io non ve l'ho detto.` },
      ],
    },
    casa_nyssel: {
      nome: 'Il foglio di carta', luce: 'notte', premio: 160, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 9]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['##.::.##', 't..::..t', '.c.::.c.', '...::...', 'c..::..c', '..t::t..', '...FF...', '.c.::.c.', '...CC...', 'c..::..c', '...::...', '.c.::.c.'],
      nemici: [
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 21, x: 1, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 21, x: 2, y: 1 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 21, x: 0, y: 1 }, { classe: 'fuochista', nome: 'Incendiario', liv: 21, x: 5, y: 0 },
        { classe: 'fuochista', nome: 'Incendiario', liv: 21, x: 3, y: 0 }, { classe: 'predone', nome: 'Incendiario', liv: 21, x: 6, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 21, x: 5, y: 3 }, { classe: 'corazziere', nome: 'Guardia', liv: 21, x: 3, y: 3, turno: 2 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 21, x: 7, y: 3, turno: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 22, x: 7, y: 1, turno: 4 }, { classe: 'lanciere', nome: 'Guardia', liv: 21, x: 4, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Rovi e guardie. Non si guardano nemmeno, tra loro.
Maerin: Hanno litigato per trecento anni. Per una notte si sono messi d'accordo su di me.` },
        { quando: 'turno', turno: 3, testo: `Maerin: Il foglio ce l'ha la capra!
Haldrek: Come, ce l'ha la capra?` },
        { quando: 'scontro', chi: 'Spina vecchia', testo: `Spina vecchia: Metà è una parola di voi. Noi non ce l'abbiamo!` },
        { quando: 'scontro', chi: 'Incendiario', testo: `Incendiario: Stavolta mi pagano a casa! A casa intera!` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Questo l'abbiamo già bruciato una volta. Che cosa ci fa ancora in piedi?` },
        { quando: 'cade', chi: 'Guardia', testo: `Guardia: Aiutami, tu, con le spine. Ah, già. Scusa.` },
        { quando: 'vittoria', testo: `Haldrek: È giorno. Se ne vanno. Ognuno per la sua strada, vedi? Come prima.` },
      ],
    },
    tavolo_acqua: {
      nome: 'Un tavolo in mezzo al fiume', luce: 'notte', premio: 170, partenze: [[3, 6], [4, 6], [2, 6], [5, 6], [3, 7]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tt.::.tt', '...::...', '..h::...', 't..::..t', '~~~==~~~', '~______~', '~______~', '~______~', '~~~==~~~', 't..::..t', '...::...', '.h.::...', '...::..t', 'tt.::.tt'],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 0, y: 0 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 2, y: 1 }, { classe: 'spettro', nome: 'Hessur', arma: 'fulmine', liv: 24, x: 4, y: 2, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 5, y: 0 },
        { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 0, y: 2 }, { classe: 'corazziere', nome: 'Guardia', liv: 22, x: 3, y: 13 }, { classe: 'lanciere', nome: 'Guardia', liv: 22, x: 5, y: 12 }, { classe: 'arciere', nome: 'Guardia', liv: 22, x: 1, y: 12 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 7, y: 3, turno: 3 }, { classe: 'spadaccino', nome: 'Guardia', liv: 22, x: 4, y: 13, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 22, x: 3, y: 3, turno: 4 }, { classe: 'fuochista', nome: 'Guardia', liv: 22, x: 3, y: 13, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Rovi dal lato nord. Guardie dal lato sud. E noi in mezzo, su un tavolo.
Maerin: È qui che dovevamo stare domani. Siamo solo in anticipo.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Ci sono due ponti, e sono stretti. Uno io. L'altro chi lo tiene?` },
        { quando: 'scontro', chi: 'Hessur', con: 'maerin', testo: `Hessur: Ti sei messa sulla riga. Sulla riga si prendono i colpi di tutti.
Maerin: L'ho notato.` },
        { quando: 'scontro', chi: 'Hessur', con: 'skarth', testo: `Hessur: Fratelli. Quanti eravate?
Skarth: Tanti. Te lo ricordi anche tu.
Hessur: Sì. Per questo.` },
        { quando: 'scontro', chi: 'Hessur', con: 'ardreth', testo: `Ardreth: Una sera sola, Maerin. Una sera ancora posso farlo.` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia: Con chi stiamo? Con quelli là? No? E allora perché ci sono anche loro?` },
        { quando: 'cade', chi: 'Hessur', testo: `Hessur: Non finisce. Hai solo deciso dove metterla.` },
        { quando: 'vittoria', testo: `Haldrek: Il tavolo tiene. Domani, però, lo asciughiamo.` },
      ],
    },
    carro_nona: {
      nome: 'Il primo articolo', luce: 'giorno', premio: 160, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'capo' },
      righe: ['MMt..:.t', 'Mt...:..', 't..h.:.t', '....::..', '..t.:..t', '~~~==~~~', '~~~==~~~', 't...:..t', '..t.:...', '....:.h.', 't...::..', 'tt...:.t'],
      nemici: [
        { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', arma: 'fulmine', liv: 22, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 20, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 20, x: 4, y: 2, ia: 'guardia' }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 20, x: 3, y: 5 },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 20, x: 1, y: 3 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 20, x: 6, y: 4 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 20, x: 7, y: 0, ia: 'guardia' }, { classe: 'ombra', nome: 'Servitore', liv: 20, x: 7, y: 8, turno: 2 },
        { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 20, x: 7, y: 3, turno: 3 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 20, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Cancelliere Maelvorn: La nona è proprietà del consiglio! Fino all'ultimo bullone!
Maerin: Ve la compro.
Cancelliere Maelvorn: Con che cosa?
Maerin: Con mezza valle. L'ha già pagata qualcun altro.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Il Reggente sta sul carro. Legato. Ci ha fatto un cenno con il libro.` },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'maerin', testo: `Cancelliere Maelvorn: Metà delle tasse! Ha pensato a questo? Metà delle tasse!` },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'grubbok', testo: `Grubbok: Cancelliere, da collega a collega: chi non sa perdere metà, perde tutto.` },
        { quando: 'scontro', chi: 'Servitore', testo: `Servitore: Mi hanno detto: un viaggetto in campagna.` },
        { quando: 'cade', chi: 'Cancelliere Maelvorn', testo: `Cancelliere Maelvorn: Verbalizzate che ero contrario.` },
      ],
    },
    buca_grande: {
      nome: 'Sei metri', luce: 'bruma', premio: 190, partenze: [[3, 7], [4, 7], [3, 6], [4, 6], [2, 7]], obiettivo: { tipo: 'resisti', turni: 7 },
      righe: ['t..::..t', '...::...', '..h::h..', '...::...', 't..::..t', '..x::x..', '.k____k.', '..____..', '.k____k.', '..x::x..', 't..::..t', '...::...', '.h.::...', 't..::..t'],
      nemici: [
        { classe: 'spettro', nome: 'Hessur', arma: 'fulmine', liv: 24, x: 0, y: 0, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 2, y: 1 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 4, y: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 5, y: 0 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 0, y: 2 }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 22, x: 3, y: 13 }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 22, x: 5, y: 12 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 22, x: 1, y: 12 },
        { classe: 'arciere', nome: 'Rovo', liv: 22, x: 7, y: 3, turno: 3 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 22, x: 4, y: 13, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 3, y: 3, turno: 3 }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 22, x: 3, y: 13, turno: 4 },
        { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 6, y: 2, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Qui dietro scavano in trenta, e nessuno di loro ha un'arma.
Maerin: Quanto gli serve?
Haldrek: Bodrik dice sette turni. Poi ha detto una parola che non ripeto.` },
        { quando: 'turno', turno: 3, testo: `Hessur: La seppellite? Tutta quella voce? Dovevate darla a noi!
Maerin: Per farci che cosa?
Hessur: Per suonarvela.` },
        { quando: 'turno', turno: 5, testo: `Haldrek: Sento le vanghe. Non hanno rallentato. Tenete duro.` },
        { quando: 'scontro', chi: 'Hessur', con: 'maerin', testo: `Hessur: Dopo di me ne viene un altro. E dopo di te?
Maerin: Un altro anche dopo di me. Spero che sappia leggere.` },
        { quando: 'scontro', chi: 'Hessur', con: 'skarth', testo: `Skarth: Siediti, Hessur. C'è posto. È un tavolo brutto, ma c'è posto.
Hessur: Noi non ci sediamo. Ci siamo dimenticati come si fa.` },
        { quando: 'scontro', chi: 'Guardia del consiglio', testo: `Guardia del consiglio: Quella campana ci ha protetti!
Haldrek: Non ha mai suonato.
Guardia del consiglio: Appunto! Funzionava!` },
        { quando: 'cade', chi: 'Hessur', testo: `Hessur: Va bene. Allora ci fermiamo qui. Dove mettete il primo sasso?` },
        { quando: 'vittoria', testo: `Haldrek: Sei metri e un palmo! Il palmo l'ha voluto Bodrik.` },
      ],
    },
    sassi_bianchi: {
      nome: 'L’ultima notte senza permesso', luce: 'notte', premio: 180, scortati: { id: 'portatori', testo: 'Fai passare chi porta i sassi', conto: 'Portatori' }, partenze: [[3, 8], [4, 8], [3, 9], [2, 9], [4, 9]], obiettivo: { tipo: 'scorta', x: 3, y: 0 },
      righe: ['MMM::MMM', 'MMF::FMM', 'MM.::.MM', 'M..:..hM', 'Mh.::..M', 'MM..:.MM', 'M..::..M', 'M.h:..tM', 'MM.::.MM', 'M..:...M', 'Mt.::..M', 'M..::.tM', 'MM.::.MM'],
      scorta: [{ nome: 'Tarrob', sprite: '@tarrob', liv: 26, x: 3, y: 12 }, { nome: 'Hanneth', sprite: '@hanneth', liv: 26, x: 4, y: 12 }, { nome: 'Bodrik', sprite: '@bodrik', liv: 26, x: 2, y: 12 }],
      nemici: [
        { classe: 'predone', nome: 'Uomo con la torcia', liv: 20, x: 1, y: 3 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 20, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 5, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 6, y: 3 },
        { classe: 'arciere', nome: 'Uomo con la torcia', liv: 20, x: 3, y: 0, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 4, y: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 22, x: 5, y: 1, ia: 'guardia' }, { classe: 'predone', nome: 'Capo dei torcioni', sprite: '@dorrek', liv: 22, x: 2, y: 2, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 1, y: 7, turno: 2 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 20, x: 6, y: 6, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 6, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Portano sassi, non spade. Fateli passare in mezzo.
Bodrik: Io ne porto due! Uno per me e uno per quel dannato bosco!` },
        { quando: 'turno', turno: 2, testo: `Tarrob: Se ne posa uno storto, domani mi tocca rifarlo. Piano, là davanti!` },
        { quando: 'scontro', chi: 'Capo dei torcioni', testo: `Capo dei torcioni: Senza la guerra io che cosa faccio, la mattina?
Haldrek: Colazione.` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: `Spina vecchia: Di qua o di là, noi non sappiamo più stare.
Maerin: Nemmeno io. Impariamo.` },
        { quando: 'scontro', chi: 'Uomo con la torcia', testo: `Uomo con la torcia: Mio fratello è morto per l'altra metà!` },
        { quando: 'cade', chi: 'Spina vecchia', testo: `Spina vecchia: Freddo, il sasso. Però è liscio.` },
        { quando: 'salvo', testo: `Haldrek: Un altro sasso a posto. Avanti il prossimo.` },
      ],
    },
    piazza_alba: {
      nome: 'Le torce del mattino', luce: 'tramonto', premio: 130, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['cc####cc', 'c.._:..c', '...::...', 'x..::..x', '..t::t..', 'c.:::..c', '..:FF:..', '..::::..', '.x.::...', 'c..::..c', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'lanciere', nome: 'Guardia', liv: 13, x: 1, y: 3 }, { classe: 'lanciere', nome: 'Guardia', liv: 13, x: 2, y: 1 }, { classe: 'corazziere', nome: 'Guardia', liv: 13, x: 4, y: 2 }, { classe: 'arciere', nome: 'Guardia', liv: 13, x: 6, y: 3, ia: 'guardia' },
        { classe: 'arciere', nome: 'Guardia', liv: 13, x: 0, y: 2, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia', liv: 13, x: 3, y: 4 }, { classe: 'fuochista', nome: 'Guardia', liv: 13, x: 5, y: 5 }, { classe: 'alfiere', nome: 'Guardia', liv: 13, x: 6, y: 1, turno: 2 },
        { classe: 'lanciere', nome: 'Tenente Brask', liv: 15, x: 7, y: 2, turno: 3 }, { classe: 'spadaccino', nome: 'Guardia', liv: 13, x: 5, y: 3, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Non inseguite nessuno. Sono ragazzi. Se teniamo la piazza abbastanza, si stancano loro.
Maerin: E se non si stancano?
Haldrek: Alle loro spalle ci sono le finestre. E alle finestre c'è Nonna Yrsel con le pentole.` },
        { quando: 'turno', turno: 3, testo: `Guardia: Mi hanno tirato una pentola! Piena!
Haldrek: Di che cosa?
Guardia: Di fagioli! Bollenti!` },
        { quando: 'rinforzi', turno: 3, testo: `Tenente Brask: In riga! Sono contadini! In riga, ho detto!` },
        { quando: 'scontro', chi: 'Tenente Brask', con: 'maerin', testo: `Tenente Brask: Ho qui un ordine con il tuo nome!
Maerin: Io ne ho uno con quello di mia madre.` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia: State indietro! Se siete malati non toccatemi!` },
        { quando: 'cade', chi: 'Tenente Brask', testo: `Tenente Brask: In riga… No. Lasciate stare. Sedetevi.` },
        { quando: 'vittoria', testo: `Haldrek: Guarda. Uno ha posato la lancia. Aspetta. Aspetta… Ecco, anche gli altri.` },
      ],
    },
    copie_strada: {
      nome: 'Sette copie', luce: 'giorno', premio: 130, partenze: [[3, 12], [4, 12], [2, 12], [5, 12], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['MMMM:MMM', 'MM.::hMM', 'Mh.:F.MM', 'M..::..M', 'MMh:MM.M', 'MM.:hM.M', 'M..::..M', 'Mt.M:.hM', 'M..M:..M', 'Mh.::t.M', 'MM.::.MM', 'MM.::..M', 'MM::::MM'],
      nemici: [
        { classe: 'lanciere', nome: 'Doganiere', liv: 17, x: 1, y: 3 }, { classe: 'lanciere', nome: 'Doganiere', liv: 17, x: 3, y: 4 }, { classe: 'arciere', nome: 'Doganiere', liv: 17, x: 4, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Capoposto', liv: 18, x: 2, y: 2, ia: 'guardia' },
        { classe: 'fuochista', nome: 'Doganiere', liv: 17, x: 5, y: 6, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Doganiere', liv: 17, x: 3, y: 6 }, { classe: 'alfiere', nome: 'Messo a cavallo', liv: 17, x: 3, y: 1, ia: 'guardia' }, { classe: 'ombra', nome: 'Servitore', liv: 17, x: 6, y: 5, turno: 2 },
        { classe: 'lanciere', nome: 'Doganiere', liv: 17, x: 6, y: 3, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Capoposto: Oggi su questa strada non passa carta!
Haldrek: Carta di che tipo?
Capoposto: Scritta!` },
        { quando: 'turno', turno: 3, testo: `Maerin: Non importa se ci fermano. Basta che passi una copia. Correte!` },
        { quando: 'scontro', chi: 'Capoposto', con: 'maerin', testo: `Capoposto: Dammi quel foglio! Non lo voglio nemmeno leggere!
Maerin: Lo so. È per quello che te lo do.` },
        { quando: 'scontro', chi: 'Doganiere', testo: `Doganiere: Ci hanno detto: contrabbando di parole. Io cercavo dei sacchi!` },
        { quando: 'scontro', chi: 'Messo a cavallo', testo: `Messo a cavallo: Devo arrivare alla torre prima di voi! No, aspetta. Voi andate dall'altra parte.` },
        { quando: 'cade', chi: 'Capoposto', testo: `Capoposto: E va bene. Fammi vedere che cosa c'è scritto.` },
        { quando: 'vittoria', testo: `Haldrek: Siamo passati. Da qui è tutta discesa.` },
      ],
    },
    fucine_consiglio: {
      nome: 'Quattrocento lance', luce: 'interno', premio: 150, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#______#', '#__xx__#', '#______#', '#x____x#', '#______#', '##_xx_##', '#______#', '#_x__x_#', '#______#', '#_F__F_#', '###__###'],
      nemici: [
        { classe: 'predone', nome: 'Mastro delle armi', sprite: '@dorrek', arma: 'maglio', liv: 21, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', nome: 'Guardia', liv: 19, x: 3, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 19, x: 5, y: 5 }, { classe: 'fuochista', nome: 'Fonditore', liv: 19, x: 2, y: 2, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Guardia', liv: 19, x: 1, y: 5 }, { classe: 'lanciere', nome: 'Guardia', liv: 19, x: 4, y: 3 }, { classe: 'arciere', nome: 'Guardia', liv: 19, x: 4, y: 0, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia', liv: 19, x: 6, y: 3, turno: 2 },
        { classe: 'lanciere', nome: 'Guardia', liv: 19, x: 1, y: 3, turno: 3 }, { classe: 'corazziere', nome: 'Guardia', liv: 19, x: 5, y: 1, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Mastro delle armi: Queste lance hanno un registro! Ogni lancia, un nome!
Maerin: Quali nomi?
Mastro delle armi: Ancora nessuno. Per questo sono così belle.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Attenti alle casse. Se si chiudono lì dietro non li muove più nessuno.` },
        { quando: 'scontro', chi: 'Mastro delle armi', con: 'kessrin', testo: `Mastro delle armi: Kessrin! Quella tempra me l'hai insegnata tu!
Kessrin: Lo so. Se vuoi sapere dove cede, ti insegno anche quello.` },
        { quando: 'scontro', chi: 'Mastro delle armi', con: 'maerin', testo: `Mastro delle armi: Tu gliele metti in mano, e poi chi gliele toglie?` },
        { quando: 'scontro', chi: 'Guardia', testo: `Guardia: Indietro! Qui si entra solo con il permesso!` },
        { quando: 'cade', chi: 'Mastro delle armi', testo: `Mastro delle armi: Tenetele all'asciutto, almeno.` },
      ],
    },
    miniera_sale: {
      nome: 'Da dentro', luce: 'interno', premio: 150, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['##____##', '#______#', '#__##__#', '#x____x#', '###__###', '#______#', '#_x__x_#', '##____##', '#__##__#', '#_x__x_#', '#__FF__#', '##____##'],
      nemici: [
        { classe: 'predone', nome: 'Sovrastante', sprite: '@minatore', liv: 23, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'predone', nome: 'Sorvegliante', liv: 21, x: 3, y: 4 }, { classe: 'predone', nome: 'Sorvegliante', liv: 21, x: 5, y: 5 }, { classe: 'corazziere', nome: 'Guardia della miniera', liv: 21, x: 2, y: 5 },
        { classe: 'corazziere', nome: 'Guardia della miniera', liv: 21, x: 4, y: 3 }, { classe: 'arciere', nome: 'Guardia della miniera', liv: 21, x: 2, y: 3, ia: 'guardia' }, { classe: 'lanciere', nome: 'Sorvegliante', liv: 21, x: 5, y: 3 }, { classe: 'fuochista', nome: 'Sorvegliante', liv: 21, x: 1, y: 8, turno: 2 },
        { classe: 'spadaccino', nome: 'Guardia della miniera', liv: 21, x: 1, y: 6, turno: 3 }, { classe: 'predone', nome: 'Sorvegliante', liv: 21, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Dietro quella porta battono. Sono i minatori. Hanno sentito le pentole.
Maerin: Che cosa battono?
Haldrek: Il tempo. Vogliono che ci sbrighiamo.` },
        { quando: 'turno', turno: 3, testo: `Maerin: Sentite? Adesso battono più forte.` },
        { quando: 'scontro', chi: 'Sovrastante', con: 'maerin', testo: `Sovrastante: Hanno firmato tutti! Nove giorni!
Maerin: Quando?
Sovrastante: A maggio.` },
        { quando: 'scontro', chi: 'Sorvegliante', testo: `Sorvegliante: Se quelli escono, sanno come mi chiamo!` },
        { quando: 'cade', chi: 'Sovrastante', testo: `Sovrastante: La chiave è sotto il cappello. Quello buono. Non sciupatelo.` },
      ],
    },
    ponte_ardreth: {
      nome: 'La gamba destra', luce: 'tramonto', premio: 180, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '.h.::...', 't..::..h', '...::...', '~~~==~~~', '~~~==~~~', '~~~==~~~', '...::...', '.F.::.F.', 't..::..t', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'alfiere', nome: 'Capitana Ardreth', sprite: '@ardreth', liv: 19, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', nome: 'Soldato', liv: 16, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Soldato', liv: 16, x: 0, y: 1, ia: 'guardia' }, { classe: 'lanciere', nome: 'Soldato', liv: 16, x: 2, y: 2, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Soldato', liv: 16, x: 4, y: 3, ia: 'guardia' }, { classe: 'alfiere', nome: 'Soldato', liv: 16, x: 3, y: 4 }, { classe: 'arciere', nome: 'Soldato', liv: 16, x: 0, y: 3, ia: 'guardia' }, { classe: 'arciere', nome: 'Soldato', liv: 16, x: 5, y: 0, ia: 'guardia' },
        { classe: 'fuochista', nome: 'Soldato', liv: 16, x: 4, y: 5 }, { classe: 'alfiere', nome: 'Soldato', liv: 16, x: 1, y: 0, turno: 3 }, { classe: 'lanciere', nome: 'Soldato', liv: 16, x: 7, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Capitana Ardreth: Fermi al segnale. Nessuno passa, nessuno muore. In quest'ordine, se si può.
Maerin: Ardreth, spostati!
Capitana Ardreth: Mandali a casa, Maerin! Tutti e duemila! Hai ancora fino a stasera!` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Tiene i ragazzi dietro. Lei sta davanti a tutti. È sempre stata così.` },
        { quando: 'turno', turno: 4, testo: `Capitana Ardreth: Tieni su lo scudo, Pellin! Più su! Così. Bravo.` },
        { quando: 'scontro', chi: 'Capitana Ardreth', con: 'maerin', testo: `Capitana Ardreth: Te l'avevo detto. La destra.
Maerin: Non ci riesco!
Capitana Ardreth: Allora perdi.` },
        { quando: 'scontro', chi: 'Capitana Ardreth', con: 'haldrek', testo: `Capitana Ardreth: Tu avresti fatto lo stesso, Haldrek.
Haldrek: Sì. Vent'anni fa l'ho fatto.` },
        { quando: 'scontro', chi: 'Capitana Ardreth', con: 'skarth', testo: `Capitana Ardreth: Tu!
Skarth: Anche oggi, sì. Ci dispiace. Questa volta davvero.` },
        { quando: 'scontro', chi: 'Soldato', testo: `Soldato: Signora, restate dietro! Restate dietro!` },
        { quando: 'cade', chi: 'Capitana Ardreth', testo: `Capitana Ardreth: Basta così. Giù gli scudi. Siete stati bravi. Tutti.` },
      ],
    },
    verita_notte: {
      nome: 'Quelli che tornano', luce: 'notte', premio: 170, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['.c.::.c.', '...::...', 'c..::..c', '...CC...', '.c.::.c.', '...FF...', '..t::t..', 'c..::..c', '...::...', '.c.::.c.', 't..::..t', '##.::.##'],
      nemici: [
        { classe: 'predone', nome: 'Uomo con la torcia', liv: 21, x: 0, y: 0 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 21, x: 2, y: 1 }, { classe: 'lanciere', nome: 'Donna con la falce', sprite: '@vicina', liv: 21, x: 4, y: 2 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 21, x: 5, y: 0 },
        { classe: 'arciere', nome: 'Uomo con la torcia', liv: 21, x: 3, y: 0, ia: 'guardia' }, { classe: 'predone', nome: 'Bodrik', sprite: '@bodrik', liv: 23, x: 2, y: 3, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Ragazzo con la lancia', liv: 21, x: 0, y: 3 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 21, x: 6, y: 3, turno: 2 },
        { classe: 'fuochista', nome: 'Uomo con la torcia', liv: 21, x: 7, y: 1, turno: 3 }, { classe: 'lanciere', nome: 'Donna con la falce', sprite: '@vicina', liv: 21, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Bodrik: Dacci la gabbia, Maerin! Dacci la gabbia e torna tutto com'era ieri!
Maerin: Ieri lo sapevo solo io. È l'unica differenza.
Haldrek: Non fategli male. Sono nostri. Sono ancora nostri.` },
        { quando: 'turno', turno: 3, testo: `Haldrek: Piangono. Metà di loro sta piangendo, e tira lo stesso.` },
        { quando: 'scontro', chi: 'Bodrik', con: 'maerin', testo: `Bodrik: Ho tagliato alberi per trent'anni! C'era qualcuno dentro? Dimmi di no!
Maerin: …
Bodrik: Dimmi di no!` },
        { quando: 'scontro', chi: 'Ragazzo con la lancia', testo: `Ragazzo con la lancia: Me l'avete data voi, questa!` },
        { quando: 'scontro', chi: 'Uomo con la torcia', testo: `Uomo con la torcia: E mio padre? E mio padre, allora, che cos'era?` },
        { quando: 'cade', chi: 'Bodrik', testo: `Bodrik: Trent'anni. Fammi stare seduto. Trent'anni.` },
        { quando: 'vittoria', testo: `Haldrek: È finita. Si sono seduti.` },
      ],
    },
    silenzio_notte: {
      nome: 'Non gliel’ha chiesto nessuno', luce: 'bruma', premio: 170, partenze: [[3, 9], [4, 9], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['##.::.##', 'c..::..c', '...::...', '.c.::.c.', '..t::t..', '...::...', '...FF...', '.c.::.c.', '...::...', '...::...', 'c..::..c', '.c.::.c.'],
      nemici: [
        { classe: 'sciame', nome: 'Luce', sprite: '@luce', liv: 22, x: 5, y: 4, ia: 'quieto', conta: 'chiesto_niente' }, { classe: 'sciame', nome: 'Luce', sprite: '@luce', liv: 22, x: 3, y: 4, ia: 'quieto', conta: 'chiesto_niente' }, { classe: 'sciame', nome: 'Luce', sprite: '@luce', liv: 22, x: 4, y: 2, ia: 'quieto', conta: 'chiesto_niente' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 2, y: 2 },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 0, y: 2 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 26, x: 5, y: 1, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 1, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 6, y: 5 },
        { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 25, x: 7, y: 3, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 0, y: 8, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 25, x: 2, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Haldrek: Quelle davanti camminano piano. Non hanno niente in mano.
Maerin: La gente ha già cominciato. Non li fermo più.` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Maerin, che cosa facciamo?
Maerin: Finiamo in fretta.` },
        { quando: 'scontro', chi: 'Luce', testo: `Luce: È qui quella che dice la verità?` },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: `Spina vecchia: Ci avevano detto che c'era una che lo raccontava. Siamo venuti a sentire.
Maerin: Vi siete sbagliati.` },
        { quando: 'scontro', chi: 'Spina', testo: `Spina: Non davanti ai piccoli! Non davanti ai piccoli!` },
        { quando: 'cade', chi: 'Luce', testo: `Haldrek: Non era venuta a combattere.` },
        { quando: 'cade', chi: 'Spina vecchia', testo: `Spina vecchia: Peccato. Ci tenevamo.` },
      ],
    },
    porta_torre: {
      nome: 'Il portone', luce: 'giorno', premio: 180, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '...::...', '.t.::.t.', '...::...', '..x..x..', '...::...', '..x..x..', '..::::..', '..x..x..', '#______#', '#_F__F_#', '###__###'],
      nemici: [
        { classe: 'lanciere', nome: 'Capitano Strannoc', liv: 21, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'corazziere', nome: 'Guardia della torre', liv: 19, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia della torre', liv: 19, x: 0, y: 1, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia della torre', liv: 19, x: 2, y: 2, ia: 'guardia' },
        { classe: 'arciere', nome: 'Guardia della torre', liv: 19, x: 4, y: 3, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia della torre', liv: 19, x: 6, y: 4, ia: 'guardia' }, { classe: 'lanciere', nome: 'Guardia della torre', liv: 19, x: 0, y: 3 }, { classe: 'lanciere', nome: 'Guardia della torre', liv: 19, x: 3, y: 5 },
        { classe: 'alfiere', nome: 'Guardia della torre', liv: 19, x: 1, y: 7, turno: 2 }, { classe: 'spadaccino', nome: 'Guardia della torre', liv: 19, x: 6, y: 6, turno: 3 }, { classe: 'corazziere', nome: 'Guardia della torre', liv: 19, x: 2, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Capitano Strannoc: Quanti sono? Lasciate stare. Non ditemelo.
Haldrek: Strannoc! Apri, e vai a casa!
Capitano Strannoc: Non posso! Ho la chiave, ma non ho l'ordine!` },
        { quando: 'inizio', se: 'rivolta_vero', testo: `Haldrek: Hai visto? Le luci stanno indietro. Aspettano di essere invitate.` },
        { quando: 'inizio', se: 'rivolta_tace', testo: `Haldrek: Dietro spingono. Se cadiamo, ci passano sopra i nostri.` },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'haldrek', testo: `Capitano Strannoc: Mangi alla mia tavola per sei anni, e poi mi butti giù la porta!
Haldrek: Si mangiava male, capitano.` },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'maerin', testo: `Capitano Strannoc: Tua madre l'ho vista salire, quella notte. Senza scialle. Ho pensato: avrà freddo. Non ho pensato altro.` },
        { quando: 'scontro', chi: 'Guardia della torre', testo: `Guardia della torre: Mia sorella è là fuori con voi! La vedo! Ha la mia giacca!` },
        { quando: 'cade', chi: 'Capitano Strannoc', testo: `Capitano Strannoc: La chiave. Prendila tu. Così io non ho aperto.` },
      ],
    },
    cortile_rivolta: {
      nome: 'Su per le scale', luce: 'interno', premio: 180, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 18, x: 1, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 18, x: 2, y: 1, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 18, x: 5, y: 5 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 18, x: 6, y: 3 },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 18, x: 4, y: 3 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 18, x: 3, y: 6, ia: 'guardia' }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 18, x: 1, y: 6 }, { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', arma: 'fulmine', liv: 20, x: 5, y: 2, ia: 'guardia' },
        { classe: 'arciere', nome: 'Guardia del consiglio', liv: 18, x: 3, y: 2, ia: 'guardia' }, { classe: 'ombra', nome: 'Servitore', liv: 18, x: 6, y: 6, turno: 3 }, { classe: 'ombra', nome: 'Servitore', liv: 18, x: 1, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Cancelliere Maelvorn: Non si sale senza appuntamento!
Maerin: Che cosa sta facendo il vecchio, lassù?
Cancelliere Maelvorn: Quello che dovevamo fare trent'anni fa! Tenetela qui!` },
        { quando: 'turno', turno: 2, testo: `Haldrek: Va' tu. Dritta. Agli altri ci penso io.` },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'maerin', testo: `Cancelliere Maelvorn: Domani vi mancheremo! Chi terrà i conti? Chi?` },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'thessik', testo: `Thessik: I conti li so fare anch'io. Ottanta uomini, zero stivali.` },
        { quando: 'scontro', chi: 'Servitore', testo: `Servitore: Io servivo solo la minestra!` },
        { quando: 'cade', chi: 'Cancelliere Maelvorn', testo: `Cancelliere Maelvorn: Il verbale. Qualcuno scriva il verbale.` },
      ],
    },
    sala_rivolta: {
      nome: 'La corda e la sedia', luce: 'interno', premio: 0, partenze: [[3, 9], [4, 9], [2, 9], [5, 9], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '#_x__x_#', '#______#', '#______#', '#_F__F_#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', sprite: '@caldrecht', arma: 'spadone', liv: 28, x: 3, y: 1, ia: 'guardia', capo: true }, { classe: 'fuochista', nome: 'Primo Campanaro', sprite: '@campanaro', arma: 'fulmine', liv: 26, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 25, x: 4, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 25, x: 2, y: 2, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 25, x: 1, y: 5 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 25, x: 6, y: 4 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 25, x: 4, y: 4, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 25, x: 1, y: 8, turno: 2 },
        { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 25, x: 1, y: 3, turno: 3 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 25, x: 6, y: 6, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: `Il Reggente Caldrecht: Mi mancano quattro pagine, Maerin. Dammi un momento.
Maerin: Fermate il vecchio, e le finisce.
Il Reggente Caldrecht: Non posso fermarlo. Ci ho provato. Pesa come una piuma, e non si stacca.` },
        { quando: 'turno', turno: 3, testo: `Primo Campanaro: Qualcuno mi dia una spinta! Una spinta sola!` },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'maerin', se: 'rivolta_vero', testo: `Il Reggente Caldrecht: Glielo hai detto davvero? E sono venuti lo stesso?
Maerin: Metà.
Il Reggente Caldrecht: Metà. Dio mio. Metà.` },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'maerin', se: 'rivolta_tace', testo: `Il Reggente Caldrecht: Quando glielo dirai?
Maerin: Dopo.
Il Reggente Caldrecht: Io sono il dopo di qualcun altro.` },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'haldrek', testo: `Il Reggente Caldrecht: Haldrek. Alla fine lo scudo l'hai posato?
Haldrek: Non ancora. Non da questa parte.` },
        { quando: 'scontro', chi: 'Primo Campanaro', testo: `Primo Campanaro: Eravate in sessanta, e morivate di fame! Vi ho dato un tetto! Vi ho dato un rumore!` },
        { quando: 'cade', chi: 'Primo Campanaro', testo: `Primo Campanaro: Che stanchezza. Tutta insieme.` },
        { quando: 'cade', chi: 'Il Reggente Caldrecht', testo: `Il Reggente Caldrecht: Va bene. Il finale, me lo racconti tu.` },
      ],
    },
  },
  // Volti di chi parla soltanto nella storia.
  comparse: [{ nome: 'Consigliere anziano', classe: 'spettro', sprite: '@campanaro' }, { nome: 'Dunnel', classe: 'lanciere', sprite: '@lattaio' }, { nome: 'Donna', classe: 'lanciere', sprite: '@donna' }, { nome: 'Luce', classe: 'sciame', sprite: '@luce' }, { nome: 'Ottwin', classe: 'lanciere', sprite: '@ottwin' }, { nome: 'Griselka', classe: 'lanciere', sprite: '@griselka' }, { nome: 'Vecchio', classe: 'lanciere', sprite: '@hobrik' }, { nome: 'Tarrob', classe: 'lanciere', sprite: '@tarrob' }, { nome: 'Hanneth', classe: 'lanciere', sprite: '@hanneth' }, { nome: 'Nyssel', classe: 'spadaccino', sprite: '@nyssel' }, { nome: 'Morwick', classe: 'spadaccino', sprite: '@morwick' }, { nome: 'Soldato', classe: 'spadaccino' }, { nome: 'Durrag', classe: 'predone', sprite: '@durrag' }, { nome: 'Messo', classe: 'spadaccino', sprite: '@messo' }, { nome: 'Wenlow', classe: 'curatrice', sprite: '@wenlow' }, { nome: 'Anuun', classe: 'sciame', sprite: '@anuun' }],
  citta: {
    nome: 'Aldervane',
    // Soste all'aperto: la scena con questo nome apre un accampamento invece della città. "id" è un compagno, "se" decide chi c'è.
    campi: {
      citta_fiume: { nome: 'Sosta al fiume', sfondo: 'bosco', gente: [
        { nome: 'Tibbolt', sprite: '@tibbolt', se: '!tibbolt_con_noi', scena: 'tibbolt_chiede' },
        { nome: 'Wenlow', sprite: '@wenlow', se: 'villaggio_salvo e !wenlow_con_noi', scena: 'wenlow_chiede' },
        { nome: 'Drusk', sprite: '@drusk', se: 'villaggio_salvo e !drusk_con_noi', scena: 'drusk_chiede' },
        { nome: 'Kessrin', sprite: '@kessrin', se: 'campana_presa e !kessrin_con_noi', scena: 'kessrin_chiede' },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Ho fatto la zuppa.\nMaerin: Che cosa c’è dentro?\nTibbolt: Acqua, un sasso pulito e molta buona volontà.\nMaerin: Un sasso?\nTibbolt: È per tenere fermo il resto. Quando ci sarà un resto.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Nyssel l’ho fatta nascere io. Urlava così forte che è venuta a vedere anche la capra.\nMaerin: Non la stessa capra.\nWenlow: La nonna della capra. In quella famiglia sono tutte uguali.']] },
        { id: 'haldrek', dice: [['', 'Riposati. Ti sveglio io.'], ['villaggio_salvo', 'Maerin: Ho perso la campana, Haldrek.\nHaldrek: Sì. E ieri sera ci hai messo un attimo a decidere. Io, alla torre, ci ho messo sei anni.\nMaerin: Mi stai dicendo che ho fatto bene?\nHaldrek: Ti sto dicendo di dormire.'], ['campana_presa', 'Haldrek: La strada del carro l’ho consigliata io. E il fumo lo vedevo bene.\nMaerin: Ho deciso io.\nHaldrek: Allora siamo in due a non dormire. Spostati, fammi posto.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Tra poco si passa dal bosco di Ellwen. Ti faccio vedere casa mia.\nMaerin: Com’è?\nSirrel: Due piani, se conti il ramo.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Conto le bende. È un buon modo per non contare altro.\nMaerin: Che cos’altro c’è da contare?\nUlmgar: Alla mia età? Gli errori. Bevi la tisana.'], ['luce_spenta', 'Ulmgar: Quella macchia sulla mano non va via?\nMaerin: Più la sfrego e più si allarga.\nUlmgar: Allora smetti di sfregare. Certe cose vanno lasciate dove sono.\nMaerin: Parli della macchia?\nUlmgar: Di che cos’altro?']] },
        { id: 'drusk', dice: [['', 'Drusk: Nyssel non ha detto una parola da stamattina. Di solito non sta zitta un minuto.\nMaerin: Ha avuto paura.\nDrusk: Anch’io. Ma io faccio rumore.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Vuoi sapere una cosa strana? Quando portavamo la tua campana alla zattera, i lupi ci sono corsi dietro fino alla riva.\nMaerin: Hanno attaccato anche le case lungo la strada?\nKessrin: Nemmeno una. Correvano dietro a noi.']] },
        { nome: 'Nyssel', sprite: '@nyssel', classe: 'spadaccino', se: 'villaggio_salvo', dice: [['', 'Nyssel: La capra non ha un nome. Se mi stai simpatica le do il tuo.\nMaerin: E se non ti sto simpatica?\nNyssel: Allora chiamo così la prossima che scappa.']] },
      ] },
      citta_miniera: { nome: 'Bocca della miniera', sfondo: 'monte', gente: [
        { nome: 'Tibbolt', sprite: '@tibbolt', se: '!tibbolt_con_noi', scena: 'tibbolt_chiede' },
        { nome: 'Durrag', sprite: '@durrag', dice: [['', 'Durrag: Tre giorni a picconare. Sai qual è la cosa peggiore?\nMaerin: Il buio?\nDurrag: Il silenzio. Ogni tanto, dietro la roccia, sembrava che qualcuno smettesse di parlare.'], ['bosco_tagliato', 'Durrag: E così il bosco l’avete buttato giù. Per noi due.\nMaerin: Credevamo che la Bruma vi avesse presi.\nDurrag: Anche Bodrik. Quando lo sa, gli viene un colpo. A quegli alberi parlava, di nascosto.'], ['difesa_bosco', 'Durrag: Bodrik si è battuto per farvi abbattere il bosco? Lui? A quegli alberi parlava, di nascosto.\nMaerin: Era sicuro che foste morti lì dentro.\nDurrag: Allora gli porto indietro gli stivali. E una faccia da prendere a schiaffi.']] },
        { id: 'haldrek', dice: [['', 'Haldrek: Da qui si vede la mia finestra. Terza dall’alto, quella senza luce.\nMaerin: Ti manca?\nHaldrek: Il letto era buono. Quello che si sentiva di notte, meno.'], ['sa_tutto', 'Haldrek: Sei sicura di volere me davanti, domani?\nMaerin: Chi altro conosce le scale?\nHaldrek: Non è questo. È che lassù mi salutavano tutti. E io salutavo.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Ho contato i nidi, là sotto. Mi sono fermata a duemila.\nMaerin: Nidi di che cosa?\nSirrel: Vuoti. Non lascia impronte, chi ci abitava. Solo il posto caldo.'], ['bosco_tagliato', 'Sirrel: Dentro il mio faggio c’erano gli stessi fili grigi. Gli stessi nidi.\nMaerin: Hai dormito otto anni accanto alla Bruma?\nSirrel: Sì. E le ho buttato giù la casa io, con le mie mani. Passami l’acqua, per favore.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Tua madre metteva il miele, nella tisana. Io ti ho sempre detto che era finito.\nMaerin: E non era finito?\nUlmgar: Avevo paura che ti ricordasse lei. Tieni. Ce n’è un vasetto intero.'], ['luce_detta', 'Maerin: Avevi detto che me l’avresti spiegato, a casa.\nUlmgar: Lo so.\nMaerin: Siamo stati a casa tre giorni.\nUlmgar: Domani, alla torre, lo saprai. Da me o da un altro. Stanotte lasciami essere ancora il tuo vecchio dottore.']] },
        { id: 'drusk', dice: [['', 'Drusk: Se la Bruma stava qui, prima della miniera, dov’è andata?\nMaerin: Più in basso.\nDrusk: Da noi. Certo. E noi, se tocca a noi, dove andiamo?\nMaerin: Non lo so, Drusk.\nDrusk: Pensaci. Prima di domani, se puoi.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Il bronzo di questa miniera io l’ho fuso. Tonnellate. Dicevano che era per le campane nuove.\nMaerin: Al plurale?\nKessrin: Al plurale. Ma lo stampo era uno solo, e ci stavo dentro in piedi.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Ho scritto a mia madre che sono diventato disertore. Ha risposto: mangi?\nMaerin: E tu?\nTibbolt: Le ho detto di sì. Mi passi quel pezzo di pane, così non è una bugia?']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Il tuo dottore ha riempito tre tazze e non ne ha bevuta una.\nMaerin: È stanco.\nWenlow: Ho visto tante persone stanche. E ho visto quelli che aspettano di dire una cosa brutta. Si siedono allo stesso modo.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho fatto pagare il pedaggio a due soldati. In miniera!\nMaerin: Grubbok, eravamo nascosti.\nGrubbok: Hanno pagato in silenzio. Erano nascosti anche loro.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Domani si passa dalle vetrerie. Posso aspettare fuori?\nMaerin: Se vuoi.\nNevrin: No. Non voglio. Però ditemi lo stesso che potevo.']] },
        { id: 'ardreth', dice: [['', 'Ardreth: Ho mandato qui sessanta uomini in tre anni. Mi dicevano: servono per il bronzo delle campane.\nMaerin: E adesso che cosa pensi?\nArdreth: Che non ho mai chiesto perché tornassero in cinquanta.']] },
        { id: 'ommu', dice: [['', 'Ommu: Noi inverno. Qui. Tutti vicini.\nMaerin: Dormivate qui?\nOmmu: Dormire. Sì. E raccontare. In inverno si racconta.\nMaerin: Mi racconti qualcosa?\nOmmu: Finiva sempre che poi veniva primavera.']] },
        { id: 'skarth', dice: [['', 'Skarth: Ci guardano dormire. La donna di ferro. Tutta la notte.\nMaerin: Ha paura di te.\nSkarth: No. Conta. Anche noi contiamo.\nMaerin: Che cosa contate?\nSkarth: Quando smettiamo, te lo diciamo.']] },
      ] },
      citta_ovile: { nome: 'Ovile dei minatori', sfondo: 'monte', gente: [
        { nome: 'Thessik', sprite: '@thessik', dice: [['', 'Dal paese vi guardano tutti, da dietro le assi. Vi stanno contando i bocconi.'], ['minatori_avvisati', 'Thessik: Mia figlia vuole sapere se la nebbia dorme.\nMaerin: Non lo so. Credo di sì.\nThessik: Allora le dico di parlare piano.']] },
        { id: 'haldrek', dice: [['', 'Haldrek: Ho dormito sei anni in quella torre, e la porta della nona l’ho guardata ogni notte.\nMaerin: Non lo sapevi.\nHaldrek: Sapevo che non volevo saperlo. È diverso, ma pesa uguale.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Otto anni nel bosco, e scappavo ogni volta che vedevo una luce.\nMaerin: Anch’io le avrei scacciate.\nSirrel: Loro magari venivano a vedere se stavo bene. Ero sempre sola.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar ha preparato una tisana, e l’ha lasciata su un sasso, a metà strada.\nMaerin: Haldrek, di’ a Ulmgar che non la voglio.\nUlmgar: Dille che è lì. Se si raffredda, la rifaccio.']] },
        { id: 'drusk', dice: [['', 'Drusk: Quella Thessik ha le finestre inchiodate dall’interno.\nMaerin: Per la Bruma.\nDrusk: No. Da noi si faceva quando si aveva paura che venissero a dirci di andarcene.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Il bronzo della nona l’ho colato anche io. Ho cantato, quel giorno. Era venuto bene.\nMaerin: Non lo sapevi.\nKessrin: Il bronzo sì. Tremava. Io ho pensato che fosse il freddo.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Sono contento che siamo dalla parte giusta.\nMaerin: Come fai a dire che è giusta?\nTibbolt: Perché mi hanno chiesto se volevo venire. Dall’altra parte non lo chiedevano.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Ho fatto nascere duecento bambini in una valle che non era nostra.\nMaerin: Lo rifaresti?\nWenlow: Tutti e duecento. Chiedimi piuttosto dove li metto adesso.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho fatto due conti. Tre secoli di affitto arretrato.\nMaerin: Alla Bruma? E quanto fa?\nGrubbok: Non lo so. Ho finito le dita, e poi ho finito la voglia.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Quando hai detto il numero, nella sala, ho provato a contare i miei vasi.\nMaerin: E quanti erano?\nNevrin: Non ho il registro. È peggio, sai? Non so nemmeno dove fermarmi.']] },
        { id: 'ardreth', dice: [['', 'Ardreth: Hai sentito Ulmgar. Quello di mio figlio non era su nessun foglio.\nMaerin: Ho sentito.\nArdreth: Allora non chiedermi di ballare nei prati.']] },
        { id: 'ommu', dice: [['', 'Ommu: Domani casa. Quella alta.\nMaerin: Sei contento?\nOmmu: Alcuni sì. Altri hanno paura di chi non c’è più ad aspettarli.']] },
        { id: 'skarth', dice: [['', 'Skarth: Lassù c’è chi si ricorda di noi, prima delle spine.\nMaerin: Non vuoi vederli?\nSkarth: Non vogliamo che ci vedano loro.']] },
      ] },
      citta_suilen: { nome: 'Prati alti', sfondo: 'monte', gente: [
        { nome: 'Anuun', sprite: '@anuun', dice: [['', 'Anuun: Non stare sulla porta.\nMaerin: Quale porta? Siamo in un prato.\nAnuun: Lo diceva sempre. Non abbiamo mai capito quale. Però entra.']] },
        { id: 'haldrek', dice: [['', 'Haldrek: Ho giocato con una luce. Un’ora. Ho perso.\nMaerin: A che cosa?\nHaldrek: Non l’ho capito. Ma quando perdevo si illuminavano tutte.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Qui non lascio impronte. L’erba si rialza da sola.\nMaerin: Ti piace?\nSirrel: Mi fa venire voglia di camminare più piano.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: È lo stesso miele. Glielo portavo io, un vasetto al mese. Credevo che le piacesse tanto.\nMaerin: E invece lo regalava.\nUlmgar: Tua madre mi ha fatto fare una cosa buona senza dirmelo. Forse sapeva che da solo non ci arrivavo.']] },
        { id: 'drusk', dice: [['', 'Drusk: Bella terra. Grassa. Ci verrebbe un grano alto così.\nMaerin: Drusk.\nDrusk: Lo so. È che lo vedo da solo, il grano. Non glielo dico io di venirmi in mente.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Si scaldano stando vicine. Niente legna, niente carbone. Ho cercato di capire come fanno.\nMaerin: E l’hai capito?\nKessrin: Sì. Stanno vicine.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Una luce mi si è addormentata sull’elmo.\nMaerin: E tu?\nTibbolt: Sto seduto da tre ore. Mi scappa, ma non voglio svegliarla.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Laggiù nell’erba ce n’è una nuova. È nata un’ora fa, credo.\nMaerin: Come fai a dirlo?\nWenlow: Fa un baccano terribile e le stanno tutte attorno. È uguale dappertutto.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho provato a mettere un pedaggio sul ruscello.\nMaerin: Ai prati? E chi ha pagato?\nGrubbok: Tutte. In fiori. Adesso ho quaranta fiori e non so a chi dare il resto.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Non mi sono avvicinato. Ho ancora l’odore del vetro addosso.\nMaerin: Loro lo sentono?\nNevrin: Una si è seduta sulla mia spada lo stesso. Ho paura di respirare.']] },
        { id: 'ommu', dice: [['', 'Ommu: Questa è casa. Quella pietra è un amico. Quel buco nell’erba è dove cadevamo.\nMaerin: Apposta?\nOmmu: Sempre.']] },
        { id: 'skarth', dice: [['', 'Skarth: Un piccolo ha chiesto se le spine fanno male.\nMaerin: Che cosa gli hai risposto?\nSkarth: Solo da dentro.']] },
      ] },
      citta_vetro: { nome: 'Cortile delle vetrerie', sfondo: 'bruma', gente: [
        { nome: 'Orlisk', sprite: '@orlisk', dice: [['', 'Orlisk: Trent’anni di vetro, e stanotte ne ho rotto più io di tutti i miei apprendisti.\nMaerin: Le dispiace?\nOrlisk: Il rumore era bello. Non me l’aspettavo.'], ['medicine_chieste', 'Orlisk: Quelle undici, nel forno. Ho chiesto se avevano freddo.\nMaerin: E che cosa hanno risposto?\nOrlisk: Si sono messe a ridere. Credo. In trent’anni non le avevo mai sentite.']] },
        { id: 'haldrek', dice: [['', 'Haldrek: Quel bicchiere, ogni mattina, lo portavo io fino alla porta. Lo tenevo dritto, per non rovesciarlo.\nMaerin: Pensavi che fosse vuoto.\nHaldrek: Pesava, Maerin. Un bicchiere vuoto non pesa.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: A Brannoth una vecchia mi ha chiesto se sono prigioniera.\nMaerin: E tu?\nSirrel: Le ho detto di no. Mi ha dato lo stesso una mela, di nascosto.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Quando avevi sei anni, la tua medicina l’ho cotta qui. In quel forno.\nMaerin: Con le luci.\nUlmgar: Ho girato il mestolo tutta la notte. Ero contento. È questo che non riesco a mettere a posto.'], ['medicine_chieste', 'Ulmgar: Quarant’anni di mestiere, e la domanda giusta l’hai fatta tu.\nMaerin: Era una domanda facile.\nUlmgar: Sì. È quello che mi tiene sveglio.']] },
        { id: 'drusk', dice: [['', 'Drusk: Nyssel mi ha guardato come si guarda uno di fuori.\nMaerin: Le passerà.\nDrusk: A me, di solito, non passa. È mia sorella.'], ['grano_salvo', 'Drusk: Più di metà. Il grano salvo è più di metà.\nMaerin: Basterà?\nDrusk: Se siamo in meno, sì. E stanno già facendo i bagagli.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Forni così belli, e non li accenderà più nessuno.\nMaerin: Puoi farci il pane.\nKessrin: Ci ho pensato. Poi ho pensato a chi c’era dentro. Ci faccio il pane l’anno prossimo.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Mi hanno chiamato traditore in tre. È più di quanti si ricordavano il mio nome.\nMaerin: Ti dispiace?\nTibbolt: Il secondo era mio cugino.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Una donna, a Brannoth, è di otto mesi. Mi ha chiusa fuori.\nMaerin: Mi dispiace.\nWenlow: Non dispiacerti. Dille che resto nei paraggi. I bambini non chiedono da che parte stai, vengono e basta.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Hanno abbandonato sei carri. Nuovi. Li ho legati qui dietro.\nMaerin: Vuoi rivenderli?\nGrubbok: Volevo. Poi ho visto la gente di Brannoth fare i fagotti. Diciamo che li presto. Diciamo che non l’ho detto.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: L’ultimo vaso dell’ultimo scaffale aveva le mie iniziali.\nMaerin: L’hai aperto tu?\nNevrin: Sì. È uscita, mi ha girato attorno e se n’è andata. Non so se mi ha riconosciuto. Spero di sì.']] },
        { id: 'ommu', dice: [['', 'Ommu: Tanti sono andati a casa.\nMaerin: E quelli che non sono andati?\nOmmu: Non se la ricordano. Bisogna raccontargliela. Ma prima devono stare fermi.']] },
        { id: 'skarth', dice: [['', 'Skarth: Li hai aperti tutti. Anche quelli arrabbiati.\nMaerin: Non sapevo quali fossero.\nSkarth: Nemmeno loro. Lo scopri quando esci.']] },
      ] },
      citta_carri: { nome: 'Il campo sotto il passo', sfondo: 'monte', gente: [
        { nome: 'Hanneth', sprite: '@hanneth', dice: [['', 'Hanneth: Quattro bambini, due coperte. Stanotte dormono a turno.\nMaerin: I bambini?\nHanneth: Le coperte.'], ['detto_dei_rovi', 'Hanneth: Ho raccontato alle altre quello che mi hai detto. Delle spine, e di chi le ha liberate.\nMaerin: E loro?\nHanneth: Tre non ti salutano più. Una è venuta a chiedermi se avevi mangiato.']] },
        { nome: 'Tarrob', sprite: '@tarrob', dice: [['', 'Tarrob: Mio fratello è tornato dalla miniera. Senza il cappello buono.\nMaerin: Sta bene?\nTarrob: Dice che aveva ragione lui, sui sedili. Erano comodi.'], ['carri_persi', 'Tarrob: Abbiamo ripescato quasi tutte le rape. Stasera ce n’è per tutti.\nMaerin: Sono le ultime.\nTarrob: Appunto. Le ultime non si tengono, si mangiano.']] },
        { nome: 'Nyssel', sprite: '@nyssel', dice: [['', 'Nyssel: La gente ha paura di lasciare il fuoco acceso, la notte. Dice che attira la Bruma.\nMaerin: Non è vero.\nNyssel: Lo so. L’ho detto, e hanno chiesto chi me l’aveva insegnato. Allora ho smesso di dirlo.']] },
        { nome: 'Morwick', sprite: '@morwick', dice: [['', 'Morwick: Quarant’anni su e giù con le pecore, e non ho mai chiesto a nessuno se quell’erba era libera.\nMaerin: Adesso lo sa.\nMorwick: Le pecore lo sapevano già. Certi prati li giravano larghi.']] },
        { id: 'thessik', dice: [['', 'Thessik: Al paese ogni casa aveva la sua finestra inchiodata. Qui non ci sono nemmeno le finestre.\nMaerin: Ti manca?\nThessik: Mi manca il chiodo. Sapevo dov’era.'], ['cava_insieme', 'Thessik: Mi ha scritto uno dei vecchi, dalla miniera. Dice che la luce del buco accanto russa.\nMaerin: Le luci non russano.\nThessik: È quello che gli ha risposto la luce.']] },
        { id: 'haldrek', dice: [['', 'Haldrek: Ho dato il cambio a uno che faceva la guardia. Aveva undici anni e un forcone.\nMaerin: E lui?\nHaldrek: Mi ha chiesto se ero capace.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Haldrek guarda quella strada tutte le notti. Quando crede che dormiamo.\nMaerin: A che cosa pensa?\nSirrel: Non a noi. Stagli vicino, finché è qui.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Ventitré vesciche, due febbri, un parto. E una signora che voleva solo essere chiamata per cognome.\nMaerin: E tu l’hai chiamata?\nUlmgar: Tre volte. Alla terza stava meglio.']] },
        { id: 'drusk', dice: [['', 'Drusk: Ho messo le ruote a posto a undici carri.\nMaerin: Così corrono meglio.\nDrusk: Così vanno via prima. Me ne sono accorto al decimo.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Ho fatto il pane in una buca, con la terra calda sopra.\nMaerin: Com’è venuto?\nKessrin: Sa di buca. Ma è finito in un attimo, e una bambina ha leccato la buca.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: C’è anche mia madre, qui. È partita con due galline e la mia lettera.\nMaerin: È arrabbiata con te?\nTibbolt: Mi ha chiesto se mangio. Poi mi ha dato una gallina.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Quella di Brannoth, l’ottavo mese. È nata stanotte, dentro un carro di fieno.\nMaerin: Ti hanno fatta entrare, allora.\nWenlow: Nel fieno non c’è la porta. Non sapevano come chiudermi fuori.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho prestato i miei sei carri. Tutti.\nMaerin: A quanto?\nGrubbok: Senti, se lo dici in giro mi rovini. A niente.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Ho trovato una lampada delle mie, su un carro. Vuota. La usano per l’acqua.\nMaerin: Ti dispiace?\nNevrin: È la prima volta che ne vedo una servire a qualcosa.']] },
        { id: 'ommu', dice: [['', 'Ommu: Qui dormono tutti stretti, e tremano. Come noi, quando facevamo la nebbia.\nMaerin: Hanno freddo.\nOmmu: Anche noi dicevamo che era freddo.']] },
        { id: 'skarth', dice: [['', 'Skarth: Li guardiamo da tre ore. Volevamo essere contenti.\nMaerin: E non lo siete.\nSkarth: Assomigliano troppo.']] },
      ] },
      citta_torre: { nome: 'Sotto la torre', sfondo: 'torre', gente: [
        { nome: 'Dunnel', sprite: '@lattaio', dice: [['', 'Dunnel: Lei non mi conosce, ma io sì. Ottava campana, mezzo litro, senza panna.\nMaerin: Per nove anni ho pensato che lo lasciasse Emmerel.\nDunnel: Lui pensava che lo lasciasse lei. Mi ringraziava sempre per sbaglio.']] },
        { nome: 'Brinna', sprite: '@brinna', dice: [['', 'Brinna: Ho spento il forno. Da quando ho sedici anni non lo vedevo spento.\nMaerin: Com’è?\nBrinna: Piccolo.']] },
        { id: 'haldrek', dice: [['', 'Haldrek: Ho dormito in quella torre per sei anni. La mia finestra è la terza, quella con la tenda storta.\nMaerin: L’hai appesa tu?\nHaldrek: Sì. E nessuno l’ha mai raddrizzata. Mi fa quasi piacere.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Ho contato gli alberi da qui alla torre. Undici.\nMaerin: E prima?\nSirrel: Non lo so. Ho smesso di contare i ceppi a trecento.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Ti ho fatto la tisana.\nMaerin: Prima che salissi a suonare. Come sempre.\nUlmgar: No. Stasera è un’altra. L’altra era per farti dormire dopo. Questa è solo buona.'], ['legame_maerin_ulmgar', 'Ulmgar: Ti ho fatto la tisana.\nMaerin: Siediti qui, che la beviamo in due.\nUlmgar: Qui dentro? Nel cerchio?\nMaerin: Non c’è nessun cerchio, Ulmgar. È un prato. Siediti.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Quando è finita, tutto quel bronzo a che cosa serve?\nMaerin: Non lo so. Non a una campana.\nKessrin: Stampi per il pane. Ne verrebbero quattromila. Uno a testa.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Mia madre mi ha scritto. Dice che la gallina fa le uova anche in salita.\nMaerin: Hai paura, per stasera?\nTibbolt: Sì. Ma adesso so scriverlo giusto.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Quella nata nel fieno ha un nome. L’hanno chiamata come me.\nMaerin: Sei contenta?\nWenlow: Ho nove Wenlow in tre villaggi. Quando qualcuno mi chiama, si voltano tutte.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho fatto i conti. Sei carri prestati, zero ritornati.\nMaerin: Quanto ci hai perso?\nGrubbok: Tutto. È la prima volta che un conto mi torna.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Ho soffiato un vaso, ieri notte. Senza tappo.\nMaerin: E a che cosa serve?\nNevrin: A tenerci dei fiori. Ho dovuto chiedere a Sirrel quanta acqua ci va.']] },
        { id: 'ommu', dice: [['', 'Ommu: Da qui la sentiamo tutti. Quella là dentro che bussa.\nMaerin: Che cosa dice?\nOmmu: Niente. Bussa. Le hanno detto che se bussi qualcuno apre, e lei ci crede ancora.']] },
        { id: 'skarth', dice: [['', 'Skarth: Se stasera suona, noi siamo i primi. Siamo i più vicini.\nMaerin: Puoi restare qui sotto.\nSkarth: No. La vogliamo guardare.']] },
        { id: 'thessik', dice: [['', 'Thessik: Il bronzo di quella campana pesa quanto tutto il paese, case comprese. Ho fatto il conto scendendo.\nMaerin: E tornando su?\nThessik: Tornando su non ho più contato. Respiravo e basta.']] },
        { id: 'ghesk', dice: [['', 'Ghesk: Là dietro c’è un fosso. È dove l’hanno lasciata. Io sono tornata a dormire, quella notte.\nMaerin: Hai dormito?\nGhesk: No. Ma sono rimasta a letto. È peggio.\nMaerin: Stasera sei qui.\nGhesk: Stasera sì.']] },
      ] },
      citta_lampade: { nome: 'Il paese dei minatori', sfondo: 'monte', gente: [
        { nome: 'Bambina', sprite: '@pikkin', dice: [['', 'Bambina: Il mio papà è sotto. Con la lampada.\nMaerin: Lo so. Mi dispiace.\nBambina: Adesso che la nebbia non viene più, lui può salire?']] },
        { nome: 'Minatore', sprite: '@vicino', dice: [['', 'Minatore: Ho dormito. Otto ore. Mia moglie mi ha svegliato perché credeva che fossi morto.\nMaerin: E adesso?\nMinatore: Adesso torno a letto.']] },
        { nome: 'Ghesk', sprite: '@ghesk', dice: [['', 'Ghesk: Mi hanno offerto il letto buono. A me. Di solito, quando arrivo io, nascondono le galline.\nMaerin: È una bella cosa.\nGhesk: Sì. Non so dove guardare.']] },
        { id: 'thessik', dice: [['', 'Thessik: Ho aperto tutte le finestre. Entra polvere, entra freddo, è entrata una gallina.\nMaerin: Vuoi richiuderle?\nThessik: Non dirlo neanche per scherzo.'], ['campana_data', 'Thessik: Mia figlia tira quella corda dei panni da due ore. Ha già le vesciche.\nMaerin: Passano. Poi viene il callo.\nThessik: Lo dici come se fosse una bella notizia.']] },
        { id: 'haldrek', dice: [['', 'Haldrek: La gente ti saluta. Anche a me, adesso, fanno il saluto.\nMaerin: Ti dà fastidio?\nHaldrek: Ho grattato via uno stemma per non riceverlo più.'], ['campana_data', 'Haldrek: Otto anni, ha.\nMaerin: Io ne avevo dodici. Si impara.\nHaldrek: Alla torre hai detto: nessuna bambina, mai più. Ero dietro di te. Ho sentito bene.\nMaerin: È solo finché non suona la nona.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Stanotte ho colpito un lupo di spine. Sotto le spine c’era una luce piccola così.\nMaerin: Stava entrando in una casa.\nSirrel: Lo so che cosa stava facendo. Ti ho detto che cosa c’era sotto.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Tua madre passava di qui, la notte. Loro la sentivano e chiudevano le imposte.\nMaerin: Avevano paura.\nUlmgar: Sì. Di lei. Stasera, invece, a te hanno aperto.']] },
        { id: 'drusk', dice: [['', 'Drusk: Brava gente. Testarda. Mi ci trovo.\nMaerin: Domani dormiranno anche a Brannoth.\nDrusk: Se continui così, chiamo un’altra capra con il tuo nome.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Quei lampioni sai che cosa sono. Lo so anch’io.\nMaerin: È solo per questo inverno.\nKessrin: Anche i cannoni erano solo per quell’inverno. Ho ancora le mani nere.']] },
        { id: 'ardreth', dice: [['', 'Ardreth: Diciannove case, diciannove porte chiuse bene. Le ho provate tutte.\nMaerin: Dovresti dormire.\nArdreth: Stanotte sì. Finalmente qualcuno ha deciso qualcosa.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Un minatore mi ha chiesto se siamo quelli buoni.\nMaerin: E tu?\nTibbolt: Ho detto di sì in fretta. Poi ci ho pensato piano.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Ventitré gole, stamattina. Con le medicine nuove guariscono in due giorni.\nMaerin: È una bella notizia.\nWenlow: È bellissima. Quando bolle la pentola, però, io esco dalla stanza.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Con il tuo timbro ho comprato quaranta coperte a metà prezzo. Non ho nemmeno trattato.\nMaerin: E ti lamenti?\nGrubbok: Mi annoio. E quello del negozio tremava.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Quattrocento luci in più. Sono cinquanta vasi al giorno. Lo so perché ne soffiavo trenta.\nMaerin: Servono a chi sta male.\nNevrin: Sì. È quello che dicevano a me. Ed era vero anche allora.']] },
      ] },
      citta_mulino: { nome: 'Mulino di Dunmarrow', sfondo: 'villaggio', gente: [
        { id: 'haldrek', dice: [['', 'Haldrek: Ho dormito sotto il carro. Stanotte una ha suonato da sola, piano.\nMaerin: Sarà stato il vento.\nHaldrek: Non c’era vento. Avrà sognato.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Sai che cosa manca, da ieri? I grilli.\nMaerin: Fa freddo.\nSirrel: Non così tanto.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Il nastro è di seta. L’ha scelto Caldrecht, si vede: pensa a tutto.\nMaerin: Ti dà fastidio?\nUlmgar: No. Anch’io, le medicine amare, le incartavo.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Se le fondi insieme viene un bronzo stupendo.\nMaerin: Lo dici come se fosse morto qualcuno.\nKessrin: Ognuna ha la sua nota. Dopo ne resta una.']] },
        { id: 'drusk', dice: [['', 'Drusk: Nyssel non mi parla. Mi parla la capra.\nMaerin: E che cosa ti dice?\nDrusk: Meno di Nyssel. Ma si capisce tutto.']] },
        { id: 'ardreth', dice: [['', 'Ardreth: Hai fatto la cosa giusta, a Brannoth.\nMaerin: Non sembrava.\nArdreth: Non sembra mai. È così che la riconosci.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Ho tolto un forcone a un signore. Mi ha chiesto la ricevuta.\nMaerin: E tu?\nTibbolt: Gliel’ho fatta. Ho scritto: un forcone, usato.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: La campana di Brannoth suonava quando nasceva qualcuno. Sette rintocchi, se era una femmina.\nMaerin: E se era un maschio?\nWenlow: Sette anche lì. Chi vuoi che conti, in quei momenti.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Sei campane. Al peso sono la fortuna della mia vita.\nMaerin: Non si vendono.\nGrubbok: È questo che mi preoccupa. Quando una cosa non si vende, di solito la paga qualcuno.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Quando la nona è pronta, che cosa ci metteranno dentro?\nMaerin: Niente. È una campana.\nNevrin: Ha la forma di un bicchiere capovolto. Vent’anni di mestiere: queste cose le vedo.']] },
        { id: 'thessik', dice: [['', 'Thessik: Mia figlia ha imparato a suonare in un pomeriggio. Le facevano male le mani, e rideva.\nMaerin: Thessik.\nThessik: Ho detto solo che rideva.']] },
        { nome: 'Dunnel', sprite: '@lattaio', dice: [['', 'Dunnel: Passo sempre a quest’ora. Il latte non sa che cosa succede.\nMaerin: Beato lui.\nDunnel: Le mucche invece sì. Da una settimana ne fanno la metà.']] },
      ] },
      citta_sedie: { nome: 'La sala del consiglio', sfondo: 'sala', gente: [
        { id: 'haldrek', dice: [['', 'Haldrek: Questa sedia è mia? C’è scritto un nome che non conosco.\nMaerin: Era di quello prima.\nHaldrek: Allora sto in piedi.']] },
        { id: 'ardreth', dice: [['', 'Ardreth: Ho fatto lucidare lo spadone di mio figlio. Era di legno, ma è venuto bene lo stesso.\nMaerin: Dove lo metti?\nArdreth: Sul mio letto. Quando la nona suona, voglio che ci sia.']] },
        { id: 'drusk', dice: [['', 'Drusk: Mi hanno dato una divisa. Mi hanno dato una stanza con il lucchetto.\nMaerin: Per chiudere fuori la gente?\nDrusk: Non lo so. Il lucchetto è fuori.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Maerin, tu lo sai che cosa facciamo dopo?\nMaerin: Dopo saremo tutti tranquilli.\nTibbolt: Ah. È che quando ero tranquillo, di solito, stavo pescando con qualcuno.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho aperto un conto, e l’ho chiuso. Ho pagato tutto.\nMaerin: Tu? Pagato?\nGrubbok: Quando mi vedi pagare, signora, vuol dire che me ne vado.']] },
        { nome: 'Ghesk', sprite: '@ghesk', dice: [['', 'Ghesk: Dodici posti. Ho contato le persone che possono ancora venire. Avanzano otto piatti.\nMaerin: Lasciali.\nGhesk: Sissignora. È quello che ho detto anch’io, ai cuochi.']] },
      ] },
      citta_fine: { nome: 'L’ultima sera', sfondo: 'sala', gente: [
        { id: 'ardreth', dice: [['', 'Ardreth: Ho aspettato questa sera per undici anni.\nMaerin: E adesso?\nArdreth: Adesso vorrei che durasse un po’ di più. Non chiedermi perché.']] },
        { id: 'drusk', dice: [['', 'Drusk: Nyssel mi ha mandato la capra. Senza biglietto.\nMaerin: Che cosa vuol dire?\nDrusk: Che lei non viene. La tengo in camera. Ha mangiato il lucchetto.']] },
        { id: 'ghesk', dice: [['', 'Ghesk: Le ho fatto oliare le scale, signora. Il quarto gradino scricchiola lo stesso.\nMaerin: Va bene così.\nGhesk: Haldrek ha detto uguale. Stamattina, quando è salito a guardare la corda.']] },
        { nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', dice: [['', 'Cancelliere Maelvorn: Ho preparato il discorso per domani. Comincia con «Finalmente».\nMaerin: E come finisce?\nCancelliere Maelvorn: Non finisce, Reggente. Nessuno l’ha mai chiesto.']] },
      ] },
      citta_porte: { nome: 'Aldervane, senza campana', sfondo: 'villaggio', gente: [
        { id: 'haldrek', dice: [['', 'Haldrek: Ho provato a tagliare una pagnotta in quattro uguali.\nMaerin: E allora?\nHaldrek: Ne vengono tre e una discussione.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Il bosco di Ellwen com’è venuto, sul foglio?\nMaerin: Verde. L’ho fatto con il tè.\nSirrel: Non ho chiesto il colore.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Angrith mi ha visto e ha cambiato strada.\nMaerin: Glielo hai detto tu, del foglio firmato?\nUlmgar: Sì. Una porta alla volta. Ho pensato che valesse anche per me.']] },
        { id: 'drusk', dice: [['', 'Drusk: Brannoth quando la fai?\nMaerin: Per ultima.\nDrusk: Ah. Le cose brutte si fanno per ultime.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Se non si fa più la miscela, io che cosa so fare?\nMaerin: Il fuoco.\nKessrin: Il fuoco lo sa fare chiunque. Io facevo quello blu.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Se la riga passa in mezzo a un uomo, quello dove va?\nMaerin: Dipende da che parte ha la testa.\nTibbolt: Ah, meno male. Allora io resto.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Ci saranno donne di là che partoriscono di qua, e il contrario.\nMaerin: Che cosa facciamo?\nWenlow: Aggiungi un articolo. Scrivi: la levatrice passa.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Una riga! Lo sai che cosa si mette, su una riga? Un gabelliere!\nMaerin: No, Grubbok.\nGrubbok: Uno piccolo. Metà di uno.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: I vasi pieni, da che parte vanno?\nMaerin: Vuoti, a destra. Quello che c’è dentro, a sinistra.\nNevrin: È la cosa più sensata che ho sentito in vent’anni.']] },
        { id: 'ardreth', dice: [['', 'Ardreth: Non chiedermi se sono d’accordo.\nMaerin: Non te l’ho chiesto.\nArdreth: Lo so. Te ne sono grata.']] },
        { id: 'ommu', dice: [['', 'Ommu: Noi siamo un po’ di qua e un po’ di là. Alcuni di noi stanno proprio sulla riga.\nMaerin: E stanno scomodi?\nOmmu: Si tengono per mano. Così è un ponte.']] },
        { id: 'skarth', dice: [['', 'Skarth: Ci hanno dato una sedia. Si è bucata.\nMaerin: Te ne prendo un’altra.\nSkarth: No. Va bene così. È la prima che ci danno.']] },
        { nome: 'Jorrin', sprite: '@jorrin', dice: [['', 'Jorrin: Ci ho appeso le calze, al gancio. Ti dispiace?\nMaerin: Asciugano bene?\nJorrin: Benissimo. Lassù c’è un vento che non avevo mai notato, con la campana.']] },
      ] },
      citta_guado: { nome: 'I due fuochi', sfondo: 'bosco', gente: [
        { id: 'haldrek', dice: [['', 'Haldrek: Dormi. Sto sveglio io.\nMaerin: E tu quando dormi?\nHaldrek: Dopo la firma. Mi sono segnato il giorno.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Di là cantano. Credo che sia per tenersi compagnia.\nMaerin: Che cosa dicono?\nSirrel: La stessa cosa che cantano di qua. Cambia solo chi è il cattivo.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Ho portato bende per due parti. Il doppio, dunque.\nMaerin: Bastano?\nUlmgar: Non bastano mai. Ma stavolta so contarle tutte.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Sei metri di buca. Se non la rivuole nessuno, bastano. Se la rivuole qualcuno, non bastano sessanta.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Io domani tengo l’ombrello.\nMaerin: Per chi?\nTibbolt: Sul foglio. Se piove si scioglie la pace.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho scritto anch’io un articolo. Leggi.\nMaerin: «Grubbok può passare.»\nGrubbok: È semplice. I migliori sono semplici.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Stanotte, di là, è nata una luce. Mi hanno chiamata a vedere.\nMaerin: E come fanno?\nWenlow: Piano. E tutti intorno. Come noi, solo che nessuno urla.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: Ho rotto i miei attrezzi. Poi ne ho fatto un bicchiere. Uno normale, per l’acqua.\nMaerin: È storto.\nNevrin: Sì! Non è bellissimo?']] },
        { id: 'drusk', dice: [['', 'Drusk: A Brannoth resta anche il pozzo?\nMaerin: Anche il pozzo.\nDrusk: Bene. Era quello che mi svegliava, la notte. La carrucola.']] },
        { id: 'ardreth', dice: [['', 'Ardreth: Ho pensato a che cosa direbbe Ollin.\nMaerin: E che cosa direbbe?\nArdreth: Chiederebbe se le luci pungono. Aveva sette anni. Era tutto quello che voleva sapere.']] },
        { id: 'ommu', dice: [['', 'Ommu: Domani non litigate, vero?\nMaerin: Un po’.\nOmmu: Un po’ va bene. Un po’ è quando dopo si mangia.']] },
        { id: 'skarth', dice: [['', 'Skarth: Quella che è andata via. Ha lasciato qui un guanto.\nMaerin: Glielo rimando.\nSkarth: No. Lo teniamo asciutto noi.']] },
        { id: 'thessik', dice: [['', 'Thessik: Ho ottanta famiglie che domani guardano la mia mano. Se trema, dillo che è il freddo.\nMaerin: È il freddo.\nThessik: Brava. Così.']] },
        { nome: 'Anuun', sprite: '@anuun', dice: [['', 'Anuun: Hai un foglio nuovo.\nMaerin: Quello vecchio l’ha mangiato una capra.\nAnuun: Allora adesso c’è una capra che sa tutto. Va rispettata.']] },
      ] },
      citta_fuochi: { nome: 'Duemila fuochi', sfondo: 'bosco', gente: [
        { id: 'haldrek', dice: [['', 'Haldrek: Ho messo le sentinelle. Ce n’erano già. Se le erano messe da soli.\nMaerin: È una buona cosa.\nHaldrek: Guardano tutte verso dentro.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: Quando cantano così, nel bosco scappa tutto. Anche i lupi.\nMaerin: Meglio.\nSirrel: Non per i lupi.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Uno mi ha chiesto l’autografo. Sulla copia del foglio.\nMaerin: E tu?\nUlmgar: C’era già.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Ho insegnato a duecento persone a tenere una lancia. Imparano in fretta.\nMaerin: È un bene, no?\nKessrin: Io ci ho messo anni, a imparare a posarla.']] },
        { id: 'drusk', dice: [['', 'Drusk: Quando arriviamo alla torre voglio vedere la faccia di chi ha acceso Brannoth.\nMaerin: E poi?\nDrusk: E poi niente. Voglio vedere se è una faccia normale. Ho paura di sì.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Mi hanno fatto capitano. Di trenta persone.\nMaerin: Complimenti!\nTibbolt: Non lo so. Prima mi chiamavano Tibbolt.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Quattro donne incinte in prima fila. Le ho mandate in fondo. Sono tornate.\nMaerin: Che cosa ti hanno detto?\nWenlow: Che in fondo non si vede niente.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Vendo pentole. Una settimana fa non le voleva nessuno.\nMaerin: Grubbok!\nGrubbok: Al prezzo di costo! Quasi. È la mia rivolta anche questa.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: I lampioni della strada li hanno rotti a sassate. Tutti.\nMaerin: Bene. No?\nNevrin: Sì. Però nessuno si è chiesto che cosa fosse, quello che volava via.']] },
        { id: 'skarth', dice: [['', 'Skarth: Ci guardano. Uno ha chiesto se siamo un travestimento.\nMaerin: Che cosa gli hai risposto?\nSkarth: Sì. Era più breve.']] },
        { id: 'ommu', dice: [['', 'Ommu: Ci hanno dato una pentola. Gentili. L’abbiamo nascosta.\nMaerin: Fai bene.\nOmmu: Ci abbiamo messo dentro dell’erba. Così sta zitta.']] },
        { id: 'thessik', dice: [['', 'Thessik: Quando eravamo in ottanta sapevo i nomi. In duemila so solo da che parte vanno.\nMaerin: Ti preoccupa?\nThessik: No, no. È che oggi hanno cambiato strada due volte, e non gliel’avevo detto io.']] },
      ] },
      citta_soglia: { nome: 'Sotto la torre', sfondo: 'bosco', gente: [
        { id: 'haldrek', dice: [['', 'Haldrek: Da ragazzo dormivo dietro quella finestra, la terza.\nMaerin: Com’era?\nHaldrek: Fredda. Da qui sembra calda.']] },
        { id: 'sirrel', dice: [['', 'Sirrel: So entrare senza fare rumore. Ma credo che domani il rumore sia tutto quello che abbiamo.']] },
        { id: 'ulmgar', dice: [['', 'Ulmgar: Mi hanno ridato la mano, oggi. Uno, da stringere.\nMaerin: Te lo meriti.\nUlmgar: No. Però l’ho stretta.'], ['rivolta_vero', 'Ulmgar: Una donna mi ha chiesto se davvero avevo firmato. Le ho detto di sì. Mi ha dato il bambino da visitare lo stesso.\nMaerin: E tu?\nUlmgar: Mi tremavano le mani. Ho visitato anche lei.']] },
        { id: 'kessrin', dice: [['', 'Kessrin: Il portone è di quercia, otto dita. So dove mettere la carica.\nMaerin: Quanto fa male?\nKessrin: A una porta? Poco. A me ne basta una, ogni volta.']] },
        { id: 'drusk', dice: [['', 'Drusk: Domani è finita, e poi si torna a Brannoth.\nMaerin: Drusk…'], ['rivolta_tace', 'Drusk: Ieri ne ho presi due, di quelli con le luci. Senza spine. Non scappavano.\nMaerin: Non dirmelo.\nDrusk: Perché? È una bella notizia.']] },
        { id: 'tibbolt', dice: [['', 'Tibbolt: Ho perso undici dei miei trenta.\nMaerin: Feriti?\nTibbolt: Andati. Uno mi ha salutato. È stato gentile.'], ['rivolta_tace', 'Tibbolt: Adesso ne ho cinquanta. Non so come si chiamano, e uno mi ha dato una medaglia. L’ha fatta con un tappo.']] },
        { id: 'wenlow', dice: [['', 'Wenlow: Mi porto dietro solo bende e fili. Le parole le lascio a te.']] },
        { id: 'grubbok', dice: [['', 'Grubbok: Ho regalato le pentole. Tutte.\nMaerin: Regalato?\nGrubbok: Dopo quello che hai detto l’altra sera, a venderle mi veniva da tossire.'], ['rivolta_tace', 'Grubbok: Vendute tutte! Anche quella buona!\nMaerin: Bene.\nGrubbok: Lo dici come uno che ha mal di denti.']] },
        { id: 'nevrin', dice: [['', 'Nevrin: In cima alla torre ci sono i miei vetri. Se li rompete, rompeteli voi. Io non ce la faccio.']] },
        { id: 'skarth', dice: [['', 'Skarth: Domani entriamo dalla porta. Non l’avevamo mai fatto. Di solito passiamo sotto.']] },
        { id: 'ommu', dice: [['', 'Ommu: Alcuni adesso ci salutano. Uno ci ha chiesto il nome. Glieli abbiamo detti tutti. Si è seduto.']] },
        { id: 'thessik', dice: [['', 'Thessik: Domattina io do il passo. Se corrono, cado per terra apposta, e qualcuno dovrà fermarsi.']] },
        { nome: 'Hanneth', sprite: '@hanneth', dice: [['', 'Hanneth: Ne ho quattro, a casa. Li ho lasciati alla Nonna.\nMaerin: Perché sei venuta?\nHanneth: Perché un giorno mi chiederanno dov’ero.'], ['rivolta_vero', 'Hanneth: Il più piccolo saluta la finestra. Domani, quando torno, la saluto anch’io.\nMaerin: E se non risponde nessuno?\nHanneth: Lui dice che bisogna aspettare. Ha quattro anni.']] },
      ] },
    },
    // Ogni frase vale se la storia ricorda quella parola ("!parola" = non la ricorda, "a e b" = tutte e due). Vince l'ultima valida.
    // "se" decide chi c'è; "scena" apre un incontro della storia che finisce con «-> citta_torna».
    gente: [
      { nome: 'Tibbolt', sprite: '@tibbolt', se: 'a_casa e !tibbolt_con_noi', scena: 'tibbolt_chiede' },
      { nome: 'Nevrin', sprite: '@nevrin', se: 'a_casa e !nevrin_con_noi', scena: 'nevrin_chiede' },
      { nome: 'Grubbok', sprite: '@grubbok', se: 'a_casa e grubbok_a_casa e !grubbok_con_noi', scena: 'grubbok_chiede' },
      { nome: 'Wenlow', sprite: '@wenlow', se: 'a_casa e villaggio_salvo e !wenlow_con_noi', scena: 'wenlow_chiede' },
      { nome: 'Wenlow', sprite: '@wenlow', se: 'citta_difesa e campana_presa e !wenlow_con_noi', scena: 'wenlow_dura' },
      { nome: 'Drusk', sprite: '@drusk', se: 'a_casa e villaggio_salvo e !drusk_con_noi', scena: 'drusk_chiede' },
      { nome: 'Drusk', sprite: '@drusk', se: 'citta_difesa e campana_presa e !drusk_con_noi', scena: 'drusk_mura' },
      { nome: 'Kessrin', sprite: '@kessrin', se: 'a_casa e campana_presa e !kessrin_con_noi', scena: 'kessrin_chiede' },
      { nome: 'Kessrin', sprite: '@kessrin', se: 'citta_difesa e villaggio_salvo e !kessrin_con_noi', scena: 'kessrin_mura' },
      { nome: 'Nyssel', sprite: '@nyssel', se: 'a_casa e villaggio_salvo', dice: [['', 'Qui ci sono ventidue tetti buoni da salirci. Tre dormono, sotto. La capra li ha già provati tutti.'], ['citta_difesa', 'Stanotte ho contato le torce dal tetto. Dieci, poi sette, poi zero. Zero è il mio preferito.'], ['rovi_in_citta', 'Quelli di stanotte non erano come gli altri. Gli altri tiravano dritto. Questi guardavano dentro.'], ['luce_difesa', 'La capra ha provato a mangiare il mantello di Ommu. Lui ha detto: solletico. Gliel’ho insegnata io, la parola.'], ['luce_lasciata', 'Pikkin non vuole giocare. Dice che i grandi contano solo quello che gli fa comodo.']] },
      { nome: 'Jorrin', sprite: '@jorrin', dice: [['', 'Scusami, Maerin. Mi avevi lasciato una sola cosa da fare. Riportala a casa, e giuro che non ti chiedo più un cambio.'], ['seconda_sera', 'Un batacchio di ferro, continuo a pensarci. Sai chi me ne parlava, da piccolo? Tua madre.'], ['a_casa', 'Tengo pulito il gancio. Quando torna, la campana, non deve trovare ragnatele.'], ['citta_difesa', 'Stanotte ho portato quaranta secchi. Ne ho rovesciati sei. Uno addosso a un soldato, quindi vale.'], ['rovi_in_citta', 'Il cappotto ce l’avevo. L’avevo dato a un bambino. Emmerel questo non lo sapeva. Se lo sapeva, restava dentro.'], ['luce_difesa', 'Quello che cammina con il mio mantello mi ha detto buongiorno. Ho risposto. Poi mi sono seduto un attimo.']] },
      { nome: 'Nonna Yrsel', sprite: '@yrsel', dice: [['', 'Stasera ne ho contate sette e ho detto: sono sorda. Poi ho visto la Bruma nell’orto. Magari fossi sorda.'], ['seconda_sera', 'L’hanno piantato stamattina, quel lampione. Regalo del Reggente, per consolarci della campana. Ma fa una luce fredda.'], ['a_casa', 'Il campanile vuoto fa corrente. Ho messo due scialli e un gatto.'], ['sei_campane', 'Due sere fa sette, ieri sei. Se continua così, tra una settimana conto fino a niente.'], ['villaggio_salvo', 'Quelli di Brannoth dormono in casa mia. Russano in tre tonalità. Che bellezza.'], ['campana_presa', 'Una campana l’avete ripresa. Quelli di Brannoth, però, non li sento bussare.'], ['citta_difesa', 'Stanotte ho tirato una pentola a un corazziere. La pentola sta bene.'], ['rovi_in_citta', 'Oggi ho messo un piatto in più, per sbaglio. Poi l’ho lasciato.'], ['tregua', 'Coi soldi del Reggente ho rifatto il tetto. Piove uguale, ma dentro la testa.']] },
      { nome: 'Pikkin', sprite: '@pikkin', dice: [['', 'Ho visto il carro! Uno dei soldati mi ha fatto ciao. I ladri fanno ciao?'], ['seconda_sera', 'Vieni a sentire! Se metti l’orecchio sul lampione, ronza! Mamma dice di stare lontano, che scotta. Ma è freddo.'], ['a_casa', 'Da grande faccio il campanaro. O il lupo. Non ho deciso.'], ['drusk_con_noi', 'Drusk mi ha fatto tenere la scure! Con due mani. E lui teneva me.'], ['citta_difesa', 'Ho contato i soldati. Erano mille. Mamma dice nove.'], ['luce_difesa', 'Ommu mi ha chiesto a che cosa servono le tasche. Gli ho detto: per gli amici piccoli.'], ['luce_lasciata', 'Non ho voglia di parlare.'], ['guerra', 'Il messaggero mi ha dato un bottone. Dice che a lui non serve più.'], ['guerra e luce_lasciata', 'Il messaggero mi ha dato un bottone. L’ho messo dove c’era la luce.']] },
      { nome: 'Mastra Angrith', sprite: '@angrith', dice: [['', 'Per staccare una campana ci vogliono quattro uomini, due ore e gli attrezzi giusti. Questi non erano ladri, erano operai.'], ['seconda_sera', 'Un batacchio lungo un braccio va in una campana alta come una casa. Nella valle non ce n’è nessuna così. O mi sbaglio?'], ['a_casa', 'Una campana si fonde in un giorno e si accorda in un anno. Quelli della torre non hanno pazienza.'], ['bosco_tagliato', 'È arrivata legna di faggio dalla segheria. Vecchia, bellissima. Quando la metto nel fuoco, fischia.'], ['bosco_salvo', 'Dicono che alla segheria le seghe sono ferme. Resto senza legna, e non so se arrabbiarmi con te.'], ['kessrin_con_noi', 'La vostra fuochista mi ha sistemato il mantice. Non ditele che ho pianto.'], ['rovi_in_citta', 'Emmerel passava ogni mattina a chiedermi quanti chiodi avevo. Oggi ne ho contati duecentododici, e non so a chi dirlo.'], ['cantiere_fucina', 'Senti che tiraggio, adesso! Questa fucina canta.'], ['sa_tutto', 'Tre colpi, dici? Mia madre li batteva sull’incudine a fine giornata. Vuol dire: tocca a te.']] },
      { nome: 'Lo Scrivano', sprite: '@scrivano', se: '!rovi_in_citta', dice: [['', 'Ho scritto «campana rubata». Il messo del Reggente mi ha fatto correggere: «prelevata». È la stessa campana che manca.'], ['seconda_sera', 'Ho segnato gli orti che stanotte sono finiti sotto la Bruma: undici. Quando le campane erano otto, segnavo zero.'], ['a_casa', 'Tengo il registro di chi manca. Preferirei tenere quello delle galline.'], ['ardreth_vista', 'La capitana ha pagato il pedaggio, uscendo dal ponte. L’unica in dodici anni. Non so in che colonna metterla.'], ['caduti', 'Ho scritto un nome a matita. A matita, capisci? Così si può cancellare.'], ['citta_difesa', 'Sai che ho una riga per te, ogni sera? «Maerin, ottava campana, suonata.» Sono nove anni di righe. Da quattro giorni ci metto un puntino.']] },
    ],
    // Che cosa dicono i compagni quando li incontri in piazza.
    compagni: [
      { id: 'haldrek', dice: [['', 'Ho controllato le porte due volte. La terza è per abitudine.'], ['a_casa', 'Haldrek: Un giorno intero senza marciare. Non so che cosa farmene dei piedi.\nMaerin: Mettili a mollo.\nHaldrek: Ci ho provato. Nonna Yrsel ci ha buttato dentro le carote.'], ['citta_difesa', 'Haldrek: Facevano rumore davanti per entrare da dietro. Glielo insegnavo io, alla torre.\nMaerin: Non è colpa tua.\nHaldrek: No. Però funzionava bene.'], ['rovi_in_citta', 'Haldrek: Lo Scrivano mi aveva chiesto l’altezza, ieri. Per il registro. Gli ho detto: scrivi «alto».\nMaerin: E lui?\nHaldrek: Ha scritto «dice di essere alto».']] },
      { id: 'sirrel', dice: [['', 'Dormo sul tetto della fucina. È caldo, e nessuno bussa.'], ['a_casa', 'Sirrel: Mi hanno dato un letto. Con le lenzuola.\nMaerin: E com’è?\nSirrel: Morbido. Ho dormito per terra, accanto. Ma è stato un bel pensiero.'], ['citta_difesa', 'Sirrel: Quel muro dipinto. Gli alberi erano giusti, sai? Dieci specie, una per una. Chi l’ha fatto ci viveva in mezzo.'], ['rovi_in_citta', 'Sirrel: Lupi che tirano dritto e lupi che sfondano le porte. Non sono la stessa cosa, Maerin.\nMaerin: Per chi stava dietro la porta, sì.\nSirrel: Lo so. È per questo che non lo dico ad alta voce.']] },
      { id: 'ulmgar', dice: [['', 'Ho finito le bende e quasi le scuse. Siediti, che ti guardo quel taglio.'], ['a_casa', 'Ulmgar: Hai dormito?\nMaerin: Un po’. Ho sognato di suonare, e la corda non finiva mai.\nUlmgar: Ti preparo qualcosa di più forte.'], ['citta_difesa', 'Maerin: Tu sapevi di quel dipinto, sotto il campanile?\nUlmgar: È umido, là sotto. Fa male ai polmoni.\nMaerin: Non hai risposto.\nUlmgar: No. Infatti.'], ['rovi_in_citta', 'Ulmgar: Con Emmerel giocavo a dama, il martedì. Segnava anche le partite. Trecentododici a centonovanta.\nMaerin: Per chi?\nUlmgar: Per lui. Non gli ho mai detto che lo facevo vincere. Ci sono tante cose che non si dicono in tempo.']] },
      { id: 'drusk', dice: [['', 'Qui spaccano la legna per il verso sbagliato. Ho dovuto dirglielo. Adesso la spacco io.'], ['citta_difesa', 'Drusk: Ho rifatto la porta nord. Più spessa.\nMaerin: Non te l’aveva chiesto nessuno.\nDrusk: Quando brucia una casa impari a guardare le porte.'], ['rovi_in_citta', 'Drusk: Erano già dentro, e io guardavo le mura. Come l’altra volta: guardavo il fuoco davanti.\nMaerin: Hai portato fuori sei persone.\nDrusk: Ne ho contate sei anch’io. È il numero sbagliato, quello che resta.']] },
      { id: 'kessrin', dice: [['', 'La vostra fucina tira bene. Angrith la tratta come una figlia: la sgrida e poi le dà da mangiare.'], ['a_casa', 'Kessrin: Quei lampioni non hanno olio, né stoppino. Ne ho smontato uno.\nMaerin: E che cosa li accende?\nKessrin: Non lo so. Ma quando l’ho aperto ho avuto l’impressione di aver svegliato qualcuno. L’ho richiuso.'], ['rovi_in_citta', 'Kessrin: Ho acceso tutti i fuochi che potevo. Per i lupi basta. Quelli di stanotte ci passavano attraverso, piangendo.\nMaerin: Piangendo?\nKessrin: Non so come altro chiamarlo.']] },
      { id: 'tibbolt', dice: [['', 'Ho trovato lavoro alla mensa. Poi mi hanno assaggiato. Adesso sto alla porta.'], ['citta_difesa', 'Tibbolt: Stanotte ho riconosciuto tre di quelli là fuori. Uno mi doveva dei soldi.\nMaerin: Te li ha ridati?\nTibbolt: Me li ha tirati.'], ['rovi_in_citta', 'Tibbolt: Quando ho paura faccio una battuta. Stanotte ne ho fatte undici.\nMaerin: Hanno aiutato?\nTibbolt: La dodicesima non mi è venuta.']] },
      { id: 'wenlow', dice: [['', 'Chi si è fatto fasciare da Ulmgar passi da me. Non ha sbagliato niente, voglio solo vedere come fa.'], ['citta_difesa', 'Wenlow: Stanotte, in mezzo all’assedio, è nata una bambina. Terza casa a sinistra.\nMaerin: Come l’hanno chiamata?\nWenlow: Pace. Le ho detto di urlare lo stesso.'], ['rovi_in_citta', 'Wenlow: Ho chiuso gli occhi a tre persone. I due lampionai avevano forse vent’anni.\nMaerin: Sapevi i loro nomi?\nWenlow: No. Ma ho trovato una lettera in una tasca. La spedisco io.']] },
      { id: 'grubbok', dice: [['', 'Ho messo una sbarra davanti alla locanda. Chi vuole la zuppa paga. Nonna Yrsel ha pagato con il mestolo, sulla testa.'], ['citta_difesa', 'Grubbok: Ho venduto cipolle all’esercito che ci assediava.\nMaerin: Hai fatto che cosa?\nGrubbok: Erano vecchie. Stamattina correvano piano, l’hai notato?'], ['rovi_in_citta', 'Grubbok: Stanotte non ho fatto pagare nessuno.\nMaerin: L’ho visto. Tenevi aperta la porta.\nGrubbok: Non dirlo in giro. Rovina il mestiere.']] },
      { id: 'nevrin', dice: [['', 'Nevrin: Sto lontano dai lampioni. Non è superstizione. È che quando passo si accendono di più.'], ['citta_difesa', 'Nevrin: Ogni lampione che vedi, il vetro l’ho soffiato io. Li riconosco dal fondo.\nMaerin: Sono belli.\nNevrin: Sì. È questo il guaio. Nessuno chiede niente, davanti a una cosa bella.'], ['rovi_in_citta', 'Nevrin: Quelli di stanotte cercavano i lampioni. Hanno preso i due che li montavano.\nMaerin: Potevi esserci tu.\nNevrin: Fino a un mese fa, c’ero io.']] },
      { id: 'ardreth', dice: [['', 'Ardreth: I miei feriti guariscono. Il vostro dottore è bravo, e il pane è buono. Non rendetemelo più difficile di così.'], ['luce_difesa', 'Ardreth: Quel coso con il mantello mi ha chiesto come si chiamava mio figlio.\nMaerin: E tu?\nArdreth: Gliel’ho detto. L’ha ripetuto piano, tre volte. Come se volesse impararlo.'], ['luce_lasciata', 'Ardreth: Credevo che mi sarei sentita meglio, dopo.\nMaerin: E invece?\nArdreth: Il bambino mi guarda come guardavo io la nebbia.']] },
      { id: 'ommu', dice: [['', 'Ommu: Jorrin. Rivuole il mantello?\nMaerin: Dice che lo puoi tenere.\nOmmu: Tenere. Bella. Tenere per mano, tenere caldo, tenere a mente. Quante cose fa, una parola.'], ['guerra', 'Ommu: Andiamo alla torre?\nMaerin: Domani mattina.\nOmmu: Là ci sono tanti dei nostri. Li sentiamo. Parlano tutti piano, come chi è in castigo.'], ['tregua', 'Ommu: Andiamo alla torre? Con il vestito buono?\nMaerin: Siamo invitati.\nOmmu: Là ci sono tanti dei nostri. Li ha invitati tutti la stessa persona.']] },
    ],
  },
  // Tre dialoghi per coppia (uno per grado) e una riga per il finale.
  legami: [
    { a: 'haldrek', b: 'maerin', testi: ['Haldrek: Tieni lo stocco come se dovesse scappare.\nMaerin: E se scappa?\nHaldrek: Allora lo stringi meno. Le cose che stringi troppo le perdi per stanchezza.\nMaerin: Parliamo ancora di spade?\nHaldrek: Io parlo sempre di spade.', 'Maerin: Quello stemma che hai grattato via dallo scudo. Era della torre.\nHaldrek: Sei anni di guardia. Poi hanno cominciato a chiamare “bronzo” le campane.\nMaerin: Perché non me l’hai detto prima?\nHaldrek: Perché avresti smesso di darmi le spalle in battaglia. E mi piaceva, quella fiducia.', 'Maerin: Ho paura di decidere male.\nHaldrek: Decidi. Se è male, siamo in due a rimediare. Se è bene, dirò che era idea mia.\nMaerin: E se cado?\nHaldrek: Ho uno scudo largo. L’ho scelto apposta.'], epilogo: 'Haldrek si fece dipingere uno stemma nuovo sullo scudo: una campana storta. L’aveva disegnata Maerin, e lui non disse mai che era storta.' },
    { a: 'maerin', b: 'ulmgar', testi: ['Ulmgar: Bevi. È per i nervi.\nMaerin: Sa di prato.\nUlmgar: È un prato. Bollito.\nMaerin: Funziona?\nUlmgar: Hai smesso di tremare per dirmi che fa schifo.', 'Maerin: Conoscevi mia madre?\nUlmgar: Suonava la quinta campana. Sempre mezzo battito in ritardo.\nMaerin: Mi dicevano che era perfetta.\nUlmgar: Ti hanno mentito per gentilezza. Aspettava che l’eco della quarta finisse. Diceva che interrompere è da maleducati.', 'Ulmgar: Ho le mani vecchie, Maerin. Qualcuno dovrà imparare a cucire la gente.\nMaerin: Io so solo suonare.\nUlmgar: È lo stesso mestiere. Ascolti dove manca qualcosa, e stai lì finché torna.'], epilogo: 'Ulmgar le lasciò il quaderno delle erbe. Sull’ultima pagina c’era scritto soltanto: mezzo battito, senza fretta.' },
    { a: 'maerin', b: 'sirrel', testi: ['Sirrel: Fai rumore quando cammini.\nMaerin: Sono una campanara.\nSirrel: Appunto. Ti sentono arrivare da tre secoli.\nMaerin: Insegnami.\nSirrel: Lezione uno: smetti di chiederlo ad alta voce.', 'Maerin: Tre passi, e nemmeno una foglia!\nSirrel: Una. Ma l’ho presa io al volo.\nMaerin: Perché mi aiuti?\nSirrel: Quando ero nel bosco da sola contavo i rintocchi per non perdermi. Eri tu, l’ottava. Ti devo qualche strada di casa.', 'Sirrel: Se la Bruma sparisce, che cosa conterai?\nMaerin: Le frecce che ti restano. Così so quando venire a riprenderti.\nSirrel: Ne tengo sempre una da parte.\nMaerin: Per i nemici?\nSirrel: Per avere una scusa per tornare.'], epilogo: 'Sirrel ripartì tre volte e tre volte tornò, sempre con una freccia sola nella faretra.' },
    { a: 'haldrek', b: 'ulmgar', testi: ['Ulmgar: Togli l’armatura, devo vedere quella spalla.\nHaldrek: Sta bene.\nUlmgar: Sta parlando. Scricchiola una frase intera.\nHaldrek: E che cosa dice?\nUlmgar: Che sei un testone.', 'Haldrek: Quanti ne hai persi, tu?\nUlmgar: Di pazienti? Li ricordo tutti. Ma ogni sera ne ripeto uno guarito, prima di dormire.\nHaldrek: Chi tocca stasera?\nUlmgar: Una spalla. Parla troppo, ma si muove di nuovo.', 'Haldrek: Quando finisce, apro una locanda. Porte larghe, niente gradini.\nUlmgar: Perché niente gradini?\nHaldrek: Hai le ginocchia di un secolo fa. Dove credi che ti metta, in cantina?'], epilogo: 'La locanda di Haldrek non aveva gradini. Ulmgar si lamentò per anni della zuppa, ogni sera, dallo stesso tavolo.' },
    { a: 'ulmgar', b: 'sirrel', testi: ['Ulmgar: Queste bacche dove le hai trovate?\nSirrel: Dove il cinghiale non le mangiava.\nUlmgar: Molto saggio, il cinghiale. Sono veleno.\nSirrel: Lo so. Volevo vedere se lo sapevi tu.', 'Sirrel: Non mi piace quando mi curi.\nUlmgar: Fa male?\nSirrel: No. È quello il problema. Mi abituo.\nUlmgar: Abituarsi a non soffrire non è un vizio, ragazza.', 'Sirrel: Ho raccolto un sacco di quelle radici amare. Per la tua scorta.\nUlmgar: È il lavoro di tre giorni.\nSirrel: Due. Il terzo ho dormito sotto un albero, senza svegliarmi a ogni rumore.\nUlmgar: Allora la medicina funziona.'], epilogo: 'Nell’orto di Ulmgar crebbero erbe che nessun libro nominava. Sirrel le aveva chiamate tutte con nomi di cinghiali.' },
    { a: 'kessrin', b: 'sirrel', testi: ['Kessrin: Hai ancora il mio arco?\nSirrel: Era mio. Te l’avevo prestato.\nKessrin: L’ho rotto e te ne ho fatto uno nuovo.\nSirrel: Lo so. Tira a sinistra.\nKessrin: E lo usi ancora.\nSirrel: Ho imparato a mirare a destra.', 'Sirrel: Sei andata via senza dire niente.\nKessrin: Se te l’avessi detto mi avresti fermata.\nSirrel: Sì.\nKessrin: E avresti avuto ragione. Era quello che non volevo sentire.', 'Kessrin: Ho costruito un forno. Piccolo. Non brucia niente, a parte il pane.\nSirrel: Il pane lo bruci sempre.\nKessrin: Il fondo. È la parte che piace a te.\nSirrel: Te lo sei ricordato.'], epilogo: 'Il forno di Kessrin aprì all’alba, ogni giorno. La prima pagnotta, bruciata sotto, non era mai in vendita.' },
    { a: 'maerin', b: 'drusk', testi: ['Drusk: Comandi come una che chiede scusa.\nMaerin: Mi dispiace.\nDrusk: Ecco.\nMaerin: Come dovrei comandare?\nDrusk: Uguale. Ma senza scusarti con me: io ti seguo già.', 'Maerin: Ti pesa stare qui, invece che al villaggio?\nDrusk: Al villaggio taglio legna. Qui taglio la strada a chi lo brucia. È lo stesso albero.\nMaerin: Mi insegni quel colpo dall’alto?\nDrusk: Prima mangia. Pesi come il manico.', 'Drusk: Mia sorella ha chiamato la capra come te.\nMaerin: Come… come me?\nDrusk: È testarda e suona a ogni passo. È un onore. Quella capra decide per tutti.'], epilogo: 'A Brannoth la capra Maerin guidò il gregge per undici anni. Maerin, quella vera, andava a trovarla ogni primavera.' },
    { a: 'ulmgar', b: 'drusk', testi: ['Drusk: Non mi servono erbe. Ho la barba.\nUlmgar: La barba non ferma il sangue.\nDrusk: La tua sì. Ci si perde dentro.\nUlmgar: Siediti, spiritoso.', 'Ulmgar: Chi ti ha insegnato a fasciare così?\nDrusk: Le capre. Si agitano meno dei soldati.\nUlmgar: È una buona fasciatura.\nDrusk: Lo dirò alla capra.', 'Drusk: Mio padre aveva una barba come la tua. L’hanno portato via con la prima campana.\nUlmgar: Non posso essere lui.\nDrusk: No. Ma puoi restare seduto qui finché il fuoco si spegne.\nUlmgar: Metti un altro ceppo, allora.'], epilogo: 'Ogni inverno Drusk portava a Ulmgar un carro di legna, e si fermava finché non era finita.' },
    { a: 'haldrek', b: 'kessrin', testi: ['Haldrek: Tu eri alla fonderia. Io alla porta.\nKessrin: Allora ci siamo già incontrati.\nHaldrek: Salutavi sempre. Nessuno salutava le guardie.\nKessrin: Avevi l’aria di uno che voleva andarsene.', 'Kessrin: Come si fa a smettere di sentirsi in colpa?\nHaldrek: Non lo so. Io intanto porto pesi. Quando arrivo a sera, la colpa è stanca anche lei.\nKessrin: E la mattina?\nHaldrek: La mattina c’è chi ha bisogno di una mano. Di solito basta.', 'Kessrin: Ho rifuso il tuo vecchio stemma. Quello della torre.\nHaldrek: L’avevo buttato.\nKessrin: L’avevo raccolto. Adesso è una fibbia. Tiene su qualcosa, invece di pesare.\nHaldrek: Mi sta larga.\nKessrin: Allora mangia di più.'], epilogo: 'Con il bronzo dei cannoni mai finiti Kessrin e Haldrek fusero cento campanelli, uno per ogni porta della valle.' },
    { a: 'ardreth', b: 'haldrek', testi: ['Ardreth: Nel rapporto c’era scritto: Haldrek, disperso in servizio.\nHaldrek: Chi l’ha scritto?\nArdreth: Io. «Disertore» sta sulla porta della famiglia per tre generazioni.\nHaldrek: Non ho famiglia.\nArdreth: Non lo sapevo. Era questo il punto.', 'Haldrek: Tieni la guardia troppo alta.\nArdreth: Protegge il viso.\nHaldrek: E scopre il ginocchio.\nArdreth: Ollin mi arrivava al ginocchio. È un’abitudine: lo spazio lì lo lascio libero.\nHaldrek: Allora ti copro io da quel lato.', 'Ardreth: Perché te ne sei andato, quella notte?\nHaldrek: Mi avevano dato un ordine facile. Troppo facile, per come mi tremavano le mani.\nArdreth: E io che ordini facili ne ho eseguiti cento?\nHaldrek: Le hai guardate, le tue mani?\nArdreth: Comincio adesso.'], epilogo: '' },
    { a: 'ardreth', b: 'maerin', testi: ['Ardreth: Sei l’unica che mi abbia mai mandata via da un ponte con garbo.\nMaerin: Ti ho colpita con una spada.\nArdreth: Con garbo.', 'Maerin: Com’era, Ollin?\nArdreth: Faceva domande. A tavola, a letto, con la bocca piena. Un giorno ne ho contate cinquanta.\nMaerin: E tu rispondevi?\nArdreth: A trenta. Pago ancora le altre venti.', 'Ardreth: Se domani scoprissi che ho sbagliato tutto, tu che cosa faresti?\nMaerin: Al posto tuo?\nArdreth: Al posto mio.\nMaerin: Verrei a dirtelo piano. E poi mi siederei vicino.\nArdreth: Bene. Allora siamo d’accordo. Vale per tutte e due.'], epilogo: '' },
    { a: 'maerin', b: 'ommu', testi: ['Ommu: Perché il giorno finisce?\nMaerin: Perché il sole va dall’altra parte.\nOmmu: E lì c’è qualcuno che lo aspetta?\nMaerin: Credo di sì.\nOmmu: Allora non finisce. Si presta.', 'Maerin: Quando dici «noi», sei sempre lo stesso?\nOmmu: No. Oggi c’è uno che ha paura dell’acqua. Ieri no.\nMaerin: E io con chi parlo?\nOmmu: Con chi si mette davanti. Per te litigano un po’. A tutti piace la tua voce.', 'Maerin: Mia madre batteva tre colpi. Li conosci?\nOmmu: Uno: sono io. Due: sono sola. Tre: puoi venire.\nMaerin: Te li ha insegnati lei?\nOmmu: Li abbiamo inventati insieme. Lei rideva piano, per non farsi sentire.\nMaerin: Me lo dici di nuovo? Che rideva.'], epilogo: '' },
    { a: 'ardreth', b: 'ommu', testi: ['Ommu: Tu ci guardi molto.\nArdreth: È il mio mestiere.\nOmmu: Anche noi guardiamo te. Hai una luce dietro gli occhi. È bassa.\nArdreth: Non toccarla.\nOmmu: Non si tocca. Si sta vicino.', 'Ardreth: Quelli che hanno preso mio figlio. Li conoscevi?\nOmmu: Uno sì. Prima era il più piccolo. Rideva di tutto.\nArdreth: E poi?\nOmmu: Poi è rimasto solo. Di quattrocento, solo.\nArdreth: Non volevo saperlo.', 'Ardreth: Non ti perdono.\nOmmu: Non siamo stati noi.\nArdreth: Lo so. Te lo dico lo stesso, perché l’altro non viene a sentirlo.\nOmmu: Allora lo teniamo noi. Quando lo vediamo, glielo portiamo.'], epilogo: '' },
    { a: 'haldrek', b: 'tibbolt', testi: ['Tibbolt: È vero che alla torre avevi una branda tutta tua?\nHaldrek: Terzo piano. Con la finestra.\nTibbolt: L’ho avuta io, dopo. Sotto il materasso c’era un fiore secco.\nHaldrek: Lascialo dov’è.\nTibbolt: L’ho lasciato. Era un materasso triste, senza.', 'Haldrek: La lancia si tiene con due mani.\nTibbolt: E con che cosa saluto?\nHaldrek: Non saluti il nemico.\nTibbolt: Poi per forza che si arrabbia.', 'Tibbolt: Tu non hai mai paura?\nHaldrek: Sempre. La metto dietro lo scudo, così la vedo solo io.\nTibbolt: Il mio scudo è piccolo.\nHaldrek: Allora mettila dietro il mio. C’è posto.'], epilogo: '' },
    { a: 'grubbok', b: 'tibbolt', testi: ['Grubbok: Per stare in questa squadra si paga una quota.\nTibbolt: Quanto?\nGrubbok: Tre rintocchi.\nTibbolt: Eccoli.\nGrubbok: Davvero? Nessuno mi paga mai al primo colpo. Tieni, te ne ridò uno.', 'Tibbolt: Che cosa ci fai con tutti quei pedaggi?\nGrubbok: Aggiusto il ponte.\nTibbolt: Ma il ponte è rotto.\nGrubbok: Certo. Se lo aggiusto, chi me lo paga più?', 'Grubbok: Ho aggiustato il ponte.\nTibbolt: Quando?\nGrubbok: Ieri notte. Due assi. Non dirlo a Maerin, pensa che io abbia un piano.\nTibbolt: E ce l’hai?\nGrubbok: Sì. Passarci anch’io, quando si torna a casa.'], epilogo: '' },
    { a: 'wenlow', b: 'ulmgar', testi: ['Wenlow: Cuci bene. Punto piccolo, mano leggera. Chi te l’ha insegnato?\nUlmgar: Un vecchio medico, alla torre.\nWenlow: Alla torre? Credevo che avessi sempre fatto le tisane.\nUlmgar: Le tisane sono venute dopo.', 'Wenlow: Io entro nelle case quando qualcuno arriva. Tu quando qualcuno se ne va.\nUlmgar: Non sempre.\nWenlow: No. Ma tu parli solo di quelli.\nUlmgar: Perché quelli non possono smentirmi.', 'Wenlow: Le donne, prima di partorire, mi dicono tutto. Peccati, debiti, nomi. Vuoi sapere che cosa faccio?\nUlmgar: Che cosa fai?\nWenlow: Dico: adesso spingi.\nUlmgar: Non è facile, alla mia età.\nWenlow: Non lo è a nessuna età. Ma dopo si respira.'], epilogo: '' },
    { a: 'nevrin', b: 'kessrin', testi: ['Kessrin: Tu il vetro, io il bronzo. Lavoravamo a cento passi.\nNevrin: Sentivo i tuoi martelli.\nKessrin: E io vedevo le tue luci. Pensavo: che bel mestiere.\nNevrin: Anch’io. Per tre anni.', 'Nevrin: Come fai a usare ancora il fuoco?\nKessrin: Lo guardo in faccia. E gli dico ogni volta che cosa deve bruciare.\nNevrin: E se sbaglia?\nKessrin: Sono io che ho sbagliato. Il fuoco non ha colpe. È comodo, dargliele.', 'Nevrin: Ho fatto un vaso. Il primo, da quando sono scappato.\nKessrin: Che cosa ci metti dentro?\nNevrin: Niente. È aperto sotto e sopra.\nKessrin: Allora non è un vaso.\nNevrin: No. È un modo per guardarci attraverso.'], epilogo: '' },
    { a: 'maerin', b: 'grubbok', testi: ['Grubbok: Secondo i miei conti mi devi un elmo.\nMaerin: L’hai perso scappando.\nGrubbok: Scappavo da te.\nMaerin: Mi sembra giusto. Uno sconto?\nGrubbok: Mezzo elmo.', 'Maerin: Perché fai il gabelliere, Grubbok?\nGrubbok: Mio padre faceva il ladro. Io volevo un lavoro onesto, ma simile.', 'Grubbok: Ho stracciato la tua multa.\nMaerin: Quella del ponte? Perché?\nGrubbok: Occupava la tasca. Ci tengo le caramelle per il bambino, adesso.\nMaerin: Pikkin dice che gliele vendi.\nGrubbok: A un prezzo di favore!'], epilogo: '' },
    { a: 'wenlow', b: 'drusk', testi: ['Wenlow: Sei nato di piedi, lo sapevi?\nDrusk: Mia madre lo diceva sempre.\nWenlow: Avevi già fretta di andartene. O di arrivare, non si è mai capito.', 'Drusk: Quando ho acceso i fuochi, tu dov’eri?\nWenlow: Portavo fuori i vecchi Wendrell.\nDrusk: Li ho quasi uccisi io.\nWenlow: Quasi. È una parola piccola, ma ci si sta in piedi sopra.', 'Drusk: Se rifacciamo Brannoth, la tua casa la metto vicino alla nostra.\nWenlow: Perché?\nDrusk: Perché Nyssel un giorno avrà dei figli. E io svengo.\nWenlow: Sei svenuto anche alla nascita della capra.'], epilogo: '' },
    { a: 'maerin', b: 'thessik', testi: ['Thessik: Cammini guardando per terra.\nMaerin: Per non inciampare.\nThessik: In miniera si guarda in alto. Quello che ti cade addosso viene da lì.\nMaerin: E per terra?\nThessik: Per terra ci sei già.', 'Maerin: Tua figlia non ti manca?\nThessik: Tutti i giorni. Le ho lasciato la lampada buona.\nMaerin: Quella di tuo marito?\nThessik: La sua è rimasta sotto. Ogni tanto mi chiedo se è ancora accesa.', 'Thessik: Ti ho detto che sbagli tre volte, oggi.\nMaerin: Quattro.\nThessik: E tu hai cambiato idea due. È una buona media.\nMaerin: E le altre due?\nThessik: Lì sbagliavo io. Non farci l’abitudine.'], epilogo: '' },
    { a: 'ghesk', b: 'ulmgar', testi: ['Ghesk: Dottore. Mi guarda il ginocchio?\nUlmgar: Quante buche hai scavato, con questo ginocchio?\nGhesk: Quattrocentododici.\nUlmgar: E quante ne servivano?\nGhesk: Nessuna. Mi guarda il ginocchio?', 'Ulmgar: Quella notte ho scritto il foglio, e tu hai portato lei.\nGhesk: Sì.\nUlmgar: Non ne abbiamo mai parlato.\nGhesk: Ci siamo salutati ogni mattina, per anni. Pensavo che fosse un modo.\nUlmgar: Lo pensavo anch’io.', 'Ghesk: A Suilen, vicino al cerchio di sassi, c’è posto per una panchina.\nUlmgar: Per chi?\nGhesk: Per due che non hanno il coraggio di andarci da soli.\nUlmgar: Ci andiamo a guardare che cosa?\nGhesk: Niente. L’erba. Se ci lascia restare.'], epilogo: '' },
    { a: 'ghesk', b: 'haldrek', testi: ['Ghesk: La tua branda, alla torre, l’ho tenuta libera sei mesi.\nHaldrek: Per me?\nGhesk: Per il rumore. Russavi, e dopo non dormiva più nessuno: troppo silenzio.', 'Haldrek: Perché sei rimasta?\nGhesk: Qualcuno doveva dire ai ragazzi quando era ora di cena.\nHaldrek: È un motivo piccolo.\nGhesk: Ci stanno in piedi quarant’anni, su un motivo piccolo.', 'Ghesk: Tu te ne sei andato di notte. Io me ne sono andata a cena.\nHaldrek: Hai fatto meglio tu.\nGhesk: Ho fatto dieci anni più tardi.\nHaldrek: Però con la pancia piena.'], epilogo: '' },
    { a: 'maerin', b: 'skarth', testi: ['Maerin: Hai freddo?\nSkarth: Abbiamo spine.\nMaerin: Non è una risposta.\nSkarth: È la nostra. Tu che cosa hai?\nMaerin: Una giacca. Tieni.\nSkarth: Così la rompiamo.\nMaerin: Si può cucire.', 'Skarth: Perché non hai parlato, quel giorno, in piazza?\nMaerin: Avevo paura di tutti quegli occhi.\nSkarth: Noi abbiamo paura delle porte chiuse. Così le rompiamo.\nMaerin: E dopo hai meno paura?\nSkarth: No. Dopo c’è una porta rotta.', 'Skarth: Un giorno ci chiederai di smettere.\nMaerin: Sì.\nSkarth: E noi diremo di no.\nMaerin: Lo so.\nSkarth: Chiedilo lo stesso. Più di una volta.'], epilogo: '' },
  ],
  // Valgono in ogni battaglia, se la mappa non ne ha uno più preciso.
  dialoghi: [
    { quando: 'ferito', chi: 'maerin', testo: `Maerin: Sto bene. È quasi tutto sangue mio, ma sto bene.` },
    { quando: 'ferito', chi: 'haldrek', testo: `Haldrek: Lo scudo ha visto giorni migliori. Anch'io.` },
    { quando: 'ferito', chi: 'sirrel', testo: `Sirrel: Ahi! Ulmgar! Quando hai un momento!` },
    { quando: 'ferito', chi: 'ulmgar', testo: `Ulmgar: Il guaritore ferito. Se ridete, vi lascio così.` },
    { quando: 'cade', chi: 'maerin', testo: `Maerin: Continuate a contare. Non fermatevi a sette.` },
    { quando: 'cade', chi: 'haldrek', testo: `Haldrek: Maerin, io mi fermo qui. Tu no.` },
    { quando: 'cade', chi: 'sirrel', testo: `Sirrel: Scusate. Non l'ho visto arrivare. Io, che vedo tutto.` },
    { quando: 'cade', chi: 'ulmgar', testo: `Ulmgar: Le bende sono nella borsa. Quella a sinistra. L'altra è la merenda.` },
    { quando: 'cade', chi: 'drusk', testo: `Drusk: Dite a mia sorella che ne ho buttati giù tre. Anche se erano due.` },
    { quando: 'cade', chi: 'kessrin', testo: `Kessrin: Non lasciate spegnere il forno.` },
    { quando: 'cade', chi: 'tibbolt', testo: `Tibbolt: Scrivete che sono morto da eroe. L'altra volta è venuto bene.` },
    { quando: 'cade', chi: 'wenlow', testo: `Wenlow: Respira. Spingi. No, aspetta, questa volta tocca a me.` },
    { quando: 'cade', chi: 'grubbok', testo: `Grubbok: Il pedaggio. Oggi. È gratis.` },
    { quando: 'cade', chi: 'nevrin', testo: `Nevrin: Non è vetro. Peccato. Il vetro, almeno, si rifonde.` },
    { quando: 'cade', chi: 'ardreth', testo: `Ardreth: Non guardate me. Avanti. Avanti.` },
    { quando: 'cade', chi: 'ommu', testo: `Ommu: Ci spargiamo. Un poco. Aspettateci.` },
    { quando: 'cade', chi: 'skarth', testo: `Skarth: Siamo abituati.` },
    { quando: 'ferito', chi: 'tibbolt', testo: `Tibbolt: Ho visto la mia vita passarmi davanti! C'era molta zuppa!` },
    { quando: 'ferito', chi: 'ardreth', testo: `Ardreth: È un graffio. L'ho detto anche delle ultime dodici.` },
    { quando: 'ferito', chi: 'ommu', testo: `Ommu: Uno di noi non risponde. Più piano. Per favore.` },
    { quando: 'ferito', chi: 'grubbok', testo: `Grubbok: Questo ve lo metto in conto!` },
  ],
  storia: `titolo: La nona campana
descrizione: Otto campane tengono lontana la Bruma. La nona tace.
variabili: pieta=0, ascolto=0, suonate=0
protagonista: Maerin

=== inizio
sfondo: villaggio
# Capitolo 1: Sette rintocchi
Campi bassi, a mezz'ora da Aldervane. È la sera della festa del raccolto.
Haldrek: Ancora un ballo e mi cade una gamba.
Maerin: Ancora uno. È la mia prima sera libera da nove anni.
Haldrek: E chi suona la campana, stasera?
Maerin: Jorrin. Gli ho chiesto il cambio. Ha promesso di non addormentarsi.
Il sole tocca i monti. I musicisti smettono da soli: a quest'ora si ascoltano le campane.
Sono otto, una per ogni paese della valle. Suonano insieme al tramonto, e finché suonano la Bruma resta oltre i monti.
Maerin: Sentile. Una, due, tre... Jorrin entra per ultimo, tocca a lui l'ottava.
Haldrek: Le conti anche quando sei in festa?
Maerin: Non riesco a smettere. Cinque, sei, sette.
Maerin aspetta. L'ottava non arriva.
Haldrek: Si sarà addormentato.
Maerin: Jorrin? No. Ha troppa paura di me.
Haldrek: Allora che cosa può essere?
Maerin: Non lo so. Ma con sette campane la valle ha una porta aperta, e quella porta è casa nostra. Andiamo.
Sulla strada, tra loro e Aldervane, il grano si muove. E non c'è un filo di vento.

=== campi
sfondo: villaggio
L'ultimo lupo non cade. Si sfilaccia. Dove stava restano dei puntini di luce, che si spengono uno dopo l'altro.
Maerin: Quelle luci mi fanno venire i brividi. Jorrin dice che sono la gente che la Bruma si è portata via.
Haldrek: Jorrin dice tante cose. Però non le toccare.
Maerin: Non ci penso neanche. Con otto campane, i lupi non erano mai scesi fin qui.
Haldrek: E con sette ne sono arrivati quattro. Andiamo a vedere che cosa è successo alla tua.

=== casa
sfondo: torre
Aldervane, notte. In cima al campanile la corda è tagliata, e il gancio dondola vuoto.
Maerin: Non c'è. Haldrek, non è rotta: non c'è proprio più.
Jorrin: Maerin? Sono qui dietro. Mi slegate, per favore?
Maerin: Jorrin! Chi è stato?
Jorrin: Quattro uomini con lo stemma del Reggente. L'hanno calata con le corde e messa su un carro.
Haldrek: Il Reggente ha giurato di difendere le campane. Sei sicuro che fossero i suoi?
Jorrin: Avevano un foglio con il timbro. Me l'hanno perfino fatto firmare.
Maerin: E non ti hanno detto perché la volevano?
Jorrin: No. Però mi hanno fatto una domanda strana. Se avevo mai visto un batacchio di ferro, lungo un braccio.
Maerin: I nostri sono corti, e di bronzo. Che cosa se ne fanno di uno così?
Un vecchio con una borsa di erbe si è fermato in cima alle scale. A quella parola smette di cercare le bende.
Ulmgar: Un batacchio di ferro. Hanno detto proprio così?
Jorrin: Proprio così. Perché, Ulmgar, lo conosci?
Ulmgar: No. Fammi vedere quella testa.
Maerin: Da che parte è andato il carro?
Jorrin: Verso il ponte. Ma con quel peso va piano: non ci arriva prima dell'alba.
Maerin: Allora all'alba ci siamo anche noi. Quella campana l'hanno affidata a me, e l'unica sera in cui non c'ero se la sono presa. La riporto indietro io.
Haldrek: La riportiamo.
Ulmgar: Tre, allora. A voi serve qualcuno che sappia ricucire, e io voglio capire che cosa ci fanno con un batacchio di ferro.
~ ulmgar_con_noi = si
~ rintocchi + 40

=== citta_casa
sfondo: bosco
Poco prima dell'alba, sulla strada del ponte. Una ragazza con un arco sbarra il sentiero.
Sirrel: Se siete con quelli del carro, tornate indietro.
Maerin: Quelli del carro mi hanno rubato la campana. Li stiamo inseguendo.
Sirrel: A me hanno rubato il bosco. Hanno abbattuto gli alberi per farci passare le ruote.
Haldrek: Hanno aperto una strada apposta? Allora è un pezzo che lo preparano.
Sirrel: Una settimana. Li ho contati, gli alberi. Ho smesso a trecento.
Ulmgar: Maerin, questa è Sirrel. Mi porta le radici per le medicine. In quel bosco ci vive.
Sirrel: Ci vivevo.
Maerin: Allora cerchiamo le stesse persone. Conosci una via più corta per il ponte?
Sirrel: Sì, ma in cambio voglio una promessa: dopo il ponte venite con me a fermare chi taglia. Io ci ho provato da sola, e si sono messi a ridere.
Maerin: D'accordo. Prima il ponte, poi il tuo bosco.
Sirrel: Seguitemi. E non pestate le foglie: vi sentono da qui.
~ sirrel_con_noi = si
Al ponte, intanto, il carro è appena passato. Grubbok il Gabelliere guarda la strada da cui è venuto.
Soldato: Grubbok, arriva gente da Aldervane. Sono in quattro, e hanno fretta.
Grubbok: Di già? Mi hanno ordinato di tenere chiuso il ponte finché il carro non è nel bosco. Mi basta un'ora.
Soldato: E se non si fermano?
Grubbok: Prima gli facciamo la multa. Poi li fermiamo.

=== ponte
sfondo: monte
Alba, al ponte. Grubbok si siede sulle assi e si toglie l'elmo. Del carro restano soltanto i solchi.
Maerin: Dove portano la mia campana?
Grubbok: Alla torre del Reggente. Gli serve il bronzo.
Ulmgar: Per farne che cosa?
Grubbok: Non me l'hanno detto. Dicono solo che, quando sarà pronta, la Bruma non tornerà più.
Maerin: Ma se ci toglie le campane, la Bruma torna subito! Stanotte ho trovato i lupi nei campi, a mezz'ora da casa. Quanti ne arriveranno domani?
Grubbok: Gliel'ho detto anch'io. Mi hanno risposto che è un sacrificio temporaneo.
Haldrek: Da qui alla torre ci sono due giorni di strada. Con quel peso, tre.
Sirrel: Non sulla strada nuova. Quella taglia dritto in mezzo al mio bosco.
Maerin: Allora passiamo di lì. E con lui che cosa facciamo? Se lo lasciamo andare, avvisa gli altri.
Grubbok: Se mi legate, qui, stanotte arriva la Bruma.
~ grubbok_parla = si
* Lascialo andare -> grubbok_libero
* Legalo al ponte -> grubbok_legato

=== grubbok_libero
~ pieta + 1
~ grubbok_a_casa = si
Maerin: Vai. Ma torna a casa, non alla torre.
Grubbok: Se torno a casa, perdo il posto.
Maerin: Se resti qui, perdi di peggio. Hai sentito quante campane suonavano ieri?
Grubbok conta sulle dita, si ferma a sette e si incammina verso casa.
Haldrek: Pensi che non dirà niente?
Maerin: Penso che abbia paura quanto noi.
-> dopo_ponte

=== grubbok_legato
Maerin: Legalo. Ma lento, che per stasera riesca a liberarsi.
Haldrek: Così ci mette mezza giornata.
Grubbok: Mezza giornata? E se arriva qualcuno a pagare il pedaggio?
Sirrel: Gli dici che oggi è gratis.
-> dopo_ponte

=== dopo_ponte
sfondo: bosco
Mattina. Oltre il ponte comincia la strada nuova: larga, dritta, e ai lati soltanto ceppi.
Sirrel: Questo era il mio bosco.
Maerin: Tutto? In una settimana?
Sirrel: Prima tagliano gli alberi grandi. Quelli piccoli, senza ombra, si seccano da soli.
Haldrek: La valle ha bisogno di legna, Sirrel. L'inverno scorso a Brannoth hanno bruciato le porte.
Sirrel: Lo so, e per quello non ho mai fermato nessuno. Ma guarda: i tronchi li hanno lasciati qui a marcire. Non volevano la legna, volevano la strada.
Ulmgar: Zitti un momento. Sentite?
Più avanti battono le scuri. E in cima alla salita, tra gli uomini, c'è un carro fermo.
Maerin: Eccolo! Ha una ruota rotta. È la nostra occasione.
Sirrel: E quelli sono i boscaioli. Avevi promesso.
Maerin: E mantengo. Andiamo a prendere tutti e due.

=== tagliata
sfondo: bosco
Sotto il telo la campana non c'è. Ci sono casse piene di paglia e, nella paglia, file di barattoli di vetro vuoti.
Maerin: Non è il carro giusto.
Bodrik: Ve l'avevo detto. La campana è passata prima. Due soldati spingevano, uno bestemmiava.
Haldrek: Verso la torre?
Bodrik: No, su per la cappella vecchia. Si fermano lì fino a stanotte, stanno cercando qualcosa.
Maerin: Un batacchio di ferro?
Bodrik: Questo non lo so. So che si sono portati le pale.
Sirrel, intanto, si rigira un barattolo tra le mani.
Sirrel: I coperchi sono tutti bucati. Perché bucare il coperchio di un barattolo?
Ulmgar: Per far passare l'aria.
Sirrel: E a che cosa serve l'aria, in un barattolo?
Ulmgar non risponde. Bodrik raccoglie da terra una borsa e la stringe.
Bodrik: Per oggi abbiamo chiuso, contenta? Ma questa è la paga della squadra. Sessanta rintocchi. Non prendetevi anche quella.
* Lascia la paga ai boscaioli -> paga_lasciata
* Prendila: serve per ritrovare la campana -> paga_presa

=== paga_lasciata
~ pieta + 1
Maerin: Tenetela. Però qui non si taglia più.
Bodrik: Qui no. Ma domani mi mandano da un'altra parte, e io ci vado. Ho tre figli.
Sirrel: E quando avranno la tua età, dove li manderanno?
Bodrik non sa che cosa rispondere. Carica le scuri in spalla e chiama i suoi.
-> ritorno

=== paga_presa
~ rintocchi + 60
~ paga_presa = si
Maerin: È denaro del Reggente, e il Reggente mi deve una campana.
Bodrik: Al Reggente non mancherà. Mancherà a mio figlio.
Maerin: Se stanotte la Bruma arriva a casa tua, a tuo figlio mancherà ben altro.
Bodrik le lascia la borsa. Mentre scendono, nessuno parla per un pezzo.
-> ritorno

=== ritorno
sfondo: villaggio
Mezzogiorno. La strada per la cappella passa da Aldervane, e si fermano un'ora a riposare.
Haldrek: Mangiamo, sistemiamo le armi e saliamo. Arriveremo al tramonto.
Maerin: Proprio alla cappella vecchia. Di tutti i posti che ci sono.
Sirrel: Perché? Che posto è?
Maerin: È dove è morta mia madre. Suonava la quinta campana. Una notte è salita lassù, e la Bruma l'ha presa.
Sirrel: E che cosa ci faceva, lassù, di notte?
Maerin: Non l'ho mai saputo.
Haldrek: Magari non c'è niente da sapere.
Maerin lo guarda. Haldrek si è già voltato verso la fontana.
In piazza hanno acceso un lampione nuovo, in pieno giorno. La sua luce trema un poco. L'aria è ferma.
~ seconda_sera = si

=== citta_sera
sfondo: monte
Tramonto, sulla salita della cappella. Le campane cominciano, laggiù. Maerin si ferma ad ascoltare.
Maerin: Sette. Anche stasera.
Ulmgar: Tua madre diceva che da qui si sentono tutte insieme.
Maerin: Non sapevo che la conoscessi così bene.
Ulmgar: Le curavo le mani. Chi suona ha sempre le mani rovinate.
Maerin: E sapeva di questo posto? Sapeva che cosa ci veniva a fare?
Ulmgar: Maerin, guarda. Alla cappella c'è luce.
Sirrel: E gente che scava. Ne conto cinque, sono soldati.
Haldrek: Del Reggente. Il carro è lì dietro, però è vuoto.
Maerin: Allora la campana è già ripartita. Ma loro sanno dove. Entriamo.
Dentro la cappella, un soldato pianta la pala e si asciuga la fronte.
Soldato: Sergente, qui sotto c'è solo terra.
Ghesk: Scava lo stesso. Il Reggente è sicuro che lei l'abbia sepolto quassù, dove veniva di notte.
Soldato: Lei chi?
Ghesk: Una che è morta. Meno sai e meglio dormi. Scava.

=== cappella
sfondo: sala
Il Sergente Ghesk fa segno ai suoi di posare le armi. Dietro l'altare c'è una buca profonda. Dentro non c'è niente.
Maerin: Dov'è la mia campana?
Ghesk: Partita a mezzogiorno, con i cavalli buoni. Domani sera sarà alla torre.
Maerin: E voi siete rimasti a scavare. Per un batacchio.
Ghesk: Il Reggente lo cerca da nove anni. Dice che senza quello la campana nuova non può suonare.
Haldrek: Quale campana nuova?
Ghesk: Tu lo sai meglio di me, Haldrek. Alla torre c'eri anche tu.
Ghesk raduna i soldati e se ne va giù per il sentiero. Maerin aspetta che i passi siano lontani.
Maerin: Haldrek. Che cosa voleva dire?
Haldrek: Che per sei anni ho fatto la guardia a una porta. Dietro c'era una forgia sempre accesa. Ho chiesto una volta a che cosa serviva, e mi hanno spostato al cancello.
Maerin: E non me l'hai mai raccontato?
Haldrek: Te lo sto raccontando adesso.
Sirrel: Scusate. Qui sul muro c'è qualcosa. Era dietro l'altare.
Sulla pietra ci sono tre tacche. Poi altre tre, e altre tre ancora, fino a terra. In fondo c'è un nome.
Maerin: Elowis.
Sirrel: Chi è Elowis?
Maerin: Mia madre. È la sua scrittura.
Sirrel: Queste tacche non le ha fatte in una notte sola. Ci saranno volute settimane.
Maerin: Allora non è salita qui una volta. Ci veniva sempre. Ma a fare che cosa?
Ulmgar: Maerin, lo chiederemo domani. Guarda fuori: la Bruma sta scendendo.

=== primanotte
sfondo: bruma
Alba. La Bruma si ritira tra i sassi, piano, come acqua che trova uno scolo.
Haldrek: Li abbiamo cacciati.
Sirrel: Per oggi. Stanotte ritornano, e magari non qui: in paese.
Haldrek: Finché manca la campana, sarà così ogni notte. Muoviamoci.
-> (suonate >= 1) semi_spenti
-> luce

=== semi_spenti
Maerin: Aspettate. Che cos'è questa roba, attorno ai campanelli?
Nell'erba c'è una polvere grigia, sottile. Maerin allunga una mano.
Ulmgar: Non toccarla! È quello che resta della Bruma. Fa venire la febbre.
Maerin: Ce n'è dappertutto. Vuol dire che i campanelli funzionano.
Ulmgar: Sì. Funzionano. Adesso lavati le mani, per favore.
-> luce

=== luce
Gli altri raccolgono le loro cose. Maerin si siede sul gradino della cappella, davanti al nome di sua madre.
Qualcosa le si posa sulla mano. È una luce, piccola come un seme: un pezzo di Bruma rimasto indietro.
Maerin resta immobile. È fredda, e trema. Una cosa così, nove anni fa, si è presa sua madre.
Le torna in mente quello che dice Jorrin: che dentro quelle luci c'è la gente portata via.
Haldrek: Maerin? Noi siamo pronti. Hai trovato qualcosa?
* Chiudi la mano -> luce_spenta
* Soffiaci sopra, che voli via -> luce_via
* Mettila in tasca e non dirlo a nessuno -> luce_nascosta

=== luce_spenta
~ ascolto - 1
~ luce_spenta = si
Maerin chiude la mano e stringe. Non sente niente, nemmeno un pizzico.
Maerin: No. Ce n'era ancora una.
Haldrek: L'hai presa?
Maerin: Sì.
Si pulisce il palmo sul vestito della festa. Resta un segno grigio, e a sfregarlo si allarga.
-> verso_crinale

=== luce_via
Maerin soffia forte, per togliersela di dosso. La luce sbanda, prende quota e se ne va verso i monti.
Maerin: Un pezzo di Bruma. L'ho mandato via.
Haldrek: Potevi schiacciarlo.
Maerin: Non volevo toccarlo. Andiamo, qui fa freddo.
-> verso_crinale

=== luce_nascosta
~ ascolto + 2
~ luce_con_noi = si
Maerin fa scivolare la luce nella tasca del vestito e chiude il bottone. Se è vero quello che dice Jorrin, vuole saperlo.
Maerin: No, niente. Mi riposavo.
Haldrek: Hai la mano in tasca. Ti sei fatta male?
Maerin: Ho solo freddo alle dita.
Non è vero. Tiene una mano sul bottone, perché quella cosa non scappi. Se gli altri lo sapessero, la farebbero buttare.
-> verso_crinale

=== verso_crinale
sfondo: monte
Maerin: Ghesk ha detto che la campana arriva alla torre domani sera. Se partiamo subito, la prendiamo per strada.
Haldrek: Passiamo dal crinale. Da lassù si vede tutta la valle.
Sirrel: E il batacchio che cercano?
Maerin: Se mia madre l'ha nascosto, non voleva che lo trovassero. Finché non so perché, non lo cerco nemmeno io.

=== capitolo_due
sfondo: monte
# Capitolo 2: Due fumi
Mattina, sul crinale. La strada passa sotto una torretta di legno. In cima alla torretta c'è uno specchio.
Soldato: Caporale, c'è gente sul sentiero. Faccio il segnale al carro?
Tibbolt: Quanti sono?
Soldato: Quattro. Una ha il vestito della festa.
Tibbolt: Allora è la campanara. L'ordine dice: se la vedi, avvisa il carro e poi fermala.
Soldato: Caporale, lo specchio è girato verso il muro.
Tibbolt: E tu giralo, no? Intanto li fermo io.

=== crinale
sfondo: monte
Tibbolt posa l'elmo sull'erba e si siede. I suoi si siedono con lui, sollevati.
Maerin: Il carro con la mia campana. Quando è passato?
Tibbolt: Stanotte. Sei buoi e un telo grigio. Va piano, verso il passo e poi alla torre.
Haldrek: Allora è vicino. Prima di sera lo prendiamo.
Tibbolt: Io, se fossi in voi, correrei a casa. Stasera ne suoneranno sei.
Maerin: Sette. Ne manca una sola, la mia.
Tibbolt: Sei. Ieri, dopo il tramonto, hanno staccato anche quella di Brannoth.
Maerin si volta verso la valle, a cercare Brannoth con gli occhi. Non fa fatica a trovarlo.

=== incrocio
sfondo: bosco
Mezzogiorno. Dal crinale si vedono due colonne di fumo. Una nera e larga, su Brannoth. Una sottile, sulla strada della torre.
Sirrel: Quello nero non è un camino. A Brannoth stanno bruciando qualcosa.
Ulmgar: La paglia. Quando non hai una campana, per tenere lontana la Bruma accendi i fuochi. Con questo vento è una pazzia.
Maerin: E quello sottile?
Haldrek: Il carro. Si sono fermati a mangiare. Se lo lasciamo andare, domani la tua campana è alla torre e non la riprendi più.
Maerin: Ma stanotte la Bruma scende, e a Brannoth hanno soltanto quei fuochi.
Sirrel: Non possiamo fare tutte e due le cose?
Ulmgar: Una strada va a destra e una a sinistra, ragazza. Maerin, dicci tu.
* Difendi il villaggio -> verso_granaio
* Insegui il carro -> verso_carro

=== verso_granaio
sfondo: villaggio
~ pieta + 1
Maerin: Prima le persone. La campana non brucia.
Haldrek: E se domani non la ritroviamo?
Maerin: Allora domani sarò arrabbiata con me stessa. Stanotte no.
Arrivano che è già buio. Il vento ha portato i fuochi sul tetto del granaio, e tra le case scendono i lupi.
Davanti alla porta c'è un uomo solo, con una scure. Non lascia avvicinare nessuno, né lupi né persone.
Maerin: Lasciatelo a me. Se riesco ad arrivargli accanto, gli parlo.

=== granaio
sfondo: villaggio
~ villaggio_salvo = si
Alba. La Bruma si ritira tra le case, e i fuochi si spengono uno alla volta. Il granaio non ha più il tetto. La gente c'è ancora.
-> (drusk_con_noi) granaio_zeno
Ulmgar: Quello con la scure è ferito, ma se la cava. Non ha voluto dirmi il suo nome.
-> granaio_alba

=== granaio_zeno
Drusk: L'altra sera sono venuti in quattro a staccare la campana. Ho chiesto: e stanotte? Mi hanno detto di stare tranquillo.
Maerin: E sei stato tranquillo?
Drusk: Ho dato fuoco alla paglia. Il resto l'ha fatto il vento.
Ulmgar: Hai bruciato il granaio per paura dei lupi?
Drusk: Ho bruciato il tetto di tutti per paura dei lupi. Se cercate qualcuno con cui prendervela, sono qui.
Maerin: Cerco qualcuno che mi aiuti a riprendere due campane, la tua e la mia.
Drusk: Questo lo so fare. Mi chiamo Drusk.
-> granaio_alba

=== granaio_alba
Da un tetto scende una bambina, con una capra in braccio e la faccia nera di fumo.
Nyssel: Io li ho contati tutti, i lupi. Sono passati davanti alla mia finestra e non l'hanno nemmeno guardata.
Sirrel: E dove andavano?
Nyssel: Al campanile. Ma la campana non c'è più, e allora giravano in tondo. Come la capra quando le sposti la ciotola.
Ulmgar: Vieni qui, piccola. Ti sei scottata le mani. Il resto lo racconti dopo.
Maerin: Solo una cosa. Hai visto un carro, con un telo grigio?
Nyssel: Quello è per finta. La campana grossa l'hanno messa su una zattera, due notti fa. Sul bordo aveva un otto.
Maerin: È la mia. L'hanno mandata per fiume.
Haldrek: Per fiume, alla torre si arriva in un giorno. Sarà già là.
Maerin non risponde subito. Conta i tetti che mancano, poi le persone sedute in strada.
Maerin: Allora la campana aspetterà. Questa gente no. Da noi ci sono delle mura: venite tutti ad Aldervane.
-> sosta

=== verso_carro
sfondo: monte
Maerin: Senza la campana la Bruma scenderà anche su Aldervane, e non per una notte sola. Andiamo al carro.
Sirrel: E Brannoth?
Maerin: Se facciamo in fretta, ci arriviamo prima di notte.
Sirrel: Lo stai dicendo a me o a te?
Nel pomeriggio raggiungono il passo. Il carro è fermo in cima, con i soldati tutti attorno.
Sirrel: Quella con il fuoco in mano la conosco. È Kessrin, siamo cresciute insieme. Non è lì perché le piace.
Maerin: Allora devo arrivarle accanto, prima che ci arrivi una freccia.

=== carro
sfondo: monte
~ campana_presa = si
Maerin tira via il telo. La campana è piccola, e sul bordo non c'è un otto. C'è una spiga.
Maerin: Non è la mia.
-> (kessrin_con_noi) carro_selce
Capocarro: Certo che no. La tua è partita stanotte, per fiume. Questa strada la facciamo vedere apposta a chi ci segue.
Maerin: E questa di chi è?
Capocarro: Di Brannoth. L'abbiamo staccata ieri sera.
-> carro_discesa

=== carro_selce
Kessrin: La tua è partita stanotte, per fiume. Questa strada la fanno vedere apposta a chi li segue.
Maerin: E questa di chi è?
Kessrin: Di Brannoth. Mi avevano detto che gliene mandavano subito una nuova.
Sirrel: E tu ci hai creduto?
Kessrin: Mi avevano anche promesso un forno per il pane. Se mi volete, vengo con voi. Ho finito le cose a cui credere.
-> carro_discesa

=== carro_discesa
sfondo: torre
Haldrek: Per fiume, alla torre si arriva in un giorno. La tua non la riprendiamo più, Maerin. Non oggi.
Maerin non lo ascolta. In fondo alla valle il sole è sceso, e il fumo nero adesso è rosso.
Haldrek: Brannoth. Stanotte non avevano né la campana né noi.
Maerin: Ce l'abbiamo noi, la loro campana. Girate questo carro. Andiamo!
Scendono per tutta la notte. Quando arrivano è l'alba, e i fuochi si sono spenti da soli.
-> granaio_spento

=== granaio_spento
sfondo: villaggio
A Brannoth le case non hanno più il tetto. C'è soltanto una bambina, seduta davanti al campanile, con una capra.
Maerin: Dove sono tutti?
Nyssel: Nel bosco. Siamo scappati quando il vento ha portato il fuoco sulle case. Io sono tornata a prendere la capra.
Sirrel: E i lupi?
Nyssel: Mi sono passati davanti e non mi hanno nemmeno guardata. Andavano al campanile. Ma era vuoto, e allora giravano in tondo.
Ulmgar: Vieni qui, piccola. Ti sei scottata le mani.
Nyssel: Mio fratello dice che ieri quattro persone hanno visto il fumo, dal crinale, e sono andate dall'altra parte. È partito a cercarle con la scure.
Maerin: Eravamo noi.
Nyssel: Lo so. Vi ho visti dal tetto.
Maerin guarda la campana sul carro. Non c'è più un campanile a cui appenderla.
Maerin: Vieni con noi ad Aldervane. Tu, la capra e gli altri.
Nyssel: No. Io aspetto mio fratello. Voi andate, che siete bravi ad andare.
Le lasciano il pane e le bende. La campana torna sotto il telo, e nessuno sale sul carro: camminano tutti.
-> sosta

=== sosta
sfondo: bosco
Metà mattina. Sulla via di casa si fermano in riva al fiume. Nessuno ha dormito.
Haldrek: Un'ora, non di più. Dobbiamo passare il ponte della segheria: è l'unico che regge un carro.
Maerin: Un'ora. Poi, a casa.
-> citta_fiume

=== citta_fiume
sfondo: bosco
Mezzogiorno. Le seghe si sentono prima ancora di vedere il ponte.
Sirrel: Quello è il bosco di Ellwen, l'ultimo. Casa mia è là dentro, sul faggio più alto.
Maerin: La vedo da qui.
Sirrel: Appunto. Fino a ieri, da qui, non si vedeva.
Bodrik li aspetta davanti al ponte, con le braccia incrociate.
-> (paga_presa) bodrik_rancore
-> bodrik_amico

=== bodrik_amico
Bodrik: La campanara! L'altro giorno la mia squadra ha avuto la paga, grazie a te. Perciò ti parlo chiaro, invece di gridare.
-> bodrik_patto

=== bodrik_rancore
Bodrik: La campanara. L'altro giorno mio figlio mi ha chiesto perché non c'era la cena. Gli ho detto che eri passata tu.
Maerin: Mi dispiace, Bodrik.
Bodrik: Il dispiacere non si mangia. Ma oggi ho un guaio più grosso di te.
-> bodrik_patto

=== bodrik_patto
Bodrik: Stanotte la Bruma è uscita da quegli alberi. Mancano due dei miei.
Ulmgar: Mancano come?
Bodrik: Abbiamo trovato gli stivali. Tra poche ore è di nuovo buio. Se buttiamo giù il bosco, non ha più da dove uscire.
Sirrel: Se lo buttate giù, in tutta la valle non resta più un bosco.
Bodrik: Ma restiamo noi, ragazza.
Maerin guarda Sirrel, poi gli uomini di Bodrik. Qualcuno ha l'età di Jorrin.
* Aiutali ad abbattere il bosco -> bosco_taglia
* Mettiti davanti agli alberi -> bosco_difendi
* Chiedi perché proprio adesso -> bosco_chiedi

=== bosco_taglia
~ taglio = si
Maerin: Due uomini non sono tornati. Non posso dire agli altri di aspettare il terzo.
Sirrel: È casa mia, Maerin.
Maerin: Lo so. Ad Aldervane ce n'è una anche per te.
Sirrel: Non è la stessa cosa, e lo sai. Dammi una scure. Se il mio faggio deve cadere, lo butto giù io.
Cadono i primi alberi. Poi dal bosco, in pieno giorno, comincia a uscire la nebbia.
-> segheria

=== bosco_difendi
~ difesa_bosco = si
~ ascolto + 1
Maerin: No. Questo lo lasciate in piedi.
Bodrik: E stanotte, ai miei uomini, che cosa dico?
Maerin: Di venire ad Aldervane. Dietro le mura c'è posto.
Bodrik: E con quale paga? Se stasera il bosco è ancora lì, il Reggente non ci dà un soldo.
Sirrel: Maerin, si sono fermati. Stanno posando le seghe.
Haldrek: Posano le seghe, sì. E prendono le scuri.
-> segheria

=== bosco_chiedi
~ domanda = si
~ ascolto + 1
Maerin: Questo bosco è qui da sempre. Perché lo tagliate proprio adesso?
Bodrik: C'è scritto sul contratto. «Abbattere il bosco di Ellwen, perché la Bruma non vi trovi riparo.» Con il timbro.
Maerin: E sotto il timbro c'è una data. È di un mese fa.
Bodrik: E allora?
Maerin: Un mese fa le campane erano otto, e la Bruma stava oltre i monti. Come faceva il Reggente a sapere che sarebbe arrivata qui?
Bodrik rilegge il foglio, due volte. Dietro di lui un uomo vestito di grigio chiude un registro.
Pellwick: I contratti non si leggono, capomastro. Si eseguono. Soldati, a me!
-> segheria

=== segheria
sfondo: bosco
-> (taglio) segheria_taglio
-> (domanda) segheria_domanda
-> segheria_difesa

=== segheria_taglio
~ bosco_tagliato = si
~ rintocchi + 100
Il faggio di Sirrel cade per ultimo. Dentro il tronco cavo ci sono centinaia di fili grigi, intrecciati come un nido.
Maerin: Che cos'è?
Ulmgar: Un vespaio vecchio. Lascia stare.
Sirrel: Ci ho dormito accanto per otto anni. Non erano vespe.
Bodrik: Stanotte i miei dormono. Tieni, cento rintocchi: ve li siete guadagnati. E il ponte è vostro.
Sirrel raccoglie dall'erba una tazza, l'unica cosa rimasta intera. La mette nello zaino e passa il ponte per prima.
-> verso_ceneri

=== segheria_difesa
~ bosco_salvo = si
Bodrik si siede su un tronco. I suoi uomini non guardano né lui né Maerin.
Maerin: Venite con noi. Dicevo davvero, delle mura.
Bodrik: E domani? Tu difendi gli alberi e poi vai a casa. Io, a casa, ci devo portare la paga.
Maerin: Che cosa posso fare?
Bodrik: Oggi hai già fatto. Passa, il ponte è aperto.
Sirrel aspetta di essere dall'altra parte, prima di parlare.
Sirrel: Nessuno l'aveva mai fatto, per quegli alberi. Volevo dirtelo.
Maerin: Dimmelo domattina, se quegli uomini ci sono ancora.
-> verso_ceneri

=== segheria_domanda
~ bosco_salvo = si
~ data_contratto = si
Bodrik: Un mese. E io a cercare la Bruma dietro ogni albero.
Maerin: Il Reggente sapeva che sarebbe scesa. È lui che toglie le campane.
Haldrek: Attenta. Questa è un'accusa.
Maerin: No. È una data.
Bodrik: Per oggi le seghe stanno ferme. Ma i miei due uomini non sono tornati, e questo non è scritto su nessun foglio.
Sirrel: Grazie, Bodrik.
Bodrik: Non l'ho fatto per te. Passate, prima che ci ripensi.
-> verso_ceneri

=== verso_ceneri
sfondo: villaggio
~ sei_campane = si
Tramonto. Oltre il ponte c'erano i pascoli. Adesso è tutto nero, e la cenere è ancora calda.
Haldrek: Questo non è un incendio. I bordi sono dritti: hanno bruciato con ordine.
Sirrel: Un altro posto dove la Bruma non deve trovare riparo.
Da lontano cominciano le campane. Nessuno parla, finché non finiscono.
Maerin: Sei. Quattro giorni fa erano otto.
Ulmgar: Maerin. Guarda la cenere.
La cenere si muove. E non c'è un filo di vento.
-> ceneri

=== ceneri
sfondo: villaggio
Oltre la collina c'è una casa sola, con la luce accesa. Un vecchio apre la porta prima che bussino.
Morwick: Venite dentro. Quelli girano da ieri, da quando i soldati hanno bruciato i pascoli.
Maerin: I lupi? E voi state bene?
Morwick: Io e trenta pecore. Non hanno mai nemmeno bussato.
Sirrel: Come a Brannoth. Passano davanti alle case e tirano dritto.
Haldrek: Vanno dove c'è una campana. O dove c'era.
Maerin: Ha senso. Le campane li fermano. Se vuoi prendere una valle, prima togli di mezzo chi ti ferma.
Sirrel: Allora sono in due, a togliere le campane. La Bruma e il Reggente.
Per un momento si sente soltanto il fuoco nel camino.
Haldrek: Vuoi dire che sono d'accordo?
Sirrel: Voglio dire che vanno a prendere le stesse cose.
Ulmgar: E gli uomini di Bodrik? Quelli non erano campane.
Nessuno sa rispondere. Morwick riempie le borracce, e indica la strada più corta per il ponte.
-> (luce_con_noi) ceneri_luce
-> verso_lanterne

=== ceneri_luce
Gli altri escono. Maerin resta indietro e sbottona la tasca. La luce c'è ancora. Tra la cenere scottava, adesso è tiepida.
Dal buio esce un lupo. È a tre passi da lei, e la spada è appoggiata al muro.
Il lupo guarda la luce. Poi si siede, come un cane davanti a una porta. E la nebbia se lo riprende.
Ulmgar: Maerin? Vieni?
* Chiama Ulmgar e fagli vedere la luce -> luce_detta
* Abbottona la tasca e non dire niente -> luce_taciuta

=== luce_detta
~ luce_detta = si
~ ascolto + 1
Ulmgar guarda la luce e si appoggia al muro. Sembra più vecchio di stamattina.
Ulmgar: Da quanto tempo ce l'hai?
Maerin: Dalla cappella. Jorrin dice che lì dentro c'è la gente che la Bruma si è portata via. È vero?
Ulmgar: No. Non è vero.
Maerin: Allora che cos'è?
Ulmgar: Tienila al caldo e non mostrarla a nessuno. Il resto te lo dirò, ma non stanotte.
Maerin: Perché non stanotte?
Ulmgar: Perché dopo non vorrai più parlarmi, e prima voglio portarti a casa.
-> verso_lanterne

=== luce_taciuta
Maerin: Arrivo! Avevo un sasso nella scarpa.
Ulmgar le guarda le scarpe, poi la tasca. Non dice niente.
-> verso_lanterne

=== verso_lanterne
sfondo: torre
Notte. Dalla strada si vede il ponte di Aldervane. È pieno di lanterne.
-> (grubbok_a_casa) grubbok_avvisa
~ grubbok_nemico = si
Grubbok: Sono loro, capitana! Quelli che hanno preso d'assalto il mio ponte!
-> ardreth

=== grubbok_avvisa
Da un cespuglio esce Grubbok, senza elmo e con una cesta di cipolle.
Grubbok: Ssst! Sul ponte c'è la capitana Ardreth, con la sua squadra. Cerca te.
Maerin: Tu non dovevi tornare a casa?
Grubbok: Ci sono tornato. Abito lì. Le ho detto che eravate passati dal mulino, e ha mandato i suoi più grossi a controllare.
Haldrek: Allora ne ha meno sul ponte. Grazie, Grubbok.
Grubbok: Grazie di che cosa? Io sono qui per le cipolle.
-> ardreth

=== ardreth
Una donna in armatura viene avanti da sola, fino a metà del ponte.
Ardreth: Maerin di Aldervane. Sono la capitana Ardreth. Il Reggente ti invita alla torre. Sarai trattata bene.
Maerin: Prima mi ruba la campana, e poi mi invita?
Ardreth: Con il bronzo di tutte ne sta facendo una sola. Suonerà una volta, e della Bruma non resterà niente. Gli serve una brava campanara.
Maerin: E fino a quel giorno? Stasera ne ho contate sei.
Ardreth: Fino a quel giorno si tiene duro. Lo chiedo a te come lo chiedo ai miei.
Maerin: Dietro di te c'è casa mia, senza campana, ed è notte. Fammi passare.
Ardreth: Prima vieni con me. È un ordine, e gli ordini io li porto a termine.
-> lanterne

=== lanterne
sfondo: torre
~ ardreth_vista = si
Ardreth si toglie l'elmo. Dal fiume sale la nebbia, e i suoi soldati si stringono attorno alle lanterne.
Maerin: Perché ci credi tanto, a quella campana?
Ardreth: Mio figlio si chiamava Ollin. Aveva sette anni. Una sera ha sentito bussare, e ha aperto.
Maerin: Chi era?
Ardreth: La Bruma. Quando sono arrivata alla porta, c'era soltanto la nebbia.
Sirrel: Ma non guardano le case. Passano oltre.
Ardreth: La mia l'hanno guardata.
Sirrel abbassa gli occhi. Ardreth si rimette l'elmo.
Ardreth: Dirò al Reggente che ti ho trovata e che avevi da fare. Posso dirlo una volta sola.
-> (villaggio_salvo) rientro_gente
-> rientro_campana

=== rientro_gente
sfondo: villaggio
Quelli di Brannoth entrano ad Aldervane uno alla volta. Nonna Yrsel sta sulla porta, con una pentola in mano.
Nonna Yrsel: Quanti sono?
Maerin: Tutti.
Nonna Yrsel: Allora metto su anche l'altra pentola.
-> campanile_vuoto

=== rientro_campana
sfondo: villaggio
Jorrin aiuta a spingere il carro sotto il campanile. Poi vede la spiga sul bordo.
Jorrin: Questa non è la nostra.
Maerin: È quella di Brannoth.
Jorrin: E quelli di Brannoth dove sono?
Maerin non risponde. Jorrin rimette il telo sulla campana, piano, come si copre uno che dorme.
-> campanile_vuoto

=== campanile_vuoto
sfondo: torre
Maerin sale fino al gancio vuoto. Giù in piazza, il lampione del Reggente è l'unica luce accesa.
-> (luce_con_noi) campanile_luce
Jorrin: Domani ne montano altri dieci. Dicono che con quelli non serviranno più le campane.
Maerin: Chi lo dice?
Jorrin: C'è scritto sulle casse. Strane, quelle casse. Hanno dei buchi nel coperchio.
Maerin: Per far passare l'aria.
Jorrin: E a che cosa serve l'aria, a un lampione?
-> arrivo

=== campanile_luce
Maerin sbottona la tasca e apre la mano. La luce si riaccende piano, come se si svegliasse.
Maerin: Se sei qualcuno, batti.
La luce batte. Una, due, tre volte.
Maerin: Tre. Come le tacche di mia madre, sul muro della cappella.
Giù in piazza, il lampione si spegne e si riaccende. Una, due, tre volte.
-> arrivo

=== arrivo
sfondo: villaggio
# Capitolo 3: Aldervane
~ a_casa = si
Mattina ad Aldervane. Il gancio del campanile è ancora vuoto, ma qualcuno ci ha tolto le ragnatele.
Jorrin: Ieri sera ne ho contate sei. Stanotte hanno staccato anche quella di Dunmarrow. Stasera saranno cinque.
Maerin: E noi siamo qui a guardare un gancio.
Haldrek: Noi siamo qui a dormire. Un giorno solo. Nessuno ha mai salvato una valle con gli occhi chiusi.
-> (villaggio_salvo) arrivo_gente
Jorrin: La campana di Brannoth è sotto il telo. Angrith dice che in un'ora la appende al posto della nostra.
Maerin: Non è nostra.
Jorrin: E di chi è, se a Brannoth non c'è più nessuno?
Maerin: Di una bambina con una capra. Finché non viene a prenderla, resta sotto il telo.
-> arrivo_lampioni

=== arrivo_gente
Nonna Yrsel: Quelli di Brannoth sono trentuno, e i materassi sono venti. Li ho messi in fila per altezza.
Maerin: I materassi?
Nonna Yrsel: La gente. I piccoli dormono di traverso. E la capra dove le pare.
-> arrivo_lampioni

=== arrivo_lampioni
In piazza c'è un uomo vestito di grigio, con un registro. Misura le strade a passi, e a ogni dieci fa una crocetta per terra.
-> (domanda) arrivo_bilancia
Maerin: Che cosa sta facendo?
Pellwick: Ispettore Pellwick, opere pubbliche. Dieci lampioni nuovi, dono del Reggente. Uno per crocetta.
-> arrivo_dono

=== arrivo_bilancia
Maerin: Lei! Come ha il coraggio di farsi vedere qui?
Pellwick: Alla segheria ero in servizio. Anche qui sono in servizio. Dieci lampioni nuovi, dono del Reggente.
-> arrivo_dono

=== arrivo_dono
Maerin: Non li abbiamo chiesti.
Pellwick: Infatti è un dono. Il carro arriva oggi pomeriggio. Con questi, le campane non vi serviranno più.
Jorrin: E se il carro non arriva prima di sera?
Pellwick: I carri della torre arrivano sempre.
-> citta_rifugio

=== citta_rifugio
sfondo: villaggio
Pomeriggio. Il carro dei lampioni non è arrivato. Dal bosco sotto le mura sale un grido, poi un altro.
Sirrel: Lupi. In pieno giorno, sulla strada della torre.
Haldrek: Quelli sul carro sono soldati del Reggente. Potremmo anche arrivare tardi.
Maerin: Sono uomini su un carro, Haldrek. Prendi lo scudo.
-> casse

=== casse
sfondo: bosco
I soldati del carro si alzano uno alla volta. Hanno le ginocchia sbucciate, e nient'altro.
Maerin: Siete stati fortunati.
Soldato: Non ci hanno nemmeno guardati! Volevano le casse. Le graffiavano e piangevano, come cani fuori da una porta.
Sirrel porta una cassa rotta. Dentro c'è un lampione con il vetro spaccato. È spento.
Sirrel: Quando si è rotto è uscita una luce. È volata nel bosco, e metà dei lupi le è corsa dietro.
-> (luce_con_noi) casse_tasca
Maerin: Ulmgar, che cosa c'è dentro un lampione?
Ulmgar: Luce.
Maerin: Questo lo vedo.
Ulmgar: Allora per oggi ne sai quanto basta. Rimettete il coperchio.
-> casse_ritorno

=== casse_tasca
Maerin si mette una mano sulla tasca. Quella che porta lei è uguale.
-> (luce_detta) casse_promessa
Maerin: Ulmgar, che cosa c'è dentro un lampione?
Ulmgar: Luce. E adesso rimettete il coperchio.
-> casse_ritorno

=== casse_promessa
Maerin: Ulmgar. Avevi detto che me lo spiegavi a casa. Siamo a casa.
Ulmgar: Domani.
Maerin: È quello che si dice ai bambini.
Ulmgar: Ai bambini si dice così quando si ha paura, Maerin. Domani.
-> casse_ritorno

=== casse_ritorno
Haldrek: Prima le campane, adesso le luci. La Bruma ruba tutto quello che la tiene lontana.
Sirrel: O si riprende qualcosa.
Haldrek: Che cosa?
Sirrel: Non lo so. Ma io, quando rubo, non piango.
-> allarme

=== allarme
sfondo: villaggio
Sera. Suonano cinque campane. Poi il vento cambia, e porta odore di pece.
Sirrel: Torce, sulla strada nord. Tante. E marciano al passo.
Ulmgar: Soldati del Reggente. Vengono a prendersi anche il gancio?
Haldrek: Vengono a prendere Maerin. Ardreth poteva coprirci una volta sola. Quella volta è finita.
-> (villaggio_salvo) allarme_selce
-> allarme_zeno

=== allarme_selce
-> (kessrin_con_noi) assedio
Sirrel: C'è una fuochista con loro. È Kessrin, siamo cresciute nella stessa strada. Quella non brucia case, Maerin. Parlale.
-> assedio

=== allarme_zeno
-> (drusk_con_noi) assedio
Haldrek: Non sono solo soldati. C'è un uomo di Brannoth, con una scure. Non marcia con loro: li usa come strada.
Maerin: Il fratello di Nyssel. Mi cercava. Ha ragione a essere qui. Fatemi arrivare fino a lui.
-> assedio

=== assedio
~ citta_difesa = si
All'alba i soldati si ritirano. Sulle mura c'è chi ride, chi piange e chi ha già cominciato a spazzare.
-> (villaggio_salvo e kessrin_con_noi) dopo_selce
-> (campana_presa e drusk_con_noi) dopo_zeno
-> bandiera

=== dopo_selce
Kessrin: Mi avevano detto di dar fuoco al granaio. Un altro. Ho finito le scuse per farlo.
Sirrel: Sei in ritardo di sei anni.
Kessrin: Lo so. Ho portato il pane.
-> bandiera

=== dopo_zeno
Drusk: Vi ho visti dal tetto, quel giorno. Quattro schiene, dietro a un carro. Mia sorella è viva perché corre forte.
Maerin: Non ho una scusa. Ho una campana che è vostra, e un posto a tavola.
Drusk: Comincio dal posto a tavola.
-> bandiera

=== bandiera
Con il sole arriva una donna sola, a piedi, con un fazzoletto bianco legato alla lancia. È Ardreth.
Ardreth: Ho nove feriti sotto le vostre mura. Vi chiedo di lasciarmeli riprendere.
Maerin: Li ha mandati lei?
Ardreth: No. Ho detto al Reggente che avevi da fare. Lui ha mandato altri, di notte, e a me non ha detto niente.
Ulmgar: Due non si possono spostare. Li ho già messi alla locanda.
Ardreth: Allora resto anch'io. I miei non li lascio in casa d'altri.
Nonna Yrsel: Un letto c'è. Ma la lancia sta fuori dalla porta, come gli stivali.
Ardreth appoggia la lancia al muro. In quel momento Jorrin attraversa la piazza di corsa.
Jorrin: Pikkin non si trova! Stanotte ho visto aperta la botola sotto il campanile. Credevo fosse il vento.
Maerin: Da piccola ci andavo anch'io. Mia madre si arrabbiava soltanto per quello. Prendete una lanterna!
-> fogne

=== fogne
sfondo: sala
Ghesk fa segno ai suoi di raccogliere le pale.
Ghesk: Tutta una battaglia sopra, per farmi scavare in pace qui sotto. E non c'è niente nemmeno qui.
Maerin: Perché mia madre avrebbe nascosto quel batacchio?
Ghesk: Bella domanda. Quando la fai alla torre, tutti hanno qualcosa da fare in un'altra stanza.
Se ne va per il canale, con l'acqua alle ginocchia. In fondo alla galleria Pikkin è seduto davanti a un muro.
Pikkin: Mi ero perso, ed era tutto buio. Poi una luce piccola mi ha fatto strada. Ha bussato, e io ho bussato.
Maerin: Bussato come?
Pikkin: Tre volte. Adesso siamo amici.
Sirrel alza la lanterna. Il muro è dipinto, da una parte all'altra.
-> muro

=== muro
~ muro_visto = si
È la valle, con lo stesso fiume e gli stessi monti. Ma non c'è una casa, né un campanile. Ci sono prati, e migliaia di puntini gialli.
Maerin: È qui. È Aldervane, prima.
Haldrek: Prima di che cosa?
Maerin: Prima di noi, credo.
Accanto a ogni prato c'era un nome, e tutti i nomi sono stati grattati via. Qualcuno, con un gesso, ne ha riscritto uno.
Maerin: «Suilen». È la scrittura di mia madre. E sotto ci sono tre tacche.
Sirrel: Conosceva il nome di un posto che nessuno nomina più.
Ulmgar: Il bambino ha freddo. I muri vecchi si guardano un'altra volta.
Pikkin si tira su il cappuccio, anche se non piove. Per tutte le scale lo tiene chiuso con due mani.
-> citta_giorno

=== citta_giorno
sfondo: villaggio
Sera. Dalle mura contano le campane. Uno, due, tre, quattro. Aspettano ancora un po', per sicurezza.
Jorrin: Quattro. I lampioni però sono accesi. Fanno una luce che sembra luna.
Ardreth: Funzionano. Alla torre ne abbiamo cento, e la Bruma non è mai entrata.
Tutti i lampioni della piazza tremano insieme. Poi si voltano, come fiammelle in una corrente d'aria, verso il campanile.
Sirrel: La nebbia. Non viene dalle mura. Viene su dalla botola.
Ardreth: Datemi la lancia.
Maerin: È fuori dalla porta, accanto agli stivali.
Ardreth: Allora aprite quella porta. Questi li conosco.
~ ardreth_con_noi = si
-> rovi

=== rovi
sfondo: villaggio
~ rovi_in_citta = si
L'alba ci mette tanto. Quando arriva, in piazza ci sono tre lenzuola.
Jorrin: Due sono i lampionai del carro. Erano qui da ieri. Non so nemmeno come si chiamavano.
Maerin: E il terzo?
Jorrin: Lo Scrivano. Stanotte ha fatto l'appello in cantina, e ne mancava uno. È uscito a cercarlo.
Il registro è ancora aperto. L'ultima riga è scritta a matita. «Jorrin. È in piazza, senza cappotto. Vado a prenderlo.»
Jorrin: Era venuto per me.
Maerin si siede accanto a lui. Dopo un po' prende la matita.
~ registro = si
Maerin: Come si chiamava davvero?
Nonna Yrsel: Emmerel. Trent'anni che ci chiede il nome, e nessuno gli ha mai chiesto il suo.
Maerin lo scrive in fondo alla pagina. Poi chiude il registro, e lo tiene lei.
Ardreth: Hanno bussato, prima di entrare. Bussano sempre. Adesso lo sapete anche voi.
-> processo_folla

=== processo_folla
Sono ancora tutti in piazza, quando il cappuccio di Pikkin si mette a brillare.
Mastra Angrith: Ne ha una addosso! Una di quelle!
Qualcuno la fa cadere e la chiude sotto una ciotola di vetro. È grande come un seme. Batte contro il bordo, piano.
Pikkin: Lasciatela! Non è stata lei! Stanotte era con me, sotto il letto. Aveva paura anche lei!
Pellwick: La consegnate a me, per favore. È materiale della torre.
Mastra Angrith: La consegno alla mia incudine. Emmerel era amico mio.
Ardreth: Basta un colpo. Non sente niente.
Angrith alza il martello. Poi si ferma, e guarda Maerin. La guardano tutti.
* Mettiti davanti alla ciotola -> luce_difendi
* «Chi di voi l'ha vista fare del male?» -> luce_chiedi
* (luce_con_noi) Apri la tasca, e mostra la tua -> luce_mostra
* Non dire niente -> luce_lascia

=== luce_difendi
~ luce_difesa = si
~ ascolto + 2
Maerin: No.
Mastra Angrith: Togliti, Maerin. Emmerel è sotto quel lenzuolo.
Maerin: Lo so. Se bastasse questo a farlo alzare, il martello lo terrei io.
Angrith guarda il martello, come se fosse di un'altra persona. Lo posa per terra.
Pellwick: Allora la prendo io. Soldati, sgomberate la piazza!
-> processo

=== luce_chiedi
~ luce_difesa = si
~ ascolto + 1
~ pieta + 1
Mastra Angrith: Che domanda è? È una di loro.
Maerin: Ti ho chiesto se l'hai vista. Lei, questa. Qualcuno l'ha vista?
In piazza non risponde nessuno. Ognuno guarda quello accanto.
Nonna Yrsel: Io ho visto lui, sotto il letto, che le raccontava una storia per farla smettere di tremare.
Pellwick: Tutto molto toccante. Ma è materiale della torre, e lo porto via. Soldati!
-> processo

=== luce_mostra
~ luce_difesa = si
~ luce_mostrata = si
~ ascolto + 3
Maerin apre la mano. La luce che teneva in tasca si alza di un dito, e resta lì.
Haldrek: Maerin. Da quanto tempo?
Maerin: Da quando siamo partiti. Ha dormito accanto a me ogni notte. Se uccidono tutte, io perché sono qui?
Le due luci si vedono attraverso il vetro. Battono insieme, tre volte. La piazza fa un passo indietro.
Pellwick: Due. Sono due. Materiale della torre sottratto e nascosto. Soldati!
-> processo

=== luce_lascia
~ luce_lasciata = si
Maerin apre la bocca. Pensa a Emmerel, a Jorrin, a tutti quegli occhi. E non dice niente.
Pikkin: Maerin! Diglielo tu!
Sotto la ciotola la luce batte tre colpi. Aspetta. Ne batte altri tre.
Il martello cade una volta sola.
Per un momento c'è un gran silenzio. Poi, dalla porta grande, arriva un ululato.
-> processo

=== processo
sfondo: villaggio
-> (luce_difesa) ommu_arriva
~ piazza_muta = si
L'ultimo lupo si trascina fino all'incudine. Annusa i pezzi di vetro. Si sdraia lì accanto, e si scioglie.
Haldrek: Non ci ha attaccati. Eravamo noi, in mezzo.
Maerin: Pikkin. Mi dispiace.
Pikkin: Mi aveva riportato a casa.
Maerin: Lo so.
Pikkin: No. Se lo sapevi, lo dicevi.
Ardreth raccoglie il vetro con le mani, un pezzo alla volta. Non spiega perché.
Ardreth: Vengo con voi. Alla torre ho una domanda da fare, e qui non riesco più a stare.
-> consiglio

=== ommu_arriva
Maerin solleva la ciotola. La luce non scappa. Dalla botola, dagli orti, dai tetti, ne arrivano altre. Dieci, cento, tutte piccole.
Sulla fontana c'è il mantello di Jorrin. Le luci ci entrano dalle maniche, e il mantello si alza in piedi.
Jorrin: Quello è il mio!
Ommu: Freddo. Fuori è freddo. Scusa.
Maerin: Parli.
Ommu: Parliamo. Poco. Impariamo.
Maerin: Come ti chiami?
Ommu: Chi, di noi?
Pikkin: Tutti insieme!
Ommu: Tutti insieme non abbiamo un nome. Abbiamo un rumore.
Il mantello vibra, piano, come un alveare lontano. Ommm.
Pikkin: Ommu! Si chiama Ommu!
Ommu: Ommu. Sì. È bello, averne uno.
Ardreth ha ancora la lancia in mano.
Ardreth: Stanotte eravate voi?
Ommu: No. I Rovi. Erano noi, prima. Poi arrabbiati. Tu e la torre siete uguali?
Ardreth non risponde, ma abbassa la lancia di un palmo.
Maerin: Ommu, perché venite qui, ogni sera? Che cosa volete?
Ommu: Casa.
Maerin: E dov'è, casa vostra?
Il mantello guarda in basso, e con la manica indica le pietre della piazza. Ulmgar si alza e se ne va, senza prendere la borsa.
-> ommu_parola

=== ommu_parola
~ ommu_con_noi = si
Ommu: C'è una parola che ci manca. Quando suona la campana, uno di noi… Come si dice?
Maerin: Scappa? Si spaventa?
Ommu: No. Un'altra parola. Non ce la dice nessuno.
Maerin cerca Ulmgar con gli occhi. Ulmgar è già in fondo alla strada.
Maerin: La cerchiamo insieme. Resta con noi.
Ardreth: Resto anch'io. Qualcuno deve tenerlo d'occhio.
Ommu: Tenere d'occhio. È come tenere per mano?
Ardreth: No. Ma cammina davanti a me, così non ti perdi.
-> consiglio

=== consiglio
sfondo: villaggio
Nel pomeriggio arriva un messo della torre, solo e disarmato. Ha una borsa di denaro e una lettera con il timbro.
Messo: Il Reggente è addolorato per l'altra notte. Offre una tregua, il denaro per i danni e un invito a cena per la campanara.
Sirrel: Prima ci manda le torce, poi la cena.
Messo: Dice che c'è una campana nuova, e che vorrebbe un parere da chi se ne intende.
Haldrek: Se entriamo da invitati, nessuno ci ferma alla porta. Lo dico, e non ne vado fiero.
Ulmgar: Oppure restiamo qui, Maerin. Potremmo anche restare qui.
Tutti guardano Maerin. Nessuno, stavolta, prova a contare per lei.
* Accetta la tregua e il denaro -> tregua
* Rimanda indietro il messaggero -> guerra
* (legame_haldrek_maerin >= 2) Haldrek, tu in quella torre ci hai vissuto. Che cosa non ci stai dicendo? -> confessione

=== tregua
~ tregua = si
~ rintocchi + 120
Maerin: Prendiamo il denaro, serve per i tetti. E digli che a cena ci vengo, con tutti i miei.
Sirrel: Questa non è una tregua. È una bugia con il timbro.
Maerin: Lo so. Me la porto io.
-> citta_vigilia

=== guerra
~ guerra = si
~ pieta + 1
Maerin: Di' al Reggente che Aldervane non è in vendita. Ci vado io da lui, quando dico io. E adesso siediti e mangia.
Il messo mangia in silenzio. Alla porta si volta, come se volesse dire grazie, e invece saluta da soldato.
-> citta_vigilia

=== confessione
~ guerra = si
~ sa_tutto = si
Haldrek: Montavo la guardia alla campana nuova. Di notte, da dentro il bronzo, qualcuno batteva tre colpi. Come chi bussa.
Maerin: E tu?
Haldrek: Una volta ho risposto. Ha smesso per un mese. Credo che gli bastasse sapere che c'era qualcuno.
Maerin: Allora non andiamo a cena. Andiamo ad aprire.
-> citta_vigilia

=== citta_vigilia
sfondo: villaggio
È l'ultima sera ad Aldervane. Al tramonto salgono tutti sulle mura, a contare.
Aspettano a lungo. Non suona niente.
Jorrin: Zero.
Qualcuno ha appeso una pentola di rame sopra la porta. Quando tira vento, la si sente fino in piazza.
-> porte_torre

=== porte_torre
sfondo: monte
# Capitolo 4: La torre muta
Mattina. Dalle mura si vede tutta la strada. Prima la miniera, poi le vetrerie, e in fondo la torre.
Jorrin: E se non torni?
Maerin: Allora stasera suoni tu.
Jorrin: Che cosa suono?
Maerin: La pentola. L'importante è che qualcuno conti.
-> (tregua) via_tregua
Haldrek: Dalla strada ci vedrebbero. La miniera passa sotto il monte, ed esce accanto alle vetrerie.
Sirrel: E chi la sorveglia?
Haldrek: Gente che ha sempre guardato verso fuori. Noi arriviamo da dentro.
-> miniera

=== via_tregua
Il messo li aspetta con un carro coperto e i cuscini.
Messo: Il Reggente desidera che lungo la strada vediate la miniera. È il nostro vanto.
Haldrek: Quando ero di guardia, la miniera non si poteva nemmeno nominare.
Messo: Adesso siete ospiti. Agli ospiti si mostra tutto.
Sirrel: Tutto quello che ha pulito stamattina.
-> miniera

=== miniera
sfondo: monte
Vicino all'uscita ci sono due uomini, con un piccone in mano e i piedi nudi.
Durrag: Vi manda Bodrik?
Maerin: Voi siete i due della segheria! Bodrik ha trovato i vostri stivali. Vi crede morti.
Durrag: Gli stivali ce li hanno tolti loro. Scalzi, sulla ghiaia, non si scappa.
Haldrek: Loro chi?
Durrag: I soldati. Quella notte li abbiamo visti uscire dal bosco con delle casse. Brillavano. Ci hanno detto: da oggi lavorate qui.
-> (bosco_tagliato) miniera_bosco
Sirrel: Bodrik voleva buttare giù un bosco intero, per loro due.
Maerin: E non era stata la Bruma.
-> miniera_nidi

=== miniera_bosco
Sirrel: Il mio bosco. L'abbiamo buttato giù per loro due.
Maerin: Sirrel.
Sirrel: Sono contenta che siano vivi. Lo sono davvero. Dammi solo un minuto.
-> miniera_nidi

=== miniera_nidi
Dietro i due uomini la roccia è piena di buchi tondi, lisci come tazze. Sono foderati di fili grigi. Tutti vuoti.
-> (ommu_con_noi) miniera_tanti
Sirrel: Sono nidi. Ci dormiva qualcuno, d'inverno. Migliaia.
Maerin: E poi sono arrivati i picconi.
-> (luce_lasciata) skarth_arriva
-> citta_miniera

=== miniera_tanti
Ommu entra in uno dei buchi con una manica. Ci sta giusto.
Ommu: Questo. Questo era di uno che cantava.
Maerin: Dormivate qui?
Ommu: L'inverno. Poi hanno cominciato a bussare con il ferro. Noi abbiamo risposto. Non era quel tipo di bussare.
Maerin: E dove siete andati?
Ommu: Giù. Da voi.
-> citta_miniera

=== skarth_arriva
Dal nido più grande esce una spina, poi un braccio, poi un mantello di rovi. Tutti prendono le armi.
Skarth: Tu sei quella che è stata zitta.
Maerin: Sì.
Skarth: Almeno non dici che ti dispiace. Quelli che gli dispiace sono i peggiori.
Maerin: Che cosa vuoi?
Skarth: La torre. Tengono i nostri nel vetro. Voi andate lì. È la stessa strada.
Ardreth: Quello ha ucciso Emmerel. E due ragazzi di vent'anni. E mio figlio.
Skarth: Sì. E tu, donna di ferro, li conti i nostri? Fallo. Poi facciamo cambio.
* Lascialo venire -> skarth_si
* Mandalo via -> skarth_no

=== skarth_si
~ skarth_con_noi = si
~ ascolto + 1
Maerin: Fino alla torre. Se tocchi qualcuno dei miei, ti fermo io.
Skarth: Se suoni, ti fermiamo noi.
Ardreth: Io cammino dietro di lui. Tutto il tempo.
Maerin: Va bene.
Ardreth: Non va bene. Ma ci cammino.
-> citta_miniera

=== skarth_no
Maerin: No. Emmerel è morto ieri, davanti a casa nostra. Non ti voglio vicino.
Skarth: Giusto. Anche noi non ti vogliamo vicino. Eppure ogni sera ci sei.
Maerin: Che cosa vuol dire?
Skarth: Chiedilo al vecchio.
Le spine rientrano nella roccia. Ulmgar sta guardando la borsa delle bende, che è chiusa.
-> citta_miniera

=== citta_miniera
sfondo: monte
Notte. È la seconda sera senza nemmeno una campana, la seconda in tre secoli. Nessuno riesce a dormire, in tutto quel silenzio.
All'alba i due boscaioli partono verso casa, con gli stivali di riserva di Haldrek. Gli altri salgono verso i camini delle vetrerie.
-> vetrerie_porta

=== vetrerie_porta
sfondo: sala
Dentro fa caldo come d'estate. Ci sono scaffali fino al soffitto, e su ogni scaffale centinaia di vasi pieni di luce.
Orlisk: Benvenuti! Maestro Orlisk, vetraio del Reggente. Non toccate niente, che scotta. Anche se è freddo.
Maerin: Come funziona un lampione?
Orlisk: Vetro mio, luce loro. Una luce dura una stagione. Poi si stanca, e si cambia.
Maerin: Si cambia con che cosa?
Orlisk: Con una nuova. Ne abbiamo la cantina piena.
Maerin appoggia la mano su un vaso. La luce batte tre colpi. Poi lo fanno anche le altre, uno scaffale dopo l'altro.
Maerin: Sono vive.
Orlisk: Sono accese. È diverso.
Maerin: Apra questi vasi.
Orlisk: Ah. Siete di quelli. Ragazzi! Chiudete la porta!
-> vetrerie

=== vetrerie
sfondo: sala
-> (nevrin_con_noi) vetrerie_lino
-> vetrerie_conto

=== vetrerie_lino
Nevrin: Questo vaso l'ho soffiato io. Il giorno del mio compleanno. Ero così orgoglioso.
Maerin: Quando l'hai capito?
Nevrin: Una sera ne ho sentita una cantare. Ho chiesto al maestro se le luci cantano. Ha detto: è il vetro che si raffredda.
Nevrin: Ci ho creduto per altri due mesi. Era comodo.
-> vetrerie_conto

=== vetrerie_conto
Orlisk si siede su una cassa e si asciuga la fronte. Non sembra un uomo cattivo. Sembra uno stanco.
Orlisk: Prima di fare gli eroi, guardate quelle boccette là in fondo.
Maerin: Che cosa sono?
Orlisk: Medicine. Per la tosse d'inverno. Si cuociono solo con questo calore, con la legna vengono acqua sporca.
Maerin: Ulmgar, è vero?
Ulmgar: È vero. Le hai prese anche tu, a sei anni. Senza, quell'inverno non lo passavi.
Orlisk: Aprite i vasi, su. E poi andate a dirlo voi, alle madri.
Le luci hanno smesso di battere. Aspettano.
* Apri tutti i vasi -> vasi_aperti
* Salva prima le medicine già pronte, poi apri i vasi -> vasi_meta
* Lascia tutto com'è -> vasi_chiusi

=== vasi_aperti
~ vasi_aperti = si
~ ascolto + 2
Maerin rompe il primo vaso con l'elsa. Gli altri li aprono tutti insieme, scaffale dopo scaffale.
Le luci salgono piano verso il camino. Prima di uscire, ognuna si ferma un momento davanti a Maerin.
Ulmgar: E a gennaio, quando tossiscono?
Maerin: A gennaio ci sediamo, e troviamo un altro modo.
Ulmgar: Non sempre c'è un altro modo.
Maerin: Allora almeno questo non lo chiameremo medicina.
-> strada_torre

=== vasi_meta
~ vasi_aperti = si
~ medicine = si
~ allarme_torre = si
~ ascolto + 1
~ pieta + 1
Maerin: Quanto ci vuole a portare via le boccette?
Orlisk: Un'ora, se vi aiuto. E in un'ora alla torre lo sanno anche i gatti.
Maerin: Allora ci aiuti.
Riempiono due ceste per Aldervane e una per Brannoth. Poi, uno alla volta, aprono i vasi.
Le luci salgono piano verso il camino. Lontano, dalla torre, risponde un corno.
Haldrek: Ecco. Adesso ci aspettano in uno di più.
-> strada_torre

=== vasi_chiusi
~ medicine = si
Maerin toglie la mano dal vaso.
Maerin: Ci sono bambini che quest'inverno tossiranno. Non posso decidere io per loro, in cinque minuti.
Sirrel: Lo stai facendo.
Maerin: Lo so.
Quando escono, le luci si spengono una dopo l'altra, dal fondo verso la porta. Come quando qualcuno si gira dall'altra parte.
-> strada_torre

=== strada_torre
sfondo: torre
Tramonto. La torre del Reggente è l'unica della valle senza suono. In cima, sotto un telo grigio, c'è una sagoma alta come una casa.
Haldrek: È lei. La nona.
Maerin: Jorrin a quest'ora batte la pentola.
Haldrek: Da qui non si sente.
Maerin: Lo so. Ma a quest'ora la batte.
-> (tregua) cortile_ospiti
Haldrek: Il cortile, poi le scale, poi la sala. Io vado avanti. A me, prima di colpirmi, guarderanno la faccia.
-> cortile

=== cortile_ospiti
Messo: La scorta d'onore vi aspetta in cortile. Vi prego di non far caso alla nebbia.
Sirrel: Quale nebbia?
Il messo guarda verso il cancello. Poi si toglie il cappello, lo appoggia per terra e comincia a correre.
-> cortile

=== cortile
sfondo: torre
In mezzo al cortile ci sono le otto campane della valle. Sette sono rovesciate, con dentro la pioggia. Una è già sul carro della fonderia.
Maerin passa la mano sull'otto della sua. È fredda, e più piccola di come la ricordava.
Haldrek: La riportiamo a casa?
Maerin: Dopo. Prima voglio sapere a che cosa serviva.
-> (tregua) cena
-> scale_notte

=== cena
sfondo: sala
Caldrecht li aspetta in piedi, davanti a una tavola apparecchiata. Dice che ha cucinato lui.
Caldrecht: Maerin. Finalmente. Hai le mani di tua madre.
Maerin: La conosceva?
Caldrecht: Era la migliore. Siediti, che si raffredda.
Maerin: Perché ha fatto togliere le campane?
Caldrecht: Perché sono stanco di vedervi suonare ogni sera. Con quel bronzo ne ho fatta una che basta per sempre. Una volta sola.
Maerin: E vuole che la suoni io.
Caldrecht: Voglio che la suoni qualcuno che ama questa valle. Non devi rispondere adesso. Dormici sopra.
In fondo alla tavola c'è un vecchio magrissimo, con una luce in un bicchiere. Quando respira, la luce si abbassa.
Maerin: Lui chi è?
Caldrecht: Il consigliere più anziano. Mangia poco.
-> scale_notte

=== scale_notte
sfondo: torre
Notte. Nella torre non suona niente. Poi, da molto in alto, arrivano tre colpi.
Maerin: Tre. Come le tacche di mia madre.
Haldrek: È la nona. Lo faceva anche quando c'ero io.
Ulmgar: Maerin, aspetta. Prima di salire vorrei dirti una cosa.
Maerin: Dimmela.
Ulmgar apre la bocca, e la richiude. Da lassù bussano ancora.
Ulmgar: Attenta al quarto gradino.
-> torre

=== torre
sfondo: sala
Ghesk si siede sull'ultimo gradino. Si toglie i guanti, un dito alla volta.
Ghesk: Nove anni fa ho accompagnato tua madre su per queste scale. Camminava davanti lei.
Maerin: Mia madre è morta alla cappella. L'ha presa la Bruma.
Ghesk: Così c'è scritto sul foglio.
Maerin: Quale foglio?
Ghesk: Quello che dice di che cosa si muore. Lo scrive un medico. Chiedigli se quella notte l'ha vista, la Bruma.
Maerin: Chi era il medico?
Ghesk guarda dietro di lei, poi si rimette i guanti.
Ghesk: Uno con una bella scrittura. Vai, è aperto.
-> sala

=== sala
sfondo: sala
Caldrecht posa lo spadone sul tavolo e si siede. Non ha l'aria di uno che ha perso.
Caldrecht: Bravi. Avete vinto. E adesso che cosa fate?
Maerin: Adesso lei mi dice che cosa fanno davvero le campane.
Caldrecht: Io? C'è un uomo, dietro di te, che lo sa da quarant'anni. Lo hai a cena tutte le sere.
Nessuno si volta. Non subito.
Caldrecht: Ulmgar. Vuoi dirglielo tu, o comincio io?
-> confessione_orso

=== confessione_orso
Ulmgar posa la borsa. Ci mette molto, come se dentro ci fosse qualcosa che si rompe.
Maerin: Ulmgar?
Ulmgar: Da giovane curavo il consiglio. Parlavano davanti a me come davanti a un mobile.
Maerin: E che cosa dicevano?
Ulmgar: Che la Bruma c'era prima di noi. In tutta la valle. Che gliel'abbiamo presa un prato alla volta, e che quando torna, torna a casa.
Maerin: Ma le campane la tengono lontana.
Ulmgar: No.
Maerin: Ulmgar. Io suono da nove anni. Che cosa fanno le campane?
Ulmgar: La Bruma è fatta di luci. Ogni volta che una campana suona, le più vicine si spengono.
Maerin: Si spengono. E poi si riaccendono.
Ulmgar: No, Maerin.
-> (ommu_con_noi) parola
Ulmgar: Si spengono come noi.
-> il_numero

=== parola
Il mantello di Jorrin fa un passo avanti. Dentro, le luci sono immobili.
Ommu: Allora la parola è quella. L'ha detta Pikkin, per Emmerel.
Maerin: Ommu, no.
Ommu: Morire. Sì. Era quella che ci mancava.
-> il_numero

=== il_numero
Maerin si guarda le mani. Poi apre il registro di Emmerel, dall'inizio.
C'è una riga per ogni sera. «Maerin, ottava campana. Suonata.» E sotto, un'altra. E sotto, un'altra.
Haldrek: Non farlo. Maerin, non contare.
Maerin: Ho sempre contato.
Volta le pagine a una a una. Nella sala non si muove nessuno. Ci vuole tanto tempo.
# Le sere in cui Maerin ha suonato: 3287
-> (suonate >= 1) numero_battaglia
-> (luce_spenta) numero_mano
-> nives

=== numero_battaglia
Mancano quelle in battaglia, sulle campane dei campi. Non le ha scritte nessuno. Maerin se le ricorda da sola.
-> (luce_spenta) numero_mano
-> nives

=== numero_mano
E ne manca una, che non era una campana. Maerin chiude la mano, dove c'è la macchia.
-> nives

=== nives
Maerin: Mia madre lo sapeva?
Ulmgar: L'aveva capito da sola. Allora ha smesso. Saliva sul campanile e batteva tre colpi sul legno. Voleva dire: sono io, stasera non suono.
Maerin: E la Bruma l'ha uccisa lo stesso.
Ulmgar: No.
Maerin aspetta. Ulmgar non alza gli occhi dalla borsa.
Ulmgar: Aveva preso il batacchio della nona, e l'aveva nascosto. L'hanno portata qui. Le hanno chiesto dov'era, tutta la notte. Non l'ha detto.
Maerin: Sul foglio c'è scritto che è stata la Bruma.
Ulmgar: Sì.
Maerin: Chi l'ha scritto?
Ulmgar: Io. Ho scritto il foglio, e ho portato il suo scialle alla cappella, perché lo trovaste lì.
Nessuno respira.
Maerin: Mi hai fatto la tisana. Ogni sera, prima che salissi a suonare.
Ulmgar: Ogni sera ti guardavo salire. E ogni sera pensavo: domani glielo dico.
Haldrek mette una mano sulla spalla di Maerin. Lei non se ne accorge.
-> (ardreth_con_noi) ardreth_domanda
-> l_offerta

=== ardreth_domanda
Ardreth: E mio figlio? È scritto su un foglio anche lui?
Ulmgar: No. Quello è vero. I Rovi uccidono davvero, Ardreth.
Ardreth: Allora non cambia niente.
Sirrel: Cambia chi ha cominciato.
Ardreth: A lui non cambia.
-> l_offerta

=== l_offerta
Caldrecht: Adesso lo sai. Io lo so da trent'anni, e ti assicuro che si riesce anche a dormire.
Maerin: Perché mi racconta tutto?
Caldrecht: Perché quello che viene dopo si può fare solo a occhi aperti. Vieni alla finestra.
Laggiù si vedono le luci delle case. Brannoth, il mulino, Aldervane. Sembrano poche.
Caldrecht: Quattromila persone. Nessuna ha rubato niente. Ci sono nate, come te. Se la terra torna alla Bruma, dove le metto?
Maerin: Anche la Bruma c'è nata.
Caldrecht: Certo. E la terra è una. Per questo una sera di campane non basta mai, e l'anno dopo c'è un'altra bambina che sale le scale.
Toglie il telo dalla nona. È così grande che la voce ci torna indietro. Da dentro, qualcuno bussa tre volte.
Caldrecht: Un rintocco solo. Poi mai più campane, mai più lampioni, mai più bambine. Aiutami a finire. Oppure dimmi tu che cosa devo fare.
-> ultima_scelta

=== ultima_scelta
sfondo: sala
Nessuno, nella sala, dice a Maerin che cosa fare. Haldrek la guarda. Ulmgar non ci riesce.
* (ascolto >= 3) «È casa loro. Gliela restituiamo.» -> strada_radici
* «Metà per uno. Costi quello che costi.» -> strada_guado
* «Lo dirò in piazza. Deciderà la valle.» -> strada_rivolta
* (ascolto <= 6) «Una volta sola. E poi più nessuna bambina.» -> strada_nona

=== strada_radici
~ strada = radici
Caldrecht: Tutta? E a quei quattromila lo dici tu?
Maerin: Sì. Lo dico io.
Caldrecht: Sei come lei. Non arriverai nemmeno in fondo alle scale.
Haldrek: Questo lo vediamo.
Maerin va alla nona e bussa tre volte. Da sotto il bronzo escono le luci, a centinaia. La finestra si riempie di nebbia.
Sirrel: Maerin. La nebbia è solida. Ci si può camminare sopra.
Haldrek: Dove andiamo?
Maerin: Dove andava mia madre, di notte. Ai prati alti. Voglio vederli, finalmente, quelli a cui suonavo.
Dietro di lei, Ulmgar non sa se può seguirla. Maerin non si volta. Ma lascia aperta la finestra.
-> ponte_nebbia

=== ponte_nebbia
sfondo: bruma
# Capitolo 5: I prati alti
Camminano sulla nebbia, in fila, senza guardare giù. Sotto di loro la torre accende una finestra dopo l'altra.
Haldrek: Quanto regge, questa roba?
Sirrel: Non è roba. Sono loro. Ci stanno portando in braccio.
Haldrek: E perché lo fanno?
Maerin: Perché ho bussato, credo.
-> (ommu_con_noi) ponte_ommu
-> ponte_fine

=== ponte_ommu
Ommu: Reggiamo finché nessuno ride. Se ridete, ci viene da ridere anche a noi.
Haldrek: E se vi viene da ridere?
Ommu: Cadete.
Per tutto il resto del ponte, Haldrek pensa a cose molto tristi.
-> ponte_fine

=== ponte_fine
Ardreth: Sto scappando in braccio a quelli che hanno ucciso mio figlio.
Maerin: Vuoi scendere?
Ardreth: Quando c'è la terra sotto, te lo dico.
La nebbia li posa su un sentiero di sassi, alto sopra la valle. Poi torna indietro, verso la torre, a cercare chi è rimasto.
Ulmgar: È la strada del passo. Dopo c'è il paese dei minatori, e dopo ancora i prati.
Maerin: Haldrek, chiedi a Ulmgar quanto manca.
Haldrek: È qui accanto, Maerin. Ti sente.
Maerin: Lo so.
Ulmgar: Mezza giornata. Forse meno, per voi che avete le gambe buone.
Laggiù suona un corno. Un altro gli risponde, molto più vicino, proprio davanti a loro.
Sirrel: Una pattuglia, sul passo. E adesso è sveglia.
-> passo

=== passo
sfondo: monte
Dopo l'ultima curva ci sono due sassi bianchi, uno per lato. I soldati arrivano fin lì, e si fermano.
Sirrel: Perché non vengono?
Haldrek: Ordine del Reggente. Oltre i sassi non si va, nemmeno per inseguire qualcuno. Io credevo che fosse per la Bruma.
Maerin: E invece?
Haldrek: Invece penso che sia per quello che c'è da vedere.
Il sentiero scende un poco. In mezzo alla conca c'è un paese di case basse, con le finestre inchiodate.
-> paese_porte

=== paese_porte
Mezzogiorno. Per strada non c'è nessuno, ma dai camini esce fumo. A ogni porta è appeso un mazzo di campanelli.
Maerin: Campanelli. Come quelli della cappella.
Ulmgar: Quando la Bruma scende in valle, passa di qui. Loro sono i primi, ogni volta.
Haldrek: La strada per i prati attraversa il paese. E noi abbiamo compagnia.
La nebbia è tornata. Sta ferma dietro di loro, all'altezza della prima casa, come un cane che non sa se può entrare.
* «Bussiamo. Se ci aprono, glielo spieghiamo.» -> paese_bussa
* «Passiamo in fretta, prima che se ne accorgano.» -> paese_corre

=== paese_bussa
~ minatori_avvisati = si
~ pieta + 1
Maerin bussa alla prima porta. Un colpo solo, per non spaventare nessuno.
Thessik: Chi è?
Maerin: Mi chiamo Maerin. Devo attraversare il paese, e con me c'è la Bruma. Volevo dirvelo prima.
Thessik: Prima. È la prima volta che qualcuno ce lo dice prima.
Maerin: Non farà male a nessuno. Ve lo prometto.
Thessik: Mio marito diceva così della miniera.
Qualche finestra si chiude, qualcuna si apre. Da quattro porte esce gente con il piccone in mano. Non sono tanti, ma ci sono.
-> minatori

=== paese_corre
~ minatori_svegli = si
Maerin: In fila, e piano. I campanelli non si devono muovere.
Sono a metà della strada quando la nebbia sfiora una porta. Un campanello trema. Poi trema quello accanto. Poi tutti.
Thessik: La Bruma! Di giorno! Fuori tutti, coi picconi!
-> minatori

=== minatori
Thessik si siede sul gradino di casa, con il piccone sulle ginocchia. Aspetta che la nebbia entri. La nebbia non entra.
Thessik: Perché sta ferma lì?
Maerin: Nessuno le ha detto avanti.
Thessik: Ce l'ho fuori dalla porta da dodici anni. Non mi è mai venuto in mente di chiederle che cosa vuole.
Maerin: Vuole i buchi della miniera. Ci passava l'inverno, prima dei picconi.
Thessik guarda il suo. Poi lo gira, con la punta verso terra.
Thessik: E se loro tornano là sotto, noi dove andiamo? Mia figlia è nata in questa casa.
Maerin apre la bocca. Non ha niente da metterci.
-> (drusk_con_noi) paese_drusk
-> paese_sera

=== paese_drusk
Drusk: Eccola. È la mia domanda, quella.
Maerin: Lo so, Drusk.
Drusk: Te l'ho fatta alla miniera. Adesso siamo in due, ad aspettare la risposta.
Thessik: Aspettate pure seduti. Io aspetto da più tempo.
-> paese_sera

=== paese_sera
Thessik: Dietro l'ultima casa c'è un ovile. Un letto non ve lo dà nessuno, ma il tetto tiene.
Maerin: Perché ci aiuta?
Thessik: Non vi aiuto. Vi metto dove posso vedervi.
-> citta_ovile

=== citta_ovile
sfondo: monte
Notte. Il fuoco si sta abbassando. Ardreth ha la sacca in spalla, e la lancia con la punta verso terra.
Ardreth: La terra c'è. Avevo detto che te lo dicevo.
Maerin: Resta almeno fino a domattina.
Ardreth: Domani vai a casa loro. Ti faranno sedere, magari. Io non posso guardarti mentre ti siedi.
Maerin: Non sono tutti uguali, Ardreth.
Ardreth: Lo so. Quando erano tutti uguali, almeno dormivo.
-> (legame_ardreth_maerin >= 2) ardreth_vicina
-> ardreth_via

=== ardreth_vicina
Ardreth: Una volta ti ho chiesto che cosa avresti fatto, se avessi scoperto di avere sbagliato tutto.
Maerin: Ti ho risposto che sarei venuta a dirtelo piano. E poi mi sarei seduta vicino.
Maerin si siede. Ardreth resta in piedi ancora un poco, poi si siede anche lei. Non parlano, finché c'è fuoco.
Ardreth: Va bene. Questa parte l'abbiamo fatta.
-> ardreth_via

=== ardreth_via
~ ardreth_con_noi = 0
~ ardreth_in_valle = si
Ardreth: In valle non suona più niente. Qualcuno deve stare davanti a quelle porte, stanotte.
Maerin: E se un giorno, davanti a quelle porte, ci arrivo io? Con loro?
Ardreth: Allora ti chiederò di tornare indietro. Con garbo.
Scende per il sentiero senza voltarsi. A ogni casa dei minatori rallenta, e controlla che la porta sia chiusa bene.
Haldrek: In battaglia stava alla mia sinistra. Da domani copro anche quel lato.
-> verso_nido

=== verso_nido
sfondo: bruma
Mattina. Il sentiero sale, e a ogni passo la nebbia è più fitta. In cima c'è una campana vecchia, appesa tra due pietre.
Sirrel: Non ha il batacchio.
Ulmgar: L'avevano portata qui per i prati. Una notte qualcuno gliel'ha tolto. Ne hanno messo un altro, e la notte dopo mancava anche quello.
Haldrek: Quanti ne hanno messi?
Ulmgar: Sei. Poi si sono stancati.
Maerin passa la mano sul bronzo. Sotto le dita ci sono tre tacche, piccole, una accanto all'altra.
Maerin: Mia madre veniva qui. Non per suonare. Per bussare.
La nebbia davanti a loro si apre, piano. Dietro non ci sono i prati. Ci sono spine.
-> nido

=== nido
Vhorr cade in ginocchio. Le spine si staccano una alla volta. Sotto c'è una luce sola, piccola, che trema.
Vhorr: Eravamo in tanti, dentro queste spine. Quanti siamo, adesso?
Maerin: Uno.
Vhorr: Allora non si dice «siamo».
Maerin: Vieni con noi. Ai prati ce ne sono altri.
Vhorr: Con te? Tu hai suonato tutte le sere.
Maerin: Tremiladuecentottantasette.
Vhorr: Le hai contate?
Maerin: Sì.
Vhorr: Anche noi. Ci viene lo stesso numero.
La luce si alza, a fatica. Va a posarsi sulla campana vecchia, dentro una delle tacche, e rimane lì.
-> (skarth_con_noi) nido_skarth
-> prati

=== nido_skarth
Skarth si ferma accanto alla campana più a lungo degli altri.
Maerin: Lo conoscevi?
Skarth: Era quello che diceva sempre: domani basta. Lo diceva ogni sera.
Maerin: E tu che cosa gli rispondevi?
Skarth: Domani.
-> prati

=== prati
sfondo: monte
Poi la nebbia finisce tutta insieme, come quando si apre una finestra. E ci sono i prati.
L'erba arriva alla vita. Sopra l'erba ci sono migliaia di luci. Non fanno nebbia: sono sciolte, ognuna per conto suo, e si rincorrono.
Sirrel: In valle le ho sempre viste tutte strette insieme.
Haldrek: Si stringono quando hanno paura. Lo fanno anche i soldati.
Una luce arriva dritta su Maerin, le gira tre volte attorno alla testa e scappa via.
Maerin: Che cosa voleva?
Sirrel: Non sono sicura. Ma credo che adesso tocchi a te rincorrere.
Maerin resta ferma in mezzo all'erba, con le mani dietro la schiena, come chi ha paura di rompere qualcosa.
-> anuun

=== anuun
Dall'erba si alza una figura alta e lenta, fatta di luci e di fili. In testa ha un cappello di paglia a punta, da donna.
Anuun: Togliti le scarpe, che bagni tutto.
Maerin smette di respirare.
Haldrek: Che cosa c'è? Maerin?
Maerin: Lo diceva mia madre. Quando rientravo dall'orto. Con questa voce.
Anuun: La voce è sua. Noi non ne avevamo una. Elowis ce l'ha prestata, e poi non è più venuta a riprenderla.
Maerin: Vi ha insegnato lei a parlare?
Anuun: Tre inverni. Lei cominciava una frase, noi la finivamo male, e lei rideva piano.
Maerin: Sono sua figlia.
Anuun: Lo sappiamo. Hai le sue spalle. Hai mangiato?
-> anuun_miele

=== anuun_miele
Le luci portano un vaso di terracotta, con il bordo scheggiato. È pieno di miele. Lo posano nell'erba, davanti a Maerin.
Ulmgar guarda il vaso, e poi si guarda le scarpe.
Maerin: Io ho suonato per nove anni. Ogni sera. Lo sapete, che cosa vuol dire?
Anuun: Mangia.
Maerin: Vi ho uccisi. Non mi potete dare da mangiare.
Anuun: Interrompere è da maleducati, quindi ti lasciamo finire. Hai finito?
Maerin: No. Non so come si finisce, una cosa così.
Anuun: Nemmeno noi. Prova a cominciare da quello che fai domani.
* «Domani non suono. E dopodomani nemmeno.» -> domani_mai
* «Domani scendo, e vi riporto quelli che tengono nel vetro.» -> domani_vetro
* «Non lo so. Non mi fido più di quello che so.» -> domani_dubbio

=== domani_mai
~ promessa_mai = si
~ ascolto + 1
Anuun: E se un giorno hai paura?
Maerin: Allora busso.
Anuun: Brava. Quello che apre c'è sempre. Adesso togliti queste scarpe.
Maerin se le toglie. L'erba è fredda, e piena di gente.
-> prati_sera

=== domani_vetro
~ promessa_vetro = si
Anuun: Sono tanti.
Maerin: Li ho visti. Uno scaffale dopo l'altro.
Anuun: Ce li sentiamo addosso anche da qui, la notte. Come quando hai lasciato una pentola sul fuoco e sei uscita di casa.
Maerin prende un dito di miele. Poi un altro. Si accorge che ha fame da ieri.
-> prati_sera

=== domani_dubbio
~ promessa_dubbio = si
~ pieta + 1
Anuun: Bene. Quelli che sapevano tutto sono venuti con le campane.
Maerin: Non è una risposta, la mia.
Anuun: No. È un posto dove metterne una, quando arriva. Tienilo libero.
Maerin prende il vaso con tutte e due le mani, e resta così.
-> prati_sera

=== prati_sera
Tramonto. Da quassù si vede tutta la valle. Una alla volta si accendono le finestre, e poi i lampioni, più bianchi.
Maerin: Mia madre ha nascosto una cosa, prima che la prendessero. Un batacchio lungo un braccio. Voi sapete dov'è?
Anuun: Ci ha fatto promettere di non dirlo a chi suona.
Maerin: Io non suono più.
Anuun: Da quando?
Maerin: Da ieri.
Anuun: È poco. Ma domani è già il doppio.
Dal ruscello arriva un rumore sottile, come un bicchiere quando ci si passa sopra un dito. Le luci del prato si spengono tutte insieme.
Sirrel: Si sono nascoste. Laggiù c'è gente, e ha delle reti.
-> raccoglitori

=== raccoglitori
sfondo: monte
Pellwick raccoglie i fogli dall'erba, uno alla volta. Accanto a lui le reti di vetro sono vuote.
Pellwick: Mi servono quattrocento luci entro il mese. Fanno dieci lampioni. È tutto scritto qui.
Haldrek: Oltre i sassi bianchi non si può venire.
Pellwick: Ho un permesso.
Maerin: Le ha mai guardate? Quando non sono in una rete.
L'ispettore alza gli occhi dal registro. È la prima volta che glielo vedono fare. Una luce gli si posa sulla penna.
Pellwick: Questa non l'ho conteggiata.
Maerin: Allora non la conteggi.
Pellwick chiude il registro pianissimo, per non farla volare via. Poi scende per il sentiero, con le scarpe in mano.
-> citta_suilen

=== citta_suilen
sfondo: bruma
Notte. Anuun cammina davanti, con il cappello di paglia. Si ferma dove l'erba è più bassa, in mezzo a un cerchio di sassi bianchi.
Anuun: Questo prato si chiama Suilen.
Maerin: L'ho letto su un muro, sotto casa mia. Mia madre l'aveva scritto con il gesso.
Anuun: Le piaceva il nome. Diceva: sembra qualcuno che chiede silenzio senza alzare la voce.
Al centro del cerchio l'erba fa una gobba lunga, stretta. In fondo c'è piantato un palo storto, coperto di muschio, con un nido di luci in cima.
Maerin: È lei?
Anuun: L'avevano lasciata nel fosso, dietro la torre. Siamo scesi in tanti, a prenderla. Pesava pochissimo.
Maerin: Quella notte suonavano?
Anuun: Tutte e otto. Siamo scesi lo stesso.
Maerin si siede accanto ai sassi. Nessuno le dice di alzarsi.
-> suilen_ulmgar

=== suilen_ulmgar
Dopo molto tempo arriva Ulmgar. Si ferma prima dei sassi.
Ulmgar: Ho portato il suo scialle alla cappella, e non mi sono mai chiesto dove avessero portato lei.
Maerin: Non te lo sei chiesto, o non l'hai detto?
Ulmgar: Non l'ho detto. Hai ragione. Me lo sono chiesto tutte le notti.
Maerin guarda i sassi, e lo spazio che c'è attorno.
Maerin: Siediti lì. Fuori dal cerchio.
Ulmgar si siede fuori dal cerchio. È la prima volta, da ieri, che lei gli parla.
-> batacchio

=== batacchio
Per alzarsi, più tardi, Maerin si appoggia al palo. Sotto il muschio è freddo. È ferro.
Maerin: Anuun. Questo palo chi l'ha messo?
Anuun: Lei, l'ultima volta che è venuta. Ci ha detto: usatelo per quello che volete, basta che non torni a fare il suo mestiere.
Maerin: È il batacchio.
Anuun: È un bel palo. Tiene il nido fuori dal vento.
Haldrek: Nove anni di buche in tutta la valle. Bastava venire a dormire nel prato.
Sirrel: Qualcuno ci ha pensato. Torce, sul sentiero. E quella davanti cammina come Ghesk.
-> suilen

=== suilen
sfondo: monte
Alba. Ghesk posa lo scudo. Guarda il cerchio di sassi, e si toglie l'elmo.
Ghesk: È qui?
Maerin: Sì.
Ghesk: Quella notte, sulle scale, mi ha chiesto una cosa sola. Se qualcuno ti aveva dato la cena.
Maerin: E lei che cosa le ha risposto?
Ghesk: Che ci avrei pensato io. Poi non ci ho pensato.
Il sole arriva sul prato. Ghesk vede il palo. Ha scavato per nove anni: il ferro lo riconosce anche sotto il muschio.
Ghesk: Alla torre aspettano un rapporto. Ho la matita, ho il foglio. Dimmi tu che cosa ci scrivo.
* «Scriva che lo abbiamo spezzato.» -> batacchio_rotto
* «Scriva che ha trovato soltanto un nido.» -> batacchio_nido
* «Scriva che ce l'ho io. Se lo vuole, venga lui.» -> batacchio_mio

=== batacchio_rotto
~ batacchio_rotto = si
Ghesk rovescia il suo elmo, e lo porge ad Anuun. Le luci traslocano nell'elmo, una fila ordinata, senza fretta.
Haldrek e Sirrel stendono il ferro tra due sassi. Maerin ci lascia cadere sopra il terzo, il più grosso. All'ottavo colpo si crepa.
Haldrek: Ancora uno.
Maerin: Sì. Questo lo faccio volentieri.
Al nono si spezza. Non fa un gran rumore. In valle non si è sentito niente.
Ghesk: «Spezzato». Con due zeta?
Maerin: Con due zeta.
-> valle_accesa

=== batacchio_nido
~ batacchio_nido = si
~ ghesk_tace = si
Ghesk: Un nido. Nove anni, e nel rapporto ci metto un nido.
Maerin: È la verità.
Ghesk: Sì. È questo che mi preoccupa: non me ne hanno mai chiesta una.
Scrive in fretta, piega il foglio e lo mette in tasca. Poi raccoglie una zolla che i suoi hanno calpestato, e la rimette a posto.
Ghesk: Le buche le so anche chiudere. Non me l'hanno mai fatto fare.
-> valle_accesa

=== batacchio_mio
~ batacchio_mio = si
Ghesk: Se scrivo così, viene davvero.
Maerin: Lo so. Così va a cercare me, e non un prato.
Anuun tiene il nido tra le mani, mentre Haldrek toglie il ferro dalla terra. È lungo un braccio, e pesa come un bambino che dorme.
Haldrek: Te lo porto io, per il primo pezzo.
Maerin: No. Dimmi solo se cammino storta.
Haldrek: Un po'. Come lei nei racconti di Ulmgar.
-> valle_accesa

=== valle_accesa
Dal bordo del prato la valle sembra vicina. In mezzo, i camini delle vetrerie fumano ancora.
-> (vasi_aperti) valle_cantina
Maerin: Ci sono passata. Ho appoggiato la mano su un vaso, e poi l'ho tolta.
Anuun: Allora sai la strada.
-> valle_scarpe

=== valle_cantina
Maerin: Gli scaffali li abbiamo aperti. Ma il vetraio parlava di una cantina piena.
Anuun: È da lì che li sentiamo. Vanno sempre a mezza voce, sottoterra.
-> valle_scarpe

=== valle_scarpe
Haldrek: Se scendiamo adesso, in valle ci vedranno arrivare insieme alla Bruma.
Maerin: Sì. Perché è così che arriviamo.
Haldrek: Volevo solo sentirtelo dire.
Maerin si rimette le scarpe. Anuun si toglie il cappello di paglia, e glielo sistema in testa. Le sta un po' largo.
Anuun: Copriti, che laggiù c'è vento. E torna per cena.
Maerin non riesce a rispondere. Allora bussa, con le nocche, sul primo sasso bianco. Tre volte.
Dietro di lei tutto il prato si accende.
-> discesa

=== discesa
sfondo: monte
# Capitolo 6: L'altra riva
~ tocchi = 0
~ vicini_feriti = 0
Mattina. Scendono per la strada larga, in pieno sole, con la nebbia dietro. Non l'ha mai fatto nessuno.
Haldrek: Di solito i miei piani hanno più di una parola.
Maerin: E questo quante ne ha?
Haldrek: Una. «Scendiamo.»
Al primo incrocio c'è un uomo con un carretto di rape. Guarda Maerin. Guarda il cappello di paglia. Poi guarda quello che c'è dietro il cappello.
Maerin: Buongiorno.
L'uomo posa le stanghe, pianissimo, e scappa. Le rape restano lì.
-> (ommu_con_noi) discesa_rape
-> discesa_fumo

=== discesa_rape
Ommu: Ci ha lasciato un regalo.
Maerin: Non è un regalo, Ommu. Ha avuto paura.
Ommu: Allora glielo riportiamo. Avrà paura, ma con le rape.
La nebbia spinge il carretto fino alla prima casa e lo parcheggia con cura. Tutte le imposte si chiudono insieme.
Ommu: Prego.
-> discesa_fumo

=== discesa_fumo
Dopo l'ultima curva si vede Brannoth. Nei campi ci sono i covoni in fila, il pane di tutto l'inverno. Dal primo sale un filo di fumo.
Sirrel: Bruciano una fila alla volta. Come ai pascoli.
Maerin: Ma quello è grano. A chi serve bruciare il pane?
Ulmgar: A chi vuole che domani qualcuno dica: è scesa la Bruma, e guardate che cosa ha fatto.
-> (drusk_con_noi) discesa_drusk
-> covoni

=== discesa_drusk
Drusk non dice niente. Ha già la scure in mano, e sta già correndo.
-> covoni

=== covoni
sfondo: villaggio
Quando il fumo si alza, metà del campo è nera. L'altra metà è ancora in piedi. La nebbia ci si è sdraiata sopra, bagnata, e non si muove.
Sulla strada c'è gente. Hanno visto il fumo da lontano e sono tornati di corsa. Davanti a tutti ci sono una bambina e una capra.
Nyssel: Quella è la Bruma. È sdraiata sul nostro grano.
Maerin: Il fuoco l'ha spento lei. L'hanno appiccato i soldati.
Nyssel: Io vedo il fumo, vedo la Bruma e vedo te. I soldati dove sono?
Haldrek: Sono scappati.
Nyssel: Ah.
Morwick: Anche i miei pascoli li hanno bruciati così, una riga dopo l'altra. La nebbia non va dritta. Io alla ragazza ci credo.
«Tu parli con le pecore», gli dice qualcuno. La capra di Nyssel, intanto, lecca la nebbia. Starnutisce, e ricomincia.
Un uomo indica Maerin. «E da quando la Bruma ti ubbidisce, campanara?»
* «Non mi ubbidisce. Sono io che sto con lei.» -> covoni_dice
* «Prendete i secchi. Dopo mi chiamate come volete.» -> covoni_secchi

=== covoni_dice
~ detto_a_brannoth = si
~ ascolto + 1
Maerin: La valle era sua. Le campane non la mandano via: la uccidono. Io l'ho fatto per nove anni, e adesso ho smesso.
Nessuno risponde. Una donna prende il figlio per la manica e lo tira un passo indietro.
Poi un ragazzo dice una parola, sottovoce, come per provarla. «Traditrice.» Quello accanto la prova anche lui. Gli viene meglio.
Haldrek: Andiamo, Maerin.
Maerin: Aspetta. Voglio sentire se la dicono tutti.
La dicono quasi tutti.
-> covoni_drusk

=== covoni_secchi
~ grano_salvo = si
~ pieta + 1
Fanno una catena dal pozzo ai covoni. Per due ore si sentono soltanto i secchi.
Un uomo le passa il suo. «Grazie», dice. Poi alza gli occhi, vede chi è, e il secchio successivo lo passa a un altro.
Alla fine il grano salvo è più di metà. Quando Maerin si asciuga la faccia, attorno a lei non c'è più nessuno.
Sul bordo del pozzo qualcuno ha scritto «traditrice», con il carbone.
Haldrek: La cancello?
Maerin: Lascia. Alla prima pioggia va via. Se ci tengono, la riscriveranno.
-> covoni_drusk

=== covoni_drusk
-> (drusk_con_noi) covoni_fratelli
-> verso_vetro

=== covoni_fratelli
Nyssel: Drusk. Tu da che parte stai?
Drusk: Da quella del grano.
Nyssel: Non è una parte.
Drusk: Lo so. Infatti ci sto stretto.
Maerin: Puoi restare qui con lei, se vuoi.
Drusk: Vengo ancora un pezzo. Ti ho fatto una domanda, tempo fa. Voglio esserci, quando rispondi.
-> verso_vetro

=== verso_vetro
sfondo: torre
Notte. La porta delle vetrerie è socchiusa. Sulla soglia c'è Orlisk, in camicia da notte, con una lanterna a olio.
Orlisk: L'altra volta avete sfondato. Stavolta ho aperto io. Le porte costano.
Maerin: Dov'è la cantina?
Orlisk: In fondo alla scala. Attenti al terzo gradino, e attenti ai soldati. Stanotte caricano tutto e lo portano alla torre.
Maerin: Perché ce lo dice?
Orlisk: Da quando siete venuti li sento battere sul vetro. Prima dicevo che era il vetro che si raffredda. Adesso non mi riesce più.
Scendono. Prima arriva il caldo, poi un mormorio basso, come in una stanza dove qualcuno ha appena ordinato silenzio.
Sirrel: Quanti sono?
Maerin non conta. Da lì non si vede nemmeno il fondo.
-> cantina

=== cantina
sfondo: sala
Gli scaffali sono vuoti. Restano le scale piene di vetro rotto e un armadio chiuso, in fondo, con un'etichetta.
Maerin: E quello?
Orlisk: Quello non è mio. Ogni primo del mese viene uno dalla torre, e ne porta via trenta.
Maerin legge l'etichetta. «Uso interno. Consigliere anziano. Una al giorno.»
Haldrek: Il vecchio del consiglio. Quando ero di guardia, ogni mattina gli portavano un bicchiere. Io pensavo che fosse vuoto.
Maerin: Da quanto tempo va avanti?
Orlisk sfoglia il registro all'indietro. Ci mette molto. Arriva alla prima pagina, e non è l'inizio.
Orlisk: Questa è la scrittura di mio nonno. Dice: «Trenta, come al solito».
Maerin apre l'armadio. Dentro sono così stretti che nessuno può battere sul vetro.
-> cantina_forno

=== cantina_forno
Quando esce l'ultima luce, nei forni si sente il freddo che entra.
Orlisk: Le boccette già pronte arrivano fino a gennaio. E dopo? Per la tosse, ai bambini, che cosa do?
Ulmgar: Per cuocerle ci vuole quel calore. Non ci vuole il vetro.
Maerin: Qualcuno gliel'ha mai chiesto?
Orlisk: Chiesto a chi?
Attorno al camino le luci si sono fermate. Aspettano di sapere se possono andare.
* «Chiediamolo a loro.» -> medicine_chiedi
* «Stanotte no. Hanno appena finito di uscire.» -> medicine_aspetta

=== medicine_chiedi
~ medicine_chieste = si
~ ascolto + 1
Maerin bussa tre volte sul forno spento, e spiega. I bambini, la tosse, gennaio. A metà si sente stupida, ma arriva in fondo.
Le luci parlottano. Poi se ne vanno su per il camino, a centinaia. Ne restano undici. Entrano nel forno da sole.
Orlisk: Undici. Me ne servivano duecento.
Ulmgar: E con undici, quanto ne viene?
Orlisk: Una pentola. Per i più piccoli.
Ulmgar: Allora cominciamo dai più piccoli.
Orlisk accosta lo sportello, per abitudine. Poi lo riapre, e ci mette un sasso perché non si chiuda.
-> citta_vetro

=== medicine_aspetta
~ medicine_aspettano = si
~ pieta + 1
Maerin: Andate. Questa notte non vi chiede niente nessuno.
Le luci salgono per il camino. Ci mettono tanto, perché ognuna aspetta quella dietro.
Orlisk: E a gennaio?
Maerin: A gennaio vengo a dirlo io, alle madri. Me l'aveva proposto lei.
Orlisk: Lo dicevo per dire.
Maerin: Io no.
-> citta_vetro

=== citta_vetro
sfondo: bruma
Manca poco all'alba. Dal camino escono le ultime luci, e quasi tutte vanno verso i monti.
Sirrel: Quasi tutte. Guarda laggiù.
Maerin: Dove vanno, quelle?
Sirrel: Verso il fiume. Volano basse, e si stanno stringendo.
Haldrek: Si stringono quando hanno paura.
-> (skarth_con_noi) vetro_skarth
Sirrel: Queste no. Queste hanno le spine.
-> vetro_segheria

=== vetro_skarth
Skarth: No. Quella è un'altra cosa. È quando la paura è finita, e al suo posto non c'è niente.
Maerin: Che cosa vogliono fare?
Skarth: Quello che volevamo noi.
-> vetro_segheria

=== vetro_segheria
Maerin: Che cosa c'è, laggiù?
Ulmgar: La segheria. È da lì che arrivava la legna per i forni.
Maerin: Bodrik.
Li hanno liberati loro, tre ore fa. Nessuno lo dice, ma corrono tutti.
-> seghe

=== seghe
sfondo: bosco
Di Hessur resta una luce sola, per terra, in mezzo alla segatura. Bodrik le sta sopra con la scure alzata.
Maerin: Non farlo.
Bodrik: Ha provato ad ammazzarci.
Maerin: Sì.
Bodrik: E l'hai fatto uscire tu.
Maerin: Sì.
Bodrik: E poi ci hai difesi tu.
Maerin: Sì.
Bodrik: Mi sta venendo mal di testa.
Durrag: Capo, lei è quella degli stivali.
Bodrik: Lo so chi è!
Però la scure la abbassa. La luce si trascina fino al fiume, e nessuno le va dietro.
-> (bosco_tagliato) seghe_faggio
-> seghe_pali

=== seghe_faggio
Dietro la baracca ci sono trecento pali nuovi, impilati. Sirrel ne tocca uno, e poi non toglie più la mano.
Sirrel: Questo è il mio.
Bodrik: Vanno alla torre. Un lampione ogni dieci passi, fino ai monti. Mi dispiace, ragazza.
Sirrel: Ne avevo tagliato un pezzo anch'io. Non so a chi chiedere scusa. È un palo.
-> seghe_scelta

=== seghe_pali
Dietro la baracca ci sono trecento pali nuovi, impilati. In fondo al bosco, dove prima era tutto verde, adesso si vede il cielo.
Sirrel: Avevi detto che le seghe stavano ferme.
Bodrik: Sono arrivati i soldati a contarci le ore. Un lampione ogni dieci passi, fino ai monti. Io ho sedici famiglie, ragazza.
Sirrel: Lo so. Io avevo un bosco.
-> seghe_scelta

=== seghe_scelta
La ruota gira ancora. La sega va su e giù, da sola, e taglia l'aria.
Maerin: Ferma le seghe, Bodrik.
Bodrik: E da domani i miei che cosa mangiano?
Maerin: Non lo so.
Bodrik: Almeno non mi racconti storie. Quello prima di te aveva sempre una risposta.
* «Allora le fermo io.» -> seghe_ferma
* «Decidete voi. Per gli altri ho già deciso abbastanza.» -> seghe_voto

=== seghe_ferma
~ seghe_rotte = si
Maerin sale sulla chiusa e gira la manovella fino in fondo. L'acqua cambia strada, la ruota rallenta, e si ferma. Poi butta la manovella nel fiume.
Bodrik: Quella l'aveva fatta mio padre.
Maerin: Non lo sapevo.
Bodrik: No. Non l'hai chiesto.
-> seghe_partenza

=== seghe_voto
~ seghe_votate = si
~ pieta + 1
Bodrik chiama tutti fuori dalla baracca. Chi vuole continuare di qua, chi vuole smettere di là. Sono in sedici, più lui.
Durrag è il primo ad andare di là, con gli stivali di Haldrek. Altri sette lo seguono. Otto restano di qua, e guardano per terra.
Durrag: Capo, tocca a te.
Bodrik: Lo so che tocca a me.
Guarda gli alberi che restano. Poi attraversa il cortile, piano, come chi va a pagare un conto. La ruota si ferma.
-> seghe_partenza

=== seghe_partenza
Bodrik: Domani carico i miei e partiamo. Ho un cognato oltre i monti. Non mi sopporta, ma ha un fienile.
Maerin: Non vi manda via nessuno.
Bodrik: Lo so. Ma qui, stanotte, chi dormirebbe?
Maerin non trova niente da dire. Bodrik le mette in mano un pezzo di pane, come si fa con chi parte.
Bodrik: Senti. Ad Aldervane il Reggente ha ridato la campana. La vostra, quella con l'otto.
Maerin: E chi la suona?
Bodrik: Un ragazzo. Ieri sera si sentiva fin qui. Arrivava sempre un pelo in ritardo.
Maerin si siede su un tronco.
Haldrek: Jorrin.
Maerin: Gliel'ho detto io. «Se non torno, stasera suoni tu.»
-> verso_riva

=== verso_riva
sfondo: villaggio
Camminano tutto il giorno, e l'ultima ora la corrono. La nebbia corre con loro. Il sole è già basso, quando vedono il ponte di Aldervane.
In mezzo al ponte c'è una lancia piantata tra due assi. Accanto alla lancia c'è Ardreth.
Ardreth: Ti avevo detto che te l'avrei chiesto con garbo.
Maerin: Ardreth, al campanile c'è Jorrin. Se suona, loro muoiono. Sono qui dietro.
Ardreth: So benissimo dove sono. È per questo che io sto qui davanti.
-> (legame_ardreth_maerin >= 2) riva_sedersi
-> riva_elmo

=== riva_sedersi
Maerin: L'altra volta ci siamo sedute.
Ardreth: L'altra volta c'era tempo.
Tutte e due guardano il sole. Non ce n'è.
-> riva_elmo

=== riva_elmo
Ardreth: Torna indietro, Maerin. Per favore.
Maerin: Non posso.
Ardreth si mette l'elmo. Lo allaccia con molta cura, come chi spera di metterci di più.
-> riva

=== riva
sfondo: villaggio
Ardreth è seduta contro il parapetto. L'elmo è rotolato nel fiume, e lei lo guarda andare via.
Ardreth: Vai tu. Tu sei di casa. Loro li lasci qui.
Maerin: E se Jorrin suona?
Ardreth: Fin qui non arriva. Ieri sera la nebbia si è spenta dall'orto fino al mulino. Oltre il mulino, niente. L'ho misurato a passi.
Maerin guarda il mulino, e poi il ponte. Poi guarda lei.
Maerin: Per questo ci hai fermati qui.
Ardreth: Non l'ho fatto per loro.
Maerin: E per chi?
Ardreth: Per il ragazzo. Ha diciassette anni. Una cosa così, poi, chi gliela toglie di dosso?
Dalle mura si sente cigolare una corda. La nebbia, dietro Maerin, si è fermata sulla prima asse.
* «Aspettatemi qui. Torno prima di buio.» -> riva_aspetta
* «Entriamo insieme. È casa loro.» -> riva_insieme

=== riva_aspetta
~ bruma_al_ponte = si
La nebbia si siede. Ci mette un po', perché è tanta.
Ardreth: Li guardo io.
Maerin: Tu?
Ardreth: Ho detto che li guardo. Non che mi piace.
-> piazza

=== riva_insieme
~ bruma_in_citta = si
~ ascolto + 1
Ardreth: Se suona mentre sono là dentro, lo sai che cosa succede.
Maerin: Lo sanno anche loro. Gliel'ho chiesto.
Ardreth: E che cosa hanno risposto?
La nebbia sale sul ponte, asse dopo asse. Passa accanto ad Ardreth senza toccarla. Lei tiene gli occhi chiusi finché non è passata tutta.
-> piazza

=== piazza
sfondo: torre
Maerin fa le scale di corsa. In cima la sua campana è tornata al suo posto, con l'otto rivolto alla valle. Jorrin ha le mani sulla corda.
-> (tocchi) campanile_suonata
Jorrin: Maerin! Stavo per cominciare. Ieri l'ho suonata tutta da solo, lo sai? Arrivo solo un po' in ritardo.
Maerin: Lascia la corda, Jorrin.
-> campanile_domanda

=== campanile_suonata
Jorrin: Maerin! Hai sentito? Ero io! Anche ieri, tutta da solo! Arrivo solo un po' in ritardo.
Maerin: Ho sentito. Lascia la corda, Jorrin.
-> campanile_domanda

=== campanile_domanda
Jorrin la lascia. Il sorriso gli resta su ancora un momento, da solo.
Jorrin: Che faccia hai. Ho sbagliato qualcosa?
Dalla finestra si vede l'orto di Nonna Yrsel. Ieri c'era la nebbia. Adesso, sull'insalata, c'è una polvere grigia, fine.
Jorrin: Quando suono, quelli se ne vanno. Vero?
Ulmgar è arrivato in cima alle scale. Ha sentito la domanda. Guarda Maerin, e non dice niente.
* «No, Jorrin. Non se ne vanno.» -> jorrin_vero
* «Sì. Se ne vanno. Però adesso basta.» -> jorrin_bugia

=== jorrin_vero
~ jorrin_sa = si
~ ascolto + 1
Jorrin: E allora dove vanno?
Maerin: Da nessuna parte.
Jorrin guarda la corda. Poi guarda l'orto. Ci mette poco: è sempre stato sveglio.
Jorrin: Ieri era la prima volta che facevo una cosa giusta.
Maerin: Anch'io lo pensavo. Per nove anni.
Jorrin: E come fai, adesso?
Maerin: Non lo so ancora. Domani ti dico com'è andata oggi.
Si siedono sotto la campana, spalla contro spalla. Ulmgar si toglie la giacca, la mette addosso a tutti e due e scende senza fare rumore.
-> campanile_otto

=== jorrin_bugia
~ jorrin_crede = si
~ pieta + 1
Jorrin: Meno male. Per un momento, dalla faccia, avevo pensato chissà che cosa.
Maerin: Sono solo stanca. Vai a mangiare.
Jorrin scende le scale fischiando. Ulmgar si scosta per farlo passare, e aspetta che non si senta più.
Ulmgar: È così che si comincia.
Maerin: Lo so.
Ulmgar: Io lo chiamavo «domani».
Maerin: Ho detto che lo so.
-> campanile_otto

=== campanile_otto
Maerin sgancia il batacchio. È di bronzo, piccolo, consumato da una parte. Se lo mette nella tasca.
Poi bussa sulla campana, con le nocche. Tre volte.
Dalla valle non risponde nessuno. Dalla piazza, sotto, salgono delle voci.
-> (bruma_in_citta) piazza_nebbia
Oltre il ponte la nebbia si alza in piedi, tutta insieme. Accanto c'è una figura con una lancia, che non si sposta.
-> piazza_gente

=== piazza_nebbia
La nebbia è vicino alla fontana, stretta in un angolo, come un ospite arrivato troppo presto.
-> (tocchi) piazza_polvere
Un gatto ci si è già seduto dentro.
-> piazza_gente

=== piazza_polvere
È più piccola di quando è entrata. Attorno, sulle pietre, c'è polvere grigia. Nessuno ci cammina sopra. Nemmeno Angrith.
-> piazza_gente

=== piazza_gente
sfondo: villaggio
In piazza ci sono tutti. Nessuno ha più niente in mano, e nessuno si avvicina.
-> (vicini_feriti) piazza_feriti
Nonna Yrsel: Potevi farci male, e ci sei passata in mezzo. L'ho visto dalla finestra.
Maerin: Allora lo sa che non sono venuta per…
Nonna Yrsel: So quello che ho visto. Vale per oggi.
-> piazza_messo

=== piazza_feriti
Sui gradini della fontana Ulmgar sta già fasciando un braccio. Il padrone del braccio guarda dall'altra parte.
Nonna Yrsel: Ti portavano le uova, quelli. Ogni domenica.
Maerin: Lo so.
Nonna Yrsel: Volevo essere sicura che te lo ricordassi.
-> piazza_messo

=== piazza_messo
Da dietro la fontana esce il messo. Ha una lettera, e si vede che avrebbe preferito mandarla per posta.
Messo: Un avviso del Reggente alla popolazione. Lo leggo e me ne vado.
-> (batacchio_rotto) messo_rotto
-> (batacchio_mio) messo_mio
Messo: «Il batacchio della nona non si è trovato. Ne stiamo colando uno nuovo, con il ferro dei cancelli.»
-> messo_giorni

=== messo_rotto
Messo: «Il batacchio della nona è stato spezzato. Ne stiamo colando uno nuovo, con il ferro dei cancelli.»
-> messo_giorni

=== messo_mio
Messo: «Il batacchio della nona la campanara può tenerselo, se le è caro. Ne stiamo colando uno nuovo, con il ferro dei cancelli.»
-> messo_giorni

=== messo_giorni
Messo: «Fra nove giorni la nona suonerà. Fino ad allora, nella valle non c'è più nessuna campana. Chi ha paura, parta. I carri li offre il Reggente.»
Haldrek: È la prima cosa gentile che gli sento dire.
Messo: Sul retro c'è il prezzo.
Nessuno ride. Una donna, in mezzo alla piazza, si è messa a contare i figli.
-> piazza_yrsel

=== piazza_yrsel
La piazza si svuota. Maerin è davanti a casa sua, e non sa se bussare.
Nonna Yrsel: Stanotte lì dentro dormono in ventidue.
Maerin: Non sono venuta a chiedere un letto.
Nonna Yrsel: Bene. Perché non c'è.
Entra e chiude la porta. Si sente il chiavistello. Poi si apre la finestra, e sul davanzale compare un piatto di zuppa. La finestra si richiude.
Maerin mangia in piedi, in strada. È bollente, e manca il sale. Manca sempre.
-> (luce_lasciata) pikkin_mezzo
-> pikkin_registro

=== pikkin_mezzo
Pikkin: Questa volta ti sei messa in mezzo.
Maerin: Sì.
Pikkin: L'altra volta no.
Maerin: No.
Pikkin ci pensa. Poi si siede, ma non troppo vicino.
-> pikkin_registro

=== pikkin_registro
Pikkin ha un quaderno nuovo e una matita legata con lo spago.
Pikkin: Il registro adesso lo faccio io. Di qua quelli che ci sono, di là quelli che mancano.
Maerin: E io dove sono?
Pikkin guarda la porta chiusa, il piatto, il cappello di paglia. Poi scrive, con la lingua fuori per la fatica.
Pikkin: Ti ho messa tra quelli che mancano. Così qualcuno ti viene a cercare.
-> notte_ponte

=== notte_ponte
sfondo: bruma
Notte. Escono dalla porta grande. Nessuno li manda via, e nessuno li ferma. Sul ponte Ardreth non si è mossa.
Ardreth: Hai mangiato?
Maerin: Sì.
Ardreth: Allora una cosa, almeno, è andata bene.
Maerin: Vieni con noi?
Ardreth: No. Io sto da questa parte. Però stanotte il ponte lo guardo tutto, da una riva all'altra.
Sulla strada passa un carro, senza lanterna. È un carretto di rape. Al posto delle rape ci sono un materasso, un gatto e due bambini.
L'uomo che lo tira non scappa più. Saluta Maerin con la testa, per educazione, e va avanti.
-> (drusk_con_noi) notte_drusk
-> notte_fine

=== notte_drusk
Drusk: Dove vanno?
Maerin: Non lo so.
Drusk: Ecco. Era questa, la domanda.
-> notte_fine

=== notte_fine
Dietro il primo carro ne arriva un altro. Poi un altro ancora. Maerin si toglie il cappello, e comincia a contarli.
-> conta

=== conta
sfondo: villaggio
# Capitolo 7: Nove giorni
~ carri_salvi = 0
~ carri_persi = 0
Mattina del secondo giorno. Maerin è seduta sul muretto del mulino da ieri notte. Sulla strada passano i carri, uno dietro l'altro.
Haldrek: Dormi un po'. Partono anche se non li conti.
Maerin: Quarantadue.
Haldrek: Quello è il lattaio. Fa il giro di sempre.
Maerin: Quarantuno.
Sirrel arriva di corsa dalla parte del fiume, con le scarpe bagnate.
Sirrel: I carri sono fermi al guado. I soldati si sono portati via i chiodi del ponte. Le assi ci sono ancora, ma ballano.
Maerin: I chiodi?
Sirrel: Gli serve il ferro, per il batacchio. Prendono i cancelli, le ringhiere, tutto. Ma non è questo che ferma la gente.
Maerin: E che cosa la ferma?
Sirrel: Sull'altra riva ci sono delle luci. Con le spine.
-> (skarth_con_noi) conta_skarth
-> (ommu_con_noi) conta_ommu
-> conta_via

=== conta_skarth
Skarth: Sulla strada la gente è lontana da casa. È lì che ha più paura.
Maerin: Come fai a saperlo?
Skarth: Siamo stati sulla strada per trecento anni.
-> conta_via

=== conta_ommu
Ommu: Sono quelli della cantina. Gli abbiamo detto: i prati sono di là. Hanno risposto: dopo.
Maerin: Dopo che cosa?
Ommu: Non l'hanno detto. Ma guardavano la strada.
-> conta_via

=== conta_via
Maerin scende dal muretto. Le gambe le si sono addormentate, e deve aspettare che tornino.
Haldrek: Li hai liberati tu, e adesso li devi fermare tu. È la seconda volta in tre giorni.
Maerin: Le conto anch'io.
-> carri

=== carri
sfondo: bosco
-> (carri_persi) carri_acqua
I carri sono tutti di là. Una donna li ha fatti fermare in fila, e adesso passa a contare i bambini, toccandogli la testa.
-> carri_hanneth

=== carri_acqua
Nel fiume c'è un carro rovesciato. La gente è saltata giù in tempo. Un materasso se ne va da solo verso la pianura, senza fretta.
Tarrob: Le rape galleggiano. Quarant'anni che le pianto, e non lo sapevo.
Nessuno ride, ma due ragazzi entrano in acqua a riprenderle. Una donna, intanto, conta i bambini, toccandogli la testa.
-> carri_hanneth

=== carri_hanneth
Hanneth: Quattro. Sono sempre quattro, ma io ricomincio ogni volta che ci fermiamo.
Maerin: Io faccio lo stesso con i carri.
Hanneth: Quelli con le spine, su questa strada, non c'erano mai stati. Da dove arrivano?
* «Dalle vetrerie. Li ho fatti uscire io.» -> rovi_detto
* «Dai monti. Non li ferma più nessuno.» -> rovi_taciuto

=== rovi_detto
~ detto_dei_rovi = si
~ ascolto + 1
Hanneth: Tu? E perché?
Maerin: Li tenevano nei vasi, a bruciare. Ho aperto tutto. Non mi sono chiesta che cosa avrebbero fatto dopo.
Hanneth: E adesso te lo sei chiesto.
Maerin: Sì.
Hanneth sistema la coperta addosso al più piccolo. Ci mette molto, per una coperta.
Hanneth: Hai fatto bene a dirmelo. Però adesso cammini davanti tu.
-> carri_ricevuta

=== rovi_taciuto
~ taciuto_rovi = si
Hanneth: Allora è stata una fortuna, che ci fossi tu.
Maerin non risponde. Haldrek guarda lei, poi guarda la strada.
Hanneth le mette in mano una mela, l'ultima del cesto. Maerin la infila in tasca, accanto al batacchio. Pesa di più.
-> carri_ricevuta

=== carri_ricevuta
Tarrob: Mio fratello è stato più furbo. È salito sui carri del Reggente. Quelli sono coperti, con le panche. Mi ha lasciato la ricevuta.
Ulmgar prende il foglio, e lo gira.
Maerin: Il messo l'aveva detto, che dietro c'era il prezzo.
Ulmgar: «Il passeggero ripaga il viaggio con nove giorni di lavoro alla miniera di bronzo.»
Tarrob: No. Mio fratello va oltre i monti. Ha portato il cappello buono.
Haldrek: Quanti ne sono saliti, su quei carri?
Tarrob: Tutti quelli che un carro non ce l'avevano.
-> strada_cava

=== strada_cava
sfondo: monte
Terzo giorno. Al bivio della miniera c'è una donna seduta su un sasso, con un piccone sulle ginocchia.
Maerin: Thessik.
Thessik: Al paese sono arrivati con tre carri e molte buone maniere. Me ne hanno presi diciannove.
Maerin: Ti dovevo una risposta. Mi avevi chiesto dove andate, se la miniera torna alla Bruma.
Thessik: Ce l'hai?
Maerin: No.
Thessik: Allora tieni la lampada. Là sotto ci ho già lasciato un marito. I vivi me li riprendo.
~ thessik_con_noi = si
-> cava

=== cava
sfondo: monte
Escono uno alla volta, bianchi di polvere fino alle ciglia. Thessik tocca ognuno sulla spalla. Arriva a diciannove, e solo allora posa il piccone.
Dopo i suoi escono gli altri. Sono settanta, e nessuno ha più il cappello buono.
Dorrek: Complimenti. E stasera dove dormono? Qui, almeno, c'era la zuppa.
Maerin: Li chiudevate a chiave.
Dorrek: Anche. Le due cose insieme.
Uno dei settanta si gira a guardare la mensa. Poi si vergogna, e guarda per terra.
-> cava_fondo

=== cava_fondo
Thessik porta Maerin in fondo alla galleria vecchia. La roccia è calda. Le pareti sono piene di buchi rotondi, a migliaia, e sono vuoti.
Thessik: Mio marito diceva che erano bolle. Io sapevo che non erano bolle, e dicevo: sì, bolle.
Maerin: Ci passavano l'inverno.
Thessik: Tra un mese al paese gela l'acqua nei secchi. Al campo sotto il passo ho visto dei vecchi che di là non ci arrivano. Qui dentro non gela mai.
Dall'imboccatura è entrata un po' di nebbia. È rimasta sulla soglia, come si fa nelle case che si conoscevano bene.
* «È casa loro. La lasciamo a loro.» -> cava_loro
* «I buchi sono tanti. Chiediamo se ci stiamo tutti.» -> cava_tutti

=== cava_loro
~ cava_bruma = si
~ ascolto + 1
Thessik: E i vecchi?
Maerin: Li portiamo di là. A braccia, se serve.
Thessik: Cioè altrove.
Maerin: Sì.
La nebbia entra adagio. Nel primo buco si accende una luce. Poi in quello accanto. Thessik spegne la lampada, perché non serve più.
Thessik: È bello. Mi dà un fastidio che non ti so dire, ma è bello.
-> cava_via

=== cava_tutti
~ cava_insieme = si
~ pieta + 1
Glielo chiedono. Ci vuole quasi un'ora. Alla fine metà della nebbia esce, e si allontana su per la montagna.
Thessik: Che cosa vuol dire?
Maerin: Che accanto a un piccone, loro, non ci dormono.
L'altra metà resta. Un vecchio entra con la sua coperta, vede i buchi che si accendono, e si toglie il berretto.
«Buonasera», dice. Non sa bene a chi. Una luce si sposta per fargli posto.
Thessik: Metà.
Maerin: Metà.
-> cava_via

=== cava_via
Thessik si rimette il piccone in spalla. I suoi diciannove si avviano verso il paese. Lei no.
Maerin: Non vai con loro?
Thessik: La strada la sanno. Io vengo con te. Non perché sono d'accordo.
Maerin: E perché?
Thessik: Perché ti serve una che te lo dica.
-> verso_campo

=== verso_campo
sfondo: bosco
Notte. Sotto il passo, dove finisce la valle, c'è un prato pieno di fuochi. I carri sono più di cento. Sembra una festa, finché non ci si avvicina.
-> citta_carri

=== citta_carri
sfondo: monte
Alba del quinto giorno. Il campo si sveglia tutto insieme, senza che nessuno chiami. Fino a una settimana fa c'era una campana, per questo.
Nyssel sta attaccando la capra al carro. La capra non è d'accordo.
-> (drusk_con_noi) domanda_drusk
Nyssel: Mio fratello Drusk dice che la domanda devo farla a te, perché a lui rispondi male. Noi, adesso, dove andiamo?
-> domanda

=== domanda_drusk
Drusk ha avvolto la scure in uno straccio, come si fa quando si trasloca.
Drusk: Te l'ho chiesto ai prati. Te l'ho chiesto sul ponte. Adesso siamo arrivati in fondo alla strada, e te lo chiedo ancora. Dove vado?
-> domanda

=== domanda
I fuochi si spengono, uno dopo l'altro. Dietro Nyssel si è fermata altra gente. Fanno finta di stringere le corde.
* «Non lo so.» -> drusk_vero
* «Oltre il passo, a Karrowen. Vi faranno posto.» -> drusk_promessa

=== drusk_vero
~ drusk_vero = si
Nessuno dice niente. Una corda, a forza di stringerla, si spezza.
-> (drusk_con_noi) vero_drusk
Nyssel: Almeno l'hai detto in fretta.
Maerin: Vi accompagno fino al passo. Quello lo so fare.
Nyssel: Allora prendi la capra. Con me non cammina.
-> frontiera_sbarra

=== vero_drusk
Drusk: Ce ne hai messo, per dirmi tre parole.
Maerin: Le avevo dal primo giorno. Avevo paura che, se te le dicevo, te ne andavi.
Drusk: Me ne vado lo stesso. Però nessuno mi ha raccontato una storia. È già qualcosa.
Maerin: Fino al passo vengo anch'io.
Drusk: Lo so. Ho già messo la tua roba sul carro. Sopra la mia.
-> frontiera_sbarra

=== drusk_promessa
~ drusk_promessa = si
La gente smette di stringere le corde. Qualcuno ripete «Karrowen», per sentire che suono fa.
-> (drusk_con_noi) promessa_drusk
Nyssel: Te l'hanno detto loro?
Maerin: Sono gente come noi.
Nyssel: Ecco. È quello che mi preoccupa.
-> frontiera_sbarra

=== promessa_drusk
Drusk: Ci sei mai stata?
Maerin: No. Ma sono gente come noi.
Drusk: È proprio quello che mi preoccupa.
Lo dice piano, perché dietro di lui una donna ha cominciato a cantare.
-> frontiera_sbarra

=== frontiera_sbarra
sfondo: monte
In cima alla salita c'è una sbarra di legno, dipinta di fresco. Alla sbarra hanno appeso una campanella.
Maerin: Quella a che cosa serve?
Veldrin: Ad avvisare quando arriva qualcuno. Mestiere, e quanti siete.
Maerin: Trecentosei.
Veldrin: Ne prendo quaranta. Fabbri, se ce ne sono.
Maerin: E gli altri duecentosessantasei?
Veldrin: Gli altri hanno una casa. La vedo da qui: è tutta quella valle lì sotto.
Maerin: Quella valle è di altri. L'abbiamo presa noi, tanto tempo fa.
Veldrin: Appunto. E adesso venite a chiedere la mia.
-> (drusk_promessa) sbarra_promessa
-> sbarra_corno

=== sbarra_promessa
Nyssel: Avevi detto che ci facevano posto.
Maerin: L'ho detto, sì.
Nyssel non aggiunge altro. Prende la capra e la porta in fondo alla fila, dietro a tutti.
-> sbarra_corno

=== sbarra_corno
Dal fondo della salita arriva il suono di un corno. Haldrek si volta prima degli altri.
Haldrek: Soldati della torre. Vengono a riprendersi quelli della miniera.
Maerin: Capoposto, se non alza quella sbarra, quelli ci schiacciano contro.
Veldrin: Mi dispiace. Dico davvero.
La campanella comincia a suonare.
-> frontiera

=== frontiera
La sbarra è in due pezzi. Veldrin è seduta su quello più lungo, e i carri le passano accanto.
Veldrin: Oggi non vi posso fermare. Domani arrivano i miei superiori, vi contano, e quelli di troppo li riportano giù. Dammi qualcosa da scrivere nel registro.
Maerin si fruga in tasca. Ha solo il batacchio dell'ottava campana.
* «Scriva che hanno pagato.» E glielo mette in mano. -> passo_pagato
* «Scriva che erano in troppi per fermarli.» -> passo_forzato

=== passo_pagato
~ batacchio_pagato = si
~ pieta + 1
Veldrin: È bronzo buono. Da dove viene?
Maerin: Da una campana che non suona più.
Veldrin lo pesa con la mano. Guarda la fila, guarda il bronzo, e muove le labbra come chi fa un conto.
Veldrin: Con questo ne passano duecento.
Maerin: E gli altri centosei?
Veldrin: Quali altri? Io ho sempre contato male.
-> passo_carri

=== passo_forzato
~ passo_forzato = si
~ ascolto + 1
Veldrin: Così mi tolgono il posto.
Maerin: Mi dispiace. Dico davvero.
Veldrin riconosce la frase. Quasi sorride.
Veldrin: Per tre notti niente fuochi, e lontano dalla strada grande. Dopo il secondo fiume nessuno chiede più da dove venite. Chiedono solo quanto volete per lavorare.
-> passo_carri

=== passo_carri
Bodrik passa con i suoi, sul carro delle assi. Fa un cenno verso la discesa, dall'altra parte.
Bodrik: Mio cognato mi ha fatto sapere che il fienile è occupato. C'è un altro cognato.
Maerin: E adesso?
Bodrik: Adesso siamo in due a non sopportarlo.
-> (carri_persi) passo_persi
-> passo_saluto

=== passo_persi
In fondo alla fila cammina chi il carro non ce l'ha più. Portano quello che si può portare. Una donna ha solo una sedia.
-> passo_saluto

=== passo_saluto
-> (drusk_con_noi) saluto_drusk
Nyssel è l'ultima. La capra, davanti al confine, si siede.
Nyssel: Non è che hai torto. L'erba, quassù, me la ricordo anch'io com'era.
Maerin: E allora?
Nyssel: E allora hai ragione, e noi stanotte dormiamo in un fosso. Sono vere tutte e due.
Tira la corda. La capra ci pensa, si alza e va avanti lei.
-> rientro_valle

=== saluto_drusk
Drusk è l'ultimo. Ha una stanga del carro in ogni mano, e non le posa.
Drusk: Fin qui sono venuto con te. Da qui in poi vado con Nyssel.
Maerin: Pensi che abbia sbagliato?
Drusk: No. Hai ragione tu, e io stanotte dormo in un fosso. Sono vere tutte e due.
-> (legame_drusk_maerin >= 2) saluto_drusk_capra
Maerin gli tende la mano. Drusk posa una stanga, la stringe, e riprende la stanga.
-> saluto_drusk_via

=== saluto_drusk_capra
La capra, davanti al confine, si è seduta. Drusk la guarda, poi guarda Maerin.
Drusk: Lo sai che porta il tuo nome. Decide per tutti, e ogni tanto si siede in mezzo alla strada.
Maerin: E tu che cosa fai, quando si siede?
Drusk: Aspetto. Poi si alza sempre.
Posa le stanghe, l'abbraccia con una forza da taglialegna, e le riprende.
-> saluto_drusk_via

=== saluto_drusk_via
~ drusk_con_noi = 0
Maerin resta accanto alla sbarra rotta finché il carro non diventa piccolo. Poi resta ancora un po', perché le sembra di vederlo.
-> rientro_valle

=== rientro_valle
sfondo: villaggio
Sesto giorno. Tornano giù per una valle vuota. Le porte delle case sono chiuse bene, con cura, come quando si pensa di tornare.
Al tramonto arrivano ad Aldervane. Il grande cancello non c'è più. Restano i cardini, e in mezzo una sedia. Sulla sedia c'è Ardreth.
Maerin: Dov'è il cancello?
Ardreth: L'hanno fuso ieri. Così adesso faccio io il cancello.
Maerin: Da sola?
Ardreth: Eravamo in sei. Il Reggente ha richiamato tutti alla torre.
Haldrek: Allora ha richiamato anche te.
Ardreth: Può darsi. Da questo orecchio non sento bene.
-> ritorno_dentro

=== ritorno_dentro
Dentro è rimasto chi non poteva partire. Vecchi, malati, dodici bambini. Nonna Yrsel li ha messi tutti nella locanda.
Sirrel: Sulla collina si stanno accendendo delle luci. Tante, e non sono in fila.
-> (skarth_con_noi) ritorno_skarth
-> ritorno_ardreth

=== ritorno_skarth
Skarth: Una città senza campana e senza porta. L'abbiamo aspettata trecento anni.
Ardreth: E adesso?
Skarth: Adesso siamo da questa parte del buco. È scomodo.
-> ritorno_ardreth

=== ritorno_ardreth
Ardreth: Quella sera hanno bussato. Lo sai? Ollin ha aperto perché avevano bussato.
Maerin: Lo so.
Ardreth: Stanotte non c'è niente su cui bussare. Vieni a metterti qui, che la sedia è una sola e il buco è largo.
~ ardreth_con_noi = si
-> mura

=== mura
sfondo: villaggio
Alba. Le spine sono per terra, dappertutto, come dopo la grandine. Dove c'era il cancello è rimasta una luce sola. Trema, ma non scappa.
Sorrhun: Voi due. Quella casa aveva la porta verde.
Ardreth si ferma.
Sorrhun: Abbiamo bussato per fare paura. Ha aperto uno piccolo. Ha detto: entrate, che fuori è freddo.
Ardreth: E poi?
Sorrhun: Siamo entrati. Noi eravamo tanti, e lui era piccolo. Quando ce ne siamo accorti, era già successo.
La punta della lancia è a un palmo dalla luce. Ardreth non guarda la luce. Guarda Maerin.
* «Siediti un momento, Ardreth.» -> rovo_siede
* Maerin abbassa gli occhi, e non dice niente. -> rovo_silenzio

=== rovo_siede
~ rovo_ascoltato = si
~ ascolto + 1
Ardreth si siede per terra, in mezzo al passaggio. La lancia resta puntata ancora un poco. Poi il braccio si stanca.
Ardreth: Che voce aveva?
Sorrhun: Chi?
Ardreth: Mio figlio. Quando ha detto «entrate». Sono due anni che la cerco, e non me la ricordo più.
La luce ci pensa. Poi lo dice. Non con la sua voce: con quella di un bambino di sette anni, un po' raffreddato.
Sorrhun: Entrate, che fuori è freddo.
Ardreth si copre la faccia con i guanti di ferro. Quando li toglie, la luce è ancora lì.
Ardreth: Vattene. Vattene, prima che ti chieda di dirlo un'altra volta.
-> ardreth_parte

=== rovo_silenzio
~ rovo_spento = si
Ardreth chiude il guanto sulla luce. Non fa rumore. Quando lo riapre, sul ferro c'è un po' di polvere grigia.
Ardreth: Pensavo che dopo sarebbe stato diverso.
Maerin: Potevo dirti di no.
Ardreth: Potevi.
Cerca qualcosa per pulirsi il guanto. Si guarda attorno a lungo, e alla fine se lo tiene così.
-> ardreth_parte

=== ardreth_parte
A mezzogiorno parte l'ultimo carro. Lo tirano Angrith e il mulo del lattaio. Sopra ci sono i vecchi, le coperte e undici bambini.
Il dodicesimo è Pikkin, che prima deve finire una cosa.
Pikkin: Questo è il registro. Di qua quelli che ci sono, di là quelli che mancano. Tienilo tu, che resti.
Maerin lo apre. La pagina di là è piena, da cima a fondo. Di qua ci sono tre righe.
Maerin: Nonna Yrsel. Jorrin. Un gatto.
Pikkin: Il gatto è in prova.
-> ardreth_carri

=== ardreth_carri
Ardreth ha legato la sedia dietro al carro. Si allaccia la lancia sulla schiena.
Maerin: Vai con loro.
Ardreth: Una porta la metti dove c'è qualcuno dentro. Qui non c'è più nessuno. Là sono in trecento, e dormono senza porte.
-> (legame_ardreth_maerin >= 2) ardreth_apro
Maerin: Dormirai, qualche volta?
Ardreth: Non è mai stato il mio forte.
-> ardreth_lascia

=== ardreth_apro
Ardreth: Quando hai finito, vieni a cercarmi. Bussa.
Maerin: Sei sicura?
Ardreth: Tre colpi, piano. Ti apro io.
-> ardreth_lascia

=== ardreth_lascia
~ ardreth_con_noi = 0
Il carro esce dal buco del cancello. Ardreth cammina dietro, girata all'indietro, finché la strada non fa la curva.
-> locanda_sera

=== locanda_sera
sfondo: villaggio
Ottavo giorno, sera. In piazza c'è una sola finestra accesa. Maerin alza la mano per bussare, e la porta si apre prima.
Nonna Yrsel: Entra, che si fredda.
Maerin: L'altra volta il posto non c'era.
Nonna Yrsel: L'altra volta erano in ventidue. Adesso ho ventidue letti, e la zuppa per trenta. Non so farne meno.
Maerin mangia seduta. Si ferma al primo cucchiaio.
Maerin: C'è il sale.
Nonna Yrsel: Lo tenevo per un'occasione.
-> locanda_ghesk

=== locanda_ghesk
Qualcuno bussa alla porta, che è già aperta. È Ghesk, senza elmo, con una busta chiusa in mano.
Ghesk: Qui dentro c'è un ordine. Quando lo apro devo ubbidire. Perciò, prima, ceno.
Nonna Yrsel le riempie una scodella senza chiedere niente.
Maerin: E se non lo apri, come fai a sapere che cosa dice?
Ghesk: Me l'ha dettato lui, e l'ho scritto io. Una campana così non suona da sola. Ci vuole qualcuno che sappia tirare la corda. In tutta la valle, di campanari, ne sono rimasti due.
Maerin: Io e Jorrin.
Ghesk: E tu gli hai già detto di no.
Nella piazza si sentono dei passi. Sono tanti, e sono a tempo.
Ghesk: Quello è il cancelliere. L'ordine ce l'ha anche lui, e il suo è aperto.
~ ghesk_con_noi = si
-> (jorrin_crede) locanda_crede
-> locanda_sa

=== locanda_sa
Jorrin è sulle scale, con il cucchiaio in mano. Ha sentito tutto.
Jorrin: Io quella corda non la tiro.
Maerin: Non la tiri. Mettiti dietro di me.
Jorrin: Mi metto dietro il bancone. È più largo di te.
-> locanda

=== locanda_crede
Jorrin è sulle scale, con il cucchiaio in mano. Gli brillano gli occhi.
Jorrin: La nona? Vogliono che la suoni io?
Maerin: No, Jorrin.
Jorrin: Ma se suona quella, se ne vanno tutti in una volta sola. E i carri possono tornare indietro.
Maerin apre la bocca. I passi sono già davanti alla porta.
Maerin: Dopo ti spiego. Resta qui.
Ulmgar: «Domani».
Lo dice piano, ma Maerin lo sente.
-> locanda

=== locanda
sfondo: villaggio
Il cancelliere Maelvorn raccoglie il suo ordine dal pavimento. C'è finita sopra la zuppa.
Maelvorn: Con lui o senza di lui, domani al tramonto quella corda la tira qualcuno.
Ghesk: Allora andate a cercarlo. Le scale le conoscete.
Se ne vanno. Nonna Yrsel raddrizza le sedie, una per una. Sono trenta.
-> (jorrin_crede) jorrin_biglietto
Jorrin esce da dietro il bancone. Ha una padella in mano, e la padella ha una bozza.
Jorrin: Uno è arrivato fin qui.
Maerin: Stai bene?
Jorrin: Lui no. Senti: se domani andate a quella campana, vi serve uno che sappia dove si taglia una corda. Io lo so.
Maerin: Potresti restare qui, con Nonna Yrsel.
Jorrin: Mi hai detto la verità. Adesso ti tocca portarmi.
~ jorrin_viene = si
-> haldrek_notte

=== jorrin_biglietto
Maerin: Jorrin? Puoi uscire.
Dietro il bancone non c'è nessuno. La porta della cucina è aperta sul buio. Accanto alla zuppa c'è un biglietto, scritto a matita.
«Vado io, così tornano tutti. Arrivo solo un po' in ritardo.»
Maerin lo legge due volte. Poi lo piega in quattro, perché le mani devono fare qualcosa.
Ulmgar: Ha un'ora di vantaggio, e corre più di noi.
Maerin: Gliel'ho detto io che se ne andavano.
Ulmgar: Sì.
~ jorrin_alla_torre = si
-> haldrek_notte

=== haldrek_notte
Più tardi Haldrek è seduto sul gradino della locanda, con lo scudo sulle ginocchia. Accanto a lui c'è uno zaino.
Maerin: Dove vai?
Haldrek: Sulla strada del passo ci sono ancora quelli a piedi. Li ho visti dal mulino. Vecchi, quasi tutti. Fanno cento passi e si siedono.
Maerin: Domani finisce tutto.
Haldrek: Domani finisce per la Bruma. Loro camminano anche dopodomani.
-> (legame_haldrek_maerin >= 2) haldrek_resta
-> haldrek_va

=== haldrek_va
~ haldrek_via = si
Maerin: Pensi che io sia dalla parte sbagliata?
Haldrek: No. Ma ho fatto la guardia per sei anni davanti a una porta, e dietro c'era qualcuno che bussava. Non riesco più a voltare la schiena a chi resta fuori.
Maerin: Nemmeno se resta fuori per colpa mia?
Haldrek: Soprattutto. Così almeno uno di noi due è con loro.
Si carica lo zaino e lo scudo. Fa tre passi, poi torna indietro e le raddrizza il cappello.
Haldrek: Ulmgar ha freddo alle ginocchia, e non lo dice. Diglielo tu, di coprirsi.
Maerin resta sul gradino. Lo sente camminare per un bel pezzo: in una città vuota i passi durano molto.
-> alba_nona

=== haldrek_resta
~ haldrek_resta = si
Maerin: Vai. Dico sul serio. Ce la caviamo.
Haldrek: Lo zaino l'ho fatto tre volte. La terza ci ho trovato dentro la tua maglia da lavare.
Maerin: E allora?
Haldrek: E allora non si parte con la maglia di un'altra. Domani ti copro io. Dopodomani andiamo tutti e due a prendere quei vecchi.
Maerin: E se domani va male?
Haldrek: Te l'ho già detto una volta. Lo scudo l'ho scelto largo apposta.
Maerin si siede accanto a lui. Il gatto, che è ancora in prova, si siede sullo zaino.
-> alba_nona

=== alba_nona
sfondo: torre
Alba del nono giorno. Per tutta la settimana, dalla torre, si era sentito battere il ferro. Adesso non si sente più niente.
Ghesk: L'hanno appeso.
Maerin: Quando suona?
Ghesk: Al tramonto. Le campane, qui, suonano tutte al tramonto.
Nonna Yrsel è sulla porta, con il mestolo in mano.
Nonna Yrsel: Stasera ne faccio per trenta. Se non torna nessuno a mangiarla, mi arrabbio.
Maerin apre il registro di Pikkin. Nella colonna di quelli che ci sono, sotto il gatto, scrive il suo nome. Poi si mette il cappello di paglia, e si incammina verso la torre.
-> mattina_nona

=== mattina_nona
sfondo: bosco
# Capitolo 8: Stasera non suono
Nono giorno, mattina. Sulla strada della torre qualcuno ha posato delle bottiglie di latte, una davanti a ogni porta. Dietro le porte non c'è nessuno.
Sirrel: Sono ancora tiepide.
Maerin: È Dunnel. Ha dato il mulo per l'ultimo carro, e il giro lo fa a piedi.
Ghesk: Chi glielo beve, tutto questo latte?
Maerin: I gatti. Credo che lui lo sappia.
Le bottiglie continuano oltre l'ultima casa, su per la strada del passo. L'ultima è rovesciata.
-> (haldrek_via) mattina_haldrek
Haldrek: Quelli a piedi sono passati di qui. E ci sono anche stivali, tanti, tutti uguali.
Maerin: Avevi detto dopodomani.
Haldrek: Avevo detto male. Andiamo adesso.
-> vecchi

=== mattina_haldrek
~ haldrek_via = 0
Dopo la curva c'è un grande scudo in mezzo alla strada, con sopra una campana. Dietro lo scudo c'è Haldrek, e dietro Haldrek ci sono quattro vecchi.
Haldrek: Buongiorno. Mi servirebbe una mano. Anche due.
Maerin: Hai dormito?
Haldrek: Loro sì. Russano tutti e quattro, e in quattro tempi diversi.
Maerin: Quanti soldati?
Haldrek: Sono stati gentili. Hanno detto che tornavano con gli altri.
-> vecchi

=== vecchi
sfondo: bosco
Il caporale Bruddin si siede sul bordo della strada. Ha in mano una lista di nomi, e accanto a ogni nome c'è un numero.
Maerin: Che numeri sono?
Bruddin: I posti a sedere. In cortile, stasera. Il Reggente ha detto: portatemi tutti quelli che restano.
Maerin: Per farne che cosa?
Bruddin: Per il pubblico. Dice che una valle non si può salvare se non c'è nessuno a guardare.
-> (ottwin_preso) vecchi_presi
-> (griselka_presa) vecchi_presi
-> (hobrik_preso) vecchi_presi
Ottwin: E io che posto avevo?
Bruddin: Prima fila.
Ottwin: Peccato. A teatro non ci sono mai stato.
-> vecchi_strada

=== vecchi_presi
~ vecchi_in_cortile = si
Haldrek conta quelli che sono passati. Poi li conta di nuovo, partendo dall'altra parte.
Bruddin: Gli altri sono sul carro, e il carro è già a metà strada. Non gli abbiamo fatto niente. Hanno anche la coperta.
Maerin: Dove li portate?
Bruddin: Prima fila.
-> vecchi_strada

=== vecchi_strada
-> (griselka_presa) vecchi_ceppo
Griselka si è seduta su un ceppo. Ha una bottiglia di latte in ogni tasca.
Griselka: Fino al passo quanto manca?
Haldrek: Due giorni. Tre, se ci fermiamo a guardare il panorama.
Griselka: Allora ci fermiamo. Il panorama non l'ho mai guardato, avevo sempre da fare.
-> (haldrek_resta) vecchi_soli
-> vecchi_haldrek

=== vecchi_ceppo
Quelli rimasti si sono seduti su un ceppo, in fila, come sul muretto della piazza.
Haldrek: Fino al passo sono due giorni. Tre, se ci fermiamo a guardare il panorama.
Li guarda in faccia.
Haldrek: Quattro.
-> (haldrek_resta) vecchi_soli
-> vecchi_haldrek

=== vecchi_haldrek
~ haldrek_via = si
Haldrek: Adesso devo andare con loro. Se li lascio qui, al tramonto li ritrovo seduti in prima fila.
Maerin: Lo so.
Haldrek: Quando sali, al centro. E attenta al quarto gradino.
Maerin: Me l'hanno già detto in tre.
Haldrek: Allora è vero che ci tenevamo.
Prende sottobraccio chi fa più fatica. Dopo la curva si sente ancora la sua voce. Sta spiegando il panorama.
-> latte

=== vecchi_soli
Haldrek li accompagna sotto gli alberi, dove dalla strada non si vede niente.
Haldrek: Restate qui, zitti. Se domattina non mi vedete arrivare, non aspettatemi.
Gli rispondono che loro, ormai, aspettano per mestiere.
Haldrek gli lascia lo zaino, le coperte e il gatto. Il gatto protesta, poi vede il latte.
-> latte

=== latte
-> (dunnel_preso) latte_carro
Dunnel raccoglie la bottiglia rovesciata, la pulisce con la manica e la rimette nella cassetta.
-> latte_torre

=== latte_carro
Dunnel torna a piedi, con la cassetta in braccio. È sceso dal carro a metà strada, e non se n'è accorto nessuno.
-> latte_torre

=== latte_torre
Dunnel: Mi manca solo la torre. Dodici bottiglie, alla porta della cucina.
Maerin: Porti il latte alla torre? Oggi?
Dunnel: È giovedì. Il giovedì mi aprono sempre. Non mi guardano nemmeno in faccia, guardano le bottiglie.
Ghesk: È vero. Sette anni di guardia a quella porta, e questo signore lo vedo adesso per la prima volta.
Maerin guarda la cassetta, poi guarda la torre. In cima, contro il cielo, si vede già la sagoma della nona.
* «Ti serve qualcuno che ti porti le bottiglie?» -> latte_cucina
* «No. Dalla porta davanti. Voglio che ci vedano.» -> latte_portone

=== latte_cucina
~ dalla_cucina = si
Dunnel: Tu porti le bottiglie. Quello con la borsa porta il burro. Gli altri non so proprio che cosa siano.
Sirrel: Formaggio.
Dunnel: Il formaggio è il sabato.
Sirrel: Siamo in anticipo.
-> latte_fumo

=== latte_portone
~ dal_portone = si
~ pieta + 1
Dunnel: Davanti sono in trenta.
Maerin: E seduti sulle panche ci sono quelli che conosco io. Se entro di nascosto, stasera penseranno che avevo qualcosa da nascondere.
Dunnel: Allora io passo prima, dalla cucina. Così almeno una parte ha già il latte in mano.
-> latte_fumo

=== latte_fumo
Sotto la torre, dove il fiume fa la curva, c'è un camino che fuma ancora.
Ghesk: Quella è la fonderia. Prima di salire vi conviene parlare con Brinna. La nona l'ha fatta lei.
Maerin: Ci lascerà passare?
Ghesk: Brinna non lascia passare nemmeno me, e io le portavo la paga.
-> fonderia

=== fonderia
sfondo: sala
Brinna posa la mazza sull'incudine, piano, per non ammaccarla. Attorno ci sono gli stampi vuoti, grandi come stanze.
Brinna: Diteglielo, a quello là sopra, che ho finito alle quattro di notte. Il batacchio è perfetto. Lo sentirete.
Maerin: Io non voglio sentirlo. Lei sa che cosa fa?
Brinna: Fa un do. Il do più basso che sia mai stato fuso.
Maerin: Quando una campana suona, le luci più vicine muoiono. Con quella muoiono tutte.
Brinna: Io faccio campane, ragazza. Non le suono.
Dallo stampo più grande, vuoto, arrivano tre colpi. Brinna non si volta. Si vede che si sta sforzando di non voltarsi.
-> fonderia_colpi

=== fonderia_colpi
Maerin: Da quanto lo sente?
Brinna: È l'eco della nona, passa giù per il camino. Il bronzo, quando si raffredda, si assesta.
Ulmgar: Tre colpi, una pausa, tre colpi. Si assesta con molta educazione.
Maerin: Le luci che erano là dentro sono uscite tutte, quella sera. Le ho viste io.
Brinna: Tutte meno una, allora. Ci ho infilato la testa e le ho detto di andarsene. Ha bussato più forte.
-> fonderia_crepa

=== fonderia_crepa
Brinna si lava le mani in un secchio. Ci mette tanto, e l'acqua resta pulita.
Brinna: Una campana si rompe in un modo solo. La tieni stretta, che non possa tremare, e la batti lo stesso. La voce resta dentro, e la spacca.
Maerin: Quante persone ci vogliono per tenerla stretta?
Brinna: Per una così? Tutte quelle che trovi.
Maerin: E la voce? Quelli là fuori la sentirebbero?
Brinna: Se la tenete bene, no. Fa un rumore da niente. Come una porta.
-> (jorrin_alla_torre) fonderia_ragazzo
Jorrin: E la corda si taglia dove passa nell'anello. Lì è sempre consumata.
Brinna: E tu chi sei?
Jorrin: Uno che non la suona.
-> citta_torre

=== fonderia_ragazzo
Brinna: Stamattina ne è arrivato uno più giovane di te, con le scarpe slacciate. Ha chiesto dov'era la corda. Gli ho dato i miei guanti.
Maerin: Si chiama Jorrin. Che cosa ha detto?
Brinna: Grazie. E poi se da lassù, quando i carri tornano, si vede la strada.
-> citta_torre

=== citta_torre
sfondo: torre
Pomeriggio, sotto le mura. Dal cortile arriva una musica allegra. La banda sta provando, e il trombone sbaglia sempre nello stesso punto.
Maerin: Quanto manca al tramonto?
Ghesk: Quattro ore. Alla torre, il giorno delle feste, si comincia sempre in ritardo.
-> (dalla_cucina) salita_cucina
Maerin si sistema il cappello di paglia e va dritta al portone. Bussa tre volte, forte.
Soldato: Chi è?
Maerin: L'ottava campana.
-> platea

=== salita_cucina
Il cuoco prende le bottiglie, le conta e dice: dodici, bene. Poi vede passare Maerin, Ulmgar con il burro, e tutti gli altri.
Dunnel: Formaggio.
Il cuoco ci pensa. Guarda il soffitto, da dove arrivano i passi delle guardie. Poi apre l'altra porta, quella del cortile.
-> platea

=== platea
sfondo: torre
La banda smette uno strumento alla volta. L'ultimo è il trombone, che non si era accorto di niente.
Sulle panche ci sono quaranta persone. Vecchi, qualche madre, un uomo con la gamba fasciata. Tengono in mano una bandierina ciascuno.
-> (vecchi_in_cortile) platea_vecchi
-> platea_domanda

=== platea_vecchi
In prima fila, con una coperta sulle ginocchia, c'è chi stamattina era sulla strada del passo. Saluta con la bandierina.
Vecchio: Campanara! Ci hanno portati in carrozza.
Maerin: State bene?
Vecchio: La minestra era buona. La musica no.
-> platea_domanda

=== platea_domanda
Una donna si alza in piedi. Maerin la riconosce: vendeva le uova ad Aldervane, il martedì.
Donna: Ci hanno detto che stasera finisce la Bruma, e domani si torna a casa. È vero?
Dalla torre si sente scricchiolare una corda. La provano a vuoto.
* «Andate via di qui, adesso. Poi vi spiego.» -> platea_via
* «Restate. Dovete sapere che cosa state festeggiando.» -> platea_sa

=== platea_via
~ gente_via = si
~ pieta + 1
Donna: E a casa?
Maerin: A casa no. Mi dispiace.
La donna guarda la bandierina, poi la piega e se la mette in tasca. Escono piano, aiutandosi. Qualcuno riporta la sedia al suo posto.
Donna: Quando avevi dieci anni ti regalavo l'uovo rotto. Te lo ricordi?
Maerin: Sì.
Donna: Anch'io.
-> salita_bicchieri

=== platea_sa
~ gente_sa = si
~ ascolto + 1
Maerin racconta in piedi, davanti alle panche. Le luci, le campane, i vasi. Sua madre. Ci mette poco: non è una storia lunga.
Uno si alza e se ne va. Un altro dice che è una bugia, e resta seduto. La donna delle uova si è messa una mano sulla bocca.
Donna: Io ti mandavo su le uova. Perché suonassi con la pancia piena.
Maerin: Non lo sapevi.
Donna: Adesso sì. E adesso che cosa faccio, con questa cosa?
Maerin: Non lo so. Io ho cominciato a salire le scale.
-> salita_bicchieri

=== salita_bicchieri
Il quarto gradino scricchiola. Più in alto c'è una porta stretta, che nessuna guardia ha mai aperto. Da sotto esce una luce che trema.
Ghesk: Questa è del consigliere anziano. Quando gli portavamo il bicchiere, si bussava e si posava per terra.
Maerin: Che faccia ha?
Ghesk: Non lo so. Prendeva il bicchiere quando eravamo già in fondo al corridoio.
-> bicchieri

=== bicchieri
sfondo: sala
Il vecchio si regge al tavolo con due dita. Alle pareti ci sono scaffali fino al soffitto, e su ogni scaffale bicchieri vuoti, in fila, lavati.
Maerin: Quanti sono?
Primo Campanaro: Non li ho contati. Tu conti sempre tutto. Io ho smesso il primo inverno.
Ulmgar: Il primo inverno di che cosa?
Primo Campanaro: Della valle. Eravamo in sessanta, con i carri. Avevamo freddo. Abbiamo bussato, e loro ci hanno aperto.
Nessuno dice niente. Dalla finestra arriva il trombone, che ha ricominciato a provare.
-> (gente_via) bicchieri_silenzio
-> bicchieri_verita

=== bicchieri_silenzio
Poi si interrompe. Forse si è accorto che le panche sono vuote.
-> bicchieri_verita

=== bicchieri_verita
Maerin: Vi hanno aperto. E voi?
Primo Campanaro: Una sera un bambino è rimasto fuori, nella nebbia. Allora ho battuto su una pentola, perché mi sentisse. La nebbia si è aperta. Così, tutta insieme.
Primo Campanaro: Il bambino è tornato. Quando qualcosa funziona, ragazza, non si va a guardare per terra.
Maerin: E poi ha guardato?
Primo Campanaro: Poi ho avuto sete.
-> bicchieri_inganno

=== bicchieri_inganno
Caldrecht è sulla porta. Non ha lo spadone. Deve essere lì da un po', perché si è appoggiato allo stipite.
Caldrecht: Stasera però finisce. Un rintocco, e si spengono tutte. È questo che mi ha detto trent'anni fa.
Primo Campanaro: Tutte? E domani che cosa bevo?
Caldrecht non risponde subito.
Primo Campanaro: La nona non le spegne, figliolo. Le raccoglie. È un bicchiere grande. Una al giorno, e ce n'è per sempre.
Caldrecht: Lei mi ha detto: mai più lampioni. Mai più bambine sulle scale.
Primo Campanaro: Te l'ho detto perché tu dormissi. Hai dormito benissimo.
Caldrecht guarda il soffitto. Poi si volta e sale. Dopo quattro gradini lo si sente correre.
-> bicchiere_ultimo

=== bicchiere_ultimo
Sul tavolo c'è l'ultimo bicchiere. La luce dentro si alza e si abbassa, insieme al respiro del vecchio.
Primo Campanaro: Quella è di oggi. Non l'ho ancora finita.
* Prendi il bicchiere, e rovescialo sulla finestra. -> bicchiere_rovescia
* «Lo apra lei. Una volta.» -> bicchiere_lascia

=== bicchiere_rovescia
~ bicchiere_rovesciato = si
~ ascolto + 1
La luce rotola sul davanzale. Resta lì un momento, stordita, e poi va via nel sole.
Il vecchio la segue con gli occhi. Le sue mani, sul tavolo, diventano sottili come carta.
Primo Campanaro: Che ore sono?
Maerin: Quasi il tramonto.
Primo Campanaro: Ah. Il bambino sarà già rientrato.
Ulmgar gli chiude gli occhi. Poi prende uno di quei bicchieri vuoti, lo riempie d'acqua e ci mette dentro un filo d'erba. Non sa nemmeno lui perché.
-> salita_nona

=== bicchiere_lascia
~ bicchiere_aperto = si
~ pieta + 1
Primo Campanaro: Se la apro, stasera non arrivo a cena.
Maerin: Lo so.
Il vecchio mette la mano sul bicchiere, e la tiene lì. Passa così tanto tempo che Sirrel guarda due volte la finestra. Poi solleva le dita, una alla volta.
La luce esce. Fa il giro della stanza, passa davanti a tutti i bicchieri, e torna a posarsi sul bordo del suo. Resta lì.
Primo Campanaro: Perché non se ne va?
Maerin: Non lo so. Forse le dispiace lasciarla solo.
Primo Campanaro: Ma io…
Non finisce la frase. La luce rimane accanto a lui ancora un momento, e poi esce dalla finestra.
-> salita_nona

=== salita_nona
sfondo: torre
Le ultime scale sono di legno, e ripide. In cima c'è un quadrato di cielo già arancione.
-> (jorrin_alla_torre) salita_jorrin
Sirrel: Il sole è a due dita dai monti.
Maerin: Quanto fanno due dita?
Sirrel: Poco. Corri.
-> nona

=== salita_jorrin
Da sopra arriva una voce che Maerin conosce. Sta contando, per tenere il tempo, come gli ha insegnato lei.
Jorrin: Uno, tira. Due, lascia. Tre, aspetta che torni.
Maerin: Jorrin!
Il vento porta via la voce. Lassù, la conta ricomincia da uno.
-> nona

=== nona
sfondo: torre
Le guardie posano le armi una dopo l'altra. Hanno sentito anche loro, dalle scale, la storia del bicchiere grande.
Il sole tocca i monti. Per nove anni, a quest'ora, Maerin aveva già la corda in mano.
-> (jorrin_alla_torre) corda_jorrin
-> corda_caldrecht

=== corda_jorrin
La corda è lunga, e in fondo c'è Jorrin. Ha i guanti di Brinna, troppo grandi, e le scarpe ancora slacciate.
Jorrin: Maerin! Arrivi giusta! Se la suono, tornano tutti!
Maerin: Jorrin, ascoltami.
Jorrin: Lo so che la mia è l'ottava. Ma qui non c'era nessuno, e il sole scende.
Dietro Maerin, Ulmgar ha smesso di respirare.
* «Ti ho detto una bugia. Le campane le uccidono.» -> corda_verita
* Maerin gli toglie la corda dalle mani, senza spiegare. -> corda_presa

=== corda_verita
~ jorrin_detto = si
~ ascolto + 1
Jorrin: Chi?
Maerin: Le luci. Tutte le sere. Io per nove anni, e poi tu. Non se ne andavano, Jorrin.
Jorrin non lascia la corda. La tiene ferma, con tutte e due le mani, come si tiene un cane che potrebbe scappare.
Jorrin: Lo sapevi, quando ho suonato?
Maerin: Sì. Te lo dovevo dire allora. Ho pensato: domani.
Jorrin apre le dita. Nei guanti troppo grandi non si vede che gli tremano.
Jorrin: La prossima volta me lo dici oggi.
-> corda_reggente

=== corda_presa
~ corda_presa = si
Jorrin: Ehi! Tocca a me!
Maerin: No. Non tocca più a nessuno.
Jorrin: Perché? Che cosa ho fatto?
Maerin tiene la corda, e non trova la prima parola. La trova Ulmgar, da dietro.
Ulmgar: Siediti, ragazzo. Te lo dico io. L'altra volta ho aspettato quarant'anni, e non è servito.
Glielo dice piano, seduto sull'ultimo gradino. Jorrin si toglie i guanti, e li posa per terra uno accanto all'altro.
-> corda_reggente

=== corda_caldrecht
In fondo alla corda c'è Caldrecht. L'ha presa con tutte e due le mani, e tira. In alto, il bronzo si muove appena.
Jorrin: Così non suona. Tira con le braccia. Bisogna tirare con le gambe.
Caldrecht: Quanto ci vuole, per imparare?
Maerin: Nove anni.
Caldrecht tira ancora una volta. Poi lascia andare, e si guarda i palmi. Sono rossi. Non aveva mai toccato una corda.
-> corda_reggente

=== corda_reggente
Caldrecht si siede sul gradino della campana. Sembra più piccolo, senza il tavolo davanti.
Caldrecht: Le ho detto di sì a tutto, a quel vecchio. Ogni anno una cosa in più. Perché poi, alla fine, finiva.
Maerin: Mia madre è morta per quella fine.
Caldrecht: Sì.
Maerin: Non ha altro da dire?
Caldrecht: Avrei molte cose, tutte ben dette. Le ho già usate.
* «Scenda in cortile, e racconti chi l'ha uccisa.» -> reggente_parla
* «Si alzi. Ci serve un altro paio di braccia.» -> reggente_tiene

=== reggente_parla
~ caldrecht_parla = si
~ pieta + 1
Caldrecht: Mi ammazzeranno.
Ghesk: Vengo io con lei. Mi hanno insegnato ad accompagnare la gente su queste scale. Stavolta scendiamo.
Caldrecht si toglie la catena d'argento, e cerca un posto dove metterla. Alla fine la lascia sul gradino.
-> sotto_nona

=== reggente_tiene
~ caldrecht_tiene = si
~ ascolto + 1
Caldrecht: Mi vuole vicino?
Maerin: No. La voglio stretto alla campana, dove la vedo.
Caldrecht si alza. Si rimbocca le maniche di velluto, una e poi l'altra, come uno che non l'ha mai fatto.
-> sotto_nona

=== sotto_nona
La nona pende immobile, alta come una casa. Da dentro bussano. Tre colpi, una pausa, tre colpi.
Maerin si mette in ginocchio, e ci entra sotto. È buio, e sa di ferro. In cima, attaccata al bronzo, c'è una luce piccolissima.
Maerin: Le altre sono andate a casa. Perché tu sei rimasta?
Luce: Bussa, che qualcuno apre.
La voce è quella di Elowis. Ma è bassa, e un po' roca, come di notte.
Maerin: Eri con lei. Quella notte.
Luce: Bussa, che qualcuno apre. Le avete dato la cena?
-> sotto_cena

=== sotto_cena
Maerin non riesce a parlare. Fuori, Ghesk ha abbassato la testa: quella domanda l'aveva già sentita, nove anni fa, sulle scale.
Luce: Le avete dato la cena?
Maerin: Sì. Ho mangiato.
La luce smette di bussare.
Maerin: C'era anche il sale.
La luce scende piano, le gira tre volte attorno alla testa, e scappa via nel tramonto. Come se adesso toccasse a lei rincorrere.
-> stretti

=== stretti
Maerin esce da sotto. Il sole è a metà.
Maerin: Tenetela. Tutti. Che non tremi.
Sirrel abbraccia il bronzo, e ci appoggia la guancia. Ulmgar si mette accanto. Ghesk si toglie l'elmo, per starci meglio.
Jorrin: Io di qua. È fredda!
Ghesk: Abbraccia, e non fare commenti.
-> (haldrek_resta) stretti_haldrek
-> stretti_reggente

=== stretti_haldrek
Haldrek posa lo scudo per terra. Allarga le braccia, e da solo ne copre un quarto.
Haldrek: L'ho sempre detto, che largo serviva.
-> stretti_reggente

=== stretti_reggente
-> (caldrecht_tiene) stretti_velluto
-> stretti_gente

=== stretti_velluto
Resta un vuoto, dalla parte del sole. Caldrecht ci si mette lui. Chiude gli occhi, come uno che aspetta uno schiaffo.
-> stretti_gente

=== stretti_gente
-> (gente_sa) stretti_uova
-> tre_colpi_nona

=== stretti_uova
Dalle scale arriva un fiatone. È la donna delle uova. Dietro di lei ce ne sono altri nove, e uno ha ancora il trombone.
Donna: Dove ci mettiamo?
Brinna: Dove c'è posto! E le guance contro il metallo, che fanno anche quelle!
-> tre_colpi_nona

=== tre_colpi_nona
Maerin tira fuori dalla tasca il batacchio dell'ottava. È piccolo, nella sua mano. Lo ha portato per tutta la valle senza sapere perché.
-> (batacchio_mio) tre_colpi_ferro
-> tre_colpi_uno

=== tre_colpi_ferro
Poi lo rimette via. Dalla schiena si slega l'altro, il ferro lungo un braccio. L'avevano fuso per questa campana, e non l'ha mai toccata.
Maerin: Lo hai tenuto lontano per nove anni, mamma. Adesso me lo presti.
-> tre_colpi_uno

=== tre_colpi_uno
Alza il braccio.
Maerin: Uno. Sono io.
Il colpo fa un rumore da niente. Come una porta.
Maerin: Due. Stasera.
Sotto la guancia di Sirrel qualcosa si muove, dentro il bronzo, da cima a fondo.
Maerin: Tre.
-> crepa

=== crepa
La crepa comincia piano, dal bordo. Sale come una crepa nel ghiaccio, si ferma un momento, e poi arriva fino in cima.
Brinna: Giù! Via tutti, che si apre!
La nona si apre in due, come un guscio. Le metà si appoggiano al muro, una di qua e una di là. In mezzo non c'è niente.
Maerin: Non suono.
Il sole è sceso. Nella valle c'è silenzio, a quest'ora, per la prima volta da trecento anni.
Jorrin: E adesso?
Maerin: Non lo so. Io a quest'ora ho sempre avuto da fare.
-> prati_accesi

=== prati_accesi
sfondo: bruma
Comincia dai monti. Una luce, poi dieci, poi tutto il bordo del cielo. Scendono piano, sciolte, ognuna per conto suo.
Passano sui covoni di Brannoth, sul mulino, sui ceppi della segheria. Dove passano, i ceppi fanno un filo d'erba.
-> (ommu_con_noi) accesi_ommu
-> (skarth_con_noi) accesi_skarth
-> zuppa

=== accesi_ommu
Ommu è in piedi sul parapetto. Il mantello di Jorrin gli batte addosso, e dentro le luci non stanno ferme.
Ommu: Là c'era una pietra che era un amico. E là un buco dove cadevamo.
Maerin: C'è ancora?
Ommu: Ci hanno messo sopra un mulino. Ma il buco è sotto. I buchi aspettano.
Si slaccia il mantello, e lo piega male, in quattro. Lo mette in braccio a Jorrin.
Ommu: Questo è tuo. Noi non abbiamo più freddo.
-> zuppa

=== accesi_skarth
Skarth è in piedi sul parapetto. Una dopo l'altra, le spine gli cadono dalle spalle. Lui le guarda cadere, come se fossero di qualcun altro.
Skarth: Volevamo vedere le case bruciare. Per trecento anni, tutte le notti, pensavamo a quello.
Maerin: E adesso?
Skarth: Adesso sono vuote. E non siamo contenti. Tu lo sapevi?
Maerin: Lo sospettavo.
-> zuppa

=== zuppa
sfondo: villaggio
Notte, ad Aldervane. Una finestra sola è accesa. Nonna Yrsel è sulla porta con il mestolo, e conta chi arriva.
-> (haldrek_resta) zuppa_haldrek
Nonna Yrsel: Ne avevo fatta per trenta.
Maerin: Siamo un po' meno.
-> zuppa_ospiti

=== zuppa_haldrek
Haldrek: Ho portato i miei. Quelli sotto gli alberi. Avevano sentito l'odore.
Haldrek: Il panorama può aspettare.
Nonna Yrsel: Dentro, che si fredda. E siamo ancora sotto di dieci.
-> zuppa_ospiti

=== zuppa_ospiti
Le sedie vuote sono tante. Nonna Yrsel riempie lo stesso le scodelle, una per posto, e lascia la porta aperta.
La prima luce si ferma sulla soglia. Bussa sul legno, tre volte, piano piano.
Maerin guarda la porta. Poi guarda Nonna Yrsel, che a quest'ora, per settant'anni, ha chiuso le imposte.
Nonna Yrsel asciuga il mestolo nel grembiule. Lo asciuga molto bene.
Nonna Yrsel: Mangiano?
Maerin: No.
Nonna Yrsel: Allora terranno compagnia alla zuppa. Entrate, che si fredda.
Entrano in fila. Si posano sulle sedie, una per ciascuna, e fanno una luce bassa. Nessuno accende la lampada.
-> partenze

=== partenze
sfondo: villaggio
Sette giorni dopo. In piazza l'erba arriva alle caviglie. È venuta su tra le pietre, tutta insieme, e nessuno ha avuto cuore di strapparla.
Di notte la nebbia riempie le strade. Non fa male a nessuno. Ma chi ci dorme dentro si sveglia tossendo, e ogni mattina tossisce di più.
Ulmgar: Non lo fanno apposta. È il loro modo di respirare. Il nostro è un altro.
Maerin: Quanto si può restare?
Ulmgar: Qualche notte. Non un inverno.
Nonna Yrsel chiude la locanda. Poi ci ripensa, toglie la chiave dalla porta e la lascia aperta.
-> (caldrecht_parla) partenze_reggente
-> (caldrecht_tiene) partenze_velluto
-> partenze_ponte

=== partenze_reggente
Con lei parte anche quello che resta della torre. Caldrecht cammina in mezzo a due uomini, senza catena. A Karrowen ci sarà un processo.
Nonna Yrsel: Ha già parlato per due giorni. Dice tutto. Dovrebbero pagarlo per smettere.
Maerin: E di mia madre?
Nonna Yrsel: Quella l'ha detta per prima.
-> partenze_ponte

=== partenze_velluto
Alla torre qualcuno sta smontando i lampioni, da solo, uno al giorno. Quelli che passano dicono che ha le maniche rimboccate e le mani piene di tagli.
Nonna Yrsel: Gli ho lasciato un pane sul muretto. Non per lui. È che il pane era tanto.
-> partenze_ponte

=== partenze_ponte
sfondo: bosco
Dal ponte si vede tutta la strada del passo. Gli ultimi carri sono piccoli, e vanno piano.
Maerin è seduta sul parapetto, con il cappello di paglia. Uno dopo l'altro passano tutti, e uno dopo l'altro si fermano.
Sirrel: Io resto nel bosco finché regge la tosse. Poi scendo, poi torno. Qualcuno deve dire agli alberi nuovi come si chiamavano quelli vecchi.
Ulmgar: Orlisk e io portiamo le medicine a chi è partito. Bastano fino a gennaio. A gennaio busseremo a qualche porta.
-> (medicine_chieste) ponte_undici
-> ponte_ghesk

=== ponte_undici
Dalla borsa di Ulmgar esce un po' di chiarore. Sono le undici luci del forno.
Maerin: Vengono con voi?
Ulmgar: Gliel'ho detto, che la strada è lunga. Si sono sedute sulle boccette.
-> ponte_ghesk

=== ponte_ghesk
Ghesk: Io ho quattrocentododici buche da chiudere. Poi vado in pensione.
Maerin: Quanto ci vuole?
Ghesk: Con questo ginocchio, il resto della vita. Mi va benissimo.
-> (haldrek_resta) ponte_haldrek
-> ponte_lettera

=== ponte_haldrek
Haldrek ha un vecchio per braccio, e un gatto sullo zaino. Il gatto non è più in prova.
Haldrek: Al passo ci hanno detto due giorni. Con loro ne facciamo sei.
Maerin: Il panorama.
Haldrek: Il panorama. Senti, io cammino piano. Uno che cammina piano, di solito, lo si raggiunge.
Maerin: È un invito?
Haldrek: È un'andatura.
-> ponte_latte

=== ponte_lettera
Per Haldrek c'è solo un biglietto, sotto una bottiglia di latte. La scrittura è grande, come lo scudo.
«Siamo arrivati tutti. Griselka dice che il panorama è sopravvalutato. Qui serve gente che sappia quando è ora di cena.»
-> ponte_latte

=== ponte_latte
Dunnel ha rifatto il giro, casa per casa, e adesso è al ponte. Nella cassetta non ci sono più bottiglie. Ci sono lettere.
Dunnel: Di là c'è più gente che di qua. Il giro si è solo allungato.
Maerin: Che cosa scrivono?
Dunnel: Un po' di tutto. Drusk ha fatto quaranta porte, e vuole sapere come si scrive «cardine».
-> (rovo_ascoltato) latte_verde
-> latte_porta

=== latte_verde
Dunnel: E la capitana la casa se l'è rifatta. Piccola. La porta l'ha dipinta di verde.
Maerin: È chiusa?
Dunnel: Quando sono passato io, no. Fuori era freddo, e mi ha detto: entri.
-> latte_carri

=== latte_porta
Dunnel: E la capitana fa la guardia a quaranta porte tutte insieme. Dorme su una sedia. Dicono che dorme.
-> latte_carri

=== latte_carri
-> (carri_persi) latte_rape
-> ponte_erba

=== latte_rape
Dunnel: Ah, e un certo Tarrob chiede se qualcuno ha visto un materasso, andando giù per il fiume.
-> ponte_erba

=== ponte_erba
Quando la strada è vuota, Maerin resta seduta ancora un po'. Dall'altra parte del ponte l'erba si muove, e non c'è vento.
Anuun: Hai mangiato?
Maerin: Sì. Oggi non lo chiede nessun altro.
Anuun: I piccoli hanno trovato il tuo campanile. Ci cadono dentro.
Maerin: Apposta?
Anuun: Sempre.
Maerin ride. Poi smette, perché ha cominciato a tossire. Dura un bel po'.
Anuun si allontana di un passo. Poi di un altro. La nebbia si allontana con lei.
-> ponte_casa

=== ponte_casa
Anuun: A cena puoi venire quando vuoi. A dormire no.
Maerin: Questa era casa mia.
Anuun: Sì.
Maerin: Ed era casa vostra.
Anuun: Sì.
Per un po' guardano tutte e due l'acqua. Di qua c'è la valle, piena di luci. Di là c'è la strada, e la polvere dell'ultimo carro.
* «Vado a cercare Pikkin. Il registro è suo.» -> strada_pikkin
* «Stasera vengo a cena. Poi si vede.» -> strada_cena

=== strada_pikkin
~ verso_passo = si
Anuun: È lontano?
Maerin: Oltre i monti. Ma se scendono verso un prato, si voltano tutti a guardare. Li riconosco da quello.
Anuun: Tieni il cappello. Di là c'è il sole.
-> registro_fine

=== strada_cena
~ verso_prati = si
Anuun: Ti abbiamo tenuto il miele. I piccoli ci sono caduti dentro.
Maerin: Mi fermo poco.
Anuun: Anche lei diceva così. Togliti le scarpe, quando arrivi.
-> registro_fine

=== registro_fine
Prima di alzarsi, Maerin apre il registro di Pikkin. Di qua quelli che ci sono, di là quelli che mancano.
Per tutta la mattina ha spostato nomi da una pagina all'altra. Ne resta uno, e lo guarda a lungo, con la matita ferma.
Non è di qua. Non è di là.
Allora lo scrive in mezzo, sulla piega.
Poi bussa sul parapetto, tre volte. Dal ponte in giù, una dopo l'altra, le luci rispondono.
FINE: I prati tornano

=== strada_guado
~ strada = guado
Caldrecht ride, ma senza cattiveria.
Caldrecht: Metà. Hai idea di che cosa vale mezzo campo, a ottobre?
Maerin: No. Ma conosco gente che lo sa. Lo chiederò a loro, una porta alla volta.
Caldrecht: Non ti ringrazierà nessuno. Né di qua né di là.
Maerin: Non suonavo per farmi ringraziare.
Si riprende il registro e strappa una pagina bianca. In alto scrive due parole, una accanto all'altra. «Noi». «Noi».
Ulmgar: Posso venire?
Maerin: No. Sì. Non lo so. Cammina dietro, e non parlarmi.
Ulmgar raccoglie la borsa. Caldrecht li lascia andare. Dalla finestra li guarda attraversare il cortile, e poi chiama il capo delle guardie.
-> foglio_due

=== foglio_due
sfondo: bosco
# Capitolo 5: Noi e noi
Prima ora di luce, sulla strada che scende dalla torre. Maerin cammina con il foglio in mano. Sul foglio ci sono sempre due parole.
Haldrek: Metà. Per ora hai scritto il titolo.
Maerin: Devo capire dove passa la riga.
Haldrek: E dove passa?
Maerin guarda la valle. C'è un fiume che la taglia quasi nel mezzo, e un guado dove si incontrano tutte le strade.
Maerin: Lì. A destra noi, a sinistra loro. Nessuno suona, nessuno spegne.
Sirrel: E chi abita a sinistra?
Maerin: È quello che devo andare a chiedere.
-> (guerra) foglio_guerra
-> foglio_drusk

=== foglio_guerra
Haldrek: Ti sei accorta che ti diranno di no tutti?
Maerin: Finora mi hanno sempre detto di sì. E guarda dove siamo.
-> foglio_drusk

=== foglio_drusk
-> (drusk_con_noi) foglio_drusk_qui
-> foglio_guardie

=== foglio_drusk_qui
Drusk: A sinistra del fiume c'è Brannoth.
Maerin: Lo so.
Drusk: Volevo solo dirlo per primo.
-> foglio_guardie

=== foglio_guardie
Dietro di loro, sulla strada, c'è un rumore di stivali. Tanti, e vanno di corsa.
Sirrel: Il capo delle guardie. Caldrecht ci ha lasciati andare, ma non ha detto fin dove.
Haldrek: Vuole il foglio?
Sirrel: Vuole che non arrivi.
-> guardie_strada

=== guardie_strada
sfondo: bosco
Le guardie si ritirano verso la torre. Il capitano ha perso l'elmo, e torna indietro da solo a prenderlo. Nessuno glielo impedisce.
Strannoc: Metà, eh? E io che metà sono?
Maerin: Dove abita, capitano?
Strannoc: A Dunmarrow. Al mulino vecchio.
Maerin guarda il foglio. Il mulino sta giusto sulla riga.
Maerin: Non lo so ancora.
Strannoc: Quando lo sai, scrivimelo. A me non lo dice mai nessuno.
-> foglio_ulmgar

=== foglio_ulmgar
Si fermano a bere. Ulmgar si è seduto lontano, sotto un altro albero. Ha tirato fuori il pane, e ne ha messo da parte una metà precisa.
Haldrek: Posso portarglielo io, il resto.
Maerin: No. Ci vado io.
Va a sedersi vicino a lui. Per un po' mangiano tutti e due.
Ulmgar: Non ti chiedo di perdonarmi.
Maerin: Bene.
Ulmgar: Ti chiedo solo dove vuoi che mi metta.
* «Qui. Mi servi, e non mi va di fingere di no.» -> ulmgar_qui
* «Un passo indietro. Finché non te lo dico io.» -> ulmgar_dietro

=== ulmgar_qui
~ ulmgar_vicino = si
~ pieta + 1
Ulmgar: Va bene. Allora ti dico subito che hai sbagliato il fiume. A novembre si sposta di trenta passi.
Maerin tira fuori la matita.
-> foglio_skarth

=== ulmgar_dietro
~ ulmgar_dietro = si
Ulmgar annuisce. Raccoglie la borsa, e da quel momento cammina un passo indietro. Uno preciso. Lo misura.
-> foglio_skarth

=== foglio_skarth
~ guado_ardreth = 0
~ guado_skarth = 0
-> (skarth_con_noi) coppia_lite
-> (ardreth_con_noi) coppia_ardreth
-> riva_loro

=== coppia_lite
-> (ardreth_con_noi) coppia_lite_due
~ guado_skarth = si
-> riva_loro

=== coppia_lite_due
La lite scoppia la sera, davanti al fuoco, per una cosa da niente: chi si siede dove.
Ardreth: Ho camminato con lui fino alla torre perché era guerra. Questa come la chiami?
Maerin: Pace. Quando sarà finita.
Ardreth: Allora io alla pace mi devo sedere vicino a chi ha ucciso Ollin.
Skarth: Non vogliamo starle vicino nemmeno noi. Lei ride mentre conta.
Ardreth: Io non rido!
Skarth: Lo sappiamo. È peggio.
Nessuno dei due alza la voce. Haldrek toglie piano la pentola dal fuoco.
Skarth: Ne porti uno, al tavolo. L'altro lo mandi a casa. Scegli tu, che scegli sempre.
* «Ardreth, resta tu. Skarth, mi dispiace.» -> tiene_ardreth
* «Skarth, resta tu. Ardreth, mi dispiace.» -> tiene_skarth

=== tiene_ardreth
~ guado_ardreth = si
~ skarth_con_noi = 0
~ skarth_partito = si
Skarth: Ti dispiace. L'avevamo detto, che sono i peggiori.
Si alza. Dove era seduto resta una spina sola, piantata dritta. Non è una minaccia. È dove stava.
Ardreth: Non ti ringrazio.
Maerin: Non l'ho fatto per te.
-> riva_loro

=== tiene_skarth
~ guado_skarth = si
~ ardreth_con_noi = 0
~ ardreth_partita = si
Ardreth si allaccia l'elmo. Le ci vuole un po', perché le mani non trovano la fibbia.
Ardreth: Hai ragione tu. La pace si fa con quello che ti ha fatto del male. Io non sono capace.
Maerin: Ardreth…
Ardreth: Non è un rimprovero. Vado a casa. A guardare che nessuno ci entri.
-> riva_loro

=== coppia_ardreth
~ guado_ardreth = si
Ardreth: Quando ti siedi al tavolo con loro, io sto in piedi. Dietro. Con l'elmo.
Maerin: Va bene.
Ardreth: Se ce n'è uno con le spine, esco.
-> riva_loro

=== riva_loro
sfondo: bosco
Notte, sulla riva sinistra. Per parlare con la Bruma bisogna trovarla prima che lei trovi te. Maerin ha appeso un lume a un ramo, e aspetta.
Sirrel: E se vengono quelli sbagliati?
Maerin: Vengono sempre anche quelli sbagliati. Bisogna che resti qualcuno in piedi quando arrivano gli altri.
-> lume_riva

=== lume_riva
sfondo: bosco
Quando i lupi se ne sono andati, sul lume c'è una fila di luci piccole, sedute come passeri.
In fondo alla fila ce n'è una più grande. Ha un cappello di paglia.
Anuun: Togliti le scarpe, che bagni tutto.
Maerin guarda per terra. Poi lei. Quella voce l'ha sentita prima di imparare a parlare.
Maerin: Chi sei?
Anuun: Siamo Anuun. La voce era di Elowis. Ce l'aveva prestata. Tu sei quella che voleva portarci su.
Maerin: Sono sua figlia.
Anuun: Sì. Hai le sue spalle. Hai mangiato?
-> lume_meta

=== lume_meta
Maerin non riesce a rispondere subito. Apre il foglio, e lo mette vicino al lume.
Maerin: Vi voglio dare metà.
Anuun: Metà di che cosa?
Maerin: Della valle.
Le luci si parlano fra loro. Sembra il rumore di una cucina, sentito da un'altra stanza.
Anuun: Tu entri in casa di uno, ci stai trecento anni, e poi gli offri il corridoio.
Maerin: Lo so.
Anuun: È gentile, eh. Nessuno ci aveva mai offerto il corridoio.
* «È quello che posso farmi dare. Non è quello che è giusto.» -> lume_vero
* «Se chiedo tutto, non mi danno niente.» -> lume_pratico

=== lume_vero
~ ascolto + 1
~ detto_giusto = si
Anuun: Ecco. Così va meglio. Non è giusto, e lo sappiamo tutti e due. Adesso possiamo parlare.
-> lume_nona

=== lume_pratico
~ detto_pratico = si
Anuun: Anche lei faceva i conti. Poi si arrabbiava, e li strappava. Tu non li strappi?
Maerin: Io no.
Anuun: Peccato. O per fortuna. Vedremo.
-> lume_nona

=== lume_nona
Anuun: Noi vogliamo una cosa sola. La campana grande, sottoterra. Fonda.
Maerin: E la gente vorrà una cosa sola anche lei: che non torniate di qua.
Anuun: Allora siamo d'accordo. Non si fida nessuno.
Maerin scrive. Sotto le due parole ce ne sono altre due: «campana, sepolta». È il primo articolo.
Quando alza gli occhi, sul ramo è rimasta una luce sola. Tiene il cappello.
Anuun: Copriti. E torna quando hai tutti i nomi.
-> porta_prima

=== porta_prima
sfondo: villaggio
# Capitolo 6: Una porta alla volta
~ porte = 0
Aldervane. Maerin comincia da casa sua, perché le sembra più facile. Si sbaglia.
Mastra Angrith: Aldervane sta a destra. Quindi noi non diamo niente.
Maerin: Voi date la campana.
Mastra Angrith: Quale campana? Me l'hanno rubata!
Maerin: Quando torna. Non la riappendete. Mai più.
Nella bottega di Angrith c'è silenzio. Il martello è ancora in aria.
Mastra Angrith: E se di notte viene uno con le spine?
Maerin: Suoni la pentola. Quella serve solo per svegliare.
Jorrin: E se il pane non basta?
Maerin: Non basterà. I campi di là del fiume erano nostri.
-> porta_jorrin

=== porta_jorrin
Jorrin: Quanto pane in meno?
Maerin: Una pagnotta ogni quattro. Per sempre.
Nonna Yrsel posa sul tavolo una pagnotta. La taglia in quattro. Prende un quarto e lo mette fuori dalla finestra, sul davanzale, dalla parte del bosco.
Nonna Yrsel: Così ci abituiamo.
Mastra Angrith: Io firmo per ultima. Se firmano tutti gli altri.
Maerin: È quello che mi diranno tutti gli altri.
-> citta_porte

=== citta_porte
sfondo: villaggio
Sera ad Aldervane. Nel campanile il gancio è vuoto, e qualcuno ci ha appeso ad asciugare le calze.
Domani tocca a Dunmarrow. Il mulino sta sulla riga: mezza macina di qua, mezza di là.
-> mulino_riga

=== mulino_riga
sfondo: villaggio
Il mulino è salvo. Le pale girano ancora, e buttano acqua da tutte e due le parti.
Tarrob: Io ho campi a destra e casa a sinistra. O casa a destra e campi a sinistra, dipende da come tieni il foglio.
Maerin: La casa la perdi. I campi restano tuoi.
Tarrob: Ci sono nato, in quella casa. Mio padre c'è morto. Mia moglie ha dipinto le finestre di giallo, per farmi arrabbiare.
Maerin: Sì.
Tarrob: E in cambio che cosa mi dai?
* «Niente. Tuo nipote dorme con la finestra aperta.» -> tarrob_niente
* «Il mulino. Metà farina a te, metà sul davanzale.» -> tarrob_mulino

=== tarrob_niente
~ tarrob_niente = si
~ ascolto + 1
Tarrob: Non ho nipoti.
Maerin: Hanneth ne ha quattro. Puoi prestarti.
Tarrob si gratta la testa. Poi scrive il suo nome. Preme così forte che buca la carta.
-> mulino_haldrek

=== tarrob_mulino
~ tarrob_mulino = si
Tarrob: E loro che cosa se ne fanno, della farina?
Maerin: Non lo so. Non gliel'ha mai chiesto nessuno. Magari gli piace.
Tarrob: Magari gli piace.
Lo ripete due volte, come se fosse una barzelletta che gli entra piano. Poi firma.
-> mulino_haldrek

=== mulino_haldrek
~ porte + 1
Haldrek: Due nomi, e un buco.
Maerin: Il buco vale.
La mattina dopo passano davanti alla casa di Tarrob. Sta staccando le finestre gialle dai cardini, una alla volta. Le porta via con sé.
-> miniera_loro

=== miniera_loro
sfondo: monte
La miniera sta tutta a sinistra. Quando arrivano, davanti all'ingresso c'è già una riga di picconi, e dietro i picconi c'è gente.
Thessik: Prima di parlare, sai fare i conti? Qui siamo in ottanta. Senza miniera, siamo ottanta che non mangiano.
Maerin: Lì dentro dormivano in migliaia.
Thessik: Lo so. Ho visto i buchi. Li ho visti per undici anni, e la sera tornavo a casa e mangiavo.
Haldrek: E allora perché i picconi?
Thessik: Non sono per voi. Guardate là dietro.
Dalla galleria escono degli uomini con la giacca del consiglio. Portano via le casse di bronzo, quelle buone. E qualcuno ha acceso una miccia.
-> galleria_bassa

=== galleria_bassa
sfondo: monte
La miccia si è spenta a due palmi dalla polvere. Thessik la tiene ancora in mano. Non riesce ad aprire le dita.
Thessik: Volevano farla crollare. Con dentro i miei.
Maerin: Così non se la prendeva nessuno.
Thessik: Ecco come la pensa il consiglio. O tutta, o niente.
Le apre le dita una alla volta. Poi, con la stessa mano, prende la matita.
Thessik: Firmo. Ma l'ultima squadra esce con la testa alta e gli stivali ai piedi. Scrivilo.
~ porte + 1
Sul foglio finisce scritto «con gli stivali». È il quarto articolo.
* Chiedile di venire con voi. -> thessik_viene
* Lasciala alla sua gente. -> thessik_resta

=== thessik_viene
~ thessik_con_noi = si
Thessik: A fare che cosa?
Maerin: A dire quello che hai detto adesso. A me non credono: io non ho perso ancora niente.
Thessik guarda la galleria. Poi si carica la scure in spalla.
Thessik: Mia figlia mi ammazza. Va bene.
-> porta_bosco

=== thessik_resta
~ thessik_rimasta = si
Thessik: Vado a dirlo agli altri. Mi servirà tutto il giorno, e una bottiglia.
Maerin: Mi dispiace.
Thessik: Dillo a dicembre. A dicembre sarà più vero.
-> porta_bosco

=== porta_bosco
sfondo: bosco
La segheria sta sulla riga come il mulino. Bodrik ha già finito di leggere, e non ha ancora finito di arrabbiarsi.
Bodrik: Il bosco resta in piedi. Tutto. E io con che cosa la mando avanti, una segheria? Con i rami caduti?
Sirrel: Ne cadono tanti.
Bodrik: Ah, lei lo sa. Lei ci vive.
Sirrel: Non più. La mia casa sta a sinistra.
Bodrik si ferma. Maerin guarda il foglio. È vero: il bosco di Ellwen è tutto dall'altra parte. Non ci aveva pensato.
Maerin: Sirrel. Perché non me l'hai detto?
Sirrel: Perché me lo avresti spostato, quel pezzo. E poi avresti dovuto spostarli tutti.
-> bosco_firma

=== bosco_firma
~ sirrel_senza_casa = si
~ porte + 1
Bodrik guarda Sirrel a lungo. Prende la matita, che nelle sue mani sembra uno stecchino.
Bodrik: Rami caduti. Che vergogna. Mio nonno mi viene a cercare di notte.
Firma. Poi va nel magazzino, e torna con quattro assi piallate.
Bodrik: Per la casa nuova. Due piani, se conti il ramo.
Sirrel non dice niente. Le prende. Sono pesanti, e non si fa aiutare.
-> porta_brannoth

=== porta_brannoth
sfondo: villaggio
L'ultima è Brannoth. Sta a sinistra, tutta intera. Non c'è modo di girare il foglio.
Fra le case bruciate hanno già rimesso su quattro muri. Si sente martellare. Qualcuno fischia.
-> (drusk_con_noi) brannoth_drusk
-> brannoth_nyssel

=== brannoth_drusk
Drusk si è fermato in mezzo alla strada. Guarda i muri. Uno è il suo.
Drusk: La prima cosa che ti ho detto è stata: non mi mandi via anche tu. Te lo ricordi?
Maerin: Sì.
Drusk: E tu che cosa mi hai risposto?
Maerin non dice niente, perché tutti e due lo sanno.
* «Ho sbagliato a promettertelo. Te lo chiedo lo stesso.» -> drusk_chiesto
* «Posso spostare la riga. Brannoth resta nostra.» -> drusk_riga

=== drusk_chiesto
~ drusk_con_noi = 0
~ drusk_partito = si
~ brannoth_data = si
Drusk: Almeno lo dici in faccia.
Si slega dalla cintura la scure, quella buona. La pianta nel muro nuovo, il suo, fino al manico.
Drusk: Chi entra qui dopo, fosse anche una nuvola, sappia che c'era una casa.
Se ne va lungo la strada senza voltarsi. Nyssel gli corre dietro per un pezzo, poi torna.
-> brannoth_nyssel

=== drusk_riga
~ brannoth_nostra = si
Maerin prende la matita, e la riga fa una curva. È brutta. Sembra un gomito.
Sirrel guarda la curva. Poi guarda le quattro assi che porta in spalla, da ieri. Non dice niente nemmeno adesso.
Drusk: Grazie. Io… grazie.
Maerin: In cambio gli devo dare qualcos'altro. Le mele. Tutta la collina delle mele.
Nyssel: Le mele!
Drusk: Le mele si comprano.
-> brannoth_mele

=== brannoth_mele
Nyssel: Le mele erano di tutti!
Drusk la prende per mano. Lei lo segue, ma tiene l'altro braccio lungo, dalla parte della collina.
~ porte + 1
-> notte_inquieta

=== brannoth_nyssel
~ brannoth_data = si
Nyssel: Quindi hanno ragione le nuvole, e noi torto?
Maerin: No. Hanno ragione tutti e due. È per questo che fa così schifo.
Nyssel: Hai detto schifo.
Maerin: Sì.
Nyssel ci pensa. Tira su la capra, che è cresciuta e non ci sta più in braccio.
Nyssel: La capra non sa leggere. Se passa di là a mangiare, che cosa le fanno?
Maerin: Le tolgono le scarpe.
Nyssel: Non ha le scarpe!
Maerin: Allora non c'è problema.
Nyssel non ride. Però scrive il suo nome. Ci mette la capra, accanto, disegnata. È il nome più grande del foglio.
~ porte + 1
-> notte_inquieta

=== notte_inquieta
sfondo: villaggio
Quella notte, a Brannoth, i cani cominciano ad abbaiare. Tutti dalla stessa parte: la strada del consiglio.
Haldrek: Torce. E dall'altra parte del fiume, luci con le spine. Arrivano insieme?
Sirrel: Arrivano uguali. Non è insieme.
Maerin: Vogliono il foglio. Tutti e due.
-> casa_nyssel

=== casa_nyssel
sfondo: villaggio
La mattina ha un colore di latte. Per terra ci sono spine e torce, mescolate. Nessuno sa più chi ha acceso che cosa.
Nyssel: Il foglio!
Il foglio è a pezzi. Un angolo ce l'ha la capra. Lo sta masticando piano, con interesse.
Haldrek: Era quello con le firme?
Maerin: Sì.
Prende un foglio nuovo. In alto scrive di nuovo due parole: «Noi». «Noi». Poi guarda la strada. Sono cinque porte.
Maerin: Le rifacciamo. Tutte.
Haldrek: E se questa volta dicono di no?
Maerin: Questa volta sanno già dove firmare.
-> due_parti

=== due_parti
sfondo: villaggio
# Capitolo 7: Da due parti
Al guado, nove giorni dopo. Le firme ci sono, su un foglio nuovo. Sono venute un po' più storte.
In mezzo al fiume hanno costruito un tavolo. Sta su quattro pali. Metà è asciutto, metà è bagnato, e si sono messi d'accordo che va bene così.
Haldrek: Domani arrivano tutti. Le due parti si siedono, tu leggi, loro firmano, e la nona va sottoterra.
Maerin: Dove sta la nona, adesso?
Haldrek: Sul carro del Reggente. Ha detto che la porta lui. Ha scritto: «Sono curioso.»
-> due_ospiti

=== due_ospiti
-> (guado_skarth) ospite_skarth
Hessur arriva la sera, da solo, camminando sull'acqua bassa. Le spine gli fanno intorno dei cerchi piccoli.
Hessur: Siamo quelli che non firmano.
Maerin: Lo so. Volete la torre, i campi, tutto.
Hessur: Vogliamo che non ci sia una riga. Quando c'è una riga, si fa la guerra per spostarla.
Maerin: E senza la riga?
Hessur: Senza la riga la guerra si finisce.
Se ne va com'è venuto. Dove ha camminato, l'acqua resta ferma per un pezzo.
-> due_messo

=== ospite_skarth
Skarth: Stasera vengono i miei. Quelli che erano i miei. Hessur li ha contati, e gli bastano.
Maerin: Per fare che cosa?
Skarth: Per tornare indietro. Vogliono la valle di prima. Noi gli abbiamo detto: quella valle non c'è più, neanche per noi.
Maerin: E lui?
Skarth: Ha detto che parliamo come una donna di ferro. Era un insulto. Poi ci abbiamo pensato.
-> due_messo

=== due_messo
Più tardi arriva anche un messo, a cavallo. Posa sul tavolo un biglietto, dalla parte asciutta.
Messo: Il consiglio informa che chi firma domani è un traditore, da una parte e dall'altra.
Maerin: Anche dall'altra?
Messo: Hanno detto di scrivere così. È per essere giusti.
-> citta_guado

=== citta_guado
sfondo: bosco
Notte prima della firma. Sulle due rive ci sono dei fuochi. Quelli di là non sono proprio fuochi, ma tengono compagnia lo stesso.
-> (thessik_con_noi) guado_thessik
-> tavolo_acqua

=== guado_thessik
Thessik: Mia figlia mi ha dato il suo cucchiaio, da tenere nella tasca. Dice che porta fortuna a chi mangia fuori casa.
-> tavolo_acqua

=== tavolo_acqua
sfondo: bosco
Il tavolo ha una gamba sola in meno, e qualcuno l'ha sostituita con una lancia. Regge.
Haldrek: Da quella parte erano i Rovi. Da quella parte le guardie. Per un momento si sono trovati faccia a faccia, e si sono guardati.
Sirrel: E poi?
Haldrek: Poi sono tornati tutti a colpire noi. Gli dev'essere sembrato più semplice.
-> tavolo_ulmgar

=== tavolo_ulmgar
Ulmgar passa da un ferito all'altro. Fascia un soldato. Poi si inginocchia davanti a uno dei Rovi, e si ferma, con la benda in mano.
Ulmgar: Non so dove si mette.
Spina: Neanche noi. Mettila e basta.
Maerin guarda la scena da lontano. Ha una mano sulla bocca, e non sa bene perché.
-> (ulmgar_dietro) ulmgar_avanti
-> tavolo_consiglio

=== ulmgar_avanti
Quando Ulmgar torna, si mette al suo posto: un passo indietro.
Maerin: Ulmgar. Basta così.
Ulmgar: Basta come?
Maerin: Vieni avanti. Non riesco a parlarti, se sei sempre lì dietro.
Lui fa il passo. È corto, e gli viene male, come quando si scende uno scalino che non c'è.
-> tavolo_consiglio

=== tavolo_consiglio
Sirrel: Il carro della nona è fermo al ponte vecchio. Maelvorn ha tolto i cavalli. Ha detto che da lì non si muove.
Haldrek: E il Reggente?
Sirrel: È seduto sul carro. Lo hanno legato alla campana. Non sembra scontento: leggeva.
Maerin: Senza la nona non firma nessuno. È il primo articolo.
-> carro_nona

=== carro_nona
sfondo: bosco
Caldrecht è ancora legato. Prima di farsi slegare finisce la pagina.
Caldrecht: Il tuo trattato. Me ne hanno fatto avere una copia. All'articolo sei c'è una virgola che costerà una guerra, fra cent'anni.
Maerin: La tolgo?
Caldrecht: No. Lasciala. Fra cent'anni avranno bisogno di litigare per una virgola. È già un progresso.
Haldrek taglia la corda. Caldrecht si massaggia i polsi. Dalla campana, dietro la sua schiena, bussano.
-> caldrecht_vaso

=== caldrecht_vaso
Caldrecht: Ho sentito bussare tutta la notte. Ho provato a rispondere, a un certo punto. Tre colpi. Che cosa vuol dire?
Maerin: Sono qui.
Caldrecht: Ah. E io ho continuato a dirlo fino all'alba. Chissà che cosa ha pensato.
Dal carro si vede la strada. Verso la torre c'è una carrozza piccola, chiusa, che si allontana in fretta. Dietro il vetro c'è un vecchio magrissimo.
Maerin: Chi è?
Caldrecht: Il consigliere anziano. Dice di avere fatto lui la prima riga, trecento anni fa. Era una battuta, credevo. Lui non fa battute.
* Fermalo. -> vecchio_ferma
* Lascialo andare. Domani si firma. -> vecchio_via

=== vecchio_ferma
~ vecchio_fermato = si
La carrozza va piano, perché il vecchio vuole che il bicchiere non si rovesci. La raggiungono a piedi.
Primo Campanaro: Voi siete quelli della metà. Io ne avevo proposto un terzo. Avevano detto di sì! Mi avevano dato anche il latte.
Maerin: E poi?
Primo Campanaro: Poi ho perso mia figlia nella nebbia, e ho battuto su una pentola per farmi sentire. Si sono spenti in venti. Il giorno dopo ne ho battuta una più grande.
Maerin: E sua figlia?
Primo Campanaro: È tornata da sola. La tenevano per mano. Non l'ho mai detto a nessuno.
Beve l'ultimo sorso, guarda il bicchiere vuoto e glielo porge. Pesa più di quanto dovrebbe.
-> firma_mattina

=== vecchio_via
~ vecchio_scappato = si
La carrozza passa la curva. Sul bordo della strada ha lasciato un bicchiere, in piedi, ben pulito. Dentro c'è ancora un dito di luce.
Sirrel lo prende, lo rovescia sull'erba, e aspetta. La luce resta lì un momento. Poi attraversa la strada, da sola, e va a sinistra.
-> firma_mattina

=== firma_mattina
sfondo: bosco
# Capitolo 8: Metà campo
Al guado. Il tavolo è pronto. Piove un poco, da tutte e due le parti.
Haldrek: Ci sono tutti. Anche quelli che dicevano di no. Soprattutto loro.
A destra ci sono tre villaggi, con i cappelli in mano. A sinistra ci sono Anuun, un centinaio di luci, e uno spazio vuoto dove non è voluto venire nessuno.
-> (guado_skarth) firma_skarth
-> (guado_ardreth) firma_ardreth
-> firma_buca

=== firma_skarth
Nello spazio vuoto va a mettersi Skarth. Solo. Occupa pochissimo posto.
-> firma_buca

=== firma_ardreth
Ardreth sta in piedi dietro Maerin, con l'elmo, come aveva detto. Nello spazio vuoto non guarda mai.
-> firma_buca

=== firma_buca
Maerin: Manca una cosa. La buca.
Kessrin: Per la nona? L'ho misurata io. Sei metri. Là, in mezzo, sulla riga.
Maerin: Kessrin! Che cosa ci fai qui?
-> (kessrin_con_noi) buca_kessrin
Kessrin: Mi hanno detto che c'era da rompere qualcosa. Poi ho visto che era da seppellire. Va bene anche quello.
~ kessrin_con_noi = si
-> buca_scavo

=== buca_kessrin
Kessrin: Scavo da stanotte. Non dormivo. Quando avrò finito, avrò messo sottoterra tutto quello che so fare. Fammi compagnia.
-> buca_scavo

=== buca_scavo
Haldrek si è tolto lo spallaccio. Anche Bodrik scava, e Tarrob, e una fila di luci che sposta la terra un granello per volta.
Sirrel: Fermi. Sentite?
Non è un rumore. È che le luci si sono abbassate tutte, nello stesso momento, come erba.
Haldrek: Dal ponte arriva il consiglio, con quello che gli resta. E dai monti…
Maerin: E dai monti Hessur, con quello che gli resta. Finite di scavare. Non smettete, qualunque cosa succeda.
-> buca_grande

=== buca_grande
sfondo: bosco
Quando torna il silenzio, la buca è profonda sei metri e un palmo. Nessuno ha smesso.
Le funi sono pronte. La nona dondola sopra il buco. Da dentro bussano, piano.
Maerin: Aspettate.
Appoggia la mano sul bronzo. Poi l'orecchio.
Maerin: C'è qualcuno, qui dentro. Se la seppelliamo così…
Kessrin: Si può forare. Un buco piccolo, in alto. Ma allora non è più intera, e nel patto c'è scritto «intera».
Anuun: Chi l'ha scritto?
Maerin: Io.
Anuun: E allora scrivi meglio.
* Fora il bronzo, davanti a tutti. -> nona_forata
* Chiedi prima alle due rive. -> nona_chiesta

=== nona_forata
~ nona_forata = si
Maerin toglie una parola dal foglio. Kessrin appoggia lo scalpello, e chiude gli occhi. Un colpo solo.
-> nona_esce

=== nona_chiesta
~ nona_chiesta = si
~ ascolto + 1
Ci mettono un'ora. Alzano la mano, abbassano la mano, discutono. A destra qualcuno grida che è un trucco. A sinistra anche.
Poi una mano piccola si alza, poi un'altra, poi delle luci. Non sono tutte. Sono una in più della metà.
Kessrin appoggia lo scalpello. Un colpo solo.
-> nona_esce

=== nona_esce
Dal buco esce una luce sola, stropicciata, come una che si è addormentata sul divano. Guarda in giro. Va da Maerin.
Luce: Le avete dato la cena?
Maerin: A chi?
Luce: Alla bambina. Elowis ha detto: torno prima di cena.
Maerin si siede per terra, nel fango. Haldrek guarda da un'altra parte. Ulmgar no: Ulmgar guarda, stavolta.
Maerin: Sì. Me l'hanno data. Qualcuno me l'ha data.
La luce sembra contenta. Va verso sinistra. A metà del fiume si ferma, torna indietro, e le sistema il colletto. Poi va.
-> firma_vera

=== firma_vera
La nona scende. Ci mette molto. La terra le cade addosso, e lei suona un poco, a ogni palata, sempre più piano.
Alla fine c'è solo terra. Una donna ci pianta un cavolo, per abitudine.
Maerin legge il foglio ad alta voce. Sono undici articoli. Nessuno applaude.
A destra firmano con la matita. A sinistra, una per una, le luci si posano sulla carta. Resta un segno tondo, un po' bruciato.
-> firma_ultimo

=== firma_ultimo
Mancano due righe, in fondo: chi ha perso di più, da una parte e dall'altra.
-> (guado_skarth) ultimo_skarth
-> (guado_ardreth) ultimo_ardreth
Per la destra firma Nonna Yrsel, che ha perso tre cognate e un campanile. Per la sinistra Anuun, che non dice che cosa ha perso.
-> patto_notte

=== ultimo_skarth
Skarth si china. Ci mette molto, a trovare un punto dove la spina non buchi il foglio.
Skarth: E la donna di ferro?
Maerin: Non è venuta.
Skarth: Lasciale la riga. Vuota. Noi facciamo così, con chi manca.
-> patto_notte

=== ultimo_ardreth
Ardreth si toglie l'elmo. Guarda lo spazio vuoto, dall'altra parte del tavolo. Aspetta un momento, come se qualcuno potesse ancora arrivare.
Ardreth: Non per perdonare. Scrivilo.
Sul foglio finisce scritto «Non per perdonare». È il dodicesimo articolo. Ardreth firma sotto quello, e solo quello.
-> patto_notte

=== patto_notte
sfondo: bosco
Restano da mettere i sassi. Sono bianchi, e ce ne vogliono quattromila. Le due parti li portano a mano, ognuna dalla propria.
Haldrek: Ultima notte che si può passare senza chiedere permesso.
Sirrel: E ultima notte per chi non lo vuole chiedere.
Dal buio, sulle due rive, si alzano insieme i torcioni e le spine. Non sono molti. Sono quelli a cui la guerra era rimasta tutta in mano.
-> sassi_bianchi

=== sassi_bianchi
sfondo: bosco
L'ultimo sasso lo mette Maerin. Poi si raddrizza, e si accorge che è dalla parte sbagliata: a sinistra.
Haldrek: Devi chiedere permesso.
Maerin: A chi?
Anuun: A noi. Ti serve qualcosa?
Maerin: Vorrei tornare a casa.
Anuun: Passa pure. Copriti.
Maerin scavalca il muretto. Le arriva al ginocchio. È la cosa più alta che abbia mai scavalcato.
-> anno_meta

=== anno_meta
sfondo: villaggio
Un anno dopo. Aldervane. Il pane è più piccolo. Il fornaio lo fa della stessa forma di prima, e la gente gli dice sempre: è più piccolo.
Dei lampioni ne resta acceso uno, a olio, e puzza. Di notte si va a letto presto. Sono nati undici bambini.
-> (brannoth_nostra) anno_mele
-> anno_brannoth

=== anno_mele
A Brannoth hanno rifatto i tetti. In autunno, da sotto, si vedono le mele cadere sulla collina, dall'altra parte. Nessuno le raccoglie. Fanno un profumo che non finisce più.
Drusk ha messo una panca, davanti a casa, girata dall'altra parte.
-> anno_sirrel

=== anno_brannoth
A Brannoth c'è una scure piantata in un muro. Ci è cresciuta sopra dell'erba, chiara, che di notte fa un po' di luce. Il resto del villaggio non c'è più.
-> anno_drusk

=== anno_drusk
-> (drusk_partito) anno_drusk_lettera
-> anno_sirrel

=== anno_drusk_lettera
Drusk ha scritto una volta, dalla pianura. Una riga: «Qui la terra è grassa. Non è la mia.» Nyssel la tiene sotto il cuscino.
-> anno_sirrel

=== anno_sirrel
Sirrel ha una casa nuova, con quattro assi piallate benissimo e tutto il resto storto. Dalla finestra vede il suo bosco. Non ci va mai. Dice: domani.
Ulmgar cura chi viene, dalle due parti, in una stanza con due porte. La tisana la fa ancora. Maerin ogni tanto la beve.
-> anno_lite

=== anno_lite
Al mercato c'è stata una lite per una capra che aveva mangiato di là. Si sono riuniti in sessanta. È durata due giorni. Alla fine la capra ha pagato con il latte.
Mastra Angrith: Era meglio quando c'era la campana.
Nonna Yrsel: Era meglio per chi?
Mastra Angrith: Per la capra.
-> anno_muro

=== anno_muro
sfondo: bosco
Sera. Maerin fa il giro della riga, come tutte le sere, a controllare i sassi. Haldrek le cammina di fianco, dalla parte del fiume.
Haldrek: Ne manca uno.
Maerin: L'avrà preso qualche ragazzino.
Più avanti, seduta sul muretto, c'è una bambina. Non è di Aldervane, Maerin non sa di chi è. Ha un sasso bianco in mano.
Dall'altra parte, alla stessa altezza, c'è una luce. È piccola. Ha anche lei qualcosa in mano, o in quello che ha: una mela.
Non parlano. Non si muovono. Si guardano, e basta. Ognuna sembra aspettare che l'altra faccia qualcosa.
Haldrek: Dovremmo dirle di scendere. È contro l'articolo tre.
Maerin: Sì.
Si siedono sull'erba, un po' lontano. Aspettano. Nessuno dei due si alza a dirglielo.
FINE: Metà campo

=== strada_rivolta
~ strada = rivolta
Caldrecht: In piazza. E credi che ti ringrazieranno?
Maerin: Credo che abbiano diritto di saperlo. Ulmgar, quel foglio. C'è una copia?
Ulmgar: Nel terzo cassetto. Con la mia firma.
Maerin la prende. Quando arrivano ad Aldervane è ancora notte, e il campanile è vuoto.
Maerin stacca la pentola di rame dalla porta e sale lo stesso. La batte finché non si accendono tutte le finestre.
Jorrin: Maerin! Che cosa succede? È la Bruma?
Maerin: No, Jorrin. Siamo noi.
La piazza è piena. Ci sono Angrith, Nonna Yrsel, i bambini in coperta. Maerin alza il foglio alla luce del lampione.
Maerin: Mi chiamo Maerin. Per nove anni ho suonato l'ottava campana. Adesso vi dico che cosa ho fatto.
-> piazza_notte

=== piazza_notte
sfondo: villaggio
# Capitolo 5: Una pentola in piazza
Il lampione fa un rumore piccolo. Maerin si accorge di averlo proprio sopra la testa, con quello che c'è dentro.
Maerin: Questo foglio ha il timbro del consiglio. Dice che mia madre l'ha presa la Bruma.
Mastra Angrith: Lo sappiamo, Maerin. Abbiamo cercato per tre giorni. C'era lo scialle.
Maerin: Lo scialle l'hanno messo lì loro. Dopo. L'avevano portata alla torre, e le hanno fatto domande per tutta la notte.
Nella piazza nessuno si muove. Una bambina chiede: e la mattina? Sua madre le mette una mano sulla testa.
Ulmgar: È vero. Il foglio l'ho scritto io. Lo scialle l'ho portato io.
Lo dice piano, ma lo sentono tutti. Nonna Yrsel, che gli deve la vita di tre nipoti, si sposta di un passo.
-> piazza_perche

=== piazza_perche
Jorrin: Ma perché? Che cosa voleva sapere, il consiglio?
Ecco la domanda. Maerin l'ha preparata per tutta la strada, e adesso che è arrivata le sembra diversa.
Maerin: Aveva scoperto che ci mentono. Le campane le hanno rubate loro, i lampioni li hanno venduti loro. E la paura ce la fanno pagare.
Mastra Angrith: E la Bruma?
Haldrek guarda Maerin. Aspetta.
Maerin: La Bruma dopo. Una cosa per volta.
-> piazza_dopo

=== piazza_dopo
~ bruma_rimandata = si
Mastra Angrith sale sul bordo della fontana. È la prima volta che qualcuno la vede alzarsi senza un attrezzo in mano.
Mastra Angrith: Io a quelli là ho pagato la tassa sulla nebbia per ventisei anni. Ventisei! Quanto fa?
Nonna Yrsel: Un tetto nuovo. E una mucca.
Mastra Angrith: Rivoglio la mucca!
Qualcuno ride. Poi non ride più nessuno, e il rumore resta lo stesso. È gente che va a casa a prendere le cose.
-> (ardreth_con_noi) ardreth_piazza
-> piazza_torce

=== ardreth_piazza
Ardreth è rimasta ferma, sotto il portico, con l'elmo sotto il braccio.
Ardreth: Quelli che arriveranno domattina li ho addestrati io. So come si chiamano. Uno ha paura del buio.
Maerin: Hanno ucciso mia madre, Ardreth.
Ardreth: Loro no. Loro avevano nove anni.
Maerin: E allora vieni con noi, e diglielo tu.
Ardreth: Se mi vedono qui, qualcuno cambia parte e qualcuno no. Poi si ammazzano fra di loro. Io ho giurato di riportarli a casa. Tutti.
Si mette l'elmo. Le riesce al primo tentativo, e sembra che le dispiaccia.
~ ardreth_con_noi = 0
~ ardreth_contro = si
Ardreth: La prossima volta che ci vediamo, colpisci alla gamba. È la destra, quella che cede.
-> piazza_torce

=== piazza_torce
~ ardreth_contro = si
Il cielo comincia a schiarire. Sulla strada nord c'è una fila di torce che va al passo.
Haldrek: Sono arrivati presto.
Maerin: O qualcuno, qui, è corso ad avvisarli.
Haldrek: Anche. Vuoi sapere chi?
Maerin: No. Domani sarà arrabbiato anche lui.
-> piazza_alba

=== piazza_alba
sfondo: villaggio
I soldati si sono fermati. Il primo ha posato la lancia perché ha riconosciuto suo zio. Gli altri l'hanno posata perché l'aveva posata lui.
Soldato: Ci hanno detto che eravate ammalati. Che era una cosa della nebbia, e che gridavate.
Mastra Angrith: Io grido sempre. Entra, che c'è la zuppa.
Entrano in undici. Altri tornano indietro, di corsa, e c'è chi vuole inseguirli.
* «Lasciateli andare. Che lo raccontino.» -> soldati_andare
* «Prendeteli. Non deve saperlo nessuno, non ancora.» -> soldati_presi

=== soldati_andare
~ pieta + 1
~ soldati_andati = si
Haldrek: Stasera alla torre sapranno tutto.
Maerin: Bene. Così stanotte non dormono neanche loro.
-> copie_scritte

=== soldati_presi
~ soldati_presi = si
Li riportano in piazza legati con le corde del bucato. Uno piange. Avrà sedici anni.
Haldrek: Dove li mettiamo?
Maerin: Nel campanile. È vuoto.
Appena l'ha detto le sembra strano, ma non riesce a capire che cosa.
-> copie_scritte

=== copie_scritte
A mezzogiorno, in casa della Nonna, scrivono in quattordici. Copiano il foglio, e sotto aggiungono una riga: «Non è vero». Ulmgar le firma tutte.
Nonna Yrsel: «Sorpresa nel sonno dalla nebbia». Elowis! Quella non dormiva mai. Bastava chiederlo a me.
Ulmgar: Lo sapevo, quando l'ho scritto. Speravo che qualcuno se ne accorgesse.
Jorrin: Sette paesi, sette copie. Le porto io! Corro veloce.
Maerin: Le portiamo insieme. Sulla strada ci sarà già qualcuno che le vuole.
-> copie_strada

=== copie_strada
sfondo: monte
Le copie sono passate. Una l'ha presa un pastore, una il lattaio, che la legge ad alta voce alle mucche.
Dunnel: «Non è vero». Ferma, Bianca. Non dico a te. È scritto qui.
Sirrel: Ellwen l'ha già appesa a un albero. Al mulino l'hanno inchiodata sulla porta.
Haldrek: E Brannoth?
Sirrel: A Brannoth non c'è più una porta. L'hanno inchiodata a un muro.
Dalla valle sale un suono. Non sono campane: le campane non ci sono più. Sono pentole. Prima una, poi dieci, poi non si contano.
Maerin: Sono arrabbiati.
Haldrek: Sì.
Maerin: È bello.
Haldrek non risponde subito. Ascolta le pentole. Ha già sentito quel rumore, una volta, dall'altra parte di un muro.
-> rivolta_fucine

=== rivolta_fucine
sfondo: monte
# Capitolo 6: Pentole
Tre giorni dopo. In strada sono seicento. Hanno forconi, mattarelli, un'insegna di osteria. Uno ha portato una porta.
Haldrek: Se arriva la cavalleria, ci passa in mezzo come un coltello.
-> (kessrin_con_noi) fucine_kessrin
Una donna con il cappuccio blu è seduta sul muretto. Guarda le armi dei contadini, e sembra che le facciano male.
Kessrin: Con quella roba vi fate del male da soli. Io alla torre dirigevo le polveri.
Maerin: E adesso?
Kessrin: Adesso ho letto il tuo foglio. Era attaccato alla porta della mia officina, con un mio chiodo.
~ kessrin_con_noi = si
-> fucine_piano

=== fucine_kessrin
Kessrin guarda le armi dei contadini, e sembra che le facciano male.
Kessrin: Mandarli così è come mandarli nudi.
-> fucine_piano

=== fucine_piano
Kessrin: Alle fucine del consiglio ci sono quattrocento lance, tutte in fila, unte e pulite. Le ho contate io. Le guardie sono trenta.
Haldrek: Prima delle lance potevano tornare a casa. Dopo, no.
Maerin: Nessuno torna a casa, Haldrek. È questo il punto.
-> fucine_consiglio

=== fucine_consiglio
sfondo: sala
Aprono le rastrelliere. Fa uno strano effetto, vedere Tarrob con una lancia. La tiene come una zappa.
Tarrob: Pesa di più di dietro. È fatta per stare ferma?
Kessrin: È fatta per spingere.
Un ragazzo ne prende due, una per mano. Ne prova una contro un sacco. Il sacco si apre da cima a fondo, e lui resta a guardarlo.
* «Una a testa. E chi non la sa usare, no.» -> lance_poche
* «Prendetele tutte.» -> lance_tutte

=== lance_poche
~ lance_poche = si
~ pieta + 1
Ne danno via centoventi. Le altre le buttano nel pozzo. Quelli rimasti senza borbottano, e uno dice: «Ma guarda che padrona.»
-> fucine_dopo

=== lance_tutte
~ lance_tutte = si
Finiscono in mezz'ora. Il ragazzo del sacco ne porta tre. Haldrek gliene toglie una, gli mostra come si tiene, e poi si pente di averglielo mostrato.
-> fucine_dopo

=== fucine_dopo
Kessrin: Un tempo ero brava a fare le cose che scoppiano. Adesso le do in mano alla gente. È diverso?
Maerin: Questa volta sanno per che cosa.
Kessrin: Sanno quello che gli hai detto.
-> miniera_sale

=== miniera_sale
sfondo: monte
La miniera si apre da dentro. Escono in ottanta, neri, con gli occhi stretti. Uno ha il cappello buono.
Tarrob: Quello è mio fratello! È mio fratello! Il cappello è ancora pulito!
Thessik: Me lo teneva nell'armadio dei picconi. Ogni sera lo spazzolava.
Maerin: E tu chi sei?
Thessik: Quella che li faceva lavorare. Se devo andare nella fila di quelli da punire, dimmi qual è.
* «Non c'è, quella fila. Ci serve chi sa comandare.» -> thessik_dentro
* «Chiediamolo a loro.» -> thessik_voto

=== thessik_dentro
~ thessik_con_noi = si
Thessik: Allora comando. Voi, in fila per quattro. No, non per punire. Per camminare.
Uno dei minatori sputa per terra, quando lei passa. Però si mette in fila.
-> sera_pentole

=== thessik_voto
~ thessik_votata = si
Alzano la mano. Trentotto a favore, trentotto contro. Gli altri dormono in piedi.
Manca il fratello di Tarrob. Ci pensa. Si toglie il cappello, e lo mette in testa a Thessik.
~ thessik_con_noi = si
~ ascolto + 1
Tarrob: Che vuol dire?
«Che lo spazzolo io,» dice suo fratello, «ma lo porta lei. Così se lo ricorda.»
-> sera_pentole

=== sera_pentole
sfondo: bosco
Quella sera, per la prima volta, l'accampamento fa un fumo che si vede dalla torre. Sono in duemila.
Un bambino corre fra i fuochi con una pentola in testa. Ne batte una seconda con un cucchiaio. A ogni colpo, al bordo del bosco, qualcosa di chiaro si spegne.
Nessuno se ne accorge. Solo Ulmgar si alza, va dal bambino, e gli dà una mela in cambio del cucchiaio.
-> (ommu_con_noi) sera_ommu
-> citta_fuochi

=== sera_ommu
Ommu: Fanno rumore perché sono contenti?
Maerin: Sì.
Ommu: Noi, quando sono contenti, perdiamo i piccoli.
Maerin guarda il bambino. Poi guarda i fuochi, che sono tanti, e pensa che adesso è troppo tardi per girare a dirlo a tutti.
-> citta_fuochi

=== citta_fuochi
sfondo: bosco
Mattina. Davanti all'esercito c'è il ponte vecchio, e sul ponte c'è una fila di scudi, dritta come una riga.
Haldrek: È lei.
Maerin: Quanti sono?
Haldrek: Cinquanta. Noi duemila. Li ha messi nell'unico punto dove duemila non serve.
-> ponte_ardreth

=== ponte_ardreth
sfondo: bosco
Ardreth è seduta sull'erba, con la gamba destra tesa. Il suo scudo è rimasto sul ponte, piantato in mezzo alle assi.
Ardreth: Quarantasette. Tre feriti, nessun morto. Avevo detto che li riportavo a casa.
Maerin: Vieni con noi, adesso. Hai fatto quello che dovevi.
Ardreth: No. Io a casa ci porto anche te, se ci riesco. Senti come cantano?
Maerin ascolta. Dietro di lei cantano in duemila. È una canzone nuova. Parla di torri, e di teste.
Ardreth: Quella canzone, la scorsa settimana, parlava della Bruma. Hanno cambiato solo una parola.
-> ardreth_addio

=== ardreth_addio
~ ardreth_via_sempre = si
Si fa aiutare da due dei suoi, ragazzi. Uno è quello che ha paura del buio. Camminano verso valle, piano.
Haldrek raccoglie lo scudo dal ponte. Pesa meno del suo. Lo appoggia contro la spalletta, dove si vede.
Haldrek: Così sa dove tornare.
-> veglia_torre

=== veglia_torre
sfondo: bosco
# Capitolo 7: L'altra metà
Sera, sotto la torre. Si vedono le finestre accese. Domani si attacca.
-> (ommu_con_noi) veglia_ommu
Le sentinelle portano una gabbia di ferro. Dentro c'è una luce. È entrata nell'accampamento da sola, camminando.
Soldato: Una spia! L'abbiamo presa mentre bussava alla tenda dei feriti.
Maerin: Bussava?
Soldato: Tre volte. Poi aspettava.
~ gabbia = si
-> veglia_gente

=== veglia_ommu
Le sentinelle portano una gabbia di ferro. Dentro c'è Ommu. La giacca gli è rimasta fuori, impigliata in una sbarra.
Soldato: Era con te? Non lo sapevamo! Bussava alla tenda dei feriti. Tre volte. E poi aspettava.
Ommu: Uno aveva freddo. Volevamo chiedere se potevamo entrare.
~ gabbia = si
-> veglia_gente

=== veglia_gente
Intorno alla gabbia si è fatto un cerchio. Prima dieci persone, poi cento. Hanno le lance nuove.
Mastra Angrith: Che si fa con questa? Domani si va alla torre, e non mi piace lasciarmene una dietro.
Bodrik: Maerin, tu avevi detto: la Bruma dopo. È dopo?
Maerin apre la bocca. Dietro la gente c'è la torre. Ulmgar sta in fondo al cerchio, in piedi, con la borsa stretta davanti.
Haldrek: Se glielo dici adesso, domani mattina sono la metà.
Maerin: E se non glielo dico?
Haldrek: Domani mattina sono tutti.
* «È dopo. Venite più vicino, che è lunga.» -> dice_vero
* «Non ancora. Prima la torre.» -> dice_dopo

=== dice_vero
~ rivolta_vero = si
~ ascolto + 1
~ pieta + 1
Maerin apre la gabbia. La luce non scappa. Le sale sulla manica, e lì si ferma.
Maerin: Questa valle era loro. Siamo arrivati in sessanta, e ci hanno dato da mangiare. Poi abbiamo battuto su una pentola.
Tarrob: Quando?
Maerin: Trecento anni fa. E ieri. E ogni sera, alle sette. Quando suoni, loro si spengono. Muoiono, Tarrob. Io l'ho fatto 3288 volte.
Il fuoco scoppietta. È l'unico rumore in tutto l'accampamento.
-> vero_reazioni

=== vero_reazioni
Mastra Angrith: No.
Maerin: Angrith…
Mastra Angrith: No! Mia nonna suonava. Mia nonna era una brava donna. Mi hai portata fin qui per dirmi che mia nonna…
Non finisce la frase. Posa la lancia e se ne va fra le tende. Con lei se ne vanno in cento. Poi altri cento.
Bodrik: Ci avevi promesso un nemico solo. Uno! Era così semplice!
Thessik: Io li ho visti, i buchi nella roccia. Lo sapevo. Lo sapevamo tutti, un po'. Siediti, Bodrik.
Bodrik si siede. Poi si rialza, e se ne va anche lui.
-> (drusk_con_noi) vero_brannoth
-> vero_resta

=== vero_brannoth
Drusk: Quindi Brannoth non era mia.
Maerin: Era tua. Era anche loro.
Drusk: Non è una risposta! È la cosa che si dice quando non c'è, la risposta!
Gli trema la barba. Prende la scure, poi la riposa. Poi la riprende.
Drusk: Mi hai lasciato combattere per tre giorni. Potevi dirmelo il primo.
~ drusk_con_noi = 0
~ drusk_perso = si
-> vero_resta

=== vero_resta
All'alba li contano. Novecento. Erano duemila.
Maerin: Meno della metà.
Haldrek: Sì. Ma questi, se domani chiedi una cosa, sanno che cosa chiedi.
Ulmgar passa con la pentola del caffè. Ne versa una tazza a tutti, e la gente la prende. Qualcuno, a voce bassa, dice grazie.
Dalla strada sale un rumore di passi. Sono quelli che erano andati via. Una parte sta tornando, e ha le torce accese.
-> verita_notte

=== verita_notte
sfondo: bosco
Alla fine restano seduti nel fango, da tutte e due le parti. Una donna restituisce la torcia che aveva in mano, come se se ne fosse accorta solo adesso.
Hanneth: Volevo bruciare la gabbia. Era vuota. Ho dato fuoco a una gabbia vuota.
Maerin: È andata via. Sta bene.
Hanneth: Il mio più piccolo, da quando è nato, saluta la finestra. Tutte le sere. Io lo sgridavo.
Si alza, si pulisce la gonna. Non dice se resta. Però va a sedersi vicino al fuoco di Thessik.
-> vero_luci

=== vero_luci
E dal bosco, piano, arrivano loro. Sono tante. Si fermano al bordo, dove finisce la luce del fuoco.
In testa ce n'è una con un cappello di paglia.
Anuun: Abbiamo sentito una che diceva le cose come stanno. Ad alta voce. Non sapevamo che si potesse.
Maerin: Mi hanno lasciata in tanti.
Anuun: Sì. Quanti ne servono, per la torre?
Maerin: Il doppio.
Anuun: Allora mettiti le scarpe. Siamo il doppio.
-> citta_soglia

=== dice_dopo
~ rivolta_tace = si
Maerin: Non ancora. Prima la torre. Dopo parliamo di tutto.
Mastra Angrith: E questa?
Maerin guarda la gabbia. La luce, dentro, si alza e si abbassa. È vicina alle sbarre. Aspetta, come davanti a una porta.
Maerin: Portatela lontano. E lasciatela lì.
Mastra Angrith: Ma è una di loro!
Maerin: Ho detto lontano.
Il cerchio si scioglie. Qualcuno ha dato un calcio alla gabbia, passando. Haldrek non ha visto chi. O dice così.
-> tace_ulmgar

=== tace_ulmgar
Più tardi Ulmgar entra nella tenda. Ha la borsa a tracolla, e la giacca abbottonata fino in cima.
Ulmgar: Nove anni ho aspettato il momento giusto per dirtelo. Ce n'era sempre uno migliore dopo.
Maerin: È diverso. Se lo dico adesso, perdiamo.
Ulmgar: Sì. Anche io avevo una ragione. Era ottima.
-> (ommu_con_noi) tace_ommu
Ulmgar: Ho aperto la gabbia. L'accompagno a casa. Non so dov'è, ma lei sì.
~ ulmgar_con_noi = 0
~ ulmgar_lasciato = si
-> tace_mattina

=== tace_ommu
Dietro di lui c'è Ommu. Si è rimesso la giacca. Una manica pende vuota.
Ommu: Noi andiamo. Non siamo arrabbiati. È che qui, quando cantano, siamo sempre di meno.
~ ommu_con_noi = 0
~ ulmgar_con_noi = 0
~ ulmgar_lasciato = si
~ ommu_lasciato = si
Ulmgar: La tisana è nel barattolo blu. Due cucchiai.
Escono. Maerin sente i passi di uno solo.
-> tace_mattina

=== tace_mattina
All'alba li contano. Duemila e quattrocento. Nella notte ne sono arrivati ancora.
Haldrek: Sono tutti.
Maerin: Sì.
Haldrek: Tutti quelli che hai contato.
Dalle sentinelle arriva un grido. Dal bosco stanno uscendo delle luci. Ce ne sono anche con le spine. La gente ha già le lance in mano, e non aspetta nessun ordine.
-> silenzio_notte

=== silenzio_notte
sfondo: bosco
Sull'erba ci sono delle spine, e in mezzo alle spine una polvere chiara, fine. C'è chi si toglie il cappello, e chi se ne riempie una tasca, per ricordo.
Bodrik: Abbiamo vinto! Hai visto, Maerin? Anche contro la Bruma! Tutto in una volta!
Maerin: Che cosa volevano?
Bodrik: Chi?
Maerin: Loro. Sono usciti dal bosco piano. Quelli davanti non avevano le spine. Che cosa volevano?
Bodrik ci pensa davvero. È un uomo onesto.
Bodrik: Non lo so. Non gliel'ha chiesto nessuno.
Haldrek pulisce la lancia con l'erba. Ci mette più del solito. Alla fine butta via l'erba, e si guarda le mani.
-> citta_soglia

=== citta_soglia
sfondo: bosco
Ultima sera. Dalla torre arriva un messo, senza cavallo. L'hanno mandato a piedi perché i cavalli se li sono mangiati.
Messo: Il Reggente vi offre metà del consiglio.
Maerin: Quale metà?
Messo: Quella che vuole lei. Ha detto di dire che lui, per sé, non chiede niente. Soltanto di finire un libro.
Maerin: Digli che bussiamo domattina.
-> torre_mattina

=== torre_mattina
sfondo: torre
# Capitolo 8: Bussare
Mattina. La torre, da vicino, è più piccola di come se la ricordava.
-> (rivolta_vero) torre_vero
Dietro Maerin ci sono duemilaquattrocento persone, e fanno un rumore solo. Lei alza la mano. Il rumore non smette.
Haldrek: Non ti sentono.
Maerin: Mi seguono.
Haldrek: Non ho detto che non ti seguono.
-> porta_torre

=== torre_vero
Dietro Maerin ci sono novecento persone. In mezzo a loro, a mezz'aria, delle luci. Tra una persona e l'altra c'è sempre un po' di spazio: nessuno si è ancora abituato.
Un ragazzo tiene in mano una lancia. Una luce ci si è seduta in punta. Lui la tiene dritta, per non farla cadere, e gli tremano le braccia.
Maerin alza la mano. Si fa silenzio.
Maerin: Quelli lì dentro hanno paura. Ricordatevi com'è.
-> porta_torre

=== porta_torre
sfondo: torre
Il portone cede. Dietro c'è un cortile, dietro il cortile c'è una scala. Su ogni gradino ci sono due guardie, e nessuna ha voglia di essere la prima.
-> (rivolta_vero) porta_vero
La folla entra tutta insieme. Un arazzo passa sopra le teste, di mano in mano. Qualcuno ha trovato la dispensa. Qualcuno ha trovato una guardia.
Maerin: Fermi! Quello si è arreso! Fermi!
Haldrek ci arriva per primo, e ci mette lo scudo sopra. Ne prende sei, di calci, prima che si accorgano di chi è lo scudo.
-> cortile_rivolta

=== porta_vero
Thessik: In fila per quattro! Chi si arrende si siede a destra. Chi non si arrende, a sinistra. Chi non lo sa, in mezzo!
In mezzo si forma subito una folla.
Una luce si ferma davanti a una guardia. La guardia trema. Bussa sul proprio elmo, tre volte, perché ha visto gli altri fare così. La luce si illumina.
-> cortile_rivolta

=== cortile_rivolta
sfondo: sala
L'ultima porta è aperta. In fondo alla sala c'è la nona, e il vecchio magrissimo sta attaccato alla corda con tutte e due le mani.
Non riesce a tirarla. È troppo leggero. Si dondola appena, con i piedi che non toccano terra.
Primo Campanaro: Aiutatemi! Un colpo solo! Un colpo, e vi ritrovate tutto com'era!
-> (rivolta_vero) sala_vero_prima
Mastra Angrith: Che cosa succede, se la suona?
Maerin: Finisce la Bruma. Tutta, per sempre.
Lo ha detto senza pensarci. Quando si gira, nella porta ci sono cento facce, e la guardano tutte allo stesso modo.
-> sala_rivolta

=== sala_vero_prima
Hanneth: Che cosa succede, se la suona?
Maerin: Muoiono tutti. Tutti quelli che ci sono qui fuori.
Nella porta ci sono cento facce, e in mezzo delle luci. Nessuno fa un passo.
Poi Hanneth si mette davanti alla luce che ha vicino. Con il corpo, senza pensarci, come con i suoi quattro.
-> sala_rivolta

=== sala_rivolta
sfondo: sala
Il Reggente è seduto per terra, contro il tavolo. Il libro è rimasto aperto, a quattro pagine dalla fine.
-> (rivolta_vero) fine_vero
-> fine_tace

=== fine_vero
Caldrecht: Gliel'hai detto. A tutti.
Maerin: Sì.
Caldrecht: E quanti sono rimasti?
Maerin: Meno della metà.
Caldrecht: Io pensavo: nessuno. Ho governato trent'anni, su quel «nessuno».
Il vecchio si è staccato dalla corda. È seduto per terra, e guarda il suo bicchiere, dove non c'è più niente. Una luce gli si avvicina.
-> vero_vecchio

=== vero_vecchio
Primo Campanaro: Voi mi avevate dato il latte.
La luce si ferma accanto a lui. Il vecchio allunga un dito, e lo tira indietro.
Primo Campanaro: Mia figlia era tornata. Ve l'ho mai detto? La tenevate per mano.
Resta lì. Diventa sempre più leggero, e a un certo punto, sul pavimento, c'è un mantello con le scarpe sotto. Le scarpe sono allineate.
-> vero_consiglio

=== vero_consiglio
Haldrek: E adesso? Chi si siede lì?
Tutti guardano la sedia del Reggente. È comoda, si vede da come è consumata.
Maerin: Nessuno. Portatela giù. Fa freddo, e siamo in tanti.
La bruciano nel cortile. Scalda benissimo. Intorno si siedono tutti quelli che ci stanno, e discutono fino a mattina.
-> vero_voto

=== vero_voto
sfondo: villaggio
Ci mettono undici giorni. Votano con i sassi: bianco, si restituiscono i prati alti, il bosco di Ellwen, le gallerie. Nero, no.
Prima di votare, uno per uno, si alzano e dicono perché. Qualcuno piange, qualcuno bestemmia. Hobrik si addormenta con il sasso in mano.
Nonna Yrsel conta ad alta voce. Quattrocentoundici neri. Quattrocentosettantotto bianchi.
Nonna Yrsel: È passato. Per sessantasette sassi.
Non applaude nessuno. Uno dei neri tira il suo sasso contro il muro, e se ne va. Dietro di lui se ne vanno in tanti.
-> vero_salita

=== vero_salita
sfondo: monte
La prima mattina di neve portano le luci su, ai prati. Le portano nelle tasche, nei cappelli, in un secchio con un coperchio.
Anuun apre i nidi, uno alla volta. Bussa, aspetta, entra. Da dentro si sente ridere.
Anuun: Vi fermate a cena?
Maerin guarda Haldrek. Guarda Thessik, Hanneth e i suoi quattro. Guarda quelli che sono saliti, che non sono molti.
Maerin: Sì. Volentieri.
-> (drusk_perso) vero_drusk_fine
-> vero_angrith

=== vero_drusk_fine
In fondo al sentiero c'è un uomo grande, con la barba. Si è fermato dove comincia la neve. Tiene per mano una bambina, e la bambina tiene una capra.
Nyssel sale di corsa. Lui no. Però aspetta. Quando fa buio è ancora lì.
-> vero_angrith

=== vero_angrith
sfondo: villaggio
Ad Aldervane Mastra Angrith ha rimesso il gancio al campanile. È vuoto. La sera ci va sotto, da sola, e resta un poco.
Una volta Maerin la incontra per strada. Angrith cambia lato. Poi si ferma, e parla senza voltarsi.
Mastra Angrith: Mia nonna suonava piano. Volevo che lo sapessi. Più piano che poteva.
Maerin: Si sentiva lo stesso, Angrith.
Mastra Angrith: Lo so.
Se ne va. Sul muro della bottega, da una settimana, c'è una luce piccola. Angrith non l'ha mandata via. Dice a tutti che non l'ha vista.
FINE: La terra resa

=== fine_tace
Caldrecht: Non gliel'hai detto. L'ho capito da come cantano.
Maerin: Glielo dico dopo.
Caldrecht: Certo.
Si alza, e si toglie il mantello. Guarda da che parte darglielo. Ma dalla porta stanno già entrando gli altri.
Mastra Angrith: Viva Maerin! Viva l'ottava campana!
Il vecchio è scivolato dalla corda. Si è seduto al suo posto, in fondo al tavolo. Nella confusione non lo nota nessuno.
-> tace_bodrik

=== tace_bodrik
Bodrik: Ci vuole qualcuno che comandi! Solo per un po'! Finché ci si organizza!
Il nome di Maerin rimbalza da una parete all'altra, finché non sembra più un nome.
Maerin: No. Io no.
È la cosa giusta. L'ha detta in fretta, e forse un po' troppo forte. Si fa silenzio. Poi qualcuno, dal fondo, grida un altro nome.
Tarrob: Angrith! È Angrith che ha chiesto indietro la mucca!
Mastra Angrith diventa rossa. Si guarda le mani, che sono sporche di grasso. Se le pulisce sul grembiule. Poi sale sulla pedana, e prova la sedia.
Mastra Angrith: Però. È comoda.
-> tace_festa

=== tace_festa
sfondo: villaggio
La festa dura nove giorni. Hanno abolito la tassa sulla nebbia. Hanno riaperto le dispense, e buttato giù la statua del Reggente, e con il bronzo faranno qualcosa di bello.
Haldrek: Con che cosa la chiami, una così?
Maerin: Una vittoria.
Haldrek: Sì. È quello che c'è scritto sullo striscione.
-> tace_parla

=== tace_parla
La nona sera Maerin va dalla nuova Reggente. C'è ancora l'odore della festa. Sul tavolo ci sono delle carte, e una penna.
Maerin: Angrith, c'è una cosa che devo dirti. Sulla Bruma.
Le dice tutto. Ci mette poco. L'aveva preparata tanto tempo prima.
Mastra Angrith non grida. È questo che fa paura. Si alza, e chiude la porta.
Mastra Angrith: Chi altro lo sa?
Maerin: Haldrek. Sirrel. Quelli che sono andati via.
Mastra Angrith: Maerin. Hanno appena finito di piangere. Hanno i campi, hanno vinto. Se glieli tolgo adesso, mi bruciano la casa. Lo diremo. Al momento giusto.
-> tace_foglio

=== tace_foglio
Maerin guarda le carte sul tavolo. La prima è un ordine. Riguarda un vecchio medico, che gira per i paesi con una luce in una gabbia aperta, e racconta delle storie.
Dice che va fermato. Con ogni mezzo.
In fondo c'è posto per una firma. La penna è già bagnata.
Mastra Angrith: Era solo un'idea. L'ha scritta il consigliere anziano. È molto pratico, quel vecchio.
* Strappa il foglio. -> foglio_strappa
* Esci senza dire niente. -> foglio_esce

=== foglio_strappa
~ foglio_strappato = si
Maerin lo strappa in quattro, poi in otto. Angrith non la ferma.
Mastra Angrith: Va bene. Hai ragione. Non lo firmo.
Quando Maerin è sulla porta, sente aprire un cassetto. Poi una penna, che ricomincia.
-> tace_campana

=== foglio_esce
~ foglio_lasciato = si
Maerin chiude la porta piano. Nel corridoio c'è il vecchio magrissimo. Le fa un inchino, piccolo, da collega.
-> tace_campana

=== tace_campana
sfondo: villaggio
Hanno rimesso le campane al loro posto, tutte e otto. Le hanno lucidate, e su ognuna hanno inciso la data della vittoria.
Aldervane, sera. Jorrin ha sistemato la corda. La piazza è piena, con le bandierine. Aspettano lei.
Jorrin: Dai, Maerin! Come una volta! Però adesso è diverso!
Maerin: Che cosa è diverso?
Jorrin ci pensa. Guarda le bandierine, la piazza, lo striscione.
Jorrin: Adesso è nostra.
-> tace_sette

=== tace_sette
Maerin gira la corda attorno al polso. Dal bosco viene un po' di nebbia, bassa. Dentro ci sono delle luci piccole. Vengono avanti piano, a bussare.
Haldrek è in fondo alla piazza, vicino al lampione. Non applaude. La guarda, e basta. Poi guarda per terra.
Sono le sette.
Tira con le gambe.
Tremiladuecentottantanove.
FINE: Un altro nome

=== strada_nona
~ strada = nona
Haldrek: Maerin. Dimmi che è un trucco.
Maerin: È una volta sola, Haldrek. Una. Io l'ho fatto tremila volte.
Haldrek: E pensi che una in più le cancelli?
Maerin: Penso che dopo di me non lo farà più nessuno.
Caldrecht le mette in mano una chiave. È calda, come se l'avesse tenuta in tasca per anni.
Caldrecht: Benvenuta. Ci manca soltanto il batacchio.
In fondo al tavolo il vecchio magrissimo apre gli occhi. La luce nel suo bicchiere si spegne. Lui, per la prima volta, sorride.
Caldrecht: Tua madre non ci ha mai detto dov'era. Ma tu sai dove andava, di notte. Vero?
Da dentro la nona bussano tre volte. Maerin mette una mano sul bronzo, e il rumore smette.
-> seggio

=== seggio
sfondo: sala
# Capitolo 5: Il posto a tavola
Notte. Caldrecht fa portare una sedia, e la mette alla sua destra. È bella, di faggio chiaro, e non ci si è mai seduto nessuno.
Caldrecht: L'avevamo fatta fare per tua madre. Non ha voluto nemmeno provarla.
Maerin: L'avete uccisa.
Caldrecht: Sì. Avrebbe finito lei, nove anni fa. Tu avevi dodici anni, e una cena da mangiare. Ci penso più spesso di quanto credi.
Maerin non si siede. Appoggia una mano sullo schienale.
* «Una volta sola. Poi basta per sempre. Lo giuri.» -> seggio_giuro
* «Prima voglio leggere tutto. Anche quello che non mi piacerà.» -> seggio_registri

=== seggio_giuro
~ giuramento = si
~ pieta + 1
Caldrecht: Lo giuro sulla valle.
Maerin: Su qualcosa di suo.
Caldrecht ci pensa davvero. È la prima volta che lo vedono cercare una parola.
Caldrecht: Sul mio sonno, allora. È l'unica cosa che ho speso per tutto questo.
Maerin: Va bene. Una volta sola.
-> seggio_siede

=== seggio_registri
~ registri_letti = si
Le portano undici registri. Maerin li legge in piedi, vicino alla lampada. Nella colonna di sinistra ci sono le luci spese.
In quella di destra ci sono i bambini. «Febbri d'inverno: novantuno morti.» L'anno dopo, con le medicine: quattro. L'anno dopo: tre.
Maerin: È vero?
Ulmgar: Sì. Quella colonna è vera. Li ho contati io.
Verso il fondo Maerin trova il suo nome. «Ottava campana. Rendimento eccellente.» Una riga al mese, per nove anni. Chiude il registro.
-> seggio_siede

=== seggio_siede
Maerin si siede. La sedia è comoda. È proprio della sua misura.
Haldrek: E io, dove mi metto?
Caldrecht: La tua branda è ancora libera.
Haldrek: Non torno al servizio. Resto in piedi. Dietro di lei.
Caldrecht: È quello che fa chi è in servizio.
-> (drusk_con_noi) seggio_drusk
-> seggio_ulmgar

=== seggio_drusk
Drusk: Io una cosa la dico. In quattro sere nessuno mi aveva ancora risposto. Dove vado, con la mia gente? Lei ha risposto: da nessuna parte. A casa.
Si toglie il cappello. Non lo aveva tolto nemmeno a Caldrecht.
-> seggio_ulmgar

=== seggio_ulmgar
Ulmgar: Maerin. Tua madre, su quella sedia…
Maerin: Mia madre lo sapeva, e non me l'ha detto. Tu lo sapevi, e non me l'hai detto. Lui me l'ha detto.
Ulmgar guarda la borsa. Poi guarda la sedia. Non dice più niente.
-> (ommu_con_noi) finestra_ommu
-> (skarth_con_noi) finestra_skarth
-> notte_vetri

=== finestra_ommu
Ommu è seduto sul davanzale, con le gambe che non arrivano a terra. Le luci, sotto il mantello, sono tutte ferme.
Ommu: Una volta sola.
Maerin: Una sola. Poi nessuno vi farà più del male.
Ommu: In una volta sola, quanti siamo?
Maerin apre la bocca. Caldrecht, piano, le versa da bere.
Ommu: Ah.
Si slaccia il mantello di Jorrin. Lo piega male, in quattro, e lo lascia sul davanzale.
Ommu: Questo è vostro. Fa freddo, dove andate.
Dalla finestra escono le luci, una alla volta. L'ultima si ferma un momento, come chi ha dimenticato qualcosa. Poi va.
~ ommu_con_noi = 0
~ ommu_andato = si
-> notte_vetri

=== finestra_skarth
Skarth è già sul davanzale. Ha tutte le spine dritte, e non attacca.
Skarth: Tu almeno lo dici. Gli altri dicevano: è per la nebbia.
Maerin: È una volta sola, Skarth. Dopo non ci sarà più nessuna guerra.
Skarth: È vero. Per farla bisogna essere in due.
Maerin: Mi avevi detto che, se suonavo, mi fermavate voi.
Skarth: Ce lo ricordiamo.
Ardreth fa un passo avanti con la lancia. Quando arriva alla finestra, fuori c'è solo il muro, e qualche spina piantata tra le pietre.
~ skarth_con_noi = 0
~ skarth_andato = si
-> notte_vetri

=== notte_vetri
~ ardreth_con_noi = si
Più tardi, dal magazzino in fondo alle scale, si sente rompere il vetro. Un lampione. Poi una cassa intera.
Ghesk: Rovi! Sono entrati dallo scarico! Vogliono le casse dei lampioni!
Caldrecht: In cortile ci sono otto campane. Basta alzarne una. Ma non la ordino io, Maerin. Non più.
Sulle scale qualcuno grida. È una voce giovane.
Maerin: Una volta sola era per la nona. Questa è un'altra cosa.
Haldrek: Maerin.
Maerin: Suonatela.
-> vetrata

=== vetrata
sfondo: sala
Sul pavimento ci sono vetri, spine e due soldati. Il più vecchio avrà vent'anni. Ardreth gli chiude gli occhi, e gli allaccia la giacca.
Ardreth: Se non suonavi, erano dodici.
In mezzo ai vetri c'è una luce sola, piccola, che trema. È quello che resta di Vhorr.
Vhorr: Eravamo venuti a riprendere i nostri. Dicevamo sempre: domani basta.
Dal fondo della sala arriva il vecchio magrissimo. Si china, con molta fatica. Prende la luce con due dita, e la mette nel suo bicchiere.
Consigliere anziano: Non si butta via niente.
Se ne va com'è venuto. Maerin guarda Caldrecht. Caldrecht guarda il pavimento.
Caldrecht: Ha la sua età.
-> colazione

=== colazione
Mattina. Caldrecht ha cucinato le uova. Sulla sedia di Maerin c'è un mantello nuovo, pesante, con una campana d'argento ricamata sul bordo.
Caldrecht: Prima regola di questo tavolo: ogni mattina si chiede una cosa. Una vera. Avanti.
Maerin: E lei la fa?
Caldrecht: La fai tu. Io ti passo la penna.
* «Medicine per tutti. Gratis, da oggi.» -> dono_medicine
* «Alla miniera nessuno lavora più scalzo. E chi vuole va a casa.» -> dono_miniera

=== dono_medicine
~ medicine_gratis = si
~ pieta + 1
Caldrecht scrive tre righe, e gira il foglio verso di lei. È tutto lì. Non c'è nessun trucco.
Maerin: Così? Basta una firma?
Caldrecht: Da trent'anni aspetto che qualcuno me lo chieda. Orlisk dovrà cuocerne il doppio. Gli servono quattrocento luci in più.
La penna si ferma un momento. Poi Maerin pensa a un inverno di quando aveva sei anni, e firma.
A mezzogiorno il primo carro è già in strada. Una donna gli corre dietro per ringraziare, e non sa chi.
-> colazione_mappa

=== dono_miniera
~ miniera_libera = si
~ pieta + 1
Caldrecht scrive tre righe, e gira il foglio verso di lei. È tutto lì. Non c'è nessun trucco.
Maerin: Così? Basta una firma?
Caldrecht: Per loro sì. Il bronzo che manca lo compreremo oltre il confine. Lo pagheremo in lampioni: trenta al mese.
La penna si ferma un momento. Poi Maerin pensa a due uomini scalzi sulla ghiaia, e firma.
A mezzogiorno, dalla miniera, scendono in quaranta. Hanno tutti le scarpe. Uno balla.
-> colazione_mappa

=== colazione_mappa
Caldrecht sparecchia lui. Poi apre sul tavolo una mappa vecchia, piena di nomi grattati via.
Caldrecht: Tocca a me chiedere. Il batacchio.
Maerin: Sotto casa mia c'è una mappa come questa. Mia madre ci aveva riscritto un nome solo. Suilen.
Caldrecht mette il dito su un punto in alto, oltre il paese dei minatori. È lì da anni, quel nome: un graffio in mezzo ad altri graffi.
Ghesk: Nove anni di buche. E bastava chiedere a una ragazza.
Haldrek: Bastava non ammazzare la madre.
Nessuno risponde. Caldrecht piega la mappa, e la mette nella tasca del mantello nuovo.
-> strada_lampade

=== strada_lampade
sfondo: monte
Due giorni di strada, in salita. Per la prima volta viaggiano in carrozza. Ai ponti le guardie fanno il saluto, e nei villaggi c'è sempre pronta la minestra.
-> (medicine_gratis) strada_grazie
-> strada_sera

=== strada_grazie
In un cortile una bambina porta a Maerin un disegno. C'è una signora con una campana, e tutti ridono, anche il cane.
Maerin lo tiene in mano per tutta la strada.
-> strada_sera

=== strada_sera
Verso sera, al paese dei minatori, tutte le finestre sono inchiodate. I campanelli alle porte tremano, uno dopo l'altro.
Thessik: Se siete della torre, siete in ritardo di dodici anni!
Maerin: Quanti ne arrivano?
Thessik: Tutte le notti, da quando tacciono le campane. Stanotte sono di più. Hai anche una lancia, o solo quel bel mantello?
Dalla conca sale la nebbia. Qui non è lenta. Qui corre.
-> lampade

=== lampade
sfondo: monte
All'alba la conca è vuota. Dalle porte, uno alla volta, escono i minatori. Si contano. Poi si contano di nuovo, perché non ci credono.
Thessik: Ci siamo tutti. Non succedeva da marzo.
Una bambina esce di casa con un cucchiaio in mano. Va dritta da Maerin, e le abbraccia un ginocchio.
Thessik: È mia figlia. Di solito non parla con nessuno.
Maerin non sa dove mettere le mani. Alla fine gliene posa una sulla testa.
Thessik: Domani voi ripartite, e noi restiamo qui. Che cosa ci lasciate?
* «Dieci lampioni. Arrivano domani.» -> lampade_vetro
* «Una campana. La suonerete voi.» -> lampade_bronzo

=== lampade_vetro
~ lampade_date = si
Thessik: E quanto durano?
Maerin: Una stagione. Poi si cambiano.
Thessik: Si cambia che cosa?
Maerin: La luce.
Lo dice con il tono di uno che ha già risposto a questa domanda molte volte. Sirrel si volta a guardarla.
-> lampade_guida

=== lampade_bronzo
~ campana_data = si
Thessik: Qui lavoriamo tutti sotto terra fino a buio. Chi la suona?
La bambina alza il cucchiaio.
Thessik: Lei? Ha otto anni.
Maerin: È facile. Si tira con le gambe, non con le braccia.
Glielo fa vedere, con una corda per i panni. La bambina impara subito. Uno, tira. Due, lascia. Tre, aspetta che torni.
Haldrek guarda la corda. Poi esce, a controllare i cavalli.
-> lampade_guida

=== lampade_guida
~ thessik_con_noi = si
Thessik: Ai prati alti vi porto io. Il sentiero è mezzo franato, e quel mantello è troppo lungo per saltare.
Maerin: Non ti ho chiesto niente in cambio.
Thessik: Lo so. È la prima volta. Per questo vengo.
Per la prima volta in dodici anni, qualcuno schioda una finestra.
-> citta_lampade

=== citta_lampade
sfondo: monte
Sera del quarto giorno. In cima al sentiero, tra due pietre, c'è una campana vecchia. Il vento la muove, e lei non suona.
Ghesk: Le mancano i denti. Sei batacchi ci abbiamo messo, e sei ne sono spariti.
Ulmgar: Li toglieva Elowis. Uno al mese.
Maerin prende dal carro il settimo. È nuovo, unto, avvolto in un panno.
Maerin: E perché li toglieva?
Ulmgar: Perché ai prati potessero dormire.
La nebbia, davanti a loro, è piena di spine. Maerin soppesa il ferro.
Maerin: Al paese dormono da ieri. Prima no.
-> gancio

=== gancio
sfondo: bruma
Maerin infila il batacchio nell'anello, e gira la vite. Sul bronzo ci sono tre tacche, piccole, una accanto all'altra. Le copre con la mano.
Maerin: Ghesk. Lasci qui qualcuno, e gli dica di suonare a ogni quarto d'ora. Finché non torniamo.
Ghesk: E se toglie il batacchio un'altra volta?
Maerin: Non può.
Il primo rintocco scende lungo il pendio. In fondo, dove cominciano i prati, qualcosa che brillava smette di brillare.
Sirrel: Che cos'era?
Maerin: La strada libera.
-> prati_voce

=== prati_voce
sfondo: monte
Notte. Poi la nebbia finisce, e ci sono i prati. L'erba arriva alla vita. Le luci sono tutte in fondo, strette in un angolo.
Davanti a loro ce n'è una sola, alta, fatta di fili. In testa ha un cappello di paglia, da donna.
Anuun: Togliti le scarpe, che bagni tutto.
Maerin smette di camminare. Haldrek le va quasi addosso.
Ulmgar: È Elowis. È la sua voce.
Anuun: Ce l'ha prestata. Non è più venuta a riprenderla. Tu sei la figlia. Hai mangiato?
Le luci hanno portato un vaso di miele, con il bordo scheggiato. Lo posano nell'erba, davanti a Maerin.
-> (ommu_andato) prati_ommu
-> prati_miele

=== prati_ommu
Dietro Anuun c'è una luce che si muove male, senza mantello, come chi ha perso le tasche. Quando vede Maerin, si mette dietro un'altra.
-> prati_miele

=== prati_miele
Maerin: Non sono venuta per mangiare. Mia madre vi ha lasciato un ferro, lungo un braccio.
Anuun: Tiene il nido fuori dal vento. È un bel palo.
Maerin: Mi serve.
Anuun: Lo sappiamo. Si sente anche da qui, quella che bussa. Prima mangia.
* Siediti, e assaggia il miele. -> miele_si
* «No. Mi dia il ferro.» -> miele_no

=== miele_si
~ miele_mangiato = si
Maerin si siede. Il miele sa di timo, e di un cortile di quando era piccola. Ne mangia fino a metà del vaso.
Anuun: Brava. Ha le tue mani, chi l'ha raccolto. Adesso puoi andare a casa.
Maerin: Non posso.
Anuun: Lo sappiamo. Ma si dice così.
Maerin si pulisce le dita nell'erba. Poi si alza, e fa un cenno agli altri.
-> prati_sirrel

=== miele_no
~ miele_rifiutato = si
Anuun: Si fredda.
Maerin: È miele. Non si fredda.
Anuun: Lo diceva anche lei. Rideva piano, quando lo diceva.
Maerin guarda il vaso, il bordo scheggiato. È del servizio di casa. Ne mancava uno, e lei pensava di averlo rotto da bambina.
Maerin: Il ferro.
-> prati_sirrel

=== prati_sirrel
Sirrel ha posato l'arco per terra, di traverso sul sentiero.
Sirrel: Io qui non tiro.
Maerin: Non ti ho chiesto di tirare.
Sirrel: Fra poco me lo chiedi.
Maerin: Aspettaci qui, allora.
Sirrel si siede accanto all'arco. Sotto l'erba, dove ha messo la mano, qualcosa si sposta per farle posto.
~ sirrel_con_noi = 0
-> cerchio

=== cerchio
~ sirrel_con_noi = si
sfondo: bruma
In mezzo ai sassi bianchi c'è una gobba d'erba, lunga e stretta. Il palo è piantato in fondo, storto, con un nido in cima.
-> (ommu_spento) cerchio_ommu
-> (quieti_spenti) cerchio_polvere
Le luci si sono fatte da parte da sole, senza dire niente. Hanno lasciato un passaggio largo come una persona.
Anuun: Così non inciampi.
-> cerchio_tomba

=== cerchio_ommu
Haldrek è in ginocchio nell'erba. Ha raccolto qualcosa, ma sul guanto c'è soltanto polvere.
Haldrek: Era Ommu. Non aveva il mantello, e non l'ho riconosciuto.
Maerin: Nemmeno io.
Haldrek: Mi ha chiesto scusa. Era in mezzo, e mi ha chiesto scusa.
-> cerchio_polvere

=== cerchio_polvere
Tra l'erba c'è polvere grigia. Non hanno alzato una mano, e nemmeno la voce. Si sono messe in mezzo, e basta.
Haldrek: Bastava aspettare. Si stavano spostando.
Maerin: Non potevo saperlo.
Haldrek pulisce la punta della lancia, e ci mette molto più del necessario.
-> cerchio_tomba

=== cerchio_tomba
Maerin mette le mani sul palo. Poi vede quanto è lunga la gobba. È lunga come una persona.
Maerin: Chi c'è, qui?
Nessuno risponde. Ulmgar si è tolto il cappello.
Anuun: L'avevano lasciata nel fosso, dietro la torre. Siamo scesi a prenderla. Pesava pochissimo.
Maerin non toglie le mani dal ferro. Le nocche sono diventate bianche.
Maerin: Mamma. Me lo devi prestare. Poi non serve più a nessuno.
-> cerchio_ferro

=== cerchio_ferro
Il palo esce piano, con un rumore di radici. Il nido si apre, e le luci cadono nell'erba come semi. Sono piccole. Non sanno ancora volare.
Qualche sasso bianco è rotolato via. Il cerchio, da quella parte, è rotto.
* Rimetti a posto i sassi, uno per uno. -> cerchio_sassi
* «Andiamo. Prima che faccia giorno.» -> cerchio_andiamo

=== cerchio_sassi
~ sassi_a_posto = si
~ pieta + 1
Ci vuole più di quanto sembri: sono tutti uguali, e nessuno sta fermo. Haldrek regge il ferro, e non dice niente.
L'ultimo non torna da nessuna parte. Maerin lo gira, lo prova di qua e di là. Alla fine se lo mette in tasca.
-> cerchio_saluto

=== cerchio_andiamo
~ sassi_lasciati = si
Haldrek: Maerin, i sassi.
Maerin: Dopo. Quando è finito tutto, torno e li sistemo.
Ulmgar si inginocchia lo stesso, e ne rimette a posto uno. Uno solo, poi lo chiamano.
-> cerchio_saluto

=== cerchio_saluto
Anuun raccoglie i piccoli dall'erba, nel cappello di paglia. Li conta a mezza voce. È la voce con cui a Maerin contavano i gradini.
Anuun: Copriti, che laggiù c'è vento. E torna per cena.
Maerin si copre. Lo fa prima di accorgersene.
Dal passo, puntuale, arriva un rintocco. Nel cappello, qualche luce si spegne.
-> discesa_ferro

=== discesa_ferro
sfondo: monte
Haldrek si è caricato il ferro sulla spalla. Cammina storto, per il peso.
Sirrel: Avevi detto una volta sola.
Maerin: Quella grande.
Sirrel: Ah.
Dai rovi, sui due lati del sentiero, si alzano le spine. Non corrono. Hanno aspettato che avessero le mani occupate.
-> sassi

=== sassi
sfondo: monte
I due sassi bianchi sono alle loro spalle. La campana, lassù, suona ancora. Nessuno le ha detto che può smettere.
-> (spente) sassi_conto
-> sassi_haldrek

=== sassi_conto
Ghesk ha contato quelli che cadevano a ogni rintocco. Lo scrive sul foglio, sotto le buche.
Ghesk: Con la campana si fa molto prima. Non si suda nemmeno.
Non lo dice contenta. Lo dice come si legge un termometro.
-> sassi_haldrek

=== sassi_haldrek
Haldrek posa il ferro sull'erba, e si massaggia la spalla.
Haldrek: Lo sai che cosa mi ha fatto paura, lassù? Non le spine.
Maerin: Che cosa?
Haldrek: Che andava tutto bene. Tu dicevi una cosa, e succedeva.
Maerin: È così che si aiuta la gente, Haldrek. Finalmente.
Haldrek riprende il ferro. Si mette dietro di lei, come aveva detto.
-> casa_festa

=== casa_festa
sfondo: villaggio
Aldervane, due giorni dopo. Tramonto. In piazza ci sono tutti. Hanno appeso le lanterne di carta, quelle della festa del grano.
Dal carro scende l'ottava campana. Quattro uomini la rimettono al suo gancio. Mastra Angrith stringe l'ultima vite, e poi la accarezza.
Mastra Angrith: Otto giorni al tavolo del Reggente, e ce la riporta a casa. Otto giorni! E io che la sgridavo per gli stivali sporchi.
Nonna Yrsel: Ti ho lasciato la zuppa. E ti ho fatto il letto. Quello grande.
Pikkin: È vero che adesso sei tu che comandi?
Maerin: Un pochino.
Pikkin: Allora di' che domani non c'è scuola.
Maerin: Domani non c'è scuola.
La piazza grida. Pikkin la guarda come si guarda una che ha spostato una montagna.
-> casa_jorrin

=== casa_jorrin
Jorrin l'aspetta sotto il campanile. Ha pulito le scale, una per una, e le porge la corda.
Jorrin: Stasera tocca a te. Io l'ho solo tenuta calda.
Maerin: Jorrin, senti. Le campane…
Jorrin: Che cosa?
Giù in piazza hanno smesso di gridare. Stanno zitti tutti, con la faccia in su. Alcuni si tengono per mano.
Maerin: Niente. Domani te lo dico.
Ulmgar, dall'ultimo gradino, chiude gli occhi.
-> casa_messo

=== casa_messo
Sotto l'arco c'è un messo della torre, con il cappello in mano. Aspetta che lei lo veda.
Messo: Con i complimenti del Reggente. Il batacchio è perfetto. La nona, però, è leggera: le manca del bronzo.
Maerin: Quanto?
Messo: Sette campane. Forse otto. Dice di non pensarci stasera.
Maerin guarda in su, verso la sua.
-> casa_suona

=== casa_suona
sfondo: torre
Sale. Prende la corda. È tutto come prima: il legno, l'odore, il graffio di quando aveva dodici anni.
Da lassù si vedono i monti. In alto, dove cominciano i prati, c'è una riga di luci. Sono scese fino al bordo, tutte insieme, e guardano.
Maerin gira la corda attorno al polso. Tira con le gambe.
Al primo rintocco la riga ha un buco nel mezzo. Al secondo sono due righe. Al terzo Maerin guarda la corda.
Giù in piazza cominciano a cantare.
Più tardi apre il registro di Emmerel, e scrive la data. «Maerin, ottava campana. Suonata.»
Le sere in cui ha suonato: 3288.
-> prestito

=== prestito
sfondo: villaggio
# Capitolo 6: Un prestito
Mattina ad Aldervane. Sul tavolo della Nonna ci sono la zuppa, il pane e una lettera con il sigillo della torre.
Maerin: «Mentre eri ai prati ho rimandato a casa le campane, una per paese. Con un nastro, e con la tua firma. Spero che non ti dispiaccia.»
Haldrek: Le ha ridate. Tutte. Perché?
Maerin gira il foglio.
Maerin: «Adesso ti prego di chiederle in prestito.»
Haldrek: Poteva tenersele.
Maerin: Così le prendevano a lui. In questo modo le danno a me.
Jorrin è sulla porta. Ha già le mani sporche di grasso per il gancio.
Jorrin: Ieri hai detto: domani te lo dico. È domani.
* «La campana mi serve. Tutta intera, per sempre.» -> prestito_vero
* «La portiamo a lucidare. Torna fra una settimana.» -> prestito_bugia

=== prestito_vero
~ jorrin_vero = si
~ pieta + 1
Jorrin: Per sempre quanto?
Maerin: La fondono. Diventa un pezzo di quella grande. Dopo, di sera, non dovrà più suonare nessuno.
Jorrin: E io che cosa faccio, di sera?
Maerin: Quello che vuoi.
Jorrin guarda il campanile. Si vede che sta cercando qualcosa che vuole, e che non gli viene in mente niente.
-> prestito_gancio

=== prestito_bugia
~ jorrin_falso = si
Jorrin: A lucidare! Allora le tolgo io le ragnatele, prima. Non voglio che là pensino male di noi.
Sale di corsa. Da sopra arriva la sua voce, che canta. È stonata, ed è contenta.
Haldrek: Era facile.
Maerin: Sì.
Haldrek: Prima ti venivano peggio.
-> prestito_gancio

=== prestito_gancio
Mastra Angrith svita l'ultima vite. L'aveva stretta ieri sera. Non dice niente, ma la vite se la mette in tasca.
Mastra Angrith: Sul registro che cosa scrivo? «Data»?
Maerin: «Prestata».
Mastra Angrith: Allora ci vuole la data di quando torna.
La penna resta ferma sul foglio. Poi Angrith lo chiude così, con la riga a metà.
-> prestito_brannoth

=== prestito_brannoth
sfondo: bosco
La seconda è a Brannoth. Fra le case bruciate hanno tirato su quattro muri, e in mezzo ai muri la campana, prima ancora dei tetti.
Davanti ci sono i forconi, in fila. Dietro i forconi c'è una bambina, con una capra.
Nyssel: È arrivata tre giorni fa! Con il nastro! Non potete regalare una cosa e poi volerla!
-> (drusk_con_noi) prestito_drusk
Dietro di lei c'è un uomo grande, con la barba da lavare e una scure. Non la alza.
Nyssel: Drusk, diglielo!
Drusk: L'inverno scorso ho dormito sotto un carro, Nyssel. Se quella roba finisce la nebbia, io la porto a spalla.
~ drusk_con_noi = si
-> covoni_nona

=== prestito_drusk
Drusk: Nyssel. Vieni via di lì.
Nyssel: Stai con loro?
Drusk: Sto con chi mi ha detto che resto a casa mia. Dammi la capra.
Nyssel: No.
Drusk la prende in braccio, lei e la capra. Prende un calcio da tutte e due.
-> covoni_nona

=== covoni_nona
sfondo: bosco
La campana scende dai muri piano, con le corde. Il nastro è rimasto impigliato, e nessuno si prende la briga di toglierlo.
-> (contadini_feriti) prestito_feriti
Tarrob: Potevate farci male. Non ce ne avete fatto.
Maerin: Mi dispiace per i forconi.
Tarrob: I forconi si raddrizzano. È che la sera adesso sentivamo qualcosa, invece di niente.
-> prestito_conta

=== prestito_feriti
Un uomo è seduto per terra e si tiene un braccio. Ulmgar gli si inginocchia accanto. L'uomo si sposta.
Tarrob: Dal tuo medico no, grazie. Aspettiamo che sia passato il tuo carro.
Maerin: Mi dispiace.
Tarrob: Anche a quelli di prima dispiaceva. Avevano un carro più piccolo.
-> prestito_conta

=== prestito_conta
Haldrek: Con questa sono due. Le altre sono sparse per tutta la valle.
Maerin: Le ho appena rimandate a casa, dice la lettera. Con il nastro.
Haldrek: Ti ricordi la prima sera? Eravamo partiti per riportarne a casa una.
Maerin lega il telo sul carro, e fa un nodo in più del necessario.
-> citta_mulino

=== citta_mulino
sfondo: villaggio
Quinto giorno, al mulino di Dunmarrow. Sul carro ci sono sei campane, coricate nella paglia come mucche.
-> (campana_data) prestito_minatori
Haldrek: Restano il guado e la strada della torre. Con questo peso si va al passo di un vecchio.
Maerin: E a ogni buca suonano.
Haldrek: Sì. L'ho notato. L'hanno notato anche nel bosco.
-> carro_campane

=== prestito_minatori
Thessik sale sul carro, e ci posa la settima. È la più piccola. Alla corda è ancora annodato un cucchiaio.
Thessik: L'ha annodato lei, perché non si perdesse. Mi ha chiesto se aveva suonato male.
Maerin: No. Suonava benissimo.
Thessik: Gliel'ho detto. Ha risposto: allora perché?
Slega il cucchiaio e se lo mette in tasca. Poi scende dal carro.
~ thessik_con_noi = 0
~ thessik_andata = si
Thessik: Io mi fermo qui. Vado a schiodare le finestre. No. A inchiodarle.
-> carro_campane

=== carro_campane
sfondo: bosco
-> (campane_persi) carro_rotto
I carri sono di là, tutti. Nella paglia le campane tremano ancora, e ci mettono molto a stare zitte.
-> carro_ghesk

=== carro_rotto
Un carro si è rovesciato nel fosso. Per tirare fuori la campana ci vogliono otto uomini, e nel fango resta la sua forma, perfetta.
-> carro_ghesk

=== carro_ghesk
Sul ponte della torre c'è Ghesk, che li aspetta seduta su una cassa. Dentro la cassa ci sono torce.
Ghesk: Ordine del Reggente. Anzi, no: dice che è una tua decisione, e che lui passa la penna.
Maerin: Quale decisione?
Ghesk: Sotto la segheria c'è un nido. Il più grande che ho visto, e ne ho visti. Quelli che entrano nelle case escono da lì.
Sirrel: Il bosco di Ellwen.
Ghesk: Quello che ne resta. Adesso fa freddo, e dormono. Fra un mese si svegliano, e a valle ci sono quattro paesi.
-> nido_parole

=== nido_parole
Ardreth: Ollin aveva sette anni. Quello che ha bussato alla nostra porta veniva da un posto così.
Sirrel: Nei nidi ci sono i piccoli, Ardreth. I grandi stanno fuori, di guardia. Dentro ci sono solo quelli che non sanno ancora volare.
Ardreth: Fra un mese sapranno.
Tutti guardano Maerin. Ormai lo fanno senza accorgersene.
Maerin: Quante case, a valle?
Ghesk: Centosessanta.
Maerin: Quante volte ci hanno provato?
Ghesk: Tutte le settimane, da quando le campane sono in viaggio.
Haldrek: Cioè da quando le abbiamo prese noi.
Maerin prende una torcia dalla cassa. È leggera. Pensava che pesasse di più.
-> nido_fuoco

=== nido_fuoco
sfondo: bosco
L'albero è vuoto dentro, e largo come una stanza. È foderato di fili grigi. Migliaia di punti chiari si alzano e si abbassano, tutti insieme.
-> (piccoli_spenti) nido_polvere
Haldrek: Respirano.
-> nido_scelta

=== nido_polvere
Sulla soglia c'è un po' di polvere grigia. Haldrek ci passa intorno, per non metterci i piedi.
-> nido_scelta

=== nido_scelta
La torcia fa un rumore piccolo, come di stoffa al vento.
* Accendilo tu. -> nido_mio
* «Ghesk. Lo faccia lei.» -> nido_ordine

=== nido_mio
~ fuoco_mio = si
Maerin si china e posa la torcia, con due mani, come si posa una cosa che si può rompere.
Poi conta. Se ne accorge a quaranta, e si ferma.
-> nido_dopo

=== nido_ordine
~ fuoco_ordinato = si
Ghesk: Sissignora.
È la prima volta che Ghesk la chiama così. Posa la torcia, si raddrizza, si pulisce le mani sui pantaloni.
Ghesk: Con gli ordini si dorme. L'ho fatto per nove anni. Si dorme male, ma si dorme.
-> nido_dopo

=== nido_dopo
Non gridano. È questo che nessuno si aspettava. Fanno un suono solo, tutti insieme, come un bicchiere quando ci passi il dito.
Sirrel si siede per terra. Toglie la corda all'arco, piano, e la arrotola intorno alla mano.
Maerin: Sirrel. Erano centosessanta case.
Sirrel: Lo so. So contare anch'io.
Il fuoco dura fino al mattino. A valle, per la prima volta dopo un mese, nelle finestre si spengono le candele. La gente va a dormire.
-> nido_grazie

=== nido_grazie
sfondo: villaggio
A colazione arriva una donna, con una torta ancora calda. Ha fatto quattro ore di strada.
Donna: È per la signora della campana. Stanotte mio figlio ha dormito nel suo letto.
Maerin la ringrazia. Taglia la torta in parti uguali, con molta cura. Una parte, alla fine, resta sul piatto.
Haldrek: Sirrel dov'è?
Nessuno risponde. L'arco è appoggiato al muro, senza corda. Manca una freccia sola.
~ sirrel_con_noi = 0
~ sirrel_andata = si
Le sere in cui Maerin ha suonato sono ancora 3288. Le altre cose, nel registro, non hanno una colonna.
-> uno_solo

=== uno_solo
sfondo: torre
# Capitolo 7: Quelli che mancano
Alla torre hanno dato a Maerin uno studio, con il camino e una finestra sul cortile. Sotto, nella fonderia, colano la nona per la seconda volta.
Ulmgar: Ti ho portato la tisana.
Maerin: Non la voglio.
Ulmgar: Lo so. Te la porto lo stesso, così ho una ragione per salire.
La posa sul davanzale, accanto a quella di ieri e a quella dell'altro ieri. Sono tutte piene.
Ulmgar: Le guardie hanno trovato Sirrel. È nel bosco, dietro quello che avete bruciato. Con quelli che sono rimasti fuori.
Maerin: Che cosa ci fa?
Ulmgar: Li tiene caldi, credo.
Maerin: Portano via i carri del carbone, Ulmgar. Senza carbone la fonderia si ferma. Devo andarci.
Ulmgar: Devi mandare qualcuno. O devi andarci tu?
Maerin prende il mantello pesante. La campana d'argento, sul bordo, si è già consumata un poco.
-> bosco_sirrel

=== bosco_sirrel
sfondo: bosco
Sirrel è appoggiata a un tronco nero. L'ultima freccia l'ha tirata in alto, sopra le teste. L'hanno vista tutti.
Maerin: Hai sbagliato mira.
Sirrel: No.
Dietro il tronco ci sono dodici luci, forse quindici. Si sono messe tutte nella sua faretra vuota.
Sirrel: Una volta mi hai chiesto di insegnarti a camminare senza fare rumore.
Maerin: Me lo ricordo.
Sirrel: Non dovevo.
* «Vattene. Lontano. E porta via la faretra.» -> sirrel_libera
* «Vieni alla torre. Lì almeno starai al caldo.» -> sirrel_cella

=== sirrel_libera
~ sirrel_libera = si
~ pieta + 1
Sirrel: Lontano dove? È tutto tuo, fino ai sassi bianchi.
Maerin: Allora oltre i sassi.
Sirrel si alza e si sistema la faretra, piano, come uno zaino con dentro un bambino. Cammina, e le foglie non fanno rumore. Nemmeno una.
-> carbone_haldrek

=== sirrel_cella
~ sirrel_presa = si
Sirrel: Al caldo. Con la porta chiusa da fuori.
Maerin: Solo fino a quando è finito.
Sirrel consegna l'arco e la corda. La faretra la tiene stretta, e nessuno dei soldati ha il coraggio di toccarla.
-> carbone_haldrek

=== carbone_haldrek
Haldrek raccoglie la freccia. È di frassino. La guarda a lungo, e poi se la infila nella cintura.
Haldrek: Con lei ho diviso il pane per tutta l'estate. Toglieva sempre la crosta.
Maerin: Haldrek, se vuoi andare anche tu…
Haldrek: Qualcuno deve starti vicino. Se me ne vado io, chi te lo dice?
Maerin: Che cosa?
Haldrek: Ancora non lo so. Quando lo so, te lo dico.
Dalla torre, in lontananza, la campana d'allarme batte quattro colpi. Vuol dire: fuoco. O vuol dire il contrario.
-> forno_porta

=== forno_porta
sfondo: sala
La porta della fonderia è chiusa da dentro. Dal buco della serratura esce un'aria fredda.
Ghesk: È Kessrin. Si è chiusa là con il soffiatore dai capelli bianchi e mezza squadra. Hanno aperto le prese d'aria.
Haldrek: E che cosa vuol dire?
Ghesk: Se il bronzo si raffredda tutto insieme, si crepa. Fra un'ora la nona è un mucchio di cocci.
~ kessrin_con_noi = 0
~ nevrin_con_noi = 0
-> (drusk_con_noi) forno_drusk
-> forno_nona

=== forno_drusk
Drusk: E allora si ricomincia tutto da capo? Con quale bronzo? Le campane sono finite.
Maerin: Per questo si entra adesso.
-> forno_nona

=== forno_nona
sfondo: sala
Le prese d'aria sono di nuovo chiuse. Lo stampo scotta, il bronzo tiene. Kessrin guarda la sua mano, che ha lasciato l'impronta sulla leva.
Kessrin: Tu lo sai che cosa si prova. Ti danno un mestiere, sei brava, ti dicono brava. E poi una sera guardi bene.
Maerin: Io ho guardato bene. Tu ti fermi a quello che vedi, io guardo quello che viene dopo.
Kessrin: Anche il mio maestro diceva così. Aveva le mani pulitissime.
Nevrin: Sotto, nella cantina, ci sono mille vasi. Ci hanno detto: dopo la nona non serviranno più. E allora perché ne soffiano altri?
Nessuno, nella fonderia, sa rispondere. Nemmeno Maerin. Lo scrive su un foglio, per ricordarsi di chiederlo.
-> citta_sedie

=== citta_sedie
sfondo: sala
Sera, nella sala del consiglio. La tavola è apparecchiata per dodici, com'era il primo giorno. Nessuno ha detto ai cuochi di togliere i piatti.
Haldrek: Ulmgar non è venuto a portarti la tisana.
Maerin guarda il davanzale. Le tazze sono quattro. Dovrebbero essere cinque.
Ghesk: L'ho visto scendere un'ora fa, con la borsa. Andava verso le vetrerie. Ho pensato: avrà un malato.
Maerin: E Wenlow?
Ghesk: Gli teneva la lampada.
~ ulmgar_con_noi = 0
~ wenlow_con_noi = 0
-> cantina_ulmgar

=== cantina_ulmgar
sfondo: sala
Il pavimento della cantina è tutto vetro. Ulmgar è seduto sull'ultimo gradino, con la borsa aperta. Dentro ci sono soltanto tappi.
-> (ulmgar_colpito) ulmgar_ferito
Ulmgar: Trecentododici. Ne ho aperti trecentododici, prima che arrivaste. Sono vecchio, i tappi sono duri.
-> ulmgar_parla

=== ulmgar_ferito
Ha una mano sul fianco, e tra le dita è rosso. Con l'altra continua a mettere i tappi in fila, per dieci.
Ulmgar: Trecentododici. La spalla no, quella è vecchia. Il resto me l'hai fatto tu, ma il punto è pulito. Ti ho insegnato bene.
-> ulmgar_parla

=== ulmgar_parla
Maerin: Ne sono usciti anche di quelli con le spine. Uno poteva ucciderti.
Ulmgar: Sì. Aveva ragione. Poi però se n'è andato anche lui.
Maerin: Perché adesso? Per nove anni non hai aperto nemmeno la bocca.
Ulmgar: Per quello. Ho visto te, con la penna in mano, e ho riconosciuto la calligrafia.
Tira fuori un foglio dalla giacca. È bianco. In fondo c'è già la firma.
Ulmgar: Il prossimo, quello che spiega come sono andate le cose, scrivilo tu. Io ho firmato prima. Così non devi chiedermelo.
* Prendi il foglio, e brucialo. -> ulmgar_brucia
* Prendi il foglio, e mettilo in tasca. -> ulmgar_tasca

=== ulmgar_brucia
~ foglio_bruciato = si
~ pieta + 1
Il foglio brucia in fretta. Ulmgar lo guarda finché resta un angolo solo.
Ulmgar: Ecco. Questa era la mia ragazza.
Le guardie lo aiutano ad alzarsi. Lui le ringrazia, una per una.
-> ulmgar_via

=== ulmgar_tasca
~ foglio_in_tasca = si
Ulmgar non sembra sorpreso. Chiude la borsa e si alza da solo, appoggiandosi al muro.
Ulmgar: Tieni la penna leggera. Se premi, si vede da dietro.
-> ulmgar_via

=== ulmgar_via
~ ulmgar_preso = si
Sulle scale si ferma, e si volta.
Ulmgar: Stasera la tisana fattela da sola. È nel barattolo blu. Due cucchiai, non tre.
Poi la porta si chiude. Haldrek è rimasto in fondo alla cantina, e sta raccogliendo i vetri con le mani.
-> notte_caldrecht

=== notte_caldrecht
sfondo: sala
Notte. Qualcuno bussa allo studio. È Caldrecht, in maniche di camicia. Maerin non lo aveva mai visto senza il mantello.
Caldrecht: Ho fatto la tua domanda. Quella del foglio. «Perché soffiano altri vasi?»
Maerin: A chi?
Caldrecht: Al vecchio. Mi ha risposto: per le scorte. Gli ho detto che dopo la nona non ci sarà più niente da mettere nei vasi. Ha riso.
Caldrecht si siede. Si guarda intorno, come se cercasse da bere, e poi non lo cerca più.
Caldrecht: Non le spegne, Maerin. Le raccoglie. È un bicchiere grande. Mi ha mentito trent'anni fa, e io gli ho costruito il bicchiere.
-> notte_ferma

=== notte_ferma
Maerin: E la gente? La nebbia finisce lo stesso?
Caldrecht: Finisce. Ma lui no. Non finisce mai più.
Maerin: Quindi funziona.
Caldrecht: Ho detto: non finisce mai più.
Maerin: Ho sentito. Al vecchio penso io, dopo. Prima la nona.
Caldrecht la guarda. Non è arrabbiato. Ha la faccia di chi apre un armadio e ci trova uno specchio.
Caldrecht: Io la fermo. Domattina, davanti al consiglio. Ho ancora quaranta guardie, e una firma che vale più della tua.
Maerin: Mi ha insegnato lei che si chiede una cosa sola, ogni mattina.
Caldrecht: Sì.
Maerin: Allora domani la chiedo io.
-> seggio_nona

=== seggio_nona
sfondo: sala
Caldrecht è seduto per terra, con la schiena contro il tavolo. Si è tolto la corona da solo. L'ha posata accanto a sé, come si posa un cappello.
Caldrecht: Trent'anni. Ogni sera pensavo: domani lo capirà qualcuno più bravo di me.
Maerin: Mi dispiace.
Caldrecht: Lo so. È questo che ti farà andare lontano.
* «Portatelo di sotto. Con una coperta.» -> caldrecht_sotto
* «Resti. Ogni mattina mi chiederà una cosa.» -> caldrecht_resta

=== caldrecht_sotto
~ caldrecht_cella = si
Lo portano via in due. Sulla porta chiede se può avere i registri vecchi, da rileggere. Maerin dice di sì.
-> seggio_corona

=== caldrecht_resta
~ caldrecht_tavolo = si
Caldrecht: E tu le farai?
Maerin: Le farà lei. Io le passo la penna.
Caldrecht ride, una volta sola. Poi si alza, e va a sedersi al posto più lontano. È una sedia scomoda. Non se n'era mai accorto.
-> seggio_corona

=== seggio_corona
~ tibbolt_con_noi = 0
~ grubbok_con_noi = 0
~ ghesk_con_noi = si
Tibbolt ha lasciato l'elmo in portineria, con un biglietto: «Torno dopo le feste. Forse non queste.» Grubbok non ha lasciato niente, e ha pagato il conto.
Ghesk: Sulla porta serve qualcuno. Se vuole, resto io, signora. È un motivo piccolo, ma ci sono abituata.
Ardreth si inginocchia per prima. Lo fa bene, come in una parata. Poi Drusk, che non sa quale ginocchio si usa. Poi le guardie, tutte.
Haldrek resta in piedi. Non per protesta. Sta guardando le tazze sul davanzale.
Ardreth: Che cosa ordina la Reggente?
Maerin pensa a una cosa vera, una sola, come ogni mattina.
Maerin: Che nessuno vada a svegliare Jorrin. Domani è festa.
-> ultima_mattina

=== ultima_mattina
sfondo: torre
# Capitolo 8: L'ultima sera
Hanno appeso la nona. Per arrivarci si salgono novantanove gradini, e il quarto scricchiola.
Drusk: Quando suona, da Brannoth si sente?
Maerin: Si sente dappertutto.
Drusk: Allora Nyssel la sente anche se si tappa le orecchie. Bene. No. Non so se è bene.
Si guarda intorno, come se qualcuno potesse avere preso nota.
Drusk: Va benissimo, volevo dire. Signora.
Maerin: Drusk. Non mi devi chiamare signora.
Drusk: Mi viene così. È un po' che mi viene.
-> mattina_strada

=== mattina_strada
Dalla finestra si vede la strada della torre. È piena. Da lontano sembra la gente della festa.
Ardreth: Non è la festa. Metà ha i picconi. E in mezzo c'è la nebbia.
Maerin: Insieme?
Ardreth: Insieme. Camminano piano, per non lasciare indietro nessuno. Non l'avevo mai visto fare.
-> (thessik_andata) strada_thessik
Ghesk: Davanti c'è Tarrob, quello delle rape. Ha un forcone raddrizzato male.
-> portone_nona

=== strada_thessik
Ghesk: Davanti c'è la capocava. Ha un piccone, e un cucchiaio appeso al collo.
-> portone_nona

=== portone_nona
sfondo: torre
Il portone ha tenuto. Sulla strada ci sono picconi, un forcone, uno zoccolo. La nebbia si è ritirata fino alla curva, e aspetta.
-> (contadini_feriti) portone_conto
Haldrek: Se ne sono andati piano, portandosi via i loro. Anche quelli che non erano i loro.
-> portone_jorrin

=== portone_conto
Haldrek: Quello con il braccio fasciato è tornato. Lo stesso di Brannoth. Ha usato l'altro braccio.
-> portone_jorrin

=== portone_jorrin
Un ragazzo è rimasto davanti al portone, da solo, con le scarpe slacciate.
Jorrin: Voglio parlare con Maerin!
Ghesk: Nome?
Jorrin: Jorrin. Ottava campana.
-> (jorrin_vero) jorrin_domanda
Jorrin: È passata una settimana. È lucida?
Maerin è alla finestra, dietro il vetro. Potrebbe aprirla. È una finestra come tutte le altre.
-> citta_fine

=== jorrin_domanda
Jorrin: Ditele che ci ho pensato. A quello che voglio fare la sera. Voglio salire a farle compagnia. Ditele solo questo.
Maerin è alla finestra, dietro il vetro. Potrebbe aprirla. È una finestra come tutte le altre.
-> citta_fine

=== citta_fine
sfondo: sala
Pomeriggio. Manca poco. La tavola è ancora apparecchiata per dodici. Sono seduti in quattro, e la quinta sedia è vuota.
Ardreth: Haldrek non è sceso a mangiare.
Drusk: L'ho visto io. Saliva. Aveva lo scudo.
Ghesk: Sarà andato a controllare la corda. È uno che controlla.
Maerin si alza. Lascia il cucchiaio accanto al piatto, dritto.
~ haldrek_via = si
-> scale_nona

=== scale_nona
sfondo: sala
Le scale sono piene di spine rotte. In fondo al corridoio c'è la porta stretta. È aperta.
Il vecchio è in piedi, senza appoggiarsi. Ha le guance rosa. Sta lavando un bicchiere, e fischietta.
Primo Campanaro: Reggente. Sei la ventiduesima. Ti hanno detto che cosa fa?
Maerin: Che cosa farà domani? Dopo?
Primo Campanaro: Domani? Domani è uguale a oggi. È questo il bello. Per sempre, uguale a oggi.
Maerin: E lei?
Primo Campanaro: Io bevo poco. Non se ne accorgerà nessuno. Ne vuoi?
Le porge il bicchiere. La luce, dentro, si alza e si abbassa. A guardarla da vicino, ha il ritmo di uno che dorme.
* «No.» -> bicchiere_no
* Maerin lo prende, e lo guarda in controluce. -> bicchiere_mano

=== bicchiere_no
~ bicchiere_rifiutato = si
Primo Campanaro: Lo diceva anche il primo. Poi ha avuto quarant'anni, e un ginocchio.
Maerin è già sulle scale. Dietro di lei il vecchio ha ricominciato a fischiettare.
-> corda_nona_prima

=== bicchiere_mano
~ bicchiere_preso = si
È tiepido. Non pesa niente. Maerin se lo porta dietro, senza pensarci, per tre gradini. Poi lo posa sul davanzale, dove c'è posto.
Primo Campanaro: Brava. Per dopo.
-> corda_nona_prima

=== corda_nona_prima
sfondo: torre
Novantanove gradini. Il quarto scricchiola. In cima il cielo è rosso, e non c'è vento.
La corda scende dalla nona fino al pavimento. Davanti alla corda c'è qualcuno.
Non ci sono guardie. Non c'è Ardreth. È una cosa da due.
Haldrek posa lo scudo per terra.
-> corda_nona

=== corda_nona
sfondo: torre
-> (fermata) corda_ferma
Haldrek è scivolato lungo la corda, piano. Adesso è seduto, e sembra che riposi. La freccia di frassino gli è caduta dalla cintura.
Maerin gli sistema la testa contro il muro. Gli allaccia lo spallaccio. Si era sempre slacciato, quello.
Poi prende la corda. La gira attorno al polso. Tira con le gambe.
-> suona_nona

=== suona_nona
Il suono arriva dopo. Prima si vede.
Dal bosco, dai prati, dal fiume, si alzano tutte insieme. Migliaia. Salgono verso la torre come neve al contrario. È bellissimo. Non finisce più.
Poi il rintocco si allontana, tocca i monti, e torna indietro. Non trova niente su cui posarsi.
Maerin aspetta di sentire qualcosa.
Giù in valle qualcuno comincia ad applaudire.
-> anno_dopo

=== anno_dopo
sfondo: villaggio
Un anno dopo. Aldervane, festa del grano. Il cielo è limpido da dodici mesi. Non c'è una nuvola, né una zanzara, né un filo di nebbia.
Il primo raccolto è stato il più ricco di sempre. Ne hanno parlato per tutto l'inverno.
Drusk: Signora. I campi. Sono venuto a dirglielo io, prima che lo leggesse.
Maerin: Dica.
Drusk: Abbiamo seminato a marzo. Siamo ad agosto. Non è nato niente. Neanche l'erba. Neanche le ortiche.
Ardreth: Dormono tutti, Reggente. In tutta la valle, la notte, non si sente un rumore. L'ho controllato casa per casa.
Il vecchio, in fondo al palco, beve un sorso piccolo. Ha i capelli scuri, adesso.
-> anno_discorso

=== anno_discorso
In piazza ci sono tutti. Aspettano. Un bambino chiede a sua madre che cosa sono quelle palline di vetro sui pali. Lei non se lo ricorda.
Maerin sale sul palco. Si sistema il mantello. In tasca c'è una vite, e un nastro. Non sa più di chi fossero.
-> (foglio_in_tasca) anno_foglio
Tira fuori un foglio, e lo apre. L'ha scritto stanotte, tenendo la penna leggera.
-> anno_fine

=== anno_foglio
Tira fuori un foglio, e lo apre. In fondo c'era già una firma. Lei ha dovuto scrivere soltanto quello che stava sopra.
-> anno_fine

=== anno_fine
Maerin: Cittadini. Se la terra non dà frutto, la colpa è di qualcuno.
La piazza ascolta. Non vola una mosca. Non ce ne sono più.
FINE: Che bel silenzio

=== corda_ferma
Lo stocco cade. Rimbalza due volte sui gradini, e poi continua a scendere da solo, finché non si sente più.
-> (colpi_dati) ferma_ferito
Haldrek: Ci hai messo meno di quanto pensassi.
Maerin: Quanto pensavi?
Haldrek: Sei.
-> ferma_corda

=== ferma_ferito
Haldrek si guarda la camicia. Poi guarda lei. Si siede sul primo gradino, con molta attenzione.
Haldrek: Dammi una mano. No, l'altra. Quella trema.
Maerin preme forte, come le ha insegnato Ulmgar. Sotto le dita è caldo.
Maerin: Perché non hai alzato lo scudo?
Haldrek: Perché ti saresti fermata allo scudo. Volevo che ti fermassi tu.
-> ferma_corda

=== ferma_corda
Nella cintura di Haldrek c'è una freccia. Maerin prova la punta con il dito. È affilata, è fatta bene.
Ci vuole molto tempo, a tagliare una corda con una freccia. Il sole scende. Nessuno dei due dice niente.
Quando l'ultimo filo si rompe, la nona dondola appena. Da dentro qualcuno bussa. Tre volte.
Maerin: Sono io. Stasera non suono.
-> ferma_fuori

=== ferma_fuori
Il vecchio la sta aspettando sulla porta stretta, con il bicchiere vuoto in mano.
Primo Campanaro: Non ho sentito niente.
Maerin: No.
Primo Campanaro: E io, stasera?
Maerin gli passa davanti. Dietro di lei, dopo un poco, si sente il bicchiere posato sul tavolo.
Nella notte aprono la cantina, i lampioni, le celle. Lo fa Maerin, una serratura alla volta, con la chiave calda di Caldrecht.
-> (sirrel_presa) ferma_sirrel
-> ferma_processo

=== ferma_sirrel
Sirrel esce con la faretra in braccio. Dentro ci sono ancora tutte. Non guarda Maerin. Le passa accanto facendo rumore, apposta.
-> ferma_processo

=== ferma_processo
sfondo: villaggio
Dieci giorni dopo. Aldervane, la piazza. Hanno messo le sedie in cerchio. Per metà ci sono seduti gli uomini, per metà qualcosa che brilla poco.
Mancano i posti di quelli del nido. Qualcuno ha pensato di lasciare le sedie lo stesso. Sono molte, e arrivano fin dietro la fontana.
In mezzo c'è uno sgabello. È basso, e zoppica. Maerin ci si siede.
Ulmgar: La domanda la faccio io, perché l'ho fatta aspettare nove anni. Lo sapevi, che cosa stavi facendo?
Maerin: Sì.
Ulmgar: Dall'inizio?
Maerin: Dalla prima sera che mi avete dato la chiave. Sì. Lo sapevo benissimo.
-> (ommu_andato) processo_ommu
-> processo_anuun

=== processo_ommu
-> (ommu_spento) processo_anuun
Ommu: Una volta sola, avevi detto. Noi abbiamo contato. Eravamo quattrocento. Adesso stiamo in un cappello.
Maerin non chiede scusa. Ci ha pensato per dieci giorni, e non ha trovato una scusa che non fosse più piccola della cosa.
-> processo_anuun

=== processo_anuun
Nyssel: Io voglio sapere quando ci ridà la campana. No. Non la voglio più. Voglio sapere e basta.
Thessik: Io voglio che venga lei, a spiegarlo a mia figlia.
Parlano fino a sera. Poi fino al mattino. Non si mettono d'accordo.
-> (sirrel_libera) processo_faretra
-> processo_fine

=== processo_faretra
A metà della notte arriva Sirrel, da oltre i sassi. Posa la faretra su una delle sedie vuote. La sedia si accende un poco.
-> processo_fine

=== processo_fine
Quando viene chiaro, la piazza è mezza vuota. Haldrek è ancora lì, con il braccio al collo. Ha portato due tazze.
Haldrek: Non hanno deciso. Dicono che continuano domani.
Maerin: E io?
Haldrek: Tu torni domani. E dopodomani. Dicono che ci vorrà un po'.
Maerin: Quanto?
Haldrek: Una ha proposto 3288 sere.
Maerin beve. È la tisana del barattolo blu. Sa di prato. Qualcuno ci ha messo tre cucchiai, invece di due.
FINE: La corda tagliata

=== citta_torna
Si torna dagli altri.
-> citta_rifugio

=== tibbolt_chiede
-> (tibbolt_visto) tibbolt_ancora
Tibbolt: Non tirate! Sono solo! Ho lasciato giù anche la lancia. No, ce l'ho in mano. Scusate, è l'abitudine.
Maerin: Caporale Tibbolt. Che cosa ci fai qui?
Tibbolt: Non sono più caporale. Nel rapporto ho scritto che vi avevo fermati. Poi mi hanno chiesto: e dove sono?
Haldrek: E tu?
Tibbolt: Ho detto: torno subito. È stato tre giorni fa, o quasi.
Maerin: Che cosa sai fare?
Tibbolt: Tengo la lancia, cucino male e dormo leggero. E se qualcuno ha paura, di solito ne ho di più io. Aiuta.
* «C'è posto anche per te.» -> tibbolt_si
* «Torna a casa, Tibbolt.» -> tibbolt_no

=== tibbolt_ancora
Tibbolt è ancora seduto dov'era. Si è fatto un cuscino con il mantello.
Maerin: Non eri tornato a casa?
Tibbolt: Stavo per alzarmi. Poi ho pensato: se passano di nuovo, magari ci ripensano. Ci avete ripensato?
* «Sì. Vieni con noi.» -> tibbolt_si
* «No. Torna a casa.» -> tibbolt_no

=== wenlow_ancora
Wenlow ha disfatto metà della borsa. L'altra metà è ancora piena.
Wenlow: Te l'avevo detto, che le disfo piano. Allora?
* «Rifalla. Vieni con noi.» -> wenlow_si
* «Non ancora.» -> wenlow_no

=== wenlow_telo_ancora
Wenlow è ancora accanto al telo. Qualcuno le ha portato una sedia.
Wenlow: Hai cambiato idea, o passavi soltanto?
* «Ho cambiato idea. Ve la riporto io, quando rifarete il campanile.» -> wenlow_campana
* «Passavo soltanto.» -> wenlow_via

=== nevrin_ancora
Nevrin è dietro la fucina, seduto al buio.
Nevrin: Non ho ancora trovato il modo di dirtelo. Ci sto provando.
* «Vieni lo stesso. Me lo dirai quando puoi.» -> nevrin_si
* «Allora torno quando l'hai trovato.» -> nevrin_no

=== drusk_ancora
Drusk cammina avanti e indietro. Si vede che non ha riposato.
Drusk: Allora? Vi serve uno senza pazienza, o ne avete trovato un altro?
* «Ci servi tu. Vieni.» -> drusk_si
* «Riposati ancora un po'.» -> drusk_no

=== kessrin_ancora
Kessrin sta soffiando su una brace piccola, tenuta fra due sassi.
Kessrin: Sono ancora qui. E non ho bruciato niente, puoi chiedere in giro.
* «L'ho chiesto. Vieni con noi.» -> kessrin_si
* «Aspetta ancora.» -> kessrin_no

=== grubbok_ancora
Grubbok è sempre sulla fontana. Accanto a lui c'è un cartello: «Cento».
Grubbok: Come vedi, il prezzo non è salito. È un'offerta.
* (rintocchi >= 100) Dagli cento rintocchi -> grubbok_paga
* (pieta >= 2) «Ti ho già lasciato andare una volta. Siamo pari.» -> grubbok_pari
* «Ancora no.» -> grubbok_no

=== tibbolt_si
~ tibbolt_con_noi = si
Tibbolt: Davvero? Così? Alla torre c'era una prova scritta.
Haldrek: Come l'hai passata?
Tibbolt: Ho copiato.
-> citta_torna

=== tibbolt_no
~ tibbolt_visto = si
Tibbolt: A casa. Certo. Allora mi siedo qui un momento, e poi vado.
Non si alza.
-> citta_torna

=== wenlow_chiede
-> (wenlow_visto) wenlow_ancora
Wenlow: Tu sei Maerin. Io sono Wenlow. A Brannoth faccio nascere la gente. L'altra notte, grazie a voi, non ho dovuto fare il mestiere opposto.
Maerin: Abbiamo fatto quello che si doveva.
Wenlow: Sì. E avete un medico solo per tutti, a cui tremano le mani.
Maerin: A Ulmgar? Non gli ho mai visto tremare le mani.
Wenlow: Gli tremano quando qualcuno dice «Bruma». Guardale, la prossima volta.
Maerin: Vuoi venire con noi?
Wenlow: Voglio che torniate tutti interi. Se per farlo devo venire, vengo.
* «Prendi la borsa, allora.» -> wenlow_si
* «La tua gente ha più bisogno di te.» -> wenlow_no

=== wenlow_si
~ wenlow_con_noi = si
Wenlow: È già pronta. Era pronta prima che me lo chiedessi.
-> citta_torna

=== wenlow_no
~ wenlow_visto = si
Wenlow: Forse. Pensaci ancora, però. Io le borse le disfo piano.
-> citta_torna

=== wenlow_dura
-> (wenlow_telo_visto) wenlow_telo_ancora
Una donna con una borsa di cuoio guarda il telo sotto il campanile. Non guarda Maerin.
Wenlow: Quella è la campana di Brannoth. L'ho sentita ogni volta che nasceva qualcuno.
Maerin: L'abbiamo tolta ai soldati. Ma quando siamo tornati era tardi.
Wenlow: Lo so. Ero nel bosco, con quaranta persone e due coperte. Ci abbiamo messo due giorni ad arrivare fin qui.
Maerin: Stanno tutti bene?
Wenlow: Adesso me lo chiedi. Che cosa ne fate, di quella campana?
* «È vostra. Quando rifarete il campanile, la porto io.» -> wenlow_campana
* «Ad Aldervane ne serve una, adesso.» -> wenlow_via

=== wenlow_campana
~ wenlow_con_noi = si
Wenlow: La porti tu. A piedi.
Maerin: A piedi.
Wenlow: Allora vengo a controllare che ci arrivi viva. Fammi vedere quel braccio. E non dirmi che non fa male.
-> citta_torna

=== wenlow_via
~ wenlow_telo_visto = si
Wenlow: Già. Serve sempre a qualcun altro.
Si siede accanto al telo, con la borsa sulle ginocchia. Come chi ha tempo.
-> citta_torna

=== nevrin_chiede
-> (nevrin_visto) nevrin_ancora
Dietro la fucina c'è un ragazzo pallido. Quando vede un lampione acceso, cambia lato della strada.
Maerin: Ti nascondi da qualcuno?
Nevrin: Da quello con il registro. Sono Nevrin. Lavoravo alle vetrerie. Sono uscito a prendere aria un mese fa, e non sono rientrato.
Maerin: Ti trattavano male?
Nevrin: No. Bene. È questo che non riesco a spiegare.
Maerin: Che cosa facevi, là dentro?
Nevrin: I vasi. Li soffiavo io. Per favore, non chiedermi che cosa ci mettevano. Non sono sicuro. E ho paura di esserlo.
Ha una spada lunga e sottile, trasparente. L'ha fatta con l'ultimo vetro.
* «Resta con noi. Quando vuoi dirmelo, me lo dici.» -> nevrin_si
* «Se non mi dici la verità, non posso aiutarti.» -> nevrin_no

=== nevrin_si
~ nevrin_con_noi = si
Nevrin: E se non te lo dico mai?
Maerin: Allora avrò un amico che non mi dice una cosa. Ne ho già altri.
Nevrin: Grazie. Non bacio nessuno, sono pieno di fuliggine.
-> citta_torna

=== nevrin_no
~ nevrin_visto = si
Nevrin: Hai ragione. È quello che mi dico anch'io.
Torna dietro la fucina, dove la luce dei lampioni non arriva.
-> citta_torna

=== grubbok_chiede
-> (grubbok_visto) grubbok_ancora
Grubbok è seduto sulla fontana. Ha un elmo nuovo e una cesta vuota.
Grubbok: Le cipolle sono finite, e alla torre hanno saputo che vi ho avvisati. Sono disoccupato.
Maerin: Mi dispiace, Grubbok.
Grubbok: A me no. Ho deciso di assumervi. Cioè, di farmi assumere. Costo cento rintocchi.
Maerin: Cento rintocchi? E che cosa sai fare?
Grubbok: Sto in mezzo a una strada, e nessuno passa. Ti sembra poco? Hai visto quanto è difficile spostarmi.
* (rintocchi >= 100) Dagli cento rintocchi -> grubbok_paga
* (pieta >= 2) «Ti ho già lasciato andare una volta. Siamo pari.» -> grubbok_pari
* «Adesso no.» -> grubbok_no

=== grubbok_paga
~ grubbok_con_noi = si
~ rintocchi - 100
Grubbok conta le monete due volte. Poi ne ridà una a Maerin.
Grubbok: Questa è falsa. Dalla a qualcuno della torre.
-> citta_torna

=== grubbok_pari
~ grubbok_con_noi = si
Grubbok: Pari? Un gabelliere non è mai pari con nessuno.
Maerin: Allora mi devi qualcosa.
Grubbok: Ecco, vedi? Lo sapevo che eri portata. E va bene. Ma il vitto è a carico tuo.
-> citta_torna

=== grubbok_no
~ grubbok_visto = si
Grubbok: Come vuoi. Resto qui. Se cambi idea, il prezzo è lo stesso. Forse.
-> citta_torna

=== drusk_chiede
-> (drusk_visto) drusk_ancora
Drusk ha un braccio fasciato e la scure appoggiata alle ginocchia.
Drusk: Tu sei quella che l'altra notte continuava a dirmi di calmarmi.
Maerin: Ti sei calmato?
Drusk: Mi avete dovuto stendere. Però, quando mi sono svegliato, il granaio aveva ancora le porte. E Nyssel anche la capra.
Maerin: Siamo venuti per aiutarvi.
Drusk: Lo dicevate mentre vi tiravo la scure. Ci vuole pazienza. Se vi serve uno che non ne ha, eccomi.
* «Vieni.» -> drusk_si
* «Prima guarisci.» -> drusk_no

=== drusk_mura
-> (drusk_visto) drusk_ancora
Drusk è seduto sotto le mura, senza la scure. Gliel'ha presa Nonna Yrsel, per la legna.
Drusk: Potevi lasciarmi là fuori. Ero venuto a farti del male.
Maerin: Lo so. Ne avevi motivo.
Drusk: Mia sorella ha aspettato una notte intera, davanti a un campanile vuoto. Poi mi ha detto che le hai lasciato il pane.
Maerin: Era poco.
Drusk: Era poco. Ma lei l'ha diviso con la capra, quindi le è bastato. Che cosa vuoi da me?
* «Aiutami a non arrivare più tardi.» -> drusk_si
* «Niente. Riposati.» -> drusk_no

=== drusk_si
~ drusk_con_noi = si
Drusk: Va bene. Ma cammino davanti io. Così, se cambiate strada, me ne accorgo.
-> citta_torna

=== drusk_no
~ drusk_visto = si
Drusk: Io sto bene. È la scure che si annoia.
-> citta_torna

=== kessrin_chiede
-> (kessrin_visto) kessrin_ancora
Kessrin ha i polsi legati con un nastro. Si potrebbe slegare da sola, e non lo fa.
Sirrel: Ti ho portato l'acqua. Non è avvelenata.
Kessrin: Peccato. Avrei saputo che cosa meritavo.
Maerin: Perché lavoravi per loro?
Kessrin: Mi avevano promesso un forno. Per il pane. Prima, però, c'era sempre un'altra cosa da fondere.
Sirrel: Maerin, garantisco io per lei. Male, ma garantisco.
* «Slegala.» -> kessrin_si
* «Non ancora.» -> kessrin_no

=== kessrin_mura
-> (kessrin_visto) kessrin_ancora
Kessrin è alla fucina, sorvegliata da Angrith. Più che sorvegliata, sta attizzando il fuoco.
Kessrin: Stanotte non sono riuscita ad accendere la torcia. Io, che accendo anche i sassi bagnati.
Maerin: Me ne sono accorta.
Kessrin: Sirrel dice che posso restare solo se me lo chiedi tu.
Maerin: E tu che cosa vuoi?
Kessrin: Un posto dove il fuoco serva a scaldare qualcosa.
* «Allora resta.» -> kessrin_si
* «Devo pensarci.» -> kessrin_no

=== kessrin_si
~ kessrin_con_noi = si
Kessrin: Non ti prometto di essere coraggiosa. Ti prometto di chiedere ogni volta che cosa stiamo bruciando.
-> citta_torna

=== kessrin_no
~ kessrin_visto = si
Kessrin: Hai ragione a non fidarti. Io aspetto. So aspettare: ho lievitato pane per anni.
-> citta_torna
`,
});
