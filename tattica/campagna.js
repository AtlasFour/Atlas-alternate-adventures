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
      nome: 'Il ponte di Altacorda', partenze: [[3, 10], [4, 10], [2, 11], [5, 11]], obiettivo: { tipo: 'tutti' },
      righe: ['MMt..:.t', 'Mt...:..', 't..h.:.t', '....::..', '..t.:..t', '~~~==~~~', '~~~==~~~', 't...:..t', '..t.:...', '....:.h.', 't...::..', 'tt...:.t'],
      nemici: [
        { classe: 'predone', liv: 1, x: 4, y: 7, ia: 'attacca' }, { classe: 'predone', liv: 1, x: 2, y: 4, ia: 'attacca' },
        { classe: 'spadaccino', liv: 1, x: 5, y: 3, ia: 'attacca' }, { classe: 'arciere', liv: 1, x: 3, y: 2, ia: 'guardia' },
        { classe: 'predone', nome: 'Gerbo il Gabelliere', liv: 2, x: 5, y: 1, capo: true, ia: 'fermo' },
      ],
    },
    granaio: {
      nome: 'Il granaio in fiamme', partenze: [[3, 11], [4, 11], [2, 12], [5, 12], [3, 12]], obiettivo: { tipo: 'resisti', turni: 6 },
      righe: ['tt.:..tt', 't..:...t', '...:.c..', 'c..:....', '...:..c.', '.c.::...', '....:.t.', 't..F:F..', '.t..:..t', '..c.:.c.', '....:...', '.t..:..t', 't...:..t'],
      nemici: [
        { classe: 'lupo', liv: 1, x: 1, y: 3 }, { classe: 'lupo', liv: 1, x: 6, y: 3 }, { classe: 'spettro', arma: 'lancia', liv: 1, x: 3, y: 2 },
        { eroe: 'zeno', x: 4, y: 6, ia: 'guardia' },
        { classe: 'lupo', liv: 2, x: 2, y: 0, turno: 3 }, { classe: 'spettro', arma: 'brace', liv: 2, x: 4, y: 0, turno: 3 },
        { classe: 'lupo', liv: 2, x: 7, y: 6, turno: 4 }, { classe: 'spettro', arma: 'lama', liv: 2, x: 0, y: 6, turno: 5 },
      ],
    },
    carro: {
      nome: 'Il carro di bronzo', partenze: [[1, 11], [2, 11], [1, 12], [2, 12], [3, 12]], obiettivo: { tipo: 'raggiungi', x: 6, y: 0 },
      righe: ['MMMMh.:.', 'MMht..:.', 'Mt...::t', 't.ww.:..', '.www.:.h', '.ww..:.t', 't...::..', '..t.:..M', '.h..:.MM', '...::.tM', 't.::...t', '..:...ht', '.::..ttt'],
      nemici: [
        { classe: 'lanciere', liv: 2, x: 4, y: 8 }, { classe: 'arciere', liv: 2, x: 2, y: 7, ia: 'guardia' }, { classe: 'spadaccino', liv: 2, x: 5, y: 6 },
        { eroe: 'selce', x: 3, y: 5, ia: 'guardia' },
        { classe: 'corazziere', nome: 'Capocarro', liv: 2, x: 6, y: 1, ia: 'guardia', capo: true }, { classe: 'arciere', liv: 2, x: 5, y: 1, ia: 'guardia' },
        { classe: 'spadaccino', liv: 2, x: 7, y: 5, turno: 4 },
      ],
    },
    torre: {
      nome: 'La torre muta', partenze: [[3, 13], [4, 13], [2, 13], [5, 13], [3, 12]], obiettivo: { tipo: 'capo' },
      righe: ['########', '#__CC__#', '#______#', '#_#__#_#', '#______#', '##_##_##', '#______#', '#_#__#_#', '#_F__F_#', '###__###', 't..::..t', '.t.::.t.', 'h..::..h', 't..::..t'],
      nemici: [
        { classe: 'lanciere', liv: 3, x: 3, y: 9 }, { classe: 'arciere', liv: 3, x: 2, y: 8, ia: 'guardia' }, { classe: 'spadaccino', liv: 3, x: 5, y: 8, ia: 'guardia' },
        { classe: 'corazziere', liv: 3, x: 2, y: 5, ia: 'guardia' }, { classe: 'fuochista', liv: 3, x: 5, y: 4, ia: 'guardia' },
        { classe: 'spadaccino', nome: 'Il Reggente Corvino', arma: 'spadone', liv: 5, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@corvino' },
      ],
    },
    bruma: {
      nome: 'Dentro la Bruma', partenze: [[3, 12], [4, 12], [2, 12], [5, 12], [3, 11]], obiettivo: { tipo: 'capo' },
      righe: ['wtt~~ttw', 't.wCCw.t', '..w..w..', 't......t', '~~.hh.~~', '~~....~~', 'w..tt..w', '..w..w..', 't......t', '~.h..h.~', '~......~', 't......t', 'tt....tt'],
      nemici: [
        { classe: 'lupo', liv: 3, x: 1, y: 7 }, { classe: 'lupo', liv: 3, x: 6, y: 7 }, { classe: 'spettro', arma: 'lancia', liv: 3, x: 3, y: 5, ia: 'guardia' },
        { classe: 'spettro', arma: 'brace', liv: 3, x: 5, y: 3, ia: 'guardia' }, { classe: 'spettro', arma: 'lama', liv: 3, x: 2, y: 3, ia: 'guardia' },
        { classe: 'spettro', nome: 'Il Primo Campanaro', arma: 'fulmine', liv: 5, x: 3, y: 1, ia: 'fermo', capo: true, sprite: '@campanaro' },
      ],
    },
  },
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
-> porte_torre

=== granaio_zeno
Zeno: Credevo foste gente del Reggente. Mi hanno portato via la campana e poi mi hanno detto di stare tranquillo.
Dalia: E sei stato tranquillo?
Zeno: Per niente.
-> porte_torre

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
-> porte_torre

=== carro_selce
Selce: Mi avevano promesso un forno per il pane. Poi ho visto cosa ci mettevano dentro.
Dalia: Ti serve ancora, un forno?
Selce: Mi serve dormire la notte. Vengo con voi.
-> porte_torre

=== porte_torre
sfondo: torre
# Capitolo 3: La torre muta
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
* Suona la nona ed entra nella Bruma -> suona

=== verita
Corvino: Il Primo Campanaro. Ha legato la Bruma al suo rimpianto. Se qualcuno lo liberasse non servirebbero più campane. Né reggenti.
~ sa_tutto = si
-> suona

=== suona
sfondo: bruma
# Capitolo 4: Dentro la Bruma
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
