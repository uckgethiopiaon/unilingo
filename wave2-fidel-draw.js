(() => {
  "use strict";

  const PRACTICED_KEY = "unilingo-fidel-practiced-v1";
  const PREFS_KEY = "unilingo-fidel-draw-prefs-v1";

  const PHONETICS = {
    "ለ": {
      ppt: ["lâ", "lu", "li", "la", "lê", "l (lî curto)", "lô"],
      pen: ["luh", "loo", "lee", "lah", "lay", "l (short lih)", "loh"]
    },
    "መ": {
      ppt: ["mâ", "mu", "mi", "ma", "mê", "m (mî curto)", "mô"],
      pen: ["muh", "moo", "mee", "mah", "may", "m (short mih)", "moh"]
    },
    "ሰ": {
      ppt: ["sâ", "su", "si", "sa", "sê", "s (sî curto)", "sô"],
      pen: ["suh", "soo", "see", "sah", "say", "s (short sih)", "soh"]
    },
    "ቀ": {
      ppt: ["k'â", "k'u", "k'i", "k'a", "k'ê", "k' (seco)", "k'ô"],
      pen: ["q'uh", "q'oo", "q'ee", "q'ah", "q'ay", "q' (dry pop)", "q'oh"]
    },
    "በ": {
      ppt: ["bâ", "bu", "bi", "ba", "bê", "b (bî curto)", "bô"],
      pen: ["buh", "boo", "bee", "bah", "bay", "b (short bih)", "boh"]
    },
    "ተ": {
      ppt: ["tâ", "tu", "ti", "ta", "tê", "t (tî curto)", "tô"],
      pen: ["tuh", "too", "tee", "tah", "tay", "t (short tih)", "toh"]
    },
    "ነ": {
      ppt: ["nâ", "nu", "ni", "na", "nê", "n (nî curto)", "nô"],
      pen: ["nuh", "noo", "nee", "nah", "nay", "n (short nih)", "noh"]
    },
    "ደ": {
      ppt: ["dâ", "du", "di", "da", "dê", "d (dî curto)", "dô"],
      pen: ["duh", "doo", "dee", "dah", "day", "d (short dih)", "doh"]
    },
    "ገ": {
      ppt: ["gâ", "gu", "gi", "ga", "gê", "g (gî curto)", "gô"],
      pen: ["guh", "goo", "gee", "gah", "gay", "g (short gih)", "goh"]
    },
    "ጠ": {
      ppt: ["t'â", "t'u", "t'i", "t'a", "t'ê", "t' (seco)", "t'ô"],
      pen: ["t'uh", "t'oo", "t'ee", "t'ah", "t'ay", "t' (dry pop)", "t'oh"]
    },
    "ጨ": {
      ppt: ["tch'â", "tch'u", "tch'i", "tch'a", "tch'ê", "tch' (seco)", "tch'ô"],
      pen: ["ch'uh", "ch'oo", "ch'ee", "ch'ah", "ch'ay", "ch' (snapped)", "ch'oh"]
    },
    "ጸ": {
      ppt: ["ts'â", "ts'u", "ts'i", "ts'a", "ts'ê", "ts' (seco)", "ts'ô"],
      pen: ["ts'uh", "ts'oo", "ts'ee", "ts'ah", "ts'ay", "ts' (snapped)", "ts'oh"]
    }
  };

  const ORDER_AUDIO_IDS = {
    "ለ": ["l1", "l2", "l3", "l4", "l5", "l6", "l7"],
    "መ": ["m1", null, null, null, null, "m6", null],
    "ሰ": ["s1", null, null, null, null, null, null]
  };

  const UI = {
    pt: {
      title: "Estúdio de Caligrafia Fidel",
      sub: "Trace as 12 famílias essenciais (incluindo ejetivas) nas 7 ordens vocálicas — no celular ou no computador.",
      coachMsg: "Escolha uma família, ouça o som e trace o Fidel com o dedo ou mouse. Use o <b>Teste de Memória</b> para praticar sem guia!",
      practicedLabel: "Praticadas",
      familyHdr: "1. Escolha a família Fidel",
      ejective: "Ejetiva",
      orderHdr: "2. Ordem vocálica (1ª–7ª)",
      ordSuffix: "ª",
      listen: "Ouvir",
      slow: "Devagar",
      pronGuide: "Guia fonético",
      strokeHint: "Dica de traço",
      anchorWord: "Palavra-âncora",
      ghost: "Guia fantasma",
      grid: "Grade",
      memory: "Teste de memória",
      memoryBadge: "Modo Memória · Sem guia",
      peek: "Espiar",
      undo: "Desfazer",
      clear: "Limpar",
      markPracticed: "Marcar praticada (+5 XP)",
      alreadyPracticed: "Praticada ✓ (+5 XP)",
      nextChar: "Próxima",
      colorGreen: "Verde Etíope",
      colorGold: "Ouro",
      colorInk: "Tinta",
      drawFirst: "Trace a letra no quadro antes de marcar (ou toque de novo para confirmar).",
      xpEarned: "+5 XP! Letra registrada como praticada.",
      speechFallback: "Áudio sintetizado (ouça e repita).",
      noTts: "Sem voz amárica no navegador — use o guia fonético acima.",
      progressWord: "letras praticadas"
    },
    en: {
      title: "Fidel Tracing Studio",
      sub: "Trace all 12 core & ejective Fidel families across their 7 vowel orders — smooth on phone touchscreens and desktop trackpads.",
      coachMsg: "Pick a letter family, listen to its sound, and trace it with your finger or mouse. Toggle <b>Memory Test</b> to write from active recall!",
      practicedLabel: "Practiced",
      familyHdr: "1. Pick a Fidel family",
      ejective: "Ejective",
      orderHdr: "2. Vowel order (1st–7th)",
      ordSuffix: "",
      listen: "Listen",
      slow: "Slow",
      pronGuide: "Phonetic guide",
      strokeHint: "Stroke hint",
      anchorWord: "Anchor word",
      ghost: "Ghost guide",
      grid: "Gridlines",
      memory: "Memory test",
      memoryBadge: "Memory Test · Blank canvas",
      peek: "Peek",
      undo: "Undo",
      clear: "Clear",
      markPracticed: "Mark Practiced (+5 XP)",
      alreadyPracticed: "Practiced ✓ (+5 XP)",
      nextChar: "Next",
      colorGreen: "Ethiopian Green",
      colorGold: "Gold",
      colorInk: "Ink",
      drawFirst: "Draw a stroke on the canvas first (or tap again to confirm).",
      xpEarned: "+5 XP! Letter saved as practiced.",
      speechFallback: "Synthesized speech playback.",
      noTts: "No Amharic speech voice on this device — use the phonetic guide above.",
      progressWord: "letters practiced"
    }
  };

  function getU() {
    return window.UniLingo;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  const state = {
    familyIdx: 0,
    orderIdx: 0,
    ghost: true,
    grid: true,
    memoryTest: false,
    color: "green",
    strokes: [],
    currentStroke: null,
    confirmedBlank: false
  };

  const savedPrefs = loadJson(PREFS_KEY, null);
  if (savedPrefs) {
    if (typeof savedPrefs.familyIdx === "number") state.familyIdx = savedPrefs.familyIdx;
    if (typeof savedPrefs.orderIdx === "number") state.orderIdx = savedPrefs.orderIdx;
    if (typeof savedPrefs.ghost === "boolean") state.ghost = savedPrefs.ghost;
    if (typeof savedPrefs.grid === "boolean") state.grid = savedPrefs.grid;
    if (typeof savedPrefs.memoryTest === "boolean") state.memoryTest = savedPrefs.memoryTest;
    if (savedPrefs.color) state.color = savedPrefs.color;
  }

  function savePrefs() {
    saveJson(PREFS_KEY, {
      familyIdx: state.familyIdx,
      orderIdx: state.orderIdx,
      ghost: state.ghost,
      grid: state.grid,
      memoryTest: state.memoryTest,
      color: state.color
    });
  }

  function getData() {
    const U = getU();
    const raw = U && U.WAVE2 && U.WAVE2.ling_tracing_letters;
    if (raw && Array.isArray(raw.letters) && raw.letters.length) return raw;
    return {
      vowel_order_guide: [
        { order: 1, vowel: "ä", hint_pt: "Forma base", hint_en: "Base shape" },
        { order: 2, vowel: "u", hint_pt: "Traço à direita", hint_en: "Right dash" },
        { order: 3, vowel: "i", hint_pt: "Pé à direita", hint_en: "Bottom-right foot" },
        { order: 4, vowel: "a", hint_pt: "Perna aberta", hint_en: "Extended leg" },
        { order: 5, vowel: "ē", hint_pt: "Anel na base", hint_en: "Bottom loop" },
        { order: 6, vowel: "ə", hint_pt: "Forma quebrada", hint_en: "Broken form" },
        { order: 7, vowel: "o", hint_pt: "Topo arredondado", hint_en: "Top loop" }
      ],
      letters: [
        {
          base: "ለ",
          name: "le",
          is_ejective: false,
          sound_pt: "L (como em 'lua')",
          sound_en: "L (as in 'light')",
          stroke_hint_pt: "Desça a perna esquerda, faça o arco no topo e desça a perna direita.",
          stroke_hint_en: "Curve over the top and pull down both legs.",
          anchor_word: { am: "ለምን", tr: "le-min", pt: "por quê", en: "why" },
          orders: ["ለ", "ሉ", "ሊ", "ላ", "ሌ", "ል", "ሎ"]
        }
      ]
    };
  }

  function ordLabel(idx, lang) {
    if (lang === "pt") return `${idx + 1}ª`;
    const s = ["st", "nd", "rd"][idx] || "th";
    return `${idx + 1}${s}`;
  }

  function isDarkTheme() {
    const r = document.documentElement;
    const t = r.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function resolveStrokeColor(colorKey) {
    if (colorKey === "green") return "#0b6b45";
    if (colorKey === "gold") return "#d99b00";
    return isDarkTheme() ? "#eaf2ec" : "#14211a";
  }

  function injectStyles() {
    if (document.getElementById("wave2-fidel-draw-css")) return;
    const style = document.createElement("style");
    style.id = "wave2-fidel-draw-css";
    style.textContent = `
      .fd-wrap{display:flex;flex-direction:column;gap:14px;margin-top:8px}
      .fd-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;border-radius:20px;background:linear-gradient(135deg,#085738 0%,var(--g) 65%,#0e7e52 100%);color:#fff;border-bottom:4px solid var(--gold)}
      .fd-head h2{margin:0 0 4px;color:#fff;font-size:clamp(21px,3vw,28px)}
      .fd-head p{margin:0;opacity:.92;font-size:14px;max-width:48em}
      .fd-prog-box{min-width:190px;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.26);border-radius:14px;padding:10px 14px}
      .fd-prog-top{display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px;gap:10px}
      .fd-prog-box .prog{background:rgba(255,255,255,.25);height:10px}

      .fd-grid{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(0,.94fr);gap:18px;align-items:start}
      .fd-panel{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:14px}
      .fd-sec-lbl{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--gd);margin:0 0 8px}

      .fd-families{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
      .fd-fam{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 4px;min-height:58px;border-radius:14px;border:2px solid var(--line);background:var(--bg);transition:transform .12s ease,border-color .12s ease}
      .fd-fam:active{transform:scale(.97)}
      .fd-fam[aria-pressed=true]{border-color:var(--g);background:var(--soft);box-shadow:0 0 0 2px rgba(11,107,69,.15)}
      .fd-fam .am{font-size:26px;line-height:1.1;color:var(--ink)}
      .fd-fam small{font-size:11px;font-weight:700;color:var(--mut)}
      .fd-fam .fd-ej-dot{position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:var(--red)}
      .fd-fam .fd-done-dot{position:absolute;top:4px;left:5px;font-size:10px;font-weight:800;color:var(--gd)}

      .fd-orders{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
      .fd-ord{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 2px;min-height:60px;border-radius:12px;border:2px solid var(--line);background:var(--bg)}
      .fd-ord[aria-pressed=true]{border-color:var(--gold);background:var(--warm)}
      .fd-ord .am{font-size:26px;line-height:1.1;color:var(--ink)}
      .fd-ord small{font-size:11px;font-weight:700;color:var(--mut)}
      .fd-ord.practiced{border-color:var(--gd)}
      .fd-ord.practiced::after{content:"✓";position:absolute;top:2px;right:5px;font-size:11px;font-weight:800;color:var(--gd)}

      .fd-stage-wrap{display:flex;flex-direction:column;align-items:center;gap:12px}
      .fd-stage{position:relative;width:100%;max-width:410px;aspect-ratio:1/1;border-radius:22px;border:2.5px solid var(--line);background:var(--bg);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:inset 0 2px 10px rgba(0,0,0,.04)}
      .fd-grid-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.55}
      .fd-grid-svg.hide{display:none}
      .fd-ghost{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;font-family:var(--am);font-weight:700;font-size:clamp(160px,42vw,240px);line-height:1;color:var(--ink);opacity:.15;transition:opacity .18s ease}
      .fd-ghost.hide{opacity:0}
      .fd-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}
      .fd-mem-badge{position:absolute;top:10px;left:10px;z-index:2;pointer-events:none;background:var(--warm);border:1.5px solid var(--warm-line);color:var(--gold-ink);font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px}

      .fd-tools{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}
      .fd-toggle{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 12px;border-radius:99px;border:2px solid var(--line);background:var(--bg);font-size:13px;font-weight:700}
      .fd-toggle[aria-pressed=true]{background:var(--soft);border-color:var(--gd);color:var(--gd)}
      .fd-toggle.mem[aria-pressed=true]{background:var(--warm);border-color:var(--gold);color:var(--gold-ink)}

      .fd-colors{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:99px;background:var(--bg);border:2px solid var(--line)}
      .fd-swatch{width:26px;height:26px;border-radius:50%;border:2px solid transparent;padding:0;display:grid;place-items:center}
      .fd-swatch[aria-pressed=true]{outline:2px solid var(--gold);outline-offset:2px}

      .fd-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}
      .fd-actions .btn{min-height:44px;padding:8px 16px;font-size:14px}

      .fd-hero-char{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:14px;border-radius:16px;background:var(--bg);border:2px solid var(--line)}
      .fd-big-am{font-family:var(--am);font-size:clamp(56px,9vw,76px);line-height:1;color:var(--gd);min-width:74px;text-align:center}
      .fd-info-row{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:14px;background:var(--bg);border:1.5px solid var(--line)}
      .fd-hint-box{background:var(--warm);border-left:4px solid var(--gold);border-radius:12px;padding:11px 13px;font-size:14px;line-height:1.45}
      .fd-hint-box b{color:var(--gold-ink)}
      .fd-anchor{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:14px;background:var(--soft);border:1.5px solid var(--line)}
      .fd-anchor .am{font-size:28px;color:var(--ink)}

      @media(max-width:859px){
        .fd-grid{grid-template-columns:minmax(0,1fr)}
        .fd-families{grid-template-columns:repeat(4,minmax(0,1fr))}
      }
      @media(max-width:420px){
        .fd-orders{gap:4px}
        .fd-ord .am{font-size:22px}
        .fd-panel{padding:12px}
      }
    `;
    document.head.appendChild(style);
  }

  function findByAm(amText) {
    const U = getU();
    if (!U || !U.BY) return null;
    for (const key of Object.keys(U.BY)) {
      if (U.BY[key] && U.BY[key].am === amText) return key;
    }
    return null;
  }

  function speakFallback(text, slow) {
    const U = getU();
    const lang = U ? U.lang() : "pt";
    const copy = UI[lang] || UI.pt;
    try {
      if (typeof speechSynthesis === "undefined") {
        U && U.toast(copy.noTts);
        return;
      }
      speechSynthesis.cancel();
      const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
      const amV = voices.find(v => /^am(-|_|$)/i.test(v.lang));
      if(U?.playSpeech){U.playSpeech(text,{voice:amV,lang:'am-ET',rate:slow?.55:.88});return;}
      const u = new SpeechSynthesisUtterance(text);
      if (amV) {
        u.voice = amV;
        u.lang = amV.lang;
      } else {
        u.lang = "am-ET";
      }
      u.rate = slow ? 0.55 : 0.88;
      u.onerror = () => {
        U && U.toast(copy.noTts);
      };
      speechSynthesis.speak(u);
      if (!amV) U && U.toast(copy.speechFallback);
    } catch (e) {
      U && U.toast(copy.noTts);
    }
  }

  function playFidelAudio(family, orderIdx, slow, btn) {
    const U = getU();
    const map = ORDER_AUDIO_IDS[family.base];
    const id = map && map[orderIdx];
    if (id && U && U.BY && U.BY[id]) {
      U.play(id, slow, 1, btn);
      return;
    }
    const char = family.orders[orderIdx];
    speakFallback(char, slow);
  }

  function playAnchorAudio(anchor, slow, btn) {
    const U = getU();
    const id = findByAm(anchor.am);
    if (id && U) {
      U.play(id, slow, 1, btn);
      return;
    }
    speakFallback(anchor.am, slow);
  }

  function render() {
    injectStyles();
    const U = getU();
    const lang = U ? U.lang() : "pt";
    const copy = UI[lang] || UI.pt;
    const data = getData();
    const families = data.letters;
    if (state.familyIdx >= families.length) state.familyIdx = 0;
    const family = families[state.familyIdx];
    const practiced = loadJson(PRACTICED_KEY, {});
    const totalChars = families.length * 7;
    const practicedCount = families.reduce(
      (sum, f) => sum + f.orders.filter(ch => practiced[ch]).length,
      0
    );
    const pct = Math.round((practicedCount / totalChars) * 100);

    const char = family.orders[state.orderIdx] || family.base;
    const orderInfo = data.vowel_order_guide[state.orderIdx] || { order: state.orderIdx + 1, vowel: "ä", hint_pt: "", hint_en: "" };
    const phon = PHONETICS[family.base] || { ppt: family.orders, pen: family.orders };
    const phonStr = lang === "pt" ? phon.ppt[state.orderIdx] : phon.pen[state.orderIdx];
    const soundDesc = lang === "pt" ? family.sound_pt : family.sound_en;
    const strokeHint = lang === "pt" ? family.stroke_hint_pt : family.stroke_hint_en;
    const orderHint = lang === "pt" ? orderInfo.hint_pt : orderInfo.hint_en;
    const anchor = family.anchor_word || { am: family.base, tr: family.name, pt: "", en: "" };
    const isPracticed = !!practiced[char];
    const showGhost = state.ghost && !state.memoryTest;

    const coachHtml = U && U.coach
      ? U.coach(copy.coachMsg, "l1")
      : `<div class="coach"><p>${copy.coachMsg}</p></div>`;

    return `
      <div class="fd-wrap">
        <div class="fd-head">
          <div>
            <h2>${U ? U.esc(copy.title) : copy.title}</h2>
            <p>${U ? U.esc(copy.sub) : copy.sub}</p>
          </div>
          <div class="fd-prog-box">
            <div class="fd-prog-top">
              <span>${copy.practicedLabel}</span>
              <span id="fd-prog-txt">${practicedCount} / ${totalChars}</span>
            </div>
            <div class="prog"><i id="fd-prog-bar" style="width:${Math.max(pct, 2)}%"></i></div>
          </div>
        </div>

        ${coachHtml}

        <div class="fd-grid">
          <div class="fd-panel">
            <div>
              <div class="fd-sec-lbl">${copy.familyHdr}</div>
              <div class="fd-families" role="group" aria-label="${copy.familyHdr}">
                ${families.map((f, idx) => {
                  const famDone = f.orders.every(ch => practiced[ch]);
                  return `<button type="button" class="fd-fam" data-fam="${idx}" aria-pressed="${idx === state.familyIdx}" title="${f.name}${f.is_ejective ? " (" + copy.ejective + ")" : ""}">
                    ${famDone ? `<span class="fd-done-dot">✓</span>` : ""}
                    ${f.is_ejective ? `<span class="fd-ej-dot" title="${copy.ejective}"></span>` : ""}
                    <span class="am">${f.base}</span>
                    <small>${f.name}</small>
                  </button>`;
                }).join("")}
              </div>
            </div>

            <div>
              <div class="fd-sec-lbl">${copy.orderHdr}</div>
              <div class="fd-orders" role="group" aria-label="${copy.orderHdr}">
                ${family.orders.map((ch, idx) => {
                  const vg = data.vowel_order_guide[idx] || { vowel: "" };
                  return `<button type="button" class="fd-ord ${practiced[ch] ? "practiced" : ""}" data-ord="${idx}" aria-pressed="${idx === state.orderIdx}">
                    <span class="am">${ch}</span>
                    <small>${idx + 1} · ${vg.vowel.split(" ")[0]}</small>
                  </button>`;
                }).join("")}
              </div>
            </div>

            <div class="fd-stage-wrap">
              <div class="fd-stage" id="fd-stage">
                <svg class="fd-grid-svg ${state.grid ? "" : "hide"}" id="fd-grid-svg" viewBox="0 0 100 100" aria-hidden="true">
                  <rect x="6" y="6" width="88" height="88" rx="6" fill="none" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2,2" opacity="0.45"/>
                  <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2.5,2.5"/>
                  <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2.5,2.5"/>
                  <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" stroke-width="0.4" stroke-dasharray="2,3" opacity="0.5"/>
                  <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" stroke-width="0.4" stroke-dasharray="2,3" opacity="0.5"/>
                </svg>
                <div class="fd-ghost ${showGhost ? "" : "hide"}" id="fd-ghost" aria-hidden="true">${char}</div>
                ${state.memoryTest ? `<div class="fd-mem-badge" id="fd-mem-badge">${copy.memoryBadge}</div>` : ""}
                <canvas class="fd-canvas" id="fd-canvas" aria-label="${char}"></canvas>
              </div>

              <div class="fd-tools">
                <button type="button" class="fd-toggle" id="fd-tog-ghost" aria-pressed="${state.ghost && !state.memoryTest}">👻 ${copy.ghost}</button>
                <button type="button" class="fd-toggle" id="fd-tog-grid" aria-pressed="${state.grid}"># ${copy.grid}</button>
                <button type="button" class="fd-toggle mem" id="fd-tog-mem" aria-pressed="${state.memoryTest}">🧠 ${copy.memory}</button>
                <div class="fd-colors" role="group" aria-label="Stroke color">
                  <button type="button" class="fd-swatch" data-col="green" aria-pressed="${state.color === "green"}" title="${copy.colorGreen}" style="background:#0b6b45"></button>
                  <button type="button" class="fd-swatch" data-col="gold" aria-pressed="${state.color === "gold"}" title="${copy.colorGold}" style="background:#d99b00"></button>
                  <button type="button" class="fd-swatch" data-col="ink" aria-pressed="${state.color === "ink"}" title="${copy.colorInk}" style="background:var(--ink)"></button>
                </div>
              </div>

              <div class="fd-actions">
                <button type="button" class="btn o" id="fd-undo">↶ ${copy.undo}</button>
                <button type="button" class="btn o" id="fd-clear">✕ ${copy.clear}</button>
                <button type="button" class="btn y" id="fd-practice">★ ${isPracticed ? copy.alreadyPracticed : copy.markPracticed}</button>
                <button type="button" class="btn" id="fd-next">${copy.nextChar} →</button>
              </div>
            </div>
          </div>

          <div class="fd-panel">
            <div class="fd-hero-char">
              <div class="fd-big-am">${char}</div>
              <div style="flex:1">
                <div class="badges">
                  <span class="tag cat">${ordLabel(state.orderIdx, lang)} · ${orderInfo.vowel}</span>
                  ${family.is_ejective ? `<span class="tag">${copy.ejective}</span>` : ""}
                </div>
                <div style="font-size:20px;font-weight:800;color:var(--gd)">${U ? U.esc(phonStr) : phonStr}</div>
                <div class="small mut">${U ? U.esc(soundDesc) : soundDesc}</div>
                <div class="ctl" style="margin-top:8px">
                  <button type="button" class="ib p" id="fd-play">▶ ${copy.listen}</button>
                  <button type="button" class="ib" id="fd-slow">🐢 ${copy.slow}</button>
                </div>
              </div>
            </div>

            <div class="fd-info-row">
              <div><b>${copy.pronGuide} (${ordLabel(state.orderIdx, lang)}):</b> <span class="mut">${U ? U.esc(orderHint) : orderHint}</span></div>
            </div>

            <div class="fd-hint-box">
              <b>${copy.strokeHint}:</b> ${U ? U.esc(strokeHint) : strokeHint}
            </div>

            <div class="fd-anchor">
              <div>
                <div class="fd-sec-lbl" style="margin-bottom:2px">${copy.anchorWord}</div>
                <div class="am">${anchor.am}</div>
                <div class="small"><b>${U ? U.esc(anchor.tr) : anchor.tr}</b> · ${U ? U.esc(anchor[lang] || anchor.pt) : (anchor[lang] || anchor.pt)}</div>
              </div>
              <button type="button" class="ib p" id="fd-anchor-play" aria-label="${copy.listen} ${anchor.am}">▶</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function redrawCanvas(canvas) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const drawStroke = (stroke) => {
      const pts = stroke.points;
      if (!pts || !pts.length) return;
      ctx.strokeStyle = resolveStrokeColor(stroke.color);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const baseWidth = Math.max(8, rect.width * 0.036) * dpr;

      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x * w, pts[0].y * h, baseWidth * 0.5, 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      ctx.lineWidth = baseWidth;
      ctx.beginPath();
      ctx.moveTo(pts[0].x * w, pts[0].y * h);
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = ((pts[i].x + pts[i + 1].x) / 2) * w;
        const midY = ((pts[i].y + pts[i + 1].y) / 2) * h;
        ctx.quadraticCurveTo(pts[i].x * w, pts[i].y * h, midX, midY);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x * w, last.y * h);
      ctx.stroke();
    };

    for (const s of state.strokes) drawStroke(s);
    if (state.currentStroke) drawStroke(state.currentStroke);
  }

  function init(root) {
    const U = getU();
    const container = root || document.getElementById("app") || document;
    const data = getData();
    const families = data.letters;
    const family = families[state.familyIdx] || families[0];
    const canvas = container.querySelector("#fd-canvas");
    const lang = U ? U.lang() : "pt";
    const copy = UI[lang] || UI.pt;

    const rerender = () => {
      if (U && typeof U.route === "function") {
        U.route();
      } else {
        const app = document.getElementById("app");
        if (app) {
          app.innerHTML = render();
          init(app);
        }
      }
    };

    container.querySelectorAll("[data-fam]").forEach(btn => {
      btn.onclick = () => {
        state.familyIdx = Number(btn.dataset.fam) || 0;
        state.strokes = [];
        state.confirmedBlank = false;
        savePrefs();
        rerender();
      };
    });

    container.querySelectorAll("[data-ord]").forEach(btn => {
      btn.onclick = () => {
        state.orderIdx = Number(btn.dataset.ord) || 0;
        state.strokes = [];
        state.confirmedBlank = false;
        savePrefs();
        rerender();
      };
    });

    const togGhost = container.querySelector("#fd-tog-ghost");
    if (togGhost) {
      togGhost.onclick = () => {
        if (state.memoryTest) {
          state.memoryTest = false;
          state.ghost = true;
        } else {
          state.ghost = !state.ghost;
        }
        savePrefs();
        rerender();
      };
    }

    const togGrid = container.querySelector("#fd-tog-grid");
    if (togGrid) {
      togGrid.onclick = () => {
        state.grid = !state.grid;
        savePrefs();
        const svg = container.querySelector("#fd-grid-svg");
        if (svg) svg.classList.toggle("hide", !state.grid);
        togGrid.setAttribute("aria-pressed", String(state.grid));
      };
    }

    const togMem = container.querySelector("#fd-tog-mem");
    if (togMem) {
      togMem.onclick = () => {
        state.memoryTest = !state.memoryTest;
        savePrefs();
        rerender();
      };
    }

    container.querySelectorAll("[data-col]").forEach(btn => {
      btn.onclick = () => {
        state.color = btn.dataset.col;
        savePrefs();
        container.querySelectorAll("[data-col]").forEach(b => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      };
    });

    const undoBtn = container.querySelector("#fd-undo");
    if (undoBtn) {
      undoBtn.onclick = () => {
        state.strokes.pop();
        redrawCanvas(canvas);
      };
    }

    const clearBtn = container.querySelector("#fd-clear");
    if (clearBtn) {
      clearBtn.onclick = () => {
        state.strokes = [];
        state.currentStroke = null;
        state.confirmedBlank = false;
        redrawCanvas(canvas);
      };
    }

    const practiceBtn = container.querySelector("#fd-practice");
    if (practiceBtn) {
      practiceBtn.onclick = () => {
        if (state.strokes.length === 0 && !state.confirmedBlank) {
          state.confirmedBlank = true;
          U && U.toast(copy.drawFirst);
          return;
        }
        const practiced = loadJson(PRACTICED_KEY, {});
        const char = family.orders[state.orderIdx] || family.base;
        practiced[char] = Date.now();
        saveJson(PRACTICED_KEY, practiced);
        U && U.gain(5);
        if (U && U.feedback) U.feedback(true, { xp: 5, el: practiceBtn });
        U && U.toast(copy.xpEarned);
        state.confirmedBlank = false;
        rerender();
      };
    }

    const nextBtn = container.querySelector("#fd-next");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (state.orderIdx < 6) {
          state.orderIdx++;
        } else {
          state.orderIdx = 0;
          state.familyIdx = (state.familyIdx + 1) % families.length;
        }
        state.strokes = [];
        state.confirmedBlank = false;
        savePrefs();
        rerender();
      };
    }

    const playBtn = container.querySelector("#fd-play");
    if (playBtn) playBtn.onclick = () => playFidelAudio(family, state.orderIdx, false, playBtn);

    const slowBtn = container.querySelector("#fd-slow");
    if (slowBtn) slowBtn.onclick = () => playFidelAudio(family, state.orderIdx, true, slowBtn);

    const anchorBtn = container.querySelector("#fd-anchor-play");
    if (anchorBtn) anchorBtn.onclick = () => playAnchorAudio(family.anchor_word, false, anchorBtn);

    if (canvas) {
      let activePointerId = null;

      const normPoint = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
          y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
        };
      };

      canvas.addEventListener("pointerdown", (e) => {
        if (e.button && e.button !== 0) return;
        e.preventDefault();
        activePointerId = e.pointerId;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        state.confirmedBlank = false;
        state.currentStroke = { color: state.color, points: [normPoint(e)] };
        redrawCanvas(canvas);
      });

      canvas.addEventListener("pointermove", (e) => {
        if (activePointerId !== e.pointerId || !state.currentStroke) return;
        e.preventDefault();
        const pt = normPoint(e);
        const pts = state.currentStroke.points;
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) > 0.004) {
          pts.push(pt);
          redrawCanvas(canvas);
        }
      });

      const endStroke = (e) => {
        if (activePointerId !== e.pointerId || !state.currentStroke) return;
        e.preventDefault();
        state.strokes.push(state.currentStroke);
        state.currentStroke = null;
        activePointerId = null;
        redrawCanvas(canvas);
      };

      canvas.addEventListener("pointerup", endStroke);
      canvas.addEventListener("pointercancel", endStroke);

      redrawCanvas(canvas);
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(() => redrawCanvas(canvas));
        ro.observe(canvas);
      }
    }
  }

  window.UniLingoViews = window.UniLingoViews || {};
  window.UniLingoViews["desenhar"] = { render, init };
})();
