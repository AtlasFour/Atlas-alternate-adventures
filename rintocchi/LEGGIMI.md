# Rintocchi di Aldervane

Gioco di parole a squadre, 3-12 persone, ognuno dal suo telefono, TV facoltativa. In linea: https://rintocchi.vercel.app

- `web/`: le pagine. `prendi.sh` scarica motori, sfondi, caratteri e musiche dal repository Atlas-alternate-adventures, a commit fissi. Va eseguito una volta anche in locale.
- `server/`: la funzione Supabase `rintocchi` (progetto dawildtorio, `verify_jwt` spento). `logica.js` sono le regole, `parole.js` i nomi delle campane, `cuore.mjs` viene da Scarabocchi (in più passa chi è collegato a `tic`).
- Database: schema `rintocchi`, migrazione `rintocchi_tavolo`, copiata in `server/tavolo.sql`.
- `prove/`: `node prove/prova.mjs` per le regole; `node prove/servi.mjs` e poi `python3 prove/gioca.py` per una partita simulata nel browser.

Se cambi `server/` va ripubblicata la funzione su Supabase; se cambi `web/` va ripubblicato il progetto `rintocchi` su Vercel.
Comando di build su Vercel: `sh prendi.sh && node --check web/app.js`, cartella pubblicata `web`.
