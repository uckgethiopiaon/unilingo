(() => {
  "use strict";

  const getU = () => window.UniLingo;

  const FALLBACK_SVG = `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="24" fill="#fff9e6"/><circle cx="60" cy="46" r="22" fill="#0b6b45"/><path d="M26 102c0-19 15-32 34-32s34 13 34 32z" fill="#d99b00"/><circle cx="60" cy="46" r="14" fill="#f2b705"/></svg>`;

  function injectStyles() {
    if (document.getElementById("wave4-who-is-this-css")) return;
    const style = document.createElement("style");
    style.id = "wave4-who-is-this-css";
    style.textContent = `
      .w4-portrait{width:76px;height:76px;border-radius:18px;overflow:hidden;border:2.5px solid var(--gold);background:var(--warm);flex:none;box-shadow:0 4px 12px rgba(0,0,0,.08);margin-bottom:6px;display:grid;place-items:center}
      .w4-portrait img{width:100%;height:100%;object-fit:cover;display:block}
      .w4-portrait.is-fallback{display:none}
      .w4q-wrap{display:flex;flex-direction:column;gap:14px;margin-top:8px}
      .w4q-head{padding:18px 22px;border-radius:20px;background:linear-gradient(135deg,#085738 0%,var(--g) 65%,#0e7e52 100%);color:#fff;border-bottom:4px solid var(--gold)}
      .w4q-head h2{margin:0 0 4px;color:#fff;font-size:clamp(21px,3vw,28px)}
      .w4q-head p{margin:0;opacity:.92;font-size:14.5px;max-width:50em}
      .w4q-card{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:20px;max-width:760px;margin:0 auto;width:100%;display:flex;flex-direction:column;gap:14px}
      .w4q-stage{display:grid;grid-template-columns:220px minmax(0,1fr);gap:18px;align-items:center}
      .w4q-frame{width:220px;height:220px;border-radius:22px;overflow:hidden;border:3px solid var(--gold);background:var(--warm);box-shadow:0 10px 26px rgba(0,0,0,.1);display:grid;place-items:center;position:relative;margin:auto}
      .w4q-frame img{width:100%;height:100%;object-fit:cover;display:block}
      .w4q-frame svg{width:70%;height:70%}
      .w4q-reveal{background:var(--soft);border:2px solid var(--line);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:6px}
      .w4q-reveal .am{font-size:28px;color:var(--gd)}
      .w4q-ice{background:var(--warm);border-left:4px solid var(--gold);border-radius:12px;padding:11px 13px;margin-top:6px}
      @media(max-width:680px){
        .w4q-stage{grid-template-columns:minmax(0,1fr)}
        .w4q-frame{width:180px;height:180px}
      }
    `;
    document.head.appendChild(style);
  }

  function injectIconPortraits() {
    const app = document.getElementById("app");
    if (!app) return;
    const cards = app.querySelectorAll(".it:not([data-w4p-done])");
    cards.forEach(card => {
      card.setAttribute("data-w4p-done", "1");
      const playBtn = card.querySelector("[data-a='play'][data-id]");
      const id = playBtn ? playBtn.getAttribute("data-id") || "" : "";
      if (!/^(h|c)(0[1-9]|1[0-2])$/.test(id)) return;
      if (card.querySelector(".w4-portrait")) return;

      const wrap = document.createElement("div");
      wrap.className = "w4-portrait";
      const img = document.createElement("img");
      img.src = `icons/${id}.jpg`;
      img.alt = id;
      img.loading = "lazy";
      img.onload = () => {
        const emb = card.querySelector(".vis-emblem");
        if (emb) emb.style.display = "none";
      };
      img.onerror = () => {
        wrap.classList.add("is-fallback");
        const emb = card.querySelector(".vis-emblem");
        if (emb) emb.style.display = "";
      };
      wrap.appendChild(img);
      const emb = card.querySelector(".vis-emblem");
      if (emb) {
        card.insertBefore(wrap, emb.nextSibling);
      } else {
        card.insertBefore(wrap, card.firstChild);
      }
    });
  }

  const state = {
    filter: "all", // "all" | "hist" | "now"
    deck: [],
    idx: 0,
    score: 0,
    answered: false,
    pickedId: null
  };

  function getPool() {
    const U = getU();
    if (!U || !U.DATA) return [];
    if (state.filter === "hist") return U.DATA.icons_hist || [];
    if (state.filter === "now") return U.DATA.icons_now || [];
    return [...(U.DATA.icons_hist || []), ...(U.DATA.icons_now || [])];
  }

  function buildRound() {
    const U = getU();
    const pool = getPool();
    state.deck = U && U.sh ? U.sh(pool).slice(0, 8) : pool.slice(0, 8);
    state.idx = 0;
    state.score = 0;
    state.answered = false;
    state.pickedId = null;
  }

  function buildChoices(target, fullPool) {
    const U = getU();
    const others = (U && U.sh ? U.sh(fullPool.filter(x => x.id !== target.id)) : fullPool.filter(x => x.id !== target.id)).slice(0, 3);
    const list = [target, ...others];
    return U && U.sh ? U.sh(list) : list;
  }

  function shortLabel(item, lang) {
    const raw = item[lang] || item.tr || "";
    return String(raw).split("—")[0].trim();
  }

  function render() {
    injectStyles();
    const U = getU();
    const lang = U ? U.lang() : "pt";
    const pt = lang === "pt";
    const fullPool = getPool();

    if (!state.deck.length) buildRound();
    const done = state.idx >= state.deck.length;
    const cur = !done ? state.deck[state.idx] : null;
    const choices = cur ? buildChoices(cur, fullPool) : [];

    return `
      <div class="w4q-wrap">
        <div class="w4q-head">
          <h2>${pt ? "Quem é este ícone etíope?" : "Who Is This Ethiopian Icon?"}</h2>
          <p>${pt ? "Veja o retrato em desenho animado, adivinhe quem é sem ver o nome, descubra sua história e ouça o quebra-gelo em amárico (+10 XP por acerto)." : "Look at the cartoon portrait with no name shown, pick the right Ethiopian icon, and unlock their bio + Amharic icebreaker (+10 XP per match)."}</p>
        </div>

        <div class="ftags">
          <button type="button" class="ftag" data-qf="all" aria-pressed="${state.filter === "all"}">${pt ? "Todos (24)" : "All (24)"}</button>
          <button type="button" class="ftag" data-qf="hist" aria-pressed="${state.filter === "hist"}">${pt ? "Históricos (12)" : "Historical (12)"}</button>
          <button type="button" class="ftag" data-qf="now" aria-pressed="${state.filter === "now"}">${pt ? "Atuais (12)" : "Modern (12)"}</button>
        </div>

        ${done ? `
          <div class="w4q-card" style="text-align:center">
            <div style="font-size:44px">🏆</div>
            <h3 style="margin:0">${pt ? "Rodada concluída!" : "Round complete!"}</h3>
            <p class="mut">${pt ? `Você acertou ${state.score} de ${state.deck.length} retratos.` : `You matched ${state.score} of ${state.deck.length} portraits.`}</p>
            <div><button type="button" class="btn y" id="w4q-restart">${pt ? "Jogar novamente" : "Play again"}</button></div>
          </div>
        ` : `
          <div class="w4q-card">
            <div class="qn">${state.idx + 1} / ${state.deck.length} · ${pt ? "Acertos" : "Score"}: ${state.score}</div>
            <div class="w4q-stage">
              <div class="w4q-frame" id="w4q-frame">
                <img id="w4q-img" src="icons/${cur.id}.jpg" alt="${pt ? "Retrato misterioso" : "Mystery portrait"}">
              </div>
              <div>
                <div class="qp" style="margin-top:0">${pt ? "Quem aparece neste retrato?" : "Who is shown in this portrait?"}</div>
                <div class="opts" id="w4q-opts">
                  ${choices.map(ch => {
                    let cls = "opt";
                    if (state.answered) {
                      if (ch.id === cur.id) cls += " ok";
                      else if (ch.id === state.pickedId) cls += " no";
                    }
                    return `<button type="button" class="${cls}" data-qid="${ch.id}" ${state.answered ? "disabled" : ""}>${U ? U.esc(shortLabel(ch, lang)) : shortLabel(ch, lang)}<div class="small mut">${U ? U.esc(pt ? ch.role_pt : ch.role_en) : ""}</div></button>`;
                  }).join("")}
                </div>
              </div>
            </div>

            ${state.answered ? `
              <div class="w4q-reveal">
                <div class="badges">
                  <span class="tag cat">${U ? U.esc(pt ? cur.role_pt : cur.role_en) : ""}</span>
                  ${cur.era ? `<span class="tag era">${U ? U.esc(cur.era) : cur.era}</span>` : ""}
                </div>
                <div class="am">${cur.am}</div>
                <div><b>${U ? U.esc(cur[lang] || cur.tr) : cur.tr}</b></div>
                <p class="bio" style="margin:4px 0">${U ? U.esc(pt ? cur.bio_pt : cur.bio_en) : ""}</p>
                ${cur.icebreaker ? `
                  <div class="w4q-ice">
                    <div class="small" style="font-weight:800;color:var(--gold-ink)">${pt ? "QUEBRA-GELO EM AMÁRICO" : "AMHARIC ICEBREAKER"}</div>
                    <div class="am" style="font-size:22px">${cur.icebreaker.am}</div>
                    <div class="small"><b>${U ? U.esc(cur.icebreaker.tr) : ""}</b> · ${U ? U.esc(cur.icebreaker[lang] || "") : ""}</div>
                    ${U && U.ctl ? U.ctl(cur.icebreaker, 1) : ""}
                  </div>
                ` : ""}
                <div class="lnav" style="margin-top:8px">
                  <span></span>
                  <button type="button" class="btn" id="w4q-next">${state.idx + 1 < state.deck.length ? (pt ? "Próximo retrato →" : "Next portrait →") : (pt ? "Ver resultado" : "See results")}</button>
                </div>
              </div>
            ` : ""}
          </div>
        `}
      </div>
    `;
  }

  function init(root) {
    const U = getU();
    const container = root || document.getElementById("app") || document;
    const lang = U ? U.lang() : "pt";
    const pt = lang === "pt";

    const rerender = () => {
      if (U && typeof U.route === "function") U.route();
      else {
        const app = document.getElementById("app");
        if (app) { app.innerHTML = render(); init(app); }
      }
    };

    const img = container.querySelector("#w4q-img");
    const frame = container.querySelector("#w4q-frame");
    if (img && frame) {
      img.onerror = () => {
        frame.innerHTML = FALLBACK_SVG;
      };
    }

    container.querySelectorAll("[data-qf]").forEach(b => {
      b.onclick = () => {
        state.filter = b.dataset.qf;
        buildRound();
        rerender();
      };
    });

    const cur = state.deck[state.idx];
    container.querySelectorAll("[data-qid]").forEach(b => {
      b.onclick = () => {
        if (state.answered || !cur) return;
        state.answered = true;
        state.pickedId = b.dataset.qid;
        const ok = state.pickedId === cur.id;
        if (ok) {
          state.score++;
          U && U.gain(10);
          U && U.toast(pt ? "+10 XP! Acertou!" : "+10 XP! Correct!");
          if (U && U.feedback) U.feedback(true, { id: cur.id, xp: 10 });
        } else if (U && U.feedback) {
          U.feedback(false, { id: cur.id });
        }
        rerender();
        if (cur.icebreaker && cur.icebreaker.id && U && U.play) {
          setTimeout(() => U.play(cur.icebreaker.id, false, 1), 200);
        }
      };
    });

    const nextBtn = container.querySelector("#w4q-next");
    if (nextBtn) {
      nextBtn.onclick = () => {
        state.idx++;
        state.answered = false;
        state.pickedId = null;
        if (state.idx >= state.deck.length && window.UniLingoRewards && window.UniLingoRewards.onComplete) {
          window.UniLingoRewards.onComplete({ score: state.score, total: state.deck.length });
        }
        rerender();
      };
    }

    const restartBtn = container.querySelector("#w4q-restart");
    if (restartBtn) {
      restartBtn.onclick = () => {
        buildRound();
        rerender();
      };
    }
  }

  function bootObserver() {
    injectStyles();
    injectIconPortraits();
    const app = document.getElementById("app");
    if (!app || typeof MutationObserver === "undefined") return;
    let raf = null;
    const obs = new MutationObserver(() => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        injectIconPortraits();
      });
    });
    obs.observe(app, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootObserver);
  } else {
    bootObserver();
  }

  window.UniLingoViews = window.UniLingoViews || {};
  window.UniLingoViews["quem"] = { render, init };
})();
