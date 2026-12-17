// Motore delle storie: legge il formato testuale e gestisce lo stato di gioco.
// Funziona sia nel browser (window.StoryEngine) sia in Node (module.exports).
(function (root) {
  'use strict';

  // Effetti che si possono scrivere con "@": vedi README.
  const EFFECTS = ['trema', 'lampo', 'salta', 'dissolvenza'];

  const HEADER_KEYS = ['titolo', 'autore', 'variabili', 'personaggi', 'descrizione', 'immagini', 'protagonista'];

  function parseValue(raw) {
    const v = String(raw).trim();
    if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
    if (/^(si|sì|vero|true)$/i.test(v)) return 1;
    if (/^(no|falso|false)$/i.test(v)) return 0;
    return v.replace(/^"(.*)"$/, '$1');
  }

  // Condizione: "fiducia >= 2", "chiave", "!chiave", "a > 1 e b == si"
  function parseCondition(src, line, errors) {
    const parts = src.split(/\s+(?:e|and)\s+|\s*&&\s*/i).map(s => s.trim()).filter(Boolean);
    const tests = [];
    for (const p of parts) {
      let m = p.match(/^([\p{L}_][\p{L}\p{N}_]*)\s*(>=|<=|!=|==|=|>|<)\s*(.+)$/u);
      if (m) { tests.push({ v: m[1].toLowerCase(), op: m[2] === '=' ? '==' : m[2], val: parseValue(m[3]) }); continue; }
      m = p.match(/^(!|non\s+)?([\p{L}_][\p{L}\p{N}_]*)$/iu);
      if (m) { tests.push({ v: m[2].toLowerCase(), op: m[1] ? 'falsy' : 'truthy' }); continue; }
      errors.push({ line, msg: `Condizione non valida: "${p}"` });
    }
    return tests;
  }

  function checkCondition(tests, vars) {
    return tests.every(t => {
      const cur = vars[t.v] ?? 0;
      switch (t.op) {
        case 'truthy': return !!cur && cur !== '0';
        case 'falsy': return !cur || cur === '0';
        case '==': return cur == t.val; // eslint-disable-line eqeqeq
        case '!=': return cur != t.val; // eslint-disable-line eqeqeq
        case '>': return Number(cur) > Number(t.val);
        case '<': return Number(cur) < Number(t.val);
        case '>=': return Number(cur) >= Number(t.val);
        case '<=': return Number(cur) <= Number(t.val);
      }
      return false;
    });
  }

  function parseList(raw) {
    // "a=1, b=2" -> {a:'1', b:'2'}
    const out = {};
    raw.split(',').map(s => s.trim()).filter(Boolean).forEach(pair => {
      const i = pair.indexOf('=');
      if (i === -1) out[pair.trim()] = '';
      else out[pair.slice(0, i).trim()] = pair.slice(i + 1).trim();
    });
    return out;
  }

  // Nome di un'immagine: minuscole, spazi -> "_", senza estensione.
  function imageName(s) {
    return String(s).trim().toLowerCase().replace(/\.(png|jpe?g|gif|webp|avif|svg)$/i, '').replace(/[\s-]+/g, '_');
  }

  // Trova l'immagine per un personaggio: prima "nome_espressione", poi "nome".
  // `available` è un oggetto nome -> URL (immagini caricate + intestazione "immagini:").
  function portraitFor(item, available) {
    if (!item || !item.speaker) return null;
    const base = imageName(item.speaker);
    if (item.expr && available[base + '_' + imageName(item.expr)]) return available[base + '_' + imageName(item.expr)];
    return available[base] || null;
  }

  function sceneId(s) {
    return s.trim().toLowerCase().replace(/\s+/g, '_');
  }

  function parse(source) {
    const story = {
      meta: { titolo: 'Senza titolo', autore: '', descrizione: '' },
      vars: {}, characters: {}, images: {}, scenes: {}, order: [], endings: [],
    };
    const errors = [];
    const lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
    let scene = null;
    const gotoRefs = [];

    const ensureScene = (lineNo) => {
      if (!scene) {
        // Testo prima della prima scena: crea una scena "inizio" implicita.
        scene = { id: 'inizio', items: [], line: lineNo };
        story.scenes.inizio = scene;
        story.order.push('inizio');
      }
      return scene;
    };

    lines.forEach((rawLine, idx) => {
      const lineNo = idx + 1;
      const line = rawLine.trim();
      if (!line || line.startsWith('//')) return;

      // Nuova scena
      let m = line.match(/^={2,}\s*(.+?)\s*=*$/);
      if (m) {
        const id = sceneId(m[1]);
        if (story.scenes[id]) errors.push({ line: lineNo, msg: `Scena "${id}" definita due volte` });
        scene = { id, items: [], line: lineNo };
        story.scenes[id] = scene;
        story.order.push(id);
        return;
      }

      // Intestazione (solo prima della prima scena)
      if (!scene) {
        m = line.match(/^([\p{L}]+)\s*:\s*(.*)$/u);
        if (m && HEADER_KEYS.includes(m[1].toLowerCase())) {
          const key = m[1].toLowerCase();
          if (key === 'variabili') {
            const list = parseList(m[2]);
            for (const k in list) story.vars[k.toLowerCase()] = list[k] === '' ? 0 : parseValue(list[k]);
          } else if (key === 'personaggi') {
            Object.assign(story.characters, parseList(m[2]));
          } else if (key === 'immagini') {
            const list = parseList(m[2]);
            for (const k in list) story.images[imageName(k)] = list[k];
          } else {
            story.meta[key] = m[2];
          }
          return;
        }
      }

      const sc = ensureScene(lineNo);

      // Sfondo della scena
      m = line.match(/^sfondo\s*:\s*(.+)$/i);
      if (m) { sc.background = m[1].trim(); return; }

      // Modifica variabile: "~ fiducia + 1", "~ chiave = si", "~ chiave"
      if (line.startsWith('~')) {
        m = line.slice(1).trim().match(/^([\p{L}_][\p{L}\p{N}_]*)\s*(?:([+\-=])\s*(.+))?$/u);
        if (!m) { errors.push({ line: lineNo, msg: `Modifica variabile non valida: "${line}"` }); return; }
        sc.items.push({ type: 'set', v: m[1].toLowerCase(), op: m[2] || '=', val: m[3] !== undefined ? parseValue(m[3]) : 1, line: lineNo });
        return;
      }

      // Scelta: "* (condizione) Testo -> scena"
      if (line.startsWith('*')) {
        m = line.slice(1).trim().match(/^(?:\((.+?)\)\s*)?(.+?)\s*->\s*(.+)$/);
        if (!m) { errors.push({ line: lineNo, msg: `Scelta senza destinazione (manca "-> scena"): "${line}"` }); return; }
        const choice = { type: 'choice', text: m[2].trim(), target: sceneId(m[3]), line: lineNo };
        if (m[1]) choice.cond = parseCondition(m[1], lineNo, errors);
        sc.items.push(choice);
        gotoRefs.push(choice);
        return;
      }

      // Salto: "-> scena" oppure "-> (condizione) scena"
      if (line.startsWith('->')) {
        m = line.slice(2).trim().match(/^(?:\((.+?)\)\s*)?(.+)$/);
        const g = { type: 'goto', target: sceneId(m[2]), line: lineNo };
        if (m[1]) g.cond = parseCondition(m[1], lineNo, errors);
        sc.items.push(g);
        gotoRefs.push(g);
        return;
      }

      // Finale: "FINE: Titolo del finale"
      m = line.match(/^FINE\b\s*:?\s*(.*)$/);
      if (m) {
        const title = m[1].trim() || 'Fine';
        const id = `${sc.id}:${title}`;
        sc.items.push({ type: 'end', title, id, line: lineNo });
        if (!story.endings.some(e => e.id === id)) story.endings.push({ id, title });
        return;
      }

      // Titolo di capitolo: "# Capitolo 1: L'inizio" (mostrato al centro dello schermo)
      if (line.startsWith('#')) {
        const text = line.replace(/^#+\s*/, '');
        if (text) sc.items.push({ type: 'text', heading: true, text, line: lineNo });
        return;
      }

      // Effetto: "@ trema", "@ lampo", "@ dissolvenza", "@ trema Garet", "@ salta Garet"
      if (line.startsWith('@')) {
        m = line.slice(1).trim().match(/^([\p{L}]+)(?:\s+(.+))?$/u);
        const fx = m && m[1].toLowerCase();
        if (!m || !EFFECTS.includes(fx)) {
          errors.push({ line: lineNo, msg: `Effetto sconosciuto: "${line}" (disponibili: ${EFFECTS.join(', ')})` });
          return;
        }
        if (fx === 'salta' && !m[2]) { errors.push({ line: lineNo, msg: `"@ salta" vuole il nome di un personaggio` }); return; }
        if ((fx === 'lampo' || fx === 'dissolvenza') && m[2]) { errors.push({ line: lineNo, msg: `"@ ${fx}" vale per tutto lo schermo: togli "${m[2]}"` }); return; }
        sc.items.push({ type: 'fx', fx, target: m[2] ? m[2].trim() : '', line: lineNo });
        return;
      }

      // Narrazione forzata: "> testo"
      if (line.startsWith('>')) {
        sc.items.push({ type: 'text', text: line.slice(1).trim(), line: lineNo });
        return;
      }

      // Dialogo: "Nome: battuta" (nome breve, senza punteggiatura finale)
      m = line.match(/^([^:]{1,32}?)\s*:\s*(.+)$/);
      if (m && !/[.!?]$/.test(m[1]) && m[1].split(/\s+/).length <= 4) {
        const item = { type: 'text', speaker: m[1].trim(), text: m[2].trim(), line: lineNo };
        // Espressione: "Lia (felice): battuta"
        const ex = item.speaker.match(/^(.+?)\s*\((.+)\)$/);
        if (ex) { item.speaker = ex[1].trim(); item.expr = ex[2].trim(); }
        sc.items.push(item);
        return;
      }

      sc.items.push({ type: 'text', text: line, line: lineNo });
    });

    if (!story.order.length) errors.push({ line: 0, msg: 'La storia non contiene nessuna scena (usa "=== nome_scena")' });
    for (const ref of gotoRefs) {
      if (!story.scenes[ref.target]) errors.push({ line: ref.line, msg: `La scena "${ref.target}" non esiste` });
    }
    return { story, errors };
  }

  // ---- Stato di gioco ----

  function newState(story) {
    return { scene: story.order[0], index: 0, vars: { ...story.vars } };
  }

  function applySet(item, vars) {
    const cur = vars[item.v] ?? 0;
    if (item.op === '+') vars[item.v] = Number(cur) + Number(item.val);
    else if (item.op === '-') vars[item.v] = Number(cur) - Number(item.val);
    else vars[item.v] = item.val;
  }

  // Avanza fino al prossimo elemento da mostrare. Ritorna un "passo":
  // {kind:'text', item} | {kind:'choices', choices:[...]} | {kind:'end', item}
  // Lo stato viene modificato sul posto; index punta all'elemento mostrato.
  function step(story, state) {
    const fx = [];
    const out = (s) => { if (fx.length) s.fx = fx; return s; };
    let guard = 0;
    while (guard++ < 10000) {
      const sc = story.scenes[state.scene];
      if (!sc) return { kind: 'end', item: { title: 'Fine', id: null } };
      const item = sc.items[state.index];
      if (!item) {
        // Fine scena senza salto: passa alla scena successiva nel file.
        const next = story.order[story.order.indexOf(state.scene) + 1];
        if (!next) return { kind: 'end', item: { title: 'Fine', id: null } };
        state.scene = next; state.index = 0; continue;
      }
      if (item.type === 'set') { applySet(item, state.vars); state.index++; continue; }
      if (item.type === 'fx') { fx.push(item); state.index++; continue; }
      if (item.type === 'goto') {
        if (!item.cond || checkCondition(item.cond, state.vars)) { state.scene = item.target; state.index = 0; }
        else state.index++;
        continue;
      }
      if (item.type === 'choice') {
        const choices = [];
        let i = state.index;
        while (sc.items[i] && sc.items[i].type === 'choice') {
          const c = sc.items[i];
          if (!c.cond || checkCondition(c.cond, state.vars)) choices.push(c);
          i++;
        }
        if (!choices.length) { state.index = i; continue; } // nessuna scelta disponibile: prosegui
        return out({ kind: 'choices', choices });
      }
      if (item.type === 'end') return out({ kind: 'end', item });
      return out({ kind: 'text', item });
    }
    return { kind: 'end', item: { title: 'Ciclo infinito nella storia', id: null } };
  }

  function choose(state, choice) {
    state.scene = choice.target;
    state.index = 0;
  }

  // Posizione dei personaggi sulla scena: {left, right, last}.
  // Il protagonista sta sempre a sinistra quando parla; chi parla con lui sta a destra.
  // Se due altri personaggi parlano tra loro, occupano entrambi i posti; quando il
  // protagonista torna a parlare riprende la sinistra e a destra resta l'ultimo che ha parlato.
  // Un titolo di capitolo svuota la scena. Ritorna un nuovo oggetto, non modifica `prev`.
  function nextStage(prev, item, hero) {
    const st = { left: null, right: null, last: null, ...(prev || {}) };
    if (!item) return st;
    if (item.heading) return { left: null, right: null, last: null };
    const s = item.speaker;
    if (!s) return st;
    const isHero = n => !!hero && !!n && n.toLowerCase() === String(hero).toLowerCase();
    if (isHero(s)) {
      if (st.left !== s) {
        const partner = st.last && !isHero(st.last) ? st.last : (st.left && !isHero(st.left) ? st.left : st.right);
        st.left = s;
        if (partner && partner !== s) st.right = partner;
      }
    } else if (st.left === s || st.right === s) {
      // già in scena: resta dov'è
    } else if (!st.right && (!st.left || isHero(st.left))) {
      st.right = s;
    } else if (!st.left) {
      st.left = s;
    } else if (st.last === st.left) {
      st.right = s; // ha appena parlato chi sta a sinistra: il nuovo arrivato gli risponde da destra
    } else {
      st.left = s;  // a destra c'è chi parlava: il nuovo arrivato prende il posto di sinistra
    }
    st.last = s;
    return st;
  }

  // Collegamenti tra le scene: per ogni scena, dove può portare.
  // { scena: [{ to, kind: 'choice'|'goto'|'next', label, cond }] }
  // Le condizioni non vengono valutate: un salto condizionato conta come possibile.
  function links(story) {
    const res = {};
    story.order.forEach((id, i) => {
      const out = [];
      let fallsThrough = true;
      let choiceBlock = false, blockHasFree = false;
      const closeBlock = () => { if (choiceBlock && blockHasFree) fallsThrough = false; choiceBlock = false; blockHasFree = false; };
      for (const it of story.scenes[id].items) {
        if (!fallsThrough) break;
        if (it.type === 'choice') {
          out.push({ to: it.target, kind: 'choice', label: it.text, cond: !!it.cond });
          choiceBlock = true;
          if (!it.cond) blockHasFree = true;
          continue;
        }
        closeBlock();
        if (!fallsThrough) break;
        if (it.type === 'goto') { out.push({ to: it.target, kind: 'goto', label: '', cond: !!it.cond }); if (!it.cond) fallsThrough = false; }
        if (it.type === 'end') fallsThrough = false;
      }
      closeBlock();
      if (fallsThrough && story.order[i + 1]) out.push({ to: story.order[i + 1], kind: 'next', label: '', cond: false });
      res[id] = out.filter(l => story.scenes[l.to]);
    });
    return res;
  }

  // Analisi della struttura: quali scene (e quindi quali finali) non si possono mai raggiungere
  // partendo dall'inizio. Ritorna { unreachable: [id scena], unreachableEndings: [titolo] }.
  function analyze(story) {
    const next = links(story);
    const seen = new Set();
    const queue = story.order.length ? [story.order[0]] : [];
    while (queue.length) {
      const id = queue.shift();
      if (seen.has(id) || !story.scenes[id]) continue;
      seen.add(id);
      next[id].forEach(l => queue.push(l.to));
    }
    const unreachable = story.order.filter(id => !seen.has(id));
    const unreachableEndings = [];
    unreachable.forEach(id => story.scenes[id].items.forEach(it => { if (it.type === 'end') unreachableEndings.push(it.title); }));
    return { unreachable, unreachableEndings };
  }

  // Mappa dei bivi: scene disposte a livelli (dall'alto in basso) con i loro collegamenti.
  // Ritorna { nodes: [{ id, layer, pos, heading, first, endings, transit, line }], edges: [{ from, to, kind, label, back }], layers }.
  // "back" segna i collegamenti che tornano indietro (cicli). pos è l'ordine nel livello.
  function graph(story) {
    const L = links(story);
    const ids = story.order;
    // Visita in profondità per trovare i collegamenti all'indietro e un ordine topologico.
    const state = {}, post = [], back = new Set();
    const visit = (root) => {
      const stack = [[root, 0]];
      state[root] = 1;
      while (stack.length) {
        const top = stack[stack.length - 1];
        const out = L[top[0]];
        if (top[1] < out.length) {
          const to = out[top[1]++].to;
          if (state[to] === 1) back.add(top[0] + '>' + to);
          else if (!state[to]) { state[to] = 1; stack.push([to, 0]); }
        } else { state[top[0]] = 2; post.push(top[0]); stack.pop(); }
      }
    };
    ids.forEach(id => { if (!state[id]) visit(id); });
    // Livello = cammino più lungo dall'inizio (senza i collegamenti all'indietro).
    const layer = {};
    ids.forEach(id => { layer[id] = 0; });
    post.slice().reverse().forEach(id => L[id].forEach(l => {
      if (!back.has(id + '>' + l.to)) layer[l.to] = Math.max(layer[l.to], layer[id] + 1);
    }));
    const layers = [];
    ids.forEach(id => { (layers[layer[id]] = layers[layer[id]] || []).push(id); });
    for (let i = 0; i < layers.length; i++) layers[i] = layers[i] || [];
    // Ordine nel livello: media delle posizioni dei genitori (meno incroci).
    const pos = {};
    layers.forEach(ly => ly.forEach((id, i) => { pos[id] = i; }));
    const parents = {};
    ids.forEach(id => L[id].forEach(l => { if (!back.has(id + '>' + l.to)) (parents[l.to] = parents[l.to] || []).push(id); }));
    for (let sweep = 0; sweep < 4; sweep++) {
      for (let i = 1; i < layers.length; i++) {
        const bary = id => { const p = parents[id] || []; return p.length ? p.reduce((a, q) => a + pos[q] - (layers[layer[q]].length - 1) / 2, 0) / p.length : pos[id] - (layers[i].length - 1) / 2; };
        const b = {};
        layers[i].forEach(id => { b[id] = bary(id); });
        layers[i].sort((x, y) => b[x] - b[y] || ids.indexOf(x) - ids.indexOf(y));
        layers[i].forEach((id, k) => { pos[id] = k; });
      }
    }
    const nodes = ids.map(id => {
      const sc = story.scenes[id];
      const h = sc.items.find(it => it.heading);
      const first = sc.items.find(it => it.type === 'text' && !it.heading);
      return {
        id, layer: layer[id], pos: pos[id], line: sc.line,
        heading: h ? h.text : '',
        first: first ? (first.speaker ? first.speaker + ': ' : '') + first.text : '',
        endings: sc.items.filter(it => it.type === 'end').map(it => ({ id: it.id, title: it.title })),
        transit: !sc.items.some(it => it.type === 'text' || it.type === 'choice' || it.type === 'end'),
      };
    });
    const edges = [];
    ids.forEach(id => L[id].forEach(l => edges.push({ from: id, to: l.to, kind: l.kind, label: l.label, back: back.has(id + '>' + l.to) })));
    return { nodes, edges, layers };
  }

  // Converte un testo incollato (dialoghi e narrazione) in scene del formato della storia.
  // Una riga che inizia con almeno quattro trattini ("----") apre un nuovo capitolo;
  // l'eventuale testo sulla riga ("---- Il viaggio ----") diventa il titolo del capitolo.
  // I capitoli si susseguono da soli, nell'ordine del testo.
  function linearImport(text, sceneName) {
    const base = sceneId(sceneName || 'scena_importata');
    const chapters = [{ title: '', lines: [] }];
    String(text || '').replace(/\r\n?/g, '\n').split('\n').forEach(l => {
      const t = l.trim();
      if (!t) return;
      const sep = t.match(/^-{4,}\s*(.*?)\s*-*$/);
      if (sep) {
        if (chapters[chapters.length - 1].lines.length || chapters[chapters.length - 1].title) chapters.push({ title: '', lines: [] });
        chapters[chapters.length - 1].title = sep[1];
        return;
      }
      // Evita che righe speciali vengano interpretate come comandi.
      if (/^(\*|~|->|#|@|={2,}|FINE\b|\/\/|sfondo\s*:)/i.test(t)) chapters[chapters.length - 1].lines.push('> ' + t);
      else chapters[chapters.length - 1].lines.push(t);
    });
    const many = chapters.length > 1;
    return chapters.map((c, i) => {
      const out = [`=== ${many ? `${base}_${i + 1}` : base}`];
      if (c.title) out.push('# ' + c.title);
      return out.concat(c.lines).join('\n');
    }).join('\n\n');
  }

  const api = { imageName, portraitFor, parse, newState, step, choose, checkCondition, linearImport, sceneId, nextStage, analyze, links, graph, EFFECTS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.StoryEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
