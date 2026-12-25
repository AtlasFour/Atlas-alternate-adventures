// Titolo, storia, preparazione e salvataggi: tiene insieme motore delle storie e battaglie.
let camp = null, storia = null, corsa = null; // corsa = la partita in corso, salvata a ogni passo

// Una scena con lo stesso nome di una mappa comincia con quella battaglia.
function leggiStoria(c) {
  const r = E.parse(c.storia);
  for (const id in c.mappe) if (r.story.scenes[id]) r.story.scenes[id].items.unshift({ type: 'text', battaglia: id, text: '', line: r.story.scenes[id].line });
  return r;
}
const salvaCorsa = () => Mem.scrivi('corsa-' + camp.id, corsa) || avviso('Memoria del telefono piena: la partita non è salvata');
const finali = id => Mem.leggi('finali-' + id, []);

function titolo(id) {
  camp = App.campagna(id || (camp && camp.id) || Mem.leggi('ultima', CAMPAGNA.id)) || CAMPAGNA; Mem.scrivi('ultima', camp.id);
  storia = leggiStoria(camp).story; const salvata = Mem.leggi('corsa-' + camp.id, null), f = finali(camp.id);
  const bg = D.sfondo('torre'), c = D.tela(bg.width, bg.height); c.getContext('2d').drawImage(bg, 0, 0); c.className = 'fondale';
  const carta = el('div', { className: 'carta pila', style: 'position:relative' }, el('p', {}, camp.descrizione || ''),
    salvata && btn('Continua', () => { corsa = salvata; riprendi(); }, 'si'),
    btn('Nuova partita', () => salvata ? conferma('Nuova partita?', 'La partita salvata di questa storia viene sostituita.', 'Ricomincia', nuova) : nuova(), salvata ? '' : 'si'),
    el('div', { className: 'due' }, btn('Editor', () => Editor(camp)), btn('Altre storie', scegliCampagna)),
    storia.endings.length > 0 && el('div', { className: 'tenue' }, `Finali trovati: ${f.length} su ${storia.endings.length}`));
  const nodo = App.mostra(el('section', { id: 'titolo', className: 'piena' }, c, el('h1', {}, camp.titolo), el('div', { className: 'fila', 'aria-hidden': 'true' }, camp.eroi.filter(e => !e.cond).slice(0, 5).map(e => Sprite.copia(e))), carta));
  nodo.style.setProperty('--su', carta.offsetHeight + 10 + 'px');
}
function scegliCampagna() {
  foglio('Storie', el('div', { className: 'elenco' }, App.campagne().map(c => el('button', { type: 'button', className: 'voce', onclick: () => { chiudi(); titolo(c.id); } }, Sprite.copia(c.eroi.find(e => e.capo) || c.eroi[0]), el('span', {}, el('b', {}, c.titolo), el('div', { className: 'tenue' }, `${Object.keys(c.mappe).length} battaglie · ${c.id === CAMPAGNA.id ? 'compresa nel gioco' : 'tua'}`))))),
    btn('Importa una storia', () => Editor.importa()), btn('Chiudi', chiudi, 'no'));
}
function nuova() {
  const via = clemente => () => {
    chiudi(); corsa = { stato: E.newState(storia), eroi: {}, persi: [], clemente, battaglia: null, palco: null, seme: Math.random() * 1e9 | 0 }; salvaCorsa(); avanti();
  };
  foglio('Se un compagno cade', el('div', { className: 'pila' }, btn('Si riprende dopo la battaglia', via(true), 'si'), btn('È perso per tutta la storia', via(false))), el('p', { className: 'tenue' }, 'Se cade il capo squadra la battaglia è persa in ogni caso. Hai tre clessidre a battaglia per tornare indietro di una mossa.'));
}
function riprendi() { if (corsa.battaglia) return combattimento(corsa.battaglia); avanti(); }

function avanti() {
  const p = E.step(storia, corsa.stato); salvaCorsa();
  if (p.kind === 'text' && p.item.battaglia) return prepara(p.item.battaglia);
  if (p.kind === 'end') return finale(p.item);
  scena(p);
}
function eroiDisponibili() {
  return camp.eroi.filter(e => (!e.cond || corsa.stato.vars[e.cond.toLowerCase()]) && !corsa.persi.includes(e.id)).map(e => corsa.eroi[e.id] || R.creaEroe(e));
}
const perNome = n => camp.eroi.find(e => e.nome.toLowerCase() === n.toLowerCase()) || Object.values(camp.mappe).flatMap(m => m.nemici).filter(x => x.nome).find(x => x.nome.toLowerCase().split(/\s+/).includes(n.toLowerCase()) || x.nome.toLowerCase() === n.toLowerCase());

function scena(p) {
  const it = p.item || {}, sc = storia.scenes[corsa.stato.scene], nome = sc.background || corsa.sfondo || 'torre'; corsa.sfondo = nome;
  if (p.kind === 'text') corsa.palco = E.nextStage(corsa.palco, it, storia.meta.protagonista);
  const bg = D.sfondo(nome), c = D.tela(bg.width, bg.height); c.getContext('2d').drawImage(bg, 0, 0); c.className = 'fondale';
  const volti = ['left', 'right'].map((l, i) => { const chi = corsa.palco && corsa.palco[l], u = chi && perNome(chi); if (!u) return null; const v = Sprite.volto(u, i === 1); v.className = `volto ${i ? 'dx' : 'sx'}${it.speaker === chi ? '' : ' zitto'}`; return v; });
  const procedi = () => { corsa.stato.index++; avanti(); };
  const barra = el('div', { className: 'barra' }, btn('Titolo', () => titolo()), btn('Squadra', squadra));
  let sotto;
  if (p.kind === 'choices') sotto = el('div', { className: 'scelte' }, p.choices.map(s => btn(s.text, () => { E.choose(corsa.stato, s); avanti(); })));
  else if (!it.heading) sotto = el('div', { className: 'carta testo', role: 'button', tabIndex: 0, 'aria-live': 'polite', onclick: procedi, onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); procedi(); } } }, it.speaker && el('div', { className: 'chi px' }, it.speaker), el('div', {}, it.text));
  const nodo = App.mostra(el('section', { id: 'storia', className: 'piena' }, c, ...volti.filter(Boolean), sotto || '', it.heading && el('button', { type: 'button', className: 'capitolo', style: 'border:0;border-radius:0', onclick: procedi }, ...(t => [t.length > 1 && el('p', {}, t[0]), el('h2', {}, t.slice(1).join(':').trim() || t[0])])(it.text.split(':')), el('p', { style: 'font-size:15px;margin-top:20px' }, 'Tocca per continuare')), barra));
  if (sotto) { nodo.style.setProperty('--su', sotto.offsetHeight + 4 + 'px'); if (p.kind === 'text') sotto.focus({ preventScroll: true }); }
}
function schedaEroe(e, extra) {
  return el('div', { className: 'voce', style: 'border:2px solid var(--riga);border-radius:4px' }, Sprite.copia(e), el('span', {}, el('b', {}, e.nome), el('div', { className: 'tenue' }, `${R.CLASSI[e.classe].nome}, livello ${e.liv} · vita ${e.stat.pv}`), el('div', { className: 'tenue' }, e.armi.map(a => R.ARMI[a].nome).join(', '))), extra || '');
}
function squadra() { foglio('Squadra', el('div', { className: 'elenco' }, eroiDisponibili().map(e => schedaEroe(e))), btn('Chiudi', chiudi, 'si')); }

