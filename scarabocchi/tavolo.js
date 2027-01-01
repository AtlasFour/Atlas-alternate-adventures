// Preso da carcassonne/tavolo.js. In più: ogni telefono riceve la sua vista, e i disegni si chiedono uno per uno.
// Più telefoni sulla stessa partita. Chi ospita tiene la partita vera; gli ospiti mandano mosse e ricevono lo stato.
// I telefoni si trovano con il servizio gratuito PeerJS, poi parlano tra loro (WebRTC, cifrato).
// Se non riescono a parlarsi (VPN, reti diverse, Wi-Fi che separa i dispositivi) i messaggi passano da un servizio
// MQTT pubblico, cifrati con una chiave ricavata dal codice del tavolo: è il "ponte". Ne usa due, se uno è fermo.
(function (root) {
  const PREF = 'scarabocchi-aldervane-', OGNI = 5000, MUTO = 16000, RIPROVA = 3000, ATTESA = 4000, ARRESA = 5000;
  const PONTI = root.SCARA_PONTE || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const LETTERE = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const nuovoCodice = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => LETTERE[b % 24]).join('');
  const carica = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });
  const peer = async id => { if (!root.Peer) await carica('lib/peerjs.js'); return id ? new root.Peer(id, root.SCARA_PEER || {}) : new root.Peer(root.SCARA_PEER || {}); };

  // Il minimo di MQTT 3.1.1 che serve: collegarsi, ascoltare un canale, pubblicare.
  function ponte(cod, mio, f) {
    const testo = new TextEncoder(), dec = new TextDecoder(), linee = []; let vivo = true;
    // Dal codice si ricavano la chiave e il nome del canale, così il servizio non vede né l'uno né l'altra.
    const segreti = (async () => {
      const k = await crypto.subtle.importKey('raw', testo.encode(cod), 'PBKDF2', false, ['deriveBits']);
      const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: testo.encode(PREF + 'ponte'), iterations: 150000 }, k, 384));
      return { chiave: await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), canale: PREF + Array.from(b.slice(32), x => x.toString(16).padStart(2, '0')).join('') + '/' };
    })(); segreti.catch(() => {});
    const unisci = (...v) => { const r = new Uint8Array(v.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of v) { r.set(x, i); i += x.length; } return r; };
    const str = s => { const b = testo.encode(s); return unisci([b.length >> 8, b.length & 255], b); };
    const pacco = (tipo, corpo) => { const l = []; let n = corpo.length; do { let x = n % 128; n = n >> 7; if (n) x |= 128; l.push(x); } while (n); return unisci([tipo], l, corpo); };
    function linea(url) {
      let w = null, pronta = false, fila = Promise.resolve(), arrivi = Promise.resolve(), battito = 0, attesa = RIPROVA, coda = [];
      const l = {
        get pronta() { return pronta; },
        manda(dst, m) { fila = fila.then(async () => {
          const { chiave, canale } = await segreti, iv = crypto.getRandomValues(new Uint8Array(12));
          const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chiave, testo.encode(JSON.stringify({ da: mio, m }))));
          const p = pacco(0x30, unisci(str(canale + dst), iv, c)); if (pronta) w.send(p); else if (coda.length < 50) coda.push(p);
        }).catch(() => {}); },
        chiudi() { fila = fila.then(() => { try { w?.close(); } catch (e) { /* già chiusa */ } }); }
      };
      async function apri() {
        if (!vivo) return; let canale; try { canale = (await segreti).canale; w = new WebSocket(url, 'mqtt'); } catch (e) { return; }
        const q = w; let resto = new Uint8Array(0); q.binaryType = 'arraybuffer';
        q.onopen = () => q.send(pacco(0x10, unisci(str('MQTT'), [4, 2, 0, 60], str('scara' + Array.from(crypto.getRandomValues(new Uint8Array(8)), x => x.toString(16).padStart(2, '0')).join('')))));
        q.onmessage = e => {
          resto = unisci(resto, new Uint8Array(e.data));
          for (;;) {
            let n = 0, i = 1, x; do { if (i >= resto.length) return; x = resto[i]; n += (x & 127) * 128 ** (i - 1); i++; } while (x & 128 && i < 5);
            if (resto.length < i + n) return;
            const tipo = resto[0] >> 4, corpo = resto.slice(i, i + n); resto = resto.slice(i + n);
            if (tipo === 2) { if (corpo[1]) return q.close(); q.send(pacco(0x82, unisci([0, 1], str(canale + mio), [0], str(canale + 'tutti'), [0]))); }
            if (tipo === 9) { pronta = true; attesa = RIPROVA; clearInterval(battito); battito = setInterval(() => { try { q.send(new Uint8Array([0xc0, 0])); } catch (e) { /* si richiuderà */ } }, 25000); for (const p of coda) q.send(p); coda = []; f.cambia?.(); f.pronta?.(l); }
            if (tipo === 3) {
              const d = corpo.slice(2 + corpo[0] * 256 + corpo[1]);
              arrivi = arrivi.then(async () => { const o = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, (await segreti).chiave, d.slice(12)))); if (typeof o.da === 'string') f.arriva(l, o.da, o.m); }).catch(() => {}); // messaggio non nostro
            }
          }
        };
        q.onclose = () => { pronta = false; clearInterval(battito); f.cambia?.(); if (vivo) { setTimeout(apri, attesa); attesa = Math.min(30000, attesa * 2); } };
      }
      apri(); return l;
    }
    for (const u of PONTI) linee.push(linea(u));
    return { linee, pronto: () => linee.some(l => l.pronta), chiudi() { vivo = false; for (const l of linee) l.chiudi(); } };
  }

  // f: stato(io) -> vista per quel telefono, disegno(k) -> gesti, mossa(a, io), cambia() quando cambiano i collegamenti
  function ospita(cod, f) {
    let p = null, vivo = true, invio = null; const chi = new Map(), viste = new Set(), t = { ruolo: 'host', cod, stato: 'apro' }; let diretto = 'apro';
    const segna = s => { if (vivo && t.stato !== s) { t.stato = s; f.cambia(); } };
    const conta = s => { if (s) diretto = s; segna(diretto === 'aperto' || pt.pronto() ? 'aperto' : diretto); };
    const canali = new Map(), pt = ponte(cod, 'host', { cambia: () => conta(), pronta: l => l.manda('tutti', { t: 'eccomi' }), arriva(l, da, m) {
      if (da === 'host') return;
      const k = l === pt.linee[0] ? 'a' + da : 'b' + da; let c = canali.get(k);
      if (!c || !chi.has(c)) { if (m?.t === 'via') return; c = { open: true, send: x => l.manda(da, x), close() {} }; canali.set(k, c); entrato(c); }
      arriva(c, m);
    } });
    const manda = (c, m) => { try { if (c.open) c.send(m); } catch (e) { /* si ricollegherà */ } };
    async function apri() {
      if (!vivo) return;
      try { p = await peer(PREF + cod); } catch (e) { conta('fuori'); return void setTimeout(apri, RIPROVA); }
      if (!vivo) return p.destroy();
      const q = p;
      q.on('open', () => conta('aperto'));
      q.on('disconnected', () => { conta('fuori'); setTimeout(() => { if (vivo && q === p && !q.destroyed && q.disconnected) q.reconnect(); }, RIPROVA); });
      q.on('error', e => { if (e.type === 'peer-unavailable' || e.type === 'webrtc') return; conta('fuori'); if (e.type === 'unavailable-id' || q.destroyed) { q.destroy(); if (q === p) setTimeout(apri, RIPROVA); } });
      q.on('connection', c => {
        c.on('open', () => entrato(c)); c.on('data', m => arriva(c, m)); c.on('close', () => via(c)); c.on('error', () => via(c));
      });
    }
    const entrato = c => { chi.set(c, { io: '', t: Date.now() }); f.cambia(); };
    const via = c => { if (chi.delete(c)) f.cambia(); };
    function arriva(c, m) {
      const x = chi.get(c); if (!x || !m || typeof m !== 'object') return;
      x.t = Date.now();
      if (m.t === 'ping') return manda(c, { t: 'pong' });
      if (m.t === 'via') return via(c);
      if (m.t === 'ciao') { x.io = typeof m.io === 'string' ? m.io.slice(0, 40) : ''; manda(c, stato(x)); return f.cambia(); }
      if (m.t === 'voglio' && typeof m.k === 'string') { const d = f.disegno(m.k); return void (d && manda(c, { t: 'dis', k: m.k, d })); }
      if (m.t === 'mossa' && m.a && typeof m.a.x === 'string') {
        if (!viste.has(m.a.x)) { viste.add(m.a.x); f.mossa(m.a, x.io); }
        manda(c, { t: 'ok', x: m.a.x }); aggiorna();
      }
    }
    const stato = x => ({ t: 'stato', s: f.stato(x.io) });
    function aggiorna() { invio ??= setTimeout(() => { invio = null; if (!vivo) return; for (const [c, x] of chi) manda(c, stato(x)); }, 80); }
    const giro = setInterval(() => { let via = false; for (const [c, x] of chi) if (Date.now() - x.t > MUTO) { c.close(); chi.delete(c); via = true; } if (via) f.cambia(); }, OGNI);
    apri();
    return Object.assign(t, {
      aggiorna, presenti: () => [...chi.values()].map(x => x.io),
      chiudi() { for (const c of chi.keys()) manda(c, { t: 'fine' }); vivo = false; clearInterval(giro); pt.chiudi(); setTimeout(() => p?.destroy(), 400); }
    });
  }

  // f: stato(s), disegno(k, d), cambia(), fine(), salva()
  function entra(cod, io, coda, f) {
    let p = null, c = null, vivo = true, ultimo = 0, tent = 0, conPonte = false, pt = null; const t = { ruolo: 'ospite', cod, io, coda, stato: 'cerco', pronto: false };
    const segna = s => { if (vivo && t.stato !== s) { t.stato = s; f.cambia(); } };
    const manda = m => { try { if (c?.open) c.send(m); } catch (e) { /* resta in coda */ } };
    function molla() { const q = p; if (c?.ponte) c.close(); p = c = null; q?.destroy(); pt?.chiudi(); pt = null; }
    function riparti(s) { molla(); segna(s); const n = ++tent; setTimeout(() => { if (vivo && n === tent) apri(); }, RIPROVA); }
    async function apri() {
      const n = ++tent, ora = () => vivo && n === tent, vie = []; ultimo = Date.now(); let diretto = null;
      const saluta = k => { const s = m => { try { k.send(m); } catch (e) { /* resta in coda */ } }; s({ t: 'ciao', io: t.io }); for (const a of t.coda) s({ t: 'mossa', a }); };
      function ricevi(k, m) {
        if (!ora() || !m || c && k !== c) return; ultimo = Date.now();
        // Vince il primo canale che porta la partita; gli altri si chiudono.
        if (!c) { if (m.t !== 'stato' && m.t !== 'fine') return; c = k; conPonte = !!k.ponte; for (const x of vie) if (x !== k) x.close(); if (k === diretto) { pt?.chiudi(); pt = null; } else diretto?.close(); for (const a of t.coda) manda({ t: 'mossa', a }); }
        if (m.t === 'ok') { t.coda = t.coda.filter(a => a.x !== m.x); f.salva(); }
        if (m.t === 'stato' && f.stato(m.s)) { t.pronto = true; t.stato = 'aperto'; f.cambia(); }
        if (m.t === 'dis' && typeof m.k === 'string') f.disegno(m.k, m.d);
        if (m.t === 'fine') { t.chiudi(); f.fine(); }
      }
      const passa = () => {
        if (!ora() || c || pt) return;
        const mio = Array.from(crypto.getRandomValues(new Uint8Array(8)), x => x.toString(16).padStart(2, '0')).join('');
        // «eccomi»: chi ospita ha riaperto l'app, quindi si ripresenta tutto.
        pt = ponte(cod, mio, { arriva(l, da, m) { if (da !== 'host') return; const k = vie.find(x => x.l === l); if (m?.t !== 'eccomi') ricevi(k, m); else if (!c || c === k) saluta(k); } });
        for (const l of pt.linee) { const k = { open: true, ponte: true, l, send: m => l.manda('host', m), close: () => l.manda('host', { t: 'via' }) }; vie.push(k); saluta(k); }
      };
      // Il collegamento diretto non va: il ponte ha ancora qualche secondo, poi si ricomincia.
      const cede = s => { passa(); setTimeout(() => { if (ora() && !c) riparti(s); }, ARRESA); };
      setTimeout(passa, conPonte ? 0 : ATTESA);
      let q; try { q = await peer(); } catch (e) { if (ora()) cede('fuori'); return; }
      if (!ora()) return q.destroy();
      p = q;
      q.on('error', e => { if (!ora() || c?.ponte) return; if (c) { if (c.open) return; return riparti('fuori'); } if (e.type === 'webrtc') return passa(); cede(e.type === 'peer-unavailable' ? 'chiuso' : 'fuori'); });
      q.on('open', () => {
        if (!ora() || c) return;
        try { diretto = q.connect(PREF + cod, { reliable: true }); } catch (e) { /* senza WebRTC resta il ponte */ }
        const k = diretto; if (!k) return passa();
        k.on('open', () => { if (ora() && !c) { ultimo = Date.now(); saluta(k); } });
        k.on('close', () => { if (!ora()) return; if (k === c) riparti('fuori'); else passa(); });
        k.on('error', () => {}); k.on('data', m => ricevi(k, m));
      });
    }
    const giro = setInterval(() => { if ((p || pt) && Date.now() - ultimo > MUTO) riparti('fuori'); else manda({ t: 'ping' }); }, OGNI);
    const torna = () => { if (vivo && document.visibilityState === 'visible' && t.stato !== 'aperto') { molla(); apri(); } else manda({ t: 'ping' }); };
    document.addEventListener('visibilitychange', torna);
    Object.assign(t, {
      mossa(a) { t.coda.push(a); f.salva(); manda({ t: 'mossa', a }); },
      voglio(k) { manda({ t: 'voglio', k }); },
      sono(id) { t.io = id; f.salva(); manda({ t: 'ciao', io: id }); },
      chiudi() { vivo = false; clearInterval(giro); document.removeEventListener('visibilitychange', torna); molla(); }
    });
    apri(); return t;
  }

  async function qr(testo) {
    if (!root.qrcode) await carica('lib/qrcode.js');
    const q = root.qrcode(0, 'M'); q.addData(testo); q.make();
    const n = q.getModuleCount(); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return `<svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="QR per entrare nella partita"><path d="M-3-3h${n + 6}v${n + 6}h-${n + 6}z" fill="#fff"/><path d="${d}" fill="#10131a" shape-rendering="crispEdges"/></svg>`;
  }
  root.TAVOLO = { nuovoCodice, ospita, entra, qr };
})(window);
