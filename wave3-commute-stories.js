/* UniLingo Wave 3 · Hands-Free Commute (#commute), Context Cloze (#cloze) & 2-Min Mini-Stories (#historias) */
(function () {
  "use strict";

  const STYLE_ID = "w3-commute-stories-css";
  const STORIES_KEY = "unilingo-stories-v1";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = `
.w3cs-wrap{display:flex;flex-direction:column;gap:14px}
.w3cs-player{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:20px;display:flex;flex-direction:column;gap:14px}
.w3cs-stage-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.w3cs-phase{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;font-size:12.5px;font-weight:800;background:var(--soft);color:var(--gd);text-transform:uppercase;letter-spacing:.04em}
.w3cs-phase.wait{background:var(--warm);color:var(--gold-ink);border:1.5px solid var(--warm-line)}
.w3cs-phase.play{background:var(--g);color:#fff}
.w3cs-card-stage{background:var(--bg);border:2px solid var(--line);border-radius:18px;padding:20px 16px;text-align:center;min-height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.w3cs-prompt{font-size:clamp(18px,2.8vw,24px);font-weight:800;color:var(--ink);line-height:1.3}
.w3cs-countdown{font-size:clamp(28px,5vw,42px);font-weight:800;color:var(--gold-ink);line-height:1}
.w3cs-reveal-am{font-family:var(--am);font-size:clamp(28px,4.8vw,40px);font-weight:700;color:var(--ink);line-height:1.35}
.w3cs-reveal-tr{font-size:15px;font-weight:700;color:var(--gd)}
.w3cs-reveal-pr{font-size:13.5px;color:var(--mut)}
.w3cs-controls{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
.w3cs-cfg{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;background:var(--bg);border:1.5px solid var(--line);border-radius:16px;padding:12px}
.w3cs-cfg label{display:flex;flex-direction:column;gap:5px;font-size:12.5px;font-weight:700;color:var(--mut)}
.w3cs-cfg select{min-height:40px;padding:6px 10px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-weight:700}

/* Cloze */
.w3cs-cloze-box{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:20px;display:flex;flex-direction:column;gap:12px}
.w3cs-cloze-sent{font-family:var(--am);font-size:clamp(24px,4.2vw,34px);font-weight:700;line-height:1.5;color:var(--ink);background:var(--bg);border:1.5px solid var(--line);border-radius:16px;padding:16px;text-align:center}
.w3cs-blank{display:inline-block;min-width:84px;padding:2px 12px;margin:0 4px;border-radius:10px;border:2px dashed var(--gold-ink);background:var(--warm);color:var(--gold-ink);font-family:Lexend,sans-serif;font-size:.7em;vertical-align:middle}
.w3cs-blank.filled{border-style:solid;border-color:var(--g);background:var(--soft);color:var(--gd);font-family:var(--am);font-size:1em}
.w3cs-cloze-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13.5px;color:var(--mut);font-weight:700}
.w3cs-cloze-clue{font-size:15.5px;font-weight:700;color:var(--ink);text-align:center}
.w3cs-cloze-exp{background:var(--soft);border-left:4px solid var(--gd);border-radius:12px;padding:11px 13px;font-size:14px;line-height:1.48}

/* Mini-Stories */
.w3cs-story-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:14px}
.w3cs-story-card{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:8px;cursor:pointer;text-align:left;transition:transform .16s ease,border-color .16s ease}
.w3cs-story-card:hover{transform:translateY(-2px);border-color:var(--gd)}
.w3cs-story-card.done{border-color:var(--gold)}
.w3cs-story-ico{font-size:28px;line-height:1}
.w3cs-story-feed{display:flex;flex-direction:column;gap:10px;max-width:740px;margin:0 auto;width:100%}
.w3cs-narr{background:var(--warm);border:1.5px solid var(--warm-line);border-radius:14px;padding:11px 14px;font-size:14.5px;line-height:1.5;color:var(--ink)}
.w3cs-line{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:13px 15px;display:flex;flex-direction:column;gap:4px;max-width:92%}
.w3cs-line.you{align-self:flex-end;background:var(--soft);border-color:var(--gd)}
.w3cs-line .who{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--mut)}
.w3cs-line.you .who{color:var(--gd)}
.w3cs-line .am{font-size:clamp(21px,3.2vw,26px)!important;line-height:1.38!important}
.w3cs-line .tr{font-size:13.5px;font-weight:700;color:var(--gd)}
.w3cs-line .mn{font-size:14px;color:var(--ink)}
.w3cs-chk-card{background:var(--bg);border:2px solid var(--gold);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px}
.w3cs-chk-hd{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--gold-ink)}
.w3cs-story-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:8px;max-width:740px;margin-left:auto;margin-right:auto;width:100%}

@media(max-width:640px){
  .w3cs-player,.w3cs-cloze-box{padding:14px}
  .w3cs-line{max-width:100%}
}
`;
    document.head.appendChild(st);
  }

  /* ── Shared deck & audio helpers ───────────────────────────────── */
  function loadDoneStories() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORIES_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  }
  function markStoryDone(id) {
    const arr = loadDoneStories();
    if (!arr.includes(id)) {
      arr.push(id);
      try { localStorage.setItem(STORIES_KEY, JSON.stringify(arr)); } catch (e) {}
    }
  }

  function buildDecks(U) {
    const D = U.DATA || {};
    const W2 = U.WAVE2 || {};
    const norm = (x, src) => ({
      id: x.id,
      am: x.am || x.tts || "",
      tr: x.tr || "",
      ppt: x.ppt || x.tr || "",
      pen: x.pen || x.tr || "",
      pt: x.pt || x.nkjv_pt || x.meaning_pt || "",
      en: x.en || x.nkjv_en || x.meaning_en || "",
      src
    });

    const greetings = (D.vocab || []).map((x) => norm(x, "greetings"));
    const sayings = (D.sayings || []).map((x) => norm(x, "sayings"));
    const hist = []
      .concat((D.icons_hist || []).map((x) => norm(x, "hist")))
      .concat((D.icons_hist || []).filter((x) => x.icebreaker).map((x) => norm(x.icebreaker, "hist")));
    const now = []
      .concat((D.icons_now || []).map((x) => norm(x, "now")))
      .concat((D.icons_now || []).filter((x) => x.icebreaker).map((x) => norm(x.icebreaker, "now")));

    const biblia = [];
    (W2.pulpit_bible || []).forEach((p) => {
      biblia.push(norm(p, "biblia"));
      if (p.call_response) {
        const cr = p.call_response;
        biblia.push({
          id: cr.id,
          am: cr.leader_am + " " + cr.people_am,
          tr: cr.leader_tr + " " + cr.people_tr,
          ppt: cr.leader_tr + " " + cr.people_tr,
          pen: cr.leader_tr + " " + cr.people_tr,
          pt: cr.pt,
          en: cr.en,
          src: "biblia"
        });
      }
    });

    const pareto = [];
    const p80 = W2.pareto_80_20 || {};
    (p80.patterns || []).forEach((k) => pareto.push(norm(k, "8020")));
    (p80.root_families || []).forEach((r) =>
      pareto.push({
        id: r.id,
        am: r.tts,
        tr: r.root,
        ppt: r.root,
        pen: r.root,
        pt: (r.meaning_pt || "") + " (" + (r.words || []).map((w) => w.tr).join(", ") + ")",
        en: (r.meaning_en || "") + " (" + (r.words || []).map((w) => w.tr).join(", ") + ")",
        src: "8020"
      })
    );

    const mix = U.sh([...greetings, ...sayings, ...hist, ...now, ...biblia, ...pareto]);
    return { greetings, sayings, hist, now, biblia, pareto, mix };
  }

  /* ══════════════════════════════════════════════════════════════════
   * VIEW 1: window.UniLingoViews["commute"] — Hands-Free Commute Mode
   * ══════════════════════════════════════════════════════════════════ */
  const commuteState = {
    deckKey: "sayings",
    pauseSec: 3,
    sleepMin: 0,
    speakPrompt: true,
    running: false,
    runId: 0,
    idx: 0,
    completed: 0,
    sleepEndAt: 0,
    deck: [],
    phase: "idle", // idle | prompt | wait | slow | normal
    waitLeft: 0,
    revealed: false
  };

  function cancelSpeech() {
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function stopCommute() {
    commuteState.running = false;
    commuteState.runId++;
    commuteState.phase = "idle";
    commuteState.sleepEndAt = 0;
    cancelSpeech();
  }

  window.addEventListener("hashchange", () => {
    if ((location.hash || "").slice(1) !== "commute" && commuteState.running) {
      stopCommute();
    }
  });

  function speakPromptText(text, lang) {
    return new Promise((res) => {
      if (!commuteState.speakPrompt || !window.speechSynthesis || !text) {
        setTimeout(res, 900);
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const pref = lang === "pt" ? /^pt/i : /^en/i;
        const voices = window.speechSynthesis.getVoices() || [];
        const v = voices.find((x) => pref.test(x.lang));
        if(window.UniLingo?.playSpeech){window.UniLingo.playSpeech(text,{voice:v,lang:lang==='pt'?'pt-BR':'en-US',rate:.96,timeout:4800}).then(res);return;}
        if (v) u.voice = v;
        u.lang = lang === "pt" ? "pt-BR" : "en-US";
        u.rate = 0.96;
        let settled = false;
        const done = () => {
          if (!settled) {
            settled = true;
            res();
          }
        };
        u.onend = done;
        u.onerror = done;
        setTimeout(done, 4800);
        window.speechSynthesis.speak(u);
      } catch (e) {
        setTimeout(res, 900);
      }
    });
  }

  const sleepMs = (ms) => new Promise((r) => setTimeout(r, ms));

  function renderCommute() {
    injectStyles();
    const U = window.UniLingo;
    const pt = U.lang() === "pt";

    return `<div class="w3cs-wrap">
      <section class="lhero">
        <div class="lhero-in">
          <div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div>
          <div style="flex:1">
            <div class="lhero-meta">
              <a class="back-lnk" href="#inicio">${pt ? "← Início" : "← Home"}</a>
              <span class="done-pill">🎧 ${pt ? "Mãos-Livres" : "Hands-Free"}</span>
            </div>
            <h1>${pt ? "Modo Trânsito · Mãos Livres" : "Hands-Free Commute Audio"}</h1>
            <p>${
              pt
                ? "Treine no carro, ônibus ou caminhada: ouve o sentido → pausa para lembrar → Amárico lento → Amárico normal → avança sozinho (+2 XP por frase)."
                : "Train while driving, riding, or walking: hear the prompt → active-recall pause → Slow Neural Amharic → Normal Amharic → auto-advance (+2 XP each)."
            }</p>
          </div>
        </div>
      </section>

      ${U.coach(
        pt
          ? "Anbessa diz: tente dizer o amárico <b>em voz alta durante a contagem regressiva</b> antes do áudio tocar — é assim que o cérebro fixa de verdade!"
          : "Anbessa says: say the Amharic <b>aloud during the countdown</b> before the audio plays — active recall locks phrases into memory fast!",
        "s02"
      )}

      <div id="w3-commute-body"></div>
    </div>`;
  }

  function drawCommuteUI(U) {
    const el = document.getElementById("w3-commute-body");
    if (!el) return;
    const pt = U.lang() === "pt";
    const deck = commuteState.deck;
    const item = deck[commuteState.idx % Math.max(1, deck.length)];

    const decksMeta = [
      ["greetings", pt ? "Cumprimentos (24)" : "Greetings (24)"],
      ["sayings", pt ? "Ditados Etíopes (15)" : "Everyday Sayings (15)"],
      ["hist", pt ? "Ícones Históricos (24)" : "Historical Icons (24)"],
      ["now", pt ? "Celebridades Atuais (24)" : "Modern Icons (24)"],
      ["biblia", pt ? "Púlpito & Bíblia (28)" : "Pulpit Bible (28)"],
      ["pareto", pt ? "Gramática & Raízes (14)" : "Grammar & Roots (14)"],
      ["mix", pt ? "Mix Completo (Tudo)" : "Full Mix (All)"]
    ];

    const phaseLabel = {
      idle: pt ? "Pronto para começar" : "Ready to start",
      prompt: pt ? "1 · Ouça o sentido" : "1 · Prompt",
      wait: pt ? "2 · Diga em amárico agora!" : "2 · Recall aloud now!",
      slow: pt ? "3 · Amárico Devagar" : "3 · Slow Amharic",
      normal: pt ? "4 · Amárico Normal" : "4 · Normal Amharic"
    }[commuteState.phase];

    const phaseCls =
      commuteState.phase === "wait"
        ? "wait"
        : commuteState.phase === "slow" || commuteState.phase === "normal"
        ? "play"
        : "";

    let sleepTxt = "";
    if (commuteState.running && commuteState.sleepEndAt > 0) {
      const remSec = Math.max(0, Math.ceil((commuteState.sleepEndAt - Date.now()) / 1000));
      const mm = Math.floor(remSec / 60);
      const ss = String(remSec % 60).padStart(2, "0");
      sleepTxt = `⏱ ${mm}:${ss}`;
    }

    const promptText = item ? (pt ? item.pt : item.en) : "";
    const pronText = item ? (pt ? item.ppt : item.pen) : "";

    el.innerHTML = `
      <div class="ftags" role="group" aria-label="${pt ? "Escolher baralho" : "Choose deck"}">
        ${decksMeta
          .map(
            ([k, lbl]) =>
              `<button class="ftag" type="button" data-cdeck="${k}" aria-pressed="${
                commuteState.deckKey === k
              }">${U.esc(lbl)}</button>`
          )
          .join("")}
      </div>

      <div class="w3cs-player">
        <div class="w3cs-stage-bar">
          <span class="w3cs-phase ${phaseCls}">${U.esc(phaseLabel)}</span>
          <span class="small mut" style="font-weight:700">
            ${deck.length ? `${(commuteState.idx % deck.length) + 1} / ${deck.length}` : "0 / 0"}
            · ${commuteState.completed} ${pt ? "concluídas" : "done"} (+${commuteState.completed * 2} XP)
            ${sleepTxt ? ` · ${sleepTxt}` : ""}
          </span>
        </div>

        <div class="w3cs-card-stage" aria-live="polite">
          ${
            item
              ? `<div class="w3cs-prompt">“${U.esc(promptText)}”</div>
                 ${
                   commuteState.phase === "wait"
                     ? `<div class="w3cs-countdown">${commuteState.waitLeft}s</div>
                        <div class="small mut">${
                          pt ? "Pense e fale em voz alta..." : "Think and say it aloud..."
                        }</div>`
                     : commuteState.revealed || !commuteState.running
                     ? `<div class="w3cs-reveal-am">${U.esc(item.am)}</div>
                        <div class="w3cs-reveal-tr">${U.esc(item.tr)}</div>
                        <div class="w3cs-reveal-pr">${pt ? "Pronúncia" : "Say it"}: <b>${U.esc(pronText)}</b></div>`
                     : `<div class="small mut">${pt ? "Preparando..." : "Get ready..."}</div>`
                 }`
              : `<div class="mut">${pt ? "Nenhum item neste baralho." : "No items in this deck."}</div>`
          }
        </div>

        <div class="w3cs-controls">
          <button class="btn o" type="button" id="w3-c-prev">⏮ ${pt ? "Anterior" : "Prev"}</button>
          <button class="btn ${commuteState.running ? "y" : ""}" type="button" id="w3-c-toggle">
            ${
              commuteState.running
                ? pt
                  ? "⏸ Pausar"
                  : "⏸ Pause"
                : pt
                ? "▶ Iniciar Mãos Livres"
                : "▶ Start Hands-Free"
            }
          </button>
          <button class="btn o" type="button" id="w3-c-skip">⏭ ${pt ? "Pular" : "Skip"}</button>
        </div>

        <div class="w3cs-cfg">
          <label>
            ${pt ? "Pausa de Recordação" : "Recall Pause"}
            <select id="w3-c-pause">
              <option value="2" ${commuteState.pauseSec === 2 ? "selected" : ""}>2s (${pt ? "Rápido" : "Fast"})</option>
              <option value="3" ${commuteState.pauseSec === 3 ? "selected" : ""}>3s (${pt ? "Padrão" : "Default"})</option>
              <option value="5" ${commuteState.pauseSec === 5 ? "selected" : ""}>5s (${pt ? "Calmo" : "Relaxed"})</option>
            </select>
          </label>
          <label>
            ${pt ? "Temporizador (Sleep)" : "Sleep Timer"}
            <select id="w3-c-sleep">
              <option value="0" ${commuteState.sleepMin === 0 ? "selected" : ""}>${pt ? "Desligado" : "Off"}</option>
              <option value="5" ${commuteState.sleepMin === 5 ? "selected" : ""}>5 min</option>
              <option value="10" ${commuteState.sleepMin === 10 ? "selected" : ""}>10 min</option>
              <option value="15" ${commuteState.sleepMin === 15 ? "selected" : ""}>15 min</option>
              <option value="30" ${commuteState.sleepMin === 30 ? "selected" : ""}>30 min</option>
            </select>
          </label>
          <label>
            ${pt ? "Voz do Enunciado (PT/EN)" : "Spoken Prompt (PT/EN)"}
            <select id="w3-c-voice">
              <option value="1" ${commuteState.speakPrompt ? "selected" : ""}>${pt ? "Ativada" : "On"}</option>
              <option value="0" ${!commuteState.speakPrompt ? "selected" : ""}>${pt ? "Silencioso (só visual)" : "Muted (visual only)"}</option>
            </select>
          </label>
        </div>
      </div>
    `;

    el.querySelectorAll("[data-cdeck]").forEach((b) => {
      b.onclick = () => {
        const wasRunning = commuteState.running;
        stopCommute();
        commuteState.deckKey = b.dataset.cdeck;
        commuteState.idx = 0;
        commuteState.deck = buildDecks(U)[commuteState.deckKey] || [];
        commuteState.revealed = false;
        drawCommuteUI(U);
        if (wasRunning) startCommuteLoop(U);
      };
    });

    const toggleBtn = el.querySelector("#w3-c-toggle");
    const skipBtn = el.querySelector("#w3-c-skip");
    const prevBtn = el.querySelector("#w3-c-prev");
    const pauseSel = el.querySelector("#w3-c-pause");
    const sleepSel = el.querySelector("#w3-c-sleep");
    const voiceSel = el.querySelector("#w3-c-voice");

    if (toggleBtn) {
      toggleBtn.onclick = () => {
        if (commuteState.running) {
          stopCommute();
          drawCommuteUI(U);
        } else {
          startCommuteLoop(U);
        }
      };
    }
    if (skipBtn) {
      skipBtn.onclick = () => {
        const was = commuteState.running;
        stopCommute();
        commuteState.idx = (commuteState.idx + 1) % Math.max(1, commuteState.deck.length);
        commuteState.revealed = false;
        drawCommuteUI(U);
        if (was) startCommuteLoop(U);
      };
    }
    if (prevBtn) {
      prevBtn.onclick = () => {
        const was = commuteState.running;
        stopCommute();
        const len = Math.max(1, commuteState.deck.length);
        commuteState.idx = (commuteState.idx - 1 + len) % len;
        commuteState.revealed = false;
        drawCommuteUI(U);
        if (was) startCommuteLoop(U);
      };
    }
    if (pauseSel) pauseSel.onchange = () => { commuteState.pauseSec = Number(pauseSel.value) || 3; };
    if (sleepSel) {
      sleepSel.onchange = () => {
        commuteState.sleepMin = Number(sleepSel.value) || 0;
        commuteState.sleepEndAt = commuteState.running && commuteState.sleepMin > 0
          ? Date.now() + commuteState.sleepMin * 60000
          : 0;
        drawCommuteUI(U);
      };
    }
    if (voiceSel) voiceSel.onchange = () => { commuteState.speakPrompt = voiceSel.value === "1"; };
  }

  async function startCommuteLoop(U) {
    if (!commuteState.deck.length) {
      commuteState.deck = buildDecks(U)[commuteState.deckKey] || [];
    }
    if (!commuteState.deck.length) return;

    commuteState.running = true;
    const myRun = ++commuteState.runId;
    commuteState.sleepEndAt =
      commuteState.sleepMin > 0 ? Date.now() + commuteState.sleepMin * 60000 : 0;

    while (commuteState.running && commuteState.runId === myRun) {
      if (commuteState.sleepEndAt > 0 && Date.now() >= commuteState.sleepEndAt) {
        stopCommute();
        U.toast(U.lang() === "pt" ? "Temporizador encerrado. Bom trabalho!" : "Sleep timer finished. Great session!");
        drawCommuteUI(U);
        return;
      }

      const item = commuteState.deck[commuteState.idx % commuteState.deck.length];
      const lang = U.lang();
      const promptText = lang === "pt" ? item.pt : item.en;

      // Step 1: Prompt
      commuteState.phase = "prompt";
      commuteState.revealed = false;
      drawCommuteUI(U);
      await speakPromptText(promptText, lang);
      if (!commuteState.running || commuteState.runId !== myRun) return;

      // Step 2: Active-recall countdown
      commuteState.phase = "wait";
      for (let s = commuteState.pauseSec; s > 0; s--) {
        if (!commuteState.running || commuteState.runId !== myRun) return;
        commuteState.waitLeft = s;
        drawCommuteUI(U);
        await sleepMs(1000);
      }
      if (!commuteState.running || commuteState.runId !== myRun) return;

      // Step 3: Slow Neural Amharic
      commuteState.phase = "slow";
      commuteState.revealed = true;
      drawCommuteUI(U);
      try {
        await U.play(item.id, true, 1);
      } catch (e) {}
      if (!commuteState.running || commuteState.runId !== myRun) return;

      // Step 4: 1.5s breath pause
      await sleepMs(1500);
      if (!commuteState.running || commuteState.runId !== myRun) return;

      // Step 5: Normal Neural Amharic
      commuteState.phase = "normal";
      drawCommuteUI(U);
      try {
        await U.play(item.id, false, 1);
      } catch (e) {}
      if (!commuteState.running || commuteState.runId !== myRun) return;

      // Award +2 XP and advance
      commuteState.completed++;
      U.gain(2);
      commuteState.idx = (commuteState.idx + 1) % commuteState.deck.length;
      drawCommuteUI(U);
      await sleepMs(900);
    }
  }

  function initCommute() {
    const U = window.UniLingo;
    const decks = buildDecks(U);
    if (!commuteState.deck.length) {
      commuteState.deck = decks[commuteState.deckKey] || decks.sayings;
    }
    drawCommuteUI(U);
  }

  /* ══════════════════════════════════════════════════════════════════
   * VIEW 2: window.UniLingoViews["cloze"] — Cloze Fill-in-the-Blank
   * ══════════════════════════════════════════════════════════════════ */
  const clozeState = {
    filter: "all",
    deck: [],
    idx: 0,
    score: 0,
    answered: 0,
    locked: false,
    chosen: null
  };

  function cleanToken(w) {
    return String(w || "").replace(/[።፣፤፥!?,.\u201C\u201D"()…]/g, "").trim();
  }

  function buildClozePool(U, filter) {
    const D = U.DATA || {};
    const W2 = U.WAVE2 || {};
    const raw = [];

    const pushItem = (src, id, am, tr, pt, en, expPt, expEn) => {
      const tokens = String(am || "").split(/\s+/).filter(Boolean);
      const candidates = tokens
        .map((tok, i) => ({ raw: tok, clean: cleanToken(tok), i }))
        .filter((t) => t.clean.length >= 2 && /[\u1200-\u137F]/.test(t.clean));
      if (candidates.length < 2) return;
      // Prefer a meaningful middle/last word
      const pick = candidates[Math.floor(candidates.length * 0.6)];
      raw.push({
        src,
        id,
        am,
        tr,
        pt,
        en,
        expPt,
        expEn,
        tokens,
        targetIdx: pick.i,
        answer: pick.clean
      });
    };

    if (filter === "all" || filter === "sayings") {
      (D.sayings || []).forEach((s) =>
        pushItem("sayings", s.id, s.am, s.tr, s.pt, s.en, `${s.lit_pt || ""} — ${s.note_pt || ""}`, `${s.lit_en || ""} — ${s.note_en || ""}`)
      );
    }
    if (filter === "all" || filter === "dialogue") {
      (D.dialogue || []).forEach((d) =>
        pushItem("dialogue", d.id, d.am, d.tr, d.pt, d.en, `Diálogo na igreja: ${d.pt}`, `Church dialogue: ${d.en}`)
      );
    }
    if (filter === "all" || filter === "icons") {
      (D.icons_hist || []).forEach((x) => {
        if (x.icebreaker) {
          const ic = x.icebreaker;
          pushItem("icons", ic.id, ic.am, ic.tr, ic.pt, ic.en, `Quebra-gelo sobre ${x.tr}: ${ic.pt}`, `Icebreaker on ${x.tr}: ${ic.en}`);
        }
      });
      (D.icons_now || []).forEach((x) => {
        if (x.icebreaker) {
          const ic = x.icebreaker;
          pushItem("icons", ic.id, ic.am, ic.tr, ic.pt, ic.en, `Quebra-gelo sobre ${x.tr}: ${ic.pt}`, `Icebreaker on ${x.tr}: ${ic.en}`);
        }
      });
    }
    if (filter === "all" || filter === "biblia") {
      (W2.pulpit_bible || []).forEach((p) =>
        pushItem("biblia", p.id, p.am, p.tr, `${p.ref} — ${p.nkjv_pt}`, `${p.ref} — ${p.nkjv_en}`, p.amharic_1954_note_pt, p.amharic_1954_note_en)
      );
    }

    const allWords = Array.from(
      new Set(
        raw.flatMap((r) => r.tokens.map(cleanToken).filter((w) => w.length >= 2 && /[\u1200-\u137F]/.test(w)))
      )
    );

    return U.sh(raw).map((item) => {
      const distractors = U.sh(allWords.filter((w) => w !== item.answer)).slice(0, 3);
      return Object.assign({}, item, {
        options: U.sh([item.answer, ...distractors])
      });
    });
  }

  function renderCloze() {
    injectStyles();
    const U = window.UniLingo;
    const pt = U.lang() === "pt";

    return `<div class="w3cs-wrap">
      <section class="lhero">
        <div class="lhero-in">
          <div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div>
          <div style="flex:1">
            <div class="lhero-meta">
              <a class="back-lnk" href="#inicio">${pt ? "← Início" : "← Home"}</a>
              <span class="done-pill">🧩 ${pt ? "Lacunas" : "Cloze"} · +5 XP</span>
            </div>
            <h1>${pt ? "Cloze · Complete a Frase no Contexto" : "Fill in the Blank · Context"}</h1>
            <p>${
              pt
                ? "Complete a palavra amárica que falta em frases reais de ditados, diálogos, ícones etíopes e Bíblia de púlpito — com áudio neural completo."
                : "Fill in the missing Amharic word inside real sentences from proverbs, church dialogues, Ethiopian icons, and pulpit Scripture — with full neural audio."
            }</p>
          </div>
        </div>
      </section>

      ${U.coach(
        pt
          ? "Anbessa diz: aprender palavras <b>dentro de frases reais</b> acelera 3× a fluência. Escolha a peça que falta e ouça a frase inteira!"
          : "Anbessa says: learning words <b>inside real sentences</b> builds fluency 3× faster. Pick the missing word and hear the full sentence!",
        "s03"
      )}

      <div id="w3-cloze-body"></div>
    </div>`;
  }

  function drawClozeUI(U) {
    const el = document.getElementById("w3-cloze-body");
    if (!el) return;
    const pt = U.lang() === "pt";
    const filters = [
      ["all", pt ? "Todas as Frases" : "All Sentences"],
      ["sayings", pt ? "Ditados" : "Sayings"],
      ["dialogue", pt ? "Diálogo" : "Dialogue"],
      ["icons", pt ? "Ícones Etíopes" : "Ethiopian Icons"],
      ["biblia", pt ? "Púlpito & Bíblia" : "Pulpit Bible"]
    ];

    if (!clozeState.deck.length) {
      clozeState.deck = buildClozePool(U, clozeState.filter);
      clozeState.idx = 0;
    }

    const item = clozeState.deck[clozeState.idx % Math.max(1, clozeState.deck.length)];
    if (!item) {
      el.innerHTML = `<div class="box">${pt ? "Nenhuma frase disponível." : "No sentences available."}</div>`;
      return;
    }

    const maskedHtml = item.tokens
      .map((tok, i) => {
        if (i !== item.targetIdx) return U.esc(tok);
        const punct = tok.replace(cleanToken(tok), "");
        if (clozeState.locked) {
          return `<span class="w3cs-blank filled">${U.esc(item.answer)}</span>${U.esc(punct)}`;
        }
        return `<span class="w3cs-blank">[ ____ ]</span>${U.esc(punct)}`;
      })
      .join(" ");

    const ok = clozeState.locked && clozeState.chosen === item.answer;

    el.innerHTML = `
      <div class="ftags" role="group" aria-label="${pt ? "Filtrar frases" : "Filter sentences"}">
        ${filters
          .map(
            ([k, lbl]) =>
              `<button class="ftag" type="button" data-cfilt="${k}" aria-pressed="${
                clozeState.filter === k
              }">${U.esc(lbl)}</button>`
          )
          .join("")}
      </div>

      <div class="w3cs-cloze-box">
        <div class="w3cs-cloze-meta">
          <span>${pt ? "Cartão" : "Card"} ${(clozeState.idx % clozeState.deck.length) + 1} / ${clozeState.deck.length}</span>
          <span>${pt ? "Acertos" : "Score"}: <b>${clozeState.score}/${clozeState.answered}</b></span>
        </div>

        <div class="w3cs-cloze-clue">“${U.esc(pt ? item.pt : item.en)}”</div>
        <div class="w3cs-cloze-sent">${maskedHtml}</div>

        <div class="opts">
          ${item.options
            .map((opt) => {
              let cls = "opt";
              if (clozeState.locked) {
                if (opt === item.answer) cls += " ok";
                else if (opt === clozeState.chosen) cls += " no";
              }
              return `<button class="${cls}" type="button" data-copt="${U.esc(opt)}" ${
                clozeState.locked ? "disabled" : ""
              }><span class="am">${U.esc(opt)}</span></button>`;
            })
            .join("")}
        </div>

        ${
          clozeState.locked
            ? `<div class="fb" aria-live="polite">
                 <span style="color:${ok ? "var(--gd)" : "var(--red)"}">${
                ok
                  ? pt
                    ? "Certo! +5 XP · አንበሳ!"
                    : "Correct! +5 XP · አንበሳ!"
                  : pt
                  ? "Quase! A palavra certa está em verde."
                  : "Almost! The right word is highlighted in green."
              }</span>
                 <button class="btn" type="button" id="w3-cl-next">${pt ? "Próxima frase →" : "Next sentence →"}</button>
               </div>
               <div class="w3cs-cloze-exp">
                 <div><b>${U.esc(item.tr)}</b></div>
                 <div style="margin-top:4px">${U.esc(pt ? item.expPt : item.expEn)}</div>
                 ${U.ctl({ id: item.id, am: item.am, tts: item.am }, false)}
               </div>`
            : `<div class="small mut" style="text-align:center">${
                pt
                  ? "Escolha a palavra amárica que completa a frase (o áudio toca ao responder)."
                  : "Pick the missing Amharic word (full neural audio plays right after)."
              }</div>`
        }
      </div>
    `;

    el.querySelectorAll("[data-cfilt]").forEach((b) => {
      b.onclick = () => {
        clozeState.filter = b.dataset.cfilt;
        clozeState.deck = buildClozePool(U, clozeState.filter);
        clozeState.idx = 0;
        clozeState.locked = false;
        clozeState.chosen = null;
        drawClozeUI(U);
      };
    });

    el.querySelectorAll("[data-copt]").forEach((b) => {
      b.onclick = () => {
        if (clozeState.locked) return;
        clozeState.locked = true;
        clozeState.chosen = b.dataset.copt;
        clozeState.answered++;
        if (clozeState.chosen === item.answer) {
          clozeState.score++;
          U.gain(5);
          if (U.hit) U.hit(item.id);
          if (U.feedback) U.feedback(true, { id: item.id, xp: 5 });
        } else {
          if (U.miss) U.miss(item.id);
          if (U.feedback) U.feedback(false, { id: item.id });
        }
        drawClozeUI(U);
        if (U.play) U.play(item.id, false, 1);
      };
    });

    const nextBtn = el.querySelector("#w3-cl-next");
    if (nextBtn) {
      nextBtn.onclick = () => {
        clozeState.idx = (clozeState.idx + 1) % Math.max(1, clozeState.deck.length);
        clozeState.locked = false;
        clozeState.chosen = null;
        drawClozeUI(U);
      };
      nextBtn.focus();
    }
  }

  function initCloze() {
    const U = window.UniLingo;
    if (!clozeState.deck.length) {
      clozeState.deck = buildClozePool(U, clozeState.filter);
    }
    drawClozeUI(U);
  }

  /* ══════════════════════════════════════════════════════════════════
   * VIEW 3: window.UniLingoViews["historias"] — 2-Minute Ethiopian Mini-Stories
   * ══════════════════════════════════════════════════════════════════ */
  const STORIES = [
    {
      id: "st_bole",
      icon: "🚕",
      title_pt: "1. Táxi do Aeroporto de Bole → Piassa & Adwa",
      title_en: "1. Taxi from Bole Airport → Piassa & Adwa",
      landmark_pt: "📍 Adis Abeba · Aeroporto de Bole, Piassa & Museu da Vitória de Adwa",
      landmark_en: "📍 Addis Ababa · Bole Airport, Piassa & Adwa Victory Memorial Museum",
      sub_pt: "Chegando a Adis Abeba: de Bole até Piassa e o Museu de Adwa — cumprimentos, sua apresentação e ritmo calmo.",
      sub_en: "Arriving in Addis Ababa: from Bole to Piassa and Adwa Museum — warm greetings, introducing yourself, and steady pacing.",
      steps: [
        {
          type: "narr",
          pt: "Você desembarca no Aeroporto Internacional de Bole em Adis Abeba rumo a Piassa, perto do grandioso Museu da Vitória de Adwa. Um motorista sorridente, Kebede, ajuda com a mala e abre a porta do táxi.",
          en: "You land at Bole International Airport in Addis Ababa heading toward Piassa near the grand Adwa Victory Memorial Museum. A smiling driver, Kebede, loads your suitcase and opens the taxi door."
        },
        {
          type: "line",
          who_pt: "Kebede (Motorista)",
          who_en: "Kebede (Driver)",
          you: false,
          audioId: "g17",
          am: "እንኳን ደህና መጣችሁ!",
          tr: "inkwan dehna met'achihu!",
          pt: "Sejam muito bem-vindos!",
          en: "Welcome (plural)!"
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "g09",
          am: "አመሰግናለሁ!",
          tr: "amesegnalehu!",
          pt: "Obrigado!",
          en: "Thank you!"
        },
        {
          type: "line",
          who_pt: "Kebede (Motorista)",
          who_en: "Kebede (Driver)",
          you: false,
          audioId: "g03",
          am: "እንዴት ነህ?",
          tr: "indet neh?",
          pt: "Como você está? (para homem)",
          en: "How are you? (to a man)"
        },
        {
          type: "check",
          q_pt: "Kebede perguntou como você está (ነህ). Como você responde 'Estou bem, graças a Deus'?",
          q_en: "Kebede asked how you are (neh). How do you reply 'I'm fine, thank God'?",
          opts: [
            { pt: "ደህና ነኝ፣ እግዚአብሔር ይመስገን", en: "ደህና ነኝ፣ እግዚአብሔር ይመስገን", ok: true },
            { pt: "ይቅርታ (Desculpe)", en: "ይቅርታ (Sorry)", ok: false },
            { pt: "ቡና ጠጡ (Venha tomar café)", en: "ቡና ጠጡ (Come drink coffee)", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "g08",
          am: "እግዚአብሔር ይመስገን።",
          tr: "igzi'abher yimesgen.",
          pt: "Graças a Deus.",
          en: "Thank God."
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "lg02",
          am: "ከብራዚል ነው የመጣሁት።",
          tr: "ke-birazil new ye-me-t'a-hut.",
          pt: "Eu vim do Brasil.",
          en: "I come from Brazil."
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "lg06",
          am: "አማርኛ እየተማርኩ ነው። ትንሽ ትንሽ እናገራለሁ።",
          tr: "a-ma-ri-nya i-ye-te-mar-ku new. ti-nish ti-nish in-na-ge-ra-le-hu.",
          pt: "Estou aprendendo amárico. Falo um pouquinho.",
          en: "I am learning Amharic. I speak a little bit."
        },
        {
          type: "check",
          q_pt: "Kebede fica encantado e começa a falar rápido com você e seu amigo! O que você diz para pedir que falem devagar (plural)?",
          q_en: "Kebede lights up and starts speaking fast to you and your teammate! What do you say to ask them to slow down (plural)?",
          opts: [
            { pt: "ቀስ ብላችሁ ተናገሩ (Falem devagar)", en: "ቀስ ብላችሁ ተናገሩ (Speak slowly, plural)", ok: true },
            { pt: "አብረን እንብላ (Vamos comer juntos)", en: "አብረን እንብላ (Let's eat together)", ok: false },
            { pt: "ቻው (Tchau)", en: "ቻው (Bye)", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "k09",
          am: "ደህና ናችሁ? ቀስ ብላችሁ ተናገሩ።",
          tr: "deh-na na-chi-hu? q'es bi-la-chi-hu te-na-ge-ru.",
          pt: "Vocês estão bem? Falem devagar, por favor.",
          en: "Are you all well? Please speak slowly."
        },
        {
          type: "line",
          who_pt: "Kebede (Motorista)",
          who_en: "Kebede (Driver)",
          you: false,
          audioId: "s02",
          am: "ቀስ በቀስ እንቁላል በእግሩ ይሄዳል።",
          tr: "qes beqes inqulal be-igru yihedal.",
          pt: "Devagar se vai ao longe (lit.: aos poucos o ovo anda com as próprias pernas).",
          en: "Slow and steady wins the race (lit.: little by little, an egg walks on its feet)."
        },
        {
          type: "line",
          who_pt: "Você (ao descer)",
          who_en: "You (stepping out)",
          you: true,
          audioId: "g23",
          am: "እግዚአብሔር ይባርክህ!",
          tr: "igzi'abher yibarkih!",
          pt: "Deus te abençoe! (para homem)",
          en: "God bless you! (to a man)"
        }
      ]
    },
    {
      id: "st_buna",
      icon: "☕",
      title_pt: "2. Cerimônia do Café (Buna) · Bishoftu & Adama",
      title_en: "2. Ethiopian Coffee Ceremony (Buna) · Bishoftu & Adama",
      landmark_pt: "📍 Bishoftu (Lago Hora) & Estrada de Adama",
      landmark_en: "📍 Bishoftu (Lake Hora) & Adama Rift Valley Road",
      sub_pt: "Aceitando um convite de café perto dos lagos de cratera de Bishoftu rumo a Adama, compartilhando injera e abençoando a casa.",
      sub_en: "Accepting a coffee invite near Bishoftu's crater lakes on the road to Adama, sharing injera, and blessing the home.",
      steps: [
        {
          type: "narr",
          pt: "Domingo à tarde em Bishoftu, a caminho de Adama, perto do Lago Hora. O aroma de café torrado na brasa e incenso toma conta do quintal. Sua vizinha, Tigist, chama você e seus amigos da porta.",
          en: "Sunday afternoon in Bishoftu on the road toward Adama, near Lake Hora. The scent of freshly roasted coffee and frankincense fills the courtyard. Your neighbour, Tigist, waves to you and your friends from the doorway."
        },
        {
          type: "line",
          who_pt: "Weyzero Tigist",
          who_en: "Weyzero Tigist",
          you: false,
          audioId: "s05",
          am: "ቡና ጠጡ!",
          tr: "buna t'et'u!",
          pt: "Venham tomar um café! (plural)",
          en: "Come drink coffee! (plural)"
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "g02",
          am: "ጤና ይስጥልኝ! አመሰግናለሁ።",
          tr: "t'ena yist'ilign! amesegnalehu.",
          pt: "Olá (que Deus lhe dê saúde)! Obrigado.",
          en: "Hello (may God give you health)! Thank you."
        },
        {
          type: "check",
          q_pt: "Na cerimônia do café etíope, por que você deve ficar até a terceira xícara (Bereka)?",
          q_en: "In the Ethiopian coffee ceremony, why should you stay through the third cup (Bereka)?",
          opts: [
            { pt: "Bereka significa 'bênção' — sair antes perde o melhor da comunhão", en: "Bereka means 'blessing' — leaving early misses the blessing of fellowship", ok: true },
            { pt: "Só a primeira xícara tem café", en: "Only the first cup has coffee", ok: false },
            { pt: "É proibido conversar nas duas primeiras", en: "Talking is forbidden during the first two", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Weyzero Tigist",
          who_en: "Weyzero Tigist",
          you: false,
          audioId: "s14",
          am: "አብረን እንብላ!",
          tr: "abren inibla!",
          pt: "Vamos comer juntos!",
          en: "Let's eat together!"
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "lg08",
          am: "ኢትዮጵያን በጣም እወዳለሁ። እናንተስ?",
          tr: "i-tyo-p'i-yan be-t'am i-we-da-le-hu. i-nan-tes?",
          pt: "Eu amo muito a Etiópia. E vocês?",
          en: "I love Ethiopia very much. And you all?"
        },
        {
          type: "line",
          who_pt: "Weyzero Tigist",
          who_en: "Weyzero Tigist",
          you: false,
          audioId: "s10",
          am: "ሰው ለሰው መድኃኒት ነው።",
          tr: "sew lesew medhanit new.",
          pt: "Um ser humano é remédio para o outro.",
          en: "People are medicine for one another."
        },
        {
          type: "check",
          q_pt: "Ao se despedir depois da 3ª xícara, qual bênção deseja boas notícias à família?",
          q_en: "When saying goodbye after the 3rd cup, which warm blessing wishes them good news?",
          opts: [
            { pt: "ቸር ያሰማን (Que ouçamos boas notícias!)", en: "ቸር ያሰማን (May we hear good news!)", ok: true },
            { pt: "አልገባኝም (Não entendi)", en: "አልገባኝም (I didn't understand)", ok: false },
            { pt: "ስምህ ማን ነው? (Qual é o seu nome?)", en: "ስምህ ማን ነው? (What is your name?)", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "s06",
          am: "ቸር ያሰማን!",
          tr: "cher yaseman!",
          pt: "Que tenhamos boas notícias!",
          en: "May we hear good news!"
        },
        {
          type: "line",
          who_pt: "Weyzero Tigist",
          who_en: "Weyzero Tigist",
          you: false,
          audioId: "s12",
          am: "በሰላም ግቡ!",
          tr: "beselam gibu!",
          pt: "Vão em paz / Cheguem bem em casa! (plural)",
          en: "Get home safely / Go in peace! (plural)"
        }
      ]
    },
    {
      id: "st_visitor",
      icon: "⛪",
      title_pt: "3. Visitante de Domingo · Lago Hawassa",
      title_en: "3. Welcoming a Sunday Visitor · Lake Hawassa",
      landmark_pt: "📍 Hawassa · Orla do Lago Hawassa (Sul da Etiópia)",
      landmark_en: "📍 Hawassa · Lake Hawassa Promenade (Southern Ethiopia)",
      sub_pt: "Na porta da igreja em Hawassa antes do culto: acolhimento, palavra de ânimo e bênção final.",
      sub_en: "At the church door in Hawassa before service: warm welcome, encouragement, and a closing blessing.",
      steps: [
        {
          type: "narr",
          pt: "Domingo, 9h45 da manhã em Hawassa, com a brisa fresca do Lago Hawassa. Dawit chega pela primeira vez à igreja carregando preocupações da semana. Você o recebe na entrada.",
          en: "Sunday, 9:45 a.m. in Hawassa, with a cool breeze off Lake Hawassa. Dawit arrives at church for the first time carrying a heavy week. You greet him warmly at the door."
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "d1",
          am: "ሰላም! እንኳን ደህና መጣህ።",
          tr: "selam! inkwan dehna met'ah.",
          pt: "Olá! Seja muito bem-vindo! (para homem)",
          en: "Hello! Welcome! (to a man)"
        },
        {
          type: "line",
          who_pt: "Dawit (Visitante)",
          who_en: "Dawit (Visitor)",
          you: false,
          audioId: "d2",
          am: "ሰላም! አመሰግናለሁ።",
          tr: "selam! amesegnalehu.",
          pt: "Olá! Obrigado.",
          en: "Hello! Thank you."
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "d5",
          am: "እኔም ደህና ነኝ። ስሜ ሳሙኤል ነው። ስምህ ማን ነው?",
          tr: "inem dehna negn. sime Samu'el new. simih man new?",
          pt: "Eu também estou bem. Meu nome é Samuel. Qual é o seu nome? (para homem)",
          en: "I'm fine too. My name is Samuel. What is your name? (to a man)"
        },
        {
          type: "line",
          who_pt: "Dawit (Visitante)",
          who_en: "Dawit (Visitor)",
          you: false,
          audioId: "d6",
          am: "ስሜ ዳዊት ነው።",
          tr: "sime Dawit new.",
          pt: "Meu nome é Dawit.",
          en: "My name is Dawit."
        },
        {
          type: "check",
          q_pt: "Dawit compartilha que está cansado e preocupado. Qual expressão acolhedora diz 'Coragem! Não se preocupe' para um homem?",
          q_en: "Dawit shares he's tired and worried. Which warm phrase says 'Take heart! Don't worry' to a man?",
          opts: [
            { pt: "አይዞህ (ayizoh)", en: "አይዞህ (ayizoh)", ok: true },
            { pt: "አይዞሽ (ayizosh — feminino)", en: "አይዞሽ (ayizosh — feminine)", ok: false },
            { pt: "መልካም ቀን (Bom dia)", en: "መልካም ቀን (Good day)", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "s07",
          am: "አይዞህ!",
          tr: "ayizoh!",
          pt: "Coragem! Não se preocupe!",
          en: "Take heart! Don't worry!"
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "s15",
          am: "ሁሉም ያልፋል።",
          tr: "hulum yalfal.",
          pt: "Tudo passa (isto também vai passar).",
          en: "Everything passes (this too shall pass)."
        },
        {
          type: "line",
          who_pt: "Você (no final do culto)",
          who_en: "You (at the end of service)",
          you: true,
          audioId: "p14_cr",
          am: "ጌታ ይባርካችሁ! ክብሩ ለእግዚአብሔር ይሁን!",
          tr: "ge-ta yi-bar-ka-chi-hu! kib-ru le-ig-zi-a-bi-her yi-hun!",
          pt: "Que o Senhor vos abençoe! Glória seja a Deus!",
          en: "May the Lord bless you! Glory be to God!"
        },
        {
          type: "check",
          q_pt: "Dawit sorri aliviado e promete voltar no próximo domingo. O que significa 'እንደ እግዚአብሔር ፈቃድ'?",
          q_en: "Dawit smiles with relief and promises to return next Sunday. What does 'እንደ እግዚአብሔር ፈቃድ' mean?",
          opts: [
            { pt: "Se Deus quiser (conforme a vontade de Deus)", en: "God willing (according to God's will)", ok: true },
            { pt: "Quanto custa?", en: "How much does it cost?", ok: false },
            { pt: "Onde fica a igreja?", en: "Where is the church?", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Dawit (Visitante)",
          who_en: "Dawit (Visitor)",
          you: false,
          audioId: "s11",
          am: "እንደ እግዚአብሔር ፈቃድ!",
          tr: "inde egziabher feqad!",
          pt: "Se Deus quiser!",
          en: "God willing!"
        }
      ]
    },
    {
      id: "st_mercato",
      icon: "🧺",
      title_pt: "4. Mercado · Arba Minch (40 Fontes) & Mercato",
      title_en: "4. Market Talk · Arba Minch (40 Springs) & Mercato",
      landmark_pt: "📍 Arba Minch (አርባ ምንጭ · 40 Fontes & Montes Dorze) & Mercato",
      landmark_en: "📍 Arba Minch (አርባ ምንጭ · Forty Springs & Dorze Highlands) & Mercato",
      sub_pt: "De Arba Minch (terra das 40 fontes e tecelões Dorze) ao Mercato em Adis: cordialidade, negociação calma e recibo.",
      sub_en: "From Arba Minch (land of Forty Springs and Dorze weavers) to Addis Mercato: warmth, calm negotiation, and asking for a receipt.",
      steps: [
        {
          type: "narr",
          pt: "Você visita o mercado de Arba Minch (አርባ ምንጭ, '40 Fontes', famosa pelos lagos Abaya e Chamo e tecidos Dorze) e o Mercato em Adis para comprar cadeiras e som para o evento comunitário da igreja. Uma boa conversa começa sempre com calor humano.",
          en: "You visit the market in Arba Minch (አርባ ምንጭ, 'Forty Springs', famous for Lakes Abaya and Chamo and Dorze weavers) and Addis Mercato to buy chairs and audio supplies for a church outreach. Every good deal begins with warmth."
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "g01",
          am: "ሰላም!",
          tr: "selam!",
          pt: "Olá / Paz!",
          en: "Hello / Peace!"
        },
        {
          type: "line",
          who_pt: "Comerciante (Ato Girma)",
          who_en: "Shopkeeper (Ato Girma)",
          you: false,
          audioId: "s13",
          am: "መልካም ቀን! እንኳን ደህና መጣችሁ።",
          tr: "melkam qen! inkwan dehna met'achihu.",
          pt: "Bom dia! Sejam bem-vindos.",
          en: "Have a good day! Welcome (plural)."
        },
        {
          type: "check",
          q_pt: "Você precisa negociar com o dono da loja e pedir recibo para a contabilidade da igreja. Qual frase de campo resolve tudo de uma vez?",
          q_en: "You need to speak with the decision-maker and get a receipt for church accounting. Which field phrase covers this?",
          opts: [
            { pt: "ቀስ ብለን እንነጋገር፤ ደረሰኝ እፈልጋለሁ (Vamos conversar com calma; preciso de recibo)", en: "ቀስ ብለን እንነጋገር፤ ደረሰኝ እፈልጋለሁ (Let's talk calmly; I need a receipt)", ok: true },
            { pt: "ወላጅ አልባ ነን? (Somos órfãos?)", en: "ወላጅ አልባ ነን? (Are we orphans?)", ok: false },
            { pt: "ዓይናችሁን ጨፍኑ (Fechem os olhos)", en: "ዓይናችሁን ጨፍኑ (Close your eyes)", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "op04",
          am: "ደህና ናችሁ? ውሳኔውን የሚወስነው ማን ነው? ቀስ ብለን እንነጋገር፤ ደረሰኝ እፈልጋለሁ።",
          tr: "deh-na na-chi-hu? wi-sa-ne-win ye-mi-we-si-new man new? q'es bi-len in-ne-ga-ger; de-re-seny i-fe-li-ga-le-hu.",
          pt: "Vocês estão bem? Quem toma a decisão? Vamos conversar com calma; preciso de recibo.",
          en: "Are you all well? Who makes the decision? Let's talk calmly; I need a receipt."
        },
        {
          type: "line",
          who_pt: "Ato Girma",
          who_en: "Ato Girma",
          you: false,
          audioId: "s03",
          am: "ድር ቢያብር አንበሳ ያስር!",
          tr: "dir biyabir anbesa yasir!",
          pt: "A união faz a força! (Quando teias se unem, amarram um leão!)",
          en: "Unity is strength! (When spider webs unite, they can tie up a lion!)"
        },
        {
          type: "narr",
          pt: "Impressionado com seu amárico calmo e claro, Ato Girma dá um desconto generoso para a igreja e entrega o recibo carimbado.",
          en: "Impressed by your calm, clear Amharic, Ato Girma gives the church a generous discount and hands over the stamped receipt."
        },
        {
          type: "check",
          q_pt: "Como você agradece e se despede calorosamente de Ato Girma (para homem)?",
          q_en: "How do you thank Ato Girma and say a warm goodbye (to a man)?",
          opts: [
            { pt: "አመሰግናለሁ! ደህና ሁን! (Obrigado! Fique bem!)", en: "አመሰግናለሁ! ደህና ሁን! (Thank you! Stay well!)", ok: true },
            { pt: "አይ! (Não!)", en: "አይ! (No!)", ok: false },
            { pt: "ለምን? (Por quê?)", en: "ለምን? (Why?)", ok: false }
          ]
        },
        {
          type: "line",
          who_pt: "Você",
          who_en: "You",
          you: true,
          audioId: "g20",
          am: "ደህና ሁን!",
          tr: "dehna hun!",
          pt: "Tchau, fique bem! (para homem)",
          en: "Goodbye, stay well! (to a man)"
        }
      ]
    }
  ];

  const storyState = {
    activeId: null,
    step: 0,
    checkPassed: {}, // `${storyId}_${stepIdx}` -> true
    wrongKey: null
  };

  function renderHistorias() {
    injectStyles();
    const U = window.UniLingo;
    const pt = U.lang() === "pt";

    return `<div class="w3cs-wrap">
      <section class="lhero">
        <div class="lhero-in">
          <div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div>
          <div style="flex:1">
            <div class="lhero-meta">
              <a class="back-lnk" href="#inicio">${pt ? "← Início" : "← Home"}</a>
              <span class="done-pill">📚 4 ${pt ? "Mini-Histórias · +15 XP" : "Mini-Stories · +15 XP"}</span>
            </div>
            <h1>${pt ? "Mini-Histórias Etíopes (2 Min)" : "2-Minute Ethiopian Mini-Stories"}</h1>
            <p>${
              pt
                ? "Diálogos passo a passo em situações reais de Adis Abeba com áudio neural e perguntas de compreensão no meio da história."
                : "Stepped real-life Addis Ababa dialogues with neural Amharic audio and mid-story comprehension checkpoints."
            }</p>
          </div>
        </div>
      </section>

      ${U.coach(
        pt
          ? "Anbessa diz: toque em <b>Continuar</b> para avançar cena por cena e ouça cada fala em amárico. Complete a história para ganhar <b>+15 XP</b>!"
          : "Anbessa says: tap <b>Continue</b> scene by scene and listen to every Amharic line. Finish a story to earn <b>+15 XP</b>!",
        "g17"
      )}

      <div id="w3-stories-body"></div>
    </div>`;
  }

  function drawStoriesUI(U) {
    const el = document.getElementById("w3-stories-body");
    if (!el) return;
    const pt = U.lang() === "pt";
    const doneIds = loadDoneStories();

    if (!storyState.activeId) {
      el.innerHTML = `<div class="w3cs-story-grid">
        ${STORIES.map((s) => {
          const isDone = doneIds.includes(s.id);
          return `<button class="w3cs-story-card ${isDone ? "done" : ""}" type="button" data-openst="${s.id}">
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%">
              <span class="w3cs-story-ico">${s.icon}</span>
              <span class="tag ${isDone ? "" : "cat"}">${
            isDone ? (pt ? "✓ Concluída" : "✓ Completed") : "+15 XP"
          }</span>
            </div>
            <h3 style="margin:2px 0;font-size:17px">${U.esc(pt ? s.title_pt : s.title_en)}</h3>
            ${s.landmark_pt ? `<div class="small" style="color:var(--gd);font-weight:700">${U.esc(pt ? s.landmark_pt : s.landmark_en)}</div>` : ""}
            <p class="small mut" style="margin:0;flex:1">${U.esc(pt ? s.sub_pt : s.sub_en)}</p>
            <span class="lvl-cta">${isDone ? (pt ? "Ler de novo →" : "Replay story →") : pt ? "Começar história →" : "Start story →"}</span>
          </button>`;
        }).join("")}
      </div>`;

      el.querySelectorAll("[data-openst]").forEach((b) => {
        b.onclick = () => {
          storyState.activeId = b.dataset.openst;
          storyState.step = 0;
          storyState.wrongKey = null;
          drawStoriesUI(U);
        };
      });
      return;
    }

    const story = STORIES.find((s) => s.id === storyState.activeId);
    if (!story) {
      storyState.activeId = null;
      drawStoriesUI(U);
      return;
    }

    const visible = story.steps.slice(0, storyState.step + 1);
    const curStep = story.steps[storyState.step];
    const isLast = storyState.step >= story.steps.length - 1;
    const checkKey = `${story.id}_${storyState.step}`;
    const waitingCheck = curStep && curStep.type === "check" && !storyState.checkPassed[checkKey];

    el.innerHTML = `
      <div class="w3cs-story-feed">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <button class="btn o" type="button" id="w3-st-list">← ${pt ? "Todas as Histórias" : "All Stories"}</button>
          <span class="tag cat">${story.icon} ${U.esc(pt ? story.title_pt : story.title_en)} · ${storyState.step + 1}/${story.steps.length}</span>
        </div>

        <div class="prog"><i style="width:${Math.round(((storyState.step + 1) / story.steps.length) * 100)}%"></i></div>

        ${visible
          .map((st, idx) => {
            if (st.type === "narr") {
              return `<div class="w3cs-narr">📖 ${U.esc(pt ? st.pt : st.en)}</div>`;
            }
            if (st.type === "line") {
              return `<div class="w3cs-line ${st.you ? "you" : ""}">
                <div class="who">${U.esc(pt ? st.who_pt : st.who_en)}</div>
                <div class="am">${U.esc(st.am)}</div>
                <div class="tr">${U.esc(st.tr)}</div>
                <div class="mn">${U.esc(pt ? st.pt : st.en)}</div>
                ${U.ctl({ id: st.audioId, am: st.am, tts: st.am }, true)}
              </div>`;
            }
            const k = `${story.id}_${idx}`;
            const passed = !!storyState.checkPassed[k];
            return `<div class="w3cs-chk-card">
              <div class="w3cs-chk-hd">🎯 ${pt ? "Checkpoint de Compreensão" : "Comprehension Checkpoint"}</div>
              <div style="font-weight:700;font-size:15px">${U.esc(pt ? st.q_pt : st.q_en)}</div>
              <div class="opts">
                ${st.opts
                  .map((o, oi) => {
                    let cls = "opt";
                    if (passed && o.ok) cls += " ok";
                    else if (storyState.wrongKey === `${k}_${oi}`) cls += " no";
                    return `<button class="${cls}" type="button" data-stchk="${idx}" data-oi="${oi}" ${
                      passed ? "disabled" : ""
                    }>${U.esc(pt ? o.pt : o.en)}</button>`;
                  })
                  .join("")}
              </div>
              ${
                passed
                  ? `<div class="small" style="color:var(--gd);font-weight:800">${
                      pt ? "✓ Excelente! Pode continuar a história." : "✓ Great! Ready to continue the story."
                    }</div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      </div>

      <div class="w3cs-story-foot">
        <span class="small mut">${
          waitingCheck
            ? pt
              ? "Responda ao checkpoint acima para continuar."
              : "Answer the checkpoint above to continue."
            : ""
        }</span>
        ${
          isLast && !waitingCheck
            ? `<button class="btn y" type="button" id="w3-st-finish">🎉 ${
                pt ? "Concluir História (+15 XP)" : "Finish Story (+15 XP)"
              }</button>`
            : `<button class="btn" type="button" id="w3-st-next" ${waitingCheck ? "disabled" : ""}>${
                pt ? "Continuar →" : "Continue →"
              }</button>`
        }
      </div>
    `;

    const backBtn = el.querySelector("#w3-st-list");
    if (backBtn) {
      backBtn.onclick = () => {
        storyState.activeId = null;
        drawStoriesUI(U);
      };
    }

    el.querySelectorAll("[data-stchk]").forEach((b) => {
      b.onclick = () => {
        const sIdx = Number(b.dataset.stchk);
        const oi = Number(b.dataset.oi);
        const stepObj = story.steps[sIdx];
        const chosen = stepObj && stepObj.opts[oi];
        const k = `${story.id}_${sIdx}`;
        if (chosen && chosen.ok) {
          storyState.checkPassed[k] = true;
          storyState.wrongKey = null;
          U.gain(3);
          if (U.feedback) U.feedback(true, { xp: 3 });
          drawStoriesUI(U);
        } else {
          storyState.wrongKey = `${k}_${oi}`;
          if (U.feedback) U.feedback(false, {});
          drawStoriesUI(U);
        }
      };
    });

    const nextBtn = el.querySelector("#w3-st-next");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (storyState.step < story.steps.length - 1) {
          storyState.step++;
          storyState.wrongKey = null;
          drawStoriesUI(U);
          const nextStep = story.steps[storyState.step];
          if (nextStep && nextStep.type === "line" && nextStep.audioId && U.play) {
            U.play(nextStep.audioId, false, 1);
          }
        }
      };
    }

    const finishBtn = el.querySelector("#w3-st-finish");
    if (finishBtn) {
      finishBtn.onclick = () => {
        markStoryDone(story.id);
        U.gain(15);
        if (window.UniLingoRewards && window.UniLingoRewards.onComplete) {
          window.UniLingoRewards.onComplete({ score: story.steps.length, total: story.steps.length });
        }
        U.toast(pt ? "+15 XP · Mini-História concluída! አንበሳ!" : "+15 XP · Mini-Story completed! አንበሳ!");
        storyState.activeId = null;
        drawStoriesUI(U);
      };
    }
  }

  function initHistorias() {
    drawStoriesUI(window.UniLingo);
  }

  /* ── Register all 3 views on window.UniLingoViews ──────────────── */
  window.UniLingoViews = window.UniLingoViews || {};
  window.UniLingoViews["commute"] = { render: renderCommute, init: initCommute };
  window.UniLingoViews["cloze"] = { render: renderCloze, init: initCloze };
  window.UniLingoViews["historias"] = { render: renderHistorias, init: initHistorias };
})();
