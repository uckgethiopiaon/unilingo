/* Standalone Fidel word search; no persistence or network IO. */
(function (W) {
  'use strict';
  const style = `
    .uni-word-grid{width:100%;box-sizing:border-box;min-width:0;text-align:center;color:#302417}
    .uni-word-grid h3{color:#503013;margin:.55em 0}.uni-word-grid p{margin:.5em 0}.uni-word-grid [role=status]{min-height:1.5em;font-weight:700}
    .uni-word-grid ul{display:flex;justify-content:center;gap:.5rem;flex-wrap:wrap;padding:0;list-style:none}
    .uni-word-grid li{color:#603522;background:#f7e4b7;border:1px solid #aa8550;border-radius:.35rem;padding:.18rem .48rem}
    .uni-word-grid-board{display:grid;gap:clamp(2px,1vw,5px);aspect-ratio:1;width:100%;max-width:25rem;margin-inline:auto;box-sizing:border-box;padding:clamp(6px,2vw,13px);touch-action:none;user-select:none;border:1px solid #866138;border-radius:.85rem;background:repeating-linear-gradient(37deg,#f9e9bf00 0 8px,#96622209 8px 9px),linear-gradient(145deg,#f9e9bf,#d5ae6e);box-shadow:inset 0 0 0 3px #eccc92,inset 0 0 0 4px #a6814e,0 5px 12px #4b321b30}
    .uni-word-grid-row{display:grid;gap:clamp(2px,1vw,5px);min-height:0;min-width:0}
    .uni-word-grid-row>[role=gridcell]{min-width:0;min-height:0}
    .uni-word-grid .uni-fidel-cell{box-sizing:border-box;width:100%;height:100%;min-width:0;min-height:0;padding:0;cursor:pointer;font-size:clamp(.95rem,5vw,1.45rem);font-weight:650;line-height:1;color:#4a291b;border:1px solid #b28753;border-bottom-width:2px;border-radius:.3rem;background:linear-gradient(#fff4d4,#f3ddaa);box-shadow:0 2px 1px #734e2842,inset 0 0 0 1px #fff3cd;transition:transform .12s ease,box-shadow .12s ease}
    .uni-word-grid .uni-fidel-cell[aria-pressed=true]{transform:translateY(2px);color:#391d0f;background:#e8bf74;box-shadow:inset 0 2px 2px #7453276b;border-color:#785123}
    .uni-word-grid .uni-fidel-cell[data-found=true]{color:#20452e;background:#cde7ab;border-color:#57804b;box-shadow:inset 0 -3px #679154}
    .uni-word-grid .uni-fidel-cell:focus-visible{outline:2px solid #381f13;outline-offset:1px;position:relative;z-index:1}
    @media(prefers-reduced-motion:reduce){.uni-word-grid .uni-fidel-cell{transition:none}}
  `;
  const directions = [[0, 1], [1, 0], [1, 1]];
  const fidel = /^[\u1200-\u135a]{2,6}$/u;
  const alphabet = Array.from('ሀለሐመሠረሰሸቀበተቸነኘአከወዘየደጀገጠጨጸፈፐ');
  const normalize = value => String(value ?? '').trim().normalize('NFC');
  function random(seed) {
    let a = 2166136261;
    for (const k of String(seed ?? Math.random())) a = Math.imul(a ^ k.codePointAt(0), 16777619);
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ a >>> 15, a | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shuffle(list, rng) {
    for (let i = list.length - 1; i > 0; --i) {
      const j = Math.floor(rng() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  function generate(words, seed) {
    const rng = random(seed);
    const candidates = shuffle([...new Set((Array.isArray(words) ? words : []).map(normalize).filter(w => fidel.test(w)))], rng);
    if (candidates.length < 3) throw new RangeError('Three distinct 2–6 character Fidel words are required');
    const picked = candidates.slice(0, 3);
    const size = 7;
    const cells = Array(size * size).fill('');
    const targets = picked.map((word, i) => {
      const [dr, dc] = directions[i];
      const found = [];
      const letters = Array.from(word);
      for (let r = 0; r <= size - 1 - dr * (letters.length - 1); r++) {
        for (let c = 0; c <= size - 1 - dc * (letters.length - 1); c++) {
          const path = letters.map((_, k) => (r + dr * k) * size + c + dc * k);
          if (path.every(j => !cells[j])) found.push(path);
        }
      }
      // Intersections are allowed only if all overlapping letters match.
      if (!found.length) {
        for (let r = 0; r <= size - 1 - dr * (letters.length - 1); r++)
          for (let c = 0; c <= size - 1 - dc * (letters.length - 1); c++) {
            const path = letters.map((_, k) => (r + dr * k) * size + c + dc * k);
            if (path.every((j, k) => !cells[j] || cells[j] === letters[k])) found.push(path);
          }
      }
      if (!found.length) return null;
      const path = found[Math.floor(rng() * found.length)];
      path.forEach((j, k) => { cells[j] = letters[k]; });
      return { word, direction: ['horizontal', 'vertical', 'diagonal'][i], path };
    });
    if (targets.some(t => !t)) {
      // Guaranteed disjoint geometry for up to 6 letters in a 7x7 board.
      cells.fill('');
      picked.forEach((word, i) => {
        const path = Array.from(word, (_, k) => i === 0 ? k : i === 1 ? (k + 1) * size : (k + 1) * size + k + 1);
        Array.from(word).forEach((letter, k) => { cells[path[k]] = letter; });
        targets[i] = { word, direction: ['horizontal', 'vertical', 'diagonal'][i], path };
      });
    }
    // Exclude target letters from filler to minimize unintended occurrences.
    const used = new Set(picked.flatMap(w => Array.from(w)));
    const fillers = alphabet.filter(ch => !used.has(ch));
    return { size, cells: cells.map(ch => ch || fillers[Math.floor(rng() * fillers.length)]), targets };
  }
  function mount(root, opts = {}) {
    if (!root?.ownerDocument) throw new TypeError('A mount element is required');
    const doc = root.ownerDocument;
    const puzzle = generate(opts.words, opts.seed);
    const { size, cells, targets } = puzzle;
    const pt = /^pt(?:-|$)/i.test(opts.lang || '');
    const say = (en, br) => pt ? br : en;
    const make = (tag, content) => {
      const elem = doc.createElement(tag);
      if (content != null) elem.textContent = content;
      return elem;
    };
    const section = make('section');
    section.className = 'uni-word-grid';
    const title = make('h3', say('Find three Amharic words', 'Encontre três palavras em amárico'));
    const hint = make('p', say('Drag across the letters, or select the first and last letters. Use arrow keys to move, Enter to select, and Escape to cancel.', 'Arraste sobre as letras ou selecione a primeira e a última. Use as setas para navegar, Enter para selecionar e Esc para cancelar.'));
    const words = make('ul');
    const entries = targets.map(({ word }) => {
      const li = make('li');
      const text = make('span', word);
      text.lang = 'am';
      li.append(text);
      words.append(li);
      return li;
    });
    const status = make('p');
    status.setAttribute('role', 'status');
    const board = make('div');
    board.setAttribute('role', 'grid');
    board.setAttribute('aria-label', say('Fidel word grid', 'Grade de palavras em fidel'));
    board.className = 'uni-word-grid-board';
    board.style.gridTemplateRows = `repeat(${size}, minmax(0, 1fr))`;
    section.append(title, hint, words, status, board, make('style', style));
    const buttons = [];
    const found = new Set();
    let first = null, pointer = null, focus = 0, complete = false;
    const progress = () => say(`${found.size} of 3 words found`, `${found.size} de 3 palavras encontradas`);
    status.textContent = progress();
    function pathBetween(a, b) {
      const r = Math.floor(a / size), c = a % size;
      const dr = Math.floor(b / size) - r, dc = b % size - c;
      if (dr && dc && Math.abs(dr) !== Math.abs(dc)) return [];
      return Array.from({length: Math.max(Math.abs(dr), Math.abs(dc)) + 1}, (_, k) =>
        (r + Math.sign(dr) * k) * size + c + Math.sign(dc) * k);
    }
    function paint(preview = []) {
      buttons.forEach((btn, i) => {
        const on = preview.includes(i) || i === first;
        btn.setAttribute('aria-pressed', String(on));
      });
    }
    function aim(i, move = true) {
      buttons[focus].tabIndex = -1;
      focus = i;
      buttons[i].tabIndex = 0;
      if (move) buttons[i].focus({ preventScroll: true });
    }
    function submit(a, b) {
      first = null;
      paint();
      const path = pathBetween(a, b);
      if (complete) return;
      const word = path.map(i => cells[i]).join('');
      const reversed = path.slice().reverse().map(i => cells[i]).join('');
      const n = targets.findIndex(t => t.word === word || t.word === reversed);
      if (path.length < 2 || n < 0) {
        status.textContent = say('Not one of these words. Try again.', 'Não é uma destas palavras. Tente novamente.');
        if (typeof opts.onFeedback === "function") opts.onFeedback("miss");
        return;
      }
      if (found.has(n)) {
        status.textContent = say('You already found that word.', 'Você já encontrou essa palavra.');
        return;
      }
      found.add(n);
      entries[n].append(doc.createTextNode(say(' ✓ found', ' ✓ encontrada')));
      path.forEach(i => {
        buttons[i].dataset.found = 'true';
      });
      status.textContent = progress();
      if (typeof opts.onFeedback === "function") opts.onFeedback("success");
      if (found.size === targets.length) {
        complete = true;
        opts.onComplete?.({ words: targets.map(t => t.word) });
      }
    }
    function select(i) {
      if (complete) return;
      if (first == null) {
        first = i;
        paint();
        status.textContent = say('Start selected. Choose the last letter.', 'Início selecionado. Escolha a última letra.');
      } else if (first === i) {
        first = null;
        paint();
        status.textContent = progress();
      } else submit(first, i);
    }
    for (let r = 0; r < size; r++) {
      const row = make('div');
      row.setAttribute('role', 'row');
      row.className = 'uni-word-grid-row';
      row.style.gridTemplateColumns = `repeat(${size}, minmax(0, 1fr))`;
      for (let c = 0; c < size; c++) {
        const i = r * size + c;
        const slot = make('div');
        slot.setAttribute('role', 'gridcell');
        const btn = make('button', cells[i]);
        btn.type = 'button';
        btn.lang = 'am';
        btn.dataset.index = i;
        btn.tabIndex = i === 0 ? 0 : -1;
        btn.setAttribute('aria-pressed', 'false');
        btn.className = 'uni-fidel-cell';
        btn.addEventListener('focus', () => aim(i, false));
        btn.addEventListener('click', e => { if (e.detail === 0 || !W.PointerEvent) select(i); });
        buttons.push(btn);
        slot.append(btn);
        row.append(slot);
      }
      board.append(row);
    }
    board.addEventListener('keydown', e => {
      const row = Math.floor(focus / size), col = focus % size;
      const moves = { ArrowUp: [row - 1, col], ArrowDown: [row + 1, col],
        ArrowLeft: [row, col - 1], ArrowRight: [row, col + 1] };
      if (e.key === 'Escape') {
        first = null;
        paint();
        status.textContent = progress();
        return;
      }
      if (!Object.hasOwn(moves, e.key)) return;
      e.preventDefault();
      const [r, c] = moves[e.key];
      if (r >= 0 && r < size && c >= 0 && c < size) aim(r * size + c);
    });
    function at(target) {
      const button = target?.closest?.('button[data-index]');
      return button && board.contains(button) ? Number(button.dataset.index) : null;
    }
    function point(e) { return at(doc.elementFromPoint(e.clientX, e.clientY)); }
    board.addEventListener('pointerdown', e => {
      const i = at(e.target);
      if (i === null || e.button !== 0 || !e.isPrimary || complete) return;
      e.preventDefault();
      pointer = { id: e.pointerId, start: i };
      board.setPointerCapture?.(e.pointerId);
      aim(i);
      paint([i]);
    });
    board.addEventListener('pointermove', e => {
      if (pointer?.id !== e.pointerId) return;
      const i = point(e);
      paint(i === null ? [pointer.start] : pathBetween(pointer.start, i));
    });
    board.addEventListener('pointerup', e => {
      if (pointer?.id !== e.pointerId) return;
      const { start } = pointer;
      pointer = null;
      const end = point(e);
      if (end === null) paint();
      else if (start === end) select(start);
      else submit(start, end);
    });
    function cancel(e) {
      if (pointer?.id !== e.pointerId) return;
      pointer = null;
      paint();
    }
    board.addEventListener('pointercancel', cancel);
    board.addEventListener('lostpointercapture', cancel);
    root.replaceChildren(section);
    return { puzzle, isComplete: () => complete, destroy: () => section.remove() };
  }
  W.UniLingoWordGrid = Object.freeze({ generate, mount });
})(typeof window === 'undefined' ? globalThis : window);
