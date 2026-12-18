/* UniLingo Wave 2 · Mossad / CIA / Ulpan Native-Fluency Tradecraft Lab
 * Registers window.UniLingoViews["tradecraft"]
 */
(function () {
  "use strict";

  window.UniLingoViews = window.UniLingoViews || {};

  const TC_KEY = "unilingo-tc-v1";
  const DEBRIEF_KEY = "unilingo-debrief-v1";

  let activeTab = "methods";
  let shadowTimerId = null;
  let legendTimerId = null;

  function todayStr() {
    const d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function activeAccountName() {
    try {
      const acc = window.UniLingoAccounts && typeof window.UniLingoAccounts.getActive === "function"
        ? window.UniLingoAccounts.getActive()
        : null;
      return acc && acc.name ? String(acc.name).trim() : "";
    } catch (e) {
      return "";
    }
  }

  function loadTC() {
    const accName = activeAccountName();
    const def = {
      methodsByDay: {},
      amharicDays: {},
      immersionMin: {},
      legend: { name: accName, country: "Brasil", months: 3 },
      opsDone: {},
      earBest: 0,
      xpAwarded: {}
    };
    try {
      const raw = JSON.parse(localStorage.getItem(TC_KEY) || "{}");
      const mergedLegend = Object.assign({}, def.legend, raw.legend || {});
      if (!mergedLegend.name && accName) mergedLegend.name = accName;
      return Object.assign(def, raw, {
        legend: mergedLegend
      });
    } catch (e) {
      return def;
    }
  }

  function saveTC(st) {
    try {
      localStorage.setItem(TC_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function loadDebriefs() {
    try {
      const arr = JSON.parse(localStorage.getItem(DEBRIEF_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveDebriefs(arr) {
    try {
      localStorage.setItem(DEBRIEF_KEY, JSON.stringify(arr));
    } catch (e) {}
  }

  function clearTimers() {
    if (shadowTimerId) {
      clearInterval(shadowTimerId);
      shadowTimerId = null;
    }
    if (legendTimerId) {
      clearInterval(legendTimerId);
      legendTimerId = null;
    }
  }

  function injectCSS() {
    if (document.getElementById("tc-css")) return;
    const s = document.createElement("style");
    s.id = "tc-css";
    s.textContent = `
.tc-hero{background:linear-gradient(135deg,#073b27 0%,#0b6b45 58%,#135a44 100%)}
.tc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;margin-top:12px}
.tc-grid-2{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px;margin-top:12px}
.tc-card{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:8px;position:relative}
.tc-card.done{border-color:var(--gd);background:var(--soft)}
.tc-num{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;background:var(--g);color:#fff;font-family:var(--am);font-size:20px;font-weight:700;flex:none}
.tc-card.done .tc-num{background:var(--gold);color:#1d1600}
.tc-head{display:flex;align-items:flex-start;gap:10px;justify-content:space-between}
.tc-title{margin:0;font-size:17px;line-height:1.25}
.tc-drill{background:var(--warm);border-left:4px solid var(--gold);border-radius:10px;padding:8px 10px;font-size:13.5px;line-height:1.45}
.tc-chk-row{display:flex;align-items:center;gap:10px;margin-top:auto;padding-top:6px;border-top:1px solid var(--line);cursor:pointer;font-weight:700;font-size:14px}
.tc-chk-row input{width:22px;height:22px;accent-color:var(--g);flex:none}
.tc-ulpan{background:linear-gradient(135deg,var(--soft),var(--warm));border:2px solid var(--warm-line);border-radius:20px;padding:18px;margin:12px 0 16px}
.tc-toggle{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:14px;border:2px solid var(--line);background:var(--bg);font-weight:800;font-size:14px;min-height:46px}
.tc-toggle[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g)}
.tc-stat-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}
.tc-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px;margin:12px 0}
.tc-field{display:flex;flex-direction:column;gap:4px}
.tc-field label{font-size:13px;font-weight:700;color:var(--mut)}
.tc-field input,.tc-field select,.tc-field textarea{padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;min-height:44px;width:100%}
.tc-field textarea{min-height:80px;resize:vertical}
.tc-field input:focus,.tc-field select:focus,.tc-field textarea:focus{border-color:var(--gd);outline:none}
.tc-legend-line{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:10px;transition:border-color .2s}
.tc-legend-line.speaking{border-color:var(--gold);box-shadow:0 0 0 3px rgba(242,183,5,.25)}
.tc-legend-line .am{font-size:clamp(22px,3.2vw,28px)}
.tc-blur{filter:blur(7px);user-select:none;transition:filter .2s}
.tc-blur.revealed{filter:none;user-select:auto}
.tc-timer-box{display:flex;flex-wrap:wrap;align-items:center;gap:14px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px;margin:12px 0}
.tc-clock{font-size:clamp(30px,5vw,42px);font-weight:800;font-variant-numeric:tabular-nums;color:var(--gd);min-width:110px}
.tc-chain{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.tc-chain-step{padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-weight:700;font-size:15px;min-height:44px}
.tc-chain-step.active{background:var(--g);color:#fff;border-color:var(--g)}
.tc-pair-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0}
.tc-pair-side{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:10px}
.tc-pair-side.ej{border-color:var(--gold);background:var(--warm)}
.tc-pair-side .am{font-size:24px}
.tc-op-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 14px}
.tc-debrief-item{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:10px}
.tc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
@media(max-width:640px){
  .tc-grid,.tc-grid-2{grid-template-columns:minmax(0,1fr)}
  .tc-pair-row{grid-template-columns:minmax(0,1fr)}
}
`;
    document.head.appendChild(s);
  }

  /* Helpers for smart Amharic personalization in 60s Legend */
  const COUNTRY_MAP = {
    brasil: "ብራዚል",
    brazil: "ብራዚል",
    portugal: "ፖርቱጋል",
    eua: "አሜሪካ",
    usa: "አሜሪካ",
    "united states": "አሜሪካ",
    "estados unidos": "አሜሪካ",
    angola: "አንጎላ",
    mocambique: "ሞዛምቢክ",
    "moçambique": "ሞዛምቢክ",
    mozambique: "ሞዛምቢክ",
    uk: "እንግሊዝ",
    england: "እንግሊዝ",
    canada: "ካናዳ",
    "canadá": "ካናዳ",
    "south africa": "ደቡብ አፍሪካ",
    "áfrica do sul": "ደቡብ አፍሪካ",
    kenya: "ኬንያ",
    quenia: "ኬንያ"
  };

  const NAME_MAP = {
    samuel: "ሳሙኤል",
    david: "ዳዊት",
    davi: "ዳዊት",
    maria: "ማርያም",
    mary: "ማርያም",
    daniel: "ዳንኤል",
    gabriel: "ገብርኤል",
    michael: "ሚካኤል",
    miguel: "ሚካኤል",
    joseph: "ዮሴፍ",
    jose: "ዮሴፍ",
    "josé": "ዮሴፍ",
    paul: "ጳውሎስ",
    paulo: "ጳውሎስ",
    peter: "ጴጥሮስ",
    pedro: "ጴጥሮስ",
    john: "ዮሐንስ",
    joao: "ዮሐንስ",
    "joão": "ዮሐንስ",
    sarah: "ሳራ",
    sara: "ሳራ",
    ruth: "ሩት",
    rute: "ሩት",
    esther: "አስቴር",
    ester: "አስቴር",
    lucas: "ሉቃስ",
    luke: "ሉቃስ",
    marcos: "ማርቆስ",
    mark: "ማርቆስ",
    mateus: "ማቴዎስ",
    matthew: "ማቴዎስ"
  };

  const MONTH_AM = {
    1: { am: "አንድ", tr: "and" },
    2: { am: "ሁለት", tr: "hu-let" },
    3: { am: "ሦስት", tr: "sost" },
    4: { am: "አራት", tr: "a-rat" },
    5: { am: "አምስት", tr: "a-mist" },
    6: { am: "ስድስት", tr: "si-dist" },
    7: { am: "ሰባት", tr: "se-bat" },
    8: { am: "ስምንት", tr: "si-mint" },
    9: { am: "ዘጠኝ", tr: "ze-t'eny" },
    10: { am: "አሥር", tr: "a-sir" },
    11: { am: "አሥራ አንድ", tr: "as-ra and" },
    12: { am: "አሥራ ሁለት", tr: "as-ra hu-let" }
  };

  function toFidelName(val) {
    const v = String(val || "").trim();
    if (!v) return "…";
    if (/[\u1200-\u137F]/.test(v)) return v;
    return NAME_MAP[v.toLowerCase()] || v;
  }

  function toFidelCountry(val) {
    const v = String(val || "").trim();
    if (!v) return "ብራዚል";
    if (/[\u1200-\u137F]/.test(v)) return v;
    return COUNTRY_MAP[v.toLowerCase()] || v;
  }

  function monthInfo(val) {
    const n = Math.max(1, Math.min(120, parseInt(val, 10) || 3));
    if (MONTH_AM[n]) return { am: MONTH_AM[n].am, tr: MONTH_AM[n].tr, num: n };
    return { am: String(n), tr: String(n), num: n };
  }

  /* Speech helper for items without dedicated MP3 */
  function speakAm(text, U) {
    try {
      const vs = speechSynthesis.getVoices();
      const v = vs.find((x) => /^am(-|_|$)/i.test(x.lang));
      if (v) {
        speechSynthesis.cancel();
        if(U?.playSpeech){U.playSpeech(text,{voice:v,lang:v.lang,rate:.88});return;}
        const u = new SpeechSynthesisUtterance(text);
        u.voice = v;
        u.lang = v.lang;
        u.rate = 0.88;
        speechSynthesis.speak(u);
        return;
      }
    } catch (e) {}
    const lang = U.lang();
    U.toast(
      lang === "pt"
        ? "Sem voz amárica local — use o botão Google Tradutor ao lado."
        : "No local Amharic voice — tap Google Translate next to it."
    );
  }

  /* Interactive stepped roleplay dialogues for Field Ops (op01–op04) */
  function getOpDialogues() {
    return {
      op01: {
        scene_pt: "Porta da Igreja · Piassa & Museu da Vitória de Adwa (Adis Abeba)",
        scene_en: "Church Door · Piassa & Adwa Victory Memorial Museum (Addis Ababa)",
        landmark_pt: "📍 Adis Abeba · Piassa & Museu de Adwa: o coração histórico da capital, onde famílias se reúnem aos domingos após cruzar a cidade.",
        landmark_en: "📍 Addis Ababa · Piassa & Adwa Museum: the historic heart of the capital where families gather on Sunday mornings.",
        turns: [
          {
            partner_id: "g01",
            partner_am: "ሰላም! ዛሬ ለመጀመሪያ ጊዜ መጣሁ።",
            partner_tr: "selam! zare le-mejemeriya gize met'ahu.",
            partner_pt: "Olá! Vim pela primeira vez hoje.",
            partner_en: "Hello! I came for the first time today.",
            q_pt: "Como você acolhe o visitante com calor etíope?",
            q_en: "How do you welcome the visitor warmly?",
            opts: [
              { am: "እንኳን ደህና መጣህ! ስምህ ማን ነው?", tr: "inkwan dehna met'ah! simih man new?", pt: "Seja muito bem-vindo! Qual é o seu nome?", en: "Welcome! What is your name?", ok: true },
              { am: "ደህና ሁን!", tr: "dehna hun!", pt: "Tchau, fique bem!", en: "Goodbye, stay well!", ok: false },
              { am: "አልገባኝም።", tr: "al-ge-ba-nyim.", pt: "Não entendi.", en: "I don't understand.", ok: false }
            ]
          },
          {
            partner_id: "d6",
            partner_am: "ስሜ ዳዊት ነው።",
            partner_tr: "sime Dawit new.",
            partner_pt: "Meu nome é Dawit.",
            partner_en: "My name is Dawit.",
            q_pt: "Qual a resposta natural após ouvir o nome?",
            q_en: "What is the natural response after hearing their name?",
            opts: [
              { am: "ደስ ብሎኛል ዳዊት! እንዴት ነህ?", tr: "des bilognal Dawit! indet neh?", pt: "Prazer, Dawit! Como você está?", en: "Nice to meet you, Dawit! How are you?", ok: true },
              { am: "ቀስ ብላችሁ ተናገሩ።", tr: "q'es bilachihu tenageru.", pt: "Falem devagar.", en: "Speak slowly (plural).", ok: false },
              { am: "ደረሰኝ እፈልጋለሁ።", tr: "dereseny ifelligallehu.", pt: "Preciso de recibo.", en: "I need a receipt.", ok: false }
            ]
          },
          {
            partner_id: "d4",
            partner_am: "ደህና ነኝ፣ እግዚአብሔር ይመስገን።",
            partner_tr: "dehna negn, igziabher yimesgen.",
            partner_pt: "Estou bem, graças a Deus.",
            partner_en: "I'm fine, thank God.",
            q_pt: "Escolha a frase de convite e despedida (Exit Line):",
            q_en: "Pick the invitation & blessing exit line:",
            opts: [
              { am: "በሚቀጥለው እሑድ እንደገና ና። ጌታ ይባርክህ!", tr: "be-miq'et'lew ihud indegena na. Geta yibarkih!", pt: "Venha de novo no próximo domingo. Que o Senhor te abençoe!", en: "Come again next Sunday. The Lord bless you!", ok: true },
              { am: "አይ፣ አመሰግናለሁ።", tr: "ay, amesegnalehu.", pt: "Não, obrigado.", en: "No, thank you.", ok: false },
              { am: "በእንግሊዝኛ ልናገር?", tr: "be-inglizinya linnager?", pt: "Posso falar em inglês?", en: "May I speak in English?", ok: false }
            ]
          }
        ]
      },
      op02: {
        scene_pt: "Sala Pastoral · Bishoftu (Lagos de Cratera) & Adama",
        scene_en: "Pastoral Room · Bishoftu Crater Lakes & Adama",
        landmark_pt: "📍 Bishoftu & Adama: a 45–90 km de Adis pelo Vale do Rift — famílias viajam entre os lagos de Bishoftu e o comércio de Adama.",
        landmark_en: "📍 Bishoftu & Adama: 45–90 km southeast along the Rift Valley — families move between Bishoftu's crater lakes and Adama's busy hub.",
        turns: [
          {
            partner_id: "g03",
            partner_am: "ጤና ይስጥልኝ ፓስተር፣ እንዴት ነህ?",
            partner_tr: "t'ena yist'ilign pastor, indet neh?",
            partner_pt: "Olá pastor, como você está?",
            partner_en: "Hello pastor, how are you?",
            q_pt: "Responda com fé e pergunte pela família:",
            q_en: "Respond with faith and ask about their family:",
            opts: [
              { am: "እግዚአብሔር ይመስገን! ቤተሰብ እንዴት ነው? ምን ልርዳህ?", tr: "igziabher yimesgen! beteseb indet new? min lirdah?", pt: "Graças a Deus! Como está a família? Como posso ajudar?", en: "Thank God! How is the family? How can I help?", ok: true },
              { am: "ስምህ ማን ነው?", tr: "simih man new?", pt: "Qual é o seu nome?", en: "What is your name?", ok: false },
              { am: "ቻው!", tr: "chaw!", pt: "Tchau!", en: "Bye!", ok: false }
            ]
          },
          {
            partner_id: "s07",
            partner_am: "ትንሽ ጭንቀት አለብኝ፣ ስለ ሥራዬ እጸልያለሁ።",
            partner_tr: "tinish ch'inq'et alebiny, sile siraye its'eliyalehu.",
            partner_pt: "Estou um pouco angustiado, estou orando pelo meu trabalho.",
            partner_en: "I'm a bit distressed, I'm praying about my job.",
            q_pt: "Qual palavra etíope traz conforto pastoral imediato?",
            q_en: "Which Amharic line gives immediate pastoral comfort?",
            opts: [
              { am: "አይዞህ! ሁሉም ያልፋል። እግዚአብሔር አይተውህም።", tr: "ayizoh! hulum yalfal. igziabher aytewihim.", pt: "Coragem! Tudo passa. Deus não vai te abandonar.", en: "Take heart! Everything passes. God will not leave you.", ok: true },
              { am: "መልካም ቀን!", tr: "melkam q'en!", pt: "Tenha um bom dia!", en: "Have a good day!", ok: false },
              { am: "ቡና ጠጡ!", tr: "buna t'et'u!", pt: "Venha tomar café!", en: "Come drink coffee!", ok: false }
            ]
          },
          {
            partner_id: "op02",
            partner_am: "አሜን ፓስተር፣ አመሰግናለሁ።",
            partner_tr: "amen pastor, amesegnalehu.",
            partner_pt: "Amém pastor, obrigado.",
            partner_en: "Amen pastor, thank you.",
            q_pt: "Feche a conversa convidando para orar agora:",
            q_en: "Close the turn by inviting them to pray right now:",
            opts: [
              { am: "አብረን እንጸልይ።", tr: "abren in-ts'e-liy.", pt: "Vamos orar juntos.", en: "Let us pray together.", ok: true },
              { am: "ውሳኔውን የሚወስነው ማን ነው?", tr: "wisanewin yemiwesinew man new?", pt: "Quem toma a decisão?", en: "Who makes the decision?", ok: false },
              { am: "አነባበቤ ትክክል ነው?", tr: "anebabebe tikkikil new?", pt: "Minha pronúncia está certa?", en: "Is my pronunciation right?", ok: false }
            ]
          }
        ]
      },
      op03: {
        scene_pt: "Lotação (Minibus) · Aeroporto de Bole → Hawassa (Lago Hawassa)",
        scene_en: "Minibus Ride · Bole Airport → Hawassa (Lake Hawassa)",
        landmark_pt: "📍 Bole → Hawassa: do movimentado bairro de Bole até a orla tranquila do Lago Hawassa, a conversa na lotação abre portas de amizade.",
        landmark_en: "📍 Bole → Hawassa: from bustling Bole down to Lake Hawassa's lakeside promenade, a friendly minibus chat opens doors to friendship.",
        turns: [
          {
            partner_id: "g02",
            partner_am: "ጤና ይስጥልኝ! ከየት አገር ነህ?",
            partner_tr: "t'ena yist'ilign! ke-yet ager neh?",
            partner_pt: "Olá! De qual país você é?",
            partner_en: "Hello! Which country are you from?",
            q_pt: "Use sua Lenda com simpatia na lotação:",
            q_en: "Deliver your Legend warmly in the minibus:",
            opts: [
              { am: "ከብራዚል ነው የመጣሁት። ኢትዮጵያን በጣም እወዳለሁ!", tr: "ke-Brazil new yemet'ahut. Ityop'iyan bet'am iwedalehu!", pt: "Vim do Brasil. Amo muito a Etiópia!", en: "I came from Brazil. I love Ethiopia very much!", ok: true },
              { am: "አይ፣ አላውቅም።", tr: "ay, alawq'im.", pt: "Não, não sei.", en: "No, I don't know.", ok: false },
              { am: "ደረሰኝ እፈልጋለሁ።", tr: "dereseny ifelligallehu.", pt: "Preciso de recibo.", en: "I need a receipt.", ok: false }
            ]
          },
          {
            partner_id: "s05",
            partner_am: "ዛሬ የጾም ቀን ነው። ቡና ጠጡ!",
            partner_tr: "zare ye-ts'om q'en new. buna t'et'u!",
            partner_pt: "Hoje é dia de jejum. Venham tomar um café! (plural)",
            partner_en: "Today is a fasting day. Come drink coffee! (plural)",
            q_pt: "Honre a fé do vizinho sem debater:",
            q_en: "Honor your neighbour's fast without debating:",
            opts: [
              { am: "መልካም ጾም! ኢትዮጵያ የቆየ የክርስትና ታሪክ ያላት አገር ናት።", tr: "melkam ts'om! Ityop'iya yeq'oye yekristina tarik yalat ager nat.", pt: "Bom jejum! A Etiópia tem uma antiga história cristã.", en: "Have a blessed fast! Ethiopia has an ancient Christian history.", ok: true },
              { am: "ችግርህ ምንድን ነው?", tr: "chigirih mindin new?", pt: "Qual é o seu problema?", en: "What is your problem?", ok: false },
              { am: "አልገባኝም።", tr: "algebanyim.", pt: "Não entendi.", en: "I don't understand.", ok: false }
            ]
          },
          {
            partner_id: "op03",
            partner_am: "አመሰግናለሁ! ቤተ ክርስቲያናችሁ የት ነው?",
            partner_tr: "amesegnalehu! bete kristiyanachihu yet new?",
            partner_pt: "Obrigado! Onde fica a igreja de vocês?",
            partner_en: "Thank you! Where is your church?",
            q_pt: "Feche com o convite simples de João 1:46:",
            q_en: "Close with the gentle John 1:46 invitation:",
            opts: [
              { am: "ለቤተሰብህ እጸልያለሁ፤ መጥተህ እየው!", tr: "le-betesebih its'eliyalehu; met'teh iyew!", pt: "Vou orar pela sua família; venha e veja!", en: "I will pray for your family; come and see!", ok: true },
              { am: "በቃ!", tr: "beq'a!", pt: "Pronto / chega!", en: "Enough!", ok: false },
              { am: "እንዴት ናችሁ?", tr: "indet nachihu?", pt: "Como vão vocês?", en: "How are you all?", ok: false }
            ]
          }
        ]
      },
      op04: {
        scene_pt: "Mercado & Aluguel · Arba Minch (40 Fontes) & Mercato",
        scene_en: "Market & Hall Rental · Arba Minch (Forty Springs) & Mercato",
        landmark_pt: "📍 Arba Minch (አርባ ምንጭ, '40 Fontes') & Mercato: entre os tecelões Dorze no sul e o grande Mercato em Adis, negociar com calma gera confiança.",
        landmark_en: "📍 Arba Minch (አርባ ምንጭ, 'Forty Springs') & Mercato: from southern Dorze highland weavers to Addis's Mercato, calm Amharic builds trust.",
        turns: [
          {
            partner_id: "k09",
            partner_am: "ሰላም! ምን ልርዳችሁ?",
            partner_tr: "selam! min lirdachihu?",
            partner_pt: "Olá! Em que posso ajudar vocês?",
            partner_en: "Hello! How may I help you all?",
            q_pt: "Comece sempre com cordialidade antes do negócio:",
            q_en: "Always open with warm rapport before business:",
            opts: [
              { am: "ደህና ናችሁ? ቀስ ብለን እንነጋገር።", tr: "dehna nachihu? q'es bilen innegager.", pt: "Vocês estão bem? Vamos conversar com calma.", en: "Are you all well? Let us talk calmly.", ok: true },
              { am: "ስምህ ማን ነው?", tr: "simih man new?", pt: "Qual é o seu nome? (para homem)", en: "What is your name? (to a man)", ok: false },
              { am: "ቻው!", tr: "chaw!", pt: "Tchau!", en: "Bye!", ok: false }
            ]
          },
          {
            partner_id: "op04",
            partner_am: "እሺ፣ ስለ ኪራይ እንነጋገር።",
            partner_tr: "ishi, sile kiray innegager.",
            partner_pt: "Certo, vamos falar sobre o aluguel.",
            partner_en: "Okay, let's talk about the rent.",
            q_pt: "Identifique quem decide e peça recibo:",
            q_en: "Identify the decision-maker and ask for a receipt:",
            opts: [
              { am: "ውሳኔውን የሚወስነው ማን ነው? ደረሰኝ እፈልጋለሁ።", tr: "wisanewin yemiwesinew man new? dereseny ifelligallehu.", pt: "Quem toma a decisão? Eu preciso de recibo.", en: "Who makes the decision? I need a receipt.", ok: true },
              { am: "አብረን እንብላ!", tr: "abren inibla!", pt: "Vamos comer juntos!", en: "Let's eat together!", ok: false },
              { am: "አይዞሽ!", tr: "ayizosh!", pt: "Coragem (f)!", en: "Take heart (f)!", ok: false }
            ]
          },
          {
            partner_id: "g09",
            partner_am: "እሺ ፓስተር፣ ደረሰኝ እሰጣችኋለሁ።",
            partner_tr: "ishi pastor, dereseny iset'achihwalehu.",
            partner_pt: "Certo pastor, vou dar o recibo a vocês.",
            partner_en: "Okay pastor, I will give you all a receipt.",
            q_pt: "Encerre com um agradecimento caloroso:",
            q_en: "Close with a warm Ethiopian thank-you:",
            opts: [
              { am: "እግዚአብሔር ይስጥልኝ! መልካም ቀን!", tr: "igziabher yist'ilign! melkam q'en!", pt: "Deus retribua! Tenha um bom dia!", en: "May God repay you! Have a good day!", ok: true },
              { am: "አይ!", tr: "ay!", pt: "Não!", en: "No!", ok: false },
              { am: "ለምን?", tr: "lemin?", pt: "Por quê?", en: "Why?", ok: false }
            ]
          }
        ]
      }
    };
  }

  function render() {
    injectCSS();
    const U = window.UniLingo;
    const pt = U.lang() === "pt";
    const st = loadTC();
    const td = todayStr();
    const doneToday = Object.keys(st.methodsByDay[td] || {}).filter(
      (k) => st.methodsByDay[td][k]
    ).length;

    const tabs = [
      ["methods", pt ? "1 · 8 Métodos" : "1 · 8 Methods"],
      ["legend", pt ? "2 · Lenda 60s" : "2 · 60s Legend"],
      ["ops", pt ? "3 · Operações" : "3 · Field Ops"],
      ["shadow", pt ? "4 · Shadow & Ejetivos" : "4 · Shadow & Ejectives"],
      ["debrief", pt ? "5 · Debriefing" : "5 · Debrief Log"]
    ];

    return `
<section class="lhero tc-hero">
  <div class="lhero-in">
    <div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa" width="68" height="68"></div>
    <div style="flex:1">
      <div class="lhero-meta">
        <a class="back-lnk" href="#inicio">${pt ? "← Início" : "← Home"}</a>
        <span class="done-pill">⚡ ${doneToday}/8 ${pt ? "hoje" : "today"}</span>
        ${st.amharicDays[td] ? `<span class="done-pill" style="background:#fff;color:#0b6b45">🇪🇹 ${pt ? "Dia 100% Amárico ATIVO" : "Amharic-Only Day ON"}</span>` : ""}
      </div>
      <h1>${pt ? "Laboratório de Fluência Nativa · Mossad / CIA / Ulpan" : "Mossad / CIA / Ulpan Native-Fluency Lab"}</h1>
      <p>${pt ? "Protocolos reais de imersão, lenda de 60 segundos, ensaio de campo, shadowing, ouvido para ejetivos e diário de debriefing." : "Real immersion protocols, 60-second personal legend, field-op roleplay, shadowing, ejective ear trainer, and after-action debrief log."}</p>
    </div>
  </div>
</section>
<div class="ltabs" role="tablist" id="tc-tabs">
  ${tabs
    .map(
      ([k, lbl]) =>
        `<button class="ltab" type="button" data-tctab="${k}" aria-pressed="${activeTab === k}">${U.esc(lbl)}</button>`
    )
    .join("")}
</div>
<div id="tc-body"></div>`;
  }

  /* ==================== TAB 1: 8 METHODS ==================== */
  function renderMethods(body, U) {
    const pt = U.lang() === "pt";
    const tc = (U.WAVE2 && U.WAVE2.intel_tradecraft) || {};
    const methods = tc.eight_methods || [];
    const ulpan = tc.ulpan_challenge || {};
    const st = loadTC();
    const td = todayStr();
    const dayMap = st.methodsByDay[td] || {};
    const doneCount = methods.filter((_, i) => dayMap[i]).length;
    const isAmDay = !!st.amharicDays[td];
    const totalAmDays = Object.values(st.amharicDays).filter(Boolean).length;
    const mins = st.immersionMin[td] || 0;
    const minPct = Math.min(100, Math.round((mins / 30) * 100));
    const sp = ulpan.safety_phrase || { id: "sh03", am: "በእንግሊዝኛ ልናገር?", tr: "be-in-gli-zi-nya lin-na-ger?", pt: "Posso falar em inglês?", en: "May I say it in English?" };
    const rules = pt ? ulpan.rules_pt || [] : ulpan.rules_en || [];

    body.innerHTML = `
${U.coach(
  pt
    ? "<b>Anbessa diz:</b> Fluência não nasce só de ler gramática — nasce de disciplina diária de campo. Marque os métodos que você praticar hoje!"
    : "<b>Anbessa says:</b> Fluency isn't built from grammar books alone — it's built by daily field habits. Tick off every method you practice today!",
  "sh03"
)}

<div class="tc-ulpan">
  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
    <div>
      <h3 style="margin:0 0 4px">${U.esc(pt ? ulpan.title_pt || "Desafio Ulpan · Dia 100% Amárico" : ulpan.title_en || "Ulpan Amharic-Only Challenge")}</h3>
      <p class="small mut" style="margin:0">${pt ? "Ative o modo imersão hoje e registre seus minutos de amárico vivo." : "Toggle immersion mode today and log your live Amharic minutes."}</p>
    </div>
    <button class="tc-toggle" type="button" id="tc-amday" aria-pressed="${isAmDay}">
      <span>${isAmDay ? "✅" : "🎯"}</span>
      <span>${isAmDay ? (pt ? "Dia 100% Amárico: ATIVO" : "Amharic-Only Day: ON") : (pt ? "Ativar Dia 100% Amárico" : "Start Amharic-Only Day")}</span>
    </button>
  </div>

  <div class="tc-stat-row">
    <span class="pill">🗓 ${pt ? "Dias Ulpan completos:" : "Ulpan days logged:"} <b>${totalAmDays}</b></span>
    <span class="pill">⏱ ${pt ? "Imersão hoje:" : "Today's immersion:"} <b>${mins} / 30 min</b></span>
    <button class="ib" type="button" data-addmin="5">+5 min</button>
    <button class="ib" type="button" data-addmin="15">+15 min</button>
    <button class="ib" type="button" data-addmin="30">+30 min</button>
    ${mins > 0 ? `<button class="ib" type="button" id="tc-min-reset">${pt ? "Zerar" : "Reset"}</button>` : ""}
  </div>
  <div class="prog" style="margin-top:10px"><i style="width:${Math.max(minPct, mins ? 6 : 0)}%"></i></div>

  <div class="box" style="margin:12px 0 8px;background:var(--bg)">
    <div class="small mut" style="font-weight:800;text-transform:uppercase">${pt ? "Frase de segurança (regra dos 10 segundos)" : "Safety phrase (10-second rule)"}</div>
    <div class="am" style="font-size:26px;margin:4px 0">${sp.am}</div>
    <div class="small"><b>${U.esc(sp.tr)}</b> · ${U.esc(pt ? sp.pt : sp.en)}</div>
    ${U.ctl({ id: sp.id, am: sp.am }, true)}
  </div>
  <ul class="small" style="margin:8px 0 0;padding-left:20px">${rules.map((r) => `<li>${U.esc(r)}</li>`).join("")}</ul>
</div>

<div class="sechead" style="justify-content:space-between">
  <h2 style="margin:12px 0 4px">${pt ? "Os 8 Métodos de Treinamento" : "The 8 Intelligence & Military Methods"}</h2>
  <span class="pill">${doneCount} / ${methods.length} ${pt ? "concluídos hoje" : "done today"}</span>
</div>
<div class="prog" style="margin-bottom:10px"><i style="width:${methods.length ? Math.round((doneCount / methods.length) * 100) : 0}%"></i></div>

<div class="tc-grid">
  ${methods
    .map((m, i) => {
      const checked = !!dayMap[i];
      return `
  <div class="tc-card ${checked ? "done" : ""}">
    <div class="tc-head">
      <div style="display:flex;gap:10px;align-items:center">
        <span class="tc-num">${m.num}</span>
        <div>
          <span class="tag cat" style="margin-bottom:4px">${U.esc(m.origin)}</span>
          <h3 class="tc-title">${U.esc(pt ? m.title_pt : m.title_en)}</h3>
        </div>
      </div>
    </div>
    <p class="small" style="margin:0">${U.esc(pt ? m.desc_pt : m.desc_en)}</p>
    <div class="tc-drill"><b>${pt ? "Treino:" : "Drill:"}</b> ${U.esc(pt ? m.drill_pt : m.drill_en)}</div>
    <label class="tc-chk-row">
      <input type="checkbox" data-mchk="${i}" ${checked ? "checked" : ""}>
      <span>${checked ? (pt ? "Praticado hoje!" : "Practiced today!") : (pt ? "Marcar como praticado hoje (+3 XP)" : "Mark practiced today (+3 XP)")}</span>
    </label>
  </div>`;
    })
    .join("")}
</div>`;

    const amBtn = body.querySelector("#tc-amday");
    if (amBtn) {
      amBtn.onclick = () => {
        const s = loadTC();
        const nowOn = !s.amharicDays[td];
        s.amharicDays[td] = nowOn;
        if (nowOn && !s.xpAwarded["amday_" + td]) {
          s.xpAwarded["amday_" + td] = true;
          U.gain(10);
          U.toast(pt ? "🇪🇹 Dia 100% Amárico ativado! +10 XP" : "🇪🇹 Amharic-Only Day ON! +10 XP");
        }
        saveTC(s);
        renderMethods(body, U);
      };
    }

    body.querySelectorAll("[data-addmin]").forEach((b) => {
      b.onclick = () => {
        const add = parseInt(b.dataset.addmin, 10) || 5;
        const s = loadTC();
        const prev = s.immersionMin[td] || 0;
        s.immersionMin[td] = prev + add;
        if (prev < 30 && s.immersionMin[td] >= 30 && !s.xpAwarded["imm30_" + td]) {
          s.xpAwarded["imm30_" + td] = true;
          U.gain(10);
          U.toast(pt ? "Meta de 30 min de imersão atingida! +10 XP" : "30-min immersion goal reached! +10 XP");
        }
        saveTC(s);
        renderMethods(body, U);
      };
    });

    const resetBtn = body.querySelector("#tc-min-reset");
    if (resetBtn) {
      resetBtn.onclick = () => {
        const s = loadTC();
        s.immersionMin[td] = 0;
        saveTC(s);
        renderMethods(body, U);
      };
    }

    body.querySelectorAll("[data-mchk]").forEach((chk) => {
      chk.onchange = () => {
        const idx = chk.dataset.mchk;
        const s = loadTC();
        s.methodsByDay[td] = s.methodsByDay[td] || {};
        s.methodsByDay[td][idx] = chk.checked;
        if (chk.checked && !s.xpAwarded["m_" + td + "_" + idx]) {
          s.xpAwarded["m_" + td + "_" + idx] = true;
          U.gain(3);
          U.toast(pt ? "Método praticado! +3 XP" : "Method practiced! +3 XP");
        }
        saveTC(s);
        renderMethods(body, U);
      };
    });
  }

  /* ==================== TAB 2: 60s LEGEND BUILDER ==================== */
  function renderLegend(body, U) {
    clearTimers();
    const pt = U.lang() === "pt";
    const lb = (U.WAVE2 && U.WAVE2.intel_tradecraft && U.WAVE2.intel_tradecraft.legend_builder) || {};
    const lines = lb.lines || [];
    let st = loadTC();
    let memMode = false;
    let secLeft = 60;
    let running = false;

    const fillLine = (line) => {
      const rawName = (st.legend.name || activeAccountName() || "").trim();
      const nameVal = rawName || (pt ? "Seu Nome" : "Your Name");
      const countryVal = (st.legend.country || (pt ? "Brasil" : "Brazil")).trim() || (pt ? "Brasil" : "Brazil");
      const mObj = monthInfo(st.legend.months);

      let am = line.template_am;
      let tr = line.tr;
      let trText = pt ? line.pt : line.en;

      if (line.slot === "NAME") {
        am = am.replace("[___]", rawName ? toFidelName(rawName) : "…");
        tr = tr.replace("[___]", nameVal);
        trText = trText.replace("[___]", nameVal);
      } else if (line.slot === "COUNTRY") {
        am = am.replace("[___]", toFidelCountry(countryVal));
        tr = tr.replace("[___]", countryVal);
        trText = trText.replace("[___]", countryVal);
      } else if (line.slot === "MONTHS") {
        am = am.replace("[___]", mObj.am);
        tr = tr.replace("[___]", mObj.tr);
        trText = trText.replace("[___]", String(mObj.num));
      }
      return { am, tr, trText };
    };

    const drawLines = () => {
      const wrap = body.querySelector("#tc-leg-lines");
      if (!wrap) return;
      wrap.innerHTML = lines
        .map((line, i) => {
          const f = fillLine(line);
          return `
      <div class="tc-legend-line" data-lg="${line.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
          <span class="tag cat">${i + 1}/8${line.slot ? " · " + line.slot : ""}</span>
          ${memMode ? `<button class="ib" type="button" data-peek="${i}" style="min-height:34px;padding:4px 10px">${pt ? "Espiar" : "Peek"}</button>` : ""}
        </div>
        <div class="${memMode ? "tc-blur" : ""}" data-blur="${i}">
          <div class="am">${U.esc(f.am)}</div>
          <div class="tr" style="font-weight:700;color:var(--gd)">${U.esc(f.tr)}</div>
        </div>
        <div class="small" style="margin-top:4px"><b>${U.esc(f.trText)}</b></div>
        ${U.ctl({ id: line.id, am: f.am }, true)}
      </div>`;
        })
        .join("");

      wrap.querySelectorAll("[data-peek]").forEach((b) => {
        b.onclick = () => {
          const target = wrap.querySelector(`[data-blur="${b.dataset.peek}"]`);
          if (target) target.classList.toggle("revealed");
        };
      });
    };

    body.innerHTML = `
${U.coach(
  pt
    ? "<b>Anbessa diz:</b> Personalize sua história de 60 segundos abaixo. Ouça cada linha, depois ative o modo <b>Memorizado!</b> para recitar sem ler!"
    : "<b>Anbessa says:</b> Personalize your 60-second cover story below. Shadow every line, then switch on <b>Memorised!</b> mode to recite cold!",
  "lg01"
)}

<div class="tc-form">
  <div class="tc-field">
    <label for="tc-name">${pt ? "Seu Nome" : "Your Name"}</label>
    <input id="tc-name" type="text" value="${U.esc(st.legend.name)}" placeholder="${pt ? "Seu Nome" : "Your Name"}">
  </div>
  <div class="tc-field">
    <label for="tc-country">${pt ? "País de Origem" : "Home Country"}</label>
    <input id="tc-country" type="text" value="${U.esc(st.legend.country)}" placeholder="${pt ? "Brasil" : "Brazil"}">
  </div>
  <div class="tc-field">
    <label for="tc-months">${pt ? "Meses na Etiópia" : "Months in Ethiopia"}</label>
    <input id="tc-months" type="number" min="1" max="120" value="${U.esc(st.legend.months)}">
  </div>
</div>

<div class="tc-timer-box">
  <div class="tc-clock" id="tc-leg-clock">01:00</div>
  <div style="display:flex;flex-wrap:wrap;gap:8px;flex:1">
    <button class="btn" type="button" id="tc-leg-start">${pt ? "▶ Cronômetro 60s" : "▶ 60s Timer"}</button>
    <button class="btn o" type="button" id="tc-leg-reset">${pt ? "↺ Reiniciar" : "↺ Reset"}</button>
    <button class="btn y" type="button" id="tc-leg-playall">${pt ? "🔊 Ouvir Todas (8)" : "🔊 Play All (8)"}</button>
    <button class="tc-toggle" type="button" id="tc-leg-mem" aria-pressed="false">🧠 ${pt ? "Modo Memorizado!" : "Memorised! Test"}</button>
  </div>
</div>

<p class="small mut">${U.esc(pt ? lb.tip_pt : lb.tip_en)}</p>
<div id="tc-leg-lines"></div>
<div class="box" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between">
  <span class="small"><b>${pt ? "Recitou as 8 frases em menos de 60 segundos?" : "Recited all 8 lines under 60 seconds?"}</b></span>
  <button class="btn y" type="button" id="tc-leg-done">🏆 ${pt ? "Recitei de cor! (+15 XP)" : "Recited from memory! (+15 XP)"}</button>
</div>`;

    drawLines();

    const updateLegend = () => {
      st.legend.name = body.querySelector("#tc-name").value;
      st.legend.country = body.querySelector("#tc-country").value;
      st.legend.months = parseInt(body.querySelector("#tc-months").value, 10) || 1;
      saveTC(st);
      drawLines();
    };
    body.querySelector("#tc-name").oninput = updateLegend;
    body.querySelector("#tc-country").oninput = updateLegend;
    body.querySelector("#tc-months").oninput = updateLegend;

    const memBtn = body.querySelector("#tc-leg-mem");
    memBtn.onclick = () => {
      memMode = !memMode;
      memBtn.setAttribute("aria-pressed", String(memMode));
      drawLines();
    };

    const clockEl = body.querySelector("#tc-leg-clock");
    const startBtn = body.querySelector("#tc-leg-start");
    const fmt = (s) =>
      String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

    startBtn.onclick = () => {
      if (running) {
        clearInterval(legendTimerId);
        legendTimerId = null;
        running = false;
        startBtn.textContent = pt ? "▶ Continuar" : "▶ Resume";
        return;
      }
      if (secLeft <= 0) secLeft = 60;
      running = true;
      startBtn.textContent = pt ? "⏸ Pausar" : "⏸ Pause";
      legendTimerId = setInterval(() => {
        if (!document.body.contains(clockEl)) {
          clearTimers();
          return;
        }
        secLeft--;
        clockEl.textContent = fmt(Math.max(0, secLeft));
        if (secLeft <= 0) {
          clearInterval(legendTimerId);
          legendTimerId = null;
          running = false;
          startBtn.textContent = pt ? "▶ Cronômetro 60s" : "▶ 60s Timer";
          U.toast(pt ? "Tempo esgotado! 60 segundos completos." : "Time's up! 60 seconds complete.");
        }
      }, 1000);
    };

    body.querySelector("#tc-leg-reset").onclick = () => {
      clearInterval(legendTimerId);
      legendTimerId = null;
      running = false;
      secLeft = 60;
      clockEl.textContent = "01:00";
      startBtn.textContent = pt ? "▶ Cronômetro 60s" : "▶ 60s Timer";
    };

    body.querySelector("#tc-leg-playall").onclick = async () => {
      for (const line of lines) {
        const card = body.querySelector(`[data-lg="${line.id}"]`);
        if (!card || !document.body.contains(card)) break;
        body.querySelectorAll(".tc-legend-line.speaking").forEach((el) => el.classList.remove("speaking"));
        card.classList.add("speaking");
        card.scrollIntoView({ block: "nearest", behavior: "smooth" });
        await U.play(line.id, false, 1);
      }
      body.querySelectorAll(".tc-legend-line.speaking").forEach((el) => el.classList.remove("speaking"));
    };

    body.querySelector("#tc-leg-done").onclick = () => {
      U.gain(15);
      U.toast(pt ? "አንበሳ! Lenda de 60s dominada! +15 XP" : "አንበሳ! 60s Legend mastered! +15 XP");
    };
  }

  /* ==================== TAB 3: FIELD OPS ROLEPLAY ==================== */
  function renderOps(body, U) {
    const pt = U.lang() === "pt";
    const ops = (U.WAVE2 && U.WAVE2.intel_tradecraft && U.WAVE2.intel_tradecraft.field_ops) || [];
    const dialogues = getOpDialogues();
    let curOpId = ops[0] ? ops[0].id : "op01";

    const drawOp = () => {
      const st = loadTC();
      const op = ops.find((x) => x.id === curOpId) || ops[0];
      if (!op) return;
      const dlg = dialogues[op.id];
      let turnIdx = 0;
      let correctCount = 0;

      body.innerHTML = `
${U.coach(
  pt
    ? "<b>Anbessa diz:</b> Ensaie a operação antes de ir para a rua ou para a igreja! Ouça o áudio completo e depois treine turno por turno."
    : "<b>Anbessa says:</b> Rehearse the op before stepping into the street or church! Listen to the briefing, then run the stepped roleplay.",
  op.id
)}

<div class="tc-op-tabs">
  ${ops
    .map(
      (o, idx) =>
        `<button class="ftag" type="button" data-op="${o.id}" aria-pressed="${o.id === curOpId}">${st.opsDone[o.id] ? "✅ " : ""}${idx + 1}. ${U.esc(pt ? o.title_pt.replace(/^Op \d+\s*·\s*/, "") : o.title_en.replace(/^Op \d+\s*·\s*/, ""))}</button>`
    )
    .join("")}
</div>

<div class="tc-card" style="margin-bottom:14px">
  <div class="badges">
    <span class="tag">${U.esc(pt ? op.title_pt : op.title_en)}</span>
    ${st.opsDone[op.id] ? `<span class="tag cat">✓ ${pt ? "Ensaiado" : "Rehearsed"}</span>` : ""}
  </div>
  <p class="small" style="margin:2px 0"><b>${pt ? "Objetivo:" : "Goal:"}</b> ${U.esc(pt ? op.goal_pt : op.goal_en)}</p>
  <div class="am" style="font-size:clamp(22px,3.2vw,28px)">${op.am}</div>
  <div class="tr" style="font-weight:700;color:var(--gd)">${U.esc(op.tr)}</div>
  <div class="small" style="margin-top:2px">${U.esc(pt ? op.pt : op.en)}</div>
  <div class="tc-drill"><b>${U.esc(pt ? op.exit_line_pt : op.exit_line_en)}</b></div>
  ${U.ctl({ id: op.id, am: op.am }, false)}
</div>

<div class="box" id="tc-op-sim"></div>`;

      body.querySelectorAll("[data-op]").forEach((b) => {
        b.onclick = () => {
          curOpId = b.dataset.op;
          drawOp();
        };
      });

      const simEl = body.querySelector("#tc-op-sim");
      const drawTurn = () => {
        if (!dlg || !dlg.turns) return;
        if (turnIdx >= dlg.turns.length) {
          const s = loadTC();
          s.opsDone[op.id] = true;
          saveTC(s);
          U.gain(5);
          simEl.innerHTML = `
          <div class="tip" style="margin:0">
            <h3 style="margin:0 0 6px">🏆 ${pt ? "Operação Ensaiada com Sucesso! (+5 XP)" : "Field Op Rehearsed! (+5 XP)"}</h3>
            <p class="small" style="margin:0 0 10px">${pt ? `Você acertou ${correctCount} de ${dlg.turns.length} turnos no primeiro toque.` : `You nailed ${correctCount} of ${dlg.turns.length} turns on the first try.`}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn" type="button" id="tc-op-retry">${pt ? "Ensaiar Novamente" : "Rehearse Again"}</button>
              <button class="btn y" type="button" id="tc-op-next">${pt ? "Próxima Operação →" : "Next Field Op →"}</button>
            </div>
          </div>`;
          simEl.querySelector("#tc-op-retry").onclick = () => {
            turnIdx = 0;
            correctCount = 0;
            drawTurn();
          };
          simEl.querySelector("#tc-op-next").onclick = () => {
            const idx = ops.findIndex((x) => x.id === curOpId);
            curOpId = ops[(idx + 1) % ops.length].id;
            drawOp();
          };
          return;
        }

        const turn = dlg.turns[turnIdx];
        const shuffled = U.sh(turn.opts);
        let firstTry = true;
        let locked = false;

        simEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
          <span class="tag cat">${U.esc(pt ? dlg.scene_pt : dlg.scene_en)}</span>
          <span class="small mut"><b>${pt ? "Turno" : "Turn"} ${turnIdx + 1} / ${dlg.turns.length}</b></span>
        </div>
        ${dlg.landmark_pt ? `<div class="small mut" style="background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:8px 11px;margin-bottom:10px">${U.esc(pt ? dlg.landmark_pt : dlg.landmark_en)}</div>` : ""}
        <div class="chat" style="margin-bottom:12px">
          <div class="msg A">
            <div class="who">${pt ? "Pessoa local diz:" : "Local says:"}</div>
            <div class="am">${turn.partner_am}</div>
            <div class="small"><b>${U.esc(turn.partner_tr)}</b></div>
            <div class="small mut">${U.esc(pt ? turn.partner_pt : turn.partner_en)}</div>
            ${U.ctl({ id: turn.partner_id, am: turn.partner_am }, true)}
          </div>
        </div>
        <p style="margin:6px 0"><b>${U.esc(pt ? turn.q_pt : turn.q_en)}</b></p>
        <div class="opts">
          ${shuffled
            .map(
              (o, i) => `
          <button class="opt" type="button" data-oi="${i}">
            <div class="am">${o.am}</div>
            <div class="small" style="color:var(--gd)">${U.esc(o.tr)}</div>
            <div class="small mut">${U.esc(pt ? o.pt : o.en)}</div>
          </button>`
            )
            .join("")}
        </div>
        <div class="fb" id="tc-op-fb" aria-live="polite"></div>`;

        simEl.querySelectorAll("[data-oi]").forEach((btn) => {
          btn.onclick = () => {
            if (locked) return;
            const choice = shuffled[+btn.dataset.oi];
            const fb = simEl.querySelector("#tc-op-fb");
            if (choice.ok) {
              locked = true;
              btn.classList.add("ok");
              if (firstTry) correctCount++;
              if (U.feedback) U.feedback(true, { el: btn });
              fb.innerHTML = `<span style="color:var(--gd)">✓ ${pt ? "Perfeito! Resposta natural e acolhedora." : "Spot on! Natural and warm response."}</span> <button class="btn" type="button" id="tc-turn-next">${pt ? "Próximo Turno →" : "Next Turn →"}</button>`;
              fb.querySelector("#tc-turn-next").onclick = () => {
                turnIdx++;
                drawTurn();
              };
            } else {
              firstTry = false;
              btn.classList.add("no");
              if (U.feedback) U.feedback(false, { el: btn });
              fb.innerHTML = `<span style="color:var(--red)">${pt ? "Essa não encaixa na situação. Tente outra resposta!" : "That doesn't fit this moment. Try another reply!"}</span>`;
            }
          };
        });
      };
      drawTurn();
    };
    drawOp();
  }

  /* ==================== TAB 4: SHADOWING & EJECTIVE EAR TRAINER ==================== */
  function renderShadow(body, U) {
    clearTimers();
    const pt = U.lang() === "pt";
    const tc = (U.WAVE2 && U.WAVE2.intel_tradecraft) || {};
    const sb = tc.shadowing_backchaining || {};
    const proto = sb.shadowing_protocol || {};
    const bc = sb.back_chaining || {};
    const fillers = (sb.discourse_fillers && sb.discourse_fillers.items) || [];
    const pairs = tc.ejective_minimal_pairs || [];

    const checkPhrase = proto.check_phrase || { id: "sh01", am: "አነባበቤ ትክክል ነው?", tr: "a-ne-ba-be-be ti-ki-kil new?", pt: "A minha pronúncia está correta?", en: "Is my pronunciation right?" };
    const bcEx = bc.example || { id: "sh02", am: "እንነጋገራለን", tr: "in-ne-ga-ge-ra-len", pt: "Nós conversaremos", en: "We will talk", chain: [] };
    const steps = pt ? proto.steps_pt || [] : proto.steps_en || [];

    let totalSec = 600;
    let leftSec = 600;
    let sRunning = false;
    let earIdx = 0;
    let earScore = 0;
    let earDeck = U.sh(pairs);
    let earMode = "quiz"; // "quiz" or "study"

    const fmt = (s) =>
      String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

    body.innerHTML = `
${U.coach(
  pt
    ? "<b>Anbessa diz:</b> Faça 10 minutos de shadowing copiando o ritmo, monte verbos de trás para frente e afie o ouvido para os ejetivos!"
    : "<b>Anbessa says:</b> Run 10 minutes of rhythm shadowing, back-chain long verbs, and train your ear to spot crisp Ethiopian ejectives!",
  "sh01"
)}

<h2 style="margin-top:8px">🎧 ${pt ? "Protocolo de Shadowing (10 min)" : "10-Minute Shadowing Protocol"}</h2>
<div class="tc-timer-box">
  <div class="tc-clock" id="tc-sh-clock">10:00</div>
  <div style="display:flex;flex-wrap:wrap;gap:8px;flex:1">
    <button class="btn" type="button" id="tc-sh-start">${pt ? "▶ Iniciar 10 min" : "▶ Start 10 min"}</button>
    <button class="btn o" type="button" id="tc-sh-2m">${pt ? "⚡ Sprint 2 min" : "⚡ 2-min Sprint"}</button>
    <button class="btn o" type="button" id="tc-sh-reset">${pt ? "↺ Reiniciar" : "↺ Reset"}</button>
  </div>
</div>
<div class="prog" style="margin-bottom:12px"><i id="tc-sh-bar" style="width:0%"></i></div>

<div class="tc-grid-2">
  <div class="tc-card">
    <h3 style="margin:0">${pt ? "5 Passos do Shadowing" : "5 Shadowing Steps"}</h3>
    <ol class="small" style="margin:4px 0;padding-left:20px;line-height:1.55">
      ${steps.map((st) => `<li>${U.esc(st.replace(/^\d+\.\s*/, ""))}</li>`).join("")}
    </ol>
    <div class="ice-box" style="margin-top:auto">
      <div class="ice-hd">${pt ? "Pergunta ao nativo (áudio sh01)" : "Ask a native speaker (audio sh01)"}</div>
      <div class="am">${checkPhrase.am}</div>
      <div class="tr">${U.esc(checkPhrase.tr)}</div>
      <div class="small">${U.esc(pt ? checkPhrase.pt : checkPhrase.en)}</div>
      ${U.ctl({ id: checkPhrase.id, am: checkPhrase.am }, true)}
    </div>
  </div>

  <div class="tc-card">
    <h3 style="margin:0">${U.esc(pt ? bc.title_pt : bc.title_en)}</h3>
    <p class="small mut" style="margin:0">${U.esc(pt ? bc.desc_pt : bc.desc_en)}</p>
    <div style="margin:6px 0">
      <div class="am" style="font-size:32px">${bcEx.am}</div>
      <div class="tr" style="font-weight:700;color:var(--gd)">${U.esc(bcEx.tr)}</div>
      <div class="small">${U.esc(pt ? bcEx.pt : bcEx.en)}</div>
      ${U.ctl({ id: bcEx.id, am: bcEx.am }, true)}
    </div>
    <div class="small mut" style="font-weight:700">${pt ? "Toque em cada bloco de trás para frente:" : "Tap each syllable step backward to forward:"}</div>
    <div class="tc-chain" id="tc-chain">
      ${(bcEx.chain || [])
        .map(
          (ch, idx) =>
            `<button class="tc-chain-step ${idx === 0 ? "active" : ""}" type="button" data-ch="${idx}">${U.esc(ch)}</button>`
        )
        .join("")}
    </div>
  </div>
</div>

<h2>💬 ${U.esc(pt ? (sb.discourse_fillers && sb.discourse_fillers.title_pt) || "6 Conectores Nativos" : (sb.discourse_fillers && sb.discourse_fillers.title_en) || "6 Amharic Discourse Fillers")}</h2>
<div class="tc-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
  ${fillers
    .map(
      (f) => `
  <div class="tc-card" style="padding:12px 14px">
    <div class="am" style="font-size:28px">${f.am}</div>
    <div class="tr" style="font-weight:700;color:var(--gd)">${U.esc(f.tr)}</div>
    <div class="small">${U.esc(pt ? f.pt : f.en)}</div>
    <div class="ctl" style="margin-top:6px">
      <button class="ib p" type="button" data-spk="${U.esc(f.am)}">🔊 ${pt ? "Ouvir" : "Speak"}</button>
      <a class="ib" href="https://translate.google.com/?sl=am&tl=${U.lang()}&text=${encodeURIComponent(f.am)}&op=translate" target="_blank" rel="noopener">↗ GT</a>
    </div>
  </div>`
    )
    .join("")}
</div>

<div class="sechead" style="justify-content:space-between;margin-top:20px">
  <h2>🎯 ${pt ? "Treinador de Ouvido · Ejetivos (mp01–mp06)" : "Ejective Ear Trainer (mp01–mp06)"}</h2>
  <div class="ftags" style="margin:0">
    <button class="ftag" type="button" id="tc-ear-q" aria-pressed="true">${pt ? "Quiz de Ouvido" : "Ear Quiz"}</button>
    <button class="ftag" type="button" id="tc-ear-s" aria-pressed="false">${pt ? "Estudar os 6 Pares" : "Study All 6 Pairs"}</button>
  </div>
</div>
<div id="tc-ear-box"></div>`;

    /* Shadowing timer logic */
    const clockEl = body.querySelector("#tc-sh-clock");
    const barEl = body.querySelector("#tc-sh-bar");
    const startBtn = body.querySelector("#tc-sh-start");

    const tickUI = () => {
      clockEl.textContent = fmt(Math.max(0, leftSec));
      const pct = totalSec > 0 ? Math.round(((totalSec - leftSec) / totalSec) * 100) : 0;
      barEl.style.width = pct + "%";
    };

    const startShadow = () => {
      if (sRunning) {
        clearInterval(shadowTimerId);
        shadowTimerId = null;
        sRunning = false;
        startBtn.textContent = pt ? "▶ Continuar" : "▶ Resume";
        return;
      }
      if (leftSec <= 0) leftSec = totalSec;
      sRunning = true;
      startBtn.textContent = pt ? "⏸ Pausar" : "⏸ Pause";
      shadowTimerId = setInterval(() => {
        if (!document.body.contains(clockEl)) {
          clearTimers();
          return;
        }
        leftSec--;
        tickUI();
        if (leftSec <= 0) {
          clearInterval(shadowTimerId);
          shadowTimerId = null;
          sRunning = false;
          startBtn.textContent = pt ? "▶ Iniciar 10 min" : "▶ Start 10 min";
          U.gain(10);
          U.toast(pt ? "Sessão de Shadowing concluída! +10 XP" : "Shadowing session complete! +10 XP");
        }
      }, 1000);
    };

    startBtn.onclick = startShadow;
    body.querySelector("#tc-sh-2m").onclick = () => {
      clearInterval(shadowTimerId);
      shadowTimerId = null;
      sRunning = false;
      totalSec = 120;
      leftSec = 120;
      tickUI();
      startShadow();
    };
    body.querySelector("#tc-sh-reset").onclick = () => {
      clearInterval(shadowTimerId);
      shadowTimerId = null;
      sRunning = false;
      totalSec = 600;
      leftSec = 600;
      tickUI();
      startBtn.textContent = pt ? "▶ Iniciar 10 min" : "▶ Start 10 min";
    };

    /* Back-chaining interactive steps */
    body.querySelectorAll("[data-ch]").forEach((b) => {
      b.onclick = () => {
        body.querySelectorAll("[data-ch]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        if (+b.dataset.ch === (bcEx.chain || []).length - 1) {
          U.play(bcEx.id, false, 1);
        }
      };
    });

    /* Fillers speech */
    body.querySelectorAll("[data-spk]").forEach((b) => {
      b.onclick = () => speakAm(b.dataset.spk, U);
    });

    /* Ejective Ear Trainer */
    const earBox = body.querySelector("#tc-ear-box");
    const qBtn = body.querySelector("#tc-ear-q");
    const sBtn = body.querySelector("#tc-ear-s");

    const drawEar = () => {
      qBtn.setAttribute("aria-pressed", String(earMode === "quiz"));
      sBtn.setAttribute("aria-pressed", String(earMode === "study"));

      if (earMode === "study") {
        earBox.innerHTML = `<div class="tc-grid-2">${pairs
          .map(
            (p) => `
        <div class="tc-card">
          <div class="badges"><span class="tag">${U.esc(p.contrast)}</span></div>
          <div class="tc-pair-row">
            <div class="tc-pair-side">
              <div class="small mut">${pt ? "Simples" : "Plain"}</div>
              <div class="am">${p.plain_am}</div>
              <div class="small"><b>${U.esc(p.plain_tr)}</b> · ${U.esc(pt ? p.plain_pt : p.plain_en)}</div>
            </div>
            <div class="tc-pair-side ej">
              <div class="small mut" style="color:var(--gold-ink)">${pt ? "Ejetivo / Contraste" : "Ejective / Contrast"}</div>
              <div class="am">${p.ejective_am}</div>
              <div class="small"><b>${U.esc(p.ejective_tr)}</b> · ${U.esc(pt ? p.ejective_pt : p.ejective_en)}</div>
            </div>
          </div>
          <div class="tc-drill">${U.esc(pt ? p.cue_pt : p.cue_en)}</div>
          ${U.ctl({ id: p.id, am: p.tts }, true)}
        </div>`
          )
          .join("")}</div>`;
        return;
      }

      if (earIdx >= earDeck.length) {
        const st = loadTC();
        if (earScore > st.earBest) {
          st.earBest = earScore;
          saveTC(st);
        }
        if (window.UniLingoRewards && window.UniLingoRewards.onComplete) {
          window.UniLingoRewards.onComplete({ score: earScore, total: earDeck.length });
        }
        earBox.innerHTML = `
        <div class="tip">
          <h3 style="margin:0 0 6px">🎯 ${pt ? `Treino Concluído: ${earScore} / ${earDeck.length}` : `Ear Training Complete: ${earScore} / ${earDeck.length}`}</h3>
          <p class="small" style="margin:0 0 10px">${pt ? "Recorde pessoal:" : "Personal best:"} <b>${st.earBest}/${pairs.length}</b></p>
          <button class="btn" type="button" id="tc-ear-again">${pt ? "Jogar de Novo" : "Play Again"}</button>
        </div>`;
        earBox.querySelector("#tc-ear-again").onclick = () => {
          earDeck = U.sh(pairs);
          earIdx = 0;
          earScore = 0;
          drawEar();
        };
        return;
      }

      const cur = earDeck[earIdx];
      const distractors = U.sh(pairs.filter((p) => p.id !== cur.id)).slice(0, 3);
      const choices = U.sh([cur, ...distractors]);
      let locked = false;

      earBox.innerHTML = `
      <div class="q">
        <div class="qn">${pt ? "Par mínimo" : "Minimal pair"} ${earIdx + 1} / ${earDeck.length} · ${pt ? "Placar" : "Score"}: ${earScore}</div>
        <div class="qp">${pt ? "Ouça o áudio e escolha qual contraste de sons você ouviu:" : "Listen to the audio and pick which sound contrast you heard:"}</div>
        ${U.ctl({ id: cur.id, am: cur.tts }, true)}
        <div class="opts">
          ${choices
            .map(
              (c, i) => `
          <button class="opt" type="button" data-ec="${i}">
            <div style="font-weight:800">${U.esc(c.contrast)}</div>
            <div class="small mut"><span class="am" style="font-size:18px">${c.plain_am}</span> · <span class="am" style="font-size:18px">${c.ejective_am}</span></div>
          </button>`
            )
            .join("")}
        </div>
        <div class="fb" id="tc-ear-fb" aria-live="polite"></div>
      </div>`;

      earBox.querySelectorAll("[data-ec]").forEach((btn) => {
        btn.onclick = () => {
          if (locked) return;
          locked = true;
          const picked = choices[+btn.dataset.ec];
          const ok = picked.id === cur.id;
          btn.classList.add(ok ? "ok" : "no");
          if (ok) {
            earScore++;
            U.gain(3);
            if (U.feedback) U.feedback(true, { id: cur.id, xp: 3, el: btn });
          } else {
            const rightIdx = choices.findIndex((c) => c.id === cur.id);
            const rightBtn = earBox.querySelector(`[data-ec="${rightIdx}"]`);
            if (rightBtn) rightBtn.classList.add("ok");
            if (U.feedback) U.feedback(false, { id: cur.id, el: btn });
          }
          const fb = earBox.querySelector("#tc-ear-fb");
          fb.innerHTML = `
            <div style="width:100%">
              <div style="color:${ok ? "var(--gd)" : "var(--red)"};margin-bottom:6px">${ok ? (pt ? "✓ Ouvido afiado! +3 XP" : "✓ Sharp ear! +3 XP") : (pt ? "Quase! Veja o par certo em verde." : "Close! Correct contrast highlighted in green.")}</div>
              <div class="tc-drill" style="margin-bottom:10px"><b>${U.esc(cur.contrast)}:</b> ${U.esc(pt ? cur.cue_pt : cur.cue_en)}</div>
              <button class="btn" type="button" id="tc-ear-next">${pt ? "Próximo →" : "Next →"}</button>
            </div>`;
          fb.querySelector("#tc-ear-next").onclick = () => {
            earIdx++;
            drawEar();
          };
        };
      });
    };

    qBtn.onclick = () => {
      earMode = "quiz";
      drawEar();
    };
    sBtn.onclick = () => {
      earMode = "study";
      drawEar();
    };
    drawEar();
  }

  /* ==================== TAB 5: DEBRIEF LOG (AAR) ==================== */
  function buildPracticePrompt(entry, pt) {
    if (pt) {
      return [
        "Sou missionário/pastor aprendendo amárico (nível iniciante-intermediário).",
        `Contexto de hoje (${entry.date} · ${entry.context}):`,
        `- O que tentei dizer e travei: ${entry.tried || "(não informado)"}`,
        `- Palavras que ouvi e não entendi: ${entry.missed || "(não informado)"}`,
        entry.slips && entry.slips.length ? `- Pontos de atenção: ${entry.slips.join(", ")}` : "",
        `- 3 lacunas para treinar hoje à noite: ${entry.drills || "(gerar 3 frases)"}`,
        "Por favor, me dê as frases naturais em amárico (Fidel + transliteração + pronúncia para brasileiro + formas pessoal, masculino, feminino e plural) e 3 mini-diálogos curtos para eu praticar em voz alta."
      ]
        .filter(Boolean)
        .join("\n");
    }
    return [
      "I am a missionary/pastor learning Amharic (beginner-intermediate).",
      `Today's contact debrief (${entry.date} · ${entry.context}):`,
      `- What I tried to say & got stuck on: ${entry.tried || "(none)"}`,
      `- Words I heard from natives & missed: ${entry.missed || "(none)"}`,
      entry.slips && entry.slips.length ? `- Slip areas: ${entry.slips.join(", ")}` : "",
      `- 3 gaps to drill aloud tonight: ${entry.drills || "(suggest 3 lines)"}`,
      "Please give me natural Addis Ababa Amharic lines (Fidel + transliteration + pronunciation + personal, male, female, and plural forms) and 3 short roleplay drills to practice aloud."
    ]
      .filter(Boolean)
      .join("\n");
  }

  function copyText(text, U, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => U.toast(msg))
        .catch(() => fallbackCopy(text, U, msg));
    } else {
      fallbackCopy(text, U, msg);
    }
  }

  function fallbackCopy(text, U, msg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      U.toast(msg);
    } catch (e) {
      U.toast("Copy failed");
    }
    document.body.removeChild(ta);
  }

  function renderDebrief(body, U) {
    const pt = U.lang() === "pt";
    const dp = (U.WAVE2 && U.WAVE2.intel_tradecraft && U.WAVE2.intel_tradecraft.debrief_prompts) || {};
    const prompts = dp.prompts || [];
    const recovery = dp.recovery_engine || [];
    const logs = loadDebriefs();

    const contexts = pt
      ? ["Igreja (Piassa / Adwa)", "Bole / Aeroporto", "Bishoftu & Adama", "Hawassa (Lago)", "Arba Minch (40 Fontes)", "Mercato / Mercado", "Outro"]
      : ["Church (Piassa / Adwa)", "Bole / Airport", "Bishoftu & Adama", "Hawassa (Lakeside)", "Arba Minch (40 Springs)", "Mercato / Market", "Other"];

    const slipOpts = pt
      ? ["Gênero (m/f)", "Plural (እናንተ)", "Verbo no final (SOV)", "Ejetivos (ጠ/ቀ/ጸ/ጨ)"]
      : ["Gender (m/f)", "Plural (inante)", "Verb-final (SOV)", "Ejectives (t'/q'/ts'/ch')"];

    body.innerHTML = `
${U.coach(
  pt
    ? "<b>Anbessa diz:</b> Todo agente de campo faz debriefing no mesmo dia. Registre onde você travou hoje e copie o prompt pronto para treinar essas lacunas exatas!"
    : "<b>Anbessa says:</b> Every field officer debriefs the same day. Log where you got stuck today and copy a ready practice prompt for those exact gaps!",
  "k04"
)}

<div class="box">
  <h2 style="margin:0 0 8px">📋 ${U.esc(pt ? dp.title_pt || "Diário de Debriefing" : dp.title_en || "After-Action Debrief Log")}</h2>
  <details style="margin-bottom:10px">
    <summary class="small mut" style="cursor:pointer;font-weight:700">${pt ? "Ver as 5 perguntas do AAR (After-Action Review)" : "View the 5 AAR guiding questions"}</summary>
    <ul class="small" style="margin:6px 0 0;padding-left:20px">${prompts.map((p) => `<li>${U.esc(pt ? p.pt : p.en)}</li>`).join("")}</ul>
  </details>

  <div class="tc-form" style="margin:8px 0;padding:12px;border:1.5px solid var(--line)">
    <div class="tc-field">
      <label for="tc-db-ctx">${pt ? "1. Onde foi o contato real?" : "1. Where was today's contact?"}</label>
      <select id="tc-db-ctx">${contexts.map((c) => `<option value="${U.esc(c)}">${U.esc(c)}</option>`).join("")}</select>
    </div>
    <div class="tc-field">
      <label for="tc-db-tried">${pt ? "2. O que tentei dizer e travei?" : "2. What did I try to say & get stuck on?"}</label>
      <textarea id="tc-db-tried" placeholder="${pt ? "Ex.: Queria perguntar há quanto tempo ela mora em Bole..." : "E.g. Wanted to ask how long they have lived in Bole..."}"></textarea>
    </div>
    <div class="tc-field">
      <label for="tc-db-missed">${pt ? "3. Palavras que ouvi e não entendi" : "3. Words I heard & didn't recognize"}</label>
      <textarea id="tc-db-missed" placeholder="${pt ? "Ex.: Ouvi 'yelem' e 'beqa' no mercado..." : "E.g. Heard 'yelem' and 'beqa' at the market..."}"></textarea>
    </div>
    <div class="tc-field">
      <label for="tc-db-drills">${pt ? "4. 3 lacunas para treinar hoje à noite" : "4. 3 gaps to drill aloud tonight"}</label>
      <input id="tc-db-drills" type="text" placeholder="${pt ? "Ex.: pedir recibo, orar pela família, perguntar o bairro" : "E.g. ask for receipt, pray for family, ask neighbourhood"}">
    </div>
  </div>

  <div class="tc-chips" style="margin:8px 0 12px">
    ${slipOpts
      .map(
        (sl, i) =>
          `<label class="ftag" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" data-slip="${U.esc(sl)}" id="tc-sl-${i}"><span>${U.esc(sl)}</span></label>`
      )
      .join("")}
  </div>

  <div style="display:flex;flex-wrap:wrap;gap:10px">
    <button class="btn" type="button" id="tc-db-save">💾 ${pt ? "Salvar Debrief (+5 XP)" : "Save Debrief (+5 XP)"}</button>
    <button class="btn y" type="button" id="tc-db-copy-cur">📋 ${pt ? "Copiar Prompt de Treino" : "Copy Practice Prompt"}</button>
  </div>
</div>

<h2>🗂 ${pt ? `Registros Salvos (${logs.length})` : `Saved Debriefs (${logs.length})`}</h2>
${
  logs.length
    ? logs
        .map(
          (entry, idx) => `
<div class="tc-debrief-item">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
    <div><span class="tag cat">${U.esc(entry.date)}</span> <span class="tag era">${U.esc(entry.context)}</span></div>
    <div style="display:flex;gap:6px">
      <button class="ib p" type="button" data-dbcopy="${idx}">📋 ${pt ? "Copiar Prompt" : "Copy Prompt"}</button>
      <button class="ib" type="button" data-dbdel="${idx}" aria-label="${pt ? "Apagar" : "Delete"}">🗑</button>
    </div>
  </div>
  ${entry.tried ? `<p class="small" style="margin:8px 0 4px"><b>${pt ? "Tentei dizer:" : "Tried to say:"}</b> ${U.esc(entry.tried)}</p>` : ""}
  ${entry.missed ? `<p class="small" style="margin:4px 0"><b>${pt ? "Palavras perdidas:" : "Missed words:"}</b> ${U.esc(entry.missed)}</p>` : ""}
  ${entry.drills ? `<p class="small" style="margin:4px 0"><b>${pt ? "Treinar hoje:" : "Drill tonight:"}</b> ${U.esc(entry.drills)}</p>` : ""}
  ${entry.slips && entry.slips.length ? `<div class="tc-chips">${entry.slips.map((s) => `<span class="pill">${U.esc(s)}</span>`).join("")}</div>` : ""}
</div>`
        )
        .join("")
    : `<p class="mut small">${pt ? "Nenhum debriefing salvo ainda. Registre seu primeiro contato real acima!" : "No debriefs logged yet. Record your first real Amharic contact above!"}</p>`
}

<h2>🛡 ${pt ? "6 Frases de Recuperação (Nunca Trave em Campo)" : "6 Recovery Phrases (Never Freeze in the Field)"}</h2>
<div class="tc-grid">
  ${recovery
    .map((r, i) => {
      const audioId = i === 0 ? "k04" : i === 1 ? "k09" : null;
      return `
  <div class="tc-card" style="padding:14px">
    <div class="am" style="font-size:24px">${r.am}</div>
    <div class="tr" style="font-weight:700;color:var(--gd)">${U.esc(r.tr)}</div>
    <div class="small"><b>${U.esc(pt ? r.pt : r.en)}</b></div>
    ${
      audioId && U.BY && U.BY[audioId]
        ? U.ctl({ id: audioId, am: r.am }, true)
        : `<div class="ctl"><button class="ib p" type="button" data-rspk="${U.esc(r.am)}">🔊 ${pt ? "Ouvir" : "Speak"}</button><a class="ib" href="https://translate.google.com/?sl=am&tl=${U.lang()}&text=${encodeURIComponent(r.am)}&op=translate" target="_blank" rel="noopener">↗ GT</a></div>`
    }
  </div>`;
    })
    .join("")}
</div>`;

    const gatherDraft = () => {
      const slips = Array.from(body.querySelectorAll("[data-slip]:checked")).map(
        (el) => el.dataset.slip
      );
      return {
        id: Date.now(),
        date: todayStr(),
        context: body.querySelector("#tc-db-ctx").value,
        tried: body.querySelector("#tc-db-tried").value.trim(),
        missed: body.querySelector("#tc-db-missed").value.trim(),
        drills: body.querySelector("#tc-db-drills").value.trim(),
        slips
      };
    };

    body.querySelector("#tc-db-save").onclick = () => {
      const entry = gatherDraft();
      if (!entry.tried && !entry.missed && !entry.drills) {
        U.toast(
          pt
            ? "Escreva pelo menos uma frase ou palavra que você quer treinar!"
            : "Write at least one line or word you want to drill!"
        );
        return;
      }
      const list = loadDebriefs();
      list.unshift(entry);
      saveDebriefs(list);
      U.gain(5);
      U.toast(pt ? "Debrief salvo! +5 XP" : "Debrief saved! +5 XP");
      renderDebrief(body, U);
    };

    body.querySelector("#tc-db-copy-cur").onclick = () => {
      const entry = gatherDraft();
      const prompt = buildPracticePrompt(entry, pt);
      copyText(
        prompt,
        U,
        pt ? "Prompt de treino copiado!" : "Practice prompt copied!"
      );
    };

    body.querySelectorAll("[data-dbcopy]").forEach((b) => {
      b.onclick = () => {
        const list = loadDebriefs();
        const item = list[+b.dataset.dbcopy];
        if (!item) return;
        copyText(
          buildPracticePrompt(item, pt),
          U,
          pt ? "Prompt copiado para a área de transferência!" : "Practice prompt copied to clipboard!"
        );
      };
    });

    body.querySelectorAll("[data-dbdel]").forEach((b) => {
      b.onclick = () => {
        const list = loadDebriefs();
        list.splice(+b.dataset.dbdel, 1);
        saveDebriefs(list);
        renderDebrief(body, U);
      };
    });

    body.querySelectorAll("[data-rspk]").forEach((b) => {
      b.onclick = () => speakAm(b.dataset.rspk, U);
    });
  }

  function renderActiveTab(U) {
    const body = document.getElementById("tc-body");
    if (!body) return;
    clearTimers();
    if (activeTab === "methods") renderMethods(body, U);
    else if (activeTab === "legend") renderLegend(body, U);
    else if (activeTab === "ops") renderOps(body, U);
    else if (activeTab === "shadow") renderShadow(body, U);
    else if (activeTab === "debrief") renderDebrief(body, U);
    else renderMethods(body, U);
  }

  function init() {
    const U = window.UniLingo;
    if (!U) return;
    const tabsEl = document.getElementById("tc-tabs");
    if (tabsEl) {
      tabsEl.querySelectorAll("[data-tctab]").forEach((btn) => {
        btn.onclick = () => {
          activeTab = btn.dataset.tctab;
          tabsEl.querySelectorAll("[data-tctab]").forEach((b) => {
            b.setAttribute("aria-pressed", String(b.dataset.tctab === activeTab));
          });
          renderActiveTab(U);
        };
      });
    }
    renderActiveTab(U);
  }

  window.addEventListener("unilingo:account-changed", () => {
    const U = window.UniLingo;
    if (!U) return;
    if (location.hash === "#tradecraft" && document.getElementById("tc-body")) {
      renderActiveTab(U);
    }
  });

  window.UniLingoViews["tradecraft"] = { render, init };
})();
