(() => {
  "use strict";

  window.UniLingoViews = window.UniLingoViews || {};

  const TEAM_KEY = "unilingo-team-v1";
  const SRS_KEY = "unilingo-srs-v1";
  const ACT_KEY = "unilingo-activity-v1";
  const FREEZE_KEY = "unilingo-freeze-v1";
  const LOC_KEY = "unilingo-loc-v1";

  let activeTab = "all"; // "all" | "league" | "quests" | "anki"
  let ankiFlipped = false;
  let ankiCurrentId = null;
  let editingMemberId = null;
  let lastGeneratedCode = "";

  const DAY_MS = 24 * 60 * 60 * 1000;

  /* ---------- 33-Lesson Course Map & Module Labels ---------- */
  const LESSON_TITLES = {
    1: ["Fidel e Cumprimentos", "Fidel & Greetings"],
    2: ["Grupos de Fidel Parecidos", "Look-Alike Fidel Groups"],
    3: ["Vogais, Ejetivos e Duplas", "Vowels, Ejectives & Doubles"],
    4: ["Pronomes e Apresentação 60s", "Pronouns & 60s Intro"],
    5: ["Ser (ነው) vs Existir (አለ)", "To Be vs To Exist"],
    6: ["Verbo Ter (አለኝ)", "Verb 'To Have'"],
    7: ["Verbos Ir e Vir", "Verbs 'To Go' & 'To Come'"],
    8: ["Verbos Querer e Fazer", "Verbs 'To Want' & 'To Do'"],
    9: ["Tempos Verbais e Negação", "Tenses & Negation"],
    10: ["Gênero, Plural e Formal", "Gender, Plural & Polite"],
    11: ["8 Palavras de Pergunta", "8 Question Words"],
    12: ["Sufixos e Preposições", "Noun Tags & Prepositions"],
    13: ["Números e Birr", "Numbers & Birr"],
    14: ["Dias, Meses e Feriados", "Days, Months & Holidays"],
    15: ["O Relógio Etíope", "Ethiopian Clock"],
    16: ["Família e Anciãos", "Family & Elders"],
    17: ["Comida, Café (Buna) e Jejum", "Food, Coffee & Fasting"],
    18: ["Roupas, Tibeb e Corpo", "Clothes, Tibeb & Body"],
    19: ["Mercato, Minibus e Direções", "Market, Minibus & Directions"],
    20: ["Sentimentos e Saúde", "Feelings & Health"],
    21: ["Visitantes na Igreja", "Welcoming at Church"],
    22: ["Evangelismo e Visitas", "Evangelism & Home Visits"],
    23: ["Comandos de Púlpito e Oração", "Pulpit Commands & Prayer"],
    24: ["Aconselhamento Pastoral", "Pastoral Counseling"],
    25: ["Pontes Ortodoxas e Logística", "Orthodox Bridges & Logistics"],
    26: ["Bíblia e Raízes Semíticas", "Amharic Bible & Roots"],
    27: ["Púlpito · Trocando Heranças", "Pulpit · Exchanging Inheritances"],
    28: ["Púlpito · Gudifecha (Filho)", "Pulpit · Gudifecha (Sonship)"],
    29: ["Púlpito · Apelo ao Altar", "Pulpit · Altar Call"],
    30: ["Pregação Sem Intérprete", "Preaching Without Translator"],
    31: ["Ditados Etíopes", "Ethiopian Sayings"],
    32: ["Ícones Históricos", "Historical Icons"],
    33: ["Atualidade Etíope", "Modern Changemakers"],
  };

  const UNIT_BANDS = [
    { u: 1, pt: "U1", en: "U1", from: 1, to: 4 },
    { u: 2, pt: "U2", en: "U2", from: 5, to: 9 },
    { u: 3, pt: "U3", en: "U3", from: 10, to: 12 },
    { u: 4, pt: "U4", en: "U4", from: 13, to: 15 },
    { u: 5, pt: "U5", en: "U5", from: 16, to: 20 },
    { u: 6, pt: "U6", en: "U6", from: 21, to: 25 },
    { u: 7, pt: "U7", en: "U7", from: 26, to: 30 },
    { u: 8, pt: "U8", en: "U8", from: 31, to: 33 },
  ];

  const MODULE_LOCS = {
    curso: ["Curso 33 Lições", "33-Lesson Course"],
    biblia: ["Bíblia no Púlpito", "Pulpit & Bible"],
    "8020": ["Método 80/20 & Raízes", "80/20 & Roots"],
    tradecraft: ["Tradecraft & Ulpan", "Tradecraft & Ulpan"],
    desenhar: ["Desenhar Fidel", "Fidel Tracing"],
    quem: ["Quiz: Quem é?", "Who Is This? Quiz"],
    vocab500: ["Vocab 500 (80/20)", "Vocab 500 Vault"],
    commute: ["Modo Trânsito (Áudio)", "Commute Audio"],
    cloze: ["Modo Cloze", "Cloze Trainer"],
    historias: ["Histórias em Amárico", "Amharic Stories"],
    mnemonicos: ["Âncoras de Memória", "Memory Anchors"],
    avatar: ["Estúdio de Avatar", "Avatar Studio"],
    praticar: ["Central de Prática", "Practice Hub"],
    revisar: ["Revisão & Ajustes", "Review & Settings"],
  };

  function lessonHref(num) {
    const n = Math.max(1, Math.min(33, Number(num) || 1));
    if (n === 1) return "#aula-1";
    if (n >= 2 && n <= 30) return "#licao-" + n;
    if (n === 31) return "#nivel-2";
    if (n === 32) return "#nivel-3";
    return "#nivel-4";
  }

  function lessonLabel(num, lang) {
    const n = Math.max(1, Math.min(33, Number(num) || 1));
    const pair = LESSON_TITLES[n] || ["Lição " + n, "Lesson " + n];
    return lang === "en" ? "Lesson " + n + " · " + pair[1] : "Lição " + n + " · " + pair[0];
  }

  function inferLessonFromState() {
    const U = window.UniLingo;
    const S = U ? U.state : { done: {} };
    const done = S.done || {};
    let highest = 0;
    for (let i = 1; i <= 33; i++) {
      if (done[i]) highest = i;
    }
    return Math.min(33, Math.max(1, highest < 33 ? highest + 1 : 33));
  }

  function resolveHashLocation(rawHash) {
    const h = String(rawHash || "").replace(/^#/, "").trim().toLowerCase();
    if (!h || h === "equipe") return null;

    if (h === "aula-1") {
      return {
        hash: "#aula-1",
        lessonNum: 1,
        locPt: lessonLabel(1, "pt"),
        locEn: lessonLabel(1, "en"),
        ts: Date.now(),
      };
    }
    const m = h.match(/^licao-(\d+)$/);
    if (m) {
      const n = Math.max(2, Math.min(30, parseInt(m[1], 10)));
      return {
        hash: "#licao-" + n,
        lessonNum: n,
        locPt: lessonLabel(n, "pt"),
        locEn: lessonLabel(n, "en"),
        ts: Date.now(),
      };
    }
    if (h === "nivel-2") {
      return { hash: "#nivel-2", lessonNum: 31, locPt: lessonLabel(31, "pt"), locEn: lessonLabel(31, "en"), ts: Date.now() };
    }
    if (h === "nivel-3") {
      return { hash: "#nivel-3", lessonNum: 32, locPt: lessonLabel(32, "pt"), locEn: lessonLabel(32, "en"), ts: Date.now() };
    }
    if (h === "nivel-4") {
      return { hash: "#nivel-4", lessonNum: 33, locPt: lessonLabel(33, "pt"), locEn: lessonLabel(33, "en"), ts: Date.now() };
    }
    const prev = readJSON(LOC_KEY, null);
    const keepLesson = (prev && prev.lessonNum) || inferLessonFromState();
    if (MODULE_LOCS[h]) {
      return {
        hash: "#" + h,
        lessonNum: keepLesson,
        locPt: MODULE_LOCS[h][0],
        locEn: MODULE_LOCS[h][1],
        ts: Date.now(),
      };
    }
    if (h === "inicio" || h === "home") {
      return {
        hash: lessonHref(keepLesson),
        lessonNum: keepLesson,
        locPt: lessonLabel(keepLesson, "pt"),
        locEn: lessonLabel(keepLesson, "en"),
        ts: Date.now(),
      };
    }
    return null;
  }

  function recordCurrentLocation() {
    if (typeof location === "undefined") return;
    const resolved = resolveHashLocation(location.hash);
    if (resolved) {
      writeJSON(LOC_KEY, resolved);
    }
  }

  function loadMyLocation() {
    const saved = readJSON(LOC_KEY, null);
    if (saved && saved.lessonNum) return saved;
    const n = inferLessonFromState();
    const fallback = {
      hash: lessonHref(n),
      lessonNum: n,
      locPt: lessonLabel(n, "pt"),
      locEn: lessonLabel(n, "en"),
      ts: Date.now(),
    };
    writeJSON(LOC_KEY, fallback);
    return fallback;
  }

  function initialsOf(name) {
    const parts = String(name || "U")
      .replace(/^(Pr\.|Miss\.|Bp\.|Rev\.|Dr\.)\s*/i, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /* ---------- Date & Week helpers ---------- */
  function todayKey() {
    const d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function weekKey() {
    const d = new Date();
    const tmp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = tmp.getUTCDay() || 7;
    tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil(((tmp - yearStart) / DAY_MS + 1) / 7);
    return tmp.getUTCFullYear() + "-W" + String(weekNo).padStart(2, "0");
  }

  /* ---------- Bilingual dictionary ---------- */
  const STR = {
    pt: {
      title: "Liga da Equipe, Missões & Revisão Anki",
      sub: "Veja em qual lição cada missionário está, acompanhe o ranking semanal, conclua missões diárias e domine palavras difíceis com Anki.",
      coach:
        "Anbessa diz: <b>ድር ቢያብር አንበሳ ያስር</b> — “Quando teias se unem, amarram até um leão!” Veja onde cada colega está no curso de 33 lições e sincronize via WhatsApp.",
      tabAll: "Painel Geral",
      tabLeague: "Liga da Equipe",
      tabQuests: "Missões & Gelo",
      tabAnki: "Revisão Anki",
      rankLbl: "Sua Posição",
      tierLbl: "Liga Atual",
      questsLbl: "Missões Hoje",
      dueLbl: "Anki p/ Hoje",
      leagueH: "Liga da Equipe Missionária",
      leagueSub: "Ranking semanal por XP + localização ao vivo no curso de 33 lições.",
      mapTitle: "🗺️ Mapa da Equipe nas 33 Lições (8 Unidades)",
      mapSub: "Pinos mostram exatamente em qual lição cada pessoa está. Toque em qualquer lição para abrir.",
      whereLbl: "Onde está no app",
      youTag: "Você",
      demoTag: "Exemplo",
      syncedTag: "Sincronizado",
      weeklyXp: "XP sem.",
      totalXp: "XP total",
      streakDays: "dias",
      readiness: "Prontidão",
      levelShort: "Lições",
      bronze: "Bronze",
      silver: "Prata",
      gold: "Ouro",
      anbessa: "Escudo Anbessa",
      myProfileH: "Seu Perfil na Liga",
      myNamePh: "Seu nome (ex.: Pr. Samuel)",
      myRolePh: "Igreja / Base (ex.: Addis · Sede)",
      saveProfile: "Salvar Perfil",
      profileSaved: "Perfil atualizado na liga!",
      syncH: "Sincronização entre Aparelhos (WhatsApp / Telegram)",
      syncAutoNote:
        "💡 Quer sincronização automática em tempo real sem copiar código? Publique um Google Apps Script gratuito ligado a uma planilha Google Sheets (GET/POST JSON) e aponte o endpoint aqui quando a equipe quiser nuvem automática.",
      copyCode: "Copiar Meu Código de Progresso",
      codeCopied: "Código copiado (com sua lição atual)! Cole no WhatsApp ou Telegram da equipe.",
      codeReady: "Seu código pronto para enviar:",
      importCodeH: "Importar Código de Colega",
      importPh: "Cole aqui o código UNILINGO:... enviado por um pastor ou missionário",
      importBtn: "Importar Código",
      importOk: "Colega atualizado no ranking e no mapa!",
      importBad: "Código inválido. Peça para copiar o texto começando com UNILINGO:",
      exportCsv: "Exportar CSV da Equipe",
      csvDone: "Relatório CSV da equipe baixado!",
      clearDemo: "Limpar Exemplos",
      restoreDemo: "Restaurar Exemplos",
      demoCleared: "Exemplos removidos. Adicione sua equipe real ou importe códigos!",
      demoRestored: "Exemplos da equipe restaurados.",
      addFormH: "Adicionar ou Atualizar Colega Manualmente",
      editFormH: "Editando Colega",
      fName: "Nome",
      fRole: "Base / Cidade",
      fWxp: "XP Semanal",
      fStreak: "Sequência (dias)",
      fLevels: "Lições Concluídas (0–33)",
      fCurLesson: "Lição Atual no Mapa (1–33)",
      addBtn: "Salvar na Liga",
      cancelEdit: "Cancelar",
      memberSaved: "Colega salvo na liga!",
      memberRemoved: "Colega removido da liga.",
      needName: "Informe o nome do colega.",
      edit: "Editar",
      remove: "Remover",
      questsH: "Missões Diárias (Estilo Duolingo)",
      questsSub: "Rastreadas automaticamente pelo seu uso real do UniLingo hoje.",
      q1Title: "XP de Hoje",
      q1Desc: "Ganhe 30 XP estudando ou praticando hoje",
      q2Title: "Cartões & Áudio Praticados",
      q2Desc: "Ouça áudios ou revise 8 cartões hoje",
      q3Title: "Fidel & Quizzes Concluídos",
      q3Desc: "Responda 5 questões, traços Fidel ou cartões Anki",
      claimReward: "Resgatar +10 XP",
      claimed: "Resgatado ✓",
      inProgress: "Em andamento",
      questClaimedToast: "Missão concluída! +10 XP bônus!",
      freezeH: "Gelo de Sequência (Streak Freeze)",
      freezeSub:
        "Ganhe 1 Gelo de Sequência a cada 50 XP acumulados para que um domingo corrido na igreja não apague sua sequência.",
      freezeOwned: "Gelos disponíveis",
      nextFreeze: "Próximo Gelo em",
      xpLeft: "XP restantes",
      freezeArmed: "Proteção ativada para hoje ❄️",
      armFreeze: "Armar Proteção Hoje",
      unarmFreeze: "Desarmar",
      restoreStreak: "Restaurar Sequência com 1 Gelo",
      freezeArmedToast: "Gelo de Sequência armado! Sua sequência está protegida.",
      freezeNoneToast: "Estude até o próximo marco de 50 XP para desbloquear um Gelo.",
      streakRestoredToast: "Sequência restaurada com Gelo de Sequência! ❄️",
      ankiH: "Revisão Espaçada (Estilo Anki)",
      ankiSub:
        "Prioriza automaticamente seus erros (S.miss) e calcula intervalos ideais de revisão.",
      statDue: "Para Hoje",
      statMiss: "Erros Ativos",
      statMastered: "Dominadas",
      statDoneToday: "Revisadas Hoje",
      showAnswer: "Mostrar Resposta",
      tapToReveal: "Toque para ver pronúncia e significado",
      ratePrompt: "Como foi lembrar desta expressão?",
      again: "De novo",
      hard: "Difícil",
      good: "Bom",
      easy: "Fácil",
      allCaughtUp: "Tudo revisado por hoje! አንበሳ!",
      allCaughtUpSub:
        "Você zerou sua fila de revisão espaçada. Volte amanhã ou treine mais 6 expressões essenciais agora.",
      practiceMore: "Treinar +6 Essenciais Agora",
      srcMiss: "Erro a reforçar",
      srcSrs: "Revisão agendada",
      srcStarter: "Essencial",
      play: "Ouvir",
      slow: "Devagar",
      pron: "Pronúncia",
      syl: "Sílabas",
      literal: "Literal",
      tierGuide: "Ligas: Bronze (0–49) · Prata (50–119) · Ouro (120–249) · Escudo Anbessa (250+ XP/sem)",
      minLabel: "10 min",
      dayLabel: "d",
    },
    en: {
      title: "Team Cohort League, Quests & Anki Review",
      sub: "See exactly which lesson every missionary is on, track weekly XP rankings, finish daily quests, and master tricky words with Anki.",
      coach:
        "Anbessa says: <b>ድር ቢያብር አንበሳ ያስር</b> — “When spider webs unite, they can tie up a lion!” See where everyone is across all 33 lessons and sync via WhatsApp.",
      tabAll: "Overview",
      tabLeague: "Team League",
      tabQuests: "Quests & Freeze",
      tabAnki: "Anki Review",
      rankLbl: "Your Rank",
      tierLbl: "Current Tier",
      questsLbl: "Quests Today",
      dueLbl: "Anki Due",
      leagueH: "Missionary Team Cohort League",
      leagueSub: "Ranked by Weekly XP + live in-app position across all 33 lessons.",
      mapTitle: "🗺️ 33-Lesson Team Position Strip (8 Units)",
      mapSub: "Pins show each teammate's live lesson right now. Tap any lesson to jump straight there.",
      whereLbl: "Where in UniLingo",
      youTag: "You",
      demoTag: "Demo",
      syncedTag: "Synced",
      weeklyXp: "Wk XP",
      totalXp: "Total XP",
      streakDays: "days",
      readiness: "Readiness",
      levelShort: "Lessons",
      bronze: "Bronze",
      silver: "Silver",
      gold: "Gold",
      anbessa: "Anbessa Shield",
      myProfileH: "Your League Profile",
      myNamePh: "Your name (e.g. Pr. Samuel)",
      myRolePh: "Church / Campus (e.g. Addis · HQ)",
      saveProfile: "Save Profile",
      profileSaved: "Your league profile was updated!",
      syncH: "Cross-Device Team Sync (WhatsApp / Telegram)",
      syncAutoNote:
        "💡 Want automatic zero-copy-paste live sync across phones later? Deploy a free Google Sheets + Apps Script Web App URL (JSON GET/POST) and connect the endpoint for instant team updates.",
      copyCode: "Copy My Progress Code",
      codeCopied: "Progress code copied (with your live lesson)! Paste it in your team WhatsApp or Telegram.",
      codeReady: "Your shareable progress code:",
      importCodeH: "Import Teammate Code",
      importPh: "Paste a teammate's UNILINGO:... code here",
      importBtn: "Import Code",
      importOk: "Teammate updated on leaderboard & 33-lesson map!",
      importBad: "Invalid code. Ask your teammate to copy the text starting with UNILINGO:",
      exportCsv: "Export Team CSV",
      csvDone: "Team CSV report downloaded!",
      clearDemo: "Clear Demo Team",
      restoreDemo: "Restore Demo Team",
      demoCleared: "Demo slots cleared. Add your real teammates or import their codes!",
      demoRestored: "Sample demo teammates restored.",
      addFormH: "Add or Update Teammate Manually",
      editFormH: "Editing Teammate",
      fName: "Name",
      fRole: "Campus / City",
      fWxp: "Weekly XP",
      fStreak: "Streak (days)",
      fLevels: "Completed Lessons (0–33)",
      fCurLesson: "Current Lesson on Map (1–33)",
      addBtn: "Save to League",
      cancelEdit: "Cancel",
      memberSaved: "Teammate saved to the league!",
      memberRemoved: "Teammate removed.",
      needName: "Please enter a teammate name.",
      edit: "Edit",
      remove: "Remove",
      questsH: "Daily Quests (Duolingo Style)",
      questsSub: "Tracked dynamically from your real UniLingo study activity today.",
      q1Title: "XP Today",
      q1Desc: "Earn 30 XP studying or practicing today",
      q2Title: "Cards & Audio Practiced",
      q2Desc: "Play audio clips or review 8 cards today",
      q3Title: "Fidel & Quiz Completed",
      q3Desc: "Complete 5 quiz answers, Fidel traces, or Anki reviews",
      claimReward: "Claim +10 XP",
      claimed: "Claimed ✓",
      inProgress: "In progress",
      questClaimedToast: "Daily quest complete! +10 bonus XP!",
      freezeH: "Streak Freeze Protection",
      freezeSub:
        "Earn 1 Streak Freeze every 50 XP milestone so a busy Sunday at church never wipes out your streak.",
      freezeOwned: "Freezes available",
      nextFreeze: "Next Freeze in",
      xpLeft: "XP to go",
      freezeArmed: "Protection armed for today ❄️",
      armFreeze: "Arm Freeze Today",
      unarmFreeze: "Disarm",
      restoreStreak: "Restore Streak (1 Freeze)",
      freezeArmedToast: "Streak Freeze armed! Your streak is protected today.",
      freezeNoneToast: "Earn XP to reach the next 50 XP milestone to unlock a Freeze.",
      streakRestoredToast: "Streak restored using 1 Streak Freeze! ❄️",
      ankiH: "Anki-Style Spaced Review",
      ankiSub:
        "Automatically pulls your missed items (S.miss) and schedules optimal SM-2 review intervals.",
      statDue: "Due Now",
      statMiss: "Active Misses",
      statMastered: "Mastered",
      statDoneToday: "Reviewed Today",
      showAnswer: "Show Answer",
      tapToReveal: "Tap to reveal pronunciation and meaning",
      ratePrompt: "How well did you recall this?",
      again: "Again",
      hard: "Hard",
      good: "Good",
      easy: "Easy",
      allCaughtUp: "All caught up for today! አንበሳ!",
      allCaughtUpSub:
        "Your spaced review queue is clear. Come back tomorrow or drill 6 essential phrases now.",
      practiceMore: "Drill +6 Essential Cards",
      srcMiss: "Missed item",
      srcSrs: "Scheduled review",
      srcStarter: "Essential",
      play: "Play",
      slow: "Slow",
      pron: "Say it",
      syl: "Syllables",
      literal: "Literal",
      tierGuide: "Tiers: Bronze (0–49) · Silver (50–119) · Gold (120–249) · Anbessa Shield (250+ XP/wk)",
      minLabel: "10 min",
      dayLabel: "d",
    },
  };

  function L(key) {
    const U = window.UniLingo;
    const lang = U && typeof U.lang === "function" ? U.lang() : "pt";
    return (STR[lang] && STR[lang][key]) || STR.pt[key] || key;
  }

  /* ---------- Safe localStorage helpers ---------- */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  /* ---------- Activity Tracker (Daily Quests & Weekly XP) ---------- */
  function loadActivity() {
    const U = window.UniLingo;
    const S = U ? U.state : { xp: 0, streak: 0, done: {}, seen: {}, daily: {} };
    const td = todayKey();
    const wk = weekKey();
    let act = readJSON(ACT_KEY, null);
    if (!act || typeof act !== "object") {
      act = {
        date: td,
        week: wk,
        lastKnownXp: S.xp || 0,
        todayXp: S.last === td ? Math.min(S.xp || 0, 30) : 0,
        weekXp: S.xp || 0,
        audioCards: 0,
        quizFidel: 0,
        claimed: {},
      };
    }
    if (act.date !== td) {
      act.date = td;
      act.todayXp = 0;
      act.audioCards = 0;
      act.quizFidel = 0;
      act.claimed = {};
    }
    if (act.week !== wk) {
      act.week = wk;
      act.weekXp = act.todayXp || 0;
    }
    const curXp = Number(S.xp || 0);
    if (typeof act.lastKnownXp !== "number") act.lastKnownXp = curXp;
    if (curXp > act.lastKnownXp) {
      const delta = curXp - act.lastKnownXp;
      act.todayXp += delta;
      act.weekXp += delta;
      act.lastKnownXp = curXp;
    } else if (curXp < act.lastKnownXp) {
      act.lastKnownXp = curXp;
      act.todayXp = curXp;
      act.weekXp = curXp;
    }
    writeJSON(ACT_KEY, act);
    return act;
  }

  function bumpActivity(field, amount) {
    const act = loadActivity();
    act[field] = (act[field] || 0) + (amount || 1);
    writeJSON(ACT_KEY, act);
  }

  /* ---------- Streak Freeze Engine ---------- */
  function loadFreeze() {
    const U = window.UniLingo;
    const S = U ? U.state : { xp: 0, streak: 0, last: "" };
    const td = todayKey();
    let fr = readJSON(FREEZE_KEY, {
      available: 0,
      milestonesClaimed: 0,
      armedDate: "",
      bestStreak: 0,
      lastProtectedStreak: 0,
    });
    const curXp = Number(S.xp || 0);
    const milestones = Math.floor(curXp / 50);
    if (milestones > (fr.milestonesClaimed || 0)) {
      const gained = milestones - (fr.milestonesClaimed || 0);
      fr.available = Math.min(5, (fr.available || 0) + gained);
      fr.milestonesClaimed = milestones;
    } else if (milestones < (fr.milestonesClaimed || 0)) {
      fr.milestonesClaimed = milestones;
      fr.available = Math.min(fr.available || 0, 5);
    }
    if ((S.streak || 0) > (fr.bestStreak || 0)) {
      fr.bestStreak = S.streak || 0;
    }
    if ((S.streak || 0) > 0) {
      fr.lastProtectedStreak = S.streak || 0;
    }
    if (fr.armedDate && fr.armedDate < td) {
      fr.armedDate = "";
    }
    writeJSON(FREEZE_KEY, fr);
    return fr;
  }

  /* ---------- Team Cohort Storage & Tier Logic ---------- */
  const DEMO_MEMBERS = [
    {
      id: "demo-1",
      name: "Pr. Davi",
      role: "Addis · Bole",
      weeklyXp: 165,
      totalXp: 340,
      streak: 7,
      doneCount: 14,
      lessonNum: 15,
      locPt: lessonLabel(15, "pt"),
      locEn: lessonLabel(15, "en"),
      readiness: 52,
      demo: true,
      syncedAt: null,
    },
    {
      id: "demo-2",
      name: "Miss. Ester",
      role: "Addis · Piassa",
      weeklyXp: 115,
      totalXp: 220,
      streak: 5,
      doneCount: 8,
      lessonNum: 9,
      locPt: lessonLabel(9, "pt"),
      locEn: lessonLabel(9, "en"),
      readiness: 34,
      demo: true,
      syncedAt: null,
    },
    {
      id: "demo-3",
      name: "Pr. Lucas",
      role: "Addis · Kazanchis",
      weeklyXp: 65,
      totalXp: 120,
      streak: 3,
      doneCount: 4,
      lessonNum: 5,
      locPt: lessonLabel(5, "pt"),
      locEn: lessonLabel(5, "en"),
      readiness: 21,
      demo: true,
      syncedAt: null,
    },
    {
      id: "demo-4",
      name: "Miss. Sara",
      role: "Treinamento · BR",
      weeklyXp: 30,
      totalXp: 50,
      streak: 2,
      doneCount: 1,
      lessonNum: 2,
      locPt: lessonLabel(2, "pt"),
      locEn: lessonLabel(2, "en"),
      readiness: 10,
      demo: true,
      syncedAt: null,
    },
  ];

  function loadTeam() {
    let data = readJSON(TEAM_KEY, null);
    if (!data || typeof data !== "object") {
      data = {
        me: { name: "Samuel", role: "Addis Ababa" },
        members: DEMO_MEMBERS.map((m) => Object.assign({}, m)),
        demoSeeded: true,
      };
      writeJSON(TEAM_KEY, data);
    }
    if (!data.me) data.me = { name: "Samuel", role: "Addis Ababa" };
    if (!Array.isArray(data.members)) data.members = [];
    // Backfill lessonNum / loc for pre-existing demo records from earlier version
    let mutated = false;
    data.members.forEach((m) => {
      if (!m.lessonNum) {
        const ref = DEMO_MEMBERS.find((d) => d.id === m.id);
        m.lessonNum = ref ? ref.lessonNum : Math.max(1, Math.min(33, Number(m.doneCount || 0) + 1));
        m.locPt = ref ? ref.locPt : lessonLabel(m.lessonNum, "pt");
        m.locEn = ref ? ref.locEn : lessonLabel(m.lessonNum, "en");
        mutated = true;
      }
    });
    if (mutated) writeJSON(TEAM_KEY, data);
    return data;
  }

  function saveTeam(data) {
    writeJSON(TEAM_KEY, data);
  }

  function getTier(weeklyXp) {
    const xp = Number(weeklyXp) || 0;
    if (xp >= 250) {
      return { id: "anbessa", label: L("anbessa"), icon: "🦁", cls: "tier-anbessa" };
    }
    if (xp >= 120) {
      return { id: "gold", label: L("gold"), icon: "🥇", cls: "tier-gold" };
    }
    if (xp >= 50) {
      return { id: "silver", label: L("silver"), icon: "🥈", cls: "tier-silver" };
    }
    return { id: "bronze", label: L("bronze"), icon: "🥉", cls: "tier-bronze" };
  }

  function computeMyStats() {
    const U = window.UniLingo;
    const S = U ? U.state : { xp: 0, streak: 0, done: {}, seen: {} };
    const lang = U && typeof U.lang === "function" ? U.lang() : "pt";
    const act = loadActivity();
    const team = loadTeam();
    const loc = loadMyLocation();
    let doneCount = 0;
    for (let k = 1; k <= 33; k++) {
      if (S.done && S.done[k]) doneCount++;
    }
    const seen1 = S.seen && Array.isArray(S.seen[1]) ? S.seen[1].length : 0;
    const readiness = Math.min(
      100,
      Math.round(
        (doneCount / 33) * 75 +
          Math.min(1, seen1 / 12) * 10 +
          Math.min(1, (S.xp || 0) / 300) * 15
      )
    );
    const weeklyXp = Math.max(
      Number(act.weekXp || 0),
      Math.min(Number(S.xp || 0), Number(act.weekXp || 0) || Number(S.xp || 0))
    );
    const ln = Math.max(1, Math.min(33, Number(loc.lessonNum || 1)));
    return {
      id: "__me__",
      isMe: true,
      name: (team.me && team.me.name) || "Samuel",
      role: (team.me && team.me.role) || "Addis Ababa",
      weeklyXp,
      totalXp: Number(S.xp || 0),
      streak: Number(S.streak || 0),
      doneCount,
      lessonNum: ln,
      loc: lang === "en" ? loc.locEn || lessonLabel(ln, "en") : loc.locPt || lessonLabel(ln, "pt"),
      locHash: loc.hash || lessonHref(ln),
      readiness,
      demo: false,
      syncedAt: Date.now(),
    };
  }

  function getRankedRoster() {
    const U = window.UniLingo;
    const lang = U && typeof U.lang === "function" ? U.lang() : "pt";
    const team = loadTeam();
    const me = computeMyStats();
    const others = team.members.map((m) => {
      const done = Math.max(0, Math.min(33, Number(m.doneCount || 0)));
      const ln = Math.max(1, Math.min(33, Number(m.lessonNum || (done < 33 ? done + 1 : 33))));
      const rd =
        typeof m.readiness === "number"
          ? Math.max(0, Math.min(100, Math.round(m.readiness)))
          : Math.min(
              100,
              Math.round((done / 33) * 80 + Math.min(1, (m.totalXp || m.weeklyXp || 0) / 300) * 20)
            );
      const locText =
        m.loc ||
        (lang === "en" ? m.locEn || lessonLabel(ln, "en") : m.locPt || lessonLabel(ln, "pt"));
      return {
        id: m.id || "m-" + Math.random().toString(36).slice(2, 8),
        isMe: false,
        name: m.name || "Missionary",
        role: m.role || "",
        weeklyXp: Math.max(0, Number(m.weeklyXp || 0)),
        totalXp: Math.max(0, Number(m.totalXp != null ? m.totalXp : m.weeklyXp || 0)),
        streak: Math.max(0, Number(m.streak || 0)),
        doneCount: done,
        lessonNum: ln,
        loc: locText,
        locHash: m.locHash || lessonHref(ln),
        readiness: rd,
        demo: !!m.demo,
        syncedAt: m.syncedAt || null,
      };
    });
    const all = [me, ...others].sort(
      (a, b) => b.weeklyXp - a.weeklyXp || b.streak - a.streak || b.totalXp - a.totalXp
    );
    return all.map((entry, idx) =>
      Object.assign({}, entry, { rank: idx + 1, tier: getTier(entry.weeklyXp) })
    );
  }

  /* ---------- Cross-Device Sync Code (Base64 UTF-8, v2 with loc & lessonNum) ---------- */
  function encodeSyncCode() {
    const me = computeMyStats();
    const payload = {
      v: 2,
      n: me.name.slice(0, 32),
      r: (me.role || "").slice(0, 32),
      xp: me.totalXp,
      wxp: me.weeklyXp,
      st: me.streak,
      lv: me.doneCount,
      ln: me.lessonNum,
      loc: String(me.loc || "").slice(0, 48),
      lh: String(me.locHash || lessonHref(me.lessonNum)).slice(0, 24),
      rd: me.readiness,
      ts: Date.now(),
    };
    const json = JSON.stringify(payload);
    const bytes = encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, p1) =>
      String.fromCharCode(parseInt(p1, 16))
    );
    return "UNILINGO:" + btoa(bytes);
  }

  function decodeSyncCode(raw) {
    if (!raw || typeof raw !== "string") return null;
    const match = raw.match(/UNILINGO:([A-Za-z0-9+/=_-]+)/);
    if (!match) return null;
    try {
      const b64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
      const bin = atob(b64);
      const pct = Array.prototype.map
        .call(bin, (c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("");
      const obj = JSON.parse(decodeURIComponent(pct));
      if (!obj || typeof obj !== "object" || !obj.n) return null;
      const doneCount = Math.max(0, Math.min(33, Math.round(Number(obj.lv || 0))));
      const lessonNum = Math.max(
        1,
        Math.min(33, Math.round(Number(obj.ln || (doneCount < 33 ? doneCount + 1 : 33))))
      );
      return {
        name: String(obj.n).trim().slice(0, 40),
        role: String(obj.r || "").trim().slice(0, 40),
        totalXp: Math.max(0, Math.round(Number(obj.xp || 0))),
        weeklyXp: Math.max(0, Math.round(Number(obj.wxp != null ? obj.wxp : obj.xp || 0))),
        streak: Math.max(0, Math.round(Number(obj.st || 0))),
        doneCount,
        lessonNum,
        loc: obj.loc ? String(obj.loc).trim().slice(0, 60) : "",
        locHash: obj.lh && /^#[a-z0-9-]+$/i.test(obj.lh) ? obj.lh : lessonHref(lessonNum),
        readiness:
          obj.rd != null ? Math.max(0, Math.min(100, Math.round(Number(obj.rd)))) : undefined,
        syncedAt: Number(obj.ts || Date.now()),
      };
    } catch (e) {
      return null;
    }
  }

  function exportTeamCSV() {
    const roster = getRankedRoster();
    const q = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const header = [
      "Rank",
      "Name",
      "Role",
      "League_Tier",
      "Weekly_XP",
      "Total_XP",
      "Streak_Days",
      "Lessons_Completed",
      "Current_Lesson_Num",
      "Current_Location",
      "Readiness_Pct",
      "Source",
      "Last_Updated",
    ].join(",");
    const rows = roster.map((m) =>
      [
        m.rank,
        q(m.name),
        q(m.role),
        q(m.tier.label),
        m.weeklyXp,
        m.totalXp,
        m.streak,
        m.doneCount,
        m.lessonNum,
        q(m.loc),
        m.readiness,
        m.isMe ? "You" : m.demo ? "Demo" : m.syncedAt ? "SyncedCode" : "Manual",
        m.syncedAt ? new Date(m.syncedAt).toISOString().slice(0, 16) : "",
      ].join(",")
    );
    const csv = "\uFEFF" + [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "unilingo-team-report-" + todayKey() + ".csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 300);
  }

  /* ---------- Anki-Style Spaced Repetition (SM-2) ---------- */
  const STARTER_IDS = [
    "g01",
    "g02",
    "g05",
    "g07",
    "g08",
    "g09",
    "s01",
    "s02",
    "s03",
    "s04",
    "s05",
    "g17",
  ];

  function loadSRS() {
    const td = todayKey();
    let srs = readJSON(SRS_KEY, { cards: {}, reviewedToday: { date: td, count: 0 } });
    if (!srs || typeof srs !== "object") {
      srs = { cards: {}, reviewedToday: { date: td, count: 0 } };
    }
    if (!srs.cards) srs.cards = {};
    if (!srs.reviewedToday || srs.reviewedToday.date !== td) {
      srs.reviewedToday = { date: td, count: 0 };
    }
    writeJSON(SRS_KEY, srs);
    return srs;
  }

  function saveSRS(srs) {
    writeJSON(SRS_KEY, srs);
  }

  function buildDueQueue() {
    const U = window.UniLingo;
    const S = U ? U.state : { miss: {}, fav: [] };
    const BY = (U && U.BY) || {};
    const srs = loadSRS();
    const now = Date.now();
    const seen = new Set();
    const queue = [];

    const missIds = Object.keys(S.miss || {}).filter((id) => BY[id]);
    for (const id of missIds) {
      const rec = srs.cards[id];
      if (!rec || rec.due <= now) {
        seen.add(id);
        queue.push({ id, source: "miss", item: BY[id], rec: rec || null });
      }
    }

    const dueIds = Object.keys(srs.cards)
      .filter((id) => BY[id] && !seen.has(id) && (srs.cards[id].due || 0) <= now)
      .sort((a, b) => (srs.cards[a].due || 0) - (srs.cards[b].due || 0));
    for (const id of dueIds) {
      seen.add(id);
      queue.push({ id, source: "srs", item: BY[id], rec: srs.cards[id] });
    }

    if (Object.keys(srs.cards).length === 0 && queue.length === 0) {
      let added = 0;
      for (const id of STARTER_IDS) {
        if (added >= 6) break;
        if (BY[id] && !seen.has(id)) {
          seen.add(id);
          queue.push({ id, source: "starter", item: BY[id], rec: null });
          added++;
        }
      }
    }

    return queue;
  }

  function previewNextInterval(rec, rating) {
    const reps = rec ? rec.reps || 0 : 0;
    const interval = rec ? rec.interval || 0 : 0;
    const ease = rec ? rec.ease || 2.5 : 2.5;
    if (rating === "again") return { days: 0, label: L("minLabel") };
    if (rating === "hard") {
      const d = Math.max(1, reps === 0 ? 1 : Math.round(interval * 1.2));
      return { days: d, label: d + L("dayLabel") };
    }
    if (rating === "good") {
      const d = reps === 0 ? 1 : reps === 1 ? 3 : Math.max(2, Math.round(interval * ease));
      return { days: d, label: d + L("dayLabel") };
    }
    const d = reps === 0 ? 4 : Math.max(4, Math.round((interval || 2) * ease * 1.3));
    return { days: d, label: d + L("dayLabel") };
  }

  function rateSRSCard(id, rating) {
    const U = window.UniLingo;
    const srs = loadSRS();
    const prev = srs.cards[id] || { interval: 0, ease: 2.5, reps: 0, lapses: 0, due: 0 };
    const next = previewNextInterval(prev, rating);
    let ease = prev.ease || 2.5;
    let reps = prev.reps || 0;
    let lapses = prev.lapses || 0;
    let due = Date.now();

    if (rating === "again") {
      reps = 0;
      lapses += 1;
      ease = Math.max(1.3, ease - 0.2);
      due = Date.now() + 10 * 60 * 1000;
      if (U && U.miss) U.miss(id);
      if (U && U.feedback) U.feedback(false, { id, silentVisual: true });
    } else if (rating === "hard") {
      reps = Math.max(1, reps + 1);
      ease = Math.max(1.3, ease - 0.15);
      due = Date.now() + next.days * DAY_MS;
      if (U && U.gain) U.gain(1);
      if (U && U.feedback) U.feedback(true, { id, xp: 1, coins: 1, silentVisual: true });
    } else if (rating === "good") {
      reps += 1;
      due = Date.now() + next.days * DAY_MS;
      if (U && U.hit) U.hit(id);
      if (U && U.gain) U.gain(2);
      if (U && U.feedback) U.feedback(true, { id, xp: 2, silentVisual: true });
    } else {
      reps += 1;
      ease = Math.min(3.0, ease + 0.15);
      due = Date.now() + next.days * DAY_MS;
      if (U && U.hit) U.hit(id);
      if (U && U.gain) U.gain(3);
      if (U && U.feedback) U.feedback(true, { id, xp: 3, silentVisual: true });
    }

    srs.cards[id] = {
      interval: next.days,
      ease: Number(ease.toFixed(2)),
      reps,
      lapses,
      due,
      lastRating: rating,
    };
    srs.reviewedToday.count = (srs.reviewedToday.count || 0) + 1;
    saveSRS(srs);
    bumpActivity("audioCards", 1);
    bumpActivity("quizFidel", 1);
  }

  function seedExtraPracticeCards() {
    const U = window.UniLingo;
    const BY = (U && U.BY) || {};
    const srs = loadSRS();
    const allIds = Object.keys(BY);
    const pool = U && U.sh ? U.sh(allIds) : allIds;
    let count = 0;
    for (const id of pool) {
      if (count >= 6) break;
      const item = BY[id];
      if (!item || !item.am || !(item.pt || item.en)) continue;
      srs.cards[id] = Object.assign(
        { interval: 0, ease: 2.5, reps: 0, lapses: 0 },
        srs.cards[id] || {},
        { due: Date.now() - 1000 }
      );
      count++;
    }
    saveSRS(srs);
  }

  /* ---------- Scoped CSS Injection ---------- */
  function ensureStyles() {
    if (document.getElementById("ul-equipe-css")) return;
    const st = document.createElement("style");
    st.id = "ul-equipe-css";
    st.textContent = `
      .eq-kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0 14px}
      .eq-kpi-card{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:2px}
      .eq-kpi-lbl{font-size:12px;font-weight:700;color:var(--mut);text-transform:uppercase;letter-spacing:.03em}
      .eq-kpi-val{font-size:clamp(18px,2.4vw,24px);font-weight:800;color:var(--ink);line-height:1.2}
      .eq-layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.95fr);gap:16px;align-items:start}
      .eq-layout.single{grid-template-columns:minmax(0,1fr)}
      .eq-col{display:flex;flex-direction:column;gap:16px;min-width:0}
      .eq-panel{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:18px;min-width:0}
      .eq-panel h2{margin:0 0 4px;font-size:clamp(19px,2.4vw,23px)}
      .eq-panel-sub{margin:0 0 14px;font-size:13.5px;color:var(--mut)}
      .eq-map-box{background:var(--bg);border:2px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:14px}
      .eq-map-hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:4px}
      .eq-map-hd b{font-size:14.5px}
      .eq-map-scroll{overflow-x:auto;padding:6px 0 4px;-webkit-overflow-scrolling:touch}
      .eq-map-units{display:flex;gap:6px;min-width:660px}
      .eq-map-u{flex:1;display:flex;flex-direction:column;gap:4px;background:var(--card);border:1.5px solid var(--line);border-radius:12px;padding:6px 5px}
      .eq-map-ulbl{font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--mut);text-align:center}
      .eq-map-cells{display:flex;gap:3px;justify-content:center}
      .eq-map-cell{position:relative;flex:1;min-width:18px;min-height:40px;border-radius:8px;background:var(--bg);border:1.5px solid var(--line);text-decoration:none;color:var(--mut);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:2px 1px;font-size:10px;font-weight:700;transition:border-color .15s,transform .15s}
      .eq-map-cell:hover{border-color:var(--gd);color:var(--gd);transform:translateY(-1px)}
      .eq-map-cell.has-pins{border-color:var(--gd);background:var(--soft);color:var(--gd)}
      .eq-map-cell.has-me{border-color:var(--gold);background:var(--warm)}
      .eq-pins{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;margin-bottom:2px}
      .eq-pin{width:19px;height:19px;border-radius:50%;display:grid;place-items:center;font-size:9px;font-weight:800;background:var(--g);color:#fff;box-shadow:0 1px 3px rgba(0,0,0,.22);line-height:1}
      .eq-pin.me{background:var(--gold);color:#1d1600;border:1.5px solid #8a6400}
      .eq-loc-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:99px;background:var(--soft);border:1.5px solid var(--gd);color:var(--gd);font-size:12px;font-weight:800;text-decoration:none;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .eq-loc-pill:hover{background:var(--g);color:#fff}
      .eq-lb-list{display:flex;flex-direction:column;gap:10px}
      .eq-row{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:10px;align-items:center;padding:12px;border-radius:16px;background:var(--bg);border:2px solid var(--line);transition:border-color .15s}
      .eq-row.is-me{border-color:var(--gold);background:var(--warm)}
      .eq-rank{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-weight:800;font-size:16px;background:var(--soft);color:var(--gd);flex:none}
      .eq-row.rank-1 .eq-rank{background:var(--gold);color:#1d1600}
      .eq-row.rank-2 .eq-rank{background:light-dark(#e3e9ee,#2a3942);color:var(--ink)}
      .eq-row.rank-3 .eq-rank{background:light-dark(#f2dfd0,#3d2a1b);color:light-dark(#7c4314,#f0b37e)}
      .eq-info{min-width:0;display:flex;flex-direction:column;gap:4px}
      .eq-name-line{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-weight:800;font-size:15px}
      .eq-meta-line{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12.5px;color:var(--mut)}
      .eq-tier{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;font-size:11.5px;font-weight:800;white-space:nowrap}
      .tier-bronze{background:light-dark(#f6e6d8,#3b2819);color:light-dark(#824413,#f2b885)}
      .tier-silver{background:light-dark(#e6edf2,#25343f);color:light-dark(#3b5060,#b9d0e0)}
      .tier-gold{background:light-dark(#fff2c2,#3d300c);color:light-dark(#8a6400,#ffd54f)}
      .tier-anbessa{background:var(--g);color:#fff;border:1.5px solid var(--gold)}
      .eq-rd-wrap{display:flex;align-items:center;gap:8px;margin-top:2px}
      .eq-rd-bar{flex:1;height:8px;border-radius:99px;background:light-dark(#e3ece6,#20342a);overflow:hidden;min-width:60px}
      .eq-rd-bar i{display:block;height:100%;background:var(--g);border-radius:99px}
      .eq-row.is-me .eq-rd-bar i{background:var(--gold)}
      .eq-right{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:4px}
      .eq-wxp{font-weight:800;font-size:16px;color:var(--gd);white-space:nowrap}
      .eq-row-acts{display:flex;gap:4px}
      .eq-mini-btn{border:1.5px solid var(--line);background:var(--card);border-radius:8px;padding:3px 7px;font-size:12px;font-weight:700;min-height:30px}
      .eq-mini-btn:hover{border-color:var(--gd)}
      .eq-mini-btn.del:hover{border-color:var(--red);color:var(--red)}
      .eq-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .eq-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
      .eq-input{width:100%;min-height:42px;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font-size:14px}
      .eq-textarea{width:100%;min-height:68px;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font-size:13px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;resize:vertical}
      .eq-field{display:flex;flex-direction:column;gap:4px}
      .eq-field label{font-size:12px;font-weight:700;color:var(--mut)}
      .eq-subcard{background:var(--bg);border:2px solid var(--line);border-radius:16px;padding:14px;margin-top:12px}
      .eq-subcard h3{margin:0 0 8px;font-size:15.5px}
      .eq-sync-note{margin:10px 0 0;padding:8px 10px;border-radius:10px;background:var(--warm);border-left:3px solid var(--gold);font-size:12.5px;color:var(--ink);line-height:1.45}
      .eq-code-out{margin-top:8px;padding:8px 10px;border-radius:10px;background:var(--soft);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;word-break:break-all;border:1.5px solid var(--gd)}
      .eq-quest{background:var(--bg);border:2px solid var(--line);border-radius:16px;padding:13px 14px;display:flex;flex-direction:column;gap:7px}
      .eq-quest.done{border-color:var(--gold);background:var(--warm)}
      .eq-quest-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
      .eq-quest-title{font-weight:800;font-size:15px}
      .eq-quest-cnt{font-weight:800;font-size:13px;color:var(--gd)}
      .eq-freeze-box{background:linear-gradient(135deg,light-dark(#eaf6ff,#102636) 0%,light-dark(#f2fbff,#132f38) 100%);border:2px solid light-dark(#9fd0f2,#2c5d7a);border-radius:18px;padding:15px;margin-top:12px}
      .eq-freeze-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
      .eq-freeze-badge{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;background:light-dark(#0c6b9b,#1d8bc2);color:#fff;font-weight:800;font-size:14px}
      .eq-srs-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px}
      .eq-srs-stat{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:8px;text-align:center}
      .eq-srs-stat b{display:block;font-size:20px;line-height:1.15;color:var(--gd)}
      .eq-srs-stat span{font-size:11.5px;color:var(--mut);font-weight:700}
      .eq-anki-card{background:var(--bg);border:2px solid var(--line);border-radius:18px;padding:20px 16px;text-align:center;min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;cursor:pointer}
      .eq-anki-card .am{font-size:clamp(32px,6vw,46px);color:var(--ink)}
      .eq-anki-rates{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:12px}
      .eq-rate{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:52px;padding:8px 6px;border-radius:14px;border:2px solid var(--line);border-bottom-width:4px;background:var(--bg);font-weight:800;font-size:13.5px}
      .eq-rate small{font-size:11.5px;font-weight:700;opacity:.85}
      .eq-rate.r-again{border-color:var(--red);color:var(--red)}
      .eq-rate.r-hard{border-color:#d99b00;color:var(--gold-ink)}
      .eq-rate.r-good{border-color:var(--g);background:var(--soft);color:var(--gd)}
      .eq-rate.r-easy{border-color:#0e7e52;background:var(--g);color:#fff}
      @media(max-width:900px){
        .eq-layout{grid-template-columns:minmax(0,1fr)}
      }
      @media(max-width:640px){
        .eq-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}
        .eq-srs-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
        .eq-form-grid{grid-template-columns:minmax(0,1fr)}
        .eq-row{grid-template-columns:38px minmax(0,1fr)}
        .eq-right{grid-column:1 / -1;flex-direction:row;align-items:center;justify-content:space-between;width:100%;padding-top:6px;border-top:1px dashed var(--line)}
        .eq-anki-rates{grid-template-columns:repeat(2,minmax(0,1fr))}
      }
    `;
    document.head.appendChild(st);
  }

  /* ---------- 33-Lesson Team Position Strip ---------- */
  function renderTeamPositionStrip(U, roster) {
    const esc = U.esc;
    const lang = U.lang();
    const byLesson = {};
    roster.forEach((m) => {
      const n = Math.max(1, Math.min(33, Number(m.lessonNum || 1)));
      if (!byLesson[n]) byLesson[n] = [];
      byLesson[n].push(m);
    });

    return `
      <div class="eq-map-box" aria-label="${esc(L("mapTitle"))}">
        <div class="eq-map-hd">
          <b>${esc(L("mapTitle"))}</b>
          <span class="small mut">${esc(L("mapSub"))}</span>
        </div>
        <div class="eq-map-scroll">
          <div class="eq-map-units">
            ${UNIT_BANDS.map((band) => {
              const cells = [];
              for (let n = band.from; n <= band.to; n++) {
                const pins = byLesson[n] || [];
                const hasMe = pins.some((p) => p.isMe);
                const lbl = lessonLabel(n, lang);
                const pinTip = pins.length
                  ? lbl + " — " + pins.map((p) => p.name).join(", ")
                  : lbl;
                cells.push(`
                  <a class="eq-map-cell ${pins.length ? "has-pins" : ""} ${hasMe ? "has-me" : ""}"
                     href="${lessonHref(n)}"
                     title="${esc(pinTip)}"
                     aria-label="${esc(pinTip)}">
                    ${
                      pins.length
                        ? `<span class="eq-pins">${pins
                            .map(
                              (p) =>
                                `<span class="eq-pin ${p.isMe ? "me" : ""}">${esc(initialsOf(p.name))}</span>`
                            )
                            .join("")}</span>`
                        : ""
                    }
                    <span>${n}</span>
                  </a>
                `);
              }
              return `
                <div class="eq-map-u">
                  <span class="eq-map-ulbl">${esc(lang === "en" ? band.en : band.pt)}</span>
                  <div class="eq-map-cells">${cells.join("")}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- Render Sub-Sections ---------- */
  function renderLeaguePanel(U, roster, team) {
    const esc = U.esc;
    const hasDemo = team.members.some((m) => m.demo);
    const editTarget = editingMemberId
      ? team.members.find((m) => m.id === editingMemberId)
      : null;

    return `
      <section class="eq-panel" aria-label="${esc(L("leagueH"))}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
          <div>
            <h2>🏆 ${esc(L("leagueH"))}</h2>
            <p class="eq-panel-sub">${esc(L("leagueSub"))}</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${
              hasDemo
                ? `<button class="eq-mini-btn" type="button" id="eq-clear-demo">${esc(L("clearDemo"))}</button>`
                : `<button class="eq-mini-btn" type="button" id="eq-restore-demo">${esc(L("restoreDemo"))}</button>`
            }
            <button class="eq-mini-btn" type="button" id="eq-export-csv">⬇ ${esc(L("exportCsv"))}</button>
          </div>
        </div>

        ${renderTeamPositionStrip(U, roster)}

        <div class="eq-lb-list">
          ${roster
            .map((m) => {
              const medal = m.rank === 1 ? "🥇" : m.rank === 2 ? "🥈" : m.rank === 3 ? "🥉" : "#" + m.rank;
              const rankCls = m.rank <= 3 ? "rank-" + m.rank : "";
              return `
                <div class="eq-row ${m.isMe ? "is-me" : ""} ${rankCls}">
                  <div class="eq-rank" aria-label="Rank ${m.rank}">${medal}</div>
                  <div class="eq-info">
                    <div class="eq-name-line">
                      <span>${esc(m.name)}</span>
                      ${m.isMe ? `<span class="tag">${esc(L("youTag"))}</span>` : ""}
                      ${m.demo ? `<span class="tag era">${esc(L("demoTag"))}</span>` : ""}
                      ${!m.isMe && !m.demo && m.syncedAt ? `<span class="tag cat">${esc(L("syncedTag"))}</span>` : ""}
                      <span class="eq-tier ${m.tier.cls}">${m.tier.icon} ${esc(m.tier.label)}</span>
                    </div>
                    <div style="margin:2px 0">
                      <a class="eq-loc-pill" href="${esc(m.locHash)}" title="${esc(L("whereLbl") + ": " + m.loc)}">📍 ${esc(m.loc)}</a>
                    </div>
                    <div class="eq-meta-line">
                      ${m.role ? `<span>${esc(m.role)}</span><span>·</span>` : ""}
                      <span>🔥 ${m.streak} ${esc(L("streakDays"))}</span>
                      <span>·</span>
                      <span>${esc(L("levelShort"))} ${m.doneCount}/33</span>
                      <span>·</span>
                      <span>${m.totalXp} ${esc(L("totalXp"))}</span>
                    </div>
                    <div class="eq-rd-wrap">
                      <span class="small mut" style="font-size:12px">${esc(L("readiness"))}</span>
                      <div class="eq-rd-bar"><i style="width:${Math.max(4, m.readiness)}%"></i></div>
                      <b style="font-size:12px">${m.readiness}%</b>
                    </div>
                  </div>
                  <div class="eq-right">
                    <div class="eq-wxp">${m.weeklyXp} ${esc(L("weeklyXp"))}</div>
                    ${
                      m.isMe
                        ? ""
                        : `<div class="eq-row-acts">
                            <button class="eq-mini-btn" type="button" data-eq-edit="${esc(m.id)}">${esc(L("edit"))}</button>
                            <button class="eq-mini-btn del" type="button" data-eq-del="${esc(m.id)}">✕</button>
                          </div>`
                    }
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
        <p class="small mut" style="margin:10px 0 0">${esc(L("tierGuide"))}</p>

        <!-- Cross-Device Sync -->
        <div class="eq-subcard">
          <h3>📲 ${esc(L("syncH"))}</h3>
          <div class="eq-actions" style="margin-top:4px">
            <button class="btn y" type="button" id="eq-copy-code">📋 ${esc(L("copyCode"))}</button>
          </div>
          ${
            lastGeneratedCode
              ? `<div style="margin-top:8px"><span class="small mut">${esc(L("codeReady"))}</span><div class="eq-code-out" id="eq-code-box">${esc(lastGeneratedCode)}</div></div>`
              : ""
          }
          <div style="margin-top:12px">
            <label for="eq-import-in" class="small" style="font-weight:700;display:block;margin-bottom:4px">${esc(L("importCodeH"))}</label>
            <textarea id="eq-import-in" class="eq-textarea" placeholder="${esc(L("importPh"))}"></textarea>
            <div class="eq-actions" style="margin-top:8px">
              <button class="btn" type="button" id="eq-import-btn">⬇ ${esc(L("importBtn"))}</button>
            </div>
          </div>
          <p class="eq-sync-note">${esc(L("syncAutoNote"))}</p>
        </div>

        <!-- Your Profile & Manual Add/Update Teammate -->
        <div class="eq-subcard">
          <h3>👤 ${esc(L("myProfileH"))}</h3>
          <form id="eq-me-form" class="eq-form-grid">
            <div class="eq-field">
              <label for="eq-me-name">${esc(L("fName"))}</label>
              <input id="eq-me-name" class="eq-input" value="${esc(team.me.name || "")}" placeholder="${esc(L("myNamePh"))}" maxlength="36">
            </div>
            <div class="eq-field">
              <label for="eq-me-role">${esc(L("fRole"))}</label>
              <input id="eq-me-role" class="eq-input" value="${esc(team.me.role || "")}" placeholder="${esc(L("myRolePh"))}" maxlength="36">
            </div>
            <div style="grid-column:1 / -1">
              <button class="btn o" type="submit" style="min-height:42px">${esc(L("saveProfile"))}</button>
            </div>
          </form>
        </div>

        <div class="eq-subcard">
          <h3>${editTarget ? "✏️ " + esc(L("editFormH")) : "➕ " + esc(L("addFormH"))}</h3>
          <form id="eq-add-form" class="eq-form-grid">
            <div class="eq-field">
              <label for="eq-f-name">${esc(L("fName"))}</label>
              <input id="eq-f-name" class="eq-input" value="${esc(editTarget ? editTarget.name : "")}" placeholder="Ex.: Pr. Mateus" maxlength="40" required>
            </div>
            <div class="eq-field">
              <label for="eq-f-role">${esc(L("fRole"))}</label>
              <input id="eq-f-role" class="eq-input" value="${esc(editTarget ? editTarget.role : "")}" placeholder="Addis · Bole" maxlength="40">
            </div>
            <div class="eq-field">
              <label for="eq-f-wxp">${esc(L("fWxp"))}</label>
              <input id="eq-f-wxp" class="eq-input" type="number" min="0" max="99999" value="${editTarget ? editTarget.weeklyXp : 50}">
            </div>
            <div class="eq-field">
              <label for="eq-f-streak">${esc(L("fStreak"))}</label>
              <input id="eq-f-streak" class="eq-input" type="number" min="0" max="999" value="${editTarget ? editTarget.streak : 1}">
            </div>
            <div class="eq-field">
              <label for="eq-f-lvl">${esc(L("fLevels"))}</label>
              <input id="eq-f-lvl" class="eq-input" type="number" min="0" max="33" value="${editTarget ? editTarget.doneCount : 1}">
            </div>
            <div class="eq-field">
              <label for="eq-f-cur">${esc(L("fCurLesson"))}</label>
              <input id="eq-f-cur" class="eq-input" type="number" min="1" max="33" value="${editTarget ? editTarget.lessonNum || 1 : 2}">
            </div>
            <div style="grid-column:1 / -1;display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap">
              <button class="btn" type="submit" style="min-height:42px">${esc(L("addBtn"))}</button>
              ${editTarget ? `<button class="btn o" type="button" id="eq-cancel-edit" style="min-height:42px">${esc(L("cancelEdit"))}</button>` : ""}
            </div>
          </form>
        </div>
      </section>
    `;
  }

  function getQuestsState(act) {
    const U = window.UniLingo;
    const S = U ? U.state : { daily: {} };
    const td = todayKey();
    const dailyChecks = Object.keys(S.daily || {}).filter((k) => k.startsWith(td + "-") && S.daily[k]).length;
    const q1Cur = Math.min(30, act.todayXp || 0);
    const q2Cur = Math.min(8, (act.audioCards || 0) + dailyChecks);
    const q3Cur = Math.min(5, (act.quizFidel || 0) + dailyChecks);
    return [
      { id: "q1", icon: "⚡", title: L("q1Title"), desc: L("q1Desc"), cur: q1Cur, goal: 30, claimed: !!(act.claimed && act.claimed.q1) },
      { id: "q2", icon: "🎧", title: L("q2Title"), desc: L("q2Desc"), cur: q2Cur, goal: 8, claimed: !!(act.claimed && act.claimed.q2) },
      { id: "q3", icon: "✍️", title: L("q3Title"), desc: L("q3Desc"), cur: q3Cur, goal: 5, claimed: !!(act.claimed && act.claimed.q3) },
    ];
  }

  function renderQuestsPanel(U, act, fr) {
    const esc = U.esc;
    const S = U.state;
    const td = todayKey();
    const quests = getQuestsState(act);
    const xpMod = (S.xp || 0) % 50;
    const xpToNext = 50 - xpMod;
    const nextPct = Math.round((xpMod / 50) * 100);
    const isArmed = fr.armedDate === td;
    const canRestore = (S.streak || 0) === 0 && (fr.lastProtectedStreak || 0) > 0 && (fr.available || 0) > 0;

    return `
      <section class="eq-panel" aria-label="${esc(L("questsH"))}">
        <h2>🎯 ${esc(L("questsH"))}</h2>
        <p class="eq-panel-sub">${esc(L("questsSub"))}</p>

        <div style="display:flex;flex-direction:column;gap:10px">
          ${quests
            .map((q) => {
              const pct = Math.min(100, Math.round((q.cur / q.goal) * 100));
              const ready = q.cur >= q.goal;
              return `
                <div class="eq-quest ${ready ? "done" : ""}">
                  <div class="eq-quest-top">
                    <span class="eq-quest-title">${q.icon} ${esc(q.title)}</span>
                    <span class="eq-quest-cnt">${q.cur} / ${q.goal}</span>
                  </div>
                  <div class="small mut">${esc(q.desc)}</div>
                  <div class="prog"><i style="width:${Math.max(pct, 4)}%"></i></div>
                  <div style="display:flex;justify-content:flex-end;margin-top:2px">
                    ${
                      q.claimed
                        ? `<span class="done-pill">${esc(L("claimed"))}</span>`
                        : ready
                        ? `<button class="btn y" type="button" data-eq-claim="${q.id}" style="min-height:38px;padding:6px 14px;font-size:13.5px">🎁 ${esc(L("claimReward"))}</button>`
                        : `<span class="small mut">${esc(L("inProgress"))}</span>`
                    }
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="eq-freeze-box">
          <div class="eq-freeze-top">
            <div>
              <b style="font-size:16px">❄️ ${esc(L("freezeH"))}</b>
              <div class="small mut" style="margin-top:2px">${esc(L("freezeSub"))}</div>
            </div>
            <span class="eq-freeze-badge">❄️ ${fr.available || 0} / 5</span>
          </div>
          <div style="margin-top:10px">
            <div class="small" style="display:flex;justify-content:space-between;margin-bottom:4px">
              <span>${esc(L("nextFreeze"))}: <b>${xpToNext} ${esc(L("xpLeft"))}</b></span>
              <b>${xpMod}/50 XP</b>
            </div>
            <div class="prog"><i style="width:${Math.max(nextPct, 4)}%"></i></div>
          </div>
          <div class="eq-actions" style="margin-top:10px;align-items:center">
            ${
              isArmed
                ? `<span class="tag cat">${esc(L("freezeArmed"))}</span>
                   <button class="eq-mini-btn" type="button" id="eq-unarm-freeze">${esc(L("unarmFreeze"))}</button>`
                : `<button class="btn o" type="button" id="eq-arm-freeze" style="min-height:40px;font-size:13.5px" ${(fr.available || 0) <= 0 ? "disabled" : ""}>❄️ ${esc(L("armFreeze"))}</button>`
            }
            ${
              canRestore
                ? `<button class="btn" type="button" id="eq-restore-streak" style="min-height:40px;font-size:13.5px">🔥 ${esc(L("restoreStreak"))} (${fr.lastProtectedStreak})</button>`
                : ""
            }
          </div>
        </div>
      </section>
    `;
  }

  function renderAnkiPanel(U, queue, srs) {
    const esc = U.esc;
    const S = U.state;
    const lang = U.lang();
    const missCount = Object.keys(S.miss || {}).filter((id) => U.BY[id]).length;
    const masteredCount = Object.values(srs.cards || {}).filter((c) => (c.interval || 0) >= 7).length;
    const reviewedToday = (srs.reviewedToday && srs.reviewedToday.count) || 0;

    const current = queue.find((q) => q.id === ankiCurrentId) || queue[0] || null;
    if (current) {
      ankiCurrentId = current.id;
    } else {
      ankiCurrentId = null;
      ankiFlipped = false;
    }

    let deckHtml = "";
    if (!current) {
      deckHtml = `
        <div class="eq-anki-card" style="cursor:default">
          <div class="am" style="font-size:44px">አንበሳ!</div>
          <b style="font-size:17px">${esc(L("allCaughtUp"))}</b>
          <p class="small mut" style="max-width:34em;margin:0">${esc(L("allCaughtUpSub"))}</p>
          <button class="btn y" type="button" id="eq-anki-more" style="margin-top:6px">🧠 ${esc(L("practiceMore"))}</button>
        </div>
      `;
    } else {
      const x = current.item;
      const srcLabel =
        current.source === "miss"
          ? L("srcMiss")
          : current.source === "srs"
          ? L("srcSrs")
          : L("srcStarter");
      const pron = lang === "pt" ? x.ppt || x.tr : x.pen || x.tr;
      const meaning = x[lang] || x.pt || x.en || "";
      const lit = lang === "pt" ? x.lit_pt : x.lit_en;
      const pAgain = previewNextInterval(current.rec, "again");
      const pHard = previewNextInterval(current.rec, "hard");
      const pGood = previewNextInterval(current.rec, "good");
      const pEasy = previewNextInterval(current.rec, "easy");

      deckHtml = `
        <div class="eq-anki-card" id="eq-anki-card" role="button" tabindex="0" aria-label="${esc(L("showAnswer"))}">
          <div class="badges" style="justify-content:center">
            <span class="tag ${current.source === "miss" ? "f" : "cat"}">${esc(srcLabel)}</span>
            <span class="pill">${queue.length} ${esc(L("statDue"))}</span>
          </div>
          <div class="am">${x.am}</div>
          <div class="ctl" style="justify-content:center">
            <button class="ib p" type="button" data-a="play" data-id="${esc(x.id)}">▶ ${esc(L("play"))}</button>
            <button class="ib" type="button" data-a="slow" data-id="${esc(x.id)}">🐢 ${esc(L("slow"))}</button>
          </div>
          ${
            ankiFlipped
              ? `<div style="margin-top:6px;width:100%;max-width:520px;border-top:1.5px solid var(--line);padding-top:10px">
                  <div style="font-weight:800;color:var(--gd);font-size:17px">${esc(x.tr || "")}</div>
                  ${pron ? `<div class="small mut">${esc(L("pron"))}: <b>${esc(pron)}</b>${x.syl ? ` · <span class="am" style="font-size:15px;font-weight:400">${x.syl}</span>` : ""}</div>` : ""}
                  <div style="font-weight:800;font-size:18px;margin-top:6px">${esc(meaning)}</div>
                  ${lit ? `<div class="lit">${esc(L("literal"))}: “${esc(lit)}”</div>` : ""}
                </div>`
              : `<span class="flash-hint">↻ ${esc(L("tapToReveal"))}</span>`
          }
        </div>
        ${
          ankiFlipped
            ? `<div style="margin-top:10px">
                <div class="small mut" style="text-align:center;font-weight:700">${esc(L("ratePrompt"))}</div>
                <div class="eq-anki-rates">
                  <button class="eq-rate r-again" type="button" data-srs-rate="again"><span>${esc(L("again"))}</span><small>${esc(pAgain.label)}</small></button>
                  <button class="eq-rate r-hard" type="button" data-srs-rate="hard"><span>${esc(L("hard"))}</span><small>${esc(pHard.label)}</small></button>
                  <button class="eq-rate r-good" type="button" data-srs-rate="good"><span>${esc(L("good"))}</span><small>${esc(pGood.label)}</small></button>
                  <button class="eq-rate r-easy" type="button" data-srs-rate="easy"><span>${esc(L("easy"))}</span><small>${esc(pEasy.label)}</small></button>
                </div>
              </div>`
            : `<div style="display:flex;justify-content:center;margin-top:12px">
                <button class="btn y" type="button" id="eq-anki-reveal">${esc(L("showAnswer"))}</button>
              </div>`
        }
      `;
    }

    return `
      <section class="eq-panel" aria-label="${esc(L("ankiH"))}">
        <h2>🧠 ${esc(L("ankiH"))}</h2>
        <p class="eq-panel-sub">${esc(L("ankiSub"))}</p>

        <div class="eq-srs-stats">
          <div class="eq-srs-stat"><b>${queue.length}</b><span>${esc(L("statDue"))}</span></div>
          <div class="eq-srs-stat"><b style="color:var(--red)">${missCount}</b><span>${esc(L("statMiss"))}</span></div>
          <div class="eq-srs-stat"><b>${masteredCount}</b><span>${esc(L("statMastered"))}</span></div>
          <div class="eq-srs-stat"><b>${reviewedToday}</b><span>${esc(L("statDoneToday"))}</span></div>
        </div>

        ${deckHtml}
      </section>
    `;
  }

  /* ---------- Main View: render() & init() ---------- */
  function render() {
    const U = window.UniLingo;
    ensureStyles();
    const esc = U.esc;
    const team = loadTeam();
    const act = loadActivity();
    const fr = loadFreeze();
    const srs = loadSRS();
    const roster = getRankedRoster();
    const meRow = roster.find((r) => r.isMe) || roster[0];
    const quests = getQuestsState(act);
    const questsDone = quests.filter((q) => q.cur >= q.goal).length;
    const queue = buildDueQueue();

    const showLeague = activeTab === "all" || activeTab === "league";
    const showQuests = activeTab === "all" || activeTab === "quests";
    const showAnki = activeTab === "all" || activeTab === "anki";

    const bodyGrid =
      activeTab === "all"
        ? `<div class="eq-layout">
            <div class="eq-col">${renderLeaguePanel(U, roster, team)}</div>
            <div class="eq-col">
              ${renderQuestsPanel(U, act, fr)}
              ${renderAnkiPanel(U, queue, srs)}
            </div>
          </div>`
        : `<div class="eq-layout single">
            <div class="eq-col">
              ${showLeague ? renderLeaguePanel(U, roster, team) : ""}
              ${showQuests ? renderQuestsPanel(U, act, fr) : ""}
              ${showAnki ? renderAnkiPanel(U, queue, srs) : ""}
            </div>
          </div>`;

    return `
      <section class="lhero">
        <div class="lhero-in">
          <div class="mascot-badge"><img id="mascot-img" src="mascot-anbessa.jpg" alt="Anbessa — UniLingo mascot"></div>
          <div style="flex:1">
            <div class="lhero-meta">
              <a class="back-lnk" href="#inicio">${esc(U.t("backHome"))}</a>
              <span class="back-lnk">🦁 ${esc(meRow.tier.label)}</span>
              <span class="back-lnk">📍 ${esc(meRow.loc)}</span>
              <span class="done-pill">❄️ ${fr.available || 0} Freeze</span>
            </div>
            <h1>${esc(L("title"))}</h1>
            <p>${esc(L("sub"))}</p>
          </div>
        </div>
      </section>

      ${U.coach(L("coach"), "s03")}

      <div class="eq-kpi">
        <div class="eq-kpi-card">
          <span class="eq-kpi-lbl">${esc(L("rankLbl"))}</span>
          <span class="eq-kpi-val">#${meRow.rank} / ${roster.length}</span>
        </div>
        <div class="eq-kpi-card">
          <span class="eq-kpi-lbl">${esc(L("tierLbl"))}</span>
          <span class="eq-kpi-val">${meRow.tier.icon} ${esc(meRow.tier.label)}</span>
        </div>
        <div class="eq-kpi-card">
          <span class="eq-kpi-lbl">${esc(L("questsLbl"))}</span>
          <span class="eq-kpi-val">${questsDone} / 3</span>
        </div>
        <div class="eq-kpi-card">
          <span class="eq-kpi-lbl">${esc(L("dueLbl"))}</span>
          <span class="eq-kpi-val">${queue.length}</span>
        </div>
      </div>

      <div class="ltabs" role="tablist">
        <button class="ltab" type="button" data-eq-tab="all" aria-pressed="${activeTab === "all"}">📊 ${esc(L("tabAll"))}</button>
        <button class="ltab" type="button" data-eq-tab="league" aria-pressed="${activeTab === "league"}">🏆 ${esc(L("tabLeague"))}</button>
        <button class="ltab" type="button" data-eq-tab="quests" aria-pressed="${activeTab === "quests"}">🎯 ${esc(L("tabQuests"))} (${questsDone}/3)</button>
        <button class="ltab" type="button" data-eq-tab="anki" aria-pressed="${activeTab === "anki"}">🧠 ${esc(L("tabAnki"))} (${queue.length})</button>
      </div>

      ${bodyGrid}
    `;
  }

  function rerender() {
    const app = document.getElementById("app");
    if (!app) return;
    app.innerHTML = render();
    init();
  }

  function init() {
    const U = window.UniLingo;
    const app = document.getElementById("app");
    if (!app) return;

    app.querySelectorAll("[data-eq-tab]").forEach((btn) => {
      btn.onclick = () => {
        activeTab = btn.dataset.eqTab;
        rerender();
      };
    });

    const clearDemoBtn = app.querySelector("#eq-clear-demo");
    if (clearDemoBtn) {
      clearDemoBtn.onclick = () => {
        const team = loadTeam();
        team.members = team.members.filter((m) => !m.demo);
        saveTeam(team);
        editingMemberId = null;
        U.toast(L("demoCleared"));
        rerender();
      };
    }

    const restoreDemoBtn = app.querySelector("#eq-restore-demo");
    if (restoreDemoBtn) {
      restoreDemoBtn.onclick = () => {
        const team = loadTeam();
        const existingNames = new Set(team.members.map((m) => (m.name || "").toLowerCase()));
        DEMO_MEMBERS.forEach((dm) => {
          if (!existingNames.has(dm.name.toLowerCase())) {
            team.members.push(Object.assign({}, dm));
          }
        });
        saveTeam(team);
        U.toast(L("demoRestored"));
        rerender();
      };
    }

    const csvBtn = app.querySelector("#eq-export-csv");
    if (csvBtn) {
      csvBtn.onclick = () => {
        exportTeamCSV();
        U.toast(L("csvDone"));
      };
    }

    const copyBtn = app.querySelector("#eq-copy-code");
    if (copyBtn) {
      copyBtn.onclick = () => {
        const code = encodeSyncCode();
        lastGeneratedCode = code;
        const fallbackCopy = () => {
          const ta = document.createElement("textarea");
          ta.value = code;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand("copy");
          } catch (e) {}
          ta.remove();
          U.toast(L("codeCopied"));
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(
            () => U.toast(L("codeCopied")),
            fallbackCopy
          );
        } else {
          fallbackCopy();
        }
        rerender();
      };
    }

    const importBtn = app.querySelector("#eq-import-btn");
    if (importBtn) {
      importBtn.onclick = () => {
        const inp = app.querySelector("#eq-import-in");
        const decoded = decodeSyncCode(inp ? inp.value : "");
        if (!decoded) {
          U.toast(L("importBad"));
          return;
        }
        const team = loadTeam();
        const idx = team.members.findIndex(
          (m) => (m.name || "").trim().toLowerCase() === decoded.name.toLowerCase()
        );
        const record = {
          id: idx >= 0 ? team.members[idx].id : "sync-" + Date.now().toString(36),
          name: decoded.name,
          role: decoded.role,
          weeklyXp: decoded.weeklyXp,
          totalXp: decoded.totalXp,
          streak: decoded.streak,
          doneCount: decoded.doneCount,
          lessonNum: decoded.lessonNum,
          loc: decoded.loc,
          locPt: decoded.loc || lessonLabel(decoded.lessonNum, "pt"),
          locEn: decoded.loc || lessonLabel(decoded.lessonNum, "en"),
          locHash: decoded.locHash,
          readiness: decoded.readiness,
          demo: false,
          syncedAt: decoded.syncedAt,
        };
        if (idx >= 0) team.members[idx] = record;
        else team.members.push(record);
        saveTeam(team);
        U.toast(L("importOk") + " (" + decoded.name + ")");
        rerender();
      };
    }

    const meForm = app.querySelector("#eq-me-form");
    if (meForm) {
      meForm.onsubmit = (e) => {
        e.preventDefault();
        const team = loadTeam();
        const name = (app.querySelector("#eq-me-name").value || "").trim() || "Samuel";
        const role = (app.querySelector("#eq-me-role").value || "").trim();
        team.me = { name, role };
        saveTeam(team);
        U.toast(L("profileSaved"));
        rerender();
      };
    }

    const addForm = app.querySelector("#eq-add-form");
    if (addForm) {
      addForm.onsubmit = (e) => {
        e.preventDefault();
        const name = (app.querySelector("#eq-f-name").value || "").trim();
        if (!name) {
          U.toast(L("needName"));
          return;
        }
        const role = (app.querySelector("#eq-f-role").value || "").trim();
        const weeklyXp = Math.max(0, Math.round(Number(app.querySelector("#eq-f-wxp").value || 0)));
        const streak = Math.max(0, Math.round(Number(app.querySelector("#eq-f-streak").value || 0)));
        const doneCount = Math.max(0, Math.min(33, Math.round(Number(app.querySelector("#eq-f-lvl").value || 0))));
        const lessonNum = Math.max(1, Math.min(33, Math.round(Number(app.querySelector("#eq-f-cur").value || 1))));
        const team = loadTeam();

        let idx = -1;
        if (editingMemberId) {
          idx = team.members.findIndex((m) => m.id === editingMemberId);
        }
        if (idx < 0) {
          idx = team.members.findIndex((m) => (m.name || "").trim().toLowerCase() === name.toLowerCase());
        }
        const prev = idx >= 0 ? team.members[idx] : null;
        const record = {
          id: prev ? prev.id : "m-" + Date.now().toString(36),
          name,
          role,
          weeklyXp,
          totalXp: Math.max(weeklyXp, prev ? Number(prev.totalXp || 0) : weeklyXp),
          streak,
          doneCount,
          lessonNum,
          locPt: lessonLabel(lessonNum, "pt"),
          locEn: lessonLabel(lessonNum, "en"),
          locHash: lessonHref(lessonNum),
          demo: false,
          syncedAt: Date.now(),
        };
        if (idx >= 0) team.members[idx] = record;
        else team.members.push(record);
        saveTeam(team);
        editingMemberId = null;
        U.toast(L("memberSaved"));
        rerender();
      };
    }

    const cancelEdit = app.querySelector("#eq-cancel-edit");
    if (cancelEdit) {
      cancelEdit.onclick = () => {
        editingMemberId = null;
        rerender();
      };
    }

    app.querySelectorAll("[data-eq-edit]").forEach((btn) => {
      btn.onclick = () => {
        editingMemberId = btn.dataset.eqEdit;
        rerender();
        const nm = document.getElementById("eq-f-name");
        if (nm) nm.focus();
      };
    });

    app.querySelectorAll("[data-eq-del]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.eqDel;
        const team = loadTeam();
        team.members = team.members.filter((m) => m.id !== id);
        if (editingMemberId === id) editingMemberId = null;
        saveTeam(team);
        U.toast(L("memberRemoved"));
        rerender();
      };
    });

    app.querySelectorAll("[data-eq-claim]").forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.eqClaim;
        const act = loadActivity();
        if (act.claimed && act.claimed[qid]) return;
        act.claimed = act.claimed || {};
        act.claimed[qid] = true;
        writeJSON(ACT_KEY, act);
        U.gain(10);
        loadActivity();
        loadFreeze();
        U.toast(L("questClaimedToast"));
        rerender();
      };
    });

    const armBtn = app.querySelector("#eq-arm-freeze");
    if (armBtn) {
      armBtn.onclick = () => {
        const fr = loadFreeze();
        if ((fr.available || 0) <= 0) {
          U.toast(L("freezeNoneToast"));
          return;
        }
        fr.armedDate = todayKey();
        writeJSON(FREEZE_KEY, fr);
        U.toast(L("freezeArmedToast"));
        rerender();
      };
    }

    const unarmBtn = app.querySelector("#eq-unarm-freeze");
    if (unarmBtn) {
      unarmBtn.onclick = () => {
        const fr = loadFreeze();
        fr.armedDate = "";
        writeJSON(FREEZE_KEY, fr);
        rerender();
      };
    }

    const restoreStreakBtn = app.querySelector("#eq-restore-streak");
    if (restoreStreakBtn) {
      restoreStreakBtn.onclick = () => {
        const fr = loadFreeze();
        if ((fr.available || 0) <= 0) {
          U.toast(L("freezeNoneToast"));
          return;
        }
        fr.available -= 1;
        U.state.streak = Math.max(1, fr.lastProtectedStreak || 1);
        U.state.last = todayKey();
        U.save();
        writeJSON(FREEZE_KEY, fr);
        const stEl = document.querySelector("#streak span");
        if (stEl) stEl.textContent = U.state.streak;
        U.toast(L("streakRestoredToast"));
        rerender();
      };
    }

    const ankiCard = app.querySelector("#eq-anki-card");
    const revealBtn = app.querySelector("#eq-anki-reveal");
    const doReveal = () => {
      if (!ankiCurrentId) return;
      ankiFlipped = !ankiFlipped;
      if (ankiFlipped && U.play) U.play(ankiCurrentId, false, 1);
      rerender();
    };
    if (ankiCard) {
      ankiCard.onclick = (e) => {
        if (e.target.closest("[data-a],button,a")) return;
        doReveal();
      };
      ankiCard.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          doReveal();
        }
      };
    }
    if (revealBtn) revealBtn.onclick = doReveal;

    app.querySelectorAll("[data-srs-rate]").forEach((btn) => {
      btn.onclick = () => {
        if (!ankiCurrentId) return;
        const rating = btn.dataset.srsRate;
        rateSRSCard(ankiCurrentId, rating);
        ankiFlipped = false;
        ankiCurrentId = null;
        rerender();
      };
    });

    const moreBtn = app.querySelector("#eq-anki-more");
    if (moreBtn) {
      moreBtn.onclick = () => {
        seedExtraPracticeCards();
        ankiFlipped = false;
        ankiCurrentId = null;
        rerender();
      };
    }
  }

  /* ---------- Passive Global Listeners (Live In-App Location + Quests Activity) ---------- */
  if (!window.__unilingoEquipeTrackerInstalled) {
    window.__unilingoEquipeTrackerInstalled = true;
    recordCurrentLocation();
    window.addEventListener("hashchange", recordCurrentLocation);
    document.addEventListener(
      "click",
      (e) => {
        const t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('[data-a="play"],[data-a="slow"],[data-a="rep"],#l2ok,#iok,#fy')) {
          bumpActivity("audioCards", 1);
        } else if (t.closest(".opt,.bchk,[data-fidel-done]")) {
          bumpActivity("quizFidel", 1);
        }
        if (window.UniLingo) {
          loadActivity();
          loadFreeze();
        }
      },
      { passive: true }
    );
  }

  window.UniLingoViews["equipe"] = {
    render,
    init,
  };
})();
