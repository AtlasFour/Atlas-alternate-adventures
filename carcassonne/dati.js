// Catalogo: ogni espansione ha dei moduli attivabili uno per uno.
// tess = tessere mescolate nel mazzo; g = pezzi per giocatore; c = pezzi comuni.
// regole: [fase, testo]. Fasi: prep, inizio, tessera, meeple, punti, fine.
// dubbi = cosa non è stato confermato da una fonte e va ricontrollato sul manuale.
(function (root) {
  const FASI = {
    prep: 'Preparazione', inizio: 'Inizio turno', tessera: '1. Piazza la tessera',
    meeple: '2. Piazza un meeple', punti: '3. Calcola i punti', fine: 'Fine partita'
  };
  const EDIZIONI = {
    c2: 'Nuova edizione (2014–2020)', c1: 'Prima edizione (fino al 2014)', c3: 'Terza edizione (dal 2021)'
  };
  const COLORI = [['rosso', '#c8321f'], ['blu', '#1f63c0'], ['verde', '#2f8a3a'], ['giallo', '#e8b90c'], ['nero', '#26262b'], ['rosa', '#e0709c']];

  const CATALOGO = [
    { id: 'base', nome: 'Gioco base', gruppo: 'Base', moduli: [
      { id: 'base', nome: 'Tessere e meeple', tess: 72, g: [[7, 'meeple da giocare'], [1, 'meeple sul segnapunti']], regole: [
        ['prep', 'Metti la tessera iniziale al centro e mescola le altre coperte. Ognuno tiene 7 meeple e ne mette 1 sullo zero del segnapunti.'],
        ['tessera', 'Pesca una tessera e affiancala ad almeno un\'altra: strade, città e campi devono combaciare. Se non entra da nessuna parte, scartala e pescane un\'altra.'],
        ['meeple', 'Puoi mettere 1 meeple sulla tessera appena piazzata: strada, città, monastero o campo. La zona non deve avere già meeple, nemmeno tuoi.'],
        ['punti', 'Strada completa: 1 punto per tessera.'],
        ['punti', 'Città completa: 2 punti per tessera e 2 per ogni stemma.'],
        ['punti', 'Monastero circondato da 8 tessere: 9 punti.'],
        ['punti', 'Vince la zona chi ha più meeple. In parità, tutti prendono i punti pieni. I meeple della zona completata tornano ai proprietari.'],
        ['fine', 'Si finisce quando è stata piazzata l\'ultima tessera. Strada incompleta: 1 per tessera. Città incompleta: 1 per tessera e 1 per stemma. Monastero: 1 più 1 per ogni tessera intorno.'],
        ['fine', 'Campo: 3 punti per ogni città completa che tocca. I contadini restano sul campo fino a qui.'] ] } ] },
    { id: 'fiume', nome: 'Il Fiume', gruppo: 'Big Box', moduli: [
      { id: 'fiume', nome: 'Tessere fiume', tess: 12, regole: [
        ['prep', 'Il fiume sostituisce la tessera iniziale: parti dalla sorgente, tieni da parte il lago e mescola le altre tessere fiume a parte. Si piazzano per prime, poi si chiude con il lago.'],
        ['tessera', 'Il fiume deve continuare e non può fare due curve di fila nella stessa direzione.'],
        ['meeple', 'Sul fiume non si mettono meeple. Sulle altre zone della tessera sì.'] ] } ] },
    { id: 'abate', nome: 'L\'Abate', gruppo: 'Big Box', moduli: [
      { id: 'abate', nome: 'Abate e giardini', tess: 0, g: [[1, 'abate']], regole: [
        ['meeple', 'L\'abate va solo su un monastero o su un giardino. Il giardino fa punti come un monastero, ma accetta solo l\'abate.'],
        ['meeple', 'Se in questo turno non piazzi nessun meeple, puoi riprendere l\'abate e segnare subito i punti che vale in quel momento.'],
        ['fine', 'Abate ancora in gioco: 1 punto più 1 per ogni tessera intorno.'] ] } ] },
    { id: 'locande', nome: '1. Locande e Cattedrali', gruppo: 'Big Box', moduli: [
      { id: 'loc-tess', nome: 'Locande e cattedrali', tess: 18, regole: [
        ['punti', 'Strada completa con almeno una locanda sul lago: 2 punti per tessera invece di 1.'],
        ['punti', 'Città completa con almeno una cattedrale: 3 punti per tessera e 3 per stemma.'],
        ['fine', 'Strade con locanda e città con cattedrale rimaste incomplete valgono 0 punti.'] ] },
      { id: 'loc-grande', nome: 'Meeple grande', tess: 0, g: [[1, 'meeple grande']], regole: [
        ['meeple', 'Il meeple grande si piazza come uno normale, ma vale 2 quando si conta la maggioranza. I punti non raddoppiano.'] ] },
      { id: 'loc-sesto', nome: 'Sesto giocatore', tess: 0, regole: [
        ['prep', 'Aggiunge i pezzi di un sesto colore: si può giocare in 6.'] ] } ] },
    { id: 'mercanti', nome: '2. Mercanti e Costruttori', gruppo: 'Big Box', moduli: [
      { id: 'mer-merci', nome: 'Tessere e merci', tess: 24, c: [[20, 'segnalini merce (9 vino, 6 grano, 5 stoffa)'], [1, 'sacchetto']], regole: [
        ['punti', 'Chi completa una città prende un segnalino per ogni simbolo merce che contiene, anche se la città è di altri o di nessuno.'],
        ['fine', 'Per vino, grano e stoffa: chi ne ha di più prende 10 punti. In parità, 10 a ciascuno.'] ] },
      { id: 'mer-costruttore', nome: 'Costruttore', tess: 0, g: [[1, 'costruttore']], regole: [
        ['meeple', 'Il costruttore si aggiunge a una tua strada o città dove hai già un meeple. Non conta per la maggioranza.'],
        ['tessera', 'Se allunghi la strada o la città con il tuo costruttore, dopo questo giro ne fai subito un altro completo. Massimo un turno extra: non si concatena.'] ] },
      { id: 'mer-maiale', nome: 'Maiale', tess: 0, g: [[1, 'maiale']], regole: [
        ['meeple', 'Il maiale si aggiunge a un campo dove hai già un contadino. Non conta per la maggioranza.'],
        ['fine', 'Se hai la maggioranza del campo, il maiale ti fa prendere 4 punti per città invece di 3.'] ] } ] },
    { id: 'macchine', nome: 'Mini: Macchine volanti', gruppo: 'Big Box', dubbi: 'Valori del dado e zone di atterraggio: controlla il manuale.', moduli: [
      { id: 'macchine', nome: 'Macchine volanti', tess: 8, c: [[1, 'dado volo']], regole: [
        ['meeple', 'Dalla macchina volante puoi lanciare un meeple: tira il dado (da 1 a 3) e vola di tante tessere nella direzione indicata.'],
        ['meeple', 'Atterra su una strada, città o monastero incompleto a tua scelta, anche se già occupato. Non nei campi. Se non c\'è posto, il meeple torna a te.'] ] } ] },
    { id: 'messaggi', nome: 'Mini: I Messaggi', gruppo: 'Big Box', dubbi: 'Alternativa dei 2 punti: controlla il manuale.', moduli: [
      { id: 'messaggi', nome: 'Messaggi', tess: 0, g: [[1, 'messaggera sul segnapunti']], c: [[8, 'tessere messaggio']], regole: [
        ['prep', 'Mescola i messaggi coperti e metti la messaggera sullo zero, accanto all\'altro segnapunti.'],
        ['punti', 'Per ogni punteggio scegli quale dei tuoi due segnapunti avanza: l\'intero valore va a uno solo.'],
        ['punti', 'Se uno dei due si ferma su una casella scura, pesca un messaggio ed eseguilo, oppure prendi 2 punti. Un solo messaggio per punteggio.'],
        ['fine', 'Il tuo totale è la somma dei due segnapunti.'] ] } ] },
    { id: 'traghetti', nome: 'Mini: I Traghetti', gruppo: 'Big Box', dubbi: 'Dettagli sullo spostamento: controlla il manuale.', moduli: [
      { id: 'traghetti', nome: 'Traghetti', tess: 8, c: [[8, 'traghetti']], regole: [
        ['meeple', 'Piazzata una tessera lago, metti un meeple se vuoi, poi un traghetto che collega due delle strade. Le altre finiscono al lago.'],
        ['tessera', 'Se allunghi una strada che porta a un traghetto già in gioco, puoi spostarlo su un altro collegamento della stessa tessera. Ogni traghetto si sposta una volta per turno.'] ] } ] },
    { id: 'oro', nome: 'Mini: Miniere d\'oro', gruppo: 'Big Box', dubbi: 'Fasce di punteggio dei lingotti: controlla il manuale.', moduli: [
      { id: 'oro', nome: 'Miniere d\'oro', tess: 8, c: [[16, 'lingotti']], regole: [
        ['tessera', 'Piazzata una miniera, metti un lingotto su quella tessera e uno su una vicina, anche in diagonale.'],
        ['punti', 'Chi prende i punti di una zona completata raccoglie i lingotti sulle sue tessere. In parità si prendono a turno.'],
        ['fine', 'Da 1 a 3 lingotti: 1 punto l\'uno. Da 4 a 6: 2. Da 7 a 9: 3. Da 10 in su: 4.'] ] } ] },
    { id: 'mago', nome: 'Mini: Mago e Strega', gruppo: 'Big Box', moduli: [
      { id: 'mago', nome: 'Mago e strega', tess: 8, c: [[1, 'mago'], [1, 'strega']], regole: [
        ['tessera', 'Piazzata una tessera magica, devi mettere o spostare il mago o la strega su una strada o città incompleta. Mai tutti e due sulla stessa zona.'],
        ['punti', 'Con il mago: 1 punto in più per ogni tessera della zona. Con la strega: punti dimezzati, arrotondati per eccesso.'],
        ['punti', 'Quando la zona viene completata, la figura esce dal tabellone fino alla prossima tessera magica.'],
        ['fine', 'Mago e strega valgono anche sulle strade e città incomplete.'] ] } ] },
    { id: 'predoni', nome: 'Mini: I Predoni', gruppo: 'Big Box', moduli: [
      { id: 'predoni', nome: 'Predoni', tess: 8, g: [[1, 'predone']], regole: [
        ['tessera', 'Piazzata una tessera predone, metti il tuo predone sul segnapunti, accanto al segnalino di un avversario.'],
        ['punti', 'Quando quel giocatore fa punti, tu ne prendi la metà, arrotondata per eccesso. Lui tiene i suoi. Poi il predone torna a te.'] ] } ] },
    { id: 'cerchi', nome: 'Mini: Cerchi nel grano', gruppo: 'Big Box', moduli: [
      { id: 'cerchi', nome: 'Cerchi nel grano', tess: 6, regole: [
        ['meeple', 'Chi piazza la tessera sceglie per tutti: aggiungere un meeple accanto a uno proprio già in gioco, oppure riprenderne uno.'],
        ['meeple', 'Il simbolo dice quale: forcone = contadino, stemma = cavaliere in città, clava = brigante su strada. Si va in ordine, da chi siede dopo di te.'] ] } ] },
    { id: 'drago', nome: '3. La Principessa e il Drago', gruppo: 'Espansioni grandi', moduli: [
      { id: 'dra-drago', nome: 'Drago (vulcani e tessere drago)', tess: 18, c: [[1, 'drago']], regole: [
        ['tessera', 'Vulcano: il drago si sposta su quella tessera, dove non puoi mettere meeple.'],
        ['tessera', 'Tessera drago: metti l\'eventuale meeple, poi il drago si muove di 6 tessere. A turno ognuno lo sposta di una, mai in diagonale e mai due volte sulla stessa. I meeple che incontra tornano ai proprietari.'],
        ['tessera', 'Se peschi una tessera drago prima di qualunque vulcano, mettila da parte e pescane un\'altra. Rimescolala quando esce un vulcano.'] ] },
      { id: 'dra-fata', nome: 'Fata', tess: 0, c: [[1, 'fata']], regole: [
        ['meeple', 'Se non piazzi meeple, puoi mettere la fata accanto a uno dei tuoi.'],
        ['inizio', 'Se la fata è accanto a un tuo meeple, prendi 1 punto.'],
        ['punti', 'Se fa punti la zona dove la fata è accanto a un tuo meeple, prendi 3 punti in più, anche senza maggioranza.'] ] },
      { id: 'dra-princ', nome: 'Principesse', tess: 6, regole: [
        ['meeple', 'Se allunghi una città con la principessa, puoi mandare via un cavaliere da quella città. In quel caso non piazzi meeple.'] ] },
      { id: 'dra-port', nome: 'Portali magici', tess: 6, regole: [
        ['meeple', 'Dal portale puoi piazzare il meeple su qualunque tessera, in una zona incompleta e libera.'] ] } ] },
    { id: 'torre', nome: '4. La Torre', gruppo: 'Espansioni grandi', dubbi: 'Piani per giocatore e riscatto di 3 punti: controlla il manuale.', moduli: [
      { id: 'torre', nome: 'Torri', tess: 18, c: [[30, 'piani di torre'], [1, 'torre portatessere']], regole: [
        ['prep', 'Dividi i piani di torre: 10 a testa in 2, 9 in 3, 7 in 4, 6 in 5, 5 in 6.'],
        ['meeple', 'Invece di piazzare un meeple, puoi aggiungere un piano a una torre e catturarne uno: sulla torre o in linea retta, fino a tante tessere quanti sono i piani.'],
        ['meeple', 'Oppure metti un meeple in cima a una torre: da quel momento è chiusa.'],
        ['meeple', 'Due giocatori con un prigioniero a testa l\'uno dell\'altro li scambiano subito. Altrimenti, nel tuo turno, riscatti un meeple pagando 3 punti a chi lo tiene.'] ] } ] },
    { id: 'abbazia', nome: '5. Abbazie e Borgomastri', gruppo: 'Espansioni grandi', moduli: [
      { id: 'abb-tess', nome: 'Tessere terreno', tess: 12, regole: [] },
      { id: 'abb-abb', nome: 'Abbazie', tess: 0, g: [[1, 'tessera abbazia']], regole: [
        ['tessera', 'Invece di pescare, puoi mettere la tua abbazia in un buco con tessere sui 4 lati. Chiude tutte le zone che tocca e fa punti come un monastero.'] ] },
      { id: 'abb-borgo', nome: 'Borgomastro', tess: 0, g: [[1, 'borgomastro']], regole: [
        ['meeple', 'Il borgomastro va solo in città. Per la maggioranza vale quanto gli stemmi della città: senza stemmi vale 0.'] ] },
      { id: 'abb-carro', nome: 'Carro', tess: 0, g: [[1, 'carro']], regole: [
        ['meeple', 'Il carro va su strade, città o monasteri come un meeple normale, non nei campi.'],
        ['punti', 'Dopo i punti, invece di riprenderlo puoi spostarlo su una zona vicina, incompleta e libera.'] ] },
      { id: 'abb-fien', nome: 'Fienile', tess: 0, g: [[1, 'fienile']], regole: [
        ['meeple', 'Il fienile va dove si toccano gli angoli di 4 tessere, tutti campo. Quel campo non deve avere altri fienili.'],
        ['punti', 'Appena c\'è un fienile, i contadini di quel campo fanno punti e tornano a casa: 3 per città completa. Se altri contadini si collegano più tardi, fanno 1 per città.'],
        ['fine', 'Fienile: 4 punti per ogni città completa che tocca il campo.'] ] } ] },
    { id: 'conte', nome: '6. Conte, Re e Predone', gruppo: 'Espansioni grandi', dubbi: 'Conte ed eretici: controlla il manuale.', moduli: [
      { id: 'con-conte', nome: 'Conte e città di Carcassonne', tess: 0, c: [[1, 'conte'], [2, 'tessere grandi della città']], regole: [
        ['prep', 'La città di Carcassonne è il punto di partenza. Il conte sta nel castello.'],
        ['punti', 'Se con la tua tessera fai fare punti ad altri e tu non ne prendi, puoi mettere un meeple in un quartiere di Carcassonne e poi spostare il conte.'],
        ['punti', 'Prima di assegnare una zona, puoi spostarci i meeple dal quartiere giusto: castello per le città, fabbro per le strade, cattedrale per i monasteri, mercato per i campi (a fine partita). Il quartiere con il conte è bloccato.'] ] },
      { id: 'con-re', nome: 'Re e predone', tess: 5, c: [[1, 'tessera re'], [1, 'tessera predone']], regole: [
        ['punti', 'Chi completa la città più grande finora prende il re. Chi completa la strada più lunga finora prende il predone. Passano di mano quando vengono superate.'],
        ['fine', 'Re: 1 punto per ogni città completa sul tabellone. Predone: 1 punto per ogni strada completa.'] ] },
      { id: 'con-sant', nome: 'Santuari ed eretici', tess: 5, regole: [
        ['meeple', 'Il santuario funziona come un monastero. Se è vicino a un monastero occupato, anche in diagonale, parte una sfida.'],
        ['punti', 'Nella sfida, chi completa per primo prende 9 punti e l\'altro 0.'] ] },
      { id: 'con-fiume', nome: 'Fiume II', tess: 12, regole: [
        ['prep', 'Si gioca come Il Fiume, prima di tutte le altre tessere. Con una biforcazione, si completano entrambi i rami.'] ] } ] },
    { id: 'catapulta', nome: '7. La Catapulta', gruppo: 'Altre edizioni', ed: 'c1', dubbi: 'Uscita solo nella prima edizione. Per le regole usa il manuale.', moduli: [
      { id: 'catapulta', nome: 'Catapulta', tess: 12, c: [[1, 'catapulta']], regole: [
        ['tessera', 'Quando esce una tessera fiera, si sceglie una prova con la catapulta e si lanciano i segnalini. Le prove sono sul manuale.'] ] } ] },
    { id: 'ponti', nome: '8. Bazar, Ponti e Castelli', gruppo: 'Espansioni grandi', dubbi: 'Numero di pezzi a testa e dettagli dell\'asta: controlla il manuale.', moduli: [
      { id: 'pon-ponti', nome: 'Ponti', tess: 4, c: [[12, 'ponti']], regole: [
        ['prep', 'Ponti: 3 a testa fino a 4 giocatori, 2 a testa in 5 o 6.'],
        ['tessera', 'Un ponte porta una strada sopra la tessera appena piazzata o una accanto. Non separa campi né città e conta come strada.'] ] },
      { id: 'pon-cast', nome: 'Castelli', tess: 0, c: [[12, 'castelli']], regole: [
        ['prep', 'Castelli: 3 a testa fino a 4 giocatori, 2 a testa in 5 o 6.'],
        ['punti', 'Se completi una città di 2 sole tessere, puoi farne un castello invece di prendere i punti. Il meeple resta lì.'],
        ['punti', 'Il castello prende i punti della prima zona completata dopo nelle tessere vicine, una volta sola.'],
        ['fine', 'Nei campi, un castello vale 4 punti invece di 3.'] ] },
      { id: 'pon-bazar', nome: 'Bazar', tess: 8, regole: [
        ['punti', 'A fine turno, con una tessera bazar, scopri tante tessere quanti sono i giocatori. Chi siede dopo di te ne sceglie una e apre l\'asta: un\'offerta in punti a testa.'],
        ['punti', 'Chi ha aperto l\'asta decide: compra, pagando l\'offerta più alta a chi l\'ha fatta, oppure vende e incassa quei punti. Ognuno finisce con una tessera, poi le piazzate in ordine. Durante questo giro non partono altri bazar.'] ] } ] },
    { id: 'pecore', nome: '9. Pecore e Colline', gruppo: 'Espansioni grandi', dubbi: 'Dettagli su pastore, stalla e lupo: controlla il manuale.', moduli: [
      { id: 'pec-tess', nome: 'Colline e vigne', tess: 18, regole: [
        ['tessera', 'Collina: mettici sotto una tessera pescata coperta, senza guardarla.'],
        ['punti', 'Se c\'è parità per una zona, vince chi ha un meeple su una collina.'],
        ['punti', 'Monastero completo: 3 punti in più per ogni vigna nelle 8 tessere intorno.'] ] },
      { id: 'pec-past', nome: 'Pastori e greggi', tess: 0, g: [[1, 'pastore']], c: [[18, 'segnalini pecora e lupo'], [1, 'sacchetto']], regole: [
        ['meeple', 'Il pastore va in un campo senza altre figure. Pesca subito un segnalino dal sacchetto.'],
        ['punti', 'Quando allunghi il campo del tuo pastore scegli: pescare un altro segnalino, oppure portare il gregge alla stalla.'],
        ['punti', 'Alla stalla: 1 punto per pecora, contando tutte quelle del campo, e il pastore torna a te. Se peschi il lupo, il gregge e i pastori di quel campo se ne vanno senza punti.'],
        ['fine', 'I greggi ancora nei campi non danno punti.'] ] } ] },
    { id: 'circo', nome: '10. Il Circo', gruppo: 'Espansioni grandi', dubbi: 'Valori degli animali: controlla i segnalini.', moduli: [
      { id: 'cir-circo', nome: 'Tendone e animali', tess: 12, c: [[1, 'tendone'], [16, 'segnalini animale']], regole: [
        ['tessera', 'Piazzata una tessera circo, prima fa punti il circo precedente. Poi metti un animale coperto sulla nuova e sopra il tendone.'],
        ['punti', 'Scopri l\'animale: ognuno prende il suo valore (da 1 a 7) per ogni proprio meeple sulla tessera e nelle 8 intorno. I meeple restano dove sono.'],
        ['fine', 'L\'ultimo circo in gioco fa punti allo stesso modo.'] ] },
      { id: 'cir-acro', nome: 'Acrobati', tess: 8, regole: [
        ['meeple', 'Sulla tessera acrobati, o se la tua tessera le sta vicino, puoi mettere un meeple nella piramide: due alla base e uno in cima.'],
        ['punti', 'Con la piramide completa, chi vuole la fa segnare al posto di piazzare un meeple: 5 punti per ogni meeple, a ciascun proprietario.'],
        ['fine', 'Le piramidi incomplete danno comunque 5 punti per meeple.'] ] },
      { id: 'cir-dir', nome: 'Direttore del circo', tess: 0, g: [[1, 'direttore del circo']], regole: [
        ['meeple', 'Il direttore si piazza come un meeple normale, ma non può fare l\'acrobata.'],
        ['punti', 'Quando la sua zona fa punti, prendi 2 punti in più per ogni tessera circo o acrobati sotto di lui e nelle 8 intorno.'] ] } ] },
    { id: 'nebbie', nome: 'Nebbie su Carcassonne', gruppo: 'Altre edizioni', ed: 'c3', dubbi: 'Le fonti trovate non concordano sui fantasmi. Castelli e cimiteri qui non ci sono: usa il manuale.', moduli: [
      { id: 'nebbie', nome: 'Nebbie e fantasmi (versione competitiva)', tess: 60, c: [[15, 'fantasmi']], regole: [
        ['prep', 'Mescola le 60 tessere con quelle del gioco base e metti i 15 fantasmi accanto al segnapunti. La campagna cooperativa si gioca invece da sola.'],
        ['tessera', 'Se allunghi un banco di nebbia, metti un fantasma accanto al meeple di un avversario. Al terzo fantasma, quel meeple torna al proprietario.'],
        ['punti', 'Ogni fantasma accanto a un meeple che fa punti toglie 2 punti.'] ] } ] }
  ];

  // Casi che nascono solo quando i moduli elencati sono tutti in gioco.
  const INCROCI = [
    [['loc-tess', 'mago'], 'Mago su strada con locanda o città con cattedrale: prima il valore pieno per tessera, poi 1 punto in più per tessera.'],
    [['mer-maiale', 'abb-fien'], 'Il maiale conta per i contadini quando arriva un fienile (4 punti per città), ma non aumenta i punti del fienile.'],
    [['loc-grande', 'abb-borgo'], 'Il meeple grande vale sempre 2; il borgomastro vale quanto gli stemmi. In una città con pochi stemmi conviene il grande.'],
    [['dra-drago', 'dra-fata'], 'Il drago non può entrare nella tessera della fata: i meeple lì sono al sicuro.'],
    [['predoni', 'messaggi'], 'Prima si risolvono i predoni, poi i messaggi. I punti dei messaggi non si rubano.'],
    [['macchine', 'pon-cast'], 'Con la macchina volante non si atterra su un castello.'],
    [['macchine', 'abb-fien'], 'Con la macchina volante non si atterra su un fienile.'],
    [['fiume', 'con-fiume'], 'Due fiumi insieme: usa una sola sorgente e un solo lago per ramo, oppure scegline uno.'],
    [['fiume', 'con-conte'], 'Fiume e città di Carcassonne sono entrambi una partenza: accordatevi prima su dove inizia il fiume.'],
    [['pon-cast', 'abb-fien'], 'A fine partita il fienile prende 5 punti per ogni castello che tocca il campo.']
  ];

  const NOTE_ED = {
    c1: 'Prima edizione: disegni diversi e, in alcune scatole, contenuto e punteggi diversi. Prima di mescolarla, confronta i dorsi delle tessere e usa il manuale di quella scatola.',
    c3: 'Terza edizione: disegni diversi e qualche regola rivista. Prima di mescolarla, confronta i dorsi delle tessere e il manuale.'
  };

  root.CARCA = { FASI, EDIZIONI, COLORI, CATALOGO, INCROCI, NOTE_ED };
})(typeof window !== 'undefined' ? window : globalThis);
