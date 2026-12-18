/* Bilingual culture notes and reflection prompts. */
(function () {
  "use strict";
  const stops = {
  "1": [
    "A capital and a writing system",
    "Uma capital e um sistema de escrita",
    "Addis Ababa grew from a late nineteenth-century royal encampment into Ethiopia’s capital. Look for Fidel on the capital’s place names.",
    "Adis Abeba cresceu a partir de um acampamento real do fim do século XIX e se tornou a capital da Etiópia. Observe o fidel nos nomes de lugares.",
    "Trace one letter across its vowel forms.",
    "Identifique uma mesma letra com vogais diferentes."
  ],
  "2": [
    "Gadaa in Borana Oromo life",
    "O Gadaa na vida dos Oromo Borana",
    "Gadaa organizes public responsibilities among the Borana Oromo. Practices vary among Oromo communities.",
    "O Gadaa organiza responsabilidades públicas entre os Oromo Borana. As práticas variam entre as comunidades Oromo.",
    "What is one public responsibility a community might assign to an institution rather than to one person?",
    "Que responsabilidade pública uma comunidade poderia atribuir a uma instituição, em vez de a uma única pessoa?"
  ],
  "3": [
    "Hawassa and a cultural detour to Gambela",
    "Hawassa e uma passagem cultural por Gambela",
    "Gambela is a separate region, not a stop on this route. Music in the borderlands can express Anywaa and Nuer identities. Neither community represents all of Gambela.",
    "Gambela é outra região e não é uma parada deste trajeto. A música na região de fronteira pode expressar identidades anywaa e nuer. Nenhuma das comunidades representa toda Gambela.",
    "What can a song convey about belonging that a map cannot?",
    "O que uma canção pode transmitir sobre pertencimento que um mapa não mostra?"
  ],
  "4": [
    "Terraces in the southern landscape",
    "Terraços na paisagem do sul",
    "The Konso Cultural Landscape is distinct from Arba Minch. Compare these southern settings through their terraces, settlements, and the ways people shape the land over generations.",
    "A Paisagem Cultural de Konso é distinta de Arba Minch. Compare esses contextos do sul, observando terraços, povoados e como as pessoas transformam a paisagem ao longo de gerações.",
    "Name one human-made feature and one landscape feature.",
    "Identifique um elemento construído e um elemento da paisagem."
  ],
  "5": [
    "Inside Harar’s walls",
    "Dentro das muralhas de Harar",
    "Harar Jugol is a walled historic town. Beyond the monuments, consider how residents express their history and sense of belonging. Harar and Dire Dawa are distinct cities even though the map groups them.",
    "Harar Jugol é uma cidade histórica murada. Além dos monumentos, pense em como os moradores expressam sua história e seu pertencimento. Harar e Dire Dawa são cidades distintas, embora apareçam juntas no mapa.",
    "How is a lived neighborhood different from a heritage-site description?",
    "Em que a vida de um bairro difere da descrição de um patrimônio?"
  ],
  "6": [
    "Travel language, without a timetable",
    "Linguagem de viagem, sem horários reais",
    "Bahir Dar is the map setting for practice about directions and transport. The Addis minibus dialogue is a separate scenario. The map ride is illustrative, not a route, fare, or guarantee of service.",
    "Bahir Dar é o cenário do mapa para praticar direções e transporte. O diálogo sobre o micro-ônibus de Adis é uma situação à parte. O trajeto animado é ilustrativo e não indica itinerário, tarifa ou disponibilidade.",
    "Explain the difference between a destination and a transfer point.",
    "Explique a diferença entre um destino e um ponto de baldeação."
  ],
  "7": [
    "Gondar and the royal compound",
    "Gondar e o recinto real",
    "Fasil Ghebbi is a royal compound in Gondar. Its buildings are a starting point for thinking about how capitals organize public and religious space.",
    "Fasil Ghebbi é um recinto real em Gondar. Seus edifícios ajudam a pensar em como as capitais organizam espaços públicos e religiosos.",
    "Compare what a building can show with what a written overview can explain.",
    "Compare o que um edifício pode mostrar com o que um panorama escrito explica."
  ],
  "8": [
    "Churches carved from rock",
    "Igrejas talhadas na rocha",
    "Lalibela is known for its rock-hewn churches. Consider their religious significance separately from the question of how and when the buildings were carved.",
    "Lalibela é conhecida por suas igrejas talhadas na rocha. Considere seu significado religioso separadamente da questão de como e quando foram escavadas.",
    "Describe one physical feature before interpreting its meaning.",
    "Descreva um elemento físico antes de interpretar seu significado."
  ],
  "9": [
    "Aksum and a present-day cultural comparison",
    "Axum e uma comparação cultural contemporânea",
    "Compare ancient Aksum with a wedding oral game practiced in parts of eastern Tigray. The game is a local practice, not evidence of continuity from Aksum or a custom of all Tigrayans.",
    "Compare a antiga Axum com um jogo oral de casamento praticado em partes do leste do Tigray. É uma prática localizada, não uma prova de continuidade desde Axum nem um costume de todos os tigrínios.",
    "What can an ancient monument and an oral tradition each tell us?",
    "O que um monumento antigo e uma tradição oral podem nos contar, cada um?"
  ]
};
  const lessons = [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15],[16,17,18],[19,20,21,22],[23,24,25],[26,27,28,29],[30,31,32,33]];
  function render(stopId, lang, {library = false} = {}) {
    const stop = stops[stopId];
    if (!stop) return "";
    const pt = lang === "pt";
    const esc = window.UniLingo.esc;
    return `<aside class="box" aria-label="${pt ? "Contexto cultural" : "Cultural context"}" style="margin-top:14px">
      <details${library ? " open" : ""}><summary><strong>${pt ? "Da rota à cultura" : "Culture along the route"}: ${esc(stop[pt ? 1 : 0])}</strong></summary>
        <p>${esc(stop[pt ? 3 : 2])}</p>
        <p><strong>${pt ? "Para refletir:" : "Think about it:"}</strong> ${esc(stop[pt ? 5 : 4])}</p>
      </details>
    </aside>`;
  }
  function renderLesson(num, lang) {
    const index = lessons.findIndex(group => group.includes(Number(num)));
    return index < 0 ? "" : render(index + 1, lang);
  }
  window.UniLingoEnrichment = Object.freeze({ render, renderLesson });
})();