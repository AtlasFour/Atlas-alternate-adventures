// Collega le unità alla Forgia dei personaggi (sprite-forge.js).
// `sprite` può essere un codice della Forgia oppure "@nome" per gli aspetti qui sotto.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.Aspetti = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const C = { skin: 9, outline: 0 };
  const SPECIALI = {
    dalia: { species: 'umano', hair: 'coda', beard: 'nessuna', head: 'niente', torso: 'cuoio', shoulders: 'nessuno', cloak: 'lungo', weapon: 'spada', offhand: 'niente', colors: { ...C, skin: 10, hair: 20, eyes: 39, cloth: 37, armor: 11, trim: 17, pants: 1, boots: 14, gloves: 14, belt: 17, cloak: 36, lining: 5, blade: 6, hilt: 17 } },
    bruno: { species: 'umano', hair: 'corti', beard: 'corta', head: 'niente', torso: 'piastre', shoulders: 'tondi', cloak: 'nessuno', weapon: 'lancia', offhand: 'scudo tondo', colors: { ...C, skin: 12, hair: 13, eyes: 0, cloth: 37, armor: 3, trim: 11, pants: 1, boots: 1, gloves: 2, belt: 15, blade: 6, hilt: 15, shield: 37 } },
    tea: { species: 'elfo', hair: 'lunghi', beard: 'nessuna', head: 'niente', torso: 'tunica', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'arco', offhand: 'niente', colors: { ...C, skin: 8, hair: 16, eyes: 34, cloth: 38, armor: 14, trim: 5, pants: 15, boots: 14, gloves: 14, belt: 15, blade: 4, hilt: 15 } },
    orso: { species: 'nano', hair: 'corti', beard: 'lunga', head: 'niente', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'niente', colors: { ...C, skin: 9, hair: 5, eyes: 32, cloth: 5, armor: 37, trim: 36, pants: 14, boots: 14, gloves: 9, belt: 37, hilt: 15, magic: 36 } },
    zeno: { species: 'umano', hair: 'cresta', beard: 'lunga', head: 'niente', torso: 'nudo', shoulders: 'a punte', cloak: 'nessuno', weapon: 'ascia', offhand: 'niente', colors: { ...C, skin: 10, hair: 19, eyes: 0, cloth: 36, armor: 14, trim: 11, pants: 37, boots: 14, gloves: 14, belt: 15, blade: 4, hilt: 15 } },
    selce: { species: 'umano', hair: 'corti', beard: 'nessuna', head: 'cappuccio', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'nessuno', weapon: 'bastone', offhand: 'tomo', colors: { ...C, skin: 12, hair: 0, eyes: 21, cloth: 28, armor: 1, trim: 21, pants: 1, boots: 13, gloves: 12, belt: 21, hilt: 15, magic: 21 } },
    corvino: { species: 'umano', hair: 'lunghi', beard: 'corta', head: 'corona', torso: 'piastre', shoulders: 'a punte', cloak: 'lungo', weapon: 'spadone', offhand: 'niente', colors: { ...C, skin: 8, hair: 0, eyes: 23, cloth: 25, armor: 1, trim: 17, pants: 13, boots: 1, gloves: 1, belt: 17, cloak: 24, lining: 0, blade: 6, hilt: 17 } },
    campanaro: { species: 'scheletro', hair: 'nessuno', beard: 'lunga', head: 'cappuccio', torso: 'veste lunga', shoulders: 'nessuno', cloak: 'strappato', weapon: 'falce', offhand: 'niente', colors: { ...C, skin: 7, hair: 4, eyes: 36, cloth: 2, armor: 2, trim: 36, pants: 1, boots: 1, gloves: 7, belt: 11, cloak: 47, lining: 1, blade: 35, hilt: 13, magic: 36 } },
  };
  const semeDi = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  // Codice della Forgia per un'unità o un personaggio.
  function codice(u, S, R) {
    if (u.sprite && u.sprite[0] === '@' && SPECIALI[u.sprite.slice(1)]) return S.encode(Object.assign(S.random(1), SPECIALI[u.sprite.slice(1)], { colors: Object.assign({}, S.random(1).colors, SPECIALI[u.sprite.slice(1)].colors) }));
    if (u.sprite && u.sprite[0] !== '@') { try { S.decode(u.sprite); return u.sprite; } catch (e) { /* codice rovinato: aspetto di classe */ } }
    const look = R.CLASSI[u.classe].look, w = u.armi && R.ARMI[u.armi[0]], arma = {};
    if (u.classe === 'spettro' && w) arma.weapon = { magia: 'falce', spada: 'spada', lancia: 'lancia' }[w.tipo];
    if (u.classe === 'corazziere' && w && w.tipo === 'ascia') arma.weapon = 'ascia';
    const tema = u.classe === 'lupo' || u.classe === 'spettro' ? 'Culto abissale' : 'Luna rossa';
    return S.encode(S.random(semeDi(u.classe + (u.id || u.nome || '')), Object.assign({}, look, arma), tema));
  }
  return { SPECIALI, codice };
});
