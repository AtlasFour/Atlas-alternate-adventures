# La regola dei ritratti

Vale per tutti i personaggi, senza eccezioni. Il motore (`ritratti-motore.js`) la applica da solo: una ricetta non può violarla.

## 1. Principio

Il ritratto **si costruisce, non si converte**. Nessun pixel viene da una foto o da un'illustrazione: quelle servono solo da riferimento per scegliere sagoma, colori e carattere. Ogni ritratto è fatto di parti disegnate sullo stesso canone e passate dalla stessa regola di luce e di colore.

## 2. Tela, posa, luce

| Cosa | Misura |
|---|---|
| Tela | 64×64 px, fondo trasparente, mostrata a multipli interi (×4 = 256, ×6 = 384) |
| Posa | tre quarti, busto tagliato dal bordo in basso |
| Verso | tutti disegnati che guardano **a destra**; chi sta a destra nel dialogo si specchia |
| Luce | una sola, dall'alto e **dal lato verso cui si guarda** (in alto a destra sulla tela) |
| Controluce | 1 px rosa crepuscolo (`#f0708a` al 50%) sul bordo sinistro e in alto a sinistra della sagoma, mai su pelle in luce |
| Arco piccolo | ritaglio 40×45 a 1:1, da `cx−20, ey−25`: mai riscalato |

**Perché 64 e non 80 o 96.** Provate tutte e tre sul fondale. A 64 il pixel del ritratto è più grosso di quello del fondale e si legge subito come pixel art; l'arco 40×45 è un ritaglio esatto. A 80 e 96 i visi si svuotano e tornano verso il realistico, servirebbero lineamenti ridisegnati e molto più dettaglio, e l'arco andrebbe rimpicciolito. La prova non è del tutto alla pari: a 80 e 96 occhi, naso e bocca sono gli stessi pixel del 64.

## 3. Canone della testa (adulto umano)

Centro del viso `cx = 32`, riga degli occhi `ey = 27`. Misure in px, y rispetto alla riga degli occhi.

| Punto | y | Note |
|---|---|---|
| Cima del cranio | −17 (y 10) | i capelli aggiungono 2–5 px |
| Sopracciglia | −4 | 7 px il vicino, 5 il lontano |
| Occhi | −1 … +2 | vicino 6 px (x −7…−2), lontano 5 px (x 4…8), 5 px tra i due |
| Punta del naso | +6 | dorso a x +3 |
| Bocca | +10/+11 | 6–7 px, centro a x +2,5 |
| Mento | +16 (y 43) | |
| Collo | fino a y 46 | mezza larghezza 5,5, sempre in ombra |
| Spalle | da y 46 | mezza larghezza 23 |

Viso largo 23 px (da −12 a +11): l'asse è spostato a destra di 1,5 px, l'orecchio si vede solo a sinistra.

### Varianti

| Specie | cx, ey | Larghezza | Sopra / sotto gli occhi | Collo | Spalle | Segni obbligati |
|---|---|---|---|---|---|---|
| umano | 32, 27 | 1 | 1 / 1 | 5,5 | 23 | — |
| elfo | 32, 27 | 0,93 | 1 / 1,05 | 4,5 | 20 | orecchio a punta fino a x −20, disegnato sopra i capelli |
| nano | 32, 30 | 1,14 | 0,94 / 0,92 | 8 | 28 | testa 3 px più bassa, niente collo visibile, naso grosso |
| bimbo | 32, 34 | 0,95 | 0,98 / 0,74 | 3,5 | 14 | occhi «grandi» (una riga in più), naso piccolo |
| bruma | 32, 30 | — | — | — | 22 | niente viso: cappuccio, buio, luci |
| teschio | 32, 27 | 0,95 | — | 3 | 19 | volto d'osso dentro il cappuccio |

### Testa e busto non sono mai rigidi

- **Testa**: `china` da −8° a +8° attorno alla base del cranio (13 px sotto gli occhi). Più = china in avanti, meno = mento in su. `sporge` la sposta di ±1–2 px rispetto al busto. Occhi e bocca restano righe orizzontali: l'inclinazione si legge dalla loro posizione.
- **Busto**: la spalla lontana (a destra) è larga l'84% dell'altra e fino a 1,2 px più alta; l'asse del busto sta 2 px a sinistra del viso.

**Anziano** non è una specie: è `eta: 2` su qualunque specie. Aggiunge orbite in ombra, occhiaie, una ruga sulla fronte, due pieghe ai lati della bocca.

## 4. Colore

Ogni materiale ha **6 toni** fatti dal motore a partire da un solo colore base (quello dello sprite):

| Tono | Uso | Ricetta |
|---|---|---|
| 0 | contorno e righe (ciglia, bocca) | base + inchiostro `#170c1e` 80% |
| 1 | ombra fonda | base + viola `#2c1438` 64% |
| 2 | ombra | base + viola 34% |
| 3 | base | base intonata al crepuscolo `#6a4058` (16%; pelle 8%) |
| 4 | luce | base + candela `#ffd9a0` 26% |
| 5 | lampo | base + `#fff2d0` 52% (solo pochi pixel) |

