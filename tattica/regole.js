// Regole di battaglia: nessun riferimento alla pagina, così si provano anche in Node.
// Lo stato (`st`) è JSON puro: si salva, si copia e si riavvolge senza sorprese.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.Regole = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Numeri da ritoccare per cambiare il ritmo del gioco.
  const COSTANTI = {
    doppio: 4,          // differenza di velocità che dà il secondo attacco
    critico: 3,         // moltiplicatore del colpo critico
    efficace: 2,        // moltiplicatore della potenza contro il bersaglio giusto
    triMira: 15, triDanno: 1,
    intesa: 10,         // mira e schivata in più accanto a un compagno
    clessidre: 3,
    livelloMax: 20,
  };

  const STAT = ['pv', 'for', 'mag', 'abi', 'vel', 'fort', 'dif', 'res'];
  const NOMI_STAT = { pv: 'Vita', for: 'Forza', mag: 'Magia', abi: 'Abilità', vel: 'Velocità', fort: 'Fortuna', dif: 'Difesa', res: 'Resistenza' };

  // costo 99 = non si passa
  const TERRENI = {
    '.': { nome: 'Prato', costo: 1, schiva: 0, dif: 0 },
    ':': { nome: 'Strada', costo: 1, schiva: 0, dif: 0 },
    't': { nome: 'Bosco', costo: 2, schiva: 20, dif: 1, aspro: 1 },
    'h': { nome: 'Collina', costo: 3, schiva: 25, dif: 1, aspro: 1 },
    'w': { nome: 'Palude', costo: 3, schiva: 0, dif: 0, aspro: 1 },
    '=': { nome: 'Ponte', costo: 1, schiva: 0, dif: 0 },
    '_': { nome: 'Pavimento', costo: 1, schiva: 0, dif: 0 },
    'F': { nome: 'Fortino', costo: 1, schiva: 15, dif: 2, cura: 0.2 },
    'C': { nome: 'Campana', costo: 1, schiva: 15, dif: 2, cura: 0.1 },
    'M': { nome: 'Montagna', costo: 99, schiva: 0, dif: 0 },
    '~': { nome: 'Acqua', costo: 99, schiva: 0, dif: 0 },
    '#': { nome: 'Muro', costo: 99, schiva: 0, dif: 0 },
    'c': { nome: 'Casa', costo: 99, schiva: 0, dif: 0 },
  };

  const VINCE = { spada: 'ascia', ascia: 'lancia', lancia: 'spada' };
  const TIPI = { spada: 'Spada', ascia: 'Ascia', lancia: 'Lancia', arco: 'Arco', magia: 'Magia', cura: 'Cura', artigli: 'Artigli' };
  const ARMI = {
    lama: { nome: 'Lama di ferro', tipo: 'spada', pot: 5, mira: 90, crit: 0, peso: 5, min: 1, max: 1 },
    stocco: { nome: 'Stocco', tipo: 'spada', pot: 6, mira: 95, crit: 10, peso: 4, min: 1, max: 1, contro: 'pesante' },
    spadone: { nome: 'Spadone', tipo: 'spada', pot: 9, mira: 75, crit: 0, peso: 11, min: 1, max: 1 },
    lancia: { nome: 'Lancia di ferro', tipo: 'lancia', pot: 7, mira: 80, crit: 0, peso: 8, min: 1, max: 1 },
    giavellotto: { nome: 'Giavellotto', tipo: 'lancia', pot: 5, mira: 65, crit: 0, peso: 10, min: 1, max: 2 },
    spiedo: { nome: 'Spiedo da caccia', tipo: 'lancia', pot: 6, mira: 80, crit: 0, peso: 8, min: 1, max: 1, contro: 'bestia' },
    scure: { nome: 'Scure', tipo: 'ascia', pot: 8, mira: 75, crit: 0, peso: 9, min: 1, max: 1 },
    accetta: { nome: 'Accetta da lancio', tipo: 'ascia', pot: 6, mira: 60, crit: 0, peso: 11, min: 1, max: 2 },
    maglio: { nome: 'Maglio', tipo: 'ascia', pot: 9, mira: 60, crit: 0, peso: 13, min: 1, max: 1, contro: 'pesante' },
    arco: { nome: 'Arco corto', tipo: 'arco', pot: 6, mira: 85, crit: 0, peso: 5, min: 2, max: 2 },
    arcolungo: { nome: 'Arco lungo', tipo: 'arco', pot: 5, mira: 70, crit: 0, peso: 9, min: 2, max: 3 },
    brace: { nome: 'Brace', tipo: 'magia', pot: 5, mira: 90, crit: 0, peso: 4, min: 1, max: 2 },
    fulmine: { nome: 'Fulmine', tipo: 'magia', pot: 8, mira: 75, crit: 5, peso: 7, min: 1, max: 2 },
    rintocco: { nome: 'Rintocco', tipo: 'cura', pot: 10, mira: 100, crit: 0, peso: 2, min: 1, max: 1 },
    zanne: { nome: 'Zanne', tipo: 'artigli', pot: 6, mira: 85, crit: 5, peso: 0, min: 1, max: 1 },
  };

  // base: valori al livello 1 per i nemici; cres: crescita percentuale per livello.
  const CLASSI = {
    campanara: { nome: 'Campanara', mov: 5, cos: 6, armi: ['spada'], base: [18, 5, 2, 7, 8, 6, 4, 2], cres: [75, 45, 20, 50, 55, 55, 30, 30], look: { weapon: 'spada', torso: 'cuoio' } },
    spadaccino: { nome: 'Spadaccino', mov: 5, cos: 7, armi: ['spada'], base: [17, 4, 0, 7, 8, 2, 3, 1], cres: [70, 40, 5, 50, 55, 30, 20, 20], look: { weapon: 'spada', torso: 'cuoio', species: 'umano' } },
    lanciere: { nome: 'Lanciere', mov: 5, cos: 9, armi: ['lancia'], base: [19, 5, 0, 5, 5, 2, 5, 1], cres: [80, 45, 5, 40, 35, 30, 35, 15], look: { weapon: 'lancia', torso: 'cuoio', species: 'umano', offhand: 'niente' } },
    predone: { nome: 'Predone', mov: 5, cos: 11, armi: ['ascia'], base: [20, 6, 0, 3, 4, 0, 3, 0], cres: [85, 50, 5, 30, 30, 20, 25, 10], look: { weapon: 'ascia', torso: 'nudo', species: 'umano', offhand: 'niente' } },
    corazziere: { nome: 'Corazziere', mov: 4, cos: 13, armi: ['lancia', 'ascia'], tag: ['pesante'], base: [21, 7, 0, 4, 2, 1, 9, 1], cres: [85, 45, 5, 30, 20, 25, 50, 15], look: { weapon: 'lancia', torso: 'piastre', head: 'elmo chiuso', offhand: 'scudo tondo', species: 'umano' } },
    arciere: { nome: 'Arciere', mov: 5, cos: 7, armi: ['arco'], base: [17, 5, 1, 6, 5, 2, 3, 2], cres: [70, 45, 10, 50, 40, 30, 20, 20], look: { species: 'umano', weapon: 'arco', torso: 'cuoio', offhand: 'niente' } },
    ombra: { nome: 'Ombra', mov: 6, cos: 6, armi: ['spada'], base: [16, 4, 1, 8, 10, 4, 2, 2], cres: [65, 35, 10, 55, 60, 40, 15, 25], look: { weapon: 'pugnale', head: 'cappuccio', torso: 'cuoio' } },
    fuochista: { nome: 'Fuochista', mov: 5, cos: 5, armi: ['magia'], base: [16, 1, 6, 5, 5, 3, 2, 5], cres: [55, 10, 55, 45, 40, 35, 15, 45], look: { species: 'umano', weapon: 'bastone', torso: 'veste lunga', offhand: 'tomo' } },
    curatrice: { nome: 'Erborista', mov: 5, cos: 5, armi: ['cura', 'magia'], base: [16, 1, 5, 4, 6, 5, 2, 6], cres: [55, 10, 50, 35, 45, 55, 15, 50], look: { weapon: 'bastone', torso: 'veste lunga' } },
    lupo: { nome: 'Lupo della Bruma', mov: 6, cos: 8, armi: ['artigli'], tag: ['bestia'], base: [18, 6, 0, 5, 8, 0, 2, 0], cres: [75, 45, 5, 40, 50, 15, 20, 10], look: { species: 'lupo', weapon: 'nessuna', offhand: 'niente', head: 'niente', torso: 'nudo', shoulders: 'nessuno', cloak: 'nessuno' } },
    spettro: { nome: 'Spettro', mov: 4, cos: 8, armi: ['magia', 'spada', 'lancia'], base: [17, 5, 6, 4, 5, 0, 3, 4], cres: [70, 40, 45, 35, 35, 15, 25, 35], look: { species: 'scheletro', cloak: 'strappato', offhand: 'niente', head: 'cappuccio' } },
  };

  const IA = { attacca: 'Avanza sempre', guardia: 'Attacca chi si avvicina', fermo: 'Non si muove' };
  const OBIETTIVI = { tutti: 'Sconfiggi tutti i nemici', capo: 'Sconfiggi il comandante', resisti: 'Resisti', raggiungi: 'Porta il capo squadra al traguardo' };

  const copia = o => JSON.parse(JSON.stringify(o));
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));
  const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

  function caso(st) { // mulberry32, seme dentro lo stato
    st.seme = (st.seme + 0x6D2B79F5) | 0;
    let t = Math.imul(st.seme ^ (st.seme >>> 15), 1 | st.seme);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // ---------- unità ----------
  function statDi(classe, liv) {
    const c = CLASSI[classe], s = {};
    STAT.forEach((k, i) => { s[k] = c.base[i] + Math.round(c.cres[i] * (liv - 1) / 100); });
    return s;
  }
  function creaEroe(def) {
    const s = def.stat || statDi(def.classe, def.liv || 1);
    return { id: def.id, eroe: def.id, nome: def.nome, classe: def.classe, liv: def.liv || 1, exp: 0, stat: copia(s), armi: def.armi.slice(), arma: 0, pozioni: 2, sprite: def.sprite || '', capo: !!def.capo };
  }
  const arma = u => ARMI[u.armi[u.arma]];
  const attiva = u => { const i = u.armi.findIndex(a => ARMI[a].tipo !== 'cura'); return arma(u) && arma(u).tipo !== 'cura' ? u.arma : i; };

  // ---------- battaglia ----------
  function creaBattaglia(camp, idMappa, squadra, opz) {
    const m = camp.mappe[idMappa];
    const st = {
      mappa: idMappa, w: m.righe[0].length, h: m.righe.length, righe: m.righe.slice(), obiettivo: copia(m.obiettivo),
      unita: [], rinforzi: [], turno: 1, fase: 'noi', seme: (opz && opz.seme) || 1, clessidre: COSTANTI.clessidre, esito: null, vars: {}, caduti: [],
    };
    squadra.slice(0, m.partenze.length).forEach((e, i) => {
      const u = copia(e);
      Object.assign(u, { lato: 'noi', x: m.partenze[i][0], y: m.partenze[i][1], pv: u.stat.pv, fatto: false });
      u.arma = Math.max(0, u.arma || 0);
      st.unita.push(u);
    });
    m.nemici.forEach((n, i) => {
      const eroe = n.eroe && (camp.eroi || []).find(e => e.id === n.eroe);
      const u = eroe ? creaEroe(eroe) : { nome: n.nome || CLASSI[n.classe].nome, classe: n.classe, liv: n.liv || 1, exp: 0, stat: statDi(n.classe, n.liv || 1), armi: [n.arma || armaBase(n.classe)], arma: 0, pozioni: 0, sprite: n.sprite || '' };
      Object.assign(u, { id: 'n' + i, lato: 'loro', x: n.x, y: n.y, pv: u.stat.pv, fatto: false, ia: n.ia || 'attacca', capo: !!n.capo });
      if (n.capo && !eroe) { u.stat.pv += 6; u.stat.dif += 1; u.stat.res += 1; u.pv = u.stat.pv; }
      if (n.turno > 1) st.rinforzi.push(Object.assign(u, { turno: n.turno })); else st.unita.push(u);
    });
    return st;
  }
  const armaBase = cl => Object.keys(ARMI).find(a => CLASSI[cl].armi.includes(ARMI[a].tipo) && ARMI[a].tipo !== 'cura');

  const terreno = (st, x, y) => TERRENI[(st.righe[y] || '')[x]] || TERRENI.M;
  const dentro = (st, x, y) => x >= 0 && y >= 0 && x < st.w && y < st.h;
  const unitaIn = (st, x, y) => st.unita.find(u => u.x === x && u.y === y);
  const trova = (st, id) => st.unita.find(u => u.id === id);
  function costo(st, u, x, y) {
    const t = terreno(st, x, y);
    return t.costo + (t.aspro && (CLASSI[u.classe].tag || []).includes('pesante') ? 1 : 0);
  }

  // Dijkstra. Si attraversano i compagni ma non i nemici. Ritorna { 'x,y': {x,y,c,da,libera} }
  function cammini(st, u, max, ignora) {
    const res = {}, coda = [{ x: u.x, y: u.y, c: 0, da: null }];
    while (coda.length) {
      let k = 0;
      for (let i = 1; i < coda.length; i++) if (coda[i].c < coda[k].c) k = i;
      const n = coda.splice(k, 1)[0], key = n.x + ',' + n.y;
      if (res[key]) continue;
      const chi = unitaIn(st, n.x, n.y);
      n.libera = !chi || chi.id === u.id;
      res[key] = n;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = n.x + dx, y = n.y + dy;
        if (!dentro(st, x, y) || res[x + ',' + y]) continue;
        const o = unitaIn(st, x, y);
        if (o && o.lato !== u.lato && !ignora) continue;
        const c = n.c + costo(st, u, x, y);
        if (c <= max) coda.push({ x, y, c, da: key });
      }
    }
    return res;
  }
  const raggiungibili = (st, u) => cammini(st, u, CLASSI[u.classe].mov);
  function percorso(mappa, x, y) {
    const p = []; let k = x + ',' + y;
    while (k && mappa[k]) { p.unshift([mappa[k].x, mappa[k].y]); k = mappa[k].da; }
    return p;
  }
  // Caselle che l'unità può colpire muovendosi (o da ferma se `fermo`).
  function minaccia(st, u, fermo) {
    const out = new Set(), r = fermo ? { a: { x: u.x, y: u.y, libera: true } } : raggiungibili(st, u);
    const ws = u.armi.map(a => ARMI[a]).filter(a => a.tipo !== 'cura');
    for (const k in r) if (r[k].libera) for (const w of ws) for (let dx = -w.max; dx <= w.max; dx++) for (let dy = -w.max; dy <= w.max; dy++) {
      const d = Math.abs(dx) + Math.abs(dy);
      if (d >= w.min && d <= w.max && dentro(st, r[k].x + dx, r[k].y + dy)) out.add((r[k].x + dx) + ',' + (r[k].y + dy));
    }
    return out;
  }

  const triangolo = (a, b) => VINCE[a.tipo] === b.tipo ? 1 : VINCE[b.tipo] === a.tipo ? -1 : 0;
  const velocita = (u, w) => u.stat.vel - Math.max(0, (w ? w.peso : 0) - CLASSI[u.classe].cos);
  const intesa = (st, u) => st.unita.some(o => o.id !== u.id && o.lato === u.lato && dist(o, u) === 1) ? COSTANTI.intesa : 0;

  function colpoDi(st, a, d, wa, wd) {
    const t = terreno(st, d.x, d.y), tri = wd ? triangolo(wa, wd) : 0, magia = wa.tipo === 'magia';
    const eff = wa.contro && (CLASSI[d.classe].tag || []).includes(wa.contro);
    const forza = (magia ? a.stat.mag : a.stat.for) + (wa.pot + tri * COSTANTI.triDanno) * (eff ? COSTANTI.efficace : 1);
    const mira = wa.mira + a.stat.abi * 2 + Math.floor(a.stat.fort / 2) + tri * COSTANTI.triMira + intesa(st, a);
    const schiva = velocita(d, wd) * 2 + d.stat.fort + t.schiva + intesa(st, d);
    return {
      danno: Math.max(0, forza - (magia ? d.stat.res : d.stat.dif) - t.dif),
      mira: limita(mira - schiva, 0, 100),
      crit: limita(wa.crit + Math.floor(a.stat.abi / 2) - d.stat.fort, 0, 100),
      tri, eff: !!eff,
      volte: velocita(a, wa) - velocita(d, wd) >= COSTANTI.doppio ? 2 : 1,
    };
  }
  // Che cosa succede se `a` attacca `d` da dove si trova ora (o da pos).
  function previsione(st, a0, d, indice, pos) {
    const a = Object.assign({}, a0, pos || {});
    const st2 = pos ? Object.assign({}, st, { unita: st.unita.map(u => u.id === a.id ? a : u) }) : st;
    const wa = ARMI[a.armi[indice === undefined ? attiva(a) : indice]];
    const id = attiva(d), wd = id >= 0 ? ARMI[d.armi[id]] : null, r = dist(a, d);
    const risponde = !!wd && r >= wd.min && r <= wd.max;
    return { a: colpoDi(st2, a, d, wa, wd), d: risponde ? colpoDi(st2, d, a, wd, wa) : null, armaA: wa, armaD: wd };
  }

  function guadagna(st, u, exp) { // ritorna l'evento per la schermata
    if (u.lato !== 'noi' || u.pv <= 0 || u.liv >= COSTANTI.livelloMax) return null;
    exp = limita(Math.round(exp), 1, 100);
    const ev = { tipo: 'exp', id: u.id, exp, da: u.exp };
    u.exp += exp;
    if (u.exp >= 100) {
      u.exp -= 100; u.liv++;
      const su = {}, cres = CLASSI[u.classe].cres;
      STAT.forEach((k, i) => { if (caso(st) * 100 < cres[i]) su[k] = 1; });
      if (!Object.keys(su).length) su[STAT[cres.indexOf(Math.max(...cres))]] = 1;
      for (const k in su) u.stat[k] += 1;
      if (su.pv) u.pv++;
      ev.livello = u.liv; ev.su = su;
    }
    return ev;
  }

  function attacca(st, a, d, indice) {
    if (indice !== undefined) a.arma = indice;
    const p = previsione(st, a, d, attiva(a)), ev = [], danni = {};
    const giro = [[a, d, p.a]];
    if (p.d) giro.push([d, a, p.d]);
    if (p.a.volte === 2) giro.push([a, d, p.a]);
    else if (p.d && p.d.volte === 2) giro.push([d, a, p.d]);
    for (const [x, y, c] of giro) {
      if (x.pv <= 0 || y.pv <= 0) break;
      // Media di due tiri: le percentuali alte sono più affidabili, quelle basse meno.
      const colpito = (caso(st) + caso(st)) * 50 < c.mira;
      const critico = colpito && caso(st) * 100 < c.crit;
      const danno = colpito ? Math.min(y.pv, c.danno * (critico ? COSTANTI.critico : 1)) : 0;
      y.pv -= danno; danni[x.id] = (danni[x.id] || 0) + danno;
      ev.push({ tipo: 'colpo', da: x.id, a: y.id, colpito, critico, danno, pv: y.pv });
    }
    for (const [x, y] of [[a, d], [d, a]]) {
      if (x.lato !== 'noi' || x.pv <= 0) continue;
      const diff = y.liv - x.liv;
      const e = y.pv <= 0 ? 32 + diff * 4 + (y.capo ? 30 : 0) : danni[x.id] ? 10 + diff : 1;
      const g = guadagna(st, x, e); if (g) ev.push(g);
    }
    for (const u of [a, d]) if (u.pv <= 0) { ev.push({ tipo: 'cade', id: u.id }); togli(st, u); }
    a.fatto = true;
    controlla(st);
    return ev;
  }
  function togli(st, u) {
    st.unita = st.unita.filter(o => o.id !== u.id);
    if (u.lato === 'noi') st.caduti.push(u.eroe);
    if (u.capo) st[u.lato === 'noi' ? 'capoPerso' : 'capoVinto'] = true;
  }
  const potereCura = u => { const w = u.armi.map(a => ARMI[a]).find(a => a.tipo === 'cura'); return w ? w.pot + Math.floor(u.stat.mag / 2) : 0; };
  function cura(st, a, d) {
    const q = Math.min(potereCura(a), d.stat.pv - d.pv); d.pv += q; a.fatto = true;
    const ev = [{ tipo: 'cura', da: a.id, a: d.id, quanto: q }], g = guadagna(st, a, 15); if (g) ev.push(g);
    controlla(st); return ev;
  }
  function bevi(st, u) {
    const q = Math.min(10, u.stat.pv - u.pv); u.pv += q; u.pozioni--; u.fatto = true; controlla(st);
    return [{ tipo: 'cura', da: u.id, a: u.id, quanto: q }];
  }
  // Un nemico che è anche un eroe della campagna si può convincere: solo il capo squadra può parlargli.
  const convincibile = (st, a, d) => a.capo && a.lato === 'noi' && d.lato === 'loro' && !!d.eroe && dist(a, d) === 1;
  function parla(st, a, d) {
    Object.assign(d, { lato: 'noi', id: d.eroe, fatto: true, capo: false }); st.vars[d.eroe + '_con_noi'] = 1; a.fatto = true; controlla(st);
    return [{ tipo: 'unito', id: d.id }];
  }
  function attendi(st, u) { u.fatto = true; controlla(st); return []; }

  function controlla(st) {
    if (st.esito) return st.esito;
    const noi = st.unita.filter(u => u.lato === 'noi'), loro = st.unita.filter(u => u.lato === 'loro'), o = st.obiettivo;
    if (st.capoPerso || !noi.length) return st.esito = 'sconfitta';
    if (!loro.length && !st.rinforzi.length) return st.esito = 'vittoria';
    if (o.tipo === 'capo' && st.capoVinto) return st.esito = 'vittoria';
    if (o.tipo === 'raggiungi' && noi.some(u => u.capo && u.fatto && u.x === o.x && u.y === o.y)) return st.esito = 'vittoria';
    return null;
  }

  // Passa la mano. Ritorna gli eventi d'inizio fase (cure del terreno, rinforzi).
  function passa(st) {
    const ev = [];
    st.unita.forEach(u => { u.fatto = false; });
    if (st.fase === 'noi') {
      st.fase = 'loro';
      st.rinforzi = st.rinforzi.filter(r => {
        if (r.turno > st.turno + 1) return true;
        if (unitaIn(st, r.x, r.y)) return true; // casella occupata: arriva appena si libera
        r.fatto = true; st.unita.push(r); ev.push({ tipo: 'arriva', id: r.id }); return false;
      });
    } else {
      st.fase = 'noi'; st.turno++;
      if (st.obiettivo.tipo === 'resisti' && st.turno > st.obiettivo.turni) { st.esito = st.esito || 'vittoria'; return ev; }
    }
    st.unita.filter(u => u.lato === st.fase).forEach(u => {
      const t = terreno(st, u.x, u.y), q = t.cura ? Math.min(Math.ceil(u.stat.pv * t.cura), u.stat.pv - u.pv) : 0;
      if (q > 0) { u.pv += q; ev.push({ tipo: 'cura', da: u.id, a: u.id, quanto: q }); }
    });
    return ev;
  }

  // ---------- mosse del computer ----------
  // Ritorna { x, y, bersaglio, arma, cura }. Vale per entrambi i lati (serve alle prove automatiche).
  function decidi(st, u) {
    const r = u.ia === 'fermo' ? { q: { x: u.x, y: u.y, libera: true, c: 0 } } : raggiungibili(st, u);
    const posti = Object.values(r).filter(p => p.libera);
    let best = null;
    const prova = (v, o) => { if (!best || v > best.v) best = Object.assign({ v }, o); };
    const pc = potereCura(u);
    if (pc) for (const o of st.unita) if (o.lato === u.lato && o.id !== u.id && o.pv < o.stat.pv * 0.7)
      for (const p of posti) if (dist(p, o) === 1) prova(20 + o.stat.pv - o.pv, { x: p.x, y: p.y, bersaglio: o.id, cura: true });
    for (const d of st.unita) if (d.lato !== u.lato) for (const p of posti) {
      const k = dist(p, d);
      u.armi.forEach((id, i) => {
        const w = ARMI[id];
        if (w.tipo === 'cura' || k < w.min || k > w.max) return;
        const f = previsione(st, u, d, i, { x: p.x, y: p.y, arma: i }), m = f.a.mira / 100;
        const att = f.a.danno * m * f.a.volte, sub = f.d ? f.d.danno * f.d.mira / 100 * f.d.volte : 0;
        const uccide = f.a.danno >= d.pv ? 25 * m : f.a.danno * f.a.volte >= d.pv ? 15 * m * m : 0;
        const rischio = u.lato === 'noi' && u.capo ? 1.2 : 0.4;
        prova(att + uccide - sub * rischio + (d.capo ? 3 : 0) + terreno(st, p.x, p.y).schiva / 20 - p.c * 0.01, { x: p.x, y: p.y, bersaglio: d.id, arma: i });
      });
    }
    if (best && (best.cura || best.v > -5)) return best;
    if (u.ia === 'attacca' || !u.ia) { // nessuno a tiro: verso il più vicino, evitando gli ostacoli
      const tutto = cammini(st, u, 999, true);
      const o = st.obiettivo;
      let meta = null;
      if (u.lato === 'noi' && u.capo && o.tipo === 'raggiungi') meta = tutto[o.x + ',' + o.y];
      if (!meta) for (const d of st.unita) if (d.lato !== u.lato) { const t = tutto[d.x + ',' + d.y]; if (t && (!meta || t.c < meta.c)) meta = t; }
      if (meta) {
        const passi = percorso(tutto, meta.x, meta.y);
        for (let i = passi.length - 1; i >= 0; i--) { const q = r[passi[i][0] + ',' + passi[i][1]]; if (q && q.libera) return { x: q.x, y: q.y }; }
      }
    }
    return { x: u.x, y: u.y };
  }
  function esegui(st, u, m) {
    u.x = m.x; u.y = m.y;
    const d = m.bersaglio && trova(st, m.bersaglio);
    if (!d) return attendi(st, u);
    return m.cura ? cura(st, u, d) : attacca(st, u, d, m.arma);
  }

  // Controlla una campagna e ritorna gli errori in parole semplici.
  function verifica(camp) {
    const err = [];
    const capi = camp.eroi.filter(e => e.capo);
    if (capi.length !== 1) err.push('Serve un solo capo squadra tra i personaggi');
    for (const e of camp.eroi) {
      if (!/^[a-zà-ú_][a-zà-ú0-9_]*$/.test(e.id)) err.push(`${e.nome}: nome interno non valido`);
      if (!e.armi.length) err.push(`${e.nome} non ha armi`);
      e.armi.forEach(a => { if (!ARMI[a] || !CLASSI[e.classe].armi.includes(ARMI[a].tipo)) err.push(`${e.nome} (${CLASSI[e.classe].nome}) non sa usare ${ARMI[a] ? ARMI[a].nome : a}`); });
    }
    for (const id in camp.mappe) {
      const m = camp.mappe[id], w = m.righe[0].length, dove = `Mappa «${m.nome}»: `;
      const passa = (x, y) => y >= 0 && y < m.righe.length && x >= 0 && x < w && (TERRENI[m.righe[y][x]] || TERRENI.M).costo < 99;
      if (m.righe.some(r => r.length !== w)) err.push(dove + 'righe di lunghezza diversa');
      if (!m.partenze.length) err.push(dove + 'manca una casella di partenza');
      const viste = new Set();
      m.partenze.forEach(([x, y]) => { if (!passa(x, y)) err.push(dove + 'una partenza è su un ostacolo'); viste.add(x + ',' + y); });
      m.nemici.forEach(n => {
        const k = n.x + ',' + n.y, chi = n.nome || (n.classe && CLASSI[n.classe].nome) || n.eroe;
        if (!passa(n.x, n.y)) err.push(dove + chi + ' è su un ostacolo');
        if (!(n.turno > 1)) { if (viste.has(k)) err.push(dove + 'due unità sulla stessa casella (' + chi + ')'); viste.add(k); }
        if (n.eroe && !camp.eroi.some(e => e.id === n.eroe)) err.push(dove + 'il personaggio ' + n.eroe + ' non esiste');
        if (!n.eroe && n.arma && !CLASSI[n.classe].armi.includes(ARMI[n.arma].tipo)) err.push(dove + `${chi} non sa usare ${ARMI[n.arma].nome}`);
      });
      if (!m.nemici.length) err.push(dove + 'non ci sono nemici');
      if (m.obiettivo.tipo === 'capo' && !m.nemici.some(n => n.capo)) err.push(dove + 'l’obiettivo è il comandante, ma nessun nemico lo è');
      if (m.obiettivo.tipo === 'raggiungi') {
        if (!passa(m.obiettivo.x, m.obiettivo.y)) err.push(dove + 'il traguardo è su un ostacolo');
        else if (m.partenze.length && passa(...m.partenze[0])) {
          const st = { w, h: m.righe.length, righe: m.righe, unita: [] }, r = cammini(st, { x: m.partenze[0][0], y: m.partenze[0][1], classe: 'campanara', id: '?' }, 999, true);
          if (!r[m.obiettivo.x + ',' + m.obiettivo.y]) err.push(dove + 'il traguardo non si può raggiungere');
        }
      }
    }
    return err;
  }

  return { COSTANTI, STAT, NOMI_STAT, TERRENI, TIPI, ARMI, CLASSI, IA, OBIETTIVI, VINCE, copia, dist, caso, statDi, creaEroe, creaBattaglia, armaBase, arma, attiva, terreno, unitaIn, trova, cammini, raggiungibili, percorso, minaccia, previsione, velocita, attacca, potereCura, cura, bevi, convincibile, parla, attendi, controlla, passa, decidi, esegui, verifica };
});
