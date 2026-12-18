/* Standalone lesson-opening picture match. Does not write progress or award XP. */
(function (W) {
  'use strict';
  let serial = 0;
  const style = `
    .uni-picture-match{--ul-etch:#78572e;color:#2d2516;border:1px solid #ba9856;border-radius:1.25rem;padding:clamp(.6rem,3vw,1.15rem);background:linear-gradient(160deg,#fff5d5,#eed69c);box-shadow:inset 0 0 0 4px #fcf0c8,inset 0 0 0 5px #b58b4c,0 7px 14px #46341427}
    .uni-picture-match h3{margin:.45rem 0;display:flex;align-items:center;gap:.6rem;line-height:1.2;color:#34260f}
    .uni-picture-match .uni-pm-mascot{width:2.7rem;height:2.7rem;border-radius:50%;object-fit:cover;border:2px solid #9e6c31;box-shadow:0 2px 0 #d2a74b}
    .uni-picture-match p{margin:.5em 0}.uni-picture-match [role=status]{font-weight:700;min-height:1.5em}
    .uni-picture-match-grid{display:grid;gap:.6rem;grid-template-columns:repeat(2,minmax(0,1fr));width:100%;max-width:32rem;margin-inline:auto}
    .uni-picture-match .uni-picture-match-tile{min-height:60px;min-width:0;padding:.45rem;cursor:pointer;overflow-wrap:anywhere;border:1px solid #a7854d;border-bottom:3px solid #a7854d;border-radius:.8rem;color:#34260f;background:repeating-linear-gradient(143deg,#fef2cd00 0 7px,#9e71250b 7px 8px),linear-gradient(#fff8dd,#f4e0ac);box-shadow:inset 0 0 0 3px #fff1ce,inset 0 0 0 4px #bd9a6b,0 3px 3px #5d462320;transition:transform .16s ease,background-color .16s ease,border-color .16s ease;white-space:normal}
    .uni-picture-match .uni-picture-match-tile[aria-pressed=true]{transform:translateY(2px);box-shadow:inset 0 0 0 3px #f8dd96,inset 0 0 0 4px #93602b;border-color:#93602b}
    .uni-picture-match .uni-picture-match-tile[data-matched=true]{opacity:1;color:#153d25;background:linear-gradient(#e5f3d3,#b6db9d);border-color:#2d663c;box-shadow:inset 0 0 0 3px #d7ecc3,inset 0 0 0 4px #487d41}
    .uni-picture-match .uni-picture-match-tile[data-wrong=true]{color:#680e19;background:linear-gradient(#ffe8e0,#f5b5ad);border-color:#a02d37;box-shadow:inset 0 0 0 3px #ffd8cb,inset 0 0 0 4px #ae4246}
    .uni-picture-match .uni-picture-match-tile:focus-visible{outline:3px solid #25200f;outline-offset:2px}
    @media(prefers-reduced-motion:reduce){.uni-picture-match .uni-picture-match-tile{transition:none}}
  `;

  const clean = v => typeof v === 'string' ? v.trim() : '';
  function shuffle(values) {
    for (let i = values.length - 1; i > 0; --i) {
      const j = Math.floor(Math.random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    return values;
  }
  function safeImage(value, doc) {
    if (!clean(value)) return '';
    try {
      const base = new URL(doc.baseURI);
      const url = new URL(value, base);
      return /^https?:$/.test(url.protocol) && url.origin === base.origin &&
        !url.username && !url.password && /\.(?:png|jpe?g|webp|avif|gif|svg)$/i.test(url.pathname)
        ? url.href : '';
    } catch { return ''; }
  }
  function mount(root, { pairs, lang, onComplete, onFeedback, mascot } = {}) {
    if (!root?.ownerDocument) throw new TypeError('A mount element is required');
    const doc = root.ownerDocument;
    const pt = /^pt(?:-|$)/i.test(lang || '');
    const say = (en, br) => pt ? br : en;
    const unique = new Set(), words = new Set();
    const entries = [];
    for (const p of Array.isArray(pairs) ? pairs : []) {
      if (!p || typeof p !== 'object') continue;
      const id = clean(p.id), am = clean(p.am).normalize('NFC');
      const en = clean(p.en), br = clean(p.pt);
      const alt = (pt ? clean(p.altPt) : clean(p.altEn)) || clean(p.alt);
      const image = safeImage(p.image, doc);
      if (!id || !am || !alt || !image || unique.has(id) || words.has(am)) continue;
      unique.add(id);
      words.add(am);
      entries.push({ id, am, meaning: (pt ? br : en) || en || br, alt, image });
    }
    if (entries.length < 3) throw new RangeError('Three distinct Fidel words with descriptive alt text and local images are required');
    const chosen = shuffle(entries).slice(0, 3);
    const tiles = shuffle(chosen.flatMap((pair, index) => ['picture', 'word'].map(kind => ({ pair, kind, index }))));
    const prefix = 'ul-picture-match-' + (++serial);
    const el = (tag, value) => {
      const node = doc.createElement(tag);
      if (value != null) node.textContent = value;
      return node;
    };
    const section = el('section');
    section.className = 'uni-picture-match';
    const title = el('h3', say('Match the pictures to the words', 'Combine as imagens com as palavras'));
    const mascotImage = safeImage(mascot || W.UniLingo?.MASCOT_SRC || 'mascot-anbessa.jpg', doc);
    if (mascotImage) {
      const icon = el('img');
      icon.src = mascotImage;
      icon.alt = '';
      icon.className = 'uni-pm-mascot';
      title.prepend(icon);
    }
    title.id = prefix + '-title';
    section.setAttribute('aria-labelledby', title.id);
    const instructions = el('p', say('Select a picture and its matching word, in either order.', 'Selecione uma imagem e a palavra correspondente, em qualquer ordem.'));
    const status = el('p');
    status.setAttribute('role', 'status');
    const grid = el('div');
    grid.className = 'uni-picture-match-grid';
    section.append(title, instructions, status, grid, el('style', style));
    const matched = new Set();
    let selected = null, complete = false, wrong = [], timeout;
    function clearWrong() {
      clearTimeout(timeout);
      wrong.forEach(t => { t.button.dataset.wrong = 'false'; });
      wrong = [];
    }
    const progress = () => say(`${matched.size} of 3 pairs matched`, `${matched.size} de 3 pares encontrados`);
    status.textContent = progress();
    function paint() {
      for (const tile of tiles) {
        const done = matched.has(tile.index);
        tile.button.disabled = done;
        tile.button.setAttribute('aria-pressed', String(tile === selected));
        tile.button.dataset.matched = String(done);
        tile.check.hidden = !done;
      }
    }
    function activate(tile) {
      if (complete || matched.has(tile.index)) return;
      clearWrong();
      if (tile === selected) {
        selected = null;
        status.textContent = progress();
      } else if (!selected || selected.kind === tile.kind) {
        selected = tile;
        status.textContent = tile.kind === 'picture'
          ? say('Picture selected. Choose its word.', 'Imagem selecionada. Escolha a palavra.')
          : say('Word selected. Choose its picture.', 'Palavra selecionada. Escolha a imagem.');
      } else {
        const previous = selected;
        const isMatch = previous.index === tile.index;
        selected = null;
        if (!isMatch) {
          wrong = [previous, tile];
          wrong.forEach(t => { t.button.dataset.wrong = 'true'; });
          timeout = setTimeout(clearWrong, 650);
          status.textContent = say('Not a match. Try again.', 'Não é um par. Tente novamente.');
          if (typeof onFeedback === "function") onFeedback("miss");
        } else {
          matched.add(tile.index);
          status.textContent = progress();
          complete = matched.size === 3;
          paint();
          if (typeof onFeedback === "function") onFeedback("success");
          if (complete) optsDone();
          else tiles.find(t => !matched.has(t.index))?.button.focus({ preventScroll: true });
          return;
        }
      }
      paint();
    }
    function optsDone() {
      status.tabIndex = -1;
      status.focus({ preventScroll: true });
      onComplete?.({ ids: chosen.map(p => p.id) });
    }
    for (const tile of tiles) {
      const { pair, kind, index } = tile;
      const btn = el('button');
      btn.type = 'button';
      btn.id = `${prefix}-${kind}-${index + 1}`;
      btn.className = 'uni-picture-match-tile';
      if (kind === 'picture') {
        const pic = el('img');
        pic.alt = pair.alt;
        Object.assign(pic.style, { width: '100%', height: 'clamp(52px,18vw,100px)', objectFit: 'contain' });
        pic.addEventListener('error', () => {
          // Use the approved description if the local image is unavailable.
          pic.replaceWith(el('span', pair.alt));
        }, { once: true });
        pic.src = pair.image;
        btn.append(pic);
      } else {
        const word = el('strong', pair.am);
        word.lang = 'am';
        btn.append(word);
        if (pair.meaning) {
          const meaning = el('small', pair.meaning);
          meaning.style.display = 'block';
          btn.append(meaning);
        }
      }
      tile.check = el('span', say(' ✓ matched', ' ✓ encontrado'));
      tile.check.hidden = true;
      btn.append(tile.check);
      tile.button = btn;
      btn.addEventListener('click', () => activate(tile));
      grid.append(btn);
    }
    paint();
    root.replaceChildren(section);
    return { isComplete: () => complete, destroy: () => { clearWrong(); section.remove(); } };
  }
  W.UniLingoPictureMatch = Object.freeze({ mount });
})(typeof window === 'undefined' ? globalThis : window);
