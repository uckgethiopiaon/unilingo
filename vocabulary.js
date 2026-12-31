/* UniLingo r27: Pastoral Vocabulary (#pastoral-vocabulary, 1 to 480) and Everyday Vocabulary (#everyday-vocabulary, 481 to 1200).
   One recording per entry, English first and then Amharic. A recording is only fetched when its entry is played or saved. */
(() => {
  'use strict';
  const CACHE = 'unilingo-vocabulary-audio-v1', PAGE = 80;
  const U = () => window.UniLingo, pt = () => U().lang() === 'pt', L = (en, p) => pt() ? p : en, esc = s => U().esc(s);
  const SECTIONS = {
    pastoral: {first: 1, last: 480, mb: 15, color: 'var(--red)', back: '#pastores', title: ['Pastoral Vocabulary', 'Vocabulário pastoral'], backText: ['← Pastor’s Tools', '← Ferramentas do pastor']},
    everyday: {first: 481, last: 1200, mb: 17, color: 'var(--g)', back: '#ferramentas', title: ['Everyday Vocabulary', 'Vocabulário do dia a dia'], backText: ['← Practice', '← Prática']}
  };
  // Letters that sound the same are typed in different ways, so search treats them as one.
  const SAME = [[0x1210, 0x1200, 7], [0x1280, 0x1200, 7], [0x1220, 0x1230, 8], [0x12d0, 0x12a0, 7], [0x1340, 0x1338, 7]];
  const fold = s => [...String(s).normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()].map(c => {
    const n = c.codePointAt(0), r = SAME.find(([from, , size]) => n >= from && n < from + size);
    const x = r ? n - r[0] + r[1] : n;
    return x === 0x1203 ? '\u1200' : x === 0x12a3 ? '\u12a0' : r ? String.fromCodePoint(x) : c;
  }).join('').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const code = id => String(id).padStart(4, '0');
  const file = id => 'audio/vocabulary/' + (id <= 480 ? 'pastoral-' : 'everyday-') + code(id) + '.mp3';
  // The word list can finish loading after this file, so it is read when a page opens.
  let entries = null;
  const read = () => entries ??= window.UniLingoVocabulary.entries.map(([en, am], i) => ({id: i + 1, en, am, find: ' ' + fold(en) + ' ' + fold(am) + ' ' + code(i + 1)}));
  const topics = key => {
    const s = SECTIONS[key], list = window.UniLingoVocabulary.categories.filter(c => c[0] >= s.first && c[0] <= s.last);
    return list.map((c, i) => ({first: c[0], last: (list[i + 1]?.[0] ?? s.last + 1) - 1, name: L(c[1], c[2])}));
  };
  const view = {pastoral: {topic: 0, query: ''}, everyday: {topic: 0, query: ''}};
  const player = new Audio();
  player.preload = 'none';
  let root = null, key = '', limit = PAGE, playing = 0, held = false, last = 0, own = false, turn = 0, saving = null, beat = 0;
  const $ = q => root?.querySelector(q), $$ = q => root ? [...root.querySelectorAll(q)] : [];

  // Repeated while a clip plays or loads, so that Learning Music stays quiet on a slow connection.
  const tell = on => { clearInterval(beat); if (on) beat = setInterval(signal, 5000, true); signal(on); };
  const signal = on => { own = true; try { window.dispatchEvent(new CustomEvent('unilingo:audio', {detail: {playing: on, id: 'vocabulary'}})); } finally { own = false; } };
  const quiet = () => { own = true; try { U().stopRouteAudio(); } finally { own = false; } };
  const say = (text, am) => { const p = $('.vc-status'); if (!p) return; p.textContent = text; if (am) { const b = document.createElement('span'); b.lang = 'am'; b.textContent = ' ' + am; p.append(b); } };

  function paint() {
    $$('.vc-item').forEach(b => {
      const on = +b.dataset.id === playing, e = entries[b.dataset.id - 1];
      b.classList.toggle('now', on);
      b.querySelector('.vc-ic').textContent = on && !held ? '❚❚' : '▶';
      b.setAttribute('aria-label', (on ? held ? L('Continue', 'Continuar') : L('Pause', 'Pausar') : L('Play', 'Ouvir')) + ': ' + e.en + ', ' + e.am);
    });
    const hold = $('[data-hold]');
    if (hold) { hold.setAttribute('aria-disabled', !playing); hold.textContent = held ? '▶ ' + L('Continue', 'Continuar') : '❚❚ ' + L('Pause', 'Pausar'); }
    if ($('.vc-bar')) $('.vc-bar').hidden = !last;
  }
  function stop(message) {
    turn++;
    const was = playing;
    playing = 0; held = false;
    player.pause();
    if (player.hasAttribute('src')) { player.removeAttribute('src'); player.load(); }
    if (was) tell(false);
    if (message) say(message);
    paint();
  }
  function fail() { stop(navigator.onLine === false ? L('This recording is not saved on this device yet. Connect to the internet and tap again.', 'Esta gravação ainda não está salva neste aparelho. Conecte-se à internet e toque de novo.') : L('This recording did not load. Tap to try again.', 'Esta gravação não carregou. Toque para tentar de novo.')); }
  function start() { const mine = turn; player.play().catch(e => { if (e.name !== 'AbortError' && mine === turn) fail(); }); }
  function play(id) {
    stop();
    quiet();
    const mine = turn, e = entries[id - 1], src = file(id);
    playing = last = id;
    // The player reads in parts, and a part is never stored. This keeps the whole clip for later use without internet.
    if (navigator.serviceWorker?.controller) fetch(src).then(r => r.ok ? r.arrayBuffer() : 0).then(count).catch(() => {});
    player.onended = () => { if (mine === turn) stop(); };
    player.onerror = () => { if (mine === turn) fail(); };
    player.onpause = () => setTimeout(() => { if (mine === turn && player.paused && !player.ended && !held) hold(); }, 300);
    player.src = src;
    tell(true);
    say(e.en + ' ·', e.am);
    paint();
    start();
  }
  function hold() {
    if (!playing) return;
    held = !held;
    if (held) { player.pause(); tell(false); } else { quiet(); tell(true); start(); }
    paint();
  }
  // Another sound in the app started, or the learner left the page.
  window.addEventListener('unilingo:audio', () => { if (!own && playing) stop(); });

  const found = () => {
    const s = SECTIONS[key], v = view[key], words = fold(v.query).split(' ').filter(Boolean);
    const t = topics(key)[v.topic], from = words.length ? s.first : t.first, to = words.length ? s.last : t.last;
    const hits = entries.slice(from - 1, to).filter(e => words.every(w => e.find.includes(w)));
    // Entries where every typed word begins a word come first.
    return words.length ? [...hits.filter(e => words.every(w => e.find.includes(' ' + w))), ...hits.filter(e => !words.every(w => e.find.includes(' ' + w)))] : hits;
  };
  function list() {
    const v = view[key], all = topics(key), hits = found(), searching = !!fold(v.query);
    $('[data-heading]').textContent = searching ? L('Search results', 'Resultados da busca') : all[v.topic].name;
    $('[data-count]').textContent = hits.length + ' ' + (hits.length === 1 ? L('entry', 'item') : L('entries', 'itens'));
    $('[data-list]').innerHTML = hits.slice(0, limit).map(e => `<li><button type="button" class="vc-item" data-id="${e.id}"><span class="vc-ic" aria-hidden="true">▶</span><span class="vc-words"><b lang="en">${esc(e.en)}</b><span class="vc-am" lang="am">${esc(e.am)}</span></span><span class="vc-no" aria-hidden="true">${e.id}</span></button></li>`).join('');
    $('[data-none]').hidden = !!hits.length;
    $('[data-more]').hidden = hits.length <= limit;
    $('[data-topics]').hidden = searching;
    $('[data-topic]').value = searching ? '' : v.topic;
    $('[data-prev]').disabled = v.topic === 0;
    $('[data-next]').disabled = v.topic === all.length - 1;
    paint();
  }
  function go(topic) { stop(); view[key].topic = topic; view[key].query = ''; limit = PAGE; $('[data-find]').value = ''; say(L('Tap a word to listen', 'Toque em uma palavra para ouvir')); list(); count(); }

  // Saved recordings
  async function saved() {
    if (!('caches' in window) || !await caches.has(CACHE)) return new Set();
    return new Set((await (await caches.open(CACHE)).keys()).map(r => +r.url.slice(-8, -4)));
  }
  async function count() {
    const s = SECTIONS[key], mine = root;
    if (!mine) return;
    let have; try { have = await saved(); } catch { return; }
    if (mine !== root) return;
    const n = [...have].filter(id => id >= s.first && id <= s.last).length, total = s.last - s.first + 1, busy = saving?.key === key;
    $('[data-saved]').setAttribute('aria-live', busy ? 'off' : 'polite');
    $('[data-saved]').textContent = busy ? `${saving.done} / ${saving.all}` : L(`${n} of ${total} saved on this device.`, `${n} de ${total} salvas neste aparelho.`) + (saving?.key ? '' : note[key] ? ' ' + note[key]() : '');
    $$('[data-save]').forEach(b => b.setAttribute('aria-disabled', !!saving || n === total && b.dataset.save === 'all'));
    $('[data-drop]').hidden = !n || !!saving;
  }
  const note = {};
  async function save(which) {
    if (saving) return;
    const s = SECTIONS[key], t = topics(key)[view[key].topic], mineKey = key;
    delete note[mineKey];
    if (!navigator.serviceWorker?.controller) { note[mineKey] = () => L('Not ready yet. Close UniLingo, open it again and try once more.', 'Ainda não está pronto. Feche o UniLingo, abra de novo e tente mais uma vez.'); return count(); }
    const range = which === 'all' ? s : t, ids = [], job = saving = {key: mineKey, done: 0, all: 0};
    let next = 0, missed = 0, refused = 0, full = false;
    try {
      const have = await saved();
      for (let id = range.first; id <= range.last; id++) if (!have.has(id)) ids.push(id);
      job.all = ids.length;
      count();
      await Promise.all(Array.from({length: 6}, async () => {
        while (next < ids.length && !full) {
          const src = file(ids[next++]);
          let ok = false;
          try {
            const r = await fetch(src);
            if (r.ok) {
              await r.arrayBuffer();
              for (let i = 0; i < 10 && !ok; i++) { ok = (await fetch(src + '?offline-probe=1')).status === 204; if (!ok) await new Promise(d => setTimeout(d, 150)); }
              // It arrived but was not kept: after a few in a row there is no space, so stop using the learner's data.
              if (ok) refused = 0; else if (++refused >= 6) full = true;
            }
          } catch {}
          if (ok) job.done++; else missed++;
          if (key === mineKey && $('[data-saved]')) $('[data-saved]').textContent = `${job.done} / ${job.all}`;
        }
      }));
    } catch { missed++; } finally { saving = null; }
    if (full) note[mineKey] = () => L('There is not enough free space on this device to save more.', 'Não há espaço livre neste aparelho para salvar mais.');
    else if (missed) note[mineKey] = () => L('Some could not be saved. Check your internet and the free space, then try again.', 'Algumas não foram salvas. Confira a internet e o espaço livre e tente de novo.');
    count();
  }
  async function drop() {
    const s = SECTIONS[key];
    delete note[key];
    try { const c = await caches.open(CACHE); await Promise.all((await c.keys()).filter(r => { const id = +r.url.slice(-8, -4); return id >= s.first && id <= s.last; }).map(r => c.delete(r))); } catch {}
    await count();
    $('[data-save="all"]')?.focus({preventScroll: true});
  }

  const css = `.vc [hidden]{display:none!important}.vc-find{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px;margin:14px 0}.vc-find label{font-weight:700;font-size:14px}.vc-find input,.vc-find select{display:block;width:100%;min-height:46px;margin-top:4px;border:2px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);padding:8px 14px;font:inherit}.vc-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.vc-head h2{margin:8px 0;border-left:6px solid var(--vc);padding-left:10px}.vc-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:10px}.vc-item{display:flex;align-items:center;gap:12px;width:100%;height:100%;min-height:64px;text-align:left;background:var(--card);border:2px solid var(--line);border-left:6px solid var(--vc);border-radius:16px;padding:8px 12px;scroll-margin:calc(var(--ul-header-offset,76px) + 12px) 0 110px}.vc-item.now{background:var(--soft);border-color:var(--vc)}.vc-ic{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--vc);color:#fff;font-size:14px;font-variant-emoji:text}.vc-words{flex:1;overflow-wrap:anywhere}.vc-words>*{display:block}.vc-words b{font-size:17px;line-height:1.3}.vc-am{font-family:var(--am);font-size:21px;font-weight:700;line-height:1.45}.vc-no{flex:none;font-size:12px;color:var(--mut)}.vc-topics,.vc-save{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.vc-bar{position:sticky;bottom:calc(10px + var(--ul-safe-bottom,0px));z-index:4;display:flex;gap:8px;align-items:center;background:var(--bg);border:2px solid var(--line);border-radius:18px;padding:8px 12px;margin:16px 0;box-shadow:0 8px 22px #0003}.vc-status{flex:1;min-width:0;margin:0;font-weight:700;font-size:14px;line-height:1.3;overflow-wrap:anywhere}.vc-status [lang=am]{font-family:var(--am)}.vc-bar .ib{white-space:nowrap;font-variant-emoji:text}.vc [aria-disabled=true]{opacity:.45;cursor:default}.vc-foot{font-size:12.5px;color:var(--mut);line-height:1.5}@media(max-width:560px){.vc-bar{flex-wrap:wrap}.vc-status{flex:1 1 100%}.vc-bar .ib{flex:1}}html[data-easy="1"] .vc-words b{font-size:19px}html[data-easy="1"] .vc-am{font-size:26px}`;

  function render(k) {
    read(); key = k; limit = PAGE;
    if (!document.getElementById('vc-css')) { const e = document.createElement('style'); e.id = 'vc-css'; e.textContent = css; document.head.append(e); }
    const s = SECTIONS[k], v = view[k], T = a => L(a[0], a[1]), total = s.last - s.first + 1;
    return `<div class="vc" style="--vc:${s.color}">
<section class="lhero"${k === 'pastoral' ? ' style="background:linear-gradient(135deg,#8f1526,#c21f35)"' : ''}><div class="lhero-in"><div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div><div style="flex:1"><div class="lhero-meta"><a class="back-lnk" href="${s.back}">${T(s.backText)}</a><span class="done-pill">${total} ${L('recordings', 'gravações')}</span></div><h1>${T(s.title)}</h1><p>${L('Tap a word to hear it in English and then in Amharic.', 'Toque em uma palavra para ouvi-la em inglês e depois em amárico.')}</p></div></div></section>
<div class="vc-find"><label>${L('Search in English or Amharic', 'Buscar em inglês ou amárico')}<input type="search" data-find value="${esc(v.query)}" placeholder="${k === 'pastoral' ? 'Prayer / ጸሎት' : 'Water / ውኃ'}" autocomplete="off"></label><label>${L('Topic', 'Tema')}<select data-topic><option value="" hidden>${L('All topics', 'Todos os temas')}</option>${topics(k).map((t, i) => `<option value="${i}">${esc(t.name)} (${t.last - t.first + 1})</option>`).join('')}</select></label></div>
<div class="vc-head"><h2 data-heading></h2><span class="mut small" data-count role="status"></span></div>
<ul class="vc-list" data-list></ul>
<p class="tip" data-none hidden>${L('No entry found. Check the spelling or try another word.', 'Nenhum item encontrado. Confira a escrita ou tente outra palavra.')}</p>
<button class="btn o" type="button" data-more hidden style="margin-top:12px">${L('Show more', 'Mostrar mais')}</button>
<div class="vc-topics" data-topics><button class="btn o" type="button" data-prev>${L('← Previous topic', '← Tema anterior')}</button><button class="btn" type="button" data-next>${L('Next topic →', 'Próximo tema →')}</button></div>
<div class="vc-bar" hidden><p class="vc-status" role="status">${L('Tap a word to listen', 'Toque em uma palavra para ouvir')}</p><button class="ib" type="button" data-hold aria-disabled="true"></button><button class="ib" type="button" data-again>↻ ${L('Replay', 'Repetir')}</button></div>
<div class="box"><h3 style="margin:0 0 4px">${L('Use it without internet', 'Use sem internet')}</h3><p class="mut" style="margin:0">${L(`Recordings you play are kept on this device when there is space. You can also save them now. All ${total} take about ${s.mb} MB.`, `As gravações que você ouve ficam neste aparelho quando há espaço. Você também pode salvá-las agora. Todas as ${total} ocupam cerca de ${s.mb} MB.`)}</p><div class="vc-save"><button class="btn o" type="button" data-save="topic">${L('Save this topic', 'Salvar este tema')}</button><button class="btn o" type="button" data-save="all">${L(`Save all ${total}`, `Salvar todas as ${total}`)}</button><button class="ib" type="button" data-drop hidden>${L('Remove saved recordings', 'Remover gravações salvas')}</button></div><p data-saved role="status" style="margin:0"></p></div>
<p class="vc-foot">${L('AI voices, not recordings of people. A fluent speaker has not checked them yet.', 'Vozes de IA, não gravações de pessoas. Um falante fluente ainda não as conferiu. As gravações são em inglês e amárico.')}</p></div>`;
  }
  function init(el) {
    root = el.querySelector('.vc');
    if (last && (last < SECTIONS[key].first || last > SECTIONS[key].last)) last = 0;
    root.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset;
      if (d.id) +d.id === playing ? hold() : play(+d.id);
      else if ('hold' in d) hold();
      else if ('again' in d) { if (last) play(last); }
      else if ('prev' in d || 'next' in d) { go(view[key].topic + ('next' in d ? 1 : -1)); $('.vc-find').scrollIntoView({block: 'start'}); $('[data-topic]').focus({preventScroll: true}); }
      else if ('more' in d) { const n = limit; limit += PAGE; list(); $$('.vc-item')[n]?.focus(); }
      else if (d.save) { if (b.getAttribute('aria-disabled') !== 'true') save(d.save); }
      else if ('drop' in d) drop();
    });
    $('[data-topic]').addEventListener('change', e => go(+e.target.value));
    $('[data-find]').addEventListener('input', e => { stop(); view[key].query = e.target.value; limit = PAGE; list(); });
    list();
    count();
  }
  window.UniLingoViews = window.UniLingoViews || {};
  for (const k of Object.keys(SECTIONS)) window.UniLingoViews[k + '-vocabulary'] = {render: () => render(k), init};
})();
