/* UniLingo Wave 6 · Ling-Style SFX & Reward Engine + Traditional Ethiopian Avatars (#avatar) */
(function () {
  "use strict";

  const STYLE_ID = "w6-style";
  const AVATAR_KEY = "unilingo-avatar-v1";
  const DEFAULT_UNLOCKED = ["basic_shemma", "none", "hair_natural"];

  const SKIN_TONES = [
    { id: 0, base: "#c88d5b", shade: "#a56d3f", lip: "#8c4a3b", name_pt: "Dourado", name_en: "Warm Honey" },
    { id: 1, base: "#9e643d", shade: "#7d4a29", lip: "#6e382b", name_pt: "Bronze", name_en: "Rich Bronze" },
    { id: 2, base: "#744227", shade: "#562e18", lip: "#552920", name_pt: "Castanho", name_en: "Deep Umber" },
    { id: 3, base: "#4f2a18", shade: "#361b0d", lip: "#3d1d17", name_pt: "Ébano", name_en: "Mahogany" }
  ];

  // 18 items across 4 categories — strictly geometric tibeb motifs, ZERO cross motifs
  const CATALOG = [
    // Garment (5)
    {
      id: "basic_shemma", cat: "garment", cost: 0,
      pt: "Shemma Clássico", en: "Classic Shemma",
      desc_pt: "Algodão cru artesanal com tibeb esmeralda.",
      desc_en: "Hand-loomed cream cotton with emerald tibeb trim.",
      palette: { cloth: "#faf6ed", fold: "#ebe2cf", primary: "#0b6b45", secondary: "#f2b705", accent: "#084c31" }
    },
    {
      id: "kemis_gold", cat: "garment", cost: 20,
      pt: "Kemis Dourado", en: "Golden Kemis",
      desc_pt: "Tecido marfim com losangos dourados e esmeralda.",
      desc_en: "Ivory weave with gold and emerald diamond tibeb.",
      palette: { cloth: "#f9f3e3", fold: "#e8dec7", primary: "#d99b00", secondary: "#0b6b45", accent: "#f2b705" }
    },
    {
      id: "gondar_royal", cat: "garment", cost: 45,
      pt: "Tibeb Real de Gondar", en: "Gondar Royal Tibeb",
      desc_pt: "Túnica nobre com divisas carmesim, ouro e esmeralda.",
      desc_en: "Regal cream robe with crimson, gold & emerald chevron tibeb.",
      palette: { cloth: "#faf5e9", fold: "#e7dec9", primary: "#d7263d", secondary: "#f2b705", accent: "#0b6b45" }
    },
    {
      id: "harar_indigo", cat: "garment", cost: 75,
      pt: "Índigo de Harar", en: "Harar Indigo & Saffron",
      desc_pt: "Faixas índigo profundas com bordado geométrico açafrão.",
      desc_en: "Deep indigo panels with saffron geometric border.",
      palette: { cloth: "#f5f1e6", fold: "#dfd7c4", primary: "#1a365d", secondary: "#f2b705", accent: "#7c2d12" }
    },
    {
      id: "addis_festive", cat: "garment", cost: 110,
      pt: "Shemma Festivo de Adis", en: "Addis Festive Shemma",
      desc_pt: "Traje cerimonial completo com tripla barra tecida.",
      desc_en: "Master ceremonial cotton with triple-band woven tibeb.",
      palette: { cloth: "#fcf9f2", fold: "#ece3cf", primary: "#0b6b45", secondary: "#d7263d", accent: "#f2b705" }
    },
    // Shawl (4)
    {
      id: "none", cat: "shawl", cost: 0,
      pt: "Sem Xale", en: "No Shawl",
      desc_pt: "Mostra apenas a túnica tradicional.",
      desc_en: "Displays the tailored garment cleanly.",
      palette: { cloth: "transparent", primary: "#94a399", secondary: "#cbd5ce" }
    },
    {
      id: "netela_classic", cat: "shawl", cost: 15,
      pt: "Netela Clássico", en: "Classic Netela",
      desc_pt: "Véu leve de algodão dobrado no ombro com barra listrada.",
      desc_en: "Airy folded cotton shoulder drape with striped tibeb edge.",
      palette: { cloth: "rgba(252,249,241,0.92)", edge: "#e8dec8", primary: "#0b6b45", secondary: "#f2b705", accent: "#d7263d" }
    },
    {
      id: "gabi_warm", cat: "shawl", cost: 50,
      pt: "Gabi das Terras Altas", en: "Highland Gabi",
      desc_pt: "Manta espessa aconchegante com borda terracota e ouro.",
      desc_en: "Warm highland woven wrap with terracotta & gold geometric border.",
      palette: { cloth: "#f2ead8", edge: "#dfd2b5", primary: "#7c2d12", secondary: "#f2b705", accent: "#0b6b45" }
    },
    {
      id: "kuta_ceremonial", cat: "shawl", cost: 90,
      pt: "Kuta Cerimonial", en: "Ceremonial Kuta",
      desc_pt: "Drapeado duplo nos ombros com losangos reais tecidos.",
      desc_en: "Full dual-shoulder woven kuta with diamond tibeb trim.",
      palette: { cloth: "#faf6ec", edge: "#e3d6ba", primary: "#0b6b45", secondary: "#f2b705", accent: "#1a365d" }
    },
    // Headwear (4)
    {
      id: "hair_natural", cat: "headwear", cost: 0,
      pt: "Cabelo Natural", en: "Natural Hair",
      desc_pt: "Tranças tradicionais ou corte clássico bem cuidado.",
      desc_en: "Classic braided crown or tapered natural curl.",
      palette: { primary: "#1f1916", secondary: "#362b26" }
    },
    {
      id: "tibeb_band", cat: "headwear", cost: 25,
      pt: "Faixa Tibeb", en: "Tibeb Headband",
      desc_pt: "Fita tecida com padrão geométrico verde e dourado.",
      desc_en: "Woven geometric emerald-and-gold headband ribbon.",
      palette: { primary: "#0b6b45", secondary: "#f2b705", accent: "#d7263d" }
    },
    {
      id: "shash_wrap", cat: "headwear", cost: 60,
      pt: "Shash / Kofiya Nobre", en: "Shash / Highland Kofiya",
      desc_pt: "Lenço elegante drapeado ou gorro kofiya com borda tecida.",
      desc_en: "Refined wrapped shash headscarf or tailored kofiya cap.",
      palette: { primary: "#f6efe0", secondary: "#0b6b45", accent: "#f2b705" }
    },
    {
      id: "coffee_laurel", cat: "headwear", cost: 100,
      pt: "Coroa Enkutatash", en: "Enkutatash Circlet",
      desc_pt: "Guirlanda festiva dourada de folhas e flores de Ano Novo.",
      desc_en: "Celebratory golden-green Enkutatash woven floral circlet.",
      palette: { primary: "#0b6b45", secondary: "#f2b705", accent: "#52b788" }
    },
    // Accessory (5)
    {
      id: "none_acc", cat: "accessory", alias: "none", cost: 0,
      pt: "Sem Acessório", en: "No Accessory",
      desc_pt: "Visual minimalista focado na vestimenta.",
      desc_en: "Clean minimal look focused on traditional attire.",
      palette: { primary: "#94a399", secondary: "#cbd5ce" }
    },
    {
      id: "buna_sini", cat: "accessory", cost: 30,
      pt: "Xícara Buna Sini", en: "Buna Sini Cup",
      desc_pt: "Porcelana tradicional da cerimônia do café etíope.",
      desc_en: "Traditional porcelain sini cup from the coffee ceremony.",
      palette: { primary: "#ffffff", secondary: "#0b6b45", accent: "#f2b705" }
    },
    {
      id: "jebena_pin", cat: "accessory", cost: 55,
      pt: "Broche Jebena", en: "Jebena & Olive Badge",
      desc_pt: "Insígnia de jarro de barro jebena com ramo de oliveira.",
      desc_en: "Clay jebena coffee pot and olive-leaf lapel emblem.",
      palette: { primary: "#7c2d12", secondary: "#0b6b45", accent: "#f2b705" }
    },
    {
      id: "fidel_scroll", cat: "accessory", cost: 80,
      pt: "Pergaminho Fidel", en: "Fidel Scroll",
      desc_pt: "Caderno tradicional com a palavra ሰላም (Paz).",
      desc_en: "Traditional parchment scroll inscribed with ሰላም (Peace).",
      palette: { primary: "#f6ebd2", secondary: "#0b6b45", accent: "#f2b705" }
    },
    {
      id: "brass_medallion", cat: "accessory", cost: 120,
      pt: "Medalhão de Latão", en: "Brass Filigree Medallion",
      desc_pt: "Pingente circular etíope com roseta geométrica em filigrana.",
      desc_en: "Circular Ethiopian brass filigree pendant with geometric rosette.",
      palette: { primary: "#e5a91a", secondary: "#8a5a00", accent: "#0b6b45" }
    }
  ];

  // Normalize canonical accessory "none" id while keeping unique entries
  const ITEMS_BY_KEY = {};
  CATALOG.forEach((it) => {
    const key = it.cat === "accessory" && it.alias === "none" ? "accessory:none" : it.id;
    ITEMS_BY_KEY[key] = it;
  });

  function findItem(id, cat) {
    if (cat === "accessory" && id === "none") return ITEMS_BY_KEY["accessory:none"];
    if (id === "none_acc") return ITEMS_BY_KEY["accessory:none"];
    return ITEMS_BY_KEY[id] || CATALOG.find((x) => x.id === id || (x.alias && x.alias === id && (!cat || x.cat === cat))) || null;
  }

  function itemIdOf(it) {
    return it && it.alias === "none" ? "none" : (it ? it.id : "");
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = `
/* Wave 6: Header Avatar + Coin Chip */
.ul-av-chip{padding:3px 10px 3px 4px!important;gap:6px!important;text-decoration:none;color:var(--ink);border:1.5px solid var(--line);transition:transform .16s ease,border-color .16s ease}
.ul-av-chip:hover{border-color:var(--gold);transform:translateY(-1px)}
.ul-av-mini{width:32px;height:32px;border-radius:50%;overflow:hidden;border:2px solid var(--gold);background:var(--soft);display:grid;place-items:center;flex:none}
.ul-av-mini svg{width:34px!important;height:34px!important;display:block}
.ul-coin-dot{display:inline-flex;align-items:center;gap:3px;font-weight:800;font-size:13px;color:var(--gold-ink,#8a6400)}
.ul-coin-svg{width:15px!important;height:15px!important;flex:none}
@media(max-width:440px){
  .ul-av-chip{padding:2px 7px 2px 3px!important;gap:4px!important}
  .ul-av-mini{width:28px;height:28px}
  .ul-av-mini svg{width:30px!important;height:30px!important}
}

/* Wave 6: Feedback Animations & Floating Pill */
@keyframes ul-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
@keyframes ul-ok-pulse{0%{box-shadow:0 0 0 0 rgba(11,107,69,.42)}70%{box-shadow:0 0 0 10px rgba(11,107,69,0)}100%{box-shadow:0 0 0 0 rgba(11,107,69,0)}}
.ul-shake{animation:ul-shake .36s ease}
.ul-ok-pulse{animation:ul-ok-pulse .55s ease}
.ul-fb-pill{position:fixed;left:50%;bottom:22px;transform:translate(-50%,14px);opacity:0;pointer-events:none;z-index:70;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:99px;font-weight:700;font-size:14px;border:2px solid var(--gd);background:var(--bg);color:var(--ink);box-shadow:0 10px 26px rgba(0,0,0,.18);max-width:92vw;transition:opacity .2s ease,transform .2s ease}
.ul-fb-pill.show{opacity:1;transform:translate(-50%,0)}
.ul-fb-pill.ok{background:var(--soft);border-color:var(--gd);color:var(--gd)}
.ul-fb-pill.no{background:light-dark(#fff0f2,#38141a);border-color:var(--red,#d7263d);color:var(--red,#d7263d)}
.ul-fb-pill.done{background:var(--warm);border-color:var(--gold);color:var(--gold-ink,#8a6400)}
.ul-fb-badge{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;font-size:13px;font-weight:800;flex:none;color:#fff;background:currentColor}
.ul-fb-badge span{color:#fff}
.ul-fb-pill.ok .ul-fb-badge{background:var(--g)}
.ul-fb-pill.no .ul-fb-badge{background:var(--red,#d7263d)}
.ul-fb-pill.done .ul-fb-badge{background:var(--gold);color:#1d1600}
.ul-fb-pill.done .ul-fb-badge span{color:#1d1600}

/* Wave 6: Avatar Studio (#avatar) */
.w6-studio-grid{display:grid;grid-template-columns:minmax(270px,360px) minmax(0,1fr);gap:18px;align-items:start;margin-top:14px}
@media(max-width:860px){.w6-studio-grid{grid-template-columns:minmax(0,1fr)}}
.w6-stage-card{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:12px}
.w6-stage{position:relative;border-radius:18px;border:2px solid var(--line);background:radial-gradient(circle at 50% 35%,light-dark(#fffdf7,#1c3127) 0%,light-dark(#f2ece0,#122019) 100%);padding:12px 12px 4px;display:grid;place-items:center;overflow:hidden}
.w6-stage::after{content:"";position:absolute;left:0;right:0;bottom:0;height:8px;background:repeating-linear-gradient(90deg,var(--g) 0 14px,var(--gold) 14px 20px,var(--red,#d7263d) 20px 26px,var(--gold) 26px 32px)}
.w6-stage svg{width:210px;height:231px;max-width:100%;display:block}
.w6-preview-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 11px;border-radius:12px;background:var(--warm);border:1.5px solid var(--warm-line);font-size:12.5px;font-weight:700;color:var(--gold-ink,#8a6400)}
.w6-ctrl-row{display:flex;flex-direction:column;gap:6px}
.w6-ctrl-lbl{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--mut)}
.w6-gender-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.w6-gbtn{min-height:42px;padding:8px 10px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-weight:700;font-size:13.5px}
.w6-gbtn[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g)}
.w6-skins{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.w6-skin{width:34px;height:34px;border-radius:50%;border:3px solid var(--line);padding:0;transition:transform .14s ease,border-color .14s ease}
.w6-skin[aria-pressed=true]{border-color:var(--gold);box-shadow:0 0 0 2px var(--g);transform:scale(1.08)}
.w6-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.w6-stat{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:8px 6px;text-align:center}
.w6-stat b{display:block;font-size:16px;color:var(--gd)}
.w6-stat small{display:block;font-size:11.5px;color:var(--mut)}
.w6-sfx-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;border-top:1.5px solid var(--line)}

.w6-wardrobe{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:12px}
.w6-cat-tabs{display:flex;gap:7px;flex-wrap:wrap}
.w6-cat-tab{min-height:40px;padding:7px 13px;border-radius:12px;border:2px solid var(--line);border-bottom-width:3px;background:var(--bg);font-weight:700;font-size:13.5px}
.w6-cat-tab[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g)}
.w6-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:11px}
.w6-item{background:var(--bg);border:2px solid var(--line);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:7px;transition:border-color .15s,transform .15s}
.w6-item.equipped{border-color:var(--g);background:var(--soft)}
.w6-item.previewing{border-color:var(--gold);background:var(--warm)}
.w6-item-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.w6-swatch{width:38px;height:38px;border-radius:10px;border:1.5px solid var(--line);display:grid;place-items:center;flex:none;background:var(--card)}
.w6-cost{font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;background:var(--warm);color:var(--gold-ink,#8a6400);border:1.5px solid var(--warm-line)}
.w6-cost.free{background:var(--soft);color:var(--gd);border-color:var(--line)}
.w6-item h4{margin:0;font-size:15px;line-height:1.25}
.w6-item p{margin:0;font-size:12.5px;color:var(--mut);flex:1;line-height:1.4}
.w6-item-act{display:flex;gap:6px;flex-wrap:wrap;margin-top:2px}
.w6-item-act .btn{min-height:36px;padding:6px 11px;font-size:13px;border-radius:10px;flex:1}

@media(prefers-reduced-motion:reduce){
  .ul-shake,.ul-ok-pulse{animation:none!important}
  .ul-fb-pill{transition:none!important}
}
`;
    document.head.appendChild(st);
  }

  /* ── Reward & SFX Engine ───────────────────────────────────────── */
  let audioCtx = null;
  let fbTimer = null;

  function URef() {
    return window.UniLingo || null;
  }

  function lang() {
    const U = URef();
    return U && typeof U.lang === "function" ? U.lang() : "pt";
  }

  function esc(s) {
    const U = URef();
    if (U && typeof U.esc === "function") return U.esc(s);
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const fallbackRewards = { _init: true, coins: 0, combo: 0, bestCombo: 0, correctCount: 0, wrongCount: 0, sfxMuted: false };

  function getRewards() {
    const U = URef();
    if (!U || !U.state) return fallbackRewards;
    const S = U.state;
    if (!S.rewards || typeof S.rewards !== "object" || !S.rewards._init) {
      const prev = S.rewards && typeof S.rewards === "object" ? S.rewards : {};
      const hasCoins = typeof prev.coins === "number" && !Number.isNaN(prev.coins);
      const seededCoins = hasCoins ? prev.coins : (S.xp > 0 ? Math.max(20, Math.floor(S.xp * 0.5)) : 0);
      S.rewards = {
        _init: true,
        coins: Math.max(0, Math.floor(seededCoins)),
        combo: Math.max(0, Number(prev.combo) || 0),
        bestCombo: Math.max(0, Number(prev.bestCombo) || 0),
        correctCount: Math.max(0, Number(prev.correctCount) || 0),
        wrongCount: Math.max(0, Number(prev.wrongCount) || 0),
        sfxMuted: !!prev.sfxMuted
      };
      if (typeof U.save === "function") U.save();
    }
    return S.rewards;
  }

  function saveState() {
    const U = URef();
    if (U && typeof U.save === "function") U.save();
  }

  function isMuted() {
    return !!getRewards().sfxMuted;
  }

  function getAudioCtx() {
    if (audioCtx) return audioCtx;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(ctx, opts) {
    try {
      const now = ctx.currentTime + (opts.delay || 0);
      const dur = opts.dur || 0.16;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = opts.type || "triangle";
      osc.frequency.setValueAtTime(opts.freq, now);
      if (opts.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFreq), now + dur);
      }
      const peak = opts.gain || 0.12;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      if (opts.filterFreq) {
        const flt = ctx.createBiquadFilter();
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(opts.filterFreq, now);
        flt.Q.setValueAtTime(1.1, now);
        osc.connect(flt);
        flt.connect(gain);
      } else {
        osc.connect(gain);
      }
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) {
      // Fail silently in restricted/headless contexts
    }
  }

  function playSfx(kind) {
    try {
      if (isMuted()) return;
      const ctx = getAudioCtx();
      if (!ctx) return;
      if (ctx.state === "suspended" && typeof ctx.resume === "function") {
        ctx.resume().catch(() => {});
      }
      const R = getRewards();
      if (kind === "correct") {
        const semis = Math.min(5, Math.max(0, (R.combo || 1) - 1));
        const mult = Math.pow(2, semis / 12);
        const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
        notes.forEach((f, idx) => {
          playTone(ctx, { freq: f * mult, delay: idx * 0.065, dur: idx === 2 ? 0.22 : 0.13, type: "triangle", gain: 0.13 });
          playTone(ctx, { freq: f * mult * 2, delay: idx * 0.065, dur: 0.11, type: "sine", gain: 0.04 });
        });
      } else if (kind === "wrong") {
        // Distinct, non-harsh low buzzer (~150Hz + 142Hz -> 115Hz downward 220ms through low-pass filter)
        playTone(ctx, { freq: 150, endFreq: 115, delay: 0, dur: 0.22, type: "sawtooth", gain: 0.12, filterFreq: 420 });
        playTone(ctx, { freq: 142, endFreq: 108, delay: 0, dur: 0.22, type: "square", gain: 0.07, filterFreq: 380 });
      } else if (kind === "complete") {
        const fanfare = [523.25, 659.25, 783.99, 1046.5]; // C5-E5-G5-C6
        fanfare.forEach((f, idx) => {
          playTone(ctx, { freq: f, delay: idx * 0.09, dur: idx === 3 ? 0.38 : 0.16, type: "triangle", gain: 0.13 });
          playTone(ctx, { freq: f * 1.5, delay: idx * 0.09, dur: idx === 3 ? 0.28 : 0.12, type: "sine", gain: 0.04 });
        });
      } else if (kind === "unlock") {
        const sparkle = [659.25, 783.99, 987.77, 1318.51, 1567.98]; // E5-G5-B5-E6-G6
        sparkle.forEach((f, idx) => {
          playTone(ctx, { freq: f, delay: idx * 0.055, dur: idx === 4 ? 0.32 : 0.15, type: "sine", gain: 0.11 });
        });
      }
    } catch (e) {
      // Never throw on audio errors
    }
  }

  function showPill(mode, text) {
    try {
      injectStyles();
      let pill = document.getElementById("ul-fb-pill");
      if (!pill) {
        pill = document.createElement("div");
        pill.id = "ul-fb-pill";
        pill.className = "ul-fb-pill";
        pill.setAttribute("role", "status");
        pill.setAttribute("aria-live", "polite");
        document.body.appendChild(pill);
      }
      const badgeChar = mode === "ok" ? "✓" : mode === "done" ? "★" : "!";
      pill.className = `ul-fb-pill ${mode}`;
      pill.innerHTML = `<span class="ul-fb-badge" aria-hidden="true"><span>${badgeChar}</span></span><span>${esc(text)}</span>`;
      void pill.offsetWidth;
      pill.classList.add("show");
      clearTimeout(fbTimer);
      fbTimer = setTimeout(() => {
        pill.classList.remove("show");
      }, 2200);
    } catch (e) {
      // Ignore DOM edge errors
    }
  }

  function pulseTarget(el, cls) {
    if (!el || !el.classList) return;
    try {
      el.classList.remove("ul-shake", "ul-ok-pulse");
      void el.offsetWidth;
      el.classList.add(cls);
      setTimeout(() => {
        if (el && el.classList) el.classList.remove(cls);
      }, 600);
    } catch (e) {}
  }

  let lastCoinShown = null;

  function ensureHeaderChip() {
    const bar = document.querySelector("header .bar");
    if (!bar) return null;
    let chip = document.getElementById("ul-av-chip");
    if (!chip) {
      chip = document.createElement("a");
      chip.href = "#avatar";
      chip.id = "ul-av-chip";
      chip.className = "chip ul-av-chip";
      const installBtn = document.getElementById("install-btn");
      if (installBtn && installBtn.parentNode === bar) {
        bar.insertBefore(chip, installBtn);
      } else {
        bar.appendChild(chip);
      }
    }
    return chip;
  }

  function syncHeader() {
    try {
      injectStyles();
      const R = getRewards();
      const pt = lang() === "pt";
      const U = URef();
      if (U && U.state) {
        const xpEl = document.querySelector("#xp span");
        if (xpEl) xpEl.textContent = (U.state.xp || 0) + " XP";
        const stEl = document.querySelector("#streak span");
        if (stEl) stEl.textContent = String(U.state.streak || 0);
      }
      const chip = ensureHeaderChip();
      if (chip) {
        chip.title = pt ? "Meu Avatar e Moedas" : "My Avatar & Coins";
        chip.setAttribute("aria-label", `${pt ? "Avatar" : "Avatar"} · ${R.coins} ${pt ? "Moedas" : "Coins"}`);
        chip.innerHTML = `<span class="ul-av-mini">${renderMini(34)}</span><span class="ul-coin-dot"><svg class="ul-coin-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f2b705" stroke="#b38700" stroke-width="2"/><circle cx="12" cy="12" r="6" fill="none" stroke="#fff3c4" stroke-width="1.5"/></svg><span data-w6-coins>${R.coins}</span></span>`;
        if (lastCoinShown !== null && R.coins > lastCoinShown) {
          chip.classList.remove("pop");
          void chip.offsetWidth;
          chip.classList.add("pop");
        }
        lastCoinShown = R.coins;
      }
      document.querySelectorAll("[data-w6-coins]").forEach((el) => {
        el.textContent = String(R.coins);
      });
      document.querySelectorAll("[data-w6-combo]").forEach((el) => {
        el.textContent = String(R.combo);
      });
      document.querySelectorAll("[data-w6-best-combo]").forEach((el) => {
        el.textContent = String(R.bestCombo);
      });
      document.querySelectorAll("[data-w6-mute]").forEach((btn) => {
        const muted = isMuted();
        btn.setAttribute("aria-pressed", String(muted));
        btn.textContent = muted ? (pt ? "🔇 Som desligado" : "🔇 SFX Muted") : (pt ? "🔊 Efeitos sonoros ativos" : "🔊 SFX Active");
      });
    } catch (e) {}
  }

  function onCorrect(opts) {
    const o = opts || {};
    const R = getRewards();
    R.correctCount += 1;
    R.combo += 1;
    if (R.combo > R.bestCombo) R.bestCombo = R.combo;

    const baseCoins = typeof o.coins === "number" ? o.coins : 2;
    const streakBonus = !o.noStreakBonus && R.combo > 0 && R.combo % 3 === 0 ? 1 : 0;
    const earned = Math.max(0, baseCoins + streakBonus);
    R.coins += earned;
    saveState();

    if (!o.silentAudio) playSfx("correct");

    const xpChip = document.getElementById("xp");
    if (xpChip) {
      xpChip.classList.remove("pop");
      void xpChip.offsetWidth;
      xpChip.classList.add("pop");
    }
    syncHeader();

    if (!o.silentVisual) {
      if (o.el) pulseTarget(o.el, "ul-ok-pulse");
      const pt = lang() === "pt";
      const xpPart = typeof o.xp === "number" && o.xp > 0 ? ` +${o.xp} XP ·` : "";
      const coinWord = pt ? (earned === 1 ? "Moeda" : "Moedas") : (earned === 1 ? "Coin" : "Coins");
      const streakPart = R.combo >= 2 ? (pt ? ` · Sequência ×${R.combo}!` : ` · Streak ×${R.combo}!`) : "";
      const msg = o.label || (pt ? `Certo!${xpPart} +${earned} ${coinWord}${streakPart}` : `Correct!${xpPart} +${earned} ${coinWord}${streakPart}`);
      showPill("ok", msg);
    }
    return { coins: earned, combo: R.combo, totalCoins: R.coins };
  }

  function onWrong(opts) {
    const o = opts || {};
    const R = getRewards();
    R.wrongCount += 1;
    R.combo = 0;
    saveState();

    if (!o.silentAudio) playSfx("wrong");
    syncHeader();

    if (!o.silentVisual) {
      if (o.el) pulseTarget(o.el, "ul-shake");
      const pt = lang() === "pt";
      const msg = o.label || (pt ? "Quase! Veja a resposta certa." : "Almost! Check the right answer.");
      showPill("no", msg);
    }
    return { combo: 0, totalCoins: R.coins };
  }

  function onComplete(opts) {
    const o = opts || {};
    const R = getRewards();
    const score = Number(o.score) || 0;
    const total = Number(o.total) || 0;
    const passed = total > 0 ? score >= Math.ceil(total * 0.5) : true;
    const bonus = typeof o.bonusCoins === "number" ? o.bonusCoins : (passed ? 10 : 3);
    R.coins += Math.max(0, bonus);
    saveState();

    if (!o.silentAudio) playSfx("complete");
    syncHeader();

    if (!o.silentVisual && bonus > 0) {
      const pt = lang() === "pt";
      showPill("done", pt ? `Etapa concluída! +${bonus} Moedas` : `Round complete! +${bonus} Coins`);
    }
    return { bonus, totalCoins: R.coins };
  }

  function feedback(ok, opts) {
    return ok ? onCorrect(opts) : onWrong(opts);
  }

  function toggleMute() {
    const R = getRewards();
    R.sfxMuted = !R.sfxMuted;
    saveState();
    syncHeader();
    if (!R.sfxMuted) playSfx("correct");
    return R.sfxMuted;
  }

  function resetRewards(keepMute) {
    const U = URef();
    const prevMute = isMuted();
    const nextMute = keepMute === false ? false : prevMute;
    const fresh = {
      _init: true,
      coins: 0,
      combo: 0,
      bestCombo: 0,
      correctCount: 0,
      wrongCount: 0,
      sfxMuted: nextMute
    };
    if (U && U.state) {
      U.state.rewards = fresh;
      saveState();
    }
    lastCoinShown = 0;
    syncHeader();
    return fresh;
  }

  /* ── Traditional Ethiopian Avatars (Female & Male) ─────────────── */
  function defaultProfile() {
    return {
      gender: "female",
      skin: 1,
      unlocked: DEFAULT_UNLOCKED.slice(),
      equipped: {
        garment: "basic_shemma",
        shawl: "none",
        headwear: "hair_natural",
        accessory: "none"
      }
    };
  }

  function loadProfile() {
    const def = defaultProfile();
    try {
      const raw = JSON.parse(localStorage.getItem(AVATAR_KEY) || "null");
      if (!raw || typeof raw !== "object") return def;
      const gender = raw.gender === "male" ? "male" : "female";
      const skin = typeof raw.skin === "number" && raw.skin >= 0 && raw.skin < SKIN_TONES.length ? Math.floor(raw.skin) : 1;
      const unlockedSet = new Set(DEFAULT_UNLOCKED);
      if (Array.isArray(raw.unlocked)) {
        raw.unlocked.forEach((id) => {
          if (findItem(id)) unlockedSet.add(id);
        });
      }
      const eq = raw.equipped && typeof raw.equipped === "object" ? raw.equipped : {};
      const equipped = {
        garment: findItem(eq.garment, "garment") && unlockedSet.has(eq.garment) ? eq.garment : "basic_shemma",
        shawl: findItem(eq.shawl, "shawl") && unlockedSet.has(eq.shawl) ? eq.shawl : "none",
        headwear: findItem(eq.headwear, "headwear") && unlockedSet.has(eq.headwear) ? eq.headwear : "hair_natural",
        accessory: findItem(eq.accessory, "accessory") && unlockedSet.has(eq.accessory) ? eq.accessory : "none"
      };
      return { gender, skin, unlocked: Array.from(unlockedSet), equipped };
    } catch (e) {
      return def;
    }
  }

  function saveProfile(p) {
    try {
      localStorage.setItem(AVATAR_KEY, JSON.stringify(p));
      window.UniLingoAccounts?.syncActiveAvatar?.(p);
    } catch (e) {}
  }

  function getProfile() {
    return loadProfile();
  }

  function isUnlocked(profile, item) {
    if (!item) return false;
    if (item.cost === 0) return true;
    return profile.unlocked.includes(itemIdOf(item));
  }

  let svgSeq = 0;

  // Helper: Geometric Tibeb Strip (diamonds + chevrons + stripes, strictly ZERO cross motifs)
  function tibebPatternPaths(x, y, w, h, pal) {
    const midY = y + h / 2;
    const step = 12;
    const diamonds = [];
    for (let dx = x + 6; dx <= x + w - 6; dx += step) {
      diamonds.push(`<polygon points="${dx},${midY - 3.6} ${dx + 3.6},${midY} ${dx},${midY + 3.6} ${dx - 3.6},${midY}" fill="${pal.secondary}"/>`);
      diamonds.push(`<circle cx="${dx}" cy="${midY}" r="1.2" fill="${pal.accent || "#ffffff"}"/>`);
    }
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${pal.primary}"/>
      <line x1="${x}" y1="${y + 2}" x2="${x + w}" y2="${y + 2}" stroke="${pal.secondary}" stroke-width="1.5"/>
      <line x1="${x}" y1="${y + h - 2}" x2="${x + w}" y2="${y + h - 2}" stroke="${pal.secondary}" stroke-width="1.5"/>
      ${diamonds.join("")}
    `;
  }

  function renderAvatarSVG(profileInput, opts) {
    const o = opts || {};
    const p = profileInput || loadProfile();
    const eq = o.overrideEquipped ? Object.assign({}, p.equipped, o.overrideEquipped) : p.equipped;
    const gender = p.gender === "male" ? "male" : "female";
    const sk = SKIN_TONES[p.skin] || SKIN_TONES[1];
    const gItem = findItem(eq.garment, "garment") || findItem("basic_shemma", "garment");
    const sItem = findItem(eq.shawl, "shawl") || findItem("none", "shawl");
    const hItem = findItem(eq.headwear, "headwear") || findItem("hair_natural", "headwear");
    const aItem = findItem(eq.accessory, "accessory") || findItem("none", "accessory");

    const uid = "w6av" + (++svgSeq) + "_";
    const size = o.size || 200;
    const isMini = !!o.mini;
    const wAttr = isMini ? `width="${size}" height="${size}" preserveAspectRatio="xMidYMin slice"` : `width="200" height="220"`;
    const pal = gItem.palette;

    // 1. Hair back layer
    const hairBack = gender === "female"
      ? (hItem.id === "shash_wrap"
        ? `<path d="M54,96 C52,52 72,30 100,30 C128,30 148,52 146,96 L150,140 C138,146 62,146 50,140 Z" fill="${hItem.palette.primary}" stroke="#d8ccb4" stroke-width="1.2"/>`
        : `<ellipse cx="100" cy="48" rx="34" ry="26" fill="#1b1512"/>
           <path d="M56,98 C54,54 72,38 100,38 C128,38 146,54 144,98 C142,118 134,132 128,136 L72,136 C66,132 58,118 56,98 Z" fill="#1f1916"/>`)
      : `<path d="M61,94 C59,54 74,38 100,38 C126,38 141,54 139,94 Z" fill="#1f1916"/>`;

    // 2. Torso & Garment (Gender-tailored silhouettes, zero cross motifs)
    const shoulderW = gender === "male" ? { lx: 30, rx: 170, neckW: 20 } : { lx: 38, rx: 162, neckW: 17 };
    const torsoPath = gender === "male"
      ? `M30,220 L34,168 C36,152 58,142 80,138 L120,138 C142,142 164,152 166,168 L170,220 Z`
      : `M38,220 L42,170 C45,153 64,144 83,140 L117,140 C136,144 155,153 158,170 L162,220 Z`;

    const garmentTrim = gender === "male"
      ? `
        <!-- Tailored Ethiopian Men's Mandarin Collar + Vertical Tibeb Placket (no cross) -->
        <path d="M80,138 L100,148 L120,138 L120,147 L100,157 L80,147 Z" fill="${pal.primary}"/>
        <rect x="92" y="153" width="16" height="54" rx="3" fill="${pal.primary}"/>
        <polygon points="100,160 105,166 100,172 95,166" fill="${pal.secondary}"/>
        <polygon points="100,176 105,182 100,188 95,182" fill="${pal.accent}"/>
        <polygon points="100,192 105,198 100,204 95,198" fill="${pal.secondary}"/>
        ${gItem.id === "harar_indigo" ? `<path d="M34,172 L56,160 L56,220 L30,220 Z M166,172 L144,160 L144,220 L170,220 Z" fill="${pal.primary}" opacity="0.9"/>` : ""}
        ${gItem.id === "gondar_royal" ? `<path d="M62,144 L138,208 L130,218 L54,152 Z" fill="${pal.primary}" opacity="0.92"/><path d="M68,148 L134,204" stroke="${pal.secondary}" stroke-width="2.5" stroke-dasharray="6 4"/>` : ""}
        ${gItem.id === "addis_festive" ? tibebPatternPaths(34, 204, 132, 13, pal) : tibebPatternPaths(36, 207, 128, 10, pal)}
      `
      : `
        <!-- Tailored Habesha Kemis Scoop/Keyhole Neckline + Geometric Diamond Tibeb (no cross) -->
        <path d="M80,140 Q100,158 120,140 L125,152 Q100,172 75,152 Z" fill="${pal.primary}"/>
        <path d="M82,145 Q100,162 118,145" fill="none" stroke="${pal.secondary}" stroke-width="2"/>
        <path d="M88,162 L112,162 L108,206 L92,206 Z" fill="${pal.primary}"/>
        <polygon points="100,168 106,175 100,182 94,175" fill="${pal.secondary}"/>
        <polygon points="100,186 106,193 100,200 94,193" fill="${pal.accent}"/>
        ${gItem.id === "harar_indigo" ? `<path d="M42,174 L63,160 L63,220 L38,220 Z M158,174 L137,160 L137,220 L162,220 Z" fill="${pal.primary}" opacity="0.9"/>` : ""}
        ${gItem.id === "gondar_royal" ? `<path d="M68,146 L142,208 L134,218 L60,154 Z" fill="${pal.primary}" opacity="0.9"/><path d="M72,150 L138,206" stroke="${pal.secondary}" stroke-width="2.5" stroke-dasharray="6 4"/>` : ""}
        ${gItem.id === "addis_festive" ? tibebPatternPaths(40, 203, 120, 14, pal) : tibebPatternPaths(42, 207, 116, 10, pal)}
      `;

    // 3. Neck & Head
    const neckPath = gender === "male"
      ? `<path d="M85,116 L85,144 Q100,152 115,144 L115,116 Z" fill="${sk.shade}"/>`
      : `<path d="M88,118 L88,146 Q100,153 112,146 L112,118 Z" fill="${sk.shade}"/>`;

    const facePath = gender === "male"
      ? `<path d="M66,78 C66,54 81,46 100,46 C119,46 134,54 134,78 C134,104 122,126 100,128 C78,126 66,104 66,78 Z" fill="${sk.base}"/>`
      : `<path d="M68,78 C68,55 82,47 100,47 C118,47 132,55 132,78 C132,102 120,124 100,126 C80,124 68,102 68,78 Z" fill="${sk.base}"/>`;

    const ears = `
      <ellipse cx="${gender === "male" ? 65 : 67}" cy="88" rx="5.5" ry="9" fill="${sk.shade}"/>
      <ellipse cx="${gender === "male" ? 135 : 133}" cy="88" rx="5.5" ry="9" fill="${sk.shade}"/>
      ${gender === "female" ? `<circle cx="67" cy="96" r="2.6" fill="#f2b705"/><circle cx="133" cy="96" r="2.6" fill="#f2b705"/>` : ""}
    `;

    // Facial features — refined, calm, non-childish Ling editorial portraiture
    const facialFeatures = `
      <!-- Soft cheekbone warmth -->
      <ellipse cx="79" cy="96" rx="7" ry="4" fill="${sk.lip}" opacity="0.16"/>
      <ellipse cx="121" cy="96" rx="7" ry="4" fill="${sk.lip}" opacity="0.16"/>
      <!-- Brows -->
      <path d="M76,77 Q85,73 93,76" fill="none" stroke="#1c1410" stroke-width="${gender === "male" ? 3 : 2.3}" stroke-linecap="round"/>
      <path d="M107,76 Q115,73 124,77" fill="none" stroke="#1c1410" stroke-width="${gender === "male" ? 3 : 2.3}" stroke-linecap="round"/>
      <!-- Expressive eyes -->
      <ellipse cx="85" cy="85" rx="6.2" ry="4.4" fill="#fffdf9"/>
      <ellipse cx="115" cy="85" rx="6.2" ry="4.4" fill="#fffdf9"/>
      <circle cx="85.5" cy="85" r="3.4" fill="#231610"/>
      <circle cx="115.5" cy="85" r="3.4" fill="#231610"/>
      <circle cx="86.7" cy="83.8" r="1.1" fill="#ffffff"/>
      <circle cx="116.7" cy="83.8" r="1.1" fill="#ffffff"/>
      <path d="M78.5,83.5 Q85,79.5 91.5,83.5" fill="none" stroke="#1c1410" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M108.5,83.5 Q115,79.5 121.5,83.5" fill="none" stroke="#1c1410" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Nose bridge & tip -->
      <path d="M100,83 L98.5,98 Q100,101 103.5,99" fill="none" stroke="${sk.shade}" stroke-width="2" stroke-linecap="round"/>
      <!-- Serene smile -->
      <path d="M90,108 Q100,115 110,108" fill="none" stroke="${sk.lip}" stroke-width="2.4" stroke-linecap="round"/>
      ${gender === "male" ? `<path d="M72,102 C74,119 86,127 100,128 C114,127 126,119 128,102 C125,113 115,120 100,121 C85,120 75,113 72,102 Z" fill="#1f1916" opacity="0.52"/>` : ""}
    `;

    // 4. Hair / Headwear front layer
    let hairFront = "";
    if (gender === "female") {
      if (hItem.id === "shash_wrap") {
        hairFront = `
          <path d="M62,74 C66,46 84,36 100,36 C116,36 134,46 138,74 C124,62 110,59 100,62 C90,59 76,62 62,74 Z" fill="${hItem.palette.primary}" stroke="#d8ccb4" stroke-width="1.2"/>
          <path d="M66,64 Q100,52 134,64" fill="none" stroke="${hItem.palette.secondary}" stroke-width="4.5"/>
          <path d="M68,64 Q100,52 132,64" fill="none" stroke="${hItem.palette.accent}" stroke-width="1.5" stroke-dasharray="5 5"/>
        `;
      } else {
        // Shuruba braided hairline
        hairFront = `
          <path d="M65,78 C66,52 80,42 100,42 C120,42 134,52 135,78 C126,64 114,58 100,59 C86,58 74,64 65,78 Z" fill="#1f1916"/>
          <path d="M76,50 L82,60 M88,46 L91,58 M100,45 L100,58 M112,46 L109,58 M124,50 L118,60" stroke="#362b26" stroke-width="1.6" stroke-linecap="round"/>
        `;
        if (hItem.id === "tibeb_band") {
          hairFront += `
            <path d="M65,70 Q100,56 135,70 L134,62 Q100,48 66,62 Z" fill="${hItem.palette.primary}"/>
            <path d="M68,65 Q100,52 132,65" fill="none" stroke="${hItem.palette.secondary}" stroke-width="2" stroke-dasharray="4 4"/>
          `;
        } else if (hItem.id === "coffee_laurel") {
          hairFront += `
            <path d="M66,66 Q100,48 134,66" fill="none" stroke="${hItem.palette.primary}" stroke-width="3.5" stroke-linecap="round"/>
            ${[72, 84, 100, 116, 128].map((lx, idx) => {
              const ly = 64 - Math.sin((idx / 4) * Math.PI) * 10;
              return `<circle cx="${lx}" cy="${ly}" r="4.2" fill="${hItem.palette.secondary}"/><circle cx="${lx}" cy="${ly}" r="1.6" fill="${hItem.palette.primary}"/>`;
            }).join("")}
          `;
        }
      }
    } else {
      if (hItem.id === "shash_wrap") {
        // Tailored Ethiopian Kofiya cap
        hairFront = `
          <path d="M63,72 C64,45 78,36 100,36 C122,36 136,45 137,72 Z" fill="${hItem.palette.primary}" stroke="#d8ccb4" stroke-width="1.2"/>
          <rect x="63" y="65" width="74" height="8" rx="3" fill="${hItem.palette.secondary}"/>
          <path d="M68,69 L132,69" stroke="${hItem.palette.accent}" stroke-width="2" stroke-dasharray="5 5"/>
        `;
      } else {
        hairFront = `
          <path d="M64,76 C64,49 78,40 100,40 C122,40 136,49 136,76 C126,62 114,57 100,57 C86,57 74,62 64,76 Z" fill="#1f1916"/>
        `;
        if (hItem.id === "tibeb_band") {
          hairFront += `
            <path d="M64,69 Q100,58 136,69 L136,61 Q100,50 64,61 Z" fill="${hItem.palette.primary}"/>
            <path d="M68,64 Q100,54 132,64" fill="none" stroke="${hItem.palette.secondary}" stroke-width="2" stroke-dasharray="4 4"/>
          `;
        } else if (hItem.id === "coffee_laurel") {
          hairFront += `
            <path d="M65,65 Q100,49 135,65" fill="none" stroke="${hItem.palette.primary}" stroke-width="3.5" stroke-linecap="round"/>
            ${[73, 85, 100, 115, 127].map((lx, idx) => {
              const ly = 63 - Math.sin((idx / 4) * Math.PI) * 9;
              return `<circle cx="${lx}" cy="${ly}" r="4" fill="${hItem.palette.secondary}"/><circle cx="${lx}" cy="${ly}" r="1.5" fill="${hItem.palette.primary}"/>`;
            }).join("")}
          `;
        }
      }
    }

    // 5. Shawl layer (Netela / Gabi / Kuta)
    let shawlLayer = "";
    const sp = sItem.palette;
    if (sItem.id === "netela_classic") {
      shawlLayer = `
        <path d="M40,158 C56,142 74,142 86,154 L72,220 L32,220 Z" fill="${sp.cloth}" stroke="${sp.edge}" stroke-width="1.2"/>
        <path d="M42,202 L74,202 L72,212 L38,212 Z" fill="${sp.primary}"/>
        <line x1="40" y1="205" x2="73" y2="205" stroke="${sp.secondary}" stroke-width="1.8"/>
        <line x1="39" y1="209" x2="72" y2="209" stroke="${sp.accent}" stroke-width="1.5"/>
      `;
    } else if (sItem.id === "gabi_warm") {
      shawlLayer = `
        <path d="M28,176 C44,146 68,140 86,152 C98,162 114,162 130,148 C148,144 164,154 168,176 L170,220 L28,220 Z" fill="${sp.cloth}" stroke="${sp.edge}" stroke-width="1.4" opacity="0.95"/>
        <path d="M36,192 Q100,208 164,192 L166,204 Q100,220 34,204 Z" fill="${sp.primary}"/>
        <path d="M40,198 Q100,213 160,198" fill="none" stroke="${sp.secondary}" stroke-width="2.2" stroke-dasharray="6 5"/>
      `;
    } else if (sItem.id === "kuta_ceremonial") {
      shawlLayer = `
        <path d="M32,162 C48,140 72,140 85,152 L74,220 L28,220 Z" fill="${sp.cloth}" stroke="${sp.edge}" stroke-width="1.2"/>
        <path d="M168,162 C152,140 128,140 115,152 L126,220 L172,220 Z" fill="${sp.cloth}" stroke="${sp.edge}" stroke-width="1.2"/>
        ${tibebPatternPaths(30, 196, 44, 10, sp)}
        ${tibebPatternPaths(126, 196, 44, 10, sp)}
      `;
    }

    // 6. Accessory layer (strictly ZERO cross motifs!)
    let accLayer = "";
    const aid = itemIdOf(aItem);
    if (aid === "buna_sini") {
      accLayer = `
        <g transform="translate(142,166)">
          <circle cx="20" cy="20" r="20" fill="#ffffff" stroke="#0b6b45" stroke-width="2"/>
          <path d="M10,16 L30,16 L26,29 L14,29 Z" fill="#fffdf9" stroke="#0b6b45" stroke-width="1.8"/>
          <ellipse cx="20" cy="16" rx="10" ry="2.5" fill="#4f2a18"/>
          <path d="M9,30 Q20,34 31,30" fill="none" stroke="#f2b705" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M16,11 Q14,7 17,4 M23,11 Q21,7 24,4" fill="none" stroke="#94a399" stroke-width="1.4" stroke-linecap="round"/>
        </g>
      `;
    } else if (aid === "jebena_pin") {
      accLayer = `
        <g transform="translate(124,158)">
          <circle cx="15" cy="15" r="14" fill="#fff9e6" stroke="#f2b705" stroke-width="2"/>
          <circle cx="15" cy="19" r="6.2" fill="#7c2d12"/>
          <rect x="13.3" y="8" width="3.4" height="7" rx="1.2" fill="#7c2d12"/>
          <path d="M19,17 Q23,15 21,21" fill="none" stroke="#7c2d12" stroke-width="1.6"/>
          <path d="M7,21 Q10,13 13,17" fill="none" stroke="#0b6b45" stroke-width="2" stroke-linecap="round"/>
        </g>
      `;
    } else if (aid === "fidel_scroll") {
      accLayer = `
        <g transform="translate(136,154)">
          <rect x="2" y="4" width="42" height="46" rx="6" fill="#f8eed6" stroke="#b38700" stroke-width="2"/>
          <rect x="2" y="10" width="42" height="6" fill="#0b6b45"/>
          <line x1="2" y1="13" x2="44" y2="13" stroke="#f2b705" stroke-width="1.5"/>
          <text x="23" y="34" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-size="13" font-weight="700" fill="#14211a">ሰላም</text>
        </g>
      `;
    } else if (aid === "brass_medallion") {
      // Strictly circular concentric disc with 6-dot sunburst rosette — NO cross
      accLayer = `
        <g>
          <path d="M84,142 Q100,164 116,142" fill="none" stroke="#b38700" stroke-width="2"/>
          <circle cx="100" cy="166" r="10.5" fill="#f2b705" stroke="#8a5a00" stroke-width="1.8"/>
          <circle cx="100" cy="166" r="6.5" fill="none" stroke="#8a5a00" stroke-width="1.1"/>
          <circle cx="100" cy="166" r="2.3" fill="#0b6b45"/>
          ${[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = (100 + Math.cos(rad) * 4.7).toFixed(1);
            const cy = (166 + Math.sin(rad) * 4.7).toFixed(1);
            return `<circle cx="${cx}" cy="${cy}" r="1.1" fill="#8a5a00"/>`;
          }).join("")}
        </g>
      `;
    }

    return `<svg viewBox="0 0 200 220" ${wAttr} role="img" aria-label="${gender === "female" ? "Selam Ethiopian Avatar" : "Dawit Ethiopian Avatar"}">
      <defs>
        <linearGradient id="${uid}bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#eaf5ee"/>
          <stop offset="100%" stop-color="#f8f2e4"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="200" height="220" rx="22" fill="url(#${uid}bg)"/>
      <!-- Subtle woven arch backdrop -->
      <circle cx="100" cy="96" r="72" fill="#0b6b45" opacity="0.07"/>
      <circle cx="100" cy="96" r="62" fill="none" stroke="#f2b705" stroke-width="1.4" stroke-dasharray="4 6" opacity="0.45"/>
      ${hairBack}
      <path d="${torsoPath}" fill="${pal.cloth}" stroke="${pal.fold}" stroke-width="1.4"/>
      ${garmentTrim}
      ${neckPath}
      ${shawlLayer}
      ${ears}
      ${facePath}
      ${facialFeatures}
      ${hairFront}
      ${accLayer}
    </svg>`;
  }

  function renderMini(size, overrideProfile) {
    return renderAvatarSVG(overrideProfile || loadProfile(), { mini: true, size: size || 34 });
  }

  function renderFull(overrideProfile) {
    return renderAvatarSVG(overrideProfile || loadProfile(), { mini: false });
  }

  function equip(itemId, cat) {
    const p = loadProfile();
    const item = findItem(itemId, cat);
    if (!item) return { ok: false, reason: "not_found" };
    if (!isUnlocked(p, item)) return { ok: false, reason: "locked" };
    p.equipped[item.cat] = itemIdOf(item);
    saveProfile(p);
    playSfx("unlock");
    syncHeader();
    return { ok: true, profile: p };
  }

  function unlock(itemId) {
    const p = loadProfile();
    const item = findItem(itemId);
    if (!item) return { ok: false, reason: "not_found" };
    const canonId = itemIdOf(item);
    if (isUnlocked(p, item)) {
      p.equipped[item.cat] = canonId;
      saveProfile(p);
      syncHeader();
      return { ok: true, already: true, profile: p };
    }
    const R = getRewards();
    if (R.coins < item.cost) {
      const U = URef();
      const pt = lang() === "pt";
      const msg = pt
        ? `Precisa de ${item.cost} moedas para desbloquear (você tem ${R.coins}).`
        : `Need ${item.cost} coins to unlock (you have ${R.coins}).`;
      if (U && typeof U.toast === "function") U.toast(msg);
      playSfx("wrong");
      return { ok: false, reason: "insufficient_coins", needed: item.cost - R.coins };
    }
    R.coins -= item.cost;
    saveState();
    p.unlocked.push(canonId);
    p.equipped[item.cat] = canonId;
    saveProfile(p);
    playSfx("unlock");
    syncHeader();
    const pt = lang() === "pt";
    showPill("done", pt ? `Desbloqueado: ${item.pt}!` : `Unlocked: ${item.en}!`);
    return { ok: true, profile: p, remainingCoins: R.coins };
  }

  function setGender(g) {
    const p = loadProfile();
    p.gender = g === "male" ? "male" : "female";
    saveProfile(p);
    syncHeader();
    return p;
  }

  function setSkin(idx) {
    const p = loadProfile();
    p.skin = Math.max(0, Math.min(SKIN_TONES.length - 1, Number(idx) || 0));
    saveProfile(p);
    syncHeader();
    return p;
  }

  function reset() {
    const keptGender = (window.UniLingoAccounts?.getActive?.()?.gender || loadProfile().gender) === "male" ? "male" : "female";
    const def = defaultProfile();
    def.gender = keptGender;
    saveProfile(def);
    syncHeader();
    return def;
  }

  function openStudio() {
    if (location.hash === "#avatar") {
      const U = URef();
      if (U && typeof U.route === "function") U.route();
    } else {
      location.hash = "#avatar";
    }
  }

  /* ── Avatar Studio View (#avatar) ──────────────────────────────── */
  let activeCat = "garment";
  let previewItem = null; // { cat, id, title }

  const CAT_LABELS = {
    garment: { pt: "Vestimenta", en: "Garments" },
    shawl: { pt: "Netela & Gabi", en: "Shawls" },
    headwear: { pt: "Cabeça", en: "Headwear" },
    accessory: { pt: "Acessórios", en: "Accessories" }
  };

  function itemSwatchSVG(item) {
    const pal = item.palette || {};
    const c1 = pal.primary || "#0b6b45";
    const c2 = pal.secondary || "#f2b705";
    const c3 = pal.accent || "#d7263d";
    return `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <rect x="2" y="2" width="22" height="22" rx="6" fill="${c1}"/>
      <polygon points="13,5 21,13 13,21 5,13" fill="${c2}"/>
      <circle cx="13" cy="13" r="3" fill="${c3}"/>
    </svg>`;
  }

  function renderStudioHTML() {
    injectStyles();
    const U = URef();
    const pt = lang() === "pt";
    const R = getRewards();
    const p = loadProfile();
    const override = previewItem ? { [previewItem.cat]: previewItem.id } : null;
    const catItems = CATALOG.filter((x) => x.cat === activeCat);
    const totalAcc = R.correctCount + R.wrongCount;
    const accPct = totalAcc ? Math.round((R.correctCount / totalAcc) * 100) + "%" : "—";

    const banner = U && typeof U.levelBanner === "function"
      ? U.levelBanner(
          "avatar",
          pt ? "Estúdio Cultural · Tibeb" : "Cultural Studio · Tibeb",
          pt ? "Meu Avatar Etíope" : "My Ethiopian Avatar",
          pt ? "Ganhe moedas respondendo certo e vista trajes tradicionais com bordados tibeb."
             : "Earn coins from right answers and equip traditional garments with geometric tibeb trim."
        )
      : `<section class="lhero"><h1>${pt ? "Meu Avatar Etíope" : "My Ethiopian Avatar"}</h1></section>`;

    return `${banner}
      <div class="w6-studio-grid">
        <section class="w6-stage-card" aria-label="${pt ? "Pré-visualização do Avatar" : "Avatar Preview"}">
          <div class="w6-stage" id="w6-stage-svg">${renderAvatarSVG(p, { overrideEquipped: override })}</div>
          ${previewItem ? `<div class="w6-preview-bar"><span>👁 ${pt ? "Prévia:" : "Previewing:"} ${esc(previewItem.title)}</span><button class="ib" type="button" id="w6-clear-prev" style="min-height:28px;padding:2px 8px;font-size:12px">${pt ? "Limpar" : "Clear"}</button></div>` : ""}

          <div class="w6-ctrl-row">
            <span class="w6-ctrl-lbl">${pt ? "Modelo" : "Style"}</span>
            <div class="w6-gender-seg">
              <button type="button" class="w6-gbtn" data-w6-gender="female" aria-pressed="${p.gender === "female"}">Selam / Almaz</button>
              <button type="button" class="w6-gbtn" data-w6-gender="male" aria-pressed="${p.gender === "male"}">Dawit / Yohannes</button>
            </div>
          </div>

          <div class="w6-ctrl-row">
            <span class="w6-ctrl-lbl">${pt ? "Tom de pele" : "Skin tone"}</span>
            <div class="w6-skins">
              ${SKIN_TONES.map((s) => `<button type="button" class="w6-skin" data-w6-skin="${s.id}" style="background:${s.base}" aria-pressed="${p.skin === s.id}" aria-label="${esc(pt ? s.name_pt : s.name_en)}" title="${esc(pt ? s.name_pt : s.name_en)}"></button>`).join("")}
            </div>
          </div>

          <div class="w6-stats">
            <div class="w6-stat"><b data-w6-coins>${R.coins}</b><small>${pt ? "Moedas" : "Coins"}</small></div>
            <div class="w6-stat"><b data-w6-best-combo>${R.bestCombo}</b><small>${pt ? "Melhor Seq." : "Best Streak"}</small></div>
            <div class="w6-stat"><b>${accPct}</b><small>${pt ? "Precisão" : "Accuracy"}</small></div>
          </div>

          <div class="w6-sfx-row">
            <button type="button" class="ib" id="w6-sfx-toggle" data-w6-mute aria-pressed="${isMuted()}" style="flex:1">
              ${isMuted() ? (pt ? "🔇 Som desligado" : "🔇 SFX Muted") : (pt ? "🔊 Efeitos sonoros ativos" : "🔊 SFX Active")}
            </button>
          </div>
        </section>

        <section class="w6-wardrobe" aria-label="${pt ? "Guarda-roupa Etíope" : "Ethiopian Wardrobe"}">
          <div class="w6-cat-tabs" role="tablist">
            ${Object.keys(CAT_LABELS).map((c) => {
              const allC = CATALOG.filter((x) => x.cat === c);
              const unlC = allC.filter((x) => isUnlocked(p, x)).length;
              return `<button type="button" class="w6-cat-tab" data-w6-cat="${c}" aria-pressed="${activeCat === c}">${esc(pt ? CAT_LABELS[c].pt : CAT_LABELS[c].en)} (${unlC}/${allC.length})</button>`;
            }).join("")}
          </div>

          <div class="w6-items">
            ${catItems.map((it) => {
              const cid = itemIdOf(it);
              const unlocked = isUnlocked(p, it);
              const equipped = p.equipped[it.cat] === cid;
              const isPrev = previewItem && previewItem.cat === it.cat && previewItem.id === cid;
              const canBuy = R.coins >= it.cost;
              const title = pt ? it.pt : it.en;
              const desc = pt ? it.desc_pt : it.desc_en;
              return `<article class="w6-item ${equipped ? "equipped" : ""} ${isPrev ? "previewing" : ""}">
                <div class="w6-item-top">
                  <div class="w6-swatch">${itemSwatchSVG(it)}</div>
                  <span class="w6-cost ${it.cost === 0 ? "free" : ""}">${it.cost === 0 ? (pt ? "Inicial" : "Starter") : `${it.cost} ${pt ? "Moedas" : "Coins"}`}</span>
                </div>
                <h4>${esc(title)}</h4>
                <p>${esc(desc)}</p>
                <div class="w6-item-act">
                  ${unlocked
                    ? `<button type="button" class="btn ${equipped ? "o" : ""}" data-w6-equip="${esc(cid)}" data-w6-icat="${it.cat}" ${equipped ? "disabled" : ""}>${equipped ? (pt ? "✓ Equipado" : "✓ Equipped") : (pt ? "Equipar" : "Equip")}</button>`
                    : `<button type="button" class="btn o" data-w6-prev="${esc(cid)}" data-w6-icat="${it.cat}" data-w6-title="${esc(title)}">${isPrev ? (pt ? "Vendo" : "Viewing") : (pt ? "Provar" : "Preview")}</button>
                       <button type="button" class="btn y" data-w6-unlock="${esc(cid)}" data-w6-icat="${it.cat}" ${canBuy ? "" : `title="${pt ? "Moedas insuficientes" : "Not enough coins"}"`}>${pt ? "Desbloquear" : "Unlock"}</button>`
                  }
                </div>
              </article>`;
            }).join("")}
          </div>
        </section>
      </div>`;
  }

  function bindStudio(root) {
    const scope = root || document.getElementById("app") || document;
    const rerender = () => {
      const app = document.getElementById("app");
      if (app) {
        app.innerHTML = renderStudioHTML();
        bindStudio(app);
      }
    };

    const clearPrev = scope.querySelector("#w6-clear-prev");
    if (clearPrev) clearPrev.onclick = () => { previewItem = null; rerender(); };

    scope.querySelectorAll("[data-w6-gender]").forEach((b) => {
      b.onclick = () => {
        setGender(b.dataset.w6Gender);
        rerender();
      };
    });

    scope.querySelectorAll("[data-w6-skin]").forEach((b) => {
      b.onclick = () => {
        setSkin(+b.dataset.w6Skin);
        rerender();
      };
    });

    const muteBtn = scope.querySelector("#w6-sfx-toggle");
    if (muteBtn) muteBtn.onclick = () => toggleMute();

    scope.querySelectorAll("[data-w6-cat]").forEach((b) => {
      b.onclick = () => {
        activeCat = b.dataset.w6Cat;
        rerender();
      };
    });

    scope.querySelectorAll("[data-w6-prev]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.w6Prev;
        const cat = b.dataset.w6Icat;
        if (previewItem && previewItem.cat === cat && previewItem.id === id) {
          previewItem = null;
        } else {
          previewItem = { cat, id, title: b.dataset.w6Title || id };
        }
        rerender();
      };
    });

    scope.querySelectorAll("[data-w6-equip]").forEach((b) => {
      b.onclick = () => {
        equip(b.dataset.w6Equip, b.dataset.w6Icat);
        previewItem = null;
        rerender();
      };
    });

    scope.querySelectorAll("[data-w6-unlock]").forEach((b) => {
      b.onclick = () => {
        const res = unlock(b.dataset.w6Unlock);
        if (res.ok) {
          previewItem = null;
          rerender();
        }
      };
    });
  }

  /* ── Public Contracts & Host Integration ───────────────────────── */
  const UniLingoRewards = {
    playSfx,
    getState: getRewards,
    onCorrect,
    onWrong,
    onComplete,
    feedback,
    toggleMute,
    isMuted,
    resetRewards,
    syncHeader
  };

  const UniLingoAvatars = {
    renderMini,
    renderFull,
    openStudio,
    getProfile,
    equip,
    unlock,
    setGender,
    setSkin,
    reset,
    CATALOG,
    SKIN_TONES
  };

  window.UniLingoRewards = UniLingoRewards;
  window.UniLingoAvatars = UniLingoAvatars;
  window.UniLingoViews = window.UniLingoViews || {};
  window.UniLingoViews.avatar = {
    render: () => renderStudioHTML(),
    init: (root) => bindStudio(root)
  };

  function attachToHost() {
    const U = URef();
    if (U) {
      U.feedback = feedback;
      U.playSfx = playSfx;
      U.rewards = UniLingoRewards;
      U.avatars = UniLingoAvatars;
      if (typeof U.chips === "function" && !U.chips._w6Wrapped) {
        const origChips = U.chips;
        const wrapped = function () {
          const out = origChips.apply(this, arguments);
          syncHeader();
          return out;
        };
        wrapped._w6Wrapped = true;
        U.chips = wrapped;
      }
    }
    getRewards();
    syncHeader();
  }

  window.addEventListener("unilingo:activity", () => syncHeader());
  window.addEventListener("unilingo:account-changed", () => {
    lastCoinShown = null;
    previewItem = null;
    getRewards();
    syncHeader();
    if (location.hash === "#avatar") {
      const app = document.getElementById("app");
      if (app) {
        app.innerHTML = renderStudioHTML();
        bindStudio(app);
      }
    }
  });

  attachToHost();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachToHost);
  }
})();
