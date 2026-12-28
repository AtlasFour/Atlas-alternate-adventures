// Disegni fatti dal codice: la campana del titolo, le icone a tratto, gli ornamenti a penna, la grana della carta.
// Il mondo e i personaggi sono a pixel; carta, scritte e icone sono nette. Niente file esterni: funziona anche aprendo index.html dal disco.
(function (root) {
  'use strict';
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  // ---- La campana: il profilo è una curva, l'ombra gira come su un vaso. «piega» la fa pendere di qualche punto.
  const CAMP = { w: 47, h: 58 };
  function campana(g, cx, y0, piega, cifra) {
    const P = (x, y, k) => { g.fillStyle = k; g.fillRect(Math.round(x), Math.round(y), 1, 1); }, alt = 35, top = y0 + 9;
    const mezza = v => v < .12 ? 7 + 5 * Math.sqrt(v / .12) : v < .7 ? 12 + 3 * ((v - .12) / .58) : 15 + 8.5 * Math.pow((v - .7) / .3, 1.6); // spalla, fianco, labbro
    const sposta = y => Math.round(piega * (y - y0) / CAMP.h * 1.0);
    const toni = ['#fff3c0', '#ffd772', '#eeb04a', '#d08a34', '#a9642a', '#7c4322', '#572c1c'];
    // batacchio: pende in ritardo, dall'altra parte
    const bx = cx + Math.round(piega * 1.6); g.fillStyle = '#1d0f1c'; g.fillRect(bx - 3, top + alt - 2, 7, 9); g.fillStyle = '#6b3a20'; g.fillRect(bx - 2, top + alt - 1, 5, 7); g.fillStyle = '#c9843a'; g.fillRect(bx - 2, top + alt, 2, 4); g.fillStyle = '#f2c060'; g.fillRect(bx - 1, top + alt + 1, 1, 2);
    for (let y = -1; y <= alt; y++) {
      const v = Math.max(0, Math.min(1, y / (alt - 1))), r = Math.round(mezza(v)), dx = sposta(top + y);
      for (let x = -r - 1; x <= r + 1; x++) {
        const bordo = y < 0 || y >= alt || Math.abs(x) > r; let k = '#1d0f1c';
        if (!bordo) { const u = (x + r) / (2 * r); let i = u < .1 ? 3 : u < .2 ? 1 : u < .3 ? 0 : u < .46 ? 1 : u < .64 ? 2 : u < .8 ? 3 : u < .92 ? 4 : 5;
          if ((x + y) % 2 && (u > .44 && u < .5 || u > .62 && u < .68 || u > .78 && u < .84)) i++;
          if (v > .93) i = Math.max(0, i - 1); if (y === Math.round(alt * .2) || y === Math.round(alt * .2) + 2 || y === Math.round(alt * .8)) i = Math.min(6, i + 2); if (y === Math.round(alt * .8) + 1) i = Math.max(0, i - 1);
          if (y === alt - 1) i = Math.min(6, i + 2); k = toni[i]; }
        P(cx + x + dx, top + y, k);
      }
    }
    // la cifra incisa: IX, la nona
    if (cifra) { const yy = top + Math.round(alt * .42), dx = sposta(yy + 4), k = '#572c1c', l = '#ffe9a0'; const riga = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(cx + dx + x, yy + y, w, h); };
      riga(-6, 0, 2, 9, k); riga(-7, 0, 4, 1, k); riga(-7, 8, 4, 1, k); for (let i = 0; i < 9; i++) { riga(-1 + Math.round(i * .75), i, 2, 1, k); riga(5 - Math.round(i * .75), i, 2, 1, k); } riga(-2, 0, 3, 1, k); riga(4, 0, 4, 1, k); riga(-2, 8, 3, 1, k); riga(4, 8, 4, 1, k);
      riga(-4, 1, 1, 7, l); }
    // maniglie e ceppo di legno con le staffe di ferro
    g.fillStyle = '#1d0f1c'; g.fillRect(cx - 5, y0 + 4, 10, 6); g.fillStyle = '#a9642a'; g.fillRect(cx - 4, y0 + 5, 8, 4); g.fillStyle = '#572c1c'; g.fillRect(cx - 2, y0 + 6, 4, 3); g.fillStyle = '#eeb04a'; g.fillRect(cx - 4, y0 + 5, 2, 1);
    g.fillStyle = '#1d0f1c'; g.fillRect(cx - 19, y0 - 1, 38, 8); g.fillStyle = '#6a3d22'; g.fillRect(cx - 18, y0, 36, 6); g.fillStyle = '#8f5a30'; g.fillRect(cx - 18, y0, 36, 2); g.fillStyle = '#4a2817'; g.fillRect(cx - 18, y0 + 5, 36, 1);
    for (const x of [-13, 10]) { g.fillStyle = '#2a2030'; g.fillRect(cx + x, y0 - 1, 4, 8); g.fillStyle = '#8d8a96'; g.fillRect(cx + x + 1, y0, 1, 6); }
  }

  // ---- Bruma: una striscia di nebbia a puntini che si ripete senza giunta, da far scorrere piano.
  function nebbia(seme) {
    const W = 192, H = 30, c = tela(W, H), g = c.getContext('2d'), k = 2 * Math.PI / W, s = seme || 0;
    // strisce orizzontali: ogni riga accende i tratti dove l'onda è alta, più fitte verso il centro
    for (let y = 0; y < H; y++) { const cuore = 1 - Math.abs(y - H / 2) / (H / 2), soglia = 1.25 - cuore * 1.5;
      for (let x = 0; x < W; x++) { const v = Math.sin(x * k * 2 + s + y * .21) + Math.sin(x * k * 5 + s * 2 - y * .37) * .6 + Math.sin(x * k * 11 + y * 1.7 + s * 3) * .35;
        if (v > soglia) { g.fillStyle = v > soglia + .7 ? 'rgba(255,236,224,.3)' : 'rgba(226,190,206,.17)'; g.fillRect(x, y, 1, 1); } } }
    c.className = 'nebbia'; c.setAttribute('aria-hidden', 'true'); return c;
  }

  // ---- Icone a tratto, 24×24, nette a ogni misura. Il colore è quello del testo.
  const ICONE = {
    campana: '<path d="M12 3v2M6 17c1.5-1.5 1.8-3 1.8-6A4.2 4.2 0 0 1 12 6.6 4.200 4.200 0 0 1 16.200 11c0 3 .3 4.500 1.800 6zM10.300 19.500a1.900 1.900 0 0 0 3.400 0"/>',
    libro: '<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500V19"/>',
    partite: '<path d="M6 4h12v16l-6-4-6 4z"/>', stella: '<path d="m12 4 2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800L7 19l1.100-5.500L4 9.700 9.600 9z"/>',
    opzioni: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="17" r="2"/>',
    occhio: '<path d="M2.500 12S6 5.800 12 5.800 21.500 12 21.500 12 18 18.200 12 18.200 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.600"/>', menu: '<path d="M5 7.500h14M5 12h14M5 16.500h14"/>',
    clessidra: '<path d="M7 3.500h10M7 20.500h10M8 3.500c0 5 3 6 4 8.500 1-2.500 4-3.500 4-8.500M8 20.500c0-5 3-6 4-8.500 1 2.500 4 3.500 4 8.500"/>',
    spada: '<path d="M19.500 4.500 9 15M19.500 4.500l-4.200.5L7 13.200 10.800 17l8.200-8.300zM5 13l6 6M7.500 16.500 4 20"/>', scudo: '<path d="M12 3.500 19 6v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z"/>',
    lancia: '<path d="M4 20 14.500 9.500M20 4l-1.500 6-4-.5-.5-4z"/>', ascia: '<path d="M6 20.500 15 5M9.500 6.500c3-3.500 7-3.500 9.500-1.500-.3 3.500-1.500 6.500-5 8-.5-2.500-2-4-4.500-6.500z"/>', arco: '<path d="M6 4c9 1 13 5 14 14M6 4l14 14M4 20l9.500-9.500M4 20l.5-3.500M4 20l3.500-.5"/>',
    magia: '<path d="M11 5c.7 4.600 3.400 7.300 8 8-4.600.7-7.300 3.400-8 8-.7-4.600-3.400-7.300-8-8 4.600-.7 7.300-3.400 8-8zM19 2.500v5M16.500 5h5"/>', artigli: '<path d="M6 4c1.500 5 1.500 10-1 16M12 4c1.500 5 1.500 10-1 16M18 4c1.500 5 1.500 10-1 16"/>', cura: '<path d="M19.500 4.500C10 4 5 8 5 13c0 3 2 5 5 5 6 0 9.500-5 9.500-13.500zM4 20.500C7 15 10 12 14.500 9.500"/>',
    attesa: '<path d="M9 6v12M15 6v12"/>', indietro: '<path d="M9.500 6 4.500 11l5 5M4.500 11H15a4.500 4.500 0 0 1 0 9h-3"/>', pozione: '<path d="M9.500 3.500h5M10.500 3.500v5L6.200 16a3 3 0 0 0 2.700 4.500h6.200a3 3 0 0 0 2.700-4.500l-4.300-7.500v-5M8 14h8"/>',
    parla: '<path d="M4.500 5.500h15v10h-8l-4 4v-4h-3z"/>', piede: '<path d="M8 4v8.500c0 1.500-2 2-2 4V20h13v-2c0-2.500-5-2-5-5.500V4z"/>', avanti: '<path d="M8 5.500v13l10-6.500z"/>', prossimo: '<path d="m7 5 6.500 7L7 19M17.500 5v14"/>', bandiera: '<path d="M6 21V4M6 5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',
    squadra: '<circle cx="9" cy="8.500" r="3"/><path d="M3.500 19c0-4 2-6 5.500-6s5.500 2 5.500 6M15 6a3 3 0 0 1 1 5.500M17 13.500c2.500.5 3.700 2.500 3.700 5.500"/>', casa: '<path d="M4 11.500 12 5l8 6.500M6.500 10v9h11v-9M10 19v-5h4v5"/>', info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.500v.2"/>',
    // i pegni, uno per uno
    guanto: '<path d="M8 20.500v-5L5 11.500c-1-1.500.8-2.800 2-1.500l1.500 1.500V5.500a1.300 1.300 0 0 1 2.600 0V4.500a1.300 1.300 0 0 1 2.600 0v1a1.300 1.300 0 0 1 2.600 0V7a1.200 1.200 0 0 1 2.400 0v7c0 2-1.200 3-1.200 4v2.500zM8 17.500h9.500"/>',
    sasso: '<path d="M4 15c0-5 4-8.500 8.500-8.500S20 9.500 20 13.500 16.500 19 12 19s-8-1-8-4zM8.500 12c1-1.500 2.500-2.300 4-2.400"/>',
    dente: '<path d="M6 5c4 1.500 8 1.500 12 0 .5 6-2 11.500-7 15.500C10.500 16 7 12 6 5zM8 8.500c3 .8 6 .8 9 0"/>',
    dado: '<path d="M12 3.500 19.500 7.500v9L12 20.500 4.500 16.500v-9zM4.500 7.500 12 11.500l7.500-4M12 11.500v9"/><path d="M8 12.500v.2M8 15.500v.2M15.500 14.500v.2M12 7.400v.2"/>',
    laccio: '<path d="M12 10C8 4 3.500 6 5 9s5 2 7 1c2 1 5.500 2 7-1s-3-5-7 1zM12 10l-4.500 10M12 10l4.500 10"/>',
    medaglia: '<path d="M8 3.500 12 10l4-6.500"/><circle cx="12" cy="15" r="5.300"/><path d="m10 13 4 4M14 13l-4 4"/>',
    bottone: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="5.500"/><path d="M10.300 10.300v.2M13.700 10.300v.2M10.300 13.700v.2M13.700 13.700v.2"/>',
    scaglia: '<path d="M12 4c5 0 7.500 2 7.500 5 0 5-3.500 8.500-7.500 11-4-2.500-7.500-6-7.500-11 0-3 2.500-5 7.500-5zM12 4v16M8 6.500c-.5 4 1 8 4 11M16 6.500c.5 4-1 8-4 11"/>',
    specchietto: '<circle cx="12" cy="9" r="5.500"/><path d="M12 14.500v6M9.500 20.500h5M9.500 9.500 12 7"/>',
    campanello: '<path d="M7 15c1.200-1.200 1.300-2.500 1.300-4.500a3.700 3.700 0 0 1 7.400 0c0 2 .1 3.300 1.300 4.500zM12 4.500v2M10.500 17.500h3M4.500 19.500l15-15"/>',
    suole: '<path d="M8.500 3.500c3 0 4 3 3.500 6-.3 2 .5 3 .5 5.500 0 3-1.500 5.500-3.800 5.500S5.500 18 5.500 15.500c0-2 .3-3.500 0-6-.4-3 .5-6 3-6zM16 7.500h4M16.500 12H20M16 16.500h4"/>',
    fune: '<ellipse cx="11" cy="8" rx="6.500" ry="3.200"/><path d="M4.500 8v7c0 1.800 2.900 3.200 6.500 3.200s6.500-1.400 6.500-3.200V8M4.500 11.500c0 1.800 2.900 3.200 6.500 3.200s6.500-1.400 6.500-3.200M17.500 15c1 0 2.500 1.500 2.500 5"/>',
    mantello: '<path d="M9 4h6l1.500 3c2 4 3 8.500 3 13H4.500c0-4.500 1-9 3-13zM9 4c.5 2 5.500 2 6 0M12 6v14M8 11l-1 9M16 11l1 9"/>',
    fischietto: '<circle cx="9" cy="14.500" r="5"/><path d="M9 9.500h11.500v4h-6.700M9 14.500v.2M15 4v2M18.500 4.500l-1 1.700M11.500 4.500l1 1.700"/>',
    nastro: '<circle cx="12" cy="9" r="5"/><circle cx="12" cy="9" r="2"/><path d="m9 13-2.500 7.500L10 19l1.500 1.500M15 13l2.500 7.500L14 19l-1.500 1.500"/>',
    tazza: '<path d="M5 8.500h3l1.500 2 1.800-2H16V14a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.500a2.500 2.500 0 0 1 0 5H16M8.500 5.500c0-1 1-1 1-2M12.500 5.500c0-1 1-1 1-2"/>',
    quaderno: '<path d="M7 4h12v16H7zM7 4v16M4.500 7h4M4.500 12h4M4.500 17h4M11 8.500h5.500M11 12h5.500M11 15.500h3.500"/>',
    lanterna: '<path d="M9.500 6.500h5l1.500 3v8H8v-8zM10 6.500a2 2 0 0 1 4 0M6.500 20h11M7.500 17.500h9V20M12 11c1.500 1.800 1.300 3.800 0 3.800s-1.500-2 0-3.800z"/>',
    // i pegni presi ai capi
    gettone: '<circle cx="12" cy="12" r="8"/><path d="M6 14.500 18 9.500M8.500 10v5M15.500 8.500v5"/>',
    sperone: '<path d="M4 6c0 7 4 9.500 9 9.500M8 5c0 5 2 7 5.500 7M13.500 12v3.500"/><path d="m17.500 10 .9 2.300 2.300-.9-.9 2.400 2 1.200-2.300 1 .5 2.300-2.200-.8-1.300 2-1-2.200-2.200.5"/>',
    piccone: '<path d="M4 9c4-5 11-6 16-1-4-1.500-7-1.500-9.500 0M13 6.500 7 20.500l2.500 0 5.500-13"/>',
    rovo: '<path d="M5 20C8 14 9 9 17 4M7.500 15.500 4 14M10 11 6.500 8.500M9 13.500l4 1.500M12.500 8l4.500 2M14.500 6l-1.500-2.500"/>',
    tizzone: '<path d="M5 20.500 13 12l2.500 2.500-8.500 8zM15 12c-2.500-3 .5-4.500 0-8.500 3 1.500 5 4 4.500 6.500-.3 2-2 3-4 3"/>',
    borchia: '<path d="M12 3.500 19 6v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z"/><circle cx="12" cy="11" r="2.600"/><path d="M8 8v.2M16 8v.2M8.500 14.500v.2M15.500 14.500v.2"/>',
    sigillo: '<path d="M12 3.500c2 0 2.300 1.300 4 1.700s2.600 1.300 2.800 3 1.200 2.600.7 4.300-1.700 2.200-2.500 3.700-2.800 2-5 2-4-.5-5-2-2.200-2-2.500-3.700.5-2.600.7-4.300 1.100-2.600 2.800-3S10 3.500 12 3.500z"/><path d="M8.500 13.500V9l2 1.500L12 8.500l1.500 2 2-1.500v4.500z"/>',
    canto: '<path d="M6 3.500h9l3.500 3.500v13.500H6zM15 3.500V7h3.500M11 16V10.500l4-1V15"/><circle cx="10" cy="16" r="1"/><circle cx="14" cy="15" r="1"/>',
    penna: '<path d="M20 3.500C12 4 7.500 8.500 7 16l-3 4.500M7 16c6 .5 11.500-3 13-12.500M8 13.500l6-5M4 20.500h9"/>',
    fazzoletto: '<path d="M4 6h16c-1 5-4 9-8 11-4-2-7-6-8-11zM10.500 17 8 21M13.500 17l2.500 4M9 6l-1.500 5.500M15 6l1.500 5.500M12 6v5"/>',
    batacchio: '<circle cx="12" cy="5" r="1.700"/><path d="M11.200 6.700 10.500 14M12.800 6.700l.7 7.300"/><circle cx="12" cy="17" r="3.300"/>',
    // i pegni di coppia
    cinghia: '<path d="M12 3.500 19 6v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM8 5.200v11.500M16 5.200v11.500"/>',
    foglia: '<path d="M4 16c0-4 4-6.500 8.500-6.500S20 12 20 15s-3.500 4.500-8 4.500-8-.5-8-3.500zM12 9.500c-1-3 1-6 6-6 0 4-2.500 6.500-6 6zM12 9.500l3-3"/>',
    chiave: '<circle cx="8" cy="8" r="4"/><path d="m11 11 8.500 8.500M16 16l2.500-2.500M13.500 13.500l2-2"/>',
    benda: '<path d="M4 9.500 9.500 12 4 14.500M20 9.500 14.500 12l5.500 2.500M9.500 9.500h5v5h-5zM10 14.500 7.500 20M14 14.500l2.500 5.500"/>',
    campanaccio: '<path d="M8.500 8h7l2 10h-11zM10 8c0-4 4-4 4 0M12 18v2.500M6.500 15h11"/>',
    pugno: '<path d="M7 12V8.500a1.500 1.500 0 0 1 3 0V8a1.500 1.500 0 0 1 3 0v.5a1.500 1.500 0 0 1 3 0V10a1.500 1.500 0 0 1 2.500 1v3c0 3.500-2 6-5.500 6s-6-2-6-5zM7 12h4.500a1.500 1.500 0 0 1 0 3H10M3 5l1.500 1.500M8 2.500l.5 2M14 2.500l-.5 2"/>',
    pigna: '<path d="M12 3v3M12 6c4 1 6 4.500 5.500 8.500C17 18.500 14.500 21 12 21s-5-2.500-5.500-6.500C6 10.500 8 7 12 6zM8 9.500l8 6M16 9.500l-8 6M6.800 13.500l7 5.500M17.200 13.500l-7 5.500"/>',
    diapason: '<path d="M8 3v8a4 4 0 0 0 8 0V3M12 15v5M10.500 21h3M4.500 5v5M19.500 5v5"/>',
    fibbia: '<path d="M5 6h14v12H5zM8.500 9.500h7v5h-7zM2.500 12h12"/>',
    gavetta: '<path d="M5 11h14v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM5 11c0-6 14-6 14 0M9 3.500c0 1-1 1-1 2M15 3.500c0 1-1 1-1 2"/>',
    tondo: '<circle cx="12" cy="12" r="8"/><path d="M10 9.500v.2M14 9.500v.2M8.500 14c2 2.500 5 2.500 7 0"/>',
    scheggia: '<path d="M7 4.500 14 3l4 6-3 11-8-3.500zM14 3l-3 7 4 10M11 10l-4 6.500"/>',
    fiore: '<circle cx="12" cy="8.500" r="2"/><path d="M12 6.500c-2-4 2-4 0 0M14 8c4-2.500 4 1.500 0 .8M13 10.300c3 3-1 4-1.200.2M10.900 10.300c-3 3-4-1 -.8-1.300M10 8c-4-2.500-2-5 .8-1.200M12 10.500v10M12 16c2.500-2.500 4.500-1.500 5-1-1 2-3 2-5 1"/>',
    ricevuta: '<path d="M6.500 3.500h11v17l-2.200-1.500-2.200 1.500-2.200-1.500-2.200 1.500-2.200-1.500zM9.500 8h5M9.500 11.500h5"/><circle cx="12" cy="15" r="1"/>',
    rocchetto: '<path d="M7 4h10M7 20h10M8.500 4v3.500h7V4M8.500 20v-3.500h7V20M7.500 7.500h9v9h-9zM7.500 10.500l9-1.500M7.500 13.500l9-1.500M16.500 14c3 0 3.500 3 3.500 6"/>',
    vasetto: '<path d="M8 4.500h7M8.500 4.500c.5 3-3.500 5-3 9.500.3 3.500 2.500 5.500 3 5.500h6.500c1.500-1 4-3.500 3-7-.8-3-3-4-3-8M9 11c-.8 1.500-1 3-.5 4.500"/>',
    multa: '<path d="M5 4h6l-1.500 3.500L12 11l-2 3.500L11.500 20H5zM14 4h5v16h-4.500L13 14.500l2-3.500-2.500-3.500z"/>',
    lampada: '<path d="M3 13c4-2 14-2 18 0M3 16c4-2 14-2 18 0M12 4v1.500M6.500 5.500l1 1.200M17.500 5.500l-1 1.200"/><circle cx="12" cy="11.500" r="3.500"/>',
    cucchiaio: '<path d="M15 3.500c3 0 4.500 2.500 4 5s-3 4.500-5.500 3.800S10.500 9 11.500 6.500 13.500 3.500 15 3.500zM12.500 11.500 4.500 20.500"/>',
    giacca: '<path d="M9 4 5 6.500 3.500 13H7v7.500h10V13h3.500L19 6.500 15 4c-1 2-5 2-6 0zM12 6v14.500M14 11v.2M14 14.500v.2"/>',
    borsa: '<path d="M9 8.500C5 12 4.500 20 12 20s7-8 3-11.500zM8.500 8.500h7M9 8.500 8 4.500c2.500 1 5.500 1 8 0l-1 4"/>',
    cuore: '<path d="M12 19.500C6 15.500 4 12.500 4 9.500a4 4 0 0 1 8-1.200 4 4 0 0 1 8 1.200c0 3-2 6-8 10z"/>', piu: '<path d="M12 5v14M5 12h14"/>', meno: '<path d="M5 12h14"/>', rileggi: '<path d="M6 4h12v16H6zM9 8.500h6M9 12h6M9 15.500h4"/>',
  };
  const NS = 'http://www.w3.org/2000/svg';
  function svg(vista, dentro, classe) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', vista); s.setAttribute('class', classe || ''); s.setAttribute('aria-hidden', 'true'); s.innerHTML = dentro; return s; }
  const icona = (nome, classe) => svg('0 0 24 24', ICONE[nome] || '', 'ico ' + (classe || ''));
  // Campanella piccola, per gli elenchi. Spenta = finale non ancora trovato.
  const sonaglio = spenta => icona('campana', 'sonaglio' + (spenta ? ' spenta' : ''));

  // ---- Ornamenti a penna. Il tralcio è un'onda che si spegne, con un ricciolo di qua e uno di là; ogni ricciolo si stringe a spirale.
  const n1 = v => v.toFixed(1);
  function tralcio() {
    const onda = x => 17 + 4.5 * Math.sin(x / 13.5) * (1 - x / 150), punti = [], pal = []; for (let x = 0; x <= 96; x += 3) punti.push(`${n1(x)} ${n1(onda(x))}`); let d = 'M' + punti.join('L');
    [[8, -1, 7], [24, 1, 7.4], [40, -1, 6.6], [56, 1, 6], [71, -1, 5], [84, 1, 4]].forEach(([x, su, r]) => { let a = Math.atan2(onda(x + 2) - onda(x), 2), px = x, py = onda(x); d += `M${n1(px)} ${n1(py)}`; for (let i = 0; i < 26; i++) { const s = r * .3 * Math.pow(.945, i); px += Math.cos(a) * s; py += Math.sin(a) * s; a += su * .33; d += `L${n1(px)} ${n1(py)}`; } pal.push([px, py, r * .13 + .35]); });
    pal.push([99, onda(96), 1.3]); return svg('0 0 102 34', `<path d="${d}"/>` + pal.map(([x, y, r]) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="currentColor" stroke="none"/>`).join(''), 'tralcio');
  }
  // Fregio: due riccioli che si guardano, con un rombo in mezzo.
  function fregio(classe) {
    const mezzo = `<path d="M80 9 84 14 80 19 76 14z" fill="currentColor"/>`, ala = `<path d="M70 14C56 6 48 22 34 14S12 9 4 14M70 14c-6 6-14 6-14 0s7-5 8-1M34 14c4-6 10-7 11-2s-5 5-6 1M34 14c-4 6-10 7-11 2s5-5 6-1"/><circle cx="4" cy="14" r="1.600" fill="currentColor"/>`;
    return svg('0 0 160 28', `${ala}<g transform="matrix(-1 0 0 1 160 0)">${ala}</g>${mezzo}`, 'fregio ' + (classe || ''));
  }
  // L'angolo della cornice di pagina: si gira con lo stile per gli altri tre.
  const angolo = classe => svg('0 0 60 60', '<path d="M4 58V24C4 11 11 4 24 4h34M9 58V27c0-11 7-18 18-18h31M9 30c10 0 12-6 12-9s-3-5-5.500-4-2 5 1 5M30 9c0 10-6 12-9 12"/><circle cx="21" cy="21" r="2.200" fill="currentColor" stroke="none"/>', 'angolo ' + classe);
  const cornice = () => { const c = document.createElement('div'); c.className = 'cornice'; c.setAttribute('aria-hidden', 'true'); c.append(...['so', 'se', 'no', 'ne'].map(angolo)); return c; };
  // Carta: fibre e macchioline appena visibili, sempre le stesse.
  function grana() {
    const n = 180, c = tela(n, n), g = c.getContext('2d'); const caso = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }; g.lineCap = 'round';
    for (let i = 0; i < 190; i++) { const x = 8 + caso(i) * (n - 16), y = 8 + caso(i + 500) * (n - 16), a = caso(i + 900) * 6.3, l = 2 + caso(i + 300) * 6; g.strokeStyle = i % 3 ? 'rgba(120,84,40,.07)' : 'rgba(255,255,255,.22)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + 1, y + Math.sin(a) * l * .5 - 1, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(110,70,30,.1)'; g.beginPath(); g.arc(8 + caso(i + 40) * (n - 16), 8 + caso(i + 77) * (n - 16), .5 + caso(i) * .8, 0, 7); g.fill(); }
    return c.toDataURL();
  }
  if (typeof document !== 'undefined') try { document.documentElement.style.setProperty('--grana', `url(${grana()})`); } catch (e) { /* senza grana la carta resta liscia */ }

  // I segni delle classi, pieni, per i bolli sulla mappa e nei fogli.
  const PIENI = { scudo: 'M12 4 18.500 6.300v5.200c0 4.200-2.700 7-6.500 8.500-3.800-1.500-6.500-4.300-6.500-8.500V6.300z', lama: 'M20 4l-5 .7L7.800 12 6 10.200 4.500 11.700l3.200 3.200L4.500 18 6 19.500l3.100-3.200 3.200 3.200 1.500-1.500L12 16.200 19.300 9z', tiro: 'M4 3.500C13 2.500 21.500 11 20.500 20l-2.700-.2C18.200 12.500 11.500 5.800 4.200 6.200zM20.500 3.500l-1.300 6-1.800-1.800L7.200 17.900l-1.100 3-1.600-1.400-1.400-1.600 3-1.100L16.300 6.600l-1.800-1.800z', incanto: 'M12 2.500c.9 5.600 3.900 8.600 9.500 9.500-5.600.9-8.600 3.900-9.500 9.500-.9-5.600-3.900-8.600-9.500-9.500 5.600-.9 8.600-3.900 9.500-9.500z' };

  root.Arte = { nebbia, sonaglio, fregio, cornice, tralcio, icona, campana, PIENI, tela };
})(window);
