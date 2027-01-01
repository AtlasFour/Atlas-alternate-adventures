// Il collegamento con la partita, che sta su Supabase e non in un telefono. Ogni telefono manda le sue mosse alla funzione
// «scarabocchi» (cartella server/) e riceve la vista fatta per lui. Supabase Realtime dice solo quando c'è qualcosa di nuovo;
// se tace, si ricontrolla ogni pochi secondi. La chiave qui sotto è quella pubblica, fatta per stare nelle pagine.
(function (root) {
  const RETE = root.SCARA_RETE || { funzione: 'https://waiibbcazucqkweycoqf.supabase.co/functions/v1/scarabocchi?forceFunctionRegion=eu-west-1', avvisi: 'wss://waiibbcazucqkweycoqf.supabase.co/realtime/v1/websocket?vsn=1.0.0&apikey=sb_publishable_V4G_Nhn5mH-d5Ws8Q0ioJw_AcaHVSoE' };
  const CALMA = 9000, DA_SOLO = 4000, LETTERE = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const nuovoCodice = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => LETTERE[b % 24]).join('');
  const carica = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });

  // Il filo degli avvisi: il poco del protocollo di Realtime che serve per ascoltare un canale.
  function avvisi(cod, novita, altro) {
    let w, vivo = true, attesa = 1000, battito, sentito = 0; const canale = 'realtime:scara-' + cod, t = { su: false };
    const di = (topic, event, payload) => w.send(JSON.stringify({ topic, event, payload, ref: '1', join_ref: '1' }));
    function apri() {
      if (!vivo) return; const q = w = new WebSocket(RETE.avvisi);
      q.onopen = () => { sentito = Date.now(); di(canale, 'phx_join', { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, postgres_changes: [], private: false } }); battito = setInterval(() => { if (Date.now() - sentito > 55000) return q.close(); di('phoenix', 'heartbeat', {}); }, 20000); };
      q.onmessage = e => {
        sentito = Date.now(); let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.topic !== canale) return;
        if (m.event === 'phx_reply') { if (m.payload?.status !== 'ok') return q.close(); if (!t.su) { t.su = true; attesa = 1000; novita(null); } }
        if (m.event === 'phx_error' || m.event === 'phx_close') q.close();
        if (m.event === 'broadcast' && m.payload?.event === 'novita') novita(m.payload.payload?.v ?? null); else if (m.event === 'broadcast') altro(m.payload?.event, m.payload?.payload);
      };
      q.onclose = () => { clearInterval(battito); t.su = false; if (vivo && q === w) { setTimeout(apri, attesa); attesa = Math.min(20000, attesa * 2); } };
    }
    try { apri(); } catch (e) { /* senza avvisi si ricontrolla da soli */ }
    t.grida = (event, payload) => { if (t.su) di(canale, 'broadcast', { type: 'broadcast', event, payload }); };
    t.chiudi = () => { vivo = false; clearInterval(battito); w?.close(); }; return t;
  }

  // o: coda, crea { cfg, profilo }. f: bozza() -> mossa o null, stato(s), disegno(k, d), rifiuto(), grido(nome, dati), cambia(), salva(), fine(perché)
  function entra(cod, io, o, f) {
    const se = nuovoCodice() + nuovoCodice(), t = { cod, io, coda: o.coda || [], stato: 'cerco' }, voglio = new Set();
    let vivo = true, crea = o.crea, k = '', ver = -1, saputo = -1, occupato = false, ancora = false, cadute = 0, sveglia;
    const tra = ms => { clearTimeout(sveglia); sveglia = setTimeout(spingi, ms); };
    // Una richiesta per volta: porta le mosse in coda e riporta lo stato nuovo, se è cambiato.
    async function spingi() {
      if (!vivo) return; if (occupato) { ancora = true; return; }
      occupato = true; ancora = false; clearTimeout(sveglia); const m = t.coda.slice(0, 8), d = [...voglio].slice(0, 12); let r = null, troppo = false;
      try { const q = await fetch(RETE.funzione, { method: 'POST', body: JSON.stringify({ cod, io, se, k, m, d, crea }), signal: AbortSignal.timeout(12000) }); troppo = q.status === 413 || q.status === 400; if (q.ok) r = await q.json(); } catch (e) { /* rete assente: si riprova */ }
      occupato = false; if (!vivo) return;
      const fatte = () => { t.coda = t.coda.filter(a => !m.includes(a)); f.salva(); };
      if (!r) { if (troppo && m.length) { fatte(); f.rifiuto(); } cadute++; if (cadute > 1) { t.stato = 'fuori'; f.cambia(); } return tra(Math.min(6000, 500 * 2 ** cadute)); }
      if (r.manca || r.pieno) { t.chiudi(); return f.fine(r.pieno ? 'pieno' : ''); }
      cadute = 0; crea = undefined; ver = r.ver; k = r.k; t.stato = 'aperto'; fatte();
      for (const x of d) voglio.delete(x);
      if (r.no?.length) f.rifiuto(); if (r.s) f.stato(r.s); for (const x in r.dis || {}) f.disegno(x, r.dis[x]); f.cambia(); if (!vivo) return;
      if (ancora || t.coda.length || voglio.size || saputo > ver) return tra(0);
      const calma = avv.su ? CALMA : DA_SOLO; tra(r.tic == null ? calma : Math.min(calma, Math.max(200, r.tic) + Math.random() * 400)); // allo scadere del tempo basta che uno bussi
    }
    const avv = avvisi(cod, v => { if (v !== null) { if (v <= ver) return; saputo = Math.max(saputo, v); if (occupato) return; } tra(Math.random() * 120); }, f.grido);
    // Il browser garantisce l'invio a pagina chiusa solo sotto i 64 KB: i disegni più pesanti si tentano lo stesso.
    const posta = o => { const b = JSON.stringify({ cod, io, se, ...o }); try { if (!navigator.sendBeacon?.(RETE.funzione, b)) fetch(RETE.funzione, { method: 'POST', body: b }).catch(() => {}); } catch (e) { /* ci penserà il tempo */ } };
    // Se il telefono si blocca o si chiude mentre si disegna, al server resta almeno la bozza.
    let chiusa = false; const bozza = () => { const b = f.bozza(); return b ? [b] : undefined; };
    const torna = () => { if (document.visibilityState === 'visible') { chiusa = false; return spingi(); } const m = !chiusa && bozza(); if (m) posta({ m }); }, chiude = () => { chiusa = true; posta({ via: 1, m: bozza() }); };
    document.addEventListener('visibilitychange', torna); root.addEventListener('online', torna); root.addEventListener('pageshow', torna); root.addEventListener('pagehide', chiude);
    Object.assign(t, {
      mossa(a) { t.coda.push(a); f.salva(); spingi(); },
      grida: avv.grida, // da telefono a telefono, senza passare dalla partita: per le cose che durano un attimo
      voglio(x) { voglio.add(x); if (!occupato) tra(30); },
      esci(a) { posta({ via: 1, m: [a] }); t.chiudi(); },
      chiudi() { vivo = false; clearTimeout(sveglia); avv.chiudi(); document.removeEventListener('visibilitychange', torna); root.removeEventListener('online', torna); root.removeEventListener('pageshow', torna); root.removeEventListener('pagehide', chiude); }
    });
    spingi(); return t;
  }

  async function qr(testo) {
    if (!root.qrcode) await carica('lib/qrcode.js');
    const q = root.qrcode(0, 'M'); q.addData(testo); q.make();
    const n = q.getModuleCount(); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return `<svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="QR per entrare nella partita"><path d="M-3-3h${n + 6}v${n + 6}h-${n + 6}z" fill="#fff"/><path d="${d}" fill="#10131a" shape-rendering="crispEdges"/></svg>`;
  }
  root.TAVOLO = { nuovoCodice, entra, qr };
})(window);
