/* UniLingo Wave 2 · Pulpit & Bible Principles (#biblia) + Core Grammar & Root Families (#8020) */
(function () {
  "use strict";

  const STYLE_ID = "w2-pulpit-8020-css";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = `
.w2p-wrap{display:flex;flex-direction:column;gap:14px}
.w2p-ref-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px}
.w2p-ref-am{font-family:var(--am);font-size:14px;font-weight:700;color:var(--gd)}
.w2p-theme-title{font-size:17px;font-weight:800;line-height:1.25;margin:2px 0 6px;color:var(--ink)}
.w2p-verse{font-size:clamp(22px,3.2vw,28px)!important;line-height:1.45!important;margin:4px 0}
.w2p-nkjv{font-size:15px;font-weight:600;color:var(--ink);margin:6px 0 4px;padding:8px 11px;border-radius:12px;background:var(--bg);border:1.5px solid var(--line)}
.w2p-note{font-size:13.5px;color:var(--mut);line-height:1.48;margin:6px 0 2px}
.w2p-root-box{background:var(--soft);border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;margin-top:8px}
.w2p-root-hd{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--gd);margin-bottom:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.w2p-root-chips{display:flex;flex-wrap:wrap;gap:6px}
.w2p-rchip{display:inline-flex;align-items:baseline;gap:5px;background:var(--bg);border:1.5px solid var(--line);border-radius:10px;padding:4px 9px;font-size:13px;line-height:1.35}
.w2p-rchip .am{font-size:16px!important;color:var(--ink)}
.w2p-rchip b{color:var(--gd);font-weight:700}
.w2p-cue{background:var(--bg);border-left:4px solid var(--gd);border-radius:10px;padding:9px 11px;font-size:13.5px;margin-top:8px;line-height:1.45}
.w2p-cue b{color:var(--gd)}
.w2p-cr{background:var(--warm);border:2px solid var(--warm-line);border-radius:16px;padding:12px 13px;margin-top:10px}
.w2p-cr-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px}
.w2p-cr-hd{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--gold-ink)}
.w2p-cr-toggle{border:1.5px solid var(--warm-line);background:var(--bg);color:var(--ink);border-radius:99px;padding:4px 10px;font-size:12px;font-weight:700;min-height:30px}
.w2p-cr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px}
.w2p-cr-side{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:9px 10px}
.w2p-cr-side.people{border-color:var(--gd);background:var(--soft)}
.w2p-cr-lbl{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--mut);margin-bottom:2px}
.w2p-cr-side.people .w2p-cr-lbl{color:var(--gd)}
.w2p-cr-side .am{font-size:clamp(18px,2.4vw,22px)!important;line-height:1.35!important}
.w2p-cr-side .tr{font-size:13px;font-weight:700;color:var(--gd);margin-top:2px}
.w2p-cr-trans{font-size:13px;color:var(--mut);margin-top:6px;line-height:1.4}
.w2p-hidden-resp{filter:blur(6px);user-select:none;transition:filter .2s}
.w2p-hidden-resp.rev{filter:none}

/* Core Grammar Pattern Cards */
.w2p-pat-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px}
.w2p-rank{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:30px;padding:0 10px;border-radius:99px;background:var(--g);color:#fff;font-size:13px;font-weight:800}
.w2p-cov-wrap{display:flex;align-items:center;gap:8px;flex:1;min-width:140px;max-width:260px}
.w2p-cov-bar{flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden}
.w2p-cov-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--g),var(--gold))}
.w2p-cov-pct{font-size:13px;font-weight:800;color:var(--gd);white-space:nowrap}
.w2p-slots{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 4px}
.w2p-slot{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:6px 10px;display:flex;flex-direction:column;gap:2px;flex:1 1 130px}
.w2p-slot-role{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--gold-ink)}
.w2p-slot .am{font-size:18px!important;line-height:1.3!important}
.w2p-slot small{font-size:12.5px;color:var(--mut)}
.w2p-try-wrap{margin-top:10px;border-top:1.5px dashed var(--line);padding-top:10px}
.w2p-try-btn{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 13px;border-radius:12px;border:2px solid var(--gd);background:var(--soft);color:var(--gd);font-weight:800;font-size:13px}
.w2p-try-btn[aria-expanded=true]{background:var(--g);color:#fff;border-color:var(--g)}
.w2p-mini-q{margin-top:10px;background:var(--bg);border:1.5px solid var(--line);border-radius:14px;padding:12px}
.w2p-mini-q p{margin:0 0 8px;font-size:14px;font-weight:700}
.w2p-mini-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.w2p-mini-opt{min-height:44px;padding:8px 10px;border-radius:12px;border:2px solid var(--line);border-bottom-width:3px;background:var(--card);text-align:left;font-size:13.5px;font-weight:600}
.w2p-mini-opt .am{font-size:18px!important;display:block}
.w2p-mini-opt.ok{border-color:var(--g);background:var(--soft)}
.w2p-mini-opt.no{border-color:var(--red);background:light-dark(#ffe9ec,#3a1218)}
.w2p-mini-fb{margin-top:8px;font-size:13px;font-weight:700;line-height:1.4}

/* Semitic Root Family Cards */
.w2p-root-card{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:8px}
.w2p-root-banner{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.w2p-root-badge{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#085738,var(--g));color:#fff;padding:7px 14px;border-radius:14px;font-family:var(--am);font-size:clamp(22px,3vw,26px);font-weight:700;letter-spacing:.06em;border-bottom:3px solid var(--gold)}
.w2p-root-meaning{font-size:16px;font-weight:800;color:var(--ink)}
.w2p-word-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px}
.w2p-wcell{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:2px}
.w2p-wcell .am{font-size:21px!important;color:var(--ink)}
.w2p-wcell .tr{font-size:13px;font-weight:700;color:var(--gd)}
.w2p-wcell small{font-size:12.5px;color:var(--mut)}

@media(max-width:640px){
  .w2p-cr-grid{grid-template-columns:minmax(0,1fr)}
  .w2p-word-grid{grid-template-columns:minmax(0,1fr)}
  .w2p-mini-opts{grid-template-columns:minmax(0,1fr)}
}
@media(min-width:900px){
  .w2p-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
}
@media(max-width:899px){
  .w2p-grid-2{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
}
`;
    document.head.appendChild(st);
  }

  /* ── Shared helpers ────────────────────────────────────────────── */
  const BIBLIA_THEMES = [
    {
      key: "all",
      pt: "Todos",
      en: "All",
      ids: null
    },
    {
      key: "inherit",
      pt: "Trocando Heranças",
      en: "Exchanging Inheritances",
      ids: ["p01", "p02", "p03", "p04", "p05", "p06"]
    },
    {
      key: "gudifecha",
      pt: "Gudifecha: Filho Pleno",
      en: "Gudifecha: Fully a Son",
      ids: ["p07", "p08", "p09", "p10", "p11"]
    },
    {
      key: "will",
      pt: "Troque Sua Vontade",
      en: "Exchange Your Will",
      ids: ["p12"]
    },
    {
      key: "bridge",
      pt: "Púlpito e Ponte Ortodoxa",
      en: "Pulpit & Orthodox Bridge",
      ids: ["p13", "p14"]
    }
  ];

  function themeForId(id) {
    for (let i = 1; i < BIBLIA_THEMES.length; i++) {
      if (BIBLIA_THEMES[i].ids.includes(id)) return BIBLIA_THEMES[i];
    }
    return BIBLIA_THEMES[1];
  }

  function ensureAudioRegistered(U) {
    if (!U || !U.BY || !U.WAVE2) return;
    const pb = U.WAVE2.pulpit_bible || [];
    pb.forEach((p) => {
      if (!U.BY[p.id]) {
        U.BY[p.id] = { id: p.id, am: p.am, tts: p.am, tr: p.tr, pt: p.nkjv_pt, en: p.nkjv_en };
      }
      if (p.call_response && !U.BY[p.call_response.id]) {
        const cr = p.call_response;
        const txt = cr.leader_am + " " + cr.people_am;
        U.BY[cr.id] = { id: cr.id, am: txt, tts: txt, tr: cr.leader_tr + " " + cr.people_tr, pt: cr.pt, en: cr.en };
      }
    });
    const pareto = U.WAVE2.pareto_80_20 || {};
    (pareto.patterns || []).forEach((k) => {
      if (!U.BY[k.id]) {
        U.BY[k.id] = { id: k.id, am: k.am, tts: k.am, tr: k.tr, pt: k.pt, en: k.en };
      }
    });
    (pareto.root_families || []).forEach((r) => {
      if (!U.BY[r.id]) {
        U.BY[r.id] = { id: r.id, am: r.tts, tts: r.tts, tr: r.root, pt: r.meaning_pt, en: r.meaning_en };
      }
    });
  }

  /* ── Try-It-Now mini-drills for all 9 Core Grammar patterns ────── */
  const PARETO_DRILLS = {
    k01: {
      q_pt: "Na ordem SOV do amárico, onde fica o verbo em “Deus ama o mundo”?",
      q_en: "In Amharic SOV order, where does the verb go in 'God loves the world'?",
      opts: [
        { pt: "No final: እግዚአብሔር ዓለምን ይወዳል", en: "At the end: እግዚአብሔር ዓለምን ይወዳል", ok: true },
        { pt: "No meio: እግዚአብሔር ይወዳል ዓለምን", en: "In the middle: እግዚአብሔር ይወዳል ዓለምን", ok: false },
        { pt: "No começo: ይወዳል እግዚአብሔር ዓለምን", en: "At the start: ይወዳል እግዚአብሔር ዓለምን", ok: false }
      ],
      exp_pt: "Certo! Sujeito (እግዚአብሔር) + Objeto (ዓለምን) + Verbo no final (ይወዳል).",
      exp_en: "Spot on! Subject (Igziabher) + Object (alemin) + Verb at the end (yiwedal)."
    },
    k02: {
      q_pt: "Qual frase diz “Há esperança” (existir) em vez de “é”?",
      q_en: "Which phrase says 'There is hope' (exists) instead of 'is'?",
      opts: [
        { am: "ተስፋ አለ።", pt: "tesfa alle", en: "tesfa alle", ok: true },
        { am: "ተስፋ ነው።", pt: "tesfa new", en: "tesfa new", ok: false },
        { am: "ተስፋ የለም።", pt: "tesfa yelem", en: "tesfa yelem", ok: false }
      ],
      exp_pt: "Exato! አለ (alle) indica existência/presença; የለም é o negativo ('não há').",
      exp_en: "Exactly! Alle means exists/there is; yelem is its negative ('there is not')."
    },
    k03: {
      q_pt: "Qual forma significa “hoje eu vou / irei” (Presente/Futuro)?",
      q_en: "Which form means 'today I go / will go' (Present/Future)?",
      opts: [
        { am: "ዛሬ እሄዳለሁ", pt: "zare ihedalehu", en: "zare ihedalehu", ok: true },
        { am: "ትናንት ሄድኩ", pt: "tinant hedku", en: "tinant hedku", ok: false },
        { am: "ትናንት ሄዱ", pt: "tinant hedu", en: "tinant hedu", ok: false }
      ],
      exp_pt: "Muito bem! Prefixo እ- + final -አለሁ marca 'eu faço / farei'.",
      exp_en: "Well done! Prefix i- + ending -alehu marks 'I go / will go'."
    },
    k04: {
      q_pt: "Como se diz “Não tenham medo!” no púlpito usando o comando negativo?",
      q_en: "How do you say 'Do not be afraid!' from the pulpit using the negative command?",
      opts: [
        { am: "አትፍሩ!", pt: "a-ti-fi-ru!", en: "a-ti-fi-ru!", ok: true },
        { am: "ፍሩ!", pt: "fi-ru!", en: "fi-ru!", ok: false },
        { am: "አልሄድኩም", pt: "al-hed-kum", en: "al-hed-kum", ok: false }
      ],
      exp_pt: "Isso! Comandos negativos levam አት- na frente (አትፍሩ = não temam!).",
      exp_en: "Yes! Negative commands take at- in front (atifiru = do not fear!)."
    },
    k05: {
      q_pt: "O que significa በቤታችን (be-be-ta-chin)?",
      q_en: "What does በቤታችን (be-be-ta-chin) mean?",
      opts: [
        { pt: "Em nossa casa (በ- em + ቤት casa + -አችን nossa)", en: "In our house (be- in + bet house + -achin our)", ok: true },
        { pt: "Da minha casa", en: "From my house", ok: false },
        { pt: "Para a casa dele", en: "For his house", ok: false }
      ],
      exp_pt: "Perfeito! Preposição colada na frente (በ-) e possessivo no final (-አችን).",
      exp_en: "Perfect! Preposition glued in front (be-) and possessive on the end (-achin)."
    },
    k06: {
      q_pt: "Qual palavra de pergunta você usa para perguntar “Por quê?” no púlpito?",
      q_en: "Which question word do you use to ask 'Why?' from the pulpit?",
      opts: [
        { am: "ለምን", pt: "le-min", en: "le-min", ok: true },
        { am: "የት", pt: "yet", en: "yet", ok: false },
        { am: "መቼ", pt: "me-che", en: "me-che", ok: false }
      ],
      exp_pt: "Acertou! ለምን (lemin) = por quê? (የት = onde, መቼ = quando).",
      exp_en: "Right! Lemin = why? (yet = where, meche = when)."
    },
    k07: {
      q_pt: "No relógio etíope, se o culto é às 9h da manhã (horário ocidental), como se diz?",
      q_en: "On the Ethiopian clock, if church is at 9:00 a.m. Western time, how is it said?",
      opts: [
        { am: "ሦስት ሰዓት", pt: "sost se'at (3 horas)", en: "sost se'at (3 o'clock)", ok: true },
        { am: "ዘጠኝ ሰዓት", pt: "zet'eny se'at (9 horas)", en: "zet'eny se'at (9 o'clock)", ok: false },
        { am: "ስድስት ሰዓት", pt: "sidist se'at (6 horas)", en: "sidist se'at (6 o'clock)", ok: false }
      ],
      exp_pt: "Boa! O dia etíope começa às 6h da manhã, então 9h = ሦስት ሰዓት (3h).",
      exp_en: "Great! The Ethiopian day starts at 6 a.m., so 9 a.m. = sost se'at (3 o'clock)."
    },
    k08: {
      q_pt: "Para pedir à igreja inteira “Levantem-se!”, qual comando plural (-ኡ) usar?",
      q_en: "To ask the whole congregation 'Stand up!', which plural (-u) command do you use?",
      opts: [
        { am: "ተነሱ", pt: "te-ne-su", en: "te-ne-su", ok: true },
        { am: "ተቀመጡ", pt: "te-q'e-me-t'u", en: "te-q'e-me-t'u", ok: false },
        { am: "ክፈቱ", pt: "ki-fe-tu", en: "ki-fe-tu", ok: false }
      ],
      exp_pt: "Excelente! ተነሱ (levantem-se), ተቀመጡ (sentem-se), ክፈቱ (abram).",
      exp_en: "Excellent! Tenesu (stand up), teq'emet'u (sit down), kifetu (open)."
    },
    k09: {
      q_pt: "Ao cumprimentar um grupo ou família na igreja, qual forma plural usar?",
      q_en: "When greeting a group or family at church, which plural form should you use?",
      opts: [
        { am: "ደህና ናችሁ?", pt: "dehna nachihu? (plural)", en: "dehna nachihu? (plural)", ok: true },
        { am: "ደህና ነህ?", pt: "dehna neh? (para homem)", en: "dehna neh? (to a man)", ok: false },
        { am: "ደህና ነሽ?", pt: "dehna nesh? (para mulher)", en: "dehna nesh? (to a woman)", ok: false }
      ],
      exp_pt: "Perfeito! ነህ (homem), ነሽ (mulher) e ናችሁ (plural) — as formas de diálogo do dia a dia.",
      exp_en: "Spot on! Neh (to a man), nesh (to a woman), and nachihu (plural) — the core everyday forms."
    }
  };

  /* ── Local module state ────────────────────────────────────────── */
  const state = {
    bibliaTab: "study",   // "study" | "quiz"
    bibliaTheme: "all",
    paretoTab: "all",     // "all" | "patterns" | "roots"
    openTry: {},          // patternId -> boolean
    solvedTry: {}         // patternId -> boolean
  };

  /* ══════════════════════════════════════════════════════════════════
   * VIEW 1: window.UniLingoViews["biblia"] — Pulpit & Bible Principles
   * ══════════════════════════════════════════════════════════════════ */
  function renderBiblia() {
    injectStyles();
    const U = window.UniLingo;
    ensureAudioRegistered(U);
    const L = U.lang();
    const pt = L === "pt";
    const items = (U.WAVE2 && U.WAVE2.pulpit_bible) || [];

    const title = pt ? "Púlpito & Princípios Bíblicos" : "Pulpit & Bible Principles";
    const sub = pt
      ? "14 versículos e declarações de púlpito em amárico, raízes semíticas, pontes culturais etíopes e coro com a igreja."
      : "14 pulpit verses & declarations in Amharic, Semitic root links, Ethiopian cultural bridges, and congregation call-and-response.";

    return `<div class="w2p-wrap">
      <section class="lhero">
        <div class="lhero-in">
          <div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div>
          <div style="flex:1">
            <div class="lhero-meta">
              <a class="back-lnk" href="#inicio">${pt ? "← Início" : "← Home"}</a>
              <span class="done-pill">${items.length} ${pt ? "versículos · 28 áudios" : "verses · 28 clips"}</span>
            </div>
            <h1>${U.esc(title)}</h1>
            <p>${U.esc(sub)}</p>
          </div>
        </div>
      </section>

      ${U.coach(
        pt
          ? "Anbessa diz: pratique primeiro a pronúncia lenta, depois faça o <b>Coro com a Igreja</b> em voz alta — a congregação responde com alegria!"
          : "Anbessa says: practice the slow audio first, then rehearse the <b>Call-and-Response</b> aloud — the congregation loves answering together!",
        "p03_cr"
      )}

      <div class="ltabs" role="tablist">
        <button class="ltab" type="button" data-btab="study" aria-pressed="${state.bibliaTab === "study"}">📖 ${pt ? "Estudar Versículos" : "Study Verses"} (${items.length})</button>
        <button class="ltab" type="button" data-btab="quiz" aria-pressed="${state.bibliaTab === "quiz"}">🎯 ${pt ? "Quiz Bíblico (+5 XP)" : "Bible Principles Quiz (+5 XP)"}</button>
      </div>

      <div id="w2-biblia-body"></div>
    </div>`;
  }

  function renderPulpitCard(U, item) {
    const pt = U.lang() === "pt";
    const th = themeForId(item.id);
    const themeLabel = pt ? th.pt : th.en;
    const cardTitle = pt ? item.theme_pt : item.theme_en;
    const pron = pt ? item.ppt : item.pen;
    const nkjv = pt ? item.nkjv_pt : item.nkjv_en;
    const originalNote = pt ? item.amharic_1954_note_pt : item.amharic_1954_note_en;
    const note1954 = (originalNote || "").replace(/^(?:Bíblia Amárica de 1954(?: \(E\.C\.\))?|1954 Amharic Bible)(?:\s*[:—]\s*|\.\s*)/i, "");
    const bridge = pt ? item.cultural_bridge_pt : item.cultural_bridge_en;
    const cue = pt ? item.pulpit_cue_pt : item.pulpit_cue_en;
    const rl = item.root_link;
    const cr = item.call_response;

    const rootHtml = rl
      ? `<div class="w2p-root-box">
          <div class="w2p-root-hd">🌱 ${pt ? "Raiz Semítica" : "Root Word Link"}: <span class="am" style="font-size:15px">${U.esc(rl.root)}</span></div>
          <div class="w2p-root-chips">
            ${(rl.words || [])
              .map(
                (w) =>
                  `<span class="w2p-rchip"><span class="am">${U.esc(w.am)}</span> <b>${U.esc(w.tr)}</b> <span>· ${U.esc(pt ? w.pt : w.en)}</span></span>`
              )
              .join("")}
          </div>
        </div>`
      : "";

    const crHtml = cr
      ? `<div class="w2p-cr" data-crbox="${U.esc(cr.id)}">
          <div class="w2p-cr-top">
            <span class="w2p-cr-hd">🙌 ${pt ? "Coro com a Igreja (Call & Response)" : "Congregation Call-and-Response"}</span>
            <button class="w2p-cr-toggle" type="button" data-crhide="${U.esc(cr.id)}">${pt ? "Ocultar resposta" : "Hide response"}</button>
          </div>
          <div class="w2p-cr-grid">
            <div class="w2p-cr-side">
              <div class="w2p-cr-lbl">${pt ? "Púlpito / Líder" : "Pulpit / Leader"}</div>
              <div class="am">${U.esc(cr.leader_am)}</div>
              <div class="tr">${U.esc(cr.leader_tr)}</div>
            </div>
            <div class="w2p-cr-side people" data-crresp="${U.esc(cr.id)}">
              <div class="w2p-cr-lbl">${pt ? "Igreja responde" : "Congregation"}</div>
              <div class="am">${U.esc(cr.people_am)}</div>
              <div class="tr">${U.esc(cr.people_tr)}</div>
            </div>
          </div>
          <div class="w2p-cr-trans">${U.esc(pt ? cr.pt : cr.en)}</div>
          ${U.ctl({ id: cr.id, am: cr.leader_am + " " + cr.people_am, tts: cr.leader_am + " " + cr.people_am }, true)}
        </div>`
      : "";

    return `<article class="it">
      <div class="w2p-ref-row">
        <div class="badges" style="margin:0">
          <span class="tag">${U.esc(item.ref)}</span>
          <span class="tag cat">${U.esc(themeLabel)}</span>
        </div>
        <span class="w2p-ref-am">${U.esc(item.ref_am || "")}</span>
      </div>
      <div class="w2p-theme-title">${U.esc(cardTitle)}</div>
      <div class="am w2p-verse">${U.esc(item.am)}</div>
      <div class="tr">${U.esc(item.tr)}</div>
      <div class="pr">${pt ? "Pronúncia" : "Say it"}: <b>${U.esc(pron)}</b></div>
      <div class="w2p-nkjv">“${U.esc(nkjv)}”</div>
      <div class="w2p-note">${U.esc(note1954)}</div>
      ${U.ctl({ id: item.id, am: item.am, tts: item.am }, false)}
      ${rootHtml}
      <div class="ice-tip"><b>🌍 ${pt ? "Ponte Cultural" : "Cultural Bridge"}:</b> ${U.esc(bridge)}</div>
      <div class="w2p-cue"><b>🎤 ${pt ? "Entrega no Púlpito" : "Pulpit Delivery Cue"}:</b> ${U.esc(cue)}</div>
      ${crHtml}
    </article>`;
  }

  function buildBibliaQuiz(U, items) {
    const pt = U.lang() === "pt";
    const picks = U.sh(items).slice(0, Math.min(8, items.length));
    return picks.map((item, idx) => {
      const mode = idx % 3;
      const others = U.sh(items.filter((x) => x.id !== item.id)).slice(0, 3);
      if (mode === 0 && item.call_response) {
        const cr = item.call_response;
        const opts = U.sh([item, ...others]).map((x) => ({
          h: `<span class="am">${U.esc(x.call_response.people_am)}</span><div class="small mut">${U.esc(x.call_response.people_tr)}</div>`,
          ok: x.id === item.id
        }));
        return {
          id: cr.id,
          audio: cr.id,
          p: `${pt ? "O pastor declara no púlpito — qual é a resposta da igreja?" : "The pastor calls out — what is the congregation's response?"}<div class="am">${U.esc(cr.leader_am)}</div><div class="small mut">${U.esc(cr.leader_tr)}</div>`,
          o: opts
        };
      }
      if (mode === 1) {
        const opts = U.sh([item, ...others]).map((x) => ({
          h: `<b>${U.esc(x.ref)}</b><div class="small">${U.esc(pt ? x.nkjv_pt : x.nkjv_en)}</div>`,
          ok: x.id === item.id
        }));
        return {
          id: item.id,
          audio: item.id,
          p: pt
            ? "Ouça o versículo em amárico e escolha o significado certo:"
            : "Listen to the Amharic verse and choose the matching meaning:",
          o: opts
        };
      }
      const opts = U.sh([item, ...others]).map((x) => ({
        h: `<b>${U.esc(pt ? x.theme_pt : x.theme_en)}</b><div class="small mut">${U.esc(x.ref)}</div>`,
        ok: x.id === item.id
      }));
      return {
        id: item.id,
        p: `${pt ? "Qual princípio bíblico corresponde a este versículo em amárico?" : "Which Bible principle matches this Amharic verse?"}<div class="am" style="font-size:clamp(22px,3.6vw,30px)">${U.esc(item.am)}</div>`,
        o: opts
      };
    });
  }

  function runBibliaQuiz(U, el, items) {
    const pt = U.lang() === "pt";
    const qs = buildBibliaQuiz(U, items);
    let idx = 0;
    let score = 0;

    const drawQ = () => {
      if (idx >= qs.length) {
        const passed = score >= Math.ceil(qs.length * 0.75);
        if (passed) {
          U.gain(5);
          U.toast(pt ? "+5 XP · Bônus do Quiz Bíblico!" : "+5 XP · Bible Quiz Bonus!");
        }
        if (window.UniLingoRewards && window.UniLingoRewards.onComplete) {
          window.UniLingoRewards.onComplete({ score, total: qs.length });
        }
        el.innerHTML = `${U.coach(
          `<b>${pt ? "Você acertou" : "You scored"} ${score}/${qs.length}</b> — ${
            passed
              ? pt
                ? "አንበሳ! Pronto para pregar com confiança no púlpito!"
                : "አንበሳ! Ready to deliver these principles from the pulpit!"
              : pt
              ? "Revise os cartões de estudo e tente novamente!"
              : "Review the study cards and try again!"
          }`,
          qs[0] && qs[0].audio ? qs[0].audio : "p01_cr"
        )}<div class="lnav"><button class="btn y" type="button" id="w2-bq-retry">${
          pt ? "Fazer outro quiz" : "Try another quiz"
        }</button><button class="btn o" type="button" id="w2-bq-back">${
          pt ? "Voltar aos Versículos" : "Back to Verses"
        }</button></div>`;
        const retry = el.querySelector("#w2-bq-retry");
        const back = el.querySelector("#w2-bq-back");
        if (retry) retry.onclick = () => runBibliaQuiz(U, el, items);
        if (back) {
          back.onclick = () => {
            state.bibliaTab = "study";
            initBiblia();
          };
        }
        return;
      }

      const q = qs[idx];
      let locked = false;
      el.innerHTML = `<div class="q">
        <div class="qn">${idx + 1} ${pt ? "de" : "of"} ${qs.length} · +5 XP ${pt ? "por acerto" : "each"}</div>
        <div class="qp">${q.p}</div>
        ${q.audio ? U.ctl({ id: q.audio, am: (U.BY[q.audio] && U.BY[q.audio].am) || "" }, true) : ""}
        <div class="opts">${q.o
          .map((o, k) => `<button class="opt" type="button" data-k="${k}">${o.h}</button>`)
          .join("")}</div>
        <div class="fb" aria-live="polite"></div>
      </div>`;

      el.querySelectorAll(".opt").forEach((btn) => {
        btn.onclick = () => {
          if (locked) return;
          locked = true;
          const k = Number(btn.dataset.k);
          const ok = q.o[k].ok;
          btn.classList.add(ok ? "ok" : "no");
          if (ok) {
            score++;
            U.gain(5);
            if (U.hit) U.hit(q.id);
            if (U.feedback) U.feedback(true, { id: q.id, xp: 5, el: btn });
          } else {
            const rightIdx = q.o.findIndex((o) => o.ok);
            const allOpts = el.querySelectorAll(".opt");
            if (allOpts[rightIdx]) allOpts[rightIdx].classList.add("ok");
            if (U.miss) U.miss(q.id);
            if (U.feedback) U.feedback(false, { id: q.id, el: btn });
          }
          const fb = el.querySelector(".fb");
          fb.innerHTML = `<span style="color:${ok ? "var(--gd)" : "var(--red)"}">${
            ok
              ? pt
                ? "Certo! +5 XP · አንበሳ!"
                : "Correct! +5 XP · አንበሳ!"
              : pt
              ? "Quase! Veja a resposta correta em verde."
              : "Almost! The correct answer is highlighted in green."
          }</span> <button class="btn qnext" type="button">${pt ? "Próxima" : "Next"}</button>`;
          const nextBtn = fb.querySelector(".qnext");
          nextBtn.onclick = () => {
            idx++;
            drawQ();
          };
          nextBtn.focus();
        };
      });
    };

    drawQ();
  }

  function initBiblia() {
    const U = window.UniLingo;
    ensureAudioRegistered(U);
    const pt = U.lang() === "pt";
    const items = (U.WAVE2 && U.WAVE2.pulpit_bible) || [];
    const body = document.getElementById("w2-biblia-body");
    if (!body) return;

    document.querySelectorAll("[data-btab]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(state.bibliaTab === btn.dataset.btab));
      btn.onclick = () => {
        state.bibliaTab = btn.dataset.btab;
        initBiblia();
      };
    });

    if (state.bibliaTab === "quiz") {
      runBibliaQuiz(U, body, items);
      return;
    }

    const activeTheme = BIBLIA_THEMES.find((x) => x.key === state.bibliaTheme) || BIBLIA_THEMES[0];
    const filtered = activeTheme.ids ? items.filter((it) => activeTheme.ids.includes(it.id)) : items;

    body.innerHTML = `
      <div class="ftags" role="group" aria-label="${pt ? "Filtrar por tema" : "Filter by theme"}">
        ${BIBLIA_THEMES.map((th) => {
          const cnt = th.ids ? items.filter((it) => th.ids.includes(it.id)).length : items.length;
          return `<button class="ftag" type="button" data-btheme="${th.key}" aria-pressed="${
            state.bibliaTheme === th.key
          }">${U.esc(pt ? th.pt : th.en)} (${cnt})</button>`;
        }).join("")}
      </div>
      <div class="w2p-grid-2">
        ${filtered.map((it) => renderPulpitCard(U, it)).join("")}
      </div>`;

    body.querySelectorAll("[data-btheme]").forEach((btn) => {
      btn.onclick = () => {
        state.bibliaTheme = btn.dataset.btheme;
        initBiblia();
      };
    });

    body.querySelectorAll("[data-crhide]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.crhide;
        const resp = body.querySelector(`[data-crresp="${id}"]`);
        if (!resp) return;
        const hidden = resp.classList.toggle("w2p-hidden-resp");
        resp.classList.remove("rev");
        btn.textContent = hidden
          ? pt
            ? "Mostrar resposta"
            : "Reveal response"
          : pt
          ? "Ocultar resposta"
          : "Hide response";
      };
    });

    body.querySelectorAll("[data-crresp]").forEach((box) => {
      box.onclick = () => {
        if (box.classList.contains("w2p-hidden-resp")) {
          box.classList.toggle("rev");
        }
      };
    });
  }

  /* ══════════════════════════════════════════════════════════════════
   * VIEW 2: window.UniLingoViews["8020"] — Core Grammar & Root Families
   * ══════════════════════════════════════════════════════════════════ */
  function render8020() {
    injectStyles();
    const U = window.UniLingo;
    ensureAudioRegistered(U);
    const pt = U.lang() === "pt";
    const pareto = (U.WAVE2 && U.WAVE2.pareto_80_20) || { patterns: [], root_families: [] };
    const pCount = (pareto.patterns || []).length;
    const rCount = (pareto.root_families || []).length;

    const title = pt ? "Gramática Essencial & Raízes Semíticas" : "Core Grammar & Root Families";
    const sub = pt
      ? "Os 9 padrões gramaticais que destravam a conversa e o púlpito em amárico + 5 famílias de raízes de 3 consoantes."
      : "The 9 essential grammar patterns that unlock real Amharic speech & preaching + 5 core 3-consonant Semitic root families.";

    return `<div class="w2p-wrap">
      <section class="lhero">
        <div class="lhero-in">
          <div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div>
          <div style="flex:1">
            <div class="lhero-meta">
              <a class="back-lnk" href="#inicio">${pt ? "← Início" : "← Home"}</a>
              <span class="done-pill">${pCount} ${pt ? "padrões" : "patterns"} · ${rCount} ${pt ? "raízes" : "roots"}</span>
            </div>
            <h1>${U.esc(title)}</h1>
            <p>${U.esc(sub)}</p>
          </div>
        </div>
      </section>

      ${U.coach(
        pt
          ? "Anbessa diz: não tente decorar toda a gramática de uma vez! Comece pelo padrão <b>#1 (90%)</b>, teste no botão <b>Testar Agora</b> e domine as 5 raízes."
          : "Anbessa says: don't memorise every rule at once! Start with pattern <b>#1 (90%)</b>, tap <b>Try It Now</b>, and unlock words in 4s with Semitic roots.",
        "k01"
      )}

      <div class="ltabs" role="tablist">
        <button class="ltab" type="button" data-ptab="all" aria-pressed="${state.paretoTab === "all"}">✨ ${pt ? "Ver Tudo" : "All"} (${pCount + rCount})</button>
        <button class="ltab" type="button" data-ptab="patterns" aria-pressed="${state.paretoTab === "patterns"}">📊 ${pt ? "9 Padrões Essenciais" : "9 Grammar Patterns"}</button>
        <button class="ltab" type="button" data-ptab="roots" aria-pressed="${state.paretoTab === "roots"}">🌳 ${pt ? "5 Raízes Semíticas" : "5 Semitic Roots"}</button>
      </div>

      <div id="w2-8020-body"></div>
    </div>`;
  }

  function renderPatternCard(U, p) {
    const pt = U.lang() === "pt";
    const isOpen = !!state.openTry[p.id];
    const isSolved = !!state.solvedTry[p.id];
    const drill = PARETO_DRILLS[p.id];
    const slotsHtml = (p.slots || [])
      .map(
        (s) => `<div class="w2p-slot">
          <span class="w2p-slot-role">${U.esc(s.role)}</span>
          <span class="am">${U.esc(s.am)}</span>
          <small>${U.esc(pt ? s.pt : s.en)}</small>
        </div>`
      )
      .join("");

    const drillHtml =
      drill && isOpen
        ? `<div class="w2p-mini-q" data-mq="${U.esc(p.id)}">
            <p>${U.esc(pt ? drill.q_pt : drill.q_en)}</p>
            <div class="w2p-mini-opts">
              ${drill.opts
                .map(
                  (o, idx) => `<button class="w2p-mini-opt" type="button" data-mopt="${U.esc(p.id)}" data-idx="${idx}">
                    ${o.am ? `<span class="am">${U.esc(o.am)}</span>` : ""}
                    <span>${U.esc(pt ? o.pt : o.en)}</span>
                  </button>`
                )
                .join("")}
            </div>
            <div class="w2p-mini-fb" data-mfb="${U.esc(p.id)}" aria-live="polite"></div>
          </div>`
        : "";

    return `<article class="it">
      <div class="w2p-pat-head">
        <span class="w2p-rank">#${p.rank}</span>
        <div class="w2p-cov-wrap" aria-label="${pt ? "Cobertura" : "Coverage"} ${p.coverage_pct}%">
          <div class="w2p-cov-bar"><i style="width:${p.coverage_pct}%"></i></div>
          <span class="w2p-cov-pct">${p.coverage_pct}% ${pt ? "uso" : "use"}</span>
        </div>
        ${isSolved ? `<span class="tag">${pt ? "✓ Dominado" : "✓ Practiced"}</span>` : ""}
      </div>
      <div class="w2p-theme-title">${U.esc(pt ? p.title_pt : p.title_en)}</div>
      <div class="w2p-note" style="color:var(--ink)">${U.esc(pt ? p.rule_pt : p.rule_en)}</div>
      <div class="am w2p-verse">${U.esc(p.am)}</div>
      <div class="tr">${U.esc(p.tr)}</div>
      <div class="pr">${pt ? "Pronúncia" : "Say it"}: <b>${U.esc(pt ? p.ppt : p.pen)}</b></div>
      <div class="mn">${U.esc(pt ? p.pt : p.en)}</div>
      <div class="w2p-slots">${slotsHtml}</div>
      ${U.ctl({ id: p.id, am: p.am, tts: p.am }, false)}
      ${
        drill
          ? `<div class="w2p-try-wrap">
              <button class="w2p-try-btn" type="button" data-try="${U.esc(p.id)}" aria-expanded="${isOpen}">
                ⚡ ${isOpen ? (pt ? "Fechar Teste" : "Hide Quiz") : pt ? "Testar Agora (+5 XP)" : "Try It Now (+5 XP)"}
              </button>
              ${drillHtml}
            </div>`
          : ""
      }
    </article>`;
  }

  function renderRootCard(U, r) {
    const pt = U.lang() === "pt";
    return `<article class="w2p-root-card">
      <div class="w2p-root-banner">
        <span class="w2p-root-badge">${U.esc(r.root)}</span>
        <span class="w2p-root-meaning">${U.esc(pt ? r.meaning_pt : r.meaning_en)}</span>
      </div>
      <div class="tip" style="margin:2px 0;padding:10px 12px;font-size:13.5px">${U.esc(
        pt ? r.pattern_tip_pt : r.pattern_tip_en
      )}</div>
      <div class="w2p-word-grid">
        ${(r.words || [])
          .map(
            (w) => `<div class="w2p-wcell">
              <span class="am">${U.esc(w.am)}</span>
              <span class="tr">${U.esc(w.tr)}</span>
              <small>${U.esc(pt ? w.pt : w.en)}</small>
            </div>`
          )
          .join("")}
      </div>
      ${U.ctl({ id: r.id, am: r.tts, tts: r.tts }, false)}
    </article>`;
  }

  function init8020() {
    const U = window.UniLingo;
    ensureAudioRegistered(U);
    const pt = U.lang() === "pt";
    const pareto = (U.WAVE2 && U.WAVE2.pareto_80_20) || { patterns: [], root_families: [] };
    const patterns = pareto.patterns || [];
    const roots = pareto.root_families || [];
    const body = document.getElementById("w2-8020-body");
    if (!body) return;

    document.querySelectorAll("[data-ptab]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(state.paretoTab === btn.dataset.ptab));
      btn.onclick = () => {
        state.paretoTab = btn.dataset.ptab;
        init8020();
      };
    });

    let html = "";
    if (state.paretoTab === "all" || state.paretoTab === "patterns") {
      html += `<section>
        <h2 style="margin-top:6px">${pt ? "Os 9 Padrões de Maior Impacto (90% → 40%)" : "9 High-Leverage Grammar Patterns (90% → 40%)"}</h2>
        <div class="w2p-grid-2">
          ${patterns.map((p) => renderPatternCard(U, p)).join("")}
        </div>
      </section>`;
    }

    if (state.paretoTab === "all" || state.paretoTab === "roots") {
      html += `<section>
        <h2>${pt ? "5 Famílias de Raízes Semíticas (1 Raiz = 4 Palavras)" : "5 Semitic Root Families (1 Root = 4 Words)"}</h2>
        <div class="tip">${
          pt
            ? "Assim como o hebraico, o amárico constrói famílias inteiras de palavras sobre <b>3 consoantes</b>. Reconheça a raiz e você entende dezenas de versículos na hora."
            : "Just like Hebrew, Amharic builds whole word families on <b>3 consonants</b>. Spot the root and you immediately unlock dozens of verses."
        }</div>
        <div class="w2p-grid-2">
          ${roots.map((r) => renderRootCard(U, r)).join("")}
        </div>
      </section>`;
    }

    body.innerHTML = html;

    body.querySelectorAll("[data-try]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.try;
        state.openTry[id] = !state.openTry[id];
        init8020();
      };
    });

    body.querySelectorAll("[data-mopt]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.mopt;
        const idx = Number(btn.dataset.idx);
        const drill = PARETO_DRILLS[id];
        if (!drill) return;
        const box = body.querySelector(`[data-mq="${id}"]`);
        const fb = body.querySelector(`[data-mfb="${id}"]`);
        if (!box || !fb) return;

        box.querySelectorAll("[data-mopt]").forEach((b) => {
          b.classList.remove("ok", "no");
        });

        const chosen = drill.opts[idx];
        if (chosen && chosen.ok) {
          btn.classList.add("ok");
          fb.style.color = "var(--gd)";
          fb.textContent = pt ? drill.exp_pt : drill.exp_en;
          const firstSolve = !state.solvedTry[id];
          if (firstSolve) {
            state.solvedTry[id] = true;
            U.gain(5);
            U.toast(pt ? "+5 XP · Padrão praticado!" : "+5 XP · Grammar pattern practiced!");
            if (U.feedback) U.feedback(true, { id, xp: 5, el: btn });
          }
          box.querySelectorAll("[data-mopt]").forEach((b) => { b.disabled = true; });
          if (U.play) U.play(id, false, 1);
        } else {
          if (state.solvedTry[id]) return;
          btn.classList.add("no");
          fb.style.color = "var(--red)";
          fb.textContent = pt
            ? "Quase! Releia o padrão acima e tente outra opção."
            : "Almost! Check the rule above and try another option.";
          if (U.feedback) U.feedback(false, { id, el: btn });
        }
      };
    });
  }

  /* ── Register views on window.UniLingoViews ────────────────────── */
  window.UniLingoViews = window.UniLingoViews || {};
  window.UniLingoViews["biblia"] = {
    render: renderBiblia,
    init: initBiblia
  };
  window.UniLingoViews["8020"] = {
    render: render8020,
    init: init8020
  };
})();
