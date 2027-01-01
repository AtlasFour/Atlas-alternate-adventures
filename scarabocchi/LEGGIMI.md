# Scarabocchi di Aldervane

Telefono senza fili con i disegni, per 3-12 persone. Ognuno gioca dal suo telefono, la TV (facoltativa) fa da tabellone.

## Come si gioca

1. Un telefono apre la partita e mostra un QR, nuovo a ogni partita. Gli altri lo inquadrano e si fanno il personaggio: razza, classe, colore, viso.
2. Ognuno sceglie una parola fra tre, o ne scrive una sua, e la disegna.
3. I quaderni passano di mano: chi riceve un disegno scrive cosa ci vede, chi riceve un titolo lo disegna. Nessuno riceve due volte di fila lo stesso quaderno.
4. Alla fine i quaderni si sfogliano uno per volta. Il proprietario della parola volta le pagine e premia il disegno o il titolo migliore (non il proprio): vale un punto. Intanto tutti votano quanto la parola finale è vicina a quella di partenza: lontana 0, vicina 1, uguale 2. La media, arrotondata, va a chi ha scritto l'ultimo titolo e a chi ha fatto l'ultimo disegno, che per questo non votano. Se le parole sono identiche i due punti arrivano da soli.
5. Dopo l'ultimo giro ci sono i punti di tutti e l'album completo, da salvare come immagini.

Se qualcuno chiude per sbaglio, riapre il gioco o inquadra di nuovo il QR e riprende da dove era; da un altro browser tocca il suo nome.

Mentre si disegna: due dita per ingrandire, tavolozza per gli altri colori.

Regole a scelta: giri, quante volte si indovina, un disegno in più alla fine, tempi, uno o due premi, gruppi di parole.

## Tabellone

- **TV con browser**: si apre il gioco lì, «Questo è lo schermo della TV», e si scrive il codice. La TV può anche ospitare la partita.
- **Chromecast o duplicazione dello schermo**: si duplica il telefono che ospita e si sceglie «Questo telefono fa da tabellone». Quel telefono non gioca, perché si vedrebbe tutto.
- **Da computer** con Chrome: «Trasmetti il tabellone» (non ancora provato con un Chromecast vero).

## Com'è fatto

Solo file statici, niente da compilare e niente server nostro. Chi ospita tiene la partita; i telefoni si trovano con PeerJS e parlano tra loro via WebRTC. Se non ci riescono, i messaggi passano cifrati da un servizio MQTT pubblico.

| File | Cosa fa |
| --- | --- |
| `logica.js` | regole, turni, voti, cosa può vedere ciascuno |
| `parole.js` | le parole, divise in gruppi: si aggiungono qui |
| `tela.js` | foglio da disegno, secchiello, disegni che si rifanno da soli |
| `avatar.js` | razze, classi e colori sopra `sprite-forge.js` |
| `tavolo.js` | collegamento tra telefoni, preso da `carcassonne/` |
| `app.js`, `style.css` | schermate |

La cartella è autonoma. Per provarla: `python3 -m http.server 8000` da qui dentro, poi http://localhost:8000. Perché entrino altri telefoni serve un indirizzo https (GitHub Pages): i collegamenti cifrati non partono da un indirizzo http di casa.

Test: `node tests/logica.test.js`. Crediti di immagini e caratteri in `CREDITI.md`.
