// La funzione di Rintocchi su Supabase. Si entra con il codice della partita, per questo non serve un JWT.
import './parole.js';
import './logica.js';
import { gestisci } from './cuore.mjs';

const BASE = Deno.env.get('SUPABASE_URL'), K = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const capi = { apikey: K!, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' };
async function rpc(nome: string, corpo: unknown) {
  const r = await fetch(`${BASE}/rest/v1/rpc/rintocchi_${nome}`, { method: 'POST', headers: capi, body: JSON.stringify(corpo) });
  if (!r.ok) throw new Error(nome + ' ' + r.status + ' ' + (await r.text()).slice(0, 200)); return r.status === 204 ? null : r.json();
}
const db = {
  crea: (cod: string, stato: unknown) => rpc('crea', { p_cod: cod, p_stato: stato }), leggi: (cod: string, io: string, se: string) => rpc('leggi', { p_cod: cod, p_io: io, p_se: se }),
  salva: (cod: string, ver: number, stato: unknown) => rpc('salva', { p_cod: cod, p_ver: ver, p_stato: stato }), disegni: () => ({}),
  via: (cod: string, io: string, se: string) => rpc('via', { p_cod: cod, p_io: io, p_se: se }), elimina: (cod: string) => rpc('elimina', { p_cod: cod })
};
// Dice solo «è cambiato qualcosa», e se riguarda una sola torre («s»): ognuno poi chiede la sua vista.
function avvisa(cod: string, v: number | null, s?: number) {
  const p = fetch(`${BASE}/realtime/v1/api/broadcast`, { method: 'POST', headers: capi, body: JSON.stringify({ messages: [{ topic: 'rinto-' + cod, event: 'novita', payload: { v, s }, private: false }] }) })
    .then(async r => { if (!r.ok) console.error('avviso', r.status, (await r.text()).slice(0, 200)); }).catch(e => console.error('avviso', e.message));
  (globalThis as any).EdgeRuntime?.waitUntil?.(p);
}
const testa = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const dice = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: testa });
Deno.serve(async q => {
  if (q.method === 'OPTIONS') return new Response(null, { headers: testa });
  if (q.method !== 'POST') return dice({ errore: 'solo POST' }, 405);
  try {
    const t = await q.text(); if (t.length > 20000) return dice({ errore: 'troppo grande' }, 413);
    let m; try { m = JSON.parse(t); } catch { return dice({ errore: 'richiesta' }, 400); }
    const r: any = await gestisci(m, { G: (globalThis as any).GIOCO, db, avvisa }); return dice(r, r.errore ? 400 : 200);
  } catch (e) { console.error((e as Error).message); return dice({ errore: 'riprova' }, 500); }
});
