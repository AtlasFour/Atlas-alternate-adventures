// Il tavolo sul server: legge la partita, applica le mosse, la salva, risponde con la vista di quel telefono.
// Non sa nulla di Supabase: il database (db) e l'avviso agli altri (avvisa) arrivano da fuori, così si prova con node.
const TENTATIVI = 30, corto = (s, a, b) => typeof s === 'string' && s.length >= a && s.length <= b;
const aspetta = ms => new Promise(si => setTimeout(si, ms));
// Un numero che cambia se cambia chi è collegato, senza dire chi: i codici dei telefoni non devono uscire da qui.
const impronta = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };

export async function gestisci(m, { G, db, avvisa }) {
  if (!m || typeof m !== 'object' || !/^[A-Z]{6}$/.test(m.cod) || !corto(m.io, 12, 40) || !corto(m.se, 8, 40)) return { errore: 'richiesta' };
  const { cod, io, se } = m, mosse = Array.isArray(m.m) ? m.m.filter(a => a && typeof a === 'object' && corto(a.x, 4, 40)).slice(0, 8) : [];
  const esce = async () => { if (await db.via(cod, io, se)) avvisa(cod, null); return { via: 1 }; };
  if (m.via && !mosse.length) return esce();
  if (m.crea) {
    const P = G.nuova(m.crea.cfg); P.capo = io; if (m.crea.profilo) G.mossa(P, io, { ...m.crea.profilo, t: 'profilo' }, Date.now(), [io]);
    if (!await db.crea(cod, P)) return { pieno: 1 };
  }
  let r, no;
  for (let n = 0; ; n++) {
    r = await db.leggi(cod, io, se); if (!r) return { manca: 1 };
    if (m.crea && r.stato.capo !== io) return { manca: 1 };
    G.riprendi(r.stato);
    const ora = Date.now(); let nuovo = G.tic(r.stato, ora, r.presenti); no = [];
    const buone = []; let detto = nuovo;
    for (const a of mosse) {
      if (a.c?.t === 'fine' && r.stato.capo === io) { await db.elimina(cod); avvisa(cod, null); return { manca: 1 }; }
      let ok = false; try { ok = a.c ? G.comandoDi(r.stato, io, a, ora, r.presenti) : G.mossa(r.stato, io, a, ora, r.presenti); } catch (e) { /* mossa malfatta */ }
      if (ok) { nuovo = true; if (a.c) detto = true; else buone.push(a); } else no.push(a.x);
    }
    if (!nuovo) { if (r.arrivato) avvisa(cod, null); break; }
    // Qualcuno ha salvato nel frattempo: si rilegge e si riprova, così nessuna mossa va persa.
    if (await db.salva(cod, r.ver, r.stato, G.stacca(r.stato))) { r.ver++; avvisa(cod, r.ver, detto || r.arrivato ? undefined : G.riguarda?.(r.stato, io, buone)); break; }
    if (n >= TENTATIVI) throw new Error('troppe mosse insieme');
    await aspetta(15 + Math.random() * 90);
  }
  if (m.via) return esce();
  const k = r.ver + ':' + impronta([...r.presenti].sort().join()), P = r.stato, ora = Date.now();
  const vuole = Array.isArray(m.d) ? m.d.filter(x => typeof x === 'string' && /^\d{1,4}-\d{1,2}-\d{1,2}-\d{1,2}$/.test(x)).slice(0, 12) : [];
  // «tic»: fra quanto ribussare. Chi ha i comandi bussa per primo; gli altri solo se lui tace, così non arrivano tutti insieme.
  return { ver: r.ver, k, no, s: k !== m.k || mosse.length ? G.vista(P, io, r.presenti, ora) : undefined, tic: G.prossimo(P) == null ? null : Math.max(0, G.prossimo(P) - ora) + (io === P.capo ? 0 : 900), dis: vuole.length ? await db.disegni(cod, vuole) : undefined };
}
