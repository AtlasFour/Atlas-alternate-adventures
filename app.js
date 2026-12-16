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
              store.remove(entry.id); renderLibrary();
            }
          } }, 'Elimina')),
      );
      list.append(card);
    }
  }

  function exportStory(entry) {
    const { story } = E.parse(entry.source);
    const name = (story.meta.titolo || 'storia').replace(/[^\p{L}\p{N}]+/gu, '_') + '.txt';
    const url = URL.createObjectURL(new Blob([entry.source], { type: 'text/plain;charset=utf-8' }));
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
    if (!/^\s*(titolo:|===)/m.test(text)) {
      // File di soli dialoghi: lo trasforma in una storia lineare modificabile.
      text = `titolo: ${file.name.replace(/\.[^.]+$/, '')}\n\n` + E.linearImport(text, 'inizio');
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
      if (showOk) box.append(el('div', { class: 'ok' },
        `✓ Nessun errore · ${story.order.length} scene · ${story.endings.length} finali`));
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
  const game = { id: null, story: null, state: null, history: [], step: null, typing: null, fromEditor: false };

  function startGame(id, fresh, fromEditor) {
    const entry = store.get(id);
    game.id = id;
    game.fromEditor = !!fromEditor;
    game.story = E.parse(entry.source).story;
    const saved = fresh ? null : store.save(id);
    if (saved && game.story.scenes[saved.state.scene]) {
      game.state = saved.state; game.history = saved.history || [];
    } else {
      game.state = E.newState(game.story); game.history = [];
    }
    $('pl-title').textContent = game.story.meta.titolo;
    $('pl-ending').classList.add('hidden');
    show('player');
    render();
  }

  function persist() {
    store.setSave(game.id, { state: game.state, history: game.history.slice(-100) });
  }

  function snapshot() {
    game.history.push(JSON.parse(JSON.stringify(game.state)));
    if (game.history.length > 200) game.history.shift();
  }

  function setBackground() {
    const sc = game.story.scenes[game.state.scene];
    let bg = (sc && sc.background) || '#1d2b3a';
    if (/^(https?:|data:)/.test(bg)) bg = `center / cover no-repeat url("${bg.replace(/"/g, '%22')}")`;
    $('pl-bg').style.background = bg;
  }

  function typeText(text) {
    clearInterval(game.typing);
    const node = $('pl-text');
    const chars = Array.from(text);
    let i = 0;
    node.textContent = '';
    $('pl-next').classList.add('hidden');
    game.typing = setInterval(() => {
      i += 2;
      node.textContent = chars.slice(0, i).join('');
      if (i >= chars.length) finishTyping();
    }, 22);
    game.fullText = text;
  }

  function finishTyping() {
    clearInterval(game.typing);
    game.typing = null;
    $('pl-text').textContent = game.fullText || '';
    if (game.step && game.step.kind === 'text') $('pl-next').classList.remove('hidden');
  }

  function render() {
    const step = E.step(game.story, game.state);
    game.step = step;
    setBackground();
    const choicesBox = $('pl-choices');
    choicesBox.innerHTML = '';

    if (step.kind === 'text') {
      const sp = step.item.speaker || '';
      const speaker = $('pl-speaker');
      speaker.textContent = sp;
      speaker.style.color = game.story.characters[sp] || 'var(--accent)';
      $('pl-text').classList.toggle('narration', !sp);
      typeText(step.item.text);
      persist();
      return;
    }

    if (step.kind === 'choices') {
      finishTyping();
      $('pl-next').classList.add('hidden');
      step.choices.forEach(c => choicesBox.append(el('button', {
        onclick: (ev) => { ev.stopPropagation(); snapshot(); E.choose(game.state, c); render(); },
      }, c.text)));
      persist();
      return;
    }

    // Finale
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
    $('pl-ending').classList.remove('hidden');
  }

  function advance() {
    if (!game.step) return;
    if (game.typing) { finishTyping(); return; }
    if (game.step.kind !== 'text') return;
    snapshot();
    game.state.index++;
    render();
  }

  $('pl-stage').addEventListener('click', advance);
  document.addEventListener('keydown', (ev) => {
    if (!$('player').classList.contains('active')) return;
    if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); advance(); }
    if (ev.key === 'Backspace') undo();
  });

  function undo() {
    if (!game.history.length) return;
    game.state = game.history.pop();
    $('pl-ending').classList.add('hidden');
    render();
  }

  function leavePlayer() {
    clearInterval(game.typing);
    if (game.fromEditor) show('editor');
    else { renderLibrary(); show('library'); }
  }

  $('pl-undo').onclick = (ev) => { ev.stopPropagation(); undo(); };
  $('pl-menu').onclick = (ev) => { ev.stopPropagation(); leavePlayer(); };
  $('end-restart').onclick = () => startGame(game.id, true, game.fromEditor);
  $('end-library').onclick = leavePlayer;

  // ---------- Avvio ----------
  renderLibrary();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
