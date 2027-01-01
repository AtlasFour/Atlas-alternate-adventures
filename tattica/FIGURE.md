# La regola delle figure

Vale per tutti i personaggi nuovi, anche per quelli creati con l'editor. La applica `figure-motore.js`: una ricetta (`figure-ricette.js`) contiene solo nomi di pezzi e colori, **mai misure**.

## Proporzioni fisse
- Tela 96×128, mezza figura di tre quarti verso destra; a sinistra nella scena, specchiata a destra. Si mostra sempre a pixel interi (×3, ×4).
- Cranio unico nelle coordinate del viso: occhi a 6, mento a 19, sommità a −5. Gli occhi cadono a metà testa.
- Capelli, barbe, maschere e copricapi usano **le stesse coordinate del cranio**: non possono staccarsi. La tesa taglia la fronte appena sopra le sopracciglia.
- La testa parte sempre dalla base del collo del corpo che la porta.
- Cambiano solo per specie (`SPECIE`); la corporatura tocca la larghezza del corpo, mai la testa.

## Luce e colore
- Luce dall'alto a destra. Quattro toni per materia: buio, ombra, medio, luce, calcolati da **una** tinta. Saturazione e chiarezza hanno un tetto: per questo un colore acceso esce spento.
- Più di metà figura al buio, chiari sotto il 14% (lo controlla la prova). Un solo accento vivo.
- Nessun contorno nero: piani netti, retino solo dove l'ombra incontra il mezzo tono, filo di luce sul bordo.

## Oggetti
Ogni posto ne tiene uno: arma, schiena, mano che si vede, braccio, petto, cintura (`POSTI` in `figure.js`).

## In battaglia
- La stessa ricetta dà lo sprite della Forgia (`Figure.sprite`): specie, capelli, barba o maschera, copricapo, veste, mantello e colori, portati alla tinta più vicina e un po' più chiari, perché sull'erba si leggano.
- `classe` e `armi` (al massimo due) stanno nella ricetta. Si scelgono le classi di partenza; le armi legate a un personaggio della storia no. In mano si vede sempre l'arma che usa davvero. Senza una scelta, la classe si legge dal ritratto.
- I valori sono quelli della classe (`statDi`), uguali per tutti.
- In una storia il personaggio porta con sé la ricetta (`sprite: '@figura'`, `figura: {…}`): funziona anche su un altro telefono. Se qui lo si modifica, volto e sprite si aggiornano; classe e armi si cambiano nella storia.
- Compagni, capi e comparse della storia prendono lo sprite dal ritratto, sempre: se cambia uno cambia l'altro. Le prime 33 voci di `figure-ricette.js` sono compagni e capi; chi sta dopo e non ha uno `sprite` nella mappa (guardie, minatori, spine) tiene la divisa della sua classe, così le classi nemiche si riconoscono da lontano.
- Nella storia del gioco un personaggio nuovo si arruola in città o in una sosta (`arruola.js`), dal capitolo indicato in `arruolaDal` (il 2; una storia che non lo indica non ha limiti): paga le armi che porta, parte vicino al livello della squadra, e la sua scheda intera resta nella partita (`corsa.assunti`). Chi porta il nome di qualcuno della storia non può entrare; le creature della Bruma solo quando ce n'è già una in squadra.
- Un codice della Forgia scelto a mano nell'editor delle storie vince su tutto.

## Aggiungere un pezzo
Una funzione nel gruppo giusto del motore, una voce in `VOCI` o `POSTI`, poi `node tests/figure.test.js`: prova ogni pezzo su ogni specie e trecento personaggi a caso.

## Chi ha una figura
Tutti quelli che parlano, compagni, capi e comparse, e quasi tutti i nemici con un nome. Senza figura restano lupi, porte e oggetti: per loro si usa lo sprite. Chi parla e non ce l'ha fa fallire la prova.

## Razze, classi e mosse arrivate dall'officina
- Razze in più: mezzelfo, halfling, gnomo, goblin, mezzorco, orco, dragonide, tiefling, demone, lupo mannaro. Le figure della storia non cambiano: lo controlla la prova qui sotto.
- Sedici classi in più, due avanzate ciascuna, in `regole.js` (`NUOVE`). Le ricette di partenza sono in `figure-modelli.js`.
- In battaglia la mossa la sceglie `Sprite.mossa` (`comune.js`): colpo normale, secondo colpo, critico, rincorsa. Nei dialoghi il ritratto di chi parla si muove finché la frase si scrive.
- `sprite-forge.js`, `figure-motore.js` e `figure-modelli.js` sono scritti da `node strumenti/porta-nel-gioco.mjs`, a partire dall'officina: si cambia l'officina e si rilancia, non si toccano qui.
- Prova: `node strumenti/prova-gioco.mjs`. Il gioco com'era prima è in `strumenti/originali/gioco-prima-delle-nuove-classi`.
