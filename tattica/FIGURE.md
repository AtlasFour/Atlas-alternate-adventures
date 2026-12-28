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

## Aggiungere un pezzo
Una funzione nel gruppo giusto del motore, una voce in `VOCI` o `POSTI`, poi `node tests/figure.test.js`: prova ogni pezzo su ogni specie e trecento personaggi a caso.

## Chi ha una figura
Tutti quelli che parlano, compagni, capi e comparse, e quasi tutti i nemici con un nome. Senza figura restano lupi, porte e oggetti: per loro si usa lo sprite. Chi parla e non ce l'ha fa fallire la prova.
