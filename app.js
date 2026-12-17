(function () {
  'use strict';
  const E = window.StoryEngine;
  const $ = (id) => document.getElementById(id);
  const LS = window.localStorage;
  const BUILTIN_ID = 'esempio';

  // ---------- Archivio locale ----------
  const store = {
    list() {
      let user = [];
      try { user = JSON.parse(LS.getItem('aaa.stories') || '[]'); } catch (e) { user = []; }
      return [{ id: BUILTIN_ID, source: window.STORIA_ESEMPIO, builtin: true }, ...user];
    },
    get(id) { return this.list().find(s => s.id === id); },
    put(story) {
      const user = this.list().filter(s => !s.builtin && s.id !== story.id);
      user.unshift({ id: story.id, source: story.source, updated: Date.now() });
      LS.setItem('aaa.stories', JSON.stringify(user));
    },
    remove(id) {
      const user = this.list().filter(s => !s.builtin && s.id !== id);
      LS.setItem('aaa.stories', JSON.stringify(user));
      LS.removeItem('aaa.save.' + id);
      LS.removeItem('aaa.endings.' + id);
      LS.removeItem('aaa.seen.' + id);
      LS.removeItem('aaa.slots.' + id);
    },
    // Righe già lette ("scena:indice"), per "Salta".
    seen(id) { try { return new Set(JSON.parse(LS.getItem('aaa.seen.' + id) || '[]')); } catch (e) { return new Set(); } },
    setSeen(id, set) { try { LS.setItem('aaa.seen.' + id, JSON.stringify([...set])); } catch (e) { /* spazio esaurito */ } },
    // Tre posti di salvataggio manuale per storia.
    slots(id) {
      let s = [];
      try { s = JSON.parse(LS.getItem('aaa.slots.' + id) || '[]'); } catch (e) { s = []; }
      return [0, 1, 2].map(i => s[i] || null);
    },
    setSlot(id, i, data) {
      const s = this.slots(id);
      s[i] = data;
      LS.setItem('aaa.slots.' + id, JSON.stringify(s));
    },
    save(id) { try { return JSON.parse(LS.getItem('aaa.save.' + id)); } catch (e) { return null; } },
    setSave(id, data) {
      if (data) LS.setItem('aaa.save.' + id, JSON.stringify(data));
      else LS.removeItem('aaa.save.' + id);
    },
    endings(id) { try { return JSON.parse(LS.getItem('aaa.endings.' + id) || '[]'); } catch (e) { return []; } },
    addEnding(id, endingId) {
      const got = this.endings(id);
      if (endingId && !got.includes(endingId)) { got.push(endingId); LS.setItem('aaa.endings.' + id, JSON.stringify(got)); }
    },
  };

  // ---------- Opzioni ----------
  const settings = (() => {
    const def = { speed: 2, auto: 2, size: 17, skipAll: false };
    let s = def;
    try { s = { ...def, ...JSON.parse(LS.getItem('aaa.settings') || '{}') }; } catch (e) { s = def; }
    return s;
  })();
  function saveSettings() { LS.setItem('aaa.settings', JSON.stringify(settings)); applySettings(); }
  function applySettings() { $('player').style.setProperty('--text-size', settings.size + 'px'); }

  // ---------- Immagini (IndexedDB, solo su questo dispositivo) ----------
  const images = (() => {
    let dbp;
    const db = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('aaa', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('images');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    }));
    const range = (story) => IDBKeyRange.bound(story + '/', story + '/\uffff');
    async function run(mode, fn) {
      const d = await db();
      return new Promise((res, rej) => {
        const t = d.transaction('images', mode);
        const req = fn(t.objectStore('images'));
        t.oncomplete = () => res(req && req.result);
        t.onerror = () => rej(t.error);
      });
    }
    return {
      list: (story) => run('readonly', st => st.getAll(range(story))).then(r => (r || []).sort((a, b) => a.name.localeCompare(b.name))),
      put: (story, name, blob) => run('readwrite', st => st.put({ name, blob }, story + '/' + name)),
      del: (story, name) => run('readwrite', st => st.delete(story + '/' + name)),
      delAll: (story) => run('readwrite', st => st.delete(range(story))),
    };
  })();

  // Ridimensiona le immagini grandi per risparmiare spazio (mantiene la trasparenza).
  async function shrink(file, max = 1000) {
    try {
      const bmp = await createImageBitmap(file);
      const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
      if (k === 1 && file.size < 400000) return file;
      const c = document.createElement('canvas');
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      const webp = await new Promise(r => c.toBlob(r, 'image/webp', 0.88));
      if (webp && webp.type === 'image/webp') return webp;
      return await new Promise(r => c.toBlob(r, 'image/png'));
    } catch (e) { return file; }
  }

  const blobToDataUrl = (b) => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
  const dataUrlToBlob = (u) => fetch(u).then(r => r.blob());

  const newId = () => 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  function show(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === screen));
    window.scrollTo(0, 0);
  }

  function el(tag, attrs, ...children) {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    children.flat().forEach(c => n.append(c instanceof Node ? c : document.createTextNode(c)));
    return n;
  }

  // ---------- Libreria ----------
  function renderLibrary() {
    const list = $('story-list');
    list.innerHTML = '';
    for (const entry of store.list()) {
      const { story, errors } = E.parse(entry.source);
      const got = store.endings(entry.id);
      const save = store.save(entry.id);
      const card = el('li', { class: 'story-card' },
        el('h2', {}, story.meta.titolo),
        el('div', { class: 'meta' },
          [story.meta.autore, entry.builtin ? 'esempio' : null,
            `${got.filter(g => story.endings.some(e => e.id === g)).length}/${story.endings.length} finali`,
            errors.length ? `⚠ ${errors.length} errori` : null].filter(Boolean).join(' · ')),
        story.meta.descrizione ? el('p', { class: 'desc' }, story.meta.descrizione) : '',
        el('ul', { class: 'endings' }, story.endings.map(e =>
          el('li', { class: got.includes(e.id) ? 'got' : '' }, got.includes(e.id) ? '★ ' + e.title : '???'))),
        el('div', { class: 'row' },
          save ? el('button', { class: 'primary', onclick: () => startGame(entry.id, false) }, 'Continua') : '',
          el('button', { class: save ? '' : 'primary', onclick: () => startGame(entry.id, true) }, save ? 'Ricomincia' : 'Gioca'),
          el('button', { onclick: () => openEditor(entry.id) }, entry.builtin ? 'Vedi testo' : 'Modifica'),
          el('button', { onclick: () => exportStory(entry) }, 'Esporta'),
          entry.builtin ? '' : el('button', { class: 'danger', onclick: () => {
            if (confirm(`Eliminare "${story.meta.titolo}"? Verranno cancellati anche salvataggi e finali sbloccati.`)) {
              store.remove(entry.id); images.delAll(entry.id).catch(() => {}); renderLibrary();
            }
          } }, 'Elimina')),
      );
      list.append(card);
    }
  }

  async function exportStory(entry) {
    const { story } = E.parse(entry.source);
    const base = (story.meta.titolo || 'storia').replace(/[^\p{L}\p{N}]+/gu, '_');
    const imgs = entry.builtin ? [] : await images.list(entry.id).catch(() => []);
    let blob, name;
    if (imgs.length) {
      // Con immagini: un unico file .json che contiene testo e immagini.
      const immagini = {};
      for (const i of imgs) immagini[i.name] = await blobToDataUrl(i.blob);
      blob = new Blob([JSON.stringify({ formato: 'atlas-storia', versione: 1, source: entry.source, immagini })], { type: 'application/json' });
      name = base + '.json';
    } else {
      blob = new Blob([entry.source], { type: 'text/plain;charset=utf-8' });
      name = base + '.txt';
    }
    const url = URL.createObjectURL(blob);
    const a = el('a', { href: url, download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  $('btn-new').onclick = () => {
    const id = newId();
    store.put({ id, source: 'titolo: Nuova storia\nautore: \nvariabili: \npersonaggi: \n\n=== inizio\nScrivi qui la prima scena.\n* Prima scelta -> fine_a\n* Seconda scelta -> fine_b\n\n=== fine_a\nFINE: Finale A\n\n=== fine_b\nFINE: Finale B\n' });
    openEditor(id);
  };
  $('btn-import-file').onclick = () => $('file-input').click();
  $('file-input').onchange = async (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    let text = await file.text();
    let bundle = null;
    try { bundle = JSON.parse(text); } catch (e) { bundle = null; }
    if (bundle && bundle.formato === 'atlas-storia') {
      const id = newId();
      store.put({ id, source: bundle.source || '' });
      for (const [n, u] of Object.entries(bundle.immagini || {})) {
        try { await images.put(id, n, await dataUrlToBlob(u)); } catch (e) { /* immagine non valida */ }
      }
      ev.target.value = '';
      openEditor(id);
      return;
    }
    if (!/^\s*(titolo:|===)/m.test(text)) {
      // Testo semplice: ogni riga "----" apre un nuovo capitolo.
      // File di soli dialoghi: lo trasforma in una storia lineare modificabile.
      text = `titolo: ${file.name.replace(/\.[^.]+$/, '')}\n\n` + E.linearImport(text, 'capitolo');
    }
    const id = newId();
    store.put({ id, source: text });
    ev.target.value = '';
    openEditor(id);
  };

  // ---------- Editor ----------
  const ed = { id: null, dirty: false, fromPlayer: false };

  function openEditor(id) {
    const entry = store.get(id);
    ed.id = id; ed.dirty = false;
    $('ed-text').value = entry.source;
    $('ed-text').readOnly = !!entry.builtin;
    $('ed-save').textContent = entry.builtin ? 'Crea una copia' : 'Salva';
    $('ed-title').textContent = E.parse(entry.source).story.meta.titolo;
    $('ed-status').innerHTML = '';
    show('editor');
  }

  function saveEditor() {
    const entry = store.get(ed.id);
    const source = $('ed-text').value;
    if (entry.builtin) {
      const id = newId();
      store.put({ id, source: source.replace(/^titolo:\s*(.*)$/m, 'titolo: $1 (copia)') });
      openEditor(id);
      return;
    }
    store.put({ id: ed.id, source });
    ed.dirty = false;
    $('ed-title').textContent = E.parse(source).story.meta.titolo;
  }

  function checkEditor(showOk) {
    const { story, errors } = E.parse($('ed-text').value);
    const box = $('ed-status');
    box.innerHTML = '';
    if (!errors.length) {
      if (!showOk) return true;
      box.append(el('div', { class: 'ok' },
        `✓ Nessun errore · ${story.order.length} scene · ${story.endings.length} finali`));
      // Avvisi: scene e finali che nessun percorso raggiunge (non bloccano la prova).
      const { unreachable, unreachableEndings } = E.analyze(story);
      unreachable.forEach(id => box.append(el('div', { class: 'warn', onclick: () => goToLine(story.scenes[id].line) },
        `Riga ${story.scenes[id].line}: ⚠ la scena "${id}" non si raggiunge da nessun percorso`)));
      if (unreachableEndings.length) box.append(el('div', { class: 'warn' },
        `⚠ Finali impossibili da sbloccare: ${unreachableEndings.join(', ')}`));
      return true;
    }
    errors.forEach(e => box.append(el('div', { class: 'err', onclick: () => goToLine(e.line) },
      (e.line ? `Riga ${e.line}: ` : '') + e.msg)));
    return false;
  }

  function goToLine(n) {
    const ta = $('ed-text');
    const lines = ta.value.split('\n');
    const start = lines.slice(0, Math.max(0, n - 1)).join('\n').length + (n > 1 ? 1 : 0);
    ta.focus();
    ta.setSelectionRange(start, start + (lines[n - 1] || '').length);
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 20;
    ta.scrollTop = Math.max(0, (n - 4) * lh);
  }

  $('ed-text').addEventListener('input', () => { ed.dirty = true; });
  $('ed-save').onclick = () => { saveEditor(); checkEditor(true); };
  $('ed-check').onclick = () => checkEditor(true);
  $('ed-back').onclick = () => {
    if (ed.dirty && !confirm('Ci sono modifiche non salvate. Uscire comunque?')) return;
    renderLibrary(); show('library');
  };
  $('ed-play').onclick = () => {
    const entry = store.get(ed.id);
    if (!entry.builtin) saveEditor();
    if (!checkEditor(false) && !confirm('La storia contiene errori. Provarla comunque?')) return;
    startGame(ed.id, true, true);
  };
  $('ed-help-btn').onclick = () => $('help-dialog').showModal();

  const thumbUrls = [];
  async function renderImages() {
    thumbUrls.splice(0).forEach(u => URL.revokeObjectURL(u));
    const grid = $('img-grid');
    grid.innerHTML = '';
    const list = await images.list(ed.id).catch(() => []);
    $('img-empty').hidden = list.length > 0;
    for (const it of list) {
      const url = URL.createObjectURL(it.blob);
      thumbUrls.push(url);
      grid.append(el('li', {},
        el('img', { src: url, alt: it.name }),
        el('button', { class: 'img-name', title: 'Rinomina', onclick: async () => {
          const n = prompt('Nuovo nome (es. lia, lia_felice, foresta):', it.name);
          const name = n && E.imageName(n);
          if (!name || name === it.name) return;
          await images.put(ed.id, name, it.blob);
          await images.del(ed.id, it.name);
          renderImages();
        } }, it.name),
        el('button', { class: 'img-del danger', 'aria-label': 'Elimina', onclick: async () => {
          if (!confirm(`Eliminare l'immagine "${it.name}"?`)) return;
          await images.del(ed.id, it.name); renderImages();
        } }, '✕')));
    }
  }
  $('ed-images').onclick = () => {
    if (store.get(ed.id).builtin) { alert('La storia di esempio non è modificabile: premi "Crea una copia".'); return; }
    renderImages();
    $('img-dialog').showModal();
  };
  $('img-add').onclick = () => $('img-input').click();
  $('img-input').onchange = async (ev) => {
    for (const f of ev.target.files) {
      await images.put(ed.id, E.imageName(f.name), await shrink(f));
    }
    ev.target.value = '';
    renderImages();
  };
  $('ed-paste').onclick = () => {
    if ($('ed-text').readOnly) { alert('La storia di esempio non è modificabile: premi "Crea una copia".'); return; }
    $('paste-text').value = '';
    $('paste-dialog').showModal();
  };
  $('paste-dialog').addEventListener('close', () => {
    if ($('paste-dialog').returnValue !== 'ok') return;
    const text = $('paste-text').value;
    if (!text.trim()) return;
    const ta = $('ed-text');
    ta.value = ta.value.replace(/\s*$/, '') + '\n\n' + E.linearImport(text, $('paste-name').value) + '\n';
    ed.dirty = true;
    ta.scrollTop = ta.scrollHeight;
    checkEditor(true);
  });

  // ---------- Gioco ----------
  const game = {
    id: null, story: null, state: null, history: [], log: [], step: null, typing: null,
    fromEditor: false, urls: {}, blobUrls: [], mode: null, timer: null, seen: new Set(), seenTimer: null,
  };

  async function loadGameImages(id) {
    game.blobUrls.splice(0).forEach(u => URL.revokeObjectURL(u));
    const urls = { ...game.story.images };
    const list = store.get(id).builtin ? [] : await images.list(id).catch(() => []);
    for (const it of list) { const u = URL.createObjectURL(it.blob); game.blobUrls.push(u); urls[it.name] = u; }
    game.urls = urls;
  }

  async function startGame(id, fresh, fromEditor) {
    const entry = store.get(id);
    setMode(null);
    game.id = id;
    game.fromEditor = !!fromEditor;
    game.story = E.parse(entry.source).story;
    game.seen = store.seen(id);
    const saved = fresh ? null : store.save(id);
    if (saved && game.story.scenes[saved.state.scene]) {
      game.state = saved.state; game.history = saved.history || []; game.log = saved.log || [];
    } else {
      game.state = E.newState(game.story); game.history = []; game.log = [];
    }
    $('pl-title').textContent = game.story.meta.titolo;
    $('pl-ending').classList.add('hidden');
    $('player').classList.remove('ui-hidden');
    setPortrait('pl-left', null); setPortrait('pl-right', null);
    await loadGameImages(id);
    show('player');
    render();
  }

  function persist() {
    store.setSave(game.id, { state: game.state, history: game.history.slice(-100), log: game.log.slice(-150) });
  }

  // Ogni passo in avanti salva lo stato precedente (per ↶) e una riga di cronologia.
  function record(entry) {
    game.history.push(JSON.parse(JSON.stringify(game.state)));
    if (game.history.length > 200) game.history.shift();
    game.log.push(entry);
    if (game.log.length > 300) game.log.shift();
  }

  function markSeen(key) {
    if (game.seen.has(key)) return true;
    game.seen.add(key);
    clearTimeout(game.seenTimer);
    const id = game.id, set = game.seen;
    game.seenTimer = setTimeout(() => store.setSeen(id, set), 800);
    return false;
  }

  // Modalità: null, 'skip' (salta le righe lette) o 'auto' (avanza da sola).
  function setMode(mode) {
    clearTimeout(game.timer); game.timer = null;
    game.mode = mode;
    document.querySelectorAll('#pl-quick [data-q]').forEach(b =>
      b.classList.toggle('on', (b.dataset.q === 'skip' && mode === 'skip') || (b.dataset.q === 'auto' && mode === 'auto')));
  }

  function schedule(ms) {
    clearTimeout(game.timer);
    game.timer = setTimeout(() => { game.timer = null; advance(true); }, ms);
  }

  function setBackground() {
    const sc = game.story.scenes[game.state.scene];
    let bg = (sc && sc.background) || '#1d2b3a';
    const named = game.urls[E.imageName(bg)];
    if (named) bg = named;
    if (/^(https?:|data:|blob:)/.test(bg)) bg = `center / cover no-repeat url("${bg.replace(/"/g, '%22')}")`;
    $('pl-bg').style.background = bg;
  }

  function typeText(text, instant) {
    clearInterval(game.typing);
    const node = $('pl-text');
    const chars = Array.from(text);
    game.fullText = text;
    const per = Number(settings.speed);
    if (instant || !per) { game.typing = null; finishTyping(); return; }
    let i = 0;
    node.textContent = '';
    $('pl-next').classList.add('hidden');
    game.typing = setInterval(() => {
      i += per;
      node.textContent = chars.slice(0, i).join('');
      if (i >= chars.length) finishTyping();
    }, 22);
  }

  function finishTyping() {
    clearInterval(game.typing);
    game.typing = null;
    $('pl-text').textContent = game.fullText || '';
    if (game.step && game.step.kind === 'text') {
      $('pl-next').classList.remove('hidden');
      // Auto: aspetta in proporzione alla lunghezza della battuta.
      if (game.mode === 'auto' && !game.step.item.heading) schedule(settings.auto * 1000 + (game.fullText || '').length * 30);
    }
  }

  function setPortrait(slot, url, active) {
    const img = $(slot);
    img.classList.toggle('dim', !active);
    if (!url) { img.classList.remove('show'); img.dataset.src = ''; return; }
    if (img.dataset.src === url) { img.classList.add('show'); return; }
    img.classList.remove('show');
    img.dataset.src = url;
    img.onload = () => { if (img.dataset.src === url) img.classList.add('show'); };
    img.src = url;
  }

  // Ritratti a sinistra (protagonista) e a destra (interlocutore); chi non parla è in trasparenza.
  function showStage(item) {
    const stage = E.nextStage(game.state.stage, item, game.story.meta.protagonista);
    for (const [slot, name] of [['pl-left', stage.left], ['pl-right', stage.right]]) {
      const speaking = !!name && name === item.speaker;
      const url = name ? E.portraitFor(speaking ? item : { speaker: name }, game.urls) : null;
      setPortrait(slot, url, speaking);
    }
  }

  function showHeading(text) {
    const m = String(text).match(/^(.+?)\s*:\s*(.+)$/);
    $('pl-heading-kicker').textContent = m ? m[1] : '';
    $('pl-heading-title').textContent = m ? m[2] : text;
    const h = $('pl-heading');
    h.classList.add('hidden'); void h.offsetWidth; // riavvia l'animazione
    h.classList.remove('hidden');
  }

  function render() {
    const step = E.step(game.story, game.state);
    game.step = step;
    setBackground();
    const choicesBox = $('pl-choices');
    choicesBox.innerHTML = '';

    if (step.kind === 'text') {
      const seen = markSeen(game.state.scene + ':' + game.state.index);
      const skipping = game.mode === 'skip' && (seen || settings.skipAll);
      if (game.mode === 'skip' && !skipping) setMode(null); // riga nuova: "Salta" si ferma qui
      const heading = !!step.item.heading;
      $('pl-heading').classList.toggle('hidden', !heading);
      $('pl-box').classList.toggle('hidden', heading);
      showStage(step.item);
      if (heading) {
        clearInterval(game.typing); game.typing = null; game.fullText = '';
        game.state.chapter = step.item.text;
        showHeading(step.item.text);
        if (skipping) schedule(250);
        else if (game.mode === 'auto') schedule(2500);
      } else {
        const sp = step.item.speaker || '';
        const speaker = $('pl-speaker');
        speaker.textContent = sp;
        speaker.style.color = game.story.characters[sp] || 'var(--accent)';
        $('pl-text').classList.toggle('narration', !sp);
        typeText(step.item.text, skipping);
        if (skipping) schedule(45);
      }
      persist();
      return;
    }

    $('pl-heading').classList.add('hidden');
    $('pl-box').classList.remove('hidden');

    if (step.kind === 'choices') {
      if (game.mode === 'skip') setMode(null);
      finishTyping();
      $('pl-next').classList.add('hidden');
      step.choices.forEach((c, i) => choicesBox.append(el('button', {
        onclick: (ev) => { ev.stopPropagation(); pick(i); },
      }, el('span', { class: 'num' }, String(i + 1)), c.text)));
      persist();
      return;
    }

    // Finale
    setMode(null);
    finishTyping();
    store.addEnding(game.id, step.item.id);
    store.setSave(game.id, null);
    const got = store.endings(game.id);
    const all = game.story.endings;
    $('end-title').textContent = step.item.title;
    $('end-count').textContent = all.length ? `Finali scoperti: ${all.filter(e => got.includes(e.id)).length} / ${all.length}` : '';
    const list = $('end-list');
    list.innerHTML = '';
    all.forEach(e => list.append(el('li', { class: got.includes(e.id) ? '' : 'locked' },
      got.includes(e.id) ? '★ ' + e.title : '??? ')));
    $('end-load').hidden = !store.slots(game.id).some(Boolean);
    $('pl-ending').classList.remove('hidden');
  }

  function pick(i) {
    const step = game.step;
    if (!step || step.kind !== 'choices' || !step.choices[i]) return;
    record({ choice: step.choices[i].text });
    E.choose(game.state, step.choices[i]);
    render();
  }

  // fromTimer: chiamata da Salta/Auto. Un tocco a mano durante "Salta" la ferma.
  function advance(fromTimer) {
    if (!game.step) return;
    if (!fromTimer && game.mode === 'skip') setMode(null);
    if (!fromTimer) { clearTimeout(game.timer); game.timer = null; }
    if (game.typing) { finishTyping(); return; }
    if (game.step.kind !== 'text') return;
    const it = game.step.item;
    record(it.heading ? { heading: it.text } : { speaker: it.speaker || '', text: it.text });
    game.state.stage = E.nextStage(game.state.stage, it, game.story.meta.protagonista);
    game.state.index++;
    render();
  }

  function undo() {
    if (!game.history.length) return;
    setMode(null);
    game.state = game.history.pop();
    game.log.pop();
    $('pl-ending').classList.add('hidden');
    render();
  }

  function leavePlayer() {
    setMode(null);
    clearInterval(game.typing);
    store.setSeen(game.id, game.seen);
    if (game.fromEditor) show('editor');
    else { renderLibrary(); show('library'); }
  }

  // ---------- Cronologia ----------
  function openHistory() {
    setMode(null);
    const list = $('history-list');
    list.innerHTML = '';
    if (!game.log.length) list.append(el('li', { class: 'muted' }, 'Ancora niente da rileggere.'));
    for (const e of game.log) {
      if (e.heading) { list.append(el('li', { class: 'h-heading' }, e.heading)); continue; }
      if (e.choice) { list.append(el('li', { class: 'h-choice' }, '▸ ' + e.choice)); continue; }
      const who = el('b', {}, e.speaker);
      who.style.color = game.story.characters[e.speaker] || 'var(--accent)';
      list.append(el('li', { class: e.speaker ? '' : 'h-narr' }, e.speaker ? [who, ' ', e.text] : e.text));
    }
    $('history-dialog').showModal();
    list.scrollTop = list.scrollHeight;
  }

  // ---------- Salvataggi ----------
  function describe(state) {
    const sc = game.story.scenes[state.scene];
    const it = sc && sc.items[state.index];
    const line = it && it.text ? (it.speaker ? it.speaker + ': ' : '') + it.text : '';
    return { chapter: state.chapter || '', line: line.length > 90 ? line.slice(0, 88) + '…' : line };
  }

  function renderSaves() {
    const list = $('saves-list');
    list.innerHTML = '';
    const inGame = !$('pl-ending').classList.contains('hidden') ? false : !!game.step;
    store.slots(game.id).forEach((s, i) => {
      const info = s ? [el('div', { class: 'slot-chapter' }, s.chapter || 'Senza capitolo'),
        el('div', { class: 'slot-line' }, s.line || ''),
        el('div', { class: 'slot-when' }, new Date(s.when).toLocaleString())] : [el('div', { class: 'slot-empty' }, 'Vuoto')];
      list.append(el('li', {},
        el('div', { class: 'slot-n' }, String(i + 1)),
        el('div', { class: 'slot-info' }, info),
        el('div', { class: 'slot-btns' },
          inGame ? el('button', { type: 'button', onclick: () => {
            if (s && !confirm(`Sovrascrivere il salvataggio ${i + 1}?`)) return;
            store.setSlot(game.id, i, { state: JSON.parse(JSON.stringify(game.state)), log: game.log.slice(-150), when: Date.now(), ...describe(game.state) });
            renderSaves();
          } }, 'Salva qui') : '',
          s ? el('button', { type: 'button', class: 'primary', onclick: () => loadSlot(i) }, 'Carica') : '')));
    });
  }

  function loadSlot(i) {
    const s = store.slots(game.id)[i];
    if (!s || !game.story.scenes[s.state.scene]) { alert('Questo salvataggio non corrisponde più alla storia.'); return; }
    setMode(null);
    game.state = JSON.parse(JSON.stringify(s.state));
    game.history = [];
    game.log = (s.log || []).slice();
    $('pl-ending').classList.add('hidden');
    $('saves-dialog').close();
    render();
  }

  function openSaves() { setMode(null); renderSaves(); $('saves-dialog').showModal(); }

  // ---------- Opzioni ----------
  function openSettings() {
    setMode(null);
    $('set-speed').value = String(settings.speed);
    $('set-auto').value = String(settings.auto);
    $('set-auto-val').textContent = settings.auto + ' s';
    $('set-size').value = String(settings.size);
    $('set-skipall').checked = !!settings.skipAll;
    $('settings-dialog').showModal();
  }
  $('set-speed').onchange = (e) => { settings.speed = Number(e.target.value); saveSettings(); };
  $('set-auto').oninput = (e) => { settings.auto = Number(e.target.value); $('set-auto-val').textContent = settings.auto + ' s'; saveSettings(); };
  $('set-size').onchange = (e) => { settings.size = Number(e.target.value); saveSettings(); };
  $('set-skipall').onchange = (e) => { settings.skipAll = e.target.checked; saveSettings(); };

  // ---------- Comandi ----------
  function toggleHide(force) {
    const p = $('player');
    p.classList.toggle('ui-hidden', force);
    if (p.classList.contains('ui-hidden')) setMode(null);
  }

  function quick(q) {
    if (q === 'history') openHistory();
    else if (q === 'skip') { setMode(game.mode === 'skip' ? null : 'skip'); if (game.mode) advance(true); }
    else if (q === 'auto') { setMode(game.mode === 'auto' ? null : 'auto'); if (game.mode && !game.typing) schedule(700); }
    else if (q === 'saves') openSaves();
    else if (q === 'settings') openSettings();
    else if (q === 'hide') toggleHide(true);
  }

  $('pl-quick').addEventListener('click', (ev) => {
    ev.stopPropagation();
    const b = ev.target.closest('[data-q]');
    if (b) quick(b.dataset.q);
  });
  $('pl-stage').addEventListener('click', () => {
    if ($('player').classList.contains('ui-hidden')) { toggleHide(false); return; }
    advance();
  });
  $('pl-stage').addEventListener('wheel', (ev) => { if (ev.deltaY < 0 && game.log.length) openHistory(); }, { passive: true });
  document.addEventListener('keydown', (ev) => {
    if (!$('player').classList.contains('active') || document.querySelector('dialog[open]')) return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if ($('player').classList.contains('ui-hidden')) { ev.preventDefault(); toggleHide(false); return; }
    const k = ev.key.toLowerCase();
    if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); advance(); }
    else if (ev.key === 'Backspace') { ev.preventDefault(); undo(); }
    else if (/^[1-9]$/.test(ev.key)) pick(Number(ev.key) - 1);
    else if (k === 'l') openHistory();
    else if (k === 's') quick('skip');
    else if (k === 'a') quick('auto');
    else if (k === 'h') toggleHide(true);
  });

  $('pl-undo').onclick = (ev) => { ev.stopPropagation(); undo(); };
  $('pl-menu').onclick = (ev) => { ev.stopPropagation(); leavePlayer(); };
  $('end-restart').onclick = () => startGame(game.id, true, game.fromEditor);
  $('end-load').onclick = openSaves;
  $('end-library').onclick = leavePlayer;
  window.addEventListener('pagehide', () => { if (game.id) store.setSeen(game.id, game.seen); });

  // ---------- Avvio ----------
  applySettings();
  renderLibrary();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
