/* UniLingo Wave 5 · Editorial Ethiopia City-to-City Journey Map (Ling-Inspired UI)
 * Interactive SVG map of Ethiopia across 8 cultural regions and 33 sequential destinations.
 */
(function () {
  "use strict";

  const CITIES = [
    {
      id: 1,
      x: 257,
      y: 254,
      lx: -18,
      ly: 4,
      anchor: "end",
      name_pt: "Adis Abeba",
      name_en: "Addis Ababa",
      am: "አዲስ አበባ",
      elev: "2,355 m",
      tag_pt: "Capital · Ponto de Partida",
      tag_en: "Capital · Starting Hub",
      desc_pt: "Sua base nos planaltos centrais: domine as 7 ordens do Fidel, cumprimentos e apresentação pessoal.",
      desc_en: "Your central highland base: master the 7 Fidel orders, respectful greetings, and personal intro."
    },
    {
      id: 2,
      x: 302,
      y: 286,
      lx: 16,
      ly: 14,
      anchor: "start",
      name_pt: "Bishoftu & Adama",
      name_en: "Bishoftu & Adama",
      am: "ቢሾፍቱ · አዳማ",
      elev: "1,712 m",
      tag_pt: "Portal do Vale do Rift",
      tag_en: "Rift Valley Gateway",
      desc_pt: "Desça rumo às crateras vulcânicas dominando os verbos essenciais (ser, estar, ter, ir, querer).",
      desc_en: "Travel down toward the crater lakes while mastering core verbs (be, exist, have, go, want)."
    },
    {
      id: 3,
      x: 244,
      y: 344,
      lx: 0,
      ly: 26,
      anchor: "middle",
      name_pt: "Hawassa",
      name_en: "Hawassa",
      am: "ሐዋሳ",
      elev: "1,708 m",
      tag_pt: "Margens do Lago Hawassa",
      tag_en: "Lake Hawassa Promenade",
      desc_pt: "À beira do lago no sul: registre formalidade com anciãos, as 8 perguntas-chave e preposições.",
      desc_en: "Along the southern Rift lakes: master polite elder forms, the 8 question words, and tags."
    },
    {
      id: 4,
      x: 402,
      y: 242,
      lx: 18,
      ly: 4,
      anchor: "start",
      name_pt: "Harar & Dire Dawa",
      name_en: "Harar & Dire Dawa",
      am: "ሐረር · ድሬዳዋ",
      elev: "1,885 m",
      tag_pt: "Encruzilhada Histórica do Leste",
      tag_en: "Eastern Historic Crossroads",
      desc_pt: "Nas muralhas de Jugol e na antiga ferrovia: números, Birr, calendário de 13 meses e o relógio etíope.",
      desc_en: "Through Jugol's gates and historic rail hub: numbers, Birr, 13-month calendar, and Ethiopian time."
    },
    {
      id: 5,
      x: 198,
      y: 168,
      lx: -18,
      ly: 4,
      anchor: "end",
      name_pt: "Bahir Dar",
      name_en: "Bahir Dar",
      am: "ባሕር ዳር",
      elev: "1,800 m",
      tag_pt: "Lago Tana e Nilo Azul",
      tag_en: "Lake Tana & Blue Nile",
      desc_pt: "Avenidas com palmeiras e nascentes do Nilo Azul: família, café (Buna), roupas, Mercato e saúde.",
      desc_en: "Palm boulevards beside Lake Tana: family hospitality, Buna coffee ceremony, market, and health."
    },
    {
      id: 6,
      x: 206,
      y: 110,
      lx: -18,
      ly: 4,
      anchor: "end",
      name_pt: "Gondar",
      name_en: "Gondar",
      am: "ጎንደር",
      elev: "2,133 m",
      tag_pt: "Castelos Reais da Etiópia",
      tag_en: "Royal Castles of Ethiopia",
      desc_pt: "Entre cidadelas históricas: acolhimento na igreja, evangelismo, oração e aconselhamento pastoral.",
      desc_en: "Among historic royal citadels: church welcoming, outreach, pulpit prayer, and pastoral care."
    },
    {
      id: 7,
      x: 286,
      y: 146,
      lx: 18,
      ly: 4,
      anchor: "start",
      name_pt: "Lalibela",
      name_en: "Lalibela",
      am: "ላሊበላ",
      elev: "2,500 m",
      tag_pt: "Santuário Esculpido na Rocha",
      tag_en: "Rock-Hewn Sanctuary",
      desc_pt: "Nos planaltos de Lasta: leitura bíblica em amárico, raízes semíticas e pregação sem intérprete.",
      desc_en: "High in the Lasta mountains: reading Amharic Scripture, root families, and preaching unassisted."
    },
    {
      id: 8,
      x: 266,
      y: 74,
      lx: 18,
      ly: 4,
      anchor: "start",
      name_pt: "Axum & Simien",
      name_en: "Axum & Simien",
      am: "አክሱም · ሰሜን",
      elev: "2,131 m",
      tag_pt: "Coroa Antiga do Norte",
      tag_en: "Ancient Northern Crown",
      desc_pt: "Da Cordilheira Simien às estelas de Axum: provérbios etíopes, heróis históricos e vozes modernas.",
      desc_en: "From Simien peaks to Axum stelae: living proverbs, historical heroes, and modern changemakers."
    }
  ];

  const STOP_META = {
    1: { pt: "Portão de Bole", en: "Bole Gate", am: "ቦሌ" },
    2: { pt: "Praça Meskel", en: "Meskel Square", am: "መስቀል አደባባይ" },
    3: { pt: "Bairro Histórico de Piassa", en: "Piassa Historic Quarter", am: "ፒያሳ" },
    4: { pt: "Montes de Entoto", en: "Entoto Hills", am: "እንጦጦ" },
    5: { pt: "Lagos de Cratera de Bishoftu", en: "Bishoftu Crater Lakes", am: "ቢሾፍቱ ሐይቆች" },
    6: { pt: "Entroncamento de Mojo", en: "Mojo Junction", am: "ሞጆ" },
    7: { pt: "Centro de Adama", en: "Adama Central", am: "አዳማ" },
    8: { pt: "Fontes Termais de Sodere", en: "Sodere Hot Springs", am: "ሶደሬ" },
    9: { pt: "Desfiladeiro de Awash", en: "Awash Gorge", am: "አዋሽ" },
    10: { pt: "Margem do Lago Ziway", en: "Lake Ziway Shore", am: "ዝዋይ" },
    11: { pt: "Encruzilhada de Shashamene", en: "Shashamene Crossroads", am: "ሻሸመኔ" },
    12: { pt: "Píer do Lago Hawassa", en: "Lake Hawassa Pier", am: "ሐዋሳ ሐይቅ" },
    13: { pt: "Ferrovia de Dire Dawa", en: "Dire Dawa Railway", am: "ድሬዳዋ" },
    14: { pt: "Portão de Harar Jugol", en: "Harar Jugol Gate", am: "ጀጎል" },
    15: { pt: "Terras Altas de Jijiga", en: "Jijiga Highlands", am: "ጅግጅጋ" },
    16: { pt: "Mirante de Debre Markos", en: "Debre Markos", am: "ደብረ ማርቆስ" },
    17: { pt: "Cataratas do Nilo Azul", en: "Blue Nile Falls", am: "ጢስ አባይ" },
    18: { pt: "Alameda de Bahir Dar", en: "Bahir Dar Palm Boulevard", am: "ባሕር ዳር" },
    19: { pt: "Península de Zege", en: "Zege Peninsula", am: "ዘጌ" },
    20: { pt: "Ponte de Tis Abay", en: "Tis Abay Bridge", am: "አባይ ድልድይ" },
    21: { pt: "Porto de Gorgora", en: "Gorgora Harbor", am: "ጎርጎራ" },
    22: { pt: "Cidadela de Fasil Ghebbi", en: "Fasil Ghebbi Citadel", am: "ፋሲል ግቢ" },
    23: { pt: "Debre Berhan Selassie", en: "Debre Berhan Selassie", am: "ደብረ ብርሃን" },
    24: { pt: "Piazza de Gondar", en: "Gondar Piazza", am: "ጎንደር ፒያሳ" },
    25: { pt: "Portal Alto de Debark", en: "Debark Highland Gate", am: "ደባርቅ" },
    26: { pt: "Serra de Dessie", en: "Dessie Ridge", am: "ደሴ" },
    27: { pt: "Vale de Kombolcha", en: "Kombolcha Valley", am: "ኮምቦልቻ" },
    28: { pt: "Passo de Woldia", en: "Woldia Pass", am: "ወልዲያ" },
    29: { pt: "Santuário de Lalibela", en: "Lalibela Sanctuary", am: "ላሊበላ" },
    30: { pt: "Pico Monte Asheton", en: "Mount Asheton Peak", am: "አሸተን" },
    31: { pt: "Escarpa do Simien", en: "Simien Escarpment", am: "ሰሜን ተራሮች" },
    32: { pt: "Cume Memorial de Adwa", en: "Adwa Memorial Ridge", am: "ዓድዋ" },
    33: { pt: "Campo das Estelas de Axum", en: "Axum Stelae Field", am: "አክሱም" }
  };

  let selectedCityId = null;

  function injectCSS() {
    if (document.getElementById("w5-eth-map-css")) return;
    const st = document.createElement("style");
    st.id = "w5-eth-map-css";
    st.textContent = `
.emap-top{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:linear-gradient(135deg,#074d31,#0b6b45 64%,#0e5638);color:#fff;border-radius:20px;padding:14px 18px;border-bottom:4px solid var(--gold);margin-bottom:14px}
.emap-top-l{display:flex;align-items:center;gap:13px;min-width:0;flex:1 1 320px}
.emap-top .mascot-badge{width:54px;height:54px;border-radius:14px;padding:2px;box-shadow:0 6px 14px rgba(0,0,0,.22)}
.emap-top-info{min-width:0;flex:1}
.emap-greet-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.emap-greet-row strong{font-size:15px}
.emap-audio-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:99px;border:1px solid rgba(255,255,255,.32);background:rgba(255,255,255,.13);color:#fff;font-size:12px;font-weight:700;cursor:pointer}
.emap-audio-pill:hover{background:rgba(255,255,255,.22)}
.emap-audio-pill svg{width:13px;height:13px;fill:currentColor}
.emap-dest-line{font-size:13px;opacity:.92;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.emap-prog-wrap{display:flex;align-items:center;gap:10px;margin-top:7px;max-width:440px}
.emap-prog-wrap .prog{flex:1;height:8px;margin:0;background:rgba(255,255,255,.2)}
.emap-prog-wrap b{font-size:12px;white-space:nowrap}
.emap-top-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.emap-top-r .btn.y{min-height:42px;padding:8px 16px;font-size:14.5px}
.emap-top-r .ftag{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.3);min-height:38px}
.emap-top-r .ftag[aria-pressed=true]{background:var(--gold);color:#1d1600;border-color:var(--gold)}

.emap-grid{display:grid;grid-template-columns:minmax(0,1.22fr) minmax(300px,.92fr);gap:16px;align-items:start}
@media(max-width:860px){.emap-grid{grid-template-columns:minmax(0,1fr)}}

.emap-board{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:14px;overflow:hidden}
.emap-board-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;padding:0 4px}
.emap-board-hdr h2{margin:0;font-size:16px;letter-spacing:-.01em}
.emap-kicker{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--gd)}
.emap-svg-box{background:light-dark(#f6f1e4,#101916);border:1.5px solid var(--line);border-radius:16px;overflow:hidden;position:relative}
#eth-map-svg{width:100%;height:auto;display:block;user-select:none}
.emap-city-g{cursor:pointer;outline:none}
.emap-city-g:focus-visible .emap-hit-ring{stroke:var(--gold);stroke-width:3;opacity:1}
.emap-city-g .emap-lbl-bg{fill:light-dark(rgba(255,252,245,.92),rgba(16,25,22,.9));stroke:light-dark(rgba(11,107,69,.18),rgba(255,255,255,.12));stroke-width:1}
.emap-city-g.sel .emap-lbl-bg{stroke:var(--gold);stroke-width:1.6}
.emap-city-g .emap-lbl-name{font:700 11px Lexend,sans-serif;fill:light-dark(#13211b,#eef5f0)}
.emap-city-g.locked .emap-lbl-name{fill:light-dark(#5f6d66,#8fa096)}
.emap-city-g .emap-lbl-am{font:600 10px var(--am);fill:light-dark(#5d6a62,#9db0a5)}
@keyframes emapPulse{0%{transform:scale(1);opacity:.72}70%{transform:scale(1.68);opacity:0}100%{transform:scale(1.68);opacity:0}}
.emap-pulse{transform-box:fill-box;transform-origin:center;animation:emapPulse 2.3s cubic-bezier(.2,0,.2,1) infinite}

.emap-legend{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:10px;padding:0 4px;font-size:12px;color:var(--mut)}
.emap-leg-items{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.emap-leg-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:middle}

.emap-strip{display:flex;gap:6px;overflow-x:auto;padding:10px 2px 2px;scrollbar-width:thin}
.emap-pill{flex:none;display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:99px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
.emap-pill[aria-selected=true]{background:var(--g);color:#fff;border-color:var(--g)}
.emap-pill.done{border-color:var(--gold)}
.emap-pill.locked{opacity:.66}

.emap-panel{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:14px}
.emap-panel-head{display:flex;flex-direction:column;gap:4px;padding-bottom:12px;border-bottom:1.5px solid var(--line)}
.emap-panel-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--gd)}
.emap-panel-title{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap}
.emap-panel-title h3{margin:0;font-size:21px;letter-spacing:-.015em}
.emap-panel-title .am{font-size:19px;color:var(--gd)}
.emap-panel-desc{margin:2px 0 0;font-size:13.5px;color:var(--mut);line-height:1.45}

.emap-spine{position:relative;display:flex;flex-direction:column;gap:10px;padding-left:14px}
.emap-spine::before{content:"";position:absolute;left:28px;top:24px;bottom:24px;width:2px;background:var(--line)}
.emap-stop{position:relative;display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:16px;border:2px solid var(--line);border-bottom-width:4px;background:var(--bg);color:var(--ink);text-decoration:none;text-align:left;width:100%;transition:transform .15s,border-color .15s,box-shadow .15s}
a.emap-stop:hover{transform:translateY(-1px);border-color:var(--gd);box-shadow:0 5px 14px rgba(0,0,0,.06)}
.emap-stop.cur{border-color:var(--g);background:var(--soft);box-shadow:0 0 0 3px rgba(11,107,69,.14)}
.emap-stop.done{border-color:var(--gold);background:var(--warm)}
.emap-stop.locked{opacity:.62;border-style:dashed;cursor:not-allowed}
.emap-node{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;font-weight:800;z-index:1;background:var(--card);border:2px solid var(--line);color:var(--ink)}
.emap-stop.open .emap-node{background:var(--g);border-color:var(--g);color:#fff}
.emap-stop.cur .emap-node{background:var(--g);border-color:var(--g);color:#fff;box-shadow:0 0 0 4px rgba(242,183,5,.35)}
.emap-stop.done .emap-node{background:var(--gold);border-color:#b38700;color:#1d1600}
.emap-stop-info{min-width:0;flex:1}
.emap-stop-place{font-size:11.5px;font-weight:800;color:var(--gd);display:flex;align-items:center;gap:6px}
.emap-stop.locked .emap-stop-place{color:var(--mut)}
.emap-stop-title{font-size:14.5px;font-weight:700;line-height:1.25;margin-top:1px}
.emap-stop-meta{font-size:12px;color:var(--mut);margin-top:2px}
.emap-stop-act{flex:none;font-size:12px;font-weight:800;padding:4px 9px;border-radius:99px;background:var(--g);color:#fff}
.emap-stop.done .emap-stop-act{background:rgba(179,135,0,.16);color:var(--gold-ink)}
.emap-stop.open .emap-stop-act{background:var(--soft);color:var(--gd)}

.emap-panel-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1.5px solid var(--line)}
.emap-panel-foot .ib{min-height:36px;padding:5px 10px;font-size:12.5px}
.emap-side{display:flex;flex-direction:column;gap:14px}
.emap-av-card{display:flex;align-items:center;gap:12px;padding:13px 16px;border-radius:20px;border:2px solid var(--gold);background:linear-gradient(135deg,var(--warm),var(--soft));text-decoration:none;color:var(--ink);transition:transform .16s,box-shadow .16s}
.emap-av-card:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.08)}
.emap-av-mini{width:50px;height:50px;border-radius:50%;overflow:hidden;border:2.5px solid var(--gold);background:var(--bg);flex:none;display:grid;place-items:center}
.emap-av-mini svg{width:52px!important;height:52px!important;display:block}
.emap-av-cta{margin-left:auto;font-size:13px;font-weight:800;color:var(--gd);white-space:nowrap}

@media(max-width:520px){
  .emap-top{padding:12px 13px}
  .emap-top-r{width:100%}
  .emap-top-r .btn.y{flex:1;text-align:center}
  .emap-panel{padding:14px}
}
`;
    document.head.appendChild(st);
  }

  function esc(s) {
    return window.UniLingo ? window.UniLingo.esc(s) : String(s || "");
  }

  function cityState(u, curL, U) {
    const done = U.state.done || {};
    const total = u.lessons.length;
    const uDone = u.lessons.filter((l) => !!done[l.num]).length;
    const firstNum = u.lessons[0] ? u.lessons[0].num : 1;
    const unlocked = u.lessons.some((l) => U.isUnlocked(l.num));
    const isCurrent = u.lessons.some((l) => l.num === curL);
    const completed = total > 0 && uDone === total;
    return { total, uDone, firstNum, unlocked, isCurrent, completed };
  }

  function labelBoxGeom(c, pt) {
    const title = pt ? c.name_pt : c.name_en;
    const w = Math.max(82, Math.round(title.length * 6.5) + 18);
    const h = 30;
    let bx = c.x + c.lx;
    if (c.anchor === "end") bx -= w;
    else if (c.anchor === "middle") bx -= w / 2;
    let by = c.y + c.ly - 15;
    bx = Math.max(8, Math.min(632 - w, bx));
    by = Math.max(8, Math.min(492 - h, by));
    const tx = bx + w / 2;
    return { bx, by, w, h, tx, title };
  }

  function renderMapSVG(units33, curL, U) {
    const pt = U.lang() === "pt";
    const states = {};
    units33.forEach((u, idx) => {
      const c = CITIES[idx];
      if (c) states[c.id] = cityState(u, curL, U);
    });

    // Smooth curved connections between cities 1 -> 8
    const routePaths = CITIES.slice(0, -1).map((from, i) => {
      const to = CITIES[i + 1];
      const mx = (from.x + to.x) / 2;
      const my = (from.y + to.y) / 2 + (i % 2 === 0 ? -18 : 18);
      const stFrom = states[from.id] || {};
      const stTo = states[to.id] || {};
      let stroke = "#9aa79f";
      let dash = 'stroke-dasharray="5 6" opacity="0.45"';
      let width = 2.4;
      if (stFrom.completed && stTo.unlocked) {
        stroke = "#d99b00";
        dash = 'opacity="0.92"';
        width = 3.2;
      } else if (stTo.unlocked) {
        stroke = "#0b6b45";
        dash = 'opacity="0.88"';
        width = 3;
      }
      return `<path d="M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${dash}/>`;
    }).join("");

    const markers = CITIES.map((c) => {
      const st = states[c.id] || { unlocked: false, completed: false, isCurrent: false };
      const isSel = c.id === selectedCityId;
      const gCls = [
        "emap-city-g",
        isSel ? "sel" : "",
        st.completed ? "done" : st.isCurrent ? "cur" : st.unlocked ? "open" : "locked"
      ]
        .filter(Boolean)
        .join(" ");

      const fill = st.completed
        ? "#d99b00"
        : st.isCurrent
        ? "#0b6b45"
        : st.unlocked
        ? "#ffffff"
        : "#cbd3ce";
      const stroke = st.completed
        ? "#9a6c00"
        : st.isCurrent || st.unlocked
        ? "#0b6b45"
        : "#7e8c84";
      const numFill = st.completed ? "#1d1600" : st.isCurrent ? "#fff" : "#0b6b45";

      const geom = labelBoxGeom(c, pt);
      const pulse = st.isCurrent
        ? `<circle class="emap-pulse" cx="${c.x}" cy="${c.y}" r="14" fill="rgba(11,107,69,0.28)" stroke="#0b6b45" stroke-width="1.5"/>`
        : "";
      const selRing = isSel
        ? `<circle cx="${c.x}" cy="${c.y}" r="17" fill="none" stroke="#f2b705" stroke-width="2.6"/>`
        : "";
      const iconInside = st.completed
        ? `<path d="M ${c.x - 4.5} ${c.y + 0.5} l 3 3 l 6 -6.5" fill="none" stroke="#1d1600" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`
        : st.unlocked
        ? `<text x="${c.x}" y="${c.y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${numFill}" style="font-family:Lexend,sans-serif">${c.id}</text>`
        : `<path d="M ${c.x - 3.5} ${c.y - 1} v -2 a 3.5 3.5 0 0 1 7 0 v 2 m -5 0 h 6.5 a 1 1 0 0 1 1 1 v 4 a 1 1 0 0 1 -1 1 h -6.5 a 1 1 0 0 1 -1 -1 v -4 a 1 1 0 0 1 1 -1 z" fill="none" stroke="#4f5b54" stroke-width="1.35"/>`;

      return `<g class="${gCls}" role="button" tabindex="0" data-map-city="${c.id}" aria-label="${esc(geom.title)} (${c.am})">
        ${pulse}
        ${selRing}
        <circle class="emap-hit-ring" cx="${c.x}" cy="${c.y}" r="19" fill="transparent" opacity="0"/>
        <circle cx="${c.x}" cy="${c.y}" r="12" fill="${fill}" stroke="${stroke}" stroke-width="2.4"/>
        ${iconInside}
        <g pointer-events="none">
          <rect class="emap-lbl-bg" x="${geom.bx}" y="${geom.by}" width="${geom.w}" height="${geom.h}" rx="7"/>
          <text class="emap-lbl-name" x="${geom.tx}" y="${geom.by + 13}" text-anchor="middle">${esc(geom.title)}</text>
          <text class="emap-lbl-am" x="${geom.tx}" y="${geom.by + 25}" text-anchor="middle">${c.am}</text>
        </g>
      </g>`;
    }).join("");

    // Editorial Map of Ethiopia silhouette, highlands contour, Lake Tana, Blue Nile & Rift Lakes
    return `<svg id="eth-map-svg" viewBox="0 0 640 500" role="img" aria-label="${pt ? "Mapa Interativo da Etiópia" : "Interactive Map of Ethiopia"}">
      <defs>
        <linearGradient id="ethLand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e3eadf"/>
          <stop offset="55%" stop-color="#d5e2d0"/>
          <stop offset="100%" stop-color="#c8dac2"/>
        </linearGradient>
        <linearGradient id="ethHighland" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b6b45" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#d99b00" stop-opacity="0.09"/>
        </linearGradient>
        <pattern id="ethGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(11,107,69,0.06)" stroke-width="1"/>
        </pattern>
      </defs>

      <rect x="0" y="0" width="640" height="500" fill="url(#ethGrid)"/>

      <!-- Subtle latitude/longitude ticks -->
      <g font-size="9" fill="rgba(90,105,96,0.55)" style="font-family:Lexend,sans-serif">
        <text x="12" y="96">14°N</text>
        <text x="12" y="256">9°N</text>
        <text x="12" y="406">5°N</text>
        <text x="195" y="490">38°E</text>
        <text x="405" y="490">42°E</text>
      </g>

      <!-- Minimalist Compass Rose -->
      <g transform="translate(572, 62)" opacity="0.58">
        <circle cx="0" cy="0" r="22" fill="none" stroke="#0b6b45" stroke-width="1" stroke-dasharray="2 3"/>
        <path d="M 0 -17 L 3.5 -3.5 L 17 0 L 3.5 3.5 L 0 17 L -3.5 3.5 L -17 0 L -3.5 -3.5 Z" fill="none" stroke="#0b6b45" stroke-width="1.2"/>
        <path d="M 0 -17 L 3.5 -3.5 L 0 0 Z" fill="#0b6b45"/>
        <text x="0" y="-25" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0b6b45" style="font-family:Lexend,sans-serif">N · ሰሜን</text>
      </g>

      <!-- Geographically Faithful Ethiopia Silhouette -->
      <path d="M 206 54
        L 238 42 L 274 44 L 306 56 L 336 84 L 368 134 L 404 166
        L 426 196 L 456 206 L 516 244 L 584 282 L 600 296 L 560 326
        L 504 352 L 456 368 L 402 418 L 352 440 L 298 426 L 260 448
        L 220 434 L 174 448 L 136 420 L 122 372 L 96 340 L 68 292
        L 92 262 L 106 230 L 128 214 L 132 172 L 154 134 L 174 96 Z"
        fill="url(#ethLand)" stroke="#0b6b45" stroke-width="2.2" stroke-linejoin="round"/>

      <!-- Highland elevation plateau contours -->
      <path d="M 190 96 C 230 70, 298 84, 316 144 C 330 190, 326 266, 286 308 C 246 350, 178 338, 162 282 C 148 228, 152 126, 190 96 Z"
        fill="url(#ethHighland)" stroke="#0b6b45" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="4 4"/>
      <path d="M 218 132 C 254 114, 290 132, 298 176 C 304 218, 284 274, 248 286 C 214 298, 184 260, 182 214 C 180 172, 192 146, 218 132 Z"
        fill="none" stroke="#0b6b45" stroke-width="0.9" stroke-opacity="0.18"/>

      <!-- Blue Nile (Abay) & Awash River Hints -->
      <path d="M 198 148 C 218 172, 232 204, 206 226 C 180 246, 138 232, 114 216"
        fill="none" stroke="#3f87a6" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      <!-- Lake Tana -->
      <ellipse cx="196" cy="144" rx="14" ry="18" transform="rotate(-10 196 144)" fill="#7bb6cc" stroke="#3f87a6" stroke-width="1.2" opacity="0.88"/>
      <!-- Rift Valley Lakes -->
      <ellipse cx="268" cy="306" rx="5.5" ry="9" transform="rotate(14 268 306)" fill="#7bb6cc" opacity="0.72"/>
      <ellipse cx="250" cy="340" rx="5" ry="8" transform="rotate(18 250 340)" fill="#7bb6cc" opacity="0.78"/>
      <ellipse cx="212" cy="378" rx="6" ry="12" transform="rotate(20 212 378)" fill="#7bb6cc" opacity="0.65"/>

      <!-- Country watermark -->
      <text x="456" y="314" text-anchor="middle" font-size="14" font-weight="800" fill="rgba(11,107,69,0.22)" letter-spacing="3" style="font-family:Lexend,sans-serif">ETHIOPIA</text>
      <text x="456" y="331" text-anchor="middle" font-size="13" fill="rgba(11,107,69,0.26)" style="font-family:var(--am)">ኢትዮጵያ</text>

      <!-- Route Connections + Interactive City Nodes -->
      ${routePaths}
      ${markers}
    </svg>`;
  }

  function lockSvg() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
  }

  function renderPanel(units33, curL, U) {
    const pt = U.lang() === "pt";
    const city = CITIES.find((c) => c.id === selectedCityId) || CITIES[0];
    const u = units33.find((x) => x.id === city.id) || units33[0];
    const st = cityState(u, curL, U);
    const done = U.state.done || {};

    const stopsHtml = u.lessons
      .map((l) => {
        const d = done[l.num];
        const open = U.isUnlocked(l.num);
        const isCur = l.num === curL;
        const cls = d ? "done" : isCur ? "cur" : open ? "open" : "locked";
        const stopMeta = STOP_META[l.num] || { pt: `Etapa ${l.num}`, en: `Stop ${l.num}`, am: "" };
        const placeName = pt ? stopMeta.pt : stopMeta.en;
        const scoreTxt = d ? (d.total ? `${d.score}/${d.total}` : `${d.score}/8`) : "";
        const nodeBadge = d ? "✓" : open ? l.num : lockSvg();
        const subLine = d
          ? `${U.t("doneL")} · ${scoreTxt}`
          : open
          ? esc(pt ? l.meta_pt : l.meta_en)
          : pt
          ? `Visite ${((STOP_META[l.num - 1] && STOP_META[l.num - 1].pt) || `a Lição ${l.num - 1}`)} primeiro`
          : `Visit ${((STOP_META[l.num - 1] && STOP_META[l.num - 1].en) || `Lesson ${l.num - 1}`)} first`;
        const actionPill = d
          ? pt
            ? "Revisar"
            : "Review"
          : isCur
          ? pt
            ? "Começar →"
            : "Start →"
          : open
          ? pt
            ? "Abrir"
            : "Open"
          : "";

        const content = `<span class="emap-node">${nodeBadge}</span>
          <span class="emap-stop-info">
            <span class="emap-stop-place">${esc(placeName)} ${stopMeta.am ? `<span class="am" style="font-weight:400;opacity:.78">· ${stopMeta.am}</span>` : ""}</span>
            <span class="emap-stop-title" style="display:block">${l.num}. ${esc(pt ? l.pt : l.en)}</span>
            <span class="emap-stop-meta" style="display:block">${subLine}</span>
          </span>
          ${actionPill ? `<span class="emap-stop-act">${actionPill}</span>` : ""}`;

        return open
          ? `<a href="${l.href}" class="emap-stop ${cls}">${content}</a>`
          : `<button type="button" class="emap-stop ${cls}" data-path-lock="${l.num}">${content}</button>`;
      })
      .join("");

    const pct = Math.round((st.uDone / Math.max(1, st.total)) * 100);
    return `<aside class="emap-panel" aria-live="polite">
      <div class="emap-panel-head">
        <div class="emap-panel-meta">
          <span>${pt ? `Cidade ${city.id} de 8 · ${city.tag_pt}` : `City ${city.id} of 8 · ${city.tag_en}`}</span>
          <span>${city.elev} · ${st.uDone}/${st.total}</span>
        </div>
        <div class="emap-panel-title">
          <h3>${esc(pt ? city.name_pt : city.name_en)}</h3>
          <span class="am">${city.am}</span>
        </div>
        <p class="emap-panel-desc">${esc(pt ? city.desc_pt : city.desc_en)}</p>
        <div class="prog" style="margin-top:8px;height:7px"><i style="width:${Math.max(pct, st.unlocked ? 8 : 2)}%"></i></div>
      </div>

      <div class="emap-spine">${stopsHtml}</div>

      <div class="emap-panel-foot">
        <div style="display:flex;gap:6px">
          <button class="ib" type="button" data-city-nav="${city.id - 1}" ${city.id <= 1 ? "disabled" : ""}>← ${pt ? "Anterior" : "Prev City"}</button>
          <button class="ib" type="button" data-city-nav="${city.id + 1}" ${city.id >= 8 ? "disabled" : ""}>${pt ? "Próxima" : "Next City"} →</button>
        </div>
        <a class="ib" href="#curso">${pt ? "Ver 33 lições" : "All 33"}</a>
      </div>
    </aside>`;
  }

  function renderHome() {
    const U = window.UniLingo;
    if (!U) return "";
    injectCSS();

    const pt = U.lang() === "pt";
    const units33 = U.COURSE33_UNITS || [];
    const curL = U.currentLesson();
    const doneCount = typeof U.countCompleted33 === "function" ? U.countCompleted33() : 0;
    const pct = Math.round((doneCount / 33) * 100);

    // Ensure a valid selected city matching current progress on initial load
    if (!selectedCityId || !CITIES.some((c) => c.id === selectedCityId)) {
      const activeUnit = units33.find((u) => u.lessons.some((l) => l.num === curL));
      selectedCityId = activeUnit ? activeUnit.id : 1;
    }

    const curUnit = units33.find((u) => u.lessons.some((l) => l.num === curL)) || units33[0];
    const curCity = CITIES.find((c) => curUnit && c.id === curUnit.id) || CITIES[0];
    const curStop = STOP_META[curL] || { pt: `Lição ${curL}`, en: `Lesson ${curL}` };
    const curPlace = pt ? curStop.pt : curStop.en;
    const curCityName = pt ? curCity.name_pt : curCity.name_en;

    const stripHtml = CITIES.map((c) => {
      const u = units33.find((x) => x.id === c.id);
      const st = u ? cityState(u, curL, U) : { completed: false, unlocked: false };
      const cls = ["emap-pill", st.completed ? "done" : "", !st.unlocked ? "locked" : ""].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" data-map-city="${c.id}" aria-selected="${c.id === selectedCityId}">
        <span>${c.id}. ${esc(pt ? c.name_pt : c.name_en)}</span>
      </button>`;
    }).join("");

    const av = window.UniLingoAvatars;
    const rw = window.UniLingoRewards && window.UniLingoRewards.getState ? window.UniLingoRewards.getState() : { coins: 0 };
    const avProf = av && av.getProfile ? av.getProfile() : null;
    const avCatalog = av && Array.isArray(av.CATALOG) ? av.CATALOG : [];
    const avTotal = avCatalog.length || 18;
    const avUnlocked = avCatalog.length
      ? avCatalog.filter((it) => it.cost === 0 || (avProf && Array.isArray(avProf.unlocked) && avProf.unlocked.includes(it.alias === "none" ? "none" : it.id))).length
      : (avProf ? avProf.unlocked.length : 4);
    const avCardHtml = av
      ? `<a href="#avatar" class="emap-av-card">
          <span class="emap-av-mini">${av.renderMini(50)}</span>
          <div style="min-width:0;flex:1">
            <div style="font-weight:800;font-size:14.5px;line-height:1.25">${pt ? "Estúdio de Avatar · Tibeb" : "Ethiopian Avatar Studio"}</div>
            <div class="small mut" style="margin-top:2px">${rw.coins} ${pt ? "Moedas" : "Coins"} · ${avUnlocked}/${avTotal} ${pt ? "trajes" : "items"}</div>
          </div>
          <span class="emap-av-cta">${pt ? "Vestir →" : "Style →"}</span>
        </a>`
      : "";

    return `<section class="emap-top">
      <div class="emap-top-l">
        <div class="mascot-badge"><img id="mascot-img" src="${U.MASCOT_SRC}" alt="Anbessa — UniLingo" data-mascot-slot="mascot-anbessa.jpg"></div>
        <div class="emap-top-info">
          <div class="emap-greet-row">
            <strong>${U.t("hi")} · <span class="am">ሰላም</span></strong>
            <button class="emap-audio-pill" type="button" data-a="play" data-id="g01">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              <span>${pt ? "Ouvir" : "Hear"}</span>
            </button>
          </div>
          <div class="emap-dest-line">
            ${pt ? "Destino atual:" : "Current stop:"} <b>${esc(curPlace)}</b> · ${esc(curCityName)} (${curL}/33)
          </div>
          <div class="emap-prog-wrap">
            <div class="prog"><i style="width:${Math.max(pct, 3)}%"></i></div>
            <b>${doneCount}/33 · ${pct}%</b>
          </div>
        </div>
      </div>
      <div class="emap-top-r">
        <a class="btn y" href="${U.lessonHref(curL)}">${pt ? `Ir para Parada ${curL}` : `Continue · Stop ${curL}`} →</a>
        <button class="ftag" type="button" id="home-unlock-toggle" aria-pressed="${!!U.state.unlockAll}">
          ${U.state.unlockAll ? U.t("unlockAllOn") : U.t("unlockAllOff")}
        </button>
      </div>
    </section>

    <div class="emap-grid">
      <div class="emap-board">
        <div class="emap-board-hdr">
          <div>
            <div class="emap-kicker">${pt ? "Roteiro Etiópia · Cidade a Cidade" : "Ethiopia Route · City by City"}</div>
            <h2>${pt ? "Mapa da Jornada em Amárico" : "Amharic Expedition Map"}</h2>
          </div>
          <a class="ib" style="min-height:34px;padding:4px 10px;font-size:12px" href="#ferramentas">${U.t("nTools")} →</a>
        </div>
        <div class="emap-svg-box">${renderMapSVG(units33, curL, U)}</div>
        <div class="emap-legend">
          <div class="emap-leg-items">
            <span><i class="emap-leg-dot" style="background:#0b6b45"></i>${pt ? "Atual" : "Current"}</span>
            <span><i class="emap-leg-dot" style="background:#d99b00"></i>${pt ? "Concluída" : "Visited"}</span>
            <span><i class="emap-leg-dot" style="background:#b9c4bd"></i>${pt ? "Bloqueada" : "Locked"}</span>
          </div>
          <span>${pt ? "Toque em uma cidade para ver as lições" : "Select a city to view its lessons"}</span>
        </div>
        <div class="emap-strip" role="tablist" aria-label="${pt ? "Cidades da Etiópia" : "Cities of Ethiopia"}">${stripHtml}</div>
      </div>

      <div class="emap-side">
        ${renderPanel(units33, curL, U)}
        ${avCardHtml}
      </div>
    </div>`;
  }

  function initHome(root) {
    const U = window.UniLingo;
    if (!U) return;
    const scope = root || document;
    const pt = U.lang() === "pt";

    const selectCity = (cid) => {
      const n = Math.max(1, Math.min(8, Number(cid) || 1));
      if (selectedCityId !== n) {
        selectedCityId = n;
        U.route();
      }
    };

    scope.querySelectorAll("[data-map-city]").forEach((el) => {
      el.addEventListener("click", () => selectCity(el.dataset.mapCity));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCity(el.dataset.mapCity);
        }
      });
    });

    scope.querySelectorAll("[data-city-nav]").forEach((btn) => {
      btn.addEventListener("click", () => selectCity(btn.dataset.cityNav));
    });

    const b = scope.querySelector("#home-unlock-toggle");
    if (b) {
      b.onclick = () => {
        U.state.unlockAll = !U.state.unlockAll;
        U.save();
        U.toast(U.state.unlockAll ? U.t("unlockAllOn") : U.t("unlockAllOff"));
        U.route();
      };
    }

    scope.querySelectorAll("[data-path-lock]").forEach((btn) => {
      btn.onclick = () => {
        const n = +btn.dataset.pathLock;
        const prevMeta = STOP_META[n - 1];
        const prevName = prevMeta ? (pt ? prevMeta.pt : prevMeta.en) : pt ? `Lição ${n - 1}` : `Lesson ${n - 1}`;
        U.toast(
          pt
            ? `Conclua "${prevName}" (Lição ${n - 1}) para desbloquear — ou ative o Modo Livre.`
            : `Finish "${prevName}" (Lesson ${n - 1}) to unlock — or toggle Free Explore.`
        );
      };
    });
  }

  window.UniLingoMap = {
    renderHome,
    initHome,
    CITIES,
    STOP_META
  };
})();
