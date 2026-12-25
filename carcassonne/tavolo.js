// Più telefoni sulla stessa partita. Chi ospita tiene la partita vera; gli ospiti mandano mosse e ricevono lo stato.
// I telefoni si trovano con il servizio gratuito PeerJS, poi parlano tra loro (WebRTC, cifrato).
(function (root) {
  const PREF = 'carcassonne-in-tavola-', OGNI = 5000, MUTO = 16000, RIPROVA = 3000;
  const LETTERE = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const nuovoCodice = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => LETTERE[b % 24]).join('');
  const carica = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });
  const peer = async id => { if (!root.Peer) await carica('lib/peerjs.js'); return id ? new root.Peer(id, root.CARCA_PEER || {}) : new root.Peer(root.CARCA_PEER || {}); };

  // f: stato() -> dati da mandare, mossa(a, io) -> true se accettata, cambia() quando cambiano i collegamenti
  function ospita(cod, f) {
    let p = null, vivo = true, invio = null; const chi = new Map(), viste = new Set(), t = { ruolo: 'host', cod, stato: 'apro' };
    const segna = s => { if (vivo && t.stato !== s) { t.stato = s; f.cambia(); } };
    const manda = (c, m) => { try { if (c.open) c.send(m); } catch (e) { /* si ricollegherà */ } };
    async function apri() {
      if (!vivo) return;
      try { p = await peer(PREF + cod); } catch (e) { segna('fuori'); return void setTimeout(apri, RIPROVA); }
      if (!vivo) return p.destroy();
      const q = p;
      q.on('open', () => segna('aperto'));
      q.on('disconnected', () => { segna('fuori'); setTimeout(() => { if (vivo && q === p && !q.destroyed && q.disconnected) q.reconnect(); }, RIPROVA); });
      q.on('error', e => { if (e.type === 'peer-unavailable' || e.type === 'webrtc') return; segna('fuori'); if (e.type === 'unavailable-id' || q.destroyed) { q.destroy(); if (q === p) setTimeout(apri, RIPROVA); } });
      q.on('connection', c => {
        const via = () => { if (chi.delete(c)) f.cambia(); };
        c.on('open', () => { chi.set(c, { io: '', t: Date.now() }); f.cambia(); });
        c.on('data', m => {
          const x = chi.get(c); if (!x || !m || typeof m !== 'object') return;
          x.t = Date.now();
          if (m.t === 'ping') return manda(c, { t: 'pong' });
          if (m.t === 'ciao') { x.io = typeof m.io === 'string' ? m.io.slice(0, 40) : ''; manda(c, stato()); return f.cambia(); }
          if (m.t === 'mossa' && m.a && typeof m.a.x === 'string') {
            if (!viste.has(m.a.x)) { viste.add(m.a.x); f.mossa(m.a, x.io); }
            manda(c, { t: 'ok', x: m.a.x }); aggiorna();
          }
        });
        c.on('close', via); c.on('error', via);
      });
    }
    const stato = () => ({ t: 'stato', s: f.stato() });
    function aggiorna() { invio ??= setTimeout(() => { invio = null; if (!vivo) return; const m = stato(); for (const c of chi.keys()) manda(c, m); }, 80); }
    const giro = setInterval(() => { let via = false; for (const [c, x] of chi) if (Date.now() - x.t > MUTO) { c.close(); chi.delete(c); via = true; } if (via) f.cambia(); }, OGNI);
    apri();
    return Object.assign(t, {
      aggiorna, presenti: () => [...chi.values()].map(x => x.io),
      chiudi() { for (const c of chi.keys()) manda(c, { t: 'fine' }); vivo = false; clearInterval(giro); setTimeout(() => p?.destroy(), 400); }
    });
  }

  // f: stato(s), cambia(), fine(), salva()
  function entra(cod, io, coda, f) {
    let p = null, c = null, vivo = true, ultimo = 0, tent = 0; const t = { ruolo: 'ospite', cod, io, coda, stato: 'cerco', pronto: false };
    const segna = s => { if (vivo && t.stato !== s) { t.stato = s; f.cambia(); } };
    const manda = m => { try { if (c?.open) c.send(m); } catch (e) { /* resta in coda */ } };
    function riparti(s) { const q = p; p = c = null; q?.destroy(); segna(s); const n = ++tent; setTimeout(() => { if (vivo && n === tent) apri(); }, RIPROVA); }
    async function apri() {
      const n = ++tent; ultimo = Date.now(); let q;
      try { q = await peer(); } catch (e) { if (n === tent) riparti('fuori'); return; }
      if (!vivo || n !== tent) return q.destroy();
      p = q;
      q.on('error', e => { if (q === p) riparti(e.type === 'peer-unavailable' ? 'chiuso' : 'fuori'); });
      q.on('open', () => {
        if (q !== p) return;
        const k = c = q.connect(PREF + cod, { reliable: true });
        k.on('open', () => { ultimo = Date.now(); manda({ t: 'ciao', io: t.io }); for (const a of t.coda) manda({ t: 'mossa', a }); });
        k.on('close', () => { if (k === c) riparti('fuori'); });
        k.on('data', m => {
          if (k !== c || !m) return; ultimo = Date.now();
          if (m.t === 'ok') { t.coda = t.coda.filter(a => a.x !== m.x); f.salva(); }
          if (m.t === 'stato' && f.stato(m.s)) { t.pronto = true; t.stato = 'aperto'; f.cambia(); }
          if (m.t === 'fine') { t.chiudi(); f.fine(); }
        });
      });
    }
    const giro = setInterval(() => { if (p && Date.now() - ultimo > MUTO) riparti('fuori'); else manda({ t: 'ping' }); }, OGNI);
    const torna = () => { if (vivo && document.visibilityState === 'visible' && t.stato !== 'aperto') apri(); else manda({ t: 'ping' }); };
    document.addEventListener('visibilitychange', torna);
    Object.assign(t, {
      mossa(a) { t.coda.push(a); f.salva(); manda({ t: 'mossa', a }); },
      sono(id) { t.io = id; f.salva(); manda({ t: 'ciao', io: id }); },
      chiudi() { vivo = false; clearInterval(giro); document.removeEventListener('visibilitychange', torna); p?.destroy(); }
    });
    apri(); return t;
  }

  async function qr(testo) {
    if (!root.qrcode) await carica('lib/qrcode.js');
    const q = root.qrcode(0, 'M'); q.addData(testo); q.make();
    const n = q.getModuleCount(); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return `<svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="QR per entrare al tavolo"><path d="M-3-3h${n + 6}v${n + 6}h-${n + 6}z" fill="#fff"/><path d="${d}" fill="#10131a" shape-rendering="crispEdges"/></svg>`;
  }
  root.TAVOLO = { nuovoCodice, ospita, entra, qr };
})(window);
