// Gli avatar: razza, classe e colore diventano un codice del motore degli sprite di Aldervane.
(function (root) {
  const S = root.SpriteForge, col = n => S.COLORS.findIndex(c => c[0] === n);
  const RAZZE = { umano: 'Umano', elfo: 'Elfo', nano: 'Nano', orco: 'Orco', goblin: 'Goblin', scheletro: 'Scheletro', lupo: 'Lupo mannaro', bimbo: 'Mezzuomo' };
  // Ogni classe: equipaggiamento e metallo. Le parti colorate seguono il colore scelto.
  const CLASSI = {
    Guerriero: [{ head: 'niente', torso: 'piastre', shoulders: 'tondi', cloak: 'nessuno', weapon: 'spada', offhand: 'scudo tondo' }, 'Acciaio', 'Oro'],
    Paladino: [{ head: 'elmo aperto', torso: 'piastre', shoulders: 'tondi', cloak: 'lungo', weapon: 'mazza', offhand: 'scudo a goccia' }, 'Argento', 'Oro'],
    Mago: [{ head: 'cappello a punta', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'sfera' }, 'Cuoio', 'Oro'],
    Ladro: [{ head: 'cappuccio', torso: 'cuoio', shoulders: 'nessuno', cloak: 'strappato', weapon: 'pugnale', offhand: 'niente' }, 'Ebano', 'Ottone'],
    Arciere: [{ head: 'cappello a tesa', torso: 'cuoio', shoulders: 'nessuno', cloak: 'lungo', weapon: 'arco', offhand: 'niente' }, 'Cuoio', 'Ottone'],
    Barbaro: [{ head: 'elmo cornuto', torso: 'nudo', shoulders: 'a punte', cloak: 'nessuno', weapon: 'ascia', offhand: 'niente' }, 'Ferro scuro', 'Osso'],
    Negromante: [{ head: 'cappuccio', torso: 'veste lunga', shoulders: 'a punte', cloak: 'strappato', weapon: 'falce', offhand: 'tomo' }, 'Ferro scuro', 'Osso'],
    Lanciere: [{ head: 'elmo chiuso', torso: 'piastre', shoulders: 'tondi', cloak: 'strappato', weapon: 'lancia', offhand: 'niente' }, 'Ferro scuro', 'Rame'],
    Sovrano: [{ head: 'corona', torso: 'tunica', shoulders: 'tondi', cloak: 'lungo', weapon: 'nessuna', offhand: 'sfera' }, 'Oro', 'Avorio'],
    Dandy: [{ head: 'cilindro', torso: 'tunica', shoulders: 'nessuno', cloak: 'lungo', weapon: 'nessuna', offhand: 'torcia' }, 'Carbone', 'Argento']
  };
  // colore principale, sua ombra (pantaloni e fodera), magia
  const COLORI = { Scarlatto: ['Sangue', 'Giallo'], Arancio: ['Ruggine', 'Giallo'], Oro: ['Ottone', 'Bianco'], Lime: ['Muschio', 'Giallo'], Smeraldo: ['Foresta', 'Lime'], Turchese: ['Petrolio', 'Verde acqua'], Azzurro: ['Blu reale', 'Ghiaccio'], 'Blu reale': ['Blu notte', 'Ghiaccio'], Viola: ['Indaco', 'Rosa'], Magenta: ['Prugna', 'Rosa'], Rosa: ['Magenta', 'Bianco'], Avorio: ['Sabbia', 'Giallo'], Bronzo: ['Ebano', 'Arancio'], Carbone: ['Ferro scuro', 'Scarlatto'] };
  const caso = v => v[Math.random() * v.length | 0];
  const seme = () => Math.random() * 2 ** 31 | 0;
  const nuovo = () => ({ razza: caso(Object.keys(RAZZE)), classe: caso(Object.keys(CLASSI)), colore: caso(Object.keys(COLORI)), volto: seme() });
  function codice(a) {
    const [pezzi, metallo, finitura] = CLASSI[a.classe] || CLASSI.Guerriero, [ombra, magia] = COLORI[a.colore] || COLORI.Scarlatto;
    const h = S.random(a.volto, { species: a.razza, ...pezzi }), c = a.colore;
    const e = { cloth: c, armor: metallo, trim: finitura, pants: ombra, boots: 'Ebano', gloves: 'Cuoio', belt: 'Legno', cloak: c, lining: ombra, blade: 'Argento', hilt: 'Legno', magic: magia, shield: c };
    for (const p in e) h.colors[p] = col(e[p]);
    return S.encode(h);
  }
  const buono = {}, SCORTA = S.encode(S.PRESETS.Maga), sicuro = k => buono[k] ??= (() => { try { S.decode(k); return k; } catch (e) { return SCORTA; } })();
  const fogli = new Map();
  // Un fotogramma dello sprite, tenuto in memoria: la stessa figura si ridisegna molte volte al secondo.
  function posa(k, anim, f, gira) { const n = sicuro(k) + anim + f + !!gira; let c = fogli.get(n); if (!c) { if (fogli.size > 900) fogli.clear(); fogli.set(n, c = S.toCanvas(sicuro(k), { anim, frame: f, flip: !!gira })); } return c; }
  const fermo = matchMedia('(prefers-reduced-motion:reduce)');
  // Ogni <canvas class="sp" data-av data-anim> della pagina si anima da solo.
  function giro(t) {
    for (const c of document.querySelectorAll('canvas.sp')) {
      const A = S.ANIMS[c.dataset.anim] || S.ANIMS.idle, nome = S.ANIMS[c.dataset.anim] ? c.dataset.anim : 'idle', da = +(c.dataset.da || 0);
      const k = Math.floor((t + da) / A.ms), f = fermo.matches ? 0 : nome === 'idle' ? k % A.frames : A.loop ? k % A.frames : Math.max(0, k % (A.frames + 9) - 9 < 0 ? 0 : k % (A.frames + 9) - 9);
      const chiave = c.dataset.av + nome + f; if (c._k === chiave) continue; c._k = chiave;
      if (c.width !== 64) c.width = c.height = 64; const x = c.getContext('2d'); x.clearRect(0, 0, 64, 64); x.drawImage(posa(c.dataset.av, nome, f, c.dataset.gira), 0, 0);
    }
    requestAnimationFrame(giro);
  }
  requestAnimationFrame(giro);
  const html = (k, anim = 'idle', cls = '', da = 0) => `<canvas class="sp ${cls}" width="64" height="64" data-av="${sicuro(k)}" data-anim="${anim}" data-da="${da}" aria-hidden="true"></canvas>`;
  // Fa partire subito un'animazione, una volta sola, poi torna com'era.
  function scatena(c, anim) { const a = S.ANIMS[anim]; if (!a) return; const d = c.dataset; d.da = 9 * a.ms - performance.now(); d.anim = anim; clearTimeout(c._t); c._t = setTimeout(() => { d.anim = 'idle'; }, a.frames * a.ms + 500); }
  root.AVATAR = { scatena, RAZZE, CLASSI, COLORI, tinta: n => S.COLORS[col(n)][1], nuovo, seme, codice, html };
})(window);
