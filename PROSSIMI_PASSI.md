# Prossimi passi

Punto della situazione per riprendere il lavoro da un'altra sessione (es. Claude Code sul PC).

- App pubblicata: https://atlasfour.github.io/Atlas-alternate-adventures/ (si aggiorna da sola a ogni push su questo branch).
- Branch di lavoro: `claude/youthful-hawking-0nbeb3`.
- Fatto: lettore di avventure a scelte, editor, importazione con capitoli (`----`), ritratti ed espressioni, sfondi, finali, esportazione con immagini.

- Fatto: posizioni in scena (protagonista a sinistra, interlocutore a destra, chi tace in trasparenza) e titoli di capitolo al centro (`# titolo`).
- Fatto: cronologia, salta righe lette, auto, 3 salvataggi per storia, opzioni (velocità, attesa, dimensione testo), nascondi testo, scorciatoie da tastiera, avvisi per scene/finali irraggiungibili.
- Fatto: mappa dei bivi (E.graph) ed effetti `@` (lampo, trema, salta, dissolvenza), ritratti che entrano dai lati, sfondi in dissolvenza.
- La storia "Storia Nick" è stata convertita sul PC (cartella `AAA\Storia 1`), con scelte, finali e immagini: resta solo in locale.

## Da fare

1. Leggere il file **Storia Nick** nella cartella **AAA** del PC e trasformarlo in una storia dell'app:
   - ogni riga che inizia con `----` è un nuovo capitolo;
   - il testo deve **restare in locale**: niente commit e niente pubblicazione della storia. Si importa nell'app con "Importa file" (il file `.txt` o `.json` generato resta sul PC).
2. Aggiungere bivi (`* testo -> capitolo_N`) e finali (`FINE: titolo`) dove indicato dall'utente.
