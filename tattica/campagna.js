// Campagna d'esempio, originale: mondo, personaggi e mappe nati per questo gioco.
// Una scena della storia con lo stesso nome di una mappa comincia con quella battaglia.
(function (root, dati) {
  if (typeof module === 'object' && module.exports) module.exports = dati; else root.CAMPAGNA = dati;
})(typeof self !== 'undefined' ? self : this, {
  id: 'nona-campana', titolo: 'Le cronache di Aldervane',
  bussare: 'strada', // da quando Maerin sa che cos'è la Bruma (la scelta nella sala) su ogni campana può suonare o bussare
  descrizione: 'Otto campane tengono lontana la Bruma. La nona non ha mai suonato. Una sera ne manca una, ed era il turno di Maerin.',
  // La musica segue il luogo (sfondo della scena) e la luce della mappa. Qui solo le eccezioni: i nomi sono quelli di musica.js.
  musiche: {
    scene: {
      inizio: 'festa', ceneri: 'triste', allarme: 'notte', dopo_selce: 'triste', dopo_zeno: 'triste', processo: 'sala', consiglio: 'sala', confessione: 'triste', jorrin_vero: 'triste', piazza_polvere: 'triste', saluto_drusk: 'triste', nona: 'torre', registro_fine: 'finale',
      casa_nyssel: 'triste', anno_meta: 'finale', piazza_notte: 'triste', ardreth_addio: 'triste', vero_voto: 'finale', tace_festa: 'festa', casa_festa: 'festa',
      cerchio_tomba: 'triste', corda_nona_prima: 'vento', suona_nona: 'vento', anno_dopo: 'triste', corda_ferma: 'vento', ferma_ferito: 'triste', ferma_processo: 'sala', processo_fine: 'finale',
    },
    mappe: {
      cappella: 'capo', rovi: 'capo', sala: 'capo', suilen: 'capo', fonderia: 'capo', vetrata: 'capo', gancio: 'capo', ponte_ardreth: 'capo', porta_torre: 'capo', seggio_nona: 'capo',
      nona: 'fine', buca_grande: 'fine', sassi_bianchi: 'fine', sala_rivolta: 'fine', portone_nona: 'fine', scale_nona: 'fine', corda_nona: 'vento',
    },
    finali: { 'Che bel silenzio': 'vento' },
  },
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
    { nome: '2 · Due fumi', scena: 'capitolo_due', liv: 2, vars: { villaggio_salvo: 1, luce_con_noi: 1 } },
    { nome: '3 · Aldervane', scena: 'arrivo', liv: 8, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1 } },
    { nome: '4 · La torre muta', scena: 'porte_torre', liv: 12, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1 } },
    { nome: '5 · I prati alti', scena: 'ponte_nebbia', strada: 'Le radici', liv: 17, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici' } },
    { nome: '6 · L’altra riva', scena: 'discesa', strada: 'Le radici', liv: 20, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici', batacchio_nido: 1 } },
    { nome: '7 · Nove giorni', scena: 'conta', strada: 'Le radici', liv: 27, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici', bruma_in_citta: 1, gente_via: 1 } },
    { nome: '8 · Stasera non suono', scena: 'mattina_nona', strada: 'Le radici', liv: 29, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'radici', ghesk_con_noi: 1, thessik_con_noi: 1, jorrin_alla_torre: 1, gente_sa: 1 } },
    { nome: '5 · Noi e noi', scena: 'foglio_due', strada: 'Il guado', liv: 16, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado' } },
    { nome: '6 · Una porta alla volta', scena: 'porta_prima', strada: 'Il guado', liv: 15, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado', guado_ardreth: 1 } },
    { nome: '7 · Da due parti', scena: 'due_parti', strada: 'Il guado', liv: 18, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado', guado_ardreth: 1, thessik_con_noi: 1, drusk_partito: 1, brannoth_data: 1 } },
    { nome: '8 · Metà campo', scena: 'firma_mattina', strada: 'Il guado', liv: 19, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'guado', guado_ardreth: 1, thessik_con_noi: 1, drusk_partito: 1, brannoth_data: 1 } },
    { nome: '5 · Una pentola in piazza', scena: 'piazza_notte', strada: 'La rivolta', liv: 14, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta' } },
    { nome: '6 · Pentole', scena: 'rivolta_fucine', strada: 'La rivolta', liv: 14, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta' } },
    { nome: '7 · L’altra metà', scena: 'veglia_torre', strada: 'La rivolta', liv: 18, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta', thessik_con_noi: 1 } },
    { nome: '8 · Bussare (dopo aver detto tutto)', scena: 'torre_mattina', strada: 'La rivolta', liv: 17, vars: { villaggio_salvo: 1, drusk_con_noi: 0, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta', rivolta_vero: 1, drusk_perso: 1, thessik_con_noi: 1 } },
    { nome: '8 · Bussare (dopo aver taciuto)', scena: 'torre_mattina', strada: 'La rivolta', liv: 17, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 0, ommu_con_noi: 0, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, guerra: 1, strada: 'rivolta', rivolta_tace: 1, ulmgar_lasciato: 1, ommu_lasciato: 1, thessik_con_noi: 1, ulmgar_con_noi: 0 } },
    { nome: '5 · Il posto a tavola', scena: 'seggio', strada: 'La nona campana', liv: 19, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 1, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, strada: 'nona' } },
    { nome: '6 · Un prestito', scena: 'prestito', strada: 'La nona campana', liv: 20, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 0, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, strada: 'nona', ommu_andato: 1, thessik_con_noi: 1, miniera_libera: 1, campana_data: 1, quieti_spenti: 1 } },
    { nome: '7 · Quelli che mancano', scena: 'uno_solo', strada: 'La nona campana', liv: 21, vars: { villaggio_salvo: 1, drusk_con_noi: 1, tibbolt_con_noi: 1, wenlow_con_noi: 1, kessrin_con_noi: 1, nevrin_con_noi: 1, ardreth_con_noi: 1, ommu_con_noi: 0, luce_con_noi: 1, luce_difesa: 1, domanda: 1, vasi_aperti: 1, medicine: 1, sei_campane: 1, ardreth_vista: 1, strada: 'nona', ommu_andato: 1, fuoco_mio: 1, jorrin_vero: 1, contadini_feriti: 1, sirrel_andata: 1, sirrel_con_noi: 0, thessik_andata: 1 } },
    { nome: '8 · L’ultima sera', scena: 'ultima_mattina', strada: 'La nona campana', liv: 22, vars: { strada: 'nona', drusk_con_noi: 1, ardreth_con_noi: 1, ghesk_con_noi: 1, ommu_andato: 1, jorrin_vero: 1, sirrel_libera: 1, foglio_in_tasca: 1, thessik_andata: 1, contadini_feriti: 1, ulmgar_con_noi: 0, sirrel_con_noi: 0 } },
  ],
  epiloghi: { 'Metà campo': {
    'haldrek-maerin': "Haldrek e Maerin fecero il giro della riga ogni sera, per anni. Lui diceva che era per i sassi.",
    'maerin-ulmgar': "La stanza di Ulmgar ha due porte e tre tazze. La terza la lava anche quando Maerin non viene.",
    'maerin-sirrel': "Una notte Sirrel tornò a vedere il suo bosco. Chiese permesso. Le diedero una ghianda, e la piantò di qua.",
    'haldrek-kessrin': "Kessrin mise un cartello dove è sepolta la nona: «Qui sotto non c’è niente». Haldrek ci aggiunse: «Per fortuna».",
    'maerin-thessik': "Thessik aprì un forno con i suoi ottanta. Il pane viene duro come la roccia. Lo comprano tutti, da tutte e due le parti.",
  }, 'La terra resa': {
    'haldrek-maerin': "Haldrek costruì una panca davanti al campanile vuoto. Ci stanno in due. Di solito ci stanno in due.",
    'maerin-ulmgar': "Ulmgar scrisse un foglio nuovo, con dentro tutto. È lungo quaranta pagine. Maerin corresse solo una virgola.",
    'maerin-sirrel': "Sirrel insegnò ai bambini a camminare senza fare rumore. Alle luci, invece, insegnò a farne un poco.",
    'maerin-thessik': "Quando si discute, a Dunmarrow, Thessik cade ancora per terra apposta. Funziona sempre.",
    'haldrek-kessrin': "Con le trecento lance rimaste Kessrin fece una ringhiera lunga fino ai prati. Haldrek la provò tutta, appoggiandosi.",
  }, 'I prati tornano': { // che fine fanno i legami arrivati al terzo grado, al posto dell'epilogo comune
    'haldrek-maerin': "Haldrek aprì una locanda oltre il passo. Sull’insegna c’è una campana storta. L’aveva disegnata Maerin, e lui non disse mai che era storta.",
    'maerin-sirrel': "Sirrel attraversò il passo tre volte in un anno, e ogni volta con una freccia sola nella faretra. Le altre le aveva piantate: erano di frassino.",
    'maerin-drusk': "La quarantunesima porta Drusk la fece senza che nessuno l’avesse ordinata. È appoggiata a un muro. Dietro c’è scritto: per quando sai dove metterla.",
    'ulmgar-drusk': "Ogni inverno Drusk portava a Ulmgar un carro di legna, oltre il passo, e si fermava finché non era finita.",
    'ulmgar-sirrel': "Sirrel gli portava erbe che nessun libro nominava. Ulmgar le lasciò chiamare tutte con nomi di cinghiali.",
    'haldrek-kessrin': "Con mezza nona Kessrin e Haldrek fusero trecento campanelli, uno per ogni porta di Karrowen. Suonano solo se qualcuno bussa.",
  } },
  prosegue: 'ultima_scelta', // la storia continuerà: ai finali la partita resta salvata e si può tornare a questa scena
  // Chi comincia da un capitolo più avanti ha già in borsa i primi di questa lista.
  pegniPronti: ['suole', 'gettone', 'dente', 'nastro', 'fischietto', 'dado', 'sasso', 'quaderno', 'fune', 'scaglia', 'sperone', 'piccone', 'rovo', 'bottone', 'medaglia', 'tizzone', 'penna', 'borchia', 'sigillo', 'specchietto', 'laccio', 'guanto', 'campanello', 'canto', 'fazzoletto', 'batacchio', 'mantello', 'tazza', 'lanterna'],
  traslochi: { verita: 'porte_torre', tre_colpi: 'porte_torre', suona: 'porte_torre', bruma: 'porte_torre', fine_alba: 'porte_torre', fine_veglia: 'porte_torre', fine_silenzio: 'porte_torre', fine_cannoni: 'porte_torre' }, // scene tolte: chi era lì riparte da qui
  arruolaDal: 2, // da quale capitolo si arruolano i personaggi dell'editor: nel primo la squadra è piccola e le battaglie sono pensate per lei
  dallInizio: ['sirrel', 'ulmgar'], // nelle partite cominciate prima del capitolo 1 nuovo erano già in squadra
  eroi: [
    { id: 'maerin', nome: 'Maerin', classe: 'campanara', liv: 1, capo: true, armi: ['spadavecchia'], sprite: '@maerin', stat: { pv: 24, for: 6, mag: 2, abi: 8, vel: 9, fort: 8, dif: 5, res: 3 } },
    { id: 'haldrek', nome: 'Haldrek', classe: 'corazziere', liv: 2, armi: ['lanciavecchia', 'giavellotto'], sprite: '@haldrek', stat: { pv: 28, for: 7, mag: 0, abi: 6, vel: 4, fort: 4, dif: 8, res: 1 } },
    { id: 'sirrel', nome: 'Sirrel', classe: 'arciere', liv: 1, armi: ['arcovecchio'], sprite: '@sirrel', cond: 'sirrel_con_noi', stat: { pv: 22, for: 6, mag: 1, abi: 8, vel: 7, fort: 5, dif: 4, res: 2 } },
    { id: 'ulmgar', nome: 'Ulmgar', classe: 'curatrice', liv: 1, armi: ['rintocco', 'brace'], sprite: '@ulmgar', cond: 'ulmgar_con_noi', stat: { pv: 21, for: 1, mag: 6, abi: 5, vel: 6, fort: 7, dif: 3, res: 7 } },
    { id: 'drusk', nome: 'Drusk', classe: 'predone', liv: 3, armi: ['scurevecchia'], sprite: '@drusk', cond: 'drusk_con_noi', stat: { pv: 29, for: 9, mag: 0, abi: 6, vel: 7, fort: 3, dif: 5, res: 1 } },
    { id: 'kessrin', nome: 'Kessrin', classe: 'fuochista', liv: 3, armi: ['brace'], sprite: '@kessrin', cond: 'kessrin_con_noi', stat: { pv: 23, for: 1, mag: 9, abi: 8, vel: 7, fort: 4, dif: 3, res: 7 } },
    { id: 'tibbolt', nome: 'Tibbolt', classe: 'arciere', liv: 4, armi: ['arcovecchio'], sprite: '@tibbolt', cond: 'tibbolt_con_noi', stat: { pv: 31, for: 7, mag: 0, abi: 7, vel: 7, fort: 9, dif: 6, res: 2 } },
    { id: 'wenlow', nome: 'Wenlow', classe: 'curatrice', liv: 4, armi: ['rintocco', 'brace'], sprite: '@wenlow', cond: 'wenlow_con_noi', stat: { pv: 27, for: 2, mag: 8, abi: 7, vel: 7, fort: 7, dif: 4, res: 7 } },
    { id: 'grubbok', nome: 'Grubbok', classe: 'predone', liv: 5, armi: ['scurevecchia'], sprite: '@grubbok', cond: 'grubbok_con_noi', stat: { pv: 34, for: 10, mag: 0, abi: 6, vel: 6, fort: 5, dif: 6, res: 1 } },
    { id: 'nevrin', nome: 'Nevrin', classe: 'spadaccino', liv: 5, armi: ['vetro'], sprite: '@nevrin', cond: 'nevrin_con_noi', stat: { pv: 27, for: 7, mag: 2, abi: 10, vel: 11, fort: 5, dif: 4, res: 4 } },
    { id: 'ardreth', nome: 'Ardreth', classe: 'alfiere', liv: 8, armi: ['lancia', 'giavellotto', 'lama'], sprite: '@ardreth', cond: 'ardreth_con_noi', stat: { pv: 38, for: 11, mag: 1, abi: 10, vel: 9, fort: 5, dif: 10, res: 4 } },
    { id: 'ommu', nome: 'Ommu', classe: 'sciame', liv: 8, armi: ['sussurro', 'chiarore'], sprite: '@ommu', cond: 'ommu_con_noi', stat: { pv: 27, for: 1, mag: 11, abi: 10, vel: 12, fort: 9, dif: 3, res: 11 } },
    { id: 'skarth', nome: 'Skarth', classe: 'spettro', liv: 10, armi: ['fulmine', 'lama'], sprite: '@skarth', cond: 'skarth_con_noi', stat: { pv: 36, for: 10, mag: 12, abi: 9, vel: 9, fort: 1, dif: 7, res: 8 } },
    { id: 'thessik', nome: 'Thessik', classe: 'predone', liv: 20, armi: ['bipenne', 'accetta'], sprite: '@thessik', cond: 'thessik_con_noi', stat: { pv: 43, for: 17, mag: 1, abi: 10, vel: 10, fort: 4, dif: 9, res: 3 } },
    { id: 'ghesk', nome: 'Ghesk', classe: 'corazziere', liv: 22, armi: ['alabarda', 'giavellotto'], sprite: '@ghesk', cond: 'ghesk_con_noi', stat: { pv: 46, for: 17, mag: 0, abi: 11, vel: 7, fort: 5, dif: 19, res: 5 } },
  ],
  mappe: {
    campi: {
      nome: 'I campi della festa', luce: 'tramonto', premio: 40, imboscata: true, partenze: [[3, 7], [4, 7]], obiettivo: { tipo: 'tutti' },
      righe: ['t.....tt', '..:.....', 't.:..h..', '..::....', 'c..:..t.', '...C...c', '.w.:....', '...::.t.', 't...:...', 'tt..:..t'],
      nemici: [
        { classe: 'lupo', debole: true, liv: 1, x: 5, y: 3 }, { classe: 'lupo', debole: true, liv: 1, x: 1, y: 3 }, { classe: 'lupo', debole: true, liv: 1, x: 3, y: 1 },
        { classe: 'lupo', debole: true, liv: 1, x: 7, y: 3, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin: Lupi. Tre, proprio sulla strada di casa.\nHaldrek: Dei lupi veri scapperebbero dalla musica. Questi sono di Bruma.\nMaerin: Allora ci serve una campana. Quella dei mietitori è lì, poco distante da noi.\nHaldrek: È piccola. Li manderà via?\nMaerin: No. Ma farà male a tutti quelli che la sentono.\nMaerin: Io ci salgo e suono, tu tienimi lontano quelli che restano.\nMaerin: Ho ancora le scarpe da ballo. Pazienza." },
        { quando: 'suona', testo: "Haldrek: Ha funzionato! Il suono sembra fargli male!\nMaerin: Il bronzo trema ancora. Se lo ribatto adesso si crepa. Un momento e riprovo.\nHaldrek: E intanto?\nMaerin: Intanto si fa alla tua maniera.\nHaldrek: Stammi dietro lo scudo." },
        { quando: 'turno', turno: 2, testo: "Haldrek: Lo scudo ferma la lama, e le zanne valgono come lame. Mandali da me.\nHaldrek: Tu stammi accanto. In due si colpisce meglio e si schiva di più.\nHaldrek: E tieni il polso dritto, quando affondi. Lo giri in fuori." },
        { quando: 'rinforzi', turno: 4, testo: "Maerin (stupore): Un altro! Viene dal lato del pozzo.\nHaldrek: Finché non suona l'ultima campana ne arriveranno sempre.\nMaerin: Sbrighiamoci con questi e corriamo a vedere perché manca." },
        { quando: 'vittoria', testo: "Haldrek: Era l'ultimo. La strada è libera. Hai il fiatone?\nMaerin: No. Corri! Voglio vedere il campanile." },
      ],
    },
    ponte: {
      nome: 'Il ponte di Aldervane', premio: 100, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMt..:.t', 'Mt...:..', 't..h.:.t', '....::..', '..t.:..t', '~~~==~~~', '~~~==~~~', 't...:..t', '..t.:...', '....:.h.', 't...::..', 'tt...:.t'],
      nemici: [
        { classe: 'predone', liv: 1, x: 4, y: 7, ia: 'attacca' }, { classe: 'fuochista', liv: 1, x: 2, y: 4, ia: 'attacca' },
        { classe: 'spadaccino', liv: 1, x: 5, y: 3, ia: 'attacca' }, { classe: 'arciere', liv: 1, x: 3, y: 2, ia: 'guardia' },
        { classe: 'predone', nome: 'Grubbok il Gabelliere', sprite: '@grubbok', liv: 2, x: 5, y: 1, capo: true, ia: 'fermo', pegno: 'gettone', mossa: 'sbarra' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Grubbok: Alt! Il ponte è chiuso per ordine del Reggente.\nMaerin: Di qui è passato un carro con la mia campana. Per lui era aperto?\nGrubbok: Lui aveva il permesso. Da regolamento. Voi ce l'avete?\nHaldrek: Ti sta facendo perdere tempo, Maerin.\nHaldrek: Più parliamo, più il carro si allontana.\nMaerin: Allora smettiamo di parlare.\nHaldrek: Guardate che cosa hanno in mano.\nHaldrek: Le lame mandatele a me, che ho lo scudo. Sugli arcieri andateci voi con la spada.\nSirrel: Quelli che lanciano polveri lasciateli a me: la freccia arriva prima.\nUlmgar: Le mie polveri, invece, lo scudo non le ferma.\nUlmgar: Qui le chiamano incanti, ma è ortica pestata.\nUlmgar: Chi si fa male venga da me, che lo ricucio. Uno alla volta, però: ho un ago solo." },
        { quando: 'turno', turno: 2, testo: "Sirrel: Grubbok non viene avanti. Resta in fondo, a guardare la strada.\nMaerin: Controlla quanto si è allontanato il carro. È pagato per farci arrivare tardi." },
        { quando: 'scontro', chi: 'Grubbok', con: 'maerin', testo: "Grubbok: Uff. Proprio alla campanara di casa mia mi tocca chiudere il ponte?\nMaerin: Sono io che ti sveglio ogni sera, quando dormi sul banco della gabella.\nGrubbok: Appunto! Adesso è una questione personale." },
        { quando: 'scontro', chi: 'Grubbok', con: 'haldrek', testo: "Grubbok: Haldrek? Tu portavi la nostra divisa!\nHaldrek: L'ho restituita.\nGrubbok: Nessuno la restituisce. Che cosa ti hanno fatto?\nHaldrek: Mi hanno dato i turni di notte. Prova tu.\nHaldrek: Togliti dal ponte, Grubbok. Non mi va di colpire uno che conosco." },
        { quando: 'scontro', chi: 'Grubbok', testo: "Grubbok: Aggredire un funzionario: trenta rintocchi di multa!" },
        { quando: 'ferito', chi: 'Grubbok', testo: "Grubbok (ira): Sessanta! Con l'aggravante sono sessanta!" },
        { quando: 'cade', chi: 'Grubbok', testo: "Grubbok (ira): Basta, basta! Il ponte è aperto. Niente multa.\nGrubbok: In dodici anni non ho mai avuto una giornata così." },
        { quando: 'vittoria', testo: "Maerin: Il carro non si vede più. Quanto vantaggio ha?\nSirrel: Un'ora. Ma Grubbok sa dove va." },
      ],
    },
    tagliata: {
      nome: 'Il bosco tagliato', premio: 80, partenze: [[5, 10], [4, 10], [5, 9], [4, 9]], obiettivo: { tipo: 'raggiungi', x: 6, y: 0 },
      righe: ['ttMMh.:t', 't..k.:.k', '.h..::.k', 'k..::..k', 'w.k:..h.', 'ww.:.k..', '.w.::..k', 'k.k.:..k', 'k...:.h.', '.kh.::.k', 'tk.k.:.t', 'ttk..:tt'],
      nemici: [
        { classe: 'predone', nome: 'Boscaiolo', liv: 0, x: 3, y: 6 }, { classe: 'predone', nome: 'Boscaiolo', liv: 0, x: 6, y: 5, ia: 'guardia' }, { classe: 'arciere', liv: 0, x: 2, y: 3, ia: 'guardia' },
        { classe: 'ombra', nome: 'Bracconiere', debole: true, liv: 0, x: 4, y: 4, ia: 'guardia' }, { classe: 'predone', nome: 'Capomastro Bodrik', sprite: '@bodrik', liv: 0, x: 5, y: 1, capo: true, ia: 'guardia', mossa: 'carica', dal: 3 },
        { classe: 'spadaccino', liv: 0, x: 7, y: 7, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Bodrik: Fermi lì! Qui si lavora. Non passa nessuno finché non abbiamo finito.\nSirrel: Finito che cosa? I ceppi sono ancora bagnati, e avete già tagliato tutto!\nBodrik: Non tutto. Me ne mancano quaranta, e mi pagano ad albero.\nMaerin: A me interessa quel carro fermo, lassù.\nMaerin: Fammici arrivare e ce ne andiamo.\nBodrik: Il carro è del Reggente. Se lo toccate, non mi pagano.\nHaldrek: Maerin, non serve batterli tutti. Basta che tu arrivi in cima." },
        { quando: 'turno', turno: 2, testo: "Sirrel: Una settimana fa, qui, non si vedeva il cielo.\nUlmgar: Mh. Una settimana fa c'era anche l'ombra.\nUlmgar: State bassi: adesso ci vedono da lontano." },
        { quando: 'rinforzi', turno: 5, testo: "Haldrek: Arriva un soldato, da est! Che cosa ci fa in mezzo ai boscaioli?\nMaerin: Fa la guardia al carro, scommetto." },
        { quando: 'scontro', chi: 'Boscaiolo', con: 'sirrel', testo: "Boscaiolo: Io taglio dove mi mettono il segno, signorina!\nSirrel: E quando finiscono gli alberi, chi ti paga?\nBoscaiolo: Me lo chiede sempre anche mia moglie." },
        { quando: 'scontro', chi: 'Bodrik', con: 'maerin', testo: "Bodrik: Dovresti ringraziarmi, tu più di tutti!\nBodrik: La Bruma si nasconde nel bosco, e io le tolgo il bosco!\nMaerin: Te l'ha detto il Reggente?\nBodrik: C'è scritto sul contratto. In grande." },
        { quando: 'scontro', chi: 'Bodrik', testo: "Bodrik: Quaranta alberi! Me ne mancavano solo quaranta!" },
        { quando: 'cade', chi: 'Bodrik', testo: "Bodrik: Va bene, va bene. Non mi sento più le braccia.\nBodrik: Guardate pure nel carro. Tanto non è quello che cercate." },
        { quando: 'vittoria', testo: "Maerin (ira): Ci sono! Aiutatemi a togliere il telo. Presto!" },
      ],
    },
    cappella: {
      nome: 'La cappella vuota', luce: 'interno', premio: 80, partenze: [[3, 9], [4, 9], [3, 10], [4, 10]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_#__#_#', '#______#', '###__###', 't..::..t', '.t.::.h.', 't..::..t'],
      nemici: [
        { classe: 'lanciere', liv: 0, x: 3, y: 6, ia: 'guardia' }, { classe: 'spadaccino', liv: 0, x: 5, y: 6, ia: 'guardia' }, { classe: 'arciere', liv: 0, x: 1, y: 4, ia: 'guardia' },
        { classe: 'fuochista', liv: 0, x: 6, y: 4, ia: 'guardia' }, { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 0, x: 4, y: 2, capo: true, ia: 'fermo', mossa: 'scavo', dal: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Ghesk: Spostate l'altare!\nGhesk: È un batacchio di ferro lungo un braccio, non può essersi sciolto.\nMaerin: Lasciate stare quell'altare!\nGhesk: È un ordine del Reggente, ragazza. Torna a casa.\nMaerin: Il Reggente ha già la mia campana. Che cosa vuole ancora, qui dentro?\nGhesk: Bah. Ragazzi, accompagnatela fuori. Con le buone.\nHaldrek: Quella è Ghesk. Se cade lei, gli altri si fermano." },
        { quando: 'turno', turno: 2, testo: "Sirrel: Haldrek, ma tu quella la conosci?\nHaldrek: Eravamo di guardia insieme, alla torre. Obbedisce sempre.\nSirrel: Lo dici come se fosse un difetto.\nHaldrek: Lo è.\nHaldrek: Anch'io obbedivo sempre. Poi mi sono stancato." },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: "Ghesk: Haldrek! Una notte sei sparito, senza dire una parola.\nHaldrek: Se avessi detto una parola, non mi avreste lasciato andare.\nGhesk: E per che cosa, poi? Avevi il turno migliore.\nHaldrek: Avevo una porta da guardare, e nessuno che mi dicesse che cosa c'era dietro.\nGhesk: Bah. Io non l'ho mai chiesto." },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: "Ghesk: Sei la figlia della campanara di prima. Mi dispiace scavare proprio qui.\nMaerin: Allora smetti.\nGhesk: Ho detto che mi dispiace. Non ho detto che smetto." },
        { quando: 'scontro', chi: 'Ghesk', testo: "Ghesk: Ho una buca da finire e una cena che si raffredda.\nGhesk: Facciamo in fretta, eh? Quella buca, poi, tocca a me riempirla." },
        { quando: 'ferito', chi: 'Ghesk', testo: "Ghesk: Non male. Ma il batacchio lo troveremo lo stesso, qui o altrove." },
        { quando: 'cade', chi: 'Ghesk', testo: "Ghesk: Fermi tutti! Basta così. Non vale la pena morire per una buca vuota." },
      ],
    },
    primanotte: {
      nome: 'La prima notte di Bruma', luce: 'notte', premio: 80, imboscata: true, partenze: [[3, 7], [4, 7], [2, 7], [5, 7]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tw....wt', '..t..t..', 'w......w', '.h....t.', '...::...', 't.F::F.t', '...CC...', '.t.::...', 'w......h', '...::..w', 't.w..t..', 'tt....tt'],
      nemici: [
        { classe: 'lupo', liv: 2, x: 1, y: 2 }, { classe: 'lupo', liv: 2, x: 6, y: 2 }, { classe: 'spettro', arma: 'lama', liv: 1, x: 3, y: 1 }, { classe: 'lupo', liv: 1, x: 7, y: 9, pegno: 'dente' },
        { classe: 'spettro', arma: 'brace', liv: 1, x: 4, y: 0, turno: 3 }, { classe: 'lupo', liv: 2, x: 0, y: 9, turno: 3 },
        { classe: 'lupo', liv: 2, x: 7, y: 4, turno: 4 }, { classe: 'spettro', arma: 'lancia', liv: 2, x: 3, y: 11, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Sirrel: Arrivano da tutte le parti. Fino al sentiero non si passa.\nMaerin: Allora restiamo qui. Quanto manca all'alba?\nUlmgar: Poco. Sei turni di guardia, se li contiamo stretti.\nUlmgar: Le mie ginocchia ne reggono quattro.\nHaldrek: Spalle ai campanelli, e nessuno resti solo.\nHaldrek: Maerin, puoi suonarli?\nMaerin: Una volta sì e una no, il bronzo deve riposare.\nMaerin: Ma finché suono, di qui non passano." },
        { quando: 'suona', testo: "Maerin (ira): Indietro! Tornate sui monti!\nSirrel: Funziona! Quelli davanti barcollano.\nHaldrek: Addosso, allora, prima che si riprendano." },
        { quando: 'turno', turno: 2, testo: "Sirrel: Quanti sono? Ne cade uno e ne spuntano due.\nUlmgar: Non contare loro, conta noi. Finché siamo in quattro, va bene.\nUlmgar: Sirrel, respira dal naso. Ti sento da qui.\nMaerin: Qui sotto c'è Aldervane. Non devono passare!" },
        { quando: 'rinforzi', turno: 3, testo: "Haldrek: Arrivano anche alle spalle! Stringete il cerchio!" },
        { quando: 'rinforzi', turno: 4, testo: "Sirrel (stupore): Ne arrivano ancora! Ma non dormono mai, questi?\nHaldrek: La Bruma non dorme. È per questo che le campane suonano ogni sera." },
        { quando: 'turno', turno: 6, testo: "Maerin (ira): Guardate dietro il monte, c'è una riga chiara! Manca poco, resistete!" },
        { quando: 'vittoria', testo: "Haldrek: È l'alba. Se ne vanno.\nUlmgar: Ci siamo tutti? Fatevi vedere, uno alla volta.\nUlmgar: Maerin, quel polso dopo me lo fai vedere, con calma." },
      ],
    },
    crinale: {
      nome: 'La torretta sul crinale', premio: 60, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMM..MMM', 'Mh.::.hM', 'M..F:..M', '.t.::.t.', 'h...::.h', 'Mt..::..', 'MM.::..t', 'M..::.hM', '.t..::..', 'h...::.t', 't..::..h', 'tt.::.tt'],
      nemici: [
        { classe: 'arciere', nome: 'Caporale Tibbolt', sprite: '@tibbolt', liv: 3, x: 4, y: 2, capo: true, ia: 'guardia', pegno: 'fischietto' }, { classe: 'arciere', liv: 1, x: 3, y: 2, ia: 'guardia' },
        { classe: 'lanciere', liv: 1, x: 2, y: 4 }, { classe: 'spadaccino', liv: 1, x: 5, y: 4 }, { classe: 'curatrice', nome: 'Cerusico', liv: 1, x: 3, y: 3, ia: 'guardia' },
        { classe: 'lanciere', debole: true, liv: 1, x: 7, y: 5, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Tibbolt (ira): Alt! Di qui non si passa, il sentiero è in riparazione!\nSirrel: È un sentiero. Che cosa c'è da riparare?\nTibbolt: I sassi. Ne mancano alcuni.\nTibbolt: Cioè, mi hanno detto di dire così.\nHaldrek: Maerin, sulla torretta c'è uno specchio.\nHaldrek: Se lo girano verso il sole, dal carro lo vedono.\nMaerin: Allora non diamogli il tempo di girarlo." },
        { quando: 'rinforzi', turno: 3, testo: "Haldrek: Ne arriva un altro, da destra. Era andato a prendere l'acqua, ha ancora il secchio." },
        { quando: 'scontro', chi: 'Tibbolt', con: 'maerin', testo: "Tibbolt: Sei tu la campanara? Ti facevo più alta.\nMaerin: Me lo dicono tutti. È colpa del campanile.\nTibbolt: Io invece sono così anche senza campanile." },
        { quando: 'scontro', chi: 'Tibbolt', con: 'haldrek', testo: "Tibbolt: Quello scudo è dei nostri! Dove l'hai preso?\nHaldrek: Dove hanno dato a te quell'arco. Solo che io, poi, me ne sono andato." },
        { quando: 'scontro', chi: 'Tibbolt', testo: "Tibbolt: Tre anni su questo cucuzzolo, e succede tutto oggi!" },
        { quando: 'ferito', chi: 'Tibbolt', testo: "Tibbolt (ira): Qualcuno giri quello specchio! No, dall'altra parte!" },
        { quando: 'cade', chi: 'Tibbolt', testo: "Tibbolt: Va bene, va bene. Il sentiero è riparato. Posso sedermi?" },
        { quando: 'vittoria', testo: "Sirrel: Lo specchio è ancora girato verso il muro.\nMaerin: Allora il carro non sa che arriviamo." },
      ],
    },
    granaio: {
      nome: 'Il granaio in fiamme', luce: 'notte', premio: 120, partenze: [[3, 11], [4, 11], [2, 12], [5, 12], [3, 12]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tt.:..tt', 't..:...t', '...:.c..', 'c..:....', '...:..c.', '.c.::...', '....:.t.', 't..F:F..', '.t..:..t', '..c.:.c.', '....:...', '.t..:..t', 't...:..t'],
      nemici: [
        { classe: 'lupo', liv: 1, x: 1, y: 3 }, { classe: 'lupo', liv: 1, x: 6, y: 3 }, { classe: 'spettro', arma: 'lancia', liv: 1, x: 3, y: 2, pegno: 'dado' },
        { eroe: 'drusk', x: 4, y: 6, ia: 'guardia' },
        { classe: 'lupo', liv: 1, x: 2, y: 0, turno: 3 }, { classe: 'spettro', arma: 'lama', liv: 1, x: 4, y: 0, turno: 3 },
        { classe: 'lupo', liv: 1, x: 7, y: 6, turno: 4 }, { classe: 'spettro', arma: 'lama', liv: 1, x: 0, y: 6, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Sirrel: Il fumo me li nasconde. Tiro a orecchio.\nHaldrek: Sono troppi per cacciarli. Ma all'alba se ne vanno da soli, basta tenere duro.\nDrusk (ira): Fuori dal mio granaio! Tutti! Quelli con quattro zampe e quelli con due!\nMaerin: Calma! Siamo qui per aiutarvi!\nDrusk: Lo diceva anche chi ci ha preso la campana!\nDrusk: Me l'hanno chiesto per piacere, e io gli ho tenuto la scala!" },
        { quando: 'scontro', chi: 'drusk', con: 'maerin', testo: "Drusk: Arrivate sempre dopo, voi. Quando è già tutto bruciato.\nMaerin: Hai ragione. Abbassa quella scure e aiutami a salvare il resto.\nDrusk (sorriso): Eh. La scure la abbasso quando vedo l'acqua." },
        { quando: 'scontro', chi: 'drusk', testo: "Drusk: Un'altra divisa, un altro bugiardo." },
        { quando: 'parla', chi: 'drusk', testo: "Maerin: Guarda dove punto la spada. Guarda da che parte sto.\nDrusk: Dalla parte del mio granaio.\nMaerin: Ci stai anche tu?\nDrusk: Ci sono nato. Spostati, ne arriva un altro." },
        { quando: 'turno', turno: 2, testo: "Sirrel: Là in fondo c'è gente alle finestre. Ci guardano.\nHaldrek: Bene. Vuol dire che sono ancora in casa.\nHaldrek: Tenete gli occhi sul fumo, non sulle finestre." },
        { quando: 'rinforzi', turno: 3, testo: "Ulmgar: Ne arrivano ancora. E vanno tutti dalla stessa parte.\nHaldrek: Spalla contro spalla. Se ci girano attorno, lasciateli girare." },
        { quando: 'rinforzi', turno: 5, testo: "Sirrel: Un altro spettro, a ovest. Ha una spada.\nSirrel: Che cosa se ne fa, uno spettro, di una spada?\nHaldrek: Quello che ce ne facciamo noi. Scudi avanti." },
        { quando: 'turno', turno: 6, testo: "Maerin: Il cielo si schiarisce. Ancora un poco!" },
        { quando: 'vittoria', testo: "Maerin: Mi tremano le gambe.\nMaerin: Guardate il sole. Non è mai stato così in ritardo.\nUlmgar: È puntualissimo. Eravamo noi ad avere fretta." },
      ],
    },
    carro: {
      nome: 'Il carro di bronzo', premio: 150, partenze: [[1, 11], [2, 11], [1, 12], [2, 12], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 6, y: 0 },
      righe: ['MMMMh.:.', 'MMht..:.', 'Mt...::t', 't.ww.:..', '.www.:.h', '.ww..:.t', 't...::..', '..t.:..M', '.h..:.MM', '...::.tM', 't.::...t', '..:...ht', '.::..ttt'],
      nemici: [
        { classe: 'spadaccino', liv: 1, x: 4, y: 8 }, { classe: 'arciere', liv: 1, x: 2, y: 7, ia: 'guardia' }, { classe: 'lanciere', liv: 1, x: 5, y: 6 },
        { eroe: 'kessrin', x: 3, y: 5, ia: 'guardia' },
        { classe: 'corazziere', nome: 'Capocarro', liv: 2, x: 6, y: 1, ia: 'guardia', capo: true, pegno: 'dado' }, { classe: 'fuochista', liv: 1, x: 5, y: 1, ia: 'guardia' },
        { classe: 'spadaccino', liv: 1, x: 7, y: 5, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Capocarro: Chiudete il passo! Se quella campana non arriva alla torre, finiamo noi nello stampo!\nHaldrek: Il carro è in cima. Basta che Maerin ci metta sopra le mani.\nSirrel: E Kessrin è lì in mezzo. Vi prego, andateci piano con lei.\nMaerin: Le parlo io. Voi tenetemi libera la strada." },
        { quando: 'scontro', chi: 'kessrin', con: 'sirrel', testo: "Sirrel: Kessrin! Ti ricordi di me?\nKessrin: Mi ricordo che mi dicevi di non giocare con il fuoco.\nSirrel: E avevo ragione!\nKessrin: Avevi ragione anche sul pane crudo. Non venire avanti, Sirrel." },
        { quando: 'scontro', chi: 'kessrin', con: 'maerin', testo: "Kessrin: Non venire più vicino! Il fuoco non sempre lo controllo, quando ho paura.\nMaerin: Allora siamo in due. Fammi avvicinare lo stesso." },
        { quando: 'scontro', chi: 'kessrin', testo: "Kessrin: Mi dispiace. Davvero. Spostatevi, per favore." },
        { quando: 'parla', chi: 'kessrin', testo: "Maerin: Kessrin. Guarda giù, verso Brannoth. Quel fumo nero lo vedi?\nKessrin: Da mezzogiorno. Mi hanno detto che bruciano le stoppie.\nMaerin: Bruciano la paglia per tenere lontani i lupi. Ieri sera gli hanno staccato la campana.\nKessrin: Ma dovevano mandargliene subito una nuova! Me l'hanno...\nKessrin: Di qui non è salito niente.\nKessrin: Va bene, mi impiccheranno. Da che parte brucio?" },
        { quando: 'rinforzi', turno: 4, testo: "Sirrel (ira): Ne arriva uno da est, tra le rocce! Corre!\nHaldrek: Lascialo correre. Arriverà stanco. Io alla sua età correvo uguale." },
        { quando: 'scontro', chi: 'Capocarro', testo: "Capocarro: Sapete quanto pesa, anche così piccola? L'ho spinta io, fin quassù!" },
        { quando: 'cade', chi: 'Capocarro', testo: "Capocarro: Prendetevela. Ma la discesa la fate voi. Io non ho più schiena." },
        { quando: 'vittoria', testo: "Maerin: Presa! Haldrek, tieni fermi i buoi. Voglio vederla.\nHaldrek: La riconosci anche sotto il telo?\nMaerin: Ha un otto inciso sul bordo. Lo troverei anche al buio.\nMaerin: Aspetta. È troppo bassa.\nMaerin: Haldrek, tira via questo telo." },
      ],
    },
    segheria: {
      nome: 'La segheria', premio: 100, partenze: [[3, 8], [4, 8], [2, 7], [5, 7], [3, 9]], obiettivo: { tipo: 'tutti' },
      righe: ['tttttttt', 'tt.tt.tt', 't..t..tt', '..k..k.t', 'k.....k.', '.k.::..k', 'c..::.k.', '...::..c', '.k.::.k.', 'c..::...', '~~~==~~~', '~~~==~~~'],
      nemici: [
        { classe: 'lupo', liv: 3, x: 2, y: 2, se: 'taglio' }, { classe: 'lupo', liv: 3, x: 5, y: 2, se: 'taglio' }, { classe: 'spettro', arma: 'brace', liv: 3, x: 3, y: 1, se: 'taglio' }, { classe: 'spettro', arma: 'lama', liv: 3, x: 1, y: 3, se: 'taglio' },
        { classe: 'lupo', liv: 3, x: 7, y: 4, turno: 3, se: 'taglio' }, { classe: 'lupo', liv: 3, x: 0, y: 3, turno: 3, se: 'taglio' }, { classe: 'spettro', arma: 'lancia', liv: 3, x: 4, y: 1, turno: 4, se: 'taglio' },
        { classe: 'predone', nome: 'Capomastro Bodrik', sprite: '@bodrik', liv: 3, x: 4, y: 3, capo: true, ia: 'guardia', se: 'difesa_bosco', mossa: 'carica' }, { classe: 'predone', nome: 'Boscaiolo', liv: 3, x: 2, y: 4, se: 'difesa_bosco' }, { classe: 'predone', nome: 'Boscaiolo', liv: 3, x: 5, y: 4, se: 'difesa_bosco' },
        { classe: 'arciere', nome: 'Boscaiolo', liv: 3, x: 1, y: 2, se: 'difesa_bosco' }, { classe: 'spadaccino', liv: 3, x: 6, y: 3, se: 'difesa_bosco' }, { classe: 'fuochista', liv: 3, x: 3, y: 4, ia: 'guardia', se: 'difesa_bosco' },
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 3, x: 4, y: 3, capo: true, ia: 'guardia', se: 'domanda', mossa: 'multa', dal: 3 }, { classe: 'lanciere', liv: 3, x: 3, y: 4, se: 'domanda' }, { classe: 'spadaccino', liv: 3, x: 5, y: 4, se: 'domanda' },
        { classe: 'corazziere', liv: 3, x: 2, y: 3, se: 'domanda' }, { classe: 'arciere', liv: 3, x: 6, y: 3, se: 'domanda' }, { classe: 'spadaccino', liv: 3, x: 4, y: 11, turno: 3, se: 'domanda' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'taglio', testo: "Maerin: Nebbia in pieno giorno! Bodrik aveva ragione, erano tutti lì dentro.\nSirrel: Finché c'erano gli alberi, restavano lì. Adesso vengono da noi.\nHaldrek: Di giorno non l'avevo mai vista. Stringetevi.\nMaerin: Tenete la linea: dietro di noi ci sono gli operai!" },
        { quando: 'inizio', se: 'difesa_bosco', testo: "Bodrik: Non ce l'ho con te, campanara. Ma ho sette uomini e una paga sola.\nMaerin: Nemmeno io ce l'ho con te. Posa quella scure.\nBodrik: Posa tu la spada.\nBodrik: Ho le mani che non si chiudono più. Fai presto, almeno.\nUlmgar: Sono in piedi da ieri. Non fategli più male del necessario." },
        { quando: 'inizio', se: 'domanda', testo: "Pellwick: La campanara ostacola un lavoro pubblico.\nPellwick: Scrivetelo a verbale, e poi prendetela.\nMaerin: Da quanto tempo lo sapevate?\nPellwick: Non sono autorizzato a rispondere.\nHaldrek: Vuol dire che lo sanno da un pezzo." },
        { quando: 'rinforzi', turno: 3, se: 'taglio', qui: 'sirrel', testo: "Sirrel (stupore): Escono dal mio faggio!\nSirrel: Ho dormito lassù per otto anni, e non mi hanno mai toccata.\nSirrel: Possibile che non mi abbiano mai vista? Tsk. Non sono così piccola.\nHaldrek: Si vede che ti hanno lasciata stare. Ci pensi dopo, ne arrivano due!" },
        { quando: 'turno', turno: 2, se: 'domanda', qui: 'sirrel', testo: "Sirrel: Gli uomini di Bodrik non si muovono. Che cosa fanno?\nMaerin: Stanno leggendo il contratto." },
        { quando: 'rinforzi', turno: 3, se: 'domanda', qui: 'haldrek', testo: "Haldrek: Ne arriva un altro alle spalle, dal ponte!" },
        { quando: 'scontro', chi: 'Bodrik', con: 'sirrel', testo: "Sirrel: In quel bosco ci vivo da otto anni!\nBodrik: E io ci mangio da venti.\nBodrik: Non farmi quella faccia, ragazza. Ho sette uomini, e ognuno ha una pentola a casa." },
        { quando: 'scontro', chi: 'Bodrik', con: 'maerin', testo: "Bodrik: Due dei miei non sono tornati. Tu che cosa avresti fatto?\nMaerin: Avrei portato via gli altri.\nBodrik: Dove? Dimmi dove, e ci vado." },
        { quando: 'scontro', chi: 'Boscaiolo', testo: "Boscaiolo: Stasera voglio dormire. Lasciami fare il mio lavoro!" },
        { quando: 'scontro', chi: 'Pellwick', con: 'maerin', testo: "Pellwick: Aggressione a un ispettore. Con due esse.\nMaerin: Scriva anche il mio nome. Finisce con la enne." },
        { quando: 'scontro', chi: 'Pellwick', testo: "Pellwick: Ogni colpo è una riga in più. Ho molta carta." },
        { quando: 'cade', chi: 'Bodrik', testo: "Bodrik: Basta, ragazzi. Posate le scuri.\nBodrik: Per quello che ci danno, non ne vale la pena. Sedetevi." },
        { quando: 'cade', chi: 'Pellwick', testo: "Pellwick: Il registro! Non bagnate il registro!" },
        { quando: 'vittoria', se: 'taglio', testo: "Maerin: Era l'ultimo. Il bosco è vuoto.\nSirrel: Sì. Adesso è vuoto davvero.\nSirrel: Dammi un momento. Uno solo." },
        { quando: 'vittoria', se: '!taglio', testo: "Maerin: Sono ancora in piedi. Tutti quanti.\nSirrel (sorriso): Anche gli alberi. Sono contenta per loro, e un po' anche per noi.\nUlmgar: Contenta per gli alberi. Questa non l'ho mai dovuta curare." },
        { quando: 'turno', turno: 4, qui: 'tibbolt', testo: "Tibbolt: Sul cucuzzolo non c'era un albero. Il primo giorno che esco, mi portano in una segheria.\nMaerin: Tira, Tibbolt.\nTibbolt: Tiro. Mi lamentavo soltanto." },
        { quando: 'turno', turno: 5, qui: 'drusk', testo: "Drusk: Quella sega l'hanno montata storta. Si vede dal dente.\nDrusk: Dopo gliela raddrizzo. Prima sgombriamo." },
        { quando: 'turno', turno: 3, qui: 'wenlow', testo: "Wenlow: Chi sanguina venga qui e non faccia l'eroe. Ho tirato fuori gente più grossa di voi." },
      ],
    },
    ceneri: {
      nome: 'I campi bruciati', luce: 'tramonto', premio: 100, imboscata: true, partenze: [[2, 11], [3, 11], [1, 11], [4, 11], [2, 10]], obiettivo: { tipo: 'raggiungi', x: 5, y: 0 },
      righe: ['tt.h.:.t', 'h..bb:bh', '.bbbb:bb', 'bkbb::bb', 'bbbb:bkb', 'cbkb:bbb', 'bbb::Cbb', 'bkb:bbbk', 'bbb:bbbb', 'tb::bkbb', '..:bbb.t', '..::..tt'],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 5, x: 2, y: 6 }, { classe: 'lupo', nome: 'Lupo di cenere', liv: 5, x: 6, y: 7 }, { classe: 'spettro', arma: 'brace', liv: 5, x: 3, y: 4, ia: 'guardia', pegno: 'lanterna' },
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 5, x: 5, y: 3 }, { classe: 'spettro', arma: 'lama', liv: 5, x: 5, y: 1, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 5, x: 0, y: 4, se: 'bosco_tagliato' }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 5, x: 0, y: 8, turno: 2, se: 'bosco_tagliato' },
        { classe: 'lupo', nome: 'Lupo di cenere', liv: 5, x: 7, y: 9, turno: 3 }, { classe: 'spettro', arma: 'lancia', liv: 5, x: 1, y: 3, turno: 4 }, { classe: 'lupo', nome: 'Lupo di cenere', liv: 5, x: 7, y: 5, turno: 5, se: 'luce_spenta' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin (stupore): Escono dalla cenere! Da sotto!\nMaerin: Casa è di là, oltre la collina. Non dobbiamo batterli tutti, dobbiamo passare.\nHaldrek: Questi non sono come quelli di ieri. Sono più arrabbiati.\nSirrel: E noi abbiamo meno frecce. Pensiamo a passare." },
        { quando: 'suona', qui: 'haldrek', testo: "Haldrek: Appena hai suonato, si sono girati tutti!\nMaerin: Verso di me?\nHaldrek: Verso la campana. Scendi da lì, prima che ti arrivino addosso!" },
        { quando: 'rinforzi', turno: 2, se: 'bosco_tagliato', qui: 'sirrel', testo: "Sirrel: Quelli a sinistra vengono dal bosco.\nMaerin: Come fai a dirlo?\nSirrel: Hanno addosso le foglie di faggio." },
        { quando: 'turno', turno: 3, qui: 'sirrel', testo: "Sirrel: Laggiù c'è una casa con la luce accesa. Teniamola alle spalle.\nSirrel: Vengono tutti da noi.\nHaldrek: Almeno sappiamo da che parte guardare." },
        { quando: 'turno', turno: 4, se: 'luce_con_noi', qui: 'haldrek', testo: "Maerin: Scotta!\nHaldrek: Che cosa?\nMaerin (ira): Niente, la tasca.\nMaerin (ira): Avanti, non fermatevi!" },
        { quando: 'turno', turno: 4, se: 'luce_spenta', testo: "Maerin (stupore): Vengono tutti da me! Mi guardano la mano, quella con la macchia.\nSirrel: Proprio tutti. Nemmeno uno guarda me, e ho l'arco teso.\nUlmgar: Coprila con la manica e vediamo se smettono. Anche con le medicine si fa così: si prova." },
        { quando: 'vittoria', testo: "Maerin: Qui l'erba è ancora verde. Da questa parte non ci seguono!" },
        { quando: 'turno', turno: 2, se: 'villaggio_salvo', qui: 'drusk', testo: "Drusk: Sembra la cenere di Brannoth. Quella l'ho fatta io.\nMaerin: Cammina, Drusk.\nDrusk: Cammino. Ma la guardo." },
        { quando: 'turno', turno: 5, qui: 'wenlow', testo: "Wenlow: Fazzoletto sulla bocca, tutti! Questa cenere entra nel petto e non esce più.\nWenlow: Sì, anche tu, campanara." },
        { quando: 'turno', turno: 6, qui: 'tibbolt', testo: "Tibbolt: Di solito le battaglie le guardavo dall'alto, con lo specchio. Da quaggiù sono molto più sporche." },
      ],
    },
    lanterne: {
      nome: 'Il ponte delle lanterne', luce: 'notte', premio: 120, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['tt.::.tt', 't..::..t', '..F::F..', '.t.::.t.', '...::...', '~~~==~~~', '~~~==~~~', '...::...', '.h.::.t.', 't..::..h', '...::...', 't..::..t'],
      nemici: [
        { classe: 'alfiere', nome: 'Capitana Ardreth', arma: 'lancia', sprite: '@ardreth', liv: 5, x: 3, y: 2, capo: true, ia: 'fermo', mossa: 'carica', dal: 3, pegno: 'sperone' },
        { classe: 'lanciere', liv: 4, x: 3, y: 5 }, { classe: 'spadaccino', liv: 4, x: 4, y: 5, pegno: 'laccio' }, { classe: 'arciere', liv: 4, x: 2, y: 4, ia: 'guardia' }, { classe: 'fuochista', liv: 4, x: 5, y: 4, ia: 'guardia' },
        { classe: 'predone', nome: 'Grubbok il Gabelliere', sprite: '@grubbok', liv: 4, x: 5, y: 3, ia: 'guardia', se: 'grubbok_nemico', mossa: 'sbarra' }, { classe: 'corazziere', liv: 4, x: 4, y: 3, ia: 'guardia', se: 'grubbok_nemico' },
        { classe: 'spadaccino', liv: 4, x: 0, y: 8, turno: 4, se: 'grubbok_a_casa' },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Ardreth: La campanara la voglio illesa. Gli altri, giù dal ponte. Ricevuto?\nMaerin: Stiamo al centro, tutti uniti.\nHaldrek: La conosco. Non ha mai perso un uomo.\nSirrel: Bene. Allora non vorrà perderne uno stasera." },
        { quando: 'turno', turno: 3, qui: 'sirrel', testo: "Sirrel: Sul fiume sale la nebbia. Tra poco non si vede più il ponte.\nHaldrek: Allora facciamo presto. Stringetevi." },
        { quando: 'rinforzi', turno: 4, qui: 'haldrek', testo: "Haldrek: Ne arriva un altro, dal fondo del ponte! E non mi sembra contento di essere in ritardo." },
        { quando: 'scontro', chi: 'Ardreth', con: 'maerin', testo: "Ardreth: Ti batti bene. Perché lo fai contro di noi?\nMaerin: Perché siete voi che state fermi sul mio ponte.\nArdreth: Giusto. Ma l'ordine non cambia." },
        { quando: 'scontro', chi: 'Ardreth', con: 'haldrek', testo: "Ardreth: Haldrek, della guardia alla forgia.\nArdreth: Ti credevo morto. Avevo fatto accendere una candela.\nHaldrek: Allora sei stata più gentile tu di tutta la torre.\nArdreth: Una sola. Costano." },
        { quando: 'scontro', chi: 'Ardreth', con: 'kessrin', testo: "Ardreth: Fuochista, sei fuori posto.\nKessrin (sorriso): È la prima volta che mi sento al posto giusto." },
        { quando: 'scontro', chi: 'Grubbok', testo: "Grubbok: Uff. La multa, con gli interessi, fa duecentoquaranta!" },
        { quando: 'cade', chi: 'Grubbok', testo: "Grubbok: Me ne vado a casa. E il palo ve lo tenete voi." },
        { quando: 'ferito', chi: 'Ardreth', testo: "Ardreth: Non è niente, è solo la gamba. Guardate avanti, non me." },
        { quando: 'cade', chi: 'Ardreth', testo: "Ardreth (ira): Basta! Giù le armi, tutti. Non perdo nessuno per un invito." },
        { quando: 'turno', turno: 2, qui: 'tibbolt', testo: "Tibbolt: Quella è la capitana Ardreth. Mi ha firmato lei il trasferimento sul cucuzzolo.\nMaerin: E adesso?\nTibbolt: Adesso spero che non mi riconosca. Tiro da dietro di te, se permetti." },
        { quando: 'turno', turno: 4, qui: 'drusk', testo: "Drusk: Soldati con le lanterne. Anche a Brannoth sono venuti così a prendere la campana, in fila, educati.\nDrusk: Stavolta la scala non la tengo." },
        { quando: 'turno', turno: 5, qui: 'wenlow', testo: "Wenlow: Chi cade dal ponte io non lo ripesco. Ve lo dico prima, così guardate dove mettete i piedi." },
      ],
    },
    casse: {
      nome: 'Il carro dei lampioni', premio: 80, partenze: [[2, 10], [3, 10], [2, 11], [3, 11], [1, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['tt.::.tt', 't..::..t', '.h.::x..', '..:::xx.', '..::..x.', 't.::..t.', '..::....', '.k.::.h.', '..:::..t', 't.::..tt', '..::....', '..::..t.'],
      nemici: [
        { classe: 'lupo', liv: 7, x: 4, y: 2 }, { classe: 'lupo', liv: 7, x: 7, y: 3 }, { classe: 'lupo', liv: 7, x: 5, y: 4 }, { classe: 'spettro', arma: 'lancia', liv: 7, x: 2, y: 2 }, { classe: 'spettro', arma: 'brace', liv: 7, x: 6, y: 5, ia: 'guardia', pegno: 'fune' },
        { classe: 'lupo', liv: 7, x: 0, y: 6, turno: 3 }, { classe: 'lupo', liv: 7, x: 7, y: 6, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin: Gli uomini del carro sono per terra, dietro le ruote. Si muovono, sono vivi!\nSirrel: I lupi non li guardano nemmeno. Stanno graffiando le casse.\nSirrel: Piano, con le unghie. Come si gratta a una porta per farsi aprire.\nMaerin: Allora prendiamoli alle spalle, finché hanno da fare." },
        { quando: 'turno', turno: 2, qui: 'ulmgar', testo: "Maerin: Attenti alle casse! Dentro si sente del vetro.\nUlmgar: E i chiodi li ha messi uno che aveva fretta. Statene lontani, ho quasi finito il filo." },
        { quando: 'turno', turno: 2, se: 'nevrin_con_noi', qui: 'nevrin', testo: "Nevrin (ira): Non rompete le casse! Vi prego, non rompetele!\nMaerin: Sono solo lampioni, Nevrin.\nNevrin: Sono tre mesi di fiato!\nNevrin: Li ho soffiati io e li ho imballati io, nella paglia, uno per uno." },
        { quando: 'rinforzi', turno: 3, testo: "Maerin (stupore): Ne arrivano altri due, uno per lato! In pieno giorno!\nSirrel: Vengono dal bosco. Corrono dritti qui, come se li avesse chiamati qualcuno." },
        { quando: 'turno', turno: 4, testo: "Maerin: Una cassa si è aperta! È uscita una luce, l'avete vista?\nHaldrek: Ho visto un lupo voltarmi le spalle per guardarla.\nHaldrek: Mi ha dato la schiena. A me. E io non l'ho colpito." },
        { quando: 'scontro', chi: 'tibbolt', testo: "Tibbolt (ira): Buono! Buono! Cuccia! Cioè… non funziona, vero?" },
        { quando: 'vittoria', testo: "Maerin: Aiutate quegli uomini ad alzarsi. Poi voglio vedere una di quelle casse." },
        { quando: 'turno', turno: 3, qui: 'tibbolt', testo: "Tibbolt: Non ci guardano nemmeno. Mi offenderei, se non fosse così comodo." },
        { quando: 'turno', turno: 5, qui: 'drusk', testo: "Drusk: Graffiano il legno come fa la capra, quando il piccolo resta chiuso dentro.\nMaerin: E la capra, poi, che cosa fa?\nDrusk: Sfonda la porta." },
        { quando: 'turno', turno: 6, qui: 'wenlow', testo: "Wenlow: Quei soldati dietro le ruote stanno bene. Li sento lamentarsi, e chi si lamenta ha fiato." },
      ],
    },
    assedio: {
      nome: 'Notte ad Aldervane', luce: 'notte', premio: 140, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 9]], obiettivo: { tipo: 'resisti', turni: 5 }, tieni: [{ x: 1, y: 6, nome: 'Pozzo' }, { x: 6, y: 6, nome: 'Fucina' }],
      righe: ['##.::.##', 't..::..t', '.c.::.c.', '...::...', 'c..::..c', '..t::t..', '...FF...', '.c.::.c.', '...CC...', 'c..::..c', '...::...', '.c.::.c.'],
      nemici: [
        { classe: 'lanciere', liv: 5, x: 3, y: 2 }, { classe: 'predone', liv: 7, x: 4, y: 2 }, { classe: 'arciere', liv: 5, x: 2, y: 1 }, { classe: 'fuochista', liv: 6, x: 5, y: 1, ia: 'guardia' },
        { eroe: 'kessrin', liv: 5, x: 5, y: 3, ia: 'guardia', se: 'villaggio_salvo' }, { eroe: 'drusk', liv: 6, x: 2, y: 3, ia: 'guardia', se: 'campana_presa' },
        { classe: 'spadaccino', liv: 6, x: 3, y: 0, turno: 3 }, { classe: 'corazziere', liv: 6, x: 4, y: 0, turno: 3, pegno: 'scaglia' }, { classe: 'predone', liv: 6, x: 0, y: 5, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin: Chiudete le case! Chi non combatte porti acqua.\nHaldrek: E chi ha paura la porti più in fretta.\nMaerin: Difendete il pozzo e la fucina di Angrith! Se li prendono, domani non si beve e non si ferra.\nMaerin: Dobbiamo tenere fino all'alba.\nMaerin: Di notti più lunghe ne ho fatte, su un campanile, con la febbre.\nMaerin: Jorrin, tu sali sul campanile. Se ne vedi dalla parte degli orti, grida più forte che puoi." },
        { quando: 'turno', turno: 2, se: 'villaggio_salvo', qui: 'sirrel', testo: "Sirrel: Vedo Kessrin, laggiù. Ha la torcia spenta.\nSirrel: Fa finta di non riuscire ad accenderla.\nMaerin: Buon segno. Vado a chiederle se vuole una mano." },
        { quando: 'turno', turno: 2, se: 'campana_presa', qui: 'drusk', testo: "Drusk (ira): Aldervane! Dov'eravate, quando bruciava Brannoth? Dov'eravate!\nMaerin: Ce l'ha con me. E ha ragione. Fatemi passare." },
        { quando: 'scontro', chi: 'kessrin', con: 'sirrel', testo: "Kessrin: Sirrel? Vattene. Se mi vedono parlare con te, daranno a me la colpa di tutto.\nSirrel: Lo facevano anche a scuola. Sei ancora viva." },
        { quando: 'scontro', chi: 'kessrin', con: 'maerin', testo: "Kessrin (ira): Mi avevano detto di dar fuoco a un granaio vuoto. Qui ci sono le luci accese!\nMaerin: È casa mia. Spegni quella torcia." },
        { quando: 'scontro', chi: 'drusk', con: 'maerin', testo: "Drusk: Avevate una scelta sola da fare. Una!\nMaerin: Lo so. Ci ripenso ogni notte.\nMaerin: Rivedo il fumo, e poi scelgo lo stesso il carro." },
        { quando: 'parla', chi: 'kessrin', testo: "Maerin: Dentro quelle case ci sono dei bambini.\nKessrin: Lo so. È un'ora che sbaglio mira, e io non la sbaglio mai.\nMaerin: Vieni a sbagliare mira dalla nostra parte." },
        { quando: 'parla', chi: 'drusk', testo: "Maerin: Con me fai quello che devi. Ma queste case non c'entrano.\nDrusk: Non sono venuto per le case. Sono venuto per te.\nMaerin: Sono qui.\nDrusk: Lo vedo. Accidenti. Speravo che scappassi." },
        { quando: 'rinforzi', turno: 3, testo: "Maerin (stupore): Ne arrivano altri dalla porta nord! Uno è un corazziere!\nUlmgar: Le mie polveri lo scudo lo passano.\nUlmgar: Fatemi posto, per una volta, e reggetemi il gomito." },
        { quando: 'turno', turno: 4, qui: 'haldrek', testo: "Haldrek: C'è qualcosa che non torna. Fanno tanto rumore e avanzano poco.\nSirrel: Magari hanno paura.\nHaldrek: O magari vogliono che guardiamo da questa parte." },
        { quando: 'turno', turno: 5, qui: 'haldrek', testo: "Haldrek: Tenete duro! Cominciano a guardarsi alle spalle.\nHaldrek: Gli è passata la voglia. Ancora un poco e girano i tacchi." },
        { quando: 'vittoria', testo: "Maerin: Se ne vanno. Ulmgar, dimmi che se ne vanno.\nUlmgar: Se ne vanno. Uno ha anche chiuso il cancello.\nUlmgar: Siediti, che hai le labbra bianche. Yrsel ha il brodo sul fuoco." },
        { quando: 'turno', turno: 3, qui: 'tibbolt', testo: "Tibbolt: Quelli sono del terzo plotone. Il biondo mi deve ancora dodici rintocchi.\nMaerin: Tibbolt.\nTibbolt: Dico solo che, se cade, gli guardo in tasca." },
      ],
    },
    fogne: {
      nome: 'Sotto il campanile', luce: 'interno', premio: 90, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#_FF___#', '#______#', '#_~~_#_#', '#_~~___#', '#____~~#', '##_#_~~#', '#______#', '#_~~_#_#', '#_~~___#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 9, x: 3, y: 1, capo: true, ia: 'guardia', pegno: 'piccone', mossa: 'scavo' }, { classe: 'predone', nome: 'Zappatore', liv: 9, x: 2, y: 2 }, { classe: 'predone', nome: 'Zappatore', liv: 9, x: 5, y: 2 },
        { classe: 'arciere', liv: 9, x: 6, y: 1, ia: 'guardia' }, { classe: 'fuochista', liv: 9, x: 4, y: 4 }, { classe: 'spadaccino', liv: 9, x: 6, y: 7 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Zappatore: Sergente, qui sotto non c'è nessun batacchio. C'è un bambino.\nGhesk: Un bambino? Dategli una coperta e non parlategli.\nGhesk: Meno vi vede in faccia, meglio è per lui.\nMaerin (ira): Ghesk! Lascialo andare!\nGhesk: Bah. Di nuovo tu. Volevo soltanto scavare un'altra buca in pace." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Ecco a che cosa serviva il baccano alle mura.\nGhesk: Lo dicevi sempre anche tu: si bussa davanti e si entra da dietro.\nHaldrek: Lo dicevo ai ragazzi. Non pensavo di sentirmelo ridire in una fogna." },
        { quando: 'turno', turno: 3, qui: 'sirrel', testo: "Sirrel: Vedo Pikkin, in fondo, seduto contro il muro.\nSirrel: Non piange. Sta parlando con qualcuno.\nMaerin (stupore): Con chi?\nSirrel: Con il muro, direi.\nSirrel: E credo che il muro gli risponda." },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: "Ghesk: È una vita che scavo per colpa di tua madre.\nMaerin: Allora smetti.\nGhesk: Magari. Ma tu dimmi dove l'ha messo, e smetto stasera." },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: "Ghesk: Potevi restare, Haldrek. Oggi saresti capitano, e io scaverei per te.\nHaldrek: E adesso per chi scavi?\nGhesk: Per Strannoc. Bah. Scavavo meglio per te." },
        { quando: 'scontro', chi: 'Ghesk', con: 'tibbolt', testo: "Ghesk: Tibbolt? Nel rapporto c'è scritto che sei morto da eroe.\nTibbolt (stupore): Davvero? L'ha scritto qualcuno di gentile.\nTibbolt: Cioè, sono vivo. Mi dispiace per il rapporto." },
        { quando: 'scontro', chi: 'Zappatore', testo: "Zappatore: Io so usare la pala! Questa è un'ascia! Non è la stessa cosa!" },
        { quando: 'ferito', chi: 'Ghesk', testo: "Ghesk: Tenete la posizione. E voi due smettete di scavare, che non serve più." },
        { quando: 'cade', chi: 'Ghesk', testo: "Ghesk: Va bene, fermi. Il bambino è là in fondo, sano.\nGhesk: Non sono venuta per lui. Coprite quella buca." },
        { quando: 'turno', turno: 4, qui: 'wenlow', testo: "Wenlow: L'acqua arriva alle caviglie, ed è gelata. Domani vi voglio tutti con i piedi nella cenere calda.\nWenlow: E il bambino lo prendo in braccio io. Voi avete le mani sporche." },
        { quando: 'turno', turno: 5, qui: 'kessrin', testo: "Kessrin (sorriso): Zappatori. Scavano dritto e puntellano male. Se tocco quel palo viene giù mezza galleria.\nMaerin: Non toccarlo.\nKessrin: Non lo tocco. Lo guardo male." },
      ],
    },
    rovi: {
      nome: 'I Rovi in città', luce: 'bruma', premio: 100, partenze: [[3, 9], [4, 9], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['##.::.##', 'c..::..c', '...::...', '.c.::.c.', '..t::t..', '...::...', '...FF...', '.c.::.c.', '...::...', '...::...', 'c..::..c', '.c.::.c.'],
      nemici: [
        { classe: 'spettro', nome: 'Skarth', arma: 'fulmine', sprite: '@skarth', liv: 11, x: 3, y: 1, capo: true, ia: 'guardia', mossa: 'spine', pegno: 'rovo' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 9, x: 2, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 9, x: 5, y: 3 },
        { classe: 'lupo', liv: 9, x: 1, y: 5 }, { classe: 'lupo', liv: 9, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 9, x: 4, y: 2, ia: 'guardia' },
        { classe: 'lupo', liv: 9, x: 3, y: 11, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 9, x: 7, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Skarth: Chiudono le porte. Senti. Le chiudono sempre.\nHaldrek: Ha parlato. La Bruma ha parlato.\nMaerin: Chi siete? Che cosa volete da noi?\nSkarth: Contatevi, stanotte. Noi, quando toccava a noi, non abbiamo fatto in tempo.\nSkarth: Kss." },
        { quando: 'turno', turno: 2, testo: "Maerin (ira): Questi entrano nelle case! Buttano giù le porte!\nArdreth: Adesso capisci perché non dormo." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Haldrek: Lo Scrivano è fuori! L'ho visto passare con la lanterna e il registro!\nMaerin: Digli di rientrare!\nHaldrek: Gliel'ho detto. Ha risposto che gliene manca uno.\nHaldrek: Ha girato dietro il forno. Non lo vedo più." },
        { quando: 'rinforzi', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Alle spalle! Escono dalla botola del campanile!\nMaerin: Quella che abbiamo lasciato aperta noi." },
        { quando: 'scontro', chi: 'Skarth', con: 'ardreth', testo: "Ardreth: Undici anni fa, una casa accanto al mulino. Hai bussato. Ti ricordi?\nSkarth: Bussiamo a tante case. Era di qualcuno anche il mulino?\nArdreth: Un bambino. Dimmelo." },
        { quando: 'scontro', chi: 'Skarth', con: 'maerin', testo: "Skarth: Hai l'odore del bronzo sulle mani.\nMaerin: Sono una campanara. E questa è casa mia.\nSkarth: Lo dicono tutti. In piedi sul tetto della nostra." },
        { quando: 'scontro', chi: 'Skarth', testo: "Skarth: Picchia pure. Siamo più di quanti ne sai contare." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Aprite. Aprite. Aprite." },
        { quando: 'ferito', chi: 'Skarth', testo: "Skarth: Brucia. Ma non come le campane." },
        { quando: 'cade', chi: 'Skarth', testo: "Skarth: Torneremo. Non sappiamo dove altro andare." },
        { quando: 'turno', turno: 4, qui: 'drusk', testo: "Drusk: Buttano giù le porte. Quella là l'ho rifatta io, in rovere.\nDrusk: Tiene. Guarda come tiene." },
        { quando: 'turno', turno: 5, qui: 'nevrin', testo: "Nevrin: Vanno ai lampioni! Li staccano dai pali, e non ne rompono uno.\nNevrin: Li posano per terra, piano. Io i miei vetri non li ho mai trattati così bene." },
        { quando: 'turno', turno: 6, qui: 'kessrin', testo: "Kessrin: Il fuoco gli passa attraverso. Dovrebbero bruciare.\nKessrin: Mi guardano come si guarda una che ha sbagliato porta." },
      ],
    },
    processo: {
      nome: 'Il processo in piazza', premio: 100, imboscata: true, partenze: [[3, 5], [4, 5], [2, 6], [5, 6], [3, 7]], obiettivo: { tipo: 'tutti' },
      righe: ['cc.::.cc', 'c..::..c', '..t::t..', '...::...', '..:::::.', '..:FF:..', '..::::..', '...::...', '.t....t.', 'c..::..c', 'c..::..c', 'cc.::.cc'],
      nemici: [
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 13, x: 3, y: 1, capo: true, ia: 'guardia', se: 'luce_difesa', mossa: 'multa', pegno: 'penna' }, { classe: 'lanciere', liv: 12, x: 3, y: 2, se: 'luce_difesa' }, { classe: 'spadaccino', liv: 12, x: 5, y: 1, se: 'luce_difesa' },
        { classe: 'corazziere', liv: 11, x: 2, y: 1, se: 'luce_difesa' }, { classe: 'arciere', liv: 12, x: 6, y: 3, se: 'luce_difesa' }, { classe: 'lanciere', liv: 12, x: 3, y: 11, turno: 2, se: 'luce_difesa' }, { classe: 'spadaccino', liv: 12, x: 4, y: 11, turno: 3, se: 'luce_difesa' },
        { classe: 'lupo', liv: 12, x: 3, y: 1, se: 'luce_lasciata' }, { classe: 'lupo', liv: 12, x: 5, y: 1, se: 'luce_lasciata' }, { classe: 'lupo', liv: 12, x: 0, y: 4, se: 'luce_lasciata' }, { classe: 'lupo', liv: 12, x: 7, y: 5, se: 'luce_lasciata' }, { classe: 'spettro', arma: 'lancia', liv: 12, x: 4, y: 0, se: 'luce_lasciata' },
        { classe: 'lupo', liv: 12, x: 3, y: 11, turno: 2, se: 'luce_lasciata' }, { classe: 'lupo', liv: 12, x: 4, y: 11, turno: 3, se: 'luce_lasciata' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'luce_difesa', testo: "Pellwick: Quella luce è proprietà della torre.\nPellwick: La campanara la restituisca, e si firma tutti e si va a pranzo.\nMaerin: Non è una cosa. Non si restituisce.\nPellwick: Resistenza in luogo pubblico. Con testimoni. Prego, scorta.\nArdreth (ira): Fermi! Sono la vostra capitana! Mi sentite? Ho detto fermi!" },
        { quando: 'inizio', se: 'luce_lasciata', testo: "Maerin: Lupi! Entrano dalla porta grande, in pieno giorno!\nSirrel: Non guardano la gente. Guardano tutti la ciotola.\nMaerin: Chiudete i bambini in casa. Presto!" },
        { quando: 'rinforzi', turno: 2, se: 'luce_difesa', qui: 'haldrek', testo: "Haldrek: Ne arrivano altri, dalla porta sud!\nHaldrek: Il grigio li aveva lasciati fuori. Ci hanno chiusi in piazza.\nMaerin: Tutti intorno alla fontana, e nessuno si sposti da lì!" },
        { quando: 'turno', turno: 3, se: 'luce_lasciata', qui: 'sirrel', testo: "Sirrel: Ne ho colpito uno e non si è nemmeno girato. Va avanti lo stesso.\nUlmgar: Allora non sprecate colpi. Mirate alle gambe, che almeno si fermano." },
        { quando: 'turno', turno: 3, se: 'luce_difesa', qui: 'sirrel', testo: "Sirrel: La gente non scappa. È rimasta a guardare.\nSirrel: Credo che stia decidendo da che parte stare.\nHaldrek: Che decida in fretta." },
        { quando: 'scontro', chi: 'Pellwick', con: 'ardreth', testo: "Pellwick: Capitana, lei risulta in licenza.\nArdreth: Ricevuto. Allora oggi faccio quello che mi pare." },
        { quando: 'scontro', chi: 'Pellwick', testo: "Pellwick: Questo libro ha visto campanare più educate." },
        { quando: 'cade', chi: 'Pellwick', testo: "Pellwick: Va bene. Scriverò: «smarrita». Una luce, smarrita. Succede." },
        { quando: 'vittoria', se: 'luce_lasciata', testo: "Haldrek: Era l'ultimo. Non ha nemmeno provato a mordere. Non mi piace." },
        { quando: 'vittoria', se: 'luce_difesa', testo: "Maerin: La luce! È ancora sotto la ciotola?\nSirrel: C'è. E mi sa che non è più sola." },
        { quando: 'turno', turno: 2, se: 'luce_difesa', qui: 'ardreth', testo: "Ardreth: Quelli sono i miei. Li ho addestrati io, uno per uno.\nArdreth: Colpite alle gambe. Li conosco: chi finisce seduto per terra si vergogna troppo per rialzarsi." },
        { quando: 'turno', turno: 4, qui: 'tibbolt', testo: "Tibbolt: Un processo con le spade. Al mio, per lo specchio, c'era un tavolo e uno che sbadigliava." },
      ],
    },
    miniera: {
      nome: 'La miniera di bronzo', luce: 'interno', premio: 100, imboscata: 'tregua', partenze: [[3, 12], [4, 12], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['####_###', '#__F___#', '#_##_#_#', '#__#___#', '##___#_#', '#_~~___#', '#_~~_#_#', '#____#_#', '#_#____#', '#_#_##_#', '#______#', '##____##', '##____##'],
      nemici: [
        { classe: 'corazziere', liv: 13, x: 4, y: 2, ia: 'guardia', se: 'guerra', pegno: 'campanello' }, { classe: 'predone', nome: 'Guardia della miniera', liv: 13, x: 3, y: 4, se: 'guerra' }, { classe: 'lanciere', nome: 'Guardia della miniera', liv: 13, x: 4, y: 6, se: 'guerra' }, { classe: 'arciere', liv: 13, x: 6, y: 3, ia: 'guardia', se: 'guerra' }, { classe: 'fuochista', liv: 13, x: 1, y: 5, se: 'guerra' }, { classe: 'spadaccino', liv: 13, x: 1, y: 1, turno: 4, se: 'guerra' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 13, x: 4, y: 2, ia: 'guardia', se: 'tregua', pegno: 'mantello' }, { classe: 'lupo', liv: 13, x: 3, y: 4, se: 'tregua' }, { classe: 'lupo', liv: 13, x: 4, y: 6, se: 'tregua' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 13, x: 6, y: 3, ia: 'guardia', se: 'tregua' }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 13, x: 1, y: 5, se: 'tregua' }, 
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', qui: 'haldrek', testo: "Guardia della miniera: Chi va là? Il cambio è già passato!\nHaldrek: Siamo il turno di riserva.\nGuardia della miniera: Non c'è nessun turno di riserva.\nHaldrek: Ci ho provato.\nHaldrek: Maerin, l'uscita è in alto, in fondo alla galleria. Arriva là, e noi ti seguiamo." },
        { quando: 'inizio', se: 'guerra', testo: "Guardia della miniera: Chi va là? Il cambio è già passato!\nMaerin: Lo so. Infatti ce ne andiamo.\nMaerin: L'uscita è in alto, in fondo alla galleria. Di corsa!" },
        { quando: 'inizio', se: 'tregua', testo: "Maerin: Il messo si è chiuso nel carro con le pere, appena ha visto i Rovi.\nHaldrek: E questa sarebbe la visita guidata?\nMaerin: L'uscita è in alto, in fondo alla galleria. Andiamo!" },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel: Le pareti sono piene di buchi rotondi. Sono migliaia, come in un alveare.\nMaerin: Dopo, Sirrel. Guarda dove metti i piedi, qui ci si rompe le caviglie." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Maerin: C'è qualcuno che batte, là dietro, con un piccone. Lo sentite?\nHaldrek: Qui sotto? Nessuno ci lavora, se può scegliere.\nHaldrek: Anch'io facevo le notti di guardia, e non le avevo scelte." },
        { quando: 'rinforzi', turno: 4, qui: 'haldrek', testo: "Haldrek: Ne arriva un altro, vicino all'uscita! Non lasciate che la chiuda!" },
        { quando: 'scontro', chi: 'Guardia', testo: "Guardia della miniera: Tornate indietro! Qui sotto non c'è niente da vedere!\nGuardia della miniera: È un ordine: niente da vedere!" },
        { quando: 'scontro', chi: 'Spina', con: 'ommu', testo: "Spina: Voi. Con loro.\nOmmu: Loro ascoltano. Un poco. Provate.\nSpina: Abbiamo provato. Prima di voi." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Qui dormivamo. Qui era caldo." },
        { quando: 'vittoria', testo: "Maerin: Aria, finalmente! Ho la polvere fino in gola.\nMaerin: Ci siete tutti?\nHaldrek: Tutti. E anche due in più. Vieni a vedere." },
        { quando: 'turno', turno: 4, qui: 'ommu', testo: "Ommu: I buchi nei muri. Li conosciamo. Erano letti.\nMaerin: Letti di chi?\nOmmu: Nostri. Prima. Cammina: ti diciamo dove non cade." },
        { quando: 'turno', turno: 5, qui: 'grubbok', testo: "Grubbok: Una galleria è un ponte con il tetto. Da regolamento si paga uguale.\nMaerin: Grubbok, corri.\nGrubbok: Corro. Ma segno tutto." },
        { quando: 'turno', turno: 6, qui: 'skarth', testo: "Skarth: Voi scavate. Noi ci stavamo. La differenza la vedi quando avete finito di scavare." },
      ],
    },
    vetrerie: {
      nome: 'Le vetrerie', luce: 'interno', premio: 120, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['########', '#_F__F_#', '#______#', '#x#__#x#', '#______#', '#_~__~_#', '#______#', '#x_##_x#', '#______#', '#_#__#_#', '#______#', '###__###'],
      nemici: [
        { classe: 'fuochista', nome: 'Maestro Orlisk', sprite: '@orlisk', liv: 10, x: 3, y: 1, capo: true, ia: 'guardia', pegno: 'tizzone', mossa: 'fuoco', dal: 3 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 9, x: 2, y: 4 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 9, x: 5, y: 4 },
        { classe: 'corazziere', liv: 9, x: 4, y: 3, ia: 'guardia' }, { classe: 'spadaccino', liv: 9, x: 1, y: 6 }, { classe: 'lanciere', liv: 9, x: 6, y: 6 }, { classe: 'arciere', liv: 9, x: 2, y: 2, ia: 'guardia' }, { classe: 'spadaccino', liv: 10, x: 4, y: 11, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Orlisk: Attenti ai vasi, per carità! I soldati si pagano poco, il vetro costa.\nMaerin: Quello che c'è dentro quanto costa?\nOrlisk: Niente. È questo il bello.\nHaldrek: Maerin, a sinistra. Io tengo la destra." },
        { quando: 'inizio', se: 'nevrin_con_noi', qui: 'nevrin', testo: "Orlisk: Nevrin! Ingrato! Ti ho insegnato a soffiare, e tu mi porti in casa la gente armata!\nNevrin: Mi ha insegnato a non chiedere che cosa ci mettevamo dentro, maestro.\nOrlisk: Ed era la lezione più importante!\nMaerin: Stagli lontano, Nevrin. O almeno stai vicino a me.\nNevrin: Ti sto vicino. Mi tremano le mani, e qui dentro non mi era mai successo." },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel: Le luci nei vasi si muovono. Ci seguono, passo per passo.\nHaldrek: È il calore dei forni. Fa ballare tutto.\nSirrel (ira): Tsk. Non è il calore. Il calore non volta la testa." },
        { quando: 'rinforzi', turno: 3, qui: 'haldrek', testo: "Haldrek: Ne arriva uno alle spalle, dalla porta! Chiudete il cerchio!" },
        { quando: 'turno', turno: 4, se: 'ommu_con_noi', qui: 'ommu', testo: "Ommu: Quanti. Quanti. Quanti.\nMaerin: Ommu, resta con me. Dopo li contiamo.\nOmmu: Non ci sono numeri così.\nOmmu: Li sentiamo tutti. Uno per uno." },
        { quando: 'scontro', chi: 'Orlisk', con: 'kessrin', testo: "Orlisk: Una fuochista! Potrei farti capo dei forni.\nKessrin: Un forno lo voglio. Ma per il pane." },
        { quando: 'scontro', chi: 'Orlisk', testo: "Orlisk: Senza di me questi forni si spengono. Poi vi voglio vedere, d'inverno." },
        { quando: 'scontro', chi: 'Soffiatore', testo: "Soffiatore: Io soffio soltanto! Non guardo mai dentro!" },
        { quando: 'cade', chi: 'Orlisk', testo: "Orlisk: Basta, basta. Fermatevi, prima di rompere qualcosa che poi rimpiangete." },
        { quando: 'vittoria', testo: "Maerin: Adesso c'è silenzio. Le sentite? Stanno battendo sul vetro. Tutte." },
        { quando: 'turno', turno: 3, qui: 'kessrin', testo: "Kessrin: Quei forni tirano come quelli della fonderia. Con un fuoco così farei una campana in un giorno.\nKessrin: Ecco. L'ho detto ad alta voce. Fate finta di niente." },
        { quando: 'turno', turno: 5, qui: 'ardreth', testo: "Ardreth: Sono soffiatori armati di canne, non soldati. Non sanno nemmeno cadere.\nArdreth: Disarmateli e metteteli seduti contro il muro. Con ordine." },
        { quando: 'turno', turno: 6, qui: 'ommu', testo: "Ommu: Nei vasi. Li sentiamo. Dicono i nomi.\nOmmu: Uno dice il nostro." },
      ],
    },
    cortile: {
      nome: 'Il cortile delle campane', luce: 'tramonto', premio: 120, imboscata: 'tregua', partenze: [[3, 10], [4, 10], [2, 9], [5, 9], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '##_::_##', '...::...', '.t.::.t.', '...::...', '..C::...', '...::...', '...::...', '.h.::.h.', 't..::..t'],
      nemici: [
        { classe: 'lanciere', nome: 'Capitano Strannoc', liv: 14, x: 3, y: 1, capo: true, ia: 'guardia', se: 'guerra', pegno: 'borchia', mossa: 'muro' }, { classe: 'corazziere', liv: 13, x: 3, y: 3, se: 'guerra' }, { classe: 'spadaccino', liv: 13, x: 4, y: 3, se: 'guerra' }, { classe: 'arciere', liv: 13, x: 2, y: 1, ia: 'guardia', se: 'guerra' }, { classe: 'fuochista', liv: 13, x: 5, y: 1, ia: 'guardia', se: 'guerra' }, { classe: 'predone', liv: 13, x: 1, y: 4, se: 'guerra' }, { classe: 'lanciere', liv: 13, x: 7, y: 6, turno: 3, se: 'guerra' },
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', sprite: '@skarth', liv: 14, x: 3, y: 1, capo: true, ia: 'guardia', se: 'tregua', pegno: 'lanterna' }, { classe: 'lupo', liv: 13, x: 3, y: 3, se: 'tregua' }, { classe: 'lupo', liv: 13, x: 4, y: 3, se: 'tregua' }, { classe: 'spettro', arma: 'brace', liv: 13, x: 2, y: 1, ia: 'guardia', se: 'tregua' }, { classe: 'spettro', arma: 'lama', liv: 13, x: 5, y: 2, ia: 'guardia', se: 'tregua' }, { classe: 'lupo', liv: 13, x: 1, y: 4, se: 'tregua' }, { classe: 'lupo', liv: 13, x: 7, y: 6, turno: 3, se: 'tregua' },
        { classe: 'arciere', liv: 13, x: 6, y: 2, ia: 'guardia', se: 'allarme_torre' },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', qui: 'haldrek', testo: "Strannoc: Il Reggente vi aspettava a cena. Voi arrivate con le spade.\nHaldrek: Strannoc. Ti hanno fatto capitano.\nStrannoc: Il posto era il tuo. Si è liberato in una notte.\nStrannoc: Faccio ancora il tuo giro di ronda. Non l'ho voluto cambiare.\nMaerin: Dobbiamo passare da lui. Dietro quella porta ci sono le scale." },
        { quando: 'inizio', se: 'guerra', testo: "Strannoc: Il Reggente vi aspettava a cena. Voi arrivate con le spade.\nMaerin: La cena si sarà freddata.\nMaerin: Dobbiamo passare da lui. Dietro quella porta ci sono le scale." },
        { quando: 'inizio', se: 'tregua', testo: "Maerin: Bella scorta d'onore! Sono scappati tutti dentro.\nSirrel: Guardate le campane ammucchiate laggiù. La Bruma è venuta per quelle.\nMaerin: E noi siamo in mezzo.\nMaerin: Quello grande, sulla porta, è il capo. Non perdetelo d'occhio." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Maerin: Una, due, tre, quattro... Le hanno portate qui.\nMaerin: E quella in piedi è la mia!\nHaldrek: La riconosci da quaggiù?\nMaerin: Dall'otto. E dal graffio che ci ho fatto a dodici anni.\nMaerin: L'hanno messa su un cavalletto, come una cosa da provare." },
        { quando: 'suona', se: 'ommu_con_noi', qui: 'ommu', testo: "Ommu: No. Maerin. No.\nMaerin: Lo so che cosa ho fatto. Avevo i miei in mezzo, e una corda in mano.\nOmmu: Meno. Siamo di meno.\nMaerin: Lo conto io, questo. E la corda non la tocco più." },
        { quando: 'suona', se: '!ommu_con_noi', qui: 'haldrek', testo: "Maerin: È la mia. La sentirei fra mille.\nHaldrek: Maerin, la Bruma non è scappata.\nMaerin: No. Lo sapevo, e ho tirato lo stesso, perché c'eravate voi in mezzo.\nMaerin: Questo lo conto io. Haldrek, non farmelo rifare." },
        { quando: 'rinforzi', turno: 3, qui: 'sirrel', testo: "Sirrel (stupore): Ne arriva un altro, da destra! Viene dalle stalle!" },
        { quando: 'scontro', chi: 'Strannoc', con: 'haldrek', testo: "Strannoc: Quella notte ho coperto io il tuo posto, e nessuno mi ha detto perché.\nHaldrek: Se te l'avessi detto, saresti venuto via anche tu.\nStrannoc: Avevi tanta fiducia in me?\nHaldrek: Sì. Era questo il guaio." },
        { quando: 'scontro', chi: 'Strannoc', con: 'ardreth', testo: "Strannoc: Capitana, venga via da quella gente.\nArdreth: Ci ho provato, Strannoc. Fanno domande a cui non so rispondere.\nArdreth: E a forza di sentirle ho cominciato a farmele." },
        { quando: 'scontro', chi: 'Spina', con: 'skarth', testo: "Skarth: Vecchia. Fermati. Entriamo dalla porta, stavolta. Dalla porta.\nSpina: Dalla porta. Con loro. Ti hanno tolto le spine." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Rompetele. Rompetele tutte. Prima che le attacchino di nuovo." },
        { quando: 'cade', chi: 'Strannoc', testo: "Strannoc: Le scale sono libere. Haldrek, il quarto gradino scricchiola ancora. Vai." },
        { quando: 'cade', chi: 'Spina', testo: "Spina: Una sola. Bastava romperne una." },
        { quando: 'turno', turno: 3, qui: 'ardreth', testo: "Ardreth: Strannoc scopre il fianco sinistro quando grida gli ordini. Glielo dicevo ogni settimana.\nArdreth: Non l'ha mai corretto. Passate da sinistra." },
        { quando: 'turno', turno: 4, qui: 'nevrin', testo: "Nevrin: Campane ammucchiate come pentole rotte. E io che piangevo per un vetro scheggiato." },
        { quando: 'turno', turno: 5, qui: 'tibbolt', testo: "Tibbolt: In questo cortile ho fatto sei mesi di marcia in tondo. Conosco ogni sasso.\nTibbolt: Quello lì, per esempio, fa inciampare. Portateci un nemico." },
      ],
    },
    torre: {
      nome: 'Le scale della torre', luce: 'interno', premio: 100, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 13, x: 3, y: 1, ia: 'guardia', capo: true, mossa: 'scavo' },
        { classe: 'lanciere', liv: 12, x: 3, y: 8 }, { classe: 'arciere', liv: 12, x: 2, y: 8, ia: 'guardia' }, { classe: 'spadaccino', liv: 12, x: 5, y: 8, ia: 'guardia' }, { classe: 'corazziere', liv: 11, x: 2, y: 5, ia: 'guardia' }, { classe: 'fuochista', liv: 12, x: 5, y: 4, ia: 'guardia' },
        { classe: 'lanciere', liv: 12, x: 3, y: 6, ia: 'guardia', se: 'guerra' }, { classe: 'arciere', liv: 12, x: 4, y: 3, ia: 'guardia' }, { classe: 'predone', liv: 12, x: 3, y: 10, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Ghesk: Lo sapevo che saresti salita. Anche tua madre non sapeva stare a letto.\nMaerin: Fammi passare, sergente.\nGhesk: Bah. È l'ultima porta che mi hanno dato da guardare.\nGhesk: Dopo questa vado in pensione.\nHaldrek: Conosco queste scale. State al centro, e attenti al quarto gradino." },
        { quando: 'turno', turno: 2, se: 'sa_tutto', qui: 'haldrek', testo: "Maerin: Sentite? Da lassù. Bussano ancora.\nHaldrek: Con me, tre colpi di lancia gli bastavano per un mese.\nMaerin: Stasera non gli bastano.\nHaldrek: No. Stasera ha sentito le scale." },
        { quando: 'turno', turno: 2, se: '!sa_tutto', qui: 'haldrek', testo: "Maerin: Sentite? Da lassù. Bussano ancora.\nHaldrek: Bussava così anche ai miei tempi.\nMaerin: E nessuno è mai andato ad aprire?\nHaldrek: Non c'era niente da aprire. Veniva da dentro la campana.\nHaldrek: E io stavo lì sotto, con la lancia in mano." },
        { quando: 'turno', turno: 2, testo: "Maerin: Sentite? Da lassù, ancora.\nMaerin: Bussa, e poi aspetta. Come uno che sa che c'è qualcuno in casa." },
        { quando: 'rinforzi', turno: 4, qui: 'haldrek', testo: "Haldrek: Ne arriva uno dalle cucine! È da solo, ma ha un'ascia!" },
        { quando: 'turno', turno: 5, qui: 'ulmgar', testo: "Ulmgar: Fermiamoci un momento.\nMaerin: Sei stanco?\nUlmgar: Alla mia età le scale si pagano tutte insieme, al terzo pianerottolo.\nUlmgar: Dammi il braccio. No, lascia. Ce la faccio." },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: "Ghesk: Hai anche il suo modo di tenere le spalle.\nMaerin: L'hai conosciuta bene?\nGhesk: Mezz'ora. È stata una lunga mezz'ora.\nGhesk: Non chiedermi altro su queste scale. Non qui." },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: "Ghesk: Tu hai fatto bene, ad andartene. Non dirlo ai ragazzi.\nHaldrek: Vieni via anche tu.\nGhesk: Alla mia età? E chi mi dà la pensione, sergente, eh?" },
        { quando: 'scontro', chi: 'Ghesk', con: 'ulmgar', testo: "Ghesk: Dottore. Anche lei su queste scale, alla sua età.\nUlmgar: Mi hanno detto che in cima c'è una sedia.\nGhesk: C'è. Ma è occupata." },
        { quando: 'ferito', chi: 'Ghesk', testo: "Ghesk: Ancora in piedi. Purtroppo." },
        { quando: 'cade', chi: 'Ghesk', testo: "Ghesk: Va bene. La porta è aperta. Era aperta anche prima, se ci tieni a saperlo." },
        { quando: 'turno', turno: 3, qui: 'ommu', testo: "Ommu: Bussa. Lo sentite? È uno di noi. Grande.\nOmmu: Bussa piano perché è stanco." },
        { quando: 'turno', turno: 4, qui: 'drusk', testo: "Drusk: Quante scale. A Brannoth il campanile le aveva corte, e le facevo con Nyssel in spalla.\nDrusk: Qui ho perso il conto. Salgo lo stesso." },
        { quando: 'turno', turno: 6, qui: 'grubbok', testo: "Grubbok: Una torre così alta e nemmeno un cartello dei pedaggi. Chi l'ha costruita non aveva il senso degli affari." },
      ],
    },
    sala: {
      nome: 'La sala del consiglio', luce: 'interno', premio: 0, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_####_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', arma: 'spadone', liv: 16, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@caldrecht', pegno: 'sigillo', mossa: 'ordine' },
        { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 13, x: 3, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 13, x: 4, y: 3, ia: 'guardia' }, { classe: 'arciere', liv: 14, x: 1, y: 2, ia: 'guardia' }, { classe: 'fuochista', liv: 14, x: 6, y: 2, ia: 'guardia' },
        { classe: 'spadaccino', liv: 14, x: 1, y: 6 }, { classe: 'lanciere', liv: 14, x: 6, y: 6 }, { classe: 'fuochista', liv: 14, x: 4, y: 6, ia: 'guardia' }, { classe: 'spadaccino', liv: 14, x: 4, y: 12, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'guerra', testo: "Caldrecht: Buonasera. Ti avevo mandato un invito, e tu mi rimandi il messaggero con la pancia piena.\nMaerin: Aveva fame.\nCaldrecht: Sei gentile. Anche tua madre lo era.\nCaldrecht: Guardie, fate piano: dietro di me c'è una cosa fragile.\nHaldrek: La nona. È lì, sotto quel telo." },
        { quando: 'inizio', se: 'tregua', testo: "Caldrecht: Non riuscivi a dormire? Succede a tutti, la prima notte.\nMaerin: Qualcuno bussava.\nCaldrecht: E tu sei una che va ad aprire. Mi dispiace, Maerin.\nCaldrecht: Ne avrei parlato a colazione, credimi.\nHaldrek: Sta prendendo tempo. Ha già chiamato le guardie." },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel: Quel vecchio in fondo al tavolo.\nSirrel: Combattiamo tutti, e lui non ha nemmeno girato la testa.\nUlmgar: Non guardarlo. Non guardarlo, Sirrel." },
        { quando: 'turno', turno: 3, testo: "Caldrecht: Sai che cosa hai in mano, campanara? Un mestiere. Io ti offro un motivo.\nMaerin: Ce l'ho già. Sono le persone che dormono laggiù.\nCaldrecht: Ah, ecco. Allora siamo d'accordo. È questo che non hai ancora capito." },
        { quando: 'rinforzi', turno: 4, qui: 'haldrek', testo: "Haldrek: La porta! Ne è entrato un altro alle nostre spalle!" },
        { quando: 'scontro', chi: 'Caldrecht', con: 'maerin', testo: "Caldrecht: Nove anni, ogni sera, sullo stesso campanile.\nCaldrecht: Nessuno ha servito la valle meglio di te.\nMaerin: Io non servivo lei.\nCaldrecht: Oh, sì. Senza saperlo. È il modo migliore." },
        { quando: 'scontro', chi: 'Caldrecht', con: 'haldrek', testo: "Caldrecht: Il mio uomo migliore. Avrei dato a te le chiavi.\nHaldrek: Le ho ancora. Non sono mai venuto a renderle.\nHaldrek: Sono nello zaino. Pesano, ma non le ho mai buttate." },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ulmgar', testo: "Caldrecht: Ulmgar. Il tuo posto a tavola c'è ancora.\nUlmgar: Ho perso l'appetito. Mh. Da nove anni.\nCaldrecht: E a loro l'hai detto, il perché?" },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ardreth', testo: "Caldrecht: Ardreth. Anche tu. Mi fa male, sai?\nArdreth: Mi dica che cosa sono i lampioni. Una frase sola, e torno al mio posto.\nCaldrecht: Sono luce, Ardreth. Per i bambini.\nArdreth: Questa non è una risposta. È un nastro." },
        { quando: 'scontro', chi: 'Caldrecht', testo: "Caldrecht: Un passo indietro. Non ve lo chiederò con questo tono una seconda volta." },
        { quando: 'ferito', chi: 'Caldrecht', testo: "Caldrecht: Siete bravi. Che spreco, per tutti e due." },
        { quando: 'cade', chi: 'Caldrecht', testo: "Caldrecht: Basta così. Guardie, uscite. Quello che resta da dire non è per voi." },
        { quando: 'turno', turno: 4, qui: 'ardreth', testo: "Ardreth: Sono la guardia del consiglio. Paga doppia, e non hanno mai fatto una notte sulle mura.\nArdreth: Fate vedere loro com'è." },
      ],
    },
    passo: {
      nome: 'Il passo dei sassi bianchi', luce: 'tramonto', premio: 110, partenze: [[3, 12], [4, 12], [2, 12], [5, 12], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['MMMM:MMM', 'MM.::hMM', 'Mh.:F.MM', 'M..::..M', 'MMh:MM.M', 'MM.:hM.M', 'M..::..M', 'Mt.M:.hM', 'M..M:..M', 'Mh.::t.M', 'MM.::.MM', 'MM.::..M', 'MM::::MM'],
      nemici: [
        { classe: 'corazziere', liv: 16, x: 4, y: 2, ia: 'guardia' }, { classe: 'lanciere', liv: 16, x: 3, y: 4 }, { classe: 'arciere', liv: 16, x: 5, y: 3, ia: 'guardia' }, { classe: 'spadaccino', liv: 16, x: 5, y: 6 },
        { classe: 'fuochista', liv: 16, x: 2, y: 5, ia: 'guardia' }, { classe: 'predone', liv: 16, x: 1, y: 8 }, { classe: 'alfiere', liv: 16, x: 3, y: 12, turno: 3 }, { classe: 'spadaccino', liv: 16, x: 4, y: 12, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin: Il sentiero passa per quel fortino. Altre strade non ne vedo.\nHaldrek: Non dobbiamo batterli tutti. Basta che tu arrivi in cima: fiato corto e passo lungo.\nMaerin: In cima ci arriviamo tutti. Andiamo." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Dalla torre stanno salendo i cavalli. Tra poco li avremo alle spalle.\nMaerin: Allora non voltiamoci. Avanti!" },
        { quando: 'rinforzi', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Eccolo, il primo cavallo! In fondo al sentiero!" },
        { quando: 'turno', turno: 4, qui: 'ulmgar', testo: "Maerin: Chi è vicino a Ulmgar gli dica di stare più indietro.\nUlmgar: Sto già indietro. E ti sento, Maerin.\nHaldrek: Dice che sta già indietro.\nHaldrek: Io però il piccione viaggiatore per tutta la salita non lo faccio." },
        { quando: 'ferito', chi: 'ulmgar', testo: "Ulmgar: Non è niente. Un graffio.\nMaerin: Qualcuno gli dica di fasciarsi quel braccio! E che lo vedo da qui, il graffio!" },
        { quando: 'vittoria', testo: "Haldrek (ira): Dentro, dentro! Passate tra i sassi!" },
        { quando: 'turno', turno: 3, qui: 'wenlow', testo: "Wenlow: Un sentiero così ripido l'ho fatto una volta sola, di notte, per due gemelli.\nWenlow: Sono nati prima che arrivassi. Muovetevi, che qui non aspetta nessuno." },
        { quando: 'turno', turno: 5, qui: 'ommu', testo: "Ommu: Questa strada la sappiamo. Sale, poi c'è vento, poi c'è casa.\nOmmu: Casa. Abbiamo detto giusto?" },
      ],
    },
    minatori: {
      nome: 'Il paese dei minatori', premio: 110, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['MM.::.MM', 'Mc.::.cM', '..:::x..', 'c..::..c', '..x::...', 'c..::x.c', '...::...', '.xc::c..', '...::..x', 'c..::..c', '...::...', 'MM.::.MM'],
      nemici: [
        { classe: 'predone', nome: 'Capocava Thessik', sprite: '@thessik', liv: 21, x: 3, y: 1, ia: 'fermo', capo: true, mossa: 'seguace', pegno: 'fazzoletto' }, { classe: 'predone', nome: 'Minatore', liv: 19, x: 4, y: 4 }, { classe: 'predone', nome: 'Minatore', liv: 19, x: 3, y: 2, ia: 'guardia' }, { classe: 'lanciere', nome: 'Minatore', liv: 19, x: 4, y: 2, ia: 'guardia' }, { classe: 'arciere', nome: 'Minatore', liv: 19, x: 1, y: 6, ia: 'guardia' },
        { classe: 'spadaccino', nome: 'Minatore', liv: 19, x: 6, y: 6, se: 'minatori_svegli' }, { classe: 'predone', nome: 'Minatore', liv: 19, x: 3, y: 0, turno: 2, se: 'minatori_svegli' }, { classe: 'lanciere', nome: 'Minatore', liv: 19, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'minatori_avvisati', testo: "Thessik (sorriso): Grazie di averlo detto prima. Adesso torna indietro.\nMaerin: Non posso. Devo arrivare ai prati.\nThessik: E io devo arrivare a domani, con tutta la mia gente.\nThessik: Ragazzi, in mezzo alla strada.\nThessik: Non è cattiveria. È che ho ottanta bocche e una strada sola." },
        { quando: 'inizio', se: 'minatori_svegli', testo: "Thessik: Chi va in giro con la Bruma dietro?\nMaerin (ira): Aspetti! Non vi fa niente, sta con noi!\nThessik: Appunto. Addosso!" },
        { quando: 'turno', turno: 2, testo: "Maerin (ira): Non sono soldati! Picchiate piano. Di piatto!\nSirrel: Diglielo tu, a quello col piccone." },
        { quando: 'turno', turno: 3, qui: 'ulmgar', testo: "Thessik (ira): Attenti alla nebbia! Non respiratela!\nUlmgar: Signora, è solo umida. Al massimo vi fa male alle ginocchia.\nThessik: E tu chi sei?\nUlmgar: Il medico che ve la faceva respirare con un panno sulla testa. Mi sbagliavo sulla cura, non sulle ginocchia." },
        { quando: 'rinforzi', turno: 4, qui: 'sirrel', testo: "Sirrel (ira): Ne esce un altro! Ha ancora il tovagliolo al collo!" },
        { quando: 'scontro', chi: 'Thessik', con: 'drusk', testo: "Thessik: Tu hai le mani di uno che lavora. Che ci fai con loro?\nDrusk: Me lo chiedo ogni mattina. Eh. Poi mi alzo." },
        { quando: 'scontro', chi: 'Thessik', con: 'maerin', testo: "Thessik: In fondo alla miniera ho lasciato un marito.\nThessik: Fuori dalla porta ho la Bruma. Dimmi tu dove vado.\nMaerin (dolore): Non lo so. Ma non voglio passarle sopra.\nMaerin: Si sposti lei, o mi fermo qui. Ho tempo fino a sera." },
        { quando: 'scontro', chi: 'Minatore', testo: "Minatore: Di là ci sono i miei figli! Di qua non si passa!" },
        { quando: 'ferito', chi: 'Thessik', testo: "Thessik: Ho tirato su questo paese un sasso alla volta. Ci vuole altro." },
        { quando: 'cade', chi: 'Thessik', testo: "Thessik: Basta. Giù i picconi.\nThessik: Se avessero voluto mangiarci, l'avrebbero già fatto. Sedetevi dove siete." },
        { quando: 'turno', turno: 4, qui: 'drusk', testo: "Drusk: Hanno i picconi come io ho la scure. Per lavorare.\nDrusk: Non mi piace picchiare uno che domani deve lavorare." },
        { quando: 'turno', turno: 5, qui: 'grubbok', testo: "Grubbok: Ottanta bocche e una strada sola, dice. Io con una strada sola ci ho campato dodici anni.\nGrubbok: La capisco. Non diteglielo." },
      ],
    },
    nido: {
      nome: 'La campana senza batacchio', luce: 'bruma', premio: 110, muta: true, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['t.h..h.t', '...tt...', 'h..F...h', '...:....', '.t.:.t..', '...:....', 't.::..t.', '..:C:...', '..:::..h', 't..:..t.', '...::...', 'h.t::t.h'],
      nemici: [
        { classe: 'spettro', nome: 'Vhorr', arma: 'fulmine', liv: 21, x: 3, y: 2, ia: 'guardia', capo: true, pegno: 'canto', mossa: 'coro' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 2, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 5, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 1, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 6, y: 1, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 0, y: 8, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 7, y: 7, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Vhorr: La senti? È lei. L'ottava. Abbiamo imparato a riconoscere la mano.\nMaerin: Sono io. Non sono venuta a suonare.\nVhorr: Lo dici tu. Il bronzo è lì, dietro di te.\nMaerin: Non ha il batacchio. Ci si può soltanto bussare.\nMaerin: Guardami le mani. Sono vuote." },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel: Guarda le tacche su quella campana. Se tua madre bussava, qualcuno le rispondeva.\nMaerin: Allora ci provo. Copritemi, finché ci arrivo." },
        { quando: 'suona', testo: "Vhorr: Tre colpi. Con le nocche. Quello non lo faceva più nessuno.\nMaerin: Me l'ha insegnato mia madre. Solo che non sapevo che cosa volesse dire.\nMaerin: Lo facevo sul tavolo, per chiamarla a cena." },
        { quando: 'rinforzi', turno: 3, qui: 'haldrek', testo: "Haldrek (ira): Arriva un lupo, da sinistra! Ha i rovi anche sulla schiena!" },
        { quando: 'scontro', chi: 'Vhorr', con: 'maerin', testo: "Vhorr: Ogni sera, quando smettevi, ci chiamavamo per nome. Per vedere chi rispondeva.\nMaerin: Io andavo a cena.\nVhorr: Lo sappiamo. Vedevamo la finestra.\nVhorr: Era gialla. Si spegneva tardi." },
        { quando: 'scontro', chi: 'Vhorr', con: 'skarth', testo: "Vhorr: Tu! Con lei?\nSkarth: Fino a che non suona.\nVhorr: E poi?\nSkarth: Allora avevi ragione tu. Kss." },
        { quando: 'scontro', chi: 'Vhorr', con: 'ommu', testo: "Ommu: Noi siamo quelli che giocano ancora. Giocare? Sì. Quello.\nVhorr: Beati voi. A noi hanno spento quelli con cui giocavamo." },
        { quando: 'scontro', chi: 'Vhorr', testo: "Vhorr: Spostati. Vogliamo solo lei." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Ottava. Ottava. Ottava." },
        { quando: 'ferito', chi: 'Vhorr', testo: "Vhorr: Qualcuno di noi sta zitto. Chi è? Chi è che non risponde?" },
        { quando: 'cade', chi: 'Vhorr', testo: "Vhorr: Aspettate. Aspettate. Non sento più nessuno." },
        { quando: 'turno', turno: 3, qui: 'ommu', testo: "Ommu: Vhorr è vecchia. Conta i piccoli ogni sera, come tu le campane.\nOmmu: Bussa, Maerin. Lei ascolta chi bussa." },
        { quando: 'turno', turno: 4, qui: 'skarth', testo: "Skarth: Questo è il nido. Ci entrate con le scarpe.\nSkarth: Noi vi abbiamo guardati entrare in tutte le case. Adesso lo sapete, com'è." },
      ],
    },
    raccoglitori: {
      nome: 'Le reti di vetro', luce: 'tramonto', premio: 120, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['h..::..h', '...::x..', '.x.::...', '....:..t', '~~~==~~~', '~~~==~~~', '....:...', 't..::.t.', '...:....', '.h.::..h', '...::...', 't..::..t'],
      nemici: [
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 19, x: 4, y: 1, ia: 'guardia', capo: true, pegno: 'penna', mossa: 'multa' }, { classe: 'lanciere', liv: 18, x: 4, y: 3 }, { classe: 'spadaccino', liv: 18, x: 2, y: 3 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 18, x: 6, y: 2 },
        { classe: 'arciere', liv: 18, x: 2, y: 2, ia: 'guardia' }, { classe: 'predone', nome: 'Soffiatore', liv: 18, x: 5, y: 7 }, { classe: 'spadaccino', nome: 'Soffiatore', liv: 18, x: 1, y: 7 }, { classe: 'corazziere', liv: 18, x: 3, y: 0, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Pellwick: Con calma, signori. Si prendono dal basso, e non si stringe.\nPellwick: Quelle rotte non me le pagano.\nMaerin (ira): Pellwick! Le lasci andare!\nPellwick: Campanara. Lei compare in tutti i miei registri, e mai nella colonna giusta.\nPellwick: Mi dà più lavoro lei di tutto il distretto." },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel: Una rete è piena. Battono contro il vetro, tutte insieme.\nHaldrek: Finché teniamo impegnati loro, non ne riempiono altre." },
        { quando: 'rinforzi', turno: 3, qui: 'haldrek', testo: "Haldrek (ira): Ne arriva uno grosso, dal carro! Attenti al ponte!" },
        { quando: 'scontro', chi: 'Pellwick', con: 'nevrin', testo: "Pellwick: Nevrin. Lei risulta assente da quaranta giorni.\nNevrin: Segni pure quarantuno." },
        { quando: 'scontro', chi: 'Pellwick', con: 'ommu', testo: "Ommu: Noi quanti lampioni siamo?\nPellwick: A occhio, uno e mezzo. Perché?\nOmmu: Per sapere che cosa vedi, quando ci guardi.\nOmmu: Uno e mezzo. Lo teniamo a mente." },
        { quando: 'scontro', chi: 'Pellwick', con: 'maerin', testo: "Pellwick: Ho il permesso, il timbro e la controfirma.\nMaerin (stupore): Di chi abita qui?\nPellwick: Per quello non è previsto un campo." },
        { quando: 'scontro', chi: 'Soffiatore', con: 'nevrin', testo: "Soffiatore: Nevrin? Ti hanno sostituito con due. Non sono bravi.\nNevrin: Menomale." },
        { quando: 'scontro', chi: 'Soffiatore', testo: "Soffiatore: Piano con quelle armi! È tutto vetro, qui!" },
        { quando: 'ferito', chi: 'Pellwick', testo: "Pellwick: Mi ha macchiato il modulo." },
        { quando: 'cade', chi: 'Pellwick', testo: "Pellwick: Il registro! No, lasci. Tanto non tornavano i conti." },
        { quando: 'vittoria', testo: "Sirrel (ira): Le reti! Aprite le reti!" },
      ],
    },
    suilen: {
      nome: 'Suilen', luce: 'notte', premio: 130, partenze: [[3, 8], [4, 8], [2, 9], [5, 9], [3, 9]], obiettivo: { tipo: 'capo' },
      righe: ['h..::..h', 't..::..t', '...::...', '.t..:.t.', '........', '..h..h..', '........', '........', '..h..h..', '.t....t.', 't......t', '........'],
      nemici: [
        { classe: 'corazziere', nome: 'Sergente Ghesk', sprite: '@ghesk', liv: 19, x: 3, y: 0, ia: 'fermo', capo: true, mossa: 'scavo' }, { classe: 'lanciere', liv: 17, x: 2, y: 2 }, { classe: 'spadaccino', liv: 17, x: 5, y: 2 }, { classe: 'predone', nome: 'Zappatore', liv: 17, x: 4, y: 1 },
        { classe: 'arciere', liv: 17, x: 6, y: 2, ia: 'guardia' }, { classe: 'fuochista', liv: 17, x: 1, y: 2 }, { classe: 'predone', nome: 'Zappatore', liv: 17, x: 0, y: 11, turno: 3 }, { classe: 'alfiere', liv: 17, x: 7, y: 11, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Ghesk: Buonasera, Maerin. Spostati da quel prato, che dobbiamo scavare.\nMaerin: Qui no.\nGhesk: Me lo dicono dappertutto. Perché qui no?\nMaerin: Perché c'è mia madre.\nMaerin: È sotto la gobba dell'erba, vicino al palo storto. Non metterci la pala." },
        { quando: 'turno', turno: 2, testo: "Zappatore: Sergente, se c'è una tomba, io non scavo.\nGhesk: Bah. Nessuno scava finché non lo dico io. Intanto spostate loro. Con le buone." },
        { quando: 'rinforzi', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Uno è salito dal ruscello, alle nostre spalle! Ha la pala!" },
        { quando: 'turno', turno: 4, qui: 'haldrek', testo: "Haldrek: Le luci non scappano. Si sono messe attorno ai sassi, tutte.\nMaerin: Allora facciamo come loro. Attorno ai sassi, e di lì non ci si sposta." },
        { quando: 'scontro', chi: 'Ghesk', con: 'maerin', testo: "Ghesk: Fammi finire questo lavoro, ragazza. È l'unico che ho.\nMaerin: Nove anni di buche, sergente. Che cosa speravi di trovarci?\nGhesk: La fine.\nGhesk: Una buca con dentro qualcosa, così avrei potuto smettere." },
        { quando: 'scontro', chi: 'Ghesk', con: 'haldrek', testo: "Haldrek: Oltre i sassi bianchi non si poteva venire, sergente.\nGhesk: Stavolta non ho chiesto. Vedi? Sto imparando da te." },
        { quando: 'scontro', chi: 'Ghesk', con: 'ulmgar', testo: "Ghesk: Dottore. Lei l'ha scritto, e io l'ho portata. E adesso siamo qui tutti e due.\nUlmgar (dolore): Sì. Io però sono seduto dalla sua parte.\nUlmgar: Fuori dal cerchio, ma da questa parte." },
        { quando: 'scontro', chi: 'Zappatore', testo: "Zappatore: Scusate. Permesso. Scusate." },
        { quando: 'ferito', chi: 'Ghesk', testo: "Ghesk (dolore): Lo sapevo che qui avrebbe fatto male." },
        { quando: 'cade', chi: 'Ghesk', testo: "Ghesk: Fermi tutti. Posate le pale. Piano: non sul prato. Non sul prato, ho detto." },
        { quando: 'turno', turno: 3, qui: 'wenlow', testo: "Wenlow: Portare gli zappatori su una tomba! Mia nonna vi avrebbe tirato gli zoccoli.\nWenlow: Io ho solo questo bastone. Fate largo." },
        { quando: 'turno', turno: 5, qui: 'ommu', testo: "Ommu: Suilen. Il nome è giusto. L'erba è cresciuta sopra, ma il nome è giusto." },
      ],
    },
    covoni: {
      nome: 'I covoni di Brannoth', premio: 130, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['c..::..c', '..b::b..', '.b.::.b.', '...::...', 'b.b::..b', '...::.h.', '.h.::...', '...::..t', 't..::.h.', '.w.::...', '...::...', 't..::..t'],
      nemici: [
        { classe: 'corazziere', nome: 'Tenente Brask', liv: 18, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'borchia', mossa: 'muro' }, { classe: 'fuochista', nome: 'Attendente', liv: 16, x: 4, y: 2 }, { classe: 'fuochista', liv: 16, x: 1, y: 3 }, { classe: 'lanciere', liv: 16, x: 3, y: 4 },
        { classe: 'spadaccino', liv: 16, x: 5, y: 3 }, { classe: 'arciere', liv: 16, x: 6, y: 4 }, { classe: 'alfiere', liv: 16, x: 7, y: 6, turno: 3 }, { classe: 'fuochista', liv: 16, x: 0, y: 6, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Brask: L'ordine dice: «Appiccare il fuoco all'arrivo della nebbia». La nebbia è arrivata?\nAttendente: È lì, signore. Davanti c'è una ragazza con un cappello.\nBrask: Scrivi: «La nebbia ha bruciato il grano.»\nMaerin: Guardi che la sentiamo." },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel: La nebbia sta andando sulle fiamme. È bagnata: le soffoca.\nMaerin: Chi gliel'ha detto?\nSirrel (sorriso): Nessuno. Ma la gente che brucia i campi la conoscono da un pezzo, no?" },
        { quando: 'rinforzi', turno: 3, qui: 'haldrek', testo: "Haldrek (ira): Arriva un cavallo, da destra! Tenetelo lontano dai covoni!" },
        { quando: 'scontro', chi: 'Brask', con: 'drusk', testo: "Drusk: Quel campo l'ha seminato mio padre. A mano.\nBrask: Si vede. Brucia benissimo." },
        { quando: 'scontro', chi: 'Brask', con: 'maerin', testo: "Brask: Lei mi è utilissima, signorina. Se non fosse venuta, avremmo dovuto inventarla.\nMaerin: E quest'inverno che cosa mangeranno?\nBrask: La rabbia. Riempie.\nMaerin: In questo paese c'è una bambina con una capra. Vada a dirlo a lei." },
        { quando: 'scontro', chi: 'Attendente', testo: "Attendente: Io scrivo e basta! Ho anche la calligrafia brutta!" },
        { quando: 'ferito', chi: 'Brask', testo: "Brask: Continuate con le torce! Di me mi occupo io!" },
        { quando: 'cade', chi: 'Brask', testo: "Brask: Pazienza. Il fumo si vede già da tutta la valle." },
        { quando: 'vittoria', testo: "Haldrek (ira): Le torce! Spegnete le torce!" },
      ],
    },
    cantina: {
      nome: 'La cantina delle vetrerie', luce: 'interno', premio: 130, partenze: [[3, 6], [4, 6], [2, 6], [5, 6], [3, 7]], obiettivo: { tipo: 'resisti', turni: 5 }, tieni: [{ x: 5, y: 5, nome: 'Orlisk' }, { x: 2, y: 7, nome: 'Scaffale' }],
      righe: ['###__###', '#______#', '#x#__#x#', '#______#', '#______#', '#______#', '#__F___#', '#______#', '#_x__x_#', '#______#', '#x#__#x#', '###__###'],
      nemici: [
        { classe: 'corazziere', liv: 22, x: 3, y: 1 }, { classe: 'spadaccino', liv: 22, x: 4, y: 1 }, { classe: 'predone', nome: 'Carrettiere', liv: 22, x: 2, y: 3 }, { classe: 'arciere', liv: 22, x: 5, y: 1 },
        { classe: 'lanciere', liv: 22, x: 3, y: 11, turno: 2 }, { classe: 'fuochista', liv: 22, x: 4, y: 11, turno: 2 }, { classe: 'spadaccino', liv: 22, x: 4, y: 0, turno: 3 }, { classe: 'predone', nome: 'Carrettiere', liv: 22, x: 3, y: 11, turno: 4 }, 
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Due porte, una davanti e una dietro. Entrano da tutte e due.\nMaerin: Orlisk ha le chiavi degli scaffali. Quanto gli serve?\nHaldrek: Poco. Ma dev'essere un poco tranquillo.\nHaldrek: Nessuno arriva a Orlisk e nessuno arriva allo scaffale. Mettiamoci in mezzo." },
        { quando: 'rinforzi', turno: 2, qui: 'sirrel', testo: "Sirrel (stupore): Eccoli, dalla porta di dietro!" },
        { quando: 'turno', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Il primo scaffale è vuoto! Salgono dal camino!\nMaerin: Quanti ne mancano?\nSirrel: Tanti. Tu continua a combattere." },
        { quando: 'turno', turno: 4, se: 'ommu_con_noi', qui: 'ommu', testo: "Ommu: Dicono grazie. Alcuni dicono altre cose.\nMaerin: Quali altre cose?\nOmmu: Quelle che si dicono dopo tanto buio.\nOmmu: Buio? È quando chiami e la voce torna indietro." },
        { quando: 'turno', turno: 4, se: '!ommu_con_noi', qui: 'sirrel', testo: "Sirrel: Quelli dell'ultimo scaffale non vanno verso il camino.\nMaerin: E dove vanno?\nSirrel: Da nessuna parte. Guardano i soldati." },
        { quando: 'scontro', chi: 'Carrettiere', con: 'nevrin', testo: "Carrettiere: Nevrin? Ma tu qui ci lavoravi!\nNevrin: Appunto. So anche dov'è l'uscita. È dietro di te. Vai, ti prego." },
        { quando: 'scontro', chi: 'Carrettiere', testo: "Carrettiere: Devo consegnare prima dell'alba! Se faccio tardi mi trattengono la paga!" },
        { quando: 'vittoria', testo: "Haldrek (ira): Se ne vanno! Hanno lasciato i carri vuoti!" },
      ],
    },
    seghe: {
      nome: 'Quelli dello scaffale in fondo', luce: 'bruma', premio: 130, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['k..tt..k', '.k....k.', '..x..x..', 'c......c', '.k.::.k.', '...::...', 'x..::..x', '~~~==~~~', '~~~==~~~', '...::...', '.k.::.k.', 't..::..t'],
      nemici: [
        { classe: 'spettro', nome: 'Hessur', arma: 'fulmine', liv: 25, x: 4, y: 2, ia: 'guardia', capo: true, pegno: 'dente', mossa: 'coro' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 23, x: 3, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 23, x: 5, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 23, x: 1, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 23, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 23, x: 2, y: 3, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 23, x: 0, y: 9, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 23, x: 7, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Hessur: Con quella legna ci scaldavano il vetro. Adesso tocca a chi la tagliava.\nMaerin: Questi uomini non sapevano a che cosa serviva!\nHessur: Nemmeno noi sapevamo perché ci prendevano. Ci hanno presi lo stesso." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Bodrik e i suoi sono chiusi nella baracca. La porta regge ancora.\nMaerin: Li abbiamo fatti uscire noi, Haldrek.\nHaldrek: Noi, sì. Adesso facciamo in modo che escano anche gli altri. Vivi." },
        { quando: 'rinforzi', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Dal fiume! Ce n'è uno sulla nostra riva!" },
        { quando: 'scontro', chi: 'Hessur', con: 'maerin', testo: "Hessur: Tu hai aperto il vaso. Spostati, e siamo pari.\nMaerin: Non siamo pari. È per questo che non mi sposto.\nMaerin: Vi ho aperti io. Quello che fate adesso è anche mio." },
        { quando: 'scontro', chi: 'Hessur', con: 'skarth', testo: "Skarth: Eravamo come voi.\nHessur: Eravate?\nSkarth: Ci stiamo provando. Fa male." },
        { quando: 'scontro', chi: 'Hessur', con: 'ommu', testo: "Ommu: Venite su. C'è ancora l'erba.\nHessur: Ce la ricordiamo, l'erba. Ce la siamo ricordata tutte le sere." },
        { quando: 'scontro', chi: 'Hessur', con: 'nevrin', testo: "Hessur: Questo odore. Vetro.\nNevrin (dolore): Sì. Lo soffiavo io.\nHessur: E lo dici così?\nNevrin: Non ho trovato un altro modo.\nNevrin: Dodici al giorno. Con il collo stretto. Mi dispiace." },
        { quando: 'scontro', chi: 'Hessur', testo: "Hessur: Togliti. Non sei tu quello che cerchiamo." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Caldo. Caldo. Basta caldo." },
        { quando: 'ferito', chi: 'Hessur', testo: "Hessur: Undici inverni su uno scaffale. Da lì si vedeva il camino." },
        { quando: 'cade', chi: 'Hessur', testo: "Hessur: Nel vetro no. Tutto, ma non rimetteteci nel vetro." },
        { quando: 'vittoria', testo: "Maerin: Basta così. Nessuno li tocchi più. Giù le scuri.\nMaerin: Anche tu, Bodrik." },
      ],
    },
    riva: {
      nome: 'Il ponte, dall’altra parte', luce: 'tramonto', premio: 140, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['c..::..c', '...::...', 't..::..t', '.F.::.F.', '...::...', '~~~==~~~', '~~~==~~~', '~~~==~~~', '...::...', 't..::..h', '.h.::...', 't..::..t'],
      nemici: [
        { classe: 'alfiere', nome: 'Capitana Ardreth', arma: 'lancia', sprite: '@ardreth', liv: 23, x: 4, y: 3, ia: 'fermo', capo: true, pegno: 'sasso', mossa: 'carica' }, { classe: 'corazziere', nome: 'Guardia del ponte', liv: 21, x: 3, y: 5 }, { classe: 'corazziere', nome: 'Guardia del ponte', liv: 21, x: 4, y: 5 }, { classe: 'arciere', liv: 21, x: 2, y: 4, ia: 'guardia' },
        { classe: 'fuochista', liv: 21, x: 5, y: 4, ia: 'guardia' }, { classe: 'spadaccino', liv: 21, x: 3, y: 2 }, { classe: 'alfiere', liv: 21, x: 3, y: 0, turno: 3 }, { classe: 'lanciere', liv: 21, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', qui: 'haldrek', testo: "Ardreth: Tenete il ponte, e nient'altro. Se si ritirano, nessuno li insegua. Ricevuto?\nHaldrek: Una volta stava alla mia sinistra.\nMaerin: Ti manca?\nHaldrek: È ancora alla mia sinistra. È solo girata." },
        { quando: 'inizio', testo: "Ardreth: Tenete il ponte, e nient'altro. Se si ritirano, nessuno li insegua. Ricevuto?\nMaerin: Lo dice ai suoi, ma vale anche per noi. Nessuno la insegua." },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel: Il sole tocca i monti.\nMaerin: Quanto ci resta?\nSirrel: Meno di quello che ci serve." },
        { quando: 'rinforzi', turno: 3, qui: 'haldrek', testo: "Haldrek: Esce un cavallo, dalla porta della città!" },
        { quando: 'scontro', chi: 'Ardreth', con: 'maerin', testo: "Ardreth: Alza quella guardia. Non voglio farti male per distrazione.\nMaerin: La tengo come mi hai insegnato tu.\nArdreth: E allora ascoltami, almeno su questo.\nArdreth: Più alta. Ecco." },
        { quando: 'scontro', chi: 'Ardreth', con: 'haldrek', testo: "Haldrek: Ti scopri a sinistra.\nArdreth: Di solito lì c'eri tu.\nHaldrek (sorriso): Ci sono ancora. Guarda." },
        { quando: 'scontro', chi: 'Ardreth', con: 'ommu', testo: "Ommu: Ollin. Ollin. Ollin. Lo teniamo a mente.\nArdreth: Non adesso.\nOmmu: Dopo, allora. Ma lo teniamo.\nArdreth: Dopo." },
        { quando: 'scontro', chi: 'Ardreth', con: 'skarth', testo: "Ardreth: Con te il garbo non serve.\nSkarth: No. Con noi non serve." },
        { quando: 'scontro', chi: 'Ardreth', testo: "Ardreth: Non ce l'ho con te. Torna dall'altra parte." },
        { quando: 'scontro', chi: 'Guardia', testo: "Guardia: Il vostro dottore mi ha ricucito una gamba, il mese scorso. Mi dispiace." },
        { quando: 'ferito', chi: 'Ardreth', testo: "Ardreth: Sto in piedi. È la cosa che mi riesce meglio." },
        { quando: 'cade', chi: 'Ardreth', testo: "Ardreth: Fermi. Giù le armi, tutti. Per un ponte non muore nessuno." },
        { quando: 'vittoria', testo: "Sirrel (ira): Il sole! Maerin, il sole!" },
      ],
    },
    piazza: {
      nome: 'L’ottava campana', luce: 'tramonto', premio: 140, suonaOgni: 3, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['cc####cc', 'c.._:..c', '...::...', 'x..::..x', '..t::t..', 'c.:::..c', '..:FF:..', '..::::..', '.x.::...', 'c..::..c', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'predone', nome: 'Mastra Angrith', sprite: '@angrith', liv: 26, x: 3, y: 2, ia: 'fermo', capo: true, conta: 'vicini_feriti', mossa: 'seguace' }, { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 22, x: 2, y: 5, ia: 'guardia', conta: 'vicini_feriti' }, { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 22, x: 6, y: 7, ia: 'guardia', conta: 'vicini_feriti' },
        { classe: 'arciere', nome: 'Vicino', sprite: '@vicino', liv: 22, x: 1, y: 3, ia: 'guardia', conta: 'vicini_feriti', se: 'bruma_in_citta' }, { classe: 'predone', nome: 'Vicina', sprite: '@vicina', liv: 22, x: 6, y: 4, ia: 'guardia', conta: 'vicini_feriti', se: 'bruma_in_citta' },
        { classe: 'corazziere', liv: 24, x: 4, y: 5 }, { classe: 'spadaccino', liv: 24, x: 5, y: 3 }, { classe: 'arciere', liv: 24, x: 5, y: 1, ia: 'guardia' }, { classe: 'lanciere', liv: 24, x: 4, y: 7 }, { classe: 'spadaccino', liv: 24, x: 0, y: 2, turno: 3 }, { classe: 'lanciere', liv: 24, x: 7, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Angrith: Ferma lì. Sopra questa porta c'è un ragazzo che ci tiene vivi tutti.\nMaerin: Non è quello che fa, Angrith. Lasciami salire.\nAngrith: Emmerel è morto su queste pietre. Tu c'eri.\nHaldrek: Non dobbiamo batterli. Basta che tu arrivi alla porta, prima che lui suoni.\nHaldrek: Corri!" },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Maerin: I vicini lasciateli stare, se potete. Pensate ai soldati.\nHaldrek: E se i vicini non lasciano stare noi?\nMaerin: Allora corriamo." },
        { quando: 'turno', turno: 3, qui: 'sirrel', testo: "Sirrel: Si sente la corda. La sta provando.\nMaerin: Jorrin conta fino a tre, prima di tirare. Gliel'ho insegnato io.\nMaerin: Uno. Due. Jorrin, no." },
        { quando: 'tocco', se: 'ommu_con_noi', qui: 'ommu', testo: "Ommu: Fa male. Come tutte le sere.\nMaerin (dolore): Lo so. No. Non lo sapevo." },
        { quando: 'tocco', qui: 'haldrek', testo: "Haldrek: È lei? È la tua?\nMaerin (stupore): Sì. Da sotto non l'avevo mai sentita." },
        { quando: 'tocco', qui: 'haldrek', testo: "Haldrek (ira): Suona ancora! La porta, Maerin, la porta!" },
        { quando: 'scontro', chi: 'Angrith', con: 'maerin', testo: "Angrith: Quella campana l'ho rimontata io. Con le mie mani.\nMaerin: È montata bene.\nAngrith: Non farmi i complimenti mentre ti picchio!" },
        { quando: 'scontro', chi: 'Angrith', con: 'kessrin', testo: "Angrith: Ti ho prestato il mio mantice!\nKessrin: E io te l'ho riparato. Fammi passare." },
        { quando: 'scontro', chi: 'Vicina', con: 'maerin', testo: "Vicina: Ti ho tenuta in braccio, io.\nMaerin (dolore): E mi cantavi quella dell'oca. Spostati, ti prego." },
        { quando: 'scontro', chi: 'Vicina', testo: "Vicina: Siete entrati con quella roba! In piazza! Con i bambini!" },
        { quando: 'scontro', chi: 'Vicino', testo: "Vicino: Dietro di me c'è casa mia. Dove vuoi che vada?" },
        { quando: 'cade', chi: 'Angrith', testo: "Angrith: E va bene. Sali. Ma guardalo in faccia, quando lo fermi." },
        { quando: 'cade', chi: 'Vicino', testo: "Vicino: Per dodici anni ti ho salutata tutte le mattine." },
        { quando: 'vittoria', testo: "Maerin (ira): Jorrin! Lascia la corda!" },
      ],
    },
    carri: {
      nome: 'Il guado senza chiodi', premio: 140, partenze: [[3, 8], [4, 8], [2, 9], [5, 9], [3, 9]], obiettivo: { tipo: 'scorta', x: 4, y: 0 },
      righe: ['tt..:.tt', 't..::..t', '.h.:...t', '...:..h.', 't..::...', '~~~==~~~', '~~~==~~~', 't..::..t', '...:....', '.t.:..t.', '...::...', 't..::..t'],
      scorta: [{ nome: 'Tarrob', sprite: '@tarrob', liv: 24, x: 3, y: 10 }, { nome: 'Hanneth', sprite: '@hanneth', liv: 24, x: 4, y: 10 }, { nome: 'Bodrik', sprite: '@bodrik', liv: 25, x: 3, y: 11 }],
      nemici: [
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 4, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 2, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 25, x: 5, y: 2, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 6, y: 1 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 24, x: 0, y: 10, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 24, x: 7, y: 9, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 24, x: 3, y: 11, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Tarrob: Io là non ci passo. Ci sono le spine.\nMaerin: Noi andiamo davanti. Voi venite avanti a due passi per volta, senza fermarvi.\nHanneth: E se ci fermano loro? Ho quattro bambini su quel carro.\nMaerin: Allora ci mettiamo in mezzo noi." },
        { quando: 'inizio', se: 'skarth_con_noi', qui: 'skarth', testo: "Spina: Skarth. Che ci fate con quelli?\nSkarth: Facciamo strada. A loro.\nSpina: Trecento anni di spine, e adesso gli fate strada.\nSkarth: Per andarsene. Kss. Pensateci: è quello che volevamo." },
        { quando: 'turno', turno: 3, testo: "Bodrik: Questo ponte l'ho fatto io. Con i chiodi, però.\nMaerin: Tiene?\nBodrik: Se nessuno starnutisce." },
        { quando: 'rinforzi', turno: 2, testo: "Hanneth: Dietro! Ce ne sono altri due dietro!\nMaerin: Non lasciate soli gli ultimi!" },
        { quando: 'scontro', chi: 'Spina', con: 'maerin', testo: "Spina: Tu ci hai aperto il vaso.\nMaerin: Sì. Per farvi tornare a casa.\nSpina: Quale casa? C'è una strada sopra." },
        { quando: 'scontro', chi: 'Spina', con: 'ommu', testo: "Ommu: Se ne stanno andando. Lasciateli andare.\nSpina: Anche noi ce ne andavamo. Ci correvano dietro lo stesso." },
        { quando: 'scontro', chi: 'Spina', con: 'Tarrob', testo: "Tarrob: Via! Sciò! Sono solo rape!" },
        { quando: 'scontro', chi: 'Hanneth', testo: "Hanneth: Lontano da loro! Quattro! Sono quattro, e restano quattro!" },
        { quando: 'salvo', chi: 'Hanneth', testo: "Hanneth: Uno, due, tre, quattro. Ci siamo tutti." },
        { quando: 'salvo', chi: 'Tarrob', testo: "Tarrob: Passato! E non ho perso nemmeno una rapa!" },
        { quando: 'cade', chi: 'Tarrob', testo: "Tarrob: Il carro! No, no, lasciatelo. Correte, voi, correte!" },
        { quando: 'cade', chi: 'Hanneth', testo: "Hanneth: Giù tutti! Lasciate la roba! Datemi la mano!" },
        { quando: 'cade', chi: 'Bodrik', testo: "Bodrik: Il carro è andato. Era anche brutto. Ragazzi, a piedi!" },
        { quando: 'vittoria', testo: "Maerin: Avanti, avanti, fino agli alberi!" },
      ],
    },
    cava: {
      nome: 'Nove giorni di lavoro', luce: 'interno', premio: 150, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['##____##', '#__FF__#', '#_x__x_#', '#__##__#', '##____##', '#_x__x_#', '#______#', '###__###', '#x____x#', '#__##__#', '#______#', '##____##'],
      nemici: [
        { classe: 'predone', nome: 'Sovrastante Dorrek', sprite: '@dorrek', liv: 31, x: 3, y: 1, ia: 'fermo', capo: true, pegno: 'fune', mossa: 'scavo' }, { classe: 'corazziere', liv: 29, x: 4, y: 2, ia: 'guardia' }, { classe: 'arciere', liv: 29, x: 5, y: 1, ia: 'guardia' }, { classe: 'fuochista', liv: 29, x: 2, y: 4 },
        { classe: 'predone', nome: 'Sorvegliante', liv: 29, x: 5, y: 6 }, { classe: 'lanciere', liv: 29, x: 2, y: 6 }, { classe: 'spadaccino', liv: 29, x: 4, y: 7, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Dorrek: Avanti con quei cesti! Il Reggente vi ha offerto il viaggio, e voi battete la fiacca!\nMaerin: Il viaggio dove?\nDorrek: Fin qui. C'è scritto sul retro.\nHaldrek: Quelli lungo le pareti sono i passeggeri. State attenti a dove colpite." },
        { quando: 'turno', turno: 2, testo: "Sorvegliante: Nessuno posi il piccone! Chi lo posa, ricomincia i nove giorni!" },
        { quando: 'turno', turno: 3, qui: 'ulmgar', testo: "Ulmgar: Hanno le mani fasciate con le tende di casa. Quella a fiori era dei Wendrell.\nMaerin: Dopo le curiamo. Prima apriamo." },
        { quando: 'scontro', chi: 'Dorrek', con: 'maerin', testo: "Dorrek: Li hai fatti scappare di casa tu. Io gli ho dato un lavoro.\nMaerin: Li hai chiusi a chiave.\nDorrek: Sennò la gente si distrae." },
        { quando: 'scontro', chi: 'Dorrek', con: 'thessik', testo: "Dorrek: Thessik! Sei venuta a farti assumere?\nThessik: Sono venuta a prendere diciannove persone. Conta con me." },
        { quando: 'scontro', chi: 'Sorvegliante', testo: "Sorvegliante: Fuori di qui! Avete la ricevuta?" },
        { quando: 'scontro', chi: 'thessik', testo: "Thessik: Conosco ogni sasso di questa miniera. Quello dietro di te non tiene." },
        { quando: 'ferito', chi: 'Dorrek', testo: "Dorrek: Questo ve lo metto in conto!" },
        { quando: 'cade', chi: 'Dorrek', testo: "Dorrek: Le chiavi sono sul chiodo. Quando avranno fame, spiegateglielo voi." },
        { quando: 'vittoria', testo: "Maerin (ira): Posate i picconi! Si esce!" },
      ],
    },
    frontiera: {
      nome: 'La sbarra di Karrowen', luce: 'giorno', premio: 160, partenze: [[3, 8], [4, 8], [3, 9], [2, 9], [4, 9]], obiettivo: { tipo: 'scorta', x: 3, y: 0 },
      righe: ['MMM::MMM', 'MMF::FMM', 'MM.::.MM', 'M..:..hM', 'Mh.::..M', 'MM..:.MM', 'M..::..M', 'M.h:..tM', 'MM.::.MM', 'M..:...M', 'Mt.::..M', 'M..::.tM', 'MM.::.MM'],
      scorta: [{ nome: 'Nyssel', sprite: '@nyssel', liv: 30, x: 3, y: 10 }, { nome: 'Hanneth', sprite: '@hanneth', liv: 30, x: 4, y: 10 }, { nome: 'Tarrob', sprite: '@tarrob', liv: 30, x: 4, y: 11 }, { nome: 'Bodrik', sprite: '@bodrik', liv: 31, x: 3, y: 11 }],
      nemici: [
        { classe: 'corazziere', nome: 'Capoposto Veldrin', sprite: '@veldrin', liv: 31, x: 3, y: 2, capo: true, ia: 'guardia', pegno: 'medaglia', mossa: 'muro' }, { classe: 'lanciere', nome: 'Doganiere', liv: 29, x: 4, y: 3 }, { classe: 'arciere', nome: 'Doganiere', liv: 29, x: 5, y: 1, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Doganiere', liv: 29, x: 2, y: 4 },
        { classe: 'spadaccino', liv: 29, x: 2, y: 12, turno: 2 }, { classe: 'lanciere', liv: 29, x: 5, y: 12, turno: 2 }, { classe: 'fuochista', liv: 29, x: 2, y: 12, turno: 3 }, { classe: 'arciere', liv: 29, x: 5, y: 12, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Veldrin: State indietro! Oltre questa sbarra siete invasori!\nHaldrek: L'ha detto davvero.\nMaerin: L'ho detto anch'io, per nove anni. Stesso tono.\nMaerin: Avevo anche la stessa faccia." },
        { quando: 'rinforzi', turno: 2, testo: "Bodrik: Arrivano! Sono già all'ultimo carro!\nMaerin: Metà davanti, metà dietro. I carri non si fermano!" },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Nyssel: La capra non vuole salire!\nHaldrek (ira): Spingila!\nNyssel: Spingila tu!" },
        { quando: 'scontro', chi: 'Veldrin', con: 'maerin', testo: "Veldrin: Se ne faccio passare trecento oggi, domani ne arrivano tremila.\nMaerin (dolore): No. Siamo solo questi. Dietro non c'è più nessuno." },
        { quando: 'scontro', chi: 'Veldrin', con: 'drusk', testo: "Drusk: Io faccio porte. Ve ne serve una?\nVeldrin: Ce l'ho già. È questa, e tu la stai spaccando." },
        { quando: 'scontro', chi: 'Veldrin', con: 'ommu', testo: "Veldrin: E quello che cos'è?\nOmmu: Siamo quelli di prima. Voi siete quelli di dopo? Dopo? Sì." },
        { quando: 'scontro', chi: 'Doganiere', testo: "Doganiere: Indietro! C'è una lista! Bisogna essere sulla lista!" },
        { quando: 'scontro', chi: 'Nyssel', testo: "Nyssel: Giù le mani dalla capra!" },
        { quando: 'salvo', chi: 'Nyssel', testo: "Nyssel: Siamo di là! Drusk… Siamo di là!" },
        { quando: 'salvo', chi: 'Hanneth', testo: "Hanneth: Quattro. Ancora quattro." },
        { quando: 'cade', chi: 'Nyssel', testo: "Nyssel: Il carro lasciatelo! La capra no! La capra no!" },
        { quando: 'cade', chi: 'Tarrob', testo: "Tarrob: Tenetevelo, il carro. Le gambe me le porto." },
        { quando: 'cade', chi: 'Hanneth', testo: "Hanneth: Lasciate tutto. Io ho già in braccio quello che mi serve." },
        { quando: 'cade', chi: 'Veldrin', testo: "Veldrin: Basta. Alzate la sbarra, prima che la rompano.\nMaerin: L'abbiamo già rotta." },
        { quando: 'vittoria', testo: "Haldrek: Quelli della torre tornano indietro. Il confine non lo passano." },
      ],
    },
    mura: {
      nome: 'Il cancello che non c’è', luce: 'notte', premio: 170, partenze: [[3, 5], [4, 5], [2, 6], [5, 6], [3, 6]], obiettivo: { tipo: 'resisti', turni: 6 }, tieni: [{ x: 2, y: 8, nome: 'Vecchi' }, { x: 5, y: 8, nome: 'Bambini' }],
      righe: ['..t::t..', '.h.::...', 't..::..t', '...::...', '##F::F##', 'c..::..c', '...::...', '.x....x.', 'c..FF..c', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'spettro', nome: 'Sorrhun', arma: 'fulmine', liv: 32, x: 3, y: 0, ia: 'guardia', capo: true, pegno: 'suole', mossa: 'coro' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 30, x: 1, y: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 30, x: 6, y: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 30, x: 4, y: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 30, x: 3, y: 1 },
        { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 30, x: 4, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 30, x: 0, y: 1, turno: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 30, x: 5, y: 1, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Sorrhun: Niente campana. Niente porta. Ci avete lasciato aperto.\nMaerin: Dentro ci sono solo vecchi e bambini. Non hanno mai suonato niente.\nSorrhun: Nemmeno i nostri.\nMaerin: I vecchi sono a sinistra, i bambini a destra. Non deve arrivarci nessuno!" },
        { quando: 'turno', turno: 2, qui: 'ardreth', testo: "Ardreth: Il cancello era largo quattro passi. State in mezzo, e nessuno passa di lato.\nMaerin: L'hai misurato a passi.\nArdreth: Io misuro tutto. Così so quanto mi tocca coprire.\nArdreth: Quattro passi. Due tuoi, due miei." },
        { quando: 'turno', turno: 4, qui: 'sirrel', testo: "Sirrel: A est il cielo è già più chiaro. Con la luce si ritirano.\nMaerin: Quanto manca?\nSirrel: Poco. Ma lo dicevo anche prima." },
        { quando: 'scontro', chi: 'Sorrhun', con: 'ardreth', testo: "Ardreth: Questa voce io la conosco.\nSorrhun: Anche noi conosciamo la tua. Quella sera gridavi un nome." },
        { quando: 'scontro', chi: 'Sorrhun', con: 'maerin', testo: "Sorrhun: Vi riprendete la valle anche dopo averla lasciata.\nMaerin: Non la riprendo. Sto solo sulla porta." },
        { quando: 'scontro', chi: 'Sorrhun', con: 'skarth', testo: "Sorrhun: Eravate dei nostri.\nSkarth: Lo siamo. È per questo che facciamo male." },
        { quando: 'scontro', chi: 'Spina', con: 'ardreth', testo: "Ardreth: Avanti. Uno alla volta. Ho tempo fino a domattina. Ricevuto?" },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Fuori! Tocca a voi stare fuori!" },
        { quando: 'cade', chi: 'Sorrhun', testo: "Sorrhun: Le spine. Senza le spine siamo così pochi." },
        { quando: 'vittoria', testo: "Maerin: Il sole. È finita. Non inseguiteli." },
        { quando: 'turno', turno: 3, qui: 'thessik', testo: "Thessik: I miei ottanta li ho lasciati a casa, per venire a guardare i tuoi vecchi.\nThessik: Se ne passa uno, campanara, il conto lo porto a te." },
        { quando: 'turno', turno: 5, qui: 'skarth', testo: "Skarth: Sorrhun era con noi. Poi ha contato i suoi morti e non ha più smesso.\nSkarth: Noi abbiamo smesso ieri. Non è detto che duri." },
      ],
    },
    locanda: {
      nome: 'La locanda di notte', luce: 'interno', premio: 180, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 8]], obiettivo: { tipo: 'tutti' },
      righe: ['###__###', '#______#', '#_x__x_#', '#______#', '#x____x#', '#______#', '#_x__x_#', '#______#', '#_F__F_#', '#______#', '####_###'],
      nemici: [
        { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', liv: 28, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'quaderno', mossa: 'multa' }, { classe: 'corazziere', liv: 26, x: 4, y: 2 }, { classe: 'spadaccino', liv: 26, x: 2, y: 3 }, { classe: 'lanciere', liv: 26, x: 5, y: 3 }, { classe: 'arciere', liv: 26, x: 4, y: 0, ia: 'guardia' },
        { classe: 'ombra', liv: 26, x: 4, y: 10, turno: 3 }, { classe: 'spadaccino', liv: 26, x: 3, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maelvorn: Buonasera. Cerchiamo un ragazzo che sa suonare le campane.\nMaerin: Le campane sono finite.\nMaelvorn: Ne resta una. Fatevi da parte, e nessuno si fa male. Nemmeno i piatti." },
        { quando: 'turno', turno: 2, qui: 'ghesk', testo: "Ghesk: Attenti alla cucina. Se li ho addestrati bene, uno passa di là.\nGhesk: Stasera spero di averli addestrati male.\nHaldrek: Li hai addestrati benissimo. Eccolo." },
        { quando: 'rinforzi', turno: 3, qui: 'ulmgar', testo: "Ulmgar (ira): Ne è entrato uno dalla cucina!\nMaerin: Al bancone! Tutti attorno al bancone!\nMaerin: Jorrin, giù la testa!" },
        { quando: 'scontro', chi: 'Maelvorn', con: 'maerin', testo: "Maelvorn: Nove anni di servizio impeccabile, signorina.\nMaelvorn: Nel suo fascicolo non c'è una macchia.\nMaerin: Ne aggiunga una." },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ghesk', testo: "Maelvorn: Sergente! Lei ha un ordine!\nGhesk: Sì, signore. È ancora chiuso. Prima ceno." },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ulmgar', testo: "Maelvorn: Dottore. Quella bella firma ci servirebbe ancora.\nUlmgar: Mh. Mi si è rotta la mano.\nMaelvorn: Non mi pare.\nUlmgar: Quella con cui firmavo." },
        { quando: 'scontro', chi: 'Maelvorn', con: 'haldrek', testo: "Maelvorn: Lei risulta disperso da anni.\nHaldrek (sorriso): Hmpf. Continui a cercarmi." },
        { quando: 'scontro', chi: 'ghesk', testo: "Ghesk (dolore): Mi dispiace, ragazzo. Domani, se ti chiedono, di' che ero più alta." },
        { quando: 'ferito', chi: 'Maelvorn', testo: "Maelvorn: Questa veste è di seta! Avete idea di quanto costa?" },
        { quando: 'cade', chi: 'Maelvorn', testo: "Maelvorn: Basta così. Voi continuate. Io devo raccogliere i miei fogli." },
        { quando: 'vittoria', testo: "Haldrek: Giù le armi. E rimettete a posto le sedie. Tutte e trenta." },
      ],
    },
    vecchi: {
      nome: 'Quelli a piedi', luce: 'giorno', premio: 170, partenze: [[3, 8], [4, 8], [2, 9], [5, 9], [3, 7]], obiettivo: { tipo: 'scorta', x: 3, y: 0 }, scortati: { id: 'vecchi', testo: 'Fai passare i vecchi', conto: 'Vecchi' },
      scorta: [{ nome: 'Ottwin', sprite: '@ottwin', conta: 'ottwin_preso', liv: 27, x: 3, y: 9 }, { nome: 'Griselka', sprite: '@griselka', conta: 'griselka_presa', liv: 27, x: 4, y: 10 }, { nome: 'Dunnel', sprite: '@lattaio', conta: 'dunnel_preso', liv: 27, x: 3, y: 11 }, { nome: 'Hobrik', sprite: '@hobrik', conta: 'hobrik_preso', liv: 27, x: 4, y: 12 }],
      righe: ['..t::t..', '.h.::...', '...::.t.', 't..::...', '...:::..', '.k..::.h', '..t.::..', 'h..::...', '...::.t.', '.t.::...', '...::..t', '..:::...', '.t.::.t.'],
      nemici: [
        { classe: 'spadaccino', nome: 'Caporale Bruddin', liv: 32, x: 4, y: 2, ia: 'guardia', capo: true }, { classe: 'lanciere', nome: 'Guardia', liv: 30, x: 2, y: 4 }, { classe: 'arciere', nome: 'Guardia', liv: 30, x: 5, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia', liv: 30, x: 5, y: 4 },
        { classe: 'spadaccino', nome: 'Guardia', liv: 30, x: 2, y: 12, turno: 2 }, { classe: 'lanciere', nome: 'Guardia', liv: 30, x: 5, y: 12, turno: 2 }, { classe: 'alfiere', nome: 'Guardia', liv: 30, x: 6, y: 11, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Bruddin: Signori, per favore! Risalite sul carro! C'è la banda!\nOttwin: Sono anni che cammino senza sapere dove vado, giovanotto. Oggi lo so.\nHaldrek: Fanno due passi per volta.\nHaldrek: Davanti serve la strada libera. Io resto con loro." },
        { quando: 'rinforzi', turno: 2, testo: "Griselka: Ce ne sono altri dietro! Io però non mi giro, che mi fa male il collo!\nMaerin: Non serve. Guardi avanti, ai tetti… agli alberi." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Hobrik: Ci fermiamo un momento?\nHaldrek: No, Hobrik.\nHobrik: Chiedevo per lui. Mi sembra stanco.\nHaldrek (sorriso): Dieci passi ancora, Hobrik. Poi ci sediamo tutti e due." },
        { quando: 'scontro', chi: 'Bruddin', con: 'maerin', testo: "Bruddin: Lei è sulla lista! Ha un posto riservato!\nMaerin: Dove?\nBruddin: Alla corda." },
        { quando: 'scontro', chi: 'Bruddin', con: 'ghesk', testo: "Bruddin: Sergente! Ma lei non era in pensione?\nGhesk: Ci sto andando, Bruddin. Sergente, eh: con calma. Ti togli?" },
        { quando: 'scontro', chi: 'Bruddin', con: 'haldrek', testo: "Bruddin: Sono solo quattro vecchi! Perché ci tiene tanto?\nHaldrek: Perché sono solo quattro vecchi." },
        { quando: 'scontro', chi: 'Ottwin', testo: "Ottwin: Giù le mani! Ho una bottiglia, e so usarla!" },
        { quando: 'scontro', chi: 'Griselka', testo: "Griselka: Vergogna! Tua madre lo sa che cosa fai?" },
        { quando: 'salvo', chi: 'Ottwin', testo: "Ottwin: Arrivato. Avvisate le mie ginocchia, che sono ancora indietro." },
        { quando: 'salvo', chi: 'Griselka', testo: "Griselka: Ecco. E adesso chi mi restituisce il fiato?" },
        { quando: 'salvo', chi: 'Hobrik', testo: "Hobrik: Sono l'ultimo? Bene. Da ultimo si vede meglio." },
        { quando: 'salvo', chi: 'Dunnel', testo: "Dunnel: Nemmeno una bottiglia rotta. Una, ma era vuota." },
        { quando: 'cade', chi: 'Hobrik', testo: "Hobrik: Va bene, va bene, salgo sul carro. Almeno ha i cuscini?" },
        { quando: 'cade', chi: 'Griselka', testo: "Griselka: Non mi spingere, che so sedermi da sola." },
        { quando: 'cade', chi: 'Ottwin', testo: "Ottwin: Andate avanti! Io vi faccio il tifo dal carro!" },
        { quando: 'cade', chi: 'Dunnel', testo: "Dunnel: Va bene, mi fermo! Ma il latte lasciatelo all'ombra!" },
        { quando: 'cade', chi: 'Bruddin', testo: "Bruddin: E adesso come gliele spiego, quattro sedie vuote?" },
        { quando: 'vittoria', testo: "Haldrek: Basta così. Fateli sedere, e dategli da bere.\nHaldrek: I vecchi, intendo." },
      ],
    },
    fonderia: {
      nome: 'La fonderia', luce: 'interno', premio: 180, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '#_x__x_#', '#______#', '##_xx_##', '#______#', '#x____x#', '#______#', '#__xx__#', '#______#', '###__###'],
      nemici: [
        { classe: 'predone', nome: 'Mastra Brinna', sprite: '@brinna', liv: 32, x: 3, y: 1, ia: 'fermo', capo: true, pegno: 'laccio', mossa: 'fuoco' }, { classe: 'fuochista', nome: 'Fonditore', liv: 30, x: 2, y: 2, ia: 'guardia' }, { classe: 'predone', nome: 'Fonditore', liv: 30, x: 5, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 30, x: 2, y: 6 }, { classe: 'lanciere', nome: 'Guardia', liv: 30, x: 5, y: 6, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia', liv: 30, x: 5, y: 2, ia: 'guardia' },
        { classe: 'fuochista', nome: 'Fonditore', liv: 30, x: 4, y: 0, turno: 3 }, { classe: 'predone', nome: 'Fonditore', liv: 30, x: 3, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Brinna: Chiudete quella porta! Il bronzo prende freddo!\nMaerin: La nona è già appesa. Qui che cosa le resta da fare?\nBrinna: Restare. Finché il fuoco è acceso, nessuno mi chiede dove vado.\nBrinna: Sono quarant'anni che sto a questo fuoco. Là fuori non so nemmeno che ore sono." },
        { quando: 'turno', turno: 2, qui: 'kessrin', testo: "Kessrin: Guarda che tiraggio. Tre bocche d'aria, e nemmeno uno sbuffo di fumo.\nMaerin: Kessrin.\nKessrin: Lo so, lo so. Prima la battaglia." },
        { quando: 'rinforzi', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Ne scendono altri, dalle scale in fondo! Hanno ancora il grembiule!" },
        { quando: 'scontro', chi: 'Brinna', con: 'maerin', testo: "Brinna: Diciannove colate, per averla senza una bolla. Diciannove!\nMaerin: E bussava anche alla prima?\nBrinna: Taci, e fatti sotto." },
        { quando: 'scontro', chi: 'Brinna', con: 'kessrin', testo: "Brinna: Tu di fuoco ne capisci. Dimmi se ne hai mai vista una così.\nKessrin (dolore): Mai. È bellissima. È per questo che mi viene da piangere.\nKessrin: Ne ho fatta una parte anch'io, del lavoro brutto.\nKessrin: Lo riconosco da come luccica." },
        { quando: 'scontro', chi: 'Brinna', con: 'thessik', testo: "Thessik: Quel bronzo l'hanno scavato i miei.\nBrinna: E io l'ho fatto cantare. Ognuno fa la sua parte.\nThessik: I miei la loro l'hanno finita sotto un sasso." },
        { quando: 'scontro', chi: 'Brinna', con: 'ghesk', testo: "Brinna: Se è per la paga, sergente, sei in ritardo di tre mesi." },
        { quando: 'ferito', chi: 'Brinna', testo: "Brinna: Ho le braccia di una che batte il ferro da quarant'anni. Vi toccherà insistere." },
        { quando: 'scontro', chi: 'Fonditore', testo: "Fonditore: Attenti a dove pestate! Quello stampo è ancora umido!" },
        { quando: 'cade', chi: 'Brinna', testo: "Brinna: Basta. Basta, che mi rompete gli stampi." },
        { quando: 'turno', turno: 4, qui: 'kessrin', testo: "Kessrin: Mastra Brinna mi ha insegnato a leggere il colore del bronzo.\nKessrin: Adesso leggo il suo: è il colore di una che ha paura. Lasciatela a me, se potete." },
        { quando: 'turno', turno: 5, qui: 'thessik', testo: "Thessik: Il rame di questa fonderia l'abbiamo cavato noi. Nessuno ci ha detto per che cosa.\nThessik: Se l'avessimo saputo, avremmo chiesto di più." },
      ],
    },
    platea: {
      nome: 'Quaranta sedie', luce: 'tramonto', premio: 190, partenze: [[3, 9], [4, 9], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '..x..x..', '..::::..', '..x..x..', '...::...', '..x..x..', '...::...', '.t.::.t.', '...::...', 't..::..t'],
      nemici: [
        { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', liv: 31, x: 3, y: 1, ia: 'guardia', capo: true, mossa: 'multa' }, { classe: 'corazziere', nome: 'Guardia d’onore', liv: 28, x: 3, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia d’onore', liv: 28, x: 4, y: 4 }, { classe: 'lanciere', nome: 'Guardia d’onore', liv: 28, x: 1, y: 5 }, { classe: 'spadaccino', nome: 'Guardia d’onore', liv: 28, x: 6, y: 5 }, { classe: 'arciere', nome: 'Guardia d’onore', liv: 28, x: 5, y: 1, ia: 'guardia' },
        { classe: 'arciere', nome: 'Guardia d’onore', liv: 28, x: 2, y: 2, ia: 'guardia', se: 'dal_portone' }, { classe: 'alfiere', nome: 'Guardia d’onore', liv: 28, x: 7, y: 8, turno: 3, se: 'dal_portone' }, { classe: 'lanciere', nome: 'Guardia d’onore', liv: 28, x: 0, y: 8, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'dal_portone', testo: "Maelvorn: La campanara! Con un giorno di preavviso le avrei fatto scrivere un discorso.\nMaerin: Ne ho uno corto. Fermate la nona.\nMaelvorn: Guardie d'onore! Con garbo! C'è gente seduta!" },
        { quando: 'inizio', se: '!dal_portone', qui: 'sirrel', testo: "Maelvorn: Chi ha fatto entrare il formaggio?\nSirrel: Il formaggio è entrato da solo.\nMaelvorn: Guardie d'onore! Con garbo! C'è gente seduta!" },
        { quando: 'turno', turno: 2, qui: 'ghesk', testo: "Ghesk: Attenti alle panche. Lì c'è chi non può alzarsi.\nMaerin: Restiamo sulla strada. Nel mezzo." },
        { quando: 'rinforzi', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Ne arrivano dal fianco! Uno ha ancora la bandierina in mano!" },
        { quando: 'scontro', chi: 'Maelvorn', con: 'maerin', testo: "Maelvorn: Ha idea di quanto costa spostare quaranta sedie?\nMaerin: Lei ne ha spostate quattromila." },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ulmgar', testo: "Maelvorn: Dottore! Come va la mano?\nUlmgar: Guarita. Mh. Adesso scrive solo cose vere, ed è lentissima." },
        { quando: 'scontro', chi: 'Maelvorn', con: 'ghesk', testo: "Maelvorn: Lei è una disertrice!\nGhesk: Ho dato le dimissioni. Le ha sotto la zuppa." },
        { quando: 'scontro', chi: 'Maelvorn', con: 'haldrek', testo: "Maelvorn: Lei! Ma la smetta di ricomparire!\nHaldrek: Le avevo detto di continuare a cercarmi." },
        { quando: 'ferito', chi: 'Maelvorn', testo: "Maelvorn: La banda! Fate suonare la banda! Che non si accorgano!" },
        { quando: 'cade', chi: 'Maelvorn', testo: "Maelvorn: Il programma… Qualcuno annunci che c'è un cambio nel programma." },
        { quando: 'vittoria', testo: "Maerin: State tutti bene? Restate seduti.\nMaerin: È finita. Qualcuno cerchi delle coperte." },
      ],
    },
    bicchieri: {
      nome: 'La stanza dei bicchieri', luce: 'interno', premio: 200, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#_F__F_#', '#______#', '#x_xx_x#', '#______#', '##_##_##', '#______#', '#x____x#', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'fuochista', nome: 'Primo Campanaro', sprite: '@campanaro', arma: 'fulmine', liv: 36, x: 3, y: 1, ia: 'fermo', capo: true, pegno: 'batacchio', mossa: 'rintocco' }, { classe: 'ombra', nome: 'Servitore', liv: 32, x: 2, y: 4 }, { classe: 'ombra', nome: 'Servitore', liv: 32, x: 5, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 32, x: 3, y: 6, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia', liv: 32, x: 1, y: 6, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia', liv: 32, x: 5, y: 2, ia: 'guardia' },
        { classe: 'ombra', nome: 'Servitore', liv: 32, x: 3, y: 11, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Primo Campanaro: Avete bussato. Non lo fa più nessuno.\nMaerin: Ce l'ha insegnato mia madre.\nPrimo Campanaro: No, ragazza. Bussare in questa valle l'ho insegnato io.\nPrimo Campanaro: Poi ho insegnato il resto.\nPrimo Campanaro: Tre colpi. Li ho scelti io. Due mi sembravano pochi." },
        { quando: 'turno', turno: 2, qui: 'ommu', testo: "Ommu: Sugli scaffali. Ci siamo noi, sugli scaffali. Tanti, tanti giorni di noi.\nMaerin: Ommu, guarda me. Non guardare lì.\nOmmu: Uno solo che beve. Tutti questi per uno solo.\nOmmu: Bere? Non è quello che pensavamo." },
        { quando: 'turno', turno: 3, qui: 'ulmgar', testo: "Ulmgar: Ho visitato quest'uomo quando ero giovane io. Era già così. Identico.\nUlmgar: Mi hanno detto: buona salute. Ho scritto: buona salute.\nSirrel (ira): Tsk. E la penna non ti è tremata." },
        { quando: 'rinforzi', turno: 4, qui: 'sirrel', testo: "Sirrel (ira): Dietro! Arrivano dalle scale, senza un rumore!" },
        { quando: 'scontro', chi: 'Campanaro', con: 'maerin', testo: "Primo Campanaro: Tiri con le gambe. Bene. Chi te l'ha insegnato?\nMaerin: Emmerel.\nPrimo Campanaro: E a lui un altro, e a quello un altro. Alla fine sono sempre io.\nPrimo Campanaro: Trecento anni di allievi. Nessuno è mai venuto a ringraziare." },
        { quando: 'scontro', chi: 'Campanaro', con: 'ommu', testo: "Primo Campanaro: Ah. Una che parla.\nOmmu: Parlavamo anche prima. Avevi la bocca piena." },
        { quando: 'scontro', chi: 'Campanaro', con: 'skarth', testo: "Skarth: Trecento anni che cerchiamo la tua faccia.\nPrimo Campanaro: E com'è?\nSkarth: Piccola. Tutta qui." },
        { quando: 'scontro', chi: 'Campanaro', con: 'haldrek', testo: "Haldrek: Io le portavo il bicchiere.\nHaldrek: Tutte le mattine, dritto, per non rovesciarlo. Pesava.\nPrimo Campanaro: Non ne hai mai versata una goccia. Un ottimo ragazzo." },
        { quando: 'scontro', chi: 'Campanaro', con: 'ghesk', testo: "Ghesk (ira): Bah. L'ho portato per tre anni, quel bicchiere. Potevo farlo cadere, una volta.\nPrimo Campanaro: Me ne avreste portato un altro." },
        { quando: 'ferito', chi: 'Campanaro', testo: "Primo Campanaro: Che strano. Mi ero dimenticato che faceva male." },
        { quando: 'cade', chi: 'Campanaro', testo: "Primo Campanaro: Fermi. Fermi, che cadono i bicchieri." },
      ],
    },
    nona: {
      nome: 'La nona', luce: 'tramonto', premio: 0, muta: true, entro: 7, scaduto: 'Il sole è sceso, e la nona ha suonato.', partenze: [[3, 9], [4, 9], [2, 9], [5, 9], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '#_x__x_#', '#______#', '#______#', '#_F__F_#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', arma: 'spadone', sprite: '@caldrecht', liv: 35, x: 3, y: 2, ia: 'fermo', capo: true, mossa: 'ordine' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 31, x: 3, y: 4, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 31, x: 4, y: 4, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 31, x: 1, y: 3, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 31, x: 6, y: 3, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 31, x: 1, y: 6 }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 31, x: 6, y: 6 }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 31, x: 4, y: 10, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', se: 'jorrin_alla_torre', testo: "Caldrecht: Resta lì. Al ragazzo ho detto che lo fa per te. Non gli rovinare la sera.\nMaerin: Lei l'ha sentito, quel vecchio. Sa che cosa fa questa campana!\nCaldrecht: So che cosa ho fatto io per averla.\nCaldrecht: Se adesso non suona, l'ho fatto per niente.\nCaldrecht: Trent'anni di conti, Maerin. Stasera si chiudono." },
        { quando: 'inizio', se: '!jorrin_alla_torre', testo: "Caldrecht: Adesso lo so, a che cosa serve. L'ho sentito quando l'hai sentito tu.\nMaerin: Allora lasci quella corda!\nCaldrecht: Sono trent'anni, Maerin. Se adesso non suona, li ho fatti per niente. Per niente." },
        { quando: 'turno', turno: 3, qui: 'sirrel', testo: "Sirrel (ira): Il sole! È a un dito dai monti!\nMaerin: Non guardatelo. Avanti!" },
        { quando: 'turno', turno: 5, qui: 'ulmgar', testo: "Ulmgar: Senti? Bussano ancora, là dentro.\nMaerin: Arrivo. Diglielo, che arrivo.\nUlmgar: Glielo dico. Tu corri. Io le scale le faccio al mio passo." },
        { quando: 'turno', turno: 7, qui: 'sirrel', testo: "Sirrel (ira): Sta toccando la cima! Maerin!" },
        { quando: 'suona', qui: 'haldrek', testo: "Maerin: Sono io. Resta lì ancora un momento.\nHaldrek (stupore): Con chi parli?\nMaerin: Con qualcuno che non ha mai smesso di bussare.\nHaldrek: Allora vai. Ti copro. Largo apposta." },
        { quando: 'rinforzi', turno: 3, qui: 'ghesk', testo: "Ghesk (dolore): Alle spalle! Sono gli ultimi, sotto non c'è più nessuno!" },
        { quando: 'scontro', chi: 'Caldrecht', con: 'maerin', testo: "Caldrecht: Di' la verità. Se avesse funzionato davvero, una volta sola, l'avresti suonata.\nMaerin: Ci ho pensato una notte intera.\nCaldrecht: E poi?\nMaerin: Poi hanno bussato.\nMaerin: Tre colpi. Come sul tavolo di casa." },
        { quando: 'scontro', chi: 'Caldrecht', con: 'haldrek', testo: "Caldrecht: Con te accanto avrei dormito meglio.\nHaldrek (ira): Dormiva già troppo bene." },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ulmgar', testo: "Caldrecht: Siamo rimasti in due, a quel tavolo.\nUlmgar: Uno. Io mi sono alzato." },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ghesk', testo: "Caldrecht: Il mio ordine era chiarissimo.\nGhesk: Non l'ho mai aperto. Che cosa diceva?" },
        { quando: 'scontro', chi: 'Caldrecht', con: 'ommu', testo: "Caldrecht: Non sapevo nemmeno che aveste una voce.\nOmmu: Chi suona non sente.\nOmmu: Sentire? È quando stai zitto abbastanza." },
        { quando: 'scontro', chi: 'Caldrecht', con: 'skarth', testo: "Skarth: Tu eri il prossimo della lista. Dopo il vecchio.\nCaldrecht: E adesso?\nSkarth: Adesso ti tieni quello che hai fatto. Kss. È più lungo." },
        { quando: 'scontro', chi: 'Guardia', testo: "Guardia del consiglio: È vero, quello che dicevano sulle scale? Del bicchiere?" },
        { quando: 'ferito', chi: 'Caldrecht', testo: "Caldrecht: Manca così poco. Lasciatemi almeno finire." },
        { quando: 'cade', chi: 'Caldrecht', testo: "Caldrecht: Basta. Lasciate stare le guardie. Non sono stati loro." },
        { quando: 'turno', turno: 2, qui: 'ghesk', testo: "Ghesk: È la guardia del consiglio. Li ho addestrati io, il giovedì.\nGhesk: Il giovedì pioveva sempre. Hanno imparato poco. Meglio per noi." },
        { quando: 'turno', turno: 4, qui: 'thessik', testo: "Thessik: È quella, la nona? Il bronzo l'ho portato su io, a pezzi, sulle spalle.\nThessik: Pesava meno, quando non lo sapevo." },
      ],
    },
    vetrata: {
      nome: 'La notte dei vetri', luce: 'interno', premio: 130, suonaOgni: 3, nostra: true, campana: { x: 3, y: 12 }, partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#______#', '#x____x#', '#______#', '#______#', '##_##_##', '#______#', '#x____x#', '#__xx__#', '#______#', '#______#', '#______#', '###CC###'],
      nemici: [
        { classe: 'spettro', nome: 'Vhorr', arma: 'fulmine', liv: 22, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'canto', mossa: 'coro' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 2, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 5, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 2, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 5, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 4, y: 3, ia: 'guardia' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 3, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Vhorr: Rompete i vetri! Tutti! Prima quelli in basso, che lì ci sono i piccoli!\nArdreth: Stanno facendo a pezzi le casse. Ci sono i miei, là sotto!\nMaerin: Tenete la porta. La campana farà il resto." },
        { quando: 'tocco', qui: 'haldrek', testo: "Maerin: Suonano. State indietro, e lasciatela lavorare.\nHaldrek: Noi non abbiamo fatto niente, e loro cadono lo stesso.\nHaldrek: Ho lo scudo alzato e non sta parando niente. Non so dove guardare." },
        { quando: 'rinforzi', turno: 3, qui: 'haldrek', testo: "Haldrek (stupore): Ne arrivano altri, dallo scarico! Hanno le mani piene di vetro!" },
        { quando: 'scontro', chi: 'Vhorr', con: 'maerin', testo: "Vhorr: Ti conosciamo. Tutte le sere, alla stessa ora.\nMaerin: Ancora per poco.\nVhorr: Sì. È quello che abbiamo sentito." },
        { quando: 'scontro', chi: 'Vhorr', con: 'ardreth', testo: "Ardreth: Hanno vent'anni, quei due sulle scale. Vent'anni.\nVhorr: I nostri quanti ne hanno? Li vedi, nel vetro? Contali." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Fuori! Escono tutti! Fuori!" },
        { quando: 'cade', chi: 'Vhorr', testo: "Vhorr: Ne mancavano tre. Tre vasi soltanto." },
        { quando: 'turno', turno: 2, qui: 'ardreth', testo: "Ardreth: I miei sono là sotto, fra le casse. Tenete la porta e non guardate me.\nArdreth: Se vedete che corro, non seguitemi. È un ordine." },
      ],
    },
    lampade: {
      nome: 'Le finestre inchiodate', luce: 'notte', premio: 130, partenze: [[3, 6], [4, 6], [2, 7], [5, 7], [3, 7]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['MM.::.MM', 'Mt.::.tM', '...::...', 't..::..h', '.x.::.x.', 'c..::..c', 'c..FF..c', '...::...', 'c..::..c', '..x::x..', 'c..::..c', 'MM.::.MM'],
      nemici: [
        { classe: 'spettro', nome: 'Spina', arma: 'fulmine', liv: 20, x: 3, y: 1 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 2, y: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 5, y: 2, pegno: 'lanterna' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 4, y: 0 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 3, y: 11 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 4, y: 11, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 4, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 3, y: 0, turno: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 3, y: 11, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin (ira): Tutti dentro! Chiudete le porte!\nHaldrek: Qui non c'è una campana. Si fa alla vecchia maniera, e basta.\nArdreth: Schiena contro schiena, in mezzo alla strada. Fino all'alba. Ricevuto?" },
        { quando: 'turno', turno: 2, qui: 'sirrel', testo: "Sirrel (ira): Una casa ha la porta aperta! Quella con la gallina!\nMaerin: Alla gallina ci penso dopo!" },
        { quando: 'turno', turno: 3, qui: 'drusk', testo: "Drusk: Una campana. Se ne avessero avuta una sola, qui avrebbero dormito.\nHaldrek: Colpisci, Drusk. Poi ne parliamo." },
        { quando: 'rinforzi', turno: 4, qui: 'sirrel', testo: "Sirrel (ira): Ne arriva un altro, dall'alto! È un lupo, e sta puntando le case!" },
        { quando: 'turno', turno: 5, qui: 'haldrek', testo: "Maerin: C'è una bambina che ci guarda, tra le assi di quella finestra.\nHaldrek: Allora facciamole vedere che stiamo in piedi.\nMaerin: Ha un cucchiaio in mano. Non lo molla." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Questi buchi erano nostri! Il freddo, adesso, tocca a voi!" },
        { quando: 'vittoria', testo: "Haldrek: Il sole. Se ne vanno. Aprite, è finita." },
        { quando: 'turno', turno: 4, qui: 'wenlow', testo: "Wenlow: Finestre inchiodate. Là dentro c'è una che partorisce a giorni: la riconosco dal passo.\nWenlow: Da questa porta non entra niente. Nemmeno l'aria." },
      ],
    },
    gancio: {
      nome: 'Il settimo batacchio', luce: 'bruma', premio: 140, muta: true, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 2 },
      righe: ['h.t..t.h', '..:::...', 't.:C:..h', '..:::.t.', 'h..:...h', '.t.:.t..', '...::...', 't..h:..t', '...::...', '.t.:..h.', 'h..::...', '...::..t', 't..::.t.'],
      nemici: [
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 22, x: 4, y: 3, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 2, y: 3, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 2, y: 6, pegno: 'fune' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 6, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 20, x: 5, y: 4, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 20, x: 1, y: 4 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 20, x: 0, y: 8, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 20, x: 7, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: La campana è quella, in cima. Che cosa bisogna fare?\nMaerin: Bisogna arrivarci sotto, e girare una vite. La giro io, voi apritemi la strada.\nHaldrek: Dove vai tu, vado io.\nHaldrek: Hmpf. Non voleva essere una bella frase. È che sono fatto così." },
        { quando: 'suona', qui: 'ulmgar', testo: "Ulmgar: Hai bussato, e si sono fermati ad ascoltare.\nUlmgar: Credono che sia lei. Maerin...\nMaerin (dolore): Non glielo dico io che non è lei. Passiamo, finché ci credono." },
        { quando: 'turno', turno: 3, qui: 'sirrel', testo: "Sirrel: Non ci inseguono. Stanno tutti davanti alla campana.\nMaerin: Sanno che cos'ho nella sacca.\nSirrel: Non la guardano come si guarda un nemico, quella campana. Tsk. Non mi piace." },
        { quando: 'rinforzi', turno: 4, qui: 'thessik', testo: "Thessik: Ne salgono altri, dal lato della frana!" },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: "Spina vecchia: Una come te veniva qui a toglierli. Tu che cosa porti?\nMaerin: Quello che mancava." },
        { quando: 'scontro', chi: 'Spina', con: 'thessik', testo: "Thessik (ira): Dodici anni fuori dalla mia porta! Dodici!\nSpina: Era la nostra, la porta." },
        { quando: 'cade', chi: 'Spina vecchia', testo: "Spina vecchia: Sotto ci sono quelli che dormono. Fate piano, almeno." },
      ],
    },
    cerchio: {
      nome: 'Quelli che non si spostano', luce: 'bruma', premio: 0, aprono: 5, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 3 },
      righe: ['h..t.t.h', '..h..h..', '........', '........', '........', '........', 't......t', '.h....h.', '........', 't..t...t', '........', '........', 'h......h'],
      nemici: [
        { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 19, x: 2, y: 2, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Anuun', sprite: '@anuun', liv: 27, x: 3, y: 2, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 19, x: 4, y: 2, ia: 'quieto', conta: 'quieti_spenti' },
        { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 19, x: 2, y: 3, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 19, x: 4, y: 3, ia: 'quieto', conta: 'quieti_spenti' }, { classe: 'sciame', nome: 'Quieto', sprite: '@luce', liv: 19, x: 3, y: 4, ia: 'quieto', conta: 'quieti_spenti', se: '!ommu_andato' }, { classe: 'sciame', nome: 'Ommu', sprite: '@luce', liv: 21, x: 3, y: 4, ia: 'quieto', conta: 'ommu_spento', se: 'ommu_andato' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 26, x: 1, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 6, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 25, x: 0, y: 4, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 25, x: 7, y: 5, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 26, x: 7, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Anuun: Mettetevi vicini, piccoli. Così sentite meno freddo.\nHaldrek: Non hanno armi. Non fanno niente.\nHaldrek: Stanno lì. Maerin, stanno lì.\nMaerin: Il ferro è in mezzo a loro. Attenti ai Rovi, arrivano dai lati." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Haldrek: Le luci mi guardano. Non si sono ancora mosse.\nHaldrek: Ho abbassato lo scudo da solo." },
        { quando: 'apre', qui: 'haldrek', testo: "Anuun: Avanti, fatele posto. Ha fretta, poverina.\nHaldrek: Si spostano. Maerin, si spostano da sole." },
        { quando: 'scontro', chi: 'Quieto', testo: "Quieto: Scusa. Siamo in mezzo?" },
        { quando: 'scontro', chi: 'Ommu', testo: "Ommu (dolore): Scusa. Siamo in mezzo. Non sappiamo dove metterci." },
        { quando: 'cade', chi: 'Ommu', testo: "Ommu: Adesso siamo di meno." },
        { quando: 'scontro', chi: 'Anuun', testo: "Anuun: Hai le mani fredde. Te l'avevo detto, di coprirti." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Loro non si difendono! Lo facciamo noi, per loro!" },
        { quando: 'cade', chi: 'Quieto', testo: "Haldrek: Non ha fatto rumore. Maerin, non ha fatto nemmeno rumore.\nHaldrek: Ti prego, guarda." },
        { quando: 'cade', chi: 'Anuun', testo: "Anuun: Non è niente. Non è niente. Finisci pure." },
      ],
    },
    sassi: {
      nome: 'Le mani occupate', luce: 'tramonto', premio: 150, suonaOgni: 2, nostra: true, campana: { x: 3, y: 12 }, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['MMM.::MM', 'MMh.:.MM', 'Mt..::hM', 'M..::..M', 'Mh.:...M', 'M..::.tM', 'MM.::..M', 'M..:h..M', 'Mt.::..M', 'M...::.M', 'Mh..::hM', 'M..::..M', 'MM.::.MM'],
      nemici: [
        { classe: 'spettro', nome: 'Sorrhun', arma: 'fulmine', liv: 22, x: 4, y: 2, ia: 'guardia', capo: true, se: '!skarth_andato', pegno: 'dente', mossa: 'coro' }, { classe: 'spettro', nome: 'Skarth', sprite: '@skarth', arma: 'fulmine', liv: 22, x: 4, y: 2, ia: 'guardia', capo: true, se: 'skarth_andato', pegno: 'rovo', mossa: 'spine' },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 3, y: 3, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 5, y: 3, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 2, y: 5 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 5, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 3, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 1, y: 7 },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 6, y: 9, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 4, y: 1, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 1, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', se: '!skarth_andato', testo: "Sorrhun: Rimettetelo dov'era.\nMaerin: Fateci passare. Tra poco non sentirete più niente.\nSorrhun: Sì. È proprio quello." },
        { quando: 'inizio', se: 'skarth_andato', testo: "Skarth: Te l'avevamo detto. Se suoni, ti fermiamo.\nMaerin: Skarth, togliti. Non voglio.\nSkarth: Nemmeno noi. Eppure eccoci qua, tutti e due." },
        { quando: 'tocco', qui: 'haldrek', testo: "Maerin: Eccola. La sentite? Ci apre la strada.\nHaldrek: La sento. La sentono tutti. Fino ai prati." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Haldrek: Con questo coso in spalla non posso alzare lo scudo come si deve.\nMaerin: Stammi dietro. Per una volta.\nHaldrek: Dietro di te. Va bene. Non so nemmeno come si fa." },
        { quando: 'scontro', chi: 'Sorrhun', con: 'maerin', testo: "Sorrhun: Quel ferro stava sopra una dei tuoi. L'hai tolto anche a lei." },
        { quando: 'scontro', chi: 'Sorrhun', con: 'ardreth', testo: "Ardreth: Questa voce io la conosco.\nSorrhun: Anche noi conosciamo la tua.\nArdreth: Bene. Allora sai perché." },
        { quando: 'scontro', chi: 'Skarth', con: 'maerin', testo: "Skarth: La giacca che ci hai dato. L'abbiamo tenuta. Ha i tuoi punti.\nMaerin: Non parlarmi. Ti prego." },
        { quando: 'scontro', chi: 'Skarth', con: 'ardreth', testo: "Ardreth: Ho camminato dietro di te per giorni, e aspettavo questo.\nArdreth: Non rido.\nSkarth: Lo sappiamo. Ti sentivamo contare." },
        { quando: 'cade', chi: 'Sorrhun', testo: "Sorrhun: Eravamo tanti. Adesso si dice «sono»." },
        { quando: 'cade', chi: 'Skarth', testo: "Skarth: Avevi promesso di chiedercelo più di una volta, di smettere." },
        { quando: 'turno', turno: 4, qui: 'thessik', testo: "Thessik: Avete le mani occupate, voi. Le mie lo sono da quando avevo dieci anni.\nThessik: Passa, campanara. Questi li tengo io." },
      ],
    },
    covoni_nona: {
      nome: 'I forconi', luce: 'tramonto', premio: 150, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '...::...', '.w.::...', 't..::.h.', '...::..t', '.h.::...', '...::.h.', 'b.b::..b', '...::...', '.b.::.b.', '..b::b..', 'c..::..c'],
      nemici: [
        { classe: 'predone', nome: 'Tarrob', sprite: '@tarrob', liv: 20, x: 3, y: 1, ia: 'guardia', capo: true, conta: 'contadini_feriti', pegno: 'sperone', mossa: 'carica' }, { classe: 'arciere', nome: 'Cacciatore', liv: 19, x: 6, y: 2, ia: 'guardia', conta: 'contadini_feriti' }, { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 19, x: 1, y: 4, conta: 'contadini_feriti' }, { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 19, x: 3, y: 5, conta: 'contadini_feriti' },
        { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 19, x: 4, y: 3, conta: 'contadini_feriti' }, { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 19, x: 2, y: 3, conta: 'contadini_feriti' }, { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 19, x: 1, y: 6, ia: 'guardia', conta: 'contadini_feriti' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 6, y: 5, turno: 2 },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 7, y: 3, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Tarrob: Buttate giù quella porta e vi buttiamo fuori noi! Con questi!\nMaerin: Sono forconi, Tarrob. Posali.\nMaerin: Basta fermare lui, e gli altri tornano a casa." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Ogni forcone che cade è uno che a novembre non semina. Colpite di piatto, vi prego." },
        { quando: 'rinforzi', turno: 2, qui: 'haldrek', testo: "Haldrek: Arrivano dei Rovi, dal bosco! Hanno sentito che qui non suona più niente!" },
        { quando: 'scontro', chi: 'Tarrob', con: 'maerin', testo: "Tarrob: Io ti ho dato una mela, quest'estate!\nMaerin: Me la ricordo.\nTarrob: Allora ridammi quella!" },
        { quando: 'scontro', chi: 'Tarrob', con: 'drusk', testo: "Tarrob: Drusk! La tua casa era quella là!\nDrusk: Lo so qual era la mia casa." },
        { quando: 'scontro', chi: 'Vicina', testo: "Vicina: Ce l'hanno riportata con il nastro! Con il nastro!" },
        { quando: 'cade', chi: 'Vicino', testo: "Vicino: Ahi! La gamba! Ma tu non sei quella che suonava?" },
        { quando: 'cade', chi: 'Tarrob', testo: "Tarrob: Basta. Basta! Mettete giù i forconi. Che se la prendano." },
      ],
    },
    carro_campane: {
      nome: 'Il carro che suona', luce: 'bruma', premio: 160, scortati: { id: 'campane', testo: 'Fai passare i carri delle campane', conto: 'Carri' }, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'scorta', x: 3, y: 0 },
      righe: ['t..::..t', '...::...', '.t.:..t.', '...:....', 't..::..t', '~~~==~~~', '~~~==~~~', 't..::...', '...:..h.', '.h.:...t', 't..::..t', 'tt..:.tt'],
      scorta: [{ nome: 'Primo carro', sprite: '@vicino', liv: 24, x: 1, y: 11 }, { nome: 'Secondo carro', sprite: '@vicino', liv: 24, x: 6, y: 11 }, { nome: 'Terzo carro', sprite: '@vicina', liv: 24, x: 0, y: 11 }],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 1, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 5, y: 3, pegno: 'batacchio' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 7, y: 4 },
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 23, x: 0, y: 2, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 0, y: 8, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 22, x: 7, y: 2, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 7, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Ci hanno sentiti arrivare da mezz'ora.\nHaldrek: A ogni buca suonano tutte.\nMaerin: Allora non fermate i carri. Mai." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: I lupi mordono le ruote. Non i cavalli: le ruote." },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: "Spina vecchia: Tutte insieme. Non le avevamo mai viste dormire.\nMaerin: Guardatele bene. Dopo non ci saranno più.\nSpina vecchia: E tu dici che è una buona notizia." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Buttatele nel fiume! Nel fiume!" },
        { quando: 'cade', chi: 'Spina vecchia', testo: "Spina vecchia: Andrai avanti anche da sola. Le abbiamo viste, quelle come te." },
        { quando: 'salvo', testo: "Haldrek: Uno è passato. Senti come trema.\nHaldrek: No, non il carro. Io." },
      ],
    },
    nido_fuoco: {
      nome: 'Prima che si sveglino', luce: 'notte', premio: 150, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['h..tt..h', '...::...', 'k..::..k', '..k.....', '.t....t.', 'k..t...k', '...:....', '.k.:..k.', '...::..t', 't..:....', '...::.k.', 'k..::..t', '...::...', 't..::..t'],
      nemici: [
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 26, x: 0, y: 0, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 24, x: 2, y: 1, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 24, x: 4, y: 2, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 24, x: 3, y: 5 },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 24, x: 1, y: 5, pegno: 'suole' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 24, x: 2, y: 3, ia: 'guardia' }, { classe: 'sciame', nome: 'Piccolo', sprite: '@luce', liv: 18, x: 0, y: 3, ia: 'quieto', conta: 'piccoli_spenti' }, { classe: 'sciame', nome: 'Piccolo', sprite: '@luce', liv: 18, x: 6, y: 5, ia: 'quieto', conta: 'piccoli_spenti' },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 24, x: 1, y: 7, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 24, x: 0, y: 10, turno: 3 }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 24, x: 7, y: 4, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin: È quell'albero, in cima. Ci arrivo io, con la torcia.\nMaerin: Una volta sola, e poi più niente.\nHaldrek: Una volta sola. L'hai detto anche alla torre.\nHaldrek: Non te lo rinfaccio. Te lo ricordo. Qualcuno deve farlo." },
        { quando: 'inizio', se: 'sirrel_con_noi', testo: "Sirrel: Vi porto io. Così almeno non calpestate niente, prima.\nSirrel: Mettete i piedi dove li metto io." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Quelle due luci non scappano. Credo che abbiano appena imparato a volare." },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: "Spina vecchia: Sono centomila, là dentro. Il più grande ha un mese.\nMaerin: Lo so.\nSpina vecchia: No. Se lo sapessi, saresti già tornata indietro." },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'sirrel', testo: "Spina vecchia: Tu ci passavi in mezzo in punta di piedi.\nSirrel (dolore): Sì. Sta' zitto. Per favore, sta' zitto.\nSirrel: Otto anni. Non ne ho mai schiacciato uno." },
        { quando: 'scontro', chi: 'Piccolo', testo: "Piccolo: È mattina?" },
        { quando: 'cade', chi: 'Piccolo', testo: "Haldrek: Era metà della mia mano. Sarebbe stato in un guscio di noce." },
        { quando: 'cade', chi: 'Spina vecchia', testo: "Spina vecchia: Dormono. Non svegliateli, almeno." },
        { quando: 'vittoria', testo: "Haldrek: Ci siamo. Adesso, però, tocca a te. Io la torcia non la prendo." },
      ],
    },
    bosco_sirrel: {
      nome: 'L’ultima freccia', luce: 'notte', premio: 150, partenze: [[5, 10], [4, 10], [5, 9], [4, 9]], obiettivo: { tipo: 'capo' },
      righe: ['ttMMh.:t', 't..k.:.k', '.h..::.k', 'k..::..k', 'w.k:..h.', 'ww.:.k..', '.w.::..k', 'k.k.:..k', 'k...:.h.', '.kh.::.k', 'tk.k.:.t', 'ttk..:tt'],
      nemici: [
        { classe: 'arciere', nome: 'Sirrel', sprite: '@sirrel', arma: 'arcolungo', liv: 27, x: 6, y: 1, ia: 'guardia', capo: true, pegno: 'laccio' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 25, x: 1, y: 4 }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 6, y: 3 },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 4, y: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 25, x: 1, y: 0, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 0, y: 3, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 25, x: 6, y: 5, turno: 3 },
        { classe: 'lupo', nome: 'Lupo del bosco', liv: 25, x: 1, y: 7, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Sirrel: Fermatevi lì. Ho una freccia per uno, e una in più.\nMaerin: Sirrel, non voglio farti male.\nSirrel: Neanche a loro volevi farne. Eppure guarda come sei brava.\nSirrel (ira): Tsk. Non venire avanti. Ho le mani ferme, oggi." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Le tira ai piedi. Non ne ha ancora messa una addosso a nessuno." },
        { quando: 'turno', turno: 4, testo: "Sirrel: Senti che silenzio, Maerin? Qui c'erano le civette. Mangiavano le zanzare.\nSirrel (sorriso): Le zanzare mangiavano loro. Adesso non mangia più nessuno, no?\nMaerin: Non capisco.\nSirrel: Lo so." },
        { quando: 'scontro', chi: 'Sirrel', con: 'maerin', testo: "Sirrel: Camminavi così piano, l'estate scorsa. Te l'avevo insegnato io." },
        { quando: 'scontro', chi: 'Sirrel', con: 'haldrek', testo: "Haldrek: Sirrel. Mangia qualcosa, almeno. Sei magra.\nSirrel: Vieni con me, Haldrek. Non sei come lei.\nHaldrek (dolore): No. Per questo resto.\nHaldrek: Ti lascio il pane sul ceppo. Prendilo quando non guardo." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Lei ci ha messo nella faretra. Nella faretra! Per scaldarci!" },
        { quando: 'cade', chi: 'Sirrel', testo: "Sirrel: Va bene. Basta. Metto giù l'arco. Gli altri lasciali stare. Sono piccoli." },
      ],
    },
    forno_nona: {
      nome: 'La fonderia fredda', luce: 'interno', premio: 170, entro: 9, scaduto: 'Il bronzo si è raffreddato, e la nona si è crepata.', partenze: [[3, 10], [4, 10], [2, 10], [5, 10], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#_F__F_#', '#______#', '#_x__x_#', '#______#', '##_xx_##', '#______#', '#x____x#', '#______#', '#__xx__#', '#______#', '###__###'],
      nemici: [
        { classe: 'fuochista', nome: 'Kessrin', sprite: '@kessrin', arma: 'vampa', liv: 21, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'tizzone', mossa: 'fuoco' }, { classe: 'spadaccino', nome: 'Nevrin', sprite: '@nevrin', arma: 'vetro', liv: 20, x: 6, y: 2, ia: 'guardia' }, { classe: 'predone', nome: 'Fonditore', liv: 19, x: 1, y: 4 }, { classe: 'predone', nome: 'Fonditore', liv: 19, x: 3, y: 3 },
        { classe: 'fuochista', nome: 'Soffiatore', liv: 19, x: 5, y: 4 }, { classe: 'fuochista', nome: 'Soffiatore', liv: 19, x: 2, y: 5 }, { classe: 'lanciere', nome: 'Fonditore', liv: 19, x: 1, y: 6, ia: 'guardia' }, { classe: 'predone', nome: 'Fonditore', liv: 19, x: 1, y: 9, turno: 3 },
        { classe: 'spadaccino', nome: 'Soffiatore', liv: 19, x: 6, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Kessrin (ira): Ah! Tardi, Maerin! Senti che bel fresco!\nMaerin: Kessrin, chiudi le prese d'aria.\nKessrin: Vieni a chiuderle tu. Sono tutte dietro di me." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Haldrek: Il bronzo sta cambiando colore. Quanto tempo abbiamo?\nMaerin: Poco. Quando comincerà a scricchiolare, saremo quasi fuori tempo." },
        { quando: 'turno', turno: 7, testo: "Maerin: Si sente già scricchiolare. Avanti!" },
        { quando: 'scontro', chi: 'Kessrin', con: 'maerin', testo: "Kessrin: Ho passato la vita a fare cose che poi scoppiavano.\nKessrin: Una la voglio rompere io, e apposta." },
        { quando: 'scontro', chi: 'Kessrin', con: 'drusk', testo: "Drusk: Con quel bronzo si torna a casa, Kessrin!\nKessrin: Quale casa? Io ti ho fatto un tetto.\nKessrin: In pratica tu sai fare solo il muro intorno." },
        { quando: 'scontro', chi: 'Nevrin', testo: "Nevrin: Ho le mani che tremano da vent'anni. Oggi no." },
        { quando: 'scontro', chi: 'Fonditore', testo: "Fonditore: L'abbiamo colata noi! La rompiamo noi!" },
        { quando: 'cade', chi: 'Nevrin', testo: "Nevrin: Nella cantina. Andate a vedere. Mille vasi. Chiedetevi a che servono." },
        { quando: 'cade', chi: 'Kessrin', testo: "Kessrin: Chiudetele, allora. Tanto lo sai anche tu che non doveva venire bene.\nKessrin: Mi brucia la mano." },
      ],
    },
    cantina_ulmgar: {
      nome: 'I tappi', luce: 'interno', premio: 160, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#x#__#x#', '#______#', '#_x__x_#', '#______#', '#__F___#', '#______#', '#______#', '#______#', '#x#__#x#', '#______#', '###__###'],
      nemici: [
        { classe: 'curatrice', nome: 'Ulmgar', sprite: '@ulmgar', arma: 'brace', liv: 21, x: 3, y: 1, ia: 'guardia', capo: true, conta: 'ulmgar_colpito', pegno: 'tazza' }, { classe: 'curatrice', nome: 'Wenlow', sprite: '@wenlow', arma: 'fulmine', liv: 20, x: 6, y: 2, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 1, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 3, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 4, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 6, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 1, y: 6 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 1, y: 8, turno: 2 },
        { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 6, y: 7, turno: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 19, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Ulmgar: Duecentonovantuno. Aspetta un momento, Maerin, che perdo il conto.\nMaerin: Che cosa stai facendo?\nUlmgar: Quello che dovevo fare prima che tu nascessi. Duecentonovantadue.\nUlmgar: Li svito uno per uno. Con le dita. Ho le unghie rotte, non guardarle." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Quelli con le spine gli girano intorno. Lui continua a svitare." },
        { quando: 'turno', turno: 4, testo: "Ulmgar: Trecentosei. Mh. Scusate le mani, sono lente." },
        { quando: 'scontro', chi: 'Ulmgar', con: 'maerin', testo: "Ulmgar: Tieni il gomito basso. Così. Brava.\nMaerin: Smettila!\nUlmgar: Non posso. È l'unica cosa che so fare con te." },
        { quando: 'scontro', chi: 'Ulmgar', con: 'haldrek', testo: "Ulmgar: Tu lo sai, vero, che dopo di me tocca a te?\nHaldrek: Sì. Da quando ho scelto lo scudo." },
        { quando: 'scontro', chi: 'Wenlow', testo: "Wenlow (ira): Ho fatto nascere mezza valle! Non mi metto a dormire adesso!" },
        { quando: 'cade', chi: 'Wenlow', testo: "Wenlow: Sto bene. Sto bene. La lampada, che non si rompa." },
        { quando: 'cade', chi: 'Ulmgar', testo: "Ulmgar: Ecco. L'ultimo è duro… Lascialo, lo apro da seduto." },
      ],
    },
    seggio_nona: {
      nome: 'Una firma sola', luce: 'interno', premio: 200, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '#_####_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', sprite: '@caldrecht', arma: 'spadone', liv: 25, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'sigillo', mossa: 'ordine' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 22, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 22, x: 4, y: 2, ia: 'guardia' }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 22, x: 3, y: 3 },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 22, x: 1, y: 5 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 22, x: 3, y: 6 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 22, x: 4, y: 4, ia: 'guardia' }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 22, x: 6, y: 5, turno: 2 },
        { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 22, x: 1, y: 7, turno: 3 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 22, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Il Reggente Caldrecht: Consiglieri, la nona non si suona.\nIl Reggente Caldrecht: Chi è d'accordo rimanga seduto.\nHaldrek: Non si alza nessuno. Maerin, dormono.\nMaerin: Dormono sempre. Io sono in piedi.\nMaerin: Haldrek, guardami le spalle. Come sempre. Un'ultima volta." },
        { quando: 'turno', turno: 3, testo: "Il Reggente Caldrecht: Bada, ragazza. Quella sedia è comodissima. Non ci si alza più." },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'maerin', testo: "Il Reggente Caldrecht: Mi hai chiesto se ci si abitua.\nIl Reggente Caldrecht: Ti ricordi che cosa ti ho risposto?\nMaerin: Di no.\nIl Reggente Caldrecht: Ho mentito.\nIl Reggente Caldrecht: Ci si abitua, credimi. È la parte peggiore." },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'haldrek', testo: "Il Reggente Caldrecht: Haldrek. Anche tu contro di me. Lo sai dove porta?\nHaldrek: So dove sta lei. Il resto lo vedo quando ci arrivo.\nHaldrek: Lei mi ha insegnato a obbedire. Lo sto ancora facendo." },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'ardreth', testo: "Il Reggente Caldrecht: Capitana, un ordine è un ordine.\nArdreth: Ricevuto. Ma il suo ordine è di fermarsi. Questo non posso eseguirlo." },
        { quando: 'scontro', chi: 'Guardia del consiglio', testo: "Guardia del consiglio: Chi comanda, adesso? Qualcuno mi dica chi comanda!" },
        { quando: 'cade', chi: 'Il Reggente Caldrecht', testo: "Il Reggente Caldrecht: Basta. Aprite le porte. È sua." },
      ],
    },
    portone_nona: {
      nome: 'Davanti al portone', luce: 'tramonto', premio: 180, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['t..::..t', '.h.::.h.', '...::...', '...::...', '..C::...', '...::...', '.t.::.t.', '...::...', '##_::_##', '#______#', '#_F__F_#', '###__###'],
      nemici: [
        { classe: 'predone', nome: 'Tarrob', sprite: '@tarrob', liv: 23, x: 3, y: 1, ia: 'guardia', capo: true, se: '!thessik_andata', conta: 'contadini_feriti', pegno: 'nastro', mossa: 'carica' }, { classe: 'predone', nome: 'Capocava Thessik', sprite: '@thessik', liv: 24, x: 3, y: 1, ia: 'guardia', capo: true, se: 'thessik_andata', pegno: 'fazzoletto', mossa: 'seguace' }, { classe: 'predone', nome: 'Minatore', liv: 22, x: 0, y: 1 }, { classe: 'predone', nome: 'Minatore', liv: 22, x: 2, y: 2 },
        { classe: 'lanciere', nome: 'Vicina', sprite: '@vicina', liv: 22, x: 1, y: 5, conta: 'contadini_feriti' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 6, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 0, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 2, y: 4 },
        { classe: 'predone', nome: 'Vicino', sprite: '@vicino', liv: 22, x: 1, y: 7, turno: 2, conta: 'contadini_feriti' }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 6, y: 6, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 2, y: 0, turno: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 4, y: 1, turno: 3 },
        { classe: 'arciere', nome: 'Minatore', liv: 22, x: 6, y: 2, turno: 4 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 23, x: 7, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Il portone deve tenere fino a sera. Dopo, dici tu, non servirà più.\nMaerin: Dopo non servirà più niente di tutto questo.\nHaldrek (dolore): No. Più niente." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Guarda là. Quel lupo si è messo davanti alla donna con la falce. Per ripararla.\nMaerin: L'ho visto. Sta' attento al fianco." },
        { quando: 'turno', turno: 5, qui: 'haldrek', testo: "Haldrek: Non gridano nemmeno. Hai notato? Fanno piano, come in casa d'altri." },
        { quando: 'scontro', chi: 'Tarrob', testo: "Tarrob: Mi sono raddrizzato il forcone! Ci ho messo tutta la settimana!" },
        { quando: 'scontro', chi: 'Capocava Thessik', con: 'maerin', testo: "Capocava Thessik: Le ho detto che era in prestito! Le ho detto una bugia, per te!\nMaerin: Domani potrà dormire con la finestra aperta.\nCapocava Thessik: Non ci dorme, con la finestra aperta! Voleva suonare!" },
        { quando: 'scontro', chi: 'Vicina', testo: "Vicina: Rivoglio la nebbia! Mi senti? Rivoglio la nebbia!" },
        { quando: 'scontro', chi: 'Spina', con: 'ardreth', testo: "Spina: Hai ancora il pupazzo, donna di ferro?\nArdreth: Non parlare di lui. Non pronunciarlo.\nSpina: Neanche noi dormiamo, sai?" },
        { quando: 'vittoria', testo: "Haldrek: Se ne vanno. È quasi sera, Maerin.\nHaldrek: Ho le braccia che non salgono più." },
        { quando: 'turno', turno: 3, qui: 'ghesk', testo: "Ghesk: Trent'anni a guardare porte, e l'ultima la guardo dalla parte giusta.\nGhesk: Sergente, eh. Non ditelo in giro, che mi commuovo." },
      ],
    },
    scale_nona: {
      nome: 'Novantanove gradini', luce: 'interno', premio: 0, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['########', '#__FF__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'spettro', nome: 'Skarth', sprite: '@skarth', arma: 'fulmine', liv: 24, x: 1, y: 3, ia: 'guardia', se: 'skarth_andato', mossa: 'spine' }, { classe: 'spettro', nome: 'Sorrhun', arma: 'fulmine', liv: 24, x: 2, y: 1, ia: 'guardia', se: '!skarth_andato', mossa: 'coro' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 1, y: 4, ia: 'guardia' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 6, y: 3, ia: 'guardia' },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 4, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 3, y: 6 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 1, y: 6 }, { classe: 'sciame', nome: 'Luce persa', sprite: '@luce', liv: 20, x: 5, y: 5 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 2, y: 10, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 22, x: 1, y: 2, turno: 3 }, 
      ],
      dialoghi: [
        { quando: 'inizio', se: 'haldrek_via', testo: "Maerin: Haldrek? Haldrek, sei tu?\nGhesk: Non è lui, signora. Sono i Rovi che restano. Passano dalle fogne.\nMaerin: Allora passiamo. Mi aspetta di sopra." },
        { quando: 'turno', turno: 2, testo: "Maerin: Copritemi a sinistra. No. A sinistra non c'è nessuno. Lo so. Lo so." },
        { quando: 'scontro', chi: 'Skarth', con: 'maerin', testo: "Skarth: Siamo l'ultima cosa che dice di no?\nMaerin: Quasi." },
        { quando: 'scontro', chi: 'Sorrhun', con: 'maerin', testo: "Sorrhun: Siamo l'ultima cosa che dice di no?\nMaerin: Quasi." },
        { quando: 'scontro', chi: 'Luce persa', testo: "Luce persa: Mi sono persa. Dov'è su?" },
        { quando: 'scontro', chi: 'Spina', con: 'ardreth', testo: "Ardreth: Questo è per Ollin. Anche questo. Anche questo!" },
        { quando: 'cade', chi: 'Skarth', testo: "Skarth: Eravamo tuoi amici per nove giorni. È stato bello. Kss." },
        { quando: 'cade', chi: 'Sorrhun', testo: "Sorrhun: Adesso siamo pochi. Domani non si potrà più nemmeno dire «siamo»." },
        { quando: 'cade', chi: 'Luce persa', testo: "Luce persa: Ah. Era su." },
      ],
    },
    corda_nona: {
      nome: 'Haldrek', luce: 'tramonto', premio: 0, corda: true, partenze: [[3, 12], [4, 12], [3, 11], [4, 11], [2, 11]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '#_#__#_#', '#______#', '#______#', '###__###'],
      nemici: [
        { classe: 'corazziere', nome: 'Haldrek', sprite: '@haldrek_solo', liv: 30, x: 3, y: 2, ia: 'fermo', capo: true },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Non alzo lo scudo. L'ho scelto largo per te, ti ricordi?" },
      ],
    },
    guardie_strada: {
      nome: 'Fin dove non ha detto', luce: 'bruma', premio: 130, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['tt.::.tt', 't..::..h', 'h...::.t', '.t..::..', 'M..::.hM', 'MM.::..t', 'Mt..::..', 'h...::.h', '.t.::.t.', 'M..F:..M', 'Mh.::.hM', 'MMM..MMM'],
      nemici: [
        { classe: 'lanciere', nome: 'Capitano Strannoc', liv: 16, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'borchia', mossa: 'muro' }, { classe: 'corazziere', nome: 'Guardia', liv: 14, x: 3, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 14, x: 1, y: 4 }, { classe: 'spadaccino', nome: 'Guardia', liv: 14, x: 6, y: 3 },
        { classe: 'arciere', nome: 'Guardia', liv: 14, x: 0, y: 2, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia', liv: 14, x: 1, y: 0, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia', liv: 14, x: 5, y: 5 }, { classe: 'lanciere', nome: 'Guardia', liv: 14, x: 7, y: 8, turno: 2 },
        { classe: 'spadaccino', nome: 'Guardia', liv: 14, x: 1, y: 7, turno: 3 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Capitano Strannoc: Fermi lì! Ho l'ordine di accompagnarvi.\nMaerin: Dove?\nCapitano Strannoc: L'ordine non lo dice. Dice solo di accompagnarvi forte." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Haldrek: Combattono da stanchi. Hanno corso tutta la notte per raggiungerci." },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'maerin', testo: "Capitano Strannoc: Metà! Mio nonno ci è morto, per questa valle! Per tutta intera!\nMaerin: E il mio ci è vissuto. Forse. Non lo so." },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'haldrek', testo: "Capitano Strannoc: Haldrek. Ti insegnavo io a tenere lo scudo.\nHaldrek: Più alto, dicevate. L'ho sempre tenuto più largo.\nHaldrek: Sul piede dietro, però, avevate ragione." },
        { quando: 'scontro', chi: 'Guardia', testo: "Guardia: Ma che cosa c'è scritto, su quel foglio? Davvero, a noi non l'hanno detto!" },
        { quando: 'cade', chi: 'Capitano Strannoc', testo: "Capitano Strannoc: Basta! Basta. L'elmo. Chi ha visto il mio elmo?" },
        { quando: 'turno', turno: 2, qui: 'tibbolt', testo: "Tibbolt: Strannoc. Mi ha dato lui tre giorni di consegna per un bottone.\nTibbolt: Il bottone ce l'ho ancora. Glielo faccio vedere da vicino." },
      ],
    },
    lume_riva: {
      nome: 'Quelli sbagliati', luce: 'notte', premio: 130, partenze: [[3, 10], [4, 10], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'resisti', turni: 5 },
      righe: ['tt.::.tt', 't..::..t', '..F::F..', '.t.::.t.', '...::...', '~~~==~~~', '~~~==~~~', '...::...', '.h.::.t.', 't..::..h', '...::...', 't..::..t'],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 1, y: 3 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 0, y: 1, pegno: 'canto' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 19, x: 2, y: 2 },
        { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 20, x: 3, y: 0, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 1, y: 0 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 19, x: 7, y: 2, turno: 2 }, { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 19, x: 5, y: 2, turno: 3 },
        { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 19, x: 6, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin: Nessuno insegua nessuno. Teniamo il lume acceso, e basta.\nMaerin: Se lo spengono lo riaccendo. Ho sette fiammiferi.\nHaldrek: Sette. Li conto io, che poi tu dici otto." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Haldrek: Dietro ci sono delle luci piccole. Non fanno niente, guardano chi vince.\nMaerin: No. Guardano come." },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: "Spina vecchia: Hai portato un foglio. L'ultima volta era una pentola." },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'skarth', testo: "Spina vecchia: Stai dalla parte del lume, adesso?\nSkarth: Fa meno freddo. Provate." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Metà? Metà di che cosa? Era tutta nostra!" },
        { quando: 'vittoria', testo: "Haldrek: Se ne vanno. Il lume è ancora acceso. Ha solo fumato un po'." },
      ],
    },
    mulino_riga: {
      nome: 'Mezza macina', luce: 'tramonto', premio: 140, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '...::...', '~~~==~~~', '~~~==~~~', '.b..::.b', '...::...', '..c::c..', 't..::..t', '.b.::.b.', '...::...', '~~~==~~~', '~~~==~~~', '..t::t..', '...::...'],
      nemici: [
        { classe: 'fuochista', nome: 'Ispettore Pellwick', sprite: '@pellwick', liv: 16, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'penna', mossa: 'multa' }, { classe: 'fuochista', nome: 'Incendiario', liv: 14, x: 0, y: 6 }, { classe: 'fuochista', nome: 'Incendiario', liv: 14, x: 1, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 14, x: 5, y: 0, ia: 'guardia' },
        { classe: 'predone', nome: 'Incendiario', liv: 14, x: 4, y: 3 }, { classe: 'predone', nome: 'Incendiario', liv: 14, x: 3, y: 6 }, { classe: 'arciere', nome: 'Guardia', liv: 14, x: 5, y: 5, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia', liv: 14, x: 0, y: 9, turno: 2 },
        { classe: 'predone', nome: 'Incendiario', liv: 14, x: 7, y: 1, turno: 3 }, 
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Ispettore Pellwick: Il mulino sta sulla vostra riga.\nIspettore Pellwick: Senza mulino, niente riga. È aritmetica!\nMaerin: C'è gente, lì dentro!\nIspettore Pellwick: Ho fatto bussare. Due volte. È il regolamento. Articolo sei." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek (ira): Prima quelli con le torce! Il resto può aspettare." },
        { quando: 'scontro', chi: 'Ispettore Pellwick', con: 'maerin', testo: "Ispettore Pellwick: Ho qui un modulo per gli incendi. Vuole firmarlo lei?" },
        { quando: 'scontro', chi: 'Ispettore Pellwick', con: 'kessrin', testo: "Kessrin: La vostra miscela è bagnata, ispettore.\nKessrin: Un lavoro fatto male offende anche chi brucia." },
        { quando: 'scontro', chi: 'Incendiario', testo: "Incendiario: Mi pagano a torcia! A torcia!" },
        { quando: 'cade', chi: 'Ispettore Pellwick', testo: "Ispettore Pellwick: Annoti. «Incendio sospeso, causa opposizione.»" },
        { quando: 'turno', turno: 3, qui: 'kessrin', testo: "Kessrin: Sono incendiari pagati a giornata. Guardate come tengono la torcia: troppo in alto.\nKessrin: Un mulino pieno di farina non brucia: salta in aria. Lo sanno anche loro.\nKessrin: Sbrighiamoci." },
        { quando: 'turno', turno: 4, qui: 'drusk', testo: "Drusk: Fuoco a un mulino. Io l'ho dato a un granaio, e so che faccia si fa dopo.\nDrusk: A questi gliela risparmio." },
      ],
    },
    galleria_bassa: {
      nome: 'La miccia', luce: 'interno', premio: 150, entro: 9, scaduto: 'La miccia è arrivata in fondo, e la galleria è crollata.', partenze: [[3, 12], [4, 12], [2, 11], [5, 11], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['####_###', '#__F___#', '#_##_#_#', '#__#___#', '##___#_#', '#_~~___#', '#_~~_#_#', '#____#_#', '#_#____#', '#_#_##_#', '#______#', '##____##', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Guardia della miniera', liv: 18, x: 1, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia della miniera', liv: 18, x: 3, y: 4, ia: 'guardia' }, { classe: 'predone', nome: 'Guardia della miniera', liv: 18, x: 5, y: 5, pegno: 'fazzoletto' }, { classe: 'predone', nome: 'Guardia della miniera', liv: 18, x: 6, y: 3 },
        { classe: 'fuochista', nome: 'Artificiere', liv: 19, x: 4, y: 3, ia: 'guardia' }, { classe: 'lanciere', nome: 'Guardia della miniera', liv: 18, x: 4, y: 7 }, { classe: 'spadaccino', nome: 'Guardia della miniera', liv: 18, x: 1, y: 6, turno: 3 }, { classe: 'arciere', nome: 'Guardia della miniera', liv: 18, x: 1, y: 1, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Maerin: La polvere è in fondo. Restano nove palmi di miccia, credo. Forse meno.\nHaldrek: Come lo sai?\nMaerin: Thessik l'ha guardata e ha contato con le dita.\nMaerin: Ne ha usate nove. Poi ha sputato." },
        { quando: 'turno', turno: 4, qui: 'haldrek', testo: "Haldrek: La sento sfrigolare, è già dietro l'angolo! Risparmiate il fiato e allungate il passo!" },
        { quando: 'turno', turno: 7, testo: "Maerin (ira): Correte! Chi è davanti vada, non mi aspetti!" },
        { quando: 'scontro', chi: 'Artificiere', testo: "Artificiere: L'ho già accesa! Non è che si può disaccendere!" },
        { quando: 'scontro', chi: 'Guardia della miniera', testo: "Guardia della miniera: Se la chiudono, resto senza lavoro anch'io! Ma prima, almeno, mi pagano!" },
        { quando: 'cade', chi: 'Artificiere', testo: "Artificiere: Il secchio. Usate il secchio. Io non ve l'ho detto." },
        { quando: 'turno', turno: 2, qui: 'kessrin', testo: "Kessrin: È polvere nera, con la miccia lenta. Chi l'ha stesa sapeva il mestiere: brucia un palmo alla volta.\nKessrin: In teoria abbiamo tempo. In pratica, correte!" },
      ],
    },
    casa_nyssel: {
      nome: 'Il foglio di carta', luce: 'notte', premio: 160, partenze: [[3, 7], [4, 7], [2, 8], [5, 8], [3, 9]], obiettivo: { tipo: 'resisti', turni: 6 }, tieni: [{ x: 1, y: 10, nome: 'Porta' }, { x: 6, y: 10, nome: 'Capra' }],
      righe: ['##.::.##', 't..::..t', '.c.::.c.', '...::...', 'c..::..c', '..t::t..', '...FF...', '.c.::.c.', '...CC...', 'c..::..c', '...::...', '.c.::.c.'],
      nemici: [
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 16, x: 1, y: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 16, x: 2, y: 1 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 16, x: 0, y: 1 }, { classe: 'fuochista', nome: 'Incendiario', liv: 16, x: 5, y: 0, pegno: 'tizzone' },
        { classe: 'fuochista', nome: 'Incendiario', liv: 16, x: 3, y: 0 }, { classe: 'predone', nome: 'Incendiario', liv: 16, x: 6, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 16, x: 5, y: 3 }, { classe: 'corazziere', nome: 'Guardia', liv: 16, x: 3, y: 3, turno: 2 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 16, x: 7, y: 3, turno: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 17, x: 7, y: 1, turno: 4 }, 
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Rovi e guardie. Tra loro non si guardano nemmeno.\nMaerin: Hanno litigato per trecento anni.\nMaerin: Per una notte si sono messi d'accordo su di me.\nMaerin: Tenete la porta di Nyssel. E la capra: se le succede qualcosa, a Nyssel lo dite voi.\nHaldrek (sorriso): Hmpf. Complimenti. Non ci era riuscito nessuno." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Maerin: Il foglio ce l'ha la capra!\nHaldrek: Come, ce l'ha la capra? In bocca?" },
        { quando: 'scontro', chi: 'Spina vecchia', testo: "Spina vecchia: Metà è una parola vostra. Noi non ce l'abbiamo!" },
        { quando: 'scontro', chi: 'Incendiario', testo: "Incendiario: Stavolta mi pagano a casa! A casa intera!" },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Questo l'abbiamo già bruciato una volta. Che cosa ci fa ancora in piedi?" },
        { quando: 'cade', chi: 'Guardia', testo: "Guardia: Ehi, tu con le spine, aiutami! Ah, già. Scusa." },
        { quando: 'vittoria', testo: "Haldrek: È giorno. Se ne vanno, ognuno per la sua strada. Come prima." },
      ],
    },
    tavolo_acqua: {
      nome: 'Un tavolo in mezzo al fiume', luce: 'notte', premio: 170, imboscata: true, partenze: [[3, 6], [4, 6], [2, 6], [5, 6], [3, 7]], obiettivo: { tipo: 'resisti', turni: 6 }, tieni: [{ x: 1, y: 6, nome: 'Tavolo' }, { x: 6, y: 6, nome: 'Calamaio' }],
      righe: ['tt.::.tt', '...::...', '..h::...', 't..::..t', '~~~==~~~', '~______~', '~______~', '~______~', '~~~==~~~', 't..::..t', '...::...', '.h.::...', '...::..t', 'tt.::.tt'],
      nemici: [
        { classe: 'lupo', nome: 'Lupo di spine', liv: 18, x: 0, y: 0 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 18, x: 2, y: 1 }, { classe: 'spettro', nome: 'Hessur', arma: 'fulmine', liv: 20, x: 4, y: 2, ia: 'guardia', mossa: 'coro' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 18, x: 5, y: 0, pegno: 'rovo' },
        { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 18, x: 0, y: 2 }, { classe: 'corazziere', nome: 'Guardia', liv: 18, x: 3, y: 13 }, { classe: 'lanciere', nome: 'Guardia', liv: 18, x: 5, y: 12 }, { classe: 'arciere', nome: 'Guardia', liv: 18, x: 1, y: 12 },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 18, x: 7, y: 3, turno: 3 }, { classe: 'spadaccino', nome: 'Guardia', liv: 18, x: 4, y: 13, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 18, x: 3, y: 3, turno: 4 }, 
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: I Rovi arrivano da nord, le guardie da sud. E noi in mezzo, su un tavolo.\nMaerin: È qui che dovremo sederci per la firma.\nMaerin: Se rovesciano il tavolo o il calamaio, non si firma niente!\nHaldrek: E io che volevo arrivarci lavato." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Ci sono due ponti, e sono stretti. Uno lo tengo io. L'altro chi lo tiene?" },
        { quando: 'scontro', chi: 'Hessur', con: 'maerin', testo: "Hessur: Ti sei messa sulla riga. Sulla riga si prendono i colpi di tutti.\nMaerin: L'ho notato. Ho già un livido per parte." },
        { quando: 'scontro', chi: 'Hessur', con: 'skarth', testo: "Hessur: Fratelli. Quanti eravate?\nSkarth: Tanti. Te lo ricordi anche tu.\nHessur: Sì. Per questo." },
        { quando: 'scontro', chi: 'Hessur', con: 'ardreth', testo: "Ardreth: Una sera sola, Maerin. Una sera ancora posso farlo. Domani non so." },
        { quando: 'scontro', chi: 'Guardia', testo: "Guardia: Ma noi con chi stiamo? Con quelli con le spine? No? E allora perché attaccano anche loro?" },
        { quando: 'cade', chi: 'Hessur', testo: "Hessur: La guerra non finisce. Hai solo deciso dove metterla." },
        { quando: 'vittoria', testo: "Haldrek: Il tavolo tiene.\nHaldrek: Domani, però, lo asciughiamo. E ci metto una zeppa sotto." },
      ],
    },
    carro_nona: {
      nome: 'Il primo articolo', luce: 'giorno', premio: 160, partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'capo' },
      righe: ['MMt..:.t', 'Mt...:..', 't..h.:.t', '....::..', '..t.:..t', '~~~==~~~', '~~~==~~~', 't...:..t', '..t.:...', '....:.h.', 't...::..', 'tt...:.t'],
      nemici: [
        { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', arma: 'fulmine', liv: 21, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'quaderno', mossa: 'multa' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 19, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 19, x: 4, y: 2, ia: 'guardia' }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 19, x: 3, y: 5 },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 19, x: 1, y: 3 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 19, x: 6, y: 4 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 19, x: 7, y: 0, ia: 'guardia' }, { classe: 'ombra', nome: 'Servitore', liv: 19, x: 7, y: 8, turno: 2 },
        { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 19, x: 7, y: 3, turno: 3 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 19, x: 4, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Cancelliere Maelvorn: La nona è proprietà del consiglio! Fino all'ultimo bullone!\nMaerin: Ve la compro.\nCancelliere Maelvorn: Con che cosa?\nMaerin: Con mezza valle. L'ha già pagata qualcun altro." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Il Reggente sta sul carro. Legato.\nHaldrek: Ci ha fatto un cenno con il libro. Educato." },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'maerin', testo: "Cancelliere Maelvorn: Metà delle tasse! Ha pensato a questo? Metà delle tasse!" },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'grubbok', testo: "Grubbok: Uff. Cancelliere, da collega a collega: chi non sa perdere metà, perde tutto." },
        { quando: 'scontro', chi: 'Servitore', testo: "Servitore: Mi hanno detto: un viaggetto in campagna." },
        { quando: 'cade', chi: 'Cancelliere Maelvorn', testo: "Cancelliere Maelvorn: Verbalizzate che ero contrario." },
      ],
    },
    buca_grande: {
      nome: 'Sei passi', luce: 'bruma', premio: 190, partenze: [[3, 7], [4, 7], [3, 6], [4, 6], [2, 7]], obiettivo: { tipo: 'resisti', turni: 7 },
      righe: ['t..::..t', '...::...', '..h::h..', '...::...', 't..::..t', '..x::x..', '.k____k.', '..____..', '.k____k.', '..x::x..', 't..::..t', '...::...', '.h.::...', 't..::..t'],
      nemici: [
        { classe: 'spettro', nome: 'Hessur', arma: 'fulmine', liv: 20, x: 0, y: 0, ia: 'guardia', mossa: 'coro' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 18, x: 2, y: 1 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 18, x: 4, y: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 18, x: 5, y: 0, pegno: 'specchietto' },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 18, x: 0, y: 2 }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 18, x: 3, y: 13 }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 18, x: 5, y: 12 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 18, x: 1, y: 12 },
        { classe: 'arciere', nome: 'Rovo', liv: 18, x: 7, y: 3, turno: 3 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 18, x: 4, y: 13, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 18, x: 3, y: 3, turno: 3 }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 18, x: 3, y: 13, turno: 4 },
        { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 18, x: 6, y: 2, turno: 5 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Qui dietro scavano in trenta, e nessuno di loro ha un'arma.\nMaerin: Quanto gli manca?\nHaldrek: Sette palmi, dice Bodrik. Poi ha detto una parola che non ripeto.\nMaerin: Sette palmi. Va bene. Ho ancora le braccia." },
        { quando: 'turno', turno: 3, testo: "Hessur: La seppellite? Tutta quella voce? Dovevate darla a noi!\nMaerin: Per farci che cosa?\nHessur: Per suonarvela." },
        { quando: 'turno', turno: 5, qui: 'haldrek', testo: "Haldrek: Sento le vanghe. Non hanno rallentato. Tenete duro!" },
        { quando: 'scontro', chi: 'Hessur', con: 'maerin', testo: "Hessur: Dopo di me ne verrà un altro. E dopo di te?\nMaerin: Anche dopo di me ne verrà un altro. Spero che sappia leggere." },
        { quando: 'scontro', chi: 'Hessur', con: 'skarth', testo: "Skarth: Siediti, Hessur. C'è posto. È un tavolo brutto, ma c'è posto.\nHessur: Noi non ci sediamo. Ci siamo dimenticati come si fa." },
        { quando: 'scontro', chi: 'Guardia del consiglio', testo: "Guardia del consiglio: Quella campana ci ha protetti!\nHaldrek: Non ha mai suonato.\nGuardia del consiglio: Appunto! Funzionava!" },
        { quando: 'cade', chi: 'Hessur', testo: "Hessur: Va bene. Allora ci fermiamo qui.\nHessur: Dove mettete il primo sasso?" },
        { quando: 'vittoria', testo: "Haldrek: Sei passi e un palmo! Il palmo l'ha voluto Bodrik, per sicurezza." },
        { quando: 'turno', turno: 2, qui: 'thessik', testo: "Thessik: Sei passi di buca. Bodrik scava bene, per uno che taglia alberi.\nThessik: Io l'avrei fatta più stretta. Una buca stretta si tiene meglio." },
        { quando: 'turno', turno: 4, qui: 'ardreth', testo: "Ardreth: La guardia del consiglio da una parte, i Rovi dall'altra. È la prima volta che tengo una linea con due fronti.\nArdreth: Ricevuto. Si impara." },
      ],
    },
    sassi_bianchi: {
      nome: 'L’ultima notte senza permesso', luce: 'notte', premio: 180, scortati: { id: 'portatori', testo: 'Fai passare chi porta i sassi', conto: 'Portatori' }, partenze: [[3, 8], [4, 8], [3, 9], [2, 9], [4, 9]], obiettivo: { tipo: 'scorta', x: 3, y: 0 },
      righe: ['MMM::MMM', 'MMF::FMM', 'MM.::.MM', 'M..:..hM', 'Mh.::..M', 'MM..:.MM', 'M..::..M', 'M.h:..tM', 'MM.::.MM', 'M..:...M', 'Mt.::..M', 'M..::.tM', 'MM.::.MM'],
      scorta: [{ nome: 'Tarrob', sprite: '@tarrob', liv: 27, x: 3, y: 12 }, { nome: 'Hanneth', sprite: '@hanneth', liv: 27, x: 4, y: 12 }, { nome: 'Bodrik', sprite: '@bodrik', liv: 27, x: 2, y: 12 }],
      nemici: [
        { classe: 'predone', nome: 'Uomo con la torcia', liv: 21, x: 1, y: 3 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 21, x: 3, y: 4 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 21, x: 5, y: 5 }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 21, x: 6, y: 3 },
        { classe: 'arciere', nome: 'Uomo con la torcia', liv: 21, x: 3, y: 0, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 21, x: 4, y: 3 }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 23, x: 5, y: 1, ia: 'guardia' }, { classe: 'predone', nome: 'Capo dei torcioni', sprite: '@dorrek', liv: 23, x: 2, y: 2, ia: 'guardia', pegno: 'laccio' },
        { classe: 'lupo', nome: 'Lupo di spine', liv: 21, x: 1, y: 7, turno: 2 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 21, x: 6, y: 6, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 21, x: 6, y: 9, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Portano sassi, non spade. Fateli passare in mezzo.\nBodrik: Io ne porto due! Uno per me e uno per quel dannato bosco!\nBodrik: Ho la schiena rotta, ma li porto lo stesso. Fatemi largo!" },
        { quando: 'turno', turno: 2, testo: "Tarrob: Se ne posate uno storto, domani mi tocca rifarlo. Piano, là davanti!" },
        { quando: 'scontro', chi: 'Capo dei torcioni', testo: "Capo dei torcioni: Senza la guerra io che cosa faccio, la mattina?\nHaldrek: Colazione.\nHaldrek: Io ho ricominciato dal pane. Il resto viene dopo." },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: "Spina vecchia: Di qua o di là, noi non sappiamo più stare.\nMaerin: Nemmeno io. Impariamo. Io sono lenta, vi avviso." },
        { quando: 'scontro', chi: 'Uomo con la torcia', testo: "Uomo con la torcia: Mio fratello è morto per l'altra metà!" },
        { quando: 'cade', chi: 'Spina vecchia', testo: "Spina vecchia: Freddo, il sasso. Però è liscio." },
        { quando: 'salvo', testo: "Haldrek: Un altro sasso a posto. Avanti il prossimo. Piano, che pesa." },
      ],
    },
    piazza_alba: {
      nome: 'Le torce del mattino', luce: 'tramonto', premio: 130, partenze: [[3, 11], [4, 11], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'resisti', turni: 6 }, tieni: [{ x: 1, y: 11, nome: 'Fontana' }, { x: 6, y: 11, nome: 'Banco' }],
      righe: ['cc####cc', 'c.._:..c', '...::...', 'x..::..x', '..t::t..', 'c.:::..c', '..:FF:..', '..::::..', '.x.::...', 'c..::..c', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'lanciere', nome: 'Guardia', liv: 14, x: 1, y: 3 }, { classe: 'lanciere', nome: 'Guardia', liv: 14, x: 2, y: 1 }, { classe: 'corazziere', nome: 'Guardia', liv: 14, x: 4, y: 2, pegno: 'fazzoletto' }, { classe: 'arciere', nome: 'Guardia', liv: 14, x: 6, y: 3, ia: 'guardia' },
        { classe: 'arciere', nome: 'Guardia', liv: 14, x: 0, y: 2, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia', liv: 14, x: 3, y: 4 }, { classe: 'fuochista', nome: 'Guardia', liv: 14, x: 5, y: 5 }, { classe: 'alfiere', nome: 'Guardia', liv: 14, x: 6, y: 1, turno: 2 },
        { classe: 'lanciere', nome: 'Tenente Brask', liv: 16, x: 7, y: 2, turno: 3, mossa: 'muro' }, { classe: 'spadaccino', nome: 'Guardia', liv: 14, x: 5, y: 3, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Non inseguite nessuno, sono ragazzi.\nHaldrek: Teniamo la fontana e il banco dei fogli, e lasciamo che si stanchino loro.\nMaerin: E se non si stancano?\nHaldrek: Alle loro spalle ci sono le finestre.\nHaldrek: E alle finestre c'è Nonna Yrsel con le pentole." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Guardia: Mi hanno tirato una pentola! Piena!\nHaldrek (stupore): Di che cosa?\nGuardia: Di fagioli! Bollenti!" },
        { quando: 'rinforzi', turno: 3, testo: "Tenente Brask: In riga! Sono contadini! In riga, ho detto!" },
        { quando: 'scontro', chi: 'Tenente Brask', con: 'maerin', testo: "Tenente Brask: Ho qui un ordine con il tuo nome!\nMaerin: Io ne ho uno con quello di mia madre.\nMaerin: Il mio è più vecchio. E ha una firma che conosco." },
        { quando: 'scontro', chi: 'Guardia', testo: "Guardia: State indietro! Se siete malati non toccatemi!" },
        { quando: 'cade', chi: 'Tenente Brask', testo: "Tenente Brask: In riga… No. Lasciate stare. Sedetevi." },
        { quando: 'vittoria', testo: "Haldrek: Guarda. Uno ha posato la lancia.\nHaldrek: Aspetta... Ecco, la posano anche gli altri." },
        { quando: 'turno', turno: 2, qui: 'wenlow', testo: "Wenlow: Torce in piazza, all'alba! Metà di questi li ho fatti nascere io, e guarda come sono venuti su grandi e stupidi.\nWenlow: Tu, laggiù! Tua madre lo sa che sei qui?" },
        { quando: 'turno', turno: 4, qui: 'grubbok', testo: "Grubbok: Occupazione di suolo pubblico con torce. Sono sei rintocchi a torcia.\nGrubbok: Da regolamento. Lo dico a voce alta: magari se ne vanno." },
      ],
    },
    copie_strada: {
      nome: 'Sette copie', luce: 'giorno', premio: 130, partenze: [[3, 12], [4, 12], [2, 12], [5, 12], [3, 11]], obiettivo: { tipo: 'raggiungi', x: 4, y: 0 },
      righe: ['MMMM:MMM', 'MM.::hMM', 'Mh.:F.MM', 'M..::..M', 'MMh:MM.M', 'MM.:hM.M', 'M..::..M', 'Mt.M:.hM', 'M..M:..M', 'Mh.::t.M', 'MM.::.MM', 'MM.::..M', 'MM::::MM'],
      nemici: [
        { classe: 'lanciere', nome: 'Doganiere', liv: 15, x: 1, y: 3 }, { classe: 'lanciere', nome: 'Doganiere', liv: 15, x: 3, y: 4 }, { classe: 'arciere', nome: 'Doganiere', liv: 15, x: 4, y: 2, ia: 'guardia', pegno: 'suole' }, { classe: 'corazziere', nome: 'Capoposto', liv: 16, x: 2, y: 2, ia: 'guardia' },
        { classe: 'fuochista', nome: 'Doganiere', liv: 15, x: 5, y: 6, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Doganiere', liv: 15, x: 3, y: 6 }, { classe: 'alfiere', nome: 'Messo a cavallo', liv: 15, x: 3, y: 1, ia: 'guardia' }, { classe: 'ombra', nome: 'Servitore', liv: 15, x: 6, y: 5, turno: 2 },
        { classe: 'lanciere', nome: 'Doganiere', liv: 15, x: 6, y: 3, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Capoposto: Oggi su questa strada non passa carta!\nMaerin: Carta di che tipo?\nCapoposto: Scritta!" },
        { quando: 'turno', turno: 3, testo: "Maerin: Se fermano uno di noi, gli altri vanno avanti! Basta che passi una copia. Correte!" },
        { quando: 'scontro', chi: 'Capoposto', con: 'maerin', testo: "Capoposto: Dammi quel foglio! Non lo voglio nemmeno leggere!\nMaerin: Appunto. È per quello che te lo do.\nMaerin: Tienilo in tasca, e guardalo stanotte, quando sei solo." },
        { quando: 'scontro', chi: 'Doganiere', testo: "Doganiere: Ci hanno detto: contrabbando di parole. E io che cercavo dei sacchi!" },
        { quando: 'scontro', chi: 'Messo a cavallo', testo: "Messo a cavallo: Devo arrivare alla torre prima di voi!\nMesso a cavallo: No, aspetta. Voi andate dall'altra parte." },
        { quando: 'cade', chi: 'Capoposto', testo: "Capoposto: E va bene. Fammi vedere che cosa c'è scritto." },
        { quando: 'vittoria', testo: "Haldrek: Siamo passati. Da qui è tutta discesa.\nHaldrek: Le mie ginocchia preferivano la salita." },
      ],
    },
    fucine_consiglio: {
      nome: 'Quattrocento lance', luce: 'interno', premio: 150, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['###__###', '#______#', '#__xx__#', '#______#', '#x____x#', '#______#', '##_xx_##', '#______#', '#_x__x_#', '#______#', '#_F__F_#', '###__###'],
      nemici: [
        { classe: 'predone', nome: 'Mastro delle armi', sprite: '@dorrek', arma: 'maglio', liv: 19, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'laccio' }, { classe: 'corazziere', nome: 'Guardia', liv: 17, x: 3, y: 4 }, { classe: 'corazziere', nome: 'Guardia', liv: 17, x: 5, y: 5 }, { classe: 'fuochista', nome: 'Fonditore', liv: 17, x: 2, y: 2, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Guardia', liv: 17, x: 1, y: 5 }, { classe: 'lanciere', nome: 'Guardia', liv: 17, x: 4, y: 3 }, { classe: 'arciere', nome: 'Guardia', liv: 17, x: 4, y: 0, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia', liv: 17, x: 6, y: 3, turno: 2 },
        { classe: 'lanciere', nome: 'Guardia', liv: 17, x: 1, y: 3, turno: 3 }, { classe: 'corazziere', nome: 'Guardia', liv: 17, x: 5, y: 1, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Mastro delle armi: Queste lance hanno un registro! Per ogni lancia c'è un nome!\nMaerin: Quali nomi?\nMastro delle armi: Ancora nessuno. È per questo che sono così belle." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Attenti alle casse. Se si chiudono lì dietro non li muove più nessuno.\nHaldrek: Girate larghi." },
        { quando: 'scontro', chi: 'Mastro delle armi', con: 'kessrin', testo: "Mastro delle armi: Kessrin! Quella tempra me l'hai insegnata tu!\nKessrin (sorriso): E ti è venuta bene. Se vuoi sapere dove cede, ti insegno anche quello." },
        { quando: 'scontro', chi: 'Mastro delle armi', con: 'maerin', testo: "Mastro delle armi: Tu gliele metti in mano, e poi chi gliele toglie?" },
        { quando: 'scontro', chi: 'Guardia', testo: "Guardia: Indietro! Qui si entra solo con il permesso!" },
        { quando: 'cade', chi: 'Mastro delle armi', testo: "Mastro delle armi: Tenetele all'asciutto, almeno." },
      ],
    },
    miniera_sale: {
      nome: 'Da dentro', luce: 'interno', premio: 150, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['##____##', '#______#', '#__##__#', '#x____x#', '###__###', '#______#', '#_x__x_#', '##____##', '#__##__#', '#_x__x_#', '#__FF__#', '##____##'],
      nemici: [
        { classe: 'predone', nome: 'Sovrastante', sprite: '@minatore', liv: 19, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'piccone' }, { classe: 'predone', nome: 'Sorvegliante', liv: 17, x: 3, y: 4 }, { classe: 'predone', nome: 'Sorvegliante', liv: 17, x: 5, y: 5 }, { classe: 'corazziere', nome: 'Guardia della miniera', liv: 17, x: 2, y: 5 },
        { classe: 'corazziere', nome: 'Guardia della miniera', liv: 17, x: 4, y: 3 }, { classe: 'arciere', nome: 'Guardia della miniera', liv: 17, x: 2, y: 3, ia: 'guardia' }, { classe: 'lanciere', nome: 'Sorvegliante', liv: 17, x: 5, y: 3 }, { classe: 'fuochista', nome: 'Sorvegliante', liv: 17, x: 1, y: 8, turno: 2 },
        { classe: 'spadaccino', nome: 'Guardia della miniera', liv: 17, x: 1, y: 6, turno: 3 }, { classe: 'predone', nome: 'Sorvegliante', liv: 17, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Dietro quella porta battono. Sono i minatori. Hanno sentito le pentole.\nMaerin: Che cosa battono?\nHaldrek: Il tempo. Vogliono che ci sbrighiamo, e hanno ragione." },
        { quando: 'turno', turno: 3, testo: "Maerin: Sentite? Adesso battono più forte. Otto colpi, e poi ricominciano. Li contano anche loro." },
        { quando: 'scontro', chi: 'Sovrastante', con: 'maerin', testo: "Sovrastante: Hanno firmato tutti! Per nove giorni!\nMaerin: Quando?\nSovrastante: A maggio." },
        { quando: 'scontro', chi: 'Sorvegliante', testo: "Sorvegliante: Se quelli escono, sanno come mi chiamo!" },
        { quando: 'cade', chi: 'Sovrastante', testo: "Sovrastante: La chiave è sotto il cappello. Quello buono. Non sciupatelo." },
        { quando: 'turno', turno: 2, qui: 'thessik', testo: "Thessik: Questa miniera la conosco al buio. Seconda galleria: il soffitto è basso.\nThessik: I sorveglianti sono alti. Fatevi due conti." },
      ],
    },
    ponte_ardreth: {
      nome: 'La gamba destra', luce: 'giorno', premio: 180, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '.h.::...', 't..::..h', '...::...', '~~~==~~~', '~~~==~~~', '~~~==~~~', '...::...', '.F.::.F.', 't..::..t', '...::...', 'c..::..c'],
      nemici: [
        { classe: 'alfiere', nome: 'Capitana Ardreth', sprite: '@ardreth', liv: 15, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'sperone', mossa: 'carica' }, { classe: 'corazziere', nome: 'Soldato', liv: 12, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Soldato', liv: 12, x: 0, y: 1, ia: 'guardia' }, { classe: 'lanciere', nome: 'Soldato', liv: 12, x: 2, y: 2, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Soldato', liv: 12, x: 4, y: 3, ia: 'guardia' }, { classe: 'alfiere', nome: 'Soldato', liv: 12, x: 3, y: 4 }, { classe: 'arciere', nome: 'Soldato', liv: 12, x: 0, y: 3, ia: 'guardia' }, { classe: 'arciere', nome: 'Soldato', liv: 12, x: 5, y: 0, ia: 'guardia' },
        { classe: 'fuochista', nome: 'Soldato', liv: 12, x: 4, y: 5 }, { classe: 'alfiere', nome: 'Soldato', liv: 12, x: 1, y: 0, turno: 3 }, { classe: 'lanciere', nome: 'Soldato', liv: 12, x: 7, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Capitana Ardreth: Fermi al segnale. Nessuno passa, nessuno muore.\nCapitana Ardreth: In quest'ordine. Ricevuto?\nMaerin: Ardreth, spostati!\nCapitana Ardreth: Mandali a casa, Maerin! Tutti e duemila!\nCapitana Ardreth: Hai tempo fino a stasera!" },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Tiene i ragazzi dietro. Lei sta davanti a tutti. È sempre stata così." },
        { quando: 'turno', turno: 4, testo: "Capitana Ardreth: Tieni su lo scudo, Pellin! Più su! Così. Bravo." },
        { quando: 'scontro', chi: 'Capitana Ardreth', con: 'maerin', testo: "Capitana Ardreth: Te l'avevo detto. La destra.\nMaerin: Non ci riesco!\nCapitana Ardreth: Allora perdi.\nCapitana Ardreth: Rialzati. Te lo ridico. La destra." },
        { quando: 'scontro', chi: 'Capitana Ardreth', con: 'haldrek', testo: "Capitana Ardreth: Tu avresti fatto lo stesso, Haldrek.\nHaldrek (dolore): Sì. Vent'anni fa l'ho fatto.\nHaldrek: Non mi è bastato per dormire la notte. Non basterà nemmeno a te." },
        { quando: 'scontro', chi: 'Capitana Ardreth', con: 'skarth', testo: "Capitana Ardreth: Tu!\nSkarth: Anche oggi, sì. Ci dispiace. Questa volta davvero." },
        { quando: 'scontro', chi: 'Soldato', testo: "Soldato: Signora, restate dietro! Restate dietro!" },
        { quando: 'cade', chi: 'Capitana Ardreth', testo: "Capitana Ardreth: Basta così. Giù gli scudi.\nCapitana Ardreth: Siete stati bravi. Tutti. Pellin, respira." },
        { quando: 'turno', turno: 3, qui: 'tibbolt', testo: "Tibbolt: Quei soldati e la capitana li conosco tutti per nome, e loro conoscono il mio.\nTibbolt: È molto più difficile tirare a uno che ti chiama." },
      ],
    },
    verita_notte: {
      nome: 'Quelli che tornano', luce: 'notte', premio: 170, partenze: [[3, 11], [4, 11], [2, 11], [5, 11], [3, 10]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['.c.::.c.', '...::...', 'c..::..c', '...CC...', '.c.::.c.', '...FF...', '..t::t..', 'c..::..c', '...::...', '.c.::.c.', 't..::..t', '##.::.##'],
      nemici: [
        { classe: 'predone', nome: 'Uomo con la torcia', liv: 17, x: 0, y: 0 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 17, x: 2, y: 1 }, { classe: 'lanciere', nome: 'Donna con la falce', sprite: '@vicina', liv: 17, x: 4, y: 2 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 17, x: 5, y: 0 },
        { classe: 'arciere', nome: 'Uomo con la torcia', liv: 17, x: 3, y: 0, ia: 'guardia' }, { classe: 'predone', nome: 'Bodrik', sprite: '@bodrik', liv: 19, x: 2, y: 3, ia: 'guardia', pegno: 'sasso' }, { classe: 'spadaccino', nome: 'Ragazzo con la lancia', liv: 17, x: 0, y: 3 }, { classe: 'predone', nome: 'Uomo con la torcia', liv: 17, x: 6, y: 3, turno: 2 },
        { classe: 'fuochista', nome: 'Uomo con la torcia', liv: 17, x: 7, y: 1, turno: 3 }, { classe: 'lanciere', nome: 'Donna con la falce', sprite: '@vicina', liv: 17, x: 1, y: 2, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Bodrik: Dacci la gabbia, Maerin! Dacci la gabbia e torna tutto com'era ieri!\nMaerin: Ieri lo sapevo solo io. È l'unica differenza.\nHaldrek: Non fategli male, sono ancora nostri! Colpite di piatto, vi prego." },
        { quando: 'turno', turno: 3, qui: 'haldrek', testo: "Haldrek: Metà di loro sta piangendo, e tira lo stesso. Non so dove colpire." },
        { quando: 'scontro', chi: 'Bodrik', con: 'maerin', testo: "Bodrik: Ho tagliato alberi per trent'anni! C'era qualcuno dentro? Dimmi di no!\nMaerin: …\nBodrik: Dimmi di no!" },
        { quando: 'scontro', chi: 'Ragazzo con la lancia', testo: "Ragazzo con la lancia: Me l'avete data voi, questa!" },
        { quando: 'scontro', chi: 'Uomo con la torcia', testo: "Uomo con la torcia: E mio padre? E mio padre, allora, che cos'era?" },
        { quando: 'cade', chi: 'Bodrik', testo: "Bodrik: Trent'anni. Fammi stare seduto. Trent'anni.\nBodrik: Ho le mani sporche fino al gomito." },
        { quando: 'vittoria', testo: "Haldrek (dolore): È finita. Si sono seduti. Portategli dell'acqua." },
      ],
    },
    silenzio_notte: {
      nome: 'Non gliel’ha chiesto nessuno', luce: 'bruma', premio: 170, partenze: [[3, 9], [4, 9], [2, 10], [5, 10], [3, 10]], obiettivo: { tipo: 'tutti' },
      righe: ['##.::.##', 'c..::..c', '...::...', '.c.::.c.', '..t::t..', '...::...', '...FF...', '.c.::.c.', '...::...', '...::...', 'c..::..c', '.c.::.c.'],
      nemici: [
        { classe: 'sciame', nome: 'Luce', sprite: '@luce', liv: 19, x: 5, y: 4, ia: 'quieto', conta: 'chiesto_niente' }, { classe: 'sciame', nome: 'Luce', sprite: '@luce', liv: 19, x: 3, y: 4, ia: 'quieto', conta: 'chiesto_niente' }, { classe: 'sciame', nome: 'Luce', sprite: '@luce', liv: 19, x: 4, y: 2, ia: 'quieto', conta: 'chiesto_niente' }, { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 2, y: 2 },
        { classe: 'spettro', nome: 'Spina', arma: 'lancia', liv: 22, x: 0, y: 2, pegno: 'canto' }, { classe: 'spettro', nome: 'Spina vecchia', arma: 'fulmine', liv: 23, x: 5, y: 1, ia: 'guardia' }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 1, y: 4 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 6, y: 5 },
        { classe: 'spettro', nome: 'Spina', arma: 'brace', liv: 22, x: 7, y: 3, turno: 2 }, { classe: 'lupo', nome: 'Lupo di spine', liv: 22, x: 0, y: 8, turno: 3 }, { classe: 'spettro', nome: 'Spina', arma: 'lama', liv: 22, x: 2, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Haldrek: Quelle davanti camminano piano. Non hanno niente in mano. Maerin.\nMaerin: La gente ha già cominciato. Non li fermo più." },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Maerin, che cosa facciamo?\nMaerin: Finiamo in fretta.\nHaldrek: Non così. Dimmi un'altra cosa. Una qualunque." },
        { quando: 'scontro', chi: 'Luce', testo: "Luce: È qui quella che dice la verità?" },
        { quando: 'scontro', chi: 'Spina vecchia', con: 'maerin', testo: "Spina vecchia: Ci avevano detto che c'era una che lo raccontava. Siamo venuti a sentire.\nMaerin: Vi siete sbagliati." },
        { quando: 'scontro', chi: 'Spina', testo: "Spina: Non davanti ai piccoli! Non davanti ai piccoli!" },
        { quando: 'cade', chi: 'Luce', testo: "Haldrek: Non era venuta a combattere. Aveva le mani aperte." },
        { quando: 'cade', chi: 'Spina vecchia', testo: "Spina vecchia: Peccato. Ci tenevamo." },
      ],
    },
    porta_torre: {
      nome: 'Il portone', luce: 'giorno', premio: 180, partenze: [[3, 11], [4, 11], [3, 10], [4, 10], [2, 10]], obiettivo: { tipo: 'capo' },
      righe: ['t..::..t', '...::...', '.t.::.t.', '...::...', '..x..x..', '...::...', '..x..x..', '..::::..', '..x..x..', '#______#', '#_F__F_#', '###__###'],
      nemici: [
        { classe: 'lanciere', nome: 'Capitano Strannoc', liv: 18, x: 3, y: 1, ia: 'guardia', capo: true, pegno: 'guanto', mossa: 'muro' }, { classe: 'corazziere', nome: 'Guardia della torre', liv: 16, x: 6, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia della torre', liv: 16, x: 0, y: 1, ia: 'guardia' }, { classe: 'arciere', nome: 'Guardia della torre', liv: 16, x: 2, y: 2, ia: 'guardia' },
        { classe: 'arciere', nome: 'Guardia della torre', liv: 16, x: 4, y: 3, ia: 'guardia' }, { classe: 'fuochista', nome: 'Guardia della torre', liv: 16, x: 6, y: 4, ia: 'guardia' }, { classe: 'lanciere', nome: 'Guardia della torre', liv: 16, x: 0, y: 3 }, { classe: 'lanciere', nome: 'Guardia della torre', liv: 16, x: 3, y: 5 },
        { classe: 'alfiere', nome: 'Guardia della torre', liv: 16, x: 1, y: 7, turno: 2 }, { classe: 'spadaccino', nome: 'Guardia della torre', liv: 16, x: 6, y: 6, turno: 3 }, { classe: 'corazziere', nome: 'Guardia della torre', liv: 16, x: 2, y: 0, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', qui: 'haldrek', testo: "Capitano Strannoc: Quanti sono? Lasciate stare. Non ditemelo.\nHaldrek (ira): Strannoc! Apri, e vai a casa!\nCapitano Strannoc: Non posso! Ho la chiave, ma non ho l'ordine!" },
        { quando: 'inizio', testo: "Capitano Strannoc: Quanti sono? Lasciate stare. Non ditemelo.\nMaerin (ira): Strannoc! Apri, e vai a casa!\nCapitano Strannoc: Non posso! Ho la chiave, ma non ho l'ordine!" },
        { quando: 'inizio', se: 'rivolta_vero', testo: "Haldrek: Hai visto? Le luci stanno indietro.\nHaldrek: Aspettano di essere invitate. Come a cena." },
        { quando: 'inizio', se: 'rivolta_tace', testo: "Haldrek: Dietro spingono. Se cadiamo, ci passano sopra i nostri. Piantate i piedi!" },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'haldrek', testo: "Capitano Strannoc: Hai mangiato alla mia tavola per sei anni, e adesso mi butti giù la porta!\nHaldrek: Si mangiava male, capitano." },
        { quando: 'scontro', chi: 'Capitano Strannoc', con: 'maerin', testo: "Capitano Strannoc: Tua madre l'ho vista salire, quella notte. Senza scialle.\nCapitano Strannoc: Ho pensato: avrà freddo. Non ho pensato altro. Per nove anni." },
        { quando: 'scontro', chi: 'Guardia della torre', testo: "Guardia della torre: Mia sorella è là fuori con voi! La vedo! Ha la mia giacca!" },
        { quando: 'cade', chi: 'Capitano Strannoc', testo: "Capitano Strannoc: La chiave. Prendila tu. Così io non ho aperto." },
      ],
    },
    cortile_rivolta: {
      nome: 'Su per le scale', luce: 'interno', premio: 180, partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 3, y: 1 },
      righe: ['########', '#______#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', '#______#', '#_#__#_#', '#______#', '##____##'],
      nemici: [
        { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 16, x: 1, y: 3, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 16, x: 2, y: 1, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 16, x: 5, y: 5 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 16, x: 6, y: 3 },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 16, x: 4, y: 3 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 16, x: 3, y: 6, ia: 'guardia' }, { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 16, x: 1, y: 6 }, { classe: 'fuochista', nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', arma: 'fulmine', liv: 18, x: 5, y: 2, ia: 'guardia', pegno: 'penna', mossa: 'multa' },
        { classe: 'arciere', nome: 'Guardia del consiglio', liv: 16, x: 3, y: 2, ia: 'guardia' }, { classe: 'ombra', nome: 'Servitore', liv: 16, x: 6, y: 6, turno: 3 }, { classe: 'ombra', nome: 'Servitore', liv: 16, x: 1, y: 8, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Cancelliere Maelvorn: Non si sale senza appuntamento!\nMaerin: Che cosa sta facendo il vecchio, lassù?\nCancelliere Maelvorn: Quello che avremmo dovuto fare trent'anni fa! Tenetela qui!" },
        { quando: 'turno', turno: 2, qui: 'haldrek', testo: "Haldrek: Va' avanti tu, dritta. Agli altri ci penso io, e basta." },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'maerin', testo: "Cancelliere Maelvorn: Domani vi mancheremo! Chi terrà i conti? Chi?" },
        { quando: 'scontro', chi: 'Cancelliere Maelvorn', con: 'thessik', testo: "Thessik: I conti li so fare anch'io.\nThessik: Ottanta uomini, zero stivali. Li ho fatti ogni inverno." },
        { quando: 'scontro', chi: 'Servitore', testo: "Servitore: Io servivo solo la minestra!" },
        { quando: 'cade', chi: 'Cancelliere Maelvorn', testo: "Cancelliere Maelvorn: Il verbale. Qualcuno scriva il verbale." },
      ],
    },
    sala_rivolta: {
      nome: 'La corda e la sedia', luce: 'interno', premio: 0, partenze: [[3, 9], [4, 9], [2, 9], [5, 9], [3, 10]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '#_x__x_#', '#______#', '#______#', '#_F__F_#', '#______#', '###__###'],
      nemici: [
        { classe: 'spadaccino', nome: 'Il Reggente Caldrecht', sprite: '@caldrecht', arma: 'spadone', liv: 25, x: 3, y: 1, ia: 'guardia', capo: true, mossa: 'ordine' }, { classe: 'fuochista', nome: 'Primo Campanaro', sprite: '@campanaro', arma: 'fulmine', liv: 23, x: 6, y: 2, ia: 'guardia', mossa: 'rintocco' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 22, x: 4, y: 2, ia: 'guardia' }, { classe: 'corazziere', nome: 'Guardia del consiglio', liv: 22, x: 2, y: 2, ia: 'guardia' },
        { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 22, x: 1, y: 5 }, { classe: 'lanciere', nome: 'Guardia del consiglio', liv: 22, x: 6, y: 4 }, { classe: 'arciere', nome: 'Guardia del consiglio', liv: 22, x: 4, y: 4, ia: 'guardia' }, { classe: 'spadaccino', nome: 'Guardia del consiglio', liv: 22, x: 1, y: 8, turno: 2 },
        { classe: 'alfiere', nome: 'Guardia del consiglio', liv: 22, x: 1, y: 3, turno: 3 }, { classe: 'fuochista', nome: 'Guardia del consiglio', liv: 22, x: 6, y: 6, turno: 4 },
      ],
      dialoghi: [
        { quando: 'inizio', testo: "Il Reggente Caldrecht: Mi mancano quattro pagine, Maerin. Dammi un momento.\nMaerin: Prima fermi il vecchio. Poi le finisce.\nIl Reggente Caldrecht: Non posso fermarlo. Ci ho provato, credimi.\nIl Reggente Caldrecht: Pesa come una piuma, e non si stacca." },
        { quando: 'turno', turno: 3, testo: "Primo Campanaro: Qualcuno mi dia una spinta, figlioli! Una spinta sola!" },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'maerin', se: 'rivolta_vero', testo: "Il Reggente Caldrecht: Glielo hai detto davvero? E sono venuti lo stesso?\nMaerin: Quasi la metà.\nIl Reggente Caldrecht: Quasi la metà. Dio mio.\nIl Reggente Caldrecht: Io non avrei scommesso su dieci." },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'maerin', se: 'rivolta_tace', testo: "Il Reggente Caldrecht: Quando glielo dirai?\nMaerin: Dopo.\nIl Reggente Caldrecht: Io sono il dopo di qualcun altro.\nIl Reggente Caldrecht: Non farli aspettare trent'anni." },
        { quando: 'scontro', chi: 'Il Reggente Caldrecht', con: 'haldrek', testo: "Il Reggente Caldrecht: Haldrek. Alla fine lo scudo l'hai posato?\nHaldrek: Non ancora. Non da questa parte. Pesa, però." },
        { quando: 'scontro', chi: 'Primo Campanaro', testo: "Primo Campanaro: Eravate in sessanta, e morivate di fame!\nPrimo Campanaro: Vi ho dato un tetto! Vi ho dato un rumore!" },
        { quando: 'cade', chi: 'Primo Campanaro', testo: "Primo Campanaro: Che stanchezza. Tutta insieme." },
        { quando: 'cade', chi: 'Il Reggente Caldrecht', testo: "Il Reggente Caldrecht: Ah, ecco. Va bene.\nIl Reggente Caldrecht: Il finale me lo racconterai tu." },
      ],
    },
  },
  // Volti di chi parla soltanto nella storia.
  comparse: [{ nome: 'Consigliere anziano', classe: 'spettro', sprite: '@campanaro' }, { nome: 'Dunnel', classe: 'lanciere', sprite: '@lattaio' }, { nome: 'Donna', classe: 'lanciere', sprite: '@donna' }, { nome: 'Luce', classe: 'sciame', sprite: '@luce' }, { nome: 'Ottwin', classe: 'lanciere', sprite: '@ottwin' }, { nome: 'Griselka', classe: 'lanciere', sprite: '@griselka' }, { nome: 'Vecchio', classe: 'lanciere', sprite: '@hobrik' }, { nome: 'Tarrob', classe: 'lanciere', sprite: '@tarrob', mossa: 'carica' }, { nome: 'Hanneth', classe: 'lanciere', sprite: '@hanneth' }, { nome: 'Nyssel', classe: 'spadaccino', sprite: '@nyssel' }, { nome: 'Morwick', classe: 'spadaccino', sprite: '@morwick' }, { nome: 'Soldato', classe: 'spadaccino' }, { nome: 'Durrag', classe: 'predone', sprite: '@durrag' }, { nome: 'Messo', classe: 'spadaccino', sprite: '@messo' }, { nome: 'Wenlow', classe: 'curatrice', sprite: '@wenlow' }, { nome: 'Anuun', classe: 'sciame', sprite: '@anuun' }],
  citta: {
    nome: 'Aldervane',
    // Soste all'aperto: la scena con questo nome apre un accampamento invece della città. "id" è un compagno, "se" decide chi c'è.
    campi: {
      citta_fiume: { nome: 'Sosta al fiume', sfondo: 'bosco', gente: [
        { nome: 'Tibbolt', sprite: '@tibbolt', se: '!tibbolt_con_noi', scena: 'tibbolt_chiede' },
        { nome: 'Wenlow', sprite: '@wenlow', se: 'villaggio_salvo e !wenlow_con_noi', scena: 'wenlow_chiede' },
        { nome: 'Drusk', sprite: '@drusk', se: 'villaggio_salvo e !drusk_con_noi', scena: 'drusk_chiede' },
        { nome: 'Kessrin', sprite: '@kessrin', se: 'campana_presa e !kessrin_con_noi', scena: 'kessrin_chiede' },
        { id: 'tibbolt', dice: [['', "Tibbolt: Ho fatto la zuppa.\nMaerin: Che cosa c’è dentro?\nTibbolt: Acqua, un sasso pulito e molta buona volontà.\nTibbolt: Il sasso tiene fermo il resto, quando ci sarà un resto.\nTibbolt: Alla torre facevo il turno in cucina. Mi hanno insegnato a pelare.\nTibbolt: A cucinare no, quello era per i graduati.\nMaerin: Dammi il mestolo. Ho ancora mezza cipolla nello zaino.\nMaerin: È poco, ma almeno il sasso avrà compagnia."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Nyssel l’ho fatta nascere io. Urlava così forte che è venuta a vedere anche la capra.\nMaerin: Non questa capra, però.\nWenlow: No, era la nonna. In quella famiglia sono tutte uguali.\nWenlow: La madre di Nyssel mi stringeva il polso così forte che ho ancora il segno. Guarda.\nWenlow: Di tutti i parti che ho fatto, è l'unico segno che mi è rimasto."]] },
        { id: 'haldrek', dice: [['', 'Riposati. Ti sveglio io.'], ['villaggio_salvo', "Maerin: Ho perso la campana, Haldrek.\nHaldrek: Sì. Ma ieri, sul crinale, ci hai messo un attimo a decidere.\nHaldrek: Io, alla torre, ci ho messo sei anni.\nHaldrek: Hai guardato il fumo, hai guardato il carro, e hai deciso. L'ho visto fare a pochi ufficiali.\nMaerin: Mi stai dicendo che ho fatto bene?\nHaldrek: Ti sto dicendo di dormire."], ['campana_presa', "Haldrek: La strada del carro l’ho consigliata io. E il fumo lo vedevo bene.\nHaldrek: Ci ho ripensato tutta la notte. Se avessi detto «Brannoth», adesso avrebbero un tetto.\nMaerin: Ho deciso io.\nMaerin: Tu me l'hai consigliato perché te l'avevo chiesto. Questa non te la lascio.\nHaldrek: Allora siamo in due a non dormire. Spostati, fammi posto."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Tra poco si passa dal bosco di Ellwen. Ti faccio vedere casa mia.\nMaerin: La mia è una stanza sotto il campanile. Quando tira vento la corda batte sul muro tutta la notte.\nSirrel: La mia ha due piani, se conti il ramo.\nSirrel: Il piano di sotto è una piattaforma. In quello di sopra ci tengo le mele.\nSirrel: Non c'è mai salito nessuno, quindi non so se regge in due."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Stamattina ho sbagliato una fasciatura. A Haldrek l'ho messa sul braccio sano.\nMaerin: E Haldrek se l'è tenuta.\nUlmgar: Mi ha anche ringraziato. Quello ringrazia anche se gli cavi il dente buono.\nUlmgar: Ho confuso la destra con la sinistra perché non ho dormito.\nUlmgar: Ad Aldervane ho una reputazione. Fammi il piacere, tienitelo per te."], ['luce_spenta', "Ulmgar: Quella macchia sulla mano non va via?\nMaerin: Più la sfrego e più si allarga.\nUlmgar: Allora smetti di sfregare. È la prima cosa che dico a tutti, e non lo fa nessuno.\nUlmgar: Tienila asciutta e coperta. Stasera te la guardo di nuovo, con la lampada.\nMaerin: Con la lampada si vede peggio. È grigia anche lei."]] },
        { id: 'drusk', dice: [['', "Drusk: Nyssel non ha mangiato niente da stamattina. Di solito finisce anche il mio.\nDrusk: Sta seduta sul carro con la capra in braccio. Le ho portato il pane, e l'ha dato alla capra.\nMaerin: Ha avuto paura.\nDrusk: Anch’io. Ma io faccio rumore.\nDrusk: Spacco legna da un'ora. Non serve a nessuno, quella legna.\nDrusk: Eh. Però fa rumore."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Vuoi sapere una cosa strana?\nKessrin: Quando portavamo la tua campana alla zattera, i lupi ci sono corsi dietro fino alla riva.\nKessrin: E non era fame. Un lupo che ha fame ti guarda la gola. Questi guardavano il carro.\nMaerin: Hanno attaccato anche le case lungo la strada?\nKessrin: Nemmeno una. Li abbiamo avuti alle calcagna per due miglia.\nKessrin: E correvano dietro al bronzo, non dietro a me."]] },
        { nome: 'Nyssel', sprite: '@nyssel', classe: 'spadaccino', se: 'villaggio_salvo', dice: [['', "Nyssel: La capra non ha un nome. Se mi stai simpatica le do il tuo.\nMaerin: E se non ti sto simpatica?\nNyssel: Allora chiamo così la prossima che scappa.\nNyssel: È una capra seria, non le do il nome di chiunque. Quello di mio fratello no, per esempio."]] },
      ] },
      citta_miniera: { nome: 'Bocca della miniera', sfondo: 'monte', gente: [
        { nome: 'Tibbolt', sprite: '@tibbolt', se: '!tibbolt_con_noi', scena: 'tibbolt_chiede' },
        { nome: 'Durrag', sprite: '@durrag', dice: [['', "Durrag: Sono quattro giorni che picconiamo. Alla fame sono abituato, al mal di mani pure. Al silenzio no.\nDurrag: Ogni tanto, dietro la roccia, sembrava che qualcuno smettesse di parlare.\nDurrag: Io allora smettevo di picconare, per sentire meglio. E dall'altra parte smettevano anche loro."], ['bosco_tagliato', "Durrag: E così il bosco l’avete buttato giù. Per noi due.\nMaerin: Credevamo che la Bruma vi avesse presi.\nDurrag: Lo credeva anche Bodrik. Quando lo saprà, gli verrà un colpo.\nDurrag: A quegli alberi parlava, di nascosto."], ['difesa_bosco', "Durrag: Bodrik si è battuto con voi per buttare giù il bosco? Proprio lui?\nDurrag: A quegli alberi parlava, di nascosto.\nMaerin: Era sicuro che foste morti lì dentro.\nDurrag: Allora vado a riprendermi gli stivali. E gli porto una faccia da prendere a schiaffi."]] },
        { id: 'haldrek', dice: [['', "Haldrek: Da qui si vede la mia finestra. Terza dall’alto, quella senza luce.\nHaldrek: Ci tenevo una candela. Non per leggere. Per sapere, dal cortile, qual era la mia.\nMaerin: A casa la tua finestra la vedo dal campanile. Spegni sempre dopo l'ottava.\nHaldrek: Aspetto che tu scenda. Qui non aspettavo nessuno.\nHaldrek: Il letto era buono. Quello che si sentiva di notte, meno."], ['sa_tutto', "Haldrek: Sei sicura di volere me davanti, domani?\nMaerin: Chi altro conosce le scale?\nHaldrek: Non è questo. È che lassù mi salutavano tutti. E io salutavo.\nHaldrek: Ce n'è uno, Corwen, che mi teneva da parte il pane caldo.\nHaldrek: Se domani è sulla scala, non so che cosa farà il mio braccio.\nMaerin: Allora stai un passo dietro di me, sulla scala. Corwen lo saluto io."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Quei nidi, là sotto. Ho camminato un'ora e non erano finiti.\nMaerin: Come il tuo, sul faggio?\nSirrel: Più piccoli. E vuoti.\nSirrel: Chi ci abitava non lascia impronte. Solo il posto caldo."], ['bosco_tagliato', "Sirrel: Dentro il mio faggio c’erano gli stessi fili grigi. Gli stessi nidi.\nMaerin: Hai dormito otto anni accanto alla Bruma?\nSirrel: Sì. E le ho buttato giù la casa io, con le mie mani.\nSirrel: Passami l'acqua, per favore.\nSirrel: Non mi guardare così, e non dirmi niente. Voglio solo l'acqua."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Il ragazzo di Durrag ha la febbre.\nUlmgar: Non è lo spavento, è l'acqua della galleria. Glielo vedo dalle unghie.\nUlmgar: Si cura con la corteccia di salice. Sirrel me l'ha portata ieri, convinta che fosse frassino.\nUlmgar: È la prima pianta che sbaglia in vita sua, ed è quella giusta.\nUlmgar: Domattina camminerà. Ci scommetto lo sgabello."]] },
        { id: 'drusk', dice: [['', "Drusk: Se la Bruma stava qui, prima della miniera, dov’è andata?\nMaerin: Più in basso.\nDrusk: Da noi. Certo.\nDrusk: Io ho una casa bruciata. Va bene, la rifaccio. Ma devo sapere se la rifaccio sul posto di un altro.\nDrusk: E noi, se tocca a noi, dove andiamo?\nMaerin: Non lo so, Drusk.\nDrusk: Pensaci. Prima di domani, se puoi."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Il rame di questa miniera io l’ho fuso. Tonnellate. Dicevano che era per le campane nuove.\nKessrin: Io chiedevo: quante campane? Mi dicevano: tu cola.\nKessrin: E a me piaceva non dover fare i conti.\nMaerin: Dicevano campane, e invece era una sola.\nKessrin: Lo stampo era sempre quello: il bordo di una campana. Ci stavo dentro in piedi."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Ho scritto a mia madre che sono diventato disertore. So già che cosa risponde: mangi?\nTibbolt: Ci ho messo tre fogli a spiegarle perché. Lei ha letto solo la firma, credo.\nMaerin: La mia, quando scendevo dal campanile, chiedeva solo: hai chiuso la botola?\nTibbolt: Hanno tutte una domanda sola. Io le ho già scritto di sì.\nTibbolt: Mi passi quel pezzo di pane, così non è una bugia?"]] },
        { id: 'wenlow', dice: [['', "Wenlow: Il tuo dottore dice che cucio «alla svelta».\nMaerin: E non è vero?\nWenlow: È verissimo. Gli ho risposto che lui ricama, e intanto il paziente invecchia.\nWenlow: Non ci parliamo da mezzogiorno.\nWenlow: Portagli questa minestra, e digli che non è per fare la pace. Ne ho fatta troppa."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho fatto pagare il pedaggio a due soldati. In miniera!\nGrubbok: Ero uscito a fare due passi, ho visto due elmi e mi è partita la mano.\nGrubbok: Da regolamento una galleria è un passaggio.\nMaerin: Grubbok, eravamo nascosti.\nGrubbok: Hanno pagato in silenzio. Erano nascosti anche loro."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Domani si passa dalle vetrerie. Posso aspettare fuori?\nMaerin: Se vuoi.\nNevrin: No, vengo dentro. Però dimmi lo stesso che potevo.\nNevrin: Ci ho lavorato tre anni. So dove scricchiola ogni asse.\nNevrin: È per questo che vi servo dentro, e che vorrei stare fuori."]] },
        { id: 'ardreth', dice: [['', "Ardreth: Ho mandato qui sessanta uomini in tre anni. Mi dicevano che servivano per il bronzo delle campane.\nArdreth: Firmavo l'elenco. Nome, età, villaggio. Avevo una firma ordinata, mi dicevano.\nMaerin: Durrag è qui scalzo da giorni. Dei tuoi sessanta, quanti sono tornati con gli stivali?\nArdreth: Cinquanta. Non ho mai chiesto perché.\nArdreth: Dieci in meno. Per tre anni. Ho firmato anche il ritorno, e non ho contato le righe."]] },
        { id: 'ommu', dice: [['', "Ommu: Noi inverno. Qui. Tutti vicini.\nMaerin: Dormivate qui?\nOmmu: Dormire. Sì. E raccontare. In inverno si racconta.\nMaerin: Mi racconti qualcosa?\nOmmu: Racconto? Piccolo. Uno aveva freddo. Gli altri si sono messi intorno. Finito.\nOmmu: Finivano tutti così. Poi veniva primavera."]] },
        { id: 'skarth', dice: [['', "Skarth: Ci guardano dormire. La donna di ferro. Tutta la notte.\nMaerin: Ha paura di te.\nSkarth: No. Conta. Anche noi contiamo.\nSkarth: Quando smettiamo, te lo diciamo."]] },
      ] },
      citta_ovile: { nome: 'Ovile dei minatori', sfondo: 'monte', gente: [
        { nome: 'Thessik', sprite: '@thessik', dice: [['', 'Dal paese vi guardano tutti, da dietro le assi. Vi stanno contando i bocconi.'], ['minatori_avvisati', "Thessik: Mia figlia vuole sapere se la nebbia dorme.\nThessik: Me l'ha chiesto a gesti, per non svegliarla. La mano sulla guancia, così, e poi il dito verso la finestra.\nMaerin: Non lo so. Credo di sì.\nThessik: Allora continuiamo a gesti."]] },
        { id: 'haldrek', dice: [['', "Haldrek: Ho dormito sei anni in quella torre, e la porta della nona l’ho guardata ogni notte.\nHaldrek: Sentivo bussare. Tre colpi. Mi dicevo: sono i tubi.\nHaldrek: In una torre non ci sono tubi.\nMaerin: Io mi dicevo che le braccia mi facevano male perché crescevo.\nHaldrek: Io però sapevo di non volerlo sapere. Non è la stessa cosa, ma pesa uguale.\nHaldrek: Non dirmi altro, stanotte. Fammi solo stare sveglio vicino a qualcuno."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Otto anni nel bosco, e scappavo ogni volta che vedevo una luce.\nSirrel: Mi arrampicavo più in alto e tiravo su la scala di corda. A una ho tirato una pigna.\nMaerin: Anch’io le avrei scacciate.\nSirrel: Magari venivano a vedere se stavo bene. Ero sempre sola.\nSirrel: Otto anni a dirmi che stavo bene da sola. Tsk. E fuori c'era la fila."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar ha preparato una tisana, e l’ha lasciata su un sasso, a metà strada.\nMaerin: Haldrek, di’ a Ulmgar che non la voglio.\nUlmgar: Dille che è lì. Se si raffredda, la rifaccio.\nUlmgar: Non le chiedo niente. Dille solo che ho messo il miele."]] },
        { id: 'drusk', dice: [['', "Drusk: Quella Thessik ha le finestre inchiodate dall’interno.\nMaerin: Per la Bruma.\nDrusk: No. Da noi si faceva quando si aveva paura che venissero a dirci di andarcene."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Il bordo della nona l’ho rifatto io. Si era crepato, e l'abbiamo colato di nuovo. Ho cantato, quel giorno.\nKessrin: Era il lavoro più grosso della mia vita. Ho fatto venire mia madre a vederlo.\nMaerin: Era venuto bene davvero. L'ho sentita bussare: ha la voce più pulita di tutte.\nKessrin: Tremava già nello stampo. Io ho pensato che fosse il freddo."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Sono contento che siamo dalla parte giusta.\nMaerin: Come fai a dire che è giusta?\nTibbolt: Perché mi hanno chiesto se volevo venire. Dall’altra parte non lo chiedevano.\nTibbolt: Magari perdiamo. Cioè, preferirei di no. Ma almeno il sì l'ho detto io, con la mia bocca."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Ho fatto nascere duecento bambini in una valle che non era nostra.\nWenlow: Li ho contati stanotte. Di ognuno so l'ora e il tempo che faceva.\nMaerin: Lo rifaresti?\nWenlow: Tutti e duecento. Chiedimi piuttosto dove li metto adesso.\nWenlow: Uno di duecento non lo disfi. È nato, piange, ha fame. Il resto sono conti da grandi."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho fatto due conti. Abbiamo tre secoli di affitto arretrato.\nMaerin: Alla Bruma? E quanto fa?\nGrubbok: Non lo so. Ho finito le dita, e poi ho finito la voglia."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Quando hai detto il numero, nella sala, ho provato a contare i miei vasi.\nNevrin: Dodici al giorno, per tre anni. Ma certi giorni ne rompevo due, e certi ne facevo quindici per la paga.\nMaerin: Il mio numero l'ho letto su un registro. Scritto in bella, con il totale in fondo.\nNevrin: Io non ho il registro. È peggio, sai? Non so nemmeno dove fermarmi."]] },
        { id: 'ardreth', dice: [['', "Ardreth: Quando Ulmgar ha parlato di quel foglio, ho sperato che anche la storia di Ollin fosse una carta.\nArdreth: Invece è vera. L'hai sentito anche tu.\nMaerin: L'ho sentito.\nArdreth: Allora non chiedermi di ballare nei prati.\nArdreth: Vai tu. Io li guardo da qui. È già più di quanto credevo di poter fare."]] },
        { id: 'ommu', dice: [['', "Ommu: Domani casa. Quella alta.\nMaerin: Sei contento?\nOmmu: Alcuni sì. Altri hanno paura di chi non c’è più ad aspettarli.\nOmmu: Aspettare? È quando uno c'è e l'altro arriva. Se l'altro non arriva, come si chiama?"]] },
        { id: 'skarth', dice: [['', "Skarth: Lassù c’è chi si ricorda di noi, prima delle spine.\nMaerin: Non vuoi vederli?\nSkarth: Non vogliamo che ci vedano loro.\nSkarth: Ci hanno conosciuti lisci. Adesso ci resta impigliata l'erba."]] },
      ] },
      citta_suilen: { nome: 'Prati alti', sfondo: 'monte', gente: [
        { nome: 'Anuun', sprite: '@anuun', dice: [['', "Anuun: Non stare sulla porta.\nMaerin: Quale porta? Siamo in un prato.\nAnuun: Elowis lo diceva sempre, e non abbiamo mai capito quale. Però entra.\nAnuun: Lo diceva quando qualcuno restava a metà, né dentro né fuori.\nAnuun: A noi succede spesso. Vieni, siediti dove l'erba è schiacciata."]] },
        { id: 'haldrek', dice: [['', "Haldrek: Ho giocato un'ora con una luce. Ho perso.\nHaldrek: Mi girava intorno e si fermava. Io facevo un passo, e lei si spostava.\nHaldrek: Ho fatto la guardia a un prato intero.\nMaerin: Ti ho visto. Avevi posato la lancia e stavi con le mani sulle ginocchia.\nHaldrek: Il gioco non l’ho capito. Ma quando perdevo si illuminavano tutte.\nHaldrek: Hmpf. Sei anni di addestramento, e mi batte una cosa grande come una nocciola."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Qui non lascio impronte. L’erba si rialza da sola.\nMaerin: A me sembra di pestare un letto rifatto. Cammino sui bordi.\nSirrel: A me fa venire voglia di camminare più piano.\nSirrel: Per otto anni ho cancellato le mie tracce con un ramo. Qui non serve. Non so che cosa fare delle mani."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: È lo stesso miele. Glielo portavo io, un vasetto al mese. Credevo che le piacesse tanto.\nUlmgar: Dodici vasetti l'anno. Li contavo, e pensavo: quella donna si rovina i denti.\nMaerin: E invece lo regalava.\nUlmgar: Tua madre mi ha fatto fare una cosa buona senza dirmelo. Forse sapeva che da solo non ci arrivavo."]] },
        { id: 'drusk', dice: [['', "Drusk: Bella terra. Grassa. Ci verrebbe un grano alto così.\nMaerin: Drusk.\nDrusk: Lo so. È che lo vedo da solo, il grano. Non glielo dico io di venirmi in mente.\nDrusk: Mio padre arava e non chiedeva a nessuno. Io ho la sua testa. Dammi tempo, ecco."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Si scaldano stando vicine. Niente legna, niente carbone. Ho cercato di capire come fanno.\nKessrin: Ho messo la mano in mezzo. È tiepido, come un forno un'ora dopo il pane.\nMaerin: E l’hai capito?\nKessrin: Sì. Stanno vicine.\nKessrin: Vent'anni a studiare miscele. In teoria ero io quella che sapeva scaldare."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Una luce mi si è addormentata sull’elmo.\nMaerin: Hai una testa comoda. Jorrin si addormentava sulla mia spalla, alle feste.\nTibbolt: Sto seduto da tre ore. Mi scappa, ma non voglio svegliarla.\nTibbolt: Pesa pochissimo. Però la sento. È come quando ti si siede un gatto addosso e diventi un mobile."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Laggiù nell’erba ce n’è una nuova. È nata un’ora fa, credo.\nMaerin: Come fai a dirlo?\nWenlow: Fa un baccano terribile e le stanno tutte attorno. È uguale dappertutto.\nWenlow: Mi sono avvicinata per abitudine. Mi hanno fatto posto. Nessuno mi ha chiesto chi ero."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho provato a mettere un pedaggio sul ruscello.\nMaerin: Ai prati? E chi ha pagato?\nGrubbok: Tutte. In fiori. Adesso ho quaranta fiori e non so a chi dare il resto.\nGrubbok: Uff. Da regolamento un pedaggio in natura va registrato.\nGrubbok: Ho scritto: quaranta, gialli, alcuni mangiati da una capra di passaggio."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Non mi sono avvicinato. Ho ancora l’odore del vetro addosso.\nMaerin: Loro lo sentono?\nNevrin: Una si è seduta sulla mia spada lo stesso. Ho paura di respirare."]] },
        { id: 'ommu', dice: [['', "Ommu: Questa è casa. Quella pietra è un amico. Quel buco nell’erba è dove cadevamo.\nOmmu: Amico? Sì. La pietra non parla. Ma è sempre lì. Per noi è tanto.\nMaerin: E nel buco ci cadevate apposta?\nOmmu: Sempre."]] },
        { id: 'skarth', dice: [['', "Skarth: Un piccolo ha chiesto se le spine fanno male.\nMaerin: Che cosa gli hai risposto?\nSkarth: Solo da dentro.\nSkarth: Ci ha toccati lo stesso. Si è punto. Ha riso. Kss. Non sapevamo che cosa fare."]] },
      ] },
      citta_vetro: { nome: 'Cortile delle vetrerie', sfondo: 'bruma', gente: [
        { nome: 'Orlisk', sprite: '@orlisk', dice: [['', "Orlisk: Trent’anni di vetro, e stanotte ne ho rotto più io di tutti i miei apprendisti.\nOrlisk: Mio padre mi dava una bacchettata per ogni vaso incrinato. Ne ho prese, da ragazzo.\nMaerin: Le dispiace?\nOrlisk: Il rumore era bello. Non me l’aspettavo."], ['medicine_chieste', "Orlisk: Quelle undici, nel forno. Ho chiesto se avevano freddo.\nMaerin: E che cosa hanno risposto?\nOrlisk: Si sono messe a ridere. Credo. In trent’anni non le avevo mai sentite.\nOrlisk: E io dicevo che le tenevo al caldo. Mi sentivo quasi un benefattore."]] },
        { id: 'haldrek', dice: [['', "Haldrek: Quel bicchiere, ogni mattina, lo portavo io fino alla porta. Lo tenevo dritto, per non rovesciarlo.\nHaldrek: Un vassoio d'argento, il bicchiere, un tovagliolo sopra. Bussavo due volte e posavo. Ero fiero di non versarne mai.\nMaerin: E che cosa pensavi che ci fosse dentro?\nHaldrek: Acqua, mi dicevo. Ma pesava, Maerin. L'acqua non pesa così.\nHaldrek: Il braccio lo sapeva, e io gli ho detto di stare zitto."]] },
        { id: 'sirrel', dice: [['', "Sirrel: A Brannoth una vecchia mi ha chiesto se sono prigioniera.\nMaerin: A me ha chiesto se sei mia sorella. Ho detto di sì, per fare prima.\nSirrel: Tsk. Io le ho detto che non sono prigioniera. Mi ha dato lo stesso una mela, di nascosto.\nSirrel: Piccola, un po' ammaccata. Me l'ha messa in tasca come si dà il pane a un cane legato. Non l'ho ancora mangiata."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Quando avevi sei anni, la tua medicina l’ho cotta qui. In quel forno.\nUlmgar: Avevi la febbre da tre giorni. Tua madre non dormiva. Io ho detto: ci penso io, e sono sceso qui di notte.\nMaerin: Con le luci.\nUlmgar: Ho girato il mestolo tutta la notte. Ero contento. È questo che non riesco a mettere a posto."], ['medicine_chieste', "Ulmgar: Quarant’anni di mestiere, e la domanda giusta l’hai fatta tu.\nMaerin: Era una domanda facile.\nUlmgar: Sì. È quello che mi tiene sveglio.\nUlmgar: «Qualcuno gliel'ha mai chiesto?» Quattro parole. E io avevo studiato il latino."]] },
        { id: 'drusk', dice: [['', "Drusk: Nyssel mi ha guardato come si guarda uno di fuori.\nDrusk: Le ho portato il secchio. Ha detto grazie. Grazie, a me. Come a quello che vende le pentole.\nMaerin: Le passerà.\nDrusk: A me, di solito, non passa. È mia sorella."], ['grano_salvo', "Drusk: Il grano salvo è più di metà.\nMaerin: Basterà?\nDrusk: Se siamo in meno, sì. E stanno già facendo i bagagli.\nDrusk: Ho spento covoni per due ore, per gente che domani non ci sarà. Lo rifarei. Ma mi brucia."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Forni così belli, e non li accenderà più nessuno.\nMaerin: Puoi farci il pane.\nKessrin: Ci ho pensato. Poi ho pensato a chi c’era dentro. Ci faccio il pane l’anno prossimo.\nKessrin: Bisogna che un forno si dimentichi.\nKessrin: Mia madre diceva che il primo pane sa sempre di quello che ci hai cotto prima."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Mi hanno chiamato traditore in tre. È più di quanti si ricordavano il mio nome.\nMaerin: Ti dispiace?\nTibbolt: Il secondo era mio cugino.\nTibbolt: Giocavamo insieme nel fosso. Mi ha detto «traditore» e poi ha guardato le sue scarpe. Io ho guardato le mie."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Una donna, a Brannoth, è di otto mesi. Mi ha chiusa fuori.\nWenlow: Mi ha parlato da dietro l'uscio. Ha detto: non con quelle mani. Le stesse mani che hanno tirato fuori lei.\nMaerin: Mi dispiace.\nWenlow: Non serve. Se la vedi, dille che resto nei paraggi.\nWenlow: I bambini non chiedono da che parte stai. Vengono quando vogliono loro."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Hanno abbandonato sei carri. Nuovi. Li ho legati qui dietro.\nGrubbok: Ruote buone, assi di larice. Al mercato di Karrowen sono trenta rintocchi l'uno.\nMaerin: Vuoi rivenderli?\nGrubbok: Volevo. Poi ho visto la gente di Brannoth fare i fagotti. Diciamo che li presto. Diciamo che non l’ho detto."]] },
        { id: 'nevrin', dice: [['', "Nevrin: L’ultimo vaso dell’ultimo scaffale aveva le mie iniziali.\nNevrin: Graffiate sul fondo, con il diamante. Lo facevo solo a quelli venuti bene. Ne andavo fiero.\nMaerin: L’hai aperto tu?\nNevrin: Sì. È uscita, mi ha girato attorno e se n’è andata. Non so se mi ha riconosciuto. Spero di sì."]] },
        { id: 'ommu', dice: [['', "Ommu: Tanti sono andati a casa.\nMaerin: E quelli che non sono andati?\nOmmu: Non se la ricordano. Bisogna raccontargliela. Ma prima devono stare fermi.\nOmmu: Fermi? È difficile, dopo il vetro. Nel vetro sei fermo sempre. Fuori vuoi solo andare."]] },
        { id: 'skarth', dice: [['', "Skarth: Li hai aperti tutti. Anche quelli arrabbiati.\nSkarth: Non hai guardato. Hai aperto. Scaffale dopo scaffale.\nMaerin: Non sapevo quali fossero.\nSkarth: Nemmeno loro. Lo scopri quando esci.\nSkarth: Noi facevamo uguale."]] },
      ] },
      citta_carri: { nome: 'Il campo sotto il passo', sfondo: 'monte', gente: [
        { nome: 'Hanneth', sprite: '@hanneth', dice: [['', "Hanneth: Il grande dice che non ha freddo. Ha le labbra blu, e dice che non ha freddo.\nHanneth: Ha preso da suo padre.\nHanneth: Ho quattro bambini e due coperte. Stanotte fanno a turno.\nMaerin: I bambini?\nHanneth: Le coperte."], ['detto_dei_rovi', "Hanneth: Ho raccontato alle altre quello che mi hai detto. Delle spine, e di chi le ha liberate.\nMaerin: E loro?\nHanneth: Tre non ti salutano più. Una è venuta a chiedermi se avevi mangiato.\nHanneth: Le ho detto di sì. Ho detto: mangia poco, e in piedi.\nHanneth: Ha scosso la testa e mi ha dato questo per te. È lardo."]] },
        { nome: 'Tarrob', sprite: '@tarrob', dice: [['', "Tarrob: Mio fratello è tornato dalla miniera. Senza il cappello buono.\nTarrob: Non gli ho chiesto dov'è finito, e lui non me l'ha detto.\nMaerin: Sta bene?\nTarrob: Dice che aveva ragione lui, sui sedili. Erano comodi."], ['carri_persi', "Tarrob: Abbiamo ripescato quasi tutte le rape. Stasera ce n’è per tutti.\nTarrob: Quelle andate giù verso la pianura le troverà qualcuno. Mi fa piacere, in fondo. Erano belle rape.\nMaerin: Sono le ultime.\nTarrob: Appunto. Le ultime non si tengono, si mangiano."]] },
        { nome: 'Nyssel', sprite: '@nyssel', dice: [['', "Nyssel: Metà del campo spegne il fuoco, la notte. Dicono che attira la Bruma.\nNyssel: Così stanno al buio. E al buio hanno più paura, e allora parlano di lei tutta la notte.\nMaerin: Il fuoco non la attira.\nNyssel: Lo so. L’ho detto, e hanno chiesto chi me l’aveva insegnato. Allora ho smesso di dirlo.\nNyssel: Ho una capra e le trecce. Se dico una cosa vera, vogliono sapere di chi è."]] },
        { nome: 'Morwick', sprite: '@morwick', dice: [['', "Morwick: Mio nonno diceva: l'erba è di chi ha le pecore.\nMorwick: Mio nonno aveva torto su tutto, anche sul tempo.\nMaerin: E di chi era, l'erba?\nMorwick: Le pecore lo sapevano. Certi prati li giravano larghi."]] },
        { id: 'thessik', dice: [['', "Thessik: Al paese ogni casa aveva la sua finestra inchiodata. Qui non ci sono nemmeno le finestre.\nMaerin: Io ho ancora in tasca la chiave del campanile. Non apre più niente.\nThessik: A me manca il chiodo. Sapevo dov’era.\nThessik: Ci appendevo la lampada, la sera, tornando. Qui la poso per terra e ogni volta non so se la ritrovo."], ['cava_insieme', "Thessik: Mi ha scritto uno dei vecchi, dalla miniera. Dice che la luce del buco accanto russa.\nThessik: L'ha dettata, lui non sa scrivere. Gliel'ha scritta il ragazzo che ha cominciato lunedì.\nMaerin: Le luci non russano.\nThessik: È quello che gli ha risposto la luce."]] },
        { id: 'haldrek', dice: [['', "Haldrek: Ho dato il cambio a uno che faceva la guardia. Aveva undici anni e un forcone.\nHaldrek: Stava dritto come un palo. Gli tremavano le ginocchia.\nHaldrek: Non si è spostato finché non gli ho detto la parola d'ordine.\nMaerin: Io a dodici anni facevo la guardia a una corda. Avevo la stessa faccia.\nHaldrek: Mi ha chiesto se ero capace. Gli ho detto di sì.\nHaldrek: Mi ha guardato lo scudo e ha detto: va bene.\nHaldrek: Poi è crollato a dormire sul forcone."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Haldrek guarda quella strada tutte le notti. Quando crede che dormiamo.\nSirrel: Sta seduto con lo zaino tra i piedi. Lo apre, lo chiude. Io di notte ci vedo.\nMaerin: A che cosa pensa?\nSirrel: Non a noi. Stagli vicino, finché è qui."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Ventitré vesciche, due febbri, un parto. E una signora che voleva solo essere chiamata per cognome.\nUlmgar: Mh. Non era malata. È che da tre giorni tutti la chiamavano «ehi, tu, quella del carro».\nMaerin: E tu l’hai chiamata?\nUlmgar: Tre volte. Alla terza stava meglio."]] },
        { id: 'drusk', dice: [['', "Drusk: Ho messo le ruote a posto a undici carri.\nMaerin: Così corrono meglio.\nDrusk: Così vanno via prima. Me ne sono accorto al decimo.\nDrusk: Le aggiusto bene. Mio padre mi ha insegnato così.\nDrusk: E ogni ruota che gira dritta è una famiglia che non rivedo."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Ho fatto il pane in una buca, con la terra calda sopra.\nKessrin: Brace sotto, pietre, impasto, terra. È il forno più vecchio del mondo.\nMaerin: Me ne hanno portato un pezzo. Scricchiola.\nKessrin: Sa di buca. Ma è finito in un attimo, e una bambina ha leccato la buca."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: C’è anche mia madre, qui. È partita con due galline e la mia lettera.\nMaerin: È arrabbiata con te?\nTibbolt: Mi ha chiesto se mangio. Poi mi ha dato una gallina.\nTibbolt: Ha detto: prendi quella grassa, che l'altra fa le uova.\nTibbolt: Le avevo scritto tre fogli per spiegarle perché. Li ha letti tutti, e mi ha chiesto se mangio."]] },
        { id: 'wenlow', dice: [['', "Wenlow: La donna di Brannoth, quella di otto mesi. Ha partorito stanotte, dentro un carro di fieno.\nWenlow: È una femmina. Ha il naso della madre, che mi aveva chiusa fuori, e i polmoni di tutto il villaggio.\nMaerin: Ti hanno fatta entrare, allora.\nWenlow: Nel fieno non c’è la porta. Non sapevano come chiudermi fuori."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho prestato i miei sei carri. Tutti.\nGrubbok: Uff. Alla vecchia del paiolo, a quelli del pozzo, ai Vennar. Non ho nemmeno fatto la ricevuta.\nMaerin: Fammi indovinare. Tre rintocchi al giorno e la ruota di scorta a parte.\nGrubbok: A niente. E se lo dici in giro mi rovini."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Ho trovato una lampada delle mie, su un carro. Vuota. La usano per l’acqua.\nMaerin: E perché la guardi così? La madre penserà che la rivuoi.\nNevrin: Non la rivoglio. È la prima volta che ne vedo una servire a qualcosa.\nNevrin: Ci beveva un bambino. Con tutte e due le mani.\nNevrin: Ho pensato: ecco a che cosa serviva il collo stretto. Non si rovescia."]] },
        { id: 'ommu', dice: [['', "Ommu: Qui dormono tutti stretti, e tremano. Come noi, quando facevamo la nebbia.\nMaerin: Hanno freddo.\nOmmu: Anche noi dicevamo che era freddo."]] },
        { id: 'skarth', dice: [['', "Skarth: Li guardiamo da tre ore. Volevamo essere contenti.\nSkarth: Trecento anni che lo aspettiamo. Loro sulla strada, senza porta.\nMaerin: E non lo siete.\nSkarth: Assomigliano troppo.\nSkarth: Uno ha coperto un altro con la giacca. Kss. Lo facevamo anche noi, prima delle spine."]] },
      ] },
      citta_torre: { nome: 'Sotto la torre', sfondo: 'torre', gente: [
        { nome: 'Dunnel', sprite: '@lattaio', dice: [['', "Dunnel: Tu di me ti ricordi i piedi. Io di te mi ricordo l'ordine: ottava campana, mezzo litro, senza panna.\nDunnel: Sono ventisei anni che faccio il giro. Quando aprivi la finestra, io ero già alla fontana.\nDunnel: Ho i piedi piatti, ma vado svelto.\nMaerin: Per nove anni ho pensato che il latte me lo lasciasse Emmerel.\nDunnel: E lui pensava che lo lasciassi tu. Mi ringraziava sempre per sbaglio."]] },
        { nome: 'Brinna', sprite: '@brinna', dice: [['', "Brinna: Ho spento il forno. Non lo vedevo spento da quando avevo sedici anni.\nMaerin: Il mio campanile, senza campana, fa lo stesso effetto. Ci sta dentro un'eco e basta.\nBrinna: Nel forno non ci sta nemmeno quella. È piccolo.\nBrinna: Mio padre diceva che un forno spento è una bocca aperta.\nBrinna: Io ci ho guardato dentro. C'erano la cenere e un mio guanto."]] },
        { id: 'haldrek', dice: [['', "Haldrek: Ho dormito in quella torre per sei anni. La mia finestra è la terza, quella con la tenda storta.\nHaldrek: L'ho inchiodata il primo inverno, con un chiodo solo. Entrava il vento dalla valle.\nMaerin: Storta come le appendi tu. Anche a casa tua pende tutto a sinistra.\nHaldrek: E nessuno l’ha mai raddrizzata. Mi fa quasi piacere."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Ho contato gli alberi da qui alla torre. Undici.\nMaerin: E prima?\nSirrel: Non lo so. Ho smesso di contare i ceppi a trecento.\nSirrel: Me li ricordo ancora, sai, uno per uno. Stanotte me li ripeto, per vedere fin dove arrivo."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Ti ho fatto la tisana.\nMaerin: Come quando salivo a suonare.\nUlmgar: No, quella era per farti dormire dopo. Questa è soltanto buona.\nUlmgar: Tiglio, miele, e nient'altro.\nUlmgar: L'altra aveva dentro la valeriana. Non te l'ho mai detto, te lo dico adesso."], ['legame_maerin_ulmgar', "Ulmgar: Ti ho fatto la tisana.\nMaerin: Siediti qui, che la beviamo in due.\nUlmgar: Qui dentro? Nel cerchio?\nMaerin: Non c’è nessun cerchio, Ulmgar. È un prato. Siediti.\nUlmgar: Mh. Mi tremano le ginocchia, mi siedo piano.\nUlmgar: Se sbaglio qualcosa dimmelo subito, non fra nove anni."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Quando sarà finita, che cosa ce ne facciamo di tutto quel bronzo?\nMaerin: Non una campana. Di questo sono sicura.\nKessrin: Stampi per il pane. Ne verrebbero quattromila, uno a testa.\nKessrin: E mi avanza qualcosa per le teglie.\nKessrin: Non so se si può cuocere, in un bronzo così. Provo."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Mia madre mi ha scritto. Dice che la gallina fa le uova anche in salita.\nTibbolt: E che ha fatto amicizia con una capra. Dice che la capra è di una bambina seria.\nMaerin: Hai paura, per stasera?\nTibbolt: Sì. Ma adesso so scriverlo giusto.\nTibbolt: Paura con la u. Prima la scrivevo con la o. Non chiedermi come."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Quella nata nel fieno ha un nome. L’hanno chiamata come me.\nMaerin: A me non hanno mai intitolato niente. Una capra, forse. Dipende da una bambina.\nWenlow: Ho nove Wenlow in tre villaggi. Quando qualcuno mi chiama, si voltano tutte.\nWenlow: Non ho figli miei. Me lo chiedono sempre. Io rispondo: nove, e tutte con il mio nome."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho fatto i conti. Sei carri prestati, zero ritornati.\nMaerin: Uno l'ho visto ieri. Ci dormivano in sette, sotto il telo.\nGrubbok: Allora non torna. Ci ho perso tutto. È la prima volta che un conto mi torna.\nGrubbok: Sei meno sei fa zero. L'ho rifatto tre volte. Mio padre non ha mai avuto un conto che tornava."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Ho soffiato un vaso, ieri notte. Senza tappo.\nMaerin: E a che cosa serve?\nNevrin: A tenerci dei fiori. Ho dovuto chiedere a Sirrel quanta acqua ci va.\nNevrin: Mi ha detto: metà, e la cambi ogni due giorni. L'ho scritto.\nNevrin: Ho quarant'anni e non sapevo tenere vivo un fiore."]] },
        { id: 'ommu', dice: [['', "Ommu: Da qui la sentiamo tutti. Quella là dentro che bussa.\nMaerin: Che cosa dice?\nOmmu: Niente. Bussa. Le hanno detto che se bussi qualcuno apre, e lei ci crede ancora."]] },
        { id: 'skarth', dice: [['', "Skarth: Se stasera suona, noi siamo i primi. Siamo i più vicini.\nMaerin: Puoi restare qui sotto.\nSkarth: No. La vogliamo guardare.\nSkarth: Trecento anni che la sentiamo. Mai vista. Se ci spegne, vogliamo sapere che faccia ha."]] },
        { id: 'thessik', dice: [['', "Thessik: Il bronzo di quella campana pesa quanto tutto il paese, case comprese. Ho fatto il conto scendendo.\nMaerin: E tornando su?\nThessik: Tornando su non ho più contato. Respiravo e basta."]] },
        { id: 'ghesk', dice: [['', "Ghesk: Là dietro c’è un fosso. È dove l’hanno lasciata. Io sono tornata a dormire, quella notte.\nGhesk: Bah. Un fosso da niente. Mezzo metro. Io ne ho scavati di migliori per molto meno.\nMaerin: Hai dormito?\nGhesk: No. Ma sono rimasta a letto. È peggio.\nMaerin: Stasera sei qui.\nGhesk: Stasera sì.\nGhesk: Ho portato la vanga. Non per scavare. È che senza non so stare in piedi."]] },
      ] },
      citta_lampade: { nome: 'Il paese dei minatori', sfondo: 'monte', gente: [
        { nome: 'Bambina', sprite: '@pikkin', dice: [['', "Bambina: Il mio papà è sotto. Con la lampada.\nMaerin: Me l'hanno detto. Mi dispiace, piccola.\nBambina: Adesso che la nebbia non viene più, lui può salire?"]] },
        { nome: 'Minatore', sprite: '@vicino', dice: [['', "Minatore: Ho dormito otto ore. Mia moglie mi ha svegliato perché credeva che fossi morto.\nMaerin: Io ne ho dormite quattro. Mi ha svegliata il silenzio: aspettavo l'ottava.\nMinatore: Ci si abitua. Io torno a letto."]] },
        { nome: 'Ghesk', sprite: '@ghesk', dice: [['', "Ghesk: Mi hanno offerto il letto buono. A me. Di solito, quando arrivo io, nascondono le galline.\nMaerin: È una bella cosa.\nGhesk: Sì. Non so dove guardare."]] },
        { id: 'thessik', dice: [['', "Thessik: Ho aperto tutte le finestre. Entra polvere, entra freddo, è entrata una gallina.\nThessik: I chiodi li ho tolti uno per uno. Sono quarantadue. Li tengo in un barattolo.\nMaerin: Per richiudere?\nThessik: Non dirlo neanche per scherzo."], ['campana_data', "Thessik: Mia figlia tira quella corda dei panni da due ore. Ha già le vesciche.\nMaerin: Passano. Poi viene il callo.\nThessik: Lo dici come se fosse una bella notizia.\nThessik: Non dice una parola da quando è nata. Oggi ha tirato la corda e ha fatto: «oh». L'ho sentita io."]] },
        { id: 'haldrek', dice: [['', "Haldrek: La gente ti saluta. Adesso il saluto lo fanno anche a me.\nMaerin: A me una donna ha baciato la mano, quella della corda. L'ho tenuta in tasca tutto il giorno.\nHaldrek: Io ho grattato via uno stemma per non riceverlo più.\nHaldrek: Uno ha battuto i tacchi. Un minatore, con gli zoccoli. Non ho saputo che cosa fare del braccio."], ['campana_data', "Haldrek: Ha otto anni.\nHaldrek: L'ho vista provare, con la corda dei panni. Deve salire su uno sgabello per arrivarci.\nMaerin: Io ne avevo dodici. Si impara.\nHaldrek: Alla torre hai detto: nessuna bambina, mai più. Ero dietro di te. Ho sentito bene.\nMaerin: È solo finché non suona la nona.\nHaldrek: Quella frase l'ho già sentita. La dicevano alla torre, e io la ripetevo."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Stanotte ho colpito un lupo di spine. Sotto le spine c’era una luce piccola così.\nSirrel: È caduto e le spine si sono aperte come un riccio.\nMaerin: Stava entrando in una casa.\nSirrel: Lo so che cosa stava facendo. Ti ho detto che cosa c’era sotto.\nSirrel: Non ti dico che ho sbagliato. Ti dico che io l'ho vista, e tu no."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Tua madre passava di qui, la notte. Loro la sentivano e chiudevano le imposte.\nUlmgar: Camminava in mezzo alla strada, senza lanterna. Diceva che così non spaventava nessuno.\nUlmgar: Mh. Spaventava tutti.\nMaerin: Avevano paura.\nUlmgar: Sì. Di lei. Stasera, invece, a te hanno aperto."]] },
        { id: 'drusk', dice: [['', "Drusk: Brava gente. Testarda. Mi ci trovo.\nDrusk: Uno mi ha offerto da bere. Uno mi ha chiesto di guardargli un'ascia. Eh. Mi sono seduto.\nMaerin: Domani dormiranno anche a Brannoth.\nDrusk: Se continui così, chiamo un’altra capra con il tuo nome."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Quei lampioni sai che cosa sono. Lo so anch’io.\nKessrin: Ho visto come si muove la luce dentro. Non è una fiamma. Una fiamma non va contro il vetro.\nMaerin: È solo per questo inverno.\nKessrin: Anche i cannoni erano solo per quell'inverno. Guarda, ho ancora le mani nere.\nKessrin: E le lavo tutti i giorni."]] },
        { id: 'ardreth', dice: [['', "Ardreth: Diciannove case, diciannove porte chiuse bene. Le ho provate tutte.\nArdreth: La settima aveva il paletto lento. L'ho stretto io. Dentro dormiva una bambina con un cucchiaio in mano.\nMaerin: Dovresti dormire.\nArdreth: Stanotte sì. Finalmente qualcuno ha deciso qualcosa."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Un minatore mi ha chiesto se siamo quelli buoni.\nMaerin: A me l'ha chiesto una bambina. Le ho detto: ci proviamo.\nTibbolt: Io ho detto di sì in fretta. Poi ci ho pensato piano.\nTibbolt: Lui era già andato via contento. Io sono rimasto lì con il sì in bocca."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Ventitré gole, stamattina. Con le medicine della torre guariscono in due giorni.\nWenlow: Un bambino che ieri non respirava oggi mi ha morso un dito. Ho pianto, da quanto ero contenta.\nMaerin: È una bella notizia.\nWenlow: È bellissima. Quando bolle la pentola, però, io esco dalla stanza."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Con il tuo timbro ho comprato quaranta coperte a metà prezzo. Non ho nemmeno trattato.\nMaerin: E ti lamenti?\nGrubbok: Mi annoio. E quello del negozio tremava.\nGrubbok: Uff. Uno che trema non tratta. E io senza trattare non so se ho comprato o rubato."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Adesso alle vetrerie vogliono cinquanta vasi al giorno. Io ne soffiavo trenta, e mi sembravano tanti.\nNevrin: Me li vedo davanti, i miei colleghi. Lavorano anche di notte. Avranno la schiena che avevo io.\nMaerin: Sono vasi che servono, Nevrin.\nNevrin: Sì. È quello che dicevano a me. Ed era vero anche allora."]] },
      ] },
      citta_mulino: { nome: 'Mulino di Dunmarrow', sfondo: 'villaggio', gente: [
        { id: 'haldrek', dice: [['', "Haldrek: Ho dormito sotto il carro. Stanotte una campana ha suonato da sola, piano.\nHaldrek: Sono sei, sotto il telo, legate strette. Io ho la testa contro la ruota.\nMaerin: Sarà stato il vento.\nHaldrek: Non c'era vento. Avrà fatto un sogno.\nHaldrek: Non ridere. Ho tenuto la mano sul bronzo finché non ha smesso. Come si fa con un cavallo."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Sai che cosa manca, da ieri? I grilli.\nMaerin: Fa freddo.\nSirrel: Non così tanto."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Il nastro è di seta. L’ha scelto Caldrecht, si vede: pensa a tutto.\nUlmgar: Sei campane, sei fiocchi. Uno per villaggio, con il nome ricamato.\nMaerin: Sul fiocco di Brannoth hanno sbagliato una lettera.\nUlmgar: Nessuno guarda le lettere, con un fiocco così. Anch'io le medicine amare le incartavo.\nUlmgar: Un cucchiaino di zucchero, una carta colorata, e i bambini aprivano la bocca.\nUlmgar: Mh. Non ne vado fiero."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Se le fondi insieme viene un bronzo stupendo.\nKessrin: Lo so fare. Stagno, rame, il fuoco giusto. Verrebbe senza una bolla.\nMaerin: Lo dici come se fosse morto qualcuno.\nKessrin: Ognuna ha la sua nota. Dopo ne resta una.\nKessrin: Quella di Brannoth l'ho sentita per trent'anni. È un po' stonata. Mi mancherebbe."]] },
        { id: 'drusk', dice: [['', "Drusk: Nyssel non mi parla. Mi parla la capra.\nDrusk: A Nyssel ho portato il pane, la coperta, l'acqua. Prende tutto, e non mi guarda.\nMaerin: E la capra che cosa ti dice?\nDrusk: Meno di Nyssel. Ma si capisce tutto."]] },
        { id: 'ardreth', dice: [['', "Ardreth: Hai fatto la cosa giusta, a Brannoth.\nArdreth: Ti ho guardata. Hai deciso con la faccia di una che sta per vomitare. È così che si decide.\nMaerin: Non mi sembrava giusta.\nArdreth: Non lo sembra mai. È così che la riconosci."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Ho tolto un forcone a un signore. Mi ha chiesto la ricevuta.\nMaerin: E tu gliel'hai fatta.\nTibbolt: Gliel’ho fatta. Ho scritto: un forcone, usato.\nTibbolt: Lui l'ha piegata e messa nel cappello.\nTibbolt: Ha detto: così, quando è finita, me lo ridate. Io ho detto di sì.\nTibbolt: Spero che sia vero."]] },
        { id: 'wenlow', dice: [['', "Wenlow: La campana di Brannoth suonava quando nasceva qualcuno. Sette rintocchi, se era una femmina.\nWenlow: La suonava il padre. Con le mani che gli tremavano. Più di uno ha tirato dodici volte.\nMaerin: E se era un maschio?\nWenlow: Sette anche lì. Chi vuoi che conti, in quei momenti."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Sei campane. Al peso sono la fortuna della mia vita.\nMaerin: Non si vendono.\nGrubbok: È questo che mi preoccupa. Quando una cosa non si vende, di solito la paga qualcuno."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Quando la nona è pronta, che cosa ci metteranno dentro?\nMaerin: Niente. È una campana.\nNevrin: Ha la forma di un bicchiere capovolto. Faccio il vetraio da vent'anni: queste cose le vedo."]] },
        { id: 'thessik', dice: [['', "Thessik: I lampioni sono arrivati al paese. Dieci, come avevi detto.\nMaerin: Fanno abbastanza luce?\nThessik: Ne fanno. Mia figlia si è messa sotto il primo e gli ha fatto ciao con la mano.\nMaerin: Thessik.\nThessik: Ho detto solo che l'ha salutato."], ['campana_data', "Thessik: Mia figlia ha imparato a suonare in un pomeriggio. Le facevano male le mani, e rideva.\nThessik: Non parla, lo sai. Non ha mai fatto un rumore suo. Ieri ne ha fatto uno che si è sentito in tutta la conca.\nMaerin: Thessik.\nThessik: Ho detto solo che rideva.\nThessik: Non ti chiedo di darmi ragione. Ti chiedo di sapere quanto costa il tuo torto."]] },
        { nome: 'Dunnel', sprite: '@lattaio', dice: [['', "Dunnel: Passo sempre a quest’ora. Il latte non sa che cosa succede.\nMaerin: Beato lui.\nDunnel: Le mucche invece lo sanno. Da una settimana ne fanno la metà.\nDunnel: La Bianca ieri non si è nemmeno alzata. Le ho letto il giornale. A lei piace."]] },
      ] },
      citta_sedie: { nome: 'La sala del consiglio', sfondo: 'sala', gente: [
        { id: 'haldrek', dice: [['', "Haldrek: Questa sedia è mia? C’è scritto un nome che non conosco.\nMaerin: Era di quello prima.\nHaldrek: Allora sto in piedi.\nHaldrek: C'è ancora il segno della sua schiena sul cuoio. Non mi siedo nel segno di un altro."]] },
        { id: 'ardreth', dice: [['', "Ardreth: Ho fatto lucidare lo spadone di mio figlio. È di legno, ma è venuto bene lo stesso.\nArdreth: Gliel'aveva fatto suo nonno. Ha una tacca dove ha colpito il tavolo. L'ho sgridato, quel giorno.\nMaerin: Io ho ancora il primo martelletto. Mi sta in una mano sola, adesso.\nArdreth: Lo metto sul mio letto. Quando la nona suona, voglio che ci sia."]] },
        { id: 'drusk', dice: [['', "Drusk: Mi hanno dato una divisa. Mi hanno dato una stanza con il lucchetto.\nMaerin: Per chiudere fuori la gente?\nDrusk: Non lo so. Il lucchetto è fuori.\nDrusk: Ho dormito sul pavimento, contro la porta. Così almeno la tengo io."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Maerin, tu lo sai che cosa facciamo dopo?\nMaerin: Dopo saremo tutti tranquilli.\nTibbolt: Ah. È che quando ero tranquillo, di solito, stavo pescando con qualcuno."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho aperto un conto, e l’ho chiuso. Ho pagato tutto.\nGrubbok: L'oste, il sarto, quello delle caramelle. Non devo niente a nessuno. Non mi era mai successo.\nMaerin: Tu? Pagato?\nGrubbok: Quando mi vedi pagare, signora, vuol dire che me ne vado."]] },
        { nome: 'Ghesk', sprite: '@ghesk', dice: [['', "Ghesk: Dodici posti. Ho contato le persone che possono ancora venire. Avanzano otto piatti.\nMaerin: Lasciali.\nGhesk: Sissignora. È quello che ho detto anch’io, ai cuochi."]] },
      ] },
      citta_fine: { nome: 'L’ultima sera', sfondo: 'sala', gente: [
        { id: 'ardreth', dice: [['', "Ardreth: Ho aspettato questa sera per undici anni.\nArdreth: Ho contato le notti. Quattromila e qualcosa. Me le ero immaginate tutte uguali a questa.\nMaerin: Io l'ho aspettata tre giorni, e mi sembrano già troppi.\nArdreth: Adesso vorrei che durasse un po’ di più. Non chiedermi perché."]] },
        { id: 'drusk', dice: [['', "Drusk: Nyssel mi ha mandato la capra. Senza biglietto.\nMaerin: Che cosa vuol dire?\nDrusk: Che lei non viene. La tengo in camera. Ha mangiato il lucchetto.\nDrusk: Le parlo. Le dico di Brannoth, dei tetti. Lei mastica. Eh. È l'unica che mi ascolta, qui dentro."]] },
        { id: 'ghesk', dice: [['', "Ghesk: Le ho fatto oliare le scale, signora. Il quarto gradino scricchiola lo stesso.\nMaerin: Va bene così.\nGhesk: Haldrek ha detto uguale. Stamattina, quando è salito a guardare la corda.\nGhesk: È sceso con la faccia che aveva da recluta, quando gli toccava il turno di notte."]] },
        { nome: 'Cancelliere Maelvorn', sprite: '@maelvorn', dice: [['', "Cancelliere Maelvorn: Ho preparato il discorso per domani. Comincia con «Finalmente».\nCancelliere Maelvorn: Sono quattordici pagine. Ne ho scritti per tre Reggenti.\nCancelliere Maelvorn: Li applaudono a metà e poi vanno a mangiare.\nMaerin: E come finisce?\nCancelliere Maelvorn: Non finisce, Reggente. Nessuno l’ha mai chiesto."]] },
      ] },
      citta_porte: { nome: 'Aldervane, senza campana', sfondo: 'villaggio', gente: [
        { id: 'haldrek', dice: [['', "Haldrek: Ho provato a tagliare una pagnotta in quattro uguali.\nMaerin: Ti ho sentito dal piano di sopra. Parlavi con il pane.\nHaldrek: Ne vengono tre e una discussione.\nHaldrek: Yrsel le taglia a occhio e vengono giuste. Io ho usato lo spago.\nHaldrek: Hmpf. Mi è avanzato un pezzo che non è di nessuno."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Com'è venuto, sul foglio, il bosco di Ellwen?\nMaerin: Verde. L’ho fatto con il tè.\nSirrel: Non intendevo il colore.\nSirrel: Però è venuto bene. Lascialo lì dov'è, no?"]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Angrith mi ha visto e ha cambiato strada.\nUlmgar: Le ho curato il gomito per vent'anni. Mh.\nUlmgar: Ha attraversato in mezzo alle pozzanghere, pur di non passarmi accanto.\nMaerin: Gliel'hai detto tu, del foglio su mia madre?\nUlmgar: Sì. Tu vai una porta alla volta. Ho pensato di fare lo stesso."]] },
        { id: 'drusk', dice: [['', "Drusk: Brannoth quando la fai?\nMaerin: Per ultima.\nDrusk: Già. Le cose brutte si lasciano per ultime."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Se non si fa più la miscela, io che cosa so fare?\nMaerin: Il fuoco.\nKessrin: Il fuoco lo sa fare chiunque. Io facevo quello blu.\nKessrin: Tre anni per trovarlo. Zolfo, rame, e una cosa che non dico.\nKessrin: È il mio capolavoro, purtroppo."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Se la riga passa in mezzo a un uomo, quello dove va?\nMaerin: Dipende da che parte ha la testa.\nTibbolt: Ah, meno male. Allora la tengo di qua."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Ci saranno donne di là che partoriscono di qua, e il contrario.\nMaerin: Il foglio è appena cominciato, Wenlow. Ha più spazio bianco che articoli.\nWenlow: Allora il posto c'è. Scrivi: la levatrice passa.\nWenlow: E scrivi che non chiede permesso. Un bambino non aspetta che io bussi a un muretto."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Una riga! Lo sai che cosa ci si mette, su una riga? Un gabelliere!\nMaerin: No, Grubbok.\nGrubbok: Uno piccolo. Metà di uno.\nGrubbok: Uff. Con un banchetto. Senza cassa, solo il timbro!\nGrubbok: Da regolamento ogni riga vuole un timbro."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Ho contato i vasi rimasti alle vetrerie. Seicento, più quelli incrinati.\nNevrin: Quelli pieni, da che parte vanno?\nMaerin: Il vetro a destra. Quello che c'è dentro, a sinistra.\nNevrin: È la cosa più sensata che abbia sentito in vent'anni."]] },
        { id: 'ardreth', dice: [['', "Ardreth: Non chiedermi se sono d’accordo.\nMaerin: Non te l’ho chiesto.\nArdreth: Lo so. Te ne sono grata."]] },
        { id: 'ommu', dice: [['', "Ommu: Noi siamo un po’ di qua e un po’ di là. Alcuni di noi stanno proprio sulla riga.\nMaerin: E stanno scomodi?\nOmmu: Si tengono per mano. Così fanno un ponte.\nOmmu: Ponte? È quando due rive non si lasciano. Sì. Quello."]] },
        { id: 'skarth', dice: [['', "Skarth: Ci hanno dato una sedia. Si è bucata.\nMaerin: Te ne prendo un’altra.\nSkarth: No. Va bene così. È la prima che ci danno."]] },
        { nome: 'Jorrin', sprite: '@jorrin', dice: [['', "Jorrin: La zia ha steso le lenzuola di Brannoth su tutto il filo, e non sapevo più dove mettere le calze.\nJorrin: Le ho appese al gancio della campana! Ti dispiace?\nMaerin: Lascia stare. Quel gancio ha retto di peggio.\nMaerin: Una volta mi ci sono appesa io, per scommessa.\nJorrin: Asciugano benissimo! Lassù c'è un vento che con la campana non avevo mai notato.\nJorrin: E si vede il fiume, da lì, giuro.\nJorrin: In nove anni che ti portavo il pane non avevo mai guardato fuori."]] },
      ] },
      citta_guado: { nome: 'I due fuochi', sfondo: 'bosco', gente: [
        { id: 'haldrek', dice: [['', "Haldrek: Dormi. Sto sveglio io.\nMaerin: L'hai detto anche ieri. E l'altro ieri. Hai gli occhi di un gufo impagliato.\nHaldrek: Dormirò dopo la firma. Mi sono segnato il giorno.\nHaldrek: Ho fatto una tacca sul bordo dello scudo per ogni notte. Sono undici."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Di là cantano. Credo che sia per tenersi compagnia.\nSirrel: Hanno voci strane, ma la melodia la conosco. È quella che cantava mia madre per farmi stare ferma.\nMaerin: Che cosa dicono?\nSirrel: La stessa cosa che cantano di qua. Cambia solo chi è il cattivo."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Ho portato bende per tutte e due le parti. Il doppio, dunque.\nUlmgar: Mh. Per loro ho anche della lana bagnata e un po' di miele. Non so se serve. Ho chiesto.\nMaerin: Il miele è quello del mio vasetto.\nUlmgar: Era il tuo, sì.\nUlmgar: Le bende non bastano mai. Stavolta, almeno, le ho contate per tutti."]] },
        { id: 'kessrin', dice: [['', "Kessrin: La buca sarà di sei passi. Se la nona non la rivuole nessuno, bastano.\nKessrin: Se la rivuole qualcuno, non bastano sessanta."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Io domani tengo l’ombrello.\nMaerin: Io domani devo leggere, e a voce alta non ho mai letto niente di più lungo di una ricevuta del pane.\nTibbolt: Tu leggi. Io tengo l'ombrello sul foglio. Se piove, si scioglie la pace.\nTibbolt: L'ho provato stanotte, con un foglio mio. Ho retto due ore.\nTibbolt: Mi è venuto un braccio così."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho scritto anch’io un articolo. Leggi.\nMaerin: «Grubbok può passare.»\nGrubbok: È semplice. I migliori sono semplici.\nGrubbok: Non ho scritto dove. Né quando. Né quanto pago. È il primo foglio della mia vita senza una cifra."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Stanotte, di là, è nata una luce. Mi hanno chiamata a vedere.\nMaerin: E tu ci sei andata. Di notte, di là, senza dire niente a nessuno.\nWenlow: Quando chiamano, vado. Fanno piano, e tutti intorno. Come noi, solo che nessuno urla.\nWenlow: Ho allungato le mani per abitudine. Me le hanno lasciate tenere lì. Era tiepida."]] },
        { id: 'nevrin', dice: [['', "Nevrin: Ho rotto i miei attrezzi. La canna, le pinze, lo stampo del collo. Vent'anni in una mattina.\nNevrin: Prima, però, ci ho soffiato un ultimo bicchiere. Uno normale, per l'acqua.\nMaerin: È storto.\nNevrin: Sì! Non è bellissimo?"]] },
        { id: 'drusk', dice: [['', "Drusk: A Brannoth resta anche il pozzo?\nMaerin: Anche il pozzo.\nDrusk: Bene. La carrucola mi svegliava, la notte.\nDrusk: Cigola al terzo giro. Non l'ho mai oliata: così sapevo quando Nyssel si alzava a bere."]] },
        { id: 'ardreth', dice: [['', "Ardreth: Ho pensato a che cosa direbbe Ollin.\nMaerin: E che cosa direbbe?\nArdreth: Chiederebbe se le luci pungono. Aveva sette anni. Era tutto quello che voleva sapere."]] },
        { id: 'ommu', dice: [['', "Ommu: Domani non litigate, vero?\nMaerin: Un po’.\nOmmu: Un po’ va bene. Un po’ è quando dopo si mangia.\nOmmu: Litigare? L'abbiamo imparato da voi. Ci viene male. Finisce che ridiamo."]] },
        { id: 'skarth', dice: [['', "Skarth: Quella che è andata via ha lasciato un guanto.\nMaerin: Glielo rimando.\nSkarth: No. Lo teniamo asciutto noi.\nSkarth: È di ferro. Dentro è consumato dove stanno le dita. Si vede che stringeva."]] },
        { id: 'thessik', dice: [['', "Thessik: Domani ottanta persone mi guarderanno la mano. Se trema, di' che è il freddo.\nThessik: La miniera l'hanno chiusa perché l'ho detto io. Se mi vedono tremare, penseranno che ho sbagliato.\nMaerin: È il freddo.\nThessik: Brava. Così."]] },
        { nome: 'Anuun', sprite: '@anuun', dice: [['', "Anuun: Hai un foglio nuovo.\nMaerin: Quello vecchio l’ha mangiato una capra.\nAnuun: Allora adesso c’è una capra che sa tutto. Va rispettata.\nAnuun: Le portiamo del sale, domani. Elowis diceva che alle capre piace, e che è bene tenersele amiche."]] },
      ] },
      citta_fuochi: { nome: 'Duemila fuochi', sfondo: 'bosco', gente: [
        { id: 'haldrek', dice: [['', "Haldrek: Sono andato a mettere le sentinelle. C'erano già. Se le sono messe da soli.\nHaldrek: Una ogni venti passi, con la lancia nuova. Hanno fatto anche i turni, e meglio dei miei.\nMaerin: È una buona cosa.\nHaldrek: Guardano tutte verso dentro."]] },
        { id: 'sirrel', dice: [['', "Sirrel: Quando cantano così, nel bosco scappa tutto. Anche i lupi.\nMaerin: Meglio.\nSirrel: Non per i lupi."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Uno mi ha chiesto l'autografo, sulla copia del foglio.\nMaerin: A me hanno chiesto di benedire una mucca. Ho detto che non è il mio ramo.\nUlmgar: A me è andata peggio. La mia firma c'era già, sotto «non è vero».\nUlmgar: Mh. Voleva che la rifacessi più grande."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Ho insegnato a un centinaio di persone a tenere una lancia. Imparano in fretta.\nMaerin: Il terzo della seconda fila la tiene come una scopa.\nKessrin: Quello è il migliore, non ha fretta di usarla. Io ci ho messo anni, a imparare a posarla."]] },
        { id: 'drusk', dice: [['', "Drusk: Quando arriviamo alla torre voglio vedere la faccia di chi ha fatto staccare la campana di Brannoth.\nDrusk: Me la sono immaginata con le corna, con i denti. Ogni notte, mentre rifacevo il tetto nella testa.\nMaerin: E se è una faccia normale?\nDrusk: È di quello che ho paura."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Mi hanno fatto capitano. Di trenta persone.\nMaerin: Complimenti!\nTibbolt: Mah. Prima mi chiamavano Tibbolt.\nTibbolt: Uno mi ha detto «signor capitano» e mi ha chiesto dove mettere i piedi. Cioè, i suoi. Non lo sapevo."]] },
        { id: 'wenlow', dice: [['', "Wenlow: C'erano quattro donne incinte in prima fila. Le ho mandate in fondo, e sono tornate.\nMaerin: Le ho viste. Una mi ha chiesto di tenerle il fagotto.\nWenlow: Dicono che in fondo non si vede niente."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Vendo pentole. Una settimana fa non le voleva nessuno.\nGrubbok: Uff. Adesso fanno la fila. Ne ho di rame, di ferro, una con il manico rotto. Vogliono quelle che suonano più forte.\nMaerin: Grubbok!\nGrubbok: Al prezzo di costo! Quasi.\nGrubbok: È anche la mia rivolta, questa."]] },
        { id: 'nevrin', dice: [['', "Nevrin: I lampioni della strada li hanno rotti a sassate. Tutti.\nNevrin: Ho sentito i colpi. Riconosco il mio vetro da come si rompe. È un suono più chiaro.\nMaerin: Uno l'ho rotto io. Con il manico del martelletto. Mi è piaciuto.\nNevrin: Hai fatto bene. Però nessuno si è chiesto che cosa fosse, quello che volava via."]] },
        { id: 'skarth', dice: [['', "Skarth: Ci guardano. Uno ci ha chiesto se siamo un travestimento.\nMaerin: Che cosa gli hai risposto?\nSkarth: Di sì. Era più breve.\nSkarth: Ha riso. Ci ha dato una pacca. Kss. Si è punto, e ha riso lo stesso."]] },
        { id: 'ommu', dice: [['', "Ommu: Ci hanno dato una pentola. Gentili. L’abbiamo nascosta.\nOmmu: Pentola? È quella che scalda. E quella che batte. La stessa. Non capiamo.\nMaerin: Nemmeno io la capisco sempre. Hai fatto bene a nasconderla.\nOmmu: Ci abbiamo messo dentro dell’erba. Così sta zitta."]] },
        { id: 'thessik', dice: [['', "Thessik: Quando eravamo in ottanta sapevo i nomi. In duemila so solo da che parte vanno.\nMaerin: Io ne conosco dodici, e a tre sbaglio il nome.\nThessik: I nomi si imparano. Ma oggi hanno cambiato strada due volte, e non gliel'avevo detto io."]] },
      ] },
      citta_soglia: { nome: 'Sotto la torre', sfondo: 'bosco', gente: [
        { id: 'haldrek', dice: [['', "Haldrek: A diciannove anni dormivo dietro quella finestra, la terza.\nMaerin: Io a diciannove anni avevo la corda in mano. Dal campanile guardavo le finestre degli altri.\nHaldrek: La mia era fredda. Da qui sembra calda.\nHaldrek: Avevo i geloni. Guardavo giù, i fuochi dei pastori, e pensavo: quelli stanno bene."]] },
        { id: 'sirrel', dice: [['', "Sirrel: So entrare senza fare rumore. Ma credo che domani il rumore sia tutto quello che abbiamo."]] },
        { id: 'ulmgar', dice: [['', "Ulmgar: Oggi uno mi ha dato la mano. Da stringere.\nMaerin: Te lo meriti.\nUlmgar: No. Però l’ho stretta.\nUlmgar: Era una mano ruvida, da falegname, credo. Non mi ha guardato. Mh. Ma non l'ha tirata via."], ['rivolta_vero', "Ulmgar: Una donna mi ha chiesto se il foglio l'avevo firmato davvero io.\nUlmgar: Le ho detto di sì. E lei mi ha dato lo stesso il bambino da visitare.\nMaerin: E tu l'hai visitato?\nUlmgar: Mi tremavano le mani, ma l'ho visitato. E poi ho visitato lei.\nUlmgar: Aveva una tosse vecchia, e nessuno le aveva mai chiesto da quanto. Le ho dato il tiglio."]] },
        { id: 'kessrin', dice: [['', "Kessrin: Il portone è di quercia, spesso otto dita. So dove mettere la carica.\nKessrin: Ah! L'ho visto montare, quel portone. Ho perfino dato un consiglio sui cardini.\nMaerin: Quanto fa male?\nKessrin: Al portone? Poco. A me, ogni volta."]] },
        { id: 'drusk', dice: [['', "Drusk: Domani è finita, e poi si torna a Brannoth.\nMaerin: Drusk…"], ['rivolta_tace', "Drusk: Ieri ne ho presi due, di quelli fatti di luce. Erano senza spine. Non scappavano.\nDrusk: Venivano avanti piano. Uno si è fermato davanti a me. Ho pensato: questo è scemo.\nMaerin: Non dirmelo.\nDrusk: Perché? È una bella notizia."]] },
        { id: 'tibbolt', dice: [['', "Tibbolt: Ho perso undici dei miei trenta.\nMaerin: Li ho visti sulla strada del mulino. Non correvano.\nTibbolt: No. Se ne sono andati con calma. Uno mi ha anche salutato, è stato gentile.\nTibbolt: Ha detto: scusa, capitano, io ho la casa. Gli ho dato il mio pane, per la strada."], ['rivolta_tace', "Tibbolt: Adesso ne ho cinquanta, e non so come si chiamano.\nTibbolt: Uno mi ha dato una medaglia. L'ha fatta con un tappo."]] },
        { id: 'wenlow', dice: [['', "Wenlow: Mi porto dietro solo bende e fili. Le parole le lascio a te."]] },
        { id: 'grubbok', dice: [['', "Grubbok: Ho regalato le pentole. Tutte.\nMaerin: Tu hai regalato qualcosa? Siediti, che ti sento la fronte.\nGrubbok: Dopo quello che hai detto l’altra sera, a venderle mi veniva da tossire."], ['rivolta_tace', "Grubbok: Vendute tutte! Anche quella buona!\nMaerin: Bene.\nGrubbok: Lo dici come se avessi mal di denti."]] },
        { id: 'nevrin', dice: [['', "Nevrin: In cima alla torre ci sono i miei vetri. Se li rompete, rompeteli voi. Io non ce la faccio."]] },
        { id: 'skarth', dice: [['', "Skarth: Domani entriamo dalla porta. Non l’avevamo mai fatto. Di solito passiamo sotto."], ['rivolta_tace', "Skarth: Stamattina, lungo la strada, ne abbiamo riconosciuti quattro. A terra.\nMaerin: Non sapevo che fossero dei tuoi.\nSkarth: Non l'hai chiesto. Hai detto: dopo.\nSkarth: Restiamo fino a dopo. Vogliamo vedere quando arriva. Kss."]] },
        { id: 'ommu', dice: [['', "Ommu: Alcuni adesso ci salutano. Uno ci ha chiesto il nome. Glieli abbiamo detti tutti. Si è seduto."]] },
        { id: 'thessik', dice: [['', "Thessik: Domattina io do il passo. Se corrono, cado per terra apposta, e qualcuno dovrà fermarsi."]] },
        { nome: 'Hanneth', sprite: '@hanneth', dice: [['', "Hanneth: Ne ho quattro, a casa. Li ho lasciati alla Nonna.\nMaerin: Perché sei venuta?\nHanneth: Perché un giorno mi chiederanno dov’ero.\nHanneth: Il grande me lo chiede già, ogni sera: e tu, mamma, quando c'era la tassa, dov'eri?\nHanneth: Ero a pagarla."], ['rivolta_vero', "Hanneth: Il più piccolo saluta la finestra. Quando torno a casa la saluto anch'io.\nMaerin: E se non risponde nessuno?\nHanneth: Lui dice che bisogna aspettare. Ha quattro anni.\nHanneth: Prima lo sgridavo. Adesso gli chiedo: come si fa?\nHanneth: Dice: con la mano aperta, e non ti arrabbi se ci mettono tanto."]] },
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
      { nome: 'Jorrin', sprite: '@jorrin', dice: [['', 'Scusami, Maerin. Mi avevi lasciato una sola cosa da fare. Riportala a casa, e giuro che non ti chiedo più un cambio.'], ['seconda_sera', 'Un batacchio di ferro, continuo a pensarci. Mia zia dice che con il ferro si fanno le zappe, e di lasciar perdere.'], ['a_casa', 'Tengo pulito il gancio. Quando torna, la campana, non deve trovare ragnatele.'], ['citta_difesa', 'Stanotte ho portato quaranta secchi. Ne ho rovesciati sei. Uno addosso a un soldato, quindi vale.'], ['rovi_in_citta', "Il cappotto ce l’avevo. L’avevo dato a un bambino. Emmerel questo non lo sapeva. Se l’avesse saputo, sarebbe rimasto dentro."], ['luce_difesa', 'Quello che cammina con il mio mantello mi ha detto buongiorno. Ho risposto. Poi mi sono seduto un attimo.']] },
      { nome: 'Nonna Yrsel', sprite: '@yrsel', dice: [['', 'Stasera ne ho contate sette e ho detto: sono sorda. Poi ho visto la Bruma nell’orto. Magari fossi sorda.'], ['seconda_sera', 'L’hanno piantato stamattina, quel lampione. Regalo del Reggente, per consolarci della campana. Io mi consolavo meglio con la campana.'], ['a_casa', 'Il campanile vuoto fa corrente. Ho messo due scialli e un gatto.'], ['sei_campane', 'Due sere fa sette, ieri sei. Se continua così, tra una settimana conto fino a niente.'], ['villaggio_salvo', 'Quelli di Brannoth dormono in casa mia. Russano in tre tonalità. Che bellezza.'], ['campana_presa', 'Una campana l’avete ripresa. Quelli di Brannoth, però, non li sento bussare.'], ['citta_difesa', 'Stanotte ho tirato una pentola a un corazziere. La pentola sta bene.'], ['rovi_in_citta', 'Oggi ho messo un piatto in più, per sbaglio. Poi l’ho lasciato.'], ['tregua', 'Coi soldi del Reggente rifaccio il tetto. Ho già scelto le tegole: le più care.']] },
      { nome: 'Pikkin', sprite: '@pikkin', dice: [['', 'Ho visto il carro! Uno dei soldati mi ha fatto ciao. I ladri fanno ciao?'], ['seconda_sera', 'Vieni a vedere! Il lampione nuovo si accende da solo! Ho aspettato un’ora per vedere come fa, e mi sono girato proprio in quel momento.'], ['a_casa', 'Da grande faccio il campanaro. O il lupo. Non ho deciso.'], ['drusk_con_noi', 'Drusk mi ha fatto tenere la scure! Con due mani. E lui teneva me.'], ['citta_difesa', 'Ho contato i soldati. Erano mille. Mamma dice nove.'], ['luce_difesa', 'Ommu mi ha chiesto a che cosa servono le tasche. Gli ho detto: per gli amici piccoli.'], ['luce_lasciata', 'Non ho voglia di parlare.'], ['guerra', 'Il messaggero mi ha dato un bottone. Dice che a lui non serve più.'], ['guerra e luce_lasciata', 'Il messaggero mi ha dato un bottone. L’ho messo dove c’era la luce.']] },
      { nome: 'Mastra Angrith', sprite: '@angrith', dice: [['', "Per staccare una campana ci vogliono quattro uomini, due ore e gli attrezzi giusti. Questi non erano ladri. Erano operai."], ['seconda_sera', 'Un batacchio di ferro, lungo un braccio? È per una campana grossa due volte la tua. Nella valle non ce n’è nessuna così. O mi sbaglio?'], ['a_casa', 'Una campana si fonde in un giorno e si accorda in un anno. Quelli della torre non hanno pazienza.'], ['bosco_tagliato', 'È arrivata legna di faggio dalla segheria. Vecchia, bellissima. Quando la metto nel fuoco, fischia.'], ['bosco_salvo', 'Dicono che alla segheria le seghe sono ferme. Resto senza legna, e non so se arrabbiarmi con te.'], ['kessrin_con_noi', 'La vostra fuochista mi ha sistemato il mantice. Non ditele che ho pianto.'], ['rovi_in_citta', 'Emmerel passava ogni mattina a chiedermi quanti chiodi avevo. Oggi li ho contati lo stesso, e non so a chi dirlo.'], ['cantiere_fucina', 'Senti che tiraggio, adesso! Questa fucina canta.'], ['sa_tutto', 'Tre colpi, dici? Mia madre li batteva sull’incudine a fine giornata. Vuol dire: tocca a te.']] },
      { nome: 'Lo Scrivano', sprite: '@scrivano', se: '!rovi_in_citta', dice: [['', 'Ho scritto «campana rubata». Il messo del Reggente mi ha fatto correggere: «prelevata». È la stessa campana che manca.'], ['seconda_sera', 'Ho segnato gli orti che stanotte sono finiti sotto la Bruma: nove. Quando le campane erano otto, segnavo zero.'], ['a_casa', 'Tengo il registro di chi manca. Preferirei tenere quello delle galline.'], ['ardreth_vista', 'La capitana ha pagato il pedaggio, uscendo dal ponte. L’unica in dodici anni. Non so in che colonna metterla.'], ['caduti', 'Ho scritto un nome a matita. A matita, capisci? Così si può cancellare.'], ['citta_difesa', 'Sai che ho una riga per te, ogni sera? «Maerin, ottava campana, suonata.» Sono nove anni di righe. Da quattro giorni ci metto un puntino.']] },
    ],
    // Il banco dei pegni. "se" come per la gente; ognuno si compra una volta sola.
    mercato: [
      { pegno: 'tazza', prezzo: 60 }, { pegno: 'sasso', prezzo: 90 },
      { pegno: 'scaglia', prezzo: 110, se: 'a_casa' }, { pegno: 'suole', prezzo: 140, se: 'a_casa' },
      { pegno: 'campanello', prezzo: 100, se: 'citta_difesa' }, { pegno: 'laccio', prezzo: 180, se: 'citta_difesa' },
      { pegno: 'dente', prezzo: 130, se: 'strada' }, { pegno: 'medaglia', prezzo: 240, se: 'strada' }, { pegno: 'fune', prezzo: 260, se: 'strada' },
      { pegno: 'specchietto', prezzo: 160, se: 'strada' }, { pegno: 'batacchio', prezzo: 220, se: 'strada' }, { pegno: 'guanto', prezzo: 320, se: 'strada' },
    ],
    // Che cosa dicono i compagni quando li incontri in piazza.
    compagni: [
      { id: 'haldrek', dice: [['', 'Ho controllato le porte due volte. La terza è per abitudine.'], ['a_casa', "Haldrek: Un giorno intero senza marciare. Non so che cosa farmene dei piedi.\nMaerin: Mettili a mollo.\nHaldrek: Ci ho provato. Nonna Yrsel ci ha buttato dentro le carote.\nHaldrek: Gli ho detto: sono i miei piedi. E lei: allora viene saporito.\nHaldrek: Non ho mangiato la minestra."], ['citta_difesa', "Haldrek: Facevano rumore davanti per entrare da dietro. Glielo insegnavo io, alla torre.\nHaldrek: Si chiama il tamburo e il coltello. Tre uomini gridano al cancello, e sei passano dall'orto.\nMaerin: Non è colpa tua.\nHaldrek: No. Però funzionava bene."], ['rovi_in_citta', "Haldrek: Lo Scrivano mi aveva chiesto l’altezza, ieri. Per il registro. Gli ho detto: scrivi «alto».\nHaldrek: Ha scritto «dice di essere alto».\nHaldrek: Ho riso. È l'ultima cosa che mi ha detto.\nHaldrek: Vorrei avergli dato la misura giusta."]] },
      { id: 'sirrel', dice: [['', 'Dormo sul tetto della fucina. È caldo, e nessuno bussa.'], ['a_casa', "Sirrel: Mi hanno dato un letto. Con le lenzuola.\nMaerin: Yrsel le stira. Non dirle che ci sei salita con gli stivali.\nSirrel: Non ci sono salita. Ho dormito per terra, lì accanto.\nSirrel: Però ho tenuto una mano sul materasso. Così non si offendeva nessuno."], ['citta_difesa', "Sirrel: Quel muro dipinto. Gli alberi erano giusti, sai? Dieci specie, una per una. Chi l’ha fatto ci viveva in mezzo."], ['rovi_in_citta', "Sirrel: A Brannoth erano diciannove, ha detto la bambina. Passavano davanti alle case come davanti agli alberi.\nSirrel: Questi le porte le hanno sfondate. Non sono la stessa cosa, Maerin.\nMaerin: Per chi stava dietro la porta, sì.\nSirrel: Lo so. È per questo che non lo dico ad alta voce."]] },
      { id: 'ulmgar', dice: [['', 'Ho finito le bende e quasi la pazienza. Siediti, che ti guardo quel taglio.'], ['a_casa', "Ulmgar: Hai dormito?\nMaerin: Un po’. Ho sognato di suonare, e la corda non finiva mai.\nUlmgar: Io ho sognato la vedova Orrin che rivoleva i soldi dell'unguento. Stanotte facciamo cambio."], ['citta_difesa', "Ulmgar: Uno dei feriti di Ardreth mi ha chiesto se sono un medico vero.\nUlmgar: Gli ho detto che quello vero è morto, e che io lo sostituisco da una vita.\nUlmgar: Si è lasciato cucire senza fiatare. Con i soldati funziona sempre: hanno più paura del sostituto."], ['rovi_in_citta', "Ulmgar: Con Emmerel giocavo a dama, il martedì. Segnava anche le partite.\nUlmgar: Trecentododici a centonovanta, per lui.\nUlmgar: Barava. Spostava la pedina con il mignolo e poi guardava il soffitto.\nMaerin: E tu perdevi apposta.\nUlmgar: Trecentododici volte. Non gli ho mai detto che me ne accorgevo.\nUlmgar: Adesso ho una dama, e nessuno che bari."]] },
      { id: 'drusk', dice: [['', 'Qui spaccano la legna per il verso sbagliato. Ho dovuto dirglielo. Adesso la spacco io.'], ['citta_difesa', "Drusk: Ho rifatto la porta nord. Più spessa.\nMaerin: Non te l’aveva chiesto nessuno.\nDrusk: Quando brucia una casa impari a guardare le porte.\nDrusk: Rovere, due dita in più. E il chiavistello l'ho messo in basso.\nDrusk: Eh. Così ci arriva anche un bambino."], ['rovi_in_citta', "Drusk: Erano già dentro, e io guardavo le mura. Come l’altra volta: guardavo il fuoco davanti.\nDrusk: Sentivo il rumore davanti e correvo lì. Sono grosso. Mi mettono sempre dove c'è rumore.\nMaerin: Hai portato fuori sei persone.\nDrusk: Sei, sì. Ma in quella strada ci abitavano in nove.\nDrusk: Gli altri tre li so per nome."]] },
      { id: 'kessrin', dice: [['', 'La vostra fucina tira bene. Angrith la tratta come una figlia: la sgrida e poi le dà da mangiare.'], ['a_casa', "Kessrin: Quei lampioni non hanno olio, né stoppino. Ne ho smontato uno.\nMaerin: E che cosa li accende?\nKessrin: Non lo so. Appena l'ho aperto si è messo a tremare tutto, e l'ho richiuso in fretta.\nKessrin: Io, che dal fuoco non scappo mai."], ['rovi_in_citta', "Kessrin: Ho acceso tutti i fuochi che potevo. Per i lupi basta. Quelli di stanotte ci passavano attraverso, piangendo.\nMaerin: Anche il soldato del carro l'ha detto. Piangevano.\nKessrin: Allora non sono matta. Non so come altro chiamarlo."]] },
      { id: 'tibbolt', dice: [['', 'Ho trovato lavoro alla mensa. Poi hanno assaggiato. Adesso sto alla porta.'], ['citta_difesa', "Tibbolt: Stanotte ho riconosciuto tre di quelli là fuori. Uno mi doveva dei soldi.\nMaerin: Te li ha ridati?\nTibbolt: Me li ha tirati.\nTibbolt: Tre rintocchi, dritti sull'elmo. Uno è rimasto incastrato nella visiera.\nTibbolt: Lo tengo. È il mio primo stipendio da disertore."], ['rovi_in_citta', "Tibbolt: Quando ho paura faccio una battuta. Stanotte ne ho fatte sette.\nMaerin: Hanno aiutato?\nTibbolt: L'ottava non mi è venuta."]] },
      { id: 'wenlow', dice: [['', 'Chi si è fatto fasciare da Ulmgar passi da me. Non ha sbagliato niente, voglio solo vedere come fa.'], ['citta_difesa', "Wenlow: Stanotte, in mezzo all’assedio, è nata una bambina. Terza casa a sinistra.\nMaerin: Come l’hanno chiamata?\nWenlow: Pace. Le ho detto di urlare lo stesso.\nWenlow: Il padre era sul muro con un forcone. Gliel'ho gridato da sotto.\nWenlow: Ha pianto, e non ha lasciato il posto."], ['rovi_in_citta', "Wenlow: Ho chiuso gli occhi a tre persone. I due lampionai avevano forse vent’anni.\nMaerin: Jorrin dice che non sapeva nemmeno come si chiamavano.\nWenlow: Nemmeno io. Ma ho trovato una lettera in una tasca. La spedisco io.\nWenlow: Comincia con «cara mamma, qui si mangia bene». Non ho letto oltre. Non era per me."]] },
      { id: 'grubbok', dice: [['', 'Ho messo una sbarra davanti alla locanda. Chi vuole la zuppa paga. Nonna Yrsel ha pagato con il mestolo, sulla testa.'], ['citta_difesa', "Grubbok: Ho venduto cipolle all’esercito che ci assediava.\nMaerin: Grubbok. Quelli ci tiravano le torce.\nGrubbok: Erano vecchie. Stamattina correvano piano, l’hai notato?"], ['rovi_in_citta', "Grubbok: Stanotte non ho fatto pagare nessuno.\nGrubbok: Entravano di corsa, con i bambini in braccio.\nGrubbok: Ho allungato la mano per abitudine. Poi l'ho usata per tenere il battente.\nMaerin: L’ho visto. Tenevi aperta la porta.\nGrubbok: Non dirlo in giro. Rovina il mestiere."]] },
      { id: 'nevrin', dice: [['', "Nevrin: Sto lontano dai lampioni. Ne ho soffiati quattrocento: se ne vedo uno storto mi viene voglia di smontarlo."], ['citta_difesa', "Nevrin: Ogni lampione che vedi, il vetro l’ho soffiato io. Li riconosco dal fondo.\nMaerin: Sono belli.\nNevrin: Costano una mucca l'uno! E questa piazza ne ha dieci.\nNevrin: Dieci mucche appese ai pali, e nessuno alza gli occhi.\nMaerin: Io li ho alzati.\nNevrin: Tu sei una persona di gusto. Il terzo da sinistra è il mio migliore."], ['rovi_in_citta', "Nevrin: Quelli di stanotte cercavano i lampioni. Hanno preso i due che li montavano.\nNevrin: Non hanno toccato le case. Sono andati dritti ai pali. Come chi sa dove tiene le sue cose.\nMaerin: Potevi esserci tu.\nNevrin: Fino a un mese fa, c’ero io."]] },
      { id: 'ardreth', dice: [['', "Ardreth: I miei feriti guariscono. Il vostro dottore è bravo, e il pane è buono. Non rendetemelo più difficile di così."], ['luce_difesa', "Ardreth: Quel coso con il mantello mi ha chiesto come si chiamava mio figlio.\nArdreth: Si è seduto davanti a me. A tre passi. Non ha chiesto altro.\nArdreth: Gliel’ho detto. L’ha ripetuto piano, tre volte. Come se volesse impararlo."], ['luce_lasciata', "Ardreth: Credevo che mi sarei sentita meglio, dopo.\nArdreth: Sono undici anni che aspetto di alzare quel martello. Avevo anche scelto le parole.\nArdreth: Non le ho dette.\nArdreth: Il bambino mi guarda come guardavo io la nebbia."]] },
      { id: 'ommu', dice: [['', "Ommu: Jorrin. Rivuole il mantello?\nOmmu: Ha le toppe. Le toppe sono dove uno ha già avuto freddo.\nMaerin: Dice che lo puoi tenere.\nOmmu: Tenere. Bella. Tenere per mano, tenere caldo, tenere a mente. Quante cose fa, una parola."], ['guerra', "Ommu: Andiamo alla torre?\nMaerin: Domani mattina.\nOmmu: Là ci sono tanti dei nostri. Li sentiamo. Parlano tutti piano, come chi è in castigo."], ['tregua', "Ommu: Andiamo alla torre? Con il vestito buono?\nMaerin: Siamo invitati.\nOmmu: Là ci sono tanti dei nostri. Li ha invitati tutti la stessa persona."]] },
    ],
  },
  // Tre dialoghi per coppia (uno per grado) e una riga per il finale.
  // Che cosa si dicono due compagni quando cenano insieme: poche battute, una per volta che si siedono vicini.
  cene: [
    { a: 'haldrek', b: 'maerin', testo: "Haldrek: Hai mangiato?\nMaerin: Sto mangiando. Mi stai guardando mangiare.\nHaldrek: Guardo se finisci. Ieri hai lasciato la crosta.\nMaerin: La crosta era bruciata.\nHaldrek: Era la parte migliore. L'ho finita io, per non offendere il cuoco.\nHaldrek: Il cuoco ero io." },
    { a: 'haldrek', b: 'maerin', testo: "Maerin: Che cos'è questa cosa nella zuppa?\nHaldrek: Una carota.\nMaerin: È grigia.\nHaldrek: Era una carota. Ha fatto tre giorni di marcia, come tutti noi.\nHaldrek: Mangia." },
    { a: 'haldrek', b: 'maerin', testo: "Maerin: Stasera cucino io.\nHaldrek: Tu sai fare una cosa sola, e si fa con una corda.\nMaerin: So fare le uova.\nHaldrek: Le hai fatte martedì. Ho ancora il guscio fra i denti.\nHaldrek: Dammi il mestolo." },
    { a: 'maerin', b: 'sirrel', testo: "Sirrel: Tu mastichi a tempo.\nMaerin: Non è vero.\nSirrel: Uno, due, tre, pausa. Uno, due, tre, pausa. Sembra la terza campana.\nMaerin: È la quarta. La terza è più svelta." },
    { a: 'maerin', b: 'sirrel', testo: "Maerin: Che cos'hai messo nel pane?\nSirrel: Ghiande. Tostate, poi pestate. Nel bosco si fa così.\nMaerin: Sa di armadio.\nSirrel: Mangio armadi da quando ho i denti. Guardali." },
    { a: 'maerin', b: 'ulmgar', se: '!strada', testo: "Ulmgar: Mastica piano, ragazza mia. Lo stomaco non ha i denti.\nMaerin: Me lo dici da quando ero alta così.\nUlmgar: E da quando eri alta così mandi giù intero. Ho pazienza. Prima o poi mastichi." },
    { a: 'maerin', b: 'ulmgar', se: '!strada', testo: "Maerin: Questa minestra sa di medicina.\nUlmgar: Ci ho messo la salvia. Fa bene alla gola.\nMaerin: Io non ho mal di gola.\nUlmgar: Infatti. Vedi che funziona?" },
    { a: 'maerin', b: 'ulmgar', se: 'strada', testo: "Ulmgar: Ti ho tenuto da parte il fondo della pentola. È quello che ti piace.\nMaerin: Mettilo lì.\nUlmgar: Si fredda.\nMaerin: Allora lo mangio freddo. Mettilo lì, ho detto." },
    { a: 'maerin', b: 'ulmgar', se: 'strada', testo: "Maerin: Hai messo la salvia.\nUlmgar: Poca. Se non la vuoi, domani non la metto.\nMaerin: Mettila. La gola ce l'ho ancora, anche se sono arrabbiata." },
    { a: 'haldrek', b: 'sirrel', testo: "Sirrel: Hai tagliato il formaggio in otto parti uguali.\nHaldrek: Siamo in quattro. Due a testa.\nSirrel: Hai usato il righello?\nHaldrek: Lo scudo. Ha il bordo dritto.\nHaldrek: Non toccarlo, è unto." },
    { a: 'haldrek', b: 'sirrel', testo: "Haldrek: Quello che cos'è?\nSirrel: Scoiattolo.\nHaldrek: Lo scoiattolo ha quattro zampe. Questo ne ha sei.\nSirrel: Erano due scoiattoli piccoli. Non fare domande e passami il sale." },
    { a: 'haldrek', b: 'ulmgar', se: '!strada', testo: "Ulmgar: Non mangiare così in fretta, che poi ti viene il bruciore.\nHaldrek: Alla torre avevamo sei minuti.\nUlmgar: Qui hai tutta la sera.\nHaldrek: Lo so, e non so che cosa farne. Di solito ricomincio dal pane." },
    { a: 'haldrek', b: 'ulmgar', se: 'strada', testo: "Haldrek: Passami il sale.\nUlmgar: Tieni. Ne metti troppo, per la tua età.\nHaldrek: Di quello che fa bene e che fa male, per un po', decido io.\nUlmgar: È giusto. Però ne metti troppo." },
    { a: 'ulmgar', b: 'sirrel', se: '!strada', testo: "Sirrel: Questi funghi li ho raccolti io. Controllali.\nUlmgar: Buono, buono, buono. Questo no.\nSirrel: Quello era la prova. Bravo.\nUlmgar: Un giorno la sbaglio, ragazza, e a tavola ci restiamo secchi in due." },
    { a: 'ulmgar', b: 'sirrel', se: 'strada', testo: "Ulmgar: Hai controllato i funghi, stasera?\nSirrel: Due volte. Da quando so che cosa scrivevi sui fogli, controllo tutto due volte.\nUlmgar: Fai bene.\nSirrel (ira): Non darmi ragione. Mangia." },
    { a: 'kessrin', b: 'sirrel', testo: "Kessrin: Ho fatto il pane sulle pietre. In teoria doveva gonfiarsi.\nSirrel: È piatto come una suola.\nKessrin: In pratica è una suola. Però guarda il fondo.\nSirrel: Bruciato giusto. Dammene due." },
    { a: 'maerin', b: 'drusk', testo: "Drusk: Formaggio?\nMaerin: È quello della capra che si chiama come me?\nDrusk: No. Quella non la mungo. Mi guarda.\nMaerin: Come ti guarda?\nDrusk: Come te quando sbaglio strada." },
    { a: 'ulmgar', b: 'drusk', testo: "Drusk: Ti ho tagliato la carne a pezzi piccoli.\nUlmgar: Ho ancora tutti i denti, giovanotto. Quasi.\nDrusk: Li ho fatti piccoli lo stesso. A Nyssel li faccio così.\nUlmgar: Nyssel è una bambina.\nDrusk: E li mangia tutti." },
    { a: 'haldrek', b: 'kessrin', testo: "Kessrin: Chi ha acceso questo fuoco? Fa più fumo che fiamma.\nHaldrek: Io. Come si è sempre fatto.\nKessrin (sorriso): Hai messo la legna grossa sotto. Si vede che la forgia la guardavi da fuori.\nHaldrek: Guardavo la porta. Mi pagavano per la porta." },
    { a: 'ardreth', b: 'haldrek', testo: "Ardreth: Il rancio si distribuisce per grado.\nHaldrek: Qui non ci sono gradi.\nArdreth: Allora per anzianità di servizio.\nHaldrek: Allora prima io. E mi prendo il pezzo con l'osso, capitana." },
    { a: 'ardreth', b: 'maerin', testo: "Maerin: Mangi in piedi.\nArdreth: Seduti si perde il quadro della situazione.\nMaerin: La situazione è una pentola di fagioli.\nArdreth: Sono fagioli sorvegliati.\nArdreth: Ricevuto. Mi siedo." },
    { a: 'maerin', b: 'ommu', testo: "Ommu: Questo si chiama zuppa?\nMaerin: Sì, zuppa. Non la mangi?\nOmmu: La guardiamo. Fa il fumo. Ci piace il fumo.\nMaerin: Allora tienila tu, la ciotola. A me si fredda e a voi fa compagnia." },
    { a: 'ardreth', b: 'ommu', testo: "Ommu: Tu mangi con il coltello in mano.\nArdreth: È il coltello del pane.\nOmmu: Il pane è finito.\nArdreth: Il coltello resta. Tu stai al tuo posto, e guarda la tua ciotola." },
    { a: 'haldrek', b: 'tibbolt', testo: "Tibbolt: Io i piatti li lavo domani.\nHaldrek: Domani li lavi con la crosta dentro.\nTibbolt: La crosta domani viene via da sola. È una tecnica.\nHaldrek: È la tecnica di uno che ha sempre avuto tre reclute a lavarglieli." },
    { a: 'grubbok', b: 'tibbolt', testo: "Grubbok: Due mestoli a testa. Il terzo costa.\nTibbolt: Costa quanto?\nGrubbok: Una cipolla. Da regolamento.\nTibbolt: Le cipolle le hai tutte tu.\nGrubbok: Appunto. È un regolamento fatto bene." },
    { a: 'wenlow', b: 'ulmgar', testo: "Wenlow: Chi ha salato la minestra?\nUlmgar: Io. Poco, per i reni di tutti.\nWenlow: I reni di tutti stanno benissimo. Dammi il sale.\nWenlow: E siediti, che mangi in piedi come un cavallo." },
    { a: 'wenlow', b: 'ulmgar', se: 'strada', testo: "Ulmgar: Non hai toccato il pane.\nWenlow: E tu non hai detto una parola a quella ragazza per tutta la cena.\nUlmgar: Mangia il pane, Wenlow.\nWenlow: Lo mangio. E domani ti siedi dal suo lato del fuoco, o ti ci porto io per un orecchio." },
    { a: 'nevrin', b: 'kessrin', testo: "Nevrin: Questo bicchiere è mio. Lo riconosco dal fondo.\nKessrin: È un bicchiere da osteria. Ce ne sono mille.\nNevrin: Novecento li ho soffiati io. Senti come suona.\nKessrin: Suona come un bicchiere. Versa, maestro, che ho sete." },
    { a: 'maerin', b: 'grubbok', testo: "Grubbok: Ho fatto il conto della cena. Sei rintocchi a testa.\nMaerin: Grubbok, il cibo l'abbiamo portato noi.\nGrubbok: Il conto è per il servizio. Ho portato le cipolle dal sacco alla pentola.\nMaerin: Ti pago in cipolle.\nGrubbok: Accetto. Sono le mie, ma accetto." },
    { a: 'wenlow', b: 'drusk', testo: "Wenlow: Drusk. Le mani.\nDrusk: Le ho lavate.\nWenlow: Le hai bagnate. Vai, e stavolta usa la cenere.\nDrusk: Ho trent'anni.\nWenlow: E le mani di uno di sei. Vai." },
    { a: 'maerin', b: 'thessik', testo: "Maerin: Vuoi sederti con noi?\nThessik: Sto in piedi. Se mi siedo, poi non mi rialzo.\nMaerin: C'è del brodo.\nThessik: Lo sento. Sa di un prato che conoscevo. Lasciami l'odore, e mangia tu." },
    { a: 'ghesk', b: 'ulmgar', testo: "Ghesk: Dottore. Questa roba fa bene al ginocchio?\nUlmgar: Sono lenticchie, sergente.\nGhesk: Allora no. Peccato.\nGhesk: Me ne dia un altro mestolo lo stesso. Fa bene al sergente." },
    { a: 'ghesk', b: 'haldrek', testo: "Ghesk: Ti ricordi la mensa della torre?\nHaldrek: Il lunedì cavolo. Il martedì il cavolo del lunedì.\nGhesk: Il mercoledì ti chiedevi dov'era finito il cavolo.\nHaldrek: Nella zuppa del giovedì. Passami il pane, che mi è tornato il sapore in bocca." },
    { a: 'maerin', b: 'skarth', testo: "Skarth: Tu mangi. Tre volte al giorno. Tutti i giorni.\nMaerin: Sì. Altrimenti cado.\nSkarth: Noi non cadiamo. Noi ci consumiamo.\nMaerin: Vuoi un posto vicino al fuoco, almeno?\nSkarth: Vicino no. Di fronte. Così ti guardiamo masticare." },
    { a: 'haldrek', b: 'sirrel', testo: "Sirrel: Hai lasciato l'ultimo pezzo.\nHaldrek: Non ho più fame.\nSirrel: Hai contato i pezzi e hai visto che a me ne toccava uno in meno.\nHaldrek: Hmpf. Mangialo, prima che cambi idea sul conto." },
    { a: 'maerin', b: 'kessrin', testo: "Kessrin: Ho cotto le mele nella brace. Dodici minuti, a occhio.\nMaerin: Sono nere.\nKessrin: Di fuori. Dentro sono perfette. Devi solo arrivarci.\nMaerin: Come con te.\nKessrin: Ah! Questa me la segno." },
    { a: 'maerin', b: 'sirrel', testo: "Sirrel: Dove vai con la ciotola?\nMaerin: A mangiare sul muretto. A quest'ora salivo, e seduta qui mi prudono le mani.\nSirrel: Allora vengo anch'io. Sul muretto si vede meglio chi arriva.\nMaerin: Non arriva nessuno.\nSirrel: Appunto. Voglio vederlo bene." },
    { a: 'kessrin', b: 'sirrel', testo: "Sirrel: Hai salato l'acqua prima che bollisse.\nKessrin: Così bolle più tardi, ma più calda. È una questione di gradi.\nSirrel: È una questione che ho fame.\nKessrin: Tre minuti, diceva mia madre. Vai a prendere altra legna." },
    { a: 'ulmgar', b: 'drusk', testo: "Ulmgar: Hai portato legna per un inverno. Ci fermiamo una notte.\nDrusk: Non so farne poca.\nUlmgar: Allora stasera mangiamo caldo fino all'ultimo boccone. Siediti, che ti scaldo anche il pane." },
    { a: 'ardreth', b: 'haldrek', testo: "Haldrek: Com'è il mio stufato, capitana?\nArdreth: Commestibile.\nHaldrek: Alla torre era un complimento.\nArdreth: Lo è ancora. Ne prendo dell'altro." },
    { a: 'maerin', b: 'drusk', testo: "Maerin: Ne vuoi ancora?\nDrusk: No.\nMaerin: Hai guardato la pentola tre volte.\nDrusk: Guardavo se ne restava per domani. Per gli altri.\nMaerin: Ne resta. Dammi la ciotola." },
    { a: 'haldrek', b: 'tibbolt', testo: "Tibbolt: Senti, ma la guardia stanotte chi la fa?\nHaldrek: Tu. Il secondo turno.\nTibbolt: Io ho appena mangiato. Con la pancia piena non vedo bene.\nHaldrek: Allora domani mangi dopo. Stanotte guardi lo stesso." },
    { a: 'grubbok', b: 'tibbolt', testo: "Tibbolt: Che cosa fai con quel foglio, a cena?\nGrubbok: Segno chi ha preso il pane due volte.\nTibbolt: Io l'ho preso tre volte.\nGrubbok: Lo so. Sei in cima alla lista. C'è il tuo nome scritto grosso." },
  ],
  legami: [
    { a: 'haldrek', b: 'maerin', dono: 'cinghia', testi: ["Haldrek: Tieni lo stocco come se dovesse scappare.\nMaerin: E se scappa?\nHaldrek: Scappa proprio perché lo stringi.\nHaldrek: Le cose che stringi troppo le perdi per stanchezza.\nHaldrek: Guarda le nocche. Sono bianche.\nHaldrek: Fra un'ora ti tremerà la mano, e non sarà paura. Sarà il polso che ha finito.\nMaerin: Sulla corda stringo così da nove anni.\nHaldrek: La corda pesa quanto una mucca e torna sempre su. Lo stocco no.\nHaldrek: Dammi qua.\nHaldrek: Ecco. Due dita tengono, tre accompagnano.\nHaldrek: Il mignolo non serve a niente, lascialo in pace.\nMaerin: Parliamo ancora di spade?\nHaldrek: Io parlo sempre di spade.", "Maerin: Lo stemma che hai grattato via dallo scudo era quello della torre.\nHaldrek: Sì. Ci ho fatto sei anni di guardia.\nHaldrek: Poi hanno cominciato a chiamare «bronzo» le campane.\nHaldrek: L'ho grattato con un chiodo, una notte intera.\nHaldrek: Viene via male. Sotto c'è ancora l'ombra, se sai dove guardare.\nMaerin: Io sapevo dove guardare. Sono anni che la vedo.\nMaerin: Della guardia me l'avevi detto. Del chiodo no.\nHaldrek: Uno che gratta via lo stemma è uno che è scappato.\nHaldrek: A uno così non dai le spalle in battaglia, e a me piaceva che me le dessi.\nHaldrek: Nessuno mi dava le spalle, là dentro. Si dormiva con la schiena al muro.\nMaerin: Te le do ancora.\nMaerin: Ma la prossima volta che c'è un'ombra sotto qualcosa, me lo dici tu.\nHaldrek: Va bene. Te lo dico io.", "Maerin: Ho paura di decidere male.\nMaerin: Agli altri non lo dico. Mi guardano come si guarda una che sa la strada.\nMaerin: Io conto i passi e spero.\nHaldrek: Decidi.\nHaldrek: Se è male, saremo in due a rimediare. Se è bene, dirò che era idea mia.\nMaerin: E se cado?\nHaldrek: Ho uno scudo largo. L'ho scelto apposta.\nHaldrek: Era in armeria, in fondo, dietro quelli buoni.\nHaldrek: Pesa il doppio e non para meglio. Il maestro d'armi mi ha chiesto per chi era.\nHaldrek: Gli ho detto che ancora non lo sapevo. Ed era vero.\nHaldrek: L'ho portato sei anni per nessuno.\nMaerin: Fai ancora quella cosa con le nocche. Quando dici una cosa che ti costa.\nHaldrek: Stringo troppo. E sono io che ti dico di stringere meno. Predico bene.\nMaerin: E adesso lo sai, per chi è?\nHaldrek: Lo so da un pezzo.\nHaldrek: E smetti di guardarmi le nocche, che mi vergogno."], epilogo: "Haldrek si fece dipingere uno stemma nuovo sullo scudo: una campana storta. L’aveva disegnata Maerin, e lui non disse mai che era storta." },
    { a: 'maerin', b: 'ulmgar', dono: 'bollitore', testi: ["Ulmgar: Bevi. È per i nervi.\nMaerin: Sa di prato, come sempre.\nUlmgar: È un prato. Bollito.\nUlmgar: Lo bevi da nove anni e ancora ti stupisci.\nUlmgar: C'è del tiglio, un po' di melissa, e il miele che mi resta.\nUlmgar: La tazza è sbeccata, bevi dall'altra parte.\nMaerin: Funziona?\nUlmgar: Hai smesso di tremare per dirmi che fa schifo.\nMaerin: Non ho detto che fa schifo.\nUlmgar: Mh. L'hai detto con il naso. Lo facevi già quando ti davo lo sciroppo.\nMaerin: Lo sciroppo faceva schifo davvero.\nUlmgar: Certo. Però sei ancora qui a dirmelo.", "Maerin: Com'era mia madre, quando suonava? Io da sotto non la sentivo bene.\nUlmgar: Suonava l'ottava, come te. Sempre con mezzo battito di ritardo.\nMaerin: Mi dicevano che era perfetta.\nUlmgar: Ti hanno mentito per gentilezza. Aspettava che l'eco della settima finisse.\nUlmgar: Diceva che interrompere è da maleducati.\nUlmgar: Veniva da me la sera, dopo. Si sedeva dove sei tu.\nUlmgar: Beveva da quella tazza, e mi diceva che era sbeccata.\nMaerin: Da questa? Me la dai da nove anni e non me l'hai mai detto.\nUlmgar: Se uno dice «questa era di tua madre», poi la tazza pesa.\nUlmgar: Volevo che bevessi tranquilla.\nMaerin: Pesa.\nMaerin: Va bene così. Dammene ancora.", "Ulmgar: Ho le mani vecchie, Maerin. Qualcuno dovrà imparare a cucire la gente.\nUlmgar: Stamattina ho versato mezza tisana fuori dalla tazza.\nUlmgar: Non l'ho detto a nessuno. Ho asciugato con la manica.\nMaerin: Io so solo suonare.\nUlmgar: È lo stesso mestiere. Ascolti dove manca qualcosa, e stai lì finché non torna.\nMaerin: E se non torna?\nUlmgar: Allora stai lì lo stesso. E il giorno dopo hai mal di schiena.\nMaerin: Dammi il bollitore. Stasera la tisana la faccio io.\nMaerin: Due cucchiai. E tu bevi dalla sbeccata, dall'altra parte.\nUlmgar: Ne hai messi tre.\nMaerin: Hai avuto una giornata lunga.\nUlmgar: Mh. Il bollitore però lo porto io, finché reggo.\nUlmgar: Tu impara a guardare l'acqua."], varianti: [{ se: 'strada', testi: ["Ulmgar: Ti ho lasciato lì una tazza. È tiglio.\nUlmgar: Se non la vuoi la bevo io, fredda, domattina.\nMaerin: Una volta la assaggiavi prima di darmela. Per farmi vedere che non era amara.\nUlmgar: Era amara. Facevo la faccia giusta.\nMaerin: Eri bravo, a fare la faccia giusta.\nUlmgar: Sì.\nMaerin: Stasera bevila tu, davanti a me.\nMaerin: Voglio vedere che faccia fai quando non reciti.\nUlmgar: Fa schifo, Maerin. Ho sbagliato la melissa.\nMaerin: Ecco. Questa te la credo.\nMaerin: Dammela.\nMaerin: La bevo lo stesso, ma non perché me l'hai fatta tu. Ho freddo.", "Maerin: Questa tazza era di mia madre.\nUlmgar: Sì. Beveva dall'altra parte, come te.\nMaerin: Me la dai da nove anni, e io pensavo che fosse una gentilezza.\nUlmgar: Lo era.\nMaerin: Era una cosa sua che tenevi tu. Come tutto il resto.\nUlmgar: Sì.\nMaerin: Ne hai messi tre, di cucchiai.\nUlmgar: Hai avuto una giornata lunga.\nMaerin: Non farlo più. Quanto è lunga la mia giornata lo decido io.\nUlmgar: Va bene. Quanti ne vuoi?\nMaerin: Due.\nMaerin: E la tazza, da stasera, sta nel mio zaino.", "Ulmgar: Ho le mani vecchie, Maerin. Stamattina ho versato mezza tisana fuori dalla tazza.\nMaerin: Me lo dici perché ti compatisca?\nUlmgar: Te lo dico perché qualcuno deve imparare a cucire la gente, e io non ho più il diritto di scegliere chi.\nMaerin: Wenlow cuce più in fretta di te.\nUlmgar: Anche Wenlow ha la sua età. Tu hai le dita di una che fa nodi da nove anni.\nMaerin: Da nove anni faccio nodi per quelli come te.\nUlmgar: Sì. Per questo lo chiedo a te, e non mi aspetto che tu dica di sì.\nMaerin: Fammi vedere il punto. Una volta sola.\nMaerin: E non parlare mentre lo fai.\nMaerin: Più piano. Ecco, così.\nMaerin: Il bollitore lo porto io, da stasera. Tu porta l'ago.\nUlmgar: Va bene.\nMaerin: E il quaderno delle erbe lo voglio leggere tutto.\nMaerin: Anche le pagine di quegli anni."] }], epilogo: "Ulmgar le lasciò il quaderno delle erbe. Sull’ultima pagina c’era scritto soltanto: mezzo battito, senza fretta." },
    { a: 'maerin', b: 'sirrel', dono: 'foglia', testi: ["Sirrel: Fai rumore quando cammini.\nMaerin: Sono una campanara.\nSirrel: Appunto. Ti sentono arrivare da tre secoli.\nSirrel: Appoggi il tallone come se piantassi un chiodo.\nSirrel: E hai qualcosa in tasca che batte. Che cos'è?\nMaerin: Un sasso. Lo passo da una tasca all'altra, per contare le sere.\nSirrel (ira): Tsk. Avvolgilo in una foglia di nocciolo, che è larga.\nSirrel: Così conti lo stesso e non lo sa tutta la valle.\nMaerin: Insegnami.\nSirrel: Lezione uno: smetti di chiederlo ad alta voce.", "Maerin: Tre passi, e nemmeno una foglia!\nSirrel: Una. Ma l'ho presa io al volo.\nSirrel: E il sasso non batte più. Brava.\nSirrel: Hai cambiato la foglia stamattina, l'ho visto.\nMaerin: Perché mi aiuti?\nSirrel: Quando ero nel bosco da sola contavo i rintocchi per non perdermi.\nSirrel: Eri tu, l'ottava. Ti devo qualche strada di casa.\nSirrel: Una volta ha nevicato due giorni. Non vedevo le mie mani.\nSirrel: Ho camminato dritta verso il suono e sono arrivata al fosso di Hobrik.\nMaerin: Non lo sapevo. Lassù pensavo di suonare per le case.\nSirrel (sorriso): Suonavi anche per una scema sotto un abete. Non darti arie, no?", "Sirrel: Se un giorno non ci saranno più sere da contare, che cosa conterai?\nMaerin: Le frecce che ti restano. Così so quando venire a riprenderti.\nSirrel: Ne tengo sempre una da parte.\nMaerin: Per i nemici?\nSirrel: Per avere una scusa per tornare.\nSirrel: Non so dirle, queste cose. Io so dire dove passa la volpe.\nSirrel: Ma se parto, e prima o poi parto, voglio che qualcuno conti.\nMaerin: Tieni. È il sasso. Ha ancora la foglia.\nSirrel: È tuo. Ti serve.\nMaerin: Me lo riporti. Così le scuse sono due.\nSirrel: Pesa. Batterà contro la faretra a ogni passo.\nMaerin: Meglio. Così ti sento arrivare."], epilogo: "Sirrel ripartì tre volte e tre volte tornò, sempre con una freccia sola nella faretra." },
    { a: 'haldrek', b: 'ulmgar', dono: 'chiave', testi: ["Ulmgar: Togli l'armatura, devo vedere quella spalla.\nHaldrek: Sta bene.\nUlmgar: Invece parla. Ha appena scricchiolato una frase intera.\nHaldrek: E che cosa dice?\nUlmgar: Che sei un testone.\nUlmgar: Siediti sullo sgabello. Sì, quello basso.\nUlmgar: Io non arrivo più a una spalla così in alto, e non ho intenzione di salire su una cassa.\nHaldrek: È uno sgabello da mungere.\nUlmgar: È l'unico che ho.\nUlmgar: Ci si sono seduti un fabbro, due partorienti e un vitello. Reggerà anche te.", "Haldrek: Quanti ne hai persi, tu?\nUlmgar: Di pazienti? Li ricordo tutti.\nUlmgar: Ma ogni sera, prima di dormire, ne ripeto uno guarito.\nUlmgar: Per nome, e con il male che aveva. Il figlio del mugnaio, la gamba.\nUlmgar: La vedova Orrin, la febbre.\nUlmgar: Altrimenti mi restano solo gli altri.\nHaldrek: Io mi ricordo quelli a cui ho chiuso una porta in faccia.\nHaldrek: Era il mio turno. Di quelli a cui l'ho aperta non ho un elenco.\nUlmgar: Comincialo. Ti presto il primo nome.\nHaldrek: A chi tocca, stasera?\nUlmgar: A una spalla. Parla troppo, ma si muove di nuovo.\nHaldrek: Hai visto che mi sono seduto sullo sgabello basso? E non me l'avevi chiesto.\nUlmgar: Ho visto. Lo metto nell'elenco.", "Haldrek: Quando sarà finita, aprirò una locanda. Porte larghe, niente gradini.\nUlmgar: Perché niente gradini?\nHaldrek: Perché hai le ginocchia di un secolo fa. Dove credevi che ti mettessi, in cantina?\nUlmgar: Mh. Non ho mai detto che ci vengo.\nHaldrek: Non te l'ho chiesto. Ti ho detto come saranno le porte.\nHaldrek: Non so chiedere. Alla torre non si chiedeva, si assegnava.\nHaldrek: Ti assegno un tavolo. Quello vicino al fuoco.\nUlmgar: E su che cosa mi siedo, al tavolo vicino al fuoco?\nHaldrek: Lo sgabello ce l'ho già. Me lo sono fatto dare da te l'altro giorno, con una scusa.\nUlmgar: Avevi detto che ti serviva per pulirti gli stivali.\nHaldrek: Era la scusa.\nHaldrek: Gli ho allungato le gambe di un palmo. Così ti alzi senza bestemmiare."], varianti: [{ se: 'strada', testi: ["Ulmgar: Togli l'armatura, devo vedere quella spalla.\nHaldrek: Sta bene.\nUlmgar: Scricchiola. La sento da qui.\nHaldrek: Tu senti tutto, dottore. Poi per quarant'anni non dici niente.\nUlmgar: Sì.\nUlmgar: La spalla però te la dico subito: è uscita di un dito.\nUlmgar: Siediti sullo sgabello, quello basso.\nHaldrek: Mi siedo perché la spalla è mia. Non perché me lo dici tu.\nUlmgar: Va bene anche così. Fermo. Conta fino a tre.\nHaldrek (ira): Ahia! Avevi detto tre!\nUlmgar: Ho detto di contare. Non ho detto che aspettavo.\nHaldrek: Hmpf. Almeno questa bugia è durata poco.", "Haldrek: Quanti ne hai persi, tu?\nUlmgar: Di pazienti? Li ricordo tutti.\nUlmgar: Ogni sera, prima di dormire, ne ripeto uno guarito.\nHaldrek: E la madre di Maerin? In quale elenco sta?\nUlmgar (dolore): In nessuno dei due.\nUlmgar: Non l'ho curata e non l'ho persa. L'ho scritta su un foglio.\nHaldrek: Io alla torre ho chiuso porte per sei anni. Mi dicevano: è il tuo turno.\nHaldrek: Tu non avevi nemmeno un turno.\nHaldrek: Avevi una penna, e la sera andavi a cena da sua figlia.\nUlmgar: Sì. Non cercarmi una parola buona, che non c'è.\nUlmgar: L'ho cercata io per nove anni.\nHaldrek: Non la cerco. Volevo sentirtelo dire senza «mh» davanti.\nHaldrek: A chi tocca stasera, nell'elenco dei guariti?\nUlmgar: A una spalla. Parla troppo, ma si muove di nuovo.\nHaldrek: Ripetila.\nHaldrek: E dopo di' anche il nome di lei. Tutte le sere.", "Haldrek: Quando sarà finita, aprirò una locanda. Porte larghe, niente gradini.\nUlmgar: Perché niente gradini?\nHaldrek: Per le tue ginocchia.\nHaldrek: L'avevo deciso prima di sapere. Non ho cambiato il progetto.\nUlmgar: Potresti. Nessuno ti direbbe niente.\nHaldrek: Ci ho pensato due notti. Mi dicevo: gli metto tre gradini, e alti.\nHaldrek: Poi ho pensato a chi ti porterebbe la zuppa, a casa tua. Nessuno.\nHaldrek: E lei lo verrebbe a sapere, e ci starebbe male.\nUlmgar: Non farlo per lei.\nHaldrek: Lo faccio per me.\nHaldrek: Uno che ha taciuto lo voglio seduto dove lo vedo. Vicino al fuoco.\nUlmgar: E su che cosa mi siedo?\nHaldrek: Sul tuo sgabello. Gli ho allungato le gambe di un palmo.\nHaldrek: Non è un regalo. È che così ti alzi da solo.\nHaldrek: Questa è la chiave. La porta ancora non c'è.\nHaldrek: Quando ci sarà, tu bussi lo stesso."] }], epilogo: "La locanda di Haldrek non aveva gradini. Ulmgar si lamentò per anni della zuppa, ogni sera, dallo stesso tavolo." },
    { a: 'ulmgar', b: 'sirrel', dono: 'benda', testi: ["Ulmgar: Queste bacche dove le hai trovate?\nSirrel: Dove il cinghiale non le mangiava.\nUlmgar: Molto saggio, il cinghiale. Sono veleno.\nSirrel: Lo so. Volevo vedere se lo sapevi ancora.\nUlmgar: E se me lo fossi scordato?\nSirrel: Avrei cercato un altro dottore.\nSirrel: Uno che si scorda la belladonna non mi mette le mani addosso.\nUlmgar: Mh. Giusto. Adesso però tocca a me.\nUlmgar: Quel graffio sul braccio l'hai lavato con l'acqua del fosso.\nSirrel: Come lo sai?\nUlmgar: Dal colore. Siediti.\nUlmgar: Ho una pomata che puzza, e una benda pulita. La benda poi me la riporti.", "Sirrel: Non mi piace quando mi curi.\nUlmgar: Fa male?\nSirrel: No. È quello il problema. Mi ci abituo.\nSirrel: Nel bosco se ti tagli ci sputi sopra e cammini.\nSirrel: Nessuno ti chiede com'è andata. Tu invece me lo chiedi. Due volte al giorno.\nUlmgar: Abituarsi a non soffrire non è un vizio, ragazza.\nSirrel: Per te.\nSirrel: Io poi torno su un albero, e lassù non c'è nessuno con la benda.\nUlmgar: La benda è ancora la stessa, vedo. L'hai lavata.\nSirrel: L'ho lavata. E non te la riporto. Mi serve.\nUlmgar: Tienila. Ne ho altre. Era quello che volevo sentire.", "Sirrel: Ti ho raccolto un sacco di quelle radici amare. È per la tua scorta.\nUlmgar: È il lavoro di tre giorni.\nSirrel: Due. Il terzo ho dormito sotto un albero, senza svegliarmi a ogni rumore.\nSirrel: Non mi succedeva da quando avevo dieci anni.\nSirrel: Mi sono svegliata con il sole in faccia e una formica sul naso.\nSirrel: La paura mi è venuta dopo, a pensarci.\nUlmgar: Allora la medicina funziona.\nSirrel (sorriso): Non era la medicina. Era che sapevo dove tornare a farmi sgridare, no?\nUlmgar: Mh.\nSirrel: Di' qualcosa, che non lo ripeto.\nUlmgar: Il sacco è legato con la mia benda. Me ne sono accorto subito.\nUlmgar: Sto cercando di non piangere su delle radici, ragazza.\nUlmgar: Tienila, quella benda. Il nodo è il mio, e io non te l'ho mai insegnato."], varianti: [{ se: 'strada', testi: ["Ulmgar: Queste bacche dove le hai trovate?\nSirrel: Dove il cinghiale non le mangiava.\nUlmgar: Molto saggio, il cinghiale. Sono veleno.\nSirrel: Volevo vedere se me lo dicevi.\nUlmgar: Perché non dovrei dirtelo?\nSirrel (ira): Tsk. Perché sai un sacco di cose, vecchio, e ne dici poche.\nUlmgar: Mh. Giusto.\nUlmgar: Allora ti dico anche questa: quel graffio l'hai lavato con l'acqua del fosso.\nSirrel: Come lo sai?\nUlmgar: Dal colore. Siediti. Ho una pomata che puzza, e una benda pulita.\nSirrel: Mi siedo. Prima però mi dici che cosa c'è nella pomata.\nSirrel: Tutto. Anche quello che secondo te non mi serve sapere.", "Sirrel: Non mi piace quando mi curi.\nUlmgar: Fa male?\nSirrel: No. È quello il problema. Mi ci ero abituata.\nSirrel: Nel bosco se ti tagli ci sputi sopra e cammini. Nessuno ti chiede com'è andata.\nSirrel: Tu me lo chiedevi due volte al giorno.\nSirrel (dolore): Mi chiedevi del braccio, e intanto sapevi che cos'erano le luci fra i miei alberi.\nUlmgar: Sì. Lo sapevo.\nSirrel: Io ci ho dormito accanto otto anni.\nSirrel: Mi sarebbe bastata una parola tua, per non sentirmi matta.\nUlmgar: Non eri matta, ragazza. Eri l'unica che aveva capito giusto.\nSirrel: Dovevi dirmelo allora. Adesso mi serve a poco.\nUlmgar: La benda è ancora la stessa, vedo. L'hai lavata.\nSirrel: L'ho lavata. E non te la riporto.\nSirrel: È l'unica cosa tua che non mi ha mai detto una bugia.", "Sirrel: Ti ho raccolto un sacco di quelle radici amare. È per la tua scorta.\nUlmgar: È il lavoro di tre giorni. Non me lo merito.\nSirrel: No. Ma i feriti non hanno colpa di chi li cura, no?\nSirrel: Due giorni, comunque.\nSirrel: Il terzo ho dormito sotto un albero, senza svegliarmi a ogni rumore.\nSirrel: Mi sono svegliata arrabbiata con te. Poi mi sono accorta che ero arrabbiata da ferma, senza scappare.\nSirrel: Non mi succedeva da quando avevo dieci anni.\nUlmgar: Resta arrabbiata quanto ti serve. Io non mi sposto.\nSirrel: Ecco. È per quello che ci riesco.\nUlmgar: Il sacco è legato con la mia benda.\nSirrel (sorriso): Lo so, l'ho legato io. Tsk. Non fare quella faccia.\nUlmgar: Tienila, quella benda.\nUlmgar: Il nodo però rifallo tu. Il mio ha tenuto chiuse troppe cose."] }], epilogo: "Nell’orto di Ulmgar crebbero erbe che nessun libro nominava. Sirrel le aveva chiamate tutte con nomi di cinghiali." },
    { a: 'kessrin', b: 'sirrel', dono: 'arcostorto', testi: ["Kessrin: Hai ancora il mio arco?\nSirrel: Era mio. Te l'avevo prestato.\nKessrin: E io l'ho rotto, e te ne ho fatto uno nuovo.\nSirrel: Me ne sono accorta. Tira a sinistra.\nKessrin: Perché l'ho piegato sul fuoco di mia madre, che scaldava più da una parte.\nSirrel: Si poteva raddrizzare.\nKessrin: Avevo dieci anni e mi sembrava già un miracolo che non fosse bruciato.\nKessrin: E lo usi ancora.\nSirrel: Ho imparato a mirare a destra.", "Sirrel: Sei andata via senza dire niente.\nSirrel: Una mattina la tua porta era chiusa.\nSirrel: Tua madre mi ha dato una pagnotta e ha detto: «È alla torre». Come se tu fossi al mercato.\nKessrin: Se te l'avessi detto mi avresti fermata.\nSirrel: Sì.\nKessrin: E avresti avuto ragione. Era quello che non volevo sentire.\nKessrin: Mi offrivano un forno grande, il carbone buono, gente che mi chiamava «mastra».\nKessrin: Io volevo crederci, almeno per un inverno.\nSirrel: Ho tirato con il tuo arco per sei anni. A destra.\nSirrel: Ogni volta pensavo: questa scema ha piegato pure me.\nKessrin: E hai preso qualcosa?\nSirrel: Tutto. Tsk. È questo che mi fa rabbia.", "Kessrin: Ho costruito un forno. Piccolo. Non brucia niente, a parte il pane.\nSirrel: Il pane lo bruci sempre.\nKessrin: Solo il fondo. È la parte che piace a te.\nSirrel: Te lo sei ricordato.\nKessrin: Mi ricordo tutto, è il mio guaio.\nKessrin: Mi ricordo anche l'arco. Dammelo.\nSirrel: Perché?\nKessrin: Lo raddrizzo. Adesso lo so fare. Un'ora sul vapore, e tirerà dritto.\nSirrel: No.\nSirrel: Se tira dritto sbaglio tutto. Ho sei anni di mira storta nel braccio.\nSirrel: Lascialo com'è.\nKessrin: Allora ti ho rovinata davvero.\nSirrel: Mi hai fatta così.\nSirrel: E adesso dammi il fondo del pane.\nKessrin: Prendi almeno la corda. Te l'ho intrecciata nuova.\nKessrin: Quella, in teoria, può essere dritta."], epilogo: "Il forno di Kessrin aprì all’alba, ogni giorno. La prima pagnotta, bruciata sotto, non era mai in vendita." },
    { a: 'maerin', b: 'drusk', dono: 'campanaccio', testi: ["Drusk: Comandi come una che chiede scusa.\nMaerin: Mi dispiace.\nDrusk: Ecco.\nMaerin: Come dovrei comandare?\nDrusk: Allo stesso modo. Ma senza scusarti con me, che ti seguo già.\nDrusk: Mio padre diceva «tira» e tu tiravi. Non era cattivo. È che l'albero non aspetta.\nMaerin: Io ho sempre comandato una corda. La corda non si offende.\nDrusk: Nemmeno io.\nDrusk: Mangia. È formaggio di capra. Duro, ma è della mia.", "Maerin: Ti pesa stare qui, invece che al villaggio?\nDrusk: Al villaggio taglio legna. Qui taglio la strada a chi lo brucia. Sempre una scure è.\nDrusk: Mi pesa la sera. A quell'ora Nyssel mi chiede se ho chiuso il recinto.\nDrusk: Qui non me lo chiede nessuno, e io lo chiudo lo stesso, nella testa.\nMaerin: Io a quell'ora salivo. Adesso mi ritrovo con le mani in aria e non so perché.\nMaerin: Mi insegni quel colpo dall'alto?\nDrusk: Prima mangia. Pesi quanto il manico.\nMaerin: È ancora il formaggio di ieri?\nDrusk: È sempre quello. Ne ho una forma. La finisco quando torno, ecco.", "Drusk: Mia sorella ha chiamato la capra come te.\nMaerin: La capra si chiama Maerin?\nDrusk: È testarda e suona a ogni passo.\nDrusk: È un onore. Quella capra decide per tutti.\nDrusk: Nyssel voleva chiamarla Fiocco.\nDrusk: Il tuo nome gliel'ho detto io. Non lo sa nessuno.\nMaerin: Perché?\nDrusk: Perché quando ho bruciato il tetto di tutti, tu non mi hai chiesto niente.\nDrusk: Mi hai detto: tieni quella porta.\nDrusk: Uno che ha sbagliato così vuole una porta da tenere.\nDrusk: Questo è l'ultimo pezzo della forma. Lo tenevo per quando sarei tornato.\nMaerin: Drusk, allora è tuo.\nDrusk: Mangia. Vuol dire che un po' sono tornato."], epilogo: "A Brannoth la capra Maerin guidò il gregge per undici anni. Maerin, quella vera, andava a trovarla ogni primavera." },
    { a: 'ulmgar', b: 'drusk', dono: 'scurepadre', testi: ["Drusk: Non mi servono erbe. Ho la barba.\nUlmgar: La barba non ferma il sangue.\nDrusk: La tua sì. Ci si perde dentro.\nUlmgar: Siediti, spiritoso.\nUlmgar: E metti un ceppo sul fuoco, già che sei in piedi.\nUlmgar: Mi serve l'acqua calda, e io un ceppo così non lo alzo più.\nDrusk: Questo? È un ramo.\nUlmgar: Per te. Per me è un albero. Mh. Fermo con quel braccio.", "Ulmgar: Chi ti ha insegnato a fasciare così?\nDrusk: Le capre. Si agitano meno dei soldati.\nUlmgar: È una buona fasciatura.\nUlmgar: Stretta sopra, lenta sotto.\nUlmgar: Io ci ho messo due anni a impararla, e avevo un maestro.\nUlmgar: Tu avevi una capra.\nDrusk: Lo dirò alla capra.\nDrusk: Intanto ti ho spaccato la legna. È qui dietro. L'ho fatta piccola, così la alzi.\nUlmgar: Non te l'avevo chiesto.\nDrusk: Nemmeno io ti avevo chiesto la pomata.", "Drusk: Mio padre aveva una barba come la tua. Se l'è preso la Bruma, una sera, prima ancora che finissero di suonare.\nDrusk: Era andato a chiudere le bestie. Ha detto: metti un ceppo, che torno.\nDrusk: L'ho messo. Poi un altro. Ho finito la catasta, quella notte.\nUlmgar: Quanto tempo fa?\nDrusk: Otto anni. Io ne avevo ventidue, Nyssel era in fasce.\nDrusk: Da allora un fuoco che si spegne non lo guardo.\nUlmgar: Io non posso essere lui, Drusk.\nDrusk: No. Ma puoi restare seduto qui finché il fuoco non si spegne.\nUlmgar: Metti un altro ceppo, allora.\nUlmgar: No, aspetta. Dallo a me. Quello piccolo... Ecco.\nUlmgar: Stasera lo metto io, e tu lo guardi spegnersi. Io resto seduto qui.\nDrusk: Eh.\nDrusk: Questa scure era sua. Non l'ho mai affilata, per non consumarla.\nUlmgar: Dammi la pietra. Io la tengo ferma, e tu affili."], varianti: [{ se: 'strada', testi: ["Drusk: Non mi servono erbe. Ho la barba.\nUlmgar: La barba non ferma il sangue.\nDrusk (ira): E tu che cosa fermi?\nDrusk: Quarant'anni, e hai fermato solo la lingua.\nUlmgar: Sì. Siediti lo stesso. Il tuo braccio non c'entra con me.\nDrusk: Eh.\nUlmgar: Metti un ceppo sul fuoco, già che sei in piedi.\nUlmgar: Mi serve l'acqua calda, e io un ceppo così non lo alzo più.\nDrusk: Lo metto. Per l'acqua. Non perché me lo chiedi con quella voce da nonno.\nUlmgar: È l'unica che ho. Mh. Fermo con quel braccio.", "Ulmgar: Chi ti ha insegnato a fasciare così?\nDrusk: Le capre. Si agitano meno dei soldati. E non nascondono niente.\nUlmgar: È una buona fasciatura. Stretta sopra, lenta sotto.\nDrusk: Non farmi i complimenti. Mi viene voglia di crederti, e poi mi arrabbio.\nUlmgar: Allora te lo dico male: è una fasciatura da capra. Tiene.\nDrusk: Ecco. Così va.\nDrusk: Intanto ti ho spaccato la legna. È qui dietro. L'ho fatta piccola, così la alzi.\nUlmgar: Non te l'avevo chiesto.\nDrusk: No. E io non ti ho perdonato.\nDrusk: La legna è un'altra cosa. Un vecchio al freddo non serve a nessuno.", "Drusk: Mio padre aveva una barba come la tua. Se l'è preso la Bruma, una sera, prima ancora che finissero di suonare.\nDrusk: Era andato a chiudere le bestie. Ha detto: metti un ceppo, che torno.\nDrusk: Ho finito la catasta, quella notte.\nDrusk: Avevo ventidue anni.\nDrusk: E tu lo sapevi già, che cosa c'era là fuori.\nUlmgar (dolore): Sì. Lo sapevo da prima che tu nascessi.\nDrusk: Io per tutti questi anni ho odiato una bestia che non c'era.\nUlmgar: Non posso ridartelo. Non so nemmeno dirti se è ancora là, in mezzo agli altri.\nDrusk: Non te l'ho chiesto.\nDrusk: Stai seduto, però, finché il fuoco non si spegne. Quello lo puoi fare.\nUlmgar: Dammi il ceppo. Quello piccolo... Ecco. Stasera lo metto io.\nDrusk: Eh.\nDrusk: Questa scure era sua. Non l'ho mai affilata, per non consumarla.\nDrusk: Tieni ferma la pietra, che affilo io.\nDrusk: E intanto mi dici tutto quello che sai di loro. Piano, che non mi taglio."] }], epilogo: "Ogni inverno Drusk portava a Ulmgar un carro di legna, e si fermava finché non era finita." },
    { a: 'haldrek', b: 'kessrin', dono: 'fibbia', testi: ["Kessrin: Haldrek. Il tuo nome lo conoscevo da prima di conoscere te.\nHaldrek: Da chi?\nKessrin: Da uno spallaccio. Era appeso nel magazzino della torre, con il nome inciso sotto.\nKessrin: Uno solo. L'altro non l'hanno mai trovato.\nHaldrek: L'altro ce l'ho addosso.\nKessrin: Lo vedo. Legato con lo spago.\nHaldrek: Sono uscito di fretta.\nKessrin: Ci sono passata davanti per tre anni, a prendere il carbone.\nKessrin: Mi chiedevo che faccia avesse uno che scappa con uno spallaccio solo.\nHaldrek: Questa.\nKessrin: Me l'aspettavo più arrabbiata.\nKessrin: È una fibbia da due soldi, quella. E nessuno te l'ha mai rifatta.", "Kessrin: Come si fa a smettere di sentirsi in colpa?\nHaldrek: Non lo so. Io intanto porto pesi.\nHaldrek: Quando arrivo a sera, la colpa è stanca anche lei.\nKessrin: E la mattina?\nHaldrek: La mattina c'è chi ha bisogno di una mano. Di solito basta.\nKessrin: A me non basta. Io so quanto bruciava ogni cosa che ho acceso. Lo so in libbre.\nHaldrek: Io so il rumore di ogni porta che ho chiuso. Non te lo dico per fare a gara.\nHaldrek: Ti dico che ieri mi si è slacciato lo spallaccio in mezzo alla strada, e tu l'hai preso al volo.\nHaldrek: Stamattina la colpa pesava uguale. Ma avevo lo spallaccio.\nKessrin: È un modo molto lungo per dire grazie.\nHaldrek: Hmpf. È quello che ho.", "Kessrin: Ho rifuso la tua vecchia placca. Quella del cinturone, con la torre sopra.\nHaldrek: L'avevo buttata.\nKessrin: L'ho raccolta io. Adesso è una fibbia.\nKessrin: Tiene su qualcosa, invece di pesare.\nKessrin: Per lo spallaccio. Non potevo più vederlo, quello spago.\nKessrin: L'ho fusa di notte, su un fuoco da campo, e mi sono bruciata due dita.\nKessrin: È la prima cosa che fondo da quando ho lasciato la torre.\nKessrin: Avevo giurato di no.\nHaldrek: Fammi vedere le dita.\nKessrin: Guarda la fibbia, piuttosto.\nHaldrek: Mi sta larga.\nKessrin: Allora mangia di più.\nHaldrek: La tengo così. Se si slaccia ancora, so a chi chiedere."], epilogo: "Con il bronzo dei cannoni mai finiti Kessrin e Haldrek fusero cento campanelli, uno per ogni porta della valle." },
    { a: 'ardreth', b: 'haldrek', dono: 'gavetta', testi: ["Ardreth: Nel rapporto c'era scritto: Haldrek, disperso in servizio.\nHaldrek: Chi l'ha scritto?\nArdreth: Io.\nArdreth: «Disertore» resta sulla porta della famiglia per tre generazioni.\nHaldrek: Non ho famiglia.\nArdreth: Non lo sapevo. Per questo ho scritto «disperso».\nArdreth: Ho tenuto anche la tua gavetta, quella con il manico storto. In magazzino volevano fonderla.\nHaldrek: Perché?\nArdreth: Un disperso può tornare, e gli serve una gavetta.\nArdreth: È nel regolamento, se lo leggi come dico io.", "Haldrek: Tieni la guardia troppo alta.\nArdreth: Protegge il viso.\nHaldrek: E scopre il ginocchio.\nArdreth: Ollin mi arrivava al ginocchio.\nArdreth: È un'abitudine: lo spazio lì lo lascio libero.\nArdreth: Si attaccava alla gamba quando rientravo. Con tutte e due le braccia.\nArdreth: Non ho più abbassato lo scudo da quella parte.\nHaldrek: Allora ti copro io da quel lato.\nHaldrek: Non te la correggo. Mi metto a sinistra, un passo indietro.\nHaldrek: Lo spazio resta libero e nessuno ci entra.\nArdreth: Ricevuto.\nArdreth: Stasera mangi dalla tua gavetta. L'ho portata. Il manico è ancora storto.", "Ardreth: Perché te ne sei andato, quella notte?\nHaldrek: Mi avevano dato un ordine facile. Troppo facile, per come mi tremavano le mani.\nHaldrek: Ho posato la gavetta sulla branda, piena.\nHaldrek: Non si lascia il rancio. Ho pensato: così capiscono che non torno.\nArdreth: L'ho trovata io. Era fredda. Ho capito, e ho scritto «disperso».\nArdreth: E io? Di ordini facili ne ho eseguiti cento.\nHaldrek: Le hai guardate, le tue mani?\nArdreth: Comincio adesso.\nArdreth: Tremano.\nArdreth: Non l'avevo mai visto. Le tenevo sempre su qualcosa.\nHaldrek: Qui c'è della minestra calda. Tienila con tutte e due.\nArdreth: È la tua gavetta.\nHaldrek: Stasera è di chi ha le mani che tremano."], epilogo: '' },
    { a: 'ardreth', b: 'maerin', dono: 'lamacapitana', testi: ["Ardreth: Sei l'unica che mi abbia mai mandata via da un ponte con garbo.\nMaerin: Ti ho colpita con una spada.\nArdreth: Con garbo.\nArdreth: Hai colpito e poi hai guardato se mi rialzavo.\nArdreth: Si vede, da sotto l'elmo. Gli altri guardano già il prossimo.\nMaerin: Hai perso un guanto, quel giorno. L'ho raccolto io, ce l'ho nello zaino.\nArdreth: Tienilo. Ne ho fatto fare un altro.\nMaerin: È pesante. Come fai a tenere qualcosa, con questo?\nArdreth: Non tengo. Stringo.", "Maerin: Com'era, Ollin?\nArdreth: Faceva domande. A tavola, a letto, con la bocca piena. Un giorno ne ho contate cinquanta.\nArdreth: Perché il ferro è freddo. Perché i soldati non ridono. Perché tenevo i guanti anche in casa.\nMaerin: E tu rispondevi?\nArdreth: A trenta. Le altre venti le pago ancora.\nMaerin: A quella dei guanti avevi risposto?\nArdreth: No. Rientravo tardi. Mi toglievo l'elmo e i guanti li dimenticavo.\nArdreth: Gli ho dato da mangiare con il ferro addosso.\nMaerin: Il tuo guanto ce l'ho ancora. Te lo ridò quando vuoi.\nArdreth: Non lo voglio. Tienilo tu. Uno in meno.", "Ardreth: Se domani scoprissi di aver sbagliato tutto, tu che cosa faresti?\nMaerin: Io, al posto tuo?\nArdreth: No. Tu, per me.\nMaerin: Verrei a dirtelo piano. E poi mi siederei vicino.\nArdreth: Bene. Allora siamo d'accordo. Vale per tutte e due.\nArdreth (stupore): Aspetta. C'è un'altra cosa.\nArdreth: Non la so fare, quindi la farò male.\nArdreth: Ecco. Mi sono tolta i guanti, tutti e due.\nArdreth: È la prima volta, fuori dalla branda.\nMaerin: Hai le mani bianche.\nArdreth: Non vedono il sole da anni.\nArdreth: Dammi la tua. Voglio sapere se sento ancora qualcosa.\nMaerin: E allora?\nArdreth: È calda. E hai i calli della corda. Non rido. Ma ci sono vicina."], epilogo: '' },
    { a: 'maerin', b: 'ommu', dono: 'tondo', testi: ["Ommu: Perché il giorno finisce?\nMaerin: Perché il sole va dall'altra parte.\nOmmu: E lì c'è qualcuno che lo aspetta?\nMaerin: Credo di sì.\nOmmu: Allora non finisce. Si presta.\nOmmu: Presta? È quando dai e torna. Come il bottone.\nMaerin: Quale bottone?\nOmmu: Questo. È caduto dalla tua manica. Lo teniamo noi.\nOmmu: Te lo prestiamo indietro quando serve.\nMaerin: Ommu, quello si chiama rubare.\nOmmu: Rubare? No. Rubare è quando non torna. Abbiamo chiesto alle finestre.", "Maerin: Quando dite «noi», siete sempre gli stessi?\nOmmu: No. Oggi c'è uno che ha paura dell'acqua. Ieri no.\nMaerin: E io con chi parlo?\nOmmu: Con chi si mette davanti. Per te litigano un po'. A tutti piace la tua voce.\nMaerin: Litigano? Per me?\nOmmu: Piano. Chi vince tiene il bottone.\nOmmu: Oggi lo tiene quello dell'acqua. Dice che è tondo e non bagna.\nMaerin: Io ho sempre parlato da sola, la sera. Lassù. Non pensavo che qualcuno facesse la fila.\nMaerin: Ditegli che può tenerlo anche domani. Quello dell'acqua.\nOmmu: Gliel'abbiamo detto. Ha fatto una luce più larga.", "Maerin: Quando bussate, fate sempre tre colpi. Che cosa vogliono dire?\nOmmu: Uno: siamo qui. Due: siamo soli. Tre: si può venire?\nMaerin: Li avete inventati voi?\nOmmu: Insieme a una. Aveva le mani, e il gesso in tasca.\nOmmu: Rideva piano, per non farsi sentire.\nMaerin: Non dirmi il nome, Ommu. Stasera no.\nMaerin: Dimmi solo come rideva.\nOmmu: Piano. Con la mano davanti. Così.\nMaerin (sorriso): Io ne conoscevo una con il gesso in tasca. Mi pettinava, e aveva sempre fretta.\nMaerin: Ridere non me la ricordo.\nOmmu: Allora questo è tuo.\nMaerin: È il bottone.\nOmmu: Te lo prestiamo indietro. Abbiamo detto: quando serve. Serve.\nOmmu: Così hai una cosa tonda da tenere mentre te lo ridiciamo.\nOmmu: Rideva piano. Tre volte, una sera. Una era per te."], varianti: [{ se: 'strada', testi: ['', '', "Maerin: Mia madre segnava tre tacche. Voi battete tre colpi. È la stessa cosa?\nOmmu: Uno: sono io. Due: sono sola. Tre: puoi venire.\nMaerin: «Sono sola». Allora quei colpi erano suoi.\nOmmu: Li abbiamo inventati insieme. Lei rideva piano, per non farsi sentire.\nMaerin: Dimmelo di nuovo, che rideva.\nOmmu: Rideva piano. Con la mano davanti. Così.\nMaerin (sorriso): Non me la ricordo ridere. Ricordo che mi pettinava, e che aveva fretta.\nOmmu: Allora questo è tuo.\nMaerin: È il bottone.\nOmmu: Te lo prestiamo indietro. Abbiamo detto: quando serve. Serve.\nOmmu: Così hai una cosa tonda da tenere mentre te lo ridiciamo.\nOmmu: Rideva piano. Tre volte, una sera. Una era per te."] }], epilogo: '' },
    { a: 'ardreth', b: 'ommu', dono: 'scheggia', testi: ["Ommu: Tu ci guardi molto.\nArdreth: È il mio mestiere.\nOmmu: Anche noi guardiamo te. Hai una luce dietro gli occhi. È bassa.\nArdreth (ira): Non toccarla.\nOmmu: Non si tocca. Si sta vicino.\nArdreth: Stai a tre passi. Li conto.\nArdreth: Se diventano due, me ne accorgo.\nOmmu: Tre passi. Va bene.\nOmmu: Mettiamo un sasso, così non sbagliamo. Qui. Noi stiamo di qua del sasso.\nArdreth: Non ti ho chiesto un sasso.\nOmmu: No. Ma tu conti. A chi conta piace avere un segno.", "Ardreth: Li conoscevi, quelli che hanno preso mio figlio?\nOmmu: Uno sì. Prima era il più piccolo. Rideva di tutto.\nArdreth: E poi?\nOmmu: Poi è rimasto solo. Erano quattrocento.\nArdreth: Non volevo saperlo.\nArdreth: Volevo che fosse una cosa. Una cosa si odia intera.\nArdreth: Adesso so che rideva, e devo odiare anche quello.\nOmmu: Noi siamo di qua del sasso. Non siamo venuti avanti.\nArdreth: L'ho visto.\nArdreth: Ho visto anche che il sasso l'hai spostato, stanotte. Di un passo indietro. Perché?\nOmmu: Avevi pianto. Chi piange vuole più posto.", "Ardreth: Non ti perdono.\nOmmu: Non siamo stati noi.\nArdreth: Lo so. Te lo dico lo stesso, perché l'altro non viene a sentirlo.\nArdreth: Lo dico da anni a un muro, e il muro non risponde.\nArdreth: Tu almeno hai un mantello.\nOmmu: Allora lo teniamo noi. Quando lo vediamo, glielo portiamo.\nOmmu: Portare? È quando una cosa pesa e la tieni tu per un altro?\nArdreth: Sì.\nArdreth: Il sasso l'ho spostato io, stamattina. Di un passo avanti.\nOmmu: Adesso sono due passi.\nArdreth: Li ho contati. Non farmelo dire di nuovo.\nOmmu: Questo pezzo si è staccato quando l'hai spinto. Portare?\nArdreth: Portare."], epilogo: '' },
    { a: 'haldrek', b: 'tibbolt', dono: 'fiore', testi: ["Tibbolt: È vero che alla torre avevi una branda tutta tua?\nHaldrek: Sì. Terzo piano, con la finestra.\nTibbolt: L'ho avuta io, dopo. Sotto il materasso c'era un fiore secco.\nHaldrek: Lascialo dov'è.\nTibbolt: L'ho lasciato. Era un materasso triste, senza.\nTibbolt: Gli altri dicevano che la branda del disperso portava male.\nTibbolt: Io ci dormivo benissimo.\nTibbolt: Ho pensato: uno che tiene un fiore non può portare male.\nHaldrek: Era una primula. Me l'aveva data una bambina al cancello, il primo giorno.\nHaldrek: Credeva che fossi importante.", "Haldrek: L'arco si tiene con due mani.\nTibbolt: E con che cosa saluto?\nHaldrek: Non saluti il nemico.\nTibbolt: Poi per forza che si arrabbia.\nHaldrek: Tibbolt. Due mani. Quella dietro decide.\nHaldrek: Alla torre ti hanno insegnato a tirare in un pomeriggio, e poi ti hanno messo in fila.\nHaldrek: L'hanno fatto anche con me.\nTibbolt: A me in mezza mattina. Poi c'era da pelare le rape.\nTibbolt: Il fiore l'ho portato via, quando mi hanno spedito sul cucuzzolo. È nell'elmo.\nTibbolt: Non te l'avevo detto perché volevi che lo lasciassi là.\nHaldrek: Fammi vedere. Piano, che si sbriciola.", "Tibbolt: Tu non hai mai paura?\nHaldrek: Sempre. La metto dietro lo scudo, così la vedo solo io.\nTibbolt: Io lo scudo non ce l'ho.\nHaldrek: Allora mettila dietro il mio. C'è posto.\nTibbolt: Io ho paura di una cosa sola. Di restare l'ultimo della fila e che nessuno si giri.\nTibbolt: Sul crinale sono venuto via di giorno, davanti ai miei tre.\nTibbolt: Non si è girato nessuno. Non so se è peggio.\nHaldrek: Io mi giro. Te lo dico adesso, così non devi chiedermelo in mezzo a una mischia.\nHaldrek: Il fiore resta a te. Io l'ho tenuto per anni senza essere importante.\nHaldrek: Tu sei venuto via di giorno. Te lo sei guadagnato.\nTibbolt: Lo rimetto nell'elmo?\nHaldrek: Nell'elmo. E l'elmo in testa, Tibbolt. In testa."], epilogo: '' },
    { a: 'grubbok', b: 'tibbolt', dono: 'ricevuta', testi: ["Grubbok: Per stare in questa squadra si paga una quota.\nTibbolt: Quanto?\nGrubbok: Tre rintocchi.\nTibbolt: Eccoli.\nGrubbok (stupore): Davvero? Nessuno mi paga mai al primo colpo.\nGrubbok: Tieni, te ne ridò uno.\nGrubbok: Uff. Adesso devo farti la ricevuta. Da regolamento.\nGrubbok: Non ne ho mai dovuta fare una, non so dove ho messo il blocchetto.\nTibbolt: Non importa.\nGrubbok: Importa eccome! Senza ricevuta sono un ladro. Con la ricevuta sono un ufficio.\nGrubbok: Aspetta qui.", "Tibbolt: Che cosa ci fai con tutti quei pedaggi?\nGrubbok: Aggiusto il ponte.\nTibbolt: Ma il ponte è rotto.\nGrubbok: Certo. Se lo aggiusto, chi me lo paga più?\nTibbolt: Dodici anni che è rotto, hai detto.\nGrubbok: Dodici. La gente passa, paga, bestemmia e si bagna un piede.\nGrubbok: Almeno si ferma. Se fosse sano tirerebbero dritto, e non mi guarderebbero.\nGrubbok: Tu sei l'unico che ha tenuto la ricevuta.\nGrubbok: L'ho vista. Ce l'hai nella scarpa.\nTibbolt: C'è scritto «ricevuti due rintocchi da un soldato gentile».\nTibbolt: Una cosa così non me l'aveva mai scritta nessuno.", "Grubbok: Ho aggiustato il ponte.\nTibbolt: Quando?\nGrubbok: Una notte che eravamo in città. Due assi.\nGrubbok: Non dirlo a Maerin, pensa che io abbia un piano.\nTibbolt: E ce l'hai?\nGrubbok: Sì. Passarci anch'io, quando si torna a casa.\nGrubbok: E poi c'è un'altra cosa. Tieni.\nTibbolt: Sono due rintocchi.\nGrubbok: È la tua quota. Te la rendo.\nGrubbok: Un ponte sano non ha pedaggio, e una squadra non ha quota.\nGrubbok: Me la sono inventata il primo giorno, per avere qualcosa da dirti.\nTibbolt: Allora ti devo ridare la ricevuta.\nGrubbok (sorriso): Tienila. È l'unica che ho fatto. Mi piace che ce ne sia una in giro."], epilogo: '' },
    { a: 'wenlow', b: 'ulmgar', dono: 'rocchetto', testi: ["Wenlow: Cuci bene. Punto piccolo, mano leggera. Ma ci metti un'ora.\nUlmgar: Una ferita non è una gara.\nWenlow: Dillo a quello che sanguina. Io in un'ora ne cucio tre, e uno lo faccio nascere.\nUlmgar: E le cicatrici come vengono?\nWenlow: Brutte. Però camminano.\nWenlow: Dammi le forbici. No, quelle buone.\nUlmgar: Sono le uniche.\nWenlow: Allora tieni il mio filo. È di lino. Lo faccio bollire tre volte.\nWenlow: Non te lo regalo. Me lo rendi con un rocchetto del tuo.", "Wenlow: Io entro nelle case quando qualcuno arriva. Tu quando qualcuno se ne va.\nUlmgar: Non sempre.\nWenlow: No. Ma tu parli solo di quelli.\nUlmgar: Perché quelli non possono smentirmi.\nWenlow: Faccio nascere gente a Brannoth da trent'anni. Ne ho persi anch'io.\nWenlow: Li dico per nome, ad alta voce, mentre lavo i panni. Così non mi restano in gola.\nUlmgar: Io li scrivo. Su un quaderno. Non l'ha mai letto nessuno.\nWenlow: Allora non li dici. Li metti via. È un'altra cosa, vecchio.\nWenlow: E mi devi ancora un rocchetto.", "Wenlow: Le donne, prima di partorire, mi dicono tutto.\nWenlow: Peccati, debiti, nomi. Vuoi sapere che cosa faccio?\nUlmgar: Che cosa fai?\nWenlow: Dico: adesso spingi.\nUlmgar: Io con i miei faccio il contrario. Li lascio parlare un'ora, e intanto bolle l'acqua.\nWenlow: Ho visto. Ieri uno ti ha raccontato la guerra dei suoi nonni, e aveva una spina nel dito.\nUlmgar: Aveva bisogno di raccontarla.\nWenlow: Aveva bisogno della pinzetta. Gliel'ho tolta io mentre tu annuivi.\nUlmgar: E poi ha finito di raccontare a te?\nWenlow: Fino al bisnonno, accidenti.\nWenlow: Dammi quel polsino, vecchio. È scucito, lo guardo da tre giorni.\nUlmgar: Tieni il rocchetto. È il mio ultimo, quello buono.\nWenlow: Era ora. Fermo con il braccio."], varianti: [{ se: 'strada', testi: [null, null, "Wenlow: Le donne, prima di partorire, mi dicono tutto.\nWenlow: Peccati, debiti, nomi. Vuoi sapere che cosa faccio?\nUlmgar: Che cosa fai?\nWenlow: Dico: adesso spingi.\nUlmgar: Io ho detto tutto, in quella sala. Davanti a tutti.\nUlmgar: E da allora, con lei, parlo di bende e di zuppa. Di quello, mai.\nUlmgar: Ogni giorno scelgo il filo, preparo l'ago, e poi non cucio.\nWenlow: Non venire a dirlo a me. Io non sono lei.\nWenlow: Confessare davanti a tanta gente è facile, vecchio. Nessuno ha il tempo di farti le domande.\nWenlow: Vai da lei quando è sola e ha tutta la sera.\nWenlow: E rispondi a tutte.\nUlmgar: Tieni il rocchetto. È il mio ultimo, quello buono.\nWenlow: Era ora. Adesso spingi."] }], epilogo: '' },
    { a: 'nevrin', b: 'kessrin', dono: 'vasetto', testi: ["Kessrin: Tu il vetro, io il bronzo. Lavoravamo a cento passi.\nNevrin: Sentivo i tuoi martelli.\nKessrin: E io vedevo le tue luci. Pensavo: che bel mestiere.\nNevrin: Lo pensavo anch'io. Per tre anni.\nNevrin: Soffiavo dodici vasi al giorno. Tutti uguali, con il collo stretto.\nNevrin: Ero fiero del collo. Nessuno lo faceva così stretto.\nKessrin: Il collo stretto è la parte più difficile. A che cosa serviva?\nNevrin: Me lo sono chiesto anch'io. Troppo tardi.\nNevrin: Stasera però parliamo solo del vetro. Ti va?", "Nevrin: Come fai a usare ancora il fuoco?\nKessrin: Lo guardo in faccia, e ogni volta gli dico che cosa deve bruciare.\nNevrin: E se sbaglia?\nKessrin: Allora ho sbagliato io. Il fuoco non ha colpe. È comodo, dargliele.\nNevrin: Io non soffio più.\nNevrin: Ho la canna nello zaino, e la sento contro la schiena a ogni passo.\nNevrin: Ieri ho raccolto un coccio, per strada. Un fondo di bottiglia.\nNevrin: L'ho girato in mano un'ora. So ancora come lo rifarei.\nKessrin: E ti ha fatto schifo, saperlo.\nNevrin: Mi ha fatto piacere. È questo che mi fa schifo.\nKessrin: Benvenuto. Io ci vivo, lì.", "Nevrin: Ho fatto un vaso. Il primo, da quando sono scappato.\nKessrin: Che cosa ci metti dentro?\nNevrin: Niente. È aperto sotto e sopra.\nKessrin: Allora non è un vaso.\nNevrin: No. È un modo per guardarci attraverso.\nNevrin: L'ho fatto con quel coccio, e senza collo. Mi tremava il fiato, è venuto storto.\nNevrin: Ne facevo dodici al giorno, e per questo ci ho messo una notte.\nKessrin: Fammi vedere.\nKessrin: È brutto. È la cosa più brutta che tu abbia mai fatto.\nNevrin: Lo so.\nKessrin: Tienilo.\nKessrin: Io per anni ho acceso quello che mi dicevano, perché il fuoco mi veniva bene.\nKessrin: Una cosa che ti viene male, adesso, vale di più."], varianti: [{ se: 'vetri_capiti', testi: ["Kessrin: Tu il vetro, io il bronzo. Lavoravamo a cento passi.\nNevrin: Sentivo i tuoi martelli.\nKessrin: E io vedevo le tue luci. Pensavo: che bel mestiere.\nNevrin: Lo pensavo anch'io. Per tre anni.\nNevrin: Soffiavo dodici vasi al giorno. Tutti uguali, con il collo stretto.\nNevrin: Ero fiero del collo. Nessuno lo faceva così stretto.\nKessrin: Il collo stretto è la parte più difficile.\nNevrin: Sì. Serve perché non escano.", '', ''] }, { se: 'strada', testi: ["Kessrin: Tu il vetro, io il bronzo. Lavoravamo a cento passi.\nNevrin: Sentivo i tuoi martelli.\nKessrin: E io vedevo le tue luci. Pensavo: che bel mestiere.\nNevrin: Lo pensavo anch'io. Per tre anni.\nNevrin: Soffiavo dodici vasi al giorno. Tutti uguali, con il collo stretto.\nNevrin: Ero fiero del collo. Nessuno lo faceva così stretto.\nKessrin: Il collo stretto è la parte più difficile.\nNevrin: Sì. Serve perché non escano.", '', ''] }], epilogo: '' },
    { a: 'maerin', b: 'grubbok', dono: 'multa', testi: ["Grubbok: Secondo i miei conti mi devi un elmo.\nMaerin: L'hai lasciato al ponte.\nGrubbok: Per colpa tua.\nMaerin: Mi sembra giusto. Mi fai uno sconto?\nGrubbok: Mezzo elmo.\nGrubbok: Uff. E in più c'è la multa: attraversamento di ponte con arma sguainata.\nGrubbok: Te l'ho scritta, eccola. Tre rintocchi.\nMaerin: Grubbok, stavamo inseguendo un carro.\nGrubbok: Da regolamento l'urgenza si dichiara prima. C'è un modulo.", "Maerin: Perché fai il gabelliere, Grubbok?\nGrubbok: Mio padre faceva il ladro. Io volevo un lavoro onesto, ma simile.\nGrubbok: Lui prendeva e scappava. Io prendo e resto lì.\nGrubbok: È tutta la differenza, ma ci tengo.\nMaerin: E ti piace?\nGrubbok (sorriso): Mi piace il timbro. Mi piace che uno passi e io sappia chi era.\nGrubbok: Mio padre non sapeva mai a chi aveva rubato.\nGrubbok: La tua multa ce l'ho ancora, intanto. Con gli interessi fa quattro.\nMaerin: Non ho quattro rintocchi.\nGrubbok: Lo so. Per questo gli interessi sono bassi.", "Grubbok: Ho stracciato la tua multa.\nMaerin: Quella del ponte? Perché?\nGrubbok: Mi occupava la tasca. Adesso ci tengo le caramelle per il bambino.\nMaerin: Pikkin dice che gliele vendi.\nGrubbok: A un prezzo di favore!\nGrubbok: Va bene. Non è per la tasca.\nGrubbok: Su quel ponte sono passati in mille. Nessuno si è mai fermato a chiedersi come ci tornavo, a casa.\nGrubbok: Tu sì. Avevi una spada in mano, ma ti sei fermata.\nMaerin: Ti avevo appena tolto il ponte.\nGrubbok: E dopo mi hai guardato in faccia! Non si multa una così.\nGrubbok: Non c'è il modulo.\nMaerin: Dammi i pezzi della multa.\nGrubbok: Perché?\nMaerin: Li tengo io. È la prima cosa che qualcuno mi ha scritto da quando sono partita."], epilogo: '' },
    { a: 'wenlow', b: 'drusk', dono: 'mestolo', testi: ["Wenlow: Sei nato di piedi, lo sapevi?\nDrusk: Mia madre lo diceva sempre.\nWenlow: Avevi già fretta di andartene. O di arrivare, non si è mai capito.\nWenlow: Ti ho tirato fuori per una caviglia.\nWenlow: Hai gridato così forte che è caduto il mestolo dal chiodo.\nWenlow: Si è storto, e tua madre l'ha tenuto così apposta, per ricordo.\nDrusk (sorriso): Eh. Il mestolo storto. Ce l'ha Nyssel.\nDrusk: Ce l'aveva. Era in cucina.", "Drusk: Quando ho acceso i fuochi, tu dov'eri?\nWenlow: Portavo fuori i vecchi Wendrell.\nDrusk: Li ho quasi uccisi io.\nWenlow: Quasi. È una parola piccola, ma ci si sta in piedi sopra.\nDrusk: Tu mi hai messo al mondo e io ti ho bruciato la casa.\nDrusk: Non so come si guarda in faccia una così.\nWenlow: Come stai facendo. Male, e dal basso. Va benissimo.\nWenlow: Ho frugato nella cenere di casa vostra, sai. Cercavo una cosa.\nWenlow: Ho trovato questo.\nDrusk: È il mestolo.\nWenlow: Nero, ma intero. Sempre storto. Certe cose le rompi solo se ci provi.", "Drusk: Se rifacciamo Brannoth, la tua casa la metto vicino alla nostra.\nWenlow: Perché?\nDrusk: Perché Nyssel un giorno avrà dei figli. E io svengo.\nWenlow: Sei svenuto anche alla nascita della capra.\nDrusk: Eh.\nDrusk: Non è per i figli di Nyssel.\nDrusk: È che ho trent'anni e non so fare niente che non si faccia con una scure.\nDrusk: Tu sai fare arrivare la gente.\nDrusk: Voglio stare vicino a una che lo sa fare. Magari imparo a non rompere.\nWenlow: Allora tieni il mestolo. Nella casa nuova lo appendi tu, al chiodo.\nDrusk: E se cade?\nWenlow: Vuol dire che è nato qualcuno. Corri a chiamarmi, e poi svieni pure.\nDrusk: E intanto?\nWenlow: Intanto lo uso io. Con un mestolo ho tirato fuori dalla febbre mezza Brannoth."], epilogo: '' },
    { a: 'maerin', b: 'thessik', dono: 'lampada', testi: ["Thessik: Cammini guardando per terra.\nMaerin: Per non inciampare.\nThessik: In miniera si guarda in alto. Quello che ti cade addosso viene da lì.\nMaerin: E per terra?\nThessik: Per terra ci sei già.\nThessik: Tieni questa. È una lampada da fronte. È scomoda, e puzza di sego.\nThessik: Ma ti lascia le mani libere e ti obbliga ad alzare la testa.\nMaerin: Qui non siamo in miniera, Thessik.\nThessik: Lo so. Non è per vederci. È per il collo.", "Maerin: Tua figlia non ti manca?\nThessik: Tutti i giorni. Le ho lasciato la lampada buona.\nMaerin: Quella di tuo marito?\nThessik: La sua è rimasta sotto. Ogni tanto mi chiedo se è ancora accesa.\nThessik: È una stupidaggine. Il sego dura sei ore.\nThessik: Ma io me lo vedo seduto contro la parete, con quella luce in fronte, che aspetta il cambio.\nMaerin: Io mia madre la vedo che sale una scala. È sempre a metà. Non arriva mai su.\nThessik: Ecco. Allora lo sai.\nThessik: La lampada che ti ho dato la porti ancora.\nThessik: Male. Ce l'hai storta sull'orecchio.\nMaerin: Mi fa alzare la testa lo stesso.", "Thessik: Oggi ti ho detto tre volte che sbagli.\nMaerin: Quattro.\nThessik: E tu hai cambiato idea due volte. È una buona media.\nMaerin: E le altre due?\nThessik: Lì sbagliavo io. Non farci l'abitudine.\nThessik: Non lo dico spesso. In miniera chi comanda non sbaglia.\nThessik: Se sbaglia c'è un morto, e allora si dice che è stata la roccia.\nThessik: Ho dato la colpa alla roccia molte volte. Con te non mi riesce.\nThessik: Mi guardi con quella lampada in fronte e mi viene da dire la verità.\nMaerin: Vuoi che la tolga?\nThessik: No. Anzi, accendila.\nThessik: E vieni qui, che ti raddrizzo la cinghia.\nThessik: Ecco. Adesso sembri una dei miei."], epilogo: '' },
    { a: 'ghesk', b: 'ulmgar', dono: 'mezzavanga', testi: ["Ghesk: Dottore. Mi guarda il ginocchio?\nUlmgar: Quante buche hai scavato, con questo ginocchio?\nGhesk: Quattrocentododici.\nUlmgar: E quante ne servivano?\nGhesk: Nessuna. Mi guarda il ginocchio?\nUlmgar: Siediti. Tira su la gamba. Mh. È gonfio come un pane.\nGhesk: Bah. È la vanga. Ha il manico corto, è fatta per uno più basso.\nGhesk: L'ho chiesta più lunga per nove anni. La stanno ancora valutando.\nUlmgar: E tu hai scavato piegata per nove anni.\nGhesk: Sergente, eh. Si scava con la vanga che ti danno.", "Ulmgar: Quella notte ho scritto il foglio, e tu hai portato lei.\nGhesk: Sì.\nUlmgar: Non ne abbiamo mai parlato.\nGhesk: Ci siamo salutati ogni mattina, per anni. Pensavo che fosse un modo di parlarne.\nUlmgar: Lo pensavo anch'io.\nUlmgar: Tu passavi con la vanga in spalla. Io dicevo «buongiorno, sergente».\nUlmgar: Tu dicevi «dottore». E io pensavo: lo sa. Lo sa, e mi saluta.\nGhesk: Io pensavo: ha scritto lui. Ha scritto, e mi saluta.\nGhesk: Poi andavo a scavare più fondo del necessario.\nGhesk: Le buche le facevo larghe. Lo sa perché?\nGhesk: Per starci dentro seduta, a fine turno, dove non mi vedeva nessuno.\nUlmgar: Io avevo l'armadio delle erbe. Ci entravo in piedi.", "Ghesk: A Suilen, vicino al cerchio di sassi, c'è posto per una panchina.\nUlmgar: Per chi?\nGhesk: Per due che non hanno il coraggio di andarci da soli.\nUlmgar: Ci andiamo a guardare che cosa?\nGhesk: Niente. L'erba. Se ci lascia restare.\nGhesk: La panchina la faccio io. Il legno ce l'ho: il manico della vanga, più due assi.\nUlmgar: Hai rotto la vanga?\nGhesk: L'ho segata. La portavo da trentun anni.\nGhesk: Non scavo più, dottore.\nGhesk: Non sapevo che cosa farne, e buttarla mi sembrava troppo poco.\nUlmgar: Verrà bassa, con quel manico.\nGhesk: Bassa va bene. Tanto, una volta seduti, chi si alza più.\nGhesk: E da seduti bassi non ci vede nessuno.\nUlmgar: No. Stavolta ci devono vedere.\nUlmgar: Falla alta, Ghesk. Le altre assi te le porto io.\nGhesk: Il ferro però me lo tengo, eh. Così corto si gira meglio."], epilogo: '' },
    { a: 'ghesk', b: 'haldrek', dono: 'cucchiaio', testi: ["Ghesk: La tua branda, alla torre, l'ho tenuta libera sei mesi.\nHaldrek: Per me?\nGhesk: Per il rumore. Tu russavi, e dopo c'era troppo silenzio. Non dormiva più nessuno.\nGhesk: Bah. E poi c'era il tuo cucchiaio. Appeso al chiodo, con il nome inciso male.\nGhesk: Nessuno voleva toglierlo, e io non l'ho ordinato.\nHaldrek: L'avevo inciso con la punta della lancia. Il primo giorno. Avevo paura che me lo rubassero.\nGhesk: Un cucchiaio di stagno? E chi te lo rubava?\nHaldrek: Avevo diciannove anni. Era la prima cosa mia.", "Haldrek: Perché sei rimasta?\nGhesk: Qualcuno doveva dire ai ragazzi quando era ora di cena.\nHaldrek: È un motivo piccolo.\nGhesk: Su un motivo piccolo ci si campa trent'anni.\nGhesk: Battevo il cucchiaio sulla pentola. Tre volte.\nGhesk: Scendevano di corsa, anche quelli che avevano pianto.\nGhesk: Uno che mangia non diserta e non si impicca.\nHaldrek: Con quale cucchiaio?\nGhesk: Con il tuo. Dopo sei mesi l'ho staccato dal chiodo. Faceva un bel suono.\nHaldrek: Hai chiamato a cena dieci anni di reclute con il mio cucchiaio.\nGhesk: Sergente, eh. Si usa quello che c'è.", "Ghesk: Tu te ne sei andato di notte. Io me ne sono andata a cena.\nHaldrek: Hai fatto meglio tu.\nGhesk: Ho fatto la stessa cosa dieci anni più tardi.\nHaldrek: Però con la pancia piena.\nGhesk: Non scherzare. In quei dieci anni ho portato gente su per quelle scale.\nGhesk: Tu no. Tu hai lasciato una branda vuota e io ho pensato: vigliacco.\nGhesk: L'ho pensato per dieci anni, battendo il tuo cucchiaio.\nGhesk: Era invidia. Te lo dico perché non lo dico più a nessuno.\nHaldrek: Io ho pensato a quei ragazzi ogni sera. A chi li chiamava a cena.\nGhesk: Tieni. Il tuo cucchiaio l'ho portato via con me. È tutto ammaccato da una parte.\nHaldrek: C'è ancora il nome.\nHaldrek: Tienilo tu, che l'hai usato meglio.\nHaldrek: Io stasera mangio con le mani."], epilogo: '' },
    { a: 'maerin', b: 'skarth', dono: 'giacca', testi: ["Maerin: Hai freddo?\nSkarth: Abbiamo spine.\nMaerin: Non è una risposta.\nSkarth: È la nostra. Tu che cosa hai?\nMaerin: Una giacca. Tieni.\nSkarth: Così la rompiamo.\nMaerin: Si può cucire.\nMaerin: È quella della festa. Ha già uno strappo sul gomito, me lo sono fatto ballando.\nMaerin: Uno in più non cambia niente.\nSkarth: Ci dai una cosa rotta.\nMaerin: Ti do quella che ho addosso. Non me ne avanzano.", "Skarth: Perché non hai parlato, quel giorno, in piazza?\nMaerin: Avevo paura di tutti quegli occhi.\nMaerin: Li conosco da quando sono nata. Mi hanno portato le uova, mi hanno rammendato i vestiti.\nMaerin: Pensavo: se dico la cosa sbagliata, domani non mi salutano più.\nSkarth: Noi abbiamo paura delle porte chiuse. Così le rompiamo.\nMaerin: E dopo hai meno paura?\nSkarth: No. Dopo c'è una porta rotta.\nSkarth: La tua giacca ha tre strappi nuovi. Non li abbiamo fatti apposta.\nMaerin: Dammela. Li cucio stasera.\nSkarth: Ogni volta la cuci. Ogni volta la rompiamo. Non ti stanchi.\nMaerin: Mi stanco. La cucio lo stesso.", "Skarth: Un giorno ci chiederai di smettere.\nMaerin: Sì.\nSkarth: E noi diremo di no.\nMaerin: Lo so.\nSkarth: Chiedilo lo stesso. Più di una volta.\nSkarth: Nessuno ce l'ha chiesto due volte. Chiedono una volta, poi suonano.\nSkarth: Tieni. La giacca.\nMaerin: Non ha strappi.\nSkarth: Stanotte abbiamo tenuto ferme le spine. Tutta la notte. Fa male.\nSkarth: Non sapevamo che si potesse.\nMaerin: Skarth, non devi...\nSkarth: Non lo facciamo per te. Volevamo vedere se eravamo capaci.\nSkarth: Kss. Rimettitela, che hai freddo."], epilogo: '' },
    { a: 'haldrek', b: 'sirrel', dono: 'pigna', testi: ["Sirrel: Russi.\nHaldrek: Non russo. Respiro con decisione.\nSirrel: Stanotte hai respirato con decisione fino all'alba. Ti ho tirato una pigna.\nHaldrek: Era una pigna? Ho sognato che mi promuovevano.\nSirrel: Ti è arrivata sull'elmo. Perché dormi con l'elmo?\nHaldrek: Sono stato sei anni in camerata. Se dormi senza, la mattina non lo trovi.\nSirrel: Qui non te lo ruba nessuno. Abbiamo tutti la testa più piccola della tua.\nHaldrek: Hmpf. La pigna dov'è?\nSirrel: Perché?\nHaldrek: Era una prova. Le prove si conservano.", "Haldrek: Ti mancano due frecce. Ieri la faretra era piena fino all'orlo.\nSirrel: Mi guardi la faretra?\nHaldrek: Guardo tutto quello che finisce. Due le hai lasciate in quel tronco, a sinistra del sentiero.\nSirrel: Erano dentro fino alle penne. Non si tolgono.\nHaldrek: Si tolgono. Ci vuole uno pesante che tira e una leggera che dice «più a destra».\nSirrel: Sei tornato indietro per due frecce?\nHaldrek: Per una. L'altra si è spezzata. Tieni.\nSirrel (ira): L'hai anche raddrizzata. Male.\nHaldrek: Con i denti. Non avevo altro.\nSirrel: Nel bosco nessuno mi ha mai riportato niente. Al massimo me lo mangiavano.\nSirrel: La pigna ce l'hai ancora?\nHaldrek: Nello zaino. Mi tiene compagnia quando respiro con decisione.", "Sirrel: Se apri quella locanda, io dove dormo?\nHaldrek: Chi te l'ha detto, della locanda?\nSirrel: Parli nel sonno. Dici «porte larghe», e poi russi.\nHaldrek: Ti do la stanza in alto. Quella con la finestra sul noce.\nSirrel: Non so dormire in una stanza. Ci ho provato, e ho guardato il soffitto fino a mattina.\nHaldrek: Allora ti lascio la finestra aperta e una scala di corda.\nHaldrek: Entri ed esci dal noce, e nessuno ti chiede l'ora.\nSirrel: E se una notte non torno?\nHaldrek: La lascio aperta lo stesso. Se entrano le foglie, pazienza. Le spazzo io.\nSirrel: Tieni. È la pigna. L'ho ripresa dal tuo zaino stanotte.\nHaldrek: Era una prova.\nSirrel (sorriso): Adesso è un campanello. La appendi alla finestra.\nSirrel: Se dondola vuol dire che sono rientrata, no?\nHaldrek: E se russo?\nSirrel: Ne ho raccolte altre sei."], epilogo: "Alla finestra più alta della locanda rimase appesa una pigna. Dondolava quasi ogni sera, e Haldrek fingeva di non guardarla." },
    { a: 'maerin', b: 'kessrin', dono: 'diapason', se: 'strada', testi: ["Kessrin: La tua ottava cala. Di un pelo, sul finire.\nMaerin: Non cala. La suono da nove anni.\nKessrin: Appunto: la senti da così tanto che non la senti più.\nMaerin: Sul finire entra l'eco della settima. Sembra che cali, e invece si fa da parte.\nKessrin: Sarà. Io però ho questo. Senti.\nMaerin: Che cos'è?\nKessrin: È una forchetta che non sa fare altro. La batti e dice sempre la stessa nota.\nKessrin: Me l'hanno data alla fonderia, il primo giorno.\nMaerin: La mia campana non ha bisogno di una forchetta.\nKessrin: Lei no. Tu sì: così la smetti di fidarti delle orecchie di una che dorme quattro ore.", "Maerin: Quanto pesa la nona?\nKessrin: Quattromila libbre di bronzo, più quello che c'è dentro. Quello non l'ho pesato io.\nMaerin: E quando le hai rifatto il bordo, non ti sei accorta di niente?\nKessrin: La colata tremava, e il bronzo non trema.\nKessrin: Ho scritto «freddo» sul registro e sono andata a cena.\nKessrin: Era il lavoro più grosso della mia vita. Avevo fatto venire mia madre a vederlo.\nMaerin: La mia non voleva che toccassi la corda. Pensavo che non si fidasse di me.\nKessrin: E invece?\nMaerin: Invece sapeva che cosa faceva, quella campana.\nKessrin: Siamo messe bene, noi due. Una le campane le fa, e l'altra le suona.\nMaerin: Batti quella forchetta.\nKessrin (stupore): Adesso?\nMaerin: Adesso. Voglio sentire una cosa che fa una nota sola e non fa male a nessuno.", "Kessrin: Ho fatto un conto.\nKessrin: Con il bronzo dell'ottava vengono fuori duecento campanelli da capra.\nMaerin: Tu la mia campana non la fondi.\nKessrin: Non la fondo. Facevo il conto. È come contare i passi fino a un posto dove non vai.\nMaerin: Io conto le sere. Sono tremila e rotte. Se le divido per duecento capre mi sento meglio?\nKessrin: No. Ho provato con le libbre. Non funziona.\nKessrin: Funziona un'altra cosa. Tieni.\nMaerin: È la tua forchetta.\nKessrin: Diapason. Ha un nome, e glielo devo. Batti.\nMaerin: Fa la nota dell'ottava.\nKessrin: L'ho limato io, per tre notti. Adesso fa la tua nota, non quella della torre.\nKessrin: Così ce l'hai in tasca, e la campana può anche stare zitta.\nMaerin: E tu, adesso, con che cosa accordi?\nKessrin: In teoria a orecchio. In pratica vengo a chiederlo a te."], epilogo: "Kessrin fuse campanelli da capra per mezza valle. Li accordava Maerin, uno per uno, con una forchetta in tasca." },
  ],
  // Valgono in ogni battaglia, se la mappa non ne ha uno più preciso.
  dialoghi: [
    { quando: 'annuncio', chi: 'Ghesk', testo: "Ghesk: Bah. Trent'anni che scavo. Guardate dove mettete i piedi.\nMaerin: La terra cede! Via di lì!" },
    { quando: 'svolta', chi: 'Ghesk', testo: "Ghesk: Un sergente sa sempre da dove si esce, eh.\nMaerin: Sta scavando! Mettiamoci sull'uscita, così resta qui!" },
    { quando: 'annuncio', chi: 'Dorrek', testo: "Dorrek: Qui sotto è tutto vuoto. Chi casca, lo metto in conto.\nMaerin: Spostatevi, prima che ceda!" },
    { quando: 'svolta', chi: 'Dorrek', testo: "Dorrek: La galleria di servizio la conosco solo io.\nMaerin: Allora andiamo ad aspettarlo all'uscita." },
    { quando: 'annuncio', chi: 'Ardreth', testo: "Ardreth: Vengo dritta da voi. Lo dico prima, perché è corretto.\nMaerin: Via dalla linea! O fermatela con uno scudo!" },
    { quando: 'svolta', chi: 'Ardreth', testo: "Ardreth: Due volte. La seconda di solito non la annuncio.\nMaerin: Due linee. Guardate bene dove passano!" },
    { quando: 'annuncio', chi: 'Bodrik', testo: "Bodrik: Largo! Quando parto non mi fermo neanche per gli alberi!\nMaerin: Via dalla sua strada! O mettetegli davanti uno scudo!" },
    { quando: 'svolta', chi: 'Bodrik', testo: "Bodrik: Ho ancora mezza giornata, nelle braccia!\nMaerin: Riparte! E stavolta carica due volte!" },
    { quando: 'annuncio', chi: 'Tarrob', testo: "Tarrob: Spostatevi! Se parto, non mi so fermare!\nMaerin: Via dalla strada! O fermatelo con uno scudo!" },
    { quando: 'svolta', chi: 'Tarrob', testo: "Tarrob: Ancora! Se mi fermo mi viene paura!\nMaerin: Allora fermiamolo noi. Piano." },
    { quando: 'annuncio', chi: 'Vhorr', testo: "Vhorr: Venite. Rispondete. Chi c'è ancora?\nMaerin: Li sta chiamando. Occupiamo i posti dove devono arrivare!" },
    { quando: 'svolta', chi: 'Vhorr', testo: "Vhorr: Uno di noi è qui. L'altro anche.\nMaerin: Guardateli bene. Uno dei due trema come una candela." },
    { quando: 'annuncio', chi: 'Sorrhun', testo: "Sorrhun: Eravamo tanti. Possiamo esserlo ancora.\nMaerin: Ne arrivano altri! Occupate quei posti!" },
    { quando: 'svolta', chi: 'Sorrhun', testo: "Sorrhun: Noi. Di nuovo noi.\nMaerin: Sono due. Ma uno trema, e quello non c'è davvero." },
    { quando: 'annuncio', chi: 'Hessur', testo: "Hessur: Fratelli. C'è posto anche per voi.\nMaerin: Escono da lì! Teniamo occupato il posto!" },
    { quando: 'svolta', chi: 'Hessur', testo: "Hessur: Nel vetro si impara a stare in due.\nMaerin: Uno è solo un riflesso. Quello che trema." },
    { quando: 'annuncio', chi: 'Strannoc', testo: "Strannoc: A me! Spalla contro spalla, come al campo!\nMaerin: Se si stringono non passiamo più. Mettiamoci noi, in quei posti!" },
    { quando: 'svolta', chi: 'Strannoc', testo: "Strannoc: Rompete le righe. Questa la finisco io.\nMaerin: È uscito dalla fila! Adesso è scoperto, ma picchia per due!" },
    { quando: 'annuncio', chi: 'Brask', testo: "Brask: In riga! Accanto a me, in riga!\nMaerin: Si stringono. Occupate i posti, o prendeteli da due lati!" },
    { quando: 'svolta', chi: 'Brask', testo: "Brask: In riga… Ah, lasciate perdere. Faccio da solo!\nMaerin: Viene avanti! State pronti, che non si ferma al primo colpo." },
    { quando: 'annuncio', chi: 'Veldrin', testo: "Veldrin: Chiudete la fila. Di qui si passa uno alla volta, e con il permesso.\nMaerin: Fanno il muro. Allora ci mettiamo in mezzo prima noi!" },
    { quando: 'svolta', chi: 'Veldrin', testo: "Veldrin: Trent'anni di sbarra. Adesso esco io.\nMaerin: Ha lasciato i suoi. Attenti, che arriva!" },
    { quando: 'annuncio', chi: 'Orlisk', testo: "Orlisk: Aprite la bocca del forno! E attenti ai vasi, per carità!\nMaerin: Il fuoco! Via di lì, e non fermatevi vicino!" },
    { quando: 'svolta', chi: 'Orlisk', testo: "Orlisk: Due forni insieme. Mio padre mi avrebbe preso a bacchettate.\nMaerin: Due fuochi! Non state vicini tra voi!" },
    { quando: 'annuncio', chi: 'Brinna', testo: "Brinna: Colate! E chi sta in mezzo si scalda!\nMaerin: Viene giù il bronzo! Spostatevi, prima che si allarghi!" },
    { quando: 'svolta', chi: 'Brinna', testo: "Brinna: Due crogioli! Tanto il pavimento lo rifaccio io!\nMaerin: Da due parti! Guardate dove mettete i piedi!" },
    { quando: 'annuncio', chi: 'Kessrin', testo: "Kessrin: Da lì parte tutto. Vi conviene spostarvi.\nMaerin: Almeno avvisa. Muoviamoci!" },
    { quando: 'svolta', chi: 'Kessrin', testo: "Kessrin: Due inneschi. Li ho misurati, eh. Tutti e due.\nMaerin: Allargatevi! Non basta scansarne uno!" },
    { quando: 'annuncio', chi: 'Pellwick', testo: "Pellwick: Sosta non autorizzata davanti a un pubblico ufficiale. Nome e cognome, prego.\nMaerin: Se vi scrive sul registro siete nei guai! Allontanatevi, finché cerca la penna!" },
    { quando: 'svolta', chi: 'Pellwick', testo: "Pellwick: Due moduli! Aggressione, e concorso in aggressione!\nMaerin: Adesso ne scrive due alla volta. Sparpagliatevi!" },
    { quando: 'annuncio', chi: 'Maelvorn', testo: "Maelvorn: Un momento. Questa la metto per iscritto.\nMaerin: Non stategli vicino mentre scrive!" },
    { quando: 'svolta', chi: 'Maelvorn', testo: "Maelvorn: In doppia copia, allora. Una per ciascuno.\nMaerin: Due! State lontani dal suo tavolo!" },
    { quando: 'annuncio', chi: 'Thessik', testo: "Thessik: Sono dodici anni che davanti ci sto io. Oggi, per una volta, ci sta qualcun altro.\nMaerin: Le fanno da scudo. Finché reggono, lei non la tocchiamo." },
    { quando: 'svolta', chi: 'Thessik', testo: "Thessik: Via, via tutti! Non voglio più nessuno davanti!\nMaerin: Adesso è sola. Ed è arrabbiata." },
    { quando: 'annuncio', chi: 'Angrith', testo: "Angrith: Chi mi vuole bene si metta qui davanti!\nMaerin: È un vicino di casa. O passiamo da lui, o gli giriamo intorno." },
    { quando: 'svolta', chi: 'Angrith', testo: "Angrith: Lasciatemi! Me la vedo io, con le mie mani!\nMaerin: Picchia come sull'incudine. Attenti!" },
    { quando: 'annuncio', chi: 'Primo Campanaro', testo: "Primo Campanaro: Tre. Contate con me, figlioli. Si conta sempre, prima.\nMaerin: Al tre suona. Mettiamoci dietro un muro, dove non ci vede!" },
    { quando: 'svolta', chi: 'Primo Campanaro', testo: "Primo Campanaro: Non ho più il fiato per il tre. Facciamo due.\nMaerin: Conta più corto! Restate vicini ai ripari!" },
    { quando: 'annuncio', chi: 'Grubbok', testo: "Grubbok: Articolo nove! Fra poco cala la sbarra, e il ponte chiude!\nMaerin: E se ci restiamo sopra?\nGrubbok: Uff. Allora non chiude. Ma vi arriva in testa. È nel regolamento." },
    { quando: 'svolta', chi: 'Grubbok', testo: "Grubbok: Basta! Adesso scatta la mora!\nMaerin: E che cos'è, la mora?\nGrubbok: È che vengo lì io!" },
    { quando: 'annuncio', chi: 'Caldrecht', testo: "Caldrecht: Tu, laggiù. Colpisci. E poi colpisci ancora, per favore.\nMaerin: Ha detto per favore.\nMaerin: E quello lo fa. State lontani da lui!" },
    { quando: 'svolta', chi: 'Caldrecht', testo: "Caldrecht: Vi avevo chiesto un passo indietro.\nMaerin: E noi siamo ancora qui.\nCaldrecht: Allora vi ci porto io." },
    { quando: 'annuncio', chi: 'Skarth', testo: "Skarth: Le sentite, sotto i piedi?\nMaerin: La terra si muove. Via di lì, prima che spuntino!" },
    { quando: 'svolta', chi: 'Skarth', testo: "Skarth: Adesso vi sentiamo camminare. Tutti. Uno per uno.\nMaerin: Non restate dove siete! Nessuno!" },
    { quando: 'ferito', chi: 'maerin', testo: "Maerin: Sto bene. È quasi tutto sangue mio, ma sto bene." },
    { quando: 'ferito', chi: 'haldrek', testo: "Haldrek: Lo scudo ha visto giorni migliori. Anch'io." },
    { quando: 'ferito', chi: 'sirrel', testo: "Sirrel: Ahi! Se qualcuno ha una benda, io sono qui!" },
    { quando: 'ferito', chi: 'ulmgar', testo: "Ulmgar: Mh. Il guaritore ferito. Se ridete, vi lascio così." },
    { quando: 'cade', chi: 'maerin', testo: "Maerin: Continuate a contare. Non fermatevi a sette." },
    { quando: 'cade', chi: 'haldrek', testo: "Haldrek: Maerin, io mi fermo qui. Tu no. Vai avanti, e basta." },
    { quando: 'cade', chi: 'sirrel', testo: "Sirrel: Tsk. Scusate. Non l'ho visto arrivare. Io, che vedo tutto." },
    { quando: 'cade', chi: 'ulmgar', testo: "Ulmgar: Le bende sono nella borsa. Quella a sinistra. L'altra è la merenda." },
    { quando: 'cade', chi: 'drusk', testo: "Drusk: Dite a mia sorella che ne ho buttati giù tre. Anche se erano due." },
    { quando: 'cade', chi: 'kessrin', testo: "Kessrin: Non lasciate spegnere il forno. C'è dentro il pane." },
    { quando: 'cade', chi: 'tibbolt', testo: "Tibbolt: Cioè, scrivete che sono morto da eroe. L'altra volta è venuto bene." },
    { quando: 'cade', chi: 'wenlow', testo: "Wenlow: Respira. Spingi. No, aspetta, questa volta tocca a me." },
    { quando: 'cade', chi: 'grubbok', testo: "Grubbok: Il pedaggio... oggi... è gratis." },
    { quando: 'cade', chi: 'nevrin', testo: "Nevrin: Non sono di vetro. Peccato. Il vetro, almeno, si rifonde." },
    { quando: 'cade', chi: 'ardreth', testo: "Ardreth: Non guardate me. Avanti. Avanti. È un ordine." },
    { quando: 'cade', chi: 'ommu', testo: "Ommu: Ci spargiamo. Un poco. Aspettateci." },
    { quando: 'cade', chi: 'skarth', testo: "Skarth: Siamo abituati." },
    { quando: 'ferito', chi: 'tibbolt', testo: "Tibbolt: Ho visto la mia vita passarmi davanti! C'era molta zuppa!" },
    { quando: 'ferito', chi: 'ardreth', testo: "Ardreth: È un graffio. L'ho detto anche degli altri dodici." },
    { quando: 'ferito', chi: 'ommu', testo: "Ommu: Uno di noi non risponde. Più piano. Per favore." },
    { quando: 'ferito', chi: 'grubbok', testo: "Grubbok: Questo ve lo metto in conto!" },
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
Haldrek: La sinistra.
Haldrek: La destra è già caduta al secondo giro e nessuno ha avuto il cuore di dirmelo.
Maerin: Ancora uno, dai! È la mia prima sera libera da quando ho la corda.
Maerin: Nove anni che a quest'ora ho una corda in mano... Stasera ho un bicchiere, e non so nemmeno come si tiene.
Haldrek: Si tiene dal basso.
Haldrek: Chi suona la campana, stasera?
Maerin: Jorrin.
Maerin: Gli ho chiesto il cambio, e ha promesso di non addormentarsi.
Maerin: Gliel'ho fatto provare tre volte, ieri. Alla terza gli tremavano le braccia e rideva. Andrà bene.
Il sole tocca i monti. I musicisti smettono all'unisono: a quest'ora tutti ascoltano le campane.
Sono otto, una per ogni paese della valle. Suonano insieme al tramonto, e finché suonano la Bruma resta oltre i monti.
Maerin: Sentile!
Maerin: Una, due, tre... Jorrin entra per ultimo, tocca a lui l'ottava.
Haldrek: Le conti anche quando sei di riposo?
Maerin: Non sono mai di riposo. E comunque non riuscirei a non farlo.
Maerin: Conto anche i gradini di casa, e, per ora, sono sempre quattordici.
Maerin: Cinque, sei, sette...
Maerin aspetta. L'ottava non arriva.
Haldrek: Hm? Si sarà addormentato.
Maerin: Jorrin? No. Ha troppa paura di me.
Maerin: E poi anche da addormentato un colpo lo darebbe. Male, in ritardo, ma lo darebbe.
Haldrek: Allora che cosa può essere?
Maerin: Non lo so. La corda marcia l'ho cambiata a primavera. Il ceppo l'ho ingrassato ieri.
Maerin: So solo che con sette campane la valle ha una porta aperta, e quella porta è casa nostra.
Maerin: Andiamo.
Haldrek: Vuoi correre con quel vestito?
Maerin: Di sicuro corro meglio io con un vestito che tu con quello scudo.
Haldrek: Lo so, lo so, sono venuto a una festa con lo scudo. Prima di ora non mi è mai sembrata un'idea sbagliata.
Sulla strada, tra loro e Aldervane, il grano si muove. E non c'è un filo di vento.

=== campi
sfondo: villaggio
L'ultimo lupo non cade. Si sfilaccia. Dove stava restano dei puntini di luce, che si spengono uno dopo l'altro.
Haldrek: Fatto. Fammi vedere il braccio.
Haldrek: Nulla, è solo fango.
Haldrek: Però giri ancora il polso verso fuori, quando affondi. Così la lama ti scappa.
Maerin: Me lo dici adesso?
Haldrek: Te lo dico da quattro anni. Adesso almeno hai visto perché.
Maerin: Quelle luci mi fanno venire i brividi.
Maerin: Jorrin dice che sono la gente che la Bruma si è portata via.
Maerin: Dice che se le guardi a lungo ne riconosci qualcuna.
Maerin: Io non le guardo.
Haldrek: Jorrin dice tante cose.
Haldrek: Dice anche che il formaggio di sua zia cura la tosse.
Haldrek: Per sicurezza, però, non le toccare.
Maerin: Non ci penso neanche.
Maerin: Con otto campane, quaggiù, un lupo io non l'avevo mai visto.
Maerin: Mai, Haldrek.
Maerin: In questi campi ci venivo a dormire, d'estate.
Haldrek: Con sette campane ne sono arrivati quattro, in una sera sola.
Haldrek: Resta vicino allo scudo. Andiamo a vedere che cosa è successo alla tua.

=== casa
sfondo: torre
Aldervane, notte. In cima al campanile la corda è tagliata, e il gancio dondola vuoto.
Maerin: Non c'è.
Maerin: Haldrek, non è rotta. Non c'è proprio più!
Maerin: Per calarla ci vogliono quattro uomini e un argano. Non è una cosa che si porta via sotto il braccio.
Jorrin: Maerin? Sono qui dietro. Mi slegate, per favore?
Jorrin: Scusa, lo so che dovevo suonare. Ero già su, avevo le mani sulla corda, giuro!
Maerin: Jorrin! Stai fermo, che ti libero.
Maerin: Chi è stato?
Jorrin: Quattro uomini con lo stemma del Reggente.
Jorrin: All'inizio erano anche gentili. Uno mi ha chiesto se la campana pesava.
Jorrin: Poi ho detto che andavo a chiamare qualcuno, e mi hanno legato alla trave.
Jorrin: L'hanno calata con l'argano, e io ho potuto solo guardare.
Haldrek: Il Reggente ha giurato di difendere le campane. Sei sicuro che fossero i suoi?
Jorrin: Avevano un foglio con il timbro. Me l'hanno perfino fatto firmare.
Jorrin: Con le mani legate. È venuta una firma bruttissima.
Maerin: E non ti hanno detto perché la volevano?
Jorrin: No. Però mi hanno fatto una domanda strana.
Jorrin: Mi hanno chiesto se avevo mai visto un batacchio di ferro, lungo un braccio.
Maerin: I nostri sono corti, e di bronzo. Uno di ferro la campana te la crepa al primo inverno.
Maerin: Che cosa se ne fanno di uno così?
Haldrek: Saranno soldati di pianura. Quelli scambierebbero un batacchio per un attizzatoio.
Un vecchio con una borsa di erbe arriva in cima alle scale con il fiato corto. Ha già le bende in mano.
Ulmgar: Jorrin, guarda il mio dito. Adesso l'altro. Quanti ne vedi?
Jorrin: Due. No, uno, e sei tu che lo muovi.
Ulmgar: Un bel bozzo, ma niente di rotto. Ti sei dimenato contro la trave, eh?
Ulmgar: Stanotte dormi seduto. Se ti viene da vomitare lo dici a tua zia, che sa che cosa fare.
Maerin: Da che parte è andato il carro?
Jorrin: Verso il ponte.
Jorrin: Con quel peso, però, deve fare tutto il giro della carraia. Non ci arriverà prima dell'alba.
Jorrin: E lo riconoscerete subito: gli cigola una ruota, quella dietro a sinistra.
Maerin: Quella campana l'hanno affidata a me. L'ho suonata ogni sera, anche con la febbre.
Maerin: E l'unica sera in cui non c'ero se la sono presa.
Maerin: All'alba al ponte ci saremo anche noi. La riporto indietro io.
Haldrek: La riportiamo.
Haldrek: Io non ci resto, a casa da solo a guardare un gancio vuoto.
Ulmgar: Allora siamo in tre.
Ulmgar: Vi servirà qualcuno che sappia ricucire, e alla mia età si dorme poco comunque.
Ulmgar: E poi, se resto, passo la notte a fasciare le caviglie di chi è scivolato ballando.
~ ulmgar_con_noi = si
~ rintocchi + 40

=== citta_casa
sfondo: bosco
Poco prima dell'alba, sulla strada del ponte. Una ragazza con un arco sbarra il sentiero.
Sirrel: Fermi lì. Se siete con quelli del carro, tornate indietro.
Maerin: Quelli del carro mi hanno rubato la campana. Li stiamo inseguendo.
Sirrel: A me hanno rubato il bosco.
Sirrel: Hanno abbattuto gli alberi per farci passare le ruote.
Sirrel: Erano faggi di cent'anni, e li hanno tagliati alti così, al ginocchio, perché facevano prima.
Haldrek: Hanno aperto una strada apposta? Allora è da un pezzo che lo preparano.
Sirrel: Da una settimana. Hanno buttato giù trecento faggi, a dir poco.
Sirrel: Uno aveva l'altalena. L'avevo fatta io, a dieci anni.
Ulmgar: Maerin, questa è Sirrel. Mi porta le radici per le medicine, e non sbaglia mai pianta.
Ulmgar: Quel bosco lo conosce albero per albero.
Sirrel: Lo conoscevo.
Maerin: Allora cerchiamo le stesse persone. Conosci una via più corta per il ponte?
Sirrel: Sì. Ma in cambio voglio una promessa.
Sirrel: Dopo il ponte venite con me a fermare chi taglia.
Sirrel (sorriso): Io ci ho provato da sola. Mi sono messa davanti a un albero con l'arco teso, e quelli ridevano.
Sirrel: Uno mi ha offerto del pane.
Maerin: D'accordo. Prima il ponte, poi il tuo bosco.
Sirrel: Si passa dal greto. È bagnato, è scomodo, ma si arriva mezz'ora prima di loro.
Sirrel: Seguitemi. E non pestate le foglie, o ci sentiranno arrivare.
Sirrel: Tu, quello grosso con lo scudo. Soprattutto tu.
~ sirrel_con_noi = si
Al ponte, intanto, il carro è appena passato. Grubbok il Gabelliere guarda la strada da cui è venuto.
Soldato: Grubbok, arriva gente da Aldervane. Sono in quattro, e hanno fretta.
Grubbok: Di già? Ho l'ordine di tenere chiuso il ponte finché il carro non è nel bosco. Mi basta un'ora.
Grubbok: Io sono un gabelliere, faccio pagare le capre. Non mi hanno mai chiesto di tenere chiuso niente.
Soldato: E se non si fermano?
Grubbok: Prima gli facciamo la multa. Poi li fermiamo.

=== ponte
sfondo: monte
Alba, al ponte. Grubbok si siede sulle assi e si toglie l'elmo. Del carro restano soltanto i solchi.
Maerin: Dove portano la mia campana?
Grubbok: Alla torre del Reggente. Dicono che le vuole tutte là.
Grubbok: Io l'ho solo fatta passare. C'era il timbro, e con il timbro non si paga. È il regolamento.
Ulmgar: Tutte? E che cosa se ne fa?
Grubbok: Non me l'hanno detto. Dicono solo che, quando avranno finito, la Bruma non tornerà più.
Maerin: Ma se ci toglie le campane, la Bruma torna subito!
Maerin: Stanotte ho trovato i lupi nei campi, a mezz'ora da casa.
Maerin: Erano quattro. Quanti ne arriveranno domani?
Grubbok: Gliel'ho detto anch'io. Mi hanno risposto che è un sacrificio temporaneo.
Grubbok: Io abito dietro il vostro forno, campanara. Che cosa vuol dire «temporaneo» l'ho capito benissimo.
Haldrek: Da qui alla torre ci sono due giorni di strada. Con quel peso ce ne metteranno tre.
Sirrel: Non se prendono la strada nuova. Quella taglia dritto in mezzo al mio bosco.
Maerin: Allora passiamo di lì.
Maerin: E con lui che cosa facciamo? Se lo lasciamo andare, avviserà gli altri.
Grubbok: Se mi legate qui, stanotte arriva la Bruma!
Grubbok: E io corro piano anche da slegato.
~ grubbok_parla = si
* Lascialo andare -> grubbok_libero
* Legalo al ponte -> grubbok_legato

=== grubbok_libero
~ pieta + 1
~ grubbok_a_casa = si
Maerin: Vai. Ma torna a casa, non alla torre.
Maerin: E l'elmo lascialo qui. Con quello in testa sembri uno che ha ancora degli ordini da eseguire.
Grubbok: Se torno a casa, perdo il posto. Dodici anni di ponte, e mai un'assenza.
Maerin: Se resti qui rischi di peggio. Hai sentito quante campane suonavano ieri?
Grubbok conta sulle dita, si ferma a sette e si incammina verso casa.
Haldrek: Pensi che non dirà niente?
Maerin: Penso che abbia paura quanto noi.
Maerin: Conta sulle dita come Jorrin quando deve dividere il pane.
Maerin: E dietro quel forno ha quattro bocche da sfamare. Le sento litigare ogni mattina.
-> dopo_ponte

=== grubbok_legato
Maerin: Legalo, ma non troppo stretto. Per stasera deve riuscire a liberarsi.
Haldrek: Così ci metterà mezza giornata.
Haldrek: Tieni i polsi larghi, gabelliere. Più larghi. Ecco.
Haldrek: Quando hai sete tiri di qua, e viene via.
Grubbok: Mezza giornata? E se arriva qualcuno a pagare il pedaggio?
Sirrel: Gli dici che oggi è gratis.
-> dopo_ponte

=== dopo_ponte
sfondo: bosco
Mattina. Oltre il ponte comincia la strada nuova: larga, dritta, e ai lati soltanto ceppi.
Sirrel: Questo era il mio bosco.
Maerin: Tutto? In una settimana?
Sirrel: Tutto. Qui c'era un rovo di more così largo che ci mettevo un pomeriggio a girargli intorno.
Sirrel: Là dormivano i ghiri. Adesso da qui si vede il ponte.
Haldrek: La valle ha bisogno di legna, Sirrel. L'inverno scorso a Brannoth hanno bruciato le porte.
Sirrel: Lo so, e per questo non ho mai fermato nessuno. Certi anni gli ho anche mostrato io dove tagliare.
Sirrel (ira): Tsk. Guarda. I tronchi li hanno lasciati qui a marcire.
Sirrel: Non volevano la legna. Volevano la strada.
Ulmgar: Zitti un momento. Sentite?
Più avanti battono le scuri. E in cima alla salita, tra gli uomini, c'è un carro fermo.
Maerin: Eccolo! Ha una ruota rotta.
Maerin: Sotto il telo c'è qualcosa di grosso, e nessuno lo sta sorvegliando.
Sirrel: E quelli sono i boscaioli. Avevi promesso.
Maerin: E mantengo la promessa. Andiamo, pensiamo a tutti e due.

=== tagliata
sfondo: bosco
Sotto il telo la campana non c'è. Ci sono casse piene di paglia e, nella paglia, file di barattoli di vetro vuoti.
Maerin: Non è il carro giusto.
Maerin: Dovevo capirlo dai solchi. Erano troppo leggeri.
Bodrik: Ve l'avevo detto! Ve l'ho anche gridato, ma avevate già cominciato.
Bodrik: La campana è passata all'alba, su un carro con sei buoi.
Bodrik: Va alla torre per la strada nuova. A piedi non la riprendete.
Haldrek: E i soldati?
Bodrik: Metà sono con il carro. Gli altri sono saliti alla cappella vecchia, con le pale.
Bodrik: Restano lì fino a stanotte. Stanno cercando qualcosa.
Maerin (stupore): Un batacchio di ferro?
Bodrik: Questo non lo so. Avevano il timbro, mi hanno chiesto la strada e gliel'ho detta.
Bodrik: A noi, che gli spianiamo il bosco da una settimana, non dicono niente.
Maerin: Allora il carro, a piedi, non lo raggiungo.
Maerin: Ma chi scava lassù sa per dove passano, e dove si fermano a dormire.
Sirrel, intanto, si rigira un barattolo tra le mani.
Sirrel: Barattoli. Trecento faggi per far passare dei barattoli.
Bodrik: Sono per le lampade nuove del Reggente.
Bodrik: Dicono che ne metteranno una in ogni piazza, così di notte ci si vede anche senza luna.
Bodrik raccoglie da terra una borsa e la stringe.
Bodrik: Per oggi abbiamo chiuso, contenta? Con tre uomini che zoppicano non taglio più niente.
Bodrik: Ma questa è la paga della squadra. Sessanta rintocchi, per sette giorni e nove persone.
Bodrik: Almeno questa lasciatecela.
* Lascia la paga ai boscaioli -> paga_lasciata
* Prendila: serve per ritrovare la campana -> paga_presa

=== paga_lasciata
~ pieta + 1
Maerin: Tenetela. Però qui non si taglia più.
Bodrik: Qui no. Ma domani mi mandano da un'altra parte, e io ci vado.
Bodrik: Ho tre figli. Il grande ha già le mani buone per la sega, e io non so se esserne contento.
Sirrel: E quando avranno la tua età, dove li manderanno?
Bodrik non sa che cosa rispondere. Carica le scuri in spalla e chiama i suoi.
-> ritorno

=== paga_presa
~ rintocchi + 60
~ paga_presa = si
Maerin: È denaro del Reggente, e il Reggente mi deve una campana.
Bodrik: Al Reggente non mancherà. Mancherà a mio figlio.
Maerin: Se stanotte la Bruma arriva a casa tua, a tuo figlio mancherà ben altro.
Maerin: Mi dispiace. Ma devo comprare da mangiare per quattro.
Maerin: Una campana non si insegue a stomaco vuoto.
Bodrik le lascia la borsa. Mentre scendono, nessuno parla per un pezzo.
-> ritorno

=== ritorno
sfondo: villaggio
Mezzogiorno. La strada per la cappella passa da Aldervane, e si fermano un'ora a riposare.
Haldrek: Mangiamo, sistemiamo le armi e saliamo. Arriveremo al tramonto.
Haldrek: E tu cambiati almeno le scarpe. Quelle sono da ballo.
Haldrek: Hai già una vescica. Cammini storta da stamattina.
Maerin: Non ho tempo di passare da casa.
Nonna Yrsel si affaccia alla porta, con le forbici in mano e un cappotto sul braccio.
Nonna Yrsel: E chi ti ha detto di passarci?
Nonna Yrsel: Tieni, suole di feltro. Le ho tagliate adesso dal cappotto di mio marito.
Nonna Yrsel: Lui non brontola. È morto da undici anni.
~ pegno_suole
Maerin: Proprio alla cappella vecchia dobbiamo andare. Con tutti i posti che ci sono.
Sirrel: Perché? Che posto è?
Maerin (dolore): È dove la Bruma ha preso mia madre.
Maerin: Era inverno. Io avevo dodici anni.
Maerin: L'ottava la suonava lei, prima di me.
Maerin: Una notte è salita lassù e non è tornata. Hanno riportato giù lo scialle, come si fa.
Maerin: Il giorno dopo mi hanno messo in mano la sua corda.
Maerin: Una campanara ci voleva, e io sapevo già dove mettere i piedi.
Sirrel: E che cosa ci faceva, lassù, di notte?
Maerin: Non lo so. Ero piccola, e non gliel'ho mai chiesto.
Nonna Yrsel: Ci andava mezza Aldervane, a stare un po' in pace. Io lassù ho preso il primo bacio e una bronchite.
In piazza montano un lampione nuovo, dono del Reggente. Lo Scrivano lo segna sul registro, poi si rimette la matita dietro l'orecchio.
Lo Scrivano: Maerin. Ieri sera ho scritto «ottava: non suonata».
Lo Scrivano: In trent'anni di registro non mi era mai toccato. Stasera che cosa metto?
Maerin: Metti «in viaggio».
Lo Scrivano: «In viaggio». Lo scrivo a matita, così quando torna lo cancello.
Lo Scrivano: Lo scriverei in bella, ma la scrittura bella della valle ce l'ha il dottore, e la spreca per le ricette.
~ seconda_sera = si

=== citta_sera
sfondo: monte
Tramonto, sulla salita della cappella. Le campane cominciano, laggiù. Maerin si ferma ad ascoltare.
Maerin: Sette. Anche stasera.
Maerin: Ieri a quest'ora ballavo. Sembra un mese fa.
Maerin: Dopo la settima non viene niente. E a me si alza il braccio da solo.
Haldrek: Da quassù arrivano tutte insieme. Giù in paese no.
Maerin: Lo diceva anche mia madre: è l'unico punto della valle dove nessuna arriva prima.
Ulmgar: Lo diceva a tutti. A me lo diceva mentre le fasciavo le mani.
Ulmgar: Chi suona le ha sempre rovinate, lo sai meglio di me.
Ulmgar: Le davo lo stesso unguento che do a te, e lei si lamentava che puzzava di capra.
Maerin: Puzza di capra, Ulmgar.
Sirrel: Stasera, in pace, non ci si sta. Alla cappella c'è luce, e c'è gente che scava.
Sirrel: Ne conto cinque. Sono soldati.
Sirrel: E scavano male. Buttano la terra a monte, e gli ricade dentro.
Haldrek: Saranno quelli del Reggente. Con le pale, come diceva Bodrik.
Maerin: La campana qui non c'è, ma loro sanno per dove passa.
Maerin: Entriamo.
Dentro la cappella, un soldato pianta la pala e si asciuga la fronte.
Soldato: Sergente, qui sotto c'è solo terra.
Ghesk: Scava lo stesso.
Ghesk: Il Reggente è sicuro che lei l'abbia sepolto quassù. Ci veniva di notte, lo sapeva mezza valle.
Soldato: Lei chi?
Ghesk: Una che è morta. Meno sai e meglio dormi.
Ghesk: Io so parecchio, e guarda che occhiaie. Scava.

=== cappella
sfondo: sala
Il Sergente Ghesk fa segno ai suoi di posare le armi. Dietro l'altare c'è una buca profonda. Dentro non c'è niente.
Maerin: Dov'è la mia campana?
Ghesk: Sulla strada nuova, da stamattina. Fra due sere sarà alla torre.
Ghesk: Io l'ho solo vista passare. Era ben legata, se ti consola.
Maerin: E voi siete rimasti qui a scavare, per un batacchio?
Ghesk: Il Reggente lo cerca da nove anni. Ne ha fatti fondere altri tre, e si sono spaccati al primo colpo.
Ghesk: Quello buono lo fece un fabbro che è morto senza lasciare la ricetta.
Ghesk: E io scavo. Il mese scorso ho scavato in un pollaio.
Ghesk: Il Reggente è convinto che l'abbia sepolto quassù tua madre, e senza quello la campana nuova non suona.
Maerin: Mia madre? E quale campana nuova?
Haldrek: Quella della forgia.
Haldrek: Ieri, sul batacchio, ho fatto lo scemo. Non volevo parlarne davanti a Jorrin.
Haldrek: I primi anni alla torre li ho passati davanti a quella porta.
Haldrek: La forgia era sempre accesa. La sentivi sotto gli stivali anche a gennaio.
Ghesk: Tu almeno stavi al caldo.
Haldrek: Ho chiesto che cosa fondevano, e mi hanno spostato al cancello.
Haldrek: Poi l'hanno issata in cima. È alta come una casa, ma suonare non l'ho mai sentita.
Maerin: Fondevano una campana, e intanto a noi giuravano di difendere le otto.
Ghesk raduna i soldati e se ne va giù per il sentiero. Ha lasciato la pala piantata nella buca.
Sirrel: Scusate. Qui sul muro c'è qualcosa. Era dietro l'altare.
Sulla pietra ci sono tre tacche. Poi altre tre, e altre tre ancora, fino a terra. In fondo c'è un nome.
Maerin: Elowis.
Sirrel: Chi è Elowis?
Maerin: Mia madre. È la sua scrittura.
Maerin: Fa la esse così, coricata. La maestra la sgridava, e lei ha continuato a farla così tutta la vita.
Sirrel: Queste tacche non le ha fatte in una notte sola.
Sirrel: Guarda le prime, in alto. Ci è già cresciuto il muschio dentro.
Sirrel: Ci saranno volute settimane. Mesi, forse.
Maerin: Allora non è salita qui una volta sola. Ci veniva sempre.
Maerin: Certe notti la sentivo uscire. Pensavo che andasse a controllare la corda.
Maerin: Ma che cosa veniva a fare, qui?
Haldrek: A segnare le notti, direi.
Haldrek: Di guardia facevamo lo stesso, sul legno della garitta. Una tacca a turno, per non impazzire.
Ulmgar: Contava tutto, tua madre.
Ulmgar: Una volta le ho ricucito un dito, e all'undicesimo punto mi ha detto che ne bastavano dieci. Aveva ragione lei.
Sirrel: Guardate fuori! La Bruma sta scendendo, e la porta di questa cappella non si chiude.

=== primanotte
sfondo: bruma
Alba. La Bruma si ritira tra i sassi, piano, come acqua che trova uno scolo.
Haldrek: Li abbiamo cacciati.
Sirrel: Per oggi. Stanotte ritornano, e magari non qui, ma in paese.
Sirrel: Non ne avevo mai visti così tanti, e mai così in basso.
Haldrek: Finché manca la campana, sarà così ogni notte.
Haldrek: Bevete, anche se non avete sete, e muoviamoci.
-> (suonate >= 1) semi_spenti
-> luce

=== semi_spenti
~ polvere_vista = si
Maerin: Aspettate. Guardate l'erba, attorno ai campanelli.
Nell'erba c'è una polvere grigia, sottile. Maerin ne prende un pizzico tra le dita.
Maerin: È quella che spazzo ogni mattina dal davanzale del campanile.
Maerin: Ho sempre pensato che fosse il bronzo che si consuma.
Maerin: Ma qui di bronzo ce n'è un'unghia. Questo è quello che resta della Bruma, quando suoni.
Sirrel: Farina grigia. Io alle galline non la darei.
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
Maerin: Niente. Era rimasta una di quelle luci.
Haldrek: L'hai presa?
Maerin: Sì. Per mia madre. È una sola, ma l'ho presa.
Si pulisce il palmo sul vestito della festa. Resta un segno grigio, e a sfregarlo si allarga.
-> verso_crinale

=== luce_via
Maerin soffia forte, per togliersela di dosso. La luce sbanda, prende quota e se ne va verso i monti.
Maerin: Era un pezzo di Bruma. L'ho mandato via.
Haldrek: Potevi schiacciarlo.
Maerin: Non volevo toccarlo. Mi era già venuto addosso, e mi è bastato.
Maerin: Andiamo, qui fa freddo.
-> verso_crinale

=== luce_nascosta
~ ascolto + 2
~ luce_con_noi = si
Maerin fa scivolare la luce nella tasca del vestito e chiude il bottone. Se è vero quello che dice Jorrin, vuole saperlo.
Maerin: No, niente. Mi riposavo.
Haldrek: Hai la mano in tasca. Ti sei fatta male?
Maerin: Ho solo freddo alle dita. Questo vestito non tiene caldo per niente.
Haldrek: Ti do i miei guanti. Sono grandi, ma sono asciutti.
Maerin: Dopo. Dammeli dopo.
Non è vero. Tiene una mano sul bottone, perché quella cosa non scappi. Se gli altri lo sapessero, la farebbero buttare.
-> verso_crinale

=== verso_crinale
sfondo: monte
Maerin: Ghesk ha detto che la campana arriverà alla torre domani sera. Se partiamo subito, la prendiamo per strada.
Haldrek: Passiamo dal crinale. È più lunga di un'ora, ma da lassù si vede tutta la valle.
Haldrek: E nessuno ci arriva alle spalle.
Sirrel: E il batacchio che cercano?
Maerin: Mia madre era una che metteva via le cose con cura. Il sale in alto, i coltelli in basso.
Maerin: Se ha sepolto un ferro lungo un braccio, un motivo c'era.
Maerin: Finché non so qual è, non lo cerco nemmeno io.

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
Tibbolt: E fai piano, con quello specchio. L'ultimo l'ho pagato io.

=== crinale
sfondo: monte
Tibbolt posa l'elmo sull'erba e si siede. I suoi si siedono con lui, sollevati.
Maerin: Cerco un carro tirato da sei bestie, con la mia campana sopra. È grossa, con un otto sul bordo.
Maerin: Quando è passato?
Tibbolt: Stanotte. Sei buoi e un telo grigio. Va piano, verso il passo e poi alla torre.
Tibbolt: Ci hanno svegliati per farlo passare, e non ci hanno fatto nemmeno un saluto.
Haldrek: Allora è vicino.
Haldrek: Sei buoi fanno una lega ogni due ore. Noi il doppio, se nessuno si lamenta dei piedi.
Tibbolt: Io, se fossi in voi, correrei a casa. Stasera suoneranno solo sei campane.
Maerin: Sette. Ne manca una sola, la mia.
Maerin: Le ho contate ieri dalla salita della cappella. Sette, e dopo la settima più niente.
Tibbolt: Sei. Ieri, dopo il tramonto, hanno staccato anche quella di Brannoth.
Maerin si volta verso la valle, a cercare Brannoth con gli occhi. Non fa fatica a trovarlo.

=== incrocio
sfondo: bosco
Mezzogiorno. Dal crinale si vedono due colonne di fumo. Una nera e larga, su Brannoth. Una sottile, sulla strada della torre.
Sirrel: Quello nero non è un camino. A Brannoth stanno bruciando qualcosa.
Sirrel: Qualcosa di secco, che prende in fretta. Guarda come sale dritto e poi si piega tutto insieme.
Ulmgar: È paglia. Quando non hai una campana, per tenere lontana la Bruma accendi i fuochi.
Ulmgar: Lo facevano i nonni dei nostri nonni.
Ulmgar: Con questo vento è una pazzia.
Ulmgar: Ma prova tu a dirlo a uno che ha i figli in casa e il campanile vuoto.
Maerin: E quello sottile?
Haldrek: È il carro. Si sono fermati a mangiare.
Haldrek: Fumo bianco, legna verde. È gente che non ha fretta.
Haldrek: Se lo lasciamo andare, domani la tua campana sarà alla torre, dietro duecento uomini.
Haldrek: Ci ho mangiato insieme, lo so quanti piatti c'erano da lavare.
Maerin: Ma stanotte la Bruma scende, e a Brannoth hanno soltanto quei fuochi.
Maerin: La paglia dura un'ora. E poi?
Sirrel: Non possiamo fare tutte e due le cose? Io corro.
Sirrel: Posso arrivare al carro, rallentarli, e voi intanto...
Ulmgar: Una strada va a destra e una a sinistra, ragazza.
Ulmgar: E tu da sola, contro sei buoi e una scorta, non rallenti niente.
Ulmgar: Maerin, decidi tu. Qualunque cosa dici, le gambe per farla ce le ho ancora.
* Difendi il villaggio -> verso_granaio
* Insegui il carro -> verso_carro

=== verso_granaio
sfondo: villaggio
~ pieta + 1
Maerin: Prima le persone. La campana non brucia.
Haldrek: E se domani non la ritroviamo?
Maerin: Allora domani sarò arrabbiata con me stessa. Stanotte no.
Maerin: A Brannoth ci andavo con mia madre, a comprare le mele.
Maerin: C'è una donna che ti fa sempre il peso buono. Non so nemmeno come si chiama.
Arrivano che è già buio. Il vento ha portato i fuochi sul tetto del granaio, e tra le case scendono i lupi.
Davanti alla porta c'è un uomo solo, con una scure. Non lascia avvicinare nessuno, né lupi né persone.
Haldrek: Quello non riconosce più nessuno. Se gli vai vicino con una lama in mano, ti dà la scure in testa.
Maerin: Lasciatelo a me. Se riesco ad arrivargli accanto, gli parlo.

=== granaio
sfondo: villaggio
~ villaggio_salvo = si
Alba. La Bruma si ritira tra le case, e i fuochi si spengono uno alla volta. Il granaio non ha più il tetto. La gente c'è ancora.
-> (drusk_con_noi) granaio_zeno
Ulmgar: Quello con la scure è ferito, ma se la cava.
Ulmgar: Ha un taglio lungo sull'avambraccio, e due dita che domani non chiuderà.
Ulmgar: Non ha voluto dirmi il suo nome.
Ulmgar: Si è fatto fasciare in piedi, guardando la strada, e poi è tornato a spalare la cenere.
-> granaio_alba

=== granaio_zeno
Drusk: L'altra sera sono venuti in quattro a staccare la campana.
Drusk: Io gli ho tenuto la scala. Me l'avevano chiesto per piacere.
Drusk: Ho chiesto: e stanotte? Mi hanno detto di stare tranquillo.
Maerin: E sei stato tranquillo?
Drusk: Ho dato fuoco alla paglia.
Drusk: Un covone solo, in mezzo alla strada, lontano dai muri. Ho misurato i passi.
Drusk: Il resto l'ha fatto il vento.
Ulmgar: Hai bruciato il granaio per paura dei lupi?
Drusk: Ho bruciato il tetto di tutti, per paura dei lupi.
Drusk: Il grano di un anno. La casa dei Vennar, che avevano appena rifatto le travi.
Drusk: Se cercate qualcuno con cui prendervela, sono qui. Non mi sposto.
Maerin: Cerco qualcuno che mi aiuti a riprendere due campane, la tua e la mia.
Maerin: E che sappia tenere una porta da solo per mezza notte.
Maerin: Ti ho visto. Non hai fatto un passo indietro.
Drusk: Questo lo so fare. Mi chiamo Drusk.
-> granaio_alba

=== granaio_alba
Da un tetto scende una bambina, con una capra in braccio e la faccia nera di fumo.
Nyssel: Io li ho contati tutti, i lupi. Erano diciannove.
Nyssel: Sono passati davanti alla mia finestra e non l'hanno nemmeno guardata.
Nyssel: E io ero lì, con la candela e tutto.
Sirrel: E dove andavano?
Nyssel: Al campanile. Ma la campana non c'è più, e allora giravano in tondo.
Nyssel: Come la capra quando le sposti la ciotola.
Nyssel: Lei poi si arrabbia e morde. Anche loro.
Ulmgar: Vieni qui, piccola. Ti sei scottata le mani, fammele vedere.
Ulmgar: Conta fino a venti, che questa pomata brucia un poco.
Maerin: E mentre conti dimmi una cosa. Hai visto un carro, con un telo grigio?
Nyssel: Quello è per finta.
Nyssel: La campana grossa l'hanno messa su una zattera, l'altra notte, mentre staccavano la nostra. Aveva un otto sul bordo.
Maerin: È la mia. L'hanno mandata per fiume.
Maerin: Quell'otto l'ha inciso mio nonno, che non sapeva scrivere. Era storto, con la pancia di sotto più larga?
Nyssel: Storto, sì. Sembrava un pupazzo di neve.
Haldrek: Per fiume, alla torre si arriva in un giorno. Sarà già là.
Maerin non risponde subito. Conta i tetti che mancano, poi le persone sedute in strada.
Maerin: Allora la campana aspetterà. Questa gente no.
Maerin: Da noi ci sono le mura, e una cantina grande sotto la locanda. Venite tutti ad Aldervane.
Maerin: Chi non cammina sale sul carro del fieno.
Haldrek: Voi venite con il carro, piano, dietro di noi.
Haldrek: Noi andiamo avanti a vedere se il ponte è libero.
-> sosta

=== verso_carro
sfondo: monte
Maerin: Senza la campana la Bruma scenderà anche su Aldervane, e non per una notte sola.
Maerin: Andiamo al carro.
Sirrel: Il fumo è raddoppiato da quando siamo qui. L'ho guardato io, mentre parlavate.
Sirrel: E Brannoth?
Maerin: Se facciamo in fretta, ci arriviamo prima di notte.
Maerin: Il carro è a due ore. Lo fermiamo, giriamo i buoi, scendiamo. Si può fare.
Sirrel: Lo stai dicendo a me o a te?
Nel pomeriggio raggiungono il passo. Il carro è fermo in cima, con i soldati tutti attorno.
Sirrel: Quella con il fuoco in mano la conosco. È Kessrin, siamo cresciute insieme.
Maerin: Allora devo arrivarle accanto, prima che ci arrivi una freccia.

=== carro
sfondo: monte
~ campana_presa = si
Maerin tira via il telo. La campana è piccola, e sul bordo non c'è un otto. C'è una spiga.
Maerin: Non è la mia.
-> (kessrin_con_noi) carro_selce
Capocarro: Certo che no. La tua è scesa al fiume ieri notte.
Capocarro: Il fumo l'hai visto bene, dal crinale? L'abbiamo fatto alto apposta.
Maerin: E questa di chi è?
Capocarro: Di Brannoth. L'abbiamo staccata ieri sera.
-> carro_discesa

=== carro_selce
Kessrin: La tua è scesa al fiume ieri notte.
Kessrin: Questo carro lo fanno vedere apposta a chi li segue.
Kessrin: Il fumo l'ho fatto io. Mi hanno detto di accendere a mezzogiorno, con la legna verde, che si vedesse dal crinale.
Kessrin: Mi è venuto dritto come un palo.
Maerin: E questa di chi è?
Kessrin: Di Brannoth. L'ho vista staccare, e ho chiesto quando sarebbe arrivata quella nuova.
Kessrin: «Subito», mi hanno detto. Era ieri.
Sirrel: E tu ci hai creduto.
Kessrin: Mi avevano promesso anche un forno per il pane. Un forno mio, con la volta di mattoni.
Kessrin: Tre anni fa.
Kessrin: Se mi volete, vengo. So accendere e so spegnere.
Kessrin: E laggiù, stanotte, serve una che sappia spegnere.
-> carro_discesa

=== carro_discesa
sfondo: torre
Haldrek: Per fiume, alla torre si arriva in un giorno.
Haldrek: La tua non la riprendiamo, Maerin. Non oggi.
Maerin non lo ascolta. In fondo alla valle il sole è sceso, e il fumo nero adesso è rosso.
Haldrek: Brannoth. Stanotte non avranno né la campana né noi.
Haldrek: Ho detto io di venire al carro. Ricordatelo, dopo, quando cercherai qualcuno con cui prendertela.
Maerin: La loro campana ce l'abbiamo noi. Girate questo carro!
Maerin: Sirrel, davanti con una torcia. Haldrek, al freno. Andiamo!
Scendono per tutta la notte. Quando arrivano è l'alba, e i fuochi si sono spenti da soli.
-> granaio_spento

=== granaio_spento
sfondo: villaggio
A Brannoth le case non hanno più il tetto. C'è soltanto una bambina, seduta davanti al campanile, con una capra.
Maerin: Ehi, piccola. Guardami. Sei ferita?
Maerin: Dove sono tutti?
Nyssel: Nel bosco. Siamo scappati quando il vento ha portato il fuoco sulle case.
Nyssel: Io sono tornata a prendere la capra. Era legata. Nessuno si ricorda mai di slegarla.
Sirrel: E i lupi?
Nyssel: Erano diciannove. Mi sono passati davanti e non mi hanno nemmeno guardata.
Nyssel: Andavano al campanile, ma era vuoto, e allora giravano in tondo. Come lei quando le sposti la ciotola.
Ulmgar: Vieni qui, piccola. Ti sei scottata le mani. Apri, fammi vedere.
Nyssel: Mio fratello dice che ieri quattro persone hanno visto il fumo, dal crinale, e sono andate dall'altra parte.
Nyssel: È partito a cercarle con la scure.
Nyssel: Lui non si arrabbia mai. Ieri sì.
Maerin: Eravamo noi.
Nyssel: Lo so. Vi ho visti dal tetto.
Maerin guarda la campana sul carro. Non c'è più un campanile a cui appenderla.
Maerin: Vieni con noi ad Aldervane. Tu, la capra e gli altri. C'è posto, ci sono le mura.
Nyssel: No. Io aspetto mio fratello.
Nyssel: Voi andate, che ad andarvene siete bravi.
Le lasciano il pane e le bende. La campana torna sotto il telo, e nessuno sale sul carro: camminano tutti.
-> sosta

=== sosta
sfondo: bosco
Metà mattina. Sulla via di casa si fermano in riva al fiume. Nessuno ha dormito.
Haldrek: Un'ora, non di più.
Haldrek: Poi passiamo dal ponte della segheria. Da questa parte del fiume è l'unico che regge un carro.
Maerin: Un'ora. Poi a casa.
Maerin: Ho addosso il vestito della festa da tre giorni. Se mia madre mi vedesse, non mi farebbe entrare.
Sirrel: Togliti almeno il nastro dai capelli. Si impiglia in tutti i rami.
Sirrel: Sono due giorni che ti seguo solo guardando i fili.
Maerin: Tienilo tu. Dicono che porta bene fino all'ultimo ballo.
Maerin: Il mio è finito al settimo rintocco.
~ pegno_nastro
-> citta_fiume

=== citta_fiume
sfondo: bosco
Mezzogiorno. Le seghe si sentono prima ancora di vedere il ponte.
Sirrel: Quello è il bosco di Ellwen, l'ultimo rimasto. Casa mia è là dentro, sul faggio più alto.
Sirrel: È una piattaforma: quattro assi e un telo cerato. Ci sale solo chi sa dove mettere i piedi.
Maerin: La vedo da qui.
Sirrel: Appunto. Fino a ieri, da qui, non si vedeva.
Bodrik li aspetta davanti al ponte, con le braccia incrociate.
-> (paga_presa) bodrik_rancore
-> bodrik_amico

=== bodrik_amico
Bodrik: La campanara! L'altro giorno la mia squadra ha avuto la paga, grazie a te.
Bodrik: Mia moglie ha fatto la minestra con il lardo. Perciò ti parlo chiaro, invece di gridare.
-> bodrik_patto

=== bodrik_rancore
Bodrik: La campanara.
Bodrik: L'altro giorno mio figlio mi ha chiesto perché non c'era la cena. Gli ho detto che eri passata tu.
Maerin: Mi dispiace, Bodrik.
Bodrik: Dillo ai miei uomini. Oggi tornano a casa con le mani vuote.
Bodrik: Nove uomini, sette giorni. La sera me li sono trovati tutti sulla porta.
Bodrik: Ma oggi ho un guaio più grosso di te.
-> bodrik_patto

=== bodrik_patto
Bodrik: Stanotte la Bruma è uscita da quegli alberi. Mancano due dei miei.
Bodrik: Durrag e il ragazzo nuovo. Erano di turno alle cataste.
Bodrik: Stamattina il fuoco era ancora acceso, e loro non c'erano più.
Ulmgar: Come sarebbe, mancano? Feriti, scappati? Se c'è del sangue voglio vederlo, capomastro.
Bodrik: Abbiamo trovato solo gli stivali. Due paia, in fila, come davanti a un letto.
Bodrik: Tra poche ore sarà di nuovo buio.
Bodrik: Se buttiamo giù il bosco, la Bruma non avrà più da dove uscire.
Sirrel: Sono sessanta faggi, Bodrik, e sono gli ultimi della valle. Dopo restano solo i sassi.
Bodrik: Restiamo anche noi, ragazza.
Maerin guarda Sirrel, poi gli uomini di Bodrik. Qualcuno ha l'età di Jorrin.
* Aiutali ad abbattere il bosco -> bosco_taglia
* Mettiti davanti agli alberi -> bosco_difendi
* Chiedi perché proprio adesso -> bosco_chiedi

=== bosco_taglia
~ taglio = si
Maerin: Due uomini non sono tornati. Non posso dire agli altri di aspettare il terzo.
Sirrel: È casa mia, Maerin.
Maerin: Lo so. Ad Aldervane ce n'è una anche per te.
Maerin: È la stanza sopra la mia, quella con la finestra sull'orto. È vuota da anni.
Sirrel: Una stanza ha la porta, Maerin. Il mio faggio no.
Sirrel: Dammi una scure. Se deve cadere, lo butto giù io. So da che parte pende.
Cadono i primi alberi. Poi dal bosco, in pieno giorno, comincia a uscire la nebbia.
-> segheria

=== bosco_difendi
~ difesa_bosco = si
~ ascolto + 1
Maerin: No. Questo lo lasciate in piedi.
Maerin: Due giorni fa ho fatto una promessa a lei, e intanto il suo bosco l'hanno tagliato lo stesso. Questo no.
Bodrik: E stanotte, ai miei uomini, che cosa dico?
Maerin: Di venire ad Aldervane. Dietro le mura c'è posto.
Bodrik: E con quale paga? Se stasera il bosco è ancora lì, il Reggente non ci dà un soldo.
Bodrik: Tu mi parli di mura, io ti parlo di pane. Non stiamo parlando della stessa notte.
Sirrel: Maerin, si sono fermati. Stanno posando le seghe.
Haldrek: Posano le seghe, sì. E prendono le scuri.
Haldrek: Dietro di me, tutte e due. E tu, Maerin, attenta al polso.
-> segheria

=== bosco_chiedi
~ domanda = si
~ ascolto + 1
Maerin: Questo bosco è qui da sempre. Perché lo tagliate proprio adesso?
Bodrik: C'è scritto sul contratto.
Bodrik: «Abbattere il bosco di Ellwen, perché la Bruma non vi trovi riparo.» Con il timbro.
Bodrik: Tieni, leggi. Io lo so a memoria, l'ho letto alla squadra due volte.
Maerin: E sotto il timbro c'è una data. È di un mese fa.
Bodrik: E allora?
Maerin: Un mese fa le campane erano otto, e la Bruma stava oltre i monti.
Maerin: Io suonavo ogni sera, Bodrik. Non mancava niente.
Maerin: Come faceva il Reggente a sapere che sarebbe arrivata qui?
Bodrik rilegge il foglio, due volte. Dietro di lui un uomo vestito di grigio chiude un registro.
Pellwick: I contratti non si leggono, capomastro. Si eseguono.
Pellwick: La data è una questione d'ufficio, e l'ufficio sono io.
Pellwick: Soldati, a me!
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
Bodrik: Barba di legno. I faggi vecchi marciscono così, da dentro, a fili. Ne ho aperti cento.
Sirrel: Ci ho dormito accanto per otto anni. Non era marcio.
Sirrel: D'inverno il tronco era tiepido, e io pensavo che fosse il mio fiato.
Ulmgar: Sirrel, fammi vedere la mano. Hai una scheggia lunga un dito e la stai stringendo.
Ulmgar: Aprila, da brava.
Bodrik: Stanotte i miei dormiranno. Tieni, cento rintocchi. Ve li siete guadagnati, e il ponte è vostro.
Bodrik: Ragazza, mi dispiace per l'albero. Lo so che era tuo.
Sirrel raccoglie dall'erba una tazza, l'unica cosa rimasta intera. La mette nello zaino e passa il ponte per prima.
-> verso_ceneri

=== segheria_difesa
~ bosco_salvo = si
Bodrik si siede su un tronco. I suoi uomini non guardano né lui né Maerin.
Maerin: Venite con noi. Per le mura dicevo davvero.
Maerin: C'è la cantina della locanda. Ci stanno in cinquanta, e Nonna Yrsel non ha mai mandato via nessuno.
Bodrik: E domani? Tu difendi gli alberi e poi vai a casa. Io, a casa, ci devo portare la paga.
Bodrik: Oggi hai rotto il naso a un ragazzo di sedici anni.
Bodrik: È bravo. Voleva solo finire la giornata.
Maerin: Che cosa posso fare?
Bodrik: Per oggi hai già fatto abbastanza. Passa, il ponte è aperto.
Sirrel aspetta di essere dall'altra parte, prima di parlare.
Sirrel: Nessuno l'aveva mai fatto, per quegli alberi. Volevo dirtelo.
Sirrel: Di solito davanti al tronco ci sono io, e gli altri ridono.
Sirrel: Tieni il mantello. È quello con cui passo il guado.
Sirrel: È brutto, ma i rami lo conoscono.
~ pegno_mantello
Maerin: Ringraziami domattina, se quegli uomini ci sono ancora.
-> verso_ceneri

=== segheria_domanda
~ bosco_salvo = si
~ data_contratto = si
Bodrik: Un mese. E io a cercare la Bruma dietro ogni albero.
Bodrik: Ho fatto fare i turni di notte. Durrag alle cataste ce l'ho messo io, con le mie mani.
Maerin: Il Reggente sapeva che sarebbe scesa. È lui che toglie le campane.
Haldrek: Attenta. Questa è un'accusa.
Maerin: No. È una data.
Bodrik: Per oggi le seghe stanno ferme.
Bodrik: Ma i miei due uomini non sono tornati, e questo non è scritto su nessun foglio.
Sirrel (sorriso): Grazie, Bodrik.
Bodrik: Ringrazia la data, ragazza. Passate, prima che ci ripensi.
-> verso_ceneri

=== verso_ceneri
sfondo: villaggio
~ sei_campane = si
Tramonto. Oltre il ponte c'erano i pascoli. Adesso è tutto nero, e la cenere è ancora calda.
Haldrek: Questo non è un incendio. I bordi sono dritti, hanno bruciato con ordine.
Haldrek: Ci vogliono due squadre, una fila di secchi e un ufficiale.
Sirrel: Un altro posto dove la Bruma non deve trovare riparo.
Sirrel: Qui il trifoglio arrivava al ginocchio. Le lepri ci facevano le gallerie.
Da lontano cominciano le campane. Nessuno parla, finché non finiscono.
Maerin: Sei. Quattro sere fa erano otto.
Maerin: Manca quella di Brannoth. Aveva la voce più alta di tutte, entrava per seconda.
Ulmgar: Maerin. Guarda la cenere.
La cenere si muove. E non c'è un filo di vento.
-> ceneri

=== ceneri
sfondo: villaggio
Oltre la collina c'è una casa sola, con la luce accesa. Un vecchio apre la porta prima che bussino.
Morwick: Venite dentro.
Morwick: Quelli girano da ieri, da quando i soldati hanno bruciato i pascoli.
Morwick: Pulitevi i piedi, che la cenere non va più via.
Morwick: C'è del latte caldo. È di pecora, a qualcuno non piace.
Maerin: I lupi? E voi state bene?
Morwick: Stiamo bene, io e le mie trenta pecore. I lupi annusano il recinto e tirano dritto, verso su.
Morwick: Stanotte, per paura, ho scosso il campanaccio della capobranco.
Morwick: Non sono scappati. Si sono seduti tutti, come cani che aspettano.
Maerin: Con la mia campana scappano, e con la sua si siedono. Allora la differenza la sentono.
Haldrek: Vanno dove c'è una campana. O dove c'era.
Maerin: Non ha senso. Le campane li fermano. Perché dovrebbero cercarle?
Sirrel: Allora a togliere le campane sono in due. La Bruma e il Reggente.
Per un momento si sente soltanto il fuoco nel camino.
Haldrek: Vuoi dire che sono d'accordo?
Sirrel: Voglio dire che vanno a prendere le stesse cose.
Sirrel: Se trovo due volpi sulla stessa pista, non mi chiedo se si sono parlate.
Sirrel: Guardo dove porta la pista.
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
Ulmgar si mette gli occhiali e guarda la luce da vicino, come guarda le gole.
Ulmgar: Da quanto tempo ce l'hai?
Maerin: Dalla cappella. Mi si è posata sulla mano, e non sono riuscita a schiacciarla.
Maerin: Jorrin dice che lì dentro c'è la gente che la Bruma si è portata via.
Maerin: Se è vero, io devo sapere chi ho in tasca.
Ulmgar: Gente, lì dentro, io non ne vedo, e gli occhiali sono buoni.
Ulmgar: Vedo una cosa che ha freddo. Guarda, si tira indietro dalla lente.
Maerin: Di giorno è fredda. Verso sera si scalda un poco.
Ulmgar: Mio padre le chiamava fuochi di palude e le scacciava con il cappello.
Ulmgar: Una così da vicino non l'ha mai vista nemmeno lui.
Ulmgar: Da medico ti direi di lasciarla andare. Non so che cosa mangia né quanto dura.
Ulmgar: Ma la tasca è tua.
Maerin: La tengo. E a Haldrek lo dico?
Ulmgar: Quando ti va. Però prima glielo dici e poi gliela mostri.
Ulmgar: Quello dorme con lo scudo sotto il letto.
Ulmgar: E se scopri che cosa mangia, dimmelo. Sono curioso davvero.
-> verso_lanterne

=== luce_taciuta
Maerin: Arrivo! Avevo un sasso nella scarpa.
Ulmgar: Beata te, che ne hai uno solo.
Ulmgar: Io ne ho due, e uno è lo stesso da Brannoth. Ormai gli ho dato un nome.
-> verso_lanterne

=== verso_lanterne
sfondo: torre
Notte. Dalla strada si vede il ponte di Aldervane. È pieno di lanterne.
-> (grubbok_a_casa) grubbok_avvisa
~ grubbok_nemico = si
Grubbok (ira): Sono loro, capitana! Quelli che hanno preso d'assalto il mio ponte!
Grubbok (ira): Mi hanno legato a un palo per mezza giornata!
Grubbok (ira): E sono passate due capre senza pagare!
-> ardreth

=== grubbok_avvisa
Da un cespuglio esce Grubbok, senza elmo e con una cesta di cipolle.
Grubbok: Ssst! Sul ponte c'è la capitana Ardreth, con la sua squadra. Cerca te.
Maerin: Tu non dovevi tornare a casa?
Grubbok: Ci sono tornato. Abito lì, dietro il forno, te l'avevo detto.
Grubbok: Le ho detto che eravate passati dal mulino, e ha mandato i suoi più grossi a controllare.
Grubbok: Mi tremano ancora le ginocchia.
Haldrek: Allora ne ha meno sul ponte. Grazie, Grubbok.
Grubbok: Grazie di che cosa? Io sono qui per le cipolle.
-> ardreth

=== ardreth
Una donna in armatura viene avanti da sola, fino a metà del ponte.
Ardreth: Maerin di Aldervane. Sono la capitana Ardreth, seconda compagnia della torre.
Ardreth: Il Reggente ti invita alla torre. Viaggerai a cavallo e mangerai alla sua tavola.
Ardreth: Sarai trattata bene, e ne rispondo io.
Maerin: Prima mi ruba la campana, e poi mi invita?
Maerin: Sono tre giorni che le corro dietro. Bastava bussare.
Ardreth: Le campane le raccoglie tutte attorno a una sola, più grande.
Ardreth: Suonerà una volta, e della Bruma non resterà niente.
Ardreth: Gli serve una brava campanara. Mi dicono che in nove anni non hai mancato una sera.
Maerin: Una l'ho mancata, e guarda com'è finita.
Maerin: Stasera ne ho contate sei. Finché quella grande non suona, che cosa facciamo?
Ardreth: Fino a quel giorno si tiene duro. Lo chiedo a te come lo chiedo ai miei.
Maerin: Dietro di te c'è casa mia, senza campana, ed è notte. Fammi passare.
Ardreth: Prima vieni con me. È un ordine, e gli ordini io li porto a termine.
-> lanterne

=== lanterne
sfondo: torre
~ ardreth_vista = si
Ardreth si toglie l'elmo. Dal fiume sale la nebbia, e i suoi soldati si stringono attorno alle lanterne.
Maerin: Perché ci credi tanto, a quella campana?
Ardreth: Mio figlio si chiamava Ollin. Aveva sette anni.
Ardreth: Una sera ha sentito bussare, e ha aperto.
Ardreth: Io ero in cortile a ferrare il cavallo. Gli avevo detto di non aprire a nessuno.
Maerin: Chi era?
Ardreth: La Bruma. Quando sono arrivata alla porta, c'era soltanto la nebbia.
Ardreth: La minestra era ancora sul tavolo. Aveva già messo due cucchiai.
Sirrel: Ma i lupi le case non le guardano.
Sirrel: A Brannoth erano diciannove, e non hanno toccato una porta. L'ha detto una bambina.
Ardreth: La mia l'hanno guardata.
Sirrel abbassa gli occhi. Ardreth si rimette l'elmo.
Ardreth: Dirò al Reggente che ti ho trovata e che avevi da fare.
Ardreth: Posso dirlo una volta. Non due.
Ardreth: Metti qualcuno sulle mura, stanotte. Anche senza campana, uno che guarda serve sempre.
-> (villaggio_salvo) rientro_gente
-> rientro_campana

=== rientro_gente
sfondo: villaggio
Quelli di Brannoth entrano ad Aldervane uno alla volta. Nonna Yrsel sta sulla porta, con una pentola in mano.
Nonna Yrsel: Quanti sono?
Maerin: Tutti.
Nonna Yrsel: Allora metto su anche l'altra pentola.
Nonna Yrsel: Su, su, levati quel vestito, che sta in piedi da solo. Poi mangi. Poi parli.
-> campanile_vuoto

=== rientro_campana
sfondo: villaggio
Jorrin aiuta a spingere il carro sotto il campanile. Poi vede la spiga sul bordo.
Jorrin: Questa non è la nostra. È più piccola, e ha la voce più alta. Si capisce già da come è fatta la bocca.
Jorrin: Maerin?
Maerin: È quella di Brannoth.
Jorrin: E quelli di Brannoth dove sono?
Maerin non risponde. Jorrin rimette il telo sulla campana, piano, come si copre uno che dorme.
-> campanile_vuoto

=== campanile_vuoto
sfondo: torre
Maerin sale fino al gancio vuoto. Giù in piazza, il lampione del Reggente è l'unica luce accesa.
-> (luce_con_noi) campanile_luce
Jorrin: Sono salito lo stesso, ogni sera. Non ridere. Stavo qui e ascoltavo le altre.
Jorrin: Domani montano altri dieci lampioni. Dicono che con quelli non serviranno più le campane.
Maerin: Chi lo dice?
Jorrin: Quello che ha montato il primo.
Jorrin: Dice che si accende da solo. Ci ho girato intorno un'ora per trovare il trucco.
Maerin: E l'hai trovato?
Jorrin: No. Ho trovato due rintocchi sotto la panca. Li ho dati a Yrsel, per il brodo.
-> arrivo

=== campanile_luce
Maerin sbottona la tasca e apre la mano. La luce si riaccende piano, come se si svegliasse.
Maerin: Sono due giorni che ti porto in giro e non so che cosa sei.
Maerin: Se sei qualcuno, batti un colpo.
La luce batte. Una, due, tre volte.
Maerin: Tre. Come le tacche di mia madre, sul muro della cappella.
Giù in piazza, il lampione si spegne e si riaccende. Una, due, tre volte.
-> arrivo

=== arrivo
sfondo: villaggio
# Capitolo 3: Aldervane
~ a_casa = si
Mattina ad Aldervane. Il gancio del campanile è ancora vuoto, ma qualcuno ci ha tolto le ragnatele.
Jorrin: Ho spazzato anche il davanzale, per abitudine. Ma era già pulito.
Jorrin: Quella polvere grigia, da quando non suoni, non c'è più.
-> (polvere_vista) arrivo_polvere
Maerin: È il bronzo che si consuma. Senza campana non si consuma niente.
-> arrivo_conta

=== arrivo_polvere
Maerin: Non è bronzo, Jorrin. L'ho vista anche nell'erba, alla cappella.
Maerin: È quello che lascia la Bruma, quando suoni.
Jorrin: E io la spazzavo con la scopa di mia zia!
-> arrivo_conta

=== arrivo_conta
sfondo: villaggio
Jorrin: Ieri sera ne ho contate sei.
Jorrin: Stanotte hanno staccato anche quella di Dunmarrow. Stasera saranno cinque.
Jorrin: Me l'ha detto il lattaio, che l'ha saputo dal cugino.
Jorrin: Sono arrivati col buio, hanno fatto firmare il campanaro e via. Come con me.
Maerin (ira): Come con te, sì. Una firma e via.
Maerin (ira): Almeno quello di Dunmarrow avrà gridato.
Jorrin: Ho gridato anch'io, Maerin! Avevo le mani legate.
Jorrin: Ma non c'era nessuno. Eravate tutti alla festa.
Maerin: E noi siamo qui a guardare un gancio.
Maerin: Otto, sette, sei, cinque... Tra una settimana che cosa conteremo?
Haldrek: Noi siamo qui a dormire. Un giorno solo.
Haldrek: Hai gli occhi di una che ha fatto tre turni di fila.
Haldrek: E io ho un ginocchio che cigola come una porta.
-> (villaggio_salvo) arrivo_gente
Jorrin: La campana di Brannoth è sotto il telo. Angrith dice che in un'ora la appende al posto della nostra.
Jorrin: Ha già guardato il gancio. Dice che va allargato di un dito, e poi regge.
Maerin: Non è nostra.
Jorrin: E di chi è, se a Brannoth non c'è più nessuno?
Maerin: Di una bambina con una capra.
Maerin: Mi ha guardata in faccia e mi ha detto che ad andarcene siamo bravi.
Maerin: Finché non viene a prenderla, quella campana resta sotto il telo.
-> arrivo_lampioni

=== arrivo_gente
Nonna Yrsel: Quelli di Brannoth sono trentuno, e i materassi sono venti.
Nonna Yrsel: Li ho messi in fila per altezza.
Maerin: Yrsel, non sono posate.
Nonna Yrsel: Per altezza si fa prima. I piccoli dormono di traverso, tre per materasso.
Nonna Yrsel: E la capra dorme dove le pare.
Nonna Yrsel: Ah. Lo Scrivano ti ha lasciato un quaderno.
Nonna Yrsel: Dice che chi si scrive gli sbagli non li rifà.
~ pegno_quaderno
Nonna Yrsel: Tu stanotte hai dormito? Non rispondere, lo vedo.
Nonna Yrsel: C'è il brodo sul fuoco. Prima il brodo, poi il campanile.
-> arrivo_lampioni

=== arrivo_lampioni
In piazza c'è un uomo vestito di grigio, con un registro. Misura le strade a passi, e a ogni dieci fa una crocetta per terra.
-> (domanda) arrivo_bilancia
Maerin: Che cosa sta facendo?
Pellwick: Ispettore Pellwick, opere pubbliche.
Pellwick: Prendo le misure per dieci lampioni nuovi, dono del Reggente. Uno per crocetta.
Pellwick: La prego di non camminare sulle crocette. Il gesso è contato.
-> arrivo_dono

=== arrivo_bilancia
Maerin: Lei! Ieri ci ha mandato addosso i soldati per una data su un foglio.
Maerin: Come ha il coraggio di farsi vedere qui?
Pellwick: Alla segheria ero in servizio, e sono in servizio anche qui.
Pellwick: Prendo le misure per dieci lampioni nuovi, dono del Reggente.
Pellwick: Se ha un reclamo, lo metta per iscritto. Si consegna alla torre, in tre copie.
-> arrivo_dono

=== arrivo_dono
Maerin: La nostra campana ce l'avete portata via voi, di notte. Rivogliamo quella.
Maerin: I lampioni non li abbiamo chiesti.
Pellwick: Infatti sono un dono. Il carro arriva oggi pomeriggio.
Pellwick: Olio non ne serve, stoppino nemmeno. Si accendono da soli al tramonto.
Pellwick: Con questi, le campane non vi serviranno più.
Jorrin: E se il carro non arriva prima di sera?
Pellwick: I carri della torre arrivano sempre.
-> citta_rifugio

=== citta_rifugio
sfondo: villaggio
Pomeriggio. Il carro dei lampioni non è arrivato. Dal bosco sotto le mura sale un grido, poi un altro.
Sirrel: Lupi. In pieno giorno, sulla strada della torre.
Sirrel: Sento anche i cavalli. Sono due, e uno è già a terra.
Haldrek: È il carro della torre. Potremmo anche arrivare tardi.
Maerin: Sono uomini su un carro, Haldrek.
Maerin: Prendi lo scudo.
-> casse

=== casse
sfondo: bosco
Gli uomini del carro si alzano uno alla volta: due lampionai e la scorta. Hanno le ginocchia sbucciate, e nient'altro.
Maerin: Siete stati fortunati.
Maerin: Fermo, tu, non ti alzare di scatto. Prima fatti guardare da Ulmgar.
Soldato: Non ci hanno nemmeno guardati!
Soldato: Io ero per terra, ne avevo uno sopra, e mi ha scavalcato come un sacco.
Soldato: Volevano le casse. Le graffiavano e piangevano.
Soldato: Giuro, piangevano.
Sirrel porta una cassa rotta. Dentro c'è un lampione con il vetro spaccato. È spento.
Sirrel: Quando si è rotto è uscita una luce. Piccola, grande come un'unghia.
Sirrel: È volata nel bosco, e metà dei lupi le è corsa dietro.
Sirrel: Non per prenderla. Le stavano attorno, come si sta attorno a uno che è caduto.
-> (luce_con_noi) casse_tasca
Maerin: Haldrek, che cosa c'è dentro un lampione?
Haldrek: Alla torre arrivavano già accesi, con il vetro piombato. Ci dicevano di non aprirli e di non scuoterli.
Haldrek: Ho sempre pensato a un olio.
Sirrel: Questo non scotta. E l'olio non vola via.
Haldrek: No. E per una goccia d'olio un lupo non piange.
Ulmgar: E a voi che li portate, giovanotto, che cosa hanno detto che c'è dentro?
Soldato: A noi dicono di non farli cadere. Ahi.
-> casse_ritorno

=== casse_tasca
Maerin si mette una mano sulla tasca. Quella che porta lei è uguale.
-> (luce_detta) casse_promessa
Maerin: Haldrek, che cosa c'è dentro un lampione?
Haldrek: Alla torre arrivavano già accesi, con il vetro piombato. Ho sempre pensato a un olio.
Haldrek: Ma l'olio non vola, e questo è volato.
Ulmgar: E a voi che li portate, giovanotto, che cosa hanno detto che c'è dentro?
Soldato: A noi dicono di non farli cadere. Ahi.
-> casse_ritorno

=== casse_promessa
Maerin: Ulmgar, tuo padre le scacciava con il cappello.
Maerin: La torre invece le mette in cassa, con la paglia intorno.
Ulmgar: Mio padre una cassa della torre non l'ha mai vista aperta. E fino a oggi nemmeno io.
Ulmgar: Ieri ti ho detto di lasciarla andare. Lo penso ancora, e adesso con più paura.
Maerin: E se la tengo?
Ulmgar: Allora tieni la tasca abbottonata, davanti a chi porta lo stemma.
Ulmgar: Se le chiudono in cassa, è perché le vogliono.
-> casse_ritorno

=== casse_ritorno
Haldrek: Prima le campane, adesso le luci. La Bruma ruba tutto quello che la tiene lontana.
Sirrel: O si riprende qualcosa.
Haldrek: Si riprende che cosa?
Sirrel: Non lo so. Hai sentito il soldato: graffiavano le casse e piangevano.
Sirrel: Io, quando rubo, non piango.
-> allarme

=== allarme
sfondo: villaggio
Sera. Suonano cinque campane. Poi il vento cambia, e porta odore di pece.
Sirrel: Vedo delle torce sulla strada nord. Sono tante, e marciano al passo.
Ulmgar: Soldati del Reggente. Vado a mettere l'acqua a bollire, che di bende ne ho solo per dieci.
Ulmgar: Ma che cosa vengono a prendersi, adesso? Anche il gancio?
Haldrek: Vengono a prendere Maerin.
Haldrek: Ardreth ci ha coperti finché ha potuto. Adesso non può più.
Haldrek: Chiudete la porta grande! Chi ha un forcone salga sulle mura.
Haldrek: Jorrin, porta i bambini in cantina, e conta le teste due volte.
-> (villaggio_salvo) allarme_selce
-> allarme_zeno

=== allarme_selce
-> (kessrin_con_noi) assedio
Sirrel: C'è una fuochista con loro. È Kessrin, siamo cresciute nella stessa strada.
Sirrel: Sua madre faceva il pane per tutto il vicolo.
Sirrel: Kessrin non brucia le case, Maerin. Parlale.
-> assedio

=== allarme_zeno
-> (drusk_con_noi) assedio
Haldrek: Non sono solo soldati. C'è un uomo di Brannoth, con una scure.
Haldrek: Non marcia con loro. Gli cammina dietro, perché lo portino fin qui.
Maerin: È il fratello di Nyssel. Cercava me.
Maerin: Ha ragione a essere qui. Io, al suo posto, avrei fatto più in fretta.
Maerin: Fatemi arrivare fino a lui.
-> assedio

=== assedio
~ citta_difesa = si
All'alba i soldati si ritirano. Sulle mura c'è chi ride, chi piange e chi ha già cominciato a spazzare.
-> (villaggio_salvo e kessrin_con_noi) dopo_selce
-> (campana_presa e drusk_con_noi) dopo_zeno
-> bandiera

=== dopo_selce
Kessrin: Mi avevano detto di dar fuoco al granaio. Dicevano che era vuoto.
Kessrin: Tre giorni fa il fumo sul passo l'ho fatto io. Legna verde a mezzogiorno, perché tu mi venissi dietro.
Kessrin: Lì la scusa ce l'avevo: era soltanto fumo.
Kessrin: Per il vostro granaio, di scuse, non me n'è venuta in mente nessuna.
Kessrin: Sono rimasta lì con la torcia in mano, come una scema.
Sirrel: Sei in ritardo di sei anni.
Kessrin: Lo so. Ho portato il pane. Viene basso, ma si mangia.
-> bandiera

=== dopo_zeno
Drusk: Vi ho visti dal tetto, quel giorno. Quattro schiene, dietro a un carro.
Drusk: Ho pensato: tornano. Poi il tetto ha preso fuoco e ho smesso di pensare.
Drusk: Mia sorella è viva perché corre forte.
Maerin: Non ho una scusa. L'ho cercata per tutta la discesa, e non l'ho trovata.
Maerin: Ho una campana che è vostra, sotto un telo, e un posto a tavola.
Drusk: Comincio dal posto a tavola.
-> bandiera

=== bandiera
Con il sole arriva una donna sola, a piedi, con un fazzoletto bianco legato alla lancia. È Ardreth.
Ardreth: Ho nove feriti sotto le vostre mura. Vi chiedo di lasciarmeli riprendere.
Maerin: Stanotte, dalle mura, ho visto lo stesso stemma che avevi tu sul ponte. Li hai mandati tu?
Ardreth: No. Ho detto al Reggente che avevi da fare.
Ardreth: Lui ha mandato altri uomini, di notte, e a me non ha detto niente.
Ardreth: Erano ragazzi della terza compagnia. Reclute. Li ho addestrati io, e non sapevo nemmeno che fossero partiti.
Ulmgar: Due non si possono spostare, e li ho già messi alla locanda.
Ulmgar: Uno ha il fianco aperto. L'altro respira in un modo che non mi piace.
Ardreth: Allora resto anch'io. I miei non li lascio in casa d'altri.
Nonna Yrsel: Un letto c'è. Ma la lancia sta fuori dalla porta, come gli stivali.
Nonna Yrsel: E in casa mia gli ordini li do io.
Ardreth appoggia la lancia al muro. In quel momento Jorrin attraversa la piazza di corsa.
Jorrin: Pikkin non si trova! Ho guardato nel fienile, nel forno, sotto il carro.
Jorrin: Sua madre sta girando tutte le cantine.
Jorrin: Stanotte ho visto aperta la botola sotto il campanile. Credevo fosse il vento.
Jorrin: Dovevo chiuderla. Perché non l'ho chiusa?
Maerin: Perché ieri ti ho dato del vigliacco, e tu hai passato la notte a far la guardia a un gancio.
Maerin: È stata una cattiveria, Jorrin. Scusami.
Maerin: La botola la conosco, da piccola ci scendevo anch'io. Era l'unica cosa per cui mia madre si arrabbiava.
Maerin: C'è un canale, e dopo il canale si va a destra.
Maerin: Prendete una lanterna!
-> fogne

=== fogne
sfondo: sala
Ghesk fa segno ai suoi di raccogliere le pale.
Ghesk: E non c'è niente nemmeno qui. Una cappella, un pollaio, una fogna.
Ghesk: Se adesso mi mandano in un cimitero, chiedo il congedo.
Maerin: Perché mia madre avrebbe nascosto quel batacchio?
Ghesk: Bella domanda. Quando la fai alla torre, tutti hanno qualcosa da fare in un'altra stanza.
Ghesk: Io l'ho fatta due volte. La seconda mi hanno dato una pala.
Se ne va per il canale, con l'acqua alle ginocchia. In fondo alla galleria Pikkin è seduto davanti a un muro.
Pikkin: Mi ero perso, ed era tutto buio. Poi mi è caduta la scarpa nell'acqua.
Pikkin: Quelli con le pale mi hanno dato una coperta, ma puzza.
Pikkin: Poi una luce piccola mi ha fatto strada.
Pikkin: Ha bussato, e io ho bussato.
Maerin: Bussato come?
Pikkin: Tre volte. Adesso siamo amici.
Sirrel alza la lanterna. Il muro è dipinto, da una parte all'altra.
-> muro

=== muro
~ muro_visto = si
È la valle, con lo stesso fiume e gli stessi monti. Ma non c'è una casa, né un campanile. Ci sono prati, e migliaia di puntini gialli.
Haldrek: Io qui sotto non ci ero mai sceso. E dire che abito a venti passi.
Maerin: Quella è l'ansa del fiume, dove laviamo i panni. E quello è il colle del campanile, senza campanile.
Maerin: È qui. È Aldervane, prima.
Haldrek: Prima di che cosa?
Maerin: Prima di noi. E i puntini sono loro, Haldrek. Sono le luci.
Maerin: C'erano già, a migliaia, quando qui non c'era una casa.
Accanto a ogni prato c'era un nome, e tutti i nomi sono stati grattati via. Qualcuno, con un gesso, ne ha riscritto uno.
Maerin: «Suilen». È la scrittura di mia madre, con la esse coricata.
Maerin: E sotto ci sono tre tacche.
Sirrel: Io conosco ogni sentiero da qui ai monti, e questo nome non l'ho mai sentito. Chi gliel'ha detto?
Haldrek: Saranno stati i vecchi. In ogni paese ce n'è uno che chiama i prati come li chiamava suo nonno.
Maerin: I vecchi di qui li conosco, e «Suilen» non l'ha mai detto nessuno.
Maerin: Resta solo chi c'era prima.
Maerin: Una ha fatto strada a Pikkin, e quando lui ha bussato ha risposto. Sono vive.
Maerin: E a mia madre qualcuna ha parlato.
Ulmgar: Il gesso lo teneva sempre in tasca, tua madre.
Ulmgar: Una volta mi ha scritto la dose dello sciroppo sulla porta di casa, perché non la perdessi. C'è ancora.
Haldrek: Su, piccolo, in spalla, che hai un piede scalzo.
Haldrek: Pesi come un vitello.
Pikkin si tira su il cappuccio, anche se non piove. Per tutte le scale lo tiene chiuso con due mani.
-> citta_giorno

=== citta_giorno
sfondo: villaggio
Sera. Dalle mura contano le campane. Uno, due, tre, quattro. Aspettano ancora un po', per sicurezza.
Jorrin: Quattro.
Jorrin: I lampioni però sono accesi. Fanno una luce che sembra quella della luna.
Ardreth: Funzionano. Alla torre ne abbiamo cento, e la Bruma non ci è mai entrata.
Ardreth: Ho dormito sotto quei lampioni per undici anni. È l'unico posto dove ci sono riuscita.
Tutti i lampioni della piazza tremano insieme. Poi si voltano, come fiammelle in una corrente d'aria, verso il campanile.
Sirrel: La nebbia! Non viene dalle mura, viene su dalla botola!
Sirrel: Abbiamo guardato fuori tutto il giorno, e ce l'avevamo sotto i piedi.
Ardreth: Datemi la lancia.
Maerin: È fuori dalla porta, accanto agli stivali.
Ardreth: Allora aprite quella porta. Questi li conosco.
Ardreth: Bambini e vecchi in cantina, e che nessuno apra se sente bussare.
Ardreth: Nessuno. Nemmeno se riconosce la voce.
~ ardreth_con_noi = si
-> rovi

=== rovi
sfondo: villaggio
~ rovi_in_citta = si
L'alba ci mette tanto. Quando arriva, in piazza ci sono tre lenzuola.
Jorrin: Due sono i lampionai del carro. Erano qui da due giorni. Non so nemmeno come si chiamavano.
Jorrin: Uno mi aveva chiesto dov'era il pozzo. Gli ho detto: in fondo a sinistra. È tutto quello che ci siamo detti.
Maerin: E il terzo?
Maerin: Jorrin. Chi è il terzo?
Jorrin: Lo Scrivano. Stanotte ha fatto l'appello in cantina, e ne mancava uno. È uscito a cercarlo.
Il registro è ancora aperto. L'ultima riga è scritta a matita. «Jorrin. È in piazza, senza cappotto. Vado a prenderlo.»
Jorrin: Era venuto per me.
Jorrin: Io ero salito a guardare il gancio. Solo un momento. Non l'ho nemmeno sentito chiamare.
Maerin si siede accanto a lui. Dopo un po' prende la matita.
~ registro = si
Maerin: Come si chiamava davvero?
Nonna Yrsel: Emmerel. Trent'anni che ci chiede il nome, e nessuno gli ha mai chiesto il suo.
Nonna Yrsel: Veniva a mangiare da me il giovedì. Minestra d'orzo, sempre. Diceva grazie e contava le sedie.
Maerin lo scrive in fondo alla pagina. Poi chiude il registro, e lo tiene lei.
Ardreth: Hanno bussato, prima di entrare. Bussano sempre.
Ardreth: Adesso lo sapete anche voi.
-> processo_folla

=== processo_folla
Sono ancora tutti in piazza, quando il cappuccio di Pikkin si mette a brillare.
Mastra Angrith: Ne ha una addosso! Una di quelle!
Mastra Angrith: Tenete fermo il bambino! Piano, non fategli male. Scuotetegli il cappuccio!
Qualcuno la fa cadere e la chiude sotto una ciotola di vetro. È grande come un seme. Batte contro il bordo, piano.
Pikkin: Lasciatela! Non è stata lei!
Pikkin: Stanotte era con me, sotto il letto. Aveva paura anche lei! Tremava così forte che faceva rumore!
Dalla locanda esce l'ispettore Pellwick, con il suo libro dei conti sotto il braccio. Dietro ha la scorta del carro: gli uomini dalle ginocchia sbucciate.
Pellwick: Consegnatela a me, per favore.
Pellwick: Dieci lampioni in inventario, uno rotto, una luce che manca. È quella.
Mastra Angrith: La consegno alla mia incudine. Emmerel era amico mio.
Mastra Angrith: Gli ho fatto io il fermaglio del registro, e in trent'anni gliel'ho rifatto tre volte.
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
Maerin: Lo so. Ho scritto io il suo nome, stamattina, con la sua matita.
Maerin: Se servisse a farlo alzare, il martello lo terrei io.
Angrith guarda il martello, come se fosse di un'altra persona. Lo posa per terra.
Pellwick: Allora la prendo io. Di una luce che manca rispondo con lo stipendio.
Pellwick: Scorta, sgomberate la piazza!
-> processo

=== luce_chiedi
~ luce_difesa = si
~ ascolto + 1
~ pieta + 1
Mastra Angrith: Che domanda è? È una di loro.
Maerin: Ti ho chiesto se l'hai vista. Lei, questa.
Maerin: Stanotte ne ho viste cento, e venivano avanti. Questa ha passato la notte sotto un letto.
Maerin: Qualcuno l'ha vista fare qualcosa?
In piazza non risponde nessuno. Ognuno guarda quello accanto.
Nonna Yrsel: Io ho visto lui, sotto il letto, che le raccontava una storia per farla smettere di tremare.
Nonna Yrsel: Quella del gatto e del mugnaio. La raccontava tutta sbagliata.
Pellwick: Tutto molto toccante. Ma in inventario ne manca una, e non posso scriverci «raccontava storie».
Pellwick: Scorta!
-> processo

=== luce_mostra
~ luce_difesa = si
~ luce_mostrata = si
~ ascolto + 3
Maerin apre la mano. La luce che teneva in tasca si alza di un dito, e resta lì.
Haldrek: Maerin. Da quanto tempo?
Maerin: Da quando siamo partiti. Dalla cappella.
Maerin: Ha dormito nella mia tasca ogni notte. Aveva freddo.
Maerin: Se fossero tutte come quelle di stanotte, stamattina non mi sarei svegliata.
Le due luci si vedono attraverso il vetro, e battono insieme. La piazza fa un passo indietro.
Pellwick: Due. A me ne manca una sola, ma la torre gli interessi li accetta.
Pellwick: Scorta, prendetele tutte e due!
-> processo

=== luce_lascia
~ luce_lasciata = si
Maerin apre la bocca. Pensa a Emmerel, a Jorrin, a tutti quegli occhi. E non dice niente.
Pikkin: Maerin! Diglielo tu!
Pikkin: Tu ci sei stata, là sotto! Lo sai che mi ha portato fuori! Maerin!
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
Haldrek: Andava dritto. Io gli ho messo lo scudo davanti, e lui ha provato a girarmi attorno.
Maerin: Pikkin. Mi dispiace.
Pikkin: Mi aveva riportato a casa.
Maerin: Lo so.
Pikkin: No. Se lo sapevi, lo dicevi.
Ardreth raccoglie il vetro con le mani, un pezzo alla volta. Non spiega perché.
Ardreth: Vengo con voi. Alla torre ho una domanda da fare, e qui non riesco più a stare.
Ardreth: I miei due feriti restano alla locanda. La vecchia ha detto che li tiene.
Ardreth: Non mi ha chiesto niente in cambio, e non so che cosa farci.
-> consiglio

=== ommu_arriva
Maerin solleva la ciotola. La luce non scappa. Dalla botola, dagli orti, dai tetti, ne arrivano altre. Dieci, cento, tutte piccole.
Sulla fontana c'è il mantello di Jorrin. Le luci ci entrano dalle maniche, e il mantello si alza in piedi.
Jorrin: Quello è il mio!
Jorrin: Me l'ha fatto mia zia. Ha le toppe sui gomiti. Non... non rompetelo.
Ommu: Freddo. Fuori è freddo. Scusa.
Maerin: Parli anche tu.
Maerin: Quello di stanotte parlava per farci paura. Tu chiedi scusa.
Ommu: Parliamo. Poco. Impariamo.
Ommu: Dalle finestre. La sera. Voi parlate forte.
Maerin: Come ti chiami?
Ommu: Chi, di noi?
Pikkin: Tutti insieme!
Ommu: Nome, no. Tutti insieme: un rumore.
Il mantello vibra, piano, come un alveare lontano. Ommm.
Pikkin: Ommu! Si chiama Ommu!
Ommu: Ommu. Sì.
Ommu: È bello, averne uno. È come una tasca.
Ardreth ha ancora la lancia in mano.
Ardreth: Stanotte eravate voi?
Ardreth: Rispondi con attenzione. Ho tre lenzuola dietro di me.
Ommu: No. I Rovi. Erano noi, prima. Poi arrabbiati.
Ommu: Tu e la torre siete uguali?
Ardreth non risponde, ma abbassa la lancia di un palmo.
Maerin: Ommu, perché venite qui, ogni sera? Che cosa volete?
Ommu: Casa.
Maerin: E dov'è, casa vostra?
Il mantello guarda in basso, e con la manica indica le pietre della piazza.
-> ommu_parola

=== ommu_parola
~ ommu_con_noi = si
Ommu: C'è una parola che ci manca.
Ommu: Quando suona la campana, uno di noi… Era qui. Poi non è qui. Come si dice?
Ommu: Non ce la dice nessuno. La chiediamo alle finestre. Le finestre si chiudono.
Maerin apre la bocca. La parola la sa. La sanno tutti, in piazza, e Haldrek studia la punta della lancia.
Maerin pensa a nove anni di corda, una sera dopo l'altra.
Maerin: Te la dico quando riesco. Resta con noi.
Ardreth: Resto anch'io. Qualcuno deve tenerlo d'occhio.
Ommu: Tenere d'occhio. È come tenere per mano?
Ardreth: No.
Ardreth: Ma cammina davanti a me, così non ti perdi.
-> consiglio

=== consiglio
sfondo: villaggio
Nel pomeriggio arriva un messo della torre, solo e disarmato. Ha una borsa di denaro e una lettera con il timbro.
Messo: Il Reggente è addolorato per l'altra notte.
Messo: Offre una tregua, il denaro per i danni e un invito a cena per la campanara.
Messo: Devo anche dire che l'ordine dell'assalto non portava la sua firma. Me l'ha fatto ripetere due volte, perché lo dicessi bene.
Sirrel: Prima ci manda le torce, poi la cena. Io il pane me lo porto da casa.
Sirrel: E da Maerin che cosa vuole?
Messo: Un parere. Dice che c'è una campana nuova, e che vorrebbe sentire chi se ne intende.
Haldrek: Se entriamo da invitati, nessuno ci ferma alla porta.
Haldrek: Sono tre cancelli e un cortile. Se ci andiamo da nemici, li paghiamo tutti.
Ulmgar: Io ho quattordici letti occupati, e nessuna voglia di riempire il quindicesimo.
Ulmgar: Ma, a cena o con le spade, lì dentro ci dovremo entrare.
Maerin apre la bocca e non esce niente. Si guarda le mani. Poi le alza, perché le vedano tutti.
Maerin (dolore): Tremano. Non è la stanchezza.
Maerin (dolore): Io di un posto non ho mai avuto paura, e di quello sì.
Haldrek: Lo vedo. Tremavano anche le mie, la prima volta che ci sono entrato.
Haldrek: Poi uno si abitua, ed è peggio.
Tutti guardano Maerin. Nessuno, stavolta, prova a decidere per lei.
* Accetta la tregua e il denaro -> tregua
* Rimanda indietro il messaggero -> guerra
* (legame_haldrek_maerin >= 2) Haldrek, tu lì dentro ci hai dormito sei anni. Com'è, di notte? -> confessione

=== tregua
~ tregua = si
~ rintocchi + 120
Maerin: Prendiamo il denaro, che serve per i tetti.
Maerin: E digli che a cena ci vengo, con tutti i miei.
Sirrel: Questa non è una tregua. È una bugia con il timbro.
Maerin: Lo so. La bugia la dico io.
Maerin: Voi mangiate, guardate dove sono le porte e non firmate niente.
-> citta_vigilia

=== guerra
~ guerra = si
~ pieta + 1
Maerin: Di' al Reggente che Aldervane non è in vendita. Ci vado io da lui, quando lo decido io.
Maerin: E adesso siediti e mangia.
Maerin: Hai fatto mezza giornata a piedi, e la colpa non è tua.
Il messo mangia in silenzio. Alla porta si volta, come se volesse dire grazie, e invece saluta da soldato.
-> citta_vigilia

=== confessione
~ guerra = si
~ sa_tutto = si
Haldrek: C'è una cosa che non vi ho detto, dell'ultimo anno, sotto la campana nuova.
Haldrek: Il turno era di notte, da solo.
Haldrek: Di notte, da dentro il bronzo, qualcuno bussava. Piano, senza fretta.
Maerin: E tu lì fuori, con la lancia.
Haldrek: Per un mese ho fatto finta di niente.
Haldrek: Poi una volta ho risposto. Tre colpi, con il manico della lancia.
Haldrek: Ha smesso per un mese. Credo che gli bastasse sapere che c'era qualcuno.
Haldrek: Non l'ho mai detto a nessuno. Alla torre, per molto meno, si finisce fuori dal cancello.
Maerin: Allora non andiamo a cena. Andiamo ad aprire.
-> citta_vigilia

=== citta_vigilia
sfondo: villaggio
È l'ultima sera ad Aldervane. Al tramonto salgono tutti sulle mura, a contare.
Aspettano a lungo. Non suona niente.
Jorrin: Zero.
Jorrin: Ieri erano quattro. Le ultime le hanno prese tutte in un giorno.
Mastra Angrith aspetta che gli altri scendano. Poi apre la mano. Dentro c'è un bottone.
Mastra Angrith: Era di Emmerel. Se l'è ricucito tre volte, con il filo da campana.
Mastra Angrith: La giacca si è strappata tutta. Il bottone no.
Mastra Angrith: Portalo con te. Io ce l'ho in tasca da stamattina, e lavoro male.
~ pegno_bottone
Qualcuno ha appeso una pentola di rame sopra la porta. Quando tira vento, la si sente fino in piazza.
-> porte_torre

=== porte_torre
sfondo: monte
# Capitolo 4: La torre muta
Mattina. Dalle mura si vede tutta la strada. Prima la miniera, poi le vetrerie, e in fondo la torre.
Jorrin: Scusa. Ci ho pensato tutta la notte, e se non te lo chiedo adesso poi sei partita.
Jorrin: E se non torni?
Maerin: Allora stasera tocca a te.
Jorrin: Che cosa suono?
Maerin: Niente. Batti la pentola, con il mestolo di legno.
Maerin: Non è una campana. Fa rumore e basta, ed è quello che voglio.
Maerin: Comincia al tramonto, e vai avanti finché l'ultima porta non è chiusa.
Maerin: Poi smetti, e segna con il gesso chi è dentro.
Jorrin: Una pentola? E la Bruma chi la tiene lontana?
Maerin: Hai presente la polvere grigia che spazzi dal davanzale? Credo che siano loro.
Maerin: Credo di averla fatta io, una sera dopo l'altra.
Maerin: Finché non lo so per certo, ad Aldervane non suona nessuno.
Jorrin: Lo faccio. Giuro.
-> (tregua) via_tregua
Haldrek: Dalla strada ci vedrebbero. La miniera passa sotto il monte, ed esce accanto alle vetrerie.
Haldrek: Sono due ore al buio, con l'acqua alle caviglie. Tenete asciutte le pietre focaie.
Haldrek: E non parlate nelle gallerie larghe, che rimbomba.
Sirrel: Io al buio ci vedo, ma al buio con un soffitto sopra no. Chi la sorveglia?
Haldrek: Gente che ha sempre guardato verso fuori. Noi arriveremo da dentro.
-> miniera

=== via_tregua
Il messo li aspetta con un carro coperto e i cuscini.
Messo: Il Reggente desidera che lungo la strada vediate la miniera. È il nostro vanto.
Messo: Ci sono anche delle pere, nel cesto. Mi ha detto di dirvi che sono dell'orto della torre.
Haldrek: Quando ero di guardia, la miniera non si poteva nemmeno nominare.
Haldrek: Uno della mia camerata ha chiesto che cosa ci scavassero.
Haldrek: L'hanno mandato a contare i sacchi a Dunmarrow.
Messo: Adesso siete ospiti. Agli ospiti si mostra tutto.
Sirrel: Sì, tutto quello che ha fatto pulire stamattina.
-> miniera

=== miniera
sfondo: monte
Vicino all'uscita ci sono due uomini, con un piccone in mano e i piedi nudi.
Durrag: Vi manda Bodrik? Ditemi che vi manda Bodrik.
Durrag: Sono giorni che lo dico al ragazzo: vedrai che Bodrik viene.
Maerin (sorriso): Voi siete i due della segheria!
Maerin (sorriso): Bodrik ha trovato i vostri stivali, e per poco non faceva il funerale a quelli.
Durrag: C'è poco da ridere, campanara. Il ragazzo ha quindici anni e non dorme da quella notte.
Maerin: Hai ragione, scusa. È che vi credevamo morti, e invece siete in piedi.
Durrag: Scalzi, sulla ghiaia, non si scappa. Ci ho provato. Guarda qui sotto: ho fatto trenta passi.
Durrag: Gli stivali ce li hanno tolti loro.
Haldrek: Loro chi?
Durrag: I soldati. Quella notte li abbiamo visti uscire dal bosco con delle casse.
Durrag: Tra le assi si vedeva brillare.
Durrag: Il ragazzo ha detto: che bello. L'ha detto forte.
Durrag: E loro ci hanno detto: da oggi lavorate qui.
-> (bosco_tagliato) miniera_bosco
Sirrel: Bodrik voleva buttare giù un bosco intero, per loro due.
Maerin: E non era stata la Bruma.
Maerin: Stivali in fila, davanti a un fuoco. La Bruma non mette in fila gli stivali.
-> miniera_nidi

=== miniera_bosco
Sirrel: Il mio bosco. L'abbiamo buttato giù per loro due.
Sirrel: L'ultimo colpo al faggio l'ho tirato io. Sapevo da che parte pendeva.
Maerin: Sirrel.
Sirrel (dolore): Sono contenta che siano vivi. Lo sono davvero.
Sirrel (dolore): Dammi solo un minuto.
-> miniera_nidi

=== miniera_nidi
Dietro i due uomini la roccia è piena di buchi tondi, lisci come tazze. Sono foderati di fili grigi. Tutti vuoti.
-> (ommu_con_noi) miniera_tanti
Sirrel: Sono nidi, a migliaia. Ci dormiva qualcuno, d'inverno.
Sirrel: Guarda come sono messi, tutti sulla parete a sud, dove la roccia tiene il caldo.
Sirrel: Li ha scelti qualcuno che ci tornava ogni anno.
Maerin: E poi sono arrivati i picconi.
-> (luce_lasciata) skarth_arriva
-> citta_miniera

=== miniera_tanti
Ommu entra in uno dei buchi con una manica. Ci sta giusto.
Ommu: Questo. Questo era di uno che cantava. Male. Cantava male. Lo sentivamo tutti, e nessuno glielo diceva.
Maerin: Dormivate qui? Tutti questi buchi, li avete fatti voi?
Ommu: L'inverno. Stretti. Il caldo si fa in tanti.
Ommu: Poi hanno cominciato a bussare con il ferro. Noi abbiamo risposto. Non era quel tipo di bussare.
Maerin: E dove siete andati?
Ommu: Giù. Da voi.
-> citta_miniera

=== skarth_arriva
Dal nido più grande esce una spina, poi un braccio, poi un mantello di rovi. Tutti prendono le armi.
Skarth: Tu sei quella che è stata zitta.
Skarth: In piazza. Con il martello alzato. Avevi la bocca aperta e non è uscito niente. C'eravamo, sotto le pietre. Abbiamo sentito.
Maerin: Sì.
Skarth: Almeno non dici che ti dispiace. Quelli che gli dispiace sono i peggiori.
Maerin: Che cosa vuoi?
Skarth: La torre. Tengono i nostri nel vetro. Voi andate lì. È la stessa strada. Non ti chiedo niente. Ti dico dove cammino.
Ardreth: Quello ha ucciso Emmerel. E due ragazzi di vent'anni. E mio figlio.
Ardreth: Maerin, io ho la lancia in mano e te lo sto ancora chiedendo. Non so per quanto.
Skarth: Sì. E tu, donna di ferro, li conti i nostri? Fallo. Poi facciamo cambio.
* Lascialo venire -> skarth_si
* Mandalo via -> skarth_no

=== skarth_si
~ skarth_con_noi = si
~ ascolto + 1
Maerin: Fino alla torre. Se tocchi qualcuno dei miei, ti fermo io.
Maerin: Non devi piacermi. Cammina dove ti vedo.
Skarth: Se suoni, ti fermiamo noi.
Ardreth: Io cammino dietro di lui. Tutto il tempo, di giorno e di notte.
Ardreth: Dormo quando dorme lui, se dorme.
Maerin: Va bene.
Ardreth: Non va bene. Ma ci cammino.
-> citta_miniera

=== skarth_no
Maerin: No. Emmerel è morto l'altra notte, davanti a casa nostra. Non ti voglio vicino.
Maerin: Era uscito a cercare un ragazzo senza cappotto. Aveva una matita in mano.
Skarth: Giusto. Anche noi non ti volevamo vicino. Eppure ogni sera c'eri.
Maerin: Lo so.
Skarth: Ogni sera, per nove inverni. Arrivava fin qua sotto.
Le spine rientrano nella roccia. Per un po' nessuno ha voglia di parlare.
-> citta_miniera

=== citta_miniera
sfondo: monte
Notte. È la seconda sera senza nemmeno una campana, la seconda in tre secoli. Nessuno riesce a dormire, in tutto quel silenzio.
Haldrek: Sei sveglia.
Maerin: A quest'ora ho sempre appena finito. Scendo, mi lavo le mani, e ho le braccia che formicolano fino al gomito.
Maerin: Stasera non formicola niente, e le mani non so dove metterle.
Haldrek: Mettile qui. Tieni la cote, e passami lo scudo.
Haldrek: Il bordo ha preso un colpo, stamattina.
Haldrek: Piano. Sempre dallo stesso verso. Ecco.
Haldrek: Alla torre, nelle notti di guardia, ne ho affilate di lame che non servivano a nessuno.
Sirrel: Voi due non riuscite a stare zitti nemmeno di notte?
Sirrel: Scherzo, parlate pure. Con questo silenzio sento il sangue nelle orecchie, e non mi piace.
Ulmgar: Io dormirei, se Haldrek smettesse di grattare quel ferro.
Ulmgar: Ho un dente che mi fa male da Aldervane, e nessuno a cui farlo vedere.
Maerin: Fallo vedere a me.
Ulmgar: A te? Tu tieni la spada con il polso in fuori. Dal mio dente stai lontana.
All'alba i due boscaioli partono verso casa, con i piedi fasciati nelle bende di Ulmgar. Gli altri salgono verso i camini delle vetrerie.
-> vetrerie_porta

=== vetrerie_porta
sfondo: sala
Dentro fa caldo come d'estate. Ci sono scaffali fino al soffitto, e su ogni scaffale centinaia di vasi pieni di luce.
Orlisk: Benvenuti! Maestro Orlisk, vetraio del Reggente.
Orlisk: Non toccate niente, che scotta. Anche se è freddo.
Orlisk: Visite non ne vengono mai. Ho solo sgabelli, e uno zoppica. Sedetevi dove capita.
Maerin: So che cosa c'è dentro un lampione. Voglio sentirlo dire da chi fa il vetro.
Orlisk: Il vetro è mio, la luce è loro.
Orlisk: Il vetro dev'essere sottile, sennò la luce non passa. E spesso, sennò lo rompe.
Orlisk: Ci ho messo vent'anni a trovare la misura.
Orlisk: Una luce dura una stagione. Poi si stanca, e si cambia.
Maerin: Si cambia con che cosa?
Orlisk: Con una nuova. Ne abbiamo la cantina piena.
Maerin appoggia la mano su un vaso. La luce batte sul vetro. Poi lo fanno anche le altre, uno scaffale dopo l'altro.
Maerin: Bussano. Lo sa anche lei che sono vive.
Orlisk: Sono accese. È diverso. Anche una brace è accesa, anche una lucciola.
Orlisk: E nessuno ha mai chiesto il permesso a una brace.
Maerin: Una brace non bussa. Apra questi vasi.
Orlisk: Ah. Siete di quelli.
Orlisk: Ragazzi! Chiudete la porta!
-> vetrerie

=== vetrerie
sfondo: sala
~ vetri_capiti = si
-> (nevrin_con_noi) vetrerie_lino
-> vetrerie_conto

=== vetrerie_lino
Nevrin: Questo vaso l'ho soffiato io, il giorno del mio compleanno. Ero così orgoglioso.
Nevrin: L'ho riconosciuto subito. Ha il collo un po' storto, vedete?
Nevrin: Il maestro aveva detto: per essere il primo va bene.
Maerin: Quando l'hai capito?
Nevrin: Una sera ne ho sentita una cantare. Ho chiesto al maestro se le luci cantano.
Nevrin: Mi ha detto: è il vetro che si raffredda.
Nevrin: Ci ho creduto per altri due mesi. Era comodo.
Nevrin: Poi ha cantato un vaso che era freddo da una settimana. E io sono andato a fare il fabbro.
-> vetrerie_conto

=== vetrerie_conto
Orlisk si siede su una cassa e si asciuga la fronte. Non sembra un uomo cattivo. Sembra uno stanco.
Orlisk: Prima di fare gli eroi, guardate quelle boccette là in fondo.
Maerin: Che cosa sono?
Orlisk: Medicine. Per la tosse d'inverno, quella che prende i piccoli al petto.
Orlisk: Si cuociono solo con questo calore, piano, tre giorni.
Orlisk: Con la legna vengono acqua sporca. Ho provato. Ho provato anche con il carbone.
Maerin: Ulmgar, è vero?
Ulmgar: È vero. Le hai prese anche tu, da piccola.
Ulmgar: Avevi il fiato che fischiava. Tua madre ti teneva seduta contro il petto, la notte, perché sdraiata non respiravi.
Ulmgar: Senza, quell'inverno non lo passavi.
Sirrel: E tu da quanto lo sai, con che cosa le cuociono?
Ulmgar: Che le cuociono così, da adesso. Non ho mai chiesto: quando una medicina funziona, uno non chiede.
Ulmgar: Orlisk, quante ne restano?
Orlisk: Trecento boccette. Bastano fino a gennaio.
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
Ulmgar: E a gennaio, quando tossiranno?
Ulmgar: Busseranno alla mia porta, Maerin, e io dovrò avere qualcosa in mano.
Maerin: Allora ci pensiamo adesso, non a gennaio. Tu, io, Orlisk, chiunque sappia cuocere qualcosa.
Maerin: Abbiamo quattro mesi.
Ulmgar: Mh. Non sempre c'è un altro modo.
Maerin: Se non c'è, a gennaio busseranno prima alla mia porta. Le medicine gliele ho tolte io.
-> strada_torre

=== vasi_meta
~ vasi_aperti = si
~ medicine = si
~ allarme_torre = si
~ ascolto + 1
~ pieta + 1
Maerin: Quanto ci vuole a portare via le boccette?
Orlisk: Un'ora, se vi aiuto. Vanno avvolte nella paglia una per una, sennò arrivate ad Aldervane con una cesta di cocci.
Orlisk: E in un'ora, alla torre, lo sapranno anche i gatti.
Maerin: Allora ci aiuti.
Riempiono tre ceste, e Ulmgar scrive su ognuna a chi va. Poi, uno alla volta, aprono i vasi.
Le luci salgono piano verso il camino. Lontano, dalla torre, risponde un corno.
Haldrek: Quello non è il cambio della guardia, è l'allarme.
Haldrek: Adesso ci aspettano, e sulle scale saranno il doppio.
-> strada_torre

=== vasi_chiusi
~ medicine = si
Maerin toglie la mano dal vaso.
Maerin: Ci sono bambini che quest'inverno tossiranno. Ero una di loro.
Maerin: Non posso decidere io per loro, in cinque minuti.
Sirrel: Lo stai già facendo. Hai tolto la mano, ed è una decisione anche quella.
Maerin: Lo so.
Quando escono, le luci si spengono una dopo l'altra, dal fondo verso la porta. Come quando qualcuno si gira dall'altra parte.
-> strada_torre

=== strada_torre
sfondo: torre
Tramonto. La torre del Reggente è l'unica che non ha mai avuto una voce. In cima, sotto un telo grigio, c'è una sagoma alta come una casa.
Haldrek: È lei. La nona.
Haldrek: Sotto quel telo ho fatto un anno di notti, e non l'ho mai vista scoperta.
Maerin: Jorrin a quest'ora batte la pentola.
Haldrek: Da qui non si sente.
Maerin: Lo so. Ma adesso la sta battendo.
Maerin: Tra un po' rallenterà, perché gli si stanca il braccio. Lo faceva anche alle prove.
-> (tregua) cortile_ospiti
Haldrek: Il cortile, poi le scale, poi la sala. Io vado avanti.
Haldrek: A me, prima di colpirmi, guarderanno la faccia. Con metà di loro ho diviso la camerata.
Haldrek: È un momento solo, ma a voi basterà.
-> cortile

=== cortile_ospiti
Messo: Il Reggente ha saputo delle vetrerie. Dice che il vetro si rifà, e che la cena è già sul fuoco.
Sirrel: Gli entriamo in bottega con le spade, e lui ci tiene il posto a tavola.
Sirrel: O è un santo, o gli serviamo vivi.
Messo: La scorta d'onore vi aspetta in cor…
Il messo guarda verso il cancello. Poi si toglie il cappello, lo appoggia per terra e comincia a correre.
-> cortile

=== cortile
sfondo: torre
-> (campana_presa) cortile_sette
In mezzo al cortile ci sono le otto campane della valle. Sette sono rovesciate, con dentro la pioggia. Una è in piedi, su un cavalletto.
-> cortile_mano

=== cortile_sette
In mezzo al cortile ci sono sette campane: sei rovesciate, con dentro la pioggia, e una in piedi su un cavalletto. Quella di Brannoth è sotto un telo, ad Aldervane.
-> cortile_mano

=== cortile_mano
Haldrek: Sono intere. Nemmeno una crepa.
Haldrek: Non gli serviva il bronzo. Gli serviva che tacessero.
Maerin passa la mano sull'otto della sua. È fredda, e più piccola di come la ricordava.
Haldrek: La riportiamo a casa?
Maerin: Non lo so più. Sono partita per questo.
Maerin: Otto giorni di strada, per mettere la mano qui. E adesso ho paura di quello che fa.
Maerin: Prima salgo. Voglio sentirmelo dire da chi l'ha sempre saputo.
-> (tregua) cena
-> scale_notte

=== cena
sfondo: sala
In cortile spazzano ancora. Caldrecht li aspetta in piedi, davanti a una tavola apparecchiata, come se non fosse successo niente.
Caldrecht: Maerin. Finalmente. Hai le mani di tua madre.
Caldrecht: Perdonami, è la prima cosa che ho visto. I calli sono negli stessi posti. Qui, alla base del pollice.
Maerin: La conosceva?
Caldrecht: Era la migliore. Siediti, che si raffredda.
Maerin: E il batacchio? Lo fa cercare da nove anni, nei posti di mia madre.
Caldrecht: Lo prese lei, una notte, e non ho mai saputo perché.
Caldrecht: Poi la Bruma ha preso lei. Speravo che a te l'avesse detto.
Caldrecht: Mangia. È uno stufato di lepre, l'ho cucinato io.
Caldrecht: Mia nonna non perdonava chi lo lasciava freddare.
Maerin: Perché ha fatto togliere le campane?
Caldrecht: Perché sono stanco di vedervi suonare ogni sera. Otto persone, ogni sera, con qualunque tempo, per tutta la vita.
Caldrecht: Ne ho fatta una che basta per sempre. Va suonata una volta sola.
Maerin: E vuole che la suoni io.
Maerin: Mi ha mandato quattro uomini e una corda, poi una capitana, poi un messo con le pere.
Caldrecht: Voglio che la suoni qualcuno che ama questa valle.
Caldrecht: Non devi rispondere adesso. Dormici sopra.
In fondo alla tavola c'è un vecchio magrissimo, con una luce in un bicchiere. Quando respira, la luce si abbassa.
Maerin: Lui chi è?
Caldrecht: Il consigliere più anziano. Mangia poco.
-> scale_notte

=== scale_notte
sfondo: torre
Notte. Nella torre non suona niente. Poi, da molto in alto, arrivano tre colpi.
Maerin: Tre. Come le tacche di mia madre.
-> (sa_tutto) scale_notte_sa
Haldrek: È la nona. Bussava già quando c'ero io.
Haldrek: Una pausa lunga, e ricomincia.
-> scale_notte_su

=== scale_notte_sa
Haldrek: È la nona. È come ti ho detto: piano, senza fretta.
Maerin: Stavolta però siamo in tanti a sentirla.
-> scale_notte_su

=== scale_notte_su
sfondo: torre
Ulmgar: Maerin, aspetta. Fammi prendere fiato.
Maerin: Ti aspettiamo.
Ulmgar: No. Salite. Io vengo con il mio passo.
Da lassù bussano ancora.
Haldrek: State al centro della scala. E attenti al quarto gradino: balla.
-> torre

=== torre
sfondo: sala
Ghesk si siede sull'ultimo gradino. Si toglie i guanti, un dito alla volta.
Ghesk: Nove anni fa ho accompagnato tua madre su per queste scale. Camminava davanti lei.
Ghesk: Io ero caporale. Mi avevano detto: una campanara che deve parlare con il consiglio.
Ghesk: Le ho anche tenuto la porta.
Maerin: Mia madre è morta alla cappella. L'ha presa la Bruma.
Maerin: Hanno trovato lo scialle. Me l'hanno portato a casa piegato.
Ghesk: Così c'è scritto sul foglio.
Maerin: Quale foglio?
Ghesk: Quello che dice di che cosa è morta la gente. Lo scrive un medico.
Ghesk: Chiedigli se quella notte l'ha vista, la Bruma.
Maerin: Chi era il medico? Sergente. Chi era?
Ghesk guarda dietro di lei, poi si rimette i guanti.
Ghesk: Uno con una bella scrittura. Vai, è aperto.
-> sala

=== sala
sfondo: sala
Caldrecht posa lo spadone sul tavolo e si siede. Non ha l'aria di uno che ha perso.
Caldrecht: Bravi. Avete vinto. Io ho un braccio che non alzo più, e voi avete la sala.
Caldrecht: E adesso che cosa fate?
Maerin: Adesso lei mi dice se ho ragione. Le luci sono vive, c'erano prima di noi, e dove suono io resta la polvere.
Maerin: Non mi serve un piano. Mi serve uno che mi dica che ho sbagliato il conto. Sono venuta a piedi a sentirlo.
Caldrecht: Io? C'è un uomo, dietro di te, che quel conto lo sa da quarant'anni. Lo hai a cena tutte le sere.
Nessuno si volta. Non subito.
Caldrecht: Ulmgar. Vuoi dirglielo tu, o comincio io?
-> confessione_orso

=== confessione_orso
Ulmgar posa la borsa. Ci mette molto, come se dentro ci fosse qualcosa che si rompe.
Maerin: Ulmgar?
Ulmgar: Da giovane curavo il consiglio. Avevo vent'anni e la mano ferma, e mi presero qui.
Ulmgar: Gotta, insonnie, denti. Parlavano davanti a me come davanti a un mobile.
Maerin: E che cosa dicevano?
Maerin: Ulmgar, guardami. Che cosa dicevano?
Ulmgar: Quello che c'è dipinto nella fogna. Che la Bruma c'era prima di noi, in tutta la valle.
Ulmgar: Che gliel'abbiamo presa un prato alla volta, e che quando torna, torna a casa.
Maerin: E le campane? Io suono da nove anni, Ulmgar. Quando suono, a loro che cosa succede?
Ulmgar: Le più vicine si spengono. È la polvere che spazzi dal davanzale.
Maerin: Si spengono. E poi si riaccendono.
Maerin: Come una candela con il vento. Si piega, e poi torna su. Vero?
Ulmgar: No, Maerin.
-> (ommu_con_noi) parola
Ulmgar: Si spengono come noi.
-> il_numero

=== parola
Il mantello di Jorrin fa un passo avanti. Dentro, le luci sono immobili.
Ommu: Allora la parola è quella. L'ha detta Pikkin, per Emmerel.
Maerin: Ommu, no.
Ommu: Morire. Sì. Era quella che ci mancava.
Ommu (sorriso): Grazie. Adesso la sappiamo.
-> il_numero

=== il_numero
Maerin si guarda le mani. Poi apre il registro di Emmerel, dall'inizio.
C'è una riga per ogni sera. «Maerin, ottava campana. Suonata.» E sotto, un'altra. E sotto, un'altra.
Haldrek: Non farlo. Maerin, non contare.
Haldrek: Dammi il registro. Lo tengo io. Stanotte no.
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
Ulmgar: L'aveva capito da sola. Dalla polvere grigia sul davanzale, credo.
Ulmgar: Me ne portò un pizzico in un fazzoletto e mi chiese che cos'era.
Ulmgar: Allora ha smesso. Saliva sul campanile e batteva tre colpi sul legno. Voleva dire: sono io, stasera non suono.
Ulmgar: Poi ognuno, in quei tre colpi, ci ha sentito il suo.
Maerin: E la Bruma l'ha uccisa lo stesso.
Ulmgar: No.
Maerin aspetta. Ulmgar non alza gli occhi dalla borsa.
Ulmgar: Aveva preso il batacchio della nona, e l'aveva nascosto. L'hanno portata qui.
Ulmgar: Le hanno chiesto dov'era, tutta la notte. Non l'ha detto. All'alba mandarono a chiamare me: ero l'unico medico di cui si fidava.
Maerin: Sul foglio c'è scritto che è stata la Bruma.
Ulmgar: Sì.
Maerin: Chi l'ha scritto?
Ulmgar: Io.
Ulmgar: Ho scritto il foglio, e ho portato il suo scialle alla cappella, perché lo trovaste lì.
Nessuno respira.
Maerin: Mi hai fatto la tisana. Ogni sera, prima che salissi a suonare.
Maerin: Tiglio e miele. Dicevi che scaldava le braccia. La bevevo sul terzo gradino, e tu aspettavi la tazza.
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
Caldrecht: I primi mesi no. Poi una mattina ti accorgi che hai fatto colazione senza pensarci, e da lì è più facile.
Maerin: Poteva lasciarmi suonare e basta. L'ho fatto per nove anni senza chiedere niente.
Maerin: Perché mi racconta tutto?
Caldrecht: Perché quello che viene dopo si può fare solo a occhi aperti.
Caldrecht: Vieni alla finestra.
Laggiù si vedono le luci delle case. Karrowen, il mulino, Aldervane. Sembrano poche.
Caldrecht: Quattromila persone. Nessuna ha rubato niente. Ci sono nate, come te.
Caldrecht: La donna che ti fa il pane, il ragazzo che suona al posto tuo. Se la terra torna alla Bruma, dove le metto?
Maerin: Anche la Bruma c'è nata.
Caldrecht: Certo. Hai ragione, e non ho mai detto il contrario. Ma la terra è una sola.
Caldrecht: Per questo una sera di campane non basta mai, e l'anno dopo c'è un'altra bambina che sale le scale.
Toglie il telo dalla nona. È così grande che la voce ci torna indietro. Da dentro, qualcuno bussa tre volte.
Caldrecht: Un rintocco solo. Poi mai più campane, mai più lampioni, mai più bambine.
Caldrecht: Aiutami a finire. Oppure dimmi tu che cosa devo fare. Ti ascolto, e non è un modo di dire.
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
Caldrecht: Anche lei mi ha risposto in tre parole, in questa stanza. Aveva le mani sporche di gesso.
Haldrek: Questo lo vediamo.
Haldrek: Le scale le conosco. Sono centododici, e ci ho fatto la guardia. Stammi dietro.
Maerin va alla nona e bussa tre volte. Da sotto il bronzo escono le luci, a centinaia. La finestra si riempie di nebbia.
Sirrel: Maerin, la nebbia è solida. Ci si può camminare sopra.
Sirrel: Ci ho messo un piede, e tiene. È come il muschio quando è gelato.
Haldrek: Dove andiamo?
Maerin: Dove andava mia madre, di notte. Ai prati alti.
Maerin: Voglio vederli, finalmente, quelli a cui suonavo.
Maerin: Ho suonato per nove anni a gente che non ho mai guardato in faccia. Adesso ci vado a piedi.
Dietro di lei, Ulmgar non sa se può seguirla. Maerin non si volta. Ma lascia aperta la finestra.
-> ponte_nebbia

=== ponte_nebbia
sfondo: bruma
# Capitolo 5: I prati alti
Camminano sulla nebbia, in fila, senza guardare giù. Sotto di loro la torre accende una finestra dopo l'altra.
Haldrek (grave): Ho addosso trenta libbre di ferro. Quanto regge, questa roba?
Sirrel: Non è roba. Sono loro.
Sirrel: Ci stanno portando in braccio.
Haldrek: E perché lo fanno?
Maerin: Perché ho bussato, credo.
Maerin: Prima di me l'aveva fatto solo mia madre. Io ho copiato.
-> (ommu_con_noi) ponte_ommu
-> ponte_fine

=== ponte_ommu
Ommu (sorriso): Reggiamo finché nessuno ride. Se ridete, viene da ridere anche a noi.
Haldrek: E se vi viene da ridere?
Ommu: Cadete.
Ommu: Non per cattiveria. Quando ridiamo ci apriamo. È bello, ma sotto c'è la torre.
Per tutto il resto del ponte, Haldrek pensa a cose molto tristi.
-> ponte_fine

=== ponte_fine
Ardreth (dolore): Sto scappando in braccio a quelli che hanno ucciso mio figlio.
Ardreth: Li sento sotto gli stivali. Sono tiepidi. Non me l'aspettavo, e non mi piace.
Maerin: Vuoi scendere?
Ardreth: Quando avrò la terra sotto i piedi, te lo dirò.
Ardreth: Non decido niente a mezz'aria. È una regola. Ricevuto?
La nebbia li posa su un sentiero di sassi, alto sopra la valle. Poi torna indietro, verso la torre, a cercare chi è rimasto.
Ulmgar: È la strada del passo. Dopo c'è il paese dei minatori, e dopo ancora i prati.
Maerin: Haldrek, chiedi a Ulmgar quanto manca.
Haldrek: È qui accanto, Maerin. Ti sente.
Maerin: Lo so.
Ulmgar: Mezza giornata. Forse meno, per voi che avete le gambe buone.
Ulmgar: C'è una fontana a metà strada, sotto un larice storto. L'acqua sa di ferro ma è buona.
Ulmgar: Mh. Lo dico a Haldrek, se preferisci.
Laggiù suona un corno. Un altro gli risponde, molto più vicino, proprio davanti a loro.
Sirrel: Una pattuglia, sul passo. E adesso è sveglia.
-> passo

=== passo
sfondo: monte
Dopo l'ultima curva ci sono due sassi bianchi, uno per lato. I soldati arrivano fin lì, e si fermano.
Sirrel: Perché non vengono?
Haldrek: È un ordine del Reggente. Oltre i sassi non si va, nemmeno per inseguire qualcuno.
Haldrek: L'ho fatto rispettare anch'io, per due inverni. Ho riportato indietro un pastore per l'orecchio: cercava una pecora.
Haldrek: Credevo che fosse per la Bruma.
Maerin: E invece?
Haldrek: Invece penso che sia per quello che c'è da vedere.
Haldrek: Uno che vede poi racconta. E un soldato che racconta non lo fermi con un ordine.
Il sentiero scende un poco. In mezzo alla conca c'è un paese di case basse, con le finestre inchiodate.
-> paese_porte

=== paese_porte
Mezzogiorno. Per strada non c'è nessuno, ma dai camini esce fumo. A ogni porta è appeso un mazzo di campanelli.
Maerin: Sono campanelli, come quelli della cappella.
Ulmgar: Quando la Bruma scende in valle, passa di qui. Loro sono i primi, ogni volta.
Ulmgar: Ci salivo due volte l'anno, per i polmoni dei minatori.
Ulmgar: Mi pagavano in formaggio. Non mi hanno mai aperto prima che facesse giorno pieno.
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
Thessik (stupore): Prima? Nessuno ce l'ha mai detto prima.
Thessik: Di solito lo sappiamo dai campanelli. Poi contiamo i bambini. Poi aspettiamo.
Maerin: Non farà male a nessuno. Ve lo prometto.
Thessik (grave): Anche mio marito prometteva, della miniera. È là sotto da sette anni. Galleria bassa, terzo braccio.
Thessik: Hai altro da promettere, già che ci sei?
Qualche finestra si chiude, qualcuna si apre. Da quattro porte esce gente con il piccone in mano. Non sono tanti, ma ci sono.
-> minatori

=== paese_corre
~ minatori_svegli = si
Maerin: In fila, e piano. I campanelli non si devono muovere.
Sono a metà della strada quando la nebbia sfiora una porta. Un campanello trema. Poi trema quello accanto. Poi tutti.
Thessik (ira): La Bruma! Di giorno! Fuori tutti, coi picconi!
-> minatori

=== minatori
Thessik si siede sul gradino di casa, con il piccone sulle ginocchia. Aspetta che la nebbia entri. La nebbia non entra.
Thessik: Perché sta ferma lì?
Maerin: Nessuno le ha detto «avanti».
Thessik: Ce l'ho fuori dalla porta da dodici anni. Le ho tirato dietro di tutto.
Thessik: Una volta una pentola. Me la sono dovuta ricomprare.
Thessik: Che cosa vuole, non gliel'ho mai chiesto.
Maerin: Vuole i buchi della miniera. Quelli lisci, tondi, li avrà visti. Sono letti.
Maerin: Ci passava l'inverno, prima dei picconi.
Thessik guarda il suo. Poi lo gira, con la punta verso terra.
Thessik: Mia figlia è nata in questa casa. Ha imparato a camminare su questo gradino.
Thessik: C'è ancora il segno dove ha battuto il dente.
Thessik: Se loro tornano là sotto, noi dove andiamo?
Maerin apre la bocca. Non ha niente da metterci.
-> (drusk_con_noi) paese_drusk
-> paese_sera

=== paese_drusk
Drusk: Eccola. Quella è la mia domanda.
Maerin: Lo so, Drusk.
Drusk: Te l'ho fatta alla miniera. Adesso siamo in due, ad aspettare la risposta.
Drusk: Non ti metto fretta. Eh. Un po' sì.
Drusk: Ho una bambina che dorme in casa d'altri, ecco.
Thessik: Aspettate pure seduti. Io aspetto da più tempo.
-> paese_sera

=== paese_sera
Thessik: Dietro l'ultima casa c'è un ovile. Un letto non ve lo dà nessuno, ma il tetto tiene.
Maerin: Perché ci aiuta?
Thessik: Non vi aiuto. Vi metto dove posso vedervi.
Thessik: C'è paglia asciutta, e mezza forma di formaggio sulla trave.
Thessik: E c'è una fune da carro, buona. Prendetela, che sul passo serve. Se tornate, la rivoglio.
~ pegno_fune
Thessik: Ve la do perché il dottore, una volta, ha tenuto sveglia mia figlia tutta la notte, finché non ha respirato bene.
-> citta_ovile

=== citta_ovile
sfondo: monte
Notte. Il fuoco si sta abbassando. Ardreth ha la sacca in spalla, e la lancia con la punta verso terra.
Ardreth: La terra c'è. Avevo detto che te l'avrei detto.
Ardreth: Ho aspettato che dormissero gli altri. Non mi piace salutare in fila.
Maerin: Resta almeno fino a domattina.
Ardreth: Domani andrai a casa loro, e magari ti faranno sedere. Io non posso guardarti mentre ti siedi.
Ardreth (dolore): Ollin aveva sette anni. Ha sentito bussare e ha aperto, perché gli avevo insegnato a essere educato.
Ardreth: Io ho due cucchiai sul tavolo da allora, e uno lo lavo anche se è pulito.
Maerin: Non sono tutti uguali, Ardreth. Non so chi abbia bussato da Ollin.
Maerin: Questi, però, ci hanno portati in braccio sopra la torre.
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
Ardreth: In valle non suona più niente. Qualcuno deve stare davanti a quelle porte.
Ardreth: Ci sono madri che la sera mettono a letto i figli e non sanno che cosa c'è fuori. Io lo so.
Ardreth: Vado a stare lì.
Maerin: E se un giorno, davanti a quelle porte, ci arrivo io? Con loro?
Ardreth: Allora ti chiederò di tornare indietro. Con garbo.
Scende per il sentiero senza voltarsi. A ogni casa dei minatori rallenta, e controlla che la porta sia chiusa bene.
Haldrek: In battaglia stava alla mia sinistra. Da domani copro anche quel lato.
Haldrek (dolore): Non sbagliava un passo. Con lei non ho mai dovuto guardare da quella parte. Mi ci ero abituato.
-> verso_nido

=== verso_nido
sfondo: bruma
Mattina. Il sentiero sale, e a ogni passo la nebbia è più fitta. In cima c'è una campana vecchia, appesa tra due pietre.
Sirrel: Non ha il batacchio.
Ulmgar: L'avevano portata qui per i prati.
Ulmgar: Una notte qualcuno gliel'ha tolto. Ne hanno messo un altro, e la notte dopo mancava anche quello.
Haldrek: Quanti ne hanno messi?
Ulmgar: Sei. Poi si sono stancati.
Ulmgar: Il fabbro bestemmiava. Diceva che era un ladro di bronzo, e che aveva buon gusto, perché prendeva solo i suoi.
Maerin passa la mano sul bronzo. Sotto le dita ci sono tre tacche, piccole, una accanto all'altra.
Maerin (stupore): Mia madre veniva qui. Non a suonare, a bussare.
Maerin: Le tacche sono alla sua altezza, e io ci arrivo giusta. Aveva le mie braccia.
La nebbia davanti a loro si apre, piano. Dietro non ci sono i prati. Ci sono spine.
-> nido

=== nido
Vhorr cade in ginocchio. Le spine si staccano una alla volta. Sotto c'è una luce sola, piccola, che trema.
Vhorr: Eravamo in tanti, dentro queste spine. Quanti siamo, adesso?
Maerin: Uno.
Vhorr: Allora non si dice «siamo». Come si dice, quando è uno? Non l'abbiamo mai dovuto imparare.
Maerin: Si dice «sono». È brutto, all'inizio. Io lo dico da quando avevo dodici anni.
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
Maerin: La conoscevi?
Skarth: Era quella che diceva sempre: domani basta.
Skarth: Poi veniva la sera, e tu suonavi. Kss.
Maerin: E tu che cosa le rispondevi?
Skarth: Domani.
-> prati

=== prati
sfondo: monte
Poi la nebbia finisce tutta insieme, come quando si apre una finestra. E ci sono i prati.
L'erba arriva alla vita. Sopra l'erba ci sono migliaia di luci. Non fanno nebbia: sono sciolte, ognuna per conto suo, e si rincorrono.
Sirrel: In valle le ho sempre viste tutte strette insieme.
Haldrek: Si stringono quando hanno paura. Lo fanno anche i soldati.
Haldrek: Spalla contro spalla, finché non sai più dove finisci tu.
Haldrek: In caserma lo chiamavamo fare muro. Non avevo mai pensato che fosse la stessa cosa.
Una luce arriva dritta su Maerin, le gira tre volte attorno alla testa e scappa via.
Maerin: Che cosa voleva?
Sirrel (sorriso): Non sono sicura, ma credo che adesso tocchi a te rincorrerla. Dai!
Sirrel: Ti ho insegnato a correre nel letto del fiume. L'erba è più facile, no?
Maerin resta ferma in mezzo all'erba, con le mani dietro la schiena, come chi ha paura di rompere qualcosa.
-> anuun

=== anuun
Dall'erba si alza una figura alta e lenta, fatta di luci e di fili. In testa ha un cappello di paglia a punta, da donna.
Anuun: Togliti le scarpe, che bagni tutto.
Maerin smette di respirare.
Haldrek: Che cosa c'è? Maerin?
Maerin (stupore): Lo diceva mia madre, quando rientravo dall'orto. Con questa voce.
Anuun: La voce è sua. Noi non ne avevamo una.
Anuun: Elowis ce l'ha prestata, e poi non è più venuta a riprenderla.
Maerin: Vi ha insegnato lei a parlare?
Anuun: Per tre inverni. Lei cominciava una frase, noi la finivamo male, e lei rideva piano.
Anuun: La prima parola è stata «scarpe». La seconda «piano».
Anuun: La terza non te la diciamo, perché era una parolaccia e le era scappata.
Maerin: Sono sua figlia. Non so perché ve lo dico, lo sapete già.
Maerin: È che non lo dico a nessuno da nove anni.
Anuun: Lo sappiamo. Hai le sue spalle.
Anuun: Hai mangiato?
-> anuun_miele

=== anuun_miele
Le luci portano un vaso di terracotta, con il bordo scheggiato. È pieno di miele. Lo posano nell'erba, davanti a Maerin.
Ulmgar guarda il vaso, e poi si guarda le scarpe.
Maerin: Io ho suonato per nove anni. Ogni sera. Lo sapete, che cosa vuol dire?
Anuun: Mangia.
Maerin (dolore): Vi ho uccisi. Non mi potete dare da mangiare.
Maerin: Tiravo con le gambe. Ero brava. Mi facevano i complimenti, e io la sera dormivo.
Anuun: Interrompere è da maleducati, quindi ti lasciamo finire. Hai finito?
Maerin: No. Non so come si finisce, una cosa così.
Anuun: Nemmeno noi. Prova a cominciare da quello che fai domani.
Anuun: Ieri è lungo e non si sposta. Domani pesa meno.
Anuun: Lo diceva lei, quando le chiedevamo di quelli che avevamo perso.
* «Domani non suono. E dopodomani nemmeno.» -> domani_mai
* «Domani scendo, e vi riporto quelli che tengono nel vetro.» -> domani_vetro
* «Non lo so. Non mi fido più di quello che so.» -> domani_dubbio

=== domani_mai
~ promessa_mai = si
~ ascolto + 1
Anuun: E se un giorno hai paura?
Maerin: Allora busso.
Anuun: Brava. Qualcuno che apre c'è sempre.
Anuun: Magari ci mette un po', magari è in fondo al prato. Tu bussa e aspetta, che aspettare fa parte del bussare.
Anuun: E adesso togliti queste scarpe.
Maerin se le toglie. L'erba è fredda, e piena di gente.
-> prati_sera

=== domani_vetro
~ promessa_vetro = si
Anuun: Sono tanti.
Maerin: Li ho visti. Uno scaffale dopo l'altro.
Anuun: Ce li sentiamo addosso anche da qui, la notte. Come quando hai lasciato una pentola sul fuoco e sei uscita di casa.
Anuun: Non si dorme bene. Ti alzi, giri, non sai che cosa hai dimenticato. Poi ti ricordi.
Maerin prende un dito di miele. Poi un altro. Si accorge che ha fame da ieri.
-> prati_sera

=== domani_dubbio
~ promessa_dubbio = si
~ pieta + 1
Anuun: Bene. Quelli che sapevano tutto sono venuti con le campane.
Maerin: Non è una risposta, la mia.
Anuun: No. È un posto dove metterne una, quando arriva. Tienilo libero.
Anuun: Elowis diceva «non lo so» dieci volte al giorno. Ci piaceva. Prima di lei, chi saliva quassù sapeva sempre tutto.
Maerin prende il vaso con tutte e due le mani, e resta così.
-> prati_sera

=== prati_sera
Tramonto. Da quassù si vede tutta la valle. Una alla volta si accendono le finestre, e poi i lampioni, più bianchi.
Maerin: Mia madre ha nascosto una cosa, prima che la prendessero. Un batacchio lungo un braccio. Voi sapete dov'è?
Anuun: Ci ha fatto promettere di non dirlo a chi suona.
Maerin: Io non suono più.
Anuun: Da quando?
Maerin: Da ieri.
Anuun: È poco. Ma domani sarà già il doppio.
Anuun: Torna a chiedercelo quando i giorni non li conterai più.
Anuun: Non è cattiveria. L'abbiamo promesso a lei, e lei non c'è più per dirci che possiamo.
Dal ruscello arriva un rumore sottile, come un bicchiere quando ci si passa sopra un dito. Le luci del prato si spengono tutte insieme.
Sirrel: Si sono nascoste.
Sirrel: Laggiù c'è gente, e ha delle reti.
-> raccoglitori

=== raccoglitori
sfondo: monte
Pellwick raccoglie i fogli dall'erba, uno alla volta. Accanto a lui le reti di vetro sono vuote.
Pellwick: Mi servono quattrocento luci entro il mese. Fanno dieci lampioni.
Pellwick: È tutto scritto qui. Nella colonna di sinistra c'è il raccolto, in quella di destra lo scarto.
Pellwick: Lo scarto sono quelle che si spengono nel trasporto. Resta sotto il dieci per cento, se si fa piano.
Haldrek: Oltre i sassi bianchi non si può venire.
Pellwick: Ho un permesso. Timbro del consiglio, validità un anno, rinnovabile. Posso salire fino al secondo ruscello.
Maerin: Le ha mai guardate, quando non sono in una rete? Non per contarle.
Maerin: Quella lì gira in tondo da un'ora, perché ne aspetta un'altra.
L'ispettore alza gli occhi dal registro. È la prima volta che glielo vedono fare. Una luce gli si posa sulla penna.
Pellwick: Questa non l'ho conteggiata.
Maerin: Allora non la conteggi.
Pellwick chiude il registro pianissimo, per non farla volare via. Poi scende per il sentiero, con le scarpe in mano.
-> citta_suilen

=== citta_suilen
sfondo: bruma
Notte. Anuun cammina davanti, con il cappello di paglia. Si ferma dove l'erba è più bassa, in mezzo a un cerchio di sassi bianchi.
Anuun: Questo prato si chiama Suilen.
Maerin (stupore): L'ho letto su un muro, sotto casa mia. Mia madre l'aveva scritto con il gesso.
Anuun: Le piaceva il nome. Diceva: sembra qualcuno che chiede silenzio senza alzare la voce.
Anuun: Si sedeva qui la sera, con le ginocchia tirate su, e parlava di te.
Anuun: Diceva che scrivevi la esse coricata, e che non voleva correggertela.
Al centro del cerchio l'erba fa una gobba lunga, stretta. In fondo c'è piantato un palo storto, coperto di muschio, con un nido di luci in cima.
Maerin (dolore): È lei?
Anuun: L'avevano lasciata nel fosso, dietro la torre. Siamo scesi in tanti, a prenderla. Pesava pochissimo.
Anuun: Non sapevamo come si fa, con i vostri. Abbiamo fatto come con i nostri.
Anuun: In più ci abbiamo messo i sassi. Li avevamo visti da voi.
Maerin: Quella notte suonavano?
Anuun: Sette. Siamo scesi lo stesso.
Anuun: È tornata la metà di noi. Lo rifaremmo.
Maerin si siede accanto ai sassi. Nessuno le dice di alzarsi.
-> suilen_ulmgar

=== suilen_ulmgar
Dopo molto tempo arriva Ulmgar. Si ferma prima dei sassi.
Ulmgar: Ho portato il suo scialle alla cappella, e non mi sono mai chiesto dove avessero portato lei.
Ulmgar: Mi avevano detto: lo scialle, il gradino, e a casa. Io... ho fatto lo scialle, il gradino, e sono andato a casa.
Maerin: Non te lo sei chiesto, o non l'hai detto?
Ulmgar (dolore): Non l'ho detto. Hai ragione. Me lo sono chiesto tutte le notti.
Ulmgar: Mi svegliavo e pensavo: un fosso, o il fiume. Poi venivi tu per la tisana e io ti chiedevo della scuola.
Maerin guarda i sassi, e lo spazio che c'è attorno.
Maerin (grave): Siediti lì, fuori dal cerchio. Non ti perdono.
Maerin: Ma lei ti voleva bene, e qui dentro comanda lei.
Ulmgar si siede fuori dal cerchio. È la prima volta, dalla sera della torre, che lei gli parla.
-> batacchio

=== batacchio
Per alzarsi, più tardi, Maerin si appoggia al palo. Sotto il muschio è freddo. È ferro.
Maerin: Anuun. Questo palo chi l'ha messo?
Anuun: Lei, l'ultima volta che è venuta.
Anuun: Ci ha detto: usatelo per quello che volete, basta che non torni a fare il suo mestiere.
Anuun: L'ha portato su in spalla, di notte, da sola. Aveva le mani tutte tagliate.
Anuun: Ha detto che pesava meno di quando stava appeso.
Maerin (stupore): È il batacchio.
Anuun: È un bel palo. Tiene il nido fuori dal vento.
Haldrek (ira): Nove anni di buche in tutta la valle. Bastava venire a dormire nel prato.
Haldrek: Ghesk ha rivoltato una cappella, un pollaio e una fogna. E lui stava qui, a fare da trespolo.
Sirrel: Qualcuno ci ha pensato. Ci sono delle torce, sul sentiero.
Sirrel: E quella davanti cammina come Ghesk.
-> suilen

=== suilen
sfondo: monte
Alba. Ghesk posa lo scudo. Guarda il cerchio di sassi, e si toglie l'elmo.
Ghesk: È qui?
Maerin: Sì.
Ghesk: Quella notte, quando l'hanno riportata giù, tua madre mi ha chiesto una cosa sola.
Ghesk: Se qualcuno ti aveva dato la cena.
Ghesk (dolore): Era legata. Aveva un occhio chiuso. Non ha chiesto dove la portavamo. Ha chiesto quello.
Maerin: Dimmi com'è andata davvero, senza aggiustarla. Che cosa le hai risposto?
Ghesk: Che ci avrei pensato io. E poi non l'ho fatto: avevo il turno.
Ghesk: Dopo sono venute le buche. Sono nove anni che scavo più a fondo del necessario.
Il sole arriva sul prato. Ghesk vede il palo. Ha scavato per nove anni: il ferro lo riconosce anche sotto il muschio.
Ghesk: Alla torre aspettano un rapporto. Ho la matita, ho il foglio. Dimmi tu che cosa ci scrivo.
* «Scrivi che lo abbiamo spezzato.» -> batacchio_rotto
* «Scrivi che hai trovato soltanto un nido.» -> batacchio_nido
* «Scrivi che ce l'ho io. Se lo vuole, venga lui.» -> batacchio_mio

=== batacchio_rotto
~ batacchio_rotto = si
Ghesk rovescia il suo elmo, e lo porge ad Anuun. Le luci traslocano nell'elmo, una fila ordinata, senza fretta.
Haldrek e Sirrel stendono il ferro tra due sassi. Maerin ci lascia cadere sopra il terzo, il più grosso. All'ottavo colpo si crepa.
Haldrek: Ancora uno.
Maerin (ira): Sì. Questo lo faccio volentieri.
Al nono si spezza. Non fa un gran rumore. In valle non si è sentito niente.
Ghesk (ira): Ho imparato a scrivere tardi, sui rapporti di guardia. So «terra», so «niente», so «domani».
Ghesk: «Spezzato» si scrive con due zeta?
Maerin: Con due zeta.
-> valle_accesa

=== batacchio_nido
~ batacchio_nido = si
~ ghesk_tace = si
Ghesk: Un nido. Nove anni, e nel rapporto ci metto un nido.
Maerin: È la verità.
Ghesk: Sì. È questo che mi preoccupa: non me ne hanno mai chiesta una.
Ghesk: Volevano un ferro lungo un braccio. Se avessi scritto «ho trovato una tomba», l'avrebbero buttato via.
Scrive in fretta, piega il foglio e lo mette in tasca. Poi raccoglie una zolla che i suoi hanno calpestato, e la rimette a posto.
Ghesk: Le buche le so anche chiudere. Non me l'hanno mai fatto fare.
-> valle_accesa

=== batacchio_mio
~ batacchio_mio = si
Ghesk: Se scrivo così, viene davvero.
Maerin: Appunto. Così va a cercare me, e non un prato.
Maerin: Questo posto l'hanno calpestato abbastanza. C'è mia madre sotto.
Anuun tiene il nido tra le mani, mentre Haldrek toglie il ferro dalla terra. È lungo un braccio, e pesa come un bambino che dorme.
Haldrek: Te lo porto io, per il primo pezzo.
Maerin: No. Dimmi solo se cammino storta.
Haldrek: Un po'. Come tua madre nei racconti di Ulmgar.
Haldrek: Cambia spalla ogni cento passi. E il polso tienilo dritto, che pesa.
-> valle_accesa

=== valle_accesa
Dal bordo del prato la valle sembra vicina. In mezzo, i camini delle vetrerie fumano ancora.
-> (vasi_aperti) valle_cantina
Maerin: Ci sono passata. Ho appoggiato la mano su un vaso, e poi l'ho tolta.
Anuun: Allora sai la strada.
Anuun: La seconda volta la mano non si toglie. È sempre la seconda, quella che conta.
-> valle_scarpe

=== valle_cantina
Maerin: Gli scaffali li abbiamo aperti. Ma il vetraio parlava di una cantina piena.
Anuun: È da lì che li sentiamo. Parlano a mezza voce, sottoterra.
-> valle_scarpe

=== valle_scarpe
Haldrek: Se scendiamo adesso, in valle ci vedranno arrivare insieme alla Bruma.
Maerin: Sì. Perché è così che arriviamo.
Haldrek: Volevo solo sentirtelo dire. Così, quando ci tireranno il primo sasso, saprò perché lo prendo.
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
Haldrek (sorriso): Di solito i miei piani hanno più di una parola.
Maerin: E questo quante ne ha?
Haldrek: Una. «Scendiamo.»
Haldrek: Alla torre me l'avrebbero tirato dietro, un piano così. Però è difficile sbagliarlo.
Al primo incrocio c'è un uomo con un carretto di rape. Guarda Maerin. Guarda il cappello di paglia. Poi guarda quello che c'è dietro il cappello.
Maerin (sorriso): Buongiorno. Non scappi, la prego. Sono Maerin, di Aldervane.
Maerin: Compravo le rape da suo fratello, al mercato del giovedì.
L'uomo posa le stanghe, pianissimo, e scappa. Le rape restano lì.
-> (ommu_con_noi) discesa_rape
-> discesa_fumo

=== discesa_rape
Ommu: Ci ha lasciato un regalo.
Maerin: Non è un regalo, Ommu. Ha avuto paura.
Ommu: Allora glielo riportiamo. Così ha paura, ma con le rape.
Ommu: Regalo? Si dice regalo, quando uno lascia una cosa e corre?
La nebbia spinge il carretto fino alla prima casa e lo parcheggia con cura. Tutte le imposte si chiudono insieme.
Ommu: Prego.
-> discesa_fumo

=== discesa_fumo
Dopo l'ultima curva si vede Brannoth. Nei campi ci sono i covoni in fila, il pane di tutto l'inverno. Dal primo sale un filo di fumo.
Sirrel: Bruciano una fila alla volta. Come ai pascoli.
Sirrel: Guarda com'è dritto, il fumo. Parte da un capo e arriva all'altro. Ci vuole uno con la torcia che cammina, per farlo così.
Maerin (stupore): Ma quello è grano. A chi serve bruciare il pane?
Ulmgar: A chi vuole che domani qualcuno dica: è scesa la Bruma, e guardate che cosa ha fatto.
Ulmgar: Mh. Ne ho firmati, di fogli così. «Danni da nebbia». Non andavo mai a vedere il campo.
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
Nyssel: Le cose che non si vedono me le hanno già raccontate tante volte. Poi mi è bruciata la casa.
Nyssel: Io vedo il fumo, vedo la Bruma e vedo te. I soldati dove sono?
Haldrek: Sono scappati.
Nyssel: Ah.
Morwick: Anche i miei pascoli li hanno bruciati così, una riga dopo l'altra. La nebbia non va dritta.
Morwick: Ci ho camminato, sulle righe nere. Trenta passi, una torcia. Trenta passi, una torcia.
Morwick: La nebbia non conta i passi. Io alla ragazza ci credo.
«Tu parli con le pecore», gli dice qualcuno. La capra di Nyssel, intanto, lecca la nebbia. Starnutisce, e ricomincia.
Un uomo indica Maerin. «E da quando la Bruma ti ubbidisce, campanara?»
* «Non mi ubbidisce. Sono io che sto con lei.» -> covoni_dice
* «Prendete i secchi. Dopo mi chiamate come volete.» -> covoni_secchi

=== covoni_dice
~ detto_a_brannoth = si
~ ascolto + 1
Maerin (grave): La valle era sua. Le campane non la mandano via: la uccidono.
Maerin: Io l'ho fatto per nove anni, e adesso ho smesso.
Maerin: Vi guardo in faccia mentre lo dico. Ad alcuni di voi ho suonato la campana al battesimo dei figli.
Nessuno risponde. Una donna prende il figlio per la manica e lo tira un passo indietro.
Poi un ragazzo dice una parola, sottovoce, come per provarla. «Traditrice.» Quello accanto la prova anche lui. Gli viene meglio.
Haldrek: Andiamo, Maerin.
Maerin: Aspetta. Voglio sentire se la dicono tutti.
Maerin: Se uno sta zitto, domani so da chi tornare.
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
Maerin (dolore): Mi tremano le braccia e puzzo di fumo. Per oggi mi basta che abbiano il grano.
-> covoni_drusk

=== covoni_drusk
-> (drusk_con_noi) covoni_fratelli
-> verso_vetro

=== covoni_fratelli
Nyssel: Drusk. Tu da che parte stai?
Drusk: Da quella del grano.
Nyssel: Non è una parte.
Drusk (dolore): Lo so. Infatti ci sto stretto.
Drusk: Tu sei mia sorella, e lei mi ha tenuto la porta. Uno dovrebbe poter stare in due posti.
Maerin: Puoi restare qui con lei, se vuoi.
Drusk: Vengo ancora un pezzo. Ti ho fatto una domanda, tempo fa. Voglio esserci, quando risponderai.
Drusk: Tieni la capra lontana dal pozzo. E mangia, che sei tutta gomiti, ecco.
-> verso_vetro

=== verso_vetro
sfondo: torre
Notte. La porta delle vetrerie è socchiusa. Sulla soglia c'è Orlisk, in camicia da notte, con una lanterna a olio.
Orlisk: L'altra volta, per uscire, avete sfondato la porta. Stavolta ho aperto io. Le porte costano.
Orlisk: È rovere di trent'anni, con le borchie. L'aveva montata mio padre.
Orlisk: L'ho rimessa su con le mie mani, e mi è venuta storta.
Maerin: Dov'è la cantina?
Orlisk: In fondo alla scala. Attenti al terzo gradino, e attenti ai soldati.
Orlisk: Stanotte caricano tutto e lo portano alla torre.
Maerin: Perché ce lo dice? L'altra volta ci ha fatto chiudere dentro.
Orlisk: Da quando siete venuti li sento battere sul vetro.
Orlisk: Prima dicevo che era il vetro che si raffreddava. Adesso non mi riesce più.
Orlisk: Tre colpi e poi niente. Tre colpi e poi niente. Mia moglie dorme, io no.
Orlisk: Sono quattro notti di fila che scendo con la lanterna, a guardarli.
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
Haldrek (stupore): Il vecchio del consiglio. Ogni mattina gli portavamo un bicchiere.
Haldrek: Tornava vuoto e pulito, e io pensavo: che vecchio educato.
Maerin: Da quanto tempo va avanti?
Orlisk sfoglia il registro all'indietro. Ci mette molto. Arriva alla prima pagina, e non è l'inizio.
Orlisk: Questa è la scrittura di mio nonno. Dice: «Trenta, come al solito».
Orlisk: E prima di lui c'è un altro registro, in soffitta. E un altro.
Orlisk: Non li ho mai aperti. Credevo che fossero conti.
Maerin apre l'armadio. Dentro sono così stretti che nessuno può battere sul vetro.
-> cantina_forno

=== cantina_forno
Quando esce l'ultima luce, nei forni si sente il freddo che entra.
Orlisk: Le boccette pronte arrivano fino a gennaio. E dopo, per la tosse, ai bambini che cosa do?
Ulmgar: Per cuocere lo sciroppo ci vuole quel calore. Il vetro non serve.
Maerin: Qualcuno gliel'ha mai chiesto?
Orlisk: Chiesto a chi?
Ulmgar (dolore): A loro.
Ulmgar: L'ho già detto una volta, che non ho mai chiesto. Stavolta chiedo.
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
Orlisk: Una pentola. Basta per i più piccoli, sotto i due anni. Forse sotto i tre, se allungo.
Ulmgar: Allora cominciamo da loro.
Ulmgar: Le case le conosco tutte. So chi ha il bambino con il petto stretto, e chi dice di sì e poi non lo usa.
Orlisk accosta lo sportello, per abitudine. Poi lo riapre, e ci mette un sasso perché non si chiuda.
-> citta_vetro

=== medicine_aspetta
~ medicine_aspettano = si
~ pieta + 1
Maerin: Andate. Questa notte non vi chiede niente nessuno.
Le luci salgono per il camino. Ci mettono tanto, perché ognuna aspetta quella dietro.
Orlisk: E a gennaio?
Maerin: A gennaio vado io dalle madri, casa per casa. Me l'aveva proposto lei.
Maerin: Dirò che lo sciroppo non c'è, e che il perché sono io.
Orlisk: Lo dicevo per dire.
Maerin (grave): Io no.
-> citta_vetro

=== citta_vetro
sfondo: bruma
Manca poco all'alba. Dal camino escono le ultime luci, e quasi tutte vanno verso i monti.
Sirrel: Quasi tutte. Guarda laggiù.
Maerin: Dove vanno, quelle?
Sirrel: Verso il fiume. Volano basse, e si stanno stringendo.
Sirrel: Le altre salivano larghe, ognuna per conto suo. Queste vanno in riga, no?
Haldrek: Si stringono quando hanno paura.
-> (skarth_con_noi) vetro_skarth
Sirrel: Queste no. Queste hanno le spine.
-> vetro_segheria

=== vetro_skarth
Skarth (grave): No. Quella è un'altra cosa. È quando la paura è finita, e al suo posto non c'è niente.
Skarth: Noi l'abbiamo avuta. Tu sei nel vetro, e conti. Poi smetti di contare.
Maerin: Che cosa vogliono fare?
Skarth: Quello che volevamo noi.
-> vetro_segheria

=== vetro_segheria
Maerin: Che cosa c'è, laggiù?
Ulmgar: La segheria. È da lì che arrivava la legna per i forni.
Ulmgar: Ci vivono sedici famiglie. Ho visto nascere metà dei bambini.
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
Bodrik: Io sego legna. Uno viene, paga, porta via. Non ho mai dovuto capire una cosa così prima di colazione.
Durrag: Capo, lei è quella degli stivali.
Bodrik: Lo so chi è!
Però la scure la abbassa. La luce si trascina fino al fiume, e nessuno le va dietro.
-> (bosco_tagliato) seghe_faggio
-> seghe_pali

=== seghe_faggio
Dietro la baracca ci sono trecento pali nuovi, impilati. Sirrel ne tocca uno, e poi non toglie più la mano.
Sirrel: Questo è il mio. A metà altezza c'era un nido. Dov'è?
Bodrik: L'ha tolto Durrag prima di segare, e l'ha messo sull'ontano, laggiù.
Bodrik: Non sapeva di chi fosse. Gli è sembrato giusto.
Bodrik: I pali vanno alla torre. Un lampione ogni dieci passi, fino ai monti. Mi dispiace, ragazza.
Sirrel (dolore): Ne avevo tagliato un pezzo anch'io. Vorrei chiedergli scusa, ma adesso è un palo.
-> seghe_scelta

=== seghe_pali
Dietro la baracca ci sono trecento pali nuovi, impilati. In fondo al bosco, dove prima era tutto verde, adesso si vede il cielo.
Sirrel: Avevi detto che le seghe sarebbero rimaste ferme.
Bodrik: Sono arrivati i soldati a contarci le ore. Vogliono un lampione ogni dieci passi, fino ai monti.
Bodrik: Io ho sedici famiglie, ragazza.
Sirrel (ira): Lo so. Io avevo un bosco.
Sirrel: Tsk. Non ti do la colpa. Te la darei volentieri, sarebbe più comodo.
-> seghe_scelta

=== seghe_scelta
La ruota gira ancora. La sega va su e giù, da sola, e taglia l'aria.
Maerin (grave): Ferma le seghe, Bodrik.
Bodrik: E da domani i miei che cosa mangiano?
Maerin: Non lo so.
Bodrik: Almeno non mi racconti storie. L'uomo del Reggente aveva sempre una risposta.
Bodrik: Veniva con il mantello e diceva: la valle vi è grata. Poi la paga arrivava a metà.
* «Allora le fermo io.» -> seghe_ferma
* «Decidete voi. Per gli altri ho già deciso abbastanza.» -> seghe_voto

=== seghe_ferma
~ seghe_rotte = si
Maerin sale sulla chiusa e gira la manovella fino in fondo. L'acqua cambia strada, la ruota rallenta, e si ferma. Poi butta la manovella nel fiume.
Bodrik: Quella l'aveva fatta mio padre.
Maerin (dolore): Non lo sapevo. Mi dispiace.
Maerin: L'avrei buttata lo stesso. Ma prima l'avrei guardata.
Bodrik: Non lo sapevi perché non l'hai chiesto.
Bodrik: Sotto ci aveva inciso la data del giorno che sono nato io. Adesso è in fondo al fiume.
-> seghe_partenza

=== seghe_voto
~ seghe_votate = si
~ pieta + 1
Bodrik chiama tutti fuori dalla baracca. Chi vuole continuare di qua, chi vuole smettere di là. Sono in sedici, più lui.
Durrag è il primo ad andare di là, con i piedi ancora fasciati. Altri sette lo seguono. Otto restano di qua, e guardano per terra.
Durrag: Capo, tocca a te. Siamo otto e otto, e fa freddo.
Bodrik: Lo so che tocca a me.
Guarda gli alberi che restano. Poi attraversa il cortile, piano, come chi va a pagare un conto. La ruota si ferma.
-> seghe_partenza

=== seghe_partenza
Bodrik: Domani carico i miei e partiamo. Ho un cognato oltre i monti. Non mi sopporta, ma ha un fienile.
Maerin: Non vi manda via nessuno.
Bodrik: Lo so. Ma qui chi ci dormirebbe più?
Bodrik: Ho tre figli. Il piccolo, stanotte, ha visto le spine entrare dalla finestra.
Bodrik: Il tuo discorso, a lui, non glielo so fare. Magari fra un anno.
Maerin non trova niente da dire. Bodrik le mette in mano un pezzo di pane, come si fa con chi parte.
Bodrik: Senti. Ad Aldervane il Reggente ha ridato la campana. La vostra, quella con l'otto.
Maerin: E chi la suona?
Bodrik: Un ragazzo. Ieri sera si sentiva fin qui.
Bodrik: Arrivava un pelo in ritardo, però tirava forte. Si vede che ci teneva.
Maerin si siede su un tronco.
Haldrek (stupore): Jorrin.
Maerin (dolore): Gli avevo detto: finché non lo so per certo, non suona nessuno.
Maerin: E non sono tornata a dirgli che adesso lo sapevo.
-> verso_riva

=== verso_riva
sfondo: villaggio
Camminano tutto il giorno, e l'ultima ora la corrono. La nebbia corre con loro. Il sole è già basso, quando vedono il ponte di Aldervane.
In mezzo al ponte c'è una lancia piantata tra due assi. Accanto alla lancia c'è Ardreth.
Ardreth: Ti avevo detto che te l'avrei chiesto con garbo.
Maerin: Ardreth, al campanile c'è Jorrin. Se suona, loro muoiono. Sono qui dietro.
Ardreth: So benissimo dove sono. È per questo che io sto qui davanti.
Ardreth: Li ho contati mentre scendevate. Sono più di ieri. Dietro questo ponte ci sono duecento porte.
-> (legame_ardreth_maerin >= 2) riva_sedersi
-> riva_elmo

=== riva_sedersi
Maerin: L'altra volta ci siamo sedute.
Ardreth: L'altra volta c'era tempo.
Tutte e due guardano il sole. Non ce n'è.
-> riva_elmo

=== riva_elmo
Ardreth (dolore): Torna indietro, Maerin. Per favore.
Ardreth: Di solito le cose le dico una volta sola, e mai per favore.
Maerin: Non posso.
Ardreth si mette l'elmo. Lo allaccia con molta cura, come chi spera di metterci di più.
-> riva

=== riva
sfondo: villaggio
Ardreth è seduta contro il parapetto. L'elmo è rotolato nel fiume, e lei lo guarda andare via.
Ardreth: Vai tu, che sei di casa. Loro li lasci qui.
Maerin: E se Jorrin suona?
Ardreth: Fin qui non arriva. Ieri sera la nebbia si è spenta dall'orto fino al mulino. Oltre il mulino, niente.
Ardreth: L'ho misurato: centoquaranta passi, dal campanile al mulino. Ho piantato la lancia dieci passi più in là.
Maerin guarda il mulino, e poi il ponte. Poi guarda lei.
Maerin: Per questo ci hai fermati qui.
Ardreth: Non l'ho fatto per loro.
Maerin: E per chi?
Ardreth (dolore): Per il ragazzo. Ha diciassette anni.
Ardreth: Io lo so com'è scoprire che hai fatto la cosa sbagliata con le mani tue.
Ardreth: Ce l'ho addosso da pochi giorni. A diciassette anni non la reggi.
Dalle mura si sente cigolare una corda. La nebbia, dietro Maerin, si è fermata sulla prima asse.
* «Aspettatemi qui. Torno prima di buio.» -> riva_aspetta
* «Entriamo insieme. È casa loro.» -> riva_insieme

=== riva_aspetta
~ bruma_al_ponte = si
La nebbia si siede. Ci mette un po', perché è tanta.
Ardreth: Li guardo io.
Maerin (stupore): Tu?
Ardreth (ira): Ho detto che li guardo. Non che mi piace.
Ardreth: Stanno seduti. Va bene. Io sto in piedi. Vai.
-> piazza

=== riva_insieme
~ bruma_in_citta = si
~ ascolto + 1
Ardreth: Se suona mentre sono là dentro, lo sai che cosa succede.
Maerin: Lo sanno anche loro. Gliel'ho chiesto.
Ardreth: E che cosa hanno risposto?
Maerin (sorriso): Che una casa dove non puoi entrare non è una casa.
Maerin: E poi una ha detto: togliti le scarpe.
La nebbia sale sul ponte, asse dopo asse. Passa accanto ad Ardreth senza toccarla. Lei tiene gli occhi chiusi finché non è passata tutta.
-> piazza

=== piazza
sfondo: torre
Maerin fa le scale di corsa. In cima la sua campana è tornata al suo posto, con l'otto rivolto alla valle. Jorrin ha le mani sulla corda.
-> (tocchi) campanile_suonata
Jorrin: Maerin! Stavo per cominciare.
Jorrin: Ieri l'ho suonata tutta da solo, lo sai? Arrivo solo un po' in ritardo.
Jorrin: Ho le vesciche, guarda! No, non guardare, fanno schifo.
Jorrin: Ma la corda l'ho tenuta. Mia zia dice che si è sentito fino al forno!
Maerin (grave): Lascia la corda, Jorrin.
-> campanile_domanda

=== campanile_suonata
Jorrin: Maerin! Hai sentito? Ero io! Anche ieri, tutta da solo! Arrivo solo un po' in ritardo.
Jorrin: Ho le vesciche, guarda! Mia zia ha pianto. Giuro! Ha detto: finalmente uno della famiglia che serve a qualcosa.
Maerin: Ho sentito. Lascia la corda, Jorrin.
-> campanile_domanda

=== campanile_domanda
Jorrin la lascia. Il sorriso gli resta su ancora un momento, da solo.
Jorrin: Che faccia hai. Ho sbagliato qualcosa? È il ritardo?
Jorrin: Lo sistemo! Conto fino a otto e poi tiro, solo che al sei mi viene da...
Dalla finestra si vede l'orto di Nonna Yrsel. Ieri c'era la nebbia. Adesso, sull'insalata, c'è una polvere grigia, fine.
Jorrin: Il messo ha detto che alla torre lo sanno per certo: quella polvere è bronzo, e quando suono quelli se ne vanno. Vero?
Ulmgar è arrivato in cima alle scale. Ha sentito la domanda. Guarda Maerin, e non dice niente.
* «No, Jorrin. Non se ne vanno.» -> jorrin_vero
* «Sì. Se ne vanno. Però adesso basta.» -> jorrin_bugia

=== jorrin_vero
~ jorrin_sa = si
~ ascolto + 1
Jorrin: E allora dove vanno?
Maerin: Da nessuna parte.
Maerin: Si spengono. Quella polvere nell'orto di Yrsel ieri era una che camminava.
Jorrin guarda la corda. Poi guarda l'orto. Ci mette poco: è sempre stato sveglio.
Jorrin: Ieri era la prima volta che facevo una cosa giusta.
Jorrin: Mi avevano battuto le mani. A me. La zia aveva fatto la torta.
Maerin: Anch'io lo pensavo. Per nove anni.
Maerin (dolore): La colpa è mia. Te l'ho messa io in mano, la corda, senza sapere che cos'era. Guardami. È mia.
Jorrin: E come fai, adesso?
Maerin: Non lo so ancora. Domani ti dico com'è andata oggi.
Maerin: Stanotte non dormi. Te lo dico prima. Domani mangi lo stesso, anche se non ti va.
Si siedono sotto la campana, spalla contro spalla. Ulmgar si toglie la giacca, la mette addosso a tutti e due e scende senza fare rumore.
-> campanile_otto

=== jorrin_bugia
~ jorrin_crede = si
~ pieta + 1
Jorrin: Meno male! Dalla tua faccia avevo pensato chissà che cosa.
Jorrin: Allora le vesciche sono servite. Lo dico alla zia!
Maerin: Sono solo stanca. Vai a mangiare.
Jorrin scende le scale fischiando. Ulmgar si scosta per farlo passare, e aspetta che non si senta più.
Ulmgar (grave): È così che si comincia.
Maerin: Lo so.
Ulmgar: Io lo chiamavo «domani». Avevo la tua età, più o meno, la prima volta che l'ho detto.
Ulmgar: Poi ci si fa la mano.
Maerin (ira): Ho detto che lo so.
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
Nonna Yrsel: So quello che ho visto. Vale per oggi, domani guardo di nuovo.
Nonna Yrsel: Ho settantun anni, non firmo niente a scatola chiusa.
-> piazza_messo

=== piazza_feriti
Sui gradini della fontana Ulmgar sta già fasciando un braccio. Il padrone del braccio guarda dall'altra parte.
Nonna Yrsel: Ti portavano le uova, quelli. Ogni domenica.
Maerin: Le bianche, con la paglia ancora attaccata. Me le ricordo.
Nonna Yrsel: Volevo essere sicura che te lo ricordassi.
Nonna Yrsel: Il braccio è di Hobrik. Ti ha insegnato lui ad andare sul mulo.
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
Haldrek (sorriso): È la prima cosa gentile che gli sento dire.
Haldrek: Nove giorni di preavviso e i carri pagati. Quando ero alla torre non ci avvisavano nemmeno per il rancio.
Messo: Sul retro c'è il prezzo.
Nessuno ride. Una donna, in mezzo alla piazza, si è messa a contare i figli.
-> piazza_yrsel

=== piazza_yrsel
La piazza si svuota. Maerin è davanti a casa sua, e non sa se bussare.
Nonna Yrsel: Stanotte lì dentro dormono in ventidue.
Maerin: Non sono venuta a chiedere un letto.
Nonna Yrsel: Bene, perché non c'è. Hanno paura, là dentro. Tre sono sotto il letto da quando ti hanno vista sul ponte.
Nonna Yrsel: Io devo farli dormire.
Nonna Yrsel: Su, su, non fare quella faccia.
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
Pikkin: Tu non c'eri. Jorrin non sa scrivere dritto. La Nonna ha detto che serve uno preciso.
Maerin: E io dove sono?
Pikkin guarda la porta chiusa, il piatto, il cappello di paglia. Poi scrive, con la lingua fuori per la fatica.
Pikkin: Ti ho messa tra quelli che mancano. Così qualcuno ti viene a cercare.
Pikkin: E poi? Poi quando torni ti sposto. Ho la gomma.
-> notte_ponte

=== notte_ponte
sfondo: bruma
Notte. Escono dalla porta grande. Nessuno li manda via, e nessuno li ferma. Sul ponte Ardreth non si è mossa.
Ardreth: Hai mangiato?
Maerin: Sì.
Ardreth: Chi ti ha dato da mangiare?
Maerin: Yrsel. Dal davanzale. Senza sale.
Ardreth: Allora una cosa, almeno, è andata bene.
Maerin: Vieni con noi?
Ardreth: No. Io sto da questa parte. Però stanotte il ponte lo guardo tutto, da una riva all'altra.
Ardreth: Non ho cambiato idea. Ho solo visto dove arriva il suono.
Sulla strada passa un carro, senza lanterna. È un carretto di rape. Al posto delle rape ci sono un materasso, un gatto e due bambini.
L'uomo che lo tira non scappa più. Saluta Maerin con la testa, per educazione, e va avanti.
-> (drusk_con_noi) notte_drusk
-> notte_fine

=== notte_drusk
Drusk: Dove vanno?
Maerin: Non lo so.
Drusk (grave): Ecco. Era questa, la domanda. Adesso la vedi anche tu. Con il gatto sopra.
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
Haldrek: Hai gli occhi di una che ha fatto tre turni di fila. E sei seduta sul bagnato, tra l'altro.
Maerin: Quarantadue.
Haldrek: Quello è il lattaio. Fa il giro di sempre.
Haldrek: Dunnel non parte. Dice che le mucche non capiscono i confini.
Maerin: Quarantuno.
Sirrel arriva di corsa dalla parte del fiume, con le scarpe bagnate.
Sirrel: I carri sono fermi al guado. I soldati si sono portati via i chiodi del ponte.
Sirrel: Le assi ci sono ancora, ma ballano.
Sirrel: Ci ho messo un piede. Fanno il rumore di un dente che si muove.
Maerin: I chiodi?
Sirrel: Gli serve il ferro, per il batacchio. Prendono i cancelli, le ringhiere, tutto.
Sirrel: Ho visto due soldati portare via il paiolo a una vecchia. Lei teneva il manico e loro tiravano.
Sirrel: Ma non è questo che ferma la gente.
Maerin: E che cosa la ferma?
Sirrel: Sull'altra riva ci sono delle luci. Con le spine.
-> (skarth_con_noi) conta_skarth
-> (ommu_con_noi) conta_ommu
-> conta_via

=== conta_skarth
Skarth: Sulla strada la gente è lontana da casa. È lì che ha più paura.
Maerin: Come fai a saperlo?
Skarth: Siamo stati sulla strada per trecento anni.
Skarth (grave): Chi è sulla strada guarda indietro. È lì che si colpisce.
Skarth (grave): Kss. Gliel'abbiamo insegnato noi, a quelli.
-> conta_via

=== conta_ommu
Ommu: Sono quelli della cantina. Gli abbiamo detto: i prati sono di là. Hanno risposto: dopo.
Maerin: Dopo che cosa?
Ommu: Non l'hanno detto. Ma guardavano la strada.
Ommu: Dopo? È una parola che fa freddo. La usate tanto.
-> conta_via

=== conta_via
Maerin scende dal muretto. Le gambe le si sono addormentate, e deve aspettare che tornino.
Haldrek (grave): Li hai liberati tu, e adesso li devi fermare tu. È la seconda volta in tre giorni.
Haldrek (grave): Lo stavi pensando. L'ho detto io, così fa meno rumore.
Maerin: Lo so. Le conto anch'io, le volte.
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
Hanneth: Il piccolo si nasconde sotto il telo, per gioco. Ogni volta mi si ferma il cuore.
Hanneth: Gli do uno scappellotto. E poi lo bacio.
Hanneth: Al polso aveva un campanello. Di notte si sentiva da lontano, e gliel'ho riempito di lana.
Hanneth: Prendilo tu. Lui adesso ha una noce.
~ pegno_campanello
Maerin: Lo tengo io.
Maerin: Anch'io ricomincio ogni volta, con i carri. Stanotte ho perso il conto due volte.
Hanneth: Quelli con le spine, su questa strada, non c'erano mai stati. Da dove arrivano?
* «Dalle vetrerie. Li ho fatti uscire io.» -> rovi_detto
* «Dai monti. Non li ferma più nessuno.» -> rovi_taciuto

=== rovi_detto
~ detto_dei_rovi = si
~ ascolto + 1
Hanneth: Tu? E perché?
Maerin (dolore): Li tenevano nei vasi, per bruciarli. Battevano sul vetro. Tre colpi.
Maerin (dolore): Non ce l'ho fatta a lasciarli lì.
Maerin: Ho aperto tutto, e non mi sono chiesta che cosa avrebbero fatto dopo.
Maerin: Adesso sono fra lei e il passo, ed è per quello che ho fatto io.
Hanneth: E adesso te lo chiedi.
Maerin: Sì.
Hanneth sistema la coperta addosso al più piccolo. Ci mette molto, per una coperta.
Hanneth: Hai fatto bene a dirmelo. Però adesso cammini davanti tu.
Hanneth: Non ti dico grazie. Ti dico che ti credo. Sono due cose, e oggi ne ho una sola.
-> carri_ricevuta

=== rovi_taciuto
~ taciuto_rovi = si
Hanneth: Allora è stata una fortuna, che ci fossi tu.
Maerin non risponde. Haldrek guarda lei, poi guarda la strada.
Hanneth le mette in mano una mela, l'ultima del cesto. Maerin la infila in tasca, accanto al batacchio. Pesa di più.
-> carri_ricevuta

=== carri_ricevuta
Tarrob: Mio fratello è stato più furbo. È salito sui carri del Reggente. Quelli sono coperti, con le panche.
Tarrob: Mi ha lasciato la ricevuta.
Tarrob: Mi ha detto: Tarrob, tu sei nato per bagnarti. E rideva, dal finestrino.
Tarrob: C'era anche il finestrino.
Ulmgar prende il foglio, e lo gira.
Maerin: Il messo l'aveva detto, che dietro c'era il prezzo.
Ulmgar: «Il passeggero ripaga il viaggio con nove giorni di lavoro alla miniera di bronzo.»
Tarrob (stupore): No. Mio fratello va oltre i monti. Ha portato il cappello buono.
Tarrob: Lo spazzola ogni sera, quel cappello. Uno non se lo mette, il cappello buono, per andare in miniera.
Haldrek: Quanti ne sono saliti, su quei carri?
Tarrob: Tutti quelli che un carro non ce l'avevano.
-> strada_cava

=== strada_cava
sfondo: monte
Terzo giorno. Al bivio della miniera c'è una donna seduta su un sasso, con un piccone sulle ginocchia.
Maerin: Thessik.
Thessik: Al paese sono arrivati con tre carri e molte buone maniere. Me ne hanno presi diciannove.
Thessik: «Signora, è per il bene di tutti.» Uno mi ha anche tenuto la porta.
Thessik: Il ragazzo che ha cominciato lunedì gli ha detto grazie.
Maerin: Ti dovevo una risposta. Mi avevi chiesto dove andate, se la miniera torna alla Bruma.
Thessik: Ce l'hai? Guardami in faccia mentre lo dici. Ho camminato una notte per sentirlo.
Maerin (grave): No.
Thessik: Meglio un no di una frase lunga.
Thessik: Là sotto ci ho già lasciato un marito. I vivi me li riprendo.
Thessik: Tieni la lampada. La galleria bassa io la conosco al buio, ma tu no.
~ thessik_con_noi = si
-> cava

=== cava
sfondo: monte
Escono uno alla volta, bianchi di polvere fino alle ciglia. Thessik tocca ognuno sulla spalla. Arriva a diciannove, e solo allora posa il piccone.
Dopo i suoi escono gli altri. Sono settanta, e nessuno ha più il cappello buono.
Dorrek: Complimenti. E stasera dove dormono? Qui, almeno, c'era la zuppa.
Dorrek: Io non sono cattivo. Ho un elenco e una chiave.
Dorrek: Zuppa due volte al giorno, coperta di lana. Chiedetelo a loro.
Maerin (ira): Li chiudevate a chiave.
Dorrek: Anche. Le due cose insieme.
Uno dei settanta si gira a guardare la mensa. Poi si vergogna, e guarda per terra.
-> cava_fondo

=== cava_fondo
Thessik porta Maerin in fondo alla galleria vecchia. La roccia è calda. Le pareti sono piene di buchi rotondi, a migliaia, e sono vuoti.
Thessik (dolore): Mio marito diceva che erano bolle. Io sapevo che non erano bolle, e dicevo: sì, bolle.
Thessik: Io gli scaldavo il pane lì dentro. Lì dentro, capisci.
Maerin: Ci passavano l'inverno.
Thessik: Al campo sotto il passo ci sono dei vecchi che di là non ci arrivano.
Thessik: Ieri ne ho vista una dormire seduta, per non toccare la terra con la schiena.
Thessik: Qui dentro non gela mai.
Dall'imboccatura è entrata un po' di nebbia. È rimasta sulla soglia, come si fa nelle case che si conoscevano bene.
* «È casa loro. La lasciamo a loro.» -> cava_loro
* «I buchi sono tanti. Chiediamo se ci stiamo tutti.» -> cava_tutti

=== cava_loro
~ cava_bruma = si
~ ascolto + 1
Thessik: E i vecchi?
Maerin: Li portiamo di là. A braccia, se serve.
Thessik: Cioè altrove.
Thessik: È la parola che usava il padrone, quando chiudeva una galleria. «Vi sistemiamo altrove.»
Maerin: Sì.
La nebbia entra adagio. Nel primo buco si accende una luce. Poi in quello accanto. Thessik spegne la lampada, perché non serve più.
Thessik (sorriso): È bello. Mi dà un fastidio che non ti so dire, ma è bello.
Thessik (sorriso): Sette anni che mio marito è qui sotto. Adesso almeno ha la luce accesa.
-> cava_via

=== cava_tutti
~ cava_insieme = si
~ pieta + 1
Glielo chiedono. Ci vuole quasi un'ora. Alla fine metà della nebbia esce, e si allontana su per la montagna.
Thessik: Che cosa vuol dire?
Maerin: Che accanto a un piccone, loro, non ci dormono.
Maerin: Non posso dargli torto. Io adesso accanto a una campana non dormirei.
L'altra metà resta. Un vecchio entra con la sua coperta, vede i buchi che si accendono, e si toglie il berretto.
«Buonasera», dice. Non sa bene a chi. Una luce si sposta per fargli posto.
Thessik: Metà.
Maerin: Metà.
-> cava_via

=== cava_via
Thessik si rimette il piccone in spalla. I suoi diciannove si avviano verso il paese. Lei no.
Maerin: Non vai con loro?
Thessik: La strada la sanno. Io vengo con te.
Thessik: Ma non perché sono d'accordo.
Maerin: E perché?
Thessik: Perché ti serve una che non è d'accordo.
Thessik: Quelli che hai intorno ti vogliono bene. È un guaio.
Thessik (ira): Nessuno di loro ti dice mai: Maerin, questa è una fesseria.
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
Nyssel: Mio fratello Drusk dice che la domanda devo farla a te, perché a lui rispondi male. Io ho detto: risponde male a tutti. Lui: appunto.
Nyssel: Noi, adesso, dove andiamo?
-> domanda

=== domanda_drusk
Drusk ha avvolto la scure in uno straccio, come si fa quando si trasloca.
Drusk: Te l'ho chiesto alla miniera. Te l'ho chiesto sul ponte.
Drusk (dolore): Ho una sorella, una capra e una scure. Non è un trasloco difficile.
Drusk (dolore): Ma mi serve un posto dove posarle, ecco.
Drusk: Siamo arrivati in fondo alla strada, e te lo chiedo ancora. Dove vado?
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
Nyssel: Quelli della torre ci mettevano un'ora, a non dirlo. Con il timbro.
Maerin: Vi accompagno fino al passo. Quello lo so fare.
Nyssel: Allora prendi la capra. Con me non cammina.
-> frontiera_sbarra

=== vero_drusk
Drusk: Ce ne hai messo, di tempo, per dirmi tre parole.
Maerin: Le avevo dal primo giorno. Avevo paura che te ne saresti andato.
Maerin (dolore): E mi servivi. No, lo dico male. Ti volevo lì, davanti alla porta.
Maerin (dolore): E ho barato.
Drusk: Me ne vado lo stesso.
Drusk: Però nessuno mi ha raccontato una storia. È già qualcosa.
Drusk: Tre parole. Le potevo reggere anche alla miniera. Sono grosso.
Maerin: Fino al passo vengo anch'io.
Drusk (sorriso): Lo so. Ho già messo la tua roba sul carro. Sopra la mia.
-> frontiera_sbarra

=== drusk_promessa
~ drusk_promessa = si
La gente smette di stringere le corde. Qualcuno ripete «Karrowen», per sentire che suono fa.
-> (drusk_con_noi) promessa_drusk
Nyssel: Te l'hanno detto loro? Con una lettera? Con un messo? Qualcuno è tornato a dirlo?
Maerin: Sono gente come noi.
Nyssel: Ecco. È quello che mi preoccupa.
-> frontiera_sbarra

=== promessa_drusk
Drusk: Mio padre c'è stato una volta, a vendere pali. È tornato senza pali e senza soldi.
Drusk: Tu ci sei mai stata?
Maerin: No. Ma sono gente come noi.
Drusk (grave): È proprio quello che mi preoccupa.
Lo dice piano, perché dietro di lui una donna ha cominciato a cantare.
-> frontiera_sbarra

=== frontiera_sbarra
sfondo: monte
In cima alla salita c'è una sbarra di legno, dipinta di fresco. Alla sbarra hanno appeso una campanella.
Maerin: Quella a che cosa serve?
Veldrin: Ad avvisare quando arriva qualcuno.
Veldrin: Il nome non mi serve. Mi serve sapere se tossite, e quanti siete.
Maerin: Trecentosei.
Veldrin: Ne prendo quaranta. Fabbri, se ce ne sono.
Veldrin: Non le faccio io, le quote. Ho un foglio. L'anno scorso erano venti.
Maerin: E gli altri duecentosessantasei?
Veldrin: Gli altri hanno una casa. La vedo da qui: è tutta quella valle lì sotto.
Maerin: Quella valle è di altri. L'abbiamo presa noi, tanto tempo fa.
Veldrin: Appunto. E adesso venite a chiedere la mia.
Veldrin: Mia nonna è arrivata a questa sbarra con un fagotto. Lo so com'è. Per questo mi hanno messa qui.
-> (drusk_promessa) sbarra_promessa
-> sbarra_corno

=== sbarra_promessa
Nyssel: Avevi detto che ci avrebbero fatto posto.
Maerin: L'ho detto, sì.
Nyssel non aggiunge altro. Prende la capra e la porta in fondo alla fila, dietro a tutti.
-> sbarra_corno

=== sbarra_corno
Dal fondo della salita arriva il suono di un corno. Haldrek si volta prima degli altri.
Haldrek: Passo lungo, e tamburo. Sono i soldati della torre.
Haldrek: Vengono a riprendersi quelli della miniera, e non vengono per parlare.
Maerin (ira): Capoposto, se non alza quella sbarra, quelli ci schiacceranno contro.
Veldrin: Mi dispiace. Dico davvero.
La campanella comincia a suonare.
-> frontiera

=== frontiera
La sbarra è in due pezzi. Veldrin è seduta su quello più lungo, e i carri le passano accanto.
Veldrin: Oggi non vi posso fermare.
Veldrin: Domani arrivano i miei superiori, vi contano, e quelli di troppo li riportano giù.
Veldrin: Ho visto quelli con il tamburo. Non mi piace chi insegue la gente in salita.
Veldrin: Dammi qualcosa da scrivere nel registro.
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
Veldrin: Mia nonna diceva che alla sbarra, quel giorno, c'era uno che contava male. Non ho mai saputo come si chiamava.
-> passo_carri

=== passo_forzato
~ passo_forzato = si
~ ascolto + 1
Veldrin: Così mi tolgono il posto.
Maerin (dolore): Mi dispiace. Dico davvero.
Veldrin riconosce la frase. Quasi sorride.
Veldrin: Per tre notti non accendete fuochi, e state lontano dalla strada grande.
Veldrin: Dopo il secondo fiume nessuno chiede più da dove venite. Chiedono solo quanto volete per lavorare.
Veldrin: E i bambini che tossiscono teneteli in mezzo al carro.
Veldrin: Se li sentono dalla strada, vi rimandano tutti.
-> passo_carri

=== passo_carri
Bodrik passa con i suoi, dietro a un carro di assi. Fa un cenno verso la discesa, dall'altra parte.
Bodrik: Mio cognato mi ha fatto sapere che il fienile è occupato. C'è un altro cognato.
Maerin: E adesso?
Bodrik: Adesso i cognati che non sopporta sono due.
Bodrik: Ci stringeremo. Sedici famiglie in un fienile e mezzo.
Bodrik: Il piccolo dice che è un'avventura. Io non gli ho ancora detto di no.
-> (carri_persi) passo_persi
-> passo_saluto

=== passo_persi
In fondo alla fila cammina chi il carro non ce l'ha più. Portano quello che si può portare. Una donna ha solo un cuscino.
-> passo_saluto

=== passo_saluto
-> (drusk_con_noi) saluto_drusk
Nyssel è l'ultima. La capra, davanti al confine, si siede.
Nyssel: Non è che hai torto. L'erba, quassù, me la ricordo anch'io com'era.
Maerin: E allora?
Nyssel: E allora hai ragione, e noi stanotte dormiamo in un fosso.
Nyssel: Sono vere tutte e due.
Nyssel: Me l'ha insegnato la capra. Ha fame e ha sonno insieme, e non sceglie.
Tira la corda. La capra ci pensa, si alza e va avanti lei.
-> rientro_valle

=== saluto_drusk
Drusk è l'ultimo. Ha una stanga del carro in ogni mano, e non le posa.
Drusk (dolore): Fin qui sono venuto con te. Da qui in poi vado con Nyssel.
Drusk (dolore): Non so dire le cose. Eh. Ti ho tenuto una porta. Era il mio modo.
Maerin: Pensi che abbia sbagliato?
Drusk: No. Hai ragione tu, e io stanotte dormo in un fosso.
Drusk: Sono vere tutte e due.
-> (legame_drusk_maerin >= 2) saluto_drusk_capra
Maerin gli tende la mano. Drusk posa una stanga, la stringe, e riprende la stanga.
-> saluto_drusk_via

=== saluto_drusk_capra
La capra, davanti al confine, si è seduta. Drusk la guarda, poi guarda Maerin.
Drusk: Lo sai che porta il tuo nome. Decide per tutti, e ogni tanto si siede in mezzo alla strada.
Maerin: E tu che cosa fai, quando si siede?
Drusk (sorriso): Aspetto. Poi si alza sempre.
Drusk (sorriso): Alzati anche tu. Non stare a questa sbarra fino a notte, che ti conosco.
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
Ardreth: L'hanno fuso ieri.
Ardreth: Così adesso faccio io il cancello.
Ardreth: La sedia l'ho presa dalla scuola. È bassa, ci si sta scomodi.
Ardreth: Va bene così. Non ci si addormenta.
Maerin: Da sola?
Ardreth: Eravamo in sei. Il Reggente ha richiamato tutti alla torre.
Haldrek: Allora ha richiamato anche te.
Ardreth (sorriso): Può darsi. Da questo orecchio non sento bene.
Haldrek: Hmpf. Capita, a quell'orecchio. A me è venuto anni fa.
Ardreth: Ricevuto. Allora sai che non guarisce.
-> ritorno_dentro

=== ritorno_dentro
Dentro è rimasto chi non poteva partire. Vecchi, malati, dodici bambini. Nonna Yrsel li ha messi tutti nella locanda.
Sirrel: Yrsel ha messo i bambini sotto i tavoli, e gli ha detto che è un gioco.
Sirrel: Sulla collina si stanno accendendo delle luci. Sono tante, e non sono in fila.
-> (skarth_con_noi) ritorno_skarth
-> ritorno_ardreth

=== ritorno_skarth
Skarth (grave): Una città senza campana e senza porta. L'abbiamo aspettata trecento anni.
Ardreth: E adesso?
Skarth: Adesso siamo da questa parte del buco. È scomodo.
Skarth: Li conosciamo tutti, quelli sulla collina. Uno ci ha insegnato a fare le spine.
-> ritorno_ardreth

=== ritorno_ardreth
Ardreth: Quella sera hanno bussato, lo sai. Ollin ha aperto perché avevano bussato.
Maerin: Me l'hai detto all'ovile. Era educato, e ha aperto.
Ardreth: Stanotte non c'è niente su cui bussare.
Ardreth: Vieni a metterti qui, che la sedia è una sola e il buco è largo.
Ardreth (grave): Non ti chiedo da che parte stai. Ti chiedo di stare in piedi vicino a me.
~ ardreth_con_noi = si
-> mura

=== mura
sfondo: villaggio
Alba. Le spine sono per terra, dappertutto, come dopo la grandine. Dove c'era il cancello è rimasta una luce sola. Trema, ma non scappa.
Sorrhun: Tu, con la lancia. Quella casa aveva la porta verde.
Ardreth si ferma.
Sorrhun: Abbiamo bussato per fare paura. Di solito si bussava e si andava via. Voi tremavate, e a noi bastava.
Sorrhun: Ma ha aperto uno piccolo. Ha detto: entrate, che fuori è freddo.
Ardreth: E poi?
Sorrhun: Siamo entrati. Noi eravamo tanti, e lui era piccolo. Quando ce ne siamo accorti, era già successo.
Sorrhun: Era caldo, dentro. C'era la minestra. Non entravamo in una casa da prima dei vasi.
La punta della lancia è a un palmo dalla luce. Ardreth non guarda la luce. Guarda Maerin.
* «Siediti un momento, Ardreth.» -> rovo_siede
* Maerin abbassa gli occhi, e non dice niente. -> rovo_silenzio

=== rovo_siede
~ rovo_ascoltato = si
~ ascolto + 1
Ardreth si siede per terra, in mezzo al passaggio. La lancia resta puntata ancora un poco. Poi il braccio si stanca.
Ardreth: Che voce aveva?
Sorrhun: Chi?
Ardreth (dolore): Mio figlio. Quando ha detto «entrate». Sono undici anni che la cerco, e non me la ricordo più.
Ardreth: Ricordo le scarpe. Ricordo come teneva il cucchiaio. La voce no. Mi sveglio e provo, e mi viene quella di un altro bambino.
La luce ci pensa. Poi lo dice. Non con la sua voce: con quella di un bambino di sette anni, un po' raffreddato.
Sorrhun: Entrate, che fuori è freddo.
Ardreth si copre la faccia con i guanti di ferro. Quando li toglie, la luce è ancora lì.
Ardreth (ira): Vattene. Vattene, prima che ti chieda di dirlo un'altra volta.
Ardreth: Era raffreddato. È vero. Gli avevo detto di mettersi la sciarpa.
-> ardreth_parte

=== rovo_silenzio
~ rovo_spento = si
Ardreth chiude il guanto sulla luce. Non fa rumore. Quando lo riapre, sul ferro c'è un po' di polvere grigia.
Ardreth (dolore): Pensavo che dopo sarebbe stato diverso.
Maerin: Potevo dirti di no.
Ardreth: Potevi.
Ardreth: Non te ne faccio una colpa. La mano era la mia.
Ardreth: Volevo solo sapere se lo pensavi anche tu.
Cerca qualcosa per pulirsi il guanto. Si guarda attorno a lungo, e alla fine se lo tiene così.
-> ardreth_parte

=== ardreth_parte
A mezzogiorno parte l'ultimo carro. Lo tirano Angrith e il mulo del lattaio. Sopra ci sono i vecchi, le coperte e undici bambini.
Il dodicesimo è Pikkin, che prima deve finire una cosa.
Pikkin: Questo è il registro. Di qua quelli che ci sono, di là quelli che mancano.
Pikkin: Tienilo tu, che resti.
Pikkin: Ho contato tre volte. La Nonna dice che uno preciso conta tre volte.
Maerin lo apre. La pagina di là è piena, da cima a fondo. Di qua ci sono tre righe.
Maerin: Nonna Yrsel. Jorrin. Un gatto.
Pikkin: Il gatto è in prova.
Pikkin: Quando torno ti chiedo chi c'è. Tu scrivi dritto. Non con la esse coricata.
-> ardreth_carri

=== ardreth_carri
Ardreth ha legato la sedia dietro al carro. Si allaccia la lancia sulla schiena.
Maerin: Vai con loro.
Ardreth (grave): Una porta la metti dove c'è qualcuno dentro. Qui non c'è più quasi nessuno.
Ardreth (grave): Là sono in trecento, e dormono senza porte.
Ardreth: È tutto quello che so fare. Stare davanti a una cosa. Lo faccio bene.
-> (legame_ardreth_maerin >= 2) ardreth_apro
Maerin: Dormirai, qualche volta?
Ardreth: Non è mai stato il mio forte.
Ardreth: Ma adesso so com'è andata, quella sera. È già una notte diversa.
-> ardreth_lascia

=== ardreth_apro
Ardreth: Quando hai finito, vieni a cercarmi. Bussa.
Maerin: Sei sicura?
Ardreth: Tre colpi, piano. Ti apro io.
Ardreth: Non lo dico a tanti. A dire il vero, non l'ho più detto a nessuno.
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
Nonna Yrsel: L'altra volta dormivano in ventidue.
Nonna Yrsel: Adesso ho ventidue letti vuoti, e la zuppa per trenta. Non so farne meno.
Nonna Yrsel: Su, su, siediti. Hai le caviglie gonfie e il colletto storto.
Nonna Yrsel: Quando una torna così, prima mangia e poi parla.
Maerin mangia seduta. Si ferma al primo cucchiaio.
Maerin (stupore): C'è il sale. Nonna. Non c'è mai stato, il sale. In ventun anni.
Nonna Yrsel: Lo tenevo per un'occasione. Mezzo sacchetto, da quando è morto mio marito.
Nonna Yrsel: Pensavo: per un matrimonio.
Nonna Yrsel: Poi ho visto che matrimoni non ne vengono, e tu sì.
-> locanda_ghesk

=== locanda_ghesk
Qualcuno bussa alla porta, che è già aperta. È Ghesk, senza elmo, con una busta chiusa in mano.
Ghesk (grave): Qui dentro c'è un ordine. Quando lo apro devo ubbidire. Perciò, prima, ceno.
Ghesk: Trentun anni di servizio e non ho mai aperto una busta a stomaco vuoto. Porta male.
Nonna Yrsel le riempie una scodella senza chiedere niente.
Maerin: E se non lo apri, come fai a sapere che cosa dice?
Ghesk: Me l'ha dettato lui, e l'ho scritto io.
Ghesk: Una campana così non suona da sola. Ci vuole qualcuno che sappia tirare la corda.
Ghesk: E in tutta la valle, di campanari, ne sono rimasti due.
Maerin: Io e Jorrin.
Ghesk: E tu gli hai già detto di no.
Ghesk: Bah. Ho scritto il nome del ragazzo con la mia matita, e ho leccato la busta.
Ghesk: Poi ho pensato a tua madre, che mi chiedeva se avevi cenato.
Nella piazza si sentono dei passi. Sono tanti, e sono a tempo.
Ghesk: Quello è il cancelliere. L'ordine ce l'ha anche lui, e il suo è aperto.
~ ghesk_con_noi = si
-> (jorrin_crede) locanda_crede
-> locanda_sa

=== locanda_sa
Jorrin è sulle scale, con il cucchiaio in mano. Ha sentito tutto.
Jorrin: Io quella corda non la tiro, giuro! Piuttosto mi faccio tagliare le mani.
Jorrin: Spero di no. Ma non la tiro.
Maerin: Non la tiri. Mettiti dietro di me.
Jorrin: Mi metto dietro il bancone. È più largo di te.
Jorrin: Non per paura! Un po' per paura. Ma da lì arrivo alle padelle.
-> locanda

=== locanda_crede
Jorrin è sulle scale, con il cucchiaio in mano. Gli brillano gli occhi.
Jorrin: La nona? Vogliono che la suoni io?
Maerin: No, Jorrin.
Jorrin: Ma se suona quella, se ne vanno tutti in una volta sola! E i carri possono tornare indietro.
Jorrin: Pensaci! La zia torna, Pikkin torna...
Jorrin: E tu non devi più fare quella faccia!
Maerin apre la bocca. I passi sono già davanti alla porta.
Maerin: Dopo ti spiego. Resta qui.
Ulmgar (grave): «Domani».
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
Jorrin: Mi tremano le ginocchia. Non dirlo a Pikkin.
Jorrin: Giuro che prima di stanotte non avevo mai picchiato nessuno, nemmeno mio cugino.
Maerin: Stai bene?
Jorrin: Lui no.
Jorrin: Senti: se domani andate a quella campana, vi serve uno che sappia dove si taglia una corda. Io lo so.
Maerin: Potresti restare qui, con Nonna Yrsel.
Jorrin: Mi hai detto la verità. Adesso ti tocca portarmi.
Jorrin: Quella notte non ho dormito, come avevi detto. Però ho pensato.
Jorrin: Se ho fatto quella cosa con una corda, la disfo con una corda.
~ jorrin_viene = si
-> haldrek_notte

=== jorrin_biglietto
Maerin: Jorrin? Puoi uscire.
Dietro il bancone non c'è nessuno. La porta della cucina è aperta sul buio. Accanto alla zuppa c'è un biglietto, scritto a matita.
«Vado io, così tornano tutti. Arrivo solo un po' in ritardo.»
Maerin lo legge due volte. Poi lo piega in quattro, perché le mani devono fare qualcosa.
Ulmgar: Ha un'ora di vantaggio, e corre più di noi.
Ulmgar: È uscito dalla cucina. Ha preso il pane e ha lasciato il cucchiaio lavato.
Ulmgar: È un bravo ragazzo, Maerin. È questo il guaio.
Maerin (dolore): Gliel'ho detto io che se ne andavano, per non vederlo piangere su una scala.
Maerin (dolore): È bastata una sera. Una frase.
Ulmgar: Sì.
~ jorrin_alla_torre = si
-> haldrek_notte

=== haldrek_notte
Più tardi Haldrek è seduto sul gradino della locanda, con lo scudo sulle ginocchia. Accanto a lui c'è uno zaino.
Maerin: Dove vai?
Haldrek: Sulla strada del passo ci sono ancora quelli a piedi. Li ho visti dal mulino.
Haldrek: Sono vecchi, quasi tutti. Fanno cento passi e si siedono.
Haldrek: Una donna si porta dietro una sedia. Solo quella. Ogni cento passi ci si siede, e poi se la ricarica.
Maerin: Domani finisce tutto.
Haldrek: Domani finisce per la Bruma. Loro camminano anche dopodomani.
Haldrek: Tu guardi in su, alla torre. Qualcuno deve guardare la strada.
-> (legame_haldrek_maerin >= 2) haldrek_resta
-> haldrek_va

=== haldrek_va
~ haldrek_via = si
Maerin: Pensi che io sia dalla parte sbagliata?
Haldrek: No. Ma ho fatto un anno di guardia sotto una campana, e dentro c'era qualcuno che bussava.
Haldrek (dolore): Non riesco più a voltare la schiena a chi resta fuori.
Maerin (dolore): Nemmeno se resta fuori per colpa mia?
Haldrek: Soprattutto. Così almeno uno di noi due è con loro.
Si carica lo zaino e lo scudo. Fa tre passi, poi torna indietro e le raddrizza il cappello.
Haldrek: Ulmgar ha freddo alle ginocchia, e non lo dice. Diglielo tu, di coprirsi.
Haldrek: E tu tieni il polso dritto. Te lo dico da quattro anni, una volta in più non fa male.
Maerin resta sul gradino. Lo sente camminare per un bel pezzo: in una città vuota i passi durano molto.
-> alba_nona

=== haldrek_resta
~ haldrek_resta = si
Maerin: Vai. Dico sul serio. Ce la caviamo.
Haldrek: Lo zaino l'ho fatto tre volte. La prima ho dimenticato la coperta.
Haldrek: La seconda mi sono seduto qui e ho guardato la tua finestra.
Haldrek: La terza ci ho trovato dentro la tua maglia da lavare.
Maerin: E allora?
Haldrek: E allora non si parte con la maglia di un'altra.
Haldrek: Domani ti copro io. Dopodomani andiamo tutti e due a prendere quei vecchi.
Haldrek (sorriso): Hmpf. È una scusa. Lo sai anche tu che è una scusa.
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
Ghesk: Ci saranno voluti sei uomini, per tirarlo su.
Ghesk: È fatto di cancelli e di paioli. Dev'essere brutto.
Nonna Yrsel è sulla porta, con il mestolo in mano.
Nonna Yrsel: Stasera ne faccio per trenta. Se non torna nessuno a mangiarla, mi arrabbio.
Nonna Yrsel: E ci metto il sale che avanza.
Nonna Yrsel: Su, su, vai, che se ti guardo ancora mi viene da tenerti qui.
Maerin apre il registro di Pikkin. Nella colonna di quelli che ci sono, sotto il gatto, scrive il suo nome. Poi si mette il cappello di paglia, e si incammina verso la torre.
-> mattina_nona

=== mattina_nona
sfondo: bosco
# Capitolo 8: Stasera non suono
Nono giorno, mattina. Sulla strada della torre qualcuno ha posato delle bottiglie di latte, una davanti a ogni porta. Dietro le porte non c'è nessuno.
Sirrel: Sono ancora tiepide.
Maerin: È Dunnel. Ha dato il mulo per l'ultimo carro, e adesso il giro lo fa a piedi.
Maerin: Con i piedi piatti che ha.
Maerin: Me lo ripeteva sempre, quando ero piccola: Maerin, non fare mai un mestiere dove si cammina.
Ghesk (sorriso): Bah. Trenta porte, trenta bottiglie, e dentro nessuno. Nell'esercito lo chiameremmo spreco.
Ghesk (sorriso): Chi glielo beve, tutto questo latte?
Maerin: I gatti. Credo che lui lo sappia.
Le bottiglie continuano oltre l'ultima casa, su per la strada del passo. L'ultima è rovesciata.
-> (haldrek_via) mattina_haldrek
Haldrek: Quelli a piedi sono passati di qui.
Haldrek: Ci sono anche impronte di stivali. Tante, e tutte uguali.
Maerin: Avevi detto che andavamo a prenderli dopodomani.
Haldrek (grave): Avevo detto male. Andiamo adesso.
Haldrek: Guarda: i vecchi trascinano il piede. Gli stivali no, e sono sopra.
Haldrek: Gli sono arrivati alle spalle, a passo svelto.
-> vecchi

=== mattina_haldrek
~ haldrek_via = 0
Dopo la curva c'è un grande scudo piantato in mezzo alla strada. Dietro lo scudo c'è Haldrek, e dietro Haldrek ci sono quattro vecchi.
Haldrek: Buongiorno. Mi servirebbe una mano. Anche due.
Haldrek (sorriso): Non dire niente. Lo so che cosa ho detto ieri sera sul gradino, e lo ripeterei.
Haldrek (sorriso): Ma sono contento di vederti.
Maerin: Hai dormito?
Haldrek: Loro sì. Russano tutti e quattro, e in quattro tempi diversi.
Haldrek: Io ho fatto il muro. Cambiavo voce ogni volta che sentivo un passo, così pensavano che fossimo in tanti.
Maerin: Quanti erano, i soldati?
Haldrek: Pochi, e gentili. Hanno detto che sarebbero tornati con gli altri.
-> vecchi

=== vecchi
sfondo: bosco
Il caporale Bruddin si siede sul bordo della strada. Ha in mano una lista di nomi, e accanto a ogni nome c'è un numero.
Maerin: Che numeri sono?
Bruddin: I posti a sedere, in cortile, per stasera.
Bruddin: Il Reggente ha detto: portatemi tutti quelli che restano.
Bruddin: Ci sono anche i cuscini. Mi hanno fatto contare i cuscini.
Bruddin: Io sono entrato nell'esercito per i cavalli.
Maerin: E che cosa se ne fa, il Reggente, di quelli che restano?
Bruddin: Il pubblico. Dice che una valle non si può salvare se non c'è nessuno a guardare.
Bruddin: Non guardatemi così. Ce l'ho anch'io, una nonna.
Bruddin: Ho chiesto se potevo non prendere la mia, e mi hanno detto che era già in lista.
-> (ottwin_preso) vecchi_presi
-> (griselka_presa) vecchi_presi
-> (hobrik_preso) vecchi_presi
Ottwin: E io che posto avevo?
Bruddin: Prima fila.
Ottwin: Peccato. A teatro non ci sono mai stato.
Ottwin: Mia moglie voleva andarci, una volta, a Karrowen. Io ho detto: c'è il fieno.
Ottwin: C'è sempre stato il fieno.
-> vecchi_strada

=== vecchi_presi
~ vecchi_in_cortile = si
Haldrek conta quelli che sono passati. Poi li conta di nuovo, partendo dall'altra parte.
Bruddin: Gli altri sono sul carro, e il carro è già a metà strada.
Bruddin: Non gli abbiamo fatto niente. Hanno anche la coperta.
Maerin: E dove li fate sedere?
Bruddin: In prima fila.
-> vecchi_strada

=== vecchi_strada
-> (griselka_presa) vecchi_ceppo
Griselka si è seduta su un ceppo. Ha una bottiglia di latte in ogni tasca.
Griselka: Fino al passo quanto manca?
Haldrek: Due giorni. Tre, se ci fermiamo a guardare il panorama.
Griselka: Allora ci fermiamo. Il panorama non l'ho mai guardato, avevo sempre da fare.
Griselka: Per sessant'anni ho guardato il bucato, il forno e i piedi dei bambini.
Griselka: Che c'è una montagna me l'hanno detto gli altri.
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
Maerin: Vai. Se li fanno sedere là, quelli applaudono per educazione.
Haldrek: Quando sali, resta al centro della scala. E attenta al quarto gradino.
Maerin: Me l'avete già detto in tre.
Maerin: Tu, Ghesk, e Ulmgar due volte. Ulmgar non se n'è accorto.
Haldrek (dolore): Allora vuol dire che ci teniamo.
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
Dunnel: Se salto una porta mi viene il mal di stomaco.
Maerin (stupore): Porti il latte alla torre? Oggi?
Dunnel: È giovedì. Il giovedì mi aprono sempre.
Dunnel: Non mi guardano nemmeno in faccia, guardano le bottiglie.
Dunnel: Una volta ho portato la capra, per sbaglio, legata alla cassetta. Hanno aperto lo stesso.
Ghesk: È vero. Ho fatto la guardia a quella porta per sette anni, e questo signore lo vedo adesso per la prima volta.
Ghesk: Mi scusi, eh. Guardavo le bottiglie.
Ghesk: Se ne mancava una, il cuoco se la prendeva con me.
Maerin guarda la cassetta, poi guarda la torre. In cima, contro il cielo, si vede già la sagoma della nona.
* «Ti serve qualcuno che ti porti le bottiglie?» -> latte_cucina
* «No. Dalla porta davanti. Voglio che ci vedano.» -> latte_portone

=== latte_cucina
~ dalla_cucina = si
Dunnel: Magari. Tu porti le bottiglie, e quello con la borsa porta il burro.
Dunnel: Gli altri non so proprio che cosa siano.
Sirrel: Formaggio.
Dunnel: Il formaggio serio sta fermo. E poi lo porto il sabato.
Sirrel: Allora siamo in anticipo.
-> latte_fumo

=== latte_portone
~ dal_portone = si
~ pieta + 1
Dunnel: Davanti ci sono trenta guardie.
Maerin: E sulle panche c'è la gente che conosco.
Maerin: Se entro di nascosto, stasera penseranno che avevo qualcosa da nascondere.
Maerin (ira): Ho passato nove giorni a sentirmi dire traditrice da dietro le imposte. Almeno stasera me lo diranno davanti.
Dunnel: Allora io passo prima, dalla cucina. Così almeno una parte ha già il latte in mano.
-> latte_fumo

=== latte_fumo
Sotto la torre, dove il fiume fa la curva, c'è un camino che fuma ancora.
Ghesk: Quella è la fonderia. Prima di salire vi conviene parlare con Brinna. La nona l'ha fatta lei.
Maerin: Ci lascerà passare?
Ghesk: Brinna non lascia passare nemmeno me, e io le portavo la paga.
Ghesk (sorriso): Una volta mi ha tirato un mestolo da colata. Vuoto, per fortuna.
Ghesk (sorriso): Mi ha detto: sergente, eh, qui dentro i gradi fondono.
-> fonderia

=== fonderia
sfondo: sala
Brinna posa la mazza sull'incudine, piano, per non ammaccarla. Attorno ci sono gli stampi vuoti, grandi come stanze.
Brinna: Diteglielo, a quello là sopra, che ho finito alle quattro di notte.
Brinna: Il batacchio è perfetto. Lo sentirete.
Brinna: Ci ho messo nove giorni. Cancelli, ringhiere, paioli, perfino una grattugia.
Brinna: Ne ho fatto un ferro solo, senza una bolla.
Maerin (ira): Io non voglio sentirlo. Lei sa che cosa fa?
Brinna: Fa un do. Il do più basso che sia mai stato fuso.
Brinna: L'ho provato con il martelletto, stanotte, e mi sono venute le lacrime.
Brinna: Non me ne vergogno. È il lavoro di una vita.
Maerin: Quando una campana suona, le luci più vicine muoiono. Con quella muoiono tutte.
Brinna: Io faccio campane, ragazza. Non le suono.
Brinna: Faceva campane mio padre, e suo padre prima di lui. Se cominciamo a chiederci dove va il suono, chiudiamo bottega.
Dallo stampo più grande, vuoto, arrivano tre colpi. Brinna non si volta. Si vede che si sta sforzando di non voltarsi.
-> fonderia_colpi

=== fonderia_colpi
Maerin: Da quanto lo sente?
Brinna: Da nove giorni. È l'eco della nona, passa giù per il camino.
Brinna: Il bronzo, quando si raffredda, si assesta.
Brinna: Lo senti anche tu? Meno male.
Brinna: Anzi, no. Speravo di essere io, che non dormo più.
Ulmgar: Tre colpi, una pausa, tre colpi. Si assesta con molta educazione.
Ulmgar (grave): Mh. Io ho detto «è il vento» per nove anni. So riconoscere uno che lo sta dicendo.
Maerin: Le luci che erano là dentro sono uscite tutte, quella sera. Le ho viste io.
Brinna: Tutte meno una, allora.
Brinna: Ci ho infilato la testa e le ho detto di andarsene. Ha bussato più forte.
Brinna: Le ho anche lasciato un po' di latte, in un tappo. Non l'ha toccato. Non lo dite in giro.
-> fonderia_crepa

=== fonderia_crepa
Brinna si lava le mani in un secchio. Ci mette tanto, e l'acqua resta pulita.
Brinna: Una campana si rompe in un modo solo. La tieni stretta, così che non possa tremare, e la batti lo stesso.
Brinna: La voce resta dentro, e la spacca.
Brinna: È il primo errore che ti insegnano a non fare. A me è costato un mese di paga e un ceffone, a quindici anni.
Maerin: Quante persone ci vogliono per tenerla stretta?
Brinna: Per una così? Tutte quelle che trovi. Braccia, pance, guance.
Brinna: Non serve la forza, serve restare. È più difficile.
-> (thessik_con_noi) crepa_thessik
-> crepa_voce

=== crepa_thessik
Thessik: In galleria è uguale, quando la volta canta. Ci metti la schiena contro, e resti lì.
Thessik: Chi si sposta per primo la fa cadere sugli altri.
Brinna: Allora spiegaglielo tu, a quelli che salgono. A una che le campane le fa non credono.
-> crepa_voce

=== crepa_voce
Maerin: E la voce? Quelli là fuori la sentirebbero?
Brinna: Se la tenete bene, no. Fa un rumore da niente. Come una porta.
Brinna: Dopo quarant'anni di campane, sarà la cosa più bella che ho fatto. E l'avrò fatta rompere.
Brinna: Su, andate, prima che ci ripensi.
-> (jorrin_alla_torre) fonderia_ragazzo
Jorrin: E la corda si taglia dove passa nell'anello. Lì è sempre consumata.
Brinna: E tu chi sei?
Jorrin: Uno che suonava l'ottava, fino a pochi giorni fa.
Jorrin: Adesso non... non la suono più, ecco tutto.
-> citta_torre

=== fonderia_ragazzo
Brinna: Stamattina è arrivato un ragazzo con le scarpe slacciate, e ha chiesto dov'era la corda.
Brinna: Gli ho dato i miei guanti.
Maerin: Si chiama Jorrin. Ha diciassette anni, e si allaccia le scarpe solo se glielo dice sua zia.
Maerin: Che cosa le ha detto?
Brinna: Mi ha detto grazie. Poi mi ha chiesto se da lassù si vede la strada, per quando tornano i carri.
Brinna: Aveva la faccia di uno che va a fare una cosa buona.
Brinna: Non ho avuto cuore di fermarlo. Io i ragazzi non li so fermare, so fare le campane.
-> citta_torre

=== citta_torre
sfondo: torre
Pomeriggio, sotto le mura. Dal cortile arriva una musica allegra. La banda sta provando, e il trombone sbaglia sempre nello stesso punto.
Maerin: Quanto manca al tramonto?
Ghesk: Quattro ore. Alla torre, il giorno delle feste, si comincia sempre in ritardo.
Ghesk: Prima c'è il cancelliere, poi la banda, poi qualcuno perde il discorso.
Ghesk: Ho fatto trentun feste, e non ne è partita una in orario.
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
Vecchio: Ci hanno dato anche la bandierina. Ho chiesto: per che cosa? Il ragazzo mi ha detto: per dopo.
-> platea_domanda

=== platea_domanda
Una donna si alza in piedi. Maerin la riconosce: vendeva le uova ad Aldervane, il martedì.
Donna: Io ho lasciato le galline a mia cognata. Non le sa tenere, e quelle mi muoiono.
Donna: Ci hanno detto che stasera finisce la Bruma, e domani si torna a casa. È vero, Maerin?
Dalla torre si sente scricchiolare una corda. La provano a vuoto.
* «Andate via di qui, adesso. Poi vi spiego.» -> platea_via
* «Restate. Dovete sapere che cosa state festeggiando.» -> platea_sa

=== platea_via
~ gente_via = si
~ pieta + 1
Donna: E a casa?
Maerin (dolore): A casa no. Mi dispiace. Non domani.
Maerin (dolore): E non so dirti quando.
La donna guarda la bandierina, poi la piega e se la mette in tasca. Escono piano, aiutandosi. Qualcuno riporta la sedia al suo posto.
Donna: Quando avevi dieci anni ti regalavo l'uovo rotto. Te lo ricordi?
Maerin: Sì.
Donna: Anch'io. Non ti porto rancore.
Donna: Non ti porto nemmeno le uova, per adesso. Fammi arrivare in fondo a queste scale.
-> salita_bicchieri

=== platea_sa
~ gente_sa = si
~ ascolto + 1
Maerin racconta in piedi, davanti alle panche. Le luci, le campane, i vasi. Sua madre. Ci mette poco: non è una storia lunga.
Uno si alza e se ne va. Un altro dice che è una bugia, e resta seduto. La donna delle uova si è messa una mano sulla bocca.
Donna: Io ti mandavo su le uova. Perché suonassi con la pancia piena.
Donna: Sceglievo le più grosse. Dicevo a mio marito: quella ragazza tira per tutti, deve stare in forze.
Maerin: Non lo sapevi.
Donna: Adesso lo so. E che cosa me ne faccio?
Maerin: Non lo so. Io ho cominciato a salire le scale.
Maerin: Non è una risposta. È solo dove ho messo i piedi.
-> salita_bicchieri

=== salita_bicchieri
Il quarto gradino scricchiola. Più in alto c'è una porta stretta, che nessuna guardia ha mai aperto. Da sotto esce una luce che trema.
Ghesk: Questa è la stanza del consigliere anziano. Quando gli portavamo il bicchiere, si bussava e lo si posava per terra.
Maerin: E apriva?
Ghesk: Mai. Prendeva il bicchiere quando eravamo già in fondo al corridoio.
Ghesk: Una volta ho fatto finta di allontanarmi, ed è uscita una mano. Sembrava carta velina.
Ghesk: Non ci ho più provato.
-> bicchieri

=== bicchieri
sfondo: sala
Il vecchio si regge al tavolo con due dita. Alle pareti ci sono scaffali fino al soffitto, e su ogni scaffale bicchieri vuoti, in fila, lavati.
Maerin: Quanti sono?
Primo Campanaro: Non li ho contati. Quella che conta sei tu.
Primo Campanaro: Ti ho sentita, da quassù, tutte le sere. Tiravi bene. Un po' in anticipo, i primi anni.
Primo Campanaro: Io ho smesso di contare il primo inverno.
Ulmgar (stupore): Il primo inverno di che cosa?
Primo Campanaro: Della valle. Eravamo in sessanta, con i carri. Avevamo freddo.
Primo Campanaro: Abbiamo bussato, e loro ci hanno aperto.
Primo Campanaro: Mia moglie aveva i geloni. Il più piccolo non piangeva più, e quando non piangono è peggio.
Primo Campanaro: Io avevo una pentola e un mestolo, e nient'altro.
Nessuno dice niente. Dalla finestra arriva il trombone, che ha ricominciato a provare.
-> (gente_via) bicchieri_silenzio
-> bicchieri_verita

=== bicchieri_silenzio
Poi si interrompe. Forse si è accorto che le panche sono vuote.
-> bicchieri_verita

=== bicchieri_verita
Maerin: Vi hanno aperto. E voi?
Primo Campanaro: Una sera mia figlia è rimasta fuori, nella nebbia. Aveva cinque anni e un berretto rosso.
Primo Campanaro: Ho battuto su una pentola tutta la notte, perché mi sentisse.
Primo Campanaro: A ogni colpo la nebbia si apriva, e per terra restava una polvere chiara.
Primo Campanaro: All'alba è tornata. La tenevano per mano.
Primo Campanaro: Io ho guardato il berretto. Quando una figlia torna, ragazza, non si guarda per terra.
Maerin (ira): L'avevano riportata loro. E lei per terra, in trecento anni, non ci ha mai guardato.
Primo Campanaro: Poi ho avuto sete.
Primo Campanaro: È morta vecchia, quella bambina, a novantun anni. Poi i suoi figli, e i figli dei figli.
Primo Campanaro: Io sono ancora qui a chiedermi se ha freddo.
-> bicchieri_inganno

=== bicchieri_inganno
Caldrecht è sulla porta. Non ha lo spadone. Deve essere lì da un po', perché si è appoggiato allo stipite.
Caldrecht: Stasera però finisce, maestro. Un rintocco, e si spengono tutte.
Caldrecht: Me lo disse in questa stanza. Avevo ventinove anni, e mi mostrò i disegni.
Caldrecht: Disse: figliolo, è brutto, ma è l'ultima volta.
Primo Campanaro: Tutte? E domani che cosa bevo?
Caldrecht non risponde subito.
Primo Campanaro: La nona non le spegne, figliolo. Le raccoglie. È un bicchiere grande.
Primo Campanaro: Una al giorno, e ce n'è per sempre.
Primo Campanaro: Non fare quella faccia. Ho sete da trecento anni. Uno con la sete dice quello che serve.
Caldrecht: Mi disse: mai più lampioni. Mai più bambine sulle scale.
Caldrecht: Ho fatto portare su una donna, per questo. Ho firmato la tassa, per questo.
Caldrecht: Ogni cosa brutta l'ho messa in conto a stasera.
Primo Campanaro: Te l'ho detto perché tu dormissi. Hai dormito benissimo.
Primo Campanaro: Un Reggente che non dorme fa domande. Quello prima di te ne faceva. È durato quattro anni.
Caldrecht guarda il soffitto. Poi si volta e sale. Dopo quattro gradini lo si sente correre.
-> bicchiere_ultimo

=== bicchiere_ultimo
Sul tavolo c'è l'ultimo bicchiere. La luce dentro si alza e si abbassa, insieme al respiro del vecchio.
Primo Campanaro: Quella è di oggi, non l'ho ancora finita. Le bevo piano, non sono un ingordo.
Primo Campanaro: Una al giorno. Comincio al mattino, guardando la valle.
Primo Campanaro: Ho sempre voluto bene a questa valle.
* Prendi il bicchiere, e rovescialo sulla finestra. -> bicchiere_rovescia
* «Lo apra lei. Una volta.» -> bicchiere_lascia

=== bicchiere_rovescia
~ bicchiere_rovesciato = si
~ ascolto + 1
La luce rotola sul davanzale. Resta lì un momento, stordita, e poi va via nel sole.
Il vecchio la segue con gli occhi. Le sue mani, sul tavolo, diventano sottili come carta.
Primo Campanaro: Che ore sono?
Maerin: Quasi il tramonto.
Primo Campanaro: Ah. La bambina sarà già rientrata. Ditele di mettersi il berretto.
Ulmgar gli chiude gli occhi. Poi prende uno di quei bicchieri vuoti, lo riempie d'acqua e ci mette dentro un filo d'erba. Non sa nemmeno lui perché.
-> salita_nona

=== bicchiere_lascia
~ bicchiere_aperto = si
~ pieta + 1
Primo Campanaro: Se lo apro, stasera non arrivo a cena. E io non ho mai saltato una cena.
Primo Campanaro: Nemmeno quel primo inverno. Si mangiava corteccia, ma a tavola.
Maerin: Anche mia madre apparecchiava sempre. Pure con la febbre.
Il vecchio mette la mano sul bicchiere, e la tiene lì. Passa così tanto tempo che Sirrel guarda due volte la finestra. Poi solleva le dita, una alla volta.
La luce esce. Fa il giro della stanza, passa davanti a tutti i bicchieri, e torna a posarsi sul bordo del suo. Resta lì.
Primo Campanaro: Perché non se ne va?
Maerin: Non lo so. Forse le dispiace lasciarla solo.
Maerin: Fanno così. Bussano, aspettano. Hanno aspettato lei per trecento anni.
Primo Campanaro: Ma io…
Non finisce la frase. La luce rimane accanto a lui ancora un momento, e poi esce dalla finestra.
-> salita_nona

=== salita_nona
sfondo: torre
Le ultime scale sono di legno, e ripide. In cima c'è un quadrato di cielo già arancione.
-> (jorrin_alla_torre) salita_jorrin
Sirrel: Il sole è a due dita dai monti.
Maerin: Quanto fanno due dita?
Sirrel (sorriso): Poco. Corri!
Sirrel (sorriso): Io ti sto dietro. Se cadi ti prendo, no?
-> nona

=== salita_jorrin
Da sopra arriva una voce che Maerin conosce. Sta contando, per tenere il tempo, come gli ha insegnato lei.
Jorrin: Uno, tira. Due, lascia. Tre, aspetta che torni.
Maerin (stupore): Jorrin!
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
Jorrin: Maerin! Sei arrivata in tempo! Se la suono, tornano tutti!
Maerin (grave): Jorrin, ascoltami. Tieni la corda ferma. Non lasciarla e non tirarla.
Maerin (grave): Guarda me.
Jorrin: Lo so che la mia è l'ottava. Ma qui non c'era nessuno, e il sole scende.
Jorrin: Ho fatto le scale di corsa! Tutte! Mi sono messo i guanti perché scotta, cioè, non scotta, ma è grossa.
Jorrin: La zia torna, Maerin. Tornano tutti!
Dietro Maerin, Ulmgar ha smesso di respirare.
* «Ti ho detto una bugia. Le campane le uccidono.» -> corda_verita
* Maerin gli toglie la corda dalle mani, senza spiegare. -> corda_presa

=== corda_verita
~ jorrin_detto = si
~ ascolto + 1
Jorrin: Chi?
Maerin: Le luci. Tutte le sere. Io per nove anni, e poi tu. Non se ne andavano, Jorrin.
Maerin: La polvere nell'orto di Yrsel. L'hai vista dalla finestra, e mi hai chiesto se era vero.
Maerin: Io ti ho detto: se ne vanno. Era più comodo per me.
Jorrin non lascia la corda. La tiene ferma, con tutte e due le mani, come si tiene un cane che potrebbe scappare.
Jorrin: Lo sapevi, quando ho suonato?
Maerin: Sì. Te lo dovevo dire allora. Ho pensato: domani.
Maerin: Avevi le vesciche, e la torta della zia.
Maerin: Ti ho guardato, e ho fatto quello che hanno fatto a me.
Jorrin apre le dita. Nei guanti troppo grandi non si vede che gli tremano.
Jorrin: La prossima volta me lo dici oggi.
Jorrin: Giuralo. No, non giurare. Dillo e basta, che a giurare sono bravo solo io.
-> corda_reggente

=== corda_presa
~ corda_presa = si
Jorrin: Ehi! Tocca a me!
Maerin: No. Non tocca più a nessuno.
Jorrin: Perché? Che cosa ho fatto?
Jorrin: Lo so che arrivo sempre in ritardo, ma stavolta ero qui prima! Guarda, ho pure i guanti!
Maerin tiene la corda, e non trova la prima parola. La trova Ulmgar, da dietro.
Ulmgar: Siediti, ragazzo. Te lo dico io. L'altra volta ho aspettato quarant'anni, e non è servito.
Ulmgar (dolore): Tu non hai sbagliato niente. Abbiamo sbagliato in due, e siamo tutti e due qui.
Ulmgar: Mh. Comincio dall'orto di Yrsel.
Glielo dice piano, seduto sull'ultimo gradino. Jorrin si toglie i guanti, e li posa per terra uno accanto all'altro.
-> corda_reggente

=== corda_caldrecht
In fondo alla corda c'è Caldrecht. L'ha presa con tutte e due le mani, e tira. In alto, il bronzo si muove appena.
Jorrin: Così non suona. Lei tira con le braccia, e bisogna tirare con le gambe.
Jorrin: Scusi. Non glielo dovrei insegnare. È che fa male a guardarlo.
Caldrecht: Io ho sempre fatto tirare gli altri. Credevo di sapere che cosa fosse.
Caldrecht: Quanto ci vuole, per imparare?
Maerin: Nove anni.
Caldrecht tira ancora una volta. Poi lascia andare, e si guarda i palmi. Sono rossi. Non aveva mai toccato una corda.
-> corda_reggente

=== corda_reggente
Caldrecht si siede sul gradino della campana. Sembra più piccolo, senza il tavolo davanti.
Caldrecht: A quel vecchio ho detto di sì a tutto. Ogni anno una cosa in più.
Caldrecht: Tanto, un giorno, sarebbe finita.
Caldrecht: I vasi. I lampioni. La tassa. Tua madre. Ognuna era l'ultima.
Caldrecht: Io tenevo il conto, sai? Come un debito che si estingue.
Maerin (dolore): Mia madre è morta per quella fine.
Caldrecht: Sì.
Maerin: Non ha altro da dire?
Caldrecht: Avrei molte cose, tutte ben dette. Le ho già usate.
Caldrecht: Me ne resta una sola, ed è detta male.
Caldrecht: Tua madre aveva ragione, e io lo sapevo già quella notte.
* «Scenda in cortile, e racconti chi l'ha uccisa.» -> reggente_parla
* «Si alzi. Ci serve un altro paio di braccia.» -> reggente_tiene

=== reggente_parla
~ caldrecht_parla = si
~ pieta + 1
Caldrecht: Mi ammazzeranno. Non lo dico per sottrarmi. Lo dico perché tu sappia che cosa mi chiedi.
Ghesk: Vengo io con lei.
Ghesk: Mi hanno insegnato ad accompagnare la gente su per queste scale. Stavolta scendiamo.
Ghesk: Con la madre di Maerin ho fatto la salita. Le devo una discesa.
Ghesk: Cammini davanti, Reggente, e piano, che ho male al ginocchio.
Caldrecht si toglie la catena d'argento, e cerca un posto dove metterla. Alla fine la lascia sul gradino.
-> sotto_nona

=== reggente_tiene
~ caldrecht_tiene = si
~ ascolto + 1
Caldrecht: Mi vuoi vicino?
Maerin (ira): No. La voglio stretto alla campana, dove la vedo.
Maerin (ira): Non mi serve che dica qualcosa. Mi serve il suo peso.
Caldrecht si alza. Si rimbocca le maniche di velluto, una e poi l'altra, come uno che non l'ha mai fatto.
-> sotto_nona

=== sotto_nona
La nona pende immobile, alta come una casa. Da dentro bussano. Tre colpi, una pausa, tre colpi.
Maerin si mette in ginocchio, e ci entra sotto. È buio, e sa di ferro. In cima, attaccata al bronzo, c'è una luce piccolissima.
Maerin: Le altre sono andate a casa, e tu sei rimasta.
Maerin: Ti ho sentita dalla fonderia. Hai bussato per nove giorni?
Luce: Bussa, che qualcuno apre.
La voce è quella di Elowis. Ma è bassa, e un po' roca, come di notte.
Maerin: Eri con lei, quella notte, sulle scale.
Maerin: Hai la sua voce di quando era stanca.
Luce: Bussa, che qualcuno apre. Le avete dato la cena?
-> sotto_cena

=== sotto_cena
Maerin non riesce a parlare. Fuori, Ghesk ha abbassato la testa: quella domanda l'aveva già sentita, nove anni fa, sulle scale.
Luce: Le avete dato la cena?
Maerin (dolore): Sì. Ho mangiato.
La luce smette di bussare.
Maerin: C'era anche il sale. Me l'ha data Yrsel. E prima Ulmgar, e Jorrin con il pane.
Maerin: Ogni sera, per nove anni, qualcuno. Diglielo, se la senti.
La luce scende piano, le gira tre volte attorno alla testa, e scappa via nel tramonto. Come se adesso toccasse a lei rincorrere.
-> stretti

=== stretti
Maerin esce da sotto. Il sole è a metà. Brinna è salita dietro di loro, con il grembiule addosso.
Maerin: Tenetela, tutti! Non deve tremare.
Maerin: Non serve la forza. Serve restare.
Sirrel abbraccia il bronzo, e ci appoggia la guancia. Ulmgar si mette accanto. Ghesk si toglie l'elmo, per starci meglio.
Jorrin: Io di qua! È fredda!
Jorrin: È fredda, e vibra. Giuro che vibra. È normale?
Ghesk: Abbraccia, e non fare commenti.
-> (haldrek_resta) stretti_haldrek
-> stretti_reggente

=== stretti_haldrek
Haldrek posa lo scudo per terra. Allarga le braccia, e da solo ne copre un quarto.
Haldrek: L'ho sempre detto, che largo serviva.
Haldrek: Maerin. Il polso. Stavolta giralo come vuoi.
-> stretti_reggente

=== stretti_reggente
-> (caldrecht_tiene) stretti_velluto
-> stretti_gente

=== stretti_velluto
Resta un vuoto, dalla parte del sole. Caldrecht ci si mette lui. Chiude gli occhi, come uno che aspetta uno schiaffo.
-> stretti_gente

=== stretti_gente
-> (thessik_con_noi) stretti_thessik
-> stretti_folla

=== stretti_thessik
Thessik ci appoggia la schiena, come contro una volta in galleria.
Thessik: Fermi come puntelli. Chi starnutisce, starnutisce dentro.
-> stretti_folla

=== stretti_folla
-> (gente_sa) stretti_uova
-> tre_colpi_nona

=== stretti_uova
Dalle scale arriva un fiatone. È la donna delle uova. Dietro di lei ce ne sono altri nove, e uno ha ancora il trombone.
Donna: Dove ci mettiamo?
Brinna: Dove c'è posto! E le guance contro il metallo, che servono anche quelle!
Brinna: Tu con il trombone, posalo! No, non suonarlo, posalo!
-> tre_colpi_nona

=== tre_colpi_nona
-> (batacchio_pagato) tre_colpi_nocche
Maerin tira fuori dalla tasca il batacchio dell'ottava. È piccolo, nella sua mano. Lo ha portato per tutta la valle senza sapere perché.
-> (batacchio_mio) tre_colpi_ferro
-> tre_colpi_uno

=== tre_colpi_nocche
Maerin si cerca in tasca il batacchio dell'ottava. Poi si ricorda: è rimasto a una sbarra, sul passo. Le nocche bastano.
-> (batacchio_mio) tre_colpi_ferro
-> tre_colpi_uno

=== tre_colpi_ferro
Poi ci ripensa. Dalla schiena si slega l'altro, il ferro lungo un braccio. L'avevano fuso per questa campana, e non l'ha mai toccata.
Maerin: Lo hai tenuto lontano per nove anni, mamma. Adesso me lo presti.
-> tre_colpi_uno

=== tre_colpi_uno
Alza il braccio.
Maerin: Uno. Sono io.
Il colpo fa un rumore da niente. Come una porta.
Maerin: Due. Stasera.
Sotto la guancia di Sirrel qualcosa si muove, dentro il bronzo, da cima a fondo.
Maerin: Tre. Apri.
-> crepa

=== crepa
La crepa comincia piano, dal bordo. Sale come una crepa nel ghiaccio, si ferma un momento, e poi arriva fino in cima.
Brinna: Giù! Via tutti, che si apre!
La nona si apre in due, come un guscio. Le metà si appoggiano al muro, una di qua e una di là. In mezzo non c'è niente.
Maerin: Non suono.
Il sole è sceso. Nella valle c'è silenzio, a quest'ora, per la prima volta da trecento anni.
Jorrin: E adesso? Sono le sette. Alle sette c'è sempre stato qualcosa.
Maerin: Non lo so. Io a quest'ora ho sempre avuto da fare.
Maerin: Che strano. Ho le mani vuote, e non so dove metterle.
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
Ommu: Mulino? È quello che gira e non va da nessuna parte. Ci piace.
Si slaccia il mantello, e lo piega male, in quattro. Lo mette in braccio a Jorrin.
Ommu (sorriso): Questo è tuo. Noi non abbiamo più freddo.
Ommu (sorriso): Grazie per le maniche. Non le abbiamo mai capite.
-> zuppa

=== accesi_skarth
Skarth è in piedi sul parapetto. Una dopo l'altra, le spine gli cadono dalle spalle. Lui le guarda cadere, come se fossero di qualcun altro.
Skarth: Volevamo vedere le case bruciare. Per trecento anni, tutte le notti, pensavamo a quello.
Maerin: E adesso?
Skarth: Trecento anni per una cosa. Poi la cosa arriva, e ha la faccia di una sedia vuota.
Skarth: Adesso le case sono vuote. E non siamo contenti. Tu lo sapevi?
Maerin: Lo sospettavo.
Maerin: Io ho rotto la campana, e ho le mani che non sanno dove stare. Siamo in due.
-> zuppa

=== zuppa
sfondo: villaggio
Notte, ad Aldervane. Una finestra sola è accesa. Nonna Yrsel è sulla porta con il mestolo, e conta chi arriva.
-> (haldrek_resta) zuppa_haldrek
Nonna Yrsel: Ne avevo fatta per trenta.
Maerin: Siamo un po' meno.
Maerin: Haldrek è sulla strada del passo, con i vecchi. Mi ha detto di dirle che avrebbe fatto il bis.
-> zuppa_ospiti

=== zuppa_haldrek
Haldrek: Ho portato i miei. Avevano sentito l'odore fin sotto gli alberi.
Haldrek: Dicono che se il brodo è buono il panorama lo guardano domani. E chiedono se c'è il sale.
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
Nonna Yrsel: Settant'anni che chiudo le imposte a quest'ora. Su, su. Una sera di ritardo, alla mia età, non la nota nessuno.
Entrano in fila. Si posano sulle sedie, una per ciascuna, e fanno una luce bassa. Nessuno accende la lampada.
-> partenze

=== partenze
sfondo: villaggio
Sette giorni dopo. In piazza l'erba arriva alle caviglie. È venuta su tra le pietre, tutta insieme, e nessuno ha avuto cuore di strapparla.
Di notte la nebbia riempie le strade. Non fa male a nessuno. Ma chi ci dorme dentro si sveglia tossendo, e ogni mattina tossisce di più.
Ulmgar: Non lo fanno apposta. È il loro modo di respirare. Il nostro è un altro.
Ulmgar (dolore): Ho ascoltato sei petti, stamattina. Anche il tuo, mentre dormivi.
Ulmgar: Scusami, è un vizio.
Maerin: Quanto si può restare?
Ulmgar: Qualche notte. Non un inverno.
Ulmgar: Vorrei dirti altro... Ma ho promesso di non aggiustarti più le cose.
Nonna Yrsel chiude la locanda. Poi ci ripensa, toglie la chiave dalla porta e la lascia aperta.
-> (caldrecht_parla) partenze_reggente
-> (caldrecht_tiene) partenze_velluto
-> partenze_ponte

=== partenze_reggente
Con lei parte anche quello che resta della torre. Caldrecht cammina in mezzo a due uomini, senza catena. A Karrowen ci sarà un processo.
Nonna Yrsel: Ha già parlato per due giorni. Dice tutto. Dovrebbero pagarlo per smettere.
Nonna Yrsel: Nomi, date, chi ha firmato che cosa. Lo scrivano ha chiesto il cambio.
Maerin: E di mia madre?
Nonna Yrsel: Quella l'ha detta per prima.
-> partenze_ponte

=== partenze_velluto
Alla torre qualcuno sta smontando i lampioni, da solo, uno al giorno. Quelli che passano dicono che ha le maniche rimboccate e le mani piene di tagli.
Nonna Yrsel: Gli ho lasciato un pane sul muretto. Non per lui. È che il pane era tanto.
Nonna Yrsel: Il giorno dopo non c'era più. C'era il tovagliolo, piegato. Uno che piega il tovagliolo lo ha cresciuto una madre.
-> partenze_ponte

=== partenze_ponte
sfondo: bosco
Dal ponte si vede tutta la strada del passo. Gli ultimi carri sono piccoli, e vanno piano.
Maerin è seduta sul parapetto, con il cappello di paglia. Uno dopo l'altro passano tutti, e uno dopo l'altro si fermano.
Sirrel: Io resto nel bosco finché reggo la tosse. Poi scendo, poi torno.
Sirrel: Qualcuno deve dire agli alberi nuovi come si chiamavano quelli vecchi.
Sirrel (sorriso): Ho ritrovato il nido, sull'ontano. È vuoto.
Sirrel (sorriso): Ci ho messo dentro un po' di muschio. Non si sa mai, no?
Ulmgar: Orlisk e io portiamo le medicine a chi è partito. Bastano fino a gennaio.
Ulmgar: A gennaio busseremo a qualche porta.
Ulmgar: Ti ho lasciato il barattolo blu sul davanzale. Tiglio e miele.
Ulmgar: Due cucchiai. Tre, se hai avuto una giornata lunga.
-> (medicine_chieste) ponte_undici
-> ponte_ghesk

=== ponte_undici
Dalla borsa di Ulmgar esce un po' di chiarore. Sono le undici luci del forno.
Maerin: Vengono con voi?
Ulmgar: Pare di sì. Gliel'ho detto, che la strada è lunga, e si sono sedute sulle boccette.
Ulmgar: Una mi dorme nel taschino. Non ho il coraggio di abbottonarlo.
-> ponte_ghesk

=== ponte_ghesk
Ghesk: Io ho quattrocentododici buche da chiudere. Poi vado in pensione.
Maerin: Quanto ci vuole?
Ghesk: Con questo ginocchio, il resto della vita. Mi va benissimo.
Ghesk: Comincio dalla cappella. Poi il pollaio. La fogna la lascio per ultima: una ha la sua dignità.
-> (haldrek_resta) ponte_haldrek
-> ponte_lettera

=== ponte_haldrek
Haldrek ha un vecchio per braccio, e un gatto sullo zaino. Il gatto non è più in prova.
Haldrek: Da qui al passo sono due giorni. Con loro ne faremo sei.
Maerin: Il panorama.
Haldrek: Il panorama.
Haldrek: Senti, io cammino piano. Uno che cammina piano, di solito, lo si raggiunge.
Maerin: È un invito?
Haldrek: È un'andatura.
Haldrek: Hmpf. Sì, è un invito. Non farmelo dire davanti al gatto.
-> ponte_latte

=== ponte_lettera
Per Haldrek c'è solo un biglietto, sotto una bottiglia di latte. La scrittura è grande, come lo scudo.
«Siamo arrivati tutti. Griselka dice che il panorama è sopravvalutato. Qui serve gente che sappia quando è ora di cena.»
-> ponte_latte

=== ponte_latte
Dunnel ha rifatto il giro, casa per casa, e adesso è al ponte. Nella cassetta non ci sono più bottiglie. Ci sono lettere.
Dunnel: Di là c'è più gente che di qua. Il giro si è solo allungato.
Dunnel: I piedi piatti li ho sempre avuti. Adesso almeno hanno un motivo.
Maerin: Che cosa scrivono?
Dunnel: Un po' di tutto. Drusk ha fatto quaranta porte, e vuole sapere come si scrive «cardine».
Dunnel: E Jorrin manda a dire che sua zia ha rifatto la torta, e che te ne tiene da parte una fetta.
Dunnel: Dice «giuro», sottolineato.
-> (rovo_ascoltato) latte_verde
-> latte_porta

=== latte_verde
Dunnel: E la capitana si è rifatta la casa. È piccola. La porta l'ha dipinta di verde.
Maerin: È chiusa?
Dunnel: Quando sono passato io, no. Fuori era freddo, e mi ha detto: entri.
Dunnel: C'erano due cucchiai sul tavolo. Uno era per me, credo. Mi ha dato la minestra.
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
Maerin: Sì. Quelli che me lo chiedevano sono partiti tutti.
Maerin: Non mi ero mai accorta di quanti fossero.
Anuun: I piccoli hanno trovato il tuo campanile. Ci cadono dentro.
Maerin: Apposta?
Anuun: Sempre.
Maerin ride. Poi smette, perché ha cominciato a tossire. Dura un bel po'.
Anuun si allontana di un passo. Poi di un altro. La nebbia si allontana con lei.
-> ponte_casa

=== ponte_casa
Anuun: A cena puoi venire quando vuoi. A dormire no.
Anuun: Non è una regola. È il tuo petto, lo abbiamo sentito.
Anuun: Elowis tossiva uguale, il terzo inverno, e non ce l'ha detto.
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
Maerin: Oltre i monti. Ma la nostra gente, davanti a un prato, si volta sempre a guardare.
Maerin: La riconosco da quello.
Maerin: Gli devo un registro. E Jorrin mi deve una fetta di torta.
Anuun: Tieni il cappello. Di là c'è il sole.
-> registro_fine

=== strada_cena
~ verso_prati = si
Anuun: Ti abbiamo tenuto il miele. I piccoli ci sono caduti dentro.
Maerin: Mi fermo poco.
Anuun: Anche lei diceva così. Poi restava fino all'ultima luce, e correva giù con le scarpe in mano.
Anuun: Togliti le scarpe, quando arrivi. Ti teniamo la porta.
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
Caldrecht: Metà. Con metà della terra si mangia quattro giorni su sei, e gli altri due si litiga.
Caldrecht: Hai idea di che cosa vale mezzo campo, a ottobre?
Maerin: No. Ma conosco gente che lo sa.
Maerin: Lo chiederò a loro, una porta alla volta.
Caldrecht: Non ti ringrazierà nessuno. Né di qua né di là, credimi.
Maerin: Non suonavo per farmi ringraziare. Suonavo perché mi avevano detto che serviva.
Maerin: Adesso almeno lo scelgo io, a che cosa servo.
Si riprende il registro e strappa una pagina bianca. In alto scrive due parole, una accanto all'altra. «Noi». «Noi».
Ulmgar: Posso venire?
Maerin: Non lo so. Cammina dietro, e non parlarmi.
Maerin: Se cado, mi ricuci. Per il resto non ci sei.
Ulmgar raccoglie la borsa. Caldrecht li lascia andare. Dalla finestra li guarda attraversare il cortile, e poi chiama il capo delle guardie.
-> foglio_due

=== foglio_due
sfondo: bosco
# Capitolo 5: Noi e noi
Prima ora di luce, sulla strada che scende dalla torre. Maerin cammina con il foglio in mano. Sul foglio ci sono sempre due parole.
Haldrek: Metà. Per ora hai scritto solo il titolo.
Haldrek: Non ti prendo in giro.
Haldrek: È che ti ho vista scriverlo, e mi è sembrato corto, per tutto il rumore che ha fatto là dentro.
Maerin: Non ho mai diviso niente di più grande di una pagnotta. E anche lì Jorrin diceva che la mia parte era più grossa.
Maerin: Devo ancora capire dove far passare la riga.
Haldrek: Tu dove la metteresti?
Maerin guarda la valle. C'è un fiume che la taglia quasi nel mezzo, e un guado dove si incontrano tutte le strade.
Maerin: Lì.
Maerin: A destra noi, a sinistra loro. Nessuno suona, nessuno spegne.
Sirrel: Io da qui, a sinistra, vedo dei tetti. E il fumo di gente che fa colazione.
Sirrel: Chi ci abita?
Maerin: È quello che devo andare a chiedere, casa per casa. Voglio il nome di tutti quelli che ci dormono.
-> (guerra) foglio_guerra
-> foglio_drusk

=== foglio_guerra
Haldrek: Ti sei accorta che ti diranno tutti di no?
Maerin: Finora mi hanno sempre detto di sì. E guarda dove siamo.
Maerin (sorriso): «Sì, suona.» «Sì, brava.» Nove anni di sì.
Maerin: Preferisco cominciare da un no detto bene.
-> foglio_drusk

=== foglio_drusk
-> (drusk_con_noi) foglio_drusk_qui
-> foglio_guardie

=== foglio_drusk_qui
Drusk: A sinistra del fiume c'è Brannoth.
Maerin: L'ho vista. Sta tutta dalla parte sbagliata della matita.
Drusk: Volevo dirtelo io, prima che facessi quella faccia.
Drusk: Io stanotte la faccia l'ho già fatta, ecco.
-> foglio_guardie

=== foglio_guardie
Dietro di loro, sulla strada, c'è un rumore di stivali. Tanti, e vanno di corsa.
Sirrel: È il capo delle guardie. Caldrecht ci ha lasciati andare, ma non ha detto fin dove.
Haldrek: Vuole il foglio?
Sirrel: Vuole che non arrivi.
Haldrek: Mettilo sotto la giacca, Maerin.
Haldrek: E sta' dietro lo scudo.
-> guardie_strada

=== guardie_strada
sfondo: bosco
Le guardie si ritirano verso la torre. Il capitano ha perso l'elmo, e torna indietro da solo a prenderlo. Nessuno glielo impedisce.
Strannoc: Ho sentito, mentre mi menavate. Da per terra si sente benissimo.
Strannoc: A destra noi, a sinistra loro. Metà, eh?
Strannoc: E io che metà sono?
Maerin: È quello che devo chiedere a tutti, capitano. Lei dove abita?
Strannoc: A Dunmarrow. Al mulino vecchio.
Maerin guarda il foglio. Il mulino sta giusto sulla riga.
Maerin: Non lo so ancora.
Strannoc: Quando lo saprai, scrivimelo.
Strannoc: Dove andare me lo dicono sempre. Perché, mai.
-> foglio_ulmgar

=== foglio_ulmgar
Si fermano a bere. Ulmgar si è seduto lontano, sotto un altro albero. Ha tirato fuori il pane, e ne ha messo da parte una metà precisa.
Haldrek (grave): Vado io a prenderla, quella metà. Non per lui, per te.
Haldrek: Hai la mascella che ti trema da quando siamo usciti dal cortile.
Maerin: No. Ci vado io.
Va a sedersi vicino a lui. Per un po' mangiano tutti e due.
Ulmgar: Non ti chiedo di perdonarmi.
Maerin (dolore): Bene, perché non ne sarei capace.
Maerin: Stanotte ci ho provato, a pensare la frase. Non esce.
Ulmgar: Mh. Ti chiedo solo dove vuoi che mi metta.
Ulmgar: Il posto me lo sono sempre scelto da solo: vicino alla porta, dove si sente tutto e non si deve dire niente.
Ulmgar: Stavolta dimmelo tu.
* «Qui. Mi servi, e non mi va di fingere di no.» -> ulmgar_qui
* «Un passo indietro. Finché non te lo dico io.» -> ulmgar_dietro

=== ulmgar_qui
~ ulmgar_vicino = si
~ pieta + 1
Ulmgar (sorriso): Va bene.
Ulmgar: Allora ti dico subito che con il fiume hai sbagliato: a novembre si sposta di trenta passi.
Ulmgar: Lo so perché ogni novembre vado a curare la stessa famiglia, e ogni anno il guado è più in là.
Ulmgar: Se scrivi «il fiume», tra dieci anni la riga gli passa in cucina.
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
Ardreth: Ho camminato con lui fino alla torre perché era guerra.
Ardreth: Questa, invece, come la chiami?
Maerin: Pace, quando sarà finita. Adesso è solo un foglio con due parole.
Ardreth: Allora io, per la pace, mi devo sedere vicino a chi ha ucciso Ollin.
Ardreth (dolore): Ho apparecchiato per due per un anno intero. Poi ho smesso. Non ricomincio accanto a lui.
Skarth: Nemmeno noi vogliamo starle vicino. Lei ci conta senza cambiare faccia.
Ardreth (ira): Che faccia dovrei fare?
Skarth: Una. Una qualsiasi.
Nessuno dei due alza la voce. Haldrek toglie piano la pentola dal fuoco.
Skarth: Al tavolo ne porti uno. L'altro lo mandi a casa.
Skarth: Scegli tu, che scegli sempre.
* «Ardreth, resta tu. Skarth, mi dispiace.» -> tiene_ardreth
* «Skarth, resta tu. Ardreth, mi dispiace.» -> tiene_skarth

=== tiene_ardreth
~ guado_ardreth = si
~ skarth_con_noi = 0
~ skarth_partito = si
Skarth: Ti dispiace. L'avevamo detto: quelli che gli dispiace sono i peggiori.
Si alza. Dove era seduto resta una spina sola, piantata dritta. Non è una minaccia. È dove stava.
Ardreth: Non ti ringrazio.
Maerin: Non l'ho fatto per te. A destra del fiume devono vedere una come loro, seduta a quel tavolo.
Maerin: Tu sei quella che ha perso di più. Se firmi tu, firmano tutti.
Ardreth: Ricevuto.
-> riva_loro

=== tiene_skarth
~ guado_skarth = si
~ ardreth_con_noi = 0
~ ardreth_partita = si
Ardreth si allaccia l'elmo. Le ci vuole un po', perché le mani non trovano la fibbia.
Ardreth (dolore): Hai ragione tu. La pace si fa con quelli che ti hanno fatto del male.
Ardreth: Io non ne sono capace.
Maerin: Ardreth…
Ardreth: Per tre notti l'ho guardato dormire, se quello è dormire.
Ardreth: Ho cercato di pensare: è uno che ha perso qualcosa anche lui.
Ardreth: Non mi viene.
Ardreth: Vado a casa, a guardare che nessuno ci entri.
-> riva_loro

=== coppia_ardreth
~ guado_ardreth = si
Ardreth: Quando ti siederai al tavolo con loro, io starò in piedi. Dietro di te, con l'elmo.
Maerin: Va bene. In piedi, dietro, con l'elmo. Me lo segno.
Ardreth: Se ce n'è uno con le spine, esco. Conto fino a cento, e se riesco rientro.
Ardreth: Tu non voltarti.
-> riva_loro

=== riva_loro
sfondo: bosco
Notte, sulla riva sinistra. Per parlare con la Bruma bisogna trovarla prima che lei trovi te. Maerin ha appeso un lume a un ramo, e aspetta.
Sirrel: E se vengono quelli sbagliati?
Maerin: Vengono sempre anche quelli sbagliati. Bisogna che qualcuno resti in piedi finché non arrivano gli altri.
Maerin: Tutto qui. Non ho un piano migliore.
Sirrel (sorriso): Tsk. Almeno è facile da ricordare.
-> lume_riva

=== lume_riva
sfondo: bosco
Quando i lupi se ne sono andati, sul lume c'è una fila di luci piccole, sedute come passeri.
In fondo alla fila ce n'è una più grande. Ha un cappello di paglia.
Anuun: Togliti le scarpe, che bagni tutto.
Maerin guarda per terra. Poi lei. Quella voce l'ha sentita prima di imparare a parlare.
Maerin (stupore): Quella voce... Dove l'hai presa? Chi sei?
Anuun: Siamo Anuun.
Anuun: La voce era di Elowis. Ce l'aveva prestata.
Anuun: Veniva su di notte, con il pane nel grembiule. Noi non sapevamo dire niente.
Anuun: Lei parlava da sola, per ore, e noi prendevamo le parole.
Anuun: Di te diceva: un giorno la porto su.
Maerin: Sono sua figlia.
Anuun: Sì. Hai le sue spalle.
Anuun: Hai mangiato?
-> lume_meta

=== lume_meta
Maerin non riesce a rispondere subito. Apre il foglio, e lo mette vicino al lume.
Maerin: Vi voglio dare metà.
Anuun: Metà di che cosa?
Maerin: Della valle.
Le luci si parlano fra loro. Sembra il rumore di una cucina, sentito da un'altra stanza.
Anuun: Tu entri in casa di uno, ci stai trecento anni, e poi gli offri il corridoio.
Maerin: Lo so. Ho pensato di girarci intorno.
Maerin: Ma avete la voce di mia madre, e con lei girarci intorno non è mai servito.
Anuun: È gentile, eh. Nessuno ci aveva mai offerto il corridoio.
* «È quello che posso farmi dare. Non è quello che è giusto.» -> lume_vero
* «Se chiedo tutto, non mi danno niente.» -> lume_pratico

=== lume_vero
~ ascolto + 1
~ detto_giusto = si
Anuun: Adesso possiamo parlare.
Anuun: Siediti, che in piedi dici le cose troppo dall'alto.
Anuun: E tieni questo. È un sasso del fiume di prima, quando passava più in là.
Anuun: Non serve a niente. Ma pesa giusto.
~ pegno_sasso
-> lume_nona

=== lume_pratico
~ detto_pratico = si
Anuun: Anche lei faceva i conti. Poi si arrabbiava, e li strappava.
Anuun: Tu non li strappi?
Maerin: Io no. Li rifaccio finché non tornano. È un difetto, me lo dicono tutti.
Anuun: Peccato. O per fortuna. Vedremo.
-> lume_nona

=== lume_nona
Anuun: Noi vogliamo una cosa sola. La campana grande deve stare sottoterra, bella in fondo.
Anuun: La sentiamo anche quando è ferma, come voi sentite un temporale prima che arrivi.
Anuun: I piccoli non dormono, da quando l'hanno appesa.
Maerin: Le manca il batacchio. Mia madre l'ha nascosto, e lo cercano da nove anni.
Anuun: A noi non l'ha chiesto nessuno.
Anuun: È su, ai prati. L'ha piantato lei nell'erba. Tiene il nido fuori dal vento.
Maerin (stupore): È sempre stato lì?
Anuun: È un bel palo.
Maerin: Allora resta un palo. Nel foglio non lo scrivo, così nessuno lo va a cercare.
Maerin: Anche la gente vorrà una cosa sola: che non torniate di qua.
Maerin: L'ho già sentito dire, prima ancora di cominciare. «Va bene, ma che stiano di là.»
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
Mastra Angrith: Aldervane sta a destra, quindi noi non diamo niente.
Mastra Angrith: Ho guardato il tuo foglio, e la riga. Siamo di qua, belli asciutti.
Mastra Angrith: Se è per questo, firmo anche subito.
Maerin: Voi date la campana.
Mastra Angrith: Quale campana? Me l'hanno rubata!
Maerin: Quando torna, non la riappendete. Mai più.
Maerin: Né la nostra né un'altra. Il gancio resta vuoto.
Maerin: Lo chiedo a te per prima perché le viti le stringi tu.
Nella bottega di Angrith c'è silenzio. Il martello è ancora in aria.
Mastra Angrith: Emmerel è morto a dieci passi da questa porta, e l'ho portato dentro io.
Mastra Angrith: Se di notte viene uno con le spine, senza campana che cosa faccio?
Maerin: Batti sul legno: la porta, il tavolo, quello che trovi. Sveglia tutti, e non spegne nessuno.
Jorrin: La pentola no, però!
Jorrin: L'ho battuta tutte le sere, come avevi detto, e al mattino la polvere sul davanzale c'era lo stesso.
Jorrin: Con il legno, invece, niente.
Maerin (dolore): È per quella polvere che hanno ucciso Emmerel. L'abbiamo fatta noi, ogni sera, per trecento anni.
Jorrin: Qui tutti guardano il martello, e nessuno parla del pane.
Jorrin: E se non basta?
Maerin: Non basterà. I campi di là del fiume erano nostri.
-> porta_jorrin

=== porta_jorrin
Jorrin: In piazza lo chiederanno a me. Quanto pane in meno?
Maerin: Una pagnotta ogni quattro. Per sempre.
Nonna Yrsel posa sul tavolo una pagnotta. La taglia in quattro. Prende un quarto e lo mette fuori dalla finestra, sul davanzale, dalla parte del bosco.
Nonna Yrsel: Così ci abituiamo. Su, su.
Nonna Yrsel: Ho passato l'inverno della neve grossa con due pentole: un quarto in meno lo so fare. Voi imparate.
Mastra Angrith: Io firmo per ultima, se firmano tutti gli altri.
Maerin: È quello che mi diranno tutti.
Mastra Angrith: Allora torna quando ne hai uno. Uno solo, ma che abbia perso qualcosa di vero.
Mastra Angrith: Poi ne riparliamo, io e il mio martello.
-> citta_porte

=== citta_porte
sfondo: villaggio
Sera ad Aldervane. Nel campanile il gancio è vuoto, e qualcuno ci ha appeso ad asciugare le calze.
Domani tocca a Dunmarrow. Il mulino sta sulla riga: mezza macina di qua, mezza di là.
-> mulino_riga

=== mulino_riga
sfondo: villaggio
Il mulino è salvo. Le pale girano ancora, e buttano acqua da tutte e due le parti.
Tarrob: Io ho i campi a destra e la casa a sinistra.
Tarrob: O la casa a destra e i campi a sinistra, dipende da come si tiene il foglio.
Maerin: La casa la perdi. I campi restano tuoi.
Tarrob: In quella casa ci sono nato. Mio padre ci è morto.
Tarrob: Mia moglie ha dipinto le finestre di giallo, per farmi arrabbiare.
Tarrob: Io dicevo: sembrano uova. Lei diceva: appunto.
Tarrob: Sono vent'anni che le guardo e mi arrabbio.
Maerin (grave): Sì. Non ti dico che ti capisco: io la mia casa la tengo.
Maerin: Ti dico solo che l'ho scritto a matita, guardando proprio le tue finestre.
Tarrob: E in cambio che cosa mi dai?
* «Niente. Tuo nipote dorme con la finestra aperta.» -> tarrob_niente
* «Il mulino. Metà farina a te, metà sul davanzale.» -> tarrob_mulino

=== tarrob_niente
~ tarrob_niente = si
~ ascolto + 1
Tarrob: Non ho nipoti.
Maerin: Allora il nipote di un altro. Oggi dorme con una sedia contro la porta.
Maerin: Con questa riga, può aprire anche la finestra.
Tarrob si gratta la testa. Poi scrive il suo nome. Preme così forte che buca la carta.
-> mulino_haldrek

=== tarrob_mulino
~ tarrob_mulino = si
Tarrob: E loro che cosa se ne fanno, della farina?
Maerin: Non lo so. Non gliel'ha mai chiesto nessuno.
Maerin: Magari gli piace.
Tarrob: Magari gli piace.
Lo ripete due volte, come se fosse una barzelletta che gli entra piano. Poi firma, e preme così forte che buca la carta.
-> mulino_haldrek

=== mulino_haldrek
~ porte + 1
Haldrek: Un nome, e un buco.
Maerin: Il buco vale.
Haldrek (sorriso): Vale più del nome. Ha premuto come uno che pianta un palo.
Haldrek: Stanotte, però, dormi. Ieri ti ho sentita rifare i conti del pane fino al secondo cambio.
Haldrek: Domani c'è la miniera, e lassù non regalano niente.
La mattina dopo passano davanti alla casa di Tarrob. Sta staccando le finestre gialle dai cardini, una alla volta. Le porta via con sé.
-> miniera_loro

=== miniera_loro
sfondo: monte
La miniera sta tutta a sinistra. Quando arrivano, davanti all'ingresso c'è già una riga di picconi, e dietro i picconi c'è gente.
Thessik: Prima di parlare facciamo i conti. Qui siamo in ottanta.
Thessik: Senza miniera, siamo ottanta che non mangiano.
Thessik: Quassù non c'è un campo. C'è roccia, e una capra ogni tre case.
Thessik: Tutto quello che abbiamo addosso è uscito da quel buco.
Maerin: Lì dentro dormivano in migliaia.
Maerin: Ho visto i nidi, sulla parete a sud. Lisci come tazze. Tutti vuoti.
Thessik: Li ho visti anch'io, per undici anni. Tondi, con quei fili dentro.
Thessik (dolore): Lo sapevo, che erano letti. E la sera tornavo a casa e mangiavo.
Haldrek: Siete in fila come per una carica. Ne ho già viste, di file così.
Haldrek: Per chi sono i picconi?
Thessik: Non per voi. Guardate là dietro.
Dalla galleria escono degli uomini con la giacca del consiglio. Portano via le casse di bronzo, quelle buone. E qualcuno ha acceso una miccia.
-> galleria_bassa

=== galleria_bassa
sfondo: monte
La miccia si è spenta a due palmi dalla polvere. Thessik la tiene ancora in mano. Non riesce ad aprire le dita.
Thessik (ira): Volevano farla crollare. Con dentro i miei!
Thessik: La squadra del turno lungo, diciannove persone.
Thessik: C'è il marito di mia sorella, là sotto. C'è un ragazzo che ha cominciato lunedì.
Maerin: Così non sarebbe stata più di nessuno. Né vostra né loro.
Maerin: Thessik, la miccia è spenta. Dammi la mano.
Thessik: Ecco come la pensa il consiglio. O tutta, o niente.
Le apre le dita una alla volta. Poi, con la stessa mano, prende la matita.
Thessik: Firmo.
Thessik: Ma l'ultima squadra esce a testa alta, e con gli stivali ai piedi. Scrivilo.
Thessik: Non di notte, e non scappando. Escono di giorno, chiudono loro la porta, e qualcuno gli dice grazie.
Thessik: Scrivi anche questo, se ci sta.
~ porte + 1
Sul foglio finisce scritto «con gli stivali». È il quarto articolo.
* Chiedile di venire con voi. -> thessik_viene
* Lasciala alla sua gente. -> thessik_resta

=== thessik_viene
~ thessik_con_noi = si
Thessik (stupore): A fare che cosa?
Maerin: A dirlo tu. Io chiedo agli altri la casa, e la mia sta a destra.
Maerin: Tu hai appena rinunciato a ottanta paghe.
Thessik guarda la galleria. Poi si carica il piccone in spalla.
Thessik (sorriso): Mia figlia mi ammazza.
Thessik: Va bene.
-> porta_bosco

=== thessik_resta
~ thessik_rimasta = si
Thessik: Vado a dirlo agli altri. Mi servirà tutto il giorno, e una bottiglia.
Maerin (dolore): Mi dispiace, Thessik. A ottanta persone non so dire altro.
Thessik: Dillo a dicembre. A dicembre sarà più vero.
-> porta_bosco

=== porta_bosco
sfondo: bosco
La segheria sta sulla riga come il mulino. Bodrik ha già finito di leggere, e non ha ancora finito di arrabbiarsi.
Bodrik: Il bosco resta in piedi, tutto. E io ho undici uomini, tre figli e una lama nuova comprata a credito a primavera.
Bodrik: Una segheria con che cosa la mando avanti? Con i rami caduti?
Sirrel: Ne cadono tanti.
Sirrel: Dopo un temporale ne trovi da riempire un carro.
Sirrel: Faggio, ontano, qualche rovere. È legna buona.
Bodrik: Ah, lei lo sa. Lei nel bosco ci vive.
Sirrel: Non più. La mia casa sta a sinistra.
Bodrik si ferma. Maerin guarda il foglio. È vero: il bosco di Ellwen è tutto dall'altra parte. Non ci aveva pensato.
Maerin (stupore): Sirrel... Sono giorni che cammini accanto a questo foglio. L'hai visto prima di me.
Maerin: Perché non me l'hai detto?
Sirrel: Perché quel pezzo me lo avresti spostato. E poi avresti dovuto spostarli tutti.
-> (bosco_tagliato) bosco_ceppo
Sirrel (sorriso): Tarrob ha staccato le finestre. Thessik ha chiuso una miniera.
Sirrel: Io ho una piattaforma su un faggio. Non è tanto.
-> bosco_firma

=== bosco_ceppo
Sirrel (sorriso): Tarrob ha staccato le finestre. Thessik ha chiuso una miniera.
Sirrel: Io avevo un ceppo e una tazza. Adesso sta a sinistra anche il ceppo.
-> bosco_firma

=== bosco_firma
~ sirrel_senza_casa = si
~ porte + 1
Bodrik guarda Sirrel a lungo. Prende la matita, che nelle sue mani sembra uno stecchino.
Bodrik: Rami caduti. Che vergogna. Stanotte mio nonno mi viene a cercare.
Firma. Poi va nel magazzino, e torna con quattro assi piallate.
Bodrik: Sono per la casa nuova. Due piani, se conti il ramo.
Bodrik: È larice. Le tenevo per la culla del quarto figlio. Il quarto non è venuto.
Bodrik: Prendile, prima che ci ripensi. E prendi anche la fune per legarle.
~ pegno_fune
Sirrel non dice niente. Le prende. Sono pesanti, e non si fa aiutare.
Maerin: Un pezzo ce lo metto anch'io. Il campanile di Aldervane si smonta, e le pietre vanno al guado.
Haldrek: Ci sei salita ogni sera per nove anni.
Maerin: Per questo vale.
-> porta_brannoth

=== porta_brannoth
sfondo: villaggio
L'ultima è Brannoth. Sta a sinistra, tutta intera. Non c'è modo di girare il foglio.
Fra le case bruciate hanno già rimesso su quattro muri. Si sente martellare. Qualcuno fischia.
-> (drusk_con_noi) brannoth_drusk
-> brannoth_nyssel

=== brannoth_drusk
Drusk si è fermato in mezzo alla strada. Guarda i muri. Uno è il suo.
Drusk: A tavola, da voi, ho pensato: questa non mi manda via.
Drusk: Te lo ricordi, il posto a tavola?
Maerin: Sì.
Drusk: Quel muro è al posto del mio. L'hanno rifatto mentre ero via con te.
Drusk (dolore): Hanno messo la finestra dove l'avrei messa io. Bassa, così Nyssel vede la collina dal letto.
Drusk: Dillo, allora. Lo so già, però dillo tu.
* «Ho sbagliato a promettertelo. Te lo chiedo lo stesso.» -> drusk_chiesto
* «Posso spostare la riga. Brannoth resta nostra.» -> drusk_riga

=== drusk_chiesto
~ drusk_con_noi = 0
~ drusk_partito = si
~ brannoth_data = si
Drusk (grave): Almeno lo dici in faccia.
Si slega dalla cintura la scure, quella buona. La pianta nel muro nuovo, il suo, fino al manico.
Drusk: Chi entra qui dopo, fosse anche una nuvola, deve sapere che c'era una casa.
Se ne va lungo la strada senza voltarsi. Nyssel gli corre dietro per un pezzo, poi torna.
-> brannoth_nyssel

=== drusk_riga
~ brannoth_nostra = si
Maerin prende la matita, e la riga fa una curva. È brutta. Sembra un gomito.
Sirrel guarda la curva. Poi guarda le quattro assi che porta in spalla, da ieri. Non dice niente nemmeno adesso.
Drusk (sorriso): Grazie. Io… grazie.
Maerin: In cambio devo dargli qualcos'altro.
Maerin: Le mele. Tutta la collina delle mele.
Nyssel: Le mele!
Drusk: Le mele si comprano.
-> brannoth_mele

=== brannoth_mele
Nyssel: Le mele erano di tutti! C'è il mio albero, lassù! Quello basso, che ci arrivo da sola!
Nyssel: Drusk, diglielo!
Drusk la prende per mano. Lei lo segue, ma tiene l'altro braccio lungo, dalla parte della collina.
~ porte + 1
-> notte_inquieta

=== brannoth_nyssel
~ brannoth_data = si
Nyssel: Quindi hanno ragione le nuvole, e noi torto?
Maerin (ira): No. Hanno ragione loro, e avete ragione voi. È per questo che fa così schifo.
Nyssel: Hai detto schifo.
Maerin: Sì. Ai grandi dico parole più lunghe. Ma è quella.
Nyssel ci pensa. Tira su la capra, che scalcia e in braccio non ci vuole più stare.
Nyssel: La capra non sa leggere. Se passa di là a mangiare, che cosa le fanno?
Maerin: Le tolgono le scarpe.
Nyssel: Non ha le scarpe!
Maerin: Allora non c'è problema.
Maerin: Scherzo, non le fanno niente. L'ho chiesto. Mi hanno detto che una capra non ha mai suonato una campana.
Nyssel non ride. Però scrive il suo nome. Ci mette la capra, accanto, disegnata. È il nome più grande del foglio.
~ porte + 1
-> notte_inquieta

=== notte_inquieta
sfondo: villaggio
Quella notte, a Brannoth, i cani cominciano ad abbaiare. Tutti dalla stessa parte: la strada del consiglio.
Haldrek: Torce. E dall'altra parte del fiume, luci con le spine.
Haldrek: Arrivano insieme?
Sirrel: Arrivano nello stesso momento. Insieme è un'altra cosa.
Maerin: Vogliono il foglio, tutti e due. Quattro firme, e ci ho messo giorni per averle.
Maerin: Haldrek, tienilo tu, sotto lo spallaccio.
-> casa_nyssel

=== casa_nyssel
sfondo: villaggio
La mattina ha un colore di latte. Per terra ci sono spine e torce, mescolate. Nessuno sa più chi ha acceso che cosa.
Nyssel: Il foglio!
Il foglio è a pezzi. Un angolo ce l'ha la capra. Lo sta masticando piano, con interesse.
Haldrek: Le firme si leggono ancora?
Maerin: No.
Haldrek (dolore): Lo avevo sotto lo spallaccio, e si è slacciato. Si slaccia sempre, quello.
Haldrek: Maerin, io...
Maerin: Lascia stare. Lo so com'è quello spallaccio.
Prende un foglio nuovo. In alto scrive di nuovo due parole: «Noi». «Noi». Poi guarda la strada. Sono cinque porte.
Maerin: Le rifacciamo. Tutte.
Haldrek: E se questa volta dicono di no?
Maerin: Questa volta sanno già dove firmare, e hanno avuto una notte per pentirsi.
Maerin: Se firmano di nuovo, la firma vale doppio.
-> due_parti

=== due_parti
sfondo: villaggio
# Capitolo 7: Da due parti
Al guado, nove giorni dopo. Le firme ci sono, su un foglio nuovo. Sono venute un po' più storte.
In mezzo al fiume hanno costruito un tavolo. Sta su quattro pali. Metà è asciutto, metà è bagnato, e si sono messi d'accordo che va bene così.
Haldrek: Domani arrivano tutti. Le due parti si siedono, tu leggi, loro firmano, e la nona va sottoterra.
Haldrek (sorriso): Detto così sembra un turno di guardia.
Haldrek: Di solito, quando una cosa sembra facile, mi fa male il ginocchio.
Maerin: Nel foglio la nona è la prima riga: se non c'è lei, non c'è niente da firmare.
Maerin: Dove sta, adesso?
Haldrek: Sul carro del Reggente. Ha detto che la porta lui.
Haldrek: Ha scritto: «Sono curioso.»
Maerin (ira): Curioso. Gli ho portato via metà della valle con una matita, e lui è curioso.
Maerin: Mi faceva meno paura quando mandava le torce.
-> due_ospiti

=== due_ospiti
-> (guado_skarth) ospite_skarth
Hessur arriva la sera, da solo, camminando sull'acqua bassa. Le spine gli fanno intorno dei cerchi piccoli.
Hessur: Siamo quelli che non firmano.
Maerin: Volete la torre, i campi, tutto. Me l'hanno detto prima che arrivassi tu.
Hessur: Vogliamo che non ci sia una riga. Quando c'è una riga, si fa la guerra per spostarla.
Hessur: Siamo stati undici anni in un vaso, finché il vetro non si è rotto.
Hessur: Il vetro è una riga: si sta di qua, e si guarda di là. Abbiamo già dato.
Maerin: E senza la riga che cosa succede?
Hessur: Si combatte fino in fondo. Poi la guerra è finita.
Se ne va com'è venuto. Dove ha camminato, l'acqua resta ferma per un pezzo.
-> due_messo

=== ospite_skarth
Skarth: Stasera vengono i nostri. Quelli che erano i nostri.
Skarth: Hessur li ha contati, e gli bastano.
Maerin: Gli bastano per fare che cosa?
Skarth (dolore): Per tornare indietro. Vogliono la valle di prima. Noi gli abbiamo detto: quella valle non c'è più, neanche per noi.
Skarth: I prati sono campi. Le grotte sono buche. Chi se la ricorda è spento.
Maerin: E lui?
Skarth: Ha detto che parliamo come una donna di ferro. Era un insulto.
Skarth: Poi ci abbiamo pensato.
-> due_messo

=== due_messo
Più tardi arriva anche un messo, a cavallo. Posa sul tavolo un biglietto, dalla parte asciutta.
Messo: Il consiglio informa che chi firma domani è un traditore, da una parte e dall'altra.
Maerin: Anche dall'altra? Il consiglio decide chi è traditore anche tra le luci?
Messo: Mi hanno detto di scriverlo così. È per essere giusti.
Messo: Io lo porto e basta.
Messo: Mia sorella sta a Dunmarrow, e ha firmato anche lei. Non so che cosa dirle, quando torno.
-> citta_guado

=== citta_guado
sfondo: bosco
Notte prima della firma. Sulle due rive ci sono dei fuochi. Quelli di là non sono proprio fuochi, ma tengono compagnia lo stesso.
-> (thessik_con_noi) guado_thessik
-> tavolo_acqua

=== guado_thessik
Thessik: Mia figlia mi ha dato il suo cucchiaio, da tenere in tasca. Dice che porta fortuna a chi mangia fuori casa.
Thessik (dolore): Non parla quasi mai. Me l'ha messo in mano e ha detto: «Torna.» Una parola.
Thessik: Adesso ho più paura di perdere questo che tutto il resto.
-> tavolo_acqua

=== tavolo_acqua
sfondo: bosco
Al tavolo manca una gamba, e qualcuno l'ha sostituita con una lancia. Regge.
Haldrek: I Rovi da una parte, le guardie dall'altra. A un certo punto si sono trovati faccia a faccia, e si sono guardati.
Haldrek: Io ero in mezzo, con l'acqua alla cintura. Ho pensato: adesso si ammazzano tra loro e noi andiamo a casa.
Sirrel: E poi?
Haldrek: Poi sono tornati tutti a colpire noi. Gli sarà sembrato più semplice.
Sirrel (ira): Tsk. Odiare quello che ti somiglia è fatica. Con noi si fa prima.
-> tavolo_ulmgar

=== tavolo_ulmgar
Ulmgar passa da un ferito all'altro. Fascia un soldato. Poi si inginocchia davanti a uno dei Rovi, e si ferma, con la benda in mano.
Ulmgar: Non so dove si mette.
Ulmgar: Quarant'anni di mestiere, e non lo so... Hai un posto dove ti fa male?
Spina: Non lo sappiamo neanche noi. Mettila e basta.
Maerin guarda la scena da lontano. Ha una mano sulla bocca, e non sa bene perché.
-> (ulmgar_dietro) ulmgar_avanti
-> tavolo_consiglio

=== ulmgar_avanti
Quando Ulmgar torna, si mette al suo posto: un passo indietro.
Maerin: Ulmgar. Basta così.
Ulmgar: Basta come?
Maerin: Vieni avanti. Non riesco a parlarti, se stai sempre lì dietro.
Maerin: Ti ho visto, con quella benda. Non ti ho perdonato.
Maerin (dolore): Ma ogni volta che qualcuno si fa male mi giro a cercarti, e tu sei un passo più in là di dove guardo.
Lui fa il passo. È corto, e gli viene male, come quando si scende uno scalino che non c'è.
-> tavolo_consiglio

=== tavolo_consiglio
Sirrel: Il carro della nona è fermo al ponte vecchio. Maelvorn ha tolto i cavalli, e dice che da lì non si muove.
Haldrek: E il Reggente?
Sirrel: È seduto sul carro, legato alla campana. Non sembrava scontento: leggeva.
Maerin: Senza la nona non firma nessuno. Anuun ha chiesto una cosa sola, ed è il primo articolo.
Maerin: Vuol dire che si firma con un giorno di ritardo.
Maerin: Appena c'è luce andiamo a prenderla.
-> carro_nona

=== carro_nona
sfondo: bosco
Caldrecht è ancora legato. Prima di farsi slegare finisce la pagina.
Caldrecht: Il tuo trattato. Me ne hanno fatto avere una copia.
Caldrecht: È scritto male, perdonami. Si vede che l'hai fatto in piedi, sui tavoli degli altri.
Caldrecht: Ma tiene. Ho cercato il buco per tre ore.
Caldrecht: All'articolo sei c'è una virgola che costerà una guerra, fra cent'anni.
Maerin: La tolgo?
Caldrecht: No, lasciala. Se fra cent'anni litigheranno per una virgola, sarà già un progresso.
Haldrek taglia la corda. Caldrecht si massaggia i polsi. Dalla campana, dietro la sua schiena, bussano.
-> caldrecht_vaso

=== caldrecht_vaso
Caldrecht: Ho sentito bussare tutta la notte. A un certo punto ho provato a rispondere: tre colpi.
Caldrecht: Che cosa vuol dire?
Maerin: «Sono qui.»
Caldrecht: Ah, ecco. E io ho continuato a dirlo fino all'alba.
Caldrecht: Chissà che cosa avrà pensato.
Caldrecht: Sono sei anni che ci dormo sotto, e non avevo mai risposto. Ci voleva che mi legassero.
Dal carro si vede la strada. Verso la torre c'è una carrozza piccola, chiusa, che si allontana in fretta. Dietro il vetro c'è un vecchio magrissimo.
Maerin: Chi è?
Caldrecht: Il consigliere anziano. Dice di avere fatto lui la prima riga, trecento anni fa.
Caldrecht: Credevo che fosse una battuta. Ma lui non fa battute.
* Fermalo. -> vecchio_ferma
* Lascialo andare. Domani si firma. -> vecchio_via

=== vecchio_ferma
~ vecchio_fermato = si
La carrozza va piano, perché il vecchio vuole che il bicchiere non si rovesci. La raggiungono a piedi.
Primo Campanaro: Voi siete quelli della metà. Io ne avevo proposto un terzo.
Primo Campanaro: Avevano detto di sì! Ci avevano fatto posto sul prato in basso, e mi davano anche il latte.
Primo Campanaro: Non so dove lo prendessero.
Maerin: E poi?
Primo Campanaro: Poi ho perso mia figlia nella nebbia. Aveva cinque anni.
Primo Campanaro: Era uscita dietro a una luce, come si va dietro a un gatto.
Primo Campanaro: Ho battuto su una pentola per farmi sentire. Forte, tutta la notte.
Primo Campanaro: Si sono spenti in venti. Erano venuti a vedere che cosa avevo.
Primo Campanaro: Il giorno dopo ne ho battuta una più grande.
Maerin: E sua figlia?
Primo Campanaro: È tornata a casa. La tenevano per mano.
Primo Campanaro: Non l'ho mai detto a nessuno.
Maerin: In trecento anni, non l'ha detto a nessuno?
Primo Campanaro: E a chi? Avevo già battuto la seconda pentola.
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
Haldrek: Angrith è in prima fila con il martello alla cintura. E in fondo c'è Strannoc, senza elmo.
Maerin: Gliel'ho scritto ieri. La sua casa, al mulino vecchio, finisce a sinistra.
Haldrek: Lo so. Ha il foglio in mano, ed è venuto lo stesso.
Maerin: Ho la gola secca. Devo leggere undici articoli davanti a tutta la valle e ho la gola secca.
Maerin: Dal campanile era più facile. Tiravo una corda, e nessuno mi guardava in faccia.
Sirrel (sorriso): Leggi piano.
Sirrel: E se ti trema la voce, guarda la capra. Lei non giudica, no?
A destra ci sono tre villaggi, con i cappelli in mano. A sinistra ci sono Anuun, un centinaio di luci, e uno spazio vuoto dove non è voluto venire nessuno.
-> (ommu_con_noi) firma_ommu
-> (guado_skarth) firma_skarth
-> (guado_ardreth) firma_ardreth
-> firma_buca

=== firma_ommu
Il mantello di Jorrin si ferma in mezzo al guado, proprio sulla riga, con l'acqua alle toppe.
Ommu: Di qua. Di là. Noi stiamo qui.
Maerin: Sulla riga non si sta, Ommu. Bisogna scegliere.
Ommu: Riga? È una cosa per terra. Noi stiamo più in alto.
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
Kessrin: Per la nona? L'ho misurata io, sei passi. Là in mezzo, sulla riga.
-> (kessrin_con_noi) buca_kessrin
Maerin (stupore): Kessrin! Hai le mani piene di terra.
Maerin: Che cosa ci fai qui?
Kessrin: Mi hanno detto che c'era da rompere qualcosa. Poi ho visto che era da seppellire.
Kessrin: Va bene anche quello.
Kessrin: Ah! E prima che tu lo chieda: sì, quella campana la conosco. Alla torre ci ho lavorato io, palmo per palmo.
~ kessrin_con_noi = si
-> buca_scavo

=== buca_kessrin
Maerin: Kessrin, da quanto scavi?
Kessrin: Da stanotte. Non dormivo.
Kessrin: Quando avrò finito, avrò messo sottoterra tutto quello che so fare.
Kessrin: Tre anni di misure e di polveri, tutti intorno a quella campana.
Kessrin: Fammi compagnia.
-> buca_scavo

=== buca_scavo
Haldrek si è tolto lo spallaccio. Anche Bodrik scava, e Tarrob, e una fila di luci che sposta la terra un granello per volta.
Ulmgar: Datemi una pala. No, non quella, una corta.
Ulmgar: La schiena è quella che è, ma un'ora la reggo.
Haldrek: Stai scavando dal lato sbagliato, vecchio. Vieni qui, accanto a me. E piega le ginocchia.
Sirrel: Fermi. Sentite?
Sirrel: No, non con le orecchie. Guardate le luci.
Non è un rumore. È che le luci si sono abbassate tutte, nello stesso momento, come erba.
Haldrek: Dal ponte arriva il consiglio, con quello che gli resta. E dai monti…
Maerin: E dai monti Hessur, con quello che gli resta.
Maerin (ira): Finite di scavare. Qualunque cosa succeda, non smettete!
Maerin: Se ci vedono lasciare le pale, hanno già vinto.
-> buca_grande

=== buca_grande
sfondo: bosco
Quando torna il silenzio, la buca è profonda sei passi e un palmo. Nessuno ha smesso.
Le funi sono pronte. La nona dondola sopra il buco. Da dentro bussano, piano.
Maerin: Aspettate.
Appoggia la mano sul bronzo. Poi l'orecchio.
Maerin: C'è qualcuno, qui dentro. Se la seppelliamo così…
Maerin: Bussa: tre colpi, e poi aspetta.
Maerin: L'ho sentito anche ieri, sul carro, e ho pensato solo a portarla qui.
Kessrin: Si può forare. Un buco piccolo, in alto, dove il bronzo è più sottile.
Kessrin: Ma allora non è più intera, e nel patto c'è scritto «intera». Articolo uno, l'ho letto.
Anuun: Chi l'ha scritto?
Maerin: Io.
Anuun: E allora scrivi meglio.
Anuun: Lo diceva lei, quando sbagliavi le aste: scrivi meglio, e non piangere sul foglio, che si bagna.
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
Maerin (stupore): A chi?
Luce: Alla bambina. Elowis ha detto: torno prima di cena.
Maerin si siede per terra, nel fango. Haldrek guarda da un'altra parte. Ulmgar no: Ulmgar guarda, stavolta.
Maerin (dolore): Sì. Me l'hanno data. Qualcuno me l'ha data.
La luce sembra contenta. Va verso sinistra. A metà del fiume si ferma, torna indietro, e le sistema il colletto. Poi va.
-> firma_vera

=== firma_vera
La nona scende. Ci mette molto. La terra le cade addosso, e lei suona un poco, a ogni palata, sempre più piano.
Alla fine c'è solo terra. Una donna ci pianta un cavolo, per abitudine.
Maerin legge il foglio ad alta voce. Sono undici articoli. Nessuno applaude.
A destra firmano con la matita. A sinistra, una per una, le luci si posano sulla carta. Resta un segno tondo, un po' bruciato.
Anuun: Hai letto bene. Solo l'articolo sette un po' in fretta.
Maerin (dolore): Il sette è quello del pane. Mi vergogno ancora, a dirlo ad alta voce.
Anuun: Si è sentito. Va bene così.
Anuun: Uno che non si vergogna di quel numero non doveva scriverlo.
-> firma_ultimo

=== firma_ultimo
Mancano due righe, in fondo: chi ha perso di più, da una parte e dall'altra.
-> (guado_skarth) ultimo_skarth
-> (guado_ardreth) ultimo_ardreth
Per la destra firma Nonna Yrsel, che ha perso tre cognate e un campanile. Per la sinistra Anuun, che non dice che cosa ha perso.
-> patto_notte

=== ultimo_skarth
Skarth si china. Ci mette molto, a trovare un punto dove la spina non buchi il foglio.
Skarth: Manca la donna di ferro.
Maerin: Non è venuta.
Skarth: Lasciale la riga. Vuota.
Skarth: Noi facciamo così, con chi manca. Ne abbiamo tante, di righe vuote. Una in più ci sta.
-> patto_notte

=== ultimo_ardreth
Ardreth si toglie l'elmo. Guarda lo spazio vuoto, dall'altra parte del tavolo. Aspetta un momento, come se qualcuno potesse ancora arrivare.
Ardreth (grave): Non per perdonare. Scrivilo.
Sul foglio finisce scritto «Non per perdonare». È il dodicesimo articolo. Ardreth firma sotto quello, e solo quello.
-> patto_notte

=== patto_notte
sfondo: bosco
Restano da mettere i sassi. Sono bianchi, e ce ne vogliono quattromila. Le due parti li portano a mano, ognuna dalla propria.
Haldrek: È l'ultima notte che si può passare senza chiedere permesso.
Haldrek: Io di là ci andavo a pescare, da ragazzo. C'è un'ansa con le trote.
Haldrek: Non ci avevo pensato fino a stasera.
Sirrel: È anche l'ultima notte per chi non lo vuole chiedere. Li sento da un'ora.
Sirrel: A sinistra strisciano, a destra hanno gli stivali bagnati.
Sirrel: Non si sono messi d'accordo. Hanno avuto la stessa idea.
Maerin: Allora i sassi li finiamo dopo. Posate le ceste dove siete, così poi le ritroviamo.
Dal buio, sulle due rive, si alzano insieme i torcioni e le spine. Non sono molti. Sono quelli a cui la guerra era rimasta tutta in mano.
-> sassi_bianchi

=== sassi_bianchi
sfondo: bosco
L'ultimo sasso lo mette Maerin. Poi si raddrizza, e si accorge che è dalla parte sbagliata: a sinistra.
Haldrek: Per tornare devi chiedere permesso.
Haldrek: È l'articolo tre. L'hai letto tu stamattina, con la gola secca.
Maerin (stupore): A chi?
Anuun: A noi.
Anuun: Ti serve qualcosa?
Anuun: Si chiede così. Non è difficile: si dice chi sei e che cosa vuoi.
Anuun: Lo insegniamo ai piccoli da stamattina.
Maerin: Sono Maerin. Ho messo un sasso di troppo e sono rimasta di qua. Ho sonno, e ho i piedi bagnati.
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
A Brannoth è rimasto in piedi un muro solo. Ci è cresciuta sopra dell'erba, chiara, che di notte fa un po' di luce. Il resto del villaggio non c'è più.
-> anno_drusk

=== anno_drusk
-> (drusk_partito) anno_drusk_lettera
-> anno_sirrel

=== anno_drusk_lettera
Nel muro c'è ancora la scure di Drusk. Lui ha scritto una volta, dalla pianura. Una riga: «Qui la terra è grassa. Non è la mia.» Nyssel la tiene sotto il cuscino.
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
Haldrek: Ne manca uno. Qui, tra quello con la macchia e quello a forma di uovo. Ieri c'era.
Maerin: L'avrà preso qualche ragazzino. Ieri erano quattromila, li conto tutte le sere.
Maerin: Non dirlo in giro.
Haldrek: Lo sanno tutti. Dicono che finché conti tu, dormono.
Maerin: E tu? Dormi?
Haldrek: Io ho un ginocchio che mi sveglia alle quattro. Mi alzo, guardo il fiume, torno a letto.
Haldrek: Non è la paura di prima. È solo un ginocchio.
Haldrek: Hai mangiato, stasera? Ti ho vista dare il tuo pane al figlio del fornaio.
Maerin: Era più piccolo del solito.
Haldrek: Il bambino o il pane?
Maerin: Tutti e due.
Più avanti, seduta sul muretto, c'è una bambina. Non è di Aldervane, Maerin non sa di chi è. Ha un sasso bianco in mano.
Dall'altra parte, alla stessa altezza, c'è una luce. È piccola. Ha anche lei qualcosa in mano, o in quello che ha: una mela.
Non parlano. Non si muovono. Si guardano, e basta. Ognuna sembra aspettare che l'altra faccia qualcosa.
Haldrek: Dovremmo dirle di scendere. È contro l'articolo tre.
Maerin: Sì.
Haldrek: L'hai scritto tu, l'articolo tre.
Maerin: L'ho scritto in piedi. Vengono male, quelli scritti in piedi.
Si siedono sull'erba, un po' lontano. Aspettano. Nessuno dei due si alza a dirglielo.
FINE: Metà campo

=== strada_rivolta
~ strada = rivolta
Caldrecht: In piazza. E credi che ti ringrazieranno?
Caldrecht: La gente perdona chi le mente con garbo.
Caldrecht: Chi le dice la verità, lo va a cercare sotto casa. L'ho visto succedere due volte.
Maerin: Credo che abbiano diritto di saperlo.
Maerin: Ulmgar, di quel foglio c'è una copia?
Ulmgar: Nel terzo cassetto, con la mia firma.
Ulmgar: L'ho vista una volta sola, da allora. Ho riconosciuto la mia mano e ho richiuso.
Maerin la prende. Quando arrivano ad Aldervane è notte, e il campanile è vuoto.
Maerin stacca la pentola di rame dalla porta e sale lo stesso. La batte finché non si accendono tutte le finestre.
Jorrin: Maerin! Perché batti tu? Ho contato i bambini, sono tutti in cantina!
Jorrin: Che cosa succede? È la Bruma?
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
Mastra Angrith: Io ero nella squadra della cappella. L'ho trovato io, piegato sul gradino.
Mastra Angrith: Te l'ho portato a casa con queste mani.
Maerin: Lo scialle l'hanno messo lì loro, dopo.
Maerin: Mia madre l'avevano portata alla torre. Le hanno fatto domande per tutta la notte, e lei non ha risposto.
Maerin: Poi hanno scritto questo foglio, e voi avete cercato tre giorni una che era già morta.
Nella piazza nessuno si muove. Una bambina chiede: e la mattina? Sua madre le mette una mano sulla testa.
Ulmgar (dolore): È vero. Il foglio l'ho scritto io. Lo scialle l'ho portato io.
Ulmgar: Di notte, per il sentiero dietro l'orto. L'ho piegato perché non riuscivo a lasciarlo per terra...
Ulmgar: Angrith, tu l'hai trovato dove l'ho messo.
Lo dice piano, ma lo sentono tutti. Nonna Yrsel, che gli deve la vita di tre nipoti, si sposta di un passo.
-> piazza_perche

=== piazza_perche
Jorrin: Ma perché? Che cosa voleva sapere, il consiglio?
Ecco la domanda. Maerin l'ha preparata per tutta la strada, e adesso che è arrivata le sembra diversa.
Maerin: Aveva scoperto che ci mentono.
Maerin: Le campane le hanno prese loro. I lampioni ce li regalano loro.
Maerin: E la paura ce la fanno pagare: una tassa all'anno, da prima che nascessimo.
Mastra Angrith: Emmerel non l'ha ammazzato un foglio, Maerin. Io c'ero.
Mastra Angrith: E la Bruma?
Haldrek guarda Maerin. Aspetta.
Maerin: La Bruma dopo. Una cosa per volta.
Maerin: Stanotte vi ho detto di mia madre. È già tanto, per una notte.
-> piazza_dopo

=== piazza_dopo
~ bruma_rimandata = si
Mastra Angrith sale sul bordo della fontana. È la prima volta che qualcuno la vede alzarsi senza un attrezzo in mano.
Mastra Angrith: Io a quelli là ho pagato la tassa sulla nebbia per ventisei anni. Ventisei! Quanto fa?
Nonna Yrsel: Un tetto nuovo. E una mucca.
Mastra Angrith: Rivoglio la mucca! E rivoglio le sere che ho passato a contare i soldi per loro, invece di andare a ballare!
Mastra Angrith: Quelle non me le ridanno. Ma la mucca sì!
Qualcuno ride. Poi non ride più nessuno, e il rumore resta lo stesso. È gente che va a casa a prendere le cose.
-> (ardreth_con_noi) ardreth_piazza
-> piazza_torce

=== ardreth_piazza
Ardreth è rimasta ferma, sotto il portico, con l'elmo sotto il braccio.
Ardreth: Quelli che arriveranno domattina li ho addestrati io. So come si chiamano.
Ardreth: Uno ha paura del buio.
Ardreth: È Wessel. Gli lascio accesa la lanterna del corpo di guardia, e agli altri dico che serve a me.
Maerin (ira): Hanno ucciso mia madre, Ardreth. Con quello stemma, con quelle lance.
Maerin (ira): Tu lo porti ancora sul petto.
Ardreth: Loro no. Loro avevano nove anni.
Maerin: E allora vieni con noi, e diglielo tu.
Ardreth: Se mi vedono qui, qualcuno cambierà parte e qualcuno no. E finiranno per ammazzarsi fra di loro.
Ardreth (grave): Io ho giurato di riportarli a casa. Tutti.
Ardreth (grave): È l'unico giuramento che mi è rimasto intero, dopo stanotte.
Si mette l'elmo. Le riesce al primo tentativo, e sembra che le dispiaccia.
~ ardreth_con_noi = 0
~ ardreth_contro = si
Ardreth: La prossima volta che ci vediamo, colpiscimi alla gamba. La destra. È quella che cede.
-> piazza_torce

=== piazza_torce
~ ardreth_contro = si
Il cielo comincia a schiarire. Sulla strada nord c'è una fila di torce che va al passo.
Haldrek: Vengono dal posto di guardia del ponte. Qualcuno, qui, è corso ad avvisarli.
Haldrek: Ho visto una porta aprirsi dietro la fucina, mentre parlavi. So di chi è.
Haldrek: Vuoi saperlo?
Maerin: No. Domani sarà arrabbiato anche lui.
-> piazza_alba

=== piazza_alba
sfondo: villaggio
I soldati si sono fermati. Il primo ha posato la lancia perché ha riconosciuto suo zio. Gli altri l'hanno posata perché l'aveva posata lui.
Soldato: Ci hanno detto che eravate ammalati. Che era una cosa della nebbia, e che gridavate.
Soldato: Io ho detto: mio zio non grida mai.
Soldato: Mi hanno risposto: appunto.
Mastra Angrith: Io grido sempre. Entra, che c'è la zuppa.
Entrano in undici. Altri tornano indietro, di corsa, e c'è chi vuole inseguirli.
* «Lasciateli andare. Che lo raccontino.» -> soldati_andare
* «Prendeteli. Non deve saperlo nessuno, non ancora.» -> soldati_presi

=== soldati_andare
~ pieta + 1
~ soldati_andati = si
Haldrek: Stasera alla torre sapranno tutto.
Maerin: Bene. Così stanotte non dormiranno neanche loro.
Maerin: In camerata qualcuno lo racconterà a quello della branda accanto. Tu lo sai meglio di me, come girano le cose là dentro.
Haldrek (sorriso): Girano in fretta. Più in fretta degli ordini.
-> copie_scritte

=== soldati_presi
~ soldati_presi = si
Li riportano in piazza legati con le corde del bucato. Uno piange. Avrà sedici anni.
Haldrek: Dove li mettiamo?
Maerin: Nel campanile, che è vuoto. Dategli da mangiare, e una coperta.
Maerin: Quello che piange slegatelo. Non va da nessuna parte.
Appena l'ha detto le sembra strano, ma non riesce a capire che cosa.
-> copie_scritte

=== copie_scritte
A mezzogiorno, in casa della Nonna, scrivono in quattordici. Copiano il foglio, e sotto aggiungono una riga: «Non è vero». Ulmgar le firma tutte.
Nonna Yrsel: «Sorpresa nel sonno dalla nebbia». Elowis!
Nonna Yrsel: Ma se quella non dormiva mai! Veniva a prendere il lievito alle quattro di mattina.
Nonna Yrsel: Sono nove anni che mi dico: strano. E non sono mai andata più in là di strano.
Ulmgar (dolore): Ho scelto apposta la frase più sbagliata.
Ulmgar (dolore): Poi ho aspettato nove anni che qualcuno bussasse a dirmi: vecchio, qui c'è un errore.
Nonna Yrsel: E toccava a me, bussare.
Nonna Yrsel: Passami il sale. No, non parlarmi. Passami il sale e basta.
Jorrin: Sette paesi, sette copie. Le porto io! Corro veloce.
Maerin: Le portiamo insieme. Sulla strada ci sarà già qualcuno che le vuole.
Nonna Yrsel: Le copie venute male mettetele in questo quaderno. La carta costa.
~ pegno_quaderno
-> copie_strada

=== copie_strada
sfondo: monte
Le copie sono passate. Una l'ha presa un pastore, una il lattaio, che la legge ad alta voce alle mucche.
Dunnel: «Non è vero». Ferma, Bianca, non dico a te. È scritto qui.
Sirrel: Alla segheria l'hanno già appesa a un tronco. Al mulino l'hanno inchiodata sulla porta.
Haldrek: E Brannoth?
Sirrel (dolore): A Brannoth di porte ne sono rimaste poche. L'hanno inchiodata a un muro.
Sirrel: C'era una bambina che teneva fermo il foglio mentre un altro batteva il chiodo. Aveva una capra legata al polso.
Dalla valle sale un suono. Non sono campane: le campane non ci sono più. Sono pentole. Prima una, poi dieci, poi non si contano.
Maerin: Sono arrabbiati.
Haldrek: Sì.
Maerin (sorriso): È bello. Non mi guardare, lo so che non si dice.
Maerin (sorriso): Ma per nove anni ho fatto rumore da sola, e adesso lo fanno tutti.
Haldrek non risponde subito. Ascolta le pentole. Ha già sentito quel rumore, una volta, dall'altra parte di un muro.
-> rivolta_fucine

=== rivolta_fucine
sfondo: monte
# Capitolo 6: Pentole
Tre giorni dopo. In strada sono seicento. Hanno forconi, mattarelli, un'insegna di osteria. Uno ha portato una porta.
Haldrek: Se arriva la cavalleria, ci passa in mezzo come un coltello.
Haldrek (sorriso): Non sanno stare in fila. Non sanno nemmeno che cos'è, una fila.
Haldrek (sorriso): Ieri ho provato a spiegarlo, e mi hanno offerto da bere.
-> (kessrin_con_noi) fucine_kessrin
Una donna con il cappuccio blu è seduta sul muretto. Guarda le armi dei contadini, e sembra che le facciano male.
Sirrel: Kessrin. Ti sei decisa.
Kessrin: Con quella roba si fanno male da soli.
Kessrin: Ho letto il vostro foglio. Era attaccato alla porta della mia officina, con un mio chiodo.
Kessrin (ira): È il chiodo che mi ha dato più fastidio di tutto. Poi ho spento il forno, e sono venuta a piedi.
~ kessrin_con_noi = si
-> fucine_piano

=== fucine_kessrin
Kessrin guarda le armi dei contadini, e sembra che le facciano male.
Kessrin: Mandarli così è come mandarli nudi.
Kessrin: Quello ha legato una falce a un manico di scopa. Con lo spago! Al primo colpo gli torna in faccia.
-> fucine_piano

=== fucine_piano
Kessrin: Alle fucine del consiglio ci sono quattrocento lance, tutte in fila, unte e pulite. Le ho contate io.
Kessrin: Le guardie sono trenta.
Haldrek: Finché non hanno le lance possono ancora tornare a casa. Dopo, no.
Haldrek: Un uomo con un forcone è un contadino arrabbiato. Lo rimandi all'orto.
Haldrek: Uno con una lancia del consiglio è un ribelle, e quello lo appendono.
Maerin (grave): Nessuno torna a casa, Haldrek. È questo il punto.
Maerin (grave): A casa c'è un gancio vuoto e una tassa. Sono usciti apposta.
-> fucine_consiglio

=== fucine_consiglio
sfondo: sala
Aprono le rastrelliere. Fa uno strano effetto, vedere Tarrob con una lancia. La tiene come una zappa.
Tarrob: Pesa di più dietro.
Tarrob: Io in mano ho sempre tenuto roba che serve a tirare su qualcosa dalla terra. Questa è fatta per stare ferma?
Kessrin: È fatta per spingere. La mano dietro guida, quella davanti regge.
Kessrin: E non chiudere gli occhi quando spingi. Lo fanno tutti, la prima volta.
Un ragazzo ne prende due, una per mano. Ne prova una contro un sacco. Il sacco si apre da cima a fondo, e lui resta a guardarlo.
* «Una a testa. E chi non la sa usare, no.» -> lance_poche
* «Prendetele tutte.» -> lance_tutte

=== lance_poche
~ lance_poche = si
~ pieta + 1
In fondo all'ultima cassa c'è una medaglia, cucita alla rovescia su uno straccio. La voltano tutti, e nessuno la reclama.
~ pegno_medaglia
Ne danno via centoventi. Le altre le buttano nel pozzo. Quelli rimasti senza borbottano, e uno dice: «Ma guarda che padrona.»
-> fucine_dopo

=== lance_tutte
~ lance_tutte = si
Finiscono in mezz'ora. Il ragazzo del sacco ne porta tre. Haldrek gliene toglie una, gli mostra come si tiene, e poi si pente di averglielo mostrato.
-> fucine_dopo

=== fucine_dopo
Kessrin: Prima facevo cose che scoppiano, adesso do le lance in mano alla gente.
Kessrin: Quando stavo con il Reggente mi dicevo: io accendo e basta, dove va il fuoco non è affar mio.
Kessrin (dolore): Di qua mi sto dicendo la stessa cosa, con parole più belle.
Maerin: Questa volta sanno per che cosa.
Kessrin: Sanno quello che gli hai detto.
-> miniera_sale

=== miniera_sale
sfondo: monte
La miniera si apre da dentro. Escono in ottanta, neri, con gli occhi stretti. Uno ha il cappello buono.
Tarrob: Quello è mio fratello! È mio fratello!
Tarrob: Gli avevo detto: resta al mulino, che la miniera ti mangia.
Tarrob: Guardalo! È magro come un chiodo, e ha il cappello pulito!
Thessik: Lo teneva nell'armadio dei picconi. Ogni sera lo spazzolava.
Maerin: Hai le chiavi alla cintura, e gli altri ti guardano prima di muoversi. Tu chi sei?
Thessik: Quella che li faceva lavorare. Dodici ore al giorno, con la campanella.
Thessik: La suonavo io.
Thessik (grave): Se devo andare nella fila di quelli da punire, dimmi qual è. Non faccio storie.
* «Non c'è, quella fila. Ci serve chi sa comandare.» -> thessik_dentro
* «Chiediamolo a loro.» -> thessik_voto

=== thessik_dentro
~ thessik_con_noi = si
Thessik: Allora comando. Voi, in fila per quattro!
Thessik: No, non è una punizione. È per camminare.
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
Kessrin: Siamo in duemila e nessuno sa fare un fuoco. Guardali: legna verde, tutta a mucchio, e poi soffiano.
Kessrin (sorriso): Stasera giro io. Un fuoco ogni dieci persone, in fila, lontano dai carri.
Kessrin (sorriso): Dirò che è per la sicurezza. La verità è che non sopporto di vedere un fuoco fatto male.
Sirrel: Lasciala fare. Da piccola rifaceva il fuoco a sua madre mentre sua madre non guardava.
Haldrek: Hai mangiato, Maerin?
Maerin: In sei posti diversi. Una donna mi ha messo in tasca una salsiccia, e non so nemmeno come si chiama.
Maerin: Loro mi chiamano tutti per nome, Haldrek. Gente che non ho mai visto.
Maerin: Ieri uno mi ha chiesto di scegliere il nome di sua figlia.
Haldrek: E tu?
Maerin (dolore): Ho detto che ci avrei pensato. Volevo dire Elowis, e non mi è uscito.
Un bambino corre fra i fuochi con una pentola in testa. Ne batte una seconda con un cucchiaio. A ogni colpo, al bordo del bosco, qualcosa di chiaro si spegne.
Nessuno se ne accorge. Solo Ulmgar si alza, va dal bambino, e gli dà una mela in cambio del cucchiaio.
-> (ommu_con_noi) sera_ommu
-> citta_fuochi

=== sera_ommu
Ommu: Fanno rumore perché sono contenti?
Maerin: Sì.
Ommu: Contenti. È quando si canta e si batte? Noi, quando sono contenti, perdiamo i piccoli.
Maerin guarda il bambino. Poi guarda i fuochi, che sono tanti, e pensa che adesso è troppo tardi per girare a dirlo a tutti.
-> citta_fuochi

=== citta_fuochi
sfondo: bosco
Mattina. Davanti all'esercito c'è il ponte vecchio, e sul ponte c'è una fila di scudi, dritta come una riga.
Haldrek: È lei. Riconosco la fila: scudo contro scudo, il più alto al centro.
Haldrek: Ce l'ha insegnato lo stesso istruttore, a dieci anni di distanza.
Maerin: Quanti sono?
Haldrek: Cinquanta. Noi siamo duemila.
Haldrek: Li ha messi nell'unico punto dove essere in duemila non serve.
-> ponte_ardreth

=== ponte_ardreth
sfondo: bosco
Ardreth è seduta sull'erba, con la gamba destra tesa. Il suo scudo è rimasto sul ponte, piantato in mezzo alle assi.
Ardreth: Quarantasette in piedi e tre feriti. Nessun morto. Avevo detto che li riportavo a casa.
Ardreth: Wessel ha tenuto la fila fino in fondo. Quello della lanterna.
Ardreth: Glielo devo dire, che l'ho visto.
Maerin: Vieni con noi, adesso. Hai fatto quello che dovevi.
Ardreth (grave): No. Io a casa ci porto anche te, se ci riesco.
Ardreth (grave): Senti come cantano?
Maerin ascolta. Dietro di lei cantano in duemila. È una canzone nuova. Parla di torri, e di teste.
Ardreth: Quella canzone, la scorsa settimana, parlava della Bruma. Hanno cambiato solo una parola.
Ardreth: Io l'ho cantata per undici anni, con la parola di prima. So come ti entra in testa.
Ardreth: Si canta bene, marciando. Fai attenzione.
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
Maerin (stupore): Bussava? Alla tenda dei feriti. Non a quella delle armi, non alla mia.
Soldato: Tre volte. Poi aspettava.
Soldato: Sul palo della tenda, piano, come uno che non vuole svegliare nessuno.
Soldato: Le spie non fanno così, credo. Ma mi hanno detto di portarla.
~ gabbia = si
-> veglia_gente

=== veglia_ommu
Le sentinelle portano una gabbia di ferro. Dentro c'è Ommu. Il mantello gli è rimasto fuori, impigliato in una sbarra.
Soldato: Era con te? Non lo sapevamo! Bussava alla tenda dei feriti. Tre volte. E poi aspettava.
Ommu: Uno aveva freddo. Volevamo chiedere se potevamo entrare. Si bussa, prima. Ce l'avete insegnato voi. Non era giusto?
~ gabbia = si
-> veglia_gente

=== veglia_gente
Intorno alla gabbia si è fatto un cerchio. Prima dieci persone, poi cento. Hanno le lance nuove.
Mastra Angrith: Che si fa con questa? Domani si va alla torre, e non mi piace lasciarmene una alle spalle.
Mastra Angrith: Ho portato dentro Emmerel con queste braccia. Non ci dormo, con una di quelle a venti passi dal letto.
Bodrik: Maerin, tu avevi detto: la Bruma dopo.
Bodrik: I miei lo chiedono a me, e io gli dico: lo sa lei. Va bene, finché lo sai.
Bodrik: È dopo, adesso?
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
Maerin apre la gabbia. Chi c'è dentro non scappa. Le si mette accanto, e lì resta.
Maerin: Questa valle era loro. Noi siamo arrivati dopo, e ci hanno fatto posto.
Maerin: Poi abbiamo cominciato a suonare.
Tarrob: Quando?
Maerin (dolore): Trecento anni fa. E poi ogni sera, alle sette.
Maerin (dolore): Quando suoniamo, loro si spengono. Muoiono, Tarrob. Io l'ho fatto 3287 volte.
Maerin: Ve l'ho tenuto nascosto dalla prima notte in piazza. Ho detto «dopo».
Maerin: Vi ho detto metà della verità, e per quella metà avete preso le lance.
Maerin: Avevo paura che, a dirvela tutta, non mi avreste seguita.
Il fuoco scoppietta. È l'unico rumore in tutto l'accampamento.
-> vero_reazioni

=== vero_reazioni
Mastra Angrith: No.
Maerin: Angrith…
Mastra Angrith: No! Mia nonna suonava. Mia nonna era una brava donna.
Mastra Angrith: Mi teneva sulle ginocchia mentre aspettava l'ora.
Mastra Angrith: Mi lasciava toccare la corda.
Mastra Angrith: E tu mi hai portata fin qui per dirmi che mia nonna...
Non finisce la frase. Posa la lancia e se ne va fra le tende. Con lei se ne vanno in cento. Poi altri cento.
Bodrik: Ci avevi promesso un nemico solo. Uno! Era così semplice!
Bodrik: Io sono un capomastro. Mi dici: taglia quello, e io taglio.
Bodrik: Adesso mi dici che per trent'anni ho tagliato la casa di qualcuno. Che cosa me ne faccio?
Thessik: Io li ho visti, i buchi nella roccia. Lo sapevo. Lo sapevamo tutti, un po'.
Thessik (grave): Uno non scava per undici anni in mezzo a dei letti senza capire che sono letti.
Thessik (grave): Siediti, Bodrik.
Bodrik si siede. Poi si rialza, e se ne va anche lui.
-> (drusk_con_noi) vero_brannoth
-> vero_resta

=== vero_brannoth
Drusk: Quindi Brannoth non era mia.
Maerin: Era tua. Era anche loro.
Drusk (ira): Non è una risposta! È la cosa che si dice quando non c'è, la risposta!
Gli trema la barba. Prende la scure, poi la riposa. Poi la riprende.
Drusk: Mi hai lasciato combattere tutti questi giorni. Potevi dirmelo il primo.
Drusk (dolore): Ho tenuto una porta per te. Ho detto a Nyssel: quella è una che dice le cose.
Drusk (dolore): Adesso che cosa le dico. Dimmelo tu.
~ drusk_con_noi = 0
~ drusk_perso = si
-> vero_resta

=== vero_resta
All'alba li contano. Novecento. Erano duemila.
Maerin: Meno della metà.
Haldrek: Sì. Ma questi, se domani gli chiedi una cosa, sanno che cosa gli stai chiedendo.
Haldrek: Io alla torre ho marciato con mille che non sapevano niente. Si marcia bene, in mille.
Haldrek: Preferisco questi.
Ulmgar passa con il paiolo dell'orzo. Ne versa una tazza a tutti, e la gente la prende. Qualcuno, a voce bassa, dice grazie.
Dalla strada sale un rumore di passi. Sono quelli che erano andati via. Una parte sta tornando, e ha le torce accese.
-> verita_notte

=== verita_notte
sfondo: bosco
Alla fine restano seduti nel fango, da tutte e due le parti. Una donna restituisce la torcia che aveva in mano, come se se ne fosse accorta solo adesso.
Hanneth: Volevo bruciare la gabbia. Era vuota.
Hanneth: Ho dato fuoco a una gabbia vuota.
Maerin: Chi c'era dentro sta bene.
Hanneth: Il mio più piccolo, da quando è nato, saluta la finestra. Tutte le sere. Io lo sgridavo.
Hanneth: Gli dicevo: non c'è nessuno, smettila, mi fai paura.
Hanneth: Lui salutava lo stesso. Con la mano aperta, così.
Si alza, si pulisce la gonna. Non dice se resta. Però va a sedersi vicino al fuoco di Thessik.
-> vero_luci

=== vero_luci
E dal bosco, piano, arrivano loro. Sono tante. Si fermano al bordo, dove finisce la luce del fuoco.
In testa ce n'è una con un cappello di paglia.
Anuun: Abbiamo sentito una che diceva le cose come stanno. Ad alta voce. Non sapevamo che si potesse.
Anuun: Ne conoscevamo una che le diceva piano, di notte, sui prati. Tu le somigli nelle spalle.
Maerin (stupore): Quella voce è di mia madre.
Anuun: Le parole le abbiamo prese da lei. La voce è venuta dietro.
Maerin (dolore): Ho detto tutto, e più della metà se n'è andata.
Anuun: Sì. Quanti ne servono, per la torre?
Maerin: Il doppio.
Anuun: Siamo il doppio.
Anuun: Ma le mani non le alziamo. Veniamo, e stiamo dove ci vedono.
Anuun: Mettiti le scarpe.
-> citta_soglia

=== dice_dopo
~ rivolta_tace = si
Maerin: Non ancora. Prima la torre. Dopo parliamo di tutto.
Mastra Angrith: E questa?
Maerin guarda la gabbia. Chi c'è dentro si è messo vicino alle sbarre. Aspetta, come davanti a una porta.
Maerin: Portatela lontano. E lasciatela lì.
Mastra Angrith: Ma è una di loro!
Maerin (ira): Ho detto lontano! Oltre il secondo fosso.
Maerin (ira): Aprite lo sportello e tornate. Non voglio sapere altro.
Il cerchio si scioglie. Qualcuno ha dato un calcio alla gabbia, passando. Haldrek non ha visto chi. O dice così.
-> tace_ulmgar

=== tace_ulmgar
Più tardi Ulmgar entra nella tenda. Ha la borsa a tracolla, e la giacca abbottonata fino in cima.
Ulmgar: Nove anni ho aspettato il momento giusto per dirtelo. Ce n'era sempre uno migliore dopo.
Ulmgar: Dopo il raccolto. Dopo l'inverno. Quando eri meno stanca, quando eri più grande.
Ulmgar: Avevo un calendario intero di momenti migliori.
Maerin: È diverso. Se lo dico adesso, perdiamo.
Maerin: Tu l'hai fatto per paura. Io lo faccio per duemila persone che domani salgono quella scala.
Ulmgar (grave): Sì. Anche io avevo una ragione. Era ottima.
-> (ommu_con_noi) tace_ommu
Ulmgar: Ho aperto la gabbia. L'accompagno a casa. Non so dov'è, ma lei sì.
Ulmgar: Non te lo dico per farti cambiare idea. Te lo dico perché stavolta voglio che tu sappia dove sono andato, e perché.
~ ulmgar_con_noi = 0
~ ulmgar_lasciato = si
-> tace_mattina

=== tace_ommu
Dietro di lui c'è Ommu. Si è rimesso il mantello. Una manica pende vuota.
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
Bodrik: Mio figlio grande era in seconda fila. Non ha fatto un passo indietro. Glielo racconterò ai nipoti!
Maerin: Che cosa volevano?
Bodrik: Chi?
Maerin (grave): Loro. Sono usciti dal bosco piano. Quelli davanti non avevano le spine. Che cosa volevano?
Bodrik ci pensa davvero. È un uomo onesto.
Bodrik: Non lo so. Non gliel'ha chiesto nessuno.
Haldrek pulisce la lancia con l'erba. Ci mette più del solito. Alla fine butta via l'erba, e si guarda le mani.
-> citta_soglia

=== citta_soglia
sfondo: bosco
Ultima sera. Dalla torre arriva un messo, senza cavallo. L'hanno mandato a piedi: i cavalli servono a chi scappa.
Messo: Il Reggente vi offre metà del consiglio.
Maerin: Il consiglio sono dodici vecchi, quindi me ne offre sei.
Maerin: E chi li sceglie?
Messo: Li sceglie lei, campanara.
Messo: Il Reggente dice che per sé non chiede niente. Vuole soltanto finire un libro. Gli mancano quattro pagine.
Sirrel: Quando una volpe ti lascia mezza tana, è perché l'altra metà sta venendo giù.
Jorrin: Io domattina busso con te.
Jorrin: Con le copie ho bussato a tutte le porte della valle, ormai ho le nocche dure!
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
Haldrek (grave): Non ho detto che non ti seguono.
Haldrek (grave): Stammi dietro lo scudo fino al portone. Dopo non garantisco per nessuno, nemmeno per i nostri.
-> porta_torre

=== torre_vero
Dietro Maerin ci sono novecento persone. In mezzo a loro, a mezz'aria, delle luci. Tra una persona e l'altra c'è sempre un po' di spazio: nessuno si è ancora abituato.
Un ragazzo tiene in mano una lancia. Una luce ci si è seduta in punta. Lui la tiene dritta, per non farla cadere, e gli tremano le braccia.
Maerin alza la mano. Si fa silenzio.
Maerin: Quelli lì dentro hanno paura. Ricordatevi com'è.
Maerin: Una settimana fa eravate voi, dietro una porta, a sentire dei passi.
Maerin: Chi posa la lancia si siede e mangia con noi. E basta.
-> porta_torre

=== porta_torre
sfondo: torre
Il portone cede. Dietro c'è un cortile, dietro il cortile c'è una scala. Su ogni gradino ci sono due guardie, e nessuna ha voglia di essere la prima.
-> (rivolta_vero) porta_vero
La folla entra tutta insieme. Un arazzo passa sopra le teste, di mano in mano. Qualcuno ha trovato la dispensa. Qualcuno ha trovato una guardia.
Maerin (ira): Fermi! Quello si è arreso! Fermi! Ha posato la lancia! L'ho visto! Fermi, ho detto!
Haldrek ci arriva per primo, e ci mette lo scudo sopra. Ne prende sei, di calci, prima che si accorgano di chi è lo scudo.
-> cortile_rivolta

=== porta_vero
Thessik (ira): In fila per quattro! Chi si arrende si siede a destra. Chi non si arrende, a sinistra. Chi non lo sa, in mezzo!
In mezzo si forma subito una folla.
Una luce si ferma davanti a una guardia. La guardia trema. Bussa sul proprio elmo, tre volte, perché ha visto gli altri fare così. La luce si illumina.
-> cortile_rivolta

=== cortile_rivolta
sfondo: sala
L'ultima porta è aperta. In fondo alla sala c'è la nona, e il vecchio magrissimo sta attaccato alla corda con tutte e due le mani.
Non riesce a tirarla. È troppo leggero. Si dondola appena, con i piedi che non toccano terra.
Primo Campanaro: Aiutatemi! Un colpo solo! Un colpo, e tutto torna com'era!
Primo Campanaro: I campi, le sere tranquille, i bambini che dormono! L'ho fatta io, questa valle! Con una pentola!
Primo Campanaro: Qualcuno mi dia una mano, non ho più peso!
-> (rivolta_vero) sala_vero_prima
Mastra Angrith: Che cosa succede, se la suona?
Maerin: Finisce la Bruma. Tutta, per sempre.
Lo ha detto senza pensarci. Quando si gira, nella porta ci sono cento facce, e la guardano tutte allo stesso modo.
-> sala_rivolta

=== sala_vero_prima
Hanneth: Che cosa succede, se la suona?
Maerin: Muoiono le luci. Tutte. Anche quelle che sono salite con noi.
Nella porta ci sono cento facce, e in mezzo delle luci. Nessuno fa un passo.
Poi Hanneth si mette davanti alla luce che ha vicino. Con il corpo, senza pensarci, come con i suoi quattro.
-> sala_rivolta

=== sala_rivolta
sfondo: sala
Il Reggente è seduto per terra, contro il tavolo. Il libro è rimasto aperto, a quattro pagine dalla fine.
Haldrek si china a guardare dentro la nona. In mezzo c'è un gancio, e al gancio non è appeso niente.
Haldrek: Non c'è il batacchio. Tirava una corda attaccata a niente.
Caldrecht: Gliel'ho detto due volte, stamattina. Ha tirato lo stesso.
Caldrecht: Quello buono lo prese tua madre. Dove l'abbia messo non l'abbiamo mai saputo.
-> (rivolta_vero) fine_vero
-> fine_tace

=== fine_vero
Caldrecht: Gliel'hai detto. A tutti.
Maerin: Sì.
Caldrecht: E quanti sono rimasti?
Maerin: Novecento. Meno della metà.
Caldrecht: Io pensavo: nessuno.
Caldrecht: Ho governato trent'anni, su quel «nessuno».
Caldrecht: Ogni volta che stavo per parlare facevo il conto: se lo dico, quanti restano?
Caldrecht: E mi rispondevo da solo, senza mai chiederlo a uno di loro.
Caldrecht: Novecento. Con novecento persone si poteva cominciare trent'anni fa.
Caldrecht: Tua madre me l'aveva detto, in questa stanza. Io le ho risposto che non conosceva la gente.
Maerin: La conosceva. Andava a prendere il lievito dalla Nonna alle quattro di mattina, e parlava con tutti quelli che erano già svegli.
Il vecchio si è staccato dalla corda. È seduto per terra, e guarda il suo bicchiere, dove non c'è più niente. Una luce gli si avvicina.
-> vero_vecchio

=== vero_vecchio
Primo Campanaro: Voi mi avevate dato il latte. Il primo inverno. Eravamo sessanta, e non avevamo niente. Lo lasciavate sulla soglia, in una foglia grande.
Primo Campanaro: Io pensavo che fosse una trappola. L'ho pensato per tre giorni, e poi l'ho bevuto.
La luce si ferma accanto a lui. Il vecchio allunga un dito, e lo tira indietro.
Primo Campanaro: Mia figlia era tornata. Ve l'ho mai detto? La tenevate per mano.
Primo Campanaro: Io avevo già battuto la pentola. Tutta la notte. Lei è arrivata all'alba e mi ha chiesto perché facevo tanto rumore.
Resta lì. Diventa sempre più leggero, e a un certo punto, sul pavimento, c'è un mantello con le scarpe sotto. Le scarpe sono allineate.
-> vero_consiglio

=== vero_consiglio
Haldrek: E adesso? Chi si siede lì?
Tutti guardano la sedia del Reggente. È comoda, si vede da come è consumata.
Maerin: Nessuno. Portatela giù, che fa freddo e siamo in tanti.
Maerin: Quella sedia ha fatto dire «dopo» a un uomo per trent'anni.
Maerin: Non ci metto sopra nessuno a cui voglio bene.
La bruciano nel cortile. Scalda benissimo. Intorno si siedono tutti quelli che ci stanno, e discutono fino a mattina.
-> vero_voto

=== vero_voto
sfondo: villaggio
Ci mettono undici giorni. Votano con i sassi: bianco, si restituiscono i prati alti, il bosco di Ellwen, le gallerie. Nero, no.
Prima di votare, uno per uno, si alzano e dicono perché. Qualcuno piange, qualcuno bestemmia. Hobrik si addormenta con il sasso in mano.
Nonna Yrsel conta ad alta voce. Quattrocentoundici neri. Quattrocentosettantotto bianchi.
Nonna Yrsel: È passato. Per sessantasette sassi.
Nonna Yrsel: Li ho contati tre volte, così nessuno viene a dirmi che ho gli occhi vecchi.
Nonna Yrsel: Adesso mangiate, che è freddo da un'ora.
Non applaude nessuno. Uno dei neri tira il suo sasso contro il muro, e se ne va. Dietro di lui se ne vanno in tanti.
-> vero_salita

=== vero_salita
sfondo: monte
La prima mattina di neve portano le luci su, ai prati. Le portano nelle tasche, nei cappelli, in un secchio con un coperchio.
Davanti a tutte c'è quella che stava dentro la nona. Le hanno aperto un buco nel bronzo, in alto. Da allora bussa a tutto, anche agli alberi.
Anuun apre i nidi, uno alla volta. Bussa, aspetta, entra. Da dentro si sente ridere.
Uno dei nidi sta in cima a un palo storto, di ferro, lungo un braccio. Accanto c'è un cerchio di sassi bianchi, coperto di neve.
Haldrek: Maerin. Quello è il batacchio.
Anuun: È un bel palo. L'ha portato Elowis, l'ultima volta che è salita.
Anuun: Lei è lì, nel cerchio. Siamo scesi noi a prenderla.
Maerin (dolore): Allora lasciatelo dov'è. Le fa ombra d'estate.
Anuun: Vi fermate a cena?
Maerin guarda Haldrek. Guarda Thessik, Hanneth e i suoi quattro. Guarda quelli che sono saliti, che non sono molti.
Maerin (sorriso): Sì, volentieri. Abbiamo portato solo del pane, però, ed è di ieri.
Anuun: Il pane di ieri va benissimo. Entrate, che fa freddo.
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
Mastra Angrith: Gli altri campanari la prendevano in giro. Dicevano che aveva le braccia deboli.
Mastra Angrith: Non le aveva deboli. Portava un'incudine da sola.
Maerin: Si sentiva lo stesso, Angrith. Io tiravo con le gambe. Me l'hanno insegnato così, e ne andavo fiera.
Mastra Angrith: Lo so.
Se ne va. Sul muro della bottega, da una settimana, c'è una luce piccola. Angrith non l'ha mandata via. Dice a tutti che non l'ha vista.
FINE: La terra resa

=== fine_tace
Caldrecht: Non gliel'hai detto. L'ho capito da come cantano.
Maerin: Glielo dico dopo. Quando avranno mangiato, e dormito almeno una notte.
Maerin: Stasera sono troppo contenti.
Caldrecht: Certo.
Caldrecht: Io dissi «dopo» il giorno che mi diedero il mantello. Avevo ventinove anni e un discorso pronto.
Caldrecht: Ce l'ho ancora, in un cassetto. È un bel discorso.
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
La festa dura nove giorni. Hanno abolito la tassa sulla nebbia e riaperto le dispense. Hanno buttato giù la statua del Reggente, e con il bronzo faranno qualcosa di bello.
Haldrek: Come la chiami, una così?
Maerin: Una vittoria.
Haldrek: Sì. È quello che c'è scritto sullo striscione.
Haldrek: Io ho ballato, ieri. Due giri.
Haldrek (dolore): Poi ho visto la polvere chiara che Bodrik tiene in un vasetto sulla mensola, e mi è caduta la gamba. Stavolta davvero.
-> tace_parla

=== tace_parla
La nona sera Maerin va dalla nuova Reggente. C'è ancora l'odore della festa. Sul tavolo ci sono delle carte, e una penna.
Nella stanza accanto la nona ha di nuovo addosso il telo. Da dentro bussano, tre colpi. Nessuna delle due dice di averlo sentito.
Maerin: Angrith, c'è una cosa che devo dirti. Sulla Bruma.
Le dice tutto. Ci mette poco. L'aveva preparata tanto tempo prima.
Mastra Angrith non grida. È questo che fa paura. Si alza, e chiude la porta.
Mastra Angrith: Chi altro lo sa?
Maerin: Haldrek. Sirrel. Quelli che sono andati via.
Mastra Angrith: Maerin. Hanno appena finito di piangere. Hanno i campi, hanno vinto.
Mastra Angrith: Se glieli tolgo adesso, mi bruciano la casa.
Mastra Angrith: E avrebbero ragione, perché quei campi glieli ho promessi io.
Mastra Angrith: Lo diremo. Al momento giusto.
Maerin: Quando?
Mastra Angrith: Dopo il raccolto. Dopo l'inverno. Quando saranno meno stanchi.
-> tace_foglio

=== tace_foglio
Maerin guarda le carte sul tavolo. La prima è un ordine. Riguarda un vecchio medico, che gira per i paesi con una luce in una gabbia aperta, e racconta delle storie.
Dice che va fermato. Con ogni mezzo.
In fondo c'è posto per una firma. La penna è già bagnata.
Mastra Angrith: Era solo un'idea. L'ha scritta il consigliere anziano.
Mastra Angrith: È molto pratico, quel vecchio.
Mastra Angrith: Sa dove sono le carte, sa chi deve che cosa. Io di governo so quanto di merletti.
Mastra Angrith: Mi serve uno così, finché imparo.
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
Jorrin: Dai, Maerin! Come una volta!
Jorrin: Però adesso è diverso! Ho ingrassato il ceppo e cambiato la corda. È di canapa nuova, senti com'è morbida!
Jorrin: Avrei suonato io, ma hanno detto tutti: no, lei. Giuro che non ci sono rimasto male.
Maerin: La corda è nuova, il ceppo è ingrassato. Ma il bronzo è quello di prima.
Maerin: Che cosa c'è di diverso, Jorrin?
Jorrin ci pensa. Guarda le bandierine, la piazza, lo striscione.
Jorrin: Adesso è nostra.
-> tace_sette

=== tace_sette
Maerin gira la corda attorno al polso. Dal bosco viene un po' di nebbia, bassa. Dentro ci sono delle luci piccole. Vengono avanti piano, a bussare.
Haldrek è in fondo alla piazza, vicino al lampione. Non applaude. La guarda, e basta. Poi guarda per terra.
Sono le sette.
Tira con le gambe.
Tremiladuecentottantotto.
FINE: Un altro nome

=== strada_nona
~ strada = nona
Haldrek (stupore): Maerin. Dimmi che è un trucco. Dimmi che lo dici per farlo girare di schiena.
Haldrek (stupore): Io sono pronto. Guardami la mano, è già sulla cinghia.
Maerin: È una volta sola, Haldrek. Una.
Maerin: Io l'ho fatto tremiladuecentottantasette volte. Le ho appena contate, pagina per pagina.
Maerin: E domani sera toccherebbe a Jorrin. E dopo di lui a un'altra bambina di dodici anni, con una corda più alta di lei.
Haldrek: E pensi che una in più le cancelli?
Maerin (grave): Penso che dopo di me non lo farà più nessuno.
Caldrecht le mette in mano una chiave. È calda, come se l'avesse tenuta in tasca per anni.
Caldrecht: Benvenuta. Ci manca soltanto il batacchio.
In fondo al tavolo il vecchio magrissimo apre gli occhi. La luce nel suo bicchiere si spegne. Lui, per la prima volta, sorride.
Caldrecht: Tua madre non ci ha mai detto dov'era. Una notte intera, e nemmeno una parola storta.
Caldrecht: Io ero in questa stanza. Te lo dico perché da stasera non voglio che tu scopra niente da un altro.
Caldrecht: Ma tu sai dove andava, di notte. Vero?
Da dentro la nona bussano tre volte. Maerin mette una mano sul bronzo, e il rumore smette.
-> seggio

=== seggio
sfondo: sala
# Capitolo 5: Il posto a tavola
Notte. Caldrecht fa portare una sedia, e la mette alla sua destra. È bella, di faggio chiaro, e non ci si è mai seduto nessuno.
Caldrecht: L'avevamo fatta fare per tua madre. Non ha voluto nemmeno provarla.
Caldrecht: Il falegname le aveva preso le misure di nascosto, in piazza, guardandola comprare il sale. Era molto fiero di quella sedia.
Caldrecht: È rimasta nove anni sotto un lenzuolo. Ogni tanto la facevo spolverare. Non saprei dirti perché.
Maerin (ira): L'avete uccisa.
Caldrecht: Sì.
Caldrecht: Poteva finire lei il lavoro, nove anni fa, e non ha voluto.
Caldrecht: Tu avevi dodici anni, e una cena nel piatto. Ci penso più spesso di quanto credi.
Maerin non si siede. Appoggia una mano sullo schienale.
* «Una volta sola. Poi basta per sempre. Lo giuri.» -> seggio_giuro
* «Prima voglio leggere tutto. Anche quello che non mi piacerà.» -> seggio_registri

=== seggio_giuro
~ giuramento = si
~ pieta + 1
Caldrecht: Lo giuro sulla valle.
Maerin (grave): Lo giuri su qualcosa di suo. La valle è di tutti, su quella giura chiunque.
Maerin (grave): Io voglio una cosa che le mancherà, se mente.
Caldrecht ci pensa davvero. È la prima volta che lo vedono cercare una parola.
Caldrecht: Sul mio sonno, allora. È l'unica cosa che ho speso per tutto questo.
Caldrecht: Dormo tre ore, da trent'anni. Le altre le passo in cucina. Per questo so fare lo stufato.
Maerin: Va bene. Una volta sola.
-> seggio_siede

=== seggio_registri
~ registri_letti = si
Le portano undici registri. Maerin li legge in piedi, vicino alla lampada. Nella colonna di sinistra ci sono le luci spese.
In quella di destra ci sono i bambini. «Febbri d'inverno: novantuno morti.» L'anno dopo, con le medicine: quattro. L'anno dopo: tre.
Maerin (ira): Ulmgar, non guardare la borsa. Guarda qui.
Maerin (ira): Novantuno, e poi quattro. È vero, o l'hanno scritto per me?
Ulmgar: È vero. Quella colonna l'ho contata io.
Ulmgar: I novantuno li ho anche visti. Casa per casa, con la neve fino alle finestre. Avevo ventidue anni e una borsa nuova.
Ulmgar (dolore): Arrivavo, e la madre mi diceva: grazie di essere venuto. E io non avevo niente da darle.
Ulmgar (dolore): L'anno dopo avevo le boccette, e non ho chiesto come le facessero.
Maerin: Non l'hai chiesto?
Ulmgar: No. Avevo paura che me lo dicessero.
Verso il fondo Maerin trova il suo nome. «Ottava campana. Rendimento eccellente.» Una riga al mese, per nove anni. Chiude il registro.
-> seggio_siede

=== seggio_siede
Maerin si siede. La sedia è comoda. È proprio della sua misura.
Haldrek: E io, dove mi metto?
Caldrecht: La tua lancia è ancora alla rastrelliera. Nessuno l'ha voluta: dicono che pende a sinistra.
Haldrek (grave): Lasciatela lì. Non torno in servizio.
Haldrek (grave): Resto in piedi, dietro di lei.
Caldrecht: È quello che fa chi è in servizio.
-> (drusk_con_noi) seggio_drusk
-> seggio_ulmgar

=== seggio_drusk
Drusk: Io una cosa la dico.
Drusk: Per quattro sere ho chiesto dove vado con la mia gente. Trentun persone e una capra. Non mi ha risposto nessuno.
Drusk: Lei mi ha risposto: da nessuna parte, a casa. A me basta.
Drusk: Non dico che sia giusto. Ho visto quei nidi nella roccia, non sono cieco.
Drusk: Dico che ho una sorella piccola, e che mi basta.
Si toglie il cappello. Non lo aveva tolto nemmeno a Caldrecht.
-> seggio_ulmgar

=== seggio_ulmgar
Ulmgar: Maerin. Tua madre, su quella sedia…
Maerin (ira): Mia madre lo sapeva, e non me l'ha detto. Tu lo sapevi, e non me l'hai detto.
Maerin: Nove anni di tisane, Ulmgar. Io salivo, e tu mi guardavi salire e mi tenevi la tazza.
Maerin: Lui me l'ha detto in una sera. Mi ha guardata in faccia mentre lo diceva.
Ulmgar guarda la borsa. Poi guarda la sedia. Non dice più niente.
-> (ommu_con_noi) finestra_ommu
-> (skarth_con_noi) finestra_skarth
-> notte_vetri

=== finestra_ommu
Ommu è seduto sul davanzale, con le gambe che non arrivano a terra. Le luci, sotto il mantello, sono tutte ferme.
Ommu: Una volta sola.
Maerin: Una sola. Poi nessuno vi farà più del male.
Maerin: Niente più campane la sera. Niente vetro, niente casse.
Maerin: Ommu, ascoltami. È meglio che andare avanti così, tutte le sere, per altri trecento anni.
Ommu: In una volta sola, quanti siamo?
Maerin apre la bocca. Caldrecht, piano, le versa da bere.
Ommu: Ah.
Si slaccia il mantello di Jorrin. Lo piega male, in quattro, e lo lascia sul davanzale.
Ommu: Questo è vostro. Ha le toppe, fate attenzione.
Ommu: Fa freddo, dove andate.
Dalla finestra escono le luci, una alla volta. L'ultima si ferma un momento, come chi ha dimenticato qualcosa. Poi va.
~ ommu_con_noi = 0
~ ommu_andato = si
-> notte_vetri

=== finestra_skarth
Skarth è già sul davanzale. Ha tutte le spine dritte, e non attacca.
Skarth (grave): Tu almeno lo dici. Gli altri dicevano: è per la nebbia.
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
Ghesk (ira): Rovi! Sono entrati dallo scarico! Vogliono le casse dei lampioni!
Ghesk (ira): Ho sei reclute là sotto, e nessuna ha mai visto una spina da vicino!
Caldrecht: In cortile ci sono otto campane. Basta alzarne una.
Caldrecht: Ma non la ordino io, Maerin. Non più. Hai la chiave in tasca da un'ora.
Sulle scale qualcuno grida. È una voce giovane.
Maerin: Una volta sola era per la nona. Questa è un'altra cosa.
Haldrek: Maerin.
Maerin (grave): Suonatela.
-> vetrata

=== vetrata
sfondo: sala
Sul pavimento ci sono vetri, spine e due soldati. Il più vecchio avrà vent'anni. Ardreth gli chiude gli occhi, e gli allaccia la giacca.
Ardreth: Se non avessi suonato, sarebbero stati dodici.
Ardreth (dolore): Questo si chiamava Teddrin.
Ardreth (dolore): Scriveva a casa ogni settimana, e veniva a chiedermi come si scrive «affettuosamente».
Ardreth: Domani scrivo io a sua madre. Le dico che la campanara ha fatto in fretta.
Ardreth: È vero, e le farà bene saperlo.
Maerin (dolore): Dille anche che mi dispiace di non aver fatto prima.
In mezzo ai vetri c'è una luce sola, piccola, che trema. È quello che resta di Vhorr.
Vhorr: Eravamo venuti a riprendere i nostri.
Vhorr: Lo dicevamo ogni notte: ancora una cassa, e domani basta.
Dal fondo della sala arriva il vecchio magrissimo. Si china, con molta fatica. Prende la luce con due dita, e la mette nel suo bicchiere.
Consigliere anziano: Non si butta via niente.
Se ne va com'è venuto. Maerin guarda Caldrecht. Caldrecht guarda il pavimento.
Caldrecht: Ha la sua età.
-> colazione

=== colazione
Mattina. Caldrecht ha cucinato le uova. Sulla sedia di Maerin c'è un mantello nuovo, pesante, con una campana d'argento ricamata sul bordo.
Caldrecht: Hai dormito? No, vero? La prima notte non dorme nessuno. Mangia lo stesso.
Caldrecht: Il mio predecessore mi fece sedere dove sei tu e mi diede un elenco di cose da non chiedere mai. Io ti do il contrario.
Caldrecht: La prima regola di questo tavolo è che ogni mattina si chiede una cosa. Una vera. Avanti.
Maerin: E lei la fa?
Caldrecht: La fai tu. Io ti passo la penna.
* «Medicine per tutti. Gratis, da oggi.» -> dono_medicine
* «Alla miniera nessuno lavora più scalzo. E chi vuole va a casa.» -> dono_miniera

=== dono_medicine
~ medicine_gratis = si
~ pieta + 1
Caldrecht scrive tre righe, e gira il foglio verso di lei. È tutto lì. Non c'è nessun trucco.
Maerin (stupore): Così? Basta una firma?
Maerin (stupore): A Brannoth c'è gente che ha venduto la capra per una boccetta. E bastava questo?
Caldrecht: Da trent'anni aspetto che qualcuno me lo chieda. Chi siede qui di solito chiede strade.
Caldrecht: Orlisk dovrà cuocerne il doppio. Gli serviranno quattrocento luci in più.
Caldrecht: Te lo dico prima che tu firmi, non dopo.
La penna si ferma un momento. Poi Maerin pensa a un inverno di quando aveva sei anni, e firma.
A mezzogiorno il primo carro è già in strada. Una donna gli corre dietro per ringraziare, e non sa chi.
-> colazione_mappa

=== dono_miniera
~ miniera_libera = si
~ pieta + 1
Caldrecht scrive tre righe, e gira il foglio verso di lei. È tutto lì. Non c'è nessun trucco.
Maerin: Così? Basta una firma?
Maerin: Durrag ha fatto trenta passi scalzo sulla ghiaia, per scappare. Mi ha fatto vedere i piedi. E bastava questo?
Caldrecht: Per loro sì. Il bronzo che manca lo compreremo oltre il confine.
Caldrecht: Lo pagheremo in lampioni: trenta al mese. Te lo dico prima che tu firmi, non dopo.
La penna si ferma un momento. Poi Maerin pensa a due uomini scalzi sulla ghiaia, e firma.
A mezzogiorno, dalla miniera, scendono in quaranta. Hanno tutti le scarpe. Uno balla.
-> colazione_mappa

=== colazione_mappa
Caldrecht sparecchia lui. Poi apre sul tavolo una mappa vecchia, piena di nomi grattati via.
Caldrecht: Adesso tocca a me chiedere. Dov'è il batacchio?
Maerin: Sotto casa mia c'è una mappa come questa. Dipinta sul muro, in fondo alla fogna.
Maerin: Mia madre ci aveva riscritto un nome solo, con il gesso. Suilen.
Maerin: Io da piccola scendevo là sotto a giocare, e lei si arrabbiava. Credevo che fosse per l'acqua.
Caldrecht mette il dito su un punto in alto, oltre il paese dei minatori. È lì da anni, quel nome: un graffio in mezzo ad altri graffi.
Ghesk: Nove anni di buche. Una cappella, un pollaio, una fogna.
Ghesk: E bastava chiedere a una ragazza.
Haldrek (ira): Bastava non ammazzare la madre.
Nessuno risponde. Caldrecht piega la mappa, e la mette nella tasca del mantello nuovo.
-> strada_lampade

=== strada_lampade
sfondo: monte
Due giorni di strada, in salita. Per la prima volta viaggiano in carrozza. Ai ponti le guardie fanno il saluto, e nei villaggi c'è sempre pronta la minestra.
-> (medicine_gratis) strada_grazie
-> strada_sera

=== strada_grazie
In un cortile una bambina porta a Maerin un disegno. C'è una signora con una campana, e tutti ridono, anche il cane.
La bambina ci pensa. Poi si scioglie il nastro dai capelli, e glielo lega al polso con due nodi.
~ pegno_nastro
Maerin tiene il disegno in mano per tutta la strada.
-> strada_sera

=== strada_sera
Verso sera, al paese dei minatori, tutte le finestre sono inchiodate. I campanelli alle porte tremano, uno dopo l'altro.
Thessik: Se siete della torre, siete in ritardo di dodici anni!
Thessik: Dodici anni di lettere. Ne ho una cassa. Rispondevano sempre: la pratica è in esame.
Maerin: Quanti ne arrivano?
Thessik (ira): Tanti. E tutte le notti, da quando tacciono le campane. Stanotte sono di più.
Thessik (ira): Hai anche una lancia, o solo quel bel mantello?
Dalla conca sale la nebbia. Qui non è lenta. Qui corre.
-> lampade

=== lampade
sfondo: monte
All'alba la conca è vuota. Dalle porte, uno alla volta, escono i minatori. Si contano. Poi si contano di nuovo, perché non ci credono.
Thessik: Ci siamo tutti. Non succedeva da marzo.
Thessik: A marzo abbiamo perso i due fratelli Orr, e la vecchia della fontana.
Thessik: Da allora la mattina conto a voce bassa, e mi fermo sempre prima della fine.
Una bambina esce di casa con un cucchiaio in mano. Va dritta da Maerin, e le abbraccia un ginocchio.
Thessik (sorriso): È mia figlia. Non parla con nessuno, e non parla nemmeno adesso, a dire il vero.
Thessik (sorriso): Ma di solito non fa neanche questo.
Maerin non sa dove mettere le mani. Alla fine gliene posa una sulla testa.
Thessik: Domani voi ripartite, e noi restiamo qui. Che cosa ci lasciate?
* «Dieci lampioni. Arrivano domani.» -> lampade_vetro
* «Una campana. La suonerete voi.» -> lampade_bronzo

=== lampade_vetro
~ lampade_date = si
Thessik: E quanto durano?
Maerin: Una stagione. Poi si cambiano.
Thessik: Che cosa si cambia?
Maerin: La luce.
Lo dice con il tono di uno che ha già risposto a questa domanda molte volte. Sirrel si volta a guardarla.
-> lampade_guida

=== lampade_bronzo
~ campana_data = si
Thessik: Qui lavoriamo tutti sotto terra fino a buio. Chi la suona?
La bambina alza il cucchiaio.
Thessik: Lei? Ha otto anni.
Maerin: È facile. Si tira con le gambe, non con le braccia.
Maerin: Io ho cominciato a dodici, e nessuno me l'ha spiegato.
Maerin: Ho avuto male alle spalle per un anno, e credevo che fosse normale.
Glielo fa vedere, con una corda per i panni. La bambina impara subito. Uno, tira. Due, lascia. Tre, aspetta che torni.
Haldrek guarda la corda. Poi esce, a controllare i cavalli.
-> lampade_guida

=== lampade_guida
~ thessik_con_noi = si
Thessik: Ai prati alti vi porto io. Il sentiero è mezzo franato, e quel mantello è troppo lungo per saltare.
Maerin: Non ti ho chiesto niente in cambio.
Thessik: Lo so. È la prima volta.
Thessik: Dalla torre arrivano i fogli con quello che dobbiamo dare. Uno così non era mai arrivato.
Per la prima volta in dodici anni, qualcuno schioda una finestra.
-> citta_lampade

=== citta_lampade
sfondo: monte
Sera del quarto giorno. In cima al sentiero, tra due pietre, c'è una campana vecchia. Il vento la muove, e lei non suona.
Ghesk: Le manca il batacchio. Ce ne abbiamo messi sei, e sono spariti tutti e sei.
Ghesk: Mettevo una guardia, e spariva lo stesso.
Ghesk: Una volta sono rimasta io. Mi sono svegliata all'alba con addosso una coperta che non era mia.
Ulmgar (dolore): Li toglieva Elowis. Uno al mese.
Ulmgar (dolore): Tornava con le unghie rotte e la ruggine fin sopra i polsi. Mi diceva che aveva zappato l'orto. A novembre.
Ulmgar: Io le mettevo l'unguento e le dicevo: fai attenzione, con quell'orto. È tutto quello che ho avuto il coraggio di dirle.
Maerin prende dal carro il settimo. È nuovo, unto, avvolto in un panno.
Maerin: E perché li toglieva?
Ulmgar: Perché ai prati potessero dormire.
La nebbia, davanti a loro, è piena di spine. Maerin soppesa il ferro.
Maerin: Al paese dormono da ieri. Prima no.
Maerin (ira): C'è una bambina con un cucchiaio che non parla.
Maerin (ira): Ha otto anni, e li ha passati tutti dietro una finestra inchiodata.
Maerin (ira): Mia madre a lei non ci pensava.
-> gancio

=== gancio
sfondo: bruma
Maerin infila il batacchio nell'anello, e gira la vite. Sul bronzo ci sono tre tacche, piccole, una accanto all'altra. Le copre con la mano.
Maerin: Ghesk, lascia qui qualcuno, e digli di suonare ogni quarto d'ora finché non torniamo.
Maerin: Uno con le braccia buone. E dagli da mangiare prima, che a stomaco vuoto si perde il tempo.
Ghesk: E se qualcuno toglie il batacchio un'altra volta?
Maerin: Chi li toglieva non può più.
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
Ulmgar (stupore): È Elowis. È la sua voce.
Ulmgar (stupore): Anche il fiato. Prendeva fiato così, prima di sgridare qualcuno.
Ulmgar (stupore): Maerin, io non... Non credevo di sentirla ancora.
Anuun: Ce l'ha prestata, e non è più venuta a riprenderla.
Anuun: Tu sei la figlia. Sei più alta di come ti raccontava. Diceva: mi arriva qui.
Anuun: Hai mangiato?
Le luci hanno portato un vaso di miele, con il bordo scheggiato. Lo posano nell'erba, davanti a Maerin.
-> (ommu_andato) prati_ommu
-> prati_miele

=== prati_ommu
Dietro Anuun c'è una luce che si muove male, senza mantello, come chi ha perso le tasche. Quando vede Maerin, si mette dietro un'altra.
-> prati_miele

=== prati_miele
Maerin: Non sono venuta per mangiare. Mia madre vi ha lasciato un ferro, lungo un braccio.
Anuun: Tiene il nido fuori dal vento. È un bel palo.
Anuun: L'ha piantato lei. Ci ha messo una sera intera, e diceva parole che non ci ha voluto insegnare.
Maerin: Mi serve.
Anuun: Lo sappiamo. Si sente anche da qui, quella che bussa.
Anuun: Prima mangia.
* Siediti, e assaggia il miele. -> miele_si
* «No. Mi dia il ferro.» -> miele_no

=== miele_si
~ miele_mangiato = si
Maerin si siede. Il miele sa di timo, e di un cortile di quando era piccola. Ne mangia fino a metà del vaso.
Anuun: Brava. Chi l'ha raccolto aveva le tue mani.
Anuun: Adesso puoi andare a casa.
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
Sirrel: Io qui non tiro. Ho tirato ai lupi e ai soldati.
Sirrel: Ho tirato a un boscaiolo, e poi ho saputo che aveva tre figli. Qui no.
Sirrel (dolore): Guarda dove sono. Tutte in un angolo, come le pecore quando c'è il temporale.
Maerin: Non ti ho chiesto di tirare.
Sirrel (grave): Fra poco me lo chiederai.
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
Haldrek (dolore): Come la prima sera, sulla fontana, per il mantello di Jorrin. «Scusa.» La stessa voce.
Haldrek (dolore): Io avevo già il braccio in avanti.
Maerin: Haldrek, alzati.
Haldrek: Un momento. Dammi un momento.
-> cerchio_polvere

=== cerchio_polvere
Tra l'erba c'è polvere grigia. Non hanno alzato una mano, e nemmeno la voce. Si sono messe in mezzo, e basta.
Haldrek: Bastava aspettare. Si stavano spostando.
Haldrek: Le ultime file erano già un passo più in là, e io l'ho visto.
Haldrek: Ho fatto la guardia abbastanza da riconoscere uno che si fa da parte.
Haldrek (grave): L'ho visto, e non ti ho detto di fermarti. Ho aspettato che lo dicessi tu.
Haldrek (grave): Questa è mia, non tua.
Maerin: Non potevo saperlo.
Haldrek pulisce la punta della lancia, e ci mette molto più del necessario.
-> cerchio_tomba

=== cerchio_tomba
Maerin mette le mani sul palo. Poi vede quanto è lunga la gobba. È lunga come una persona.
Maerin: Chi c'è, qui?
Nessuno risponde. Ulmgar si è tolto il cappello.
Anuun: L'avevano lasciata nel fosso, dietro la torre. Siamo scesi a prenderla, in tanti, di notte, sotto le finestre.
Anuun: Pesava pochissimo.
Maerin non toglie le mani dal ferro. Le nocche sono diventate bianche.
Maerin (dolore): Mamma. Me lo devi prestare. Poi non serve più a nessuno.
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
Maerin (dolore): Torno con calma, di giorno, e porto dei fiori.
Maerin (dolore): Adesso no, Haldrek. Adesso se mi chino non mi rialzo.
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
Sirrel (ira): L'ho sentita da laggiù, ogni quarto d'ora. Ho contato i colpi, come fai tu.
Sirrel (ira): A ogni colpo l'erba accanto a me si faceva più buia.
Maerin: Una volta sola quella grande.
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
Haldrek: Lo sai che cosa mi ha fatto paura, lassù? E non parlo delle spine.
Maerin: Che cosa?
Haldrek: Che andava tutto bene. Tu dicevi una cosa, e succedeva.
Haldrek: Dici «suonatela», e suonano. Dici «il ferro», e io me lo carico in spalla senza pensarci.
Haldrek: Alla torre era uguale. Filava tutto liscio.
Haldrek: E la sera, in mensa, non era mai stato nessuno.
Maerin (sorriso): Funziona, Haldrek. Per una volta funziona.
Maerin: Per nove anni ho tirato una corda e non ho cambiato la vita a nessuno.
Maerin: In quattro giorni ho fatto dormire un paese intero.
Haldrek riprende il ferro. Si mette dietro di lei, come aveva detto.
-> casa_festa

=== casa_festa
sfondo: villaggio
Aldervane, due giorni dopo. Tramonto. In piazza ci sono tutti. Hanno appeso le lanterne di carta, quelle della festa del grano.
Dal carro scende l'ottava campana. Quattro uomini la rimettono al suo gancio. Mastra Angrith stringe l'ultima vite, e poi la accarezza.
Mastra Angrith: Sei giorni al tavolo del Reggente, e ce la riporta a casa. Sei giorni!
Mastra Angrith: E io che la sgridavo per gli stivali sporchi. Vieni qui, fatti vedere.
Mastra Angrith: Ho pensato male di te, quando sei partita. L'ho anche detto in giro. Adesso lo sai.
Nonna Yrsel: Ti ho lasciato la zuppa. E ti ho rifatto il letto, quello grande.
Nonna Yrsel: Sei dimagrita. Siediti, prima di salire.
Nonna Yrsel: Nessuno ha mai suonato bene a stomaco vuoto, lo diceva tua madre.
Nonna Yrsel: E questa è la tua tazza, quella sbeccata.
Nonna Yrsel: Volevano buttarla, adesso che sei importante. Ho morso qualcuno.
~ pegno_tazza
Pikkin: È vero che adesso sei tu che comandi?
Maerin: Un pochino.
Pikkin: Allora di' che domani non c'è scuola.
Maerin: Domani non c'è scuola.
La piazza grida. Pikkin la guarda come si guarda una che ha spostato una montagna.
-> casa_jorrin

=== casa_jorrin
Jorrin l'aspetta sotto il campanile. Ha pulito le scale, una per una, e le porge la corda.
Jorrin: Stasera tocca a te. Io l'ho solo tenuta calda.
Jorrin: Ho battuto la pentola tutte le sere, finché l'ultima porta non era chiusa, come avevi detto.
Jorrin: Le prime sere mi veniva da piangere, non so perché. Poi è passata.
Jorrin: Ho anche pensato una cosa. Che adesso mi insegni bene, e facciamo una sera per uno.
Jorrin: Così ogni tanto balli. Se ti va.
Maerin: Jorrin, senti. Le campane…
Jorrin: Che cosa?
Giù in piazza hanno smesso di gridare. Stanno zitti tutti, con la faccia in su. Alcuni si tengono per mano.
Maerin (dolore): Niente. Domani te lo dico.
Ulmgar, dall'ultimo gradino, chiude gli occhi.
-> casa_messo

=== casa_messo
Sotto l'arco c'è un messo della torre, con il cappello in mano. Aspetta che lei lo veda.
Messo: Con i complimenti del Reggente. Il batacchio è perfetto.
Messo: La nona, però, è leggera. Le manca del bronzo.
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
Maerin: «Mentre eri ai prati ho rimandato a casa le campane, una per paese.»
Maerin: «Con un nastro, e con la tua firma. Spero che non ti dispiaccia.»
Haldrek: Le ha ridate. Tutte.
Haldrek: Ci ha messo otto giorni a staccarle, ha fatto legare un ragazzo, e adesso le rimanda con il nastro?
Maerin gira il foglio.
Maerin: «Adesso ti prego di chiederle in prestito.»
Haldrek: Hmpf. Poteva tenersele.
Maerin: Se le avesse tenute, le avrebbe rubate lui. Così invece le prestano a me.
Maerin: È furbo. Non mi piace, ma è furbo.
Maerin: A lui hanno chiuso le porte in faccia per otto giorni. A me hanno appeso le lanterne.
Haldrek (ira): E a te sta bene andare a riprenderle con la stessa faccia con cui le hai riportate.
Maerin: No. Ma ci vado.
Maerin: Mangia la zuppa, Haldrek. È l'ultima cosa calda fino a Brannoth.
Jorrin è sulla porta. Ha già le mani sporche di grasso per il gancio.
Jorrin: Ieri hai detto: domani te lo dico. È domani.
Jorrin: Non ho dormito, giuro. Ho pensato a tutte le frasi che cominciano con «Jorrin, senti, le campane».
Jorrin: Non ne finiva bene nemmeno una.
* «La campana mi serve. Tutta intera, per sempre.» -> prestito_vero
* «La portiamo a lucidare. Torna fra una settimana.» -> prestito_bugia

=== prestito_vero
~ jorrin_vero = si
~ pieta + 1
Jorrin: Per sempre quanto?
Maerin: La fondono. Diventerà un pezzo di quella grande.
Maerin: Dopo, di sera, non dovrà più suonare nessuno. Né tu né io, né quelli che vengono dopo.
Jorrin: E io che cosa faccio, di sera? No, dico davvero. Io so fare questo.
Jorrin: Ho imparato per darti il cambio. Ho i calli nuovi, guarda.
Jorrin: Mia zia ha detto a tutto il vicolo che sono il secondo campanaro. Ha fatto anche i biscotti. Io adesso che cosa...
Maerin: Quello che vuoi.
Jorrin guarda il campanile. Si vede che sta cercando qualcosa che vuole, e che non gli viene in mente niente.
-> prestito_gancio

=== prestito_bugia
~ jorrin_falso = si
Jorrin: A lucidare! Allora prima le tolgo io le ragnatele. Non voglio che là pensino male di noi.
Jorrin: E il ceppo lo ingrasso di nuovo. E metto un cartello, che nessuno tocchi il gancio!
Jorrin: Una settimana! Credevo peggio, giuro. Che scemo.
Sale di corsa. Da sopra arriva la sua voce, che canta. È stonata, ed è contenta.
Haldrek: Era facile.
Maerin: Sì.
Haldrek: Una volta le bugie ti venivano peggio.
Haldrek (grave): Alla cappella, quando avevi la mano in tasca, ti si leggeva in faccia.
Haldrek (grave): Adesso non ti si legge più niente. Non so se devo dirti brava.
-> prestito_gancio

=== prestito_gancio
Mastra Angrith svita l'ultima vite. L'aveva stretta ieri sera. Non dice niente, e la posa in mano a Maerin.
Mastra Angrith: Sul registro che cosa scrivo? «Data»?
Maerin: «Prestata». Scriva così, Mastra. Per favore.
Mastra Angrith: Allora ci vuole la data di quando torna.
Mastra Angrith: Un prestito funziona così, l'ho imparato da Emmerel. Chi prende, e quando rende.
Mastra Angrith: Se no è un'altra parola.
La penna resta ferma sul foglio. Poi Angrith lo chiude così, con la riga a metà.
-> prestito_brannoth

=== prestito_brannoth
sfondo: bosco
La seconda è a Brannoth. Fra le case bruciate hanno tirato su quattro muri, e in mezzo ai muri la campana, prima ancora dei tetti.
Davanti ci sono i forconi, in fila. Dietro i forconi c'è una bambina, con una capra.
Nyssel: È arrivata tre giorni fa! Con il nastro!
Nyssel: Non potete regalare una cosa e poi rivolerla!
Nyssel: L'ho suonata io, la prima sera! Mi hanno alzata in quattro!
-> (drusk_con_noi) prestito_drusk
Dietro di lei c'è un uomo grande, con la barba da lavare e una scure. Non la alza.
Nyssel: Drusk, diglielo!
Drusk (dolore): Eh. Sono dieci notti che dormo sotto un carro, Nyssel, con la brina sulla coperta.
Drusk (dolore): Tu no, perché ti ho messa dai vicini.
Drusk: Se quella roba finisce la nebbia, io la porto a spalla, ecco.
~ drusk_con_noi = si
-> covoni_nona

=== prestito_drusk
Drusk: Nyssel. Vieni via di lì.
Nyssel: Stai con loro?
Drusk (grave): Sto con chi mi ha detto che resto a casa mia. Tu non lo puoi capire, e meglio così.
Drusk (grave): Dammi la capra.
Nyssel: No. È mia! E tu puzzi di carro!
Drusk la prende in braccio, lei e la capra. Prende un calcio da tutte e due.
-> covoni_nona

=== covoni_nona
sfondo: bosco
La campana scende dai muri piano, con le corde. Il nastro è rimasto impigliato, e nessuno si prende la briga di toglierlo.
-> (contadini_feriti) prestito_feriti
Tarrob: Potevate farci male, e non ce ne avete fatto.
Maerin (dolore): Mi dispiace per i forconi.
Tarrob: I forconi si raddrizzano.
Tarrob: È che la sera, adesso, sentivamo qualcosa invece di niente. Per tre sere.
Tarrob: Mia moglie usciva sulla porta ad ascoltare, con le mani nel grembiule.
Tarrob: Stasera che cosa le dico?
Maerin: Che è un prestito.
Tarrob: Glielo dirò. Non so se uscirà lo stesso.
-> prestito_conta

=== prestito_feriti
Un uomo è seduto per terra e si tiene un braccio. Ulmgar gli si inginocchia accanto. L'uomo si sposta.
Tarrob: Dal tuo medico no, grazie. Aspettiamo che sia passato il tuo carro.
Maerin (dolore): Mi dispiace per il braccio. Non doveva andare così.
Tarrob: Anche a quelli di prima dispiaceva. Avevano un carro più piccolo.
Tarrob: Quelli almeno venivano di notte. Si vergognavano.
Tarrob: Tu sei venuta a mezzogiorno, con il mantello.
-> prestito_conta

=== prestito_conta
Haldrek: Con questa sono due. Le altre sono sparse per tutta la valle.
Maerin: Le ho appena rimandate a casa, dice la lettera. Con il nastro.
Haldrek: Ti ricordi la prima sera? Eravamo partiti per riportarne a casa una.
Haldrek: Tu avevi le scarpe da ballo. Io ho detto: a guardare un gancio vuoto non ci resto.
Haldrek: E siamo andati. Era una cosa semplice.
Maerin (ira): È ancora semplice. È solo più grande.
Maerin (ira): Non guardarmi così. Lo so che cosa stai contando.
Maerin lega il telo sul carro, e fa un nodo in più del necessario.
-> citta_mulino

=== citta_mulino
sfondo: villaggio
Quinto giorno, al mulino di Dunmarrow. Sul carro ci sono sei campane, coricate nella paglia come mucche.
-> (campana_data) prestito_minatori
-> (thessik_con_noi) lampioni_minatori
-> mulino_strada

=== lampioni_minatori
Thessik arriva per ultima, con una lettera aperta in mano.
Thessik: Mi hanno scritto dal paese. I dieci lampioni fanno luce, e la notte dormono tutti.
Maerin: Bene.
Thessik: Mia figlia no. Sta sotto quello della fontana, con una coperta. Bussa sul palo, e poi aspetta.
Thessik: Chiede a tutti, a gesti, che cosa c'è lì dentro. Nessuno glielo sa dire. Tu lo sai?
Maerin non risponde. Controlla un nodo del telo che era già stretto.
Thessik aspetta ancora un po'. Poi piega la lettera e se la mette in tasca.
~ thessik_con_noi = 0
Thessik (grave): Allora torno su. Qualcuno deve stare con lei, mentre bussa.
-> mulino_strada

=== mulino_strada
Haldrek: Restano il guado e la strada della torre. Con questo peso si va al passo di un vecchio.
Maerin: E a ogni buca suonano.
Haldrek: Sì. L'ho notato. L'hanno notato anche nel bosco.
Haldrek: Stanotte dormi tu, veglio io.
Haldrek: Hai due righe nere sotto gli occhi, e stamattina hai firmato un foglio senza leggerlo.
-> carro_campane

=== prestito_minatori
Thessik sale sul carro, e ci posa la settima. È la più piccola. Alla corda è ancora annodato un cucchiaio.
Thessik: L'ha annodato mia figlia, perché non si perdesse. Mi ha chiesto a gesti se aveva suonato male.
Maerin: No. Suonava benissimo.
Thessik: Gliel'ho detto. E lei: «Allora perché?»
Thessik: Sono le prime due parole che dice da quando è nata, e io non avevo la risposta. Ce l'hai tu?
Maerin non risponde. Sistema la paglia attorno alla campana.
Thessik slega il cucchiaio e se lo mette in tasca. Poi scende dal carro.
~ thessik_con_noi = 0
~ thessik_andata = si
Thessik (ira): Io mi fermo qui. Torno su, a schiodare le finestre.
Thessik (ira): No. A inchiodarle.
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
Ghesk: Ordine del Reggente.
Ghesk: Anzi, no: dice che la decisione è tua, e che lui passa la penna. Bah.
Maerin (ira): Ho un carico di campane e non dormo da due notti. Quale decisione?
Ghesk: Sotto la segheria c'è un nido. È il più grande che abbia mai visto, e ne ho visti.
Ghesk: Quelli che entrano nelle case escono da lì. Ho seguito le tracce per tre notti, e tornano tutte allo stesso albero.
Sirrel: Il bosco di Ellwen.
Ghesk: Quello che ne resta. Adesso fa freddo, e dormono.
Ghesk: Al primo sole si sveglieranno, e a valle ci sono quattro paesi.
-> nido_parole

=== nido_parole
Ardreth: Ollin aveva sette anni. Quello che ha bussato alla nostra porta veniva da un posto così.
Ardreth (dolore): Non chiedo vendetta. L'ho chiesta per anni, e non mi ha mai fatto dormire.
Ardreth (dolore): Chiedo che la prossima madre non trovi due cucchiai sul tavolo.
Sirrel: Nei nidi ci sono i piccoli, Ardreth. I grandi stanno fuori, di guardia.
Sirrel: Dentro ci sono solo quelli che non sanno ancora volare.
Sirrel: Io ci ho dormito accanto otto anni, a un nido così. D'inverno teneva tiepido il tronco.
Sirrel (ira): Non si brucia una cosa che dorme. Lo sa chiunque.
Ardreth: Fra dieci giorni sapranno volare.
Tutti guardano Maerin. Ormai lo fanno senza accorgersene.
Maerin: Quante case, a valle?
Ghesk: Centosessanta.
Maerin: Quante volte ci hanno provato?
Ghesk: Tutte le notti, da quando le campane sono in viaggio.
Haldrek (grave): Cioè da quando le abbiamo prese noi.
Haldrek (grave): Lo dico perché qualcuno lo scriva. Poi fai quello che devi.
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
Ghesk (grave): Con gli ordini si dorme. L'ho fatto per nove anni. Male, ma si dorme.
Ghesk (grave): Chi li dà, non lo so come dorme. Più su di sergente non sono salita.
-> nido_dopo

=== nido_dopo
Non gridano. È questo che nessuno si aspettava. Fanno un suono solo, tutti insieme, come un bicchiere quando ci passi il dito.
Sirrel si siede per terra. Toglie la corda all'arco, piano, e la arrotola intorno alla mano.
Maerin (dolore): Sirrel. Erano centosessanta case.
Sirrel: Lo so. So contare anch'io.
Il fuoco dura fino al mattino. A valle, per la prima volta dopo tante notti, nelle finestre si spengono le candele. La gente va a dormire.
-> nido_grazie

=== nido_grazie
sfondo: villaggio
A colazione arriva una donna, con una torta ancora calda. Ha fatto quattro ore di strada.
Donna: È per la signora della campana. Stanotte mio figlio ha dormito nel suo letto.
Donna: Erano dieci notti che dormiva in mezzo a noi, con le scarpe ai piedi. Stanotte se le è tolte da solo.
Donna: Non so dire altro. È di mele.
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
Maerin (ira): Non la voglio. Portala via.
Maerin (ira): Ho da leggere i conti del carbone, e non c'è posto sul tavolo.
Ulmgar: Lo so. Te la porto lo stesso, così ho una ragione per salire.
Ulmgar: Sono centododici gradini, li ho contati. Alla mia età uno ha bisogno di sapere perché li fa.
Ulmgar: Non devi berla. Mi basta posarla.
La posa sul davanzale, accanto a quella di ieri e a quella dell'altro ieri. Sono tutte piene.
Ulmgar: Le guardie hanno trovato Sirrel.
Ulmgar: È nel bosco, dietro quello che avete bruciato. Con quelli che sono rimasti fuori.
Maerin: Che cosa ci fa?
Ulmgar: Mh. Li tiene caldi, credo.
Ulmgar: Ha fatto un riparo di frasche. Le guardie dicono che ci parla.
Ulmgar: Dicono anche che, quando si avvicinano, lei si mette in mezzo e non alza l'arco.
Maerin: Quelli là fuori portano via i carri del carbone, Ulmgar. Tre in quattro giorni.
Maerin: Senza carbone la fonderia si ferma. Devo andarci.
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
Sirrel: Sul greto, la prima mattina. Pestavi tutte le foglie.
Sirrel: Ti ho fatto vedere come si appoggia il piede: prima il bordo, poi il resto.
Maerin: Me lo ricordo. Mi hai detto che camminavo come una mucca su un ponte.
Sirrel (dolore): Non dovevo insegnartelo.
Sirrel (dolore): Sei arrivata fin qui e non ti ho sentita. Ho sentito solo il mantello.
* «Vattene. Lontano. E porta via la faretra.» -> sirrel_libera
* «Vieni alla torre. Lì almeno starai al caldo.» -> sirrel_cella

=== sirrel_libera
~ sirrel_libera = si
~ pieta + 1
Sirrel: Lontano dove? È tutto tuo, fino ai sassi bianchi.
Maerin (dolore): Allora oltre i sassi.
Maerin (dolore): Non so che cosa c'è, oltre. Ma qui tra una settimana non resterà niente da tenere al caldo.
Maerin (dolore): Vai adesso.
Sirrel si alza e si sistema la faretra, piano, come uno zaino con dentro un bambino. Cammina, e le foglie non fanno rumore. Nemmeno una.
-> carbone_haldrek

=== sirrel_cella
~ sirrel_presa = si
Sirrel: Al caldo. Con la porta chiusa da fuori.
Maerin: Solo finché non è finita. Ti faccio portare le coperte buone, e da mangiare quello che mangio io.
Maerin: Non è una prigione, Sirrel.
Sirrel (ira): Ha una porta che si chiude da fuori. Chiamala come vuoi.
Sirrel consegna l'arco e la corda. La faretra la tiene stretta, e nessuno dei soldati ha il coraggio di toccarla.
-> carbone_haldrek

=== carbone_haldrek
Haldrek raccoglie la freccia. È di frassino. La guarda a lungo, e poi se la infila nella cintura.
Haldrek: Con lei ho diviso il pane per tutta l'estate. Toglieva sempre la crosta.
Haldrek: La metteva da parte, in un fazzoletto. Io pensavo che non le piacesse. Poi una sera l'ho vista sbriciolarla per i ghiri.
Haldrek (dolore): Non gliel'ho mai detto che l'avevo vista. Mi sembrava una cosa sua.
Maerin: Haldrek, se vuoi andare anche tu…
Haldrek: Qualcuno deve starti vicino. Se me ne vado io, chi te lo dice?
Maerin (stupore): Che cosa?
Haldrek: Ancora non lo so. Quando lo saprò, te lo dirò.
Haldrek: Sono lento, lo sai. Ci ho messo sei anni a capire una porta.
Dalla torre, in lontananza, la campana d'allarme batte quattro colpi. Vuol dire: fuoco. O vuol dire il contrario.
-> forno_porta

=== forno_porta
sfondo: sala
La porta della fonderia è chiusa da dentro. Dal buco della serratura esce un'aria fredda.
-> (kessrin_con_noi) forno_nostra
Ghesk: È una fuochista di qui, una certa Kessrin. Si è chiusa là con un soffiatore e mezza squadra.
Ghesk: Hanno aperto le prese d'aria.
-> forno_freddo

=== forno_nostra
Ghesk: È Kessrin. Si è chiusa là con un soffiatore e mezza squadra.
Ghesk: Hanno aperto le prese d'aria.
-> forno_freddo

=== forno_freddo
Ghesk: Se il bronzo si raffredda tutto insieme, si crepa. Fra un'ora la nona sarà un mucchio di cocci.
Ghesk: L'ha spiegato lei ai fonditori, il primo giorno.
~ kessrin_con_noi = 0
~ nevrin_con_noi = 0
-> (drusk_con_noi) forno_drusk
-> forno_nona

=== forno_drusk
Drusk: E allora si ricomincia tutto da capo? Con quale bronzo? Le campane sono finite.
Drusk (ira): Ho tolto quella di Brannoth dalle mani di mia sorella. Con queste.
Drusk (ira): Non l'ho fatto per un mucchio di cocci.
Maerin: Per questo si entra adesso.
-> forno_nona

=== forno_nona
sfondo: sala
Le prese d'aria sono di nuovo chiuse. Lo stampo scotta, il bronzo tiene. Kessrin guarda la sua mano, che ha lasciato l'impronta sulla leva.
Kessrin: Tu lo sai che cosa si prova. Ti danno un mestiere, sei brava, ti dicono brava.
Kessrin: E poi una sera guardi bene.
Kessrin: Io ho guardato bene dentro un forno. C'era una cassa che non dovevo aprire.
Kessrin: Faceva un caldo che non era di carbone: io il caldo lo sento dalla faccia.
Kessrin (dolore): Ho richiuso. Ho richiuso e ho fatto il turno fino in fondo. Tre anni di turni.
Kessrin (dolore): Stavolta ho aperto le prese.
Maerin (grave): Anch'io ho guardato. Poi ho contato le case a valle.
Kessrin: Anche il mio maestro diceva così. Aveva le mani pulitissime.
Nevrin: Sotto, nella cantina, ci sono mille vasi. Ci hanno detto: dopo la nona non serviranno più.
Nevrin (stupore): E allora perché ne soffiano altri? Li ho visti ieri. Vasi nuovi, grandi, con il collo largo.
Nevrin (stupore): Io il vetro lo conosco. Quelli non sono per i lampioni.
Nessuno, nella fonderia, sa rispondere. Nemmeno Maerin. Lo scrive su un foglio, per ricordarsi di chiederlo.
-> citta_sedie

=== citta_sedie
sfondo: sala
Sera, nella sala del consiglio. La tavola è apparecchiata per dodici, com'era il primo giorno. Nessuno ha detto ai cuochi di togliere i piatti.
Haldrek: Ulmgar non è venuto a portarti la tisana.
Haldrek: A quest'ora sale. Lo sento dal bastone: sul ventesimo gradino si ferma a prendere fiato.
Haldrek: Stasera niente.
Maerin guarda il davanzale. Le tazze sono quattro. Dovrebbero essere cinque.
Ghesk: L'ho visto scendere un'ora fa, con la borsa. Andava verso le vetrerie. Ho pensato: avrà un malato.
~ ulmgar_con_noi = 0
-> (wenlow_con_noi) sedie_wenlow
Ghesk: Dovevo fermarlo? Un vecchio con una borsa. Bah. Non mi è nemmeno venuto in mente.
-> cantina_ulmgar

=== sedie_wenlow
~ wenlow_con_noi = 0
Maerin: E Wenlow?
Ghesk: Gli teneva la lampada. Dovevo fermarli? Un vecchio con una borsa e una levatrice. Bah.
-> cantina_ulmgar

=== cantina_ulmgar
sfondo: sala
Il pavimento della cantina è tutto vetro. Ulmgar è seduto sull'ultimo gradino, con la borsa aperta. Dentro ci sono soltanto tappi.
-> (ulmgar_colpito) ulmgar_ferito
Ulmgar: Trecentododici. Ne ho aperti trecentododici, prima che arrivaste. Sono vecchio, i tappi sono duri.
Ulmgar: Avevo tolto le bende dalla borsa per farci stare i tappi. Quarant'anni che la porto, e non l'avevo mai vuotata.
-> ulmgar_parla

=== ulmgar_ferito
Ha una mano sul fianco, e tra le dita è rosso. Con l'altra continua a mettere i tappi in fila, per dieci.
Ulmgar (dolore): Trecentododici. Ne ho aperti trecentododici, prima che arrivaste.
Ulmgar (dolore): La spalla no, quella è vecchia. Il resto me l'hai fatto tu, ma il punto è pulito.
Ulmgar: Tra le costole, senza toccare niente di importante. Ti ho insegnato bene. Avevi undici anni e ricucivi le galline.
-> ulmgar_parla

=== ulmgar_parla
Maerin: Ne sono usciti anche di quelli con le spine. Uno poteva ucciderti.
Ulmgar: Sì. E avrebbe avuto ragione. Poi però se n'è andato anche lui.
Ulmgar: Mi è venuto vicino alla faccia. Io ho detto: fai pure. È rimasto lì un po', e poi è salito con gli altri.
Ulmgar: Non so perché. Mi sarebbe piaciuto saperlo.
Maerin: Perché adesso? Per nove anni non hai aperto nemmeno la bocca.
Maerin (ira): Potevi farlo quando avevo dodici anni. Potevi farlo la sera della festa. Perché stasera?
Ulmgar: Perché ti ho vista con la penna in mano, e ho riconosciuto la calligrafia.
Ulmgar: Non la tua. La mia. Il modo di tenere fermo il foglio con due dita, mentre firmi una cosa che non vuoi leggere due volte.
Ulmgar: Io un foglio l'ho scritto, e poi ti ho fatto la tisana per nove anni. Tu ne hai firmati undici in una settimana.
Ulmgar: Ho pensato: almeno uno dei due apra qualcosa.
Maerin: Non è la stessa cosa. Io lo faccio perché finisca.
Ulmgar (grave): Lo dicevo anch'io. Con le stesse parole.
Tira fuori un foglio dalla giacca. È bianco. In fondo c'è già la firma.
Ulmgar: Il prossimo, quello che spiega come sono andate le cose, scrivilo tu.
Ulmgar: Io ho firmato prima. Così non devi chiedermelo.
* Prendi il foglio, e brucialo. -> ulmgar_brucia
* Prendi il foglio, e mettilo in tasca. -> ulmgar_tasca

=== ulmgar_brucia
~ foglio_bruciato = si
~ pieta + 1
Il foglio brucia in fretta. Ulmgar lo guarda finché resta un angolo solo.
Ulmgar (sorriso): Ecco. Questa era la mia ragazza.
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
Ulmgar: Stasera la tisana fattela da sola. È nel barattolo blu.
Ulmgar: Due cucchiai, non tre. Con tre viene amara, e tu poi non la bevi.
Poi la porta si chiude. Haldrek è rimasto in fondo alla cantina, e sta raccogliendo i vetri con le mani.
-> notte_caldrecht

=== notte_caldrecht
sfondo: sala
Notte. Qualcuno bussa allo studio. È Caldrecht, in maniche di camicia. Maerin non lo aveva mai visto senza il mantello.
Caldrecht: Ho fatto la tua domanda. Quella del foglio. «Perché soffiano altri vasi?»
Maerin (stupore): Si sieda. Ha la faccia di uno che ha fatto le scale di corsa.
Maerin: A chi l'ha fatta?
Caldrecht: Al vecchio. Mi ha risposto: per le scorte.
Caldrecht: Gli ho detto che dopo la nona non ci sarà più niente da mettere nei vasi. Ha riso.
Caldrecht: In trent'anni non l'avevo mai sentito ridere. Ha un riso piccolo, da ragazzo.
Caldrecht si siede. Si guarda intorno, come se cercasse da bere, e poi non lo cerca più.
Caldrecht: Non le spegne, Maerin. Le raccoglie. È un bicchiere grande.
Caldrecht: Io avevo ventinove anni. Mi portò lassù e mi fece vedere i disegni.
Caldrecht: Mi disse: un colpo solo, e nessuno soffre più, né loro né noi. Era una frase così pulita.
Caldrecht: Mi ha mentito trent'anni fa, e io gli ho costruito il bicchiere.
Caldrecht: Ho fatto staccare otto campane. Ho fatto morire tua madre... Per la dispensa di un vecchio.
-> notte_ferma

=== notte_ferma
Maerin: E la gente? La nebbia finisce lo stesso?
Caldrecht: Finisce. Ma lui no. Non finisce mai più.
Caldrecht: Tutte le luci della valle in un bronzo solo, e lui con la chiave.
Caldrecht: Una al giorno, hai visto come fa. Fai il conto di quanti giorni sono.
Maerin: Quindi funziona.
Caldrecht: Ho detto: non finisce mai più.
Maerin: Ho sentito.
Maerin: Al vecchio penso io, dopo. Prima la nona.
Maerin (grave): Centosessanta case hanno dormito, l'altra notte. Io questo lo so contare.
Maerin (grave): Il resto lo sistemo quando la nebbia non ci sarà più.
Caldrecht la guarda. Non è arrabbiato. Ha la faccia di chi apre un armadio e ci trova uno specchio.
Caldrecht: Io la fermo. Domattina, davanti al consiglio. Ho ancora quaranta guardie, e una firma che vale più della tua.
Maerin: Mi ha insegnato lei che si chiede una cosa sola, ogni mattina.
Caldrecht: Sì.
Maerin: Allora domani la chiedo io.
-> seggio_nona

=== seggio_nona
sfondo: sala
Caldrecht è seduto per terra, con la schiena contro il tavolo. Si è tolto la catena da solo. L'ha posata accanto a sé, come si posa un cappello.
Caldrecht: Trent'anni. Ogni sera pensavo: domani lo capirà qualcuno più bravo di me.
Caldrecht: Qualcuno che troverà l'altro modo. Uno giovane, con la testa fresca. Per questo ti ho fatta sedere.
Caldrecht: E tu hai capito tutto, e vai avanti lo stesso.
Maerin (dolore): Mi dispiace. Le guardie hanno scelto da sole. Io ho solo chiesto.
Caldrecht: Lo so. È questo che ti farà andare lontano, credimi.
* «Portatelo di sotto. Con una coperta.» -> caldrecht_sotto
* «Resti. Ogni mattina mi chiederà una cosa.» -> caldrecht_resta

=== caldrecht_sotto
~ caldrecht_cella = si
Lo portano via in due. Sulla porta chiede se può avere i registri vecchi, da rileggere. Maerin dice di sì.
-> seggio_corona

=== caldrecht_resta
~ caldrecht_tavolo = si
Caldrecht: E tu la farai?
Maerin: La farà lei. Io le passo la penna.
Caldrecht: Ah, ecco.
Caldrecht ride, una volta sola. Poi si alza, e va a sedersi al posto più lontano. È una sedia scomoda. Non se n'era mai accorto.
-> seggio_corona

=== seggio_corona
~ ghesk_con_noi = si
-> (tibbolt_con_noi) seggio_tibbolt
-> seggio_gabella

=== seggio_tibbolt
~ tibbolt_con_noi = 0
Tibbolt ha lasciato l'elmo in portineria, con un biglietto: «Torno dopo le feste. Forse non queste.»
-> seggio_gabella

=== seggio_gabella
-> (grubbok_con_noi) seggio_grubbok
-> seggio_porta

=== seggio_grubbok
~ grubbok_con_noi = 0
Grubbok non ha lasciato nemmeno un biglietto. Però ha pagato il conto.
-> seggio_porta

=== seggio_porta
Ghesk: Sulla porta serve qualcuno. Se vuole, resto io, signora.
Ghesk: È un motivo piccolo, ma ci sono abituata. Ho fatto nove anni di buche per un motivo anche più piccolo.
Ardreth si inginocchia per prima. Lo fa bene, come in una parata. Poi Drusk, che non sa quale ginocchio si usa. Poi le guardie, tutte.
Haldrek resta in piedi. Non per protesta. Sta guardando le tazze sul davanzale.
Ardreth: Che cosa ordina la Reggente?
Maerin pensa a una cosa vera, una sola, come ogni mattina.
Maerin (sorriso): Che nessuno vada a svegliare Jorrin. Domani è festa.
-> ultima_mattina

=== ultima_mattina
sfondo: torre
# Capitolo 8: L'ultima sera
Hanno appeso la nona. Per arrivarci si sale fino in cima, e il quarto gradino scricchiola ancora.
Drusk: Quando suona, da Brannoth si sente?
Maerin: Si sentirà dappertutto. Fino ai sassi bianchi, e oltre.
Maerin: Kessrin l'ha calcolato, prima di chiudersi là dentro.
Drusk (dolore): Allora Nyssel la sente anche se si tappa le orecchie. Bene. No. Non so se è bene.
Drusk: Non mi parla da Brannoth. Lascia il mio piatto sulla soglia e chiude la porta.
Drusk: Ha imparato da me, a tenere il punto.
Si guarda intorno, come se qualcuno potesse avere preso nota.
Drusk: Va benissimo, volevo dire. Signora.
Maerin: Drusk. Non mi devi chiamare signora.
Drusk: Mi viene così. È un po' che mi viene.
-> mattina_strada

=== mattina_strada
Dalla finestra si vede la strada della torre. È piena. Da lontano sembra la gente della festa.
Ardreth: Non è la festa. Metà ha i picconi. E in mezzo c'è la nebbia.
Maerin: Insieme?
Ardreth: Insieme. Camminano piano, per non lasciare indietro nessuno.
Ardreth (stupore): Ho visto un uomo fermarsi ad aspettare una luce che era rimasta impigliata in una siepe.
Ardreth (stupore): Non l'avevo mai visto fare. Non so in quale rapporto si scrive.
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
Haldrek: Due minatori hanno raccolto nel cappello le luci cadute. Con le mani, una per una.
Haldrek: Io stavo sopra il portone con una lancia, e li ho guardati fare.
-> portone_jorrin

=== portone_conto
Haldrek: Uno è venuto con il braccio fasciato. L'avevo già visto, a Brannoth. Ha usato l'altro.
Haldrek (dolore): Mi ha riconosciuto. Mi ha guardato come si guarda una porta chiusa.
Haldrek (dolore): Sono abituato, a fare la porta. Oggi mi è pesato.
-> portone_jorrin

=== portone_jorrin
Un ragazzo è rimasto davanti al portone, da solo, con le scarpe slacciate.
Jorrin: Voglio parlare con Maerin!
Ghesk: Nome?
Jorrin: Jorrin. Ottava campana.
-> (jorrin_vero) jorrin_domanda
Jorrin: È passata una settimana. Io ho preparato tutto: il gancio, il ceppo, il cartello.
Jorrin: Chiedetele solo se è lucida, e torno a casa, giuro!
Maerin è alla finestra, dietro il vetro. Potrebbe aprirla. È una finestra come tutte le altre.
-> citta_fine

=== jorrin_domanda
Jorrin: Ditele solo che ci ho pensato, a quello che voglio fare la sera.
Jorrin: Cercavo una cosa grande. Poi ho capito che era piccola.
Jorrin: Voglio salire a farle compagnia. Non suono, sto lì. Porto io da mangiare.
Maerin è alla finestra, dietro il vetro. Potrebbe aprirla. È una finestra come tutte le altre.
-> citta_fine

=== citta_fine
sfondo: sala
Il pomeriggio sta finendo. Manca poco. La tavola è ancora apparecchiata per dodici. Sono seduti in quattro, e la quinta sedia è vuota.
Ardreth: Haldrek non è sceso a mangiare.
Drusk: L'ho visto io. Saliva. Aveva lo scudo.
Drusk (stupore): Gli ho detto: c'è lo stufato. Mi ha messo una mano sulla spalla.
Drusk (stupore): Non l'aveva mai fatto. Non ha detto niente, ecco.
Ghesk: Sarà andato a controllare la corda. È uno che controlla.
Ghesk: Stamattina ha lucidato lo scudo. Chi lucida lo scudo per salire una scala? Bah. Non sono affari miei.
Maerin si alza. Lascia il cucchiaio accanto al piatto, dritto.
~ haldrek_via = si
-> scale_nona

=== scale_nona
sfondo: sala
Le scale sono piene di spine rotte. In fondo al corridoio c'è la porta stretta. È aperta.
Il vecchio è in piedi, senza appoggiarsi. Ha le guance rosa. Sta lavando un bicchiere, e fischietta.
Consigliere anziano: Reggente. Sei la ventiduesima. Ti hanno detto che cosa fa, la nona?
Consigliere anziano: Ma certo. Il ragazzo, Caldrecht, è venuto a chiedermelo con una faccia.
Maerin: E domani? Quando la valle sarà vuota, e lei avrà la chiave, che cosa farà?
Consigliere anziano: Domani? Domani sarà uguale a oggi. È questo il bello. Per sempre, uguale a oggi.
Consigliere anziano: Mi alzo, guardo il fiume, mangio una pera. Ho avuto trecento estati e non me ne sono stancato.
Consigliere anziano: Chi dice che ci si stanca non ha mai provato.
Maerin: E le basteranno, tutte quelle luci?
Consigliere anziano: Io bevo poco. Non se ne accorgerà nessuno. Ne vuoi?
Le porge il bicchiere. La luce, dentro, si alza e si abbassa. A guardarla da vicino, ha il ritmo di uno che dorme.
* «No.» -> bicchiere_no
* Maerin lo prende, e lo guarda in controluce. -> bicchiere_mano

=== bicchiere_no
~ bicchiere_rifiutato = si
Consigliere anziano: Lo diceva anche il primo. Poi ha avuto quarant'anni, e un ginocchio. Lo lascio qui, sul davanzale. Non scade.
Maerin è già sulle scale. Dietro di lei il vecchio ha ricominciato a fischiettare.
-> corda_nona_prima

=== bicchiere_mano
~ bicchiere_preso = si
È tiepido. Non pesa niente. Maerin se lo porta dietro, senza pensarci, per tre gradini. Poi lo posa sul davanzale, dove c'è posto.
Consigliere anziano: Brava. Per dopo.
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
Maerin: Dimmi. E non stare in piedi sulla porta, Drusk. Entra.
Drusk: Abbiamo seminato a marzo. Siamo ad agosto. Non è nato niente. Neanche l'erba. Neanche le ortiche.
Drusk: Ho scavato con le mani, per vedere. I semi sono lì, come li abbiamo messi. Asciutti.
Drusk: Non c'è un verme, signora. Io la terra senza vermi non l'avevo mai vista.
Ardreth: Dormono tutti, Reggente. In tutta la valle, la notte, non si sente un rumore. L'ho controllato casa per casa.
Si toglie l'elmo. Davanti agli altri non lo fa mai.
Ardreth (dolore): Ieri ho apparecchiato per due. Sapevo che non veniva nessuno. Volevo solo sentire una sedia che si sposta.
Ardreth: Nessuno bussa. È quello che avevo chiesto. Faccio la ronda lo stesso.
Il vecchio, in fondo al palco, beve un sorso piccolo. Ha i capelli scuri, adesso.
-> anno_discorso

=== anno_discorso
In piazza ci sono tutti. Aspettano. Un bambino chiede a sua madre che cosa sono quelle palline di vetro sui pali. Lei non se lo ricorda.
Maerin sale sul palco. Si sistema il mantello. In tasca c'è una vite. Non sa più di chi fosse.
-> (foglio_in_tasca) anno_foglio
Tira fuori un foglio, e lo apre. L'ha scritto stanotte, tenendo la penna leggera.
-> anno_fine

=== anno_foglio
Tira fuori un foglio, e lo apre. In fondo c'era già una firma. Lei ha dovuto scrivere soltanto quello che stava sopra.
-> anno_fine

=== anno_fine
Maerin: Cittadini. Se la terra non dà frutto, la colpa è di qualcuno. Lo troveremo. E basta.
La piazza ascolta. Non vola una mosca. Non ce ne sono più.
FINE: Che bel silenzio

=== corda_ferma
Lo stocco cade. Rimbalza due volte sui gradini, e poi continua a scendere da solo, finché non si sente più.
-> (colpi_dati) ferma_ferito
Haldrek: Ci hai messo meno di quanto pensassi.
Maerin: Quanto pensavi?
Haldrek: Sei.
Haldrek: Ho fatto il conto stanotte. Quanti colpi reggo, senza scudo, prima di non poterti più parlare. Sei. Mi sembravano abbastanza per dirti tutto.
Maerin: E che cosa dovevi dirmi?
Haldrek: Hmpf. Adesso non me lo ricordo più.
Haldrek: Siediti qui. Sei bianca come un lenzuolo.
-> ferma_corda

=== ferma_ferito
Haldrek si guarda la camicia. Poi guarda lei. Si siede sul primo gradino, con molta attenzione.
Haldrek: Dammi una mano. No, l'altra. Quella trema.
Maerin preme forte, come le ha insegnato Ulmgar. Sotto le dita è caldo.
Maerin: Perché non hai alzato lo scudo? L'hai scelto largo apposta, me l'hai detto cento volte. Ci stavamo dietro in due.
Haldrek: Perché ti saresti fermata allo scudo. Volevo che ti fermassi tu.
Haldrek: Alla torre nessuno mi ha mai lasciato il modo di fermarmi. C'era sempre un ordine in mezzo. Io a te in mezzo non volevo mettere niente.
-> ferma_corda

=== ferma_corda
Nella cintura di Haldrek c'è una freccia. Maerin prova la punta con il dito. È affilata, è fatta bene.
Ci vuole molto tempo, a tagliare una corda con una freccia. Il sole scende. Nessuno dei due dice niente.
Quando l'ultimo filo si rompe, la nona dondola appena. Da dentro qualcuno bussa. Tre volte.
Maerin: Sono io. Stasera non suono.
-> ferma_fuori

=== ferma_fuori
Il vecchio la sta aspettando sulla porta stretta, con il bicchiere vuoto in mano.
Consigliere anziano: Non ho sentito niente.
Maerin: No.
Consigliere anziano: E io, stasera?
Consigliere anziano: Ragazza, io ho trecento anni. Una sera senza, non mi ricordo più come si fa.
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
Mancano quelli del nido. Qualcuno ha pensato di mettere le sedie lo stesso. Sono molte, e arrivano fin dietro la fontana.
In mezzo c'è uno sgabello. È basso, e zoppica. Maerin ci si siede.
Ulmgar: La domanda la faccio io, perché l'ho fatta aspettare nove anni.
Ulmgar: Non la faccio da giudice. Non posso, e qui lo sanno tutti. La faccio perché è la stessa che dovevano fare a me.
Ulmgar: Lo sapevi, che cosa stavi facendo?
Maerin: Sì.
Ulmgar: Dall'inizio?
Maerin: Dalla prima sera, quando mi hanno dato la chiave. Sì. Lo sapevo benissimo.
Maerin: Avevo i numeri. Novantuno bambini, centosessanta case. Li ho ancora.
Maerin: Non mi hanno ingannata. Ho contato, e ho scelto che cosa contare.
-> (ommu_andato) processo_ommu
-> processo_anuun

=== processo_ommu
-> (ommu_spento) processo_anuun
Ommu: Una volta sola, avevi detto. Noi abbiamo contato.
Ommu: Eravamo quattrocento. Adesso stiamo in un cappello.
Maerin non chiede scusa. Ci ha pensato per dieci giorni, e non ha trovato una scusa che non fosse più piccola della cosa.
-> processo_anuun

=== processo_anuun
Nyssel: Io voglio sapere quando ci ridà la campana.
Nyssel: No. Non la voglio più. Voglio saperlo e basta.
Thessik: Io voglio che venga lei, a spiegarlo a mia figlia.
Thessik: Io ci ho provato. Mi ha chiesto: allora perché?
Thessik: Venga lei, si sieda sul nostro gradino, e glielo dica con la sua bocca.
Parlano fino a sera. Poi fino al mattino. Non si mettono d'accordo.
-> (sirrel_libera) processo_faretra
-> processo_fine

=== processo_faretra
A metà della notte arriva Sirrel, da oltre i sassi. Posa la faretra su una delle sedie vuote. La sedia si accende un poco.
-> processo_fine

=== processo_fine
Quando viene chiaro, la piazza è mezza vuota. Haldrek è ancora lì. Ha portato due tazze.
Haldrek: Non hanno deciso. Dicono che continuano domani.
Maerin: E io?
Haldrek: Tu torni domani. E dopodomani. Dicono che ci vorrà un po'.
Maerin: Quanto?
Haldrek: Una ha proposto 3288 sere.
Haldrek: Io ci sono. Porto lo sgabello buono, che questo zoppica. Tu vieni, ti siedi e rispondi, e basta.
Maerin beve. È la tisana del barattolo blu. Sa di prato. Qualcuno ci ha messo tre cucchiai, invece di due.
FINE: La corda tagliata

=== citta_torna
Si torna dagli altri.
-> citta_rifugio

=== tibbolt_chiede
-> (tibbolt_visto) tibbolt_ancora
Tibbolt (ira): Non tirate! Sono solo! Ho lasciato giù anche l'arco.
Tibbolt: No, ce l'ho in mano. Scusate, è l'abitudine.
Maerin: Metti giù quell'arco, prima di farti male.
Maerin: Caporale Tibbolt, che cosa ci fai qui?
Tibbolt: Non sono più caporale.
Tibbolt: Tre anni su quella torretta. Ho visto passare tre capitani e un numero di capre che non vi dico.
Tibbolt: Mai un richiamo. E vado a inciampare su una domanda.
Tibbolt: Nel rapporto avevo scritto che vi avevo fermati. Alla torre mi hanno chiesto: e dove sono?
Haldrek: E che cosa hai risposto?
Tibbolt: Ho detto: torno subito. È stato tre giorni fa, o quasi.
Maerin: Abbiamo poco pane, e ogni bocca la devo contare. Che cosa sai fare? Te lo chiedo sul serio.
Tibbolt: Tiro dritto, cucino male e dormo leggero.
Tibbolt: E se qualcuno ha paura, di solito ne ho di più io.
Tibbolt: Aiuta. Uno si guarda intorno, vede me e si sente un leone.
* «C'è posto anche per te.» -> tibbolt_si
* «Torna a casa, Tibbolt.» -> tibbolt_no

=== tibbolt_ancora
Tibbolt è ancora seduto dov'era. Si è fatto un cuscino con il mantello.
Maerin: Non eri tornato a casa?
Tibbolt: Stavo per alzarmi. Poi ho pensato: se passano di nuovo, magari ci ripensano.
Tibbolt: A casa c'è mia madre, che ha detto a tutti che sono caporale. Non ho fretta di spiegarle.
Tibbolt: Allora, ci avete ripensato?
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
Nevrin: Avevo messo insieme la prima frase. Poi ho sentito i passi e l'ho persa.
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
Kessrin: Be', una frittata. Ma quella non conta, era mia.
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
Tibbolt (stupore): Davvero? Basta così? Alla torre c'era una prova scritta.
Haldrek: Come l'hai passata?
Tibbolt: Ho copiato. Da uno che aveva copiato da me l'anno prima.
Tibbolt: Non so ancora chi dei due sapesse le risposte.
-> citta_torna

=== tibbolt_no
~ tibbolt_visto = si
Tibbolt: A casa. Certo. Allora mi siedo qui un momento, e poi vado.
Non si alza.
-> citta_torna

=== wenlow_chiede
-> (wenlow_visto) wenlow_ancora
Wenlow: Tu sei Maerin. Io sono Wenlow. A Brannoth faccio nascere la gente.
Wenlow: Trentun persone in quel paese, e ventidue le ho tirate fuori io.
Wenlow: L'altra notte, grazie a voi, non ho dovuto fare il mestiere opposto.
Maerin: Abbiamo fatto quello che si doveva.
Wenlow: Sì. Ma avete un medico solo per tutti, che ha settant'anni e cuce come una ricamatrice.
Maerin: Ulmgar? A sette anni mi ha ricucito un ginocchio, con dei punti così piccoli che non si vede il segno.
Wenlow: Appunto. Ieri ci ha messo un'ora per un sopracciglio, e intanto il vecchio Wendrell perdeva sangue da un piede.
Wenlow: Gliel'ho detto. Mi ha risposto che la fretta è la madre delle cicatrici.
Wenlow: Di madri ne so più io di lui.
Maerin: Non so di preciso dove andiamo. Dietro a una campana, e poi si vede. Vuoi venire con noi?
Wenlow: Voglio che torniate tutti interi. Se per farlo devo venire, vengo.
* «Prendi la borsa, allora.» -> wenlow_si
* «La tua gente ha più bisogno di te.» -> wenlow_no

=== wenlow_si
~ wenlow_con_noi = si
Wenlow: È quasi pronta. Le cose che servono non le ho mai tirate fuori.
-> citta_torna

=== wenlow_no
~ wenlow_visto = si
Wenlow: Forse. Pensaci ancora, però. Io le borse le disfo piano.
-> citta_torna

=== wenlow_dura
-> (wenlow_telo_visto) wenlow_telo_ancora
Una donna con una borsa di cuoio guarda il telo sotto il campanile. Non guarda Maerin.
Wenlow: Quella è la campana di Brannoth. L'ho sentita ogni volta che nasceva qualcuno.
Wenlow: Si usa così, da noi. Il padre corre al campanile e dà un colpo solo, fuori orario.
Wenlow: Ventidue volte l'ho sentita, con le mani ancora bagnate.
Maerin: L'abbiamo tolta ai soldati. Ma quando siamo tornati era tardi.
Wenlow: Lo so. Ero nel bosco, con trenta persone e due coperte.
Wenlow: Una donna all'ottavo mese, tre vecchi che non camminano. Ci abbiamo messo due giorni ad arrivare fin qui.
Maerin: E adesso stanno bene? La donna, i vecchi?
Wenlow: Adesso me lo chiedi.
Wenlow: Che cosa ne fate, di quella campana?
* «È vostra. Quando rifarete il campanile, la porto io.» -> wenlow_campana
* «Ad Aldervane ne serve una, adesso.» -> wenlow_via

=== wenlow_campana
~ wenlow_con_noi = si
Wenlow: La porti tu. A piedi.
Maerin: A piedi.
Wenlow: Allora vengo a controllare che ci arrivi viva.
Wenlow: Fammi vedere quel braccio. Lo tieni contro il fianco da quando sei arrivata.
Wenlow: E non dirmi che non fa male.
-> citta_torna

=== wenlow_via
~ wenlow_telo_visto = si
Wenlow: Lo immaginavo. Prima di Brannoth viene sempre qualcos'altro.
Si siede accanto al telo, con la borsa sulle ginocchia. Come chi ha tempo.
-> citta_torna

=== nevrin_chiede
-> (nevrin_visto) nevrin_ancora
Dietro la fucina c'è un ragazzo pallido. Quando sente dei passi, cambia lato della strada.
Maerin: Non ti faccio niente. Ho visto che cambi strada, tutto qui. Ti nascondi da qualcuno?
Nevrin: Da quelli della torre. Sono Nevrin. Lavoravo alle vetrerie.
Nevrin: Un mese fa sono uscito a prendere aria, e non sono rientrato.
Nevrin: Ho lasciato là il grembiule, la canna, tutto. Anche la paga di due settimane.
Maerin: Ti trattavano male?
Nevrin: No, anzi. Mi trattavano bene.
Nevrin: Il maestro mi chiamava per nome, e a mezzogiorno c'era la minestra calda.
Nevrin: Dormivo in una stanza con la stufa. Non ero mai stato così bene in vita mia.
Maerin: E allora perché sei venuto via?
Nevrin: Soffiavo i vasi, e li soffiavo bene. Non era il lavoro.
Nevrin (dolore): È una cosa stupida. Se te la dico, mi prendi per matto.
Ha una spada lunga e sottile, trasparente. L'ha fatta con l'ultimo vetro.
* «Resta con noi. Quando vuoi dirmelo, me lo dici.» -> nevrin_si
* «Se non mi dici la verità, non posso aiutarti.» -> nevrin_no

=== nevrin_si
~ nevrin_con_noi = si
Nevrin: E se non te lo dico mai?
Maerin: Allora avrò un amico matto. Ne ho già altri.
Nevrin (sorriso): Grazie. Ti abbraccerei, ma sono pieno di fuliggine.
-> citta_torna

=== nevrin_no
~ nevrin_visto = si
Nevrin: Hai ragione. È quello che mi dico anch'io.
Torna dietro la fucina, dove la luce dei lampioni non arriva.
-> citta_torna

=== grubbok_chiede
-> (grubbok_visto) grubbok_ancora
Grubbok è seduto sulla fontana. Ha un elmo nuovo e una cesta vuota.
Grubbok: Uff. Le cipolle sono finite, e alla torre hanno saputo che vi ho avvisati.
Grubbok: Sono disoccupato.
Grubbok: Dodici anni di ponte, e mi hanno mandato un foglio di tre righe.
Grubbok: Alla terza c'era scritto di restituire l'elmo. Questo l'ho comprato.
Maerin (dolore): Mi dispiace, Grubbok. Ti hanno cacciato per colpa mia.
Grubbok: A me no. Ho deciso di assumervi. Anzi, di farmi assumere.
Grubbok: Costo cento rintocchi.
Maerin: Cento rintocchi? E che cosa sai fare?
Grubbok: Mi metto in mezzo a una strada, e non passa nessuno.
Grubbok: Ti sembra poco? Hai visto quanto è difficile spostarmi.
Grubbok: E conosco tutti i regolamenti della torre. Tutti.
Grubbok: Se c'è una porta che si apre con un timbro, io so quale.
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
Grubbok: Ecco, vedi? Lo sapevo che eri portata.
Grubbok: E va bene. Ma il vitto è a carico tuo, da regolamento.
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
Drusk: Mi avete dovuto stendere.
Drusk: Però, quando mi sono svegliato, il granaio aveva ancora le porte. E Nyssel anche la capra.
Drusk: Io quella notte non vedevo niente. Lupi, gente, era tutto uguale.
Drusk: Tu mi dicevi calmati, e io sentivo solo che qualcuno mi parlava. Non mi parlava nessuno da ore.
Maerin: Hai un bel braccio, a proposito. Haldrek ha ancora il segno sullo scudo.
Maerin: E noi eravamo venuti per aiutarvi.
Drusk: Me lo dicevate mentre vi tiravo la scure. Ci vuole pazienza.
Drusk: Io non ne ho. Se vi serve uno così, eccomi.
* «Vieni.» -> drusk_si
* «Prima guarisci.» -> drusk_no

=== drusk_mura
-> (drusk_visto) drusk_ancora
Drusk è seduto sotto le mura, senza la scure. Gliel'ha presa Nonna Yrsel, per la legna.
Drusk: Potevi lasciarmi là fuori. Ero venuto a farti del male.
Maerin: Lo so. Ne avevi motivo.
Maerin: Ho visto il fumo e sono andata dall'altra parte. Non te la racconto in un altro modo.
Drusk: Mia sorella ha aspettato una notte intera, davanti a un campanile vuoto. Da sola.
Drusk: Io la cercavo nel bosco, e lei era lì con la capra.
Drusk: Poi mi ha detto che le hai lasciato il pane.
Maerin: Era poco.
Drusk: Era poco. Ma lei l'ha diviso con la capra, quindi le è bastato.
Drusk: Che cosa vuoi da me?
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
Kessrin: Peccato. Almeno avrei saputo che cosa mi merito.
Maerin: Sirrel dice che non sei cattiva. Io ho visto solo il fumo. Perché lavoravi per loro?
Kessrin: Mi avevano promesso un forno. Per il pane.
Kessrin: Prima, però, c'era sempre un'altra cosa da fondere.
Kessrin: E io ero brava, capisci? Mi piaceva essere brava.
Kessrin: Dicevo che lo facevo per il forno. Il forno era la scusa.
Sirrel (ira): Tsk. Almeno questo lo dici.
Sirrel: Maerin, garantisco io per lei. Male, ma garantisco.
* «Slegala.» -> kessrin_si
* «Non ancora.» -> kessrin_no

=== kessrin_mura
-> (kessrin_visto) kessrin_ancora
Kessrin è alla fucina, sorvegliata da Angrith. Più che sorvegliata, sta attizzando il fuoco.
Kessrin: All'assedio non sono riuscita ad accendere la torcia. Io, che accendo anche i sassi bagnati.
Kessrin: Avevo l'esca, la pietra, il vento giusto.
Kessrin: Guardavo quel tetto e pensavo: lì sotto c'è una che fa il pane. E la mano non partiva.
Maerin: Me ne sono accorta.
Kessrin: Sirrel dice che posso restare solo se me lo chiedi tu.
Maerin: Lascia stare Sirrel, te lo sto chiedendo io. Tu che cosa vuoi?
Kessrin: Un posto dove il fuoco serva a scaldare qualcosa.
* «Allora resta.» -> kessrin_si
* «Devo pensarci.» -> kessrin_no

=== kessrin_si
~ kessrin_con_noi = si
Kessrin: Una cosa te la prometto.
Kessrin: D'ora in poi, prima di accendere, chiedo che cosa stiamo bruciando. Ogni volta.
-> citta_torna

=== kessrin_no
~ kessrin_visto = si
Kessrin: Hai ragione a non fidarti. So aspettare: ho fatto lievitare il pane per anni.
-> citta_torna
`,
});
