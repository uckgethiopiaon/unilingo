/* Bilingual, optional lesson context; no source text or media reproduced. */
(function () {
  "use strict";
  const sources = {
  "fsi1": [
    "FSI Amharic Basic Course, Vol. 1",
    "https://commons.wikimedia.org/wiki/File:Fsi-AmharicBasicCourse-Volume1-StudentText.pdf",
    "Amharic",
    "Amárico"
  ],
  "fsi2": [
    "FSI Amharic Basic Course, Vol. 2",
    "https://commons.wikimedia.org/wiki/File:Fsi-AmharicBasicCourse-Volume2-StudentText.pdf",
    "Amharic",
    "Amárico"
  ],
  "peace": [
    "Peace Corps Ethiopia: Amharic Language Manual",
    "https://www.livelingua.com/peace-corps/Amharic/Amharic%20Peace%20Corps%20Language%20Manual-2015.pdf",
    "Amharic",
    "Amárico"
  ],
  "isen": [
    "C. W. Isenberg: Grammar of the Amharic Language (1842)",
    "https://wellcomecollection.org/works/crbmz8ef",
    "Amharic",
    "Amárico"
  ],
  "aksum": [
    "UNESCO: General History of Africa, Vol. II · Chapters 13–14",
    "https://unesdoc.unesco.org/ark:/48223/pf0000184265",
    "History",
    "História"
  ],
  "horn": [
    "UNESCO: General History of Africa, Vol. IV · Chapter 17",
    "https://unesdoc.unesco.org/ark:/48223/pf0000184287",
    "History",
    "História"
  ],
  "frontiers": [
    "Acta Aethiopica IV: Colonial Powers and Ethiopian Frontiers, 1880–1884",
    "https://www.manchesterhive.com/display/9789198469974/9789198469974.pdf",
    "History",
    "História"
  ],
  "loc": [
    "Library of Congress: Ethiopia: A Country Study · Historical Setting",
    "https://tile.loc.gov/storage-services/master/frd/frdcstdy/et/ethiopiacountrys00ofca_0/ethiopiacountrys00ofca_0.pdf#page=69",
    "History",
    "História"
  ],
  "gadaa": [
    "Gadaa Across Domains",
    "https://edizionicafoscari.unive.it/en/edizioni/libri/978-88-6969-885-9/",
    "Culture",
    "Cultura"
  ],
  "tigray": [
    "Wəddi Mən: An Oral Game in Eastern Tigrai",
    "https://etd.aau.edu.et/items/80cc2490-27f0-43b4-9d11-1d9bfb9b2e19",
    "Culture",
    "Cultura"
  ],
  "gambela": [
    "Music, Ethnicity, and Violence on the Ethio-South Sudanese Border",
    "https://etd.ohiolink.edu/acprod/odb_etd/r/etd/search/10?clear=10&p10_accession_num=osu1577993050917621",
    "Culture",
    "Cultura"
  ],
  "harar": [
    "Tolerance in the City of Peace: History and Belonging in Harar",
    "https://era.ed.ac.uk/items/3cd13450-e6a0-4d23-a7a2-2cbfbd195a1f",
    "Culture",
    "Cultura"
  ],
  "heritage": [
    "UNESCO World Heritage Centre: Ethiopia",
    "https://whc.unesco.org/en/statesparties/et",
    "Heritage",
    "Patrimônio"
  ]
};
  const stops = {
  "1": [
    "A capital and a writing system",
    "Uma capital e um sistema de escrita",
    "Addis Ababa grew from a late nineteenth-century royal encampment into Ethiopia’s capital. Look for Fidel on the capital’s place names; the FSI volumes explain the writing system, not the city’s history.",
    "Adis Abeba cresceu a partir de um acampamento real do fim do século XIX e se tornou a capital da Etiópia. Observe o fidel nos nomes de lugares; os volumes do FSI explicam a escrita, não a história da cidade.",
    "Trace one letter across its vowel forms.",
    "Identifique uma mesma letra com vogais diferentes.",
    [
      "loc",
      "fsi1",
      "fsi2"
    ]
  ],
  "2": [
    "Gadaa in Borana Oromo life",
    "O Gadaa na vida dos Oromo Borana",
    "The contributors describe how Gadaa organizes public responsibilities among the Borana Oromo. This is a regional comparison, not a claim that every Oromo community follows the same practices.",
    "Os autores descrevem como o Gadaa organiza responsabilidades públicas entre os Oromo Borana. É uma comparação regional, não uma afirmação de que todas as comunidades Oromo seguem as mesmas práticas.",
    "What responsibility in the reading belongs to an institution rather than a single person?",
    "Que responsabilidade no texto cabe a uma instituição, e não a uma só pessoa?",
    [
      "gadaa",
      "peace"
    ]
  ],
  "3": [
    "Hawassa, with a Gambela reading detour",
    "Hawassa, com uma leitura sobre Gambela",
    "Gambela is a separate region, not a stop on this route. Sarah Bishop’s study follows how people use music to express Anywaa and Nuer identities in the borderlands; neither community stands for all of Gambela.",
    "Gambela é outra região e não é uma parada deste trajeto. O estudo de Sarah Bishop analisa como a música expressa identidades anywaa e nuer na fronteira; nenhuma das comunidades representa toda Gambela.",
    "What can a song convey about belonging that a map cannot?",
    "O que uma canção pode transmitir sobre pertencimento que um mapa não mostra?",
    [
      "gambela"
    ]
  ],
  "4": [
    "Terraces in the southern landscape",
    "Terraços na paisagem do sul",
    "UNESCO lists the Konso Cultural Landscape separately from Arba Minch. Use it as a southern-region comparison: terraces, settlements, and how people shape land across generations.",
    "A UNESCO lista a Paisagem Cultural de Konso separadamente de Arba Minch. Compare dois contextos do sul, observando terraços, povoados e como as pessoas transformam a paisagem ao longo de gerações.",
    "Name one human-made feature and one landscape feature.",
    "Identifique um elemento construído e um elemento da paisagem.",
    [
      "heritage"
    ]
  ],
  "5": [
    "Inside Harar’s walls",
    "Dentro das muralhas de Harar",
    "Harar Jugol is a walled historic town. The Harar study goes beyond the monuments to ask how people express history and belonging. Keep Harar and Dire Dawa distinct even though the map groups them.",
    "Harar Jugol é uma cidade histórica murada. O estudo sobre Harar vai além dos monumentos e investiga como as pessoas expressam sua história e seu pertencimento. Harar e Dire Dawa são cidades distintas, embora apareçam juntas no mapa.",
    "How is a lived neighborhood different from a heritage-site description?",
    "Em que a vida de um bairro difere da descrição de um patrimônio?",
    [
      "harar",
      "heritage",
      "horn"
    ]
  ],
  "6": [
    "Travel language, without a timetable",
    "Linguagem de viagem, sem horários reais",
    "Bahir Dar is the map setting for practice about directions and transport. The Addis minibus dialogue is a separate scenario. The map ride is illustrative, not a route, fare, or guarantee of service.",
    "Bahir Dar é o cenário do mapa para praticar direções e transporte. O diálogo sobre o micro-ônibus de Adis é uma situação à parte. O trajeto animado é ilustrativo e não indica itinerário, tarifa ou disponibilidade.",
    "Explain the difference between a destination and a transfer point.",
    "Explique a diferença entre um destino e um ponto de baldeação.",
    [
      "fsi1",
      "peace"
    ]
  ],
  "7": [
    "Gondar and the royal compound",
    "Gondar e o recinto real",
    "UNESCO lists Fasil Ghebbi in the Gondar region. The royal compound is a useful starting point for asking how capitals organize public and religious space; the Library of Congress volume supplies a dated historical overview.",
    "A UNESCO lista Fasil Ghebbi na região de Gondar. O recinto real ajuda a pensar em como as capitais organizam espaços públicos e religiosos; o volume da Biblioteca do Congresso oferece um panorama histórico datado.",
    "Compare what a building can show with what a written overview can explain.",
    "Compare o que um edifício pode mostrar com o que um panorama escrito explica.",
    [
      "heritage",
      "loc",
      "frontiers"
    ]
  ],
  "8": [
    "Churches carved from rock",
    "Igrejas talhadas na rocha",
    "Lalibela’s rock-hewn churches are listed by UNESCO. Distinguish the religious significance of the site from the different historical interpretations a source may present.",
    "As igrejas talhadas na rocha em Lalibela estão na lista da UNESCO. Distinga o significado religioso do lugar das diferentes interpretações históricas que uma fonte pode apresentar.",
    "Describe one physical feature before interpreting its meaning.",
    "Descreva um elemento físico antes de interpretar seu significado.",
    [
      "heritage",
      "horn",
      "isen"
    ]
  ],
  "9": [
    "Aksum and a present-day cultural comparison",
    "Axum e uma comparação cultural contemporânea",
    "UNESCO’s history places Aksum in its ancient regional context. A separate university study examines a wedding oral game in eastern Tigray. It is a specific community practice, not evidence of continuity from Aksum or a custom of all Tigrayans.",
    "A história da UNESCO situa Axum em seu contexto regional antigo. Outro estudo universitário examina um jogo oral de casamento no leste do Tigray. É uma prática localizada, não uma prova de continuidade desde Axum nem um costume de todos os tigrínios.",
    "What can an ancient monument and an oral tradition each tell us?",
    "O que um monumento antigo e uma tradição oral podem nos contar, cada um?",
    [
      "aksum",
      "heritage",
      "tigray"
    ]
  ]
};
  const lessons = [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15],[16,17,18],[19,20,21,22],[23,24,25],[26,27,28,29],[30,31,32,33]];
  function render(stopId, lang, {library = false} = {}) {
    const stop = stops[stopId];
    if (!stop) return "";
    const pt = lang === "pt";
    const esc = window.UniLingo.esc;
    const link = id => {
      const [title, href] = sources[id];
      return `<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a></li>`;
    };
    const sourceList = library ? `<details><summary>${pt ? "Biblioteca: 12 leituras" : "Reading shelf: 12 sources"}</summary>${
      ["Amharic","History","Culture"].map(cat => {
        const ids = Object.keys(sources).filter(id => sources[id][2] === cat);
        return `<h4>${esc(sources[ids[0]][pt ? 3 : 2])}</h4><ul>${ids.map(link).join("")}</ul>`;
      }).join("")
    }<p class="small mut">${pt ? "Leituras externas: podem precisar de internet. Consulte a licença antes de reutilizar." : "External readings may need internet. Check each source’s terms before reuse."}</p></details>` : "";
    return `<aside class="box" aria-label="${pt ? "Contexto cultural" : "Cultural context"}" style="margin-top:14px">
      <details${library ? " open" : ""}><summary><strong>${pt ? "Da rota à cultura" : "Culture along the route"}: ${esc(stop[pt ? 1 : 0])}</strong></summary>
        <p>${esc(stop[pt ? 3 : 2])}</p>
        <p><strong>${pt ? "Para refletir:" : "Think about it:"}</strong> ${esc(stop[pt ? 5 : 4])}</p>
        <ul>${stop[6].map(link).join("")}</ul>
        ${sourceList}
      </details>
    </aside>`;
  }
  function renderLesson(num, lang) {
    const index = lessons.findIndex(group => group.includes(Number(num)));
    return index < 0 ? "" : render(index + 1, lang);
  }
  window.UniLingoEnrichment = Object.freeze({ render, renderLesson });
})();