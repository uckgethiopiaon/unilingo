/* UniLingo Wave 5 · Interactive Ethiopia City-by-City Map, Winding Serpentine Path & Cultural Explorer
 * 9 Ethiopian cities across 5 Tiers (Beginner · Intermediate · Upper Intermediate · Advanced · Expert),
 * 33 sequential lessons, S-curve octagonal path nodes, and 27 "Did You Know?" flashcards.
 */
(function () {
  "use strict";

  const DYK_KEY = "unilingo-dyk-v1";
  const VEH_KEY = "unilingo-vehicle-v1";

  const CHAPTERS = [
    {
      id: "beginner",
      pt: "Iniciante",
      en: "Beginner",
      am: "ጀማሪ",
      cities: [1, 2]
    },
    {
      id: "intermediate",
      pt: "Intermediário",
      en: "Intermediate",
      am: "መካከለኛ",
      cities: [3, 4]
    },
    {
      id: "upper",
      pt: "Intermediário Sup.",
      en: "Upper Intermediate",
      am: "ከፍተኛ",
      cities: [5, 6]
    },
    {
      id: "advanced",
      pt: "Avançado",
      en: "Advanced",
      am: "ላቀ",
      cities: [7, 8]
    },
    {
      id: "expert",
      pt: "Especialista",
      en: "Expert",
      am: "ባለሙያ",
      cities: [9]
    }
  ];

  const CITIES = [
    {
      id: 1,
      chapter: "beginner",
      icon: "🏛️",
      x: 257,
      y: 254,
      lx: -18,
      ly: 4,
      anchor: "end",
      name_pt: "Adis Abeba",
      name_en: "Addis Ababa",
      am: "አዲስ አበባ",
      elev: "2,355 m",
      tag_pt: "Capital · Museu de Adwa, Piassa e Bole",
      tag_en: "Capital · Adwa Museum, Piassa & Bole",
      landmarks_pt: "Museu Memorial da Vitória de Adwa · Piassa · Aeroporto de Bole · Praça Meskel · Mercato · Entoto",
      landmarks_en: "Adwa Victory Memorial Museum · Piassa · Bole International Airport · Meskel Square · Mercato · Entoto",
      desc_pt: "Sua base nos planaltos centrais: domine as 7 ordens do Fidel, cumprimentos, frases básicas e apresentação pessoal.",
      desc_en: "Your central highland base: master the 7 Fidel orders, greetings, basic phrases, and personal introductions.",
      lessonNums: [1, 2, 3, 4],
      quizHref: "#cloze"
    },
    {
      id: 2,
      chapter: "beginner",
      icon: "🌋",
      x: 306,
      y: 282,
      lx: 16,
      ly: 8,
      anchor: "start",
      name_pt: "Bishoftu & Adama",
      name_en: "Bishoftu & Adama",
      am: "ቢሾፍቱ · አዳማ",
      elev: "1,712 m",
      tag_pt: "Lagos de Cratera e Vale do Rift",
      tag_en: "Crater Lakes & Rift Valley",
      landmarks_pt: "Lago Hora · Lagos de Cratera de Bishoftu · Mercado de Adama (Nazret) · Fontes de Sodere",
      landmarks_en: "Lake Hora · Bishoftu Crater Lakes · Adama (Nazret) Rift Market · Sodere Hot Springs",
      desc_pt: "Desça rumo às crateras vulcânicas dominando verbos essenciais, atividades diárias, café e sabores.",
      desc_en: "Travel down toward the crater lakes while mastering core verbs, daily activities, café talk, and flavors.",
      lessonNums: [5, 6, 7, 8],
      quizHref: "#praticar"
    },
    {
      id: 3,
      chapter: "intermediate",
      icon: "🦩",
      x: 248,
      y: 332,
      lx: 16,
      ly: 12,
      anchor: "start",
      name_pt: "Hawassa",
      name_en: "Hawassa",
      am: "ሐዋሳ",
      elev: "1,708 m",
      tag_pt: "Orla do Lago Hawassa",
      tag_en: "Lake Hawassa Promenade",
      landmarks_pt: "Orla dos Peixes do Lago Hawassa · Parque Amorra Gedel · Lago Ziway · Shashamene",
      landmarks_en: "Lake Hawassa Fish Promenade · Amorra Gedel Park · Lake Ziway · Shashamene",
      desc_pt: "À beira do lago no sul: domine negação, as 4 formas (pessoal, homem, mulher e plural), perguntas e direções.",
      desc_en: "Along the southern Rift lake: master negation, personal, female, male, and plural forms, questions, and locations.",
      lessonNums: [9, 10, 11, 12],
      quizHref: "#cloze"
    },
    {
      id: 4,
      chapter: "intermediate",
      icon: "💧",
      x: 208,
      y: 378,
      lx: -16,
      ly: 14,
      anchor: "end",
      name_pt: "Arba Minch",
      name_en: "Arba Minch",
      am: "አርባ ምንጭ",
      elev: "1,285 m",
      tag_pt: "Quarenta Fontes e Terras Altas Dorze",
      tag_en: "Forty Springs & Dorze Highlands",
      landmarks_pt: "Quarenta Fontes · Ponte de Deus (Lagos Abaya e Chamo) · Tecelões de Dorze",
      landmarks_en: "Forty Springs · Bridge of God (Lakes Abaya & Chamo) · Dorze Highland Weavers",
      desc_pt: "Entre dois lagos gêmeos e quarenta nascentes: domine números, Birr, calendário de 13 meses e o relógio etíope.",
      desc_en: "Between twin Rift lakes and forty springs: master numbers, Birr, the 13-month calendar, and Ethiopian time.",
      lessonNums: [13, 14, 15],
      quizHref: "#praticar"
    },
    {
      id: 5,
      chapter: "upper",
      icon: "🏰",
      x: 402,
      y: 242,
      lx: 18,
      ly: 4,
      anchor: "start",
      name_pt: "Harar & Dire Dawa",
      name_en: "Harar & Dire Dawa",
      am: "ሐረር · ድሬዳዋ",
      elev: "1,885 m",
      tag_pt: "Muralhas de Jugol e Ferrovia do Leste",
      tag_en: "Jugol Walls & Eastern Railway",
      landmarks_pt: "Cidade Murada de Jugol · Estação Ferroviária de Dire Dawa · Mercados de Especiarias e Tecidos",
      landmarks_en: "Jugol Walled City · Dire Dawa Historic Railway · Spice, Coffee & Textile Markets",
      desc_pt: "Nas ruelas históricas do leste: família, cerimônia do café (Buna), refeições, roupas tradicionais e Tibeb.",
      desc_en: "Through eastern historic lanes: family life, Buna coffee ceremony, meals, traditional clothing, and Tibeb.",
      lessonNums: [16, 17, 18],
      quizHref: "#cloze"
    },
    {
      id: 6,
      chapter: "upper",
      icon: "🌊",
      x: 198,
      y: 168,
      lx: -18,
      ly: 4,
      anchor: "end",
      name_pt: "Bahir Dar",
      name_en: "Bahir Dar",
      am: "ባሕር ዳር",
      elev: "1,800 m",
      tag_pt: "Lago Tana e Cataratas do Nilo Azul",
      tag_en: "Lake Tana & Blue Nile Falls",
      landmarks_pt: "Cataratas Tis Abay · Lago Tana · Península de Zege · Alamedas de Palmeiras",
      landmarks_en: "Blue Nile Falls (Tis Abay) · Lake Tana · Zege Peninsula · Palm Boulevards",
      desc_pt: "Nas nascentes do Nilo Azul: transporte, direções, saúde, acolhimento na igreja e visitas nos lares.",
      desc_en: "At the Blue Nile headwaters: navigation, transit, health, welcoming church guests, and home visits.",
      lessonNums: [19, 20, 21, 22],
      quizHref: "#praticar"
    },
    {
      id: 7,
      chapter: "advanced",
      icon: "👑",
      x: 206,
      y: 110,
      lx: -18,
      ly: 4,
      anchor: "end",
      name_pt: "Gondar",
      name_en: "Gondar",
      am: "ጎንደር",
      elev: "2,133 m",
      tag_pt: "Castelos Reais de Fasil Ghebbi",
      tag_en: "Fasil Ghebbi Royal Castles",
      landmarks_pt: "Cidadela de Fasil Ghebbi · Debre Berhan Selassie · Piazza de Gondar",
      landmarks_en: "Fasil Ghebbi Citadel · Debre Berhan Selassie · Gondar Piazza",
      desc_pt: "Entre cidadelas históricas: comandos de púlpito, oração, aconselhamento pastoral e vida comunitária.",
      desc_en: "Among royal citadels: pulpit commands, prayer, pastoral care, relationships, and community logistics.",
      lessonNums: [23, 24, 25],
      quizHref: "#cloze"
    },
    {
      id: 8,
      chapter: "advanced",
      icon: "⛰️",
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
      landmarks_pt: "Santuário de Lalibela · Monte Asheton · Planaltos de Lasta",
      landmarks_en: "Lalibela Sanctuary · Mount Asheton · Lasta Highlands",
      desc_pt: "Nos planaltos de Lasta: leitura da Bíblia em amárico, raízes semíticas e sermões de herança e filiação.",
      desc_en: "High in the Lasta mountains: reading Amharic Scripture, Semitic roots, and pulpit principles.",
      lessonNums: [26, 27, 28, 29],
      quizHref: "#biblia"
    },
    {
      id: 9,
      chapter: "expert",
      icon: "🦁",
      x: 266,
      y: 74,
      lx: 18,
      ly: 4,
      anchor: "start",
      name_pt: "Axum & Cume Tigray",
      name_en: "Axum & Tigray Summit",
      am: "አክሱም · ትግራይ",
      elev: "2,131 m",
      tag_pt: "Coroa Antiga · Negócios, Natureza e Maestria",
      tag_en: "Ancient Crown · Business, Nature & Mastery",
      landmarks_pt: "Estelas de Axum · Cume Memorial de Adwa · Escarpa do Simien",
      landmarks_en: "Axum Stelae Field · Adwa Memorial Ridge · Simien Escarpment",
      desc_pt: "O topo da jornada: negócios, natureza e paisagens, saúde, desejos, tribunal, pregação sem intérprete e cultura viva.",
      desc_en: "Summit of your journey: business talk, nature & landscape, health, in the court, wishes, unassisted preaching, and living culture.",
      lessonNums: [30, 31, 32, 33],
      quizHref: "#praticar"
    }
  ];

  const STOP_META = {
    1: { pt: "Aeroporto de Bole", en: "Bole International Airport", am: "ቦሌ" },
    2: { pt: "Museu Memorial de Adwa", en: "Adwa Victory Memorial Museum", am: "ዓድዋ ሙዚየም" },
    3: { pt: "Bairro Histórico de Piassa", en: "Piassa Historic Quarter", am: "ፒያሳ" },
    4: { pt: "Praça Meskel e Entoto", en: "Meskel Square & Entoto", am: "መስቀል አደባባይ" },
    5: { pt: "Lago Hora · Bishoftu", en: "Lake Hora · Bishoftu", am: "ቢሾፍቱ ሐይቆች" },
    6: { pt: "Entroncamento de Mojo", en: "Mojo Junction", am: "ሞጆ" },
    7: { pt: "Mercado de Adama (Nazret)", en: "Adama Rift Market", am: "አዳማ" },
    8: { pt: "Fontes Termais de Sodere", en: "Sodere Hot Springs", am: "ሶደሬ" },
    9: { pt: "Margem do Lago Ziway", en: "Lake Ziway Shore", am: "ዝዋይ" },
    10: { pt: "Encruzilhada de Shashamene", en: "Shashamene Crossroads", am: "ሻሸመኔ" },
    11: { pt: "Parque Amorra Gedel", en: "Amorra Gedel Park", am: "አሞራ ገደል" },
    12: { pt: "Orla do Lago Hawassa", en: "Lake Hawassa Promenade", am: "ሐዋሳ ሐይቅ" },
    13: { pt: "Quarenta Fontes · Arba Minch", en: "Forty Springs · Arba Minch", am: "አርባ ምንጭ" },
    14: { pt: "Ponte de Deus (Abaya e Chamo)", en: "Bridge of God (Abaya & Chamo)", am: "አባያ · ጫሞ" },
    15: { pt: "Terras Altas de Dorze", en: "Dorze Highlands", am: "ዶርዜ" },
    16: { pt: "Ferrovia de Dire Dawa", en: "Dire Dawa Railway", am: "ድሬዳዋ" },
    17: { pt: "Muralhas de Harar Jugol", en: "Harar Jugol Walls", am: "ጀጎል" },
    18: { pt: "Mercados de Harar", en: "Harar Spice & Textile Market", am: "ሐረር" },
    19: { pt: "Alameda de Bahir Dar", en: "Bahir Dar Palm Boulevard", am: "ባሕር ዳር" },
    20: { pt: "Cataratas Tis Abay", en: "Blue Nile Falls (Tis Abay)", am: "ጢስ አባይ" },
    21: { pt: "Península de Zege", en: "Zege Peninsula", am: "ዘጌ" },
    22: { pt: "Porto de Gorgora", en: "Gorgora Harbor", am: "ጎርጎራ" },
    23: { pt: "Cidadela de Fasil Ghebbi", en: "Fasil Ghebbi Citadel", am: "ፋሲል ግቢ" },
    24: { pt: "Debre Berhan Selassie", en: "Debre Berhan Selassie", am: "ደብረ ብርሃን" },
    25: { pt: "Piazza de Gondar", en: "Gondar Piazza", am: "ጎንደር ፒያሳ" },
    26: { pt: "Serra de Dessie", en: "Dessie Ridge", am: "ደሴ" },
    27: { pt: "Passo de Woldia", en: "Woldia Pass", am: "ወልዲያ" },
    28: { pt: "Santuário de Lalibela", en: "Lalibela Sanctuary", am: "ላሊበላ" },
    29: { pt: "Pico Monte Asheton", en: "Mount Asheton Peak", am: "አሸተን" },
    30: { pt: "Escarpa do Simien", en: "Simien Escarpment", am: "ሰሜን ተራሮች" },
    31: { pt: "Cume Memorial de Adwa", en: "Adwa Memorial Ridge", am: "ዓድዋ" },
    32: { pt: "Estelas de Axum", en: "Axum Stelae Field", am: "አክሱም" },
    33: { pt: "Coroa do Norte · Cume Tigray", en: "Northern Crown · Tigray Summit", am: "ትግራይ" }
  };

  /* 27 Bilingual Ethiopian Cultural & Landmark "Did You Know?" Flashcards (3 per city) */
  const DYK_FACTS = [
    // City 1: Addis Ababa
    {
      id: "dyk01",
      cityId: 1,
      icon: "🏛️",
      keyword_am: "አዲስ አበባ",
      keyword_tr: "Adis Abeba",
      audioId: null,
      title_pt: "Museu Memorial da Vitória de Adwa",
      title_en: "Adwa Victory Memorial Museum",
      fact_pt: "Inaugurado em Piassa (2024), o grandioso Museu Memorial de Adwa celebra a vitória etíope de 1896 que preservou a soberania da Etiópia e inspirou toda a África. É hoje um ponto de orgulho no coração de Adis Abeba.",
      fact_en: "Opened in Piassa in 2024, the landmark Adwa Victory Memorial Museum honors the 1896 triumph that preserved Ethiopia's sovereignty and inspired all of Africa. Visiting it builds instant cultural connection with locals."
    },
    {
      id: "dyk02",
      cityId: 1,
      icon: "☕",
      keyword_am: "ሰላም",
      keyword_tr: "Selam",
      audioId: "g01",
      title_pt: "Piassa: O Coração Histórico de Adis",
      title_en: "Piassa: Historic Heart of Addis",
      fact_pt: "Piassa reúne cafés centenários como o Tomoca, ourivesarias e ruas arborizadas que conectam a arquitetura clássica à Adis moderna. Cumprimentar comerciantes ali com 'ሰላም' abre sorrisos imediatos.",
      fact_en: "Piassa blends century-old coffee roasters like Tomoca, silversmith lanes, and hillside avenues linking classic and modern Addis. Greeting shopkeepers there with 'selam' opens warm conversations instantly."
    },
    {
      id: "dyk03",
      cityId: 1,
      icon: "✈️",
      keyword_am: "እንኳን ደህና መጣችሁ",
      keyword_tr: "Inkwan dehna met'achihu",
      audioId: "g17",
      title_pt: "Bole e o Aeroporto Internacional",
      title_en: "Bole & Bole International Airport",
      fact_pt: "O Aeroporto Internacional de Bole é o principal hub aéreo da África, a 2.334 metros de altitude. O bairro de Bole abriga restaurantes de injera, igrejas vibrantes e a movimentada Avenida África.",
      fact_en: "Bole International Airport is Africa's premier aviation hub at 2,334 meters above sea level. Surrounding Bole buzzes with injera houses, churches, and Africa Avenue — where almost every journey begins."
    },
    // City 2: Bishoftu & Adama
    {
      id: "dyk04",
      cityId: 2,
      icon: "🌋",
      keyword_am: "ቡና ጠጡ",
      keyword_tr: "Buna t'et'u",
      audioId: "s05",
      title_pt: "Lagos de Cratera de Bishoftu",
      title_en: "Bishoftu's Volcanic Crater Lakes",
      fact_pt: "A apenas 45 km de Adis Abeba, Bishoftu guarda cinco lagos de cratera vulcânica — entre eles o Lago Hora e o Lago Kuriftu. Famílias viajam para lá nos fins de semana para tomar café à beira d'água.",
      fact_en: "Just 45 km southeast of Addis Ababa, Bishoftu holds five volcanic crater lakes including Lake Hora and Lake Kuriftu. Families gather along the rims on weekends to share Buna coffee and fresh lake breezes."
    },
    {
      id: "dyk05",
      cityId: 2,
      icon: "🛤️",
      keyword_am: "መልካም ቀን",
      keyword_tr: "Melkam qen",
      audioId: "s13",
      title_pt: "Adama (Nazret): Portal do Vale do Rift",
      title_en: "Adama (Nazret): Rift Valley Gateway",
      fact_pt: "Conhecida tanto como Adama quanto Nazret, a cidade liga Adis Abeba ao corredor comercial do leste. Seu clima mais quente e mercados cheios de frutas tropicais fazem dela uma parada vibrante.",
      fact_en: "Known as both Adama and Nazret, this bustling Rift Valley city links Addis Ababa to the eastern trade corridor. Its warmer climate and mango-packed markets make it a favorite stop for travelers."
    },
    {
      id: "dyk06",
      cityId: 2,
      icon: "♨️",
      keyword_am: "ደህና ነኝ",
      keyword_tr: "Dehna negn",
      audioId: "g07",
      title_pt: "Fontes Termais de Sodere e Vale Awash",
      title_en: "Sodere Hot Springs & Awash Valley",
      fact_pt: "Perto de Adama, as águas termais naturais de Sodere brotam às margens do rio Awash — um dos berços mais estudados da história humana e ponto tradicional de descanso das famílias etíopes.",
      fact_en: "Just outside Adama, Sodere's natural geothermal springs rise beside the Awash River — a classic Ethiopian weekend retreat set along one of the world's most historic river valleys."
    },
    // City 3: Hawassa
    {
      id: "dyk07",
      cityId: 3,
      icon: "🐟",
      keyword_am: "አብረን እንብላ",
      keyword_tr: "Abren inibla",
      audioId: "s14",
      title_pt: "Orla dos Peixes do Lago Hawassa",
      title_en: "Lake Hawassa Fish Promenade",
      fact_pt: "Todas as manhãs em Hawassa, pescadores chegam de barco à orla servindo tilápia fresca e sopa de peixe ('asa shorba') enquanto pelicanos e cegonhas-marabu caminham a poucos metros.",
      fact_en: "Every morning in Hawassa, fishermen pull wooden boats ashore serving fresh grilled tilapia and fish soup ('asa shorba') while pelicans and marabou storks stroll just meters away."
    },
    {
      id: "dyk08",
      cityId: 3,
      icon: "🦩",
      keyword_am: "እግዚአብሔር ይመስገን",
      keyword_tr: "Igzi'abher yimesgen",
      audioId: "s01",
      title_pt: "Amorra Gedel e o Lago Mais Limpo do Rift",
      title_en: "Amorra Gedel & the Rift's Bird Sanctuary",
      fact_pt: "Em Hawassa, macacos colobus preto-e-brancos saltam pelas figueiras centenárias do parque Amorra Gedel. A cidade é famosa por suas avenidas planas de bicicleta e hospitalidade do povo Sidama.",
      fact_en: "In Hawassa's Amorra Gedel park, black-and-white colobus monkeys leap through towering fig trees. The city is famous for its flat cycling boulevards and warm Sidama hospitality."
    },
    {
      id: "dyk09",
      cityId: 3,
      icon: "🌿",
      keyword_am: "ሰው ለሰው መድኃኒት ነው",
      keyword_tr: "Sew lesew medhanit new",
      audioId: "s10",
      title_pt: "Lago Ziway e a Rota dos Lagos",
      title_en: "Lake Ziway & the Rift Lakes Road",
      fact_pt: "No caminho de Adis para Hawassa, o Lago Ziway abriga cinco ilhas e centenas de espécies de aves. As barracas à beira da estrada oferecem sucos naturais de abacate, manga e goiaba em camadas ('spris').",
      fact_en: "Along the drive from Addis to Hawassa, Lake Ziway shelters five islands and hundreds of bird species. Roadside cafés serve layered fresh avocado, mango, and guava juice called 'spris'."
    },
    // City 4: Arba Minch
    {
      id: "dyk10",
      cityId: 4,
      icon: "💧",
      keyword_am: "አርባ ምንጭ",
      keyword_tr: "Arba Minch",
      audioId: null,
      title_pt: "Arba Minch Significa 'Quarenta Fontes'",
      title_en: "Arba Minch Means 'Forty Springs'",
      fact_pt: "Em amárico, 'አርባ' (arba) é quarenta e 'ምንጭ' (minch) é nascente! Mais de 40 fontes de água cristalina brotam da floresta subterrânea dentro do Parque Nacional Nechisar.",
      fact_en: "In Amharic, 'arba' means forty and 'minch' means spring! Over 40 crystal-clear freshwater springs bubble straight out of the groundwater forest inside Nechisar National Park."
    },
    {
      id: "dyk11",
      cityId: 4,
      icon: "🌉",
      keyword_am: "ድር ቢያብር አንበሳ ያስር",
      keyword_tr: "Dir biyabir anbesa yasir",
      audioId: "s03",
      title_pt: "Ponte de Deus: Lagos Abaya e Chamo",
      title_en: "Bridge of God: Lakes Abaya & Chamo",
      fact_pt: "Do mirante de Arba Minch você vê dois lagos gigantes separados por uma estreita serra chamada 'Ponte de Deus': o Lago Abaya (vermelho-terracota) de um lado e o Lago Chamo (azul-safira) do outro.",
      fact_en: "From Arba Minch's highland ridge you see two vast lakes split by a narrow ridge called the 'Bridge of God': terracotta-red Lake Abaya on one side and sapphire-blue Lake Chamo on the other."
    },
    {
      id: "dyk12",
      cityId: 4,
      icon: "🧶",
      keyword_am: "ቀስ በቀስ",
      keyword_tr: "Qes beqes",
      audioId: null,
      title_pt: "Tecelões Dorze e Casas de Bambu",
      title_en: "Dorze Weavers & Woven Bamboo Homes",
      fact_pt: "Acima de Arba Minch vivem os mestres tecelões Dorze, criadores dos tecidos de algodão 'shemma' e bordados 'tibeb' usados em toda a Etiópia. Suas casas altas de bambu trançado chegam a durar 60 anos.",
      fact_en: "In the cool hills above Arba Minch live the master Dorze weavers who craft the cotton 'shemma' and colorful 'tibeb' borders worn across Ethiopia. Their tall woven bamboo homes can stand for 60 years."
    },
    // City 5: Harar & Dire Dawa
    {
      id: "dyk13",
      cityId: 5,
      icon: "🏰",
      keyword_am: "በሰላም ግቡ",
      keyword_tr: "Beselam gibu",
      audioId: "s12",
      title_pt: "Jugol: A Cidade Murada de 368 Ruelas",
      title_en: "Jugol: The Walled City of 368 Alleys",
      fact_pt: "Cercada por muralhas do século XVI e cinco portões históricos, Harar Jugol é Patrimônio Mundial da UNESCO, famosa pelas casas coloridas, cestaria artesanal e grãos de café Harar apreciados no mundo todo.",
      fact_en: "Enclosed by 16th-century walls and five ancient gates, Harar Jugol is a UNESCO World Heritage city celebrated for brightly painted courtyards, woven baskets, and world-famous Harar mocha coffee."
    },
    {
      id: "dyk14",
      cityId: 5,
      icon: "🚂",
      keyword_am: "አመሰግናለሁ",
      keyword_tr: "Amesegnalehu",
      audioId: "g09",
      title_pt: "Dire Dawa e a Ferrovia Histórica",
      title_en: "Dire Dawa & the Historic Railway",
      fact_pt: "Fundada em 1902 em torno da ferrovia que ligava Adis Abeba ao Mar Vermelho, Dire Dawa tem avenidas amplas e mercados vibrantes onde amárico, oromiffa e somali se cruzam todos os dias.",
      fact_en: "Founded in 1902 along the railway linking Addis Ababa to the Red Sea, Dire Dawa blends wide tree-lined boulevards with lively markets where Amharic, Oromiffa, and Somali mingle daily."
    },
    {
      id: "dyk15",
      cityId: 5,
      icon: "🧺",
      keyword_am: "ቸር ያሰማን",
      keyword_tr: "Cher yaseman",
      audioId: "s06",
      title_pt: "As Três Xícaras da Cerimônia do Café",
      title_en: "The Three Cups of the Coffee Ceremony",
      fact_pt: "Na cerimônia etíope do café (Buna), servem-se três rodadas: Abol (1ª), Tona (2ª) e Bereka (3ª, 'bênção'). Ficar até o Bereka mostra apreço verdadeiro pela família anfitriã.",
      fact_en: "In Ethiopia's Buna coffee ceremony, three rounds are poured: Abol (1st), Tona (2nd), and Bereka (3rd, 'blessing'). Staying through Bereka honors your host family deeply."
    },
    // City 6: Bahir Dar
    {
      id: "dyk16",
      cityId: 6,
      icon: "🌊",
      keyword_am: "ሁሉም ያልፋል",
      keyword_tr: "Hulum yalfal",
      audioId: "s15",
      title_pt: "Tis Abay: 'A Água que Solta Fumaça'",
      title_en: "Tis Abay: 'The Great Smoking Water'",
      fact_pt: "A 30 km de Bahir Dar, o Nilo Azul despenca 45 metros nas Cataratas Tis Abay — nome amárico que significa literalmente 'fumaça do Abay', pela névoa que sobe formando arco-íris constantes.",
      fact_en: "30 km from Bahir Dar, the Blue Nile plunges 45 meters at Tis Abay Falls — literally 'smoking Abay' in Amharic, named for the constant mist and rainbows rising from the gorge."
    },
    {
      id: "dyk17",
      cityId: 6,
      icon: "🛶",
      keyword_am: "ጤና ይስጥልኝ",
      keyword_tr: "T'ena yist'ilign",
      audioId: "g02",
      title_pt: "Lago Tana e os Barcos de Papiro Tankwa",
      title_en: "Lake Tana & Tankwa Papyrus Boats",
      fact_pt: "O Lago Tana é o maior lago da Etiópia e a fonte do Nilo Azul. Até hoje pescadores navegam em 'tankwa', barcos tradicionais feitos de talos de papiro amarrados à mão.",
      fact_en: "Lake Tana is Ethiopia's largest lake and the source of the Blue Nile. Local fishermen still paddle 'tankwa', traditional reed boats hand-tied from lakeside papyrus."
    },
    {
      id: "dyk18",
      cityId: 6,
      icon: "🌴",
      keyword_am: "አይዞህ",
      keyword_tr: "Ayizoh",
      audioId: "s07",
      title_pt: "Bahir Dar: 'À Beira do Mar'",
      title_en: "Bahir Dar: 'By the Edge of the Sea'",
      fact_pt: "Em amárico, 'ባሕር' (bahir) significa mar/grande lago e 'ዳር' (dar) significa margem. Suas alamedas com palmeiras e mercados à beira do Lago Tana são um dos cenários mais serenos do país.",
      fact_en: "In Amharic, 'bahir' means sea/great lake and 'dar' means shore. Bahir Dar's palm-lined lakeside promenades and coffee cafés make it one of Ethiopia's most serene cities."
    },
    // City 7: Gondar
    {
      id: "dyk19",
      cityId: 7,
      icon: "👑",
      keyword_am: "እንደ እግዚአብሔር ፈቃድ",
      keyword_tr: "Inde Igziabher feqad",
      audioId: "s11",
      title_pt: "Fasil Ghebbi: Os Castelos Reais",
      title_en: "Fasil Ghebbi: Ethiopia's Royal Castles",
      fact_pt: "No século XVII, o Imperador Fasilides fez de Gondar a capital imperial e ergueu castelos de pedra basáltica que ainda dominam o centro da cidade — o complexo Fasil Ghebbi.",
      fact_en: "In the 17th century, Emperor Fasilides established Gondar as the imperial capital and built towering basalt-stone castles at Fasil Ghebbi that still stand proud in the city center."
    },
    {
      id: "dyk20",
      cityId: 7,
      icon: "🎨",
      keyword_am: "ቸር",
      keyword_tr: "Cher",
      audioId: null,
      title_pt: "O Teto Pintado de Debre Berhan Selassie",
      title_en: "The Painted Ceiling of Debre Berhan Selassie",
      fact_pt: "Em Gondar, o teto de Debre Berhan Selassie traz mais de cem rostos alados pintados no estilo iconográfico etíope tradicional, um dos ícones artísticos mais reconhecidos da nação.",
      fact_en: "In Gondar, the ceiling of Debre Berhan Selassie displays over a hundred winged faces painted in classic Ethiopian iconography — one of the nation's most recognizable artistic treasures."
    },
    {
      id: "dyk21",
      cityId: 7,
      icon: "🤝",
      keyword_am: "ሽምግልና",
      keyword_tr: "Shimgilna",
      audioId: "v119",
      title_pt: "Shimgilna: A Reconciliação pelos Anciãos",
      title_en: "Shimgilna: Community Peacebuilding",
      fact_pt: "Em toda a Etiópia, 'ሽምግልና' (shimgilna) é o conselho de anciãos que restaura a paz entre famílias e vizinhos. Entender essa cultura ajuda você a falar de reconciliação com enorme impacto.",
      fact_en: "Across Ethiopia, 'shimgilna' is the respected elder-led peacemaking tradition that reconciles families and neighbors. Referencing it gives real resonance when speaking about forgiveness."
    },
    // City 8: Lalibela
    {
      id: "dyk22",
      cityId: 8,
      icon: "⛰️",
      keyword_am: "በረከት",
      keyword_tr: "Bereket",
      audioId: null,
      title_pt: "Onze Santuários Esculpidos em Rocha Viva",
      title_en: "Eleven Sanctuaries Carved from Living Rock",
      fact_pt: "No século XII, em Lalibela (2.500 m de altitude), onze monumentos foram esculpidos de cima para baixo em um único bloco de tufo vulcânico rosado, ligados por túneis e trincheiras.",
      fact_en: "In the 12th century at 2,500 meters elevation in Lalibela, eleven monuments were carved top-down from single blocks of pink volcanic rock, connected by narrow tunnels and trenches."
    },
    {
      id: "dyk23",
      cityId: 8,
      icon: "📜",
      keyword_am: "ርስት",
      keyword_tr: "Rist",
      audioId: "v118",
      title_pt: "Raízes de 3 Consoantes Multiplicam Seu Vocabulário",
      title_en: "3-Consonant Roots Multiply Your Vocabulary",
      fact_pt: "O amárico herda do Ge'ez o sistema semítico de raízes de 3 consoantes: aprenda ባ-ር-ክ (abençoar) e você reconhece ባረከ (abençoou), በረከት (bênção), ቡሩክ (bendito) e ተባረኩ (sejam abençoados).",
      fact_en: "Amharic inherits the Semitic 3-consonant root system from Ge'ez: learn b-r-k (bless) and you unlock bareke (blessed), bereket (blessing), buruk (blessed), and tebareku (be blessed)."
    },
    {
      id: "dyk24",
      cityId: 8,
      icon: "🏔️",
      keyword_am: "ጸሎት",
      keyword_tr: "Ts'elot",
      audioId: null,
      title_pt: "Monte Asheton e os Planaltos de Lasta",
      title_en: "Mount Asheton & the Lasta Highlands",
      fact_pt: "Acima de Lalibela ergue-se o Monte Asheton a mais de 3.150 m. O ar rarefeito dos planaltos de Lasta é o mesmo onde nascem os grandes fundistas olímpicos da Etiópia.",
      fact_en: "Rising over 3,150 meters above Lalibela, Mount Asheton overlooks the Lasta highlands — the same thin highland air that trains Ethiopia's legendary distance runners."
    },
    // City 9: Axum & Tigray Summit
    {
      id: "dyk25",
      cityId: 9,
      icon: "🗿",
      keyword_am: "አክሱም",
      keyword_tr: "Axum",
      audioId: null,
      title_pt: "Estelas de Axum e o Calendário de 13 Meses",
      title_en: "Axum Stelae & the 13-Month Calendar",
      fact_pt: "Axum foi um dos quatro grandes impérios do mundo antigo e cunhou suas próprias moedas de ouro. Até hoje a Etiópia usa seu calendário de 13 meses — 12 meses de 30 dias mais Pagume (5 ou 6 dias).",
      fact_en: "Axum stood among the four great empires of the ancient world and minted its own gold coins. Ethiopia still keeps its 13-month calendar — twelve 30-day months plus Pagume (5 or 6 days)."
    },
    {
      id: "dyk26",
      cityId: 9,
      icon: "🦁",
      keyword_am: "እግዚአብሔር ታማኝ ነው",
      keyword_tr: "Igziabher tamany new",
      audioId: "l05_1",
      title_pt: "Montanhas Simien: O 'Teto da África'",
      title_en: "Simien Mountains: 'Roof of Africa'",
      fact_pt: "Com picos acima de 4.500 m (Ras Dashen chega a 4.550 m), as Montanhas Simien abrigam o babuíno gelada e o íbex walia, espécies que não existem em nenhum outro lugar do planeta.",
      fact_en: "Towering past 4,500 m (Ras Dashen reaches 4,550 m), the Simien Mountains shelter the gelada baboon and Walia ibex — wildlife found nowhere else on Earth."
    },
    {
      id: "dyk27",
      cityId: 9,
      icon: "📅",
      keyword_am: "እምነት",
      keyword_tr: "Imnet",
      audioId: null,
      title_pt: "O Relógio Etíope Começa ao Amanhecer",
      title_en: "The Ethiopian Clock Starts at Dawn",
      fact_pt: "Perto da linha do Equador, o sol nasce às 6h o ano inteiro. Por isso, na Etiópia, 7h da manhã é '1 hora' (አንድ ሰዓት) e 9h da manhã é '3 horas' (ሦስት ሰዓት)!",
      fact_en: "Near the equator, sunrise falls around 6 a.m. all year. That is why in Ethiopia 7 a.m. is '1 o'clock' (and se'at) and 9 a.m. is '3 o'clock' (sost se'at)!"
    }
  ];

  let selectedCityId = null;
  let pendingRide = null; // { fromId, toId }
  let activeChapter = null;
  let activeDykId = null;
  let vehicleMode = (function () {
    try {
      const v = localStorage.getItem(VEH_KEY);
      return v === "bajaaj" ? "bajaaj" : "taxi";
    } catch (e) {
      return "taxi";
    }
  })();
  let rideRaf = 0;

  function setVehicleMode(v) {
    vehicleMode = v === "bajaaj" ? "bajaaj" : "taxi";
    try { localStorage.setItem(VEH_KEY, vehicleMode); } catch (e) {}
  }

  function vehicleSvg(mode, scale) {
    const sc = scale || 1;
    if (mode === "bajaaj") {
      return `<g transform="scale(${sc})">
        <ellipse cx="0" cy="8" rx="14" ry="3.5" fill="rgba(0,0,0,0.22)"/>
        <path d="M -12 4 L -12 -6 C -12 -11 -6 -13 2 -13 L 8 -13 C 11 -13 13 -10 13 -6 L 13 4 Z" fill="#ffffff" stroke="#1d5fa7" stroke-width="1.4"/>
        <path d="M -12 -1 L 13 -1 L 13 4 L -12 4 Z" fill="#1d5fa7"/>
        <rect x="-12" y="-2.2" width="25" height="1.8" fill="#f2b705"/>
        <path d="M 3 -11 L 10 -11 L 11 -3 L 3 -3 Z" fill="#d9eefc" stroke="#1d5fa7" stroke-width="0.9"/>
        <rect x="-8" y="-10" width="8" height="6" rx="1.5" fill="#d9eefc"/>
        <circle cx="13" cy="0.5" r="1.6" fill="#f2b705"/>
        <circle cx="-7" cy="5.5" r="3.2" fill="#1b2621" stroke="#fff" stroke-width="1"/>
        <circle cx="9" cy="5.5" r="3.2" fill="#1b2621" stroke="#fff" stroke-width="1"/>
      </g>`;
    }
    return `<g transform="scale(${sc})">
      <ellipse cx="0" cy="8.5" rx="18" ry="3.5" fill="rgba(0,0,0,0.22)"/>
      <rect x="-5" y="-14.5" width="10" height="3" rx="1.2" fill="#f2b705" stroke="#1d5fa7" stroke-width="0.8"/>
      <rect x="-16" y="-12" width="32" height="16.5" rx="4" fill="#ffffff" stroke="#1d5fa7" stroke-width="1.4"/>
      <path d="M -16 -2.5 L 16 -2.5 L 16 2.5 C 16 3.8 14.8 4.5 13.5 4.5 L -13.5 4.5 C -14.8 4.5 -16 3.8 -16 2.5 Z" fill="#1d5fa7"/>
      <rect x="-16" y="-3.3" width="32" height="1.7" fill="#f2b705"/>
      <rect x="-13" y="-9.8" width="7" height="5.5" rx="1.2" fill="#d9eefc" stroke="#1d5fa7" stroke-width="0.8"/>
      <rect x="-4" y="-9.8" width="8" height="5.5" rx="1.2" fill="#d9eefc" stroke="#1d5fa7" stroke-width="0.8"/>
      <path d="M 6 -9.8 L 12.5 -9.8 L 14 -4.3 L 6 -4.3 Z" fill="#d9eefc" stroke="#1d5fa7" stroke-width="0.8"/>
      <circle cx="15.2" cy="0.5" r="1.5" fill="#f2b705"/>
      <circle cx="-9.5" cy="5.8" r="3.5" fill="#1b2621" stroke="#fff" stroke-width="1"/>
      <circle cx="9.5" cy="5.8" r="3.5" fill="#1b2621" stroke="#fff" stroke-width="1"/>
    </g>`;
  }

  function loadDykDone() {
    try {
      const a = JSON.parse(localStorage.getItem(DYK_KEY) || "[]");
      return Array.isArray(a) ? a : [];
    } catch (e) {
      return [];
    }
  }
  function saveDykDone(id) {
    const a = loadDykDone();
    if (!a.includes(id)) {
      a.push(id);
      try { localStorage.setItem(DYK_KEY, JSON.stringify(a)); } catch (e) {}
      return true;
    }
    return false;
  }

  function injectCSS() {
    if (document.getElementById("w5-eth-map-css")) return;
    const st = document.createElement("style");
    st.id = "w5-eth-map-css";
    st.textContent = `
.emap-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:linear-gradient(135deg,#074d31,var(--g) 64%,#0e5638);color:#fff;border-radius:20px;padding:13px 16px;border-bottom:4px solid var(--gold);margin-bottom:14px}
.emap-top-l{display:flex;align-items:center;gap:12px;min-width:0;flex:1 1 300px}
.emap-top .mascot-badge{width:52px;height:52px;border-radius:14px;padding:2px;box-shadow:0 6px 14px rgba(0,0,0,.22)}
.emap-top-info{min-width:0;flex:1}
.emap-greet-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.emap-greet-row strong{font-size:15px}
.emap-flag{display:inline-flex;align-items:center;width:28px;height:18px;border-radius:4px;overflow:hidden;border:1px solid rgba(255,255,255,.45);flex:none}
.emap-flag svg{width:100%;height:100%;display:block}
.emap-audio-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:99px;border:1px solid rgba(255,255,255,.32);background:rgba(255,255,255,.14);color:#fff;font-size:12px;font-weight:700;cursor:pointer}
.emap-audio-pill:hover{background:rgba(255,255,255,.24)}
.emap-audio-pill svg{width:13px;height:13px;fill:currentColor}
.emap-dest-line{font-size:13px;opacity:.93;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.emap-prog-wrap{display:flex;align-items:center;gap:10px;margin-top:6px;max-width:440px}
.emap-prog-wrap .prog{flex:1;height:8px;margin:0;background:rgba(255,255,255,.2)}
.emap-prog-wrap b{font-size:12px;white-space:nowrap}
.emap-top-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.emap-top-r .btn.y{min-height:42px;padding:8px 15px;font-size:14px}
.emap-top-r .ftag{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.32);min-height:38px}
.emap-top-r .ftag[aria-pressed=true]{background:var(--gold);color:#1d1600;border-color:var(--gold)}

/* Chapter Stage Switcher Bar */
.emap-stage-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:10px 12px;margin-bottom:14px}
.emap-chap-tabs{display:flex;gap:6px;flex-wrap:wrap;flex:1 1 320px}
.emap-chap-btn{display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:12px;border:2px solid var(--line);border-bottom-width:4px;background:var(--bg);color:var(--ink);font-size:13px;font-weight:800;cursor:pointer;transition:transform .12s,border-color .15s}
.emap-chap-btn:hover{border-color:var(--gd)}
.emap-chap-btn[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g)}
.emap-chap-crown{font-size:11.5px;padding:2px 7px;border-radius:99px;background:var(--warm);color:var(--gold-ink);font-weight:800}
.emap-chap-btn[aria-pressed=true] .emap-chap-crown{background:var(--gold);color:#1d1600}
.emap-hud-pills{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.emap-hud-pill{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:99px;background:var(--bg);border:1.5px solid var(--line);font-size:12.5px;font-weight:800;color:var(--ink)}

/* Main Split Grid */
.emap-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,.95fr);gap:16px;align-items:start}
@media(max-width:880px){.emap-grid{grid-template-columns:minmax(0,1fr)}}

.emap-board{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:14px;overflow:hidden}
.emap-board-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;padding:0 4px}
.emap-board-hdr h2{margin:0;font-size:16px;letter-spacing:-.01em}
.emap-veh-seg{display:inline-flex;border:1.5px solid var(--line);border-radius:99px;overflow:hidden;background:var(--bg)}
.emap-veh-btn{border:0;background:none;padding:5px 10px;font-size:12px;font-weight:800;color:var(--mut);cursor:pointer;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.emap-veh-btn[aria-pressed=true]{background:#1d5fa7;color:#fff}
.emap-ride-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;background:#1d5fa7;color:#fff;font-size:11px;font-weight:800;margin-left:6px;vertical-align:middle}
.emap-hop-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:12px;border:2px solid #1d5fa7;background:#1d5fa7;color:#fff;font-size:12.5px;font-weight:800;cursor:pointer;min-height:36px}
.emap-hop-btn:hover{filter:brightness(1.08)}
.emap-kicker{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--gd)}
.emap-svg-box{background:light-dark(#f6f1e4,#101916);border:1.5px solid var(--line);border-radius:16px;overflow:hidden;position:relative}
#eth-map-svg{width:100%;height:auto;display:block;user-select:none}
.emap-city-g{cursor:pointer;outline:none}
.emap-city-g:focus-visible .emap-hit-ring{stroke:var(--gold);stroke-width:3;opacity:1}
.emap-city-g .emap-lbl-bg{fill:light-dark(rgba(255,252,245,.92),rgba(16,25,22,.9));stroke:light-dark(rgba(11,107,69,.18),rgba(255,255,255,.12));stroke-width:1}
.emap-city-g.sel .emap-lbl-bg{stroke:var(--gold);stroke-width:1.8}
.emap-city-g .emap-lbl-name{font:700 10.5px Lexend,sans-serif;fill:light-dark(#13211b,#eef5f0)}
.emap-city-g.locked .emap-lbl-name{fill:light-dark(#5f6d66,#8fa096)}
.emap-city-g .emap-lbl-am{font:600 9.5px var(--am);fill:light-dark(#5d6a62,#9db0a5)}
@keyframes emapPulse{0%{transform:scale(1);opacity:.72}70%{transform:scale(1.68);opacity:0}100%{transform:scale(1.68);opacity:0}}
.emap-pulse{transform-box:fill-box;transform-origin:center;animation:emapPulse 2.3s cubic-bezier(.2,0,.2,1) infinite}

.emap-legend{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:10px;padding:0 4px;font-size:12px;color:var(--mut)}
.emap-leg-items{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.emap-leg-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:middle}
.emap-strip{display:flex;gap:6px;overflow-x:auto;padding:10px 2px 2px;scrollbar-width:thin}
.emap-pill{flex:none;display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:99px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
@media(max-width:680px){
.emap-pill,.emap-veh-btn,.emap-mob-dock a{min-height:44px}
.emap-fab-top{margin-bottom:env(safe-area-inset-bottom,0px);margin-right:env(safe-area-inset-right,0px)}
}
@media(prefers-reduced-motion:reduce){.emap-pulse{animation:none!important}}
.emap-pill[aria-selected=true]{background:var(--g);color:#fff;border-color:var(--g)}
.emap-pill.done{border-color:var(--gold)}
.emap-pill.locked{opacity:.66}

/* Winding Serpentine Unit Banner + Octagonal S-Curve Path */
.emap-side{display:flex;flex-direction:column;gap:14px}
.emap-serp-wrap{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:16px;display:flex;flex-direction:column;gap:14px}
.emap-unit-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;background:linear-gradient(135deg,#074d31,var(--g) 70%,#0e6e48);color:#fff;border-radius:18px;padding:14px 15px;border-bottom:4px solid var(--gold)}
.emap-unit-banner-l{min-width:0;flex:1}
.emap-unit-kicker{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--gold);display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.emap-unit-banner h3{margin:2px 0;font-size:19px;line-height:1.2;color:#fff}
.emap-unit-landmarks{font-size:12px;opacity:.9;line-height:1.35;margin-top:3px}
.emap-unit-av{flex:none;width:48px;height:48px;border-radius:50%;overflow:hidden;border:2.5px solid var(--gold);background:#fff;display:grid;place-items:center;text-decoration:none}
.emap-unit-av svg{width:48px!important;height:48px!important;display:block}

.emap-serp-path{position:relative;display:flex;flex-direction:column;gap:14px;padding:10px 6px}
.emap-serp-row{display:flex;align-items:center;gap:12px;position:relative;z-index:1;transition:transform .15s}
.emap-serp-row.off-c{justify-content:center}
.emap-serp-row.off-r{padding-left:clamp(20px,12%,58px)}
.emap-serp-row.off-l{padding-right:clamp(20px,12%,58px);flex-direction:row-reverse;text-align:right}
.emap-serp-node{position:relative;display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink);background:var(--bg);border:2px solid var(--line);border-bottom-width:4px;border-radius:18px;padding:9px 12px;width:min(100%,340px);cursor:pointer;text-align:left;transition:transform .14s,border-color .14s,box-shadow .14s}
.emap-serp-row.off-l .emap-serp-node{flex-direction:row-reverse;text-align:right}
a.emap-serp-node:hover,button.emap-serp-node:not(.locked):hover{transform:translateY(-2px);border-color:var(--gd);box-shadow:0 6px 16px rgba(0,0,0,.07)}
.emap-serp-node.done{border-color:var(--gold);background:var(--warm)}
.emap-serp-node.cur{border-color:var(--g);background:var(--soft);box-shadow:0 0 0 3px rgba(242,183,5,.32)}
.emap-serp-node.locked{opacity:.6;border-style:dashed;cursor:not-allowed}
.emap-oct-wrap{position:relative;flex:none;width:54px;height:54px;display:grid;place-items:center}
.emap-oct{width:50px;height:50px;clip-path:polygon(30% 0%,70% 0%,100% 30%,100% 70%,70% 100%,30% 100%,0% 70%,0% 30%);display:grid;place-items:center;font-size:20px;font-weight:800;background:var(--card);color:var(--ink);transition:transform .15s}
.emap-serp-node.open .emap-oct{background:var(--g);color:#fff}
.emap-serp-node.cur .emap-oct{background:var(--g);color:#fff;transform:scale(1.06)}
.emap-serp-node.done .emap-oct{background:var(--gold);color:#1d1600}
.emap-serp-node.locked .emap-oct{background:var(--line);color:var(--mut)}
.emap-serp-node.cur .emap-oct-wrap::before{content:"";position:absolute;inset:-3px;clip-path:polygon(30% 0%,70% 0%,100% 30%,100% 70%,70% 100%,30% 100%,0% 70%,0% 30%);background:var(--gold);opacity:.65;z-index:-1}
.emap-serp-info{min-width:0;flex:1}
.emap-serp-sub{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--gd)}
.emap-serp-node.locked .emap-serp-sub{color:var(--mut)}
.emap-serp-ttl{font-size:14px;font-weight:800;line-height:1.25;margin-top:1px}
.emap-serp-meta{font-size:12px;color:var(--mut);margin-top:2px}
.emap-serp-trail{position:absolute;inset:0;display:block;width:100%;height:100%;pointer-events:none;z-index:0}
.emap-serp-trail path{fill:none;stroke:var(--line);stroke-width:7;stroke-linecap:round}
.emap-serp-trail.done path{stroke:var(--g)}

/* Did You Know? Cultural Flashcard Widget */
.emap-dyk{background:var(--warm);border:2px solid var(--warm-line);border-radius:20px;padding:15px 16px;display:flex;flex-direction:column;gap:10px}
.emap-dyk-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.emap-dyk-kicker{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--gold-ink);display:flex;align-items:center;gap:6px}
.emap-dyk-card{background:var(--bg);border:2px solid var(--line);border-radius:16px;padding:14px;cursor:pointer;transition:border-color .15s}
.emap-dyk-card:hover{border-color:var(--gold)}
.emap-dyk-kw{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px}
.emap-dyk-kw .am{font-size:22px;color:var(--ink)}
.emap-dyk-kw .tr{font-size:13px;font-weight:700;color:var(--gd)}
.emap-dyk-title{font-size:15.5px;font-weight:800;color:var(--ink);margin:2px 0 6px}
.emap-dyk-body{font-size:13.5px;line-height:1.5;color:var(--ink);margin:0}
.emap-dyk-actions{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.emap-dyk-actions .ib{min-height:38px;padding:5px 11px;font-size:12.5px}

.emap-panel-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1.5px solid var(--line)}
.emap-panel-foot .ib{min-height:36px;padding:5px 10px;font-size:12.5px}
.emap-av-card{display:flex;align-items:center;gap:12px;padding:12px 15px;border-radius:18px;border:2px solid var(--gold);background:linear-gradient(135deg,var(--warm),var(--soft));text-decoration:none;color:var(--ink);transition:transform .16s,box-shadow .16s}
.emap-av-card:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.08)}
.emap-av-mini{width:46px;height:46px;border-radius:50%;overflow:hidden;border:2.5px solid var(--gold);background:var(--bg);flex:none;display:grid;place-items:center}
.emap-av-mini svg{width:48px!important;height:48px!important;display:block}
.emap-av-cta{margin-left:auto;font-size:13px;font-weight:800;color:var(--gd);white-space:nowrap}

.emap-fab-top{position:fixed;right:16px;bottom:18px;z-index:35;width:44px;height:44px;border-radius:50%;border:2px solid var(--gold);background:var(--g);color:#fff;font-size:18px;font-weight:800;box-shadow:0 6px 16px rgba(0,0,0,.22);display:grid;place-items:center;cursor:pointer}
.emap-fab-top:hover{transform:translateY(-2px)}
.emap-mob-dock{display:none}

@media(max-width:760px){
  .emap-fab-top{bottom:74px}
  .emap-mob-dock{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;position:fixed;left:0;right:0;bottom:0;z-index:34;background:var(--bg);border-top:2px solid var(--line);padding:6px 10px calc(6px + env(safe-area-inset-bottom,0px))}
  .emap-mob-dock a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:5px 4px;border-radius:12px;text-decoration:none;color:var(--mut);font-size:11.5px;font-weight:800}
  .emap-mob-dock a.active{background:var(--soft);color:var(--gd)}
}
@media(max-width:520px){
  .emap-top{padding:11px 12px}
  .emap-top-r{width:100%}
  .emap-top-r .btn.y{flex:1;text-align:center}
  .emap-serp-wrap{padding:12px}
  .emap-serp-row.off-r{padding-left:14px}
  .emap-serp-row.off-l{padding-right:14px}
}
`;
    document.head.appendChild(st);
  }

  function esc(s) {
    return window.UniLingo ? window.UniLingo.esc(s) : String(s || "");
  }

  function buildLessonIndex(U) {
    const idx = {};
    (U.COURSE33_UNITS || []).forEach((u) => {
      (u.lessons || []).forEach((l) => {
        idx[l.num] = l;
      });
    });
    return idx;
  }

  function cityState(city, lessonByNum, curL, U) {
    const done = U.state.done || {};
    const lessons = city.lessonNums.map((n) => lessonByNum[n]).filter(Boolean);
    const total = lessons.length;
    const uDone = lessons.filter((l) => !!done[l.num]).length;
    const unlocked = lessons.some((l) => U.isUnlocked(l.num));
    const isCurrent = lessons.some((l) => l.num === curL);
    const completed = total > 0 && uDone === total;
    return { lessons, total, uDone, unlocked, isCurrent, completed };
  }

  function chapterCrowns(chap, lessonByNum, U) {
    const done = U.state.done || {};
    let got = 0;
    let total = 0;
    chap.cities.forEach((cid) => {
      const c = CITIES.find((x) => x.id === cid);
      if (!c) return;
      c.lessonNums.forEach((n) => {
        if (lessonByNum[n]) {
          total++;
          if (done[n]) got++;
        }
      });
    });
    return { got, total };
  }

  function labelBoxGeom(c, pt) {
    const title = pt ? c.name_pt : c.name_en;
    const w = Math.max(82, Math.round(title.length * 6.3) + 16);
    const h = 29;
    let bx = c.x + c.lx;
    if (c.anchor === "end") bx -= w;
    else if (c.anchor === "middle") bx -= w / 2;
    let by = c.y + c.ly - 14;
    bx = Math.max(8, Math.min(632 - w, bx));
    by = Math.max(8, Math.min(492 - h, by));
    const tx = bx + w / 2;
    return { bx, by, w, h, tx, title };
  }

  function ethFlagSvg() {
    return `<svg viewBox="0 0 36 24" aria-hidden="true">
      <rect width="36" height="8" y="0" fill="#0b6b45"/>
      <rect width="36" height="8" y="8" fill="#f2b705"/>
      <rect width="36" height="8" y="16" fill="#d7263d"/>
      <circle cx="18" cy="12" r="5.2" fill="#0f47af"/>
      <polygon points="18,8.2 19.1,10.9 22,11.1 19.8,12.9 20.5,15.7 18,14.1 15.5,15.7 16.2,12.9 14,11.1 16.9,10.9" fill="#f2b705"/>
    </svg>`;
  }

  function renderMapSVG(states, U) {
    const pt = U.lang() === "pt";

    const routePaths = CITIES.slice(0, -1).map((from, i) => {
      const to = CITIES[i + 1];
      const mx = (from.x + to.x) / 2;
      const my = (from.y + to.y) / 2 + (i % 2 === 0 ? -16 : 16);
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
      const marker = window.UniLingoArrivals?.marker(c.id,c.x,c.y,st.completed?"done":st.unlocked?"open":"locked");
      const iconInside = st.completed
        ? `<path d="M ${c.x - 4.5} ${c.y + 0.5} l 3 3 l 6 -6.5" fill="none" stroke="#1d1600" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`
        : st.unlocked
        ? `<text x="${c.x}" y="${c.y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${numFill}" style="font-family:Lexend,sans-serif">${c.id}</text>`
        : `<path d="M ${c.x - 3.5} ${c.y - 1} v -2 a 3.5 3.5 0 0 1 7 0 v 2 m -5 0 h 6.5 a 1 1 0 0 1 1 1 v 4 a 1 1 0 0 1 -1 1 h -6.5 a 1 1 0 0 1 -1 -1 v -4 a 1 1 0 0 1 1 -1 z" fill="none" stroke="#4f5b54" stroke-width="1.35"/>`;

      return `<g class="${gCls}" role="button" tabindex="0" data-map-city="${c.id}" aria-label="${esc(geom.title)} (${c.am})">
        ${pulse}
        ${selRing}
        <circle class="emap-hit-ring" cx="${c.x}" cy="${c.y}" r="19" fill="transparent" opacity="0"/>
        ${marker || `<circle cx="${c.x}" cy="${c.y}" r="12" fill="${fill}" stroke="${stroke}" stroke-width="2.4"/>${iconInside}`}
        <g>
          <rect pointer-events="all" class="emap-lbl-bg" x="${geom.bx}" y="${geom.by}" width="${geom.w}" height="${geom.h}" rx="7"/>
          <text class="emap-lbl-name" x="${geom.tx}" y="${geom.by + 12.5}" text-anchor="middle">${esc(geom.title)}</text>
          <text class="emap-lbl-am" x="${geom.tx}" y="${geom.by + 24}" text-anchor="middle">${c.am}</text>
        </g>
      </g>`;
    }).join("");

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
      <g font-size="9" fill="rgba(90,105,96,0.55)" style="font-family:Lexend,sans-serif">
        <text x="12" y="96">14°N</text>
        <text x="12" y="256">9°N</text>
        <text x="12" y="406">5°N</text>
        <text x="195" y="490">38°E</text>
        <text x="405" y="490">42°E</text>
      </g>
      <g transform="translate(572, 62)" opacity="0.58">
        <circle cx="0" cy="0" r="22" fill="none" stroke="#0b6b45" stroke-width="1" stroke-dasharray="2 3"/>
        <path d="M 0 -17 L 3.5 -3.5 L 17 0 L 3.5 3.5 L 0 17 L -3.5 3.5 L -17 0 L -3.5 -3.5 Z" fill="none" stroke="#0b6b45" stroke-width="1.2"/>
        <path d="M 0 -17 L 3.5 -3.5 L 0 0 Z" fill="#0b6b45"/>
        <text x="0" y="-25" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0b6b45" style="font-family:Lexend,sans-serif">N · ሰሜን</text>
      </g>
      <path d="M 206 54
        L 238 42 L 274 44 L 306 56 L 336 84 L 368 134 L 404 166
        L 426 196 L 456 206 L 516 244 L 584 282 L 600 296 L 560 326
        L 504 352 L 456 368 L 402 418 L 352 440 L 298 426 L 260 448
        L 220 434 L 174 448 L 136 420 L 122 372 L 96 340 L 68 292
        L 92 262 L 106 230 L 128 214 L 132 172 L 154 134 L 174 96 Z"
        fill="url(#ethLand)" stroke="#0b6b45" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 190 96 C 230 70, 298 84, 316 144 C 330 190, 326 266, 286 308 C 246 350, 178 338, 162 282 C 148 228, 152 126, 190 96 Z"
        fill="url(#ethHighland)" stroke="#0b6b45" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="4 4"/>
      <path d="M 218 132 C 254 114, 290 132, 298 176 C 304 218, 284 274, 248 286 C 214 298, 184 260, 182 214 C 180 172, 192 146, 218 132 Z"
        fill="none" stroke="#0b6b45" stroke-width="0.9" stroke-opacity="0.18"/>
      <path d="M 198 148 C 218 172, 232 204, 206 226 C 180 246, 138 232, 114 216"
        fill="none" stroke="#3f87a6" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      <ellipse cx="196" cy="144" rx="14" ry="18" transform="rotate(-10 196 144)" fill="#7bb6cc" stroke="#3f87a6" stroke-width="1.2" opacity="0.88"/>
      <ellipse cx="268" cy="306" rx="5.5" ry="9" transform="rotate(14 268 306)" fill="#7bb6cc" opacity="0.72"/>
      <ellipse cx="250" cy="336" rx="5" ry="8" transform="rotate(18 250 336)" fill="#7bb6cc" opacity="0.78"/>
      <ellipse cx="218" cy="376" rx="6.5" ry="11" transform="rotate(20 218 376)" fill="#7bb6cc" opacity="0.75"/>
      <ellipse cx="206" cy="395" rx="5.5" ry="9" transform="rotate(16 206 395)" fill="#5c9eb8" opacity="0.72"/>
      <text x="456" y="314" text-anchor="middle" font-size="14" font-weight="800" fill="rgba(11,107,69,0.22)" letter-spacing="3" style="font-family:Lexend,sans-serif">ETHIOPIA</text>
      <text x="456" y="331" text-anchor="middle" font-size="13" fill="rgba(11,107,69,0.26)" style="font-family:var(--am)">ኢትዮጵያ</text>
      <!-- Route Connections + Interactive City Nodes + Animated Transit Rider -->
      ${routePaths}
      ${markers}
      <g id="emap-rider" transform="translate(${(CITIES.find((c) => c.id === (pendingRide ? pendingRide.fromId : selectedCityId)) || CITIES[0]).x}, ${(CITIES.find((c) => c.id === (pendingRide ? pendingRide.fromId : selectedCityId)) || CITIES[0]).y - 16})" pointer-events="none">
        ${vehicleSvg(vehicleMode, 0.92)}
      </g>
    </svg>`;
  }

  function renderSerpentinePanel(city, st, curL, U) {
    const pt = U.lang() === "pt";
    const done = U.state.done || {};
    const chap = CHAPTERS.find((ch) => ch.id === city.chapter) || CHAPTERS[0];
    const av = window.UniLingoAvatars;
    const avMini = av && av.renderMini ? av.renderMini(48) : `<span style="font-size:24px">${city.icon}</span>`;

    // Build S-curve winding node list: Lesson steps -> Cultural Review -> Mic Speaking -> City Quiz
    const nodes = [];
    st.lessons.forEach((l, i) => {
      const d = done[l.num];
      const open = U.isUnlocked(l.num);
      const isCur = l.num === curL;
      const stop = STOP_META[l.num] || { pt: `Parada ${l.num}`, en: `Stop ${l.num}`, am: "" };
      const rideTag = isCur
        ? `<span class="emap-ride-badge">${vehicleMode === "bajaaj" ? "🛺 ባጃጅ" : "🚐 ታክሲ"}</span>`
        : "";
      nodes.push({
        kind: "lesson",
        icon: d ? "✓" : open ? "📖" : "🔒",
        cls: d ? "done" : isCur ? "cur" : open ? "open" : "locked",
        href: open ? l.href : null,
        lockNum: open ? null : l.num,
        sub: `${pt ? "Etapa" : "Step"} ${i + 1} · ${pt ? stop.pt : stop.en}`,
        subExtra: rideTag,
        title: `${l.num}. ${pt ? l.pt : l.en}`,
        meta: d
          ? `${U.t("doneL")} · ${d.total ? `${d.score}/${d.total}` : `${d.score}/8`}`
          : open
          ? pt ? l.meta_pt : l.meta_en
          : pt ? `Conclua a Lição ${l.num - 1} ou ative o Modo Livre` : `Finish Lesson ${l.num - 1} or toggle Free Explore`
      });
    });

    // Checkpoint 1: Cultural Review ("Did You Know?")
    nodes.push({
      kind: "dyk",
      icon: "🃏",
      cls: st.unlocked ? "open" : "locked",
      dykCity: city.id,
      sub: pt ? "Checkpoint Cultural · ያውቃሉ?" : "Culture stop · Did You Know?",
      title: pt ? `Explorar Curiosidades de ${city.name_pt}` : `Explore ${city.name_en} Culture Cards`,
      meta: pt ? `${cityCultureCards(city.id).length} cartões culturais` : `${cityCultureCards(city.id).length} culture flashcards`
    });

    // Checkpoint 2: Mic Speaking Practice
    nodes.push({
      kind: "speak",
      icon: "🎙️",
      cls: st.unlocked ? "open" : "locked",
      href: `#fala-${city.id}`,
      sub: pt ? "Prática de fala" : "Mic speaking practice",
      title: pt ? "Ouvir, repetir e avaliar a frase" : "Listen, repeat, and score the phrase",
      meta: pt ? "Gravação em todos os aparelhos compatíveis · nota onde disponível" : "Record and compare · word score on supported devices"
    });

    // Checkpoint 3: City/Unit Quiz
    nodes.push({
      kind: "quiz",
      icon: "📄✓",
      cls: st.completed ? "done" : st.unlocked ? "open" : "locked",
      href: city.quizHref || "#praticar",
      sub: pt ? "Desafio da Cidade" : "City Unit Quiz",
      title: pt ? `Revisão e Quiz · ${city.name_pt}` : `${city.name_en} Unit Check`,
      meta: pt ? "Teste suas frases no contexto (+5 XP)" : "Test your phrases in context (+5 XP)"
    });

    const offsets = ["off-c", "off-r", "off-c", "off-l"];
    const nodesHtml = nodes
      .map((nd, idx) => {
        const off = offsets[idx % offsets.length];
        const inner = `<span class="emap-oct-wrap"><span class="emap-oct">${nd.icon}</span></span>
          <span class="emap-serp-info">
            <span class="emap-serp-sub" style="display:block">${esc(nd.sub)}${nd.subExtra || ""}</span>
            <span class="emap-serp-ttl" style="display:block">${esc(nd.title)}</span>
            <span class="emap-serp-meta" style="display:block">${esc(nd.meta)}</span>
          </span>`;
        if (nd.kind === "dyk") {
          return `<div class="emap-serp-row ${off}">
            <button type="button" class="emap-serp-node ${nd.cls}" data-dyk-jump="${nd.dykCity}">${inner}</button>
          </div>`;
        }
        if (nd.href && nd.cls !== "locked") {
          return `<div class="emap-serp-row ${off}">
            <a href="${nd.href}" class="emap-serp-node ${nd.cls}">${inner}</a>
          </div>`;
        }
        return `<div class="emap-serp-row ${off}">
          <button type="button" class="emap-serp-node ${nd.cls}" data-path-lock="${nd.lockNum || city.lessonNums[0]}">${inner}</button>
        </div>`;
      })
      .join("");

    return `<aside class="emap-serp-wrap" id="emap-serp-panel" aria-live="polite">
      <div class="emap-unit-banner">
        <div class="emap-unit-banner-l">
          <div class="emap-unit-kicker">
            <span>${city.icon} ${pt ? `Cidade ${city.id}/9` : `City ${city.id}/9`}</span>
            <span>· ${esc(pt ? chap.pt : chap.en)}</span>
            <span>· ★ ${st.uDone}/${st.total}</span>
          </div>
          <h3>${esc(pt ? city.name_pt : city.name_en)} <span class="am" style="font-size:16px;font-weight:600;opacity:.92">· ${city.am}</span></h3>
          <div class="emap-unit-landmarks">${esc(pt ? city.landmarks_pt : city.landmarks_en)}</div>
        </div>
        <a href="#avatar" class="emap-unit-av" title="${pt ? "Seu Avatar Etíope" : "Your Ethiopian Avatar"}">${avMini}</a>
      </div>

      <p class="small mut" style="margin:-4px 2px 0;line-height:1.45">${esc(pt ? city.desc_pt : city.desc_en)}</p>

      ${window.UniLingoArrivals?.render(city.id,U.lang()) || ""}
      <div class="emap-serp-path">
        <svg class="emap-serp-trail ${st.completed ? "done" : ""}" data-loop="${[2,4,6,8].includes(city.id) ? "yes" : "no"}" aria-hidden="true" focusable="false"><path/></svg>
        ${nodesHtml}
      </div>

      <div class="emap-panel-foot">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="ib" type="button" data-city-nav="${city.id - 1}" ${city.id <= 1 ? "disabled" : ""}>← ${pt ? "Anterior" : "Prev"}</button>
          <button class="ib" type="button" data-city-nav="${city.id + 1}" ${city.id >= CITIES.length ? "disabled" : ""}>${pt ? "Próxima" : "Next"} →</button>
          <button class="emap-hop-btn" type="button" data-hop-ride="${city.id < CITIES.length ? city.id + 1 : 1}">
            ${vehicleMode === "bajaaj" ? "🛺" : "🚐"} ${pt ? "Embarcar · Ir lá!" : "Hop In · Ride There"}
          </button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="ib" type="button" data-city-mission="${city.id}" ${st.unlocked ? "" : "disabled"}>${window.UniLingoMissions?.completed(city.id) ? "✓ " : ""}${pt ? "Missão da cidade" : "City mission"}</button><a class="ib" href="#curso">${pt ? "Ver 33 lições" : "All 33"}</a></div>
      </div>
    </aside>`;
  }


  const cultureCardsByCity = Array.from({length: CITIES.length+1}, () => []);
  for (const card of [...(window.UniLingoCultureCards || []), ...DYK_FACTS]) {
    cultureCardsByCity[card.cityId]?.push(card);
  }

  function cityCultureCards(id) {
    return cultureCardsByCity[id] || [];
  }

  function cultureBody(cityId, U) {
    const pt = U.lang() === "pt", deck = cityCultureCards(cityId), done = loadDykDone();
    const i = Math.max(0, deck.findIndex(c => c.id === activeDykId));
    const card = deck[i];
    if (!card) return "";
    activeDykId = card.id;
    const city = CITIES.find(c => c.id === cityId), known = done.includes(card.id);
    const legacy = card.id.startsWith("dyk");
    const front = legacy ? (pt ? card.title_pt : card.title_en) : (pt ? card.qPt : card.qEn);
    const back = legacy ? (pt ? card.fact_pt : card.fact_en) : (pt ? card.aPt : card.aEn);
    const source = !legacy && card.url && /^https:\/\//i.test(card.url)
      ? `<a class="ib" href="${esc(card.url)}" target="_blank" rel="noopener noreferrer">${pt ? "Fonte e contexto" : "Source and context"}</a>` : "";
    const play = card.audioId ? `<button class="ib" type="button" data-culture-action="play">${pt ? "Ouvir palavra" : "Hear keyword"}</button>` : "";
    const total = DYK_FACTS.length + (window.UniLingoCultureCards || []).length;
    return `<div class="emap-dyk-top"><strong>${pt ? "Cartões culturais" : "Culture flashcards"} · ${total}</strong>
      <span class="tag" aria-live="polite">${esc(pt ? city.name_pt : city.name_en)} · ${i+1}/${deck.length}</span></div>
      <details class="emap-dyk-card"><summary>${esc(front)}</summary>
        ${legacy ? `<p lang="am" class="am">${esc(card.keyword_am)}</p>` : ""}
        <p class="emap-dyk-body">${esc(back)}</p>${source}
      </details>
      <div class="emap-dyk-actions">
        <button class="ib" type="button" data-culture-action="prev">${pt ? "Anterior" : "Previous"}</button>
        <button class="ib" type="button" data-culture-action="next">${pt ? "Próximo" : "Next"}</button>
        ${play}
        <button class="ib" type="button" data-culture-action="done" ${known ? "disabled" : ""}>${known ? (pt ? "✓ Lido" : "✓ Read") : (pt ? "Marcar como lido" : "Mark read")}</button>
      </div>`;
  }

  function renderDykWidget(cityId, U) {
    return `<section class="emap-dyk" id="emap-dyk-box" data-culture-city="${cityId}">${cultureBody(cityId,U)}</section>`;
  }

  function bindCultureDeck(scope, U) {
    const box = scope.querySelector("#emap-dyk-box");
    if (!box) return;
    const cityId = Number(box.dataset.cultureCity);
    function draw(focus, revealed = false) {
      box.innerHTML = cultureBody(cityId, U);
      const disclosure = box.querySelector("details");
      if (disclosure && revealed) disclosure.open = true;
      if (focus) box.querySelector(focus)?.focus({preventScroll:true});
    }
    box.addEventListener("click", ev => {
      const btn = ev.target.closest?.("[data-culture-action]");
      if (!btn || btn.disabled) return;
      const deck = cityCultureCards(cityId), i = deck.findIndex(c => c.id === activeDykId);
      const card = deck[i];
      if (!card) return;
      const mode = btn.dataset.cultureAction;
      if (mode === "prev" || mode === "next") {
        activeDykId = deck[(i + (mode === "next" ? 1 : -1) + deck.length) % deck.length].id;
        draw('[data-culture-action="'+mode+'"]');
      } else if (mode === "play" && card.audioId) {
        U.play(card.audioId, false, 1);
      } else if (mode === "done") {
        const details = box.querySelector("details");
        if (details && !details.open) { details.open = true; details.querySelector("summary")?.focus(); return; }
        if (saveDykDone(card.id)) {
          if (card.id.startsWith("dyk")) U.gain(2);
          draw('[data-culture-action="next"]', true);
        }
      }
    });
    scope.querySelectorAll("[data-dyk-jump]").forEach(btn => {
      btn.onclick = () => {
        const done = loadDykDone();
        const first = cityCultureCards(cityId).find(c => !done.includes(c.id));
        if (first) activeDykId = first.id;
        draw("summary");
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        box.scrollIntoView?.({behavior: reduced ? "auto" : "smooth", block:"center"});
      };
    });
  }

  function renderHome() {
    const U = window.UniLingo;
    if (!U) return "";
    injectCSS();

    const pt = U.lang() === "pt";
    const lessonByNum = buildLessonIndex(U);
    const curL = U.currentLesson();
    const states = Object.fromEntries(CITIES.map(c => [c.id, cityState(c, lessonByNum, curL, U)]));
    const doneCount = typeof U.countCompleted33 === "function" ? U.countCompleted33() : 0;
    const pct = Math.round((doneCount / 33) * 100);

    const curCity = CITIES.find((c) => c.lessonNums.includes(curL)) || CITIES[0];
    if (!selectedCityId || !CITIES.some((c) => c.id === selectedCityId)) {
      selectedCityId = curCity.id;
    }
    const selCity = CITIES.find((c) => c.id === selectedCityId) || CITIES[0];
    if (!activeChapter) {
      activeChapter = selCity.chapter;
    }

    const curStop = STOP_META[curL] || { pt: `Lição ${curL}`, en: `Lesson ${curL}` };
    const curPlace = pt ? curStop.pt : curStop.en;
    const curCityName = pt ? curCity.name_pt : curCity.name_en;

    const rw =
      window.UniLingoRewards && window.UniLingoRewards.getState
        ? window.UniLingoRewards.getState()
        : { coins: 0 };

    const stageTabsHtml = CHAPTERS.map((ch) => {
      const cr = chapterCrowns(ch, lessonByNum, U);
      return `<button type="button" class="emap-chap-btn" data-chap="${ch.id}" aria-pressed="${activeChapter === ch.id}">
        <span>${esc(pt ? ch.pt : ch.en)}</span>
        <span class="emap-chap-crown">★ ${cr.got}/${cr.total}</span>
      </button>`;
    }).join("");

    const stripHtml = CITIES.map((c) => {
      const st = states[c.id];
      const cls = ["emap-pill", st.completed ? "done" : "", !st.unlocked ? "locked" : ""].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" data-map-city="${c.id}" aria-selected="${c.id === selectedCityId}">
        <span>${c.id}. ${esc(pt ? c.name_pt : c.name_en)}</span>
      </button>`;
    }).join("");

    const av = window.UniLingoAvatars;
    const avProf = av && av.getProfile ? av.getProfile() : null;
    const avCatalog = av && Array.isArray(av.CATALOG) ? av.CATALOG : [];
    const avTotal = avCatalog.length || 18;
    const avUnlocked = avCatalog.length
      ? avCatalog.filter(
          (it) =>
            it.cost === 0 ||
            (avProf && Array.isArray(avProf.unlocked) && avProf.unlocked.includes(it.alias === "none" ? "none" : it.id))
        ).length
      : avProf
      ? avProf.unlocked.length
      : 4;
    const avCardHtml = av
      ? `<a href="#avatar" class="emap-av-card">
          <span class="emap-av-mini">${av.renderMini(46)}</span>
          <div style="min-width:0;flex:1">
            <div style="font-weight:800;font-size:14px;line-height:1.25">${pt ? "Estúdio de Avatar · Tibeb" : "Ethiopian Avatar Studio"}</div>
            <div class="small mut" style="margin-top:2px">${rw.coins} ${pt ? "Moedas" : "Coins"} · ${avUnlocked}/${avTotal} ${pt ? "trajes" : "items"}</div>
          </div>
          <span class="emap-av-cta">${pt ? "Vestir →" : "Style →"}</span>
        </a>`
      : "";

    return `<section class="emap-top" id="emap-top-anchor">
      <div class="emap-top-l">
        <div class="mascot-badge"><img id="mascot-img" src="${U.MASCOT_SRC}" alt="Anbessa — UniLingo" data-mascot-slot="mascot-anbessa.jpg"></div>
        <div class="emap-top-info">
          <div class="emap-greet-row">
            <span class="emap-flag" title="Ethiopia · ኢትዮጵያ">${ethFlagSvg()}</span>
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

    <div class="emap-stage-bar">
      <div class="emap-chap-tabs" role="tablist" aria-label="${pt ? "Níveis do Curso" : "Course Chapters"}">${stageTabsHtml}</div>
      <div class="emap-hud-pills">
        <span class="emap-hud-pill">🪙 ${rw.coins}</span>
        <span class="emap-hud-pill">🔥 ${U.state.streak || 0}</span>
        <span class="emap-hud-pill">★ ${doneCount}/33</span>
      </div>
    </div>

    <div class="emap-grid">
      <div class="emap-board">
        <div class="emap-board-hdr">
          <div>
            <div class="emap-kicker">${pt ? "Tour Cultural · 9 Cidades da Etiópia" : "Cultural Tour · 9 Ethiopian Cities"}</div>
            <h2>${pt ? "Mapa da Jornada em Amárico" : "Amharic Expedition Map"}</h2>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <div class="emap-veh-seg" role="group" aria-label="${pt ? "Escolher transporte" : "Choose Ethiopian transit"}">
              <button type="button" class="emap-veh-btn" data-veh="taxi" aria-pressed="${vehicleMode === "taxi"}">🚐 ${pt ? "Táxi" : "Taxi"} <span class="am" style="font-size:11px">ታክሲ</span></button>
              <button type="button" class="emap-veh-btn" data-veh="bajaaj" aria-pressed="${vehicleMode === "bajaaj"}">🛺 <span class="am" style="font-size:11px">ባጃጅ</span></button>
            </div>
            <a class="ib" style="min-height:34px;padding:4px 10px;font-size:12px" href="#ferramentas">${U.t("nTools")} →</a>
          </div>
        </div>
        <div class="emap-svg-box">${renderMapSVG(states, U)}</div>
        <div class="emap-legend">
          <div class="emap-leg-items">
            <span><i class="emap-leg-dot" style="background:#0b6b45"></i>${pt ? "Atual" : "Current"}</span>
            <span><i class="emap-leg-dot" style="background:#d99b00"></i>${pt ? "Concluída" : "Visited"}</span>
            <span><i class="emap-leg-dot" style="background:#b9c4bd"></i>${pt ? "Bloqueada" : "Locked"}</span>
          </div>
          <span>${pt ? "Toque em uma cidade para abrir o caminho" : "Tap any city to open its path"}</span>
        </div>
        <div class="emap-strip" role="tablist" aria-label="${pt ? "Cidades da Etiópia" : "Cities of Ethiopia"}">${stripHtml}</div>
        <div style="margin-top:14px">${renderDykWidget(selCity.id, U)}</div>
        ${window.UniLingoEnrichment ? window.UniLingoEnrichment.render(selCity.id, U.lang(), {library: true}) : ""}
      </div>

      <div class="emap-side">
        ${renderSerpentinePanel(selCity, states[selCity.id], curL, U)}
        ${avCardHtml}
      </div>
    </div>
    <button type="button" class="emap-fab-top" id="emap-fab-top" aria-label="${pt ? "Voltar ao topo" : "Back to top"}" title="${pt ? "Topo" : "Top"}">↑</button>
    <nav class="emap-mob-dock" aria-label="${pt ? "Atalhos rápidos" : "Quick dock"}">
      <a href="#inicio" class="active"><span>🗺️</span><span>${pt ? "Aprender" : "Learn"}</span></a>
      <a href="#revisar"><span>🔁</span><span>${pt ? "Revisar" : "Review"}</span></a>
      <a href="#avatar"><span>👤</span><span>${pt ? "Perfil" : "Profile"}</span></a>
    </nav>`;
  }


  let trailObserver, trailPanel, trailFrame = 0;
  function stopLessonTrail() {
    trailObserver?.disconnect();
    trailObserver = trailPanel = null;
    if (trailFrame) window.cancelAnimationFrame(trailFrame);
    trailFrame = 0;
  }
  window.addEventListener?.("unilingo:render", () => {
    if (trailPanel && !trailPanel.isConnected) stopLessonTrail();
  });
  function lessonTrailD(points, width, loop) {
    if (points.length < 2) return "";
    const curve = (a, b) => {
      const dy = (b[1] - a[1]) * .54;
      return ["C", a[0], a[1]+dy, b[0], b[1]-dy, b[0], b[1]].join(" ");
    };
    let d = "M " + points[0].join(" ");
    points.slice(1).forEach((b, i) => {
      const a = points[i], dy = b[1]-a[1];
      if (loop && i === points.length-2 && dy >= 64) {
        const mid = (a[0]+b[0])/2;
        const wing = mid > width/2 ? Math.min(a[0],b[0])-40 : Math.max(a[0],b[0])+40;
        const c = [Math.max(10, Math.min(width-10,wing)), a[1]+dy*.52];
        d += " " + curve(a,c) + " " + curve(c,b);
      } else d += " " + curve(a,b);
    });
    return d;
  }

  function initLessonTrail(scope) {
    stopLessonTrail();
    const svg = scope.querySelector(".emap-serp-trail");
    trailPanel = svg;
    if (!svg) return;
    const rows = Array.from(svg.parentElement.querySelectorAll(".emap-oct-wrap"));
    const path = svg.querySelector("path");
    const draw = () => {
      if (!svg.isConnected || !path || rows.length < 2) return;
      const box = svg.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const centers = rows.map(row => {
        const r = row.getBoundingClientRect();
        return [r.left+r.width/2-box.left, r.top+r.height/2-box.top];
      });
      const viewBox = "0 0 "+box.width+" "+box.height;
      const next = lessonTrailD(centers,box.width,svg.dataset.loop==="yes");
      if (svg.getAttribute("viewBox") !== viewBox) svg.setAttribute("viewBox",viewBox);
      if (path.getAttribute("d") !== next) path.setAttribute("d",next);
    };
    const schedule = () => {
      if (!trailFrame) trailFrame = window.requestAnimationFrame(() => { trailFrame = 0; draw(); });
    };
    schedule();
    if (typeof ResizeObserver === "function") {
      trailObserver = new ResizeObserver(schedule);
      trailObserver.observe(svg.parentElement);
      rows.forEach(row => trailObserver.observe(row.closest(".emap-serp-row") || row));
    }
  }

  function initHome(root) {
    const U = window.UniLingo;
    if (!U) return;
    const scope = root || document;
    initLessonTrail(scope);
    window.UniLingoArrivals?.init(scope,{arriving:Boolean(pendingRide)});
    const pt = U.lang() === "pt";

    const animateRide = (fromId, toId) => {
      const rider = scope.querySelector("#emap-rider");
      const from = CITIES.find((x) => x.id === fromId);
      const to = CITIES.find((x) => x.id === toId);
      if (!rider || !from || !to) return;
      if (rideRaf) cancelAnimationFrame(rideRaf);
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || from.id === to.id) {
        rider.setAttribute("transform", `translate(${to.x}, ${to.y - 16})`);
        return;
      }
      const mx = (from.x + to.x) / 2;
      const my = (from.y + to.y) / 2 - 22;
      const facing = to.x < from.x ? -1 : 1;
      const dur = 1050;
      const t0 = performance.now();
      const step = (now) => {
        if (!rider.isConnected) { rideRaf = 0; return; }
        const p = Math.min(1, (now - t0) / dur);
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const inv = 1 - e;
        const x = inv * inv * from.x + 2 * inv * e * mx + e * e * to.x;
        const y = inv * inv * from.y + 2 * inv * e * my + e * e * to.y - 16 + Math.sin(p * Math.PI * 10) * 1.4;
        rider.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${facing}, 1)`);
        if (p < 1) {
          rideRaf = requestAnimationFrame(step);
        } else {
          rider.setAttribute("transform", `translate(${to.x}, ${to.y - 16})`);
          rideRaf = 0;
        }
      };
      rideRaf = requestAnimationFrame(step);
    };

    if (pendingRide) {
      const pr = pendingRide;
      pendingRide = null;
      animateRide(pr.fromId, pr.toId);
    }

    const repaintMap = () => {
      const strips = [".emap-strip", ".emap-chap-tabs"];
      const positions = strips.map(sel=>scope.querySelector(sel)?.scrollLeft ?? 0);
      const focused = document.activeElement;
      const focusAttr = ["data-map-city","data-veh","data-chap","data-city-nav","data-hop-ride"]
        .find(attr => focused?.hasAttribute(attr) && scope.contains(focused));
      const focusValue = focusAttr ? focused.getAttribute(focusAttr) : "";
      const tag = focused?.localName;
      U.route();
      strips.forEach((sel,i)=>{const strip=scope.querySelector(sel);if(strip)strip.scrollLeft=positions[i];});
      if (focusAttr) {
        const equivalent=Array.from(scope.querySelectorAll("["+focusAttr+"]")).find(el=>el.localName===tag&&el.getAttribute(focusAttr)===focusValue);
        equivalent?.focus({preventScroll:true});
      }
    };
    const selectCity = (cid, announceRide) => {
      const n = Math.max(1, Math.min(CITIES.length, Number(cid) || 1));
      const c = CITIES.find((x) => x.id === n);
      if (!c) return;
      const fromId = selectedCityId || 1;
      if (fromId === n && activeChapter === c.chapter) return;
      selectedCityId = n;
      activeChapter = c.chapter;
      if (fromId !== n) {
        pendingRide = { fromId, toId: n };
        if (announceRide) {
          const cname = pt ? c.name_pt : c.name_en;
          const vehLabel =
            vehicleMode === "bajaaj"
              ? pt ? "🛺 Bajaaj (ባጃጅ)" : "🛺 Bajaaj (ባጃጅ)"
              : pt ? "🚐 Lotação azul e branca (ታክሲ)" : "🚐 Blue-White Taxi (ታክሲ)";
          U.toast(pt ? `Entre! ${vehLabel} → ${cname} (${c.am})!` : `Hop in! ${vehLabel} → ${cname} (${c.am})!`);
        }
      }
      const cityFacts = cityCultureCards(n);
      if (cityFacts.length && !cityFacts.some((f) => f.id === activeDykId)) {
        activeDykId = cityFacts[0].id;
      }
      repaintMap();
    };

    scope.querySelectorAll("[data-veh]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (vehicleMode === btn.dataset.veh) return;
        setVehicleMode(btn.dataset.veh);
        repaintMap();
      });
    });

    scope.querySelectorAll("[data-hop-ride]").forEach((btn) => {
      btn.addEventListener("click", () => selectCity(btn.dataset.hopRide, true));
    });

    scope.querySelectorAll("[data-chap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = CHAPTERS.find((x) => x.id === btn.dataset.chap);
        if (!ch || activeChapter === ch.id) return;
        activeChapter = ch.id;
        if (!ch.cities.includes(selectedCityId)) {
          selectCity(ch.cities[0], true);
          return;
        }
        repaintMap();
      });
    });

    scope.querySelectorAll("[data-map-city]").forEach((el) => {
      el.addEventListener("click", () => selectCity(el.dataset.mapCity, true));
      if (el.namespaceURI === "http://www.w3.org/2000/svg") el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const id = Number(el.dataset.mapCity);
          const selector = (el.namespaceURI === "http://www.w3.org/2000/svg" ? "g" : "button") + '[data-map-city="' + id + '"]';
          selectCity(id, true);
          scope.querySelector(selector)?.focus({preventScroll:true});
        }
      });
    });

    scope.querySelectorAll("[data-city-nav]").forEach((btn) => {
      btn.addEventListener("click", () => selectCity(btn.dataset.cityNav, true));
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

    bindCultureDeck(scope, U);
    scope.querySelectorAll("[data-city-mission]").forEach(b=>{b.onclick=()=>{const id=Number(b.dataset.cityMission);if(window.UniLingoMissions)window.UniLingoMissions.openCity(id);else window.UniLingoBoot?.openMission(id);};});

    const fab = scope.querySelector("#emap-fab-top");
    if (fab) {
      fab.onclick = () => window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    }
  }

  window.UniLingoMap = {
    renderHome,
    initHome,
    CITIES,
    CHAPTERS,
    STOP_META,
    DYK_FACTS,
    lessonTrailD,
    cityCultureCards,
    renderDykWidget
  };
})();
