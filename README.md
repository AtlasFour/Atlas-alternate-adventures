# Atlas Alternate Adventures

Lettore di avventure a scelte per telefono, in stile visual novel: dialoghi, bivi, variabili e più finali da scoprire.
Le storie si scrivono in un semplice file di testo e restano salvate **solo sul dispositivo** (nulla viene caricato online).

## Come provarlo

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

Sul telefono: apri l'indirizzo nel browser e usa "Aggiungi a schermata Home" per averla come app (funziona anche offline).

## Cosa fa

- **Libreria**: elenco delle storie, finali sbloccati (★) e bloccati (???), "Continua" dal punto salvato.
- **Editor**: scrivi o incolla la storia, "Controlla" segnala gli errori con il numero di riga (toccalo per andarci), "Prova" la avvia.
- **Incolla dialoghi**: incolli un testo con righe `Nome: battuta` e diventa una scena pronta; poi aggiungi tu scelte e finali.
- **Importa file**: carica un `.txt`; se contiene solo dialoghi viene trasformato in una storia lineare modificabile.
- **Immagini**: dal pulsante "Immagini" dell'editor carichi ritratti e sfondi dal telefono (ridimensionati e salvati sul dispositivo).
- **Gioco**: tocca per avanzare, ↶ per annullare l'ultimo passo, salvataggio automatico, galleria dei finali.
- **Menu rapido** sotto il testo:
  - *Cronologia*: rilegge le battute passate, con scelte fatte e titoli dei capitoli.
  - *Mappa*: i bivi della storia come un percorso dall'alto in basso. Mostra le scene visitate, le scelte già viste, i finali trovati e dove sei; il resto è "???". Si apre anche dalla libreria e dalla schermata del finale. Dall'editor mostra tutto e un tocco su una scena porta alla sua riga.
  - *Salta*: scorre le righe già lette e si ferma alla prima nuova o a una scelta. Nelle Opzioni può passare anche le righe non lette.
  - *Auto*: avanza da sola, con un'attesa che dipende dalla lunghezza della battuta.
  - *Salva*: tre posti di salvataggio per storia, utili per provare i bivi. Si caricano anche dalla schermata del finale.
  - *Opzioni*: velocità del testo, attesa di Auto, dimensione del testo, animazioni sì/no.
  - *Nascondi*: toglie il testo per guardare la scena; tocca per tornare.
- **Tastiera**: `Spazio`/`Invio` avanti, `1`–`9` scelte, `⌫` annulla, `L` cronologia (anche rotella in su), `M` mappa, `S` salta, `A` auto, `H` nascondi.
- **Controlla** nell'editor avvisa anche delle scene e dei finali che nessun percorso può raggiungere.

## Formato delle storie

```
titolo: Nome della storia
autore: Il tuo nome
descrizione: Una riga di presentazione
variabili: fiducia=0, chiave=no
personaggi: Lia=#f0b25a, Oren=#6fb3ff
protagonista: Lia               (facoltativo: sta sempre a sinistra)
immagini: oren=https://esempio.it/oren.png   (facoltativo: immagini da URL)

=== nome_scena
sfondo: #1d2b3a                 (colore, gradiente CSS, URL o nome di un'immagine caricata)
# Capitolo 1: Il titolo         (titolo grande al centro dello schermo)
Testo di narrazione.
Lia: Una battuta di dialogo.
Lia (felice): Battuta con espressione.
> Narrazione che contiene: due punti
~ fiducia + 1                   (anche - e =)
~ chiave = si
@ trema Oren                    (effetto: vedi sotto)
* Testo della scelta -> altra_scena
* (fiducia >= 2) Scelta visibile solo se vera -> scena
-> (chiave) salta_qui_se_vero
-> salta_sempre
FINE: Titolo del finale
// commento
```