function prepara(id, prova) {
  const m = camp.mappe[id], tutti = eroiDisponibili(), max = m.partenze.length, scelti = new Set(tutti.sort((a, b) => b.capo - a.capo).slice(0, max).map(e => e.id));
  const via = btn('Comincia', () => { const st = R.creaBattaglia(camp, id, tutti.filter(e => scelti.has(e.id)), { seme: (corsa.seme = (corsa.seme * 31 + 17) | 0) }); corsa.battaglia = st; if (!prova) salvaCorsa(); combattimento(st, prova); }, 'si');
  const conto = el('p', { className: 'tenue' }), agg = () => { conto.textContent = `In campo ${scelti.size} su ${Math.min(max, tutti.length)}`; via.disabled = !scelti.size; }; agg();
  const o = m.obiettivo, mm = D.mappa(m.righe); mm.style.cssText = 'width:112px;border:3px solid #7d6a41;border-radius:4px;align-self:start';
  App.mostra(el('section', { className: 'piena scorri', style: 'background:var(--carta);padding:calc(14px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));align-content:start;gap:12px' },
    el('h2', { style: 'font-size:32px' }, m.nome), el('div', { style: 'display:flex;gap:14px' }, mm, el('div', {}, el('h3', {}, 'Obiettivo'), el('p', {}, o.tipo === 'resisti' ? `Resisti per ${o.turni} turni` : R.OBIETTIVI[o.tipo]), el('h3', {}, 'Nemici'), el('p', {}, `${m.nemici.filter(n => !(n.turno > 1)).length} in campo${m.nemici.some(n => n.turno > 1) ? ', altri in arrivo' : ''}`))),
    conto, el('div', { className: 'elenco' }, tutti.map(e => { const b = el('input', { type: 'checkbox', checked: scelti.has(e.id), disabled: e.capo, 'aria-label': 'Porta ' + e.nome, style: 'width:24px;height:24px;min-height:0', onchange: () => { if (b.checked && scelti.size >= max) { b.checked = false; avviso('Non ci sono altri posti'); } else scelti[b.checked ? 'add' : 'delete'](e.id); agg(); } }); return schedaEroe(e, b); })), via, prova && btn('Torna all’editor', prova)));
}
function combattimento(st, prova) {
  Battaglia(camp, st, (fine, come) => {
    if (come === 'esci') return prova ? prova() : titolo();
    if (come === 'riprova') { const id = st.mappa; corsa.battaglia = null; if (!prova) salvaCorsa(); return prepara(id, prova); }
    if (prova) return prova();
    dopoBattaglia(fine, come === 'sconfitta');
  }, s => { if (!prova) { corsa.battaglia = s; salvaCorsa(); } }, !!prova);
}
function dopoBattaglia(st, persa) {
  const vars = corsa.stato.vars; Object.assign(vars, st.vars, { turni: st.turno, caduti: st.caduti.length });
  for (const u of st.unita) if (u.lato === 'noi' && u.eroe) { corsa.eroi[u.eroe] = { id: u.eroe, eroe: u.eroe, nome: u.nome, classe: u.classe, liv: u.liv, exp: u.exp, stat: u.stat, armi: u.armi, arma: 0, pozioni: 2, sprite: u.sprite, capo: !!(camp.eroi.find(e => e.id === u.eroe) || {}).capo }; }
  for (const id of st.caduti) { vars['caduto_' + id] = 1; const e = camp.eroi.find(x => x.id === id); if (!corsa.clemente && e && !e.capo && !corsa.persi.includes(id)) corsa.persi.push(id); }
  corsa.battaglia = null;
  const m = camp.mappe[st.mappa];
  if (persa && storia.scenes[m.sconfitta]) { corsa.stato.scene = m.sconfitta; corsa.stato.index = 0; } else corsa.stato.index++;
  avanti();
}
function finale(it) {
  const f = finali(camp.id); if (it.id && !f.includes(it.id)) { f.push(it.id); Mem.scrivi('finali-' + camp.id, f); } Mem.togli('corsa-' + camp.id);
  const bg = D.sfondo(corsa.sfondo), c = D.tela(bg.width, bg.height); c.getContext('2d').drawImage(bg, 0, 0); c.className = 'fondale';
  App.mostra(el('section', { className: 'piena', style: 'align-content:end;padding:16px' }, c, el('div', { className: 'carta pila', style: 'position:relative' }, el('p', { className: 'tenue', style: 'margin:0' }, 'Finale'), el('h2', { style: 'font-size:34px' }, it.title), el('ul', { style: 'margin:0;padding-left:20px' }, storia.endings.map(e => el('li', {}, f.includes(e.id) ? e.title : '???'))), btn('Torna al titolo', () => titolo(), 'si'))));
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !self.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
// Aperto da Claude: se la pagina si aggiorna, la partita riparte dal salvataggio sul dispositivo.
titolo();
