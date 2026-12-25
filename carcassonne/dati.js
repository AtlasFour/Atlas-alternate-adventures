// Catalogo: ogni espansione ha dei moduli attivabili uno per uno.
// tess = tessere mescolate nel mazzo; g = pezzi per giocatore; c = pezzi comuni.
// regole: [fase, testo, seNon]: con seNon la regola sparisce se uno di quei moduli è in gioco.
// Fasi: prep, inizio, tessera, meeple, punti, fine.
// dubbi = cosa non è stato confermato sul manuale. Le altre regole vengono dai manuali in MANUALI.
(function (root) {
  const FASI = {
    prep: 'Preparazione', inizio: 'Inizio turno', tessera: '1. Piazza la tessera',
    meeple: '2. Piazza un meeple', punti: '3. Calcola i punti', fine: 'Fine partita'
  };
  const EDIZIONI = {
    c1: 'Prima edizione', c2: 'Edizione 2017', c3: 'Edizione 2025'
  };
  const COLORI = [['rosso', '#c8321f'], ['blu', '#1f63c0'], ['verde', '#2f8a3a'], ['giallo', '#e8b90c'], ['nero', '#26262b'], ['rosa', '#e0709c']];

  const CATALOGO = [
    { id: 'base', nome: 'Gioco base', gruppo: 'Base', moduli: [
      { id: 'base', nome: 'Gioco base', tess: 72, g: [[7, 'meeple da giocare'], [1, 'meeple sul segnapunti']], regole: [
        ['prep', 'Metti la tessera iniziale al centro.', ['fiume', 'con-fiume', 'con-conte', 'nebbie', 'te-tornei', 'as-assedio']],
        ['prep', 'Mescola le tessere coperte. Ognuno prende 8 meeple: 7 da giocare e 1 sullo zero del segnapunti.'],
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
        ['prep', 'Rimetti nella scatola la tessera iniziale. Parti dalla sorgente, mescola le altre tessere fiume e metti il lago in fondo. Il fiume si piazza per intero prima delle altre tessere.'],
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
      { id: 'mer-merci', nome: 'Merci', tess: 24, c: [[20, 'segnalini merce (9 vino, 6 grano, 5 stoffa)'], [1, 'sacchetto']], regole: [
        ['punti', 'Chi completa una città prende un segnalino per ogni simbolo merce che contiene, anche se la città è di altri o di nessuno.'],
        ['fine', 'Per vino, grano e stoffa: chi ne ha di più prende 10 punti. In parità, 10 a ciascuno. Li calcola «Fine partita».'] ] },
      { id: 'mer-costruttore', nome: 'Costruttore', tess: 0, g: [[1, 'costruttore']], regole: [
        ['meeple', 'Il costruttore si aggiunge a una tua strada o città dove hai già un meeple. Non conta per la maggioranza.'],
        ['tessera', 'Se allunghi la strada o la città con il tuo costruttore, dopo questo giro ne fai subito un altro completo. Massimo un turno extra: non si concatena.'] ] },
      { id: 'mer-maiale', nome: 'Maiale', tess: 0, g: [[1, 'maiale']], regole: [
        ['meeple', 'Il maiale si aggiunge a un campo dove hai già un contadino. Non conta per la maggioranza.'],
        ['fine', 'Se hai la maggioranza del campo, il maiale ti fa prendere 4 punti per città invece di 3.'] ] } ] },
    { id: 'macchine', nome: 'Macchine volanti', gruppo: 'Big Box', moduli: [
      { id: 'macchine', nome: 'Macchine volanti', tess: 8, c: [[1, 'dado volo']], regole: [
        ['meeple', 'Dalla macchina volante puoi lanciare un meeple: tira il dado (da 1 a 3) e vola di tante tessere nella direzione indicata.'],
        ['meeple', 'Atterra su una strada, città o monastero incompleto a tua scelta, anche se già occupato. Non nei campi. Se non c\'è posto, il meeple torna a te.'] ] } ] },
    { id: 'messaggi', nome: 'I Messaggi', gruppo: 'Big Box', moduli: [
      { id: 'messaggi', nome: 'Messaggi', tess: 0, g: [[1, 'messaggera sul segnapunti']], c: [[8, 'tessere messaggio']], regole: [
        ['prep', 'Mescola i messaggi coperti e metti la messaggera sullo zero, accanto all\'altro segnapunti.'],
        ['punti', 'Per ogni punteggio scegli quale dei tuoi due segnapunti avanza: l\'intero valore va a uno solo.'],
        ['punti', 'Se nel tuo turno la figura si ferma sullo 0 o su un multiplo di 5, pesca un messaggio: fai quello che dice, oppure prendi 2 punti. Non peschi se lì c\'è già una figura di un altro.'],
        ['punti', 'Un solo messaggio per turno. Se però ti fermi su una di quelle caselle con i punti di un messaggio, ne peschi un secondo.'],
        ['fine', 'Prima dei punti finali somma i due segnapunti. Da lì in poi non si pescano messaggi.'] ] } ] },
    { id: 'traghetti', nome: 'I Traghetti', gruppo: 'Big Box', moduli: [
      { id: 'traghetti', nome: 'Traghetti', tess: 8, c: [[8, 'traghetti']], regole: [
        ['meeple', 'Piazzata una tessera lago, metti un meeple se vuoi, poi un traghetto che collega due delle strade. Le altre finiscono al lago.'],
        ['tessera', 'Se allunghi una strada che ha già un traghetto, puoi girarlo su un altro collegamento della sua tessera. Vale solo per il più vicino, uno per ogni direzione in cui allunghi, e una volta per turno.'] ] } ] },
    { id: 'oro', nome: 'Miniere d\'oro', gruppo: 'Big Box', moduli: [
      { id: 'oro', nome: 'Miniere d\'oro', tess: 8, c: [[16, 'lingotti']], regole: [
        ['tessera', 'Piazzata una miniera, metti un lingotto su quella tessera e uno su una vicina, anche in diagonale.'],
        ['punti', 'Chi prende i punti di una zona completata raccoglie i lingotti sulle sue tessere. In parità si prendono uno alla volta, a partire da chi è di turno.'],
        ['fine', 'Da 1 a 3 lingotti: 1 punto l\'uno. Da 4 a 6: 2. Da 7 a 9: 3. Da 10 in su: 4.'] ] } ] },
    { id: 'mago', nome: 'Mago e Strega', gruppo: 'Big Box', moduli: [
      { id: 'mago', nome: 'Mago e strega', tess: 8, c: [[1, 'mago'], [1, 'strega']], regole: [
        ['tessera', 'Piazzata una tessera magica, devi mettere o spostare il mago o la strega su una strada o città incompleta. Mai tutti e due sulla stessa zona.'],
        ['tessera', 'Se non c\'è una zona adatta, togline uno dal tavolo.'],
        ['punti', 'Con il mago: 1 punto in più per ogni tessera della zona. Con la strega: punti dimezzati, arrotondati per eccesso.'],
        ['punti', 'Quando la zona viene completata, la figura esce dal tabellone fino alla prossima tessera magica.'],
        ['fine', 'Mago e strega valgono anche sulle strade e città incomplete.'] ] } ] },
    { id: 'predoni', nome: 'I Predoni', gruppo: 'Big Box', moduli: [
      { id: 'predoni', nome: 'Predoni', tess: 8, g: [[1, 'predone']], regole: [
        ['tessera', 'Piazzata una tessera predone, metti il tuo predone sul segnapunti, accanto al segnalino di un avversario. Se è già lì, puoi spostarlo. Poi, in ordine di turno, mettono il predone anche gli altri.'],
        ['punti', 'Quando quel giocatore fa punti, tu ne prendi la metà, arrotondata per eccesso. Lui tiene i suoi. Poi il predone torna a te. Non puoi rinunciare per aspettare un colpo migliore.'],
        ['punti', 'I punti rubati non si possono rubare: se la figura si muove per quello, il predone la segue.'],
        ['fine', 'Se il tuo predone è ancora sul segnapunti, prendi 3 punti.'] ] } ] },
    { id: 'cerchi', nome: 'Cerchi nel grano', gruppo: 'Big Box', moduli: [
      { id: 'cerchi', nome: 'Cerchi nel grano', tess: 6, regole: [
        ['punti', 'Finito il turno, chi ha piazzato la tessera sceglie per tutti: aggiungere un meeple accanto a uno proprio già in gioco, oppure riprenderne uno.'],
        ['punti', 'Il simbolo dice quale: forcone = contadino, stemma = cavaliere in città, clava = brigante su strada. Comincia chi siede dopo di te, tu sei l\'ultimo. Chi non ha quel tipo di meeple salta.'] ] } ] },
    { id: 'drago', nome: '3. La Principessa e il Drago', gruppo: 'Espansioni grandi', moduli: [
      { id: 'dra-drago', nome: 'Drago e vulcani', tess: 18, c: [[1, 'drago']], regole: [
        ['tessera', 'Vulcano: il drago si sposta su quella tessera, dove non puoi mettere meeple. Puoi però spostare la fata.'],
        ['tessera', 'Tessera drago: metti l\'eventuale meeple, poi il drago si muove di 6 tessere. A turno ognuno lo sposta di una, mai in diagonale e mai due volte sulla stessa. I meeple che incontra tornano ai proprietari.'],
        ['tessera', 'Se peschi una tessera drago prima di qualunque vulcano, mettila da parte e pescane un\'altra. Rimescolala quando esce un vulcano.'] ] },
      { id: 'dra-fata', nome: 'Fata', tess: 0, c: [[1, 'fata']], regole: [
        ['meeple', 'Se non piazzi meeple, puoi mettere la fata accanto a uno dei tuoi. Resta lì anche quando il meeple torna a casa.'],
        ['inizio', 'Se la fata è accanto a un tuo meeple, prendi 1 punto.'],
        ['punti', 'Se fa punti la zona dove la fata è accanto a un tuo meeple, prendi 3 punti in più, anche senza maggioranza.'] ] },
      { id: 'dra-princ', nome: 'Principesse', tess: 6, regole: [
        ['meeple', 'Se allunghi una città con la principessa, puoi mandare via un cavaliere da quella città. In quel caso non piazzi meeple.'] ] },
      { id: 'dra-port', nome: 'Portali magici', tess: 6, regole: [
        ['meeple', 'Dal portale puoi piazzare il meeple su qualunque tessera, in una zona incompleta e libera.'] ] } ] },
    { id: 'torre', nome: '4. La Torre', gruppo: 'Espansioni grandi', moduli: [
      { id: 'torre', nome: 'Torri', tess: 18, c: [[30, 'piani di torre, da dividere'], [1, 'torre portatessere']], regole: [
        ['prep', 'Dividi i piani di torre: 10 a testa in 2, 9 in 3, 7 in 4, 6 in 5, 5 in 6.'],
        ['meeple', 'Invece di piazzare un meeple, puoi aggiungere un piano a una torre e catturarne uno: sulla torre o in linea retta, fino a tante tessere quanti sono i piani.'],
        ['meeple', 'Oppure metti un meeple in cima a una torre: da quel momento è chiusa e lui resta lì fino alla fine, se nessuno lo cattura.'],
        ['meeple', 'Due giocatori con un prigioniero a testa l\'uno dell\'altro li scambiano subito. Altrimenti, nel tuo turno, puoi riscattare un meeple pagando 3 punti a chi lo tiene, se li hai.'] ] } ] },
    { id: 'abbazia', nome: '5. Abbazie e Borgomastri', gruppo: 'Espansioni grandi', moduli: [
      { id: 'abb-tess', nome: 'Tessere in più', tess: 12, regole: [] },
      { id: 'abb-abb', nome: 'Abbazie', tess: 0, g: [[1, 'tessera abbazia']], regole: [
        ['tessera', 'Invece di pescare, puoi mettere la tua abbazia in un buco con tessere sui 4 lati. Chiude tutte le zone che tocca e fa punti come un monastero. Puoi metterci un meeple.'] ] },
      { id: 'abb-borgo', nome: 'Borgomastro', tess: 0, g: [[1, 'borgomastro']], regole: [
        ['meeple', 'Il borgomastro va solo in una città senza altri meeple. Per la maggioranza vale quanto gli stemmi della città: senza stemmi vale 0.'] ] },
      { id: 'abb-carro', nome: 'Carro', tess: 0, g: [[1, 'carro']], regole: [
        ['meeple', 'Il carro va su strade, città o monasteri come un meeple normale, non nei campi.'],
        ['punti', 'Dopo i punti, invece di riprenderlo puoi spostarlo su una zona incompleta e libera della stessa tessera o di una vicina, anche in diagonale.'] ] },
      { id: 'abb-fien', nome: 'Fienile', tess: 0, g: [[1, 'fienile']], regole: [
        ['meeple', 'Il fienile va dove si toccano gli angoli di 4 tessere, tutti campo. Quel campo può avere contadini, ma non un altro fienile.'],
        ['punti', 'Appena c\'è un fienile, i contadini di quel campo fanno punti e tornano a casa: 3 per città completa. Se altri contadini si collegano più tardi, fanno 1 per città.'],
        ['fine', 'Fienile: 4 punti per ogni città completa che tocca il campo.'] ] } ] },
    { id: 'conte', nome: '6. Conte, Re e Predone', gruppo: 'Espansioni grandi', moduli: [
      { id: 'con-conte', nome: 'Conte di Carcassonne', tess: 0, c: [[1, 'conte'], [2, 'tessere grandi della città']], regole: [
        ['prep', 'La città di Carcassonne sostituisce la tessera iniziale. Il conte parte dal castello.'],
        ['punti', 'Se con la tua tessera fai fare punti ad altri e tu non ne prendi, puoi mettere un meeple in un quartiere di Carcassonne, anche dove c\'è il conte, e poi spostare il conte. Uno solo per turno.'],
        ['punti', 'Prima di assegnare una zona, puoi spostarci i meeple dal quartiere giusto: castello per le città, fabbro per le strade, cattedrale per i monasteri, mercato per i campi (a fine partita). Il quartiere con il conte è bloccato.'],
        ['fine', 'Nel suo campo, Carcassonne vale come una città completa: 3 punti.'] ] },
      { id: 'con-re', nome: 'Re e predone', tess: 5, c: [[1, 'tessera re'], [1, 'tessera predone']], regole: [
        ['punti', 'Chi completa la città più grande finora prende il re. Chi completa la strada più lunga finora prende il predone. Passano di mano quando vengono superate.'],
        ['fine', 'Re: 1 punto per ogni città completa sul tabellone. Predone: 1 punto per ogni strada completa.'] ] },
      { id: 'con-sant', nome: 'Santuari ed eretici', tess: 5, regole: [
        ['meeple', 'Il santuario funziona come un monastero. Se è vicino a un monastero occupato, anche in diagonale, parte una sfida. Un santuario non può toccare più di un monastero, e viceversa.'],
        ['punti', 'Nella sfida, chi completa per primo prende 9 punti e l\'altro 0. Se si completano insieme, 9 a entrambi.'],
        ['fine', 'Le sfide non finite si ignorano: ognuno prende i punti della sua zona incompleta.'] ] },
      { id: 'con-fiume', nome: 'Fiume II', tess: 12, regole: [
        ['prep', 'Rimetti nella scatola la tessera iniziale. Parti dalla sorgente, gioca subito la biforcazione, mescola le altre tessere fiume e metti il lago in fondo. I due rami non si possono ricongiungere.'],
        ['tessera', 'Sul lago con il vulcano non si mettono meeple. Chi lo piazza gioca subito un altro turno con una tessera normale.'],
        ['fine', 'Il porcile aggiunge 1 punto per ogni città completa del suo campo, e si somma al maiale. Vale solo se giocate con Mercanti e Costruttori.'] ] } ] },
    { id: 'catapulta', nome: '7. La Catapulta', gruppo: 'Altre edizioni', ed: 'c1', moduli: [
      { id: 'catapulta', nome: 'Catapulta', tess: 12, g: [[4, 'segnalini catapulta (uno per tipo)']], c: [[1, 'catapulta'], [1, 'asta per misurare']], regole: [
        ['punti', 'Hai pescato una tessera fiera? Finisci il turno, poi scegli un tuo segnalino e lancialo con la catapulta. In senso orario gli altri lanciano lo stesso tipo, un tiro a testa. Alla fine ognuno riprende il suo.'],
        ['punti', 'Abbattere: ogni meeple toccato dal segnalino torna al proprietario, anche i tuoi e anche quelli urtati da un altro meeple.'],
        ['punti', 'Sedurre: se il segnalino si ferma sulle tessere, puoi scambiare il meeple avversario più vicino con uno dei tuoi, dalla riserva o dal tavolo.'],
        ['punti', 'Bersaglio: chi si ferma più vicino alla tessera fiera prende 5 punti. In parità, 5 a tutti.'],
        ['punti', 'Presa: metti l\'asta a metà strada tra te e chi siede alla tua sinistra e lancia oltre l\'asta. Se l\'altro prende il segnalino, o il tiro è corto, 5 punti a lui. Se non lo prende o lo tocca soltanto, 5 a te. Poi tocca a lui lanciare, finché hanno lanciato tutti.'] ] } ] },
    { id: 'ponti', nome: '8. Bazar, Ponti e Castelli', gruppo: 'Espansioni grandi', moduli: [
      { id: 'pon-ponti', nome: 'Ponti', tess: 4, c: [[12, 'ponti, da dividere']], regole: [
        ['prep', 'Ponti: 3 a testa fino a 4 giocatori, 2 a testa in 5 o 6.'],
        ['tessera', 'Un ponte porta una strada sopra la tessera appena piazzata o una accanto. Le due estremità devono poggiare su un campo. Non separa campi né città, conta come strada, e su ogni tessera ce ne sta uno solo.'],
        ['meeple', 'Se il ponte è sulla tessera appena piazzata, puoi metterci un meeple come su una strada.'] ] },
      { id: 'pon-cast', nome: 'Castelli', tess: 0, c: [[12, 'castelli, da dividere']], regole: [
        ['prep', 'Castelli: 3 a testa fino a 4 giocatori, 2 a testa in 5 o 6.'],
        ['punti', 'Se completi una città di 2 sole tessere, puoi farne un castello invece di prendere i punti. Il meeple resta lì.'],
        ['punti', 'Il castello prende gli stessi punti della prima zona completata nelle 6 tessere vicine (le sue 2 e le 2 per lato), anche se è di altri o di nessuno. Vale una volta sola, poi il meeple torna a te.'],
        ['fine', 'Nei campi, un castello vale 4 punti invece di 3. Un castello che non ha ancora fatto punti non ne dà.'] ] },
      { id: 'pon-bazar', nome: 'Bazar', tess: 8, regole: [
        ['punti', 'A fine turno, con una tessera bazar, scopri tante tessere quanti sono i giocatori. Chi siede dopo di te ne sceglie una e apre l\'asta: un\'offerta in punti a testa.'],
        ['punti', 'Chi ha aperto l\'asta decide: compra, pagando l\'offerta più alta a chi l\'ha fatta, oppure vende e incassa quei punti. Chi ha preso una tessera esce dall\'asta; l\'ultima è gratis. Poi le piazzate in ordine e da queste non partono altri bazar.'],
        ['punti', 'Niente asta se restano meno tessere dei giocatori. Si può offrire più di quello che si ha e finire sotto zero. Se offre solo chi ha scelto la tessera, paga e nessuno incassa.'],
        ['punti', 'Variante veloce: niente asta, ognuno sceglie una tessera a partire da chi siede dopo di te e la piazza subito.'] ] } ] },
    { id: 'pecore', nome: '9. Pecore e Colline', gruppo: 'Espansioni grandi', moduli: [
      { id: 'pec-tess', nome: 'Colline e vigne', tess: 18, regole: [
        ['tessera', 'Collina: mettici sotto una tessera pescata coperta, senza guardarla.'],
        ['punti', 'In parità, vince chi in quella zona ha un meeple su una tessera collina. Vale anche a fine partita.'],
        ['punti', 'Monastero completo: 3 punti in più per ogni vigna nelle 8 tessere intorno.'] ] },
      { id: 'pec-past', nome: 'Pastori e greggi', tess: 0, g: [[1, 'pastore']], c: [[18, 'segnalini pecora e lupo'], [1, 'sacchetto']], regole: [
        ['meeple', 'Il pastore va in un campo senza altri pastori; i contadini non danno fastidio. Pesca subito un segnalino: se è il lupo, il pastore torna da te.'],
        ['punti', 'Quando allunghi il campo del tuo pastore scegli: pescare un altro segnalino, oppure portare il gregge alla stalla. Se il campo si chiude, il gregge va alla stalla da solo.'],
        ['punti', 'Alla stalla: 1 punto per pecora, contando tutte quelle del campo. I punti vanno a ogni pastore presente e i pastori tornano a casa. Se peschi il lupo, il gregge e i pastori di quel campo se ne vanno senza punti.'],
        ['fine', 'I greggi ancora nei campi non danno punti.'] ] } ] },
    { id: 'circo', nome: '10. Il Circo', gruppo: 'Espansioni grandi', moduli: [
      { id: 'cir-circo', nome: 'Tendone e animali', tess: 12, c: [[1, 'tendone'], [16, 'segnalini animale']], regole: [
        ['punti', 'Hai piazzato una tessera circo? Prima i punti normali. Poi mettici sopra un animale coperto, sposta lì il tendone e scopri l\'animale che c\'era sotto.'],
        ['punti', 'Ognuno prende il suo valore per ogni proprio meeple sulla tessera e nelle 8 intorno. I meeple restano dove sono, l\'animale esce dal gioco.'],
        ['punti', 'Valori: pulce 1, scimmia 3, foca 4, orso 5, tigre 6, elefante 7.'],
        ['fine', 'L\'ultimo circo in gioco fa punti allo stesso modo.'] ] },
      { id: 'cir-acro', nome: 'Acrobati', tess: 8, regole: [
        ['meeple', 'Sulla tessera acrobati, o se la tua tessera le sta vicino, puoi mettere un meeple nella piramide: due alla base e uno in cima.'],
        ['punti', 'Dal turno dopo, invece di piazzare un meeple puoi far segnare una piramide completa, anche se non ci sono tuoi meeple: 5 punti per ogni meeple, a ciascun proprietario. Poi i meeple tornano a casa.'],
        ['fine', 'Le piramidi incomplete danno comunque 5 punti per meeple.'] ] },
      { id: 'cir-dir', nome: 'Direttore del circo', tess: 0, g: [[1, 'direttore del circo']], regole: [
        ['meeple', 'Il direttore si piazza come un meeple normale, ma non può fare l\'acrobata.'],
        ['punti', 'Quando la sua zona fa punti, prendi 2 punti in più per ogni tessera circo o acrobati sotto di lui e nelle 8 intorno, anche se la zona non te ne dà. Vale anche a fine partita.'] ] } ] },
    { id: 'locande25', nome: '1. Locande e Cattedrali (2025)', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'lo5-tess', nome: 'Locande e cattedrali', tess: 24, regole: [
        ['prep', 'Una tessera ha il fiume: mettila con quelle del Fiume, o nella scatola se non lo usate.'],
        ['punti', 'Strada completa con almeno una locanda: 2 punti per tessera invece di 1.'],
        ['punti', 'Città completa con almeno una cattedrale: 3 punti per tessera e 3 per stemma.'],
        ['fine', 'Strade con locanda e città con cattedrale rimaste incomplete valgono come le altre: 1 punto per tessera e per stemma. Nella vecchia edizione valevano 0.'] ] },
      { id: 'lo5-grande', nome: 'Meeple grande', tess: 0, g: [[1, 'meeple grande']], regole: [
        ['meeple', 'Il meeple grande si piazza come uno normale, ma vale 2 quando si conta la maggioranza.'] ] },
      { id: 'lo5-sesto', nome: 'Sesto giocatore', tess: 0, regole: [
        ['prep', 'Aggiunge 8 meeple e 1 abate rosa: si può giocare in 6.'] ] } ] },
    { id: 'commercianti25', nome: '2. Commercianti e Costruttori', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'co5-merci', nome: 'Merci', tess: 24, c: [[9, 'segnalini pollo'], [6, 'segnalini grano'], [5, 'segnalini stoffa']], regole: [
        ['prep', 'Una tessera ha il fiume: mettila con quelle del Fiume, o nella scatola se non lo usate.'],
        ['punti', 'Chi completa una città prende un segnalino per ogni simbolo merce al suo interno, anche se i punti vanno ad altri.'],
        ['fine', 'Per ogni merce, chi ha più segnalini prende 10 punti. In parità, 10 a tutti.'] ] },
      { id: 'co5-costr', nome: 'Costruttrice', tess: 0, g: [[1, 'costruttrice']], regole: [
        ['meeple', 'Quando piazzi un brigante o un cavaliere puoi mettergli accanto anche la costruttrice. Non sta mai da sola: se lui torna a casa, torna anche lei.'],
        ['tessera', 'Se allunghi la zona con la tua costruttrice, mettila accanto al mazzo. A fine turno la riprendi e giochi subito un altro turno.'],
        ['punti', 'La costruttrice vale 0 per la maggioranza.'] ] },
      { id: 'co5-maiale', nome: 'Maiale', tess: 0, g: [[1, 'maiale']], regole: [
        ['meeple', 'Quando piazzi un contadino puoi mettergli accanto anche il maiale. Non sta mai da solo.'],
        ['punti', 'Quando si completa una città con almeno uno stemma, tutti i maiali fanno punti, da chi è di turno in senso orario: 3 per ogni città completa che tocca il loro campo. La maggioranza non conta.'],
        ['punti', 'Poi il maiale torna a te e, se vuoi, riprendi anche il suo contadino.'],
        ['fine', 'A fine partita il maiale non dà punti.'] ] } ] },
    { id: 'fata25', nome: '3. La Fata e il Drago', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'fa5-drago', nome: 'Drago', tess: 21, c: [[1, 'drago'], [1, 'sorgente doppia'], [1, 'lago doppio']], regole: [
        ['prep', 'Mescola le 26 tessere nuove con le altre, poi togline 5 a caso dal mazzo, coperte, e rimettile nella scatola.'],
        ['prep', 'Con Il Fiume (consigliato), la sorgente doppia sostituisce quella normale. Il lago normale si mescola con le tessere fiume e si può mettere a una delle due estremità; il lago doppio si piazza per ultimo. Senza Il Fiume, questi pezzi restano nella scatola.'],
        ['tessera', 'Tana del drago: porta lì il drago e giralo. Su questa tessera non si mettono meeple. Vale anche per la tana sul lago doppio, ma sull\'altra metà del lago un meeple può andare.'],
        ['tessera', 'Quando giri il drago, deve guardare una tessera vicina e, se possibile, un meeple in linea retta senza buchi in mezzo. Se ci sono più direzioni, scegli tu.'],
        ['tessera', 'Hai pescato il simbolo del drago? Prima di piazzare la tessera, il drago si muove 2 volte: va dritto fino all\'ultima tessera, manda a casa tutti i meeple dove passa, poi si gira. Se non è sul tavolo, non succede nulla.'] ] },
      { id: 'fa5-fata', nome: 'Fata', tess: 0, c: [[1, 'fata']], regole: [
        ['punti', 'Se in questo turno hai completato una strada o una città che non ti ha dato punti, puoi mettere la fata accanto a un tuo meeple.'],
        ['punti', 'Quando la zona del meeple con la fata fa punti, prendi 3 punti in più, anche se la zona non te ne dà. Poi, se il meeple torna a casa, la fata esce dal tavolo.'],
        ['tessera', 'Se il drago entra nella tessera della fata, il tuo meeple si salva, gli altri no. Il drago si ferma e finisce davanti a te.'],
        ['inizio', 'Se hai il drago davanti, prima di pescare mettilo su una tana a tua scelta e giralo.'],
        ['fine', 'La fata vale 3 punti anche nel conteggio finale.'] ] },
      { id: 'fa5-port', nome: 'Portale magico', tess: 0, regole: [
        ['meeple', 'Con un portale puoi mettere il meeple su qualsiasi tessera, in una zona libera e incompleta, ma non sulle tane del drago. I campi non sono mai completi.'] ] } ] },
    { id: 'torri25', nome: '4. Torri e Ladri', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'tl-torri', nome: 'Torri e ladri', tess: 13, c: [[20, 'piani di torre'], [5, 'tessere torre'], [1, 'torre portatessere (facoltativa)']], regole: [
        ['prep', 'Tieni a parte le 5 tessere torre, coperte. Con Il Fiume, la tessera fiume con la torre va insieme alle altre del fiume; senza, rimettila nella scatola. Mescola il resto nel mazzo.'],
        ['tessera', 'Se piazzi una tessera con le fondamenta, mettici subito 1 piano.'],
        ['tessera', 'Hai pescato un ladro? Prima di piazzare la tessera, aggiungi 1 piano a ogni torre senza guardia, fino a 5 piani. Poi ogni guardia prende i punti scritti sul ladro e torna a casa.'],
        ['tessera', 'Se non c\'è nessuna guardia, i ladri rubano la tessera: mettila scoperta accanto al segnapunti, al posto di quella che c\'era, e piazza una tessera torre. Finite quelle, pesca dal mazzo.'],
        ['tessera', 'Se accanto al segnapunti c\'è una tessera rubata, ogni guardia prende anche i suoi punti. Poi la tessera rubata esce dal gioco.'],
        ['meeple', 'Puoi mettere un meeple normale di guardia su una torre, se la tessera appena piazzata è nel suo raggio: tante tessere in ogni direzione quanti sono i piani. I buchi contano come tessere.'],
        ['meeple', 'Se sulla torre c\'è già una guardia, torna al proprietario. Se è di un altro, lui prende 2 punti.'],
        ['fine', 'Ogni tua guardia su una torre vale 5 punti, più quelli della tessera rubata accanto al segnapunti, se c\'è.'] ] } ] },
    { id: 'messaggeri25', nome: '5. Messaggeri e Sindaci', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'ms-tess', nome: 'Tessere in più', tess: 12, regole: [
        ['prep', 'Una tessera ha il fiume: mettila con quelle del Fiume, o nella scatola se non lo usate.'] ] },
      { id: 'ms-sind', nome: 'Sindaco', tess: 0, g: [[1, 'sindaco']], regole: [
        ['meeple', 'Il sindaco va in una città, anche se è già occupata. Per la maggioranza vale 0.'],
        ['tessera', 'Quando la sua tessera ha tessere su tutti e 4 i lati, puoi sostituire un meeple normale di un avversario in quella città con uno dalla tua riserva. In ogni caso il sindaco torna a te.'],
        ['punti', 'Se la città si completa prima, il sindaco torna a te.'] ] },
      { id: 'ms-muni', nome: 'Municipi', tess: 0, g: [[1, 'tessera municipio']], regole: [
        ['tessera', 'Invece di pescare puoi piazzare il tuo municipio accanto a una tessera qualsiasi: va sempre bene e chiude strade e città su quel lato. Non ci si mettono meeple.'],
        ['tessera', 'I sindaci sulle 4 tessere ai lati del municipio tornano a casa senza usare la loro abilità.'],
        ['punti', 'Il municipio non conta come tessera di strade e città, e non dà punti a monasteri e giardini.'],
        ['fine', 'Finito il mazzo, chi ha ancora il municipio deve piazzarlo. Si chiude quando sono tutti sul tavolo.'] ] },
      { id: 'ms-spav', nome: 'Spaventapasseri', tess: 0, g: [[1, 'spaventapasseri']], regole: [
        ['meeple', 'Lo spaventapasseri va in un campo, anche se è già occupato. In piedi vale 0.'],
        ['tessera', 'Quando la sua tessera ha tessere su tutti e 4 i lati, scegli: sostituirlo con un tuo meeple come contadino, oppure sdraiarlo e lasciarlo lì come contadino. Se no, torna a te.'],
        ['fine', 'Sdraiato vale 1 come un contadino, in piedi vale 0.'] ] },
      { id: 'ms-mess', nome: 'Messaggero', tess: 0, g: [[1, 'messaggero']], regole: [
        ['meeple', 'Il messaggero va su una strada libera e vale 1.'],
        ['punti', 'Dopo i punti della strada completa puoi riprenderlo, oppure spostarlo su una strada o una città incompleta in cui quella strada finisce, anche se è occupata.'] ] } ] },
    { id: 'tornei25', nome: '6. Tornei ed Emblemi', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'te-tornei', nome: 'Tornei ed emblemi', tess: 9, g: [[5, 'emblemi (0, 1, 2, 3, 5)']], c: [[1, 'tessera torneo'], [12, 'tessere premio'], [1, 'corona']], regole: [
        ['prep', 'La tessera torneo sostituisce quella iniziale. Con Il Fiume, invece, si piazza quando esce la prima curva, e la tessera fiume nuova va con le altre del fiume. Senza, rimettila nella scatola.'],
        ['prep', 'Dividi il mazzo in pile e metti le tessere premio coperte in cima a tutte tranne la prima. I premi che avanzano formano l\'ultima pila. La casella di partenza della corona è nella tabella del manuale. Con altre espansioni le pile aumentano: vedi la tabella in fondo alle «Domande e combinazioni».'],
        ['prep', 'Pile di tessere: 6 in due o tre giocatori, 5 in quattro, 4 in cinque, 3 in sei. Premi su ogni pila: 2, oppure 3 se siete in cinque o sei.'],
        ['tessera', 'Se allunghi una zona con un tuo brigante, cavaliere o contadino, puoi mettergli sotto un emblema coperto: è candidato al torneo. Uno per turno. Non vale per un contadino già circondato da 8 tessere.'],
        ['tessera', 'Se devi pescare e la pila è finita, prima si fa il torneo indicato dalla corona: strade, città o campi. Chi ha un candidato adatto scopre 1 emblema.'],
        ['tessera', 'Valore: emblema più 1 per ogni tessera della strada o della città. Nei campi, più 1 per ogni tessera intorno al contadino; se sono tutte e 8, conta anche quelle del giro più esterno.'],
        ['tessera', 'I primi due (tre in 5 o 6 giocatori) pescano una tessera premio. Chi vince da solo tiene anche l\'emblema; gli altri emblemi scoperti escono dal gioco. Poi la corona avanza.'],
        ['tessera', 'In parità si pesca in senso orario da chi è di turno. Se i premi non bastano per tutti quelli in parità, nessuno di loro pesca.'],
        ['tessera', 'Nel tuo turno pesca la tessera normale, ma piazza prima il premio. Se hai tenuto l\'emblema, mettilo sulla statua. Sui premi e sulla tessera torneo non si mettono meeple.'],
        ['punti', 'Quando un meeple candidato torna a casa, riprendi il suo emblema.'],
        ['fine', 'Dopo l\'ultimo torneo si piazzano i premi vinti e si finisce. Ogni tuo emblema su una statua vale 3 punti per ogni stemma di quella città, anche se è incompleta.'] ] } ] },
    { id: 'assedio25', nome: '7. Assedio e Difesa', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'as-assedio', nome: 'Assedio e difesa', tess: 18, g: [[2, 'meeple normali in più']], c: [[2, 'tessere fortezza'], [3, 'catapulte']], regole: [
        ['prep', 'Le 2 tessere fortezza, unite e dal lato giusto per quanti siete, sostituiscono la tessera iniziale. Metti la sorgente del Fiume a un capo del fiume della fortezza. Se non giocate con Il Fiume, metti il lago all\'altro capo.'],
        ['prep', 'Una tessera ha il fiume: mettila con quelle del Fiume, o nella scatola se non lo usate. Si consiglia di giocare con l\'Abate.'],
        ['tessera', 'Simbolo assedio: prima di piazzare la tessera, metti una catapulta alla postazione indicata. Con il punto di domanda scegli tu. Con due simboli, risolvili da sinistra.'],
        ['tessera', 'Se lì c\'è già una catapulta, parte l\'attacco: 3 punti per ogni proprio meeple in quella postazione. Chi non ne ha deve riprendere dal tavolo un cavaliere, un brigante o un monaco (o l\'abate), secondo la postazione. Poi si toglie tutto da lì.'],
        ['meeple', 'Se piazzi un cavaliere, un brigante, un monaco o l\'abate, puoi mettere anche un meeple normale nella fila della sua postazione.'],
        ['meeple', 'Se piazzi un contadino, puoi mettere anche un meeple normale sullo spazio a forma di meeple di una postazione a scelta. Lì se ne possono impilare quanti si vuole.'],
        ['punti', 'Se hai riempito la fila, parte il contrattacco prima degli altri punti: 3 punti per ogni proprio meeple in quella postazione, compresi quelli impilati. Poi tutti tornano a casa e la catapulta si toglie.'],
        ['fine', 'Prima del conteggio finale c\'è un contrattacco in ogni postazione. Per i contadini la fortezza è una città completa.'] ] } ] },
    { id: 'castelli25', nome: '8. Castelli e Ponti', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'cp5-tess', nome: 'Tessere in più', tess: 16, regole: [
        ['prep', 'Una tessera ha il fiume: mettila con quelle del Fiume, o nella scatola se non lo usate.'],
        ['tessera', 'In un turno si costruisce una cosa sola: un ponte, un castello o un granaio.'] ] },
      { id: 'cp5-ponti', nome: 'Ponti', tess: 0, c: [[12, 'ponti']], regole: [
        ['tessera', 'Una tessera con campo su due lati opposti può andare contro una strada aperta: mettici subito un ponte che la continua. Uno per tessera, e due ponti non si possono toccare.'],
        ['meeple', 'Puoi mettere un meeple sul ponte, se la strada è libera, o su una zona sotto il ponte.'],
        ['punti', 'Strada completa: 3 punti per ogni ponte, oltre a 1 per ogni tessera con un tratto di strada. I ponti non dividono i campi.'],
        ['fine', 'Nelle strade incomplete ogni ponte vale 1 punto.'] ] },
      { id: 'cp5-cast', nome: 'Castelli', tess: 0, c: [[6, 'tessere castello']], regole: [
        ['tessera', 'Se completi una città di 2 soli pezzi puoi coprirla con un castello, invece di prendere i punti. Il meeple normale che c\'era, di chiunque sia, ci sale sopra e diventa una dama. Non si può se c\'è una figura speciale.'],
        ['meeple', 'Se il castello appena costruito è vuoto, puoi metterci un meeple normale come dama.'],
        ['punti', 'Se non piazzi meeple e non riprendi l\'abate, puoi riprendere una tua dama: 1 punto per lei e 1 per ogni cavaliere e ogni altra dama sul tavolo, di chiunque. Non nel turno in cui è salita.'],
        ['fine', 'Per i contadini un castello vale 3 punti, come una città.'] ] },
      { id: 'cp5-gran', nome: 'Granai', tess: 0, c: [[6, 'tessere granaio']], regole: [
        ['tessera', 'Se 4 tessere si toccano in un angolo che è tutto campo e in quel campo hai un contadino non ancora su un granaio, puoi costruirci un granaio e spostarlo lì.'],
        ['punti', 'Prendi subito 1 punto per ogni contadino sul tavolo, di chiunque, compresi quelli sui granai. Ogni granaio fa punti una volta sola.'],
        ['fine', 'I contadini sui granai contano come tutti gli altri.'] ] } ] },
    { id: 'pastori25', nome: '9. Pecore e Pastori', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'pa5-tess', nome: 'Oche e vigne', tess: 19, regole: [
        ['prep', 'Una tessera ha il fiume: mettila con quelle del Fiume, o nella scatola se non lo usate.'],
        ['punti', 'Monastero o giardino con un monaco o un abate: 3 punti in più per ogni vigna intorno, anche in diagonale.'],
        ['punti', 'Oche: se porti tu il gregge a casa, prendi 1 punto in più per ogni tessera con oche sotto il tuo pastore o intorno. Solo chi è di turno.'],
        ['fine', 'Vigne e oche non danno punti nel conteggio finale.'] ] },
      { id: 'pa5-past', nome: 'Pastori', tess: 0, g: [[1, 'pastore']], c: [[16, 'segnalini gregge'], [2, 'segnalini lupo'], [1, 'sacchetto']], regole: [
        ['meeple', 'Il pastore va in un campo senza altri pastori, anche se ci sono contadini. Dove c\'è un pastore non si possono aggiungere contadini. Poi pesca subito un segnalino.'],
        ['tessera', 'Se allunghi il campo del tuo pastore, scegli: pescare un altro segnalino, oppure portare a casa il gregge. Se il campo è chiuso, devi portarlo a casa.'],
        ['tessera', 'Pecore: mettile accanto al pastore. Lupo: tutti i pastori di quel campo tornano a casa e i segnalini tornano nel sacchetto.'],
        ['punti', 'Gregge a casa: 1 punto per ogni pecora del campo, a ogni pastore presente. Poi pastori e segnalini tornano a posto.'],
        ['fine', 'Il gregge ancora nel campo non dà punti.'] ] } ] },
    { id: 'circo25', nome: '10. Circo e Artisti', gruppo: 'Edizione 2025', ed: 'c3', moduli: [
      { id: 'ca-circo', nome: 'Tendone e spettacoli', tess: 12, c: [[1, 'tendone'], [16, 'segnalini spettacolo']], regole: [
        ['prep', 'Una tessera ha il fiume: mettila con quelle del Fiume, o nella scatola se non lo usate.'],
        ['punti', 'Hai piazzato una tessera circo? Prima i punti normali. Poi mettici sopra uno spettacolo coperto, sposta lì il tendone e scopri lo spettacolo che c\'era sotto.'],
        ['punti', 'Ognuno prende il valore dello spettacolo per ogni proprio meeple sulla tessera e nelle 8 intorno. I meeple restano dove sono.'],
        ['punti', 'Valori: pulce 1, giocoliere 3, lanciatore di coltelli 4, trapezista 5, sputafuoco 6, danzatore del drago 7.'],
        ['fine', 'Prima di tutto il resto, scopri e conta lo spettacolo sotto il tendone.'] ] },
      { id: 'ca-acro', nome: 'Acrobati', tess: 8, g: [[2, 'meeple normali in più']], regole: [
        ['meeple', 'Sulla tessera acrobati, o se la tua tessera le sta vicino anche in diagonale, puoi mettere un meeple normale nella piramide: due alla base e uno in cima.'],
        ['punti', 'Dal turno dopo, se non piazzi meeple e non riprendi l\'abate, puoi far segnare una piramide completa in cui hai un meeple: 5 punti per ogni meeple, a ciascun proprietario. Poi tornano a casa.'],
        ['fine', 'Ogni acrobata vale 5 punti, anche se la piramide è incompleta.'] ] },
      { id: 'ca-dir', nome: 'Direttrice del circo', tess: 0, g: [[1, 'direttrice del circo']], regole: [
        ['meeple', 'La direttrice si piazza come un meeple normale e vale 1, ma non può fare l\'acrobata.'],
        ['punti', 'Quando la sua zona fa punti, prendi 2 punti in più per ogni tessera circo o acrobati sotto di lei e nelle 8 intorno. Vale anche a fine partita.'] ] } ] },
    { id: 'nebbie', nome: 'Nebbie su Carcassonne', gruppo: 'Altre edizioni', ed: 'c3', moduli: [
      { id: 'nebbie', nome: 'Fantasmi, castelli e cimiteri', tess: 60, g: [[2, 'meeple guardiani (tieni 5 meeple normali)']], c: [[15, 'fantasmi']], regole: [
        ['prep', 'Usa la tessera iniziale grande di Nebbie. Ognuno tiene 5 meeple normali e 2 guardiani. Questa è la versione competitiva: la campagna cooperativa si gioca con il suo manuale.'],
        ['tessera', 'Se allunghi un banco di nebbia, metti un fantasma accanto al meeple di un avversario. Se un lato di nebbia finisce contro uno senza nebbia, mettine uno accanto a un tuo meeple.'],
        ['tessera', 'Al terzo fantasma, meeple e fantasmi tornano nelle riserve. I guardiani non si spaventano: niente fantasmi accanto a loro.'],
        ['punti', 'Ogni fantasma accanto al meeple che fa punti toglie 2 punti. Il totale non scende sotto zero.'],
        ['punti', 'Cimitero circondato: niente punti, ma prendi un altro guardiano.'],
        ['punti', 'Castello circondato: 2 punti per ogni tessera con nebbia intorno, compresa la sua.'],
        ['fine', 'Ogni fantasma toglie 1 punto. Castello incompleto: 1 punto più 1 per ogni tessera con nebbia intorno. Il cimitero non dà nulla.'] ] } ] }
  ];

  // Casi che nascono solo quando i moduli elencati sono tutti in gioco.
  // Coppie che non vanno giocate insieme: avviso in «Partita», e il sorteggio le evita.
  const CONTRO = [
    [['con-fiume', 'con-conte'], 'Fiume II e città di Carcassonne non vanno usati insieme: il fiume può restare bloccato. Scegline uno.'],
    [['fiume', 'con-conte'], 'Fiume e città di Carcassonne sono due partenze alternative: scegline una.']
  ];

  // Un id con la barra vale per l'una o l'altra versione. Terzo valore: edizione in cui l'incrocio non vale.
  const INCROCI = [
    [['loc-tess', 'mago'], 'Strada con locanda o città con cattedrale rimasta incompleta: vale 0, ma il mago dà comunque 1 punto per tessera. Con la strega, prima somma tutto e poi dimezza.'],
    [['mer-maiale', 'abb-fien'], 'Con il tuo maiale nel campo, il fienile fa prendere ai contadini 1 punto in più per città: 4 invece di 3, o 2 invece di 1.'],
    [['mer-maiale', 'pon-cast'], 'Nel campo con il tuo maiale, un castello vale 5 punti.'],
    [['pon-cast', 'abb-fien'], 'A fine partita il fienile prende 5 punti per ogni castello che tocca il campo.'],
    [['dra-drago', 'dra-fata'], 'Il drago non può entrare nella tessera della fata: le figure lì sono al sicuro.'],
    [['dra-drago|fa5-drago', 'mer-costruttore|co5-costr'], 'Se il drago mangia il tuo ultimo meeple di una zona, torna a casa anche il costruttore o il maiale che era con lui.'],
    [['dra-drago|fa5-drago', 'pec-past'], 'Il drago mangia il pastore e il suo gregge, ma solo quelli sulla tessera dove passa.'],
    [['dra-drago|fa5-drago', 'torre'], 'Il drago può mangiare anche il meeple in cima a una torre.'],
    [['dra-drago|fa5-drago', 'pon-cast'], 'Il drago non mangia i meeple nei castelli.'],
    [['dra-fata|fa5-fata', 'torre'], 'La fata non protegge dalla cattura con la torre.'],
    [['dra-fata', 'mer-costruttore|co5-costr'], 'Il punto di inizio turno della fata si prende una volta sola, anche con il doppio turno del costruttore.'],
    [['dra-port', 'mer-costruttore'], 'Dal portale non si piazzano costruttore e maiale.'],
    [['torre', 'pon-cast'], 'La torre non cattura i meeple nei castelli.'],
    [['torre', 'abb-fien'], 'La torre non cattura i fienili. Carri e borgomastri sì.'],
    [['predoni', 'messaggi'], 'Se arrivi su un multiplo di 5 grazie a un furto, peschi comunque il messaggio.'],
    [['messaggi', 'loc-grande|lo5-grande'], 'Nei messaggi che contano cavalieri o contadini, il meeple grande vale 1.'],
    [['messaggi', 'mer-costruttore|co5-costr'], 'Nel doppio turno puoi pescare un messaggio per ogni tessera.'],
    [['traghetti', 'mer-costruttore|co5-costr'], 'Girare un traghetto non fa scattare il doppio turno: serve una tessera sulla strada del costruttore.'],
    [['macchine', 'pon-cast|cp5-cast'], 'Con la macchina volante non si atterra su un castello.'],
    [['fiume', 'con-fiume'], 'I due fiumi si possono unire: tieni una sola sorgente e un solo lago.'],
    [['con-conte', 'abb-fien'], 'Con un fienile appena piazzato puoi spostare in quel campo i meeple dal mercato, prima dei punti.'],
    [['con-re', 'pon-cast'], 'I castelli non contano come città complete per il re.'],
    [['pec-tess', 'abate'], 'Le vigne danno punti all\'abate solo su un monastero completo, mai su un giardino.', 'c3'],
    [['pec-tess', 'pon-bazar'], 'Se vinci all\'asta una collina, la tessera da metterci sotto si pesca solo quando la piazzi.'],
    [['loc-grande|lo5-grande', 'tl-torri'], 'Il meeple grande non può fare la guardia sulla torre.'],
    [['loc-grande|lo5-grande', 'ca-acro'], 'Il meeple grande non può fare l\'acrobata.'],
    [['loc-grande|lo5-grande', 'as-assedio'], 'Il meeple grande non va nelle postazioni della fortezza, ma un attacco può farti riprendere quello sul tavolo.'],
    [['mer-costruttore|co5-costr', 'ms-muni'], 'Il municipio non fa scattare il doppio turno della costruttrice.'],
    [['mer-maiale|co5-maiale', 'as-assedio'], 'Per il maiale la fortezza conta come una città completa.'],
    [['dra-drago|fa5-drago', 'tl-torri'], 'Il drago manda a casa le guardie sulle torri, ma lascia le torri.'],
    [['fa5-port', 'tl-torri'], 'Dal portale non si mettono guardie sulle torri.'],
    [['dra-drago|fa5-drago', 'ms-sind'], 'Il drago manda a casa anche sindaci, messaggeri e spaventapasseri.'],
    [['dra-drago|fa5-drago', 'cp5-cast'], 'Il drago non tocca le dame nei castelli.'],
    [['fa5-drago', 'cp5-gran'], 'Il drago non tocca i contadini sui granai.'],
    [['dra-drago|fa5-drago', 'pa5-past'], 'Se il drago manda a casa un pastore, tornano nel sacchetto anche i suoi segnalini.'],
    [['tl-torri', 'ms-muni'], 'Puoi mettere una guardia anche se la tessera che hai piazzato nel raggio della torre è il municipio.'],
    [['tl-torri', 'te-tornei'], 'Con una tessera premio non si mettono guardie. La tessera torneo conta come 6 tessere per il raggio. Un ladro pescato si risolve prima di piazzare il premio.'],
    [['tl-torri', 'ca-circo|cir-circo'], 'Le guardie sulle torri contano per lo spettacolo del circo.'],
    [['te-tornei', 'ms-sind'], 'Sindaco, messaggero e spaventapasseri in piedi non possono essere candidati al torneo.'],
    [['te-tornei', 'ms-muni'], 'Il municipio non conta per il valore del torneo e non fa candidare meeple. A pila finita puoi piazzarlo invece di fare subito il torneo.'],
    [['te-tornei', 'ca-dir'], 'La direttrice del circo non può essere candidata al torneo.'],
    [['te-tornei', 'ca-circo|cir-circo'], 'Se peschi una tessera circo e hai un premio da piazzare, prima piazza il premio. Il circo si conta dopo, come sempre.'],
    [['ms-sind', 'ca-circo|cir-circo'], 'Sindaci, messaggeri e spaventapasseri contano per lo spettacolo, ma non fanno gli acrobati.'],
    [['ms-mess', 'ca-circo|cir-circo'], 'Tessere circo e acrobati contano come incroci per il viaggio del messaggero.'],
    [['ms-muni', 'cp5-cast'], 'Non si costruisce un castello su una città che tocca un municipio.'],
    [['ca-circo', 'cp5-cast'], 'Dame nei castelli e contadini sui granai non contano per lo spettacolo.'],
    [['ca-circo', 'as-assedio'], 'I meeple nelle postazioni della fortezza non contano per lo spettacolo.'],
    [['mer-costruttore|co5-costr', 'pon-bazar'], 'Se la tessera bazar allunga la zona del tuo costruttore, prima si fa l\'asta e poi il doppio turno.']
  ];

  // Coppie con lo stesso numero ma regole diverse: [vecchia, nuova].
  const COPPIE = [['locande', 'locande25'], ['mercanti', 'commercianti25'], ['drago', 'fata25'], ['ponti', 'castelli25'], ['pecore', 'pastori25'], ['torre', 'torri25'], ['abbazia', 'messaggeri25'], ['conte', 'tornei25'], ['circo', 'circo25']];
  // Cosa cambia nella scatola del 2025, per chi segna l'edizione c3 su una voce della vecchia.
  // Parti che da sole non funzionano: hanno bisogno delle tessere di un'altra.
  const SERVE = { 'fa5-port': 'fa5-drago', 'cir-dir': 'cir-circo', 'ca-dir': 'ca-circo' };

  const NOVITA25 = {
    locande: 'Nel 2025 ci sono più tessere, e locande e cattedrali incomplete non valgono più 0. Segnala nel gruppo «Edizione 2025».',
    mercanti: 'Nel 2025 il vino è diventato pollo, e costruttore e maiale funzionano in modo diverso. Segnala nel gruppo «Edizione 2025».',
    drago: 'Nel 2025 è diventata «La Fata e il Drago»: niente principessa, e drago e fata si muovono in modo diverso. Segnala nel gruppo «Edizione 2025».',
    torre: 'Nel 2025 il numero 4 è «Torri e Ladri», con regole nuove. Segnala nel gruppo «Edizione 2025».',
    abbazia: 'Nel 2025 il numero 5 è «Messaggeri e Sindaci», con regole nuove. Segnala nel gruppo «Edizione 2025».',
    conte: 'Nel 2025 il numero 6 è «Tornei ed Emblemi», un\'altra espansione. Segnala nel gruppo «Edizione 2025».',
    ponti: 'Nel 2025 è diventata «Castelli e Ponti»: niente bazar, ci sono i granai e i castelli fanno punti in modo diverso. Segnala nel gruppo «Edizione 2025».',
    pecore: 'Nel 2025 è diventata «Pecore e Pastori»: niente colline, ci sono le oche. Segnala nel gruppo «Edizione 2025».',
    circo: 'Nel 2025 è diventata «Circo e Artisti». Segnala nel gruppo «Edizione 2025».'
  };

  // Manuali ufficiali: [etichetta, indirizzo]. BB = Big Box 2017 (inglese); IT = Big Box attuale (italiano).
  const CU = 'https://cundco.de/media/', HG = 'https://www.hans-im-glueck.de/wp-content/uploads/';
  const bb = p => ['Manuale della Big Box 2017, in inglese', CU + 'd4/1c/e9/1715104341/bigbox-2-1-rules.pdf#page=' + p];
  const it = (p, t = 'Manuale in italiano della Big Box attuale (qualche regola può cambiare)') => [t, CU + '07/eb/8d/1775038687/CC_BB_3.1_Regola_IT.pdf#page=' + p];
  const en = u => ['Manuale in inglese', CU + u];
  const nuovo = (n, ...altri) => [...altri, ['Manuale 2025 in inglese', HG + (n === 1 ? '2023/06/CC_ERW_1_2025_rules_EN_web1.pdf' : `2025/11/CC_ERW_${n}_2025_rules_EN.pdf`)],
    ['Domande e combinazioni tra le espansioni 2025, in inglese', CU + 'cc/c6/4c/1758720966/CC_expansions_FAQ.pdf']];
  const MANUALI = {
    base: [it(3), bb(3)], fiume: [it(9), bb(9)], abate: [it(9), bb(9)], locande: [bb(10)], mercanti: [bb(12)],
    macchine: [it(15), bb(15)], messaggi: [it(16), bb(15)], traghetti: [it(17), bb(17)], oro: [it(18), bb(18)], mago: [it(19), bb(19)], predoni: [it(20), bb(20)], cerchi: [it(21), bb(21)],
    drago: [en('37/c7/21/1715104337/cc-2-1-3-exp-en.pdf')], torre: [en('b3/fd/26/1715104332/cc-2-1-4-exp-en.pdf')], abbazia: [en('3a/d6/82/1715104334/cc-2-1-5-exp-en.pdf')],
    conte: [en('fd/e0/c4/1715104327/cc-2-1-6-exp-en.pdf')], catapulta: [en('b4/50/1c/1715104316/cc-1-0-7-exp-en.pdf')], ponti: [en('06/8f/b0/1715104334/cc-2-1-8-exp-en.pdf')],
    pecore: [en('98/e3/12/1715104334/cc-2-1-9-exp-en.pdf')], circo: [en('97/84/b1/1715104337/cc-2-1-10-exp-en.pdf')],
    nebbie: [['Domande frequenti in italiano (Giochi Uniti)', 'https://www.giochiuniti.it/blog/wp-content/uploads/2026/07/Nebbie-Carcassonne-FAQ_03-2023_ita.pdf'], ['Regole competitive in inglese', 'https://cdn.svc.asmodee.net/production-zman/uploads/2024/10/Mists_over_CC_extra_sheet_EN_Update_03-23_Partner.pdf']],
    locande25: nuovo(1, it(10, 'Manuale in italiano, dalla Big Box attuale')), commercianti25: nuovo(2, it(12, 'Manuale in italiano, dalla Big Box attuale')),
    fata25: nuovo(3), torri25: nuovo(4), messaggeri25: nuovo(5), tornei25: nuovo(6), assedio25: nuovo(7), castelli25: nuovo(8), pastori25: nuovo(9), circo25: nuovo(10)
  };

  // Regole nelle altre edizioni, dai manuali originali. '=' = uguali; un id = quelle della parte gemella; una lista = riscritte.
  // Se manca, quella parte non esiste in quell'edizione e restano le regole della scatola.
  const VARIANTI = {};
  const parte = id => CATALOGO.flatMap(e => e.moduli).find(m => m.id === id);
  // Copia delle regole con alcune righe cambiate; null toglie la riga.
  const cambia = (id, righe) => parte(id).regole.map((r, i) => i in righe ? righe[i] && [r[0], righe[i], ...r.slice(2)] : r).filter(Boolean);
  const metti = (ed, v) => { for (const id in v) (VARIANTI[id] ??= {})[ed] = v[id]; };
  const uguali = ids => Object.fromEntries(ids.split(' ').map(i => [i, '=']));
  const GEMELLE = [['loc-tess', 'lo5-tess'], ['mer-costruttore', 'co5-costr'], ['mer-maiale', 'co5-maiale'], ['dra-drago', 'fa5-drago'], ['dra-fata', 'fa5-fata'], ['dra-port', 'fa5-port'],
    ['pon-ponti', 'cp5-ponti'], ['pon-cast', 'cp5-cast'], ['pec-past', 'pa5-past'], ['cir-acro', 'ca-acro']];
  for (const [v, n] of GEMELLE) { metti('c3', { [v]: n }); metti('c2', { [n]: v }); if (v !== 'cir-acro') metti('c1', { [n]: v }); }
  metti('c1', {
    ...uguali('fiume loc-tess loc-grande loc-sesto lo5-grande lo5-sesto mer-merci co5-merci mer-costruttore mer-maiale macchine traghetti oro mago cerchi dra-drago dra-port torre abb-tess abb-abb abb-borgo abb-fien con-re con-sant pon-ponti pon-cast pec-tess'),
    base: cambia('base', {
      5: 'Città completa: 2 punti per tessera e 2 per ogni stemma. Se è di 2 sole tessere: 2 punti in tutto, più 1 per ogni stemma. Le ultime stampe non hanno questa eccezione: se è il vostro caso, per il gioco base scegliete l\'edizione 2017.',
      9: 'Campo: 3 punti per ogni città completa che tocca. Se hai più campi che toccano la stessa città, quella città la conti una volta sola. I contadini restano sul campo fino a qui.'
    }),
    messaggi: cambia('messaggi', {
      1: 'Per ogni zona che ti dà punti scegli quale dei tuoi due segnapunti avanza.',
      2: 'Se nel tuo turno la figura si ferma sullo 0 o su un multiplo di 5, pesca un messaggio: fai quello che dice, oppure prendi 2 punti. Vale anche se lì c\'è già una figura di un altro.',
      3: 'Con le zone completate nel turno peschi al massimo un messaggio. I punti di un messaggio, però, possono fartene pescare altri.'
    }),
    predoni: cambia('predoni', {
      0: 'Piazzata una tessera predone, puoi mettere il tuo predone sul segnapunti, accanto al segnalino di un avversario. Se è già lì, puoi spostarlo. Poi, in ordine di turno, può metterlo chi non ce l\'ha ancora sul segnapunti.',
      1: 'Quando quel giocatore fa punti, tu ne prendi la metà, arrotondata per eccesso. Lui tiene i suoi. Poi il predone torna a te. Se completa più zone, rubi solo sulla prima.',
      3: null
    }),
    'dra-fata': cambia('dra-fata', {
      0: 'Se non piazzi meeple, puoi mettere la fata su una tessera con un tuo meeple. Resta lì anche quando il meeple torna a casa.',
      1: 'Se la fata è sulla stessa tessera di un tuo meeple, prendi 1 punto.',
      2: 'Se fa punti una zona e lì un tuo meeple sta con la fata, prendi 3 punti in più, anche se la zona non te ne dà.'
    }),
    'dra-princ': cambia('dra-princ', { 0: 'Se allunghi una città che ha già cavalieri con la principessa, devi mandarne via uno a tua scelta, e in questo turno non piazzi meeple. Se la città è vuota, piazzi come al solito.' }),
    'abb-carro': cambia('abb-carro', { 1: 'Dopo i punti, invece di riprenderlo puoi spostarlo su una strada, una città o un monastero incompleto e libero, collegato alla zona appena completata.' }),
    'con-conte': cambia('con-conte', {
      2: 'Prima di assegnare una zona, puoi spostarci i meeple dal quartiere giusto: castello per le città, fabbro per le strade, cattedrale per i monasteri, mercato per i campi (a fine partita). Chi è di turno decide se comincia lui o chi siede alla sua sinistra. Il quartiere con il conte è bloccato.',
      3: 'Il manuale della prima edizione non dice se Carcassonne conta come città per i campi: decidetelo prima di iniziare.'
    }),
    'con-fiume': cambia('con-fiume', { 1: 'Sul lago con il vulcano non si mettono meeple. Piazzarlo non conta come un turno.', 2: 'Il porcile aggiunge 1 punto per ogni città completa del suo campo, e si somma al maiale.' }),
    'pon-bazar': cambia('pon-bazar', {
      1: 'Chi ha aperto l\'asta decide: compra, pagando l\'offerta più alta a chi l\'ha fatta, oppure vende e incassa quei punti. Chi ha preso una tessera esce dall\'asta; l\'ultima è gratis. Poi le piazzate in ordine, a partire da chi siede dopo chi ha aperto il bazar. Da queste non partono altri bazar.',
      2: 'Non puoi offrire più punti di quelli che hai. Se avete tutti 0 punti, usate la variante veloce. Se offre solo chi ha scelto la tessera, paga e nessuno incassa.'
    }),
    'pec-past': cambia('pec-past', { 1: 'Quando allunghi il campo del tuo pastore scegli: pescare un altro segnalino, oppure portare il gregge alla stalla.' })
  });
  metti('c2', uguali('lo5-grande lo5-sesto co5-merci ca-circo ca-dir'));
  metti('c3', {
    ...uguali('base fiume abate loc-grande loc-sesto mer-merci macchine traghetti oro cerchi cir-circo cir-dir'),
    messaggi: cambia('messaggi', {
      1: 'In un turno avanza uno solo dei tuoi due segnapunti, a tua scelta, anche se completi più zone.',
      2: 'Se alla fine del tuo turno la figura che hai mosso è sullo 0 o su un multiplo di 5, pesca un messaggio: fai quello che dice, oppure prendi 2 punti. Vale anche se lì c\'è già una figura di un altro.',
      3: 'Un solo messaggio per turno.'
    }),
    mago: cambia('mago', { 0: 'Piazzata una tessera magica, devi mettere o spostare il mago o la strega su una strada o una città, mai sulla stessa zona da cui l\'hai preso. Mai tutti e due sulla stessa zona.' }),
    predoni: cambia('predoni', {
      0: 'Hai pescato una tessera predone? Prima di piazzarla, metti il tuo predone sul segnapunti, accanto al segnalino di un avversario. Se è già lì, puoi spostarlo. Poi, in ordine di turno, lo mette chi non ce l\'ha ancora sul segnapunti. In alcune ristampe dal 2021 lo mette solo il primo di loro.',
      1: 'Quando quel giocatore fa punti, tu prendi la metà di tutti i punti che ha fatto in quel turno, arrotondata per eccesso. Lui tiene i suoi. Poi il predone torna a te.'
    }),
    'dra-drago': { id: 'fa5-drago', regole: [
      ['tessera', 'Vulcano (oggi «tana del drago»): porta lì il drago e giralo. Su questa tessera non si mettono meeple.'],
      ...parte('fa5-drago').regole.slice(3)
    ] },
    'pec-tess': cambia('pec-tess', { 2: 'Monastero o giardino completo, con un monaco o un abate: 3 punti in più per ogni vigna nelle 8 tessere intorno. Nel conteggio finale le vigne non valgono. Le colline nell\'edizione 2025 non ci sono: per loro restano le regole del 2017.' })
  });

  // Manuali della prima edizione, dal sito dell'editore.
  const uno = (u, t = 'Manuale della prima edizione, in inglese') => [t, CU + u];
  const MANUALI1 = {
    base: uno('59/35/cf/1774447459/CC_1.0_Regola_IT.pdf', 'Manuale della prima edizione, in italiano'), fiume: uno('59/35/cf/1774447459/CC_1.0_Regola_IT.pdf', 'Manuale della prima edizione, in italiano'),
    locande: uno('c0/33/e7/1715104317/cc-1-0-1-exp-en.pdf'), mercanti: uno('22/g0/af/1715104318/cc-1-0-2-exp-en.pdf'), drago: uno('bd/dd/b8/1715104317/cc-1-0-3-exp-en.pdf'),
    torre: uno('bf/8d/05/1715104320/cc-1-0-4-exp-en.pdf'), abbazia: uno('29/2f/1f/1715104323/cc-1-0-5-exp-en.pdf'), conte: uno('83/01/31/1715104322/cc-1-0-6-exp-en.pdf'),
    ponti: uno('df/f6/d5/1715104325/cc-1-0-8-exp-en.pdf'), pecore: uno('74/6b/e6/1715104325/cc-1-0-9-exp-en.pdf'),
    macchine: uno('7e/45/b5/1715104326/1.0_Mini_1_The_Flying_Machines_rule.pdf'), messaggi: uno('d5/f2/fc/1715104324/1.0_Mini_2_The_Messengers_rule.pdf'), traghetti: uno('d9/e0/0d/1715104326/1.0_Mini_3_The_Ferries_rule.pdf'),
    oro: uno('bd/f8/54/1736253911/1.0_Mini_4_The_Gold_Mines_rule.pdf'), mago: uno('50/41/54/1715104325/1.0_Mini_5_Mage_and_Witch_rule.pdf'), predoni: uno('3c/21/03/1715104326/1.0_Mini_6_The_Robbers_rule.pdf'),
    cerchi: uno('f9/42/95/1715104327/1.0_Mini_7_The_Crop_Circles_rule.pdf')
  };

  const NOTE_ED = {
    c1: 'Prima edizione: disegni diversi e, in alcune scatole, contenuto e punteggi diversi. Prima di mescolarla, confronta i dorsi delle tessere.',
    c3: 'Edizione 2025: disegni diversi e qualche regola rivista. Prima di mescolarla, confronta i dorsi delle tessere e il manuale.'
  };

  root.CARCA = { FASI, EDIZIONI, COLORI, CATALOGO, INCROCI, COPPIE, SERVE, NOVITA25, MANUALI, NOTE_ED, CONTRO, VARIANTI, MANUALI1 };
})(typeof window !== 'undefined' ? window : globalThis);
