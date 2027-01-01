// Copiato da officina/js/motore.js con strumenti/porta-nel-gioco.mjs: le modifiche si fanno là.
/* Officina: il motore degli sprite, uno solo per i due stili.
   Unisce la Sprite Forge del gioco "Le cronache di Aldervane" (riquadro 64x64) e quella estesa di Nickdora SAGA (112x88).
   Motori.aldervane e Motori.saga hanno la stessa interfaccia di SpriteForge, le stesse voci e le stesse animazioni.
   Le animazioni che ogni gioco aveva gia escono identiche, pixel per pixel, a quelle del suo motore (prove/motori.test.js).
   Le voci nuove stanno in fondo agli elenchi: i codici salvati nei due giochi restano validi. */
(function (root, make) {
  const M = make('aldervane'); // qui serve solo lo stile di Aldervane
  if (typeof module === 'object' && module.exports) module.exports = M;
  else root.SpriteForge = M;
})(typeof self !== 'undefined' ? self : this, function (stile) {
  'use strict';
  const VERSION = '1.1', SAGA = stile === 'saga', W = SAGA ? 112 : 64, H = SAGA ? 88 : 64, GROUND = SAGA ? 83 : 59, CX = SAGA ? 50 : 31; // nel riquadro largo le armi non vengono spinte addosso al corpo
  const ordine = (base, ald, saga) => SAGA ? [...base, ...saga, ...ald] : [...base, ...ald, ...saga]; // ogni gioco tiene le sue voci al posto di prima
  const VECCHIE = ['idle', 'walk', 'attack', 'tiro', 'hurt', 'death'], vecchia = a => !SAGA && VECCHIE.includes(a); // mosse che il gioco di Aldervane disegna gia: qui non si tocca niente

  // ---------- dati: per estendere il motore si parte da qui ----------
  // Le voci si aggiungono SOLO in fondo: i codici salvati usano la posizione.
  const OPTIONS = {
    species: ordine(['umano', 'elfo', 'nano', 'orco', 'goblin', 'scheletro', 'lupo'], ['bimbo'], ['mezzelfo', 'halfling', 'gnomo', 'mezzorco', 'dragonide', 'tiefling', 'demone']),
    hair: ['nessuno', 'corti', 'lunghi', 'coda', 'cresta'],
    beard: ordine(['nessuna', 'corta', 'lunga'], ['fazzoletto', 'becco', 'maschera di ferro'], []),
    head: SAGA ? ['niente', 'cappuccio', 'elmo chiuso', 'elmo cornuto', 'corona', 'cappello a punta', 'elmo aperto', 'cappello piumato', 'corna di cervo', 'fascia', 'cappello a tesa', 'cilindro', 'berretto'] : ['niente', 'cappuccio', 'elmo chiuso', 'elmo cornuto', 'corona', 'cappello a punta', 'cappello a tesa', 'cilindro', 'elmo aperto', 'berretto', 'fascia', 'cappello piumato', 'corna di cervo'],
    torso: ['nudo', 'tunica', 'cuoio', 'piastre', 'veste lunga', 'tabarda', 'giacca', 'kimono'],
    shoulders: ['nessuno', 'tondi', 'a punte', 'pelliccia'],
    cloak: ['nessuno', 'lungo', 'strappato'],
    weapon: ['nessuna', 'spada', 'spadone', 'ascia', 'mazza', 'pugnale', 'lancia', 'bastone', 'falce', 'arco', 'stocco', 'martello', 'clava'],
    offhand: ['niente', 'scudo tondo', 'scudo a goccia', 'tomo', 'torcia', 'sfera', 'pugnale']
  };
  const BASE_N = { species: SAGA ? 7 : 8, hair: 5, beard: 3, head: 6, torso: 5, shoulders: 3, cloak: 3, weapon: 10, offhand: 6 }; // voci della 1.1: random() pesca solo qui, cosi i semi vecchi non cambiano
  const PARTS = ['outline', 'skin', 'hair', 'eyes', 'cloth', 'armor', 'trim', 'pants', 'boots', 'gloves',
    'belt', 'cloak', 'lining', 'blade', 'hilt', 'magic', 'shield', 'bone', 'base'];
  const PART = {}; PARTS.forEach((p, i) => PART[p] = i + 1);
  const COLORS = [
    ['Carbone', '#1c1a22'], ['Ferro scuro', '#3a3d48'], ['Grigio cenere', '#666a76'], ['Acciaio', '#939bab'],
    ['Argento', '#c3cad4'], ['Avorio', '#eee6d2'], ['Bianco', '#ffffff'], ['Osso', '#d9cba6'],
    ['Porcellana', '#f3d3bd'], ['Pesca', '#e6ad86'], ['Ambra', '#c98a5b'], ['Bronzo', '#a0673f'],
    ['Castagna', '#744428'], ['Ebano', '#4a2c20'], ['Cuoio', '#8a5a33'], ['Legno', '#5e3d24'],
    ['Sabbia', '#c9a56b'], ['Oro', '#e8b43a'], ['Ottone', '#b9832c'], ['Rame', '#c0673a'],
    ['Ruggine', '#96401f'], ['Arancio', '#ee7a2b'], ['Corallo', '#f0594a'], ['Scarlatto', '#cf2a32'],
    ['Sangue', '#84182a'], ['Vino', '#551530'], ['Rosa', '#ec8fae'], ['Magenta', '#bf3b83'],
    ['Prugna', '#6b2f6b'], ['Viola', '#7d4fc0'], ['Lavanda', '#b19be0'], ['Indaco', '#3b3a86'],
    ['Blu notte', '#1f2850'], ['Blu reale', '#2f59b8'], ['Azzurro', '#4c9be0'], ['Ghiaccio', '#a9def0'],
    ['Turchese', '#2cb5b0'], ['Petrolio', '#17606b'], ['Verde acqua', '#7fdcb5'], ['Smeraldo', '#1f9a5c'],
    ['Foresta', '#23603a'], ['Muschio', '#5d7a34'], ['Orco', '#7c9a4a'], ['Goblin', '#9dbf4d'],
    ['Lime', '#c6ec4f'], ['Giallo', '#f9e04c'], ['Putrido', '#8fa089'], ['Pietra', '#77716a']
  ];
  const A62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const col = n => Math.max(0, COLORS.findIndex(c => c[0] === n));

  const BODY = {
    umano: { sw: 7.5, hw: 5, leg: 14, tor: 14, rx: 6.5, ry: 6.5, lw: 4.2 },
    elfo: { sw: 6.6, hw: 4.5, leg: 16, tor: 14, rx: 6, ry: 6.5, lw: 3.7 },
    nano: { sw: 8.6, hw: 6.6, leg: 9, tor: 13, rx: 7.2, ry: 6.8, lw: 4.8 },
    orco: { sw: 10, hw: 6.2, leg: 14, tor: 16, rx: 6.8, ry: 6.3, lw: 5.4, hx: 2, hy: 2.5 },
    goblin: { sw: 6, hw: 4.6, leg: 9, tor: 11, rx: 7, ry: 6, lw: 3.6, hx: 1, hy: 1 },
    scheletro: { sw: 7, hw: 4.5, leg: 14, tor: 14, rx: 6.2, ry: 6.2, lw: 3 },
    lupo: { sw: 9, hw: 5.2, leg: 14, tor: 15, rx: 6.4, ry: 6, lw: 4.8, hx: 1.5, hy: 1.5 },
    mezzelfo: { sw: 7, hw: 4.7, leg: 15, tor: 14, rx: 6.2, ry: 6.5, lw: 4 },
    halfling: { sw: 6.4, hw: 4.8, leg: 8, tor: 11, rx: 6.6, ry: 6.4, lw: 3.8 },
    gnomo: { sw: 6.4, hw: 5, leg: 8, tor: 10, rx: 7, ry: 6.6, lw: 3.8 },
    mezzorco: { sw: 8.8, hw: 5.6, leg: 15, tor: 15, rx: 6.6, ry: 6.5, lw: 4.8, hx: 1, hy: 1 },
    dragonide: { sw: 8.6, hw: 5.4, leg: 14, tor: 15, rx: 6.2, ry: 6, lw: 4.7, hx: 1.5, hy: 1 },
    tiefling: { sw: 7, hw: 4.7, leg: 15, tor: 14, rx: 6.2, ry: 6.5, lw: 3.9 },
    demone: { sw: 9.8, hw: 6, leg: 15, tor: 16, rx: 6.6, ry: 6.3, lw: 5.2, hx: 1.5, hy: 2 },
    bimbo: { sw: 5.4, hw: 4.2, leg: 8, tor: 10, rx: 6.6, ry: 6.3, lw: 3.5 }
  };

  // Temi: ricolorano l'equipaggiamento, non pelle e capelli
  const TH = (cloth, armor, trim, pants, boots, gloves, belt, cloak, lining, blade, hilt, magic, shield) =>
    ({ cloth, armor, trim, pants, boots, gloves, belt, cloak, lining, blade, hilt, magic, shield });
  const THEMES = {
    'Guardia reale': TH('Blu reale', 'Acciaio', 'Oro', 'Blu notte', 'Cuoio', 'Cuoio', 'Legno', 'Blu reale', 'Avorio', 'Argento', 'Legno', 'Ghiaccio', 'Blu reale'),
    'Luna rossa': TH('Vino', 'Ferro scuro', 'Osso', 'Carbone', 'Ferro scuro', 'Ferro scuro', 'Sangue', 'Scarlatto', 'Vino', 'Acciaio', 'Osso', 'Corallo', 'Sangue'),
    'Sottobosco': TH('Muschio', 'Cuoio', 'Ottone', 'Legno', 'Ebano', 'Cuoio', 'Ebano', 'Foresta', 'Sabbia', 'Argento', 'Legno', 'Lime', 'Muschio'),
    'Culto abissale': TH('Petrolio', 'Blu notte', 'Verde acqua', 'Blu notte', 'Carbone', 'Petrolio', 'Turchese', 'Blu notte', 'Turchese', 'Ghiaccio', 'Blu notte', 'Verde acqua', 'Petrolio'),
    'Fucina': TH('Ruggine', 'Rame', 'Giallo', 'Ebano', 'Ferro scuro', 'Ebano', 'Carbone', 'Ruggine', 'Arancio', 'Acciaio', 'Ebano', 'Arancio', 'Rame'),
    'Alba sacra': TH('Avorio', 'Argento', 'Oro', 'Sabbia', 'Ottone', 'Avorio', 'Cuoio', 'Avorio', 'Corallo', 'Bianco', 'Oro', 'Giallo', 'Avorio'),
    'Ametista': TH('Viola', 'Prugna', 'Lavanda', 'Indaco', 'Prugna', 'Indaco', 'Oro', 'Indaco', 'Magenta', 'Lavanda', 'Ebano', 'Rosa', 'Viola'),
    'Peste': TH('Putrido', 'Pietra', 'Ottone', 'Pietra', 'Ebano', 'Legno', 'Legno', 'Muschio', 'Goblin', 'Ruggine', 'Legno', 'Lime', 'Pietra')
  };
  const SKINS = {
    umano: ['Porcellana', 'Pesca', 'Ambra', 'Bronzo', 'Castagna', 'Ebano'], elfo: ['Porcellana', 'Pesca', 'Bronzo', 'Lavanda', 'Castagna'],
    nano: ['Porcellana', 'Pesca', 'Ambra', 'Castagna'], orco: ['Orco', 'Muschio', 'Pietra', 'Ruggine'], goblin: ['Goblin', 'Orco', 'Sabbia'],
    scheletro: ['Osso', 'Avorio', 'Putrido'], lupo: ['Grigio cenere', 'Legno', 'Ferro scuro', 'Argento', 'Ruggine'],
    mezzelfo: ['Porcellana', 'Pesca', 'Ambra', 'Bronzo'], halfling: ['Pesca', 'Ambra', 'Bronzo', 'Castagna'], gnomo: ['Ambra', 'Pesca', 'Porcellana'], mezzorco: ['Muschio', 'Orco', 'Grigio cenere'],
    dragonide: ['Scarlatto', 'Oro', 'Smeraldo', 'Blu reale', 'Argento'], tiefling: ['Corallo', 'Viola', 'Blu reale', 'Pesca'], demone: ['Scarlatto', 'Viola', 'Grigio cenere'],
    bimbo: ['Porcellana', 'Pesca', 'Ambra', 'Bronzo', 'Castagna']
  };
  const HAIRS = ['Carbone', 'Ebano', 'Castagna', 'Legno', 'Rame', 'Oro', 'Sabbia', 'Avorio', 'Argento', 'Scarlatto', 'Turchese'];

  function hero(o, theme, skin, hair, eyes, extra) {
    const r = { colors: {} };
    for (const k in OPTIONS) r[k] = (o && o[k]) || OPTIONS[k][0];
    const c = Object.assign({ outline: 'Carbone', skin, hair, eyes, bone: 'Osso', base: 'Ferro scuro' }, THEMES[theme], extra);
    for (const p of PARTS) r.colors[p] = col(c[p]);
    return r;
  }
  const PRESETS = {
    'Paladina': hero({ species: 'umano', hair: 'lunghi', head: 'niente', torso: 'piastre', shoulders: 'tondi', cloak: 'lungo', weapon: 'spada', offhand: 'scudo a goccia' }, 'Alba sacra', 'Bronzo', 'Ebano', 'Blu notte', { cloak: 'Blu reale', shield: 'Blu reale' }),
    'Vampiro': hero({ species: 'umano', hair: 'lunghi', torso: 'piastre', shoulders: 'a punte', cloak: 'strappato', weapon: 'spadone' }, 'Luna rossa', 'Porcellana', 'Carbone', 'Scarlatto'),
    'Negromante': hero({ species: 'scheletro', head: 'cappuccio', torso: 'veste lunga', cloak: 'strappato', weapon: 'falce', offhand: 'tomo' }, 'Culto abissale', 'Osso', 'Avorio', 'Verde acqua'),
    'Arciera elfica': hero({ species: 'elfo', hair: 'coda', torso: 'cuoio', cloak: 'lungo', weapon: 'arco' }, 'Sottobosco', 'Pesca', 'Rame', 'Foresta'),
    'Fabbro nano': hero({ species: 'nano', beard: 'lunga', head: 'elmo cornuto', torso: 'cuoio', shoulders: 'tondi', weapon: 'mazza', offhand: 'scudo tondo' }, 'Fucina', 'Pesca', 'Arancio', 'Carbone'),
    'Orco razziatore': hero({ species: 'orco', hair: 'cresta', torso: 'nudo', shoulders: 'a punte', weapon: 'ascia' }, 'Luna rossa', 'Orco', 'Carbone', 'Giallo'),
    'Ladro goblin': hero({ species: 'goblin', head: 'cappuccio', torso: 'cuoio', weapon: 'pugnale', offhand: 'torcia' }, 'Sottobosco', 'Goblin', 'Carbone', 'Scarlatto', { cloak: 'Ruggine' }),
    'Maga': hero({ species: 'umano', hair: 'lunghi', head: 'cappello a punta', torso: 'veste lunga', weapon: 'bastone', offhand: 'sfera' }, 'Ametista', 'Castagna', 'Avorio', 'Carbone'),
    'Lupo mannaro': hero({ species: 'lupo', torso: 'nudo', shoulders: 'tondi', weapon: 'nessuna' }, 'Peste', 'Grigio cenere', 'Ferro scuro', 'Giallo', { pants: 'Vino', armor: 'Ferro scuro' }),
    'Cavaliere': hero({ species: 'umano', head: 'elmo chiuso', torso: 'piastre', shoulders: 'tondi', cloak: 'lungo', weapon: 'lancia', offhand: 'scudo tondo' }, 'Guardia reale', 'Pesca', 'Castagna', 'Ghiaccio')
  };

  // ---------- codice breve ----------
  function encode(h) {
    let s = 'SF';
    for (const k in OPTIONS) s += A62[Math.max(0, OPTIONS[k].indexOf(h[k]))];
    s += '-';
    for (const p of PARTS) s += A62[h.colors[p] || 0];
    return s;
  }
  function decode(code) {
    const m = /^SF([0-9a-zA-Z]+)-([0-9a-zA-Z]+)$/.exec(String(code).trim()), keys = Object.keys(OPTIONS);
    if (!m || m[1].length !== keys.length || m[2].length !== PARTS.length) throw new Error('Codice personaggio non valido');
    const h = { colors: {} };
    keys.forEach((k, i) => { h[k] = OPTIONS[k][A62.indexOf(m[1][i])]; if (!h[k]) throw new Error('Codice personaggio non valido'); });
    PARTS.forEach((p, i) => { h.colors[p] = A62.indexOf(m[2][i]); if (!COLORS[h.colors[p]]) throw new Error('Codice personaggio non valido'); });
    return h;
  }
  const asHero = h => typeof h === 'string' ? decode(h) : h;

  function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /** Personaggio casuale ma ripetibile. fixed: scelte bloccate, es. {species:'goblin'}; theme: nome tema */
  function random(seed, fixed, theme) {
    const r = rng(seed == null ? Math.random() * 2 ** 32 : seed), pick = a => a[r() * a.length | 0], o = {};
    for (const k in OPTIONS) o[k] = pick(OPTIONS[k].slice(0, BASE_N[k]));
    if (r() < .45) o.head = 'niente';
    if (r() < .5) o.beard = 'nessuna';
    if (o.weapon === 'nessuna') o.weapon = 'spada';
    if (['spadone', 'arco', 'lancia', 'falce'].includes(o.weapon) && r() < .8) o.offhand = 'niente';
    Object.assign(o, fixed);
    if (o.species === 'elfo' || o.species === 'goblin' || o.species === 'bimbo' || o.species === 'lupo' || o.species === 'scheletro') o.beard = (fixed && fixed.beard) || 'nessuna';
    if (o.species === 'lupo' || o.species === 'scheletro') o.hair = (fixed && fixed.hair) || 'nessuno';
    const names = Object.keys(THEMES), t = theme || pick(names);
    return hero(o, t, pick(SKINS[o.species]), pick(HAIRS), pick(['Carbone', 'Blu notte', 'Foresta', 'Scarlatto', 'Giallo', 'Ghiaccio']));
  }

  // ---------- disegno ----------
  // Luce: 5 livelli. Le forme si ombreggiano da sole (bordo in alto a sinistra chiaro, in basso a destra scuro);
  // i dettagli usano i livelli estremi: pieghe e fessure in FONDO, riflessi del metallo in LAMPO.
  const N = W * H, DEEP = 0, SHADE = 1, MID = 2, LIGHT = 3, SHINE = 4;
  const GLINT = 9; // livello speciale: porta a LAMPO solo i pixel gia in luce (riflesso sul lato illuminato)
  const MW = W + 6, MASK = new Uint8Array(MW * (H + 6)); // maschera di lavoro condivisa, con bordo di 3
  const lerp = (a, b, t) => a + (b - a) * t;

  class Layer {
    constructor() { this.p = new Uint8Array(N); this.l = new Uint8Array(N); this.reset(); }
    reset() { this.p.fill(0); this.clip = 0; this.r0 = H; this.r1 = -1; this.bx0 = this.by0 = 1e9; this.bx1 = this.by1 = -1e9; return this; }
    /** Limita i disegni successivi: nome di parte = solo sopra quella parte, true = solo dove c'e gia qualcosa, null = libero */
    on(part) { this.clip = part === true ? -1 : part ? PART[part] : 0; return this; }
    /** Un pixel. part '' = cambia solo la luce di quello che c'e sotto, cosi il dettaglio tiene il colore della parte */
    set(X, Y, part, lvl) {
      if (X < 0 || Y < 0 || X >= W || Y >= H) return;
      const i = Y * W + X, q = this.p[i], id = part ? PART[part] : 0;
      if (this.clip > 0 ? q !== this.clip : (this.clip < 0 || !id) && !q) return;
      if (lvl === GLINT) { if (this.l[i] === LIGHT) this.l[i] = SHINE; return; }
      if (id) { this.p[i] = id; if (Y < this.r0) this.r0 = Y; if (Y > this.r1) this.r1 = Y; }
      this.l[i] = lvl;
    }
    fill(part, x0, y0, x1, y1, test, lvl) {
      if (part) { if (x0 < this.bx0) this.bx0 = x0; if (y0 < this.by0) this.by0 = y0; if (x1 > this.bx1) this.bx1 = x1; if (y1 > this.by1) this.by1 = y1; }
      x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W - 1, Math.ceil(x1)); y1 = Math.min(H - 1, Math.ceil(y1));
      if (x1 < x0 || y1 < y0) return this;
      for (let y = y0; y <= y1; y++) for (let x = x0, k = (y + 3) * MW + x0 + 3; x <= x1; x++, k++) if (test(x + .5, y + .5)) MASK[k] = 1;
      for (let y = y0; y <= y1; y++) for (let x = x0, k = (y + 3) * MW + x0 + 3; x <= x1; x++, k++) if (MASK[k]) {
        let v = lvl;
        if (v === undefined) { // smusso: luce da in alto a sinistra; sulle forme larghe l'ombra a destra prende 2 pixel
          const a = 3 - MASK[k - 1] - MASK[k - MW] - MASK[k - MW - 1], b = 3 - MASK[k + 1] - MASK[k + MW] - MASK[k + MW + 1];
          v = a > b ? LIGHT : b > a ? SHADE : !a && (!MASK[k + 2 * MW + 2] || (!MASK[k + 2] && MASK[k - 3])) ? SHADE : MID;
        }
        this.set(x, y, part, v);
      }
      for (let y = y0; y <= y1; y++) MASK.fill(0, (y + 3) * MW + x0 + 3, (y + 3) * MW + x1 + 4);
      return this;
    }
    ell(part, cx, cy, rx, ry, lvl, clip) {
      return this.fill(part, cx - rx, cy - ry, cx + rx, cy + ry, (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 && (!clip || clip(x, y)), lvl);
    }
    poly(part, q, lvl) {
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const [x, y] of q) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      return this.fill(part, x0, y0, x1, y1, (x, y) => {
        let c = false;
        for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
          const xi = q[i][0], yi = q[i][1], xj = q[j][0], yj = q[j][1];
          if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
        }
        return c;
      }, lvl);
    }
    cap(part, ax, ay, bx, by, w, lvl) {
      const r = w / 2, dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1;
      return this.fill(part, Math.min(ax, bx) - r, Math.min(ay, by) - r, Math.max(ax, bx) + r, Math.max(ay, by) + r, (x, y) => {
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L));
        return (x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2 <= r * r;
      }, lvl);
    }
    px(part, lvl, pts) { for (const [x, y] of pts) this.set(Math.floor(x), Math.floor(y), part, lvl); return this; }
    /** Linea larga 1 pixel: pieghe, cuciture, ciocche */
    line(part, ax, ay, bx, by, lvl) {
      ax = Math.floor(ax); ay = Math.floor(ay); bx = Math.floor(bx); by = Math.floor(by);
      const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) || 1;
      for (let k = 0; k <= n; k++) this.set(Math.round(lerp(ax, bx, k / n)), Math.round(lerp(ay, by, k / n)), part, lvl);
      return this;
    }
    /** Fascia di traverso a un arto a-b: t = punto lungo l'arto, off = spostamento in pixel, half = mezza larghezza */
    band(part, ax, ay, bx, by, t, off, half, w, lvl) {
      const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1, x = lerp(ax, bx, t) + dx / d * off, y = lerp(ay, by, t) + dy / d * off;
      return this.cap(part, x + dy / d * half, y - dx / d * half, x - dy / d * half, y + dx / d * half, w, lvl);
    }
  }
  const SCRATCH = new Layer();

  /** Posa lo strato sulla griglia. line: contorno di 1 pixel attorno allo strato; cast: ombra portata su quello che sta sotto */
  function merge(g, L, line, cast) {
    const p = L.p, gp = g.p, gl = g.l, a = L.r0 * W, z = (L.r1 + 1) * W;
    if (a >= z) return;
    if (cast) for (let i = a, e = Math.min(N, z + 2 * W); i < e; i++) {
      if (p[i] || gp[i] < 2 || !gl[i]) continue;
      const x = i % W;
      if ((i >= 2 * W && p[i - 2 * W]) || (x > 1 && p[i - 2]) || (x && i >= W && p[i - W - 1])) gl[i]--;
    }
    if (line) for (let i = a; i < z; i++) if (p[i]) {
      const x = i % W;
      if (x && !p[i - 1]) { gp[i - 1] = 1; gl[i - 1] = MID; }
      if (x < W - 1 && !p[i + 1]) { gp[i + 1] = 1; gl[i + 1] = MID; }
      if (i >= W && !p[i - W]) { gp[i - W] = 1; gl[i - W] = MID; }
      if (i + W < N && !p[i + W]) { gp[i + W] = 1; gl[i + W] = MID; }
    }
    for (let i = a; i < z; i++) if (p[i]) { gp[i] = p[i]; gl[i] = L.l[i]; }
  }
  function joint(ax, ay, bx, by, len, side) {
    const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || .01, h = Math.sqrt(Math.max(0, len * len - d * d / 4));
    return [(ax + bx) / 2 + side * h * dy / d, (ay + by) / 2 - side * h * dx / d];
  }

  // ---------- pose ----------
  const REST = { bob: 0, lean: 0, fl: [-5, 0], fr: [4.5, 0], hw: null, ho: null, a: null, sway: 0, blink: 0, hx: 0, fx: 0, rot: 0 };
  const LONG = ['lancia', 'bastone', 'falce'];
  const HOLD = { spada: -28, spadone: -22, ascia: -16, mazza: -20, pugnale: -35, lancia: -3, bastone: -3, falce: -4, arco: 0, stocco: -32, martello: -18, clava: -20 }; // angolo a riposo
  const attackKind = w => w === 'arco' ? 'shoot' : w === 'lancia' ? 'thrust' : w === 'bastone' ? 'cast' : 'swing';
  const ANIMS = {
    idle: { frames: 4, ms: 180, loop: true }, walk: { frames: 8, ms: 90, loop: true }, attack: { frames: 6, ms: 85, loop: false }, tiro: { frames: 6, ms: 85, loop: false },
    hurt: { frames: 3, ms: 100, loop: false }, death: { frames: 5, ms: 140, loop: false },
    // mosse del gioco: aggiunte in fondo
    run: { frames: 6, ms: 75, loop: true }, jump: { frames: 3, ms: 130, loop: false }, attack2: { frames: 6, ms: 80, loop: false }, attack3: { frames: 7, ms: 95, loop: false },
    airattack: { frames: 3, ms: 90, loop: false }, runattack: { frames: 3, ms: 90, loop: false }, cast: { frames: 4, ms: 130, loop: false }, down: { frames: 1, ms: 200, loop: false },
    // gesti: vengono dalle espressioni dei ritratti
    parla: { frames: 4, ms: 150, loop: true }, grave: { frames: 4, ms: 260, loop: true }, ira: { frames: 4, ms: 110, loop: true }, sorriso: { frames: 6, ms: 100, loop: true }, dolore: { frames: 4, ms: 200, loop: true }, stupore: { frames: 4, ms: 130, loop: false }
  };
  // Colpi: hw = mano armata rispetto alle spalle, a = angolo dell'arma, tw = torsione (porta avanti la spalla armata), st = passo avanti
  const REACH = { spada: 17, spadone: 21, ascia: 15, mazza: 18, pugnale: 10, lancia: 26, bastone: 23, falce: 20, stocco: 19, martello: 17, clava: 19 };
  const TWO = ['spadone', 'ascia', 'martello', 'falce', 'lancia'];
  const BLOWS = {
    swing: {
      attack: q => ({ hw: [[-q - 2, 2], [-q - 2, -6], [q + 3, -2], [q + 5, 4], [q + 3, 9], [-1, 11]], a: [-50, -72, 40, 95, 128, 60], tw: [0, -1, 3, 5, 5, 1], lean: [-1, -2, 1, 3, 3, 1], bob: [0, 0, 0, 2, 2, 1], st: [0, -1, 3, 6, 6, 2], fx: [0, 0, 0, 1, 0, 0] }),
      attack2: q => ({ hw: [[2, 11], [-1, 12], [q + 4, 7], [q + 5, 0], [q + 3, -3], [-q - 1, 6]], a: [140, 158, 98, 38, 12, -30], tw: [2, 1, 4, 5, 4, 0], lean: [2, 2, 3, 1, 0, 0], bob: [2, 3, 2, 0, 0, 0], st: [3, 3, 5, 6, 5, 2], fx: [0, 0, 0, 4, 0, 0] }),
      attack3: q => ({ hw: [[-q - 2, 3], [-q - 1, -8], [-q, -10], [q + 4, -1], [q + 5, 7], [q + 5, 8], [0, 11]], a: [-60, -52, -38, 48, 104, 108, 60], tw: [0, -1, -1, 4, 6, 6, 2], lean: [-2, -3, -3, 3, 5, 5, 2], bob: [2, 0, -1, 1, 4, 4, 1], st: [0, -1, 0, 5, 8, 8, 3], fx: [0, 0, 0, 0, 5, 0, 0] })
    },
    thrust: {
      attack: (q, s) => ({ hw: [[-s - 3, 8], [-s - 4, 7], [0, 8], [q + 5, 6], [q + 4, 6], [-3, 9]], a: [72, 84, 88, 90, 90, 76], tw: [0, -1, 2, 6, 6, 1], lean: [-1, -2, 1, 4, 4, 1], bob: [0, 0, 1, 2, 2, 1], st: [0, -1, 3, 6, 6, 2], fx: [0, 0, 0, 7, 0, 0] }),
      attack2: (q, s) => ({ hw: [[-s - 3, 9], [-s - 2, 11], [1, 9], [q + 5, 3], [q + 4, 3], [-3, 8]], a: [78, 82, 76, 68, 68, 74], tw: [0, 0, 2, 6, 6, 1], lean: [0, -1, 1, 4, 4, 1], bob: [2, 3, 2, 0, 0, 0], st: [2, 1, 3, 6, 6, 2], fx: [0, 0, 0, 7, 0, 0] })
    },
    cast: {
      attack: (q, s) => ({ hw: [[-s - 3, 6], [-s - 3, 0], [-s - 1, -3], [q + 4, 3], [q + 4, 4], [-s - 2, 7]], a: [-5, -14, -4, 36, 34, 5], tw: [0, 0, 0, 5, 5, 0], lean: [-1, -2, 0, 3, 3, 1], bob: [0, 0, 0, 1, 1, 0], st: [0, -1, 1, 4, 4, 1], fx: [0, 0, 2, 2, 2, 0], fxr: [0, 0, 3, 5.5, 4, 0] }),
      attack3: (q, s) => ({ hw: [[-s - 3, 8], [-s - 3, 2], [-s - 2, -4], [-s - 2, -6], [q + 5, 2], [q + 5, 3], [-s - 2, 7]], a: [-5, -6, -4, -2, 42, 40, 5], tw: [0, 0, 0, 0, 6, 6, 0], lean: [0, -1, -2, -2, 4, 4, 1], bob: [2, 1, 0, -1, 2, 2, 0], st: [0, 0, 0, 0, 6, 6, 2], fx: [0, 0, 2, 2, 2, 2, 0], fxr: [0, 0, 3, 5, 8, 6, 0] })
    },
    fists: {
      attack: (q, s) => ({ hw: [[-s - 1, 6], [-s - 3, 5], [q + 5, 3], [q + 7, 3], [q + 4, 4], [-s, 7]], tw: [0, -2, 5, 6, 4, 0], lean: [-1, -2, 3, 4, 3, 0], bob: [0, 1, 1, 1, 1, 0], st: [0, -1, 4, 6, 6, 2], fx: [0, 0, 0, 7, 0, 0] }),
      attack2: (q, s) => ({ hw: [[-2, 6], [-s, 6], [-s - 2, 7], [-s - 3, 7], [-s - 2, 7], [-s - 1, 8]], ho: [[s + 1, 7], [s - 1, 6], [s + 7, 3], [s + 10, 2], [s + 7, 3], [s + 2, 8]], tw: [3, 1, -2, -3, -2, 0], lean: [2, 0, 3, 4, 3, 0], bob: [1, 1, 1, 1, 1, 0], st: [3, 3, 5, 7, 6, 2], fx: [0, 0, 0, 8, 0, 0] }),
      attack3: (q, s) => ({ hw: [[-s - 1, 7], [-s - 2, 5], [-s - 4, 4], [-s - 5, 5], [-s - 5, 5], [-s - 3, 6], [-s - 1, 8]], ho: [[s, 7], [s, 6], [s + 1, 5], [s, 5], [s, 5], [s, 6], [s + 2, 8]], tw: [0, 0, -1, -2, -2, 0, 0], lean: [1, 0, -2, -4, -4, -1, 0], bob: [3, 2, 0, 0, 0, 1, 0], foot: [[3, 0], [4, -5], [9, -12], [15, -15], [15, -14], [8, -5], [4, 0]], fx: [0, 0, 0, 9, 0, 0, 0] })
    }
  };
  BLOWS.thrust.attack3 = BLOWS.swing.attack3; BLOWS.cast.attack2 = BLOWS.swing.attack2;
  function pose(h, anim, f) {
    const P = Object.assign({}, REST), b = BODY[h.species], s = b.sw, colpo = ['attack', 'attack2', 'attack3', 'tiro'].includes(anim), t = f / ANIMS[anim].frames * Math.PI * 2;
    if (anim === 'idle') { P.bob = [0, 0, 1, 1][f]; P.sway = [0, 1, 1, 0][f]; P.blink = f === 3 ? 1 : 0; }
    if (anim === 'walk') {
      const st = Math.min(6, b.leg * .42), foot = u => [st * Math.cos(u), -Math.max(0, -Math.sin(u)) * 3.4];
      P.fl = foot(t); P.fr = foot(t + Math.PI); P.bob = -Math.abs(Math.sin(t)) * 1.4 + .6; P.lean = 1;
      P.dw = [-Math.cos(t) * 2.4, 0]; P.do = [Math.cos(t) * 2.4, 0]; P.sway = 3 + Math.sin(t) * 1.5;
    }
    const armed = h.weapon !== 'nessuna', bow = h.weapon === 'arco', long = LONG.includes(h.weapon), q7 = Math.min(s, 7.5);
    if (vecchia(anim)) {
    if (anim === 'attack' || anim === 'tiro') {
      const k = attackKind(h.weapon), step = anim === 'tiro' ? 0 : [0, -1, 2, 5, 5, 2][f], q = Math.min(s, 7.5);
      P.fr = [4.5 + step * .8, 0]; P.lean = [-1, -2, 1, 3, 3, 1][f]; P.sway = [0, -1, 2, 5, 3, 1][f]; P.bob = [0, 0, 0, 2, 2, 1][f];
      if (k === 'swing') {
        P.hw = [[-q - 1, 2], [-q + 1, -5], [0, -8], [q - 1, 3], [q - 1, 9], [-2, 11]][f]; P.a = [-45, -75, -10, 95, 135, 60][f]; P.fx = f === 3 ? 1 : 0;
      } else if (k === 'thrust') {
        P.hw = [[-s - 3, 8], [-s - 4, 7], [-4, 8], [q - 9, 7], [q - 10, 7], [-3, 9]][f]; P.a = [40, 82, 88, 90, 90, 50][f];
      } else if (k === 'cast') {
        P.hw = [[-s - 2, 6], [-s - 1, 1], [-s, -2], [s + 1, 2], [s, 3], [-s - 1, 7]][f]; P.a = [-5, -12, -6, 32, 28, 5][f]; P.fx = f >= 2 && f <= 4 ? 2 : 0; P.fxr = [0, 0, 3, 5.5, 4, 0][f];
      } else {
        P.hw = [[s + 2, 6], [s + 5, 3], [s + 6, 2], [s + 6, 2], [s + 6, 2], [s + 3, 6]][f]; P.a = 0; P.bow = 1;
        P.ho = [[s, 6], [s + 1, 3], [-2, 2], [-4, 2], [-5, 0], [0, 6]][f]; P.draw = [0, 1, 6, 9, 0, 0][f]; P.fx = f === 4 ? 3 : 0; P.lean = [0, 0, -1, -1, 0, 0][f]; P.bob = 0;
      }
      if (anim === 'tiro') { P.lean = [0, -1, -1, 0, 0, 0][f]; P.bob = 0; }
    }
    } else {
    if (anim === 'run') {
      const st = Math.min(9.5, b.leg * .66), foot = u => [st * Math.cos(u) - 1, -Math.max(0, -Math.sin(u)) * Math.min(7, b.leg * .5)];
      P.fl = foot(t); P.fr = foot(t + Math.PI); P.bob = 1 - Math.abs(Math.sin(t)) * 2; P.lean = 3; P.sway = 8 + Math.sin(t) * 2;
      P.dw = [-Math.cos(t) * 3.5, -2]; P.do = [Math.cos(t) * 3.5, -3]; if (armed && !bow) P.a = long ? -14 : -52;
    }
    if (anim === 'jump') {
      P.air = [3, 5, 3][f]; P.fr = [[5, -6], [5, -7], [5, -2]][f]; P.fl = [[-5, -1], [-4, -5], [-5, -4]][f]; P.lean = [1, 1, 0][f]; P.sway = [-2, 3, 8][f]; P.dw = [[-1, 1], [-2, -4], [-3, -6]][f]; P.do = [[1, 0], [2, -5], [3, -7]][f];
    }
    if (colpo && bow) {
      const k = anim === 'attack3' ? [0, 1, 2, 2, 3, 4, 5][f] : f, giu = anim === 'attack2' ? 4 : 0; // il secondo tiro e in ginocchio, il terzo tende di piu
      P.bow = 1; P.a = 0; P.hw = [[s + 2, 6], [s + 5, 4], [s + 6, 3], [s + 6, 3], [s + 6, 3], [s + 3, 6]][k]; P.ho = [[s, 6], [s + 1, 4], [-1, 3], [-3, 3], [-6, 2], [0, 6]][k];
      P.draw = [0, 1, 6, 9, 0, 0][k]; P.fx = k === 4 ? anim === 'attack3' ? 10 : 3 : 0; P.lean = [0, 0, -1, -1, 0, 0][k] - (anim === 'attack3' ? 1 : 0); P.bob = giu; P.fr = [6 + giu * .6, 0]; P.fl = [-5 - giu * .7, 0]; P.sway = [0, 0, 1, 1, 3, 1][k]; P.tw = 0;
    } else if (colpo) {
      const K = BLOWS[!armed ? 'fists' : attackKind(h.weapon)][anim === 'tiro' ? 'attack' : anim](q7, s);
      P.hw = K.hw[f]; P.a = K.a ? K.a[f] : 0; P.ho = K.ho ? K.ho[f] : null; P.tw = K.tw[f]; P.lean = K.lean[f]; P.bob = K.bob[f]; P.fx = K.fx[f]; P.fxr = K.fxr ? K.fxr[f] : 0;
      P.fr = K.foot ? K.foot[f] : [4.5 + Math.min(K.st[f], b.leg * .5), 0]; P.fl = [-5 - (K.st ? Math.max(0, K.st[f]) * .4 : 0), 0]; P.sway = K.fx[f] ? 7 : [0, -1, 1, 4, 4, 2, 1][f]; P.strike = P.tw >= 3;
    }
    if (anim === 'tiro') { P.lean = [0, -1, -1, 0, 0, 0][f]; P.bob = 0; P.fr = [4.5, 0]; P.fl = [-5, 0]; } // l'attacco da lontano, a piedi fermi
    }
    if (anim === 'airattack') {
      P.air = 4; P.fr = [[5, -7], [6, -4], [6, -3]][f]; P.fl = [[-4, -5], [-5, -6], [-5, -5]][f]; P.lean = [-2, 2, 3][f]; P.sway = [0, 6, 8][f]; P.tw = [-1, 5, 5][f]; P.strike = f > 0;
      if (bow) { P.bow = 1; P.a = 25; P.hw = [s + 5, 6]; P.ho = [[-1, 3], [-6, 2], [-3, 4]][f]; P.draw = [8, 0, 0][f]; P.tw = 0; P.strike = false; }
      else if (!armed) { P.hw = [[-s - 2, 4], [q7 + 5, 6], [q7 + 5, 8]][f]; P.fx = f === 1 ? 7 : 0; }
      else { P.hw = [[-q7 - 1, -7], [q7 + 4, 3], [q7 + 4, 8]][f]; P.a = [-45, 92, 125][f]; P.fx = f === 1 ? 1 : 0; }
    }
    if (anim === 'runattack') {
      P.lean = [3, 6, 6][f]; P.bob = [0, 2, 3][f]; P.fr = [[7, -2], [Math.min(11, b.leg * .8), 0], [Math.min(11, b.leg * .8), 0]][f]; P.fl = [[-6, -2], [-8, -1], [-8, 0]][f]; P.sway = [8, 11, 9][f]; P.tw = [2, 6, 6][f]; P.strike = f > 0;
      if (bow) { P.bow = 1; P.a = 0; P.hw = [s + 6, 3]; P.ho = [[-1, 3], [-6, 2], [-3, 4]][f]; P.draw = [8, 0, 0][f]; P.fx = f === 1 ? 3 : 0; P.tw = 0; P.strike = false; P.lean = 2; }
      else { P.hw = [[-2, 8], [q7 + 5, 6], [q7 + 5, 7]][f]; P.a = [82, 90, 94][f]; P.fx = f === 1 ? 7 : 0; }
    }
    if (anim === 'cast') { // la mano libera va avanti e raccoglie la magia
      P.lean = [0, -1, 1, 1][f]; P.bob = [2, 1, 0, 0][f]; P.ho = [[s + 1, 8], [s + 4, 5], [s + 7, 3], [s + 7, 3]][f]; P.dw = [[0, 0], [-1, -1], [-2, -1], [-2, -1]][f]; P.sway = [0, 2, 6, 7][f]; P.fx = f ? 11 : 0; P.fxr = [0, 2, 3.6, 4.6][f]; P.fr = [6, 0];
    }
    if (anim === 'down') { P.blink = 1; P.bob = 1; P.rot = 1; }
    if (P.hw && b.hy > 1 && !vecchia(anim)) P.hw = [P.hw[0], P.hw[1] + b.hy]; // razze curve: testa piu bassa, mani piu basse
    if (armed && !bow && P.strike && h.offhand === 'niente' && TWO.includes(h.weapon)) { const r = P.a * Math.PI / 180; P.ho = [P.hw[0] - Math.sin(r) * 4.5, P.hw[1] + Math.cos(r) * 4.5]; }
    if (anim === 'hurt') { P.lean = [-3, -4, -1][f]; P.hx = [-2, -2, 0][f]; P.bob = [1, 2, 1][f]; P.blink = 1; P.sway = [-2, -3, 0][f]; P.dw = [-1, -2]; P.do = [1, -3]; }
    if (anim === 'death') { // barcolla, cade in ginocchio, poi a terra con un rimbalzo
      const c = vecchia(anim) ? Math.min(b.leg - 4, 9) : Math.min(b.leg - 6, 7);
      P.blink = 1; P.lean = [-3, 1, 3, 0, 0][f]; P.hx = [-2, 1, 2, 0, 0][f]; P.bob = [1, c * .5, c, 1, 1][f]; P.rot = f >= 3 ? 1 : 0; P.drop = f === 3 ? -2 : 0;
    }
    // gesti
    const su = b.tor * .74, giuW = [-s - (long ? 3.6 : 3), long ? 8 : su];
    if (anim === 'parla') { P.bocca = f % 2; P.bob = [0, 0, 1, 0][f]; P.ho = [[s + 3, su], [s + 5, su - 3], [s + 6, su - 5], [s + 5, su - 2]][f]; P.hx = [0, 0, 1, 0][f]; P.sway = [0, 1, 1, 0][f]; }
    if (anim === 'grave') { P.lean = 1; P.hx = 1; P.testa = 1; P.bob = [0, 0, 1, 1][f]; P.blink = f > 1 ? 1 : 0; P.sway = [0, 1, 1, 0][f]; }
    if (anim === 'ira') { P.lean = [2, 3, 2, 3][f]; P.bob = 1; P.hx = f % 2; P.bocca = 1; P.fl = [-6, 0]; P.fr = [6, 0]; P.dw = [f % 2 ? 1 : 0, -2]; P.ho = [s + 3 + f % 2, su - 4]; P.sway = [2, 4, 2, 4][f]; }
    if (anim === 'sorriso') { P.air = [0, 0, 2, 3, 2, 0][f]; P.bob = [0, 2, 0, 0, 0, 1][f]; P.bocca = 1; P.ho = [[s + 2, su], [s + 3, su - 2], [s + 4, 0], [s + 4, -4], [s + 4, -2], [s + 3, su - 4]][f]; P.dw = [0, [0, 1, -3, -5, -3, 0][f]]; P.sway = [0, -1, -2, 1, 4, 2][f]; }
    if (anim === 'dolore') { P.lean = [2, 3, 3, 2][f]; P.bob = [3, 4, 4, 3][f]; P.testa = 1; P.hx = 1; P.blink = 1; P.ho = [1, su + 1]; P.fl = [-6, 0]; P.fr = [6, 0]; }
    if (anim === 'stupore') { P.lean = [-1, -3, -2, -2][f]; P.air = [0, 2, 0, 0][f]; P.bocca = 1; P.hx = -1; P.ho = [[s + 3, su - 2], [s + 6, 1], [s + 5, 2], [s + 5, 3]][f]; P.dw = [-1, -3]; P.fl = [-6, 0]; P.sway = [0, -4, -2, 0][f]; }
    return P;
  }

  // ---------- armi: u lungo l'asta, v di lato ----------
  function drawWeapon(L, kind, x, y, deg, P) {
    const a = deg * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), T = (u, v) => [x + ux * u - uy * v, y + uy * u + ux * v];
    const cap = (p, u0, v0, u1, v1, w, l) => L.cap(p, ...T(u0, v0), ...T(u1, v1), w, l), poly = (p, q, l) => L.poly(p, q.map(k => T(...k)), l);
    const dot = (p, u, v, r, l) => L.ell(p, ...T(u, v), r, r, l);
    const wrap = (us, w) => { L.on('hilt'); for (const u of us) cap('', u, -w, u, w, 1, DEEP); L.on(null); }; // fasciature dell'impugnatura
    if (kind === 'spada' || kind === 'spadone' || kind === 'pugnale') {
      const [len, w, g] = kind === 'spada' ? [16, 1.9, 3.6] : kind === 'spadone' ? [20, 2.7, 5] : [9, 1.5, 2.6];
      poly('blade', [[2, -w], [len - 3, -w], [len + 1, 0], [len - 3, w], [2, w]]);
      if (kind === 'spadone') cap('', 5, 0, len - 6, 0, 1, SHADE); // sguscio
      cap('', len * .45, -w, len * .45, w, kind === 'pugnale' ? 2 : 3.4, GLINT);
      cap('hilt', -3.5, 0, 2, 0, 2.2); wrap(kind === 'pugnale' ? [-1.5] : [-2.4, -.4], 1.4);
      cap('trim', 2.4, -g, 2.4, g, 2); dot('trim', -4.4, 0, 1.5);
    } else if (kind === 'ascia') {
      cap('hilt', -8, 0, 15, 0, 2.3); wrap([-6, -4, 2, 4], 1.4);
      const k = deg < 0 ? -1 : 1;
      poly('blade', [[7.5, k], [5.5, 7.5 * k], [10, 9.6 * k], [15, 8 * k], [13.5, k]]); poly('blade', [[8.5, -k], [10.5, -5 * k], [12.5, -k]]);
      L.on('blade'); cap('', 6.2, 7.9 * k, 10, 9.2 * k, 1.2, LIGHT); cap('', 10, 9.2 * k, 14.4, 7.8 * k, 1.2, LIGHT); cap('', 9, 4 * k, 12.6, 4 * k, 1, SHADE); L.on(null); // filo e scanalatura
      dot('trim', 10.5, 0, 1.6);
    } else if (kind === 'mazza') {
      cap('hilt', -5, 0, 10, 0, 2.3); wrap([-3, -1, 4], 1.4); dot('blade', 13, 0, 4.4);
      L.on('blade'); dot('', 12, -1.2, 1.2, GLINT); cap('', 13, -3.4, 13, 3.4, 1, SHADE); L.on(null);
      for (const [u, v] of [[18, 0], [13, 5], [13, -5], [16.5, 3.6], [16.5, -3.6]]) dot('trim', u, v, 1.1, LIGHT);
      cap('trim', 8.6, -1.6, 8.6, 1.6, 1.8);
    } else if (kind === 'stocco') {
      cap('blade', 2, 0, 19, 0, 1.7); cap('', 7, 0, 12, 0, 1, GLINT); cap('hilt', -3.5, 0, 2, 0, 2); dot('trim', 2.6, 0, 2.6); dot('trim', -4.2, 0, 1.2);
    } else if (kind === 'martello') {
      cap('hilt', -7, 0, 14, 0, 2.3); wrap([-5, -3, 3, 5], 1.4);
      poly('blade', [[9.5, -6.5], [16.5, -6.5], [16.5, 6.5], [9.5, 6.5]]); L.on('blade'); cap('', 10, -4, 16, -4, 1, SHADE); cap('', 10, 4, 16, 4, 1, SHADE); L.on(null); cap('trim', 13, -1, 13, 1, 2.6);
    } else if (kind === 'clava') {
      poly('hilt', [[-5, -1.2], [5, -1.7], [13, -3.9], [18, -3], [19.4, 0], [18, 3], [13, 3.9], [5, 1.7], [-5, 1.2]]); wrap([-3, -1, 2], 1.3);
      for (const [u, v] of [[10, -4], [15, -4.8], [12, 4.6], [17, 4]]) dot('bone', u, v, 1.1, LIGHT);
    } else if (kind === 'lancia') {
      cap('hilt', -15, 0, 17, 0, 2.1); wrap([-9, -7, 6, 8], 1.3);
      cap('lining', 14.6, 1, 11.4, 3.6, 1.5); cap('lining', 14.6, -1, 12.4, -3.4, 1.5); // nappe sotto la punta
      poly('blade', [[16, -1], [19, -3.2], [26, 0], [19, 3.2], [16, 1]]); L.on('blade'); cap('', 18.5, 0, 24, 0, 1, GLINT); cap('', 19.5, 1.2, 23, .6, 1, SHADE); L.on(null);
      cap('trim', 16, -1.6, 16, 1.6, 2);
    } else if (kind === 'bastone') {
      cap('hilt', -15, 0, 15, 0, 2.3); wrap([-9, -7, 3, 5, 10], 1.4);
      cap('trim', 14, 0, 17, -4.4, 1.9); cap('trim', 14, 0, 17, 4.4, 1.9); cap('trim', 17, -4.4, 20, -4.6, 1.5); cap('trim', 17, 4.4, 20, 4.6, 1.5);
      dot('magic', 20, 0, 3.2); L.px('magic', SHINE, [T(21, -1.2), T(20, -1.4)]);
    } else if (kind === 'falce') {
      cap('hilt', -15, 0, 19, 0, 2.2); wrap([-9, -7, 4, 6, 12], 1.3);
      poly('blade', [[20.5, -2], [21.5, 3], [19.5, 9], [14, 14], [16.5, 8.5], [17, 3], [16.5, -2]]);
      L.on('blade'); cap('', 20.6, 3, 19, 8.6, 1, LIGHT); cap('', 19, 8.6, 15, 13, 1, LIGHT); cap('', 18.4, 1, 17.8, 7, 1, SHADE); L.on(null); // filo esterno e dorso
      dot('trim', 18.6, 0, 1.8);
    } else if (kind === 'arco') {
      const s = P.bow ? 1 : -1, d = P.draw || 0, bend = 5;
      const arc = []; for (let i = -6; i <= 6; i++) { const k = i / 6; arc.push([k * 14, s * (bend * (1 - k * k) - bend + .5)]); }
      const nock = P.bow && d ? [0, -d] : [0, s * (.5 - bend)];
      cap('lining', ...arc[0], ...nock, 1, LIGHT); cap('lining', ...nock, ...arc[12], 1, LIGHT);
      for (let i = 0; i < 12; i++) cap('hilt', ...arc[i], ...arc[i + 1], 2.3);
      cap('trim', -1.8, s * .3, 1.8, s * .3, 2.6); dot('trim', ...arc[1], 1.2); dot('trim', ...arc[11], 1.2); // impugnatura e puntali
      if (P.bow && d) { cap('bone', 0, -d, 0, 6, 1.1, MID); cap('blade', 0, 6, 0, 8, 1.8, LIGHT); cap('lining', 0, -d - .6, 0, -d + 1.4, 2.2, MID); }
    }
  }
  function drawOff(L, kind, x, y, f) {
    if (kind === 'scudo tondo') {
      L.ell('trim', x, y, 7, 7); L.ell('shield', x, y, 5.6, 5.6);
      L.on('shield'); L.poly('', [[x, y], [x + 6, y], [x + 6, y + 6], [x, y + 6]], SHADE); L.poly('', [[x, y], [x - 6, y], [x - 6, y - 6], [x, y - 6]], LIGHT); L.on(null); // campo inquartato
      L.px('', SHINE, [[x - 6.4, y], [x, y - 6.4]]); L.px('', DEEP, [[x + 5.6, y], [x, y + 5.6]]); // borchie del bordo
      L.ell('trim', x, y, 2.2, 2.2); L.px('', SHINE, [[x - 1, y - 1]]);
    }
    if (kind === 'scudo a goccia') {
      const q = k => [[x - 6 * k, y - 8 * k], [x, y - 9.4 * k], [x + 6 * k, y - 8 * k], [x + 6 * k, y + 1 * k], [x + 3.4 * k, y + 7 * k], [x, y + 11 * k], [x - 3.4 * k, y + 7 * k], [x - 6 * k, y + 1 * k]];
      L.poly('trim', q(1)); L.poly('shield', q(.78));
      L.on('shield'); L.poly('', [[x, y - 8], [x + 6, y - 8], [x + 6, y + 9], [x, y + 9]], SHADE); L.on(null); // partito: meta in ombra
      L.cap('trim', x, y - 5, x, y + 5, 1.6, LIGHT); L.cap('trim', x - 3, y - 2, x + 3, y - 2, 1.6, LIGHT);
      L.px('', DEEP, [[x - 5, y - 8], [x + 4, y - 8], [x, y + 9]]); // chiodi
    }
    if (kind === 'tomo') {
      L.poly('bone', [[x - 5.5, y - 5], [x + 5, y - 7], [x + 6, y + 2], [x - 4.5, y + 4]], LIGHT);
      L.on('bone'); L.line('', x - 3, y + 3.2, x + 5, y + 1.6, SHADE); L.line('', x + 5, y - 5, x + 5, y + 1, MID); L.on(null); // taglio delle pagine
      L.poly('lining', [[x - 6, y - 5], [x + 4, y - 7], [x + 4, y + 1.5], [x - 5.5, y + 3.5]]);
      L.on('lining'); L.line('', x - 5, y - 4, x - 5, y + 2.4, DEEP); L.on(null); // dorso
      L.px('trim', LIGHT, [[x + 3, y - 6], [x + 3, y], [x - 4, y + 2], [x - 4, y - 5]]); // cantonali
      L.ell('trim', x - .6, y - 1.8, 1.7, 1.7);
      L.cap('magic', x + 1.5, y + 2.6, x + 1.8, y + 5, 1.2, LIGHT); // segnalibro
    }
    if (kind === 'torcia') {
      L.cap('hilt', x, y + 4, x + 1, y - 6, 2.4); L.cap('trim', x - .8, y - 6, x + 2.8, y - 6, 2);
      const k = [0, 1, 0, -1][f % 4];
      L.poly('magic', [[x - 2.5, y - 7], [x - 3, y - 11], [x - 1, y - 10], [x + 1 + k, y - 16], [x + 3, y - 11], [x + 5, y - 12], [x + 4.4, y - 7]]);
      L.ell('magic', x + 1, y - 9, 1.6, 2.2, LIGHT); L.px('magic', SHINE, [[x + 1, y - 9], [x + 1, y - 8]]);
    }
    if (kind === 'pugnale') drawWeapon(L, 'pugnale', x, y, 40, {});
    if (kind === 'sfera') {
      const k = [0, -1, -1, 0][f % 4], cy = y - 7 + k;
      L.ell('magic', x + 1, cy, 4, 4);
      L.on('magic'); L.cap('', x - .5, cy + 1.6, x + 2.6, cy - .4, 1, SHADE); L.on(null); // vortice interno
      L.px('magic', SHINE, [[x - 1, cy - 2], [x, cy - 2], [x - 1, cy - 1]]);
    }
  }

  // ---------- personaggio ----------
  function draw(h, anim, f) {
    const g = { p: new Uint8Array(N), l: new Uint8Array(N).fill(MID), x: null }, b = BODY[h.species], P = pose(h, anim, f);
    const sp = h.species, skel = sp === 'scheletro', wolf = sp === 'lupo', robe = h.torso === 'veste lunga', bare = h.torso === 'nudo', tabard = h.torso === 'tabarda', coat = h.torso === 'giacca', gi = h.torso === 'kimono', plate = h.torso === 'piastre' || tabard, leather = h.torso === 'cuoio', tunic = h.torso === 'tunica' || coat || gi, drago = sp === 'dragonide';
    const bony = skel && bare;
    // bacino e spalle su pixel interi: busto e testa restano rigidi e i dettagli non sfarfallano tra i fotogrammi
    const V = vecchia(anim), G = GROUND - (P.air || 0), cx = CX, hip = Math.round(G - b.leg + P.bob), sx = cx + P.lean, sh = hip - b.tor, bow = h.weapon === 'arco', long = LONG.includes(h.weapon);
    const hx = sx + 1 + (b.hx || 0) + P.hx, hy = sh - b.ry + 1 + (b.hy || 0) + (P.testa || 0), rx = b.rx, ry = b.ry;
    const has = h.weapon !== 'nessuna', s = b.sw, w = b.hw, sway = P.sway;
    let hw = P.hw || [-s - (long ? 3.6 : 3), long ? 8 : b.tor * .74], ho = P.ho || [s + 2.6, h.offhand === 'niente' ? b.tor * .76 : b.tor * .6];
    const tw = P.tw || 0, offBack = !!P.strike && h.offhand !== 'niente' && !bow; // nel colpo l'oggetto della mano libera passa dietro il corpo, cosi non copre l'arma
    if (offBack) ho = tw < 5 ? [-s + 3, 7] : [-s - 3, 7];
    if (!P.ho && !offBack && (h.offhand === 'torcia' || h.offhand === 'sfera')) ho = [s + 5, b.tor * .72];
    if (P.dw) hw = [hw[0] + P.dw[0], hw[1] + P.dw[1]];
    if (P.do) ho = [ho[0] + P.do[0], ho[1] + P.do[1]];
    const largo = h.offhand.startsWith('scudo') || h.offhand === 'tomo'; if (SAGA && h.offhand !== 'niente' && !offBack) ho = [ho[0] + (b.hx || 0), Math.max(ho[1], b.tor * (largo ? .6 : .72) - 1)];
    let WX = sx + hw[0], WY = sh + hw[1];
    if (P.strike && P.hw[1] - (b.hy > 1 ? b.hy : 0) < 4) WX = Math.max(WX, hx + rx + 3); if (P.bow && !V) WX = Math.max(WX, hx + rx + 6); const OX = sx + ho[0], OY = sh + ho[1]; let ang = P.a !== null ? P.a : HOLD[h.weapon] || 0;
    const layer = (fn, line, cast) => { const L = SCRATCH.reset(); fn(L); merge(g, L, line !== false, cast); };

    // mantello dietro
    if (h.cloak !== 'nessuno') layer(L => {
      const bot = G - 2 - (P.air ? 6 : 0), torn = h.cloak === 'strappato';
      const edge = torn
        ? [[cx + s + 2, bot - 3], [cx + s - 1, bot - 7], [cx + 3, bot - 1], [cx - 1, bot - 6], [cx - 5 - sway * .5, bot], [cx - 8 - sway * .7, bot - 6], [cx - s - 4 - sway, bot - 1], [cx - s - 6 - sway, bot - 8], [cx - s - 8 - sway, bot - 6]]
        : [[cx + s + 2 - sway * .3, bot - 1], [cx, bot], [cx - s - 6 - sway, bot - 1]];
      L.poly('lining', [[sx - s + 1, sh], [sx + s - 1, sh], ...edge], SHADE);
      L.poly('cloak', [[sx - s + 1, sh - 1], [sx - s + 5, sh], [cx - s + 2 - sway * .5, bot - 9], [cx - s + 1 - sway * .7, bot - (torn ? 5 : 1)], ...edge.slice(torn ? 6 : 2)]);
      L.poly('cloak', [[sx + s - 3, sh], [sx + s, sh], ...edge.slice(0, 1), [cx + s - 1, bot - 6]]);
      // pieghe: partono dalla spalla e seguono l'orlo
      const ax = sx - s + 2.5, ay = sh + 5, ex = cx - s - 2.5 - sway * .8, ey = bot - (torn ? 8 : 3);
      L.on('cloak'); L.line('', ax, ay, ex, ey, SHADE); L.line('', ax - 1, ay + 2, ex - 1.6, ey, LIGHT);
      if (!torn) L.line('', cx - s - 4 - sway, bot - 2, cx - s + 1 - sway * .7, bot - 2, SHADE); // orlo
      L.on(null);
    });
    // coda del lupo, con la punta chiara
    if (wolf) layer(L => {
      L.cap('skin', cx - 4, hip, cx - 11 - sway, hip + 5, 4); L.cap('skin', cx - 11 - sway, hip + 5, cx - 13 - sway, hip + 1, 3.4);
      L.on('skin'); L.ell('', cx - 13 - sway, hip + 1, 1.8, 1.8, LIGHT); L.line('', cx - 6, hip + 3, cx - 10 - sway, hip + 6, SHADE); L.on(null);
    });
    if (drago) layer(L => { // coda grossa e squamata
      L.cap('skin', cx - 3, hip, cx - 10 - sway * .6, hip + 7, 5); L.cap('skin', cx - 10 - sway * .6, hip + 7, cx - 17 - sway, hip + 9, 3.4); L.cap('skin', cx - 17 - sway, hip + 9, cx - 21 - sway, hip + 6, 1.8);
      L.on('skin'); L.line('', cx - 6, hip + 5, cx - 15 - sway, hip + 10, SHADE); L.on(null);
    });
    if (sp === 'tiefling' || sp === 'demone') layer(L => { // coda sottile a punta di freccia
      const a = cx - 12 - sway * .7, b = hip + 7; L.cap('skin', cx - 3, hip, a, b, 2.4); L.cap('skin', a, b, a - 5, b - 5, 2);
      L.poly('skin', [[a - 7.5, b - 4], [a - 6.5, b - 10], [a - 2, b - 6]]);
    });
    // capelli lunghi dietro
    const covered = h.head === 'elmo chiuso' || h.head === 'cappuccio';
    if (h.hair === 'lunghi' && h.head !== 'elmo chiuso') layer(L => {
      L.poly('hair', [[hx - rx, hy - 2], [hx + rx - 2, hy - 2], [hx + rx - 1, sh + 3], [hx + 1, sh + 5], [hx - 4 - sway * .5, sh + 10], [hx - rx - 7 - sway, sh + 8], [hx - rx - 4 - sway * .6, sh + 3], [hx - rx - 1.8 - sway * .3, sh - 2]]);
      L.on('hair'); L.line('', hx - rx - 1, sh - 1, hx - rx - 4 - sway * .7, sh + 7, SHADE); L.line('', hx - rx + 1, sh + 1, hx - rx - 1 - sway * .5, sh + 8, SHADE); L.on(null); // ciocche
    });
    if (h.hair === 'coda' && !covered) layer(L => {
      L.cap('hair', hx - rx + 1, hy - 3, hx - rx - 4 - sway * .6, hy + 1, 4); L.cap('hair', hx - rx - 4 - sway * .6, hy + 1, hx - rx - 5 - sway, hy + 8, 3);
      L.on('hair'); L.line('', hx - rx - 3 - sway * .6, hy + 1, hx - rx - 4.6 - sway, hy + 7, SHADE); L.on(null);
      L.cap('trim', hx - rx, hy - 3, hx - rx, hy - 2, 2.4);
    });
    // faretra sulla schiena di chi porta l'arco
    if (bow) layer(L => {
      const qx = sx - s + 1.5, qy = sh - 4;
      L.cap('bone', qx - 1.6, qy - 1, qx - 2.4, qy - 4, 1, MID); L.cap('bone', qx + .6, qy - 1, qx + .4, qy - 4.6, 1, MID);
      L.px('lining', LIGHT, [[qx - 3, qy - 5], [qx - 3, qy - 4], [qx, qy - 6], [qx, qy - 5], [qx + 1, qy - 5]]); // penne
      L.cap('belt', qx - .6, qy, qx + 3, qy + 9, 3.6); L.cap('trim', qx - 2, qy + .4, qx + .8, qy - .4, 1.4);
    });

    // braccio: spalla -> gomito -> mano
    const sleeve = bare ? 'skin' : plate ? 'armor' : 'cloth', fore = bare || tunic ? 'skin' : 'gloves', hand = skel ? 'skin' : 'gloves';
    const arm = (L, x0, y0, x1, y1, side) => {
      const len = Math.max(b.tor * .43, Math.hypot(x1 - x0, y1 - y0) / 2), [ex, ey] = joint(x0, y0, x1, y1, len, side), lw = b.lw;
      if (robe) { // manica larga con risvolto
        L.cap('cloth', x0, y0, ex, ey, lw + .6);
        L.poly('cloth', [[ex - 2, ey - 2.4], [ex + 2, ey - 2.4], [x1 + 2.6, y1 - 1], [x1 + 1.6, y1 + 3], [x1 - 2.6, y1 + 3], [x1 - 3, y1]]);
        L.on('cloth'); L.line('', ex, ey + 1, x1 - 1.6, y1 + .6, SHADE); L.on(null);
        L.cap('lining', x1 - 2.2, y1 + 2.7, x1 + 1.3, y1 + 2.7, 1.2, MID);
      } else if (bony) { // omero, radio e nodi delle giunture
        L.cap('skin', ex, ey, x1, y1, lw - .8); L.cap('skin', x0, y0, ex, ey, lw - .4); L.ell('skin', ex, ey, 1.9, 1.9);
      } else {
        L.cap(fore, ex, ey, x1, y1, lw - .3);
        if (plate) { L.cap('armor', ex, ey, lerp(ex, x1, .5), lerp(ey, y1, .5), lw - .1); L.on('armor'); L.band('', ex, ey, x1, y1, .5, 1, 3, 1, SHADE); L.on(null); } // bracciale
        if (leather) { L.on('gloves'); L.band('trim', ex, ey, x1, y1, .3, 0, 3, 1, MID); L.on(null); } // cinghia del bracciale
        if (bare && !wolf) L.cap('gloves', lerp(ex, x1, .55), lerp(ey, y1, .55), x1, y1, lw - .1); // fasce al polso
        if (tunic) { L.cap(sleeve, x0, y0, lerp(x0, ex, .7), lerp(y0, ey, .7), lw + .3); L.on('cloth'); L.band('lining', x0, y0, ex, ey, .7, 1.5, 3.4, 1.2, MID); L.on(null); } // manica corta con orlo
        else L.cap(sleeve, x0, y0, ex, ey, lw + .3);
        if (plate) L.ell('trim', ex, ey, 1.5, 1.5);
        if (bare && !wolf) { L.on('skin'); L.band('belt', x0, y0, ex, ey, .62, 0, 3.4, 1.2, MID); L.on(null); } // bracciale di cuoio sul bicipite
        if (wolf && bare) { L.poly('skin', [[ex - 1, ey - 1], [ex - side * 3.4, ey + 2.6], [ex + 1, ey + 1.4]]); L.poly('skin', [[x0 - 1.6, y0 - 2.6], [x0 - side * 4.6, y0 - 1.6], [x0 - side * 1.6, y0 + 1.4]]); } // ciuffi al gomito e alla spalla
      }
      L.ell(hand, x1, y1, lw / 2 + .5, lw / 2 + .5);
      if (wolf) L.px('bone', LIGHT, [[x1 - 2, y1 + 3], [x1, y1 + 3.4], [x1 + 2, y1 + 3]]);
    };
    const offFront = !offBack && (h.offhand !== 'niente' || bow && P.bow);
    if (offBack) layer(L => drawOff(L, h.offhand, OX, OY, 0));
    if (!offFront) layer(L => arm(L, sx + s - 1 - tw * .5, sh + 2.6, OX, OY, -1));

    // gambe
    const leg = (dx, foot) => layer(L => {
      const x0 = cx + dx, x1 = cx + foot[0], y1 = G - 2 + foot[1], [kx, ky] = joint(x0, hip, x1, y1, Math.max(b.leg * .5, Math.hypot(x1 - x0, y1 - hip) / 2), 1);
      const lp = bony ? 'skin' : 'pants', lw = b.lw + (skel ? 0 : .8), bx = lerp(kx, x1, .65), by = lerp(ky, y1, .65);
      const bt = plate ? 'armor' : wolf || bony || sp === 'halfling' ? 'skin' : 'boots', sole = [[x1 - lw / 2 - .4, y1 - 1], [x1 + lw / 2, y1 - 1], [x1 + lw / 2 + 2.6, y1 + .8], [x1 + lw / 2 + 2.6, y1 + 2.1], [x1 - lw / 2 - .4, y1 + 2.1]];
      L.cap(lp, x0, hip, kx, ky, lw); L.cap(lp, kx, ky, x1, y1 - 1, lw - .4);
      if (bony) { L.ell('skin', kx, ky, 1.8, 1.8); L.poly('skin', sole); return; }
      L.cap(bt, bx, by, x1, y1 - .9, lw + .2); // non oltre la suola: sotto c'e la riga del contorno
      L.poly(plate ? 'boots' : bt, sole);
      if (wolf) { // calzoni sfrangiati, zampa con artigli
        L.px('pants', SHADE, [[bx - 1.5, by + 1.6], [bx + 1.5, by + 1.2]]); L.px('bone', LIGHT, [[x1 + lw / 2 + 2, y1 + 1], [x1 + lw / 2, y1 + 1]]);
        return;
      }
      L.on(plate ? 'boots' : bt); L.line('', x1 - lw / 2 - .4, y1 + 1.5, x1 + lw / 2 + 2.6, y1 + 1.5, DEEP); L.on(null); // suola
      if (plate) { // ginocchiello, schiniere con costola
        L.ell('trim', kx, ky, 1.9, 1.9); L.on('armor'); L.line('', bx + .2, by + 1, x1 + .2, y1 - 2, GLINT); L.on(null);
      } else {
        L.on(bt); L.band('', kx, ky, x1, y1, .65, .6, 4, 1, LIGHT); L.on(null); // risvolto dello stivale
        if (leather) L.ell('armor', kx + .3, ky, 2, 2); // ginocchiera
        if (bare) { L.on(bt); L.band('', kx, ky, x1, y1, .65, 2.6, 4, 1, SHADE); L.on(null); } // fasce
        if (tunic) { L.on('pants'); L.line('', kx - 1, ky + 1, kx + 1, ky + 1, SHADE); L.on(null); } // piega al ginocchio
      }
    });
    leg(w - 2.2, P.fr); leg(-w + 2, P.fl);
    if (robe) layer(L => {
      const l = Math.min(P.fl[0], P.fr[0]), r = Math.max(P.fl[0], P.fr[0]), y = G - 1, xl = cx + Math.min(-w - 3, l - 4) - sway * .5, xr = cx + Math.max(w + 3, r + 4);
      L.poly('cloth', [[cx - w, hip - 3], [cx + w, hip - 3], [xr, y], [cx + 1, y + 1], [xl, y]]);
      L.poly('lining', [[cx + .5, hip], [cx + 2.5, hip], [cx + 5, y - .5], [cx - .5, y]]);
      // pieghe a ventaglio dalla cintura all'orlo
      L.on('cloth');
      L.line('', cx - 2.5, hip + 3, lerp(cx - 3, xl, .45), y - 2, SHADE); L.line('', cx - 3.5, hip + 5, lerp(cx - 4, xl, .45) - 1, y - 2, LIGHT);
      L.line('', cx - w + .5, hip + 2, lerp(cx - w, xl, .8), y - 3, SHADE); L.line('', cx - w - .5, hip + 4, lerp(cx - w, xl, .8) - 1, y - 3, LIGHT);
      L.line('', cx + 4.5, hip + 4, lerp(cx + 5, xr, .6), y - 2, SHADE); L.line('', cx + 3.5, hip + 6, lerp(cx + 5, xr, .6) - 1, y - 2, LIGHT);
      L.on(null);
      L.cap('trim', xl + 1, y - 1, cx - .5, y - .4, 1.4, MID); L.cap('trim', cx + 5.6, y - .4, xr - 1, y - 1, 1.4, MID);
    });

    // busto
    layer(L => {
      const body = plate ? 'armor' : bare ? 'skin' : 'cloth', my = sh + b.tor * .42;
      if (bony) { // gabbia toracica: sterno, costole, spina e bacino
        L.cap('skin', sx, sh, cx, hip, 2.6);
        for (let i = 0; i < 4; i++) L.cap('skin', sx - s + 2 + i * .7, sh + 1.5 + i * 2.6, sx + s - 2 - i * .7, sh + 1.5 + i * 2.6, 1.7);
        L.ell('skin', cx, hip, w + .5, 2.6);
        L.on('skin'); L.line('', sx, sh + 1, sx, sh + 9, LIGHT); L.px('', DEEP, [[cx - 2.5, hip], [cx + 2, hip]]);
        for (let y = sh + 11; y < hip - 2; y += 2) L.px('', SHADE, [[cx - 1, y], [cx, y]]);
        L.on(null);
        return;
      }
      L.poly(body, [[sx - s, sh + 1.4], [sx - s + 2, sh - 1], [sx + s - 2, sh - 1], [sx + s, sh + 1.4], [cx + w + .4, hip - 3], [cx + w, hip + 1.5], [cx - w, hip + 1.5], [cx - w - .4, hip - 3]]);
      if (bare && wolf) { // pettorina di pelo chiaro e ciuffi sui fianchi
        L.on('skin');
        L.poly('', [[sx - 4, sh - 1], [sx + 6, sh - 1], [sx + 5, my + 2], [sx + 3.4, my + 1], [cx + 3.4, hip - 5], [cx + 2, hip - 6.6], [cx + .6, hip - 4], [cx - 1, hip - 6.6], [cx - 2.4, hip - 5], [sx - 2.6, my + 1], [sx - 4, my + 2]], LIGHT);
        for (const [x, y] of [[sx - s + 2.6, my], [sx - s + 3.2, my + 4], [sx + s - 5, my + 1], [sx + s - 5.4, my + 5]]) L.px('', SHADE, [[x, y], [x + 1, y + 1], [x + 2, y]]); // ciuffi a V sui fianchi
        L.on(null);
      } else if (bare) { // pettorali, addominali
        const pw = Math.round(s * .8), py = Math.floor(my);
        L.on('skin');
        for (const k of [-1, 1]) { // pettorale: massa in luce, solco sotto
          L.poly('', [[sx + k, py - 2], [sx + k * pw, py - 2], [sx + k * pw, py], [sx + k, py]].map(q => [q[0] + .5, q[1]]), LIGHT);
          L.line('', sx + k + .5, py + .5, sx + k * (pw - 1) + .5, py + .5, SHADE); L.px('', SHADE, [[sx + k * pw + .5, py - .5]]);
        }
        L.line('', sx + .5, py - 2, cx + .5, hip - 4, SHADE); // sterno e linea alba
        for (let y = py + 2; y < hip - 4; y += 3) L.px('', LIGHT, [[cx - 2, y], [cx - 1, y], [cx + 2, y], [cx + 3, y]]); // addominali
        L.px('', DEEP, [[cx + .5, hip - 4]]);
        if (sp === 'orco') { L.line('', sx + s - 5.6, sh + 1.6, sx + s - 2.6, my + .6, DEEP); L.px('', LIGHT, [[sx + s - 5.6, sh + 2.6], [sx + s - 3.6, my + .6]]); } // cicatrice
        L.on(null);
      }
      if (plate) {
        L.poly('armor', [[sx - s + 2, sh], [sx + s - 2, sh], [sx + s - 2, my], [sx, my + 2.4], [sx - s + 2, my]]);
        L.cap('trim', sx - s + 2, my + .6, sx, my + 2.8, 1.3, MID); L.cap('trim', sx, my + 2.8, sx + s - 2, my + .6, 1.3, MID);
        L.on('armor');
        L.line('', sx - s + 3.4, sh + 2, sx - s + 3.4, my - 1.6, SHINE); L.line('', sx + .6, sh + 5, sx + .6, my + 1, SHADE); // riflesso e costola centrale
        for (let y = my + 4.6; y < hip - 3; y += 2.2) L.line('', cx - w + 1, y, cx + w - 1, y, SHADE); // lame del ventre
        L.on(null);
        L.ell('trim', sx + .5, sh + 3, 1.6, 1.6);
      }
      if (leather) {
        L.poly('armor', [[sx - s + 2.4, sh], [sx + s - 2.4, sh], [cx + w, hip - 3], [cx - w, hip - 3]]);
        L.on('armor'); for (let y = sh + 3; y < hip - 3.6; y += 2) L.px('', DEEP, [[lerp(sx + 1.6, cx + 1.6, (y - sh) / b.tor), y]]); L.on(null); // cucitura centrale
        L.cap('belt', sx - s + 2, sh + 1, cx + w - 1, hip - 4, 2); L.ell('trim', sx - 1, sh + 5, 1.2, 1.2);
        L.px('trim', LIGHT, [[sx - s + 3.4, sh + 1], [sx + s - 3.6, sh + 1]]); // borchie sulle spalle
      }
      if (tunic || robe) {
        L.poly('lining', [[sx - 2, sh - 1], [sx + 4, sh - 1], [sx + 1, sh + 5]]);
        L.on('cloth');
        if (robe) { L.line('', sx - s + 3, sh + 4, cx - w + 1.6, hip - 4, SHADE); L.line('', sx + s - 3.4, sh + 4, cx + w - 1.6, hip - 4, SHADE); }
        else { // lacci dello scollo e pieghe che scendono alla cintura
          L.line('', sx - s + 3.4, sh + 5, cx - w + 2.4, hip - 3.6, SHADE); L.line('', sx + s - 3.6, sh + 6, cx + w - 2, hip - 3.6, SHADE);
          L.px('', LIGHT, [[sx - s + 4.4, sh + 4], [sx - s + 4.4, sh + 5]]);
          L.px('', DEEP, [[sx + 1, sh + 6], [sx + 1, sh + 8]]);
        }
        L.on(null);
        if (robe) L.cap('trim', sx + 1, sh + 5, cx + .8, hip - 3, 1.2, MID);
      }
      if (coat) { // panciotto, risvolto e bottoni
        L.poly('lining', [[sx - 1, sh - 1], [sx + 5, sh - 1], [cx + 4, hip - 2.6], [cx + .6, hip - 2.6]]); L.on('cloth'); L.line('', sx - 2, sh, cx - .6, hip - 3, DEEP); L.on(null);
        for (let y = sh + 4; y < hip - 3; y += 3) L.px('trim', LIGHT, [[sx - 3, y]]);
      }
      if (gi) { // petto scoperto e bavero incrociato
        L.poly('skin', [[sx - 2.4, sh - 1], [sx + 4.4, sh - 1], [sx + 1, sh + 6.4]], MID); L.cap('lining', sx + 4.4, sh - .6, cx - 2, hip - 4, 1.6, LIGHT); L.cap('lining', sx - 2.6, sh - .6, sx + .8, sh + 5.4, 1.4, MID);
      }
      if (tabard) { // sopravveste con croce
        L.poly('cloth', [[sx - s + 3, sh], [sx + s - 3, sh], [cx + w - .4, hip - 2], [cx - w + .4, hip - 2]]);
        L.cap('lining', sx + .5, sh + 2.6, sx + .5, sh + 9, 1.4, MID); L.cap('lining', sx - 2, sh + 4.6, sx + 3, sh + 4.6, 1.4, MID);
      }
    });
    if (!robe) layer(L => { // falde
      const y = hip;
      if (coat) { // falde lunghe, aperte davanti
        L.poly('cloth', [[cx - w - .6, y], [cx - .6, y], [cx - 2.4, y + 7.6], [cx - w - 4 - sway * .4, y + 8.6]]); L.poly('cloth', [[cx + 2.4, y], [cx + w + .6, y], [cx + w + 3, y + 7], [cx + 4, y + 7.6]]);
      } else if (plate) {
        L.poly('armor', [[cx - w - 1, y], [cx - .5, y], [cx - 1.5, y + 5], [cx - w - 1.6, y + 4]]); L.poly('armor', [[cx + 1, y], [cx + w + 1, y], [cx + w + 1.6, y + 4], [cx + 2, y + 5]]);
        L.on('armor'); L.line('', cx - w - 1, y + 2.6, cx - 2, y + 2.6, SHADE); L.line('', cx + 2, y + 2.6, cx + w + 1, y + 2.6, SHADE); L.on(null);
        L.poly('cloth', [[cx - 1.4, y], [cx + 1.8, y], [cx + 1.8, y + 6], [cx - 1.4, y + 6]]);
      } else if (leather) { // gonnellino a strisce di cuoio sopra la stoffa
        L.poly('cloth', [[cx - w - .6, y], [cx + w + .6, y], [cx + w + 1.6, y + 4.6], [cx - w - 1.6, y + 4.6]]);
        for (let i = -1; i <= 1; i++) { const x = cx + .2 + i * (w * .72); L.poly('armor', [[x - 1.5, y], [x + 1.5, y], [x + 1.7, y + 3.2], [x, y + 4.4], [x - 1.7, y + 3.2]]); }
      } else if (!bare) { // tunica: orlo e spacco
        L.poly('cloth', [[cx - w - .6, y], [cx + w + .6, y], [cx + w + 1.6, y + 4.6], [cx - w - 1.6, y + 4.6]]);
        L.cap('lining', cx - w - 1.2, y + 4.2, cx + w + 1.2, y + 4.2, 1, MID);
        L.on('cloth'); L.line('', cx + 1, y + 1.2, cx + 1.6, y + 3.4, SHADE); L.line('', cx - 3, y + 1.2, cx - 3.6, y + 3.4, SHADE); L.on(null);
      } else if (!skel) { L.poly('cloth', [[cx - 2.6, y], [cx + 3, y], [cx + 3, y + 6], [cx - 1.6, y + 7]]); L.on('cloth'); L.line('', cx + 1.4, y + 1.4, cx + 1.4, y + 4.6, SHADE); L.on(null); }
      else L.poly('cloth', [[cx - w, y], [cx + w, y], [cx + 3, y + 6], [cx, y + 3], [cx - 3, y + 7]]);
    }, true, true);
    // cintura con fibbia; chi non porta piastre ha una borsa, chi porta la veste una fiala
    layer(L => {
      L.poly('belt', [[cx - w - .8, hip - 2.4], [cx + w + .8, hip - 2.4], [cx + w + .8, hip + .8], [cx - w - .8, hip + .8]]);
      L.ell('trim', cx + .6, hip - .8, 1.9, 1.7); L.px('', DEEP, [[cx + .6, hip - .8]]);
    }, false);
    if (robe) layer(L => { L.cap('belt', cx - 1.6, hip + 1, cx - 2.4, hip + 5.4, 1.6); L.px('trim', LIGHT, [[cx - 2.6, hip + 6]]); L.ell('magic', cx - w + .6, hip + 2.6, 1.6, 1.9); L.px('bone', MID, [[cx - w + .1, hip + .4]]); L.px('', SHINE, [[cx - w - .4, hip + 1.6]]); }, true, true);
    else if (!plate && !bony) layer(L => { const x = cx + w - 1.6; L.poly('belt', [[x - 1.8, hip + .4], [x + 2, hip + .4], [x + 2.4, hip + 4.2], [x - 2, hip + 4.2]]); L.on('belt'); L.line('', x - 1.6, hip + 1.6, x + 2, hip + 1.6, SHADE); L.on(null); L.px('trim', LIGHT, [[x + .2, hip + 2.4]]); }, true, true);
    if (h.cloak !== 'nessuno' || h.head === 'cappuccio') layer(L => { // bavero del mantello o mantellina del cappuccio
      L.poly('cloak', [[sx - s, sh + 1], [sx - 4, sh - 2.4], [sx + 5, sh - 2.4], [sx + s, sh + 1], [sx + s - 2, sh + 3], [sx + 1, sh + 1.6], [sx - s + 2, sh + 3]]);
      if (h.cloak !== 'nessuno') L.ell('trim', sx + 1, sh + 1.4, 1.5, 1.5);
    }, true, true);

    const pauldron = (x, side) => {
      if (h.shoulders === 'nessuno') return;
      if (h.shoulders === 'pelliccia') { layer(L => { const r = b.lw * .6 + 2.4; L.ell('bone', x, sh + 1.6, r, r * .8); for (const k of [-3, -1, 1, 3]) L.poly('bone', [[x + k - 1.4, sh + 3], [x + k + 1.4, sh + 3], [x + k, sh + 6.4]]); L.on('bone'); L.px('', SHADE, [[x - 2, sh + 1], [x + 1, sh + 2], [x, sh], [x - 1, sh + 3], [x + 2, sh]]); L.on(null); }, true, true); return; }
      layer(L => {
        if (h.shoulders === 'a punte') { L.poly('bone', [[x - 2.4, sh - .5], [x + side * 4.6, sh - 7.5], [x + 2.4, sh - .5]]); L.poly('bone', [[x + side * 2, sh - 1.6], [x + side * 8, sh - 2.6], [x + side * 3, sh + 2]]); }
        const px = b.lw * .6 + 2, py = b.lw * .4 + 1.9;
        L.ell('armor', x, sh + 1.8, px, py); L.ell('trim', x, sh + 1.8, px, py, MID, (X, Y) => Y > sh + 1.8 + b.lw * .4);
        L.on('armor'); L.px('', GLINT, [[x - 2, sh], [x - 1, sh], [x - 2, sh + 1], [x - 3, sh + 1], [x - 1, sh - 1], [x, sh - 1]]); L.px('', DEEP, [[x + 1, sh + 2]]); L.on(null); // riflesso e rivetto
      }, true, true);
    };
    if (!offFront) pauldron(sx + s - .4, 1);

    // ---------- testa ----------
    const testa = () => layer(L => {
      const e1 = Math.floor(hx + .2), e2 = e1 + 4, er = Math.floor(hy - .2); // colonne degli occhi e riga alta
      const eyes = (wide) => { // pupilla a destra: guarda avanti
        for (const e of [e1, e2]) {
          if (P.blink) { L.px('outline', MID, [[e - 1, er + 1], [e, er + 1]]); continue; }
          if (wide) { L.px('eyes', LIGHT, [[e - 1, er], [e, er], [e - 1, er + 1]]); L.px('outline', MID, [[e, er + 1]]); }
          else { L.px('eyes', LIGHT, [[e, er]]); L.px('eyes', MID, [[e, er + 1]]); L.px('', SHINE, [[e - 1, er], [e - 1, er + 1]]); }
        }
      };
      if (wolf) {
        L.poly('skin', [[hx - 5, hy - 3], [hx - 5.6, hy - 11], [hx - .6, hy - 5]]); L.poly('skin', [[hx, hy - 4], [hx + 2.6, hy - 11], [hx + 5, hy - 3]]);
        L.poly('skin', [[hx - rx + 2, hy + 1], [hx - rx - 3, hy + 3.4], [hx - rx + 1, hy + 4], [hx - rx - 1.4, hy + 7], [hx - 2, hy + 5.4]]); // ciuffi della guancia
        L.ell('skin', hx, hy, rx, ry); L.poly('skin', [[hx + 1, hy - .6], [hx + 10, hy + 1.2], [hx + 9.6, hy + 4], [hx + 2, hy + 5.6]]);
        L.on('skin');
        L.px('', DEEP, [[hx - 4, hy - 6], [hx - 4, hy - 7], [hx - 4.4, hy - 8], [hx + 2.6, hy - 6], [hx + 2.6, hy - 7], [hx + 2.6, hy - 8]]); // interno delle orecchie
        L.poly('', [[hx + 2, hy + 3.4], [hx + 9.6, hy + 2.6], [hx + 9.6, hy + 4], [hx + 2, hy + 5.6]], LIGHT); // pelo chiaro sotto il muso
        L.line('', hx - 4, hy + 1, hx - 5, hy + 3, SHADE);
        L.on(null);
        L.px('outline', MID, [[hx + 9, hy + 1], [hx + 8, hy + 1], [hx + 9, hy + 2], [hx + 4, hy + 4], [hx + 5, hy + 4], [hx + 6, hy + 4], [hx + 7, hy + 4], [hx + 8, hy + 3.9]]); L.px('bone', LIGHT, [[hx + 5, hy + 5], [hx + 7, hy + 5]]);
        L.px('outline', MID, [[hx - .4, hy - 3], [hx + .6, hy - 2.4], [hx + 3, hy - 3]]);
        if (P.blink) L.px('outline', MID, [[hx + 1, hy - 1], [hx + 2, hy - 1]]); else { L.px('eyes', LIGHT, [[hx + 1, hy - 2], [hx + 1, hy - 1]]); L.px('eyes', MID, [[hx + 2, hy - 1]]); }
      } else if (drago) {
        if (!covered) L.poly('skin', [[hx - rx + 2, hy - 1], [hx - rx - 4, hy + .4], [hx - rx + 1, hy + 2.4], [hx - rx - 3, hy + 6], [hx - 2, hy + 5.4]]); // cresta della guancia
        L.ell('skin', hx, hy, rx, ry); L.poly('skin', [[hx, hy - 2.4], [hx + 9.4, hy - .4], [hx + 10.6, hy + 2], [hx + 9.6, hy + 5], [hx + 1, hy + 6]]);
        L.on('skin'); L.poly('', [[hx + 1, hy + 4], [hx + 9.6, hy + 3.6], [hx + 9, hy + 5.4], [hx + 1, hy + 6]], LIGHT); L.px('', SHADE, [[hx - 3, hy], [hx - 1, hy + 2], [hx - 4, hy + 2], [hx - 2, hy - 3], [hx + 5, hy + .4], [hx + 7, hy + .6]]); L.on(null); // mascella chiara e squame
        L.px('outline', MID, [[hx + 9, hy + .6], [hx + 4, hy + 3], [hx + 5, hy + 3], [hx + 6, hy + 3], [hx + 7, hy + 3], [hx + 8, hy + 3], [hx + 9, hy + 3], [hx, hy - 3], [hx + 1, hy - 2.6], [hx + 2, hy - 2.6], [hx + 3, hy - 2]]); L.px('bone', LIGHT, [[hx + 6, hy + 4], [hx + 8, hy + 4]]);
        if (P.blink) L.px('outline', MID, [[hx + 1, hy - 1], [hx + 2, hy - 1]]); else { L.px('eyes', LIGHT, [[hx + 1, hy - 1], [hx + 2, hy - 1]]); L.px('outline', MID, [[hx + 2, hy]]); }
      } else if (skel) {
        L.ell('skin', hx, hy - .6, rx, ry - .4); L.poly('skin', [[hx - 2.5, hy + 3], [hx + 5, hy + 3], [hx + 4.4, hy + 7.4], [hx - 1.6, hy + 7.4]]);
        L.on('skin'); L.px('', SHADE, [[hx - 3, hy + 3], [hx - 2, hy + 4], [hx - 3, hy + 2]]); L.line('', hx - 3, hy - 6, hx - 2, hy - 4, DEEP); L.px('', DEEP, [[hx - 1, hy - 4.4]]); L.on(null); // zigomo incavato e crepa
        L.ell('outline', hx - .4, hy + .6, 1.9, 1.9, MID); L.ell('outline', hx + 4.3, hy + .6, 1.7, 1.9, MID);
        L.px('outline', MID, [[hx + 2, hy + 3], [hx + 2, hy + 2.4], [hx - 1, hy + 5.4], [hx + 1, hy + 5.4], [hx + 3, hy + 5.4], [hx - 1, hy + 6.4], [hx + 1, hy + 6.4], [hx + 3, hy + 6.4]]);
        if (!P.blink) L.px('eyes', SHINE, [[hx - .4, hy + .6], [hx + 4.3, hy + .6]]);
      } else {
        L.ell('skin', hx, hy, rx, ry);
        if (sp === 'orco' || sp === 'demone') {
          L.poly('skin', [[hx - 3, hy + 1], [hx + 7.6, hy + 1.6], [hx + 6.6, hy + 7], [hx - 1, hy + 7]]);
          L.poly('skin', [[hx - rx + 1.6, hy - 2], [hx - rx - 2.4, hy - 3.4], [hx - rx + 1, hy + 2]]); // orecchio
          L.on('skin'); L.line('', e1 - 1, er - 1, e2 + 1, er - 1, SHADE); L.on(null); // arcata pesante
          L.px('outline', MID, [[e1 - 1, er], [e1, er], [e1 + 1, er], [e2 - 1, er], [e2, er], [e2 + 1, er]]);
          if (!P.blink) L.px('eyes', SHINE, [[e1, er + 1], [e2, er + 1]]);
          L.px('', DEEP, [[e1 + 2, er + 3], [e1 + 3, er + 3]]); // narici
          L.px('outline', MID, [[e1, er + 5], [e1 + 1, er + 5], [e1 + 2, er + 5], [e1 + 3, er + 5], [e1 + 4, er + 5]]);
          L.px('bone', LIGHT, [[e1, er + 4], [e1, er + 3], [e1 + 5, er + 4], [e1 + 5, er + 3]]); // zanne
          L.px('', SHADE, [[e1 + 1, er + 7], [e1 + 2, er + 7], [e1 + 3, er + 7]]);
        } else if (sp === 'goblin') {
          L.poly('skin', [[hx - 4, hy - 2], [hx - 14, hy - 4], [hx - 5, hy + 4]]); L.poly('skin', [[hx + 5, hy - 2], [hx + 13, hy - 5], [hx + 6, hy + 3]]);
          L.on('skin'); L.line('', hx - 6, hy - 1, hx - 11, hy - 2.6, DEEP); L.line('', hx - 6, hy, hx - 9, hy - .6, SHADE); L.line('', hx + 7, hy - 1.4, hx + 10, hy - 3, DEEP); L.on(null); // padiglioni
          L.poly('skin', [[hx + 1.4, hy], [hx + 7.4, hy + 3], [hx + 2, hy + 3.4]]);
          eyes(true);
          L.px('outline', MID, [[e1 - 2, er - 2], [e1 - 1, er - 1], [e1, er - 1], [e2 - 1, er - 1], [e2, er - 1], [e2 + 1, er - 2]]);
          L.px('outline', MID, [[e1, er + 5], [e1 + 1, er + 5], [e1 + 2, er + 5], [e1 + 3, er + 4]]); L.px('bone', LIGHT, [[e1, er + 4], [e1 + 2, er + 4]]); // ghigno
        } else {
          const dwarf = sp === 'nano', elf = sp === 'elfo', gnome = sp === 'gnomo', mid = gnome || ['mezzelfo', 'mezzorco', 'tiefling'].includes(sp);
          if (mid && !covered) { L.poly('skin', [[hx - 3, hy - 1], [hx - 9.4, hy - 3.6], [hx - 5, hy + 3]]); L.on('skin'); L.line('', hx - 5, hy, hx - 7, hy - 2, SHADE); L.on(null); } // orecchie medie
          if (elf && !covered) { L.poly('skin', [[hx - 3, hy - 1], [hx - 11, hy - 5], [hx - 5, hy + 3]]); L.on('skin'); L.line('', hx - 5, hy, hx - 9, hy - 3, SHADE); L.on(null); }
          if (!elf && !mid) { L.ell('skin', hx - rx + 1.8, hy + 1, 1.4, 1.8, SHADE); L.px('', DEEP, [[hx - rx + 2, hy + 1]]); } // orecchio
          eyes(false);
          if (dwarf) { L.px('hair', SHADE, [[e1 - 1, er - 2], [e1, er - 2], [e1 + 1, er - 2], [e2 - 1, er - 2], [e2, er - 2], [e2 + 1, er - 2]]); L.px('outline', MID, [[e1 - 1, er - 1], [e1, er - 1], [e2, er - 1], [e2 + 1, er - 1]]); } // sopracciglia folte
          else if (elf) L.px('outline', MID, [[e1 - 1, er - 2], [e1, er - 2], [e2, er - 2], [e2 + 1, er - 3]]);
          else L.px('outline', MID, [[e1 - 1, er - 2], [e1, er - 2], [e2, er - 2], [e2 + 1, er - 2]]);
          if (dwarf || gnome) L.ell('skin', e1 + 2.5 + (gnome ? .5 : 0), er + 3, gnome ? 2.1 : 1.6, 1.6); // nasone
          else { L.px('', LIGHT, [[e1 + 2, er + 2]]); L.px('', SHADE, [[e1 + 2, er + 3]]); }
          L.px('outline', MID, [[e1 + 1, er + 5 - (dwarf ? 0 : 1)], [e1 + 2, er + 5 - (dwarf ? 0 : 1)]]); L.px('', SHADE, [[e1 + 3, er + 5 - (dwarf ? 0 : 1)]]);
        }
      }
      if (sp === 'mezzorco') L.px('bone', LIGHT, [[Math.floor(hx + .2), Math.floor(hy - .2) + 3], [Math.floor(hx + .2) + 4, Math.floor(hy - .2) + 3]]); // zanne piccole
      if (P.bocca && !wolf && !drago && !skel) { const by = er + (sp === 'orco' || sp === 'demone' ? 5 : 4); L.px('outline', MID, [[e1 + 1, by], [e1 + 2, by], [e1 + 1, by + 1], [e1 + 2, by + 1]]); } // bocca aperta: gesti
      // barba
      const velo = { fazzoletto: 'trim', 'maschera di ferro': 'armor', becco: 'belt' }[h.beard];
      if (velo && h.head !== 'elmo chiuso') { // maschere: coprono dal naso in giù, il becco sporge
        L.poly(velo, [[hx - rx + 1, hy + 1.4], [hx + 1, hy + 2], [hx + rx + .4, hy + 1.6], [hx + rx - .6, hy + 6], [hx + 2, hy + 8], [hx - rx + 2, hy + 6]]);
        L.on(velo); if (velo === 'armor') { L.px('', DEEP, [[hx + 2, hy + 4], [hx + 4, hy + 4], [hx + 2, hy + 5], [hx + 4, hy + 5]]); } else L.line('', hx - 3, hy + 4, hx + 3, hy + 5, SHADE); L.on(null);
        if (h.beard === 'becco') { L.poly('belt', [[hx + 1, hy + .6], [hx + rx, hy + 1], [hx + rx + 9, hy + 7.4], [hx + rx + 7.6, hy + 9], [hx + 2, hy + 6]]); L.on('belt'); L.line('', hx + 3, hy + 2, hx + rx + 7, hy + 6.6, LIGHT); L.line('', hx + 2, hy + 5, hx + rx + 5, hy + 7.4, SHADE); L.on(null); }
      }
      if (h.beard !== 'nessuna' && !velo && !wolf && !drago && h.head !== 'elmo chiuso') {
        const d = h.beard === 'lunga' ? 12 : 4;
        L.poly('hair', [[hx - rx + 1, hy + 1], [hx - 1, hy + 3], [hx + 5.6, hy + 3], [hx + rx, hy + 1], [hx + rx - 1, hy + 5], [hx + 4, hy + 4 + d * .7], [hx + 1.4, hy + 4 + d], [hx - 2, hy + 4 + d * .7], [hx - rx + 1, hy + 5]]);
        L.px('outline', MID, [[hx + 1, hy + 5], [hx + 2, hy + 5], [hx + 3, hy + 5]]);
        L.on('hair'); L.line('', hx - 2, hy + 5, hx - 1, hy + 4 + d * .6, SHADE); L.line('', hx + 4, hy + 6, hx + 3, hy + 4 + d * .6, SHADE); L.on(null); // ciocche
        if (d > 5) { L.on('hair'); L.line('', hx + 1, hy + 7, hx + 1, hy + 10, SHADE); L.on(null); L.ell('trim', hx + 1.4, hy + 11.4, 1.5, 1.3); }
      }
      // capelli davanti
      if (h.hair !== 'nessuno' && !covered) {
        if (h.hair === 'cresta') {
          L.poly('hair', [[hx - rx, hy + 3], [hx - rx - 3, hy - 3], [hx - rx, hy - 8], [hx - 1, hy - 12], [hx + 4, hy - 10], [hx + 4, hy - 4], [hx, hy - 5], [hx - 3.6, hy - 2]]);
          L.on('hair'); L.line('', hx - 4, hy - 4, hx - rx - 1, hy - 7, SHADE); L.line('', hx - 1, hy - 6, hx - 3, hy - 10, SHADE); L.line('', hx + 2, hy - 6, hx + 1, hy - 10, SHADE); L.on(null);
        } else {
          L.poly('hair', [[hx - rx - .8, hy + 1], [hx - rx - .4, hy - 4], [hx - 3, hy - ry - 1.6], [hx + 3, hy - ry - 1.6], [hx + rx, hy - 4], [hx + rx + .2, hy - 1], [hx + 4.6, hy - 3.4], [hx + 1.4, hy - 2], [hx - 1.6, hy - 3.6], [hx - 3, hy - .6], [hx - 3.4, hy + 2.6], [hx - rx, hy + 4]]);
          if (h.hair === 'corti') L.poly('hair', [[hx - 5, hy - 6], [hx - 4, hy - 9.6], [hx - 1, hy - 7.6], [hx + 1, hy - 10], [hx + 4, hy - 6]]);
          L.on('hair'); // riflesso sulla calotta e ciocche della frangia
          L.line('', hx - 3, hy - ry + 1, hx + 2, hy - ry + 1, SHINE);
          L.line('', hx - rx + 1, hy - 3, hx - rx + 1, hy + 2, SHADE); L.line('', hx + 3, hy - 5, hx + 4.6, hy - 3.6, SHADE); L.px('', SHADE, [[hx - 1, hy - 5], [hx - 1.6, hy - 4]]);
          L.on(null);
        }
      }
      // copricapo
      const y = hy;
      const cornaLibere = (sp === 'tiefling' || sp === 'demone' || drago) && ['niente', 'fascia', 'corona', 'corna di cervo'].includes(h.head);
      if (cornaLibere) {
        L.poly('bone', [[hx - 1.6, y - 5], [hx - 5, y - 10], [hx - 11, y - 10.6], [hx - 8, y - 7], [hx - 5.4, y - 3]]);
        if (drago) L.poly('bone', [[hx - 4, y - 2.6], [hx - 11.6, y - 5], [hx - 5.6, y + .6]]);
        else L.poly('bone', [[hx + 1.6, y - 5.4], [hx + 3, y - 10], [hx + 7.4, y - 12.4], [hx + 6.2, y - 8], [hx + 5, y - 4.6]]);
        L.on('bone'); L.line('', hx - 6, y - 9, hx - 6, y - 6, SHADE); L.on(null);
      }
      if (h.head === 'fascia' && SAGA) { L.cap('lining', hx - rx + 1, y - 2, hx - rx - 5 - sway * .6, y + 4, 2); L.poly('lining', [[hx - rx, y - 4.6], [hx + rx, y - 4.6], [hx + rx + .4, y - 2.4], [hx - rx - .4, y - 2.4]]); }
      if (h.head === 'corna di cervo') {
        for (const k of [-1, 1]) { const q = hx + (k < 0 ? -3 : 3.4); L.cap('bone', q, y - 5, q + k * 3.4, y - 11, 2); L.cap('bone', q + k * 3.4, y - 11, q + k * 2, y - 16, 1.6); L.cap('bone', q + k * 2.6, y - 9, q + k * 7.4, y - 13, 1.6); }
        L.poly('belt', [[hx - rx, y - 5.4], [hx + rx - .4, y - 5.4], [hx + rx, y - 3.4], [hx - rx, y - 3.4]]);
      }
      if (h.head === 'cappello piumato') {
        L.cap('bone', hx - 3, y - 7, hx - 11 - sway * .4, y - 13, 3); L.on('bone'); L.line('', hx - 4, y - 8, hx - 11 - sway * .4, y - 13, SHADE); L.on(null);
        L.poly('cloth', [[hx - rx, y - 3], [hx - rx + 1, y - 9], [hx + 1, y - 10.4], [hx + rx - 1, y - 8.4], [hx + rx, y - 3]]); L.poly('trim', [[hx - rx, y - 5.6], [hx + rx - .4, y - 5.6], [hx + rx, y - 3.6], [hx - rx, y - 3.6]]);
        L.ell('cloth', hx + .8, y - 3, rx + 5, 1.8);
      }
      if (h.head === 'corona') {
        L.poly('trim', [[hx - rx, y - 3], [hx - rx - .6, y - 9], [hx - 3.4, y - 6.4], [hx - .4, y - 11], [hx + 2.6, y - 6.4], [hx + rx + .4, y - 9], [hx + rx, y - 3]]);
        L.on('trim'); L.line('', hx - rx + 1, y - 3.6, hx + rx - 1, y - 3.6, SHADE); L.on(null);
        L.ell('magic', hx + .4, y - 5.6, 1.3, 1.3, LIGHT); L.px('magic', MID, [[hx - 4.6, y - 5.6], [hx + 4.6, y - 5.6]]);
      }
      if (h.head === 'cappello a punta') {
        L.poly('cloth', [[hx - rx, y - 3], [hx - 4, y - 10], [hx - 7 - sway * .4, y - 16], [hx, y - 13.4], [hx + rx, y - 3]]);
        L.on('cloth'); L.line('', hx - 3.6, y - 10.4, hx + 1, y - 9, SHADE); L.line('', hx - 1, y - 7.4, hx + 3.4, y - 7.4, SHADE); L.on(null); // pieghe del cono
        L.poly('trim', [[hx - rx, y - 5.6], [hx + rx - .6, y - 5.6], [hx + rx, y - 3], [hx - rx, y - 3]]);
        L.ell('cloth', hx + .4, y - 2.8, rx + 5, 1.9);
        L.px('magic', LIGHT, [[hx + 1, y - 5.4], [hx + 2, y - 5.4], [hx + 1, y - 4.4], [hx + 2, y - 4.4]]); // fibbia
      }
      if (h.head === 'cappello a tesa' || h.head === 'cilindro') { // del colore della fodera, con il nastro delle finiture
        const alto = h.head === 'cilindro' ? 14 : 9.4;
        L.poly('lining', [[hx - rx + .8, y - 3], [hx - rx + (alto > 12 ? .2 : 1.6), y - alto], [hx + rx - (alto > 12 ? 1 : 2.4), y - alto - .4], [hx + rx - .6, y - 3]]);
        L.on('lining'); L.line('', hx - rx + 2, y - alto + 1, hx - rx + 2, y - 6, LIGHT); L.on(null);
        L.poly('trim', [[hx - rx + .8, y - 5.8], [hx + rx - .8, y - 5.8], [hx + rx - .4, y - 3], [hx - rx + .4, y - 3]]);
        L.ell('lining', hx + .6, y - 2.8, rx + (alto > 12 ? 3.4 : 5.6), 1.7);
      }
      if (h.head === 'elmo aperto' && !SAGA) {
        L.ell('armor', hx, y - 1, rx + 1.1, ry + 1.5, undefined, (X, Y) => Y < y - 1.6); L.poly('armor', [[hx - rx - 1, y - 3], [hx - 1.6, y - 3], [hx - 2.4, y + 4.4], [hx - rx, y + 4]]);
        L.poly('trim', [[hx - rx - 1, y - 3.4], [hx + rx + 1, y - 3.4], [hx + rx + 1, y - 1.8], [hx - rx - 1, y - 1.8]]);
        L.on('armor'); L.px('', SHINE, [[hx - 3, y - 6], [hx - 2, y - 7], [hx - 3, y - 7]]); L.line('', hx - 3, y - 1, hx - 3.4, y + 3, SHADE); L.on(null);
      }
      if (h.head === 'berretto') { L.poly('lining', [[hx - rx - 3, y - 2.6], [hx - rx - 3.4, y - 6.4], [hx - 3, y - 9.4], [hx + 4, y - 8.6], [hx + rx + 1, y - 3.4]]); L.poly('trim', [[hx - rx, y - 4.4], [hx + rx + .6, y - 4.4], [hx + rx + .4, y - 2.6], [hx - rx, y - 2.6]]); }
      if (h.head === 'fascia' && !SAGA) { L.poly('trim', [[hx - rx - .8, y - 4.6], [hx + rx + .2, y - 4.6], [hx + rx + .2, y - 2.4], [hx - rx - .8, y - 2.4]]); L.poly('trim', [[hx - rx, y - 4], [hx - rx - 5 - sway, y - 1], [hx - rx - 4 - sway, y + 2], [hx - rx, y - 2]]); }
      if (h.head === 'elmo cornuto' || (h.head === 'elmo aperto' && SAGA)) {
        if (h.head === 'elmo cornuto') { L.poly('bone', [[hx - rx + 1, y - 2], [hx - rx - 5, y - 5], [hx - rx - 5, y - 11], [hx - rx - 2, y - 7], [hx - rx + 2, y - 6]]); L.poly('bone', [[hx + rx - 1, y - 2], [hx + rx + 5, y - 5], [hx + rx + 5, y - 11], [hx + rx + 2, y - 7], [hx + rx - 2, y - 6]]); }
        L.on('bone'); L.line('', hx - rx - 4, y - 8, hx - rx - 3, y - 8, SHADE); L.line('', hx - rx - 3, y - 5, hx - rx - 1, y - 6, SHADE); L.line('', hx + rx + 3, y - 8, hx + rx + 4, y - 8, SHADE); L.line('', hx + rx + 1, y - 6, hx + rx + 3, y - 5, SHADE); L.on(null); // anelli delle corna
        L.ell('armor', hx, y - 1, rx + 1.2, ry + 1.6, undefined, (X, Y) => Y < y - 1); L.poly('trim', [[hx - rx - 1, y - 3], [hx + rx + 1, y - 3], [hx + rx + 1, y - 1], [hx - rx - 1, y - 1]]);
        L.on('armor'); L.px('', SHINE, [[hx - 3, y - 6], [hx - 2, y - 7], [hx - 3, y - 7]]); L.on('trim'); for (let x = hx - rx + 1; x < hx + rx; x += 3) L.px('', DEEP, [[x, y - 2]]); L.on(null); // riflesso e rivetti
        if (!wolf) L.cap('trim', hx + 2.4, y - 1, hx + 2.4, y + 1.6, 1.2, MID);
      }
      if (h.head === 'elmo chiuso') {
        if (wolf || drago) L.poly('armor', [[hx + 1, y - 1.6], [hx + 10.8, y - 1], [hx + 11.6, y + 5], [hx + 2, y + 7.4]]);
        L.ell('armor', hx, y - .4, rx + 1.2, ry + 1.4); L.poly('armor', [[hx - rx, y], [hx + rx + 1, y], [hx + rx - .4, y + 7], [hx + 2, y + 8.4], [hx - rx + 1, y + 7]]);
        L.on('armor'); L.px('', SHINE, [[hx - 4, y - 5], [hx - 3, y - 6], [hx - 4, y - 4]]); L.line('', hx - rx + 1, y + 2, hx - 3, y + 6, SHADE); L.on(null); // riflesso e guanciale
        L.poly('outline', [[hx - 3, y - 1], [hx + rx + 1, y - 1], [hx + rx + 1, y + 1.4], [hx - 3, y + 1.4]], MID);
        L.cap('trim', hx + 2.4, y - 8, hx + 2.4, y + 6, 1.3, MID); if (!P.blink) L.px('eyes', SHINE, [[e1, y], [e2 + 1, y]]);
        L.px('', DEEP, [[hx + 4, y + 4], [hx + 6, y + 4], [hx + 4, y + 6], [hx, y + 4], [hx, y + 6]]); // fori di respiro
        L.poly('cloak', [[hx + 2, y - 7], [hx, y - 13], [hx - 7 - sway, y - 11], [hx - 10 - sway, y - 4], [hx - 5, y - 6]]);
        L.on('cloak'); L.line('', hx - 1, y - 11, hx - 6 - sway, y - 6, SHADE); L.on(null); // pennacchio
      }
      if (h.head === 'cappuccio') {
        const face = L.p.slice(), fl = L.l.slice(), snout = wolf || drago || sp === 'goblin';
        L.poly('cloak', [[hx - rx - 4, y - 5], [hx - 4, y - ry - 4], [hx + 3, y - ry - 3], [hx + rx + 1.4, y - 3], [hx + rx + 1, y + 5], [hx + 4, y + 8], [hx - rx, y + 8], [hx - rx - 2, y + 2]]);
        L.on('cloak'); L.line('', hx - rx - 2, y - 4, hx - rx, y + 5, SHADE); L.line('', hx - rx - 3, y - 4, hx - rx - 1, y + 4, LIGHT); L.line('', hx - 3, y - ry - 2, hx - rx, y - 5, SHADE); L.on(null); // pieghe sulla nuca
        // apertura: dentro il volto in ombra, attorno l'orlo con la fodera
        const M = (X, Y) => ((X - hx - 2) / 4.9) ** 2 + ((Y - y - 1) / 5.4) ** 2;
        for (let Y = Math.max(0, Math.floor(y - ry - 6)); Y < Math.min(H, y + 10); Y++) for (let X = 0; X < W; X++) {
          const i = Y * W + X, m = M(X + .5, Y + .5);
          if (m <= 1) {
            if (face[i] && Y >= y - 2.6) { L.p[i] = face[i]; L.l[i] = Y < y - .6 && fl[i] > SHADE ? fl[i] - 1 : fl[i]; } else L.p[i] = PART.outline;
          } else if (snout && face[i] && (X > hx + 5 || X < hx - rx - 2)) { L.p[i] = face[i]; L.l[i] = fl[i]; }
          else if (m <= 1.55 && L.p[i] === PART.cloak) { L.p[i] = PART.lining; L.l[i] = X + Y < hx + y + 2 ? LIGHT : MID; }
        }
      }
    }, true, true);
    const nx = sx - s + 1 + tw, primaTesta = !V && ((tw > 1 && WX > nx) || !!P.bow || (long && WY < sh + 4 && ang < -20));

    if (V) testa(); const poi = !V && !primaTesta;
    // braccio con oggetto secondario
    if (offFront) {
      const shield = h.offhand.startsWith('scudo');
      layer(L => arm(L, sx + s - 1, sh + 2.6, OX, OY, bow && P.bow ? 1 : -1), true, true); pauldron(sx + s - .4, 1);
      if (poi) testa();
      if (!(bow && P.bow)) {
        layer(L => drawOff(L, h.offhand, OX + (shield ? 1 : .6), OY + (shield ? 1 : 0), anim === 'idle' || anim === 'walk' ? f : 0), true, true);
        if (!shield) layer(L => L.ell(hand, OX, OY + 1, 2.2, 2), false);
      }
    }
    else if (poi) testa();
    // arma: se esce dal fotogramma (contorno marcato compreso) si sposta la mano quanto basta
    if (has && (V || !P.rot)) {
      const L = SCRATCH, casting = P.fx === 2; if (ang > 45 && !V) for (; ang > 48; ang -= 3) { L.reset(); drawWeapon(L, h.weapon, WX, WY, ang, P); if (L.by1 <= GROUND - 1) break; }
      const a = ang * Math.PI / 180;
      for (let pass = 0; pass < 2; pass++) {
        L.reset(); drawWeapon(L, h.weapon, WX, WY, ang, P);
        let x0 = L.bx0, x1 = L.bx1, y0 = L.by0;
        if (casting) { const r = P.fxr + 4.5, x = WX + Math.sin(a) * 19.6, y = WY - Math.cos(a) * 19.6; x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); }
        const dx = Math.max(0, 2 - x0) - Math.max(0, x1 - (W - 2)), dy = Math.max(0, 2 - y0);
        if (!dx && !dy) break;
        WX += Math.ceil(Math.abs(dx)) * Math.sign(dx); WY += Math.ceil(dy);
      }
      merge(g, L, true, true);
    }
    layer(L => arm(L, nx, sh + 2.6, WX, WY, tw > 1 && WX > nx ? -1 : 1), true, true); pauldron(nx - .6, -1); if (primaTesta) testa(); // gomito in basso quando il braccio va avanti: il volto resta libero

    // effetti: senza contorno, segnati in g.x perche anche il contorno marcato li salti
    const glow = L => { g.x = g.x || new Uint8Array(N); for (let i = 0; i < N; i++) if (L.p[i] && !g.p[i]) { g.p[i] = L.p[i]; g.l[i] = L.l[i]; g.x[i] = 1; } };
    if (P.fx === 1 && V) { // scia del fendente, come nel gioco di Aldervane
      const R = has ? 21 : 9;
      glow(SCRATCH.reset().fill(has ? 'blade' : 'bone', 2, 2, W - 3, H - 3, (x, y) => { const dx = x - sx - 5, dy = y - sh - 3, d = Math.hypot(dx, dy), t = Math.atan2(dy, dx); return t > -1.75 && t < .15 && d < R + 1 && d > R - 3.4 * (t + 1.75) / 1.9 - .4; }, SHINE));
    } else if (P.fx === 1 || P.fx === 4 || P.fx === 5) { // scia: segue la punta dell'arma, piu spessa dove arriva
      const R = (REACH[h.weapon] || 8) + 4, up = P.fx === 4, t0 = up ? -.9 : P.fx === 5 ? -2 : -1.5, t1 = up ? .75 : P.fx === 5 ? .35 : .15, th = P.fx === 5 ? 5 : 3.4;
      glow(SCRATCH.reset().fill(has ? 'blade' : 'bone', 2, 2, W - 3, H - 3, (x, y) => { const dx = x - sx - 7, dy = y - sh - 4, d = Math.hypot(dx, dy), t = Math.atan2(dy, dx), k = (t - t0) / (t1 - t0); return k > 0 && k < 1 && d < R + 1 && d > R - th * (up ? 1 - k : k) - .4; }, SHINE));
    }
    if (P.fx === 7 || P.fx === 8 || P.fx === 9) { // lampo d'impatto davanti a mano, punta o piede
      const a = ang * Math.PI / 180, e = P.fx === 9 ? [cx + P.fr[0] + 7, G - 3 + P.fr[1]] : P.fx === 8 ? [OX + 5, OY] : has ? [WX + Math.sin(a) * (REACH[h.weapon] + 3 || 5), WY - Math.cos(a) * (REACH[h.weapon] + 3 || 5)] : [WX + 5, WY], L = SCRATCH.reset();
      for (const [u, v, l] of [[1, 0, 5], [.6, -.8, 4], [.6, .8, 4], [-.2, -1, 3], [-.2, 1, 3]]) L.cap('bone', e[0] + u * 1.6, e[1] + v * 1.6, e[0] + u * l, e[1] + v * l, 1.2, SHINE);
      glow(L);
    }
    if (P.fx === 11) { // globo della magia davanti alla mano libera
      const r = P.fxr, x = Math.min(W - r - 4, OX + (largo ? 11 : h.offhand === 'pugnale' ? 9 : 6) + r), y = OY - 1, L = SCRATCH.reset(); L.ell('magic', x, y, r, r, LIGHT); L.ell('magic', x - r * .2, y - r * .2, r * .5, r * .5, SHINE);
      for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3 + f * .5; L.ell('magic', x + Math.cos(t) * (r + 2.6), y + Math.sin(t) * (r + 2.6), i % 2 ? .8 : 1.2, i % 2 ? .8 : 1.2, SHINE); }
      glow(L);
    }
    if (P.fx === 2) { // scintille attorno al globo del bastone
      const a = ang * Math.PI / 180, x = WX + Math.sin(a) * 19.6, y = WY - Math.cos(a) * 19.6, r = P.fxr, L = SCRATCH.reset();
      for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4 + f; L.ell('magic', x + Math.cos(t) * (r + 3), y + Math.sin(t) * (r + 3), i % 2 ? .9 : 1.5, i % 2 ? .9 : 1.5, SHINE); }
      glow(L);
    }
    if (P.fx === 10) for (const k of [-5, 5]) layer(L => { L.cap('bone', WX + 6, WY + k * .6, WX + 14, WY + k, 1.1, MID); L.cap('blade', WX + 14, WY + k, WX + 16, WY + k * 1.1, 1.9, LIGHT); });
    if (P.fx === 3 || P.fx === 10) layer(L => { L.cap('bone', WX + 3, WY, WX + 11, WY, 1.1, MID); L.cap('blade', WX + 11, WY, WX + 13, WY, 1.9, LIGHT); L.cap('lining', WX + 2.4, WY, WX + 4, WY, 2.2, MID); });

    g.p.fill(0, (GROUND + 1) * W);
    if (P.rot && V) return fallen(g, P.drop || 0);
    if (P.rot) { // a terra l'arma cade davanti, distesa, invece di restare piantata nel corpo
      const q = fallen(g, P.drop || 0); if (has) { const L = SCRATCH.reset(); drawWeapon(L, h.weapon, CX - (long ? 4 : 8), GROUND - 2, bow ? 0 : 90, { }); if (!bow) merge(q, L, true, true); q.p.fill(0, (GROUND + 1) * W); }
      return q;
    }
    return g;
  }
  /** A terra, a faccia in giu: scambia x e y, cosi la luce resta in alto a sinistra, e appoggia il corpo sulla linea del suolo */
  function fallen(g, drop) {
    const q = { p: new Uint8Array(N), l: new Uint8Array(N).fill(MID), x: null };
    let x0 = W, x1 = -1, y0 = H, y1 = -1;
    for (let i = 0; i < N; i++) if (g.p[i]) { const x = i % W, y = i / W | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return q;
    const len = y1 - y0, ox = Math.max(2, Math.min(W - 3 - len, CX - (len >> 1))), oy = GROUND - (x1 - x0) + drop;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x, X = y - y0 + ox, Y = x - x0 + oy;
      if (g.p[i] && X >= 0 && X < W && Y >= 0 && Y <= GROUND) { q.p[Y * W + X] = g.p[i]; q.l[Y * W + X] = g.l[i]; }
    }
    return q;
  }
  /** Contorno marcato: un pixel in piu attorno alla sagoma. Le fessure strette (meno di 3 pixel) restano aperte, cosi gambe e braccia non si impastano */
  function thicken(g) {
    const p = g.p, fx = g.x, q = { p: p.slice(), l: g.l.slice(), x: fx };
    const S = (x, y) => x >= 0 && y >= 0 && x < W && y <= GROUND && p[y * W + x] && !(fx && fx[y * W + x]);
    for (let y = 0; y <= GROUND; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x; if (p[i]) continue;
      if ((S(x - 1, y) && !S(x + 1, y) && !S(x + 2, y)) || (S(x + 1, y) && !S(x - 1, y) && !S(x - 2, y)) || (S(x, y - 1) && !S(x, y + 1) && !S(x, y + 2)) || (S(x, y + 1) && !S(x, y - 1) && !S(x, y - 2))) { q.p[i] = PART.outline; q.l[i] = MID; }
    }
    return q;
  }

  // ---------- colore ----------
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  // Rampa di 5 toni con la tinta che gira: ombre verso il viola freddo, luci verso il giallo caldo
  const COLD = [24, 14, 58], WARM = [255, 246, 205], RAMPS = [];
  const ramp = c => RAMPS[c] || (RAMPS[c] = (v => [mix(v, COLD, .6), mix(v, COLD, .34), v, mix(v, WARM, .3), mix(v, WARM, .58)])(hex(COLORS[c][1])));

  const KEYS = Object.keys(OPTIONS), LINES = ['marcato', 'sottile'], cache = new Map(), CACHE_MAX = 512;
  const lineOf = v => { if (v == null) return 'marcato'; if (!LINES.includes(v)) throw new Error('Contorno sconosciuto: ' + v); return v; };
  /** Griglia W per H da non modificare: p = parte (0 vuoto, altrimenti indice in PARTS + 1), l = luce da 0 (fondo) a 4 (lampo).
      line: 'marcato' (predefinito, sagoma con contorno doppio) oppure 'sottile' */
  function grid(h, anim, frame, line) {
    h = asHero(h); anim = anim || 'idle'; line = lineOf(line);
    if (!ANIMS[anim]) throw new Error('Animazione sconosciuta: ' + anim);
    const n = ANIMS[anim].frames, f = ((Math.floor(frame || 0) % n) + n) % n;
    // la chiave usa la posizione delle scelte: un valore sconosciuto vale come il primo, come in encode
    const ix = KEYS.map(k => Math.max(0, OPTIONS[k].indexOf(h[k]))), key = ix.join('.') + '|' + anim + '|' + f + '|' + line;
    let g = cache.get(key);
    if (g) { cache.delete(key); cache.set(key, g); return g; } // usata di recente: torna in fondo alla fila
    if (line === 'marcato') g = thicken(grid(h, anim, f, 'sottile'));
    else { const o = {}; KEYS.forEach((k, i) => o[k] = OPTIONS[k][ix[i]]); g = draw(o, anim, f); }
    if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value); // esce solo la piu vecchia
    cache.set(key, g);
    return g;
  }
  /** Pixel RGBA. o: {anim, frame, flip, flat, line} */
  function render(h, o) {
    h = asHero(h); o = o || {};
    const g = grid(h, o.anim, o.frame, o.line), p = g.p, l = g.l, out = new Uint8ClampedArray(N * 4), R = PARTS.map(k => ramp(h.colors[k] || 0)), flat = !!o.flat;
    for (let y = 0, j = 0; y < H; y++) for (let x = 0; x < W; x++, j += 4) {
      const i = y * W + (o.flip ? W - 1 - x : x), k = p[i]; if (!k) continue;
      const c = R[k - 1][flat || k === 1 ? MID : l[i]]; out[j] = c[0]; out[j + 1] = c[1]; out[j + 2] = c[2]; out[j + 3] = 255;
    }
    return { width: W, height: H, data: out };
  }
  /** Tutte le animazioni, una per riga, con JSON compatibile Aseprite (Phaser: load.aseprite). o: {flip, flat, line, scale, image} */
  function sheet(h, o) {
    h = asHero(h); o = o || {};
    const names = o.anims || Object.keys(ANIMS), cols = Math.max(...names.map(n => ANIMS[n].frames)), w = cols * W, ht = names.length * H, data = new Uint8ClampedArray(w * ht * 4);
    const s = o.scale || 1, json = { frames: {}, meta: { app: 'Sprite Forge', version: VERSION, image: o.image || 'personaggio.png', format: 'RGBA8888', size: { w: w * s, h: ht * s }, scale: '1', frameTags: [], code: encode(h) } };
    let k = 0;
    names.forEach((n, row) => {
      const from = k;
      for (let f = 0; f < ANIMS[n].frames; f++, k++) {
        const im = render(h, { anim: n, frame: f, flip: o.flip, flat: o.flat, line: o.line });
        for (let y = 0; y < H; y++) data.set(im.data.subarray(y * W * 4, (y + 1) * W * 4), ((row * H + y) * w + f * W) * 4);
        const r = { x: f * W * s, y: row * H * s, w: W * s, h: H * s };
        json.frames[String(k)] = { frame: r, rotated: false, trimmed: false, spriteSourceSize: { x: 0, y: 0, w: r.w, h: r.h }, sourceSize: { w: r.w, h: r.h }, duration: ANIMS[n].ms };
      }
      json.meta.frameTags.push({ name: n, from, to: k - 1, direction: 'forward' });
    });
    return { width: w, height: ht, data, json };
  }
  function blit(im, scale) {
    const a = document.createElement('canvas'); a.width = im.width; a.height = im.height; a.getContext('2d').putImageData(new ImageData(im.data, im.width, im.height), 0, 0);
    if (!scale || scale === 1) return a;
    const b = document.createElement('canvas'); b.width = im.width * scale; b.height = im.height * scale; const c = b.getContext('2d'); c.imageSmoothingEnabled = false; c.drawImage(a, 0, 0, b.width, b.height); return b;
  }
  const toCanvas = (h, o) => blit(render(h, o), o && o.scale);
  const sheetCanvas = (h, o) => { const s = sheet(h, o); return { canvas: blit(s, o && o.scale), json: s.json }; };

  // ---------- miniatura 3D ----------
  /** Un solido per colore, in mm, Z in alto. o: {height, baseDiameter, base, flip, line} */
  function mesh(h, o) {
    h = asHero(h); o = Object.assign({ height: 40, baseDiameter: 25.4, base: true }, o);
    const src = grid(h, 'idle', 0, o.line).p, g = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y * W + x] = src[y * W + (o.flip ? W - 1 - x : x)];
    // tiene solo la sagoma collegata piu grande
    const seen = new Int32Array(W * H); let best = 0, bn = 0, id = 0;
    for (let i = 0; i < W * H; i++) if (g[i] && !seen[i]) { let n = 0; id++; const st = [i]; seen[i] = id; while (st.length) { const k = st.pop(), x = k % W; n++; for (const m of [x ? k - 1 : -1, x < W - 1 ? k + 1 : -1, k - W, k + W]) if (m >= 0 && m < W * H && g[m] && !seen[m]) { seen[m] = id; st.push(m); } } if (n > bn) { bn = n; best = id; } }
    for (let i = 0; i < W * H; i++) if (seen[i] !== best) g[i] = 0;
    let top = H, bot = 0; for (let i = 0; i < W * H; i++) if (g[i]) { const y = i / W | 0; top = Math.min(top, y); bot = Math.max(bot, y); }
    const u = o.height / (bot - top + 1), baseH = o.base ? 3 : 0, sink = o.base ? .8 : 0, core = Math.max(2.4, u * 3) / 2, rel = Math.min(.6, u * .6);
    const depth = p => p === 1 ? core : core + (['blade', 'trim', 'shield', 'magic'].includes(PARTS[p - 1]) ? rel * 1.5 : rel);
    const tris = {}, quad = (p, a, b, c, d) => (tris[p] = tris[p] || []).push(...a, ...b, ...c, ...a, ...c, ...d);
    const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : g[y * W + x];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const p = at(x, y); if (!p) continue;
      const d = depth(p), x0 = (x - W / 2) * u, x1 = x0 + u, z0 = (bot - y) * u + baseH - sink, z1 = z0 + u;
      quad(p, [x0, -d, z0], [x1, -d, z0], [x1, -d, z1], [x0, -d, z1]); quad(p, [x1, d, z0], [x0, d, z0], [x0, d, z1], [x1, d, z1]);
      if (at(x - 1, y) !== p) quad(p, [x0, d, z0], [x0, -d, z0], [x0, -d, z1], [x0, d, z1]);
      if (at(x + 1, y) !== p) quad(p, [x1, -d, z0], [x1, d, z0], [x1, d, z1], [x1, -d, z1]);
      if (at(x, y + 1) !== p) quad(p, [x0, d, z0], [x1, d, z0], [x1, -d, z0], [x0, -d, z0]);
      if (at(x, y - 1) !== p) quad(p, [x0, -d, z1], [x1, -d, z1], [x1, d, z1], [x0, d, z1]);
    }
    // pedana centrata sui piedi
    if (o.base) {
      let a = W, b = 0; for (let x = 0; x < W; x++) if (at(x, bot) || at(x, bot - 1)) { a = Math.min(a, x); b = Math.max(b, x); }
      const N = 48, cx = ((a + b + 1) / 2 - W / 2) * u, R = o.baseDiameter / 2, r2 = R - .8, p = PART.base, T = tris[p] = tris[p] || [];
      const ring = (r, z) => Array.from({ length: N }, (_, i) => [cx + r * Math.cos(i / N * 2 * Math.PI), r * Math.sin(i / N * 2 * Math.PI), z]), A = ring(R, 0), B = ring(R, 2.2), C = ring(r2, baseH);
      for (let i = 0; i < N; i++) { const j = (i + 1) % N; quad(p, A[i], A[j], B[j], B[i]); quad(p, B[i], B[j], C[j], C[i]); T.push(cx, 0, 0, ...A[j], ...A[i], cx, 0, baseH, ...C[i], ...C[j]); }
    }
    return Object.keys(tris).map(p => ({ part: PARTS[p - 1], color: COLORS[h.colors[PARTS[p - 1]]][1], colorName: COLORS[h.colors[PARTS[p - 1]]][0], tris: new Float32Array(tris[p]) }));
  }
  /** STL binario, pezzo unico */
  function stl(h, o) {
    const m = mesh(h, o), n = m.reduce((s, p) => s + p.tris.length / 9, 0), v = new DataView(new ArrayBuffer(84 + n * 50)); v.setUint32(80, n, true); let q = 84;
    for (const { tris: t } of m) for (let i = 0; i < t.length; i += 9) {
      const a = [t[i + 3] - t[i], t[i + 4] - t[i + 1], t[i + 5] - t[i + 2]], b = [t[i + 6] - t[i], t[i + 7] - t[i + 1], t[i + 8] - t[i + 2]], c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...c) || 1;
      for (let k = 0; k < 3; k++) v.setFloat32(q + k * 4, c[k] / l, true); for (let k = 0; k < 9; k++) v.setFloat32(q + 12 + k * 4, t[i + k], true); q += 50;
    }
    return new Uint8Array(v.buffer);
  }
  function crc(b) { let c = -1; for (let i = 0; i < b.length; i++) { c ^= b[i]; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } return ~c >>> 0; }
  /** ZIP senza compressione: {nome: Uint8Array | string} */
  function zip(files) {
    const E = new TextEncoder(), out = [], dir = []; let off = 0;
    for (const n in files) {
      const d = typeof files[n] === 'string' ? E.encode(files[n]) : files[n], N = E.encode(n), c = crc(d), mk = (sig, len, central) => { const v = new DataView(new ArrayBuffer(len)); let q = 0; const s = x => { v.setUint16(q, x, true); q += 2; }, l = x => { v.setUint32(q, x, true); q += 4; }; l(sig); if (central) s(20); s(20); s(0x800); s(0); s(0); s(0x5C21); l(c); l(d.length); l(d.length); s(N.length); s(0); if (central) { s(0); s(0); s(0); l(0); l(off); } return new Uint8Array(v.buffer); };
      dir.push(mk(0x02014b50, 46, true), N); const a = mk(0x04034b50, 30); out.push(a, N, d); off += a.length + N.length + d.length;
    }
    const size = dir.reduce((s, a) => s + a.length, 0), k = Object.keys(files).length, e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, k, true); e.setUint16(10, k, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
    const all = [...out, ...dir, new Uint8Array(e.buffer)], r = new Uint8Array(all.reduce((s, a) => s + a.length, 0)); let q = 0; for (const a of all) { r.set(a, q); q += a.length; } return r;
  }
  /** 3MF con un pezzo per colore (parti con lo stesso colore unite) */
  function threeMF(h, o) {
    const by = new Map(); for (const p of mesh(h, o)) { if (!by.has(p.color)) by.set(p.color, { name: p.colorName, tris: [] }); by.get(p.color).tris.push(p.tris); }
    let mats = '', objs = '', comps = '', i = 0;
    for (const [c, { name, tris }] of by) {
      const ix = new Map(), vs = [], ts = [];
      for (const t of tris) for (let k = 0; k < t.length; k += 9) { const q = []; for (let j = 0; j < 9; j += 3) { const s = `x="${+t[k + j].toFixed(4)}" y="${+t[k + j + 1].toFixed(4)}" z="${+t[k + j + 2].toFixed(4)}"`; if (!ix.has(s)) { ix.set(s, vs.length); vs.push(`<vertex ${s}/>`); } q.push(ix.get(s)); } ts.push(`<triangle v1="${q[0]}" v2="${q[1]}" v3="${q[2]}"/>`); }
      mats += `<base name="${name}" displaycolor="${c.toUpperCase()}FF"/>`; objs += `<object id="${i + 2}" type="model" name="${name}" pid="1" pindex="${i}"><mesh><vertices>${vs.join('')}</vertices><triangles>${ts.join('')}</triangles></mesh></object>`; comps += `<component objectid="${i + 2}"/>`; i++;
    }
    return zip({
      '[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>',
      '_rels/.rels': '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>',
      '3D/3dmodel.model': `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="it" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><basematerials id="1">${mats}</basematerials>${objs}<object id="${i + 2}" type="model" name="Miniatura"><components>${comps}</components></object></resources><build><item objectid="${i + 2}"/></build></model>`
    });
  }
  function applyTheme(h, name) { const r = JSON.parse(JSON.stringify(asHero(h))); for (const p in THEMES[name]) r.colors[p] = col(THEMES[name][p]); return r; }

  return { version: VERSION, stile, BODY, SIZE: W, HEIGHT: H, CX, GROUND, OPTIONS, PARTS, COLORS, THEMES, PRESETS, ANIMS, encode, decode, random, applyTheme, grid, render, sheet, toCanvas, sheetCanvas, mesh, stl, threeMF, zip };
});

