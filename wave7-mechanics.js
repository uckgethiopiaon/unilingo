/* UniLingo Wave 7 — 12 Approachable Interactive Mechanics & Scaffolding */
(function () {
  "use strict";

  const STORAGE_KEY = "unilingo-mechanics-v1";
  const SRS_KEY = "unilingo-srs-v1";
  const STYLE_ID = "w7-style";
  const DAILY_TARGETS = [10, 20, 30];
  const CHEST_STEP_XP = 50;
  const CHEST_COIN_REWARD = 15;
  const DAY_MS = 24 * 60 * 60 * 1000;

  const W7_MODES = [
    "tiles",
    "repair",
    "sprint",
    "tricky",
    "deck",
    "roleplay",
    "fidel",
    "echo",
  ];

  const FIDEL_POOL_IDS = ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "s1", "m1", "m6"];
  const SINGLE_FIDEL_WORD_IDS = [
    "g01",
    "g10",
    "g11",
    "g19",
    "g22",
    "v153",
    "l03_1",
    "l03_2",
    "l03_3",
    "l03_4",
  ];

  const VOWEL_MARK_HINTS = {
    l1: { pt: "1ª ordem (base) · som “â”", en: "1st order (base shape) · “uh” sound" },
    l2: { pt: "2ª ordem (tracinho no meio à direita) · som “u”", en: "2nd order (middle-right tick) · “oo” sound" },
    l3: { pt: "3ª ordem (tracinho embaixo à direita) · som “i”", en: "3rd order (bottom-right tick) · “ee” sound" },
    l4: { pt: "4ª ordem (perna direita longa) · som “a”", en: "4th order (longer right leg) · “ah” sound" },
    l5: { pt: "5ª ordem (anel embaixo à direita) · som “ê”", en: "5th order (small bottom-right ring) · “ay” sound" },
    l6: { pt: "6ª ordem (forma quebrada) · quase sem vogal", en: "6th order (broken top/side) · almost no vowel" },
    l7: { pt: "7ª ordem (tracinho em cima à direita) · som “ô”", en: "7th order (top-right tick) · “oh” sound" },
    s1: { pt: "Letra ሰ (S) · 1ª ordem (base “â”)", en: "Letter ሰ (S) · 1st order (base “uh”)" },
    m1: { pt: "Letra መ (M) · 1ª ordem (base “â”)", en: "Letter መ (M) · 1st order (base “uh”)" },
    m6: { pt: "Letra ም (M) · 6ª ordem (som seco “m”)", en: "Letter ም (M) · 6th order (clipped “m”)" },
  };

  const ROLEPLAY_SCENARIOS = [
    {
      id: "church",
      pt: "Na Porta da Igreja",
      en: "Church Welcome",
      turns: [
        { p: "g01", choices: ["g01", "g11", "g22"], ans: "g01" },
        { p: "g04", choices: ["g07", "g14", "g11"], ans: "g07" },
        { p: "g16", choices: ["g14", "g19", "g22"], ans: "g14" },
        { p: "g18", choices: ["g09", "g11", "g15"], ans: "g09" },
        { p: "g24", choices: ["g08", "g10", "g22"], ans: "g08" },
      ],
    },
    {
      id: "coffee",
      pt: "Cerimônia do Café",
      en: "Coffee Ceremony",
      turns: [
        { p: "s04", choices: ["g09", "g11", "g20"], ans: "g09" },
        { p: "s05", choices: ["g10", "g19", "g22"], ans: "g10" },
        { p: "v144", choices: ["v157", "g11", "l03_1"], ans: "v157" },
        { p: "g23", choices: ["g08", "g15", "g11"], ans: "g08" },
        { p: "s12", choices: ["s06", "g11", "v063"], ans: "s06" },
      ],
    },
    {
      id: "market",
      pt: "Mercado em Adis",
      en: "Addis Market",
      turns: [
        { p: "g01", choices: ["g02", "g11", "g22"], ans: "g02" },
        { p: "l13_4", choices: ["l13_5", "g08", "g14"], ans: "l13_5" },
        { p: "l13_6", choices: ["v153", "g11", "g20"], ans: "v153" },
        { p: "g09", choices: ["v156", "g15", "g11"], ans: "v156" },
        { p: "s13", choices: ["g21", "g19", "g11"], ans: "g21" },
      ],
    },
  ];

  const FALLBACK_TRICKY_IDS = ["l03_1", "l03_2", "l03_3", "l03_4", "g02", "s02"];
  const CORE_ESSENTIAL_IDS = ["g01", "g03", "g07", "g08", "g09"];

  let echoRunToken = 0;
  let echoTimers = [];
  let sprintTimer = null;

  function U() {
    return window.UniLingo || null;
  }

  function lang() {
    const u = U();
    return u && typeof u.lang === "function" ? u.lang() : "pt";
  }

  function isPt() {
    return lang() === "pt";
  }

  function esc(s) {
    const u = U();
    if (u && typeof u.esc === "function") return u.esc(s);
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  function sh(arr) {
    const u = U();
    if (u && typeof u.sh === "function") return u.sh(arr);
    const a = (arr || []).slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function todayStr() {
    const u = U();
    if (u && typeof u.today === "function") return u.today();
    const d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function currentXp() {
    const u = U();
    return Math.max(0, Number((u && u.state && u.state.xp) || 0));
  }

  function pronOf(x) {
    if (!x) return "";
    return isPt() ? x.ppt || x.tr || "" : x.pen || x.tr || "";
  }

  function meanOf(x) {
    if (!x) return "";
    return x[lang()] || x.en || x.pt || x.am || "";
  }

  function playItem(id, slow, times, btn) {
    const u = U();
    if (u && typeof u.play === "function") return u.play(id, !!slow, times || 1, btn);
    return Promise.resolve(false);
  }

  function preloadIds(ids, includeSlow) {
    const u = U();
    if (!u || !Array.isArray(ids) || !ids.length) return;
    const clean = Array.from(new Set(ids.filter(Boolean)));
    if (typeof u.preloadBatch === "function") {
      u.preloadBatch(clean, !!includeSlow);
    } else if (typeof u.preloadAudio === "function") {
      clean.slice(0, 12).forEach((id) => {
        u.preloadAudio(id, false);
        if (includeSlow) u.preloadAudio(id, true);
      });
    }
  }

  function triggerSyncSnapshot() {
    try {
      if (window.UniLingoAccounts && typeof window.UniLingoAccounts.syncActiveSnapshot === "function") {
        window.UniLingoAccounts.syncActiveSnapshot();
      }
    } catch (_) {}
  }

  /* ── Persistence (`unilingo-mechanics-v1`) ─────────────────────── */
  function defaultMechState() {
    const xp = currentXp();
    const td = todayStr();
    const u = U();
    const actTodayXp =
      u && u.state && u.state.act && u.state.act[td] ? Math.max(0, Number(u.state.act[td].xp || 0)) : 0;
    return {
      dailyGoal: 20,
      dailyDate: td,
      dailyStartXp: Math.max(0, xp - actTodayXp),
      claimedChests: [],
      sprintBestMs: null,
      readingAid: "full",
      peekEnabled: false,
    };
  }

  function normalizeMechState(raw) {
    const def = defaultMechState();
    const src = raw && typeof raw === "object" ? raw : {};
    const goal = DAILY_TARGETS.includes(Number(src.dailyGoal)) ? Number(src.dailyGoal) : 20;
    const aid = src.readingAid === "syllables" || src.readingAid === "pure" ? src.readingAid : "full";
    const td = todayStr();
    const xp = currentXp();
    const u = U();
    const actTodayXp =
      u && u.state && u.state.act && u.state.act[td] ? Math.max(0, Number(u.state.act[td].xp || 0)) : 0;

    let dailyDate = typeof src.dailyDate === "string" && src.dailyDate ? src.dailyDate : td;
    let dailyStartXp =
      typeof src.dailyStartXp === "number" && !Number.isNaN(src.dailyStartXp)
        ? Math.max(0, src.dailyStartXp)
        : def.dailyStartXp;

    if (dailyDate !== td) {
      dailyDate = td;
      dailyStartXp = Math.max(0, xp - actTodayXp);
    } else if (xp < dailyStartXp) {
      dailyStartXp = xp;
    }

    let claimedChests = Array.isArray(src.claimedChests)
      ? Array.from(
          new Set(
            src.claimedChests
              .map((n) => Math.floor(Number(n)))
              .filter((n) => n >= CHEST_STEP_XP && n % CHEST_STEP_XP === 0)
          )
        ).sort((a, b) => a - b)
      : [];

    if (xp < CHEST_STEP_XP && claimedChests.length && actTodayXp === 0) {
      // Handle progress reset cleanly
      const maxClaimed = claimedChests[claimedChests.length - 1];
      if (xp < maxClaimed) claimedChests = [];
    }

    const sprintBestMs =
      typeof src.sprintBestMs === "number" && src.sprintBestMs > 0 ? Math.round(src.sprintBestMs) : null;

    return {
      dailyGoal: goal,
      dailyDate,
      dailyStartXp,
      claimedChests,
      sprintBestMs,
      readingAid: aid,
      peekEnabled: !!src.peekEnabled,
    };
  }

  let mechState = defaultMechState();

  function loadMechState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      mechState = normalizeMechState(raw);
    } catch (_) {
      mechState = defaultMechState();
    }
    syncReadingAidAttr();
    return mechState;
  }

  function saveMechState(skipSync) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mechState));
    } catch (_) {}
    if (!skipSync) triggerSyncSnapshot();
  }

  function getTodayXpEarned() {
    const td = todayStr();
    if (mechState.dailyDate !== td) {
      loadMechState();
    }
    const u = U();
    const xp = currentXp();
    const actTodayXp =
      u && u.state && u.state.act && u.state.act[td] ? Math.max(0, Number(u.state.act[td].xp || 0)) : 0;
    return Math.max(0, xp - mechState.dailyStartXp, actTodayXp);
  }

  function syncReadingAidAttr() {
    if (typeof document === "undefined" || !document.documentElement) return;
    const aid = mechState.readingAid || "full";
    if (aid === "full") {
      document.documentElement.removeAttribute("data-reading-aid");
    } else {
      document.documentElement.setAttribute("data-reading-aid", aid);
    }
  }

  function getDailyGoal() {
    return mechState.dailyGoal || 20;
  }

  function setDailyGoal(targetXp) {
    const n = Number(targetXp);
    const next = DAILY_TARGETS.includes(n) ? n : 20;
    mechState.dailyGoal = next;
    saveMechState();
    refreshGoalMounts();
    return next;
  }

  function getReadingAid() {
    return mechState.readingAid || "full";
  }

  function setReadingAid(mode) {
    const next = mode === "syllables" || mode === "pure" ? mode : "full";
    mechState.readingAid = next;
    syncReadingAidAttr();
    saveMechState();
    document.querySelectorAll(".ra-revealed").forEach((el) => el.classList.remove("ra-revealed"));
    refreshReadingAidUI();
    return next;
  }

  /* ── Milestone Progress Chests (#5) ────────────────────────────── */
  function getClaimableChests() {
    const xp = currentXp();
    const maxMilestone = Math.floor(xp / CHEST_STEP_XP) * CHEST_STEP_XP;
    const claimable = [];
    for (let m = CHEST_STEP_XP; m <= maxMilestone; m += CHEST_STEP_XP) {
      if (!mechState.claimedChests.includes(m)) claimable.push(m);
    }
    return claimable;
  }

  function nextChestMilestone() {
    const xp = currentXp();
    const claimable = getClaimableChests();
    if (claimable.length) return claimable[0];
    return Math.max(CHEST_STEP_XP, (Math.floor(xp / CHEST_STEP_XP) + 1) * CHEST_STEP_XP);
  }

  function awardCoins(amount) {
    const amt = Math.max(0, Math.floor(Number(amount) || 0));
    if (!amt) return 0;
    let total = amt;
    try {
      if (window.UniLingoRewards && typeof window.UniLingoRewards.getState === "function") {
        const r = window.UniLingoRewards.getState();
        r.coins = Math.max(0, Number(r.coins || 0)) + amt;
        total = r.coins;
        if (U() && typeof U().save === "function") U().save();
        if (typeof window.UniLingoRewards.syncHeader === "function") {
          window.UniLingoRewards.syncHeader();
        }
        if (typeof window.UniLingoRewards.playSfx === "function") {
          window.UniLingoRewards.playSfx("unlock");
        }
      } else if (U() && U().state) {
        U().state.rewards = U().state.rewards || { _init: true, coins: 0 };
        U().state.rewards.coins = Math.max(0, Number(U().state.rewards.coins || 0)) + amt;
        total = U().state.rewards.coins;
        if (typeof U().save === "function") U().save();
      }
      // Keep unilingo-avatar-v1 touched cleanly if present so wallet snapshot stays fresh
      const avRaw = localStorage.getItem("unilingo-avatar-v1");
      if (avRaw) {
        const av = JSON.parse(avRaw);
        if (av && typeof av === "object") {
          av.lastCoinRewardAt = Date.now();
          localStorage.setItem("unilingo-avatar-v1", JSON.stringify(av));
        }
      }
    } catch (_) {}
    return total;
  }

  function claimNextChest() {
    const claimable = getClaimableChests();
    if (!claimable.length) return null;
    const milestone = claimable[0];
    mechState.claimedChests.push(milestone);
    mechState.claimedChests.sort((a, b) => a - b);
    awardCoins(CHEST_COIN_REWARD);
    saveMechState();
    const pt = isPt();
    if (U() && typeof U().toast === "function") {
      U().toast(
        pt
          ? `Baú de ${milestone} XP aberto! +${CHEST_COIN_REWARD} Moedas para seu Avatar!`
          : `${milestone} XP Progress Chest opened! +${CHEST_COIN_REWARD} Coins for your Avatar!`
      );
    }
    refreshGoalMounts();
    return milestone;
  }

  /* ── Scoped CSS ────────────────────────────────────────────────── */
  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = `
/* Wave 7: Mechanics & Scaffolding */
.w7-goal-strip{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--card);border:2px solid var(--line);border-radius:20px;padding:12px 16px;margin:14px 0;max-width:100%;box-sizing:border-box}
.w7-goal-left{display:flex;align-items:center;gap:12px;min-width:0;flex:1 1 240px}
.w7-ring-wrap{position:relative;width:58px;height:58px;flex:none;display:grid;place-items:center}
.w7-ring-wrap svg{width:58px;height:58px;transform:rotate(-90deg)}
.w7-ring-txt{position:absolute;font-size:12px;font-weight:800;color:var(--gd);text-align:center;line-height:1.1}
.w7-goal-info{min-width:0;flex:1}
.w7-goal-info strong{display:block;font-size:15px;line-height:1.25}
.w7-goal-info small{display:block;color:var(--mut);font-size:13px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}
.w7-goal-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.w7-goal-pills{display:inline-flex;border:2px solid var(--line);border-radius:12px;overflow:hidden;background:var(--bg)}
.w7-goal-pills button{border:0;background:none;padding:6px 10px;min-height:36px;font-size:13px;font-weight:700;color:var(--ink)}
.w7-goal-pills button[aria-pressed=true]{background:var(--g);color:#fff}
.w7-chest-btn{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 12px;border-radius:12px;border:2px solid var(--gold);background:var(--warm);color:var(--gold-ink);font-weight:800;font-size:13px;white-space:nowrap}
.w7-chest-btn.ready{background:var(--gold);color:#1d1600;box-shadow:0 3px 0 #b38700;animation:pop 1.8s infinite}
.w7-chest-btn[disabled]{opacity:.78;cursor:default}

/* Practice Toolbar & Modes */
.w7-toolbar{grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:12px;align-items:stretch;margin:8px 0 4px;width:100%}
.w7-tool-card{flex:1 1 280px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0;max-width:100%}
.w7-tool-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.w7-tool-hd b{font-size:14.5px}
.w7-ra-pills{display:flex;flex-wrap:wrap;gap:6px}
.w7-ra-btn{min-height:38px;padding:6px 11px;border-radius:10px;border:2px solid var(--line);background:var(--bg);font-size:13px;font-weight:700}
.w7-ra-btn[aria-pressed=true]{background:var(--g);border-color:var(--g);color:#fff}
.w7-peek-btn{min-height:40px;padding:7px 13px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-weight:700;font-size:13.5px;display:inline-flex;align-items:center;gap:6px}
.w7-peek-btn[aria-pressed=true]{background:var(--soft);border-color:var(--gd);color:var(--gd)}

/* Reading Aid Mode Veiling */
html[data-reading-aid="syllables"] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr):not(.ra-revealed),
html[data-reading-aid="pure"] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr,.sy):not(.ra-revealed){
  filter:blur(5px);opacity:.44;cursor:pointer;user-select:none;border-radius:6px;transition:filter .15s ease,opacity .15s ease
}
html[data-reading-aid="syllables"] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr).ra-revealed,
html[data-reading-aid="pure"] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr,.sy).ra-revealed{
  filter:none;opacity:1
}
.w7-ra-note{font-size:12.5px;color:var(--mut);line-height:1.4}

/* Interactive Mechanics Shared UI */
.w7-panel{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:18px;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}
.w7-panel-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.w7-panel-hd h3{margin:0;font-size:18px}
.w7-pill-info{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;background:var(--bg);border:1.5px solid var(--line);font-size:12.5px;font-weight:700;color:var(--gd)}
.w7-fidel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
.w7-fidel-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:112px;padding:12px 8px;border-radius:18px;border:2px solid var(--line);border-bottom-width:4px;background:var(--bg);text-align:center}
.w7-fidel-tile .am{font-size:clamp(34px,7vw,48px);line-height:1.15;color:var(--ink)}
.w7-fidel-tile small{font-size:12px;color:var(--mut);line-height:1.3}
.w7-fidel-tile.ok{border-color:var(--g);background:var(--soft)}
.w7-fidel-tile.no{border-color:var(--red);background:light-dark(#ffe9ec,#3a1218)}
.w7-syl-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;justify-content:center}
.w7-syl-pill{display:inline-flex;align-items:center;padding:6px 12px;border-radius:12px;background:var(--soft);border:1.5px solid var(--gd);font-family:var(--am);font-size:22px;font-weight:700;color:var(--ink)}
.w7-cue-box{background:var(--warm);border:1.5px solid var(--warm-line);border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.45;margin-top:8px}
.w7-echo-stage{text-align:center;padding:18px 12px;background:var(--bg);border:2px solid var(--line);border-radius:18px;margin:10px 0}
.w7-echo-stage .am{font-size:clamp(30px,5vw,44px);margin-bottom:6px}
.w7-echo-beats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0}
.w7-beat{padding:10px 6px;border-radius:14px;border:2px solid var(--line);background:var(--bg);text-align:center;font-size:12.5px;font-weight:700;color:var(--mut)}
.w7-beat.active{border-color:var(--g);background:var(--soft);color:var(--gd);box-shadow:0 0 0 3px rgba(11,107,69,.15)}
.w7-beat.turn{border-color:var(--gold);background:var(--warm);color:var(--gold-ink)}
.w7-conf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
@media(min-width:640px){.w7-conf-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.w7-conf-btn{min-height:48px;padding:8px 10px;border-radius:12px;border:2px solid var(--line);border-bottom-width:4px;background:var(--bg);font-weight:700;font-size:13.5px}
.w7-conf-btn.again{border-color:var(--red);color:var(--red)}
.w7-conf-btn.hard{border-color:#d99b00;color:var(--gold-ink)}
.w7-conf-btn.good{border-color:var(--gd);color:var(--gd)}
.w7-conf-btn.easy{border-color:var(--g);background:var(--soft);color:var(--gd)}
.w7-peek-card{background:var(--bg);border:2px solid var(--line);border-radius:18px;padding:18px;text-align:center}
.w7-peek-card .am{font-size:clamp(34px,6vw,50px)}
.w7-peek-steps{display:flex;justify-content:center;gap:6px;margin-bottom:10px}
.w7-peek-dot{width:28px;height:6px;border-radius:99px;background:var(--line)}
.w7-peek-dot.on{background:var(--g)}
.w7-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:80;display:grid;place-items:center;padding:16px}
.w7-modal{background:var(--bg);border:2px solid var(--line);border-radius:22px;padding:20px;width:100%;max-width:460px;max-height:88vh;overflow-y:auto;box-sizing:border-box}
.w7-chest-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:8px;margin-top:12px}
.w7-chest-card{border:2px solid var(--line);border-radius:14px;padding:10px;text-align:center;background:var(--card)}
.w7-chest-card.open{border-color:var(--gold);background:var(--warm)}
.w7-chest-card.done{border-color:var(--g);background:var(--soft)}

html[data-easy="1"] .w7-fidel-tile{min-height:128px}
html[data-easy="1"] .w7-conf-btn,
html[data-easy="1"] .w7-ra-btn,
html[data-easy="1"] .w7-peek-btn{min-height:50px;font-size:15px}
@media(max-width:520px){
  .w7-panel{padding:14px 12px}
  .w7-goal-strip{padding:11px 12px}
  .w7-echo-beats{grid-template-columns:minmax(0,1fr)}
}
`;
    document.head.appendChild(st);
  }

  /* ── Goal Badge & Chests UI (#1 & #5) ──────────────────────────── */
  function buildGoalStripHTML() {
    const pt = isPt();
    const goal = getDailyGoal();
    const earned = getTodayXpEarned();
    const pct = Math.min(100, Math.round((earned / Math.max(1, goal)) * 100));
    const r = 24;
    const circ = +(2 * Math.PI * r).toFixed(2);
    const offset = +(circ * (1 - pct / 100)).toFixed(2);
    const claimable = getClaimableChests();
    const nextM = nextChestMilestone();
    const xp = currentXp();

    const msg =
      earned >= goal
        ? pt
          ? "Meta de hoje concluída! አንበሳ (Leão)!"
          : "Today's goal reached! አንበሳ (Lion)!"
        : earned > 0
          ? pt
            ? `Faltam ${goal - earned} XP — um passo tranquilo de cada vez.`
            : `${goal - earned} XP to go — steady, gentle progress.`
          : pt
            ? "Comece com 1 cartão ou 1 áudio hoje."
            : "Start with just 1 card or 1 audio clip today.";

    const chestLabel = claimable.length
      ? pt
        ? `🎁 Abrir Baú (+${CHEST_COIN_REWARD})`
        : `🎁 Claim Chest (+${CHEST_COIN_REWARD})`
      : pt
        ? `🎁 Baú ${xp}/${nextM} XP`
        : `🎁 Chest ${xp}/${nextM} XP`;

    return `<div class="w7-goal-strip" id="w7-goal-strip" data-w7-goal>
      <div class="w7-goal-left">
        <div class="w7-ring-wrap" aria-hidden="true">
          <svg viewBox="0 0 58 58">
            <circle cx="29" cy="29" r="${r}" fill="none" stroke="var(--line)" stroke-width="6"/>
            <circle cx="29" cy="29" r="${r}" fill="none" stroke="${earned >= goal ? "var(--gold)" : "var(--g)"}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
          </svg>
          <span class="w7-ring-txt">${Math.min(earned, 999)}<br><span style="font-size:10px;color:var(--mut)">/${goal}</span></span>
        </div>
        <div class="w7-goal-info">
          <strong>${pt ? "Meta Diária" : "Daily Goal"} · ${earned}/${goal} XP</strong>
          <small>${esc(msg)}</small>
        </div>
      </div>
      <div class="w7-goal-right">
        <div class="w7-goal-pills" role="group" aria-label="${pt ? "Escolher meta diária" : "Select daily goal"}">
          ${DAILY_TARGETS.map(
            (g) => `<button type="button" data-w7-goal-set="${g}" aria-pressed="${goal === g}">${g} XP</button>`
          ).join("")}
        </div>
        <button type="button" class="w7-chest-btn ${claimable.length ? "ready" : ""}" data-w7-chest-open>
          ${chestLabel}
        </button>
      </div>
    </div>`;
  }

  function openChestModal() {
    const existing = document.getElementById("w7-chest-modal");
    if (existing) existing.remove();
    const pt = isPt();
    const xp = currentXp();
    const claimable = getClaimableChests();
    const maxShow = Math.max(200, Math.ceil((xp + CHEST_STEP_XP) / CHEST_STEP_XP) * CHEST_STEP_XP);
    const milestones = [];
    for (let m = CHEST_STEP_XP; m <= maxShow && milestones.length < 8; m += CHEST_STEP_XP) {
      milestones.push(m);
    }

    const bg = document.createElement("div");
    bg.className = "w7-modal-bg";
    bg.id = "w7-chest-modal";
    bg.innerHTML = `<div class="w7-modal" role="dialog" aria-modal="true" aria-label="${pt ? "Baús de Progresso" : "Progress Chests"}">
      <div class="w7-panel-hd">
        <h3>🎁 ${pt ? "Baús de Progresso" : "Progress Chests"}</h3>
        <button type="button" class="ib" id="w7-chest-close" aria-label="${pt ? "Fechar" : "Close"}">✕</button>
      </div>
      <p class="small mut" style="margin:0 0 8px">${
        pt
          ? `A cada ${CHEST_STEP_XP} XP você libera um Baú com +${CHEST_COIN_REWARD} Moedas para vestir seu Avatar.`
          : `Every ${CHEST_STEP_XP} XP unlocks a Progress Chest with +${CHEST_COIN_REWARD} Coins for your Avatar.`
      }</p>
      <div class="w7-pill-info">${pt ? "Seu XP atual" : "Your XP"}: ${xp} XP</div>
      <div class="w7-chest-list">
        ${milestones
          .map((m) => {
            const claimed = mechState.claimedChests.includes(m);
            const ready = !claimed && xp >= m;
            const cls = claimed ? "done" : ready ? "open" : "";
            const stText = claimed
              ? pt
                ? "Aberto ✓"
                : "Claimed ✓"
              : ready
                ? pt
                  ? `+${CHEST_COIN_REWARD} Moedas!`
                  : `+${CHEST_COIN_REWARD} Coins!`
                : `${Math.max(0, m - xp)} XP`;
            return `<div class="w7-chest-card ${cls}">
              <div style="font-size:24px">${claimed ? "🪙" : ready ? "🎁" : "🔒"}</div>
              <b style="display:block;font-size:14px">${m} XP</b>
              <small class="mut">${stText}</small>
            </div>`;
          })
          .join("")}
      </div>
      <div class="lnav" style="margin-top:16px">
        ${
          claimable.length
            ? `<button type="button" class="btn y" id="w7-chest-claim-btn">🎁 ${
                pt ? `Abrir Baú (${claimable[0]} XP) · +${CHEST_COIN_REWARD} Moedas` : `Open Chest (${claimable[0]} XP) · +${CHEST_COIN_REWARD} Coins`
              }</button>`
            : `<span class="small mut">${
                pt
                  ? `Próximo baú aos ${nextChestMilestone()} XP`
                  : `Next chest unlocks at ${nextChestMilestone()} XP`
              }</span>`
        }
        <button type="button" class="btn o" id="w7-chest-ok">${pt ? "Fechar" : "Done"}</button>
      </div>
    </div>`;

    document.body.appendChild(bg);
    const close = () => bg.remove();
    bg.onclick = (e) => {
      if (e.target === bg) close();
    };
    bg.querySelector("#w7-chest-close").onclick = close;
    bg.querySelector("#w7-chest-ok").onclick = close;
    const claimBtn = bg.querySelector("#w7-chest-claim-btn");
    if (claimBtn) {
      claimBtn.onclick = () => {
        claimNextChest();
        openChestModal();
      };
    }
  }

  function refreshGoalMounts() {
    document.querySelectorAll("[data-w7-goal-mount], #w7-goal-strip").forEach((el) => {
      if (el.id === "w7-goal-strip") {
        const tmp = document.createElement("div");
        tmp.innerHTML = buildGoalStripHTML();
        el.replaceWith(tmp.firstElementChild);
      } else {
        el.innerHTML = buildGoalStripHTML();
      }
    });
  }

  function renderGoalBadge(container) {
    injectStyles();
    loadMechState();
    const target =
      typeof container === "string" ? document.querySelector(container) : container || document.getElementById("app");
    if (!target) return "";
    const existing = target.querySelector("#w7-goal-strip");
    if (existing) {
      const tmp = document.createElement("div");
      tmp.innerHTML = buildGoalStripHTML();
      existing.replaceWith(tmp.firstElementChild);
      return "";
    }
    const wrap = document.createElement("div");
    wrap.innerHTML = buildGoalStripHTML();
    const strip = wrap.firstElementChild;
    const firstSection = target.querySelector("section, .emap-grid, .path-hdr");
    if (firstSection && firstSection.nextSibling) {
      target.insertBefore(strip, firstSection.nextSibling);
    } else {
      target.appendChild(strip);
    }
    return "";
  }

  /* ── Reading Aid Mode Setting (#12) ────────────────────────────── */
  function buildReadingAidHTML() {
    const pt = isPt();
    const cur = getReadingAid();
    const opts = [
      { id: "full", pt: "Apoio Total", en: "Full Support" },
      { id: "syllables", pt: "Só Sílabas", en: "Syllables Only" },
      { id: "pure", pt: "Desafio Fidel Puro", en: "Pure Fidel" },
    ];
    const desc =
      cur === "full"
        ? pt
          ? "Mostra Fidel, sílabas e pronúncia juntos."
          : "Shows Fidel script, syllables, and pronunciation together."
        : cur === "syllables"
          ? pt
            ? "Mostra Fidel + sílabas; toque na pronúncia para espiar."
            : "Shows Fidel + syllables; tap veiled pronunciation to reveal."
          : pt
            ? "Apenas Fidel visível; toque nas sílabas ou pronúncia para revelar."
            : "Fidel only visible; tap veiled syllables or hints to reveal.";

    return `<div class="w7-ra-box" data-w7-ra-box>
      <div class="w7-tool-hd">
        <b>${pt ? "Apoio de Leitura (Fidel)" : "Reading Aid Mode"}</b>
        <span class="w7-pill-info">${esc(opts.find((o) => o.id === cur)[pt ? "pt" : "en"])}</span>
      </div>
      <div class="w7-ra-pills" role="group" aria-label="${pt ? "Apoio de Leitura" : "Reading Aid Mode"}">
        ${opts
          .map(
            (o) =>
              `<button type="button" class="w7-ra-btn" data-w7-ra="${o.id}" aria-pressed="${cur === o.id}">${esc(
                pt ? o.pt : o.en
              )}</button>`
          )
          .join("")}
      </div>
      <div class="w7-ra-note">${esc(desc)}</div>
    </div>`;
  }

  function refreshReadingAidUI() {
    document.querySelectorAll("[data-w7-ra-box]").forEach((box) => {
      const tmp = document.createElement("div");
      tmp.innerHTML = buildReadingAidHTML();
      box.replaceWith(tmp.firstElementChild);
    });
  }

  function renderReadingAidSetting(container) {
    injectStyles();
    const html = buildReadingAidHTML();
    if (container && typeof container === "object" && container.nodeType === 1) {
      let mount = container.querySelector("[data-w7-ra-mount]");
      if (!mount) {
        mount = document.createElement("div");
        mount.setAttribute("data-w7-ra-mount", "1");
        mount.className = "box";
        mount.style.marginTop = "14px";
        container.appendChild(mount);
      }
      mount.innerHTML = html;
    }
    return html;
  }

  /* ── Practice Hub Mode Buttons & Toolbar ───────────────────────── */
  function renderPracticeModes(activeMode) {
    injectStyles();
    const pt = isPt();
    const u = U();
    const curMode = activeMode || (u && u.state && u.state.mode) || "cards";

    const modes = [
      {
        id: "tiles",
        am: "ቃላት",
        pt: "Montar Frase",
        en: "Sentence Tiles",
        d_pt: "Ordene palavras em amárico",
        d_en: "Tap word tiles in order",
      },
      {
        id: "repair",
        am: "ፈውስ",
        pt: "Consertar Erros",
        en: "Mistake Repair",
        d_pt: "Rodada calma de 5 itens",
        d_en: "Calm 5-item mistake fix",
      },
      {
        id: "sprint",
        am: "ፍጥነት",
        pt: "Desafio Relâmpago",
        en: "Quick Sprint",
        d_pt: "8 pares sem pressão",
        d_en: "8 pairs, personal best",
      },
      {
        id: "tricky",
        am: "ጽናት",
        pt: "Palavras Persistentes",
        en: "Tricky Word Helper",
        d_pt: "Áudio lento + sílabas + dica",
        d_en: "Slow audio + syllables + cue",
      },
      {
        id: "deck",
        am: "ባለቤት",
        pt: "Meu Baralho",
        en: "My Saved Deck",
        d_pt: "Favoritos e revisão guiada",
        d_en: "Starred + scheduled cards",
      },
      {
        id: "roleplay",
        am: "ውይይት",
        pt: "Diálogo Guiado",
        en: "Role-Play Bubbles",
        d_pt: "Igreja, café e mercado",
        d_en: "Church, coffee & market",
      },
      {
        id: "fidel",
        am: "ፊደል",
        pt: "Som → Fidel",
        en: "Sound-to-Fidel",
        d_pt: "Ouça e toque na letra certa",
        d_en: "Hear sound, tap Fidel tile",
      },
      {
        id: "echo",
        am: "ድምፅ",
        pt: "Eco Lento → Normal",
        en: "Slow Echo",
        d_pt: "0.75× → sua vez → 1.0×",
        d_en: "0.75× → your turn → 1.0×",
      },
    ];

    const modeButtons = modes
      .map(
        (m) => `<button class="mode" type="button" data-mode="${m.id}" aria-pressed="${curMode === m.id}">
          <span class="am">${m.am}</span>
          <b>${esc(pt ? m.pt : m.en)}</b>
          <span class="small mut">${esc(pt ? m.d_pt : m.d_en)}</span>
        </button>`
      )
      .join("");

    const toolbar = `<div class="w7-toolbar" data-w7-toolbar>
      <div class="w7-tool-card">
        <div class="w7-tool-hd">
          <b>${pt ? "Espiar Dica (Passo a Passo)" : "Step-by-Step Peek"}</b>
          <button type="button" class="w7-peek-btn" data-w7-peek-toggle aria-pressed="${!!mechState.peekEnabled}">
            ${mechState.peekEnabled ? (pt ? "✓ Ativado (3 passos)" : "✓ On (3 steps)") : pt ? "Ativar Espiar Dica" : "Enable Peek"}
          </button>
        </div>
        <div class="w7-ra-note">${
          pt
            ? "Revela 1 coisa por vez nos cartões (Fidel + Áudio → Sílabas → Significado) sem sobrecarregar."
            : "Reveals 1 layer at a time on cards (Fidel + Audio → Syllables → Meaning) without overwhelm."
        }</div>
      </div>
      <div class="w7-tool-card">${buildReadingAidHTML()}</div>
    </div>`;

    return modeButtons + toolbar;
  }

  /* ── Helper: Build Clean Distractor Choices ────────────────────── */
  function getAllItemsPool() {
    const u = U();
    if (!u) return [];
    const by = u.BY || {};
    const list = Object.values(by).filter((x) => x && x.id && x.am && (x.pt || x.en));
    return list;
  }

  function makeDistractors(ans, customPool, fieldFn, count) {
    const u = U();
    const fallback = (u && typeof u.poolForItem === "function" && u.poolForItem(ans)) || getAllItemsPool();
    const pool = sh([...(customPool || []), ...fallback]);
    const ansVal = fieldFn(ans);
    const seen = new Set([ansVal]);
    const out = [];
    for (const y of pool) {
      if (out.length >= (count || 3)) break;
      if (!y || !y.id || y.id === ans.id) continue;
      const val = fieldFn(y);
      if (!val || seen.has(val)) continue;
      seen.add(val);
      out.push(y);
    }
    return sh([ans, ...out]);
  }

  /* ── #6 Progressive Peek Enhancer for Practice Cards ───────────── */
  function enhanceCardWithPeek(container) {
    if (!mechState.peekEnabled || !container) return;
    const fc = container.querySelector("#fc");
    if (!fc || fc.dataset.w7PeekBound === "1") return;
    const u = U();
    if (!u || !u.state || (u.state.mode || "cards") !== "cards") return;
    const amEl = fc.querySelector(".am");
    if (!amEl) return;
    // Only enhance front (unflipped) card if not already showing full card
    const isFlipped = !!fc.querySelector(".mn");
    if (isFlipped) return;

    const amText = amEl.textContent.trim();
    const by = u.BY || {};
    const item = Object.values(by).find((x) => x && x.am === amText);
    if (!item) return;

    fc.dataset.w7PeekBound = "1";
    let step = 1;
    const pt = isPt();

    const renderPeek = () => {
      const card = container.querySelector("#fc");
      if (!card) return;
      card.innerHTML = `<div class="w7-peek-card" style="width:100%;border:0;background:none;padding:4px">
        <div class="w7-peek-steps" aria-hidden="true">
          <span class="w7-peek-dot ${step >= 1 ? "on" : ""}"></span>
          <span class="w7-peek-dot ${step >= 2 ? "on" : ""}"></span>
          <span class="w7-peek-dot ${step >= 3 ? "on" : ""}"></span>
        </div>
        <div class="small mut" style="margin-bottom:6px">${
          step === 1
            ? pt
              ? "Passo 1 de 3 · Fidel e Áudio"
              : "Step 1 of 3 · Script & Audio"
            : step === 2
              ? pt
                ? "Passo 2 de 3 · Sílabas e Som"
                : "Step 2 of 3 · Syllables & Sound"
              : pt
                ? "Passo 3 de 3 · Significado Completo"
                : "Step 3 of 3 · Full Meaning"
        }</div>
        <div class="am">${item.am}</div>
        ${
          step >= 2
            ? `<div class="tr" style="margin-top:8px;font-weight:700;color:var(--gd)">${esc(item.tr || "")}</div>
               ${pronOf(item) ? `<div class="pr">${u.t("pron")}: <b>${esc(pronOf(item))}</b></div>` : ""}
               ${item.syl ? `<div class="sy">${u.t("syl")}: <span>${item.syl}</span></div>` : ""}`
            : ""
        }
        ${
          step >= 3
            ? `<div class="mn" style="font-size:19px;font-weight:700;margin-top:10px">${esc(meanOf(item))}</div>`
            : ""
        }
        <div class="ctl" style="justify-content:center;margin-top:12px">
          <button class="ib p" type="button" data-a="play" data-id="${esc(item.id)}">${pt ? "▶ Ouvir" : "▶ Play"}</button>
          <button class="ib" type="button" data-a="slow" data-id="${esc(item.id)}">${pt ? "🐢 Devagar" : "🐢 Slow"}</button>
          ${
            step < 3
              ? `<button class="btn y" type="button" id="w7-peek-next">${pt ? "Próxima Dica →" : "Reveal Next Step →"}</button>`
              : ""
          }
        </div>
      </div>`;
      const nxt = card.querySelector("#w7-peek-next");
      if (nxt) {
        nxt.onclick = (e) => {
          e.stopPropagation();
          step = Math.min(3, step + 1);
          renderPeek();
          if (step === 2) playItem(item.id, true, 1);
        };
      }
    };

    renderPeek();
  }

  /* ── Mode #2: Word-Tile Sentence Builder ───────────────────────── */
  function runTilesMode(el, pool) {
    const u = U();
    const pt = isPt();
    const allItems = [...(pool && pool.cards ? pool.cards : []), ...(u.COURSE33_ITEMS || []), ...getAllItemsPool()];
    const seen = new Set();
    const phrases = [];
    for (const x of allItems) {
      if (!x || !x.id || seen.has(x.id) || !x.am) continue;
      const cleanAm = x.am.replace(/[—/]/g, " ").trim();
      const words = cleanAm.split(/\s+/).filter(Boolean);
      if (words.length >= 2 && words.length <= 7 && !x.am.includes("—")) {
        seen.add(x.id);
        phrases.push({ item: x, words });
      }
    }

    const deck = sh(phrases).slice(0, 8);
    if (!deck.length) {
      el.innerHTML = `<div class="w7-panel"><p class="mut">${pt ? "Nenhuma frase disponível." : "No phrases available."}</p></div>`;
      return;
    }

    preloadIds(deck.map((d) => d.item.id), false);
    let idx = 0;
    let score = 0;

    const drawRound = () => {
      if (idx >= deck.length) {
        if (window.UniLingoRewards && typeof window.UniLingoRewards.onComplete === "function") {
          window.UniLingoRewards.onComplete({ score, total: deck.length });
        }
        el.innerHTML = `<div class="w7-panel" style="text-align:center">
          <div class="am" style="font-size:38px;color:var(--gd)">አንበሳ!</div>
          <h3>${pt ? "Frases Montadas!" : "Sentences Built!"}</h3>
          <p>${pt ? `Você completou ${score} de ${deck.length} frases.` : `You completed ${score} of ${deck.length} phrases.`}</p>
          <button type="button" class="btn y" id="w7-tiles-again">${u.t("again")}</button>
        </div>`;
        el.querySelector("#w7-tiles-again").onclick = () => runTilesMode(el, pool);
        return;
      }

      const { item, words } = deck[idx];
      let placed = [];
      let solved = false;
      const bank = sh(words.map((w, i) => ({ w, i })));

      const render = () => {
        el.innerHTML = `<div class="w7-panel">
          <div class="w7-panel-hd">
            <h3>🧩 ${pt ? "Montar Frase" : "Sentence Tiles"}</h3>
            <span class="w7-pill-info">${idx + 1} / ${deck.length}</span>
          </div>
          <p style="margin:0 0 8px"><b>${pt ? "Traduza para o amárico:" : "Build in Amharic:"}</b> “${esc(meanOf(item))}”</p>
          <div class="ctl" style="margin:0 0 8px">
            <button type="button" class="ib p" data-a="play" data-id="${esc(item.id)}">${pt ? "▶ Ouvir" : "▶ Listen"}</button>
            <button type="button" class="ib" data-a="slow" data-id="${esc(item.id)}">${pt ? "🐢 Devagar" : "🐢 Slow"}</button>
            <button type="button" class="ib" id="w7-tile-hint">${pt ? "💡 Dica gentil" : "💡 Gentle hint"}</button>
          </div>
          <div class="tiles" aria-label="${pt ? "Sua resposta" : "Your answer"}">
            ${
              placed.length
                ? placed.map((t, k) => `<button class="tile" type="button" data-placed="${k}">${esc(t.w)}</button>`).join("")
                : `<span class="small mut" style="align-self:center">${pt ? "Toque nas palavras abaixo na ordem certa…" : "Tap the words below in order…"}</span>`
            }
          </div>
          <div class="tiles" style="border-style:solid" aria-label="${pt ? "Banco de palavras" : "Word bank"}">
            ${bank
              .map((t, k) => (placed.includes(t) ? "" : `<button class="tile" type="button" data-bank="${k}">${esc(t.w)}</button>`))
              .join("")}
          </div>
          <div class="fb" aria-live="polite">
            <button type="button" class="btn" id="w7-tile-chk" ${solved || !placed.length ? "disabled" : ""}>${u.t("check")}</button>
            <button type="button" class="btn o" id="w7-tile-clr" ${solved || !placed.length ? "disabled" : ""}>${u.t("clear")}</button>
            <span id="w7-tile-fb"></span>
          </div>
        </div>`;

        el.querySelectorAll("[data-bank]").forEach((b) => {
          b.onclick = () => {
            if (solved) return;
            placed.push(bank[+b.dataset.bank]);
            render();
          };
        });
        el.querySelectorAll("[data-placed]").forEach((b) => {
          b.onclick = () => {
            if (solved) return;
            placed.splice(+b.dataset.placed, 1);
            render();
          };
        });
        el.querySelector("#w7-tile-clr").onclick = () => {
          if (solved) return;
          placed = [];
          render();
        };
        el.querySelector("#w7-tile-hint").onclick = () => {
          if (solved) return;
          const nextIdx = placed.length;
          if (nextIdx >= words.length) return;
          const targetWord = words[nextIdx];
          const cand = bank.find((b) => b.w === targetWord && !placed.includes(b));
          if (cand) {
            placed.push(cand);
            render();
          }
        };
        el.querySelector("#w7-tile-chk").onclick = () => {
          if (solved) return;
          const attempt = placed.map((t) => t.w).join(" ");
          const target = words.join(" ");
          const fbEl = el.querySelector("#w7-tile-fb");
          if (attempt === target) {
            solved = true;
            score++;
            u.hit(item.id);
            u.gain(3);
            if (u.feedback) u.feedback(true, { id: item.id, xp: 3, el: fbEl });
            playItem(item.id, false, 1);
            fbEl.innerHTML = `<span style="color:var(--gd)">${u.t("right")}</span> <button type="button" class="btn y" id="w7-tile-next">${u.t("next")} →</button>`;
            fbEl.querySelector("#w7-tile-next").onclick = () => {
              idx++;
              drawRound();
            };
          } else {
            if (u.feedback) u.feedback(false, { id: item.id, el: fbEl, label: pt ? "Quase! Ajuste a ordem sem pressa." : "Almost! Adjust the order calmly." });
            fbEl.innerHTML = `<span style="color:var(--red)">${pt ? "Quase lá! Toque em uma palavra para ajustar." : "Almost! Tap any tile to adjust."}</span>`;
          }
        };
      };
      render();
    };
    drawRound();
  }

  /* ── Mode #3: Gentle Mistake Repair ───────────────────────────── */
  function runRepairMode(el) {
    const u = U();
    const pt = isPt();
    const by = u.BY || {};
    const missIds = Object.keys((u.state && u.state.miss) || {}).filter((id) => by[id]);
    const fromMiss = missIds.length > 0;
    const ids = (fromMiss ? sh(missIds) : CORE_ESSENTIAL_IDS.filter((id) => by[id])).slice(0, 5);
    const items = ids.map((id) => by[id]).filter(Boolean);

    if (!items.length) {
      el.innerHTML = `<div class="w7-panel"><p class="mut">${pt ? "Nenhum item para revisar." : "No items to review."}</p></div>`;
      return;
    }

    preloadIds(items.map((x) => x.id), true);
    let idx = 0;
    let fixed = 0;

    const draw = () => {
      if (idx >= items.length) {
        u.gain(5);
        if (window.UniLingoRewards && typeof window.UniLingoRewards.onComplete === "function") {
          window.UniLingoRewards.onComplete({ score: fixed, total: items.length });
        }
        el.innerHTML = `<div class="w7-panel" style="text-align:center">
          <div class="am" style="font-size:38px;color:var(--gd)">ተስተካክሏል!</div>
          <h3>${pt ? "Rodada Consertada (+5 XP Bônus)!" : "Repair Complete (+5 Bonus XP)!"}</h3>
          <p>${pt ? `Você revisou ${fixed} de ${items.length} palavras com calma.` : `You repaired ${fixed} of ${items.length} words calmly.`}</p>
          <button type="button" class="btn y" id="w7-rep-again">${u.t("again")}</button>
        </div>`;
        el.querySelector("#w7-rep-again").onclick = () => runRepairMode(el);
        return;
      }

      const x = items[idx];
      const choices = makeDistractors(x, null, (y) => meanOf(y), 3);
      let locked = false;

      el.innerHTML = `<div class="w7-panel w7-card">
        <div class="w7-panel-hd">
          <h3>🩹 ${pt ? "Consertar Erros" : "Mistake Repair"}</h3>
          <span class="w7-pill-info">${idx + 1} / ${items.length}</span>
        </div>
        <p class="small mut" style="margin:0 0 10px">${
          fromMiss
            ? pt
              ? "Sem pressa: ouça devagar e escolha o significado certo."
              : "No rush: listen slowly and pick the right meaning."
            : pt
              ? "Você está sem erros pendentes! Vamos reforçar 5 palavras essenciais."
              : "Zero mistakes pending! Let's polish 5 core essentials."
        }</p>
        <div class="am" style="font-size:clamp(30px,5vw,42px)">${x.am}</div>
        ${x.syl ? `<div class="sy" style="margin-top:4px">${u.t("syl")}: <span>${x.syl}</span></div>` : ""}
        <div class="tr" style="margin-top:4px;font-weight:700;color:var(--gd)">${esc(x.tr || "")}</div>
        <div class="pr">${u.t("pron")}: <b>${esc(pronOf(x))}</b></div>
        <div class="ctl">
          <button type="button" class="ib p" data-a="slow" data-id="${esc(x.id)}">${pt ? "🐢 Ouvir Devagar" : "🐢 Slow Audio"}</button>
          <button type="button" class="ib" data-a="play" data-id="${esc(x.id)}">${pt ? "▶ Normal" : "▶ Normal"}</button>
        </div>
        <div class="opts">
          ${choices
            .map((c, k) => `<button type="button" class="opt" data-ropt="${k}">${esc(meanOf(c))}</button>`)
            .join("")}
        </div>
        <div class="fb" aria-live="polite"></div>
      </div>`;

      playItem(x.id, true, 1);

      el.querySelectorAll("[data-ropt]").forEach((b) => {
        b.onclick = () => {
          if (locked) return;
          const chosen = choices[+b.dataset.ropt];
          const ok = chosen.id === x.id;
          const fbEl = el.querySelector(".fb");
          if (ok) {
            locked = true;
            fixed++;
            b.classList.add("ok");
            u.hit(x.id);
            u.gain(2);
            if (u.feedback) u.feedback(true, { id: x.id, xp: 2, el: b });
            fbEl.innerHTML = `<span style="color:var(--gd)">${pt ? "Consertado! +2 XP" : "Repaired! +2 XP"}</span> <button type="button" class="btn y" id="w7-rep-next">${u.t("next")} →</button>`;
            fbEl.querySelector("#w7-rep-next").onclick = () => {
              idx++;
              draw();
            };
          } else {
            b.classList.add("no");
            b.disabled = true;
            if (u.feedback) u.feedback(false, { id: x.id, el: b, label: pt ? "Ouça devagar mais uma vez e tente outra." : "Listen slowly once more and try another." });
            fbEl.innerHTML = `<span style="color:var(--red)">${pt ? "Tente outra opção — sem penalidade!" : "Try another option — no penalty!"}</span>`;
          }
        };
      });
    };
    draw();
  }

  /* ── Mode #4: Quick Match Sprint (8-Pair Gentle Timer) ──────────── */
  function clearSprintTimer() {
    if (sprintTimer) {
      clearInterval(sprintTimer);
      sprintTimer = null;
    }
  }

  function formatMs(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function runSprintMode(el, pool) {
    clearSprintTimer();
    const u = U();
    const pt = isPt();
    const seenIds = new Set();
    const seenAm = new Set();
    const seenMean = new Set();
    const src = [];
    for (const x of sh([...(pool && pool.quiz ? pool.quiz : []), ...getAllItemsPool()])) {
      if (!x || !x.id || !x.am || !(x.pt || x.en)) continue;
      const mText = String(meanOf(x) || "").trim();
      if (!mText) continue;
      if (seenIds.has(x.id) || seenAm.has(x.am) || seenMean.has(mText)) continue;
      seenIds.add(x.id);
      seenAm.add(x.am);
      seenMean.add(mText);
      src.push(x);
      if (src.length >= 8) break;
    }

    if (src.length < 4) {
      el.innerHTML = `<div class="w7-panel"><p class="mut">${pt ? "Poucos itens no baralho." : "Not enough items in deck."}</p></div>`;
      return;
    }

    preloadIds(src.map((x) => x.id), false);
    const leftCol = sh(src);
    const rightCol = sh(src);
    let sel = null;
    let remaining = src.length;
    let startedAt = null;

    const bestTxt = mechState.sprintBestMs
      ? `${pt ? "Melhor tempo" : "Best"}: ${formatMs(mechState.sprintBestMs)}`
      : pt
        ? "Sem recorde ainda"
        : "No personal best yet";

    el.innerHTML = `<div class="w7-panel">
      <div class="w7-panel-hd">
        <h3>⚡ ${pt ? "Desafio Relâmpago (8 Pares)" : "Quick Match Sprint (8 Pairs)"}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span class="w7-pill-info" id="w7-sprint-clk">⏱ 00:00</span>
          <span class="w7-pill-info">${esc(bestTxt)}</span>
        </div>
      </div>
      <p class="small mut" style="margin:0 0 10px">${
        pt
          ? "Combine os 8 pares no seu ritmo — o relógio só mede seu recorde pessoal (nunca reprova!)."
          : "Match all 8 pairs at your own pace — the timer gently tracks your personal best (never fails you!)."
      }</p>
      <div class="match">
        <div>${leftCol
          .map((x) => `<button class="opt" type="button" data-s="a" data-id="${esc(x.id)}"><span class="am">${x.am}</span></button>`)
          .join("")}</div>
        <div>${rightCol
          .map((x) => `<button class="opt" type="button" data-s="b" data-id="${esc(x.id)}">${esc(meanOf(x))}</button>`)
          .join("")}</div>
      </div>
      <div class="fb" aria-live="polite"></div>
    </div>`;

    const clkEl = el.querySelector("#w7-sprint-clk");
    const ensureStarted = () => {
      if (startedAt !== null) return;
      startedAt = Date.now();
      sprintTimer = setInterval(() => {
        if (!el.isConnected) {
          clearSprintTimer();
          return;
        }
        if (clkEl) clkEl.textContent = "⏱ " + formatMs(Date.now() - startedAt);
      }, 250);
    };

    el.querySelectorAll(".opt").forEach((b) => {
      b.onclick = () => {
        if (b.disabled) return;
        ensureStarted();
        if (b.dataset.s === "a") playItem(b.dataset.id, false, 1);
        if (!sel || sel.dataset.s === b.dataset.s) {
          if (sel) sel.classList.remove("sel");
          sel = b;
          b.classList.add("sel");
          return;
        }
        if (sel.dataset.id === b.dataset.id) {
          [sel, b].forEach((z) => {
            z.classList.remove("sel");
            z.classList.add("ok");
            z.disabled = true;
          });
          u.hit(b.dataset.id);
          u.gain(1);
          if (u.feedback) u.feedback(true, { id: b.dataset.id, xp: 1, coins: 1, el: b });
          remaining--;
          sel = null;
          if (remaining <= 0) {
            clearSprintTimer();
            const elapsed = Math.max(1000, Date.now() - startedAt);
            const isBest = !mechState.sprintBestMs || elapsed < mechState.sprintBestMs;
            if (isBest) {
              mechState.sprintBestMs = elapsed;
              saveMechState();
            }
            u.gain(5);
            if (window.UniLingoRewards && typeof window.UniLingoRewards.onComplete === "function") {
              window.UniLingoRewards.onComplete({ score: src.length, total: src.length });
            }
            el.querySelector(".fb").innerHTML = `<span style="color:var(--gd)">${
              isBest
                ? pt
                  ? `🏆 Novo recorde pessoal: ${formatMs(elapsed)} (+5 XP)!`
                  : `🏆 New personal best: ${formatMs(elapsed)} (+5 XP)!`
                : pt
                  ? `Concluído em ${formatMs(elapsed)} (+5 XP)!`
                  : `Finished in ${formatMs(elapsed)} (+5 XP)!`
            }</span> <button type="button" class="btn y" id="w7-sp-again">${u.t("again")}</button>`;
            el.querySelector("#w7-sp-again").onclick = () => runSprintMode(el, pool);
          }
        } else {
          const a = sel;
          a.classList.add("no");
          b.classList.add("no");
          if (u.feedback) u.feedback(false, { id: b.dataset.id, el: b });
          setTimeout(() => {
            a.classList.remove("no", "sel");
            b.classList.remove("no");
          }, 500);
          sel = null;
        }
      };
    });
  }

  /* ── Mode #7: Tricky Word Helper ───────────────────────────────── */
  function runTrickyMode(el) {
    const u = U();
    const pt = isPt();
    const by = u.BY || {};
    const missMap = (u.state && u.state.miss) || {};
    const persistent = Object.entries(missMap)
      .filter(([id, cnt]) => cnt >= 2 && by[id])
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => ({ item: by[id], count: missMap[id] }));

    const anyMissed = persistent.length
      ? persistent
      : Object.entries(missMap)
          .filter(([id]) => by[id])
          .sort((a, b) => b[1] - a[1])
          .map(([id, cnt]) => ({ item: by[id], count: cnt }));

    const isSample = anyMissed.length === 0;
    const list = isSample
      ? FALLBACK_TRICKY_IDS.map((id) => by[id]).filter(Boolean).map((item) => ({ item, count: 0 }))
      : anyMissed.slice(0, 8);

    preloadIds(list.map((e) => e.item.id), true);

    const renderList = () => {
      el.innerHTML = `<div class="w7-panel">
        <div class="w7-panel-hd">
          <h3>🔎 ${pt ? "Palavras Persistentes" : "Tricky Word Helper"}</h3>
          <span class="w7-pill-info">${list.length} ${pt ? "itens" : "items"}</span>
        </div>
        <p class="small mut" style="margin:0 0 12px">${
          isSample
            ? pt
              ? "Você não tem palavras difíceis acumuladas ainda! Aqui estão 6 palavras etíopes clássicas com sons ejetivos."
              : "No repeated misses yet! Here are 6 classic tricky Ethiopian words with ejective sounds."
            : pt
              ? "Palavras que apareceram 2+ vezes nos seus erros — ouça devagar, veja sílaba por sílaba e fixe com a dica."
              : "Words missed repeatedly — hear slow audio, see every syllable pill, and lock in the memory cue."
        }</p>
        <div class="grid wide">
          ${list
            .map(({ item, count }) => {
              const sylls = (item.syl || item.am)
                .split(/[·\s]+/)
                .map((s) => s.trim())
                .filter(Boolean);
              const cue =
                (pt ? item.note_pt : item.note_en) ||
                (pronOf(item)
                  ? `${pt ? "Leia devagar:" : "Say slowly:"} ${pronOf(item)}`
                  : meanOf(item));
              return `<div class="it w7-card">
                <div class="badges">
                  ${
                    count >= 2
                      ? `<span class="tag red">${pt ? `Errou ${count}×` : `Missed ${count}×`}</span>`
                      : count === 1
                        ? `<span class="tag">${pt ? "Revisar" : "Review"}</span>`
                        : `<span class="tag cat">${pt ? "Destaque" : "Spotlight"}</span>`
                  }
                </div>
                <div class="am">${item.am}</div>
                <div class="w7-syl-row">${sylls.map((s) => `<span class="w7-syl-pill">${esc(s)}</span>`).join("")}</div>
                <div class="tr">${esc(item.tr || "")}</div>
                <div class="pr">${u.t("pron")}: <b>${esc(pronOf(item))}</b></div>
                <div class="mn">${esc(meanOf(item))}</div>
                <div class="w7-cue-box"><b>${pt ? "Dica de Memória:" : "Memory Cue:"}</b> ${esc(cue)}</div>
                <div class="ctl">
                  <button type="button" class="ib p" data-a="slow" data-id="${esc(item.id)}">${pt ? "🐢 Lento" : "🐢 Slow"}</button>
                  <button type="button" class="ib" data-a="play" data-id="${esc(item.id)}">${pt ? "▶ Normal" : "▶ Normal"}</button>
                  <button type="button" class="ib" data-w7-tricky-ok="${esc(item.id)}">✓ ${pt ? "Dominei (+2 XP)" : "Got it (+2 XP)"}</button>
                </div>
              </div>`;
            })
            .join("")}
        </div>
      </div>`;

      el.querySelectorAll("[data-w7-tricky-ok]").forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.w7TrickyOk;
          u.hit(id);
          u.gain(2);
          if (u.feedback) u.feedback(true, { id, xp: 2, el: btn });
          btn.disabled = true;
          btn.textContent = pt ? "✓ Praticada" : "✓ Practiced";
        };
      });
    };
    renderList();
  }

  /* ── Mode #8: My Saved Deck Drill ──────────────────────────────── */
  function loadSRS() {
    const td = todayStr();
    try {
      const raw = JSON.parse(localStorage.getItem(SRS_KEY) || "null");
      if (raw && typeof raw === "object") {
        if (!raw.cards) raw.cards = {};
        if (!raw.reviewedToday || raw.reviewedToday.date !== td) {
          raw.reviewedToday = { date: td, count: 0 };
        }
        return raw;
      }
    } catch (_) {}
    return { cards: {}, reviewedToday: { date: td, count: 0 } };
  }

  function saveSRS(srs) {
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(srs));
    } catch (_) {}
    triggerSyncSnapshot();
  }

  function rateCard(id, rating) {
    const u = U();
    const srs = loadSRS();
    const now = Date.now();
    const rec = srs.cards[id] || { reps: 0, interval: 0, ease: 2.5, due: now };
    let next;
    if (rating === "again") {
      next = {
        reps: 0,
        interval: 0,
        ease: Math.max(1.3, (rec.ease || 2.5) - 0.2),
        due: now + 5 * 60 * 1000,
        last: now,
      };
      u.miss(id);
      if (u.feedback) u.feedback(false, { id, silentVisual: true });
    } else if (rating === "hard") {
      const d = Math.max(1, rec.reps === 0 ? 1 : Math.round((rec.interval || 1) * 1.2));
      next = {
        reps: rec.reps + 1,
        interval: d,
        ease: Math.max(1.3, (rec.ease || 2.5) - 0.1),
        due: now + d * DAY_MS,
        last: now,
      };
      u.hit(id);
      u.gain(1);
      if (u.feedback) u.feedback(true, { id, xp: 1, silentVisual: true });
    } else if (rating === "good") {
      const d = rec.reps === 0 ? 1 : rec.reps === 1 ? 3 : Math.max(2, Math.round((rec.interval || 1) * (rec.ease || 2.5)));
      next = {
        reps: rec.reps + 1,
        interval: d,
        ease: rec.ease || 2.5,
        due: now + d * DAY_MS,
        last: now,
      };
      u.hit(id);
      u.gain(2);
      if (u.feedback) u.feedback(true, { id, xp: 2, silentVisual: true });
    } else {
      const d = rec.reps === 0 ? 4 : Math.max(4, Math.round((rec.interval || 2) * (rec.ease || 2.5) * 1.3));
      next = {
        reps: rec.reps + 1,
        interval: d,
        ease: Math.min(3.0, (rec.ease || 2.5) + 0.15),
        due: now + d * DAY_MS,
        last: now,
      };
      u.hit(id);
      u.gain(3);
      if (u.feedback) u.feedback(true, { id, xp: 3, silentVisual: true });
    }
    srs.cards[id] = next;
    srs.reviewedToday.count = (srs.reviewedToday.count || 0) + 1;
    saveSRS(srs);
  }

  function runSavedDeckMode(el) {
    const u = U();
    const pt = isPt();
    const by = u.BY || {};
    const favs = (u.state && Array.isArray(u.state.fav) ? u.state.fav : []).filter((id) => by[id]);
    const srs = loadSRS();
    const now = Date.now();
    const dueIds = Object.keys(srs.cards || {}).filter((id) => by[id] && (srs.cards[id].due || 0) <= now);
    const missIds = Object.keys((u.state && u.state.miss) || {}).filter((id) => by[id]);

    const seen = new Set();
    const deck = [];
    const pushIds = (arr, srcTag) => {
      arr.forEach((id) => {
        if (!seen.has(id) && by[id]) {
          seen.add(id);
          deck.push({ item: by[id], src: srcTag });
        }
      });
    };
    pushIds(favs, pt ? "Favorito ★" : "Starred ★");
    pushIds(dueIds, pt ? "Revisão de Hoje" : "Scheduled");
    pushIds(missIds, pt ? "Para Reforçar" : "Needs Polish");
    if (!deck.length) {
      pushIds(["g01", "g03", "g04", "g06", "g07", "g08", "g09", "s01", "s02", "s03"], pt ? "Essencial" : "Essential");
    }

    preloadIds(deck.map((d) => d.item.id), true);
    let idx = 0;
    let step = mechState.peekEnabled ? 1 : 1; // 1: front, 2: hint (when peek), 3: full
    let revealed = false;

    const draw = () => {
      if (idx >= deck.length) {
        if (window.UniLingoRewards && typeof window.UniLingoRewards.onComplete === "function") {
          window.UniLingoRewards.onComplete({ score: deck.length, total: deck.length });
        }
        el.innerHTML = `<div class="w7-panel" style="text-align:center">
          <div class="am" style="font-size:38px;color:var(--gd)">ጎበዝ!</div>
          <h3>${pt ? "Baralho Concluído!" : "Saved Deck Complete!"}</h3>
          <p>${pt ? `Você revisou todos os ${deck.length} cartões do seu baralho.` : `You reviewed all ${deck.length} cards in your saved deck.`}</p>
          <button type="button" class="btn y" id="w7-dk-again">${u.t("again")}</button>
        </div>`;
        el.querySelector("#w7-dk-again").onclick = () => runSavedDeckMode(el);
        return;
      }

      const { item, src } = deck[idx];
      const showHint = revealed || (mechState.peekEnabled && step >= 2);
      const showMeaning = revealed || (mechState.peekEnabled && step >= 3);

      el.innerHTML = `<div class="w7-panel w7-card">
        <div class="w7-panel-hd">
          <h3>🗂️ ${pt ? "Meu Baralho" : "My Saved Deck"}</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <span class="w7-pill-info">${esc(src)}</span>
            <span class="w7-pill-info">${idx + 1} / ${deck.length}</span>
          </div>
        </div>
        <div class="w7-peek-card">
          <div class="am">${item.am}</div>
          <div class="ctl" style="justify-content:center;margin-top:8px">
            <button type="button" class="ib p" data-a="play" data-id="${esc(item.id)}">${pt ? "▶ Ouvir" : "▶ Play"}</button>
            <button type="button" class="ib" data-a="slow" data-id="${esc(item.id)}">${pt ? "🐢 Devagar" : "🐢 Slow"}</button>
          </div>
          ${
            showHint
              ? `<div class="tr" style="margin-top:10px;font-weight:700;color:var(--gd)">${esc(item.tr || "")}</div>
                 ${pronOf(item) ? `<div class="pr">${u.t("pron")}: <b>${esc(pronOf(item))}</b></div>` : ""}
                 ${item.syl ? `<div class="sy">${u.t("syl")}: <span>${item.syl}</span></div>` : ""}`
              : ""
          }
          ${
            showMeaning
              ? `<div class="mn" style="font-size:20px;font-weight:700;margin-top:10px">${esc(meanOf(item))}</div>`
              : `<div style="margin-top:12px"><button type="button" class="btn y" id="w7-dk-rev">${
                  mechState.peekEnabled && step === 1
                    ? pt
                      ? "Espiar Sílabas →"
                      : "Peek Syllables →"
                    : pt
                      ? "Mostrar Significado"
                      : "Show Meaning"
                }</button></div>`
          }
        </div>
        ${
          showMeaning
            ? `<p class="small mut" style="margin:12px 0 6px;text-align:center">${
                pt ? "Como foi lembrar desta palavra?" : "How did remembering this feel?"
              }</p>
              <div class="w7-conf-grid">
                <button type="button" class="w7-conf-btn again" data-w7-rate="again">${pt ? "Repetir logo" : "See again"}</button>
                <button type="button" class="w7-conf-btn hard" data-w7-rate="hard">${pt ? "Com esforço" : "Took effort"}</button>
                <button type="button" class="w7-conf-btn good" data-w7-rate="good">${pt ? "Lembrei" : "Remembered"}</button>
                <button type="button" class="w7-conf-btn easy" data-w7-rate="easy">${pt ? "Muito fácil" : "Effortless"}</button>
              </div>`
            : ""
        }
      </div>`;

      const revBtn = el.querySelector("#w7-dk-rev");
      if (revBtn) {
        revBtn.onclick = () => {
          if (mechState.peekEnabled && step < 3) {
            step++;
            if (step === 3) revealed = true;
          } else {
            revealed = true;
          }
          draw();
          if (revealed) playItem(item.id, false, 1);
        };
      }

      el.querySelectorAll("[data-w7-rate]").forEach((b) => {
        b.onclick = () => {
          const r = b.dataset.w7Rate;
          rateCard(item.id, r);
          if (r === "again") {
            deck.push({ item, src });
          }
          idx++;
          step = 1;
          revealed = false;
          draw();
        };
      });
    };
    draw();
  }

  /* ── Mode #9: Guided Role-Play Bubbles ─────────────────────────── */
  function runRolePlayMode(el) {
    const u = U();
    const pt = isPt();
    const by = u.BY || {};
    let scenIdx = 0;

    const startScenario = (sIdx) => {
      scenIdx = sIdx;
      const scen = ROLEPLAY_SCENARIOS[scenIdx];
      const allIds = scen.turns.flatMap((t) => [t.p, ...t.choices]);
      preloadIds(allIds, false);

      let turnIdx = 0;
      const history = [];

      const renderTurn = () => {
        const headerTabs = `<div class="ftags" style="margin-top:0">${ROLEPLAY_SCENARIOS.map(
          (sc, i) =>
            `<button type="button" class="ftag" data-w7-scen="${i}" aria-pressed="${i === scenIdx}">${esc(
              pt ? sc.pt : sc.en
            )}</button>`
        ).join("")}</div>`;

        if (turnIdx >= scen.turns.length) {
          u.gain(5);
          if (window.UniLingoRewards && typeof window.UniLingoRewards.onComplete === "function") {
            window.UniLingoRewards.onComplete({ score: scen.turns.length, total: scen.turns.length });
          }
          el.innerHTML = `<div class="w7-panel">
            <div class="w7-panel-hd"><h3>💬 ${pt ? "Diálogo Guiado" : "Role-Play Bubbles"}</h3><span class="w7-pill-info">✓ +5 XP</span></div>
            ${headerTabs}
            <div class="chat">${history.join("")}</div>
            <div class="tip" style="margin-top:14px">
              <b>${u.t("talkDone")}</b>
              <div class="ctl" style="margin-top:8px">
                <button type="button" class="btn y" id="w7-rp-again">${u.t("restart")}</button>
              </div>
            </div>
          </div>`;
          el.querySelectorAll("[data-w7-scen]").forEach((b) => (b.onclick = () => startScenario(+b.dataset.w7Scen)));
          el.querySelector("#w7-rp-again").onclick = () => startScenario(scenIdx);
          return;
        }

        const turn = scen.turns[turnIdx];
        const partner = by[turn.p];
        if (!partner) {
          turnIdx++;
          renderTurn();
          return;
        }
        const opts = sh(turn.choices.map((id) => by[id]).filter(Boolean));
        const bub = (x, who) =>
          `<div class="msg ${who}">
            <div class="who">${who === "A" ? (pt ? "Anfitrião Etíope" : "Ethiopian Host") : u.t("you")}</div>
            <div class="am">${x.am}</div>
            <div class="tr small">${esc(x.tr || "")}</div>
            <div class="pr small">${esc(pronOf(x))}</div>
            <div class="mn small">${esc(meanOf(x))}</div>
            ${u.ctl(x, 1)}
          </div>`;

        el.innerHTML = `<div class="w7-panel">
          <div class="w7-panel-hd">
            <h3>💬 ${pt ? "Diálogo Guiado" : "Role-Play Bubbles"}</h3>
            <span class="w7-pill-info">${turnIdx + 1} / ${scen.turns.length}</span>
          </div>
          ${headerTabs}
          <div class="chat">${history.join("")}${bub(partner, "A")}</div>
          <p style="margin:12px 0 6px"><b>${u.t("youSay")}</b></p>
          <div class="opts">
            ${opts
              .map(
                (o) => `<button type="button" class="opt" data-w7-reply="${esc(o.id)}">
                  <span class="am">${o.am}</span>
                  <div class="small mut">${esc(meanOf(o))}</div>
                </button>`
              )
              .join("")}
          </div>
          <div class="fb" aria-live="polite"></div>
        </div>`;

        el.querySelectorAll("[data-w7-scen]").forEach((b) => (b.onclick = () => startScenario(+b.dataset.w7Scen)));

        let locked = false;
        playItem(partner.id, false, 1);

        el.querySelectorAll("[data-w7-reply]").forEach((b) => {
          b.onclick = () => {
            if (locked) return;
            const id = b.dataset.w7Reply;
            if (id === turn.ans) {
              locked = true;
              b.classList.add("ok");
              const replyItem = by[id];
              history.push(bub(partner, "A"), bub(replyItem, "B"));
              u.hit(id);
              u.gain(2);
              if (u.feedback) u.feedback(true, { id, xp: 2, el: b });
              playItem(id, false, 1).then(() => {
                if (!el.isConnected) return;
                turnIdx++;
                renderTurn();
              });
            } else {
              b.classList.add("no");
              b.disabled = true;
              if (u.feedback) u.feedback(false, { id: turn.ans, el: b });
              el.querySelector(".fb").innerHTML = `<span style="color:var(--red)">${
                pt ? "Essa resposta não combina — tente outra!" : "That reply doesn't fit — try another!"
              }</span>`;
            }
          };
        });
      };
      renderTurn();
    };
    startScenario(0);
  }

  /* ── Mode #10: Sound-to-Fidel Tap (Strictly Bundled Neural MP3s) ─ */
  function runSoundToFidelMode(el) {
    const u = U();
    const pt = isPt();
    const by = u.BY || {};
    const letterItems = FIDEL_POOL_IDS.map((id) => by[id]).filter(Boolean);
    const wordItems = SINGLE_FIDEL_WORD_IDS.map((id) => by[id]).filter(Boolean);
    const combined = [...letterItems, ...wordItems];

    if (letterItems.length < 4) {
      el.innerHTML = `<div class="w7-panel"><p class="mut">${pt ? "Letras Fidel indisponíveis." : "Fidel items unavailable."}</p></div>`;
      return;
    }

    preloadIds(combined.map((x) => x.id), true);
    const rounds = sh(combined).slice(0, 8);
    let idx = 0;
    let score = 0;

    const hintFor = (x) => {
      if (VOWEL_MARK_HINTS[x.id]) return pt ? VOWEL_MARK_HINTS[x.id].pt : VOWEL_MARK_HINTS[x.id].en;
      return x.syl ? `${pt ? "Sílabas:" : "Syllables:"} ${x.syl}` : pronOf(x);
    };

    const draw = () => {
      if (idx >= rounds.length) {
        if (window.UniLingoRewards && typeof window.UniLingoRewards.onComplete === "function") {
          window.UniLingoRewards.onComplete({ score, total: rounds.length });
        }
        el.innerHTML = `<div class="w7-panel" style="text-align:center">
          <div class="am" style="font-size:40px;color:var(--gd)">ፊደል!</div>
          <h3>${pt ? "Treino Som → Fidel Concluído!" : "Sound-to-Fidel Complete!"}</h3>
          <p>${pt ? `Você acertou ${score} de ${rounds.length} sons.` : `You matched ${score} of ${rounds.length} sounds.`}</p>
          <button type="button" class="btn y" id="w7-sf-again">${u.t("again")}</button>
        </div>`;
        el.querySelector("#w7-sf-again").onclick = () => runSoundToFidelMode(el);
        return;
      }

      const target = rounds[idx];
      const isLetter = FIDEL_POOL_IDS.includes(target.id);
      const poolForTarget = isLetter ? letterItems : wordItems;
      const tiles = sh([target, ...sh(poolForTarget.filter((x) => x.id !== target.id)).slice(0, 3)]);
      let locked = false;

      el.innerHTML = `<div class="w7-panel">
        <div class="w7-panel-hd">
          <h3>👂 ${pt ? "Som → Fidel" : "Sound-to-Fidel"}</h3>
          <span class="w7-pill-info">${idx + 1} / ${rounds.length}</span>
        </div>
        <p style="margin:0 0 8px"><b>${pt ? "Ouça o som e toque no Fidel correspondente:" : "Listen and tap the matching Fidel tile:"}</b></p>
        <div class="ctl" style="margin-bottom:8px">
          <button type="button" class="ib p" data-a="play" data-id="${esc(target.id)}">${pt ? "▶ Ouvir Som" : "▶ Play Sound"}</button>
          <button type="button" class="ib" data-a="slow" data-id="${esc(target.id)}">${pt ? "🐢 Devagar" : "🐢 Slow"}</button>
        </div>
        <div class="w7-cue-box"><b>${pt ? "Pista visual:" : "Vowel-mark hint:"}</b> ${esc(hintFor(target))}</div>
        <div class="w7-fidel-grid">
          ${tiles
            .map(
              (tile) => `<button type="button" class="w7-fidel-tile" data-w7-ftile="${esc(tile.id)}">
                <span class="am">${tile.am}</span>
                <small class="w7-ftile-tr" style="visibility:hidden">${esc(tile.tr || "")}</small>
              </button>`
            )
            .join("")}
        </div>
        <div class="fb" aria-live="polite"></div>
      </div>`;

      playItem(target.id, false, 1);

      el.querySelectorAll("[data-w7-ftile]").forEach((b) => {
        b.onclick = () => {
          if (locked) return;
          locked = true;
          const ok = b.dataset.w7Ftile === target.id;
          const fbEl = el.querySelector(".fb");
          if (ok) {
            score++;
            b.classList.add("ok");
            u.hit(target.id);
            u.gain(2);
            if (u.feedback) u.feedback(true, { id: target.id, xp: 2, el: b });
          } else {
            b.classList.add("no");
            const rightBtn = el.querySelector(`[data-w7-ftile="${target.id}"]`);
            if (rightBtn) rightBtn.classList.add("ok");
            u.miss(target.id);
            if (u.feedback) u.feedback(false, { id: target.id, el: b });
          }
          el.querySelectorAll(".w7-ftile-tr").forEach((s) => {
            s.style.visibility = "visible";
          });
          fbEl.innerHTML = `<span style="color:${ok ? "var(--gd)" : "var(--red)"}">${
            ok ? u.t("right") : `${u.t("wrong")} (${target.am})`
          }</span> <button type="button" class="btn y" id="w7-sf-next">${u.t("next")} →</button>`;
          fbEl.querySelector("#w7-sf-next").onclick = () => {
            idx++;
            draw();
          };
        };
      });
    };
    draw();
  }

  /* ── Mode #11: Slow-Motion Syllable Echo (0.75x -> 2s -> 1.0x) ─── */
  function stopEchoLoop() {
    echoRunToken++;
    echoTimers.forEach((t) => clearTimeout(t));
    echoTimers = [];
  }

  function runEchoMode(el, pool) {
    stopEchoLoop();
    const u = U();
    const pt = isPt();
    const src = sh([...(pool && pool.cards ? pool.cards : []), ...getAllItemsPool()])
      .filter((x) => x && x.id && x.am && x.syl)
      .slice(0, 10);
    const fallbackSrc = src.length ? src : getAllItemsPool().slice(0, 8);

    if (!fallbackSrc.length) {
      el.innerHTML = `<div class="w7-panel"><p class="mut">${pt ? "Nenhum item disponível." : "No items available."}</p></div>`;
      return;
    }

    preloadIds(fallbackSrc.map((x) => x.id), true);
    let idx = 0;

    const renderEcho = (autoPlay) => {
      stopEchoLoop();
      if (!el.isConnected) return;
      const x = fallbackSrc[idx % fallbackSrc.length];
      const sylls = (x.syl || x.am)
        .split(/[·\s]+/)
        .map((s) => s.trim())
        .filter(Boolean);

      el.innerHTML = `<div class="w7-panel w7-card">
        <div class="w7-panel-hd">
          <h3>🔊 ${pt ? "Eco Lento → Normal" : "Slow-Motion Echo"}</h3>
          <span class="w7-pill-info">${(idx % fallbackSrc.length) + 1} / ${fallbackSrc.length}</span>
        </div>
        <p class="small mut" style="margin:0 0 8px">${
          pt
            ? "Ciclo em 3 batidas: 1) Áudio lento 0.75× → 2) Pausa de 2s para você repetir → 3) Áudio normal 1.0×."
            : "3-beat echo loop: 1) Slow 0.75× MP3 → 2) 2s “Your turn!” beat → 3) Normal 1.0× MP3."
        }</p>
        <div class="w7-echo-stage">
          <div class="am">${x.am}</div>
          <div class="w7-syl-row">${sylls.map((s) => `<span class="w7-syl-pill">${esc(s)}</span>`).join("")}</div>
          <div class="tr">${esc(x.tr || "")}</div>
          <div class="pr">${u.t("pron")}: <b>${esc(pronOf(x))}</b></div>
          <div class="mn" style="margin-top:6px;font-weight:700">${esc(meanOf(x))}</div>
        </div>
        <div class="w7-echo-beats">
          <div class="w7-beat" id="w7-b1">1. ${pt ? "🐢 Lento (0.75×)" : "🐢 Slow (0.75×)"}</div>
          <div class="w7-beat" id="w7-b2">2. ${pt ? "🗣️ Sua vez! (2s)" : "🗣️ Your turn! (2s)"}</div>
          <div class="w7-beat" id="w7-b3">3. ${pt ? "▶ Normal (1.0×)" : "▶ Normal (1.0×)"}</div>
        </div>
        <div class="lnav" style="margin-top:10px">
          <button type="button" class="btn o" id="w7-echo-prev">← ${u.t("prev")}</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn y" id="w7-echo-go">▶ ${pt ? "Iniciar Ciclo 3 Batidas" : "Start 3-Beat Echo"}</button>
            <button type="button" class="btn o" id="w7-echo-stop">■ ${pt ? "Parar" : "Stop"}</button>
          </div>
          <button type="button" class="btn o" id="w7-echo-next">${u.t("next")} →</button>
        </div>
      </div>`;

      const b1 = el.querySelector("#w7-b1");
      const b2 = el.querySelector("#w7-b2");
      const b3 = el.querySelector("#w7-b3");
      const setBeat = (n) => {
        [b1, b2, b3].forEach((b) => b && b.classList.remove("active", "turn"));
        if (n === 1 && b1) b1.classList.add("active");
        if (n === 2 && b2) b2.classList.add("turn");
        if (n === 3 && b3) b3.classList.add("active");
      };

      const startLoop = async () => {
        stopEchoLoop();
        const tok = echoRunToken;
        setBeat(1);
        await playItem(x.id, true, 1);
        if (tok !== echoRunToken || !el.isConnected) return;

        setBeat(2);
        await new Promise((res) => {
          const tid = setTimeout(res, 2000);
          echoTimers.push(tid);
        });
        if (tok !== echoRunToken || !el.isConnected) return;

        setBeat(3);
        await playItem(x.id, false, 1);
        if (tok !== echoRunToken || !el.isConnected) return;

        setBeat(0);
        u.gain(1);
      };

      el.querySelector("#w7-echo-go").onclick = startLoop;
      el.querySelector("#w7-echo-stop").onclick = () => {
        stopEchoLoop();
        setBeat(0);
      };
      el.querySelector("#w7-echo-prev").onclick = () => {
        idx = (idx - 1 + fallbackSrc.length) % fallbackSrc.length;
        renderEcho(false);
      };
      el.querySelector("#w7-echo-next").onclick = () => {
        idx = (idx + 1) % fallbackSrc.length;
        renderEcho(false);
      };

      if (autoPlay) startLoop();
    };
    renderEcho(false);
  }

  /* ── Practice Mode Dispatcher ──────────────────────────────────── */
  function initPracticeMode(arg1, arg2, arg3) {
    injectStyles();
    stopEchoLoop();
    clearSprintTimer();

    let mode = arg1;
    let container = arg2;
    let pool = arg3;

    if (arg1 && typeof arg1 === "object" && arg1.nodeType === 1) {
      container = arg1;
      mode = typeof arg2 === "string" ? arg2 : (U() && U().state && U().state.mode) || "cards";
    }
    if (!container) container = document.getElementById("pm") || document.getElementById("app");
    if (!mode && U() && U().state) mode = U().state.mode;

    if (mode === "cards") {
      enhanceCardWithPeek(container);
      return false;
    }

    if (!W7_MODES.includes(mode)) return false;

    if (mode === "tiles") runTilesMode(container, pool);
    else if (mode === "repair") runRepairMode(container);
    else if (mode === "sprint") runSprintMode(container, pool);
    else if (mode === "tricky") runTrickyMode(container);
    else if (mode === "deck") runSavedDeckMode(container);
    else if (mode === "roleplay") runRolePlayMode(container);
    else if (mode === "fidel") runSoundToFidelMode(container);
    else if (mode === "echo") runEchoMode(container, pool);

    return true;
  }

  /* ── Global Delegated Listeners & Lifecycle Sync ───────────────── */
  function bindGlobalListeners() {
    if (typeof document === "undefined" || window._w7Bound) return;
    window._w7Bound = true;

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!target || !target.closest) return;

      // Daily Goal target selector
      const goalBtn = target.closest("[data-w7-goal-set]");
      if (goalBtn) {
        setDailyGoal(+goalBtn.dataset.w7GoalSet);
        return;
      }

      // Progress Chest modal / quick claim
      const chestBtn = target.closest("[data-w7-chest-open]");
      if (chestBtn) {
        openChestModal();
        return;
      }

      // Reading Aid Mode selector
      const raBtn = target.closest("[data-w7-ra]");
      if (raBtn) {
        setReadingAid(raBtn.dataset.w7Ra);
        return;
      }

      // Progressive Peek toggle
      const peekBtn = target.closest("[data-w7-peek-toggle]");
      if (peekBtn) {
        mechState.peekEnabled = !mechState.peekEnabled;
        saveMechState();
        document.querySelectorAll("[data-w7-peek-toggle]").forEach((b) => {
          b.setAttribute("aria-pressed", String(mechState.peekEnabled));
          b.textContent = mechState.peekEnabled
            ? isPt()
              ? "✓ Ativado (3 passos)"
              : "✓ On (3 steps)"
            : isPt()
              ? "Ativar Espiar Dica"
              : "Enable Peek";
        });
        const pm = document.getElementById("pm");
        if (pm && U() && U().state && U().state.mode === "cards") {
          U().route();
        }
        return;
      }

      // Reading Aid tap-to-reveal veiled .tr / .pr / .sy (capture phase so flashcards don't flip)
    });

    document.addEventListener(
      "click",
      (e) => {
        const target = e.target;
        if (!target || !target.closest) return;
        const aid = getReadingAid();
        if (aid === "full") return;
        const veiled = target.closest("#app .tr, #app .pr, #app .sy");
        if (veiled && !veiled.closest("button, a")) {
          const card = veiled.closest(".it, .flash, .msg, .c33-sess-box, .saying, .icon-card, .w7-card");
          if (!card) return;
          if (aid === "syllables" && veiled.classList.contains("sy")) return;
          veiled.classList.toggle("ra-revealed");
          e.stopPropagation();
        }
      },
      true
    );

    window.addEventListener("hashchange", () => {
      stopEchoLoop();
      clearSprintTimer();
    });

    window.addEventListener("unilingo:account-changed", () => {
      loadMechState();
      refreshGoalMounts();
      refreshReadingAidUI();
    });

    window.addEventListener("unilingo:activity", () => {
      refreshGoalMounts();
    });

    window.addEventListener("unilingo:render", () => {
      const h = (location.hash || "").slice(1);
      if (h === "praticar" && U() && U().state && (U().state.mode || "cards") === "cards") {
        const pm = document.getElementById("pm");
        if (pm) enhanceCardWithPeek(pm);
      }
      if (h === "revisar") {
        const app = document.getElementById("app");
        if (app && !app.querySelector("[data-w7-ra-box]")) {
          renderReadingAidSetting(app);
        }
      }
    });
  }

  injectStyles();
  loadMechState();
  bindGlobalListeners();

  window.UniLingoMechanics = {
    renderPracticeModes,
    initPracticeMode,
    renderGoalBadge,
    renderReadingAidSetting,
    getDailyGoal,
    setDailyGoal,
    getReadingAid,
    setReadingAid,
  };
})();