Regole:
- `=== nome` apre una scena; la prima scena del file è l'inizio. Se una scena finisce senza salto né scelte, si passa alla successiva nel file.
- Le righe `*` consecutive vengono mostrate insieme come scelte.
- Condizioni: `> < >= <= == !=`, `chiave` (vera), `!chiave` (falsa), unite con `e`.
- **Ritratti**: il nome dell'immagine collega il ritratto al personaggio. `Lia:` usa `lia`; `Lia (felice):` usa `lia_felice` e, se manca, `lia`. La narrazione non mostra ritratti. I PNG con sfondo trasparente rendono meglio.
- **Esporta**: se la storia ha immagini, esce un unico file `.json` con testo e immagini, reimportabile con "Importa file".
- **Effetti** `@`: valgono per la riga che viene dopo.
  - `@ lampo`: lampo bianco su tutto lo schermo.
  - `@ trema`: trema tutta la scena. `@ trema Garet` fa tremare solo il suo ritratto, se è in scena.
  - `@ salta Garet`: il ritratto fa un salto (sorpresa, gioia).
  - `@ dissolvenza`: lo schermo parte dal nero e torna visibile (passare del tempo, risveglio).
- **Animazioni**: i ritratti entrano dal loro lato e fanno un piccolo sobbalzo quando prendono la parola; quando la scena cambia, lo sfondo sfuma nel nuovo. Si possono spegnere nelle Opzioni e si riducono da sole se il sistema chiede meno movimento.
- `FINE:` chiude la partita e sblocca il finale nella galleria.
- **Posizioni in scena**: il `protagonista` sta sempre a sinistra, chi parla con lui a destra; chi non sta parlando resta in trasparenza. Se due altri personaggi parlano tra loro, occupano entrambi i posti; quando il protagonista torna a parlare riprende la sinistra. Senza `protagonista`, il primo che parla va a destra e il secondo a sinistra.
- `# titolo` mostra un titolo di capitolo al centro dello schermo (svuota la scena). Con "Capitolo 1: Titolo" la parte prima dei due punti diventa la riga piccola sopra. Le righe `----` dell'importazione diventano titoli così.

Esempio completo: `esempio.js` (La Torre dei Quattro Venti).

## Test

```bash
node tests/engine.test.js
```

## Pubblicazione su GitHub Pages

Il workflow `.github/workflows/pages.yml` pubblica l'app a ogni push (o a mano da *Actions → Pubblica su GitHub Pages → Run workflow*).
Pubblica solo i file dell'app: le storie restano sul dispositivo di chi la usa.

Da fare una volta sola, nelle impostazioni del repo:
1. **Visibilità**: GitHub Pages su repo privati richiede un piano a pagamento (Pro/Team). Con il piano gratuito serve renderlo pubblico (*Settings → General → Danger Zone → Change visibility*).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Rilancia il workflow. L'indirizzo sarà `https://<utente>.github.io/Atlas-alternate-adventures/`.

## Carcassonne in tavola

Nella cartella `carcassonne/` c'è un'app separata: espansioni possedute (anche divise per collezione ed edizione), moduli in gioco, regole della partita in corso, segnapunti con tabellone (anche su foto), bonus finali, storico e classifica. La diretta tra telefoni funziona solo nella versione aperta da Claude, che ha un database. I dati delle espansioni stanno in `carcassonne/dati.js`; le regole vengono dai manuali ufficiali elencati in `MANUALI`; il campo `dubbi` segna quelle da ricontrollare. Test: `node carcassonne/tests/logica.test.js`.

## Le cronache di Aldervane: La nona campana (gioco tattico)

Nella cartella `tattica/` c'è un gioco tattico a turni per telefono, con storia a bivi ed editor. Mondo, personaggi, mappe e grafica sono originali.

