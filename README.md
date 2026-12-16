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
- **Gioco**: tocca per avanzare, ↶ per annullare l'ultimo passo, salvataggio automatico, galleria dei finali.

## Formato delle storie

```
titolo: Nome della storia
autore: Il tuo nome
descrizione: Una riga di presentazione
variabili: fiducia=0, chiave=no
personaggi: Lia=#f0b25a, Oren=#6fb3ff

=== nome_scena
sfondo: #1d2b3a                 (colore, gradiente CSS o URL di un'immagine)
Testo di narrazione.
Lia: Una battuta di dialogo.
> Narrazione che contiene: due punti
~ fiducia + 1                   (anche - e =)
~ chiave = si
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
- `FINE:` chiude la partita e sblocca il finale nella galleria.

Esempio completo: `esempio.js` (La Torre dei Quattro Venti).

## Test

```bash
node tests/engine.test.js
```
