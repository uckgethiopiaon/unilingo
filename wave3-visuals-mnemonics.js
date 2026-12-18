(() => {
  "use strict";

  const getU = () => window.UniLingo;

  // 12+ flat-vector inline SVG emblems in Ethiopian Green (#0b6b45), Gold (#f2b705), Red (#d7263d)
  const SVG_EMBLEMS = {
    jebena: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff9e6"/><path d="M27 12h10l-2 6h-6z" fill="#0b6b45"/><path d="M29 18h6v6c7 3 11 9 11 16 0 7-6 12-14 12s-14-5-14-12c0-7 4-13 11-16v-6z" fill="#14211a"/><path d="M44 26c6 0 9 4 9 9s-3 8-8 8" fill="none" stroke="#d7263d" stroke-width="3.5" stroke-linecap="round"/><path d="M21 28l-7-5" stroke="#f2b705" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="40" r="4" fill="#f2b705"/></svg>`,
    sunrise: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#e7f3ec"/><path d="M12 44h40" stroke="#0b6b45" stroke-width="4" stroke-linecap="round"/><path d="M20 44a12 12 0 0 1 24 0z" fill="#f2b705"/><path d="M32 16v8M17 23l5 5M47 23l-5 5M12 36h6M46 36h6" stroke="#d7263d" stroke-width="3" stroke-linecap="round"/></svg>`,
    lion: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff9e6"/><circle cx="32" cy="33" r="18" fill="#d99b00"/><circle cx="32" cy="34" r="12" fill="#f2b705"/><circle cx="22" cy="21" r="4.5" fill="#d99b00"/><circle cx="42" cy="21" r="4.5" fill="#d99b00"/><circle cx="27" cy="32" r="2" fill="#14211a"/><circle cx="37" cy="32" r="2" fill="#14211a"/><path d="M29 38l3 3 3-3" fill="none" stroke="#14211a" stroke-width="2.5" stroke-linecap="round"/><path d="M24 14l4 4 4-5 4 5 4-4v5H24z" fill="#0b6b45"/></svg>`,
    bible: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#e7f3ec"/><path d="M14 18c6-3 13-2 18 2 5-4 12-5 18-2v28c-6-3-13-2-18 2-5-4-12-5-18-2z" fill="#fff" stroke="#0b6b45" stroke-width="3" stroke-linejoin="round"/><path d="M32 20v28" stroke="#0b6b45" stroke-width="2.5"/><path d="M20 26h7M20 33h7M37 26h7M37 33h7" stroke="#f2b705" stroke-width="2.8" stroke-linecap="round"/><circle cx="48" cy="18" r="5" fill="#d7263d"/></svg>`,
    torch: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff9e6"/><path d="M28 30h8l-2 22h-4z" fill="#0b6b45"/><path d="M24 27h16l-2 5H26z" fill="#f2b705"/><path d="M32 10c6 5 8 10 5 15-2 3-8 3-10 0-3-5-1-10 5-15z" fill="#d7263d"/><path d="M32 16c3 3 4 6 2 9-1 1.5-3 1.5-4 0-2-3-1-6 2-9z" fill="#f2b705"/></svg>`,
    crown: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff9e6"/><path d="M12 44L16 22l10 10 6-14 6 14 10-10 4 22z" fill="#f2b705" stroke="#0b6b45" stroke-width="2.5" stroke-linejoin="round"/><rect x="14" y="44" width="36" height="6" rx="3" fill="#0b6b45"/><circle cx="32" cy="16" r="3" fill="#d7263d"/><circle cx="16" cy="20" r="2.5" fill="#d7263d"/><circle cx="48" cy="20" r="2.5" fill="#d7263d"/></svg>`,
    harp: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#e7f3ec"/><path d="M18 16h28v5H18z" fill="#0b6b45"/><path d="M21 21v20M43 21v20" stroke="#0b6b45" stroke-width="3.5"/><rect x="18" y="38" width="28" height="14" rx="4" fill="#d99b00"/><path d="M27 21v17M32 21v17M37 21v17" stroke="#f2b705" stroke-width="2"/></svg>`,
    palette: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff9e6"/><path d="M32 13c11 0 19 8 19 18 0 5-3 8-7 8-3 0-4 2-3 5 1 4-2 7-7 7-12 0-21-9-21-20s9-18 19-18z" fill="#fff" stroke="#0b6b45" stroke-width="3"/><circle cx="24" cy="26" r="3.5" fill="#d7263d"/><circle cx="33" cy="22" r="3.5" fill="#f2b705"/><circle cx="41" cy="28" r="3.5" fill="#0b6b45"/><circle cx="23" cy="36" r="3.5" fill="#0e7e52"/></svg>`,
    city: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#e7f3ec"/><rect x="13" y="28" width="11" height="22" rx="2" fill="#0b6b45"/><rect x="26" y="16" width="13" height="34" rx="2" fill="#0e7e52"/><rect x="41" y="24" width="10" height="26" rx="2" fill="#d99b00"/><path d="M30 22h5M30 28h5M30 34h5M17 34h3M17 40h3" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="17" r="4" fill="#f2b705"/></svg>`,
    handshake: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#e7f3ec"/><path d="M12 31l10-9 10 8 10-8 10 9-9 10-11-4-11 4z" fill="#f2b705" stroke="#0b6b45" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 35l6 5 6-5" fill="none" stroke="#d7263d" stroke-width="3" stroke-linecap="round"/></svg>`,
    music: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff9e6"/><path d="M26 42V19l20-4v23" fill="none" stroke="#0b6b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="43" r="6" fill="#d7263d"/><circle cx="41" cy="39" r="6" fill="#f2b705"/></svg>`,
    seed: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#e7f3ec"/><path d="M32 50V26" stroke="#0b6b45" stroke-width="3.5" stroke-linecap="round"/><path d="M32 32c-10 0-14-7-14-14 8 0 14 5 14 14z" fill="#0b6b45"/><path d="M32 26c10 0 14-7 14-14-8 0-14 5-14 14z" fill="#f2b705"/><path d="M20 50h24" stroke="#d99b00" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    fidel: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff9e6"/><rect x="14" y="14" width="36" height="36" rx="9" fill="#fff" stroke="#0b6b45" stroke-width="3"/><text x="32" y="40" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="24" fill="#0b6b45">ለ</text><circle cx="46" cy="18" r="5" fill="#d7263d"/></svg>`
  };

  function pickEmblemKey(cardEl) {
    const playBtn = cardEl.querySelector("[data-a='play'][data-id]");
    const id = playBtn ? playBtn.getAttribute("data-id") || "" : "";
    const txt = (cardEl.textContent || "").toLowerCase();

    if (/^(l[1-7]|m[16]|s1)$/.test(id)) return "fidel";
    if (/^p\d+/.test(id)) return id === "p02" ? "seed" : "bible";
    if (/^k\d+|^r\d+/.test(id)) return "seed";
    if (/^g0[12]|^g1[7]|^g2[0-3]/.test(id)) return "sunrise";
    if (/^g/.test(id)) return "handshake";
    if (/^s0[1-9]|^s1[0-5]/.test(id)) {
      if (/café|coffee|buna|ቡና/.test(txt)) return "jebena";
      if (/fé|faith|deus|god|እግዚአብሔር/.test(txt)) return "bible";
      return "seed";
    }
    if (/^h0[1-9]|^h1[0-2]/.test(id)) {
      if (/abebe|bikila|haile|gebrselassie|marathon|olympic|አበበ|ኃይሌ/.test(txt)) return "torch";
      if (/queen|king|empress|menelik|taytu|ezana|lalibela|ንግሥት|ምኒልክ/.test(txt)) return "crown";
      if (/yared|music|hymn|ያሬድ/.test(txt)) return "harp";
      if (/afewerk|art|paint|አፈወርቅ/.test(txt)) return "palette";
      return "lion";
    }
    if (/^c0[1-9]|^c1[0-2]/.test(id)) {
      if (/music|dj|rophnan|teddy|aster|mulatu|ሙዚቃ|ቴዲ|ሮፍናን/.test(txt)) return "music";
      if (/olympic|marathon|gold|barega|tola|dibaba|ሜዳሊያ/.test(txt)) return "torch";
      if (/fashion|kebede|art|ሞዳ/.test(txt)) return "palette";
      if (/addis|city|አዲስ/.test(txt)) return "city";
      return "lion";
    }
    if (/coffee|buna|café|ቡና/.test(txt)) return "jebena";
    if (/bible|god|prayer|church|igreja|oração|bíblia|ጸሎት|እግዚአብሔር/.test(txt)) return "bible";
    if (/peace|hello|selam|olá|ሰላም/.test(txt)) return "sunrise";
    return "lion";
  }

  function injectCardEmblems() {
    const app = document.getElementById("app");
    if (!app) return;
    const cards = app.querySelectorAll(".it:not([data-vis-done])");
    cards.forEach(card => {
      card.setAttribute("data-vis-done", "1");
      if (card.closest(".mn-wrap") || card.closest(".fd-wrap")) return;
      if (card.querySelector(".vis-emblem")) return;
      const key = pickEmblemKey(card);
      const badge = document.createElement("div");
      badge.className = "vis-emblem";
      badge.innerHTML = SVG_EMBLEMS[key] || SVG_EMBLEMS.lion;
      card.insertBefore(badge, card.firstChild);
    });
  }

  // 10 Trickiest Look-Alike Fidel Pairs & Trios
  const LOOKALIKES = [
    {
      id: "lk1",
      group: ["ለ", "በ", "ሸ"],
      names: ["le", "be", "she"],
      audioIds: ["l1", null, null],
      type: "trio",
      pt: "<b>ለ</b> tem pernas abertas para baixo; <b>በ</b> é um 'U' invertido largo; <b>ሸ</b> tem uma coroa no topo para o som 'sh' (como em <i>chá</i>).",
      en: "<b>ለ</b> (le) has two open legs; <b>በ</b> (be) is a wide arch; <b>ሸ</b> (she) adds a little top bar like a roof for 'sh'.",
      cueSvg: `<svg viewBox="0 0 180 64" aria-hidden="true"><rect x="4" y="6" width="52" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="30" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ለ</text><circle cx="30" cy="49" r="3" fill="#0b6b45"/><rect x="64" y="6" width="52" height="52" rx="12" fill="var(--bg)" stroke="#f2b705" stroke-width="2"/><text x="90" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">በ</text><path d="M77 20h26" stroke="#f2b705" stroke-width="2.5" stroke-linecap="round"/><rect x="124" y="6" width="52" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="150" y="44" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ሸ</text><path d="M138 14h24" stroke="#d7263d" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: "lk2",
      group: ["ሰ", "ሠ"],
      names: ["se", "se (sä)"],
      audioIds: ["s1", null],
      type: "pair",
      pt: "<b>ሰ</b> parece um 'M' largo (o mais comum, de <i>ሰላም</i>); <b>ሠ</b> tem duas pernas quadradas ligadas como um banco.",
      en: "<b>ሰ</b> looks like a wide rounded 'M' (most common, as in <i>ሰላም</i>); <b>ሠ</b> sits like a square two-legged bench.",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ሰ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="103" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ሠ</text></svg>`
    },
    {
      id: "lk3",
      group: ["ተ", "ቸ"],
      names: ["te", "che"],
      audioIds: [null, null],
      type: "pair",
      pt: "<b>ተ</b> tem forma de sinal de mais (+); <b>ቸ</b> coloca um 'boné' no topo para virar som de 'tch' (como <i>ቻው</i>, tchau!).",
      en: "<b>ተ</b> (te) is a plus-shape; <b>ቸ</b> (che) wears a little cap on top to turn into 'ch' (as in <i>ቻው</i>, chow!).",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ተ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="103" y="44" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ቸ</text><circle cx="103" cy="14" r="3" fill="#d7263d"/></svg>`
    },
    {
      id: "lk4",
      group: ["ከ", "ቀ"],
      names: ["ke", "q'e (ejective)"],
      audioIds: [null, null],
      type: "pair",
      pt: "<b>ከ</b> é aberto no meio com ar suave; <b>ቀ</b> tem duas 'bochechas' fechadas em cima — prenda o ar na garganta para o estalo ejetivo k'!",
      en: "<b>ከ</b> (ke) is open with breath; <b>ቀ</b> (q'e) has two closed cheek loops at the top — hold the air for a crisp ejective pop!",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ከ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="103" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ቀ</text><circle cx="94" cy="24" r="2.5" fill="#d7263d"/><circle cx="112" cy="24" r="2.5" fill="#d7263d"/></svg>`
    },
    {
      id: "lk5",
      group: ["ሀ", "ሐ", "ኀ"],
      names: ["ha", "ha (ḥä)", "ha (ḫä)"],
      audioIds: [null, null, null],
      type: "trio",
      pt: "Três irmãos do som 'H': <b>ሀ</b> é um 'U' aberto; <b>ሐ</b> tem duas pontes quadradas; <b>ኀ</b> parece um castiçal de três braços.",
      en: "Three 'H' brothers: <b>ሀ</b> is a simple open U; <b>ሐ</b> has flat twin bridges; <b>ኀ</b> looks like a three-pronged menorah.",
      cueSvg: `<svg viewBox="0 0 180 64" aria-hidden="true"><rect x="4" y="6" width="52" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="30" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ሀ</text><rect x="64" y="6" width="52" height="52" rx="12" fill="var(--bg)" stroke="#f2b705" stroke-width="2"/><text x="90" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ሐ</text><rect x="124" y="6" width="52" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="150" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ኀ</text></svg>`
    },
    {
      id: "lk6",
      group: ["አ", "ዐ"],
      names: ["a", "a (ʿä)"],
      audioIds: [null, null],
      type: "pair",
      pt: "<b>አ</b> tem uma 'asa' aberta à esquerda (de <i>አማርኛ</i>); <b>ዐ</b> é um círculo fechado como um olho (de <i>ዓለም</i>, mundo).",
      en: "<b>አ</b> opens to the left like a wing (as in <i>አማርኛ</i>); <b>ዐ</b> is a closed oval like an eye (as in <i>ዓለም</i>, world).",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">አ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#f2b705" stroke-width="2"/><text x="103" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ዐ</text></svg>`
    },
    {
      id: "lk7",
      group: ["ጸ", "ፀ"],
      names: ["ts'e", "ts'e (ḍä)"],
      audioIds: [null, null],
      type: "pair",
      pt: "Ambos têm o estalo ejetivo 'ts'': <b>ጸ</b> (de <i>ጸሎት</i>, oração) tem haste única com traço horizontal; <b>ፀ</b> (de <i>ፀሐይ</i>, sol) tem dois 'olhos' redondos.",
      en: "Both share the crisp 'ts' ejective pop: <b>ጸ</b> (prayer, <i>ጸሎት</i>) has an intersecting stem; <b>ፀ</b> (sun, <i>ፀሐይ</i>) has two round sun-eyes.",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ጸ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="103" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ፀ</text></svg>`
    },
    {
      id: "lk8",
      group: ["ጠ", "ጨ"],
      names: ["t'e (ejective)", "ch'e (ejective)"],
      audioIds: [null, null],
      type: "pair",
      pt: "<b>ጠ</b> fecha as duas alças como óculos (t' ejetivo); <b>ጨ</b> abre as três pontas para cima como uma coroa (ch' ejetivo).",
      en: "<b>ጠ</b> (t') closes two loops like eyeglasses; <b>ጨ</b> (ch') opens three prongs upward like a crown.",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ጠ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="103" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ጨ</text></svg>`
    },
    {
      id: "lk9",
      group: ["ደ", "ጀ"],
      names: ["de", "je"],
      audioIds: [null, null],
      type: "pair",
      pt: "<b>ደ</b> tem a cabeça lisa e redonda (de <i>ደህና</i>); <b>ጀ</b> acrescenta uma bandeirinha no topo para virar som de 'dj'.",
      en: "<b>ደ</b> (de) has a smooth dome (as in <i>ደህና</i>); <b>ጀ</b> (je) raises a little flag on top to sound like 'j'.",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ደ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="103" y="44" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ጀ</text><circle cx="103" cy="14" r="3" fill="#d7263d"/></svg>`
    },
    {
      id: "lk10",
      group: ["ነ", "ኘ"],
      names: ["ne", "gne / nye"],
      audioIds: [null, null],
      type: "pair",
      pt: "<b>ነ</b> é um 'L' arredondado (N); <b>ኘ</b> ganha um chapéu horizontal no topo e vira 'nh' (como em <i>ነኝ</i>, nânh).",
      en: "<b>ነ</b> (ne) is a clean rounded L; <b>ኘ</b> (nye) adds a horizontal hat on top to become 'ny' (as in <i>ነኝ</i>, nuny).",
      cueSvg: `<svg viewBox="0 0 140 64" aria-hidden="true"><rect x="10" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#0b6b45" stroke-width="2"/><text x="37" y="42" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ነ</text><rect x="76" y="6" width="54" height="52" rx="12" fill="var(--bg)" stroke="#d7263d" stroke-width="2"/><text x="103" y="44" text-anchor="middle" font-family="Noto Sans Ethiopic,serif" font-weight="700" font-size="30" fill="var(--ink)">ኘ</text><path d="M91 14h24" stroke="#d7263d" stroke-width="3" stroke-linecap="round"/></svg>`
    }
  ];

  const SHADOW_DECK = ["g01", "g02", "g06", "g07", "g08", "g09", "g14", "s01", "s02", "p01", "p13", "lg01"];

  const state = {
    tab: "mnemonics", // "mnemonics" | "shadow"
    filter: "all",    // "all" | "pair" | "trio" | "quiz"
    shadowIdx: 0,
    recording: false,
    countdown: 0,
    recUrl: null,
    mediaMode: "unknown"
  };

  let shadowTimer = null;
  let activeRecorder = null;
  let activeStream = null;


  let micAttempt = null;
  let recordingGeneration = 0;
  let shadowRoute = "";
  const bestPhrase = new Map();

  function cityShadowId() {
    if (typeof location === "undefined") return 0;
    const match = location.hash.match(/^#fala-([1-9])$/);
    return match ? Number(match[1]) : 0;
  }

  function shadowDeck(U) {
    const city = window.UniLingoMap?.CITIES.find(c => c.id === cityShadowId());
    const preferred = (city?.lessonNums || []).flatMap(n => [1,2,3,4,5,6].map(i => "l"+n+"_"+i));
    const short = id => {
      const a=U?.BY?.[id];
      return a && typeof a.am==="string" && a.am.length<=105 && !/[·\/]|\.\.\.|…/.test(a.am)
        && !String(a.tag||"").includes("/") && (a.am.match(/[\p{L}\p{M}\p{N}]+/gu)||[]).length<=10;
    };
    return [...new Set([...preferred.filter(short).slice(0,9),...SHADOW_DECK.filter(short)])].slice(0,12);
  }

  function cancelMicScore() {
    micAttempt?.cancel();
    micAttempt=null;
  }

  function bindMicScore(container, U, id, pt) {
    const button=container.querySelector("#mn-score-btn");
    const status=container.querySelector("#mn-score-status");
    const result=container.querySelector("#mn-score-result");
    if (!button || !status || !result || !U) return;
    const input=U.BY?.[id]?.am;
    const scoreEngine=window.UniLingoMic;
    const messages={
      unsupported:pt?"Este navegador não confirma reconhecimento de amárico no aparelho. Você pode gravar e comparar sem nota.":"This browser can’t confirm on-device Amharic recognition. You can still record and compare without a score.",
      "missing-pack":pt?"O reconhecimento de amárico ainda não está disponível neste aparelho. Use gravar e comparar.":"The local Amharic language pack isn’t ready. Use Record and Compare for now.",
      permission:pt?"O acesso ao microfone não foi liberado. Nenhuma nota foi dada.":"Microphone access wasn’t granted. No score was given.",
      "no-speech":pt?"Não foi possível ouvir uma fala clara. Nenhuma nota foi dada.":"No clear speech was detected. No score was given.",
      unclear:pt?"A fala não ficou clara. Tente outra vez em um lugar silencioso.":"The speech wasn’t clear enough to score. Try again somewhere quiet.",
      timeout:pt?"O tempo acabou sem uma fala reconhecida. Tente outra vez.":"Time ran out without recognized speech. Try again.",
      "mic-unavailable":pt?"O microfone não está disponível.":"The microphone isn’t available."
    };
    const show=(label,value,am=false)=>{
      if(!value)return;
      const line=document.createElement("p"), strong=document.createElement("strong");
      strong.textContent=label+" ";
      const span=document.createElement("span");span.textContent=value;
      if(am){span.lang="am";span.className="am";}
      line.append(strong,span);result.append(line);
    };
    button.onclick=async()=>{
      if(micAttempt){cancelMicScore(); status.textContent=pt?"Tentativa cancelada.":"Attempt cancelled.";button.textContent=pt?"🎙 Avaliar frase":"🎙 Score my phrase"; for(const el of container.querySelectorAll("[data-mn-audio]"))el.disabled=false; return;}
      if(state.recording) {status.textContent=pt?"Pare a gravação antes de avaliar.":"Stop the recording before scoring.";return;}
      result.replaceChildren();
      if(!scoreEngine || !input){status.textContent=messages.unsupported;return;}
      const run=scoreEngine.start(input);micAttempt=run;
      button.textContent=pt?"Cancelar":"Cancel";
      for(const el of container.querySelectorAll("[data-mn-audio]"))el.disabled=true;
      status.textContent=pt?"Verificando o aparelho. Leia a frase quando o microfone abrir.":"Checking this device. Read the phrase when the microphone opens.";
      const a=await run.result;
      if(micAttempt!==run || !button.isConnected) return;
      micAttempt=null;
      button.textContent=pt?"🎙 Tentar outra vez":"🎙 Try again";
      for(const el of container.querySelectorAll("[data-mn-audio]"))el.disabled=false;
      if(a.status!=="scored") {
        status.textContent=messages[a.status]||(pt?"Não foi possível avaliar. A opção de gravar continua disponível.":"Couldn’t score this attempt. Recording and playback are still available.");
        return;
      }
      const prev=bestPhrase.get(id), best=Math.max(prev ?? 0,a.score);
      bestPhrase.set(id,best);
      status.textContent=pt?"Resultado da leitura.":"Read-aloud result.";
      show(pt?"Correspondência de palavras:":"Word match:",a.score+"/100");
      if(prev!==undefined)show(pt?"Melhor nesta sessão:":"Best this session:",best+"/100");
      show(pt?"O aparelho ouviu:":"The device heard:",a.transcript,true);
      const details=scoreEngine.compare?.(input,a.transcript);
      const missed=details?.missing || [];
      const extra=details?.extra || [];
      show(pt?"Não reconhecido:":"Not recognized:",missed.join(" · "),true);
      show(pt?"Palavras a mais:":"Extra words:",extra.join(" · "),true);
      if(missed.length)show(pt?"Próximo passo:":"Try next:",pt?"Ouça devagar. Repita primeiro as palavras acima e depois a frase inteira.":"Play the slow model. Practice the words above, then repeat the full phrase.");
      else if(extra.length)show(pt?"Próximo passo:":"Try next:",pt?"Faça uma pausa, depois diga só as palavras do enunciado.":"Pause, then say just the words in the prompt.");
      else show(pt?"Próximo passo:":"Try next:",pt?"Repita no ritmo do áudio e compare com sua gravação.":"Repeat at the model’s pace, then compare with your recording.");
    };
  }

  function injectStyles() {
    if (document.getElementById("wave3-vis-mnem-css")) return;
    const style = document.createElement("style");
    style.id = "wave3-vis-mnem-css";
    style.textContent = `
      .vis-emblem{width:56px;height:56px;border-radius:16px;overflow:hidden;flex:none;box-shadow:0 3px 10px rgba(0,0,0,.06);border:1.5px solid var(--line);margin-bottom:6px;background:var(--bg)}
      .vis-emblem svg{width:100%;height:100%;display:block}
      .mn-wrap{display:flex;flex-direction:column;gap:14px;margin-top:8px}
      .mn-head{padding:18px 22px;border-radius:20px;background:linear-gradient(135deg,#085738 0%,var(--g) 65%,#0e7e52 100%);color:#fff;border-bottom:4px solid var(--gold)}
      .mn-head h2{margin:0 0 4px;color:#fff;font-size:clamp(21px,3vw,28px)}
      .mn-head p{margin:0;opacity:.92;font-size:14.5px;max-width:50em}
      .mn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
      .mn-card{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px}
      .mn-chars{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
      .mn-char-row{display:flex;gap:8px;flex-wrap:wrap}
      .mn-pill{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-weight:700;min-height:44px}
      .mn-pill .am{font-size:28px;line-height:1;color:var(--gd)}
      .mn-pill small{font-size:12px;color:var(--mut)}
      .mn-cue-svg{width:100%;max-width:210px;height:auto;display:block}
      .mn-story{background:var(--warm);border-left:4px solid var(--gold);border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.45}
      .mn-shadow-box{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:20px;max-width:720px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
      .mn-deck-pills{display:flex;flex-wrap:wrap;gap:6px}
      .mn-rec-ring{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:14px;border-radius:16px;background:var(--bg);border:2px solid var(--line)}
      .mn-timer-badge{display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:var(--soft);border:3px solid var(--gd);font-weight:800;font-size:18px;color:var(--gd);flex:none}
      .mn-timer-badge.live{background:#ffe9ec;border-color:var(--red);color:var(--red)}
      @media(max-width:520px){.mn-grid{grid-template-columns:minmax(0,1fr)}.mn-shadow-box{padding:14px}}
    `;
    document.head.appendChild(style);
  }

  function speakChar(ch) {
    const U = getU();
    try {
      if (typeof speechSynthesis === "undefined") {
        U && U.toast(U.lang() === "pt" ? "Sem voz amárica no navegador." : "No Amharic voice in browser.");
        return;
      }
      speechSynthesis.cancel();
      const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
      const amV = voices.find(v => /^am(-|_|$)/i.test(v.lang));
      if(U?.playSpeech){U.playSpeech(ch,{voice:amV,lang:'am-ET',rate:.85});return;}
      const u = new SpeechSynthesisUtterance(ch);
      if (amV) { u.voice = amV; u.lang = amV.lang; }
      else u.lang = "am-ET";
      u.rate = 0.85;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  function playMnemonicChar(item, idx, btn) {
    const U = getU();
    const id = item.audioIds && item.audioIds[idx];
    if (id && U && U.BY && U.BY[id]) {
      U.play(id, false, 1, btn);
      return;
    }
    speakChar(item.group[idx]);
  }

  function render() {
    injectStyles();
    const U = getU();
    const lang = U ? U.lang() : "pt";
    const pt = lang === "pt";
    const city = window.UniLingoMap?.CITIES.find(c=>c.id===cityShadowId());
    if(city && U?.isUnlocked && !U.isUnlocked(city.lessonNums[0]))return U.lockedView(city.lessonNums[0]);
    const route = typeof location === "undefined" ? "" : location.hash;
    if(route !== shadowRoute){shadowRoute=route;state.shadowIdx=0;}
    const tab = city ? "shadow" : state.tab;

    const list = state.filter === "pair"
      ? LOOKALIKES.filter(x => x.type === "pair")
      : state.filter === "trio"
        ? LOOKALIKES.filter(x => x.type === "trio")
        : LOOKALIKES;

    const shadowIds = shadowDeck(U);
    if (state.shadowIdx >= shadowIds.length) state.shadowIdx = 0;
    const curId = shadowIds[state.shadowIdx] || "g01";
    const curItem = (U && U.BY && U.BY[curId]) || { id: curId, am: "ሰላም", tr: "selam", ppt: "sâ-lam", pen: "suh-lahm", pt: "Olá / Paz", en: "Hello / Peace" };

    return `
      <div class="mn-wrap">
        <div class="mn-head">
          <h2>${city ? (pt ? "Fala em " : "Speaking in ") + U.esc(pt ? city.name_pt : city.name_en) : (pt ? "Mnemônicos Visuais & Shadowing Cronometrado" : "Visual Fidel Mnemonics & Timed Voice Shadowing")}</h2>
          <p>${city ? (pt ? "Ouça, grave para comparar e teste as palavras da frase quando o aparelho permitir." : "Listen, record to compare, and check the words in your phrase where supported.") : (pt ? "Domine os 10 grupos de letras parecidas do Fidel e pratique a fala." : "Master 10 look-alike Fidel groups and practice speaking.")}</p>
        </div>

        ${city ? `<a class="ib" href="#inicio">${pt ? "Voltar ao mapa" : "Back to map"}</a>` : `<div class="ltabs">
          <button type="button" class="ltab" data-mntab="mnemonics" aria-pressed="${state.tab === "mnemonics"}">👁 ${pt ? "Mnemônicos Fidel (10)" : "Look-Alike Mnemonics (10)"}</button>
          <button type="button" class="ltab" data-mntab="shadow" aria-pressed="${state.tab === "shadow"}">🎙 ${pt ? "Shadowing de Voz (5s)" : "Timed Voice Shadowing (5s)"}</button>
        </div>`}

        ${tab === "mnemonics" ? `
          <div class="ftags">
            <button type="button" class="ftag" data-mnf="all" aria-pressed="${state.filter === "all"}">${pt ? "Todos (10)" : "All (10)"}</button>
            <button type="button" class="ftag" data-mnf="pair" aria-pressed="${state.filter === "pair"}">${pt ? "Pares (8)" : "Pairs (8)"}</button>
            <button type="button" class="ftag" data-mnf="trio" aria-pressed="${state.filter === "trio"}">${pt ? "Trios (2)" : "Trios (2)"}</button>
            <button type="button" class="ftag" data-mnf="quiz" aria-pressed="${state.filter === "quiz"}">🎯 ${pt ? "Mini-Quiz" : "Spot-the-Diff Quiz"}</button>
          </div>
          ${state.filter === "quiz" ? `<div id="mn-quiz-box"></div>` : `
            <div class="mn-grid">
              ${list.map(item => `
                <article class="mn-card">
                  <div class="mn-chars">
                    <div class="mn-char-row">
                      ${item.group.map((ch, idx) => `
                        <button type="button" class="mn-pill" data-lk="${item.id}" data-lk-idx="${idx}" title="${pt ? "Ouvir" : "Listen"}">
                          <span class="am">${ch}</span>
                          <small>${item.names[idx]}</small>
                        </button>
                      `).join("")}
                    </div>
                  </div>
                  <div class="mn-cue-svg">${item.cueSvg}</div>
                  <div class="mn-story">${pt ? item.pt : item.en}</div>
                </article>
              `).join("")}
            </div>
          `}
        ` : `
          <div class="mn-shadow-box">
            <div class="mn-deck-pills">
              ${shadowIds.map((id, idx) => {
                const it = U.BY[id];
                return `<button type="button" class="rpill" data-sh-idx="${idx}" aria-current="${idx === state.shadowIdx}"><span class="am">${it.am}</span></button>`;
              }).join("")}
            </div>
            <div style="text-align:center;padding:10px 0">
              <div class="am" style="font-size:clamp(32px,5vw,46px);color:var(--gd)">${curItem.am}</div>
              <div class="tr" style="font-size:17px">${U ? U.esc(curItem.tr) : curItem.tr}</div>
              <div class="small mut">${pt ? curItem.ppt : curItem.pen} · <b>${U ? U.esc(curItem[lang] || curItem.pt) : curItem.pt}</b></div>
              <div class="ctl" style="justify-content:center;margin-top:10px">
                <button type="button" class="ib p" id="mn-sh-play" data-mn-audio>▶ ${pt ? "1. Ouvir modelo" : "1. Hear model"}</button>
                <button type="button" class="ib" id="mn-sh-slow" data-mn-audio>🐢 ${pt ? "Devagar" : "Slow"}</button>
              </div>
            </div>

            <div class="mn-rec-ring">
              <div class="mn-timer-badge ${state.recording ? "live" : ""}" id="mn-rec-timer">${state.recording ? state.countdown + "s" : "5s"}</div>
              <div style="flex:1">
                <div style="font-weight:800">${pt ? "2. Repita em voz alta (5 segundos)" : "2. Record / Shadow aloud (5 seconds)"}</div>
                <div class="small mut" id="mn-rec-status">${state.recording
                  ? (pt ? "Falando agora... imite o ritmo e os ejetivos!" : "Speaking now... match the rhythm & ejectives!")
                  : (state.recUrl
                    ? (pt ? "Gravação pronta! Compare sua voz com o áudio de referência." : "Recording ready! Compare your voice with the reference audio.")
                    : (pt ? "Toque em Gravar para comparar sua voz (ou praticar no timer)." : "Tap Record to compare your voice (or practice with timer fallback)."))}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button type="button" class="btn ${state.recording ? "o" : "y"}" id="mn-rec-btn" data-mn-audio>${state.recording ? (pt ? "Parar" : "Stop") : (pt ? "🎙 Gravar / Shadow (5s)" : "🎙 Record / Shadow (5s)")}</button>
                ${state.recUrl ? `<button type="button" class="btn" id="mn-rec-playback" data-mn-audio>▶ ${pt ? "Minha voz" : "My voice"}</button><button type="button" class="btn" id="mn-rhythm-btn" data-mn-audio>${pt ? "Avaliar ritmo" : "Check my rhythm"}</button>` : ""}
              </div>
            </div>
            <p class="small mut" id="mn-rhythm-result" role="status"></p>
            <section class="tip" style="margin-top:14px" aria-label="${pt ? "Avaliar frase" : "Score the phrase"}">
              <b>${pt ? "3. Avalie as palavras" : "3. Score the words"}</b>
              <p class="small mut">${pt ? "A nota mostra as palavras que o aparelho reconheceu, não o sotaque. O áudio desta prática não é enviado pelo app." : "This score checks the words your device recognized, not your accent. The app does not upload your practice audio."}</p>
              <button type="button" class="btn p" id="mn-score-btn">${pt ? "🎙 Avaliar frase" : "🎙 Score my phrase"}</button>
              <p class="small mut" id="mn-score-status" role="status"></p>
              <div id="mn-score-result" aria-live="polite"></div>
            </section>
          </div>
        `}
      </div>
    `;
  }

  function startMnemonicQuiz(box) {
    const U = getU();
    if (!U || !U.quiz) return;
    const lang = U.lang();
    const pt = lang === "pt";
    const qs = U.sh(LOOKALIKES).slice(0, 6).map(item => {
      const targetIdx = Math.floor(Math.random() * item.group.length);
      const targetChar = item.group[targetIdx];
      const targetName = item.names[targetIdx];
      return {
        id: item.audioIds[targetIdx] || "",
        p: pt
          ? `Qual destas letras parecidas tem o som <b>“${U.esc(targetName)}”</b>?`
          : `Which look-alike letter sounds like <b>“${U.esc(targetName)}”</b>?`,
        o: U.sh(item.group.map((ch, idx) => ({
          h: `<span class="am">${ch}</span>`,
          ok: ch === targetChar
        })))
      };
    });
    U.quiz(box, qs, (s, n) => {
      U.gain(s >= 4 ? 5 : 2);
      box.innerHTML = `<div class="tip"><b>${pt ? "Pontuação" : "Score"}: ${s}/${n}</b> <button type="button" class="btn" id="mn-q-retry">${pt ? "Tentar de novo" : "Try again"}</button></div>`;
      const retry = box.querySelector("#mn-q-retry");
      if (retry) retry.onclick = () => startMnemonicQuiz(box);
    });
  }

  function revokeRecUrl() {
    if (state.recUrl) {
      try { URL.revokeObjectURL(state.recUrl); } catch (_) {}
      state.recUrl = null;
    }
  }

  function stopShadowing(invalidate = false) {
    if(invalidate)recordingGeneration++;
    clearInterval(shadowTimer);
    shadowTimer = null;
    state.recording = false;
    if (activeRecorder && activeRecorder.state === "recording") {
      try { activeRecorder.stop(); } catch (e) {}
    }
    if (activeStream) {
      try { activeStream.getTracks().forEach(tr => tr.stop()); } catch (e) {}
      activeStream = null;
    }
    activeRecorder=null;
  }

  function leaveSpeaking() {
    cancelMicScore();stopShadowing(true);revokeRecUrl();
  }

  function init(root) {
    const U = getU();
    const container = root || document.getElementById("app") || document;
    const lang = U ? U.lang() : "pt";
    const pt = lang === "pt";
    const city = window.UniLingoMap?.CITIES.find(c=>c.id===cityShadowId());
    if(city && U?.isUnlocked && !U.isUnlocked(city.lessonNums[0])){U.initLockedView?.(container);return;}

    const rerender = () => {
      if (U && typeof U.route === "function") U.route();
      else {
        const app = document.getElementById("app");
        if (app) { app.innerHTML = render(); init(app); }
      }
    };

    container.querySelectorAll("[data-mntab]").forEach(b => {
      b.onclick = () => {
        leaveSpeaking();
        state.tab = b.dataset.mntab;
        rerender();
      };
    });

    container.querySelectorAll("[data-mnf]").forEach(b => {
      b.onclick = () => {
        state.filter = b.dataset.mnf;
        rerender();
      };
    });

    container.querySelectorAll("[data-lk]").forEach(b => {
      b.onclick = () => {
        const item = LOOKALIKES.find(x => x.id === b.dataset.lk);
        if (item) playMnemonicChar(item, Number(b.dataset.lkIdx) || 0, b);
      };
    });

    const qBox = container.querySelector("#mn-quiz-box");
    if (qBox) startMnemonicQuiz(qBox);

    container.querySelectorAll("[data-sh-idx]").forEach(b => {
      b.onclick = () => {
        leaveSpeaking();
        state.shadowIdx = Number(b.dataset.shIdx) || 0;
        rerender();
      };
    });

    const shadowIds = shadowDeck(U);
    const curId = shadowIds[state.shadowIdx] || "g01";

    const shPlay = container.querySelector("#mn-sh-play");
    if (shPlay && U) shPlay.onclick = () => U.play(curId, false, 1, shPlay);

    const shSlow = container.querySelector("#mn-sh-slow");
    if (shSlow && U) shSlow.onclick = () => U.play(curId, true, 1, shSlow);

    bindMicScore(container,U,curId,pt);
    const recBtn = container.querySelector("#mn-rec-btn");
    if (recBtn) {
      recBtn.onclick = async () => {
        if (state.recording) {
          const wasMic = state.mediaMode === "mic" && activeRecorder?.state === "recording";
          stopShadowing();
          U && U.gain(5);
          if (!wasMic) rerender(); // The recorder's asynchronous stop event handles playback UI.
          return;
        }
        cancelMicScore();
        revokeRecUrl();
        const generation=++recordingGeneration;
        state.recording = true;
        state.countdown = 5;

        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== "undefined") {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            if(generation!==recordingGeneration||!recBtn.isConnected||!state.recording){stream.getTracks().forEach(tr=>tr.stop());return;}
            activeStream=stream;
            const chunks = [], recorder = new MediaRecorder(stream);
            activeRecorder=recorder;
            recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
            recorder.onstop = () => {
              if(generation!==recordingGeneration||!recBtn.isConnected)return;
              if (chunks.length) {
                revokeRecUrl();
                const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
                state.recUrl = URL.createObjectURL(blob);
              }
              if (document.getElementById("mn-rec-timer")) rerender();
            };
            recorder.start();
            state.mediaMode = "mic";
          } catch (e) {
            if(generation!==recordingGeneration||!recBtn.isConnected||!state.recording)return;
            activeStream?.getTracks().forEach(tr=>tr.stop());activeStream=null;activeRecorder=null;
            state.mediaMode = "timer";
            U && U.toast(pt ? "Microfone não liberado — usando timer de 5s!" : "Mic unavailable — using 5s timer fallback!");
          }
        } else {
          state.mediaMode = "timer";
        }

        const badge = container.querySelector("#mn-rec-timer");
        const status = container.querySelector("#mn-rec-status");
        if (badge) { badge.classList.add("live"); badge.textContent = "5s"; }
        if (status) status.textContent = pt ? "Falando agora... imite o ritmo e os ejetivos!" : "Speaking now... match the rhythm & ejectives!";
        recBtn.textContent = pt ? "Parar" : "Stop";

        shadowTimer = setInterval(() => {
          if (!document.getElementById("mn-rec-timer")) {
            leaveSpeaking();
            return;
          }
          state.countdown--;
          const b = document.getElementById("mn-rec-timer");
          if (b) b.textContent = Math.max(0, state.countdown) + "s";
          if (state.countdown <= 0) {
            const wasMic = state.mediaMode === "mic" && activeRecorder && activeRecorder.state === "recording";
            stopShadowing();
            U && U.gain(5);
            U && U.toast(pt ? "+5 XP! Shadowing concluído." : "+5 XP! Shadowing complete.");
            if (!wasMic) rerender();
          }
        }, 1000);
      };
    }

    const rhythm = container.querySelector("#mn-rhythm-btn");
    if(rhythm)rhythm.onclick=async()=>{
      const target=container.querySelector("#mn-rhythm-result");
      const clip=state.recUrl;
      if(!target || !clip || micAttempt || state.recording)return;
      rhythm.disabled=true;
      target.textContent=pt?"Comparando seu ritmo com o áudio de referência…":"Comparing your timing with the model…";
      const timing=await window.UniLingoMic?.checkRhythm(curId,clip);
      if(!rhythm.isConnected||clip!==state.recUrl)return;
      rhythm.disabled=Boolean(micAttempt);
      if(!timing){target.textContent=pt?"Ritmo sem nota. Tente falar com clareza em um local silencioso.":"No timing score. Try a clear recording in a quiet room.";return;}
      const advice=timing.change==="slower"?(pt?"Tente aproximar o ritmo, sem correr.":"Try a little closer to the model’s pace without rushing."):timing.change==="faster"?(pt?"Desacelere e ouça as pausas.":"Slow down and listen for the pauses."):(pt?"O tempo ficou próximo. Compare as pausas ao ouvir.":"Your timing was close. Listen back to compare the pauses.");
      target.textContent=(pt?"Ritmo e pausas, não pronúncia: ":"Pace and pauses, not pronunciation: ")+timing.score+"/100. "+advice;
    };
    const playMyVoice = container.querySelector("#mn-rec-playback");
    if (playMyVoice && state.recUrl) {
      playMyVoice.onclick = () => {
        U?.playClip?.(state.recUrl);
      };
    }
  }

  // Non-intrusive render listener so every flashcard / study card gets an inline SVG emblem
  function bootObserver() {
    injectStyles();
    injectCardEmblems();
    window.addEventListener("unilingo:render", injectCardEmblems);
    window.addEventListener("hashchange",leaveSpeaking);
    window.addEventListener("pagehide",leaveSpeaking);
    window.addEventListener("unilingo:account-changed",()=>{bestPhrase.clear();leaveSpeaking();});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootObserver);
  } else {
    bootObserver();
  }

  window.UniLingoViews = window.UniLingoViews || {};
  window.UniLingoViews["mnemonicos"] = { render, init };
  window.UniLingoVisuals = { SVG_EMBLEMS, injectCardEmblems };
})();
