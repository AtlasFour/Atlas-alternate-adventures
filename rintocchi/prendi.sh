#!/bin/sh
# Prende motori, sfondi, caratteri e musiche dal repository di Aldervane, a versioni fisse. Lo esegue Vercel a ogni pubblicazione.
set -e
R=https://raw.githubusercontent.com/AtlasFour/Atlas-alternate-adventures
S=$R/83d40daaa2b6df2e1e2a185075c55cb2f996b071/scarabocchi
T=$R/e70e1ccf1ce50b8ad1b6f3c5bec1b4b32a22de23/tattica
cd "$(dirname "$0")/web"; mkdir -p lib font musica
p() { curl -fsSL --retry 3 -o "$2" "$1"; }
for f in style.css avatar.js tavolo.js lib/qrcode.js font/LICENZA-alegreya.txt font/LICENZA-grenze-gotisch.txt font/alegreya-latin-500-italic.woff2 font/alegreya-latin-500-normal.woff2 font/alegreya-latin-800-normal.woff2 font/grenze-gotisch-latin-700-normal.woff2; do p $S/$f $f; done
for f in sprite-forge.js aspetti.js fondali.png citta.png musica/notte.mp3 musica/bruma.mp3; do p $T/$f $f; done
sed -i 's#functions/v1/scarabocchi#functions/v1/rintocchi#; s#realtime:scara-#realtime:rinto-#' tavolo.js
grep -q functions/v1/rintocchi tavolo.js && grep -q realtime:rinto- tavolo.js
# Con tante persone: un avviso che riguarda un'altra torre non fa richiedere la partita, e le richieste si sparpagliano di più.
sed -i 's#novita(m.payload.payload?.v ?? null);#novita(m.payload.payload?.v ?? null, m.payload.payload?.s);#; s#avvisi(cod, v => { if (v !== null)#avvisi(cod, (v, s) => { if (s != null \&\& root.RIGUARDA \&\& !root.RIGUARDA(s)) return; if (v !== null)#; s#tra(Math.random() \* 120); }, f.grido)#tra(Math.random() * (root.SPARGI?.() ?? 120)); }, f.grido)#' tavolo.js
for w in 'payload?.s);' 'root.RIGUARDA(s)' 'root.SPARGI'; do grep -qF "$w" tavolo.js; done
