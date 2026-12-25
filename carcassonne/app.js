{
const C = window.CARCA, L = window.LOGICA, K = 'carca-stato';
const $ = s => document.querySelector(s);
const h = x => String(x ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const SCHEDE = [['partita', 'Partita'], ['regole', 'Regole'], ['punti', 'Punti'], ['scatole', 'Scatole']];
const TIPI = [['strada', 'Strada'], ['citta', 'Città'], ['monastero', 'Monastero o giardino'], ['campo', 'Campo'], ['fienile', 'Fienile', 'abb-fien'], ['oro', 'Lingotti', 'oro'], ['altro', 'Altro']];

let S, salvo = true;
try { const t = localStorage.getItem(K); S = t ? L.leggiBackup(t) : L.statoIniziale(); }
catch (e) {
  // Dati illeggibili: se ne tiene una copia prima di ripartire.
  try { const t = localStorage.getItem(K); if (t) localStorage.setItem(K + '-rotto', t); } catch (_) { salvo = false; }
  S = L.statoIniziale();
}
const U = { sch: 'partita', cerca: '', fase: '', tutte: false, scat: S.collezioni[0].id, conferma: '', calc: { tipo: 'strada', n: 3, completa: true, g: [] } };

function salva() { try { localStorage.setItem(K, JSON.stringify(S)); salvo = true; } catch (e) { salvo = false; } }
function toast(t) {
  $('#toast')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<div id="toast" role="status">${h(t)}</div>`);
  setTimeout(() => $('#toast')?.remove(), 2600);
}
const meeple = c => `<svg class="meeple" viewBox="0 0 24 24" aria-hidden="true"><path fill="${C.COLORI[c][1]}" d="M12 2a4 4 0 0 0-3.8 5.2C5 8.300 1.500 10 1.500 12c0 1.500 3 2 5.500 2-1 3-3.500 5-3.500 7 0 .7.500 1 1.200 1h5.300c1 0 1-3 2-3s1 3 2 3h5.300c.7 0 1.200-.3 1.200-1 0-2-2.500-4-3.500-7 2.500 0 5.500-.5 5.500-2 0-2-3.500-3.700-6.700-4.800A4 4 0 0 0 12 2z"/></svg>`;
const ck = (a, id, on, t, extra = '') => `<label class="ck"><input type="checkbox" data-a="${a}" data-id="${h(id)}" id="${h(a + '-' + id)}" ${on ? 'checked' : ''}><span>${t}</span>${extra}</label>`;
const tn = n => n ? `<small>${n} tessere</small>` : '';
// Pulsante che chiede conferma al secondo tocco.
const sicuro = (a, id, t) => `<button class="no" data-a="${a}" data-id="${h(id)}" data-sicuro="1">${U.conferma === a + id ? 'Tocca ancora per confermare' : t}</button>`;

const viste = {
  partita() {
    const P = S.partita, R = L.riepilogo(S), on = new Set(P.moduli), disp = L.disponibili(S);
    const prep = L.attivi(S).flatMap(d => d.moduli.flatMap(m => m.regole.filter(r => r[0] === 'prep').map(r => r[1])));
    return `<h2>Chi gioca</h2>
    ${P.gioc.map(g => `<div class="g"><input id="nome-${h(g.id)}" data-c="nome" data-id="${h(g.id)}" value="${h(g.nome)}" aria-label="Nome" maxlength="30">
      <button data-a="colore" data-id="${h(g.id)}" aria-label="Colore ${C.COLORI[g.col][0]}, tocca per cambiare">${meeple(g.col)}</button>
      ${sicuro('viagioc', g.id, 'Togli')}</div>`).join('')}
    ${P.gioc.length < 6 ? '<button data-a="piugioc">Aggiungi giocatore</button>' : ''}
    <h2>Sul tavolo</h2>
    ${S.collezioni.length > 1 ? `<div class="riga"><span class="soft">Scatole usate:</span>${S.collezioni.map(c => `<button data-a="col" data-id="${h(c.id)}" aria-pressed="${P.col.includes(c.id)}">${h(c.nome)}</button>`).join('')}</div>` : ''}
    <div class="num"><div><b>${R.tess}</b>tessere nel mazzo</div><div><b>${R.aTesta}</b>turni circa a testa</div></div>
    ${L.avvisi(S).map(a => `<p class="avv">${h(a)}</p>`).join('')}
    <div class="riga"><span class="soft">Scegli a caso:</span><button data-a="caso" data-id="110">Corta</button><button data-a="caso" data-id="150">Media</button><button data-a="caso" data-id="220">Lunga</button><button data-a="solobase">Solo base</button></div>
    ${disp.length ? disp.map(({ esp, moduli }) => {
      const n = moduli.filter(m => on.has(m.id)).length;
      return `<div class="esp">${ck('esp', esp.id, n === moduli.length, h(esp.nome) + (n && n < moduli.length ? ' (in parte)' : ''), tn(moduli.reduce((t, m) => t + (m.tess || 0), 0)))}
      ${moduli.length > 1 ? `<div class="sub">${moduli.map(m => ck('mod', m.id, on.has(m.id), h(m.nome), tn(m.tess))).join('')}</div>` : ''}</div>`;
    }).join('') : '<p>Nessuna espansione nelle scatole scelte. Aggiungile in «Scatole».</p>'}
    <h2>Da preparare</h2>
    <div class="cols"><div><h3>A ogni giocatore</h3><ul>${R.giocatore.map(x => `<li>${x[0]} ${h(x[1])}</li>`).join('')}</ul></div>
    <div><h3>Al centro</h3><ul><li>${R.tess} tessere mescolate</li>${R.comuni.map(x => `<li>${x[0]} ${h(x[1])}</li>`).join('')}</ul></div></div>
    <h3>Passi</h3><ul>${prep.map(t => `<li>${h(t)}</li>`).join('')}</ul>
    <button class="pri" data-a="vai" data-id="regole">Regole di questa partita</button>`;
  },

  regole() {
    return `<h2>${U.tutte ? 'Tutte le regole' : 'Regole di questa partita'}</h2>
    <input id="cerca" type="search" placeholder="Cerca: drago, locanda, parità…" aria-label="Cerca nelle regole" value="${h(U.cerca)}">
    <div class="riga"><button data-a="fase" data-id="" aria-pressed="${!U.fase}">Tutto</button>${Object.entries(C.FASI).map(([k, t]) => `<button data-a="fase" data-id="${k}" aria-pressed="${U.fase === k}">${t}</button>`).join('')}</div>
    ${ck('tutte', '', U.tutte, 'Mostra anche le espansioni non in gioco')}
    <div id="elenco">${elenco()}</div>`;
  },

  punti() {
    const P = S.partita, c = U.calc, on = new Set(L.attivi(S).flatMap(d => d.moduli.map(m => m.id)));
    const tipi = TIPI.filter(t => !t[2] || on.has(t[2]));
    if (!tipi.some(t => t[0] === c.tipo)) c.tipo = 'strada';
    const ord = [...P.gioc].sort((a, b) => L.totale(S, b.id) - L.totale(S, a.id));
    const o = (k, t, mod) => !mod || on.has(mod) ? ck('opz', k, c[k], t) : '';
    const num = (k, t) => `<label>${t}<input id="calc-${k}" data-n="${k}" type="number" inputmode="numeric" value="${h(c[k] ?? 0)}"></label>`;
    const campi = {
      strada: () => num('n', 'Tessere') + o('completa', 'Completa') + o('locanda', 'Con locanda', 'loc-tess') + o('mago', 'Con mago', 'mago') + o('strega', 'Con strega', 'mago'),
      citta: () => num('n', 'Tessere') + num('stemmi', 'Stemmi') + o('completa', 'Completa') + o('cattedrale', 'Con cattedrale', 'loc-tess') + o('mago', 'Con mago', 'mago') + o('strega', 'Con strega', 'mago'),
      monastero: () => o('completa', 'Completo') + (c.completa ? (on.has('pec-tess') ? num('vigne', 'Vigne intorno') : '') : num('n', 'Tessere intorno (0–8)')),
      campo: () => num('n', 'Città complete') + (on.has('pon-cast') ? num('castelli', 'Castelli') : '') + o('maiale', 'Con il tuo maiale', 'mer-maiale'),
      fienile: () => num('n', 'Città complete') + (on.has('pon-cast') ? num('castelli', 'Castelli') : ''),
      oro: () => num('n', 'Lingotti'),
      altro: () => num('n', 'Punti (anche negativi)') + `<label>Motivo<input id="motivo" data-n="motivo" maxlength="40" value="${h(c.motivo || '')}" placeholder="Merci, re, riscatto…"></label>`
    };
    return `<h2>Punti</h2>
    ${ord.map(g => `<div class="punti">${meeple(g.col)}<span>${h(g.nome)}</span><b>${L.totale(S, g.id)}</b></div>`).join('')}
    <div class="box"><h3 style="margin-top:0">Aggiungi punti</h3>
      <div class="riga">${tipi.map(t => `<button data-a="tipo" data-id="${t[0]}" aria-pressed="${c.tipo === t[0]}">${t[1]}</button>`).join('')}</div>
      ${campi[c.tipo]()}
      <p>Chi li prende (in parità, più di uno)</p>
      <div class="riga">${P.gioc.map(g => `<button data-a="chi" data-id="${h(g.id)}" aria-pressed="${c.g.includes(g.id)}">${meeple(g.col)} ${h(g.nome)}</button>`).join('')}</div>
      <div class="riga"><span class="ris" id="ris">${calcola()} punti</span><button class="pri" data-a="segna">Segna</button></div>
    </div>
    <h2>Mosse segnate</h2>
    ${P.log.length ? [...P.log].reverse().map((r, i) => `<div class="punti"><span>${h(r.che)}: ${r.p} a ${h(r.g.map(id => P.gioc.find(g => g.id === id)?.nome).filter(Boolean).join(', ') || 'chi non gioca più')}</span><button class="no" style="margin-left:auto" data-a="vialog" data-id="${P.log.length - 1 - i}">Togli</button></div>`).join('') : '<p class="soft">Ancora nessuna.</p>'}
    <div class="riga">${sicuro('azzera', '', 'Nuova partita: azzera i punti')}</div>`;
  },

  scatole() {
    const c = S.collezioni.find(x => x.id === U.scat) || S.collezioni[0]; U.scat = c.id;
    const gruppi = [...new Set(L.catalogo(S).map(e => e.gruppo))];
    return `<h2>Le vostre scatole</h2>
    <div class="riga">${S.collezioni.map(x => `<button data-a="scat" data-id="${h(x.id)}" aria-pressed="${x.id === c.id}">${h(x.nome)}</button>`).join('')}<button data-a="piucol">Nuova collezione</button></div>
    <label>Nome della collezione<input id="nomecol" data-c="nomecol" value="${h(c.nome)}" maxlength="40"></label>
    ${gruppi.map(g => `<h3>${h({ 'Big Box': 'Dentro la Big Box 2017' }[g] || g)}</h3>${L.catalogo(S).filter(e => e.gruppo === g).map(e => {
      const p = c.poss[e.id];
      return `<div class="esp">${ck('ho', e.id, !!p, h(e.nome))}${p ? `<div class="sub">
        <select data-c="ed" data-id="${h(e.id)}" id="ed-${h(e.id)}" aria-label="Edizione di ${h(e.nome)}">${Object.entries(C.EDIZIONI).map(([k, t]) => `<option value="${k}" ${p.ed === k ? 'selected' : ''}>${t}</option>`).join('')}</select>
        ${e.moduli.length > 1 ? e.moduli.map(m => ck('parte', m.id, !p.via.includes(m.id), h(m.nome)).replace('data-a', `data-e="${h(e.id)}" data-a`)).join('') : ''}
        ${g === 'Aggiunte da te' ? sicuro('viaextra', e.id, 'Elimina questa espansione') : ''}</div>` : ''}</div>`;
    }).join('')}`).join('')}
    <details><summary>Aggiungi un'espansione che manca</summary>
      <label>Nome<input id="x-nome" maxlength="60"></label>
      <label>Tessere nel mazzo<input id="x-tess" type="number" inputmode="numeric" min="0" value="0"></label>
      <label>Pezzi per giocatore, separati da virgola<input id="x-pezzi" placeholder="1 mongolfiera, 2 gettoni"></label>
      <label>Regole, una per riga<textarea id="x-reg"></textarea></label>
      <div class="riga"><button class="pri" data-a="piuextra">Aggiungi</button></div></details>
    <details><summary>Copia di sicurezza e altri telefoni</summary>
      <p class="soft">I dati stanno solo su questo dispositivo. Copia il testo e incollalo nell'app su un altro telefono per portarli lì.</p>
      <textarea id="backup" aria-label="Testo della copia"></textarea>
      <div class="riga"><button data-a="copia">Copia i miei dati</button>${sicuro('ripristina', '', 'Carica il testo incollato')}</div></details>
    <div class="riga">${S.collezioni.length > 1 ? sicuro('viacol', c.id, 'Elimina questa collezione') : ''}</div>`;
  }
};

function elenco() {
  const q = U.cerca.trim().toLowerCase();
  const fonte = U.tutte ? L.catalogo(S).map(esp => ({ esp, eds: [], moduli: esp.moduli })) : L.attivi(S);
  const out = fonte.map(({ esp, eds, moduli }) => {
    const titolo = esp.nome.toLowerCase().includes(q);
    const righe = moduli.map(m => {
      const r = m.regole.filter(([f, t]) => (!U.fase || f === U.fase) && (!q || titolo || (m.nome + ' ' + t).toLowerCase().includes(q)));
      return r.length ? `${moduli.length > 1 ? `<h3>${h(m.nome)}</h3>` : ''}<ul>${r.map(([f, t]) => `<li>${h(t)}${U.fase ? '' : ` <small>${h(C.FASI[f] || '')}</small>`}</li>`).join('')}</ul>` : '';
    }).join('');
    const nota = S.note[esp.id] || '';
    if (!righe && !(q && nota.toLowerCase().includes(q))) return '';
    return `<details ${q || U.fase || fonte.length < 9 ? 'open' : ''}><summary>${h(esp.nome)}</summary>${righe}
      ${esp.dubbi ? `<p class="dub">Da ricontrollare. ${h(esp.dubbi)}</p>` : ''}
      ${eds.filter(e => C.NOTE_ED[e]).map(e => `<p class="dub">${h(C.NOTE_ED[e])}</p>`).join('')}
      <label class="soft">Regole di casa e appunti<textarea data-c="nota" data-id="${h(esp.id)}" id="nota-${h(esp.id)}">${h(nota)}</textarea></label></details>`;
  }).join('');
  const inc = U.tutte || U.fase ? [] : L.incroci(S).filter(t => t.toLowerCase().includes(q));
  return (inc.length ? `<div class="box"><h3 style="margin-top:0">Quando si incrociano</h3><ul>${inc.map(t => `<li>${h(t)}</li>`).join('')}</ul></div>` : '') + (out || '<p>Nessuna regola trovata.</p>');
}

function calcola() { return L.punti(U.calc.tipo, U.calc); }

function disegna() {
  const n = L.attivi(S).filter(d => d.esp.id !== 'base').length, f = document.activeElement?.id;
  $('#sotto').textContent = salvo ? `${S.partita.gioc.length} giocatori, ${L.riepilogo(S).tess} tessere, ${n} ${n === 1 ? 'espansione' : 'espansioni'} in gioco` : 'Attenzione: questo browser non salva i dati';
  $('#nav').innerHTML = SCHEDE.map(([k, t]) => `<button data-a="vai" data-id="${k}" ${U.sch === k ? 'aria-current="page"' : ''}>${t}</button>`).join('');
  const aperti = [...document.querySelectorAll('main details')].map(d => d.open), y = scrollY, stessa = disegna.sch === U.sch;
  $('#main').innerHTML = viste[U.sch]();
  if (stessa && U.sch === 'scatole') document.querySelectorAll('main details').forEach((d, i) => { d.open = !!aperti[i]; });
  if (stessa) { scrollTo(0, y); if (f) document.getElementById(f)?.focus({ preventScroll: true }); } else if (disegna.sch) scrollTo(0, 0);
  disegna.sch = U.sch;
}

const togli = (a, x) => { const i = a.indexOf(x); i < 0 ? a.push(x) : a.splice(i, 1); };
const col = () => S.collezioni.find(c => c.id === U.scat);
const azioni = {
  vai: id => { U.sch = id; },
  piugioc() {
    const usati = S.partita.gioc.map(g => g.col), c = C.COLORI.findIndex((_, i) => !usati.includes(i));
    S.partita.gioc.push({ id: L.nuovoId(), nome: 'Giocatore ' + (S.partita.gioc.length + 1), col: Math.max(0, c) });
  },
  viagioc: id => { S.partita.gioc = S.partita.gioc.filter(g => g.id !== id); U.calc.g = U.calc.g.filter(g => g !== id); },
  colore(id) {
    const g = S.partita.gioc.find(x => x.id === id), usati = S.partita.gioc.filter(x => x !== g).map(x => x.col);
    do g.col = (g.col + 1) % C.COLORI.length; while (usati.includes(g.col));
  },
  col: id => togli(S.partita.col, id),
  esp(id, el) {
    const m = L.disponibili(S).find(d => d.esp.id === id).moduli.map(x => x.id);
    S.partita.moduli = S.partita.moduli.filter(x => !m.includes(x)).concat(el.checked ? m : []);
  },
  mod: id => togli(S.partita.moduli, id),
  caso: id => { S.partita.moduli = L.aCaso(S, +id); },
  solobase: () => { S.partita.moduli = ['base']; },
  fase: id => { U.fase = id; },
  tutte: (id, el) => { U.tutte = el.checked; },
  tipo: id => { U.calc = { tipo: id, n: U.calc.n, completa: U.calc.completa, g: U.calc.g }; },
  opz: (id, el) => { U.calc[id] = el.checked; if (el.checked && id === 'mago') U.calc.strega = false; if (el.checked && id === 'strega') U.calc.mago = false; },
  chi: id => togli(U.calc.g, id),
  segna() {
    const c = U.calc;
    if (!c.g.length) return toast('Scegli chi prende i punti');
    const che = c.tipo === 'altro' ? (c.motivo || 'Altro') : TIPI.find(t => t[0] === c.tipo)[1];
    S.partita.log.push({ g: [...c.g], p: calcola(), che });
    toast('Segnato'); U.calc = { tipo: c.tipo, n: c.n, completa: c.completa, g: [] };
  },
  vialog: id => { S.partita.log.splice(+id, 1); },
  azzera: () => { S.partita.log = []; },
  scat: id => { U.scat = id; },
  piucol() { const c = { id: L.nuovoId(), nome: 'Nuova collezione', poss: {} }; S.collezioni.push(c); U.scat = c.id; },
  viacol(id) {
    S.collezioni = S.collezioni.filter(c => c.id !== id); S.partita.col = S.partita.col.filter(c => c !== id);
    if (!S.partita.col.length) S.partita.col = [S.collezioni[0].id];
  },
  ho(id, el) { if (el.checked) col().poss[id] = { ed: L.catalogo(S).find(e => e.id === id).ed || 'c2', via: [] }; else delete col().poss[id]; },
  parte: (id, el) => togli(col().poss[el.dataset.e].via, id),
  piuextra() {
    const nome = $('#x-nome').value.trim(); if (!nome) return toast('Scrivi il nome');
    const id = 'x' + L.nuovoId(), pezzi = $('#x-pezzi').value.split(',').map(t => t.trim()).filter(Boolean).map(t => { const m = t.match(/^(\d+)\s+(.+)/); return m ? [+m[1], m[2]] : [1, t]; });
    S.extra.push({ id, nome, gruppo: 'Aggiunte da te', moduli: [{ id: id + 'm', nome, tess: Math.max(0, +$('#x-tess').value | 0), g: pezzi, regole: $('#x-reg').value.split('\n').map(t => t.trim()).filter(Boolean).map(t => ['tessera', t]) }] });
    col().poss[id] = { ed: 'c2', via: [] }; toast('Aggiunta a ' + col().nome);
    ['nome', 'pezzi', 'reg'].forEach(k => { $('#x-' + k).value = ''; });
  },
  viaextra(id) { S.extra = S.extra.filter(e => e.id !== id); S.collezioni.forEach(c => delete c.poss[id]); },
  copia() {
    const b = $('#backup'); b.value = JSON.stringify(S);
    const mano = () => { b.focus(); b.select(); toast('Seleziona il testo e copialo'); };
    navigator.clipboard ? navigator.clipboard.writeText(b.value).then(() => toast('Copiato'), mano) : mano();
    return false;
  },
  ripristina() {
    try { S = L.leggiBackup($('#backup').value); U.calc.g = []; toast('Dati caricati'); }
    catch (e) { toast('Questo testo non è una copia valida'); return false; }
  }
};

addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.type === 'checkbox') return;
  const { a, id } = b.dataset;
  if (b.dataset.sicuro && U.conferma !== a + id) {
    U.conferma = a + id;
    document.querySelectorAll('[data-sicuro]').forEach(x => { if (x.dataset.t) { x.textContent = x.dataset.t; } });
    b.dataset.t = b.textContent; b.textContent = 'Tocca ancora per confermare'; return;
  }
  U.conferma = '';
  if (azioni[a](id, b) !== false) { salva(); disegna(); }
});
addEventListener('change', e => {
  const t = e.target, { a, c, id } = t.dataset;
  if (a && t.type === 'checkbox') { azioni[a](id, t); salva(); disegna(); }
  if (c === 'ed') { col().poss[id].ed = t.value; salva(); disegna(); }
});
addEventListener('input', e => {
  const t = e.target, { c, n, id } = t.dataset;
  if (t.id === 'cerca') { U.cerca = t.value; $('#elenco').innerHTML = elenco(); }
  if (n) { U.calc[n] = n === 'motivo' ? t.value : (parseInt(t.value, 10) || 0); $('#ris').textContent = calcola() + ' punti'; }
  if (c === 'nome') S.partita.gioc.find(g => g.id === id).nome = t.value;
  if (c === 'nomecol') { col().nome = t.value; const b = document.querySelector('[data-a=scat][aria-pressed=true]'); if (b) b.textContent = t.value; }
  if (c === 'nota') S.note[id] = t.value;
  if (c) salva();
});
salva(); disegna();
if ('serviceWorker' in navigator && location.hostname.endsWith('github.io')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
