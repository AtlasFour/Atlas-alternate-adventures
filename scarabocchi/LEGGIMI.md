# Scarabocchi di Aldervane

Telefono senza fili con i disegni, per 3-12 persone. Ognuno gioca dal suo telefono, la TV (facoltativa) fa da tabellone.

## Come si gioca

1. Un telefono apre la partita e mostra un QR, nuovo a ogni partita. Gli altri lo inquadrano e si fanno il personaggio: razza, classe, colore, viso.
2. Ognuno sceglie una parola fra tre, o ne scrive una sua, e la disegna.
3. I quaderni passano di mano: chi riceve un disegno scrive cosa ci vede, chi riceve un titolo lo disegna. Nessuno riceve due volte di fila lo stesso quaderno.
4. Alla fine i quaderni si sfogliano uno per volta. Le pagine si voltano da sole (il proprietario della parola e chi ha i comandi possono fermarle o accelerare, e dalle regole si spengono); intanto tutti possono lanciare faccine. Il proprietario premia il disegno o il titolo migliore (non il proprio): vale un punto. Intanto tutti votano quanto la parola finale è vicina a quella di partenza: lontana 0, vicina 1, uguale 2. La media, arrotondata, va a chi ha scritto l'ultimo titolo e a chi ha fatto l'ultimo disegno, che per questo non votano. Se le parole sono identiche i due punti arrivano da soli.
5. Dopo l'ultimo giro ci sono i punti di tutti e l'album completo, da salvare come immagini.

Se qualcuno chiude per sbaglio, riapre il gioco o inquadra di nuovo il QR e riprende da dove era; da un altro browser tocca il suo nome. Chi esce non si aspetta: si va avanti con la sua bozza, o con un foglio bianco.

Chi ha già consegnato può dire «Sbrigati!»: vibra il telefono di chi manca (non su iPhone, che non lo permette alle pagine web: lì si vede soltanto).

Mentre si disegna: due dita per ingrandire, tavolozza per gli altri colori.

Regole a scelta: giri, quante volte si indovina, un disegno in più alla fine, tempi, uno o due premi, gruppi di parole.

Quello che fai passa ogni volta a una persona diversa, e mentre disegni vedi a chi. I voti hanno un tempo (30 secondi, si cambia dalle regole), con una barra che si consuma: allo scadere valgono i voti arrivati. A fine partita tutti votano il disegno migliore: si sceglie fra uno per giocatore (premiato, se ne ha, altrimenti a caso) e chi vince prende 2 punti.

Chi aspetta può toccare il proprio personaggio: si muove anche sugli altri telefoni in attesa e sulla TV.

Dal menu chiunque manda il link della partita: chi lo apre entra, o tocca il suo nome e riprende il suo posto.

## Tabellone

- **TV con browser**: si apre il gioco lì, «Questo è lo schermo della TV», e si scrive il codice. La TV può anche aprire la partita.
- **Chromecast o duplicazione dello schermo**: si duplica il telefono che ha i comandi e si sceglie «Questo telefono fa da tabellone». Quel telefono non gioca, perché si vedrebbe tutto.
- **Da computer** con Chrome: «Trasmetti il tabellone» (non ancora provato con un Chromecast vero).

## Com'è fatto

Le pagine sono file statici, niente da compilare. La partita invece sta su Supabase (progetto `dawildtorio`, schema `scarabocchi`), non nel telefono di chi l'ha aperta: chiunque può chiudere il gioco e gli altri continuano. Chi ha i comandi può uscire e passano a un altro; se sparisce, chiunque può prenderli.

Ogni telefono manda le mosse alla funzione `scarabocchi`, che applica le regole di `logica.js`, salva e risponde con quello che quel telefono può vedere. Supabase Realtime avvisa gli altri che c'è qualcosa di nuovo, senza dire cosa. Aprire una partita cancella quelle ferme da più di un giorno.

| File | Cosa fa |
| --- | --- |
| `logica.js` | regole, turni, voti, cosa può vedere ciascuno |
| `parole.js` | le parole, divise in gruppi: si aggiungono qui |
| `tela.js` | foglio da disegno, secchiello, disegni che si rifanno da soli |
| `avatar.js` | razze, classi e colori sopra `sprite-forge.js` |
| `tavolo.js` | collegamento con la partita sul server |
| `server/cuore.mjs` | il tavolo sul server: applica le mosse e risponde |
| `server/funzione.mjs`, `server/tavolo.sql` | la funzione e le tabelle su Supabase |
| `app.js`, `style.css` | schermate |

La cartella è autonoma. Per provarla: `python3 -m http.server 8000` da qui dentro, poi http://localhost:8000.

**Se cambi `logica.js`, `parole.js` o `server/`** va ripubblicata anche la funzione su Supabase, altrimenti il server usa le regole vecchie: dopo il push, il suo `index.ts` è una riga sola, con il commit nuovo al posto di COMMIT (e `verify_jwt` spento, perché si entra con il codice della partita):

`import 'https://raw.githubusercontent.com/AtlasFour/Atlas-alternate-adventures/COMMIT/scarabocchi/server/funzione.mjs';`

Test: `node tests/logica.test.js` e `node tests/tavolo.test.mjs`. Crediti di immagini e caratteri in `CREDITI.md`.
