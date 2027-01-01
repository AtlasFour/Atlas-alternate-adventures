# Rintocchi di Aldervane

Gioco di parole a squadre, 3-28 persone, ognuno dal suo telefono, TV facoltativa. In linea: https://rintocchi.vercel.app

- `web/`: le pagine. `prendi.sh` scarica motori, sfondi, caratteri e musiche dal repository Atlas-alternate-adventures, a commit fissi. Va eseguito una volta anche in locale.
- `server/`: la funzione Supabase `rintocchi` (progetto dawildtorio, `verify_jwt` spento). `logica.js` sono le regole, `parole.js` i nomi delle campane, `cuore.mjs` viene da Scarabocchi (in più passa chi è collegato a `tic`).
- Database: schema `rintocchi`, migrazione `rintocchi_tavolo`, copiata in `server/tavolo.sql`.
- `prove/`: `node prove/prova.mjs` per le regole; `node prove/servi.mjs` e poi `python3 prove/gioca.py` per una partita simulata nel browser.

Se cambi `server/` va ripubblicata la funzione su Supabase; se cambi `web/` va ripubblicato il progetto `rintocchi` su Vercel.
Comando di build su Vercel: `sh prendi.sh && node --check web/app.js`, cartella pubblicata `web`.

## Due, tre o quattro torri

Si sceglie in Opzioni. Con due torri si suona a turno. Con tre o quattro suonano tutte insieme: ogni torre capisce il suo codice e prova a rubare quello della torre successiva. Un'eco vale un punto, una stonatura ne toglie uno; si finisce al giro in cui una torre ha due echi, o dopo sei giri. In `logica.js` queste parti passano da `molte(P)`.
