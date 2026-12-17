/* UniLingo Wave 3 · NLP Memory Anchors (VAK) + 483 Hz / 40 Hz Gamma Focus Audio Engine
 * Zero external dependencies, bilingual PT + EN, auto-ducking on every Amharic audio clip.
 */
(function () {
  "use strict";

  const NLP_KEY = "unilingo-nlp-v1";
  const GAMMA_KEY = "unilingo-gamma-v1";

  function loadBool(key, def) {
    try {
      const v = localStorage.getItem(key);
      if (v === null) return def;
      return v === "true" || v === "1";
    } catch (e) {
      return def;
    }
  }

  function loadGammaPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(GAMMA_KEY) || "{}");
      let vol = typeof raw.volume === "number" ? raw.volume : 0.22;
      if (vol === 0.08) vol = 0.22;
      return {
        volume: Math.max(0.04, Math.min(0.45, vol))
      };
    } catch (e) {
      return { volume: 0.22 };
    }
  }

  function saveGammaPrefs(p) {
    try {
      localStorage.setItem(GAMMA_KEY, JSON.stringify(p));
    } catch (e) {}
  }

  let nlpEnabled = loadBool(NLP_KEY, true);
  let gammaPrefs = loadGammaPrefs();

  function getLang() {
    if (window.UniLingo && typeof window.UniLingo.lang === "function") {
      return window.UniLingo.lang();
    }
    return document.documentElement.lang && document.documentElement.lang.startsWith("en") ? "en" : "pt";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  /* ==================== CSS INJECTION ==================== */
  function injectCSS() {
    if (document.getElementById("w3-nlp-gamma-css")) return;
    const st = document.createElement("style");
    st.id = "w3-nlp-gamma-css";
    st.textContent = `
.w3-gamma-btn{display:inline-flex;align-items:center;gap:5px;min-height:38px;padding:6px 10px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:12.5px;font-weight:800;white-space:nowrap;transition:background .2s,border-color .2s,color .2s}
.w3-gamma-btn[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g);box-shadow:0 0 0 2px rgba(242,183,5,.35)}
.w3-gamma-btn.ducked{opacity:.72;border-color:var(--gold)}
.w3-gamma-dot{width:8px;height:8px;border-radius:50%;background:var(--mut);flex:none}
.w3-gamma-btn[aria-pressed=true] .w3-gamma-dot{background:var(--gold);box-shadow:0 0 6px var(--gold)}
.w3-nlp{margin-top:8px;border:1.5px dashed var(--line);border-radius:12px;background:var(--bg);padding:6px 10px;text-align:left;font-size:13px;line-height:1.45}
.w3-nlp[open]{border-style:solid;border-color:var(--gd);background:var(--soft)}
.w3-nlp summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:6px;font-weight:800;font-size:12.5px;color:var(--gd);min-height:28px;user-select:none}
.w3-nlp summary::-webkit-details-marker{display:none}
.w3-nlp-badge{display:inline-flex;align-items:center;gap:5px}
.w3-nlp-chev{font-size:11px;opacity:.75;transition:transform .2s}
.w3-nlp[open] .w3-nlp-chev{transform:rotate(180deg)}
.w3-nlp-body{margin-top:8px;display:flex;flex-direction:column;gap:6px}
.w3-vak-row{display:flex;gap:7px;align-items:flex-start;background:var(--bg);border-radius:9px;padding:6px 8px;border:1px solid var(--line)}
.w3-vak-tag{flex:none;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:7px;font-size:11.5px;font-weight:800;color:#fff}
.w3-vak-tag.v{background:#0b6b45}
.w3-vak-tag.a{background:#b38700}
.w3-vak-tag.k{background:#d7263d}
.w3-nlp-loop{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:6px 8px;border-radius:9px;background:var(--warm);border:1px solid var(--warm-line);font-size:12px;font-weight:700;color:var(--gold-ink)}
.w3-settings-box{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px 18px;margin:12px 0;display:flex;flex-direction:column;gap:12px}
.w3-set-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.w3-vol-wrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.w3-vol-wrap input[type=range]{accent-color:var(--g);min-width:130px;max-width:220px;flex:1}
@media(max-width:520px){
  .w3-gamma-btn{padding:5px 8px;font-size:12px}
  .w3-gamma-btn .w3-g-sub{display:none}
}
`;
    document.head.appendChild(st);
  }

  /* ==================== 1. 483 Hz + 40 Hz GAMMA AUDIO ENGINE ==================== */
  let ctx = null;
  let carrierOsc = null;
  let subOsc = null;
  let fifthOsc = null;
  let lfoOsc = null;
  let volumeGain = null;
  let duckGain = null;
  let isRunning = false;
  let isDucked = false;
  const activeDuckSources = new Set();
  let unduckTimer = null;
  let duckWatchdog = null;

  function ensureGraph() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();

    // Warm low-pass filter so the 483 Hz learning pad sounds smooth & audible
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1200;
    filter.Q.value = 0.65;

    // 40 Hz Gamma AM modulation stage
    const modGain = ctx.createGain();
    modGain.gain.value = 0.86;

    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0.14;

    // Auto-ducking gain (ramps to 0.0001 in 50ms when Amharic plays)
    duckGain = ctx.createGain();
    duckGain.gain.value = 1.0;

    // Master user volume (default 0.22)
    volumeGain = ctx.createGain();
    volumeGain.gain.value = 0.0001;

    // Main 483 Hz sine carrier
    carrierOsc = ctx.createOscillator();
    carrierOsc.type = "sine";
    carrierOsc.frequency.value = 483;

    // Warm sub-octave (241.5 Hz at 28% level)
    subOsc = ctx.createOscillator();
    subOsc.type = "sine";
    subOsc.frequency.value = 241.5;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.28;

    // Subtle fifth harmonic (724.5 Hz at 10% level) for musical warmth on small speakers
    fifthOsc = ctx.createOscillator();
    fifthOsc.type = "sine";
    fifthOsc.frequency.value = 724.5;
    const fifthGain = ctx.createGain();
    fifthGain.gain.value = 0.1;

    // 40 Hz Gamma LFO
    lfoOsc = ctx.createOscillator();
    lfoOsc.type = "sine";
    lfoOsc.frequency.value = 40;

    carrierOsc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    fifthOsc.connect(fifthGain);
    fifthGain.connect(filter);

    filter.connect(modGain);
    lfoOsc.connect(lfoDepth);
    lfoDepth.connect(modGain.gain);

    modGain.connect(duckGain);
    duckGain.connect(volumeGain);
    volumeGain.connect(ctx.destination);

    carrierOsc.start();
    subOsc.start();
    fifthOsc.start();
    lfoOsc.start();
    return true;
  }

  function updateGammaUI() {
    const pt = getLang() === "pt";
    const btn = document.getElementById("w3-gamma-hdr");
    if (btn) {
      btn.setAttribute("aria-pressed", String(isRunning));
      btn.classList.toggle("ducked", isRunning && isDucked);
      const lbl = btn.querySelector(".w3-g-lbl");
      if (lbl) lbl.textContent = pt ? "Música" : "Learning Music";
      btn.setAttribute("aria-label", pt ? "Música de Estudo" : "Learning Music");
      btn.title = isRunning
        ? pt
          ? "Música de Estudo LIGADA (483 Hz + 40 Hz Gamma — abaixa automaticamente no amárico)"
          : "Learning Music ON (483 Hz + 40 Hz Gamma — auto-ducks for Amharic)"
        : pt
        ? "Ligar Música de Estudo (483 Hz + 40 Hz Gamma)"
        : "Enable Learning Music (483 Hz + 40 Hz Gamma)";
    }
    const setBtn = document.getElementById("w3-gamma-set-btn");
    if (setBtn) {
      setBtn.setAttribute("aria-pressed", String(isRunning));
      setBtn.textContent = isRunning
        ? pt
          ? "🔊 Música de Estudo: LIGADA"
          : "🔊 Learning Music: ON"
        : pt
        ? "🔇 Música de Estudo: DESLIGADA"
        : "🔇 Learning Music: OFF";
    }
    const statusEl = document.getElementById("w3-gamma-status");
    if (statusEl) {
      statusEl.textContent = !isRunning
        ? pt
          ? "Desligada (só toca quando você ligar; inclui harmônico de foco 483 Hz + 40 Hz Gamma)"
          : "Off (stays silent until toggled on; includes 483 Hz + 40 Hz Gamma focus harmonic)"
        : isDucked
        ? pt
          ? "Abaixada suavemente para voz em amárico…"
          : "Smoothly ducked for Amharic pronunciation…"
        : pt
        ? "Ativa · Música ambiente 483 Hz + 40 Hz Gamma"
        : "Active · 483 Hz + 40 Hz Gamma ambient pad";
    }
  }

  function applyStartRamps() {
    if (!ctx || !volumeGain || !duckGain) return;
    const now = ctx.currentTime;
    volumeGain.gain.cancelScheduledValues(now);
    volumeGain.gain.setValueAtTime(Math.max(0.0001, volumeGain.gain.value), now);
    volumeGain.gain.linearRampToValueAtTime(gammaPrefs.volume, now + 0.25);

    const shouldDuck = activeDuckSources.size > 0;
    isDucked = shouldDuck;
    duckGain.gain.cancelScheduledValues(now);
    duckGain.gain.setValueAtTime(shouldDuck ? 0.0001 : 1.0, now);
    updateGammaUI();
  }

  function startGamma() {
    if (!ensureGraph()) return false;
    isRunning = true;
    if (ctx.state === "suspended") {
      try {
        ctx.resume().then(() => {
          if (isRunning) applyStartRamps();
        }).catch(() => {});
      } catch (e) {}
    } else {
      applyStartRamps();
    }
    updateGammaUI();
    return true;
  }

  function stopGamma() {
    isRunning = false;
    if (ctx && volumeGain) {
      const now = ctx.currentTime;
      volumeGain.gain.cancelScheduledValues(now);
      volumeGain.gain.setValueAtTime(Math.max(0.0001, volumeGain.gain.value), now);
      volumeGain.gain.linearRampToValueAtTime(0.0001, now + 0.12);
    }
    updateGammaUI();
    return false;
  }

  function toggleGamma() {
    const pt = getLang() === "pt";
    if (isRunning) {
      stopGamma();
      if (window.UniLingo && window.UniLingo.toast) {
        window.UniLingo.toast(pt ? "Música de estudo desligada." : "Learning Music off.");
      }
      return false;
    }
    const ok = startGamma();
    if (ok && window.UniLingo && window.UniLingo.toast) {
      window.UniLingo.toast(
        pt
          ? "Música de estudo ligada (abaixa automaticamente ao ouvir amárico)."
          : "Learning Music on (auto-ducks during Amharic audio)."
      );
    }
    return ok;
  }

  function setVolume(v) {
    const num = Math.max(0.04, Math.min(0.45, Number(v) || 0.22));
    gammaPrefs.volume = num;
    saveGammaPrefs(gammaPrefs);
    if (isRunning && ctx && volumeGain) {
      const now = ctx.currentTime;
      volumeGain.gain.cancelScheduledValues(now);
      volumeGain.gain.setValueAtTime(Math.max(0.0001, volumeGain.gain.value), now);
      volumeGain.gain.linearRampToValueAtTime(num, now + 0.08);
    }
  }

  function duck(src) {
    activeDuckSources.add(src || "default");
    if (unduckTimer) {
      clearTimeout(unduckTimer);
      unduckTimer = null;
    }
    if (duckWatchdog) clearTimeout(duckWatchdog);
    duckWatchdog = setTimeout(() => {
      activeDuckSources.clear();
      unduck("watchdog");
    }, 12000);
    isDucked = true;
    if (ctx && duckGain) {
      const now = ctx.currentTime;
      duckGain.gain.cancelScheduledValues(now);
      duckGain.gain.setValueAtTime(Math.max(0.0001, duckGain.gain.value), now);
      duckGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    }
    updateGammaUI();
  }

  function unduck(src) {
    if (src) activeDuckSources.delete(src);
    else activeDuckSources.clear();
    if (activeDuckSources.size > 0) return;
    if (duckWatchdog) {
      clearTimeout(duckWatchdog);
      duckWatchdog = null;
    }
    if (unduckTimer) clearTimeout(unduckTimer);
    unduckTimer = setTimeout(() => {
      unduckTimer = null;
      if (activeDuckSources.size > 0) return;
      try {
        if (window.speechSynthesis && window.speechSynthesis.speaking) {
          unduckTimer = setTimeout(() => unduck("speech"), 250);
          return;
        }
      } catch (e) {}
      isDucked = false;
      if (ctx && duckGain) {
        const now = ctx.currentTime;
        duckGain.gain.cancelScheduledValues(now);
        duckGain.gain.setValueAtTime(Math.max(0.0001, duckGain.gain.value), now);
        duckGain.gain.linearRampToValueAtTime(1.0, now + 0.3);
      }
      updateGammaUI();
    }, 350);
  }

  window.UniLingoGamma = {
    toggle: toggleGamma,
    setVolume,
    getVolume: () => gammaPrefs.volume,
    isPlaying: () => isRunning,
    duck,
    unduck
  };

  /* Hook all audio sources for bulletproof auto-ducking */
  function installAudioDuckingHooks() {
    // 1. Host custom event (emitted by index.html play() and playSeq())
    window.addEventListener("unilingo:audio", (e) => {
      const playing = !!(e && e.detail && e.detail.playing);
      if (playing) duck("host");
      else unduck("host");
    });

    // 2. Wrap window.UniLingo.play if available
    if (window.UniLingo && typeof window.UniLingo.play === "function" && !window.UniLingo.play.__w3Wrapped) {
      const origPlay = window.UniLingo.play;
      const wrappedPlay = async function () {
        duck("play");
        try {
          return await origPlay.apply(this, arguments);
        } finally {
          unduck("play");
        }
      };
      wrappedPlay.__w3Wrapped = true;
      window.UniLingo.play = wrappedPlay;
    }

    // 3. Capture any DOM <audio> play/pause/ended events
    document.addEventListener(
      "play",
      (e) => {
        if (e.target && e.target.tagName === "AUDIO") duck("audio");
      },
      true
    );
    document.addEventListener(
      "ended",
      (e) => {
        if (e.target && e.target.tagName === "AUDIO") unduck("audio");
      },
      true
    );
    document.addEventListener(
      "pause",
      (e) => {
        if (e.target && e.target.tagName === "AUDIO") unduck("audio");
      },
      true
    );

    // 4. Gently wrap speechSynthesis.speak so spoken Amharic/prompts duck too
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.speak === "function" && !window.speechSynthesis.speak.__w3Wrapped) {
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        const wrappedSpeak = function (utter) {
          if (utter && typeof utter === "object") {
            const prevStart = utter.onstart;
            const prevEnd = utter.onend;
            const prevErr = utter.onerror;
            let duckedHere = false;
            utter.onstart = function (ev) {
              if (!duckedHere) {
                duckedHere = true;
                duck("speech");
              }
              if (typeof prevStart === "function") prevStart.call(this, ev);
            };
            const release = function () {
              if (duckedHere) {
                duckedHere = false;
                unduck("speech");
              }
            };
            utter.onend = function (ev) {
              release();
              if (typeof prevEnd === "function") prevEnd.call(this, ev);
            };
            utter.onerror = function (ev) {
              release();
              if (typeof prevErr === "function") prevErr.call(this, ev);
            };
          }
          return origSpeak(utter);
        };
        wrappedSpeak.__w3Wrapped = true;
        window.speechSynthesis.speak = wrappedSpeak;
      }
    } catch (e) {}
  }

  function injectHeaderButton() {
    const bar = document.querySelector("header .bar");
    if (!bar || document.getElementById("w3-gamma-hdr")) return;
    const btn = document.createElement("button");
    btn.id = "w3-gamma-hdr";
    btn.type = "button";
    btn.className = "w3-gamma-btn";
    btn.setAttribute("aria-pressed", String(isRunning));
    btn.setAttribute("aria-label", "483 Hz + 40 Hz Gamma Focus Audio");
    const pt = getLang() === "pt";
    btn.innerHTML = `<span class="w3-gamma-dot"></span><span>♪</span><span class="w3-g-lbl">${pt ? "Música" : "Learning Music"}</span>`;
    btn.onclick = () => toggleGamma();
    const seg = bar.querySelector(".seg");
    if (seg) bar.insertBefore(btn, seg);
    else bar.appendChild(btn);
    updateGammaUI();
  }

  /* ==================== 2. NLP MEMORY ANCHORS (VAK) ==================== */
  const EJECTIVE_RE = /[ጠጡጢጣጤጥጦቀቁቂቃቄቅቆጸጹጺጻጼጽጾፀፁፂፃፄፅፆጨጩጪጫጬጭጮጰጱጲጳጴጵጶ]/;

  function buildVAK(item, cardEl, pt) {
    const am = (item && item.am) || (cardEl.querySelector(".am") && cardEl.querySelector(".am").textContent.trim()) || "";
    const tr = (item && item.tr) || (cardEl.querySelector(".tr") && cardEl.querySelector(".tr").textContent.trim()) || "";
    const pron = item ? (pt ? item.ppt || item.tr : item.pen || item.tr) : tr;
    const meaning =
      (item && (item[pt ? "pt" : "en"] || item[pt ? "theme_pt" : "theme_en"] || item[pt ? "nkjv_pt" : "nkjv_en"])) ||
      (cardEl.querySelector(".mn") && cardEl.querySelector(".mn").textContent.trim()) ||
      "";
    const id = (item && item.id) || "";
    const cat = (item && item.category) || "";
    const tag = (item && item.tag) || "";

    // Auditory chunking with bullets
    let auditory = "";
    if (item && item.syl) {
      auditory = item.syl.replace(/\s*·\s*/g, " • ");
    } else if (pron) {
      auditory = pron.replace(/-/g, " • ");
    } else {
      auditory = am;
    }

    // Visual anchor tailored by category / content
    let visual = "";
    if (/^p\d+/.test(id) || cardEl.querySelector(".w2p-verse") || cat === "faith" || /እግዚአብሔር|ኢየሱስ|ጸሎት|ጌታ|መንፈስ/.test(am)) {
      visual = pt
        ? "Imagine uma Bíblia aberta iluminada no púlpito em Adis Abeba enquanto a igreja responde em uníssono."
        : "Picture an open Bible glowing on the pulpit in Addis Ababa as the congregation responds in unison.";
    } else if (cat === "hospitality" || /ቡና|እንብላ|እንኳን|መጡ|ሰላም/.test(am)) {
      visual = pt
        ? "Visualize o vapor quente saindo de uma jebena de barro sendo servida com um sorriso caloroso na porta."
        : "Picture warm steam rising from a clay jebena coffee pot poured with a bright smile at the doorway.";
    } else if (cat === "proverb" || cat === "encouragement" || /አይዞ|አንበሳ|ቀስ/.test(am)) {
      visual = pt
        ? "Veja o filhote Anbessa firme nas montanhas verdes da Etiópia — calma, coragem e passo constante."
        : "Picture Anbessa standing steady on Ethiopia's green highlands — calm, courage, and steady steps.";
    } else if (/^[hc]\d+/.test(id) || cardEl.classList.contains("icon-card")) {
      visual = pt
        ? "Visualize o rosto e a história deste ícone etíope em um mural dourado de Adis Abeba enquanto você puxa assunto."
        : "Picture this Ethiopian icon on a sunlit Addis Ababa mural as you smoothly spark a conversation.";
    } else if (/^[lms]\d$/.test(id) || am.length <= 2) {
      visual = pt
        ? `Amplie o traço da letra "${am}" em tinta verde-esmeralda sobre pergaminho claro e note o pequeno sinal da vogal.`
        : `Zoom in on the Fidel shape "${am}" drawn in emerald ink on bright parchment and spotlight its vowel mark.`;
    } else {
      visual = pt
        ? `Imagine uma cena real em Adis Abeba usando "${meaning || am}" cara a cara com um amigo etíope.`
        : `Picture a vivid Addis Ababa street or church moment using "${meaning || am}" face-to-face with a local friend.`;
    }

    // Kinesthetic gesture anchor
    let kinesthetic = "";
    if (EJECTIVE_RE.test(am)) {
      kinesthetic = pt
        ? "Estale o polegar e o indicador juntos a cada consoante ejetiva (ጠ/ቀ/ጸ/ጨ) — estalo seco, sem sopro de ar."
        : "Snap thumb and index finger together on every ejective consonant (t'/q'/ts'/ch') — crisp pop, zero air puff.";
    } else if (tag === "r" || /ነዎት|እባክዎ|እርስዎ|መጡ|ግቡ|ይሁኑ/.test(am)) {
      kinesthetic = pt
        ? "Faça uma leve inclinação de cabeça com a mão direita no peito para ancorar a forma respeitosa (-ዎ / -ዎት)."
        : "Give a gentle head bow with your right hand over your heart to anchor the polite form (-wo / -wot).";
    } else if (/^p\d+/.test(id) || cat === "faith") {
      kinesthetic = pt
        ? "Abra as duas palmas para o alto ao pronunciar a palavra-chave e sustente o ritmo até o verbo final."
        : "Open both palms upward on the key word and hold your posture steady all the way to the final verb.";
    } else {
      kinesthetic = pt
        ? "Bata suavemente dois dedos no pulso a cada sílaba (•) enquanto fala em voz alta 3 vezes seguidas."
        : "Tap two fingers gently on your wrist on each syllable beat (•) while saying it aloud 3 times.";
    }

    return { visual, auditory, kinesthetic };
  }

  function findItemForCard(cardEl) {
    const U = window.UniLingo;
    if (!U) return null;
    const playBtn = cardEl.querySelector('[data-a="play"][data-id]');
    if (!playBtn) return null;
    const id = playBtn.dataset.id;
    if (U.WAVE2 && Array.isArray(U.WAVE2.pulpit_bible)) {
      const pb = U.WAVE2.pulpit_bible.find((p) => p.id === id);
      if (pb) return pb;
    }
    if (U.BY && U.BY[id]) return U.BY[id];
    return null;
  }

  function attachNLPToCard(cardEl) {
    if (!nlpEnabled) return;
    if (cardEl.querySelector(":scope > .w3-nlp")) return;
    // Skip nested .it inside .flash so we don't duplicate on flipped flashcards
    if (cardEl.classList.contains("it") && cardEl.closest(".flash")) return;
    // Skip front-only unflipped flashcards (keep front clean for recall!)
    if (cardEl.classList.contains("flash") && cardEl.classList.contains("front")) return;
    // Require Amharic text to anchor
    if (!cardEl.querySelector(".am")) return;

    const pt = getLang() === "pt";
    const item = findItemForCard(cardEl);
    const vak = buildVAK(item, cardEl, pt);

    const det = document.createElement("details");
    det.className = "w3-nlp";
    det.innerHTML = `
<summary>
  <span class="w3-nlp-badge">🧠 ${pt ? "Âncora NLP · VAK" : "NLP Memory Anchor · VAK"}</span>
  <span class="w3-nlp-chev">▾</span>
</summary>
<div class="w3-nlp-body">
  <div class="w3-vak-row"><span class="w3-vak-tag v">V</span><div><b>${pt ? "Visual:" : "Visual:"}</b> ${esc(vak.visual)}</div></div>
  <div class="w3-vak-row"><span class="w3-vak-tag a">A</span><div><b>${pt ? "Ritmo:" : "Auditory:"}</b> <span class="am" style="font-size:15px">${esc(vak.auditory)}</span></div></div>
  <div class="w3-vak-row"><span class="w3-vak-tag k">K</span><div><b>${pt ? "Gesto:" : "Kinesthetic:"}</b> ${esc(vak.kinesthetic)}</div></div>
  <div class="w3-nlp-loop">⚡ ${pt ? "1. Visualize → 2. Sinta o momento → 3. Fale 3× com gesto" : "1. Picture it → 2. Feel the moment → 3. Say it 3× with gesture"}</div>
</div>`;

    // Prevent clicking inside NLP drawer from flipping a parent flashcard
    det.addEventListener("click", (e) => e.stopPropagation());
    det.addEventListener("keydown", (e) => e.stopPropagation());

    cardEl.appendChild(det);
  }

  function injectSettingsControls(app) {
    if (location.hash !== "#revisar") return;
    if (document.getElementById("w3-settings-box")) return;
    const vsel = app.querySelector("#vsel");
    if (!vsel) return;
    const hostBox = vsel.closest(".box");
    if (!hostBox) return;

    const pt = getLang() === "pt";
    const box = document.createElement("div");
    box.id = "w3-settings-box";
    box.className = "w3-settings-box";
    box.innerHTML = `
<div class="w3-set-row">
  <div>
    <b>🧠 ${pt ? "Âncoras de Memória NLP (VAK)" : "NLP Memory Anchors (VAK)"}</b>
    <div class="small mut">${pt ? "Adiciona imagem mental, ritmo e gesto físico nos cartões e versículos." : "Adds visual scene, syllable rhythm, and gesture anchors to cards and verses."}</div>
  </div>
  <button class="ib ${nlpEnabled ? "p" : ""}" type="button" id="w3-nlp-set-btn" aria-pressed="${nlpEnabled}">
    ${nlpEnabled ? (pt ? "Ativado" : "ON") : (pt ? "Desativado" : "OFF")}
  </button>
</div>
<hr style="border:0;border-top:1px solid var(--line);margin:0">
<div class="w3-set-row">
  <div>
    <b>🎵 ${pt ? "Música de Estudo (483 Hz + 40 Hz Gamma)" : "Learning Music (483 Hz + 40 Hz Gamma)"}</b>
    <div class="small mut" id="w3-gamma-status"></div>
  </div>
  <button class="ib ${isRunning ? "p" : ""}" type="button" id="w3-gamma-set-btn" aria-pressed="${isRunning}"></button>
</div>
<div class="w3-vol-wrap">
  <label for="w3-gamma-vol" class="small"><b>${pt ? "Volume ambiente:" : "Ambient volume:"}</b></label>
  <input id="w3-gamma-vol" type="range" min="0.04" max="0.45" step="0.01" value="${gammaPrefs.volume}">
  <span class="small mut" id="w3-gamma-vol-lbl">${Math.round((gammaPrefs.volume / 0.45) * 100)}%</span>
</div>`;

    hostBox.parentNode.insertBefore(box, hostBox.nextSibling);

    const nlpBtn = box.querySelector("#w3-nlp-set-btn");
    nlpBtn.onclick = () => {
      window.UniLingoNLP.toggle();
      nlpBtn.setAttribute("aria-pressed", String(nlpEnabled));
      nlpBtn.classList.toggle("p", nlpEnabled);
      nlpBtn.textContent = nlpEnabled ? (pt ? "Ativado" : "ON") : (pt ? "Desativado" : "OFF");
    };

    const gBtn = box.querySelector("#w3-gamma-set-btn");
    gBtn.onclick = () => toggleGamma();

    const volEl = box.querySelector("#w3-gamma-vol");
    const volLbl = box.querySelector("#w3-gamma-vol-lbl");
    volEl.oninput = () => {
      const v = parseFloat(volEl.value);
      setVolume(v);
      volLbl.textContent = Math.round((v / 0.45) * 100) + "%";
    };

    updateGammaUI();
  }

  let scanPending = false;
  function scanApp() {
    const app = document.getElementById("app");
    if (!app) return;
    if (nlpEnabled) {
      app.querySelectorAll(".it, .flash").forEach(attachNLPToCard);
    } else {
      app.querySelectorAll(".w3-nlp").forEach((el) => el.remove());
    }
    injectSettingsControls(app);
  }

  function scheduleScan() {
    if (scanPending) return;
    scanPending = true;
    requestAnimationFrame(() => {
      scanPending = false;
      scanApp();
    });
  }

  window.UniLingoNLP = {
    isEnabled: () => nlpEnabled,
    setEnabled(val) {
      nlpEnabled = !!val;
      try {
        localStorage.setItem(NLP_KEY, String(nlpEnabled));
      } catch (e) {}
      scanApp();
    },
    toggle() {
      this.setEnabled(!nlpEnabled);
      const pt = getLang() === "pt";
      if (window.UniLingo && window.UniLingo.toast) {
        window.UniLingo.toast(
          nlpEnabled
            ? pt
              ? "Âncoras NLP (VAK) ativadas!"
              : "NLP Memory Anchors (VAK) enabled!"
            : pt
            ? "Âncoras NLP ocultadas."
            : "NLP Memory Anchors hidden."
        );
      }
      return nlpEnabled;
    },
    refresh: scanApp
  };

  function boot() {
    injectCSS();
    injectHeaderButton();
    installAudioDuckingHooks();
    scanApp();

    const app = document.getElementById("app");
    if (app && typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => scheduleScan());
      obs.observe(app, { childList: true, subtree: true });
    }
    window.addEventListener("hashchange", () => scheduleScan());
    const langBtns = document.querySelectorAll("#lpt, #len");
    langBtns.forEach((b) => b.addEventListener("click", () => setTimeout(() => { updateGammaUI(); scheduleScan(); }, 15)));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