- **Battaglia**: movimento a caselle, previsione dello scontro, segni di classe come sasso, carta e forbici (scudo batte lama, lama batte incanto, incanto batte scudo), terreno, livelli, rinforzi, nemici da convincere parlando, clessidra per tornare indietro.
- **Dialoghi in battaglia**: `dialoghi` in una mappa (o nella campagna, per tutte le battaglie) è una lista di `{ quando, turno, chi, con, qui, se, testo }`; con `qui: 'drusk'` il dialogo parte solo se quel compagno è in campo, e vince su quello generico. In ogni dialogo si può scrivere un’espressione: `Maerin (ira): testo` (grave, ira, sorriso, dolore, stupore); i momenti sono in `MOMENTI` di `regole.js`. Ognuno si sente una volta a battaglia; se chi lo apre non è in campo non parte.
- **Storia**: usa `engine.js`, lo stesso formato del lettore. Una scena con il nome di una mappa comincia con quella battaglia. Dopo, nelle condizioni ci sono `turni`, `caduti`, `caduto_<nome>`, `<nome>_con_noi`.
- **Città**: una scena il cui nome comincia con `citta` apre la città (promozioni, armi, cene, abitanti, pattuglie, ampliamenti) finché il giocatore non riparte. Il denaro è la parola `rintocchi`. Se `citta.campi` contiene il nome della scena, al posto della città si apre una sosta all'aperto: i compagni attorno al fuoco (`gente`), cena, armi e allenamento, senza ampliamenti.
- **Incontri**: in `gente`, `se` decide chi c'è (`a e !b`) e `scena` apre una scena della storia, che finisce con `-> citta_torna`. Chi si unisce così arriva un livello sotto la media della squadra. `citta.compagni` sono le frasi dei compagni in piazza.
- **Storia a puntate**: `prosegue` è la scena a cui si torna da un finale provvisorio, `continua` che cosa si legge lì, per titolo del finale. `traslochi` dice dove portare i salvataggi fermi in scene che non esistono più.
- **Volti**: chi parla solo nella storia sta in `comparse` (nome e aspetto).
- **Campana**: il capo squadra, in piedi su una campana (`C`), può suonarla e ferire la Bruma vicina. Raggio 4, un turno sì e uno no. Il danno è 9 più un terzo del livello. Non dà esperienza; la storia tiene il conto in `suonate`. Se la mappa ha `muta: true` la campana non ha batacchio e ci si bussa: la Bruma nemica nel raggio salta il turno, quella amica si cura. Con `suonaOgni: 3` sulla mappa è qualcun altro a suonare, ogni tre turni, contro la Bruma che è con noi (`tocchi`). Un nemico con `conta: 'parola'` fa salire quel ricordo quando cade. Con l'obiettivo `scorta` si fanno passare dei carri (`scorta: [{ nome, sprite, liv, x, y }]`): camminano da soli, due caselle a turno, e la storia ricorda `carri_salvi` e `carri_persi`. Nell'editor si mettono con il pennello «Carri». Con `entro` una battaglia va vinta in un certo numero di turni (`scaduto` è il testo della sconfitta), e con `scortati` a camminare è gente a piedi. I finali veri stanno in `compiuti`, con i loro `epiloghi`. Con `nostra: true` la campana di `suonaOgni` suona per noi e la storia ricorda `spente`; i nemici con `ia: 'quieto'` non combattono e, se nessuno li tocca, si spostano al turno `aprono`. Nel campo `se` di un nemico il punto esclamativo davanti al nome vuol dire «solo se non è successo».
- **Difficoltà**: `COSTANTI.nostre` indebolisce la squadra rispetto ai nemici: `arma` moltiplica la potenza delle armi (0,75), `vita` la vita (0,9).
- **Partite e capitoli**: tre partite per storia. `capitoli` elenca le partenze pronte `{ nome, scena, strada, liv, vars }`, `ricordi` le parole comuni a tutte, `strade` i finali di ogni strada, `compiuti` che cosa si legge ai finali veri.
- **La corda**: una mappa con `corda: true` è una scena a due con un comando solo, senza preparazione e senza clessidra.
- **Danni**: danno = forza + potenza dell'arma − difesa, almeno 1. Al livello 1 un nemico comune regge almeno tre colpi e un attacco doppio non basta mai ad abbatterlo: lo controlla una prova automatica.
- **Schermo di battaglia**: barra sottile in basso; dati, previsione, dialoghi e scontri compaiono in un riquadro sopra la barra (`#pop`). Nel menu si sceglie come mostrare gli scontri, quali, e dove tenere la squadra.
- **Titolo e veste**: `arte.js` disegna con il codice, senza file esterni, il logo («Le cronache di», ALDERVANE in lettere di bronzo, «La nona campana» sul nastro rosso, campana con la cifra IX che oscilla), la bruma, le cornici di carta e i fregi; il foglio di stile le riceve come `--cornice`, `--cornice-notte` e `--grana`. Il logo vale per la storia compresa nel gioco: le storie dell'editor mostrano il loro titolo scritto.
- **Dialoghi**: il testo si scrive poco a poco (`scrittura` in `comune.js`): primo tocco lo completa, secondo prosegue. Respira su virgole, punti e puntini; il ritratto sobbalza sugli esclamativi e sui versi brevi a inizio battuta («Hmpf.», «Mh…»). `PASSO_VOCE` è la tabella di chi parla più lento o più svelto. Se la stessa persona dice più riquadri di fila cambia solo il testo: i rombi in basso dicono quanti sono e la freccia se continua. Un riquadro regge 170 caratteri. Nelle Opzioni (e nel menu di battaglia) c'è la velocità del testo: lento, normale, subito. «Rileggi» mostra le ultime quaranta battute; non si salvano.
- **Promozioni**: dal livello 5, due classi avanzate per ogni classe di partenza, ciascuna con un talento.
- **Legami**: tre dialoghi per coppia. Il grado raggiunto è nella storia come `legame_<a>_<b>`, con i nomi in ordine alfabetico. Un nemico con `se` compare solo se la storia ricorda quella parola; con `debole` colpisce più piano.
- **Sprite**: `sprite-forge.js` è la Forgia dei personaggi; ogni aspetto è un codice corto.
- **Editor**: mappe, squadra, città e legami, storia con mappa dei bivi, prova della battaglia, esporta e importa. Le storie dell'utente restano sul dispositivo.
- **Copri**: chi resta accanto a un compagno prende al suo posto il prossimo colpo (due, se porta lo scudo), fino al turno dopo. **Orme**: i rinforzi si vedono un turno prima; chi occupa la casella li ritarda di un turno.
- **Fasciati**: chi cade tiene quello che ha imparato, ma comincia la battaglia dopo con tre quarti della vita; lo rimettono in forze Ulmgar o Wenlow al fuoco, oppure le bende dell’erboristeria. Il 40% dell’esperienza va a chi ha ferito il nemico.
- **Cose da tenere**: `tieni: [{ x, y, nome }]` in una mappa. I tuoi non ci si possono fermare sopra; se un nemico ci finisce il turno sono perse: una dimezza il premio, tutte fanno perdere (`tieni_perse`).
- **Suonare o bussare**: dalla variabile indicata in `bussare` si può scegliere, su ogni campana. Chi sente bussare tre volte se ne va, i capi no; il conto è in `bussate`.
- **Legami e cene**: un legame può avere `se` e `varianti: [{ se, testi: [null, '…', '…'] }]`; `cene: [{ a, b, se, testo }]` sono gli scambi a tavola.
- **File**: `regole.js` (regole pure, numeri in `COSTANTI`), `campagna.js` (storia compresa), `battaglia.js`, `gioco.js`, `citta.js`, `arruola.js` (i personaggi dell’editor in squadra), `editor.js`, `copione.js` (le conversazioni da leggere e cambiare come una chat), `arte.js` (logo, cornici e fregi disegnati dal codice), `disegni.js` (mondo a caselle da 32 px con bordi raccordati da soli). Le immagini sono in `mondo.png` e `fondali.png`: autori e licenze in `tattica/CREDITI.md`.
- **Personaggi nei dialoghi**: li disegna `figure-motore.js` dalle ricette di `figure-ricette.js` (solo nomi di pezzi e colori: le proporzioni sono fisse); la regola è in `tattica/FIGURE.md`. `figure.js` dice chi porta quale figura. L’editor (Opzioni → «Editor dei personaggi») li cambia e ne crea di nuovi, salvati sul dispositivo con la chiave `figure`. La scheda «Lotta» sceglie classe e armi, prova il personaggio in battaglia e lo mette nella squadra di una storia propria.
- **Cambiare i dialoghi**: Opzioni → «Leggi e cambia i dialoghi», oppure «Rileggi» → «Cambia i testi» durante una scena. Per la storia del gioco le battute cambiate non toccano `campagna.js`: stanno sul dispositivo (chiave `ritocchi`, un elenco di `{k, n, da, a}`: blocco, riga, testo di prima, righe nuove) e si posano sull’originale a ogni avvio; se la storia si aggiorna, ognuna ricerca la sua riga dal testo. «Modifiche» le copia o le salva in un file. Prove: `node tattica/tests/copione.test.js` (`--indice` stampa capitoli e luoghi). Per portarle dentro `campagna.js`: `node tattica/tests/unisci-ritocchi.js FILE [--prova]`.
- **Test**: `node tattica/tests/regole.test.js` per le regole; `node tattica/tests/partite.test.js [strada] [partite] [--bilancio]` fa giocare al computer tutte le strade (con `--bilancio` stampa quanto spesso vince).
