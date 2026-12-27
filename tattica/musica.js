// Musica ed effetti. Suono.brano('bosco') cambia la musica, Suono.fai('campana') fa un effetto.
// La musica sta in musica/*.mp3 e si carica quando serve; gli effetti sono in effetti.js.
// I telefoni lasciano suonare una pagina solo dopo un tocco: fino ad allora si ricorda che cosa va suonato.
const ZERO_AD = '0 A.D.', FLARE = 'Flare', SA3 = 'CC BY-SA 3.0', ORCHESTRA = 'compositori di Wildfire Games';
const BRANI = {
  titolo: { t: 'Honor Bound', dove: 'Titolo', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  festa: { t: 'Harvest Festival', dove: 'Feste ad Aldervane', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  citta: { t: 'Tavern in the Mist', dove: 'Città e villaggi', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  campo: { t: 'Harvest Moon', dove: 'Attorno al fuoco', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  bosco: { t: 'Highland Mist', dove: 'Boschi e strade', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  monte: { t: 'Mountain Idyll', dove: 'Monti', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  bruma: { t: 'Mirage', dove: 'Nella Bruma', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  torre: { t: 'Albian Nocturne', dove: 'La torre, i campanili', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  sala: { t: 'The Governor', dove: 'Il consiglio e le sale', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  triste: { t: 'Dried Tears', dove: 'Addii e sconfitte', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  giorno: { t: 'Bandit Country', dove: 'Battaglie di giorno', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  tramonto: { t: 'Hill of Sorrows', dove: 'Battaglie al tramonto', a: 'Omri Lahav', da: ZERO_AD, l: SA3 },
  notte: { t: 'Calm Before the Storm', dove: 'Battaglie di notte', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  nebbia: { t: 'Magical Theme', dove: 'Battaglie nella Bruma', a: 'remaxim', da: FLARE, l: 'CC BY 3.0' },
  interno: { t: 'Taiko 1', dove: 'Battaglie al chiuso', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  capo: { t: 'Boss Theme', dove: 'Scontri con i capi', a: 'compositori di Flare (Brandon Morris, remaxim)', da: FLARE, l: SA3 },
  fine: { t: 'Point of No Return', dove: 'Ultime battaglie', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  vittoria: { t: 'You Are Victorious!', dove: 'Vittoria', a: ORCHESTRA, da: ZERO_AD, l: SA3, una: true },
  finale: { t: 'Sunrise', dove: 'Finali', a: ORCHESTRA, da: ZERO_AD, l: SA3 },
  vento: { t: 'Wind Ambient', dove: 'Quando non serve musica', a: 'Luke.RUSTLTD', da: FLARE, l: 'CC0' },
};
const Suono = (() => {
  const VOLUMI = { 0: 0, 1: .3, 2: .6, 3: 1 }, MUTO = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
  const vol = k => VOLUMI[Opz[k]] === undefined ? VOLUMI[2] : VOLUMI[Opz[k]];
  // Da una cartella (file://) il browser non fa passare la musica dal mixer: lì si regola il volume dell'elemento.
  const mixer = /^http/.test(location.protocol) && self.origin !== 'null';
  let ctx = null, sbloccato = false, voluto = null, piste = [], turno = 0, suoni = {}, ultimo = {}, primo = null; // primo: l'effetto del primo tocco, che deve aspettare la decodifica
  function apri() { // va chiamata dentro un tocco
    if (!ctx) {
      const C = self.AudioContext || self.webkitAudioContext; if (!C) return; ctx = new C();
      for (const k in EFFETTI) { const s = atob(EFFETTI[k]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); ctx.decodeAudioData(b.buffer, d => { suoni[k] = d; if (primo === k) { primo = null; fai(k); } }, () => { }); }
      piste = [0, 1].map(() => { const a = new Audio(); a.preload = 'auto'; const p = { a, nome: null, g: null, timer: 0 }; if (mixer) { p.g = ctx.createGain(); p.g.gain.value = 0; ctx.createMediaElementSource(a).connect(p.g); p.g.connect(ctx.destination); } return p; });
    }
    if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => { });
    if (sbloccato) return riprendi();
    // I due lettori vanno avviati tutti e due nel tocco: poi possono cambiare brano da soli.
    sbloccato = true; for (const p of piste) { p.nome = null; p.a.src = MUTO; const r = p.a.play(); if (r) r.catch(e => { if (e.name === 'NotAllowedError') sbloccato = false; }); } // se il tocco non valeva, ci riprova il prossimo
    suona();
  }
  function sfuma(p, v, ms, poi) {
    clearInterval(p.timer); const fatto = () => { clearInterval(p.timer); if (poi) poi(); };
    if (p.g) { const g = p.g.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + ms / 1000); p.timer = setInterval(fatto, ms + 60); return; }
    const da = p.a.volume, t0 = performance.now(); p.timer = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); p.a.volume = da + (v - da) * k; if (k >= 1) fatto(); }, 50);
  }
  function suona() {
    if (!sbloccato) return; const v = vol('musica'), qui = piste[turno];
    if (qui.nome === voluto) { if (voluto && v) { if (qui.a.paused && !qui.a.ended && !document.hidden) qui.a.play().catch(() => { }); sfuma(qui, v, 300); } else if (qui.nome) sfuma(qui, 0, 300, () => qui.a.pause()); return; }
    if (qui.nome) { qui.nome = null; sfuma(qui, 0, 900, () => qui.a.pause()); }
    if (!voluto || !v) return; // a volume zero non si scarica niente
    turno = 1 - turno; const p = piste[turno]; clearInterval(p.timer); p.nome = voluto; p.a.loop = !BRANI[voluto].una; p.a.src = `musica/${voluto}.mp3`; if (p.g) { p.g.gain.cancelScheduledValues(0); p.g.gain.value = 0; } else p.a.volume = 0;
    p.a.play().then(() => { if (p.nome === voluto) sfuma(p, vol('musica'), 1200); }).catch(() => { }); // senza rete si gioca lo stesso, in silenzio
  }
  function riprendi() { const p = piste[turno]; if (p && p.nome && p.a.paused && !p.a.ended && vol('musica') && !document.hidden) p.a.play().catch(() => { }); }
  for (const e of ['touchend', 'click', 'keydown']) document.addEventListener(e, apri, true);
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) { for (const p of piste) p.a.pause(); ctx.suspend().catch(() => { }); } else { ctx.resume().catch(() => { }); riprendi(); } });
  // Ogni pulsante fa un tocco leggero. La campana e i capitoli hanno il loro.
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && !b.disabled && !b.classList.contains('nona')) fai(b.classList.contains('capitolo') ? 'pagina' : 'tocco'); }, true);
  // Con più varianti (spada1, spada2…) ne sceglie una diversa dall'ultima.
  function fai(nome, forza) {
    const v = vol('effetti') * (forza === undefined ? 1 : forza); if (!ctx || !v || document.hidden) return; let k = nome;
    if (!suoni[k] && EFFETTI[k]) { primo = k; return; }
    if (!suoni[k]) { const l = Object.keys(suoni).filter(s => s.slice(0, -1) === nome), altri = l.filter(s => s !== ultimo[nome]); k = (altri.length ? altri : l)[Math.random() * (altri.length || l.length) | 0]; ultimo[nome] = k; }
    if (!suoni[k]) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = suoni[k]; g.gain.value = v; s.connect(g); g.connect(ctx.destination); s.start();
  }
  return {
    fai, regola: suona, volume: vol, get voluto() { return voluto; }, get stato() { return { ctx: ctx && ctx.state, sbloccato, suoni: Object.keys(suoni).length, piste: piste.map(p => ({ nome: p.nome, fermo: p.a.paused, t: p.a.currentTime, vol: p.g ? p.g.gain.value : p.a.volume, err: p.a.error && p.a.error.message })) }; },
    brano(n) { if (n && !BRANI[n]) n = null; if (n === voluto) return; voluto = n; suona(); },
    passo(suolo) { fai(suolo === 'erba' || suolo === 'acqua' ? 'erba' : 'sasso', .3); },
    colpo(tipo) { fai({ spada: 'spada', ascia: 'ascia', lancia: 'lancia', arco: 'arco', magia: 'magia', cura: 'cura', artigli: 'artigli' }[tipo] || 'spada', .7); },
    arriva(tipo, c) { if (!c.colpito) return; if (!c.danno) return fai('scudo', .7); fai({ spada: 'ferro', ascia: 'botta', lancia: 'botta', arco: 'freccia', magia: 'fiamma', artigli: 'botta' }[tipo] || 'botta', .55); if (c.critico) fai('critico', .9); },
  };
})();
// Che cosa suona nella storia: prima quello che decide la scena, poi il luogo.
const DEL_LUOGO = { villaggio: 'citta', bosco: 'bosco', monte: 'monte', bruma: 'bruma', torre: 'torre', sala: 'sala' };
function musicaScena(id, luogo, nuovo) {
  const m = ((camp.musiche || {}).scene || {})[id]; if (m) corsa.brano = m; else if (nuovo) corsa.brano = null; // il brano di una scena dura finché non si cambia posto
  Suono.brano(corsa.brano || DEL_LUOGO[luogo] || 'bosco');
}
const musicaBattaglia = (c, id) => { const m = c.mappe[id] || {}; return m.musica || ((c.musiche || {}).mappe || {})[id] || (m.luce === 'bruma' ? 'nebbia' : BRANI[m.luce] ? m.luce : 'giorno'); };
// La pagina delle musiche: si ascoltano, e si legge di chi sono.
function musiche(torna) {
  const prima = Suono.voluto, righe = {}, via = () => { Suono.brano(prima); };
  const agg = k => { for (const i in righe) { const b = righe[i]; b.textContent = i === k ? 'Ferma' : 'Ascolta'; b.classList.toggle('si', i === k); b.setAttribute('aria-label', `${b.textContent} ${BRANI[i].t}`); } };
  foglio('Musiche', el('p', { className: 'tenue', style: 'margin:0' }, 'Tocca Ascolta per sentire un brano. Chiudendo, torna la musica di prima.'),
    el('div', { className: 'elenco' }, Object.entries(BRANI).map(([k, b]) => { righe[k] = btn('Ascolta', () => { if (!Suono.volume('musica')) return avviso('La musica è spenta nelle opzioni'); const f = righe[k].classList.contains('si'); Suono.brano(f ? null : k); agg(f ? null : k); }); righe[k].setAttribute('aria-label', 'Ascolta ' + b.t); return el('div', { className: 'voce brano' }, el('span', {}, el('b', {}, b.dove), el('div', { className: 'tenue' }, `«${b.t}», ${b.a}. Da ${b.da}, ${b.l}`)), righe[k]); })),
    btn('Indietro', () => { via(); torna(); }, 'no'));
  allaChiusura = via;
}
