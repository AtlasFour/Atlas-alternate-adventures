// Un database finto, in memoria, con le stesse regole di server/tavolo.sql: serve alle prove.
export function finto(ritardo = () => 0) {
  const T = new Map(), copia = x => JSON.parse(JSON.stringify(x)), dorme = () => new Promise(s => setTimeout(s, ritardo())), VIVO = 25000;
  return { T,
    async crea(cod, stato) { await dorme(); if (!T.has(cod)) T.set(cod, { ver: 1, stato: copia(stato), qui: new Map(), dis: {} }); return true; },
    async leggi(cod, io, se) { await dorme(); const t = T.get(cod); if (!t) return null; const ora = Date.now(), prima = t.qui.get(io)?.t; t.qui.set(io, { t: ora, se }); return copia({ ver: t.ver, stato: t.stato, arrivato: !prima || prima < ora - VIVO, presenti: [...t.qui].filter(([, x]) => x.t > ora - VIVO).map(([k]) => k) }); },
    async salva(cod, ver, stato, dis) { await dorme(); const t = T.get(cod); if (!t || t.ver !== ver) return false; t.ver++; t.stato = copia(stato); t.dis = { ...copia(dis), ...t.dis }; return true; },
    async disegni(cod, k) { await dorme(); const d = T.get(cod)?.dis || {}; return Object.fromEntries(k.filter(x => d[x]).map(x => [x, d[x]])); },
    async via(cod, io, se) { const t = T.get(cod); return !!t && t.qui.get(io)?.se === se && t.qui.delete(io); },
    async elimina(cod) { T.delete(cod); } };
}
