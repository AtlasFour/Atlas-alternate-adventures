// La funzione su Supabase. Si pubblica con un index.ts di una riga che importa questo file da GitHub (vedi LEGGIMI).
import '../parole.js';
import '../logica.js';
import { gestisci } from './cuore.mjs';

const BASE = Deno.env.get('SUPABASE_URL'), K = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const capi = { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' };
async function rpc(nome, corpo) {
  const r = await fetch(`${BASE}/rest/v1/rpc/scarabocchi_${nome}`, { method: 'POST', headers: capi, body: JSON.stringify(corpo) });
  if (!r.ok) throw new Error(nome + ' ' + r.status + ' ' + (await r.text()).slice(0, 200)); return r.status === 204 ? null : r.json();
}
const db = {
  crea: (cod, stato) => rpc('crea', { p_cod: cod, p_stato: stato }), leggi: (cod, io, se) => rpc('leggi', { p_cod: cod, p_io: io, p_se: se }),
  salva: (cod, ver, stato, disegni) => rpc('salva', { p_cod: cod, p_ver: ver, p_stato: stato, p_disegni: disegni }),
  disegni: (cod, k) => rpc('disegni', { p_cod: cod, p_k: k }), via: (cod, io, se) => rpc('via', { p_cod: cod, p_io: io, p_se: se }), elimina: cod => rpc('elimina', { p_cod: cod })
};
// Dice solo «è cambiato qualcosa»: ognuno poi chiede la sua vista. Se l'avviso si perde, i telefoni ricontrollano da soli.
function avvisa(cod, v) {
  const p = fetch(`${BASE}/realtime/v1/api/broadcast`, { method: 'POST', headers: capi, body: JSON.stringify({ messages: [{ topic: 'scara-' + cod, event: 'novita', payload: { v }, private: false }] }) })
    .then(async r => { if (!r.ok) console.error('avviso', r.status, (await r.text()).slice(0, 200)); }).catch(e => console.error('avviso', e.message));
  globalThis.EdgeRuntime?.waitUntil?.(p);
}
const testa = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const dice = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: testa });
Deno.serve(async q => {
  if (q.method === 'OPTIONS') return new Response(null, { headers: testa });
  if (q.method !== 'POST') return dice({ errore: 'solo POST' }, 405);
  try {
    const t = await q.text(); if (t.length > 600000) return dice({ errore: 'troppo grande' }, 413);
    let m; try { m = JSON.parse(t); } catch (e) { return dice({ errore: 'richiesta' }, 400); }
    const r = await gestisci(m, { G: globalThis.GIOCO, db, avvisa }); return dice(r, r.errore ? 400 : 200);
  } catch (e) { console.error(e.message); return dice({ errore: 'riprova' }, 500); }
});
