// Storia di esempio originale, inclusa nell'app per mostrare il formato.
window.STORIA_ESEMPIO = `titolo: La Torre dei Quattro Venti
autore: Atlas Alternate Adventures
descrizione: Una breve avventura di esempio: due bivi, tre finali.
variabili: fiducia=0, sigillo=no
personaggi: Lia=#f0b25a, Oren=#6fb3ff, Custode=#c792ea

// Le righe che iniziano con // sono commenti e non vengono mostrate.

=== inizio
sfondo: #1d2b3a
Il vento ulula attorno alla torre in rovina. Da secoli nessuno ne varca la soglia.
Lia: Eccola. La Torre dei Quattro Venti.
Oren: Gli anziani del villaggio dicono che dentro dorme un sigillo che tiene calmo il cielo.
Lia: E dicono anche che chi lo tocca non torna più. Allora, entriamo?
* Entra per primo, con la spada pronta -> ingresso_coraggioso
* Chiedi a Lia cosa la preoccupa davvero -> ingresso_ascolto

=== ingresso_coraggioso
Spingi il portone. Una raffica di polvere ti investe.
Oren: Ehi, aspettaci!
Lia: Sempre di corsa, tu...
-> sala_centrale

=== ingresso_ascolto
~ fiducia + 1
Lia: ...Mio padre è salito qui, dieci anni fa. Non è più sceso.
Lia: Grazie per avermelo chiesto. Non l'avevo mai detto a nessuno.
Oren: Allora lo troveremo. In un modo o nell'altro.
-> sala_centrale

=== sala_centrale
sfondo: #2a1f3d
Al centro della sala fluttua una sfera di luce azzurra, avvolta da quattro correnti d'aria.
Custode: Viandanti. Il sigillo è stanco. Uno di voi può rinnovarlo... ma resterà qui, al suo posto.
Oren: Cosa?!
-> (fiducia >= 1) rivelazione
* Offriti tu come nuovo custode -> sacrificio
* Spezza il sigillo e libera il vento -> rottura

=== rivelazione
Lia fissa il Custode. La sua voce trema.
Lia: Papà...?
Custode: Lia. Sei cresciuta.
* Offriti tu come nuovo custode -> sacrificio
* Cerca un altro modo: dividere il peso fra tutti e tre -> patto
* Spezza il sigillo e libera il vento -> rottura

=== sacrificio
~ sigillo = si
Ti avvicini alla sfera. Il vento si placa sotto le tue mani.
Oren: Non dovevi...
Lia: Torneremo a trovarti. Te lo prometto.
FINE: Il guardiano solitario

=== patto
Tre mani si posano insieme sulla sfera. La luce si divide in tre fili sottili.
Custode: Nessuno l'aveva mai tentato. Il peso, diviso, diventa leggero.
Il padre di Lia scende le scale per la prima volta in dieci anni.
Lia: Torniamo a casa. Tutti.
FINE: Il patto dei venti

=== rottura
La sfera si incrina. Un uragano esplode verso il cielo.
Oren: Corri!
Quando la tempesta si calma, la torre non c'è più. E nemmeno il villaggio.
FINE: Il cielo senza catene
`;