- La pelle ombreggia verso il rosso-viola (`#6e2a4a`, `#431a3a`), il metallo ha più contrasto e il lampo quasi bianco.
- Il bianco dell'occhio e le labbra **non sono colori propri**: sono la pelle mescolata con bianco sporco e con il rosso delle labbra.
- Niente nero puro e niente bianco puro, tranne il lampo delle luci della Bruma.
- Tetto: 48 colori per ritratto.

## 5. Forma e ombra

- **Regola unica della luce** per ogni massa (capelli, barba, vesti, spallacci, cappuccio): 2–3 px di luce sul bordo in alto a destra, 3–5 px d'ombra sul bordo in basso a sinistra (il primo terzo è ombra fonda), base in mezzo. Quattro toni a fasce nette.
- **Ombra portata**: ogni forma getta 1–2 px d'ombra su quella che ha sotto, in basso a sinistra.
- **Viso a tre fasce**: ombra sul lato vicino (sinistra), base al centro, luce su fronte, zigomo e mento verso destra. Il confine segue i piani del viso, non è una riga dritta.
- **Contorno**: 1 px fuori dalla sagoma, col tono 0 del materiale che tocca. Dentro la sagoma niente contorni: le forme si separano con l'ombra portata.

## 6. Lineamenti

Sono pochi pixel fissi presi dalle rampe di pelle e capelli, mai appoggiati sopra con colori estranei.

- **Occhi**: una riga di ciglia (tono 0), iride scura sopra e colorata sotto, un pixel di lampo dal lato della luce, palpebra inferiore in tono d'ombra. Sei forme: normali, grandi, stretti, duri, stanchi, chiusi.
- **Sopracciglia**: tono dei capelli. Cinque forme: dritte, severe, tristi, alte, folte.
- **Naso**: mai una riga di contorno. Ombra a sinistra del dorso dall'angolo dell'occhio, luce sulla punta, un pixel di narice.
- **Bocca**: una riga scura, il labbro di sotto, 3 px d'ombra sotto il labbro.

## 7. Capelli, barbe, vesti

- **Capelli a masse**: una sagoma chiusa per massa, con 3–6 punte che rompono il contorno; al massimo 3–5 ciocche (righe d'ombra di 1 px) e 1–2 fasce di luce spesse 2 px col lampo al centro. Mai fili singoli.
- **Barba**: stessa rampa dei capelli. La barba corta è un materiale a sé (pelle mescolata ai capelli), a tinta piatta.
- **Vesti**: al massimo 3 materiali nel busto, 3–5 pieghe curve, un fermaglio al massimo.
- **Oggetto**: uno solo, dietro la spalla, che racconta il mestiere (ascia, faretra, bastone, lancia, arco, falce, spada, mazza; il bicchiere con la luce per il Campanaro).
- **Bruma**: cappuccio con l'orlo che gira attorno a un'apertura buia. Dentro solo luci: due «occhi» e poche luci con l'alone, sempre negli stessi posti. I Quieti hanno occhi tondi e bassi e qualche luce che esce dal cappuccio (senza contorno); i Rovi due braci a fessura.

## 8. Vietato

- Rumore, grana, sfumature continue, anti-alias.
- Dithering di qualunque tipo.
- Pixel isolati: un pixel è isolato se nessuno degli 8 vicini ha il suo stesso materiale e tono. Quelli non voluti devono essere **zero**: `Motore.controlla(ricetta)` li conta sulle 4 pose (oggi 0 su 53 ricette). Non contano i pixel messi apposta: lineamenti, segni, luci.
- Contorni neri interni, colori fuori dalle rampe, più di una fonte di luce.
- Pixel presi da foto o illustrazioni.

## 9. Come si distingue un personaggio

Nell'ordine, dal più forte al più debole:

1. **Sagoma**: taglio di capelli, copricapo, spalle. Deve leggersi nell'arco 40×45.
2. **Due colori dominanti** presi dallo sprite (capelli e veste, o cappuccio e luci).
3. **Canone**: specie, larghezza del viso, mascella, mento, guance.
4. **Lineamenti**: occhi, sopracciglia, naso, bocca.
5. **Un segno** solo: cicatrice, lentiggini, occhiaie.

Due personaggi non possono avere uguali i punti 1 e 2 insieme.

## 10. Espressioni e vita

- **Espressione di riposo**: ogni ricetta ha la sua, fatta di `china`, `sguardo` (iride spostata di 1 px), `palpebre` a mezz'asta, una forma per ciascun sopracciglio e la bocca. È il carattere: due personaggi non devono averla uguale se hanno anche sagome vicine.
- **Espressioni**: cambiano solo sopracciglia e bocca (neutra, grave, ira, sorriso, dolore, stupore). Occhi, testa e busto restano fermi.
- **Battito**: l'occhio chiuso è la riga di ciglia abbassata di 1 px. Per la Bruma le due luci grandi diventano una riga di 3 px.
- **Respiro**: 4 pose. Nelle pose 1 e 2 il busto scende di 1 px, la testa no. La posa 3 ha gli occhi chiusi. Le luci dello sciame girano di 1 px per posa.
