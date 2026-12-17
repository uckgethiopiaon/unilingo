"use strict";
(function () {
 const PHOTOS={
  "addis": {
    "src": "arrival-photos/addis.jpg",
    "author": "ምቅ37382",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Addis_abeba_meskele_square.jpg"
  },
  "bishoftu": {
    "src": "arrival-photos/bishoftu.jpg",
    "author": "Nina R",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Bishoftu_Lake%2C_Ethiopia_%2851644767671%29.jpg"
  },
  "adama": {
    "src": "arrival-photos/adama.jpg",
    "author": "Mjr74",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Tokuma_Avenue%2C_sunset%2C_September_2022.jpg"
  },
  "hawassa": {
    "src": "arrival-photos/hawassa.jpg",
    "author": "Mjr74",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Lake_Hawassa%2C_January_2017.jpg"
  },
  "arba": {
    "src": "arrival-photos/arba.jpg",
    "author": "Bernard Gagnon",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Nechisar_National_Park_01.jpg"
  },
  "harar": {
    "src": "arrival-photos/harar.jpg",
    "author": "Elias Tesfaye (Shagiz Adonay)",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Harar_Gate.jpg"
  },
  "dire": {
    "src": "arrival-photos/dire.jpg",
    "author": "Ninara31",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Dire_Dawa%2C_Ethiopia_-_52026462169.jpg"
  },
  "bahir": {
    "src": "./arrival-photos/bahir.jpg",
    "author": "Radosław Botev",
    "license": "CC BY 3.0 Poland",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/pl/",
    "source": "https://commons.wikimedia.org/wiki/File:Lake_Tana_in_Bahir_Dar.jpg"
  },
  "gondar": {
    "src": "./arrival-photos/gondar.jpg",
    "author": "O.Mustafin",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:FasilGhebbi1.jpg"
  },
  "lalibela": {
    "src": "./arrival-photos/lalibela.jpg",
    "author": "Erik (uploader identified on Commons)",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Bet_Gyorgis_Lalibela.jpg"
  },
  "aksum": {
    "src": "./arrival-photos/aksum.jpg",
    "author": "O.Mustafin",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:NothernStelaeField.jpg"
  }
};

  const S = {
    addis:{
      city:"Addis Ababa",pt:"Adis Abeba",title:"Piassa at dusk",titlePt:"Piassa ao entardecer",
      feature:"The Adwa Victory Memorial stands in Piassa, against the capital’s highland skyline.",featurePt:"O Memorial da Vitória de Adwa fica em Piassa, diante do horizonte da capital no planalto.",
      sky:"#5461ac",low:"#f4aa91",land:"#293853",ink:"#f9d58e",icon:'<path d="M3 19h18M5 17V9l7-5 7 5v8M8 17v-5h2v5m4 0v-5h2v5"/>',
      svg:`<path fill="#676a94" d="M0 102 45 91 111 63 160 75 216 62 270 111 343 64 402 69 445 102 515 76 640 101v130H0Z"/>
      <path fill="#3b4465" d="M0 148h44v-35h33v20h25v-43h39v38h31v20h25v-53h21v44h31v-27h24l20 38h27v-74h35v69h18v-25h32v29h35v-52h33v17h30v-39h31v63h24v-24h22v37h40v69H0Z"/>
      <path fill="#48394f" d="M0 194 111 163 463 157 640 190v50H0Z"/>
      <path class="arr-light" d="M105 183 264 66 437 181Z" fill="#ffe09a" opacity=".25"/>
      <path d="M131 173 256 104h170l58 49v22H131Z" fill="#e5a884" stroke="#582f3d" stroke-width="4"/>
      <path d="M157 176v-15l122-57h146l37 51v21z" fill="#f7cba5"/>
      <path d="M173 171v-11l48-22v30m21-3v-41l33-16v53m22-2v-43m19 44v-43m21 44v-43m21 43v-43m20 43v-43m20 43v-43m20 42v-39m18 42v-21" stroke="#80556a" stroke-width="4" fill="none"/>
      <path d="M115 187h378m-389 9h403m-415 9h427" stroke="#efaa87" stroke-width="3"/>
      <g class="arr-lamps" fill="#ffecad"><circle cx="109" cy="154" r="5"/><circle cx="494" cy="149" r="5"/><circle cx="536" cy="163" r="4"/><circle cx="77" cy="173" r="4"/></g>`
    },
    bishoftu:{
      city:"Bishoftu",pt:"Bishoftu",title:"Ripples on Lake Hora",titlePt:"Ondas no lago Hora",
      feature:"Bishoftu has several volcanic crater lakes. This scene takes its cue from Lake Hora.",featurePt:"Bishoftu tem vários lagos de cratera vulcânica. Esta cena se inspira no lago Hora.",
      sky:"#8ed7d4",low:"#def4c4",land:"#195e5a",ink:"#d9ffdb",icon:'<path d="M2 8c2 0 3 5 5 5h10c2 0 3-5 5-5M2 17c4 0 4 3 8 3s4-3 8-3h4"/>',
      svg:`<path fill="#579873" d="M0 58 75 49 143 82 178 117 253 137 343 127 423 101 459 69 523 54 640 65v159H0Z"/>
      <path fill="#2d856e" d="M0 86c60-39 130-46 180 24 40 39 79 41 137 37 74-7 102-40 142-66 65-41 124-42 181-16v172H0Z"/>
      <path fill="#61c5ba" d="M39 186c96-61 179-40 265-45 112-7 186-61 306-5l30 104H0Z"/>
      <path fill="#26788b" d="M30 229c113-67 206-57 288-57 113-6 227-54 322-27v95H0Z"/>
      <g class="arr-ripple" stroke="#d9fff1" stroke-width="4" fill="none"><ellipse cx="333" cy="181" rx="67" ry="10"/><ellipse cx="333" cy="182" rx="103" ry="15"/><ellipse cx="333" cy="184" rx="136" ry="21"/></g>
      <g fill="none" stroke="#164f55" stroke-width="4" stroke-linecap="round"><path d="M37 222 11 168m45 49-6-67m24 61 14-49M583 221l33-62m-14 69 36-43m-61 30-4-60"/></g>`
    },
    adama:{
      city:"Adama",pt:"Adama",title:"Rift Valley road",titlePt:"Estrada do Vale do Rift",
      feature:"Adama sits along a major travel corridor in Ethiopia’s Rift Valley.",featurePt:"Adama fica num importante corredor de viagens no Vale do Rift etíope.",
      sky:"#e76d48",low:"#ffe19a",land:"#863f35",ink:"#ffdeb0",icon:'<path d="M4 20 10 5m10 15L14 5m-2 3v3m0 3v4M3 12l4-4m14 4-4-4"/>',
      svg:`<circle cx="452" cy="75" r="52" fill="#ffdb75"/>
      <path fill="#c46e55" d="M0 143 82 98h95l36 20 86-18h52l22 15 121-39h49l97 57v107H0Z"/>
      <path fill="#a75645" d="M0 144 93 114h115l34 20 83 4 65-33 80-2 94 52 76-24v109H0Z"/>
      <path fill="#e7ad67" d="M0 184c115-42 277-54 640-28v84H0Z"/>
      <path fill="#5c5052" d="M410 148h17L566 240H74Z"/>
      <path d="M418 153 321 231" stroke="#ffdfa0" stroke-width="4" stroke-dasharray="14 9"/>
      <g transform="translate(259 177)"><g class="arr-road"><path d="M-79 17h65l13-22h34l24 21 27 4v31H-79Z" fill="#c24d47" stroke="#71363b" stroke-width="4"/><path d="M6 2h24l18 17H-3Z" fill="#ffdfac"/><path d="M-69 27h139v11H-69Z" fill="#f6b561"/><circle cx="-48" cy="48" r="13" fill="#53434b"/><circle cx="55" cy="48" r="13" fill="#53434b"/><path d="M-89 44h-28m28 10h-49" stroke="#f6cb91" stroke-width="3" stroke-linecap="round"/></g></g>
      <path d="M58 187v-30m-38 4c11-13 19-17 38-17s31 6 41 17H20Z" fill="#805a3d" stroke="#805a3d" stroke-width="4"/>`
    },
    hawassa:{
      city:"Hawassa",pt:"Hawassa",title:"A lakeside morning",titlePt:"Manhã à beira do lago",
      feature:"Fishing boats and a lakeside promenade frame everyday life on Lake Hawassa.",featurePt:"Barcos de pesca e um passeio à beira do lago fazem parte da vida cotidiana em Hawassa.",
      sky:"#72bddc",low:"#f6dbad",land:"#37566c",ink:"#fff0c6",icon:'<path d="M2 12c5-7 12-7 16 0l4-4v8l-4-4c-4 7-11 7-16 0Z"/><circle cx="7" cy="11" r="1" fill="currentColor" stroke="none"/>',
      svg:`<path d="M0 134c98-52 131-34 205-19 49 10 87 2 140-20 55-23 111-9 181 18 34 13 66 8 114 3v124H0Z" fill="#82969b"/>
      <path d="M0 136h640v104H0z" fill="#72b7ca"/>
      <path d="M0 189 94 181h84l33 44v15H0Z" fill="#cf986e"/>
      <path d="M0 198h174m-160-16v51m36-53v54m36-55v55m35-55v55m36-55v55" stroke="#835d61" stroke-width="3"/>
      <path d="M395 166q36 17 104-5l-16 19h-69Z" fill="#ba624e" stroke="#5b5267" stroke-width="4"/>
      <path d="M452 161v-35m0 0 34 34h-34Z" fill="#f3d78b" stroke="#7e6d73" stroke-width="2"/>
      <g class="arr-fish" transform-origin="303px 176px"><path d="M271 162q20-21 49-4l17-11v24l-17-7q-23 19-49-2Z" fill="#f4be6b" stroke="#345b76" stroke-width="3"/><circle cx="280" cy="160" r="2.6" fill="#345b76"/></g>
      <g class="arr-splash" fill="#e7f5df"><circle cx="288" cy="184" r="4"/><circle cx="323" cy="179" r="3"/><circle cx="312" cy="188" r="4"/></g>
      <path d="M203 153h43m74 42h69m59 15h96m-308 13h59" stroke="#edf4d6" stroke-width="3" stroke-linecap="round"/>`
    },
    arba:{
      city:"Arba Minch",pt:"Arba Minch",title:"The ridge between two lakes",titlePt:"A serra entre dois lagos",
      feature:"The wooded ridge separates Lake Abaya and Lake Chamo near Arba Minch.",featurePt:"A serra arborizada separa os lagos Abaya e Chamo perto de Arba Minch.",
      sky:"#7fbaba",low:"#e2d487",land:"#194f43",ink:"#f2efac",icon:'<path d="M2 16c4-5 5-5 9-1m2 0c4-4 5-4 9 1M2 20c4-4 6-4 9 0m2 0c4-4 6-4 9 0M9 11l3-7 4 8"/>',
      svg:`<path fill="#6caa71" d="M0 119 102 75 204 96 287 60 371 88 457 72 565 108 640 83v153H0Z"/>
      <path fill="#b0828d" d="M0 138c96-37 150-29 220-29l82 25-146 106H0Z"/>
      <path fill="#54b8a9" d="M640 115c-83-5-161 13-209 30l-112 95h321Z"/>
      <path class="arr-ridge" fill="#28694e" d="M0 240c86-39 167-34 208-84 12-15 34-37 67-32 19 2 41 14 58 11 46-6 81-43 136-39 14 1 48 14 61 9l-18 34 32 101Z"/>
      <path fill="#194e46" d="M0 240c122-25 161-16 203-48 52-41 113-41 157-47 58-9 125-44 147-42l-13 37 52 100Z"/>
      <g class="arr-birds" fill="none" stroke="#183c41" stroke-width="4" stroke-linecap="round"><path d="M354 58q10-8 16 3 8-8 18-1M395 75q10-8 16 3 8-8 18-1"/></g>
      <path d="M47 155h99m-82 13h88m352 19h75m-129 20h121" stroke="#e6dbb5" stroke-width="3" opacity=".75" fill="none"/>`
    },
    harar:{
      city:"Harar",pt:"Harar",title:"Through a gate of Jugol",titlePt:"Por um portão de Jugol",
      feature:"Jugol is Harar’s walled historic town, with narrow lanes inside its gates.",featurePt:"Jugol é a cidade histórica murada de Harar, com vielas estreitas dentro dos portões.",
      sky:"#a587b7",low:"#efbb88",land:"#633b65",ink:"#ffeac4",icon:'<path d="M3 20V7h4V4h3v3h4V4h3v3h4v13M9 20v-5a3 3 0 0 1 6 0v5"/>',
      svg:`<path fill="#f8d99e" d="M228 208V81l90-55 98 57v125Z"/>
      <path fill="#a46080" d="M286 192v-67l27-25 33 25v70Z"/>
      <path fill="#c37980" stroke="#713d65" stroke-width="4" d="M0 176V87h31v-17h40v17h44V68h34v19h39V66h46v21h21v151H0Z"/>
      <path fill="#cd8b86" stroke="#713d65" stroke-width="4" d="M390 87h23V69h41v18h39V72h36v15h42V68h36v19h33v151H390Z"/>
      <path d="M255 228V126a68 68 0 0 1 135 0v102" stroke="#7c446b" stroke-width="19" fill="none"/>
      <g fill="#ab6b7e" stroke="#663753" stroke-width="3"><path class="arr-gate-l" d="M265 131a58 58 0 0 1 57-57v155h-57Z"/><path class="arr-gate-r" d="M322 74a58 58 0 0 1 57 57v98h-57Z"/></g>
      <path d="M15 117h209m196 0h205M13 146h208m202 0h203M4 178h221m192 0h211" stroke="#ffe3ae" stroke-width="2" opacity=".28"/>
      <path d="M0 225c160-12 230-12 320-3 98-9 163-9 320 3v15H0Z" fill="#7d526d"/>`
    },
    dire:{
      city:"Dire Dawa",pt:"Dire Dawa",title:"Tracks into Dire Dawa",titlePt:"Pelos trilhos de Dire Dawa",
      feature:"The historic railway helped shape Dire Dawa. This scene shows a stylized station, not a modern service route.",featurePt:"A ferrovia histórica marcou Dire Dawa. A estação é ilustrativa e não indica um serviço atual.",
      sky:"#558b98",low:"#efd0a2",land:"#4e554d",ink:"#ffdfaa",icon:'<path d="M6 16V7l3-3h6l3 3v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2ZM6 10h12m-9 8-3 4m9-4 3 4M9 14h.1m5.9 0h.1"/>',
      svg:`<path fill="#a7a075" d="M0 136 100 114 164 72 251 105 312 81 394 118 501 83 640 116v124H0Z"/>
      <path fill="#e5bc84" stroke="#62554a" stroke-width="4" d="M122 159V105l58-27h253l57 25v57Z"/>
      <path fill="#ac6861" d="M118 107 174 76h264l55 31z"/>
      <path d="M149 143h16v-21h-16zm46 0h16v-21h-16zm40 0h16v-21h-16zm128 0h16v-21h-16zm45 0h16v-21h-16zm40 0h16v-21h-16z" fill="#6e766d"/>
      <path fill="#846457" d="M0 160h640v80H0Z"/>
      <path d="M0 204h640m-640 16h640" stroke="#f5ce92" stroke-width="3"/>
      <path d="M15 201l6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22m33-22 6 22" stroke="#524b48" stroke-width="3"/>
      <g class="arr-train"><path d="M120 165h77v33h-77zm91-1h85v34h-85zm100-18h33l15 16h67l10 36H311z" fill="#396d6b" stroke="#41474a" stroke-width="4"/><path d="M127 170h61v9h-61zm92 0h69v9h-69zm96-19h23v15h-23zm51 22h50v10h-50Z" fill="#ffe1a1"/><path d="M391 160v-21h15v21" fill="#424e4c"/><g fill="#38494a"><circle cx="139" cy="199" r="9"/><circle cx="183" cy="199" r="9"/><circle cx="228" cy="199" r="9"/><circle cx="281" cy="199" r="9"/><circle cx="335" cy="199" r="9"/><circle cx="414" cy="199" r="9"/></g><g class="arr-steam" fill="#f9dfba"><circle cx="401" cy="130" r="7"/><circle cx="416" cy="122" r="9"/><circle cx="435" cy="113" r="10"/></g></g>`
    },
    bahir:{
      city:"Bahir Dar",pt:"Bahir Dar",title:"A tankwa on Lake Tana",titlePt:"Uma tankwa no lago Tana",
      feature:"Lake Tana is the source of the Blue Nile. A tankwa is a traditional papyrus boat associated with the lake.",featurePt:"O Nilo Azul nasce no lago Tana. A tankwa é uma embarcação tradicional de papiro associada ao lago.",
      sky:"#699cbc",low:"#ebd4b1",land:"#365c66",ink:"#ffe3a3",icon:'<path d="M3 13q9 8 18 0l-4 6H7ZM5 10l14-4m-7 10 6-12"/><path d="M3 22h18"/>',
      svg:`<path fill="#6f9b97" d="M0 125 78 92l113 14 104-34h60l68 22 106-24 111 42v128H0Z"/>
      <path fill="#73b4bd" d="M0 131c149-13 211-5 310 0s210-14 330-3v112H0Z"/>
      <path fill="#45909f" d="M0 177c118-27 216-18 330-14s193-12 310-4v81H0Z"/>
      <path class="arr-wake" d="M103 202q125-24 198-21l85-6m-260 38 240-23" stroke="#d2eee0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g class="arr-boat"><path d="M184 171q65 35 202 24 63-4 128-43-46 62-165 72-112 6-165-53Z" fill="#c8a56b" stroke="#566960" stroke-width="4"/><path d="M213 191q121 42 265-16m-237 33q101 27 202-10" stroke="#f4cf86" stroke-width="4" fill="none"/>
      <circle cx="350" cy="148" r="12" fill="#597263"/><path d="M333 193q-5-29 10-38h15q14 13 9 39M353 170l30 15" stroke="#42596b" stroke-width="9" stroke-linecap="round"/>
      <path class="arr-oar" d="m375 176 29 43 9 8-4-12-28-42" stroke="#563e3c" stroke-width="4" fill="#d4b474"/></g>
      <path d="M16 240c14-33 30-52 48-81m-21 81c12-22 11-40 11-67m504 67c10-38 18-61 49-84m-22 84 40-61" stroke="#526e60" stroke-width="5" fill="none"/>`
    },
    gondar:{
      city:"Gondar",pt:"Gondar",title:"Morning over Fasil Ghebbi",titlePt:"Manhã no Fasil Ghebbi",
      feature:"Fasil Ghebbi is Gondar’s historic royal enclosure, with fortified stone buildings.",featurePt:"Fasil Ghebbi é o recinto real histórico de Gondar, com construções fortificadas de pedra.",
      sky:"#505577",low:"#f2ad79",land:"#52594d",ink:"#ffe2a0",icon:'<path d="M3 21V8h3V4h3v4h6V4h3v4h3v13H3Zm7 0v-5a2 2 0 0 1 4 0v5"/>',
      svg:`<circle class="arr-sunrise" cx="453" cy="83" r="55" fill="#ffd796"/>
      <path fill="#827b68" d="M0 147c86-34 159-26 222-4 59-16 137-40 223-24 61 3 128 12 195 5v116H0Z"/>
      <path class="arr-castle-shadow" d="M129 185h354l136 55H18Z" fill="#56485a" opacity=".64"/>
      <path fill="#bb9a77" stroke="#695d66" stroke-width="5" d="M147 185V88h11V70h16v18h13V69h18v19h17v30h35V68h17V51h16v17h18V51h16v17h18V52h17v16h17v56h28V95h21V76h17v19h16V76h16v19h18v90Z"/>
      <path fill="#d8b98a" d="M267 73h97v110h-97zM154 96h58v86h-58zm260 5h59v81h-59z"/>
      <path fill="#554e53" d="M165 115h15v17h-15zm22 0h14v17h-14zm94-29h18v21h-18zm29 0h18v21h-18zm29 0h15v21h-15zm93 28h15v18h-15zm22 0h11v18h-11zm-141 69v-26a16 16 0 0 1 32 0v26Z"/>
      <path d="M125 189h386m-418 11h443m-452 11h465" stroke="#d3a472" stroke-width="3"/>`
    },
    lalibela:{
      city:"Lalibela",pt:"Lalibela",title:"Stone cut down from above",titlePt:"Pedra talhada de cima para baixo",
      feature:"At Biete Ghiorgis, the cruciform church was carved down into the living rock.",featurePt:"Em Biete Ghiorgis, a igreja cruciforme foi talhada para baixo, na própria rocha.",
      sky:"#8c5b56",low:"#e9a57f",land:"#754746",ink:"#ffe0a4",icon:'<path d="M4 8h16l2 11H2ZM10 9h4v3h3v3h-3v4h-4v-4H7v-3h3Z"/>',
      svg:`<path fill="#ae765f" d="M0 79 148 32l118 22 64-17 160 36 150-36v203H0Z"/>
      <path fill="#915a52" d="M36 124 194 40l295 13 114 114-120 73H147Z"/>
      <path fill="#693f46" d="M96 130 205 61l260 12 82 92-92 61H167Z"/>
      <path fill="#835347" d="M106 143 219 83l241 7 68 74-86 56H180Z"/>
      <path class="arr-stone-light" fill="#f2bb80" opacity=".5" d="M32 54h245L512 154l-70 55-161-56Z"/>
      <path fill="#a36b53" d="M269 102h101v27h68v44h-68v26H269v-26h-63v-44h63Z"/>
      <path fill="#e6b087" stroke="#74484a" stroke-width="4" d="M282 82h91v24h57v41h-57v30h-91v-30h-61v-41h61Z"/>
      <path d="M293 100h68v20h50v16h-50v28h-68v-28h-54v-16h54Z" fill="none" stroke="#b98468" stroke-width="3"/>
      <path d="M179 221h264l78-49M161 218l-72-81m482 31-75-90" stroke="#e3aa77" stroke-width="3" fill="none" opacity=".58"/>`
    },
    aksum:{
      city:"Aksum",pt:"Axum",title:"Shadows at the stelae field",titlePt:"Sombras no campo de estelas",
      feature:"Aksum’s carved stone stelae are among the best-known monuments of the ancient kingdom.",featurePt:"As estelas de pedra esculpida de Axum estão entre os monumentos mais conhecidos do antigo reino.",
      sky:"#484d83",low:"#e8a492",land:"#4a4941",ink:"#ffe1b5",icon:'<path d="M4 21h16M9 20V7l3-3 3 3v13m-4-10h2m-2 3h2m-2 3h2"/>',
      svg:`<path fill="#7d718f" d="M0 154c60-22 135-38 199-19 126 35 178-28 278-25 66 1 112 18 163 24v106H0Z"/>
      <path fill="#968273" d="M0 169c126-17 187 16 302 4 132-14 222 3 338-13v80H0Z"/>
      <g class="arr-stela-shadow" fill="#645467"><path d="M317 197h46l212 43H449Zm-147-7h31l157 50h-75zm285 10h36l123 40h-73Z"/></g>
      <path fill="#b7a391" stroke="#605366" stroke-width="4" d="M309 195h58l-9-152-17-21-18 17Z"/>
      <path fill="#e0c5a0" d="m330 41 12-16 13 20 6 148h-36Z"/>
      <path d="M335 57h16m-16 16h17m-18 16h19m-19 16h19m-20 16h21m-21 16h21m-21 16h23m-23 16h23m-23 16h23" stroke="#8c746b" stroke-width="3"/>
      <path fill="#c6ae96" stroke="#66586d" stroke-width="3" d="M160 194h41l-9-95-12-14-11 12zm291 6h43l-9-70-13-12-12 11z"/>
      <path d="M139 197h78m70 4h104m50 5h61" stroke="#ecd2aa" stroke-width="5"/>
      <g class="arr-stars" fill="#ffdcab"><circle cx="112" cy="49" r="3"/><circle cx="224" cy="72" r="3"/><circle cx="514" cy="40" r="3"/><circle cx="561" cy="74" r="2"/></g>`
    }
  };
  const GROUPS = {1:["addis"],2:["bishoftu","adama"],3:["hawassa"],4:["arba"],5:["harar","dire"],6:["bahir"],7:["gondar"],8:["lalibela"],9:["aksum"]};
  const PHOTO_LABELS={
    addis:["Meskel Square skyline","Horizonte da Praça Meskel"],
    bishoftu:["A crater lake in Bishoftu","Um lago de cratera em Bishoftu"],
    adama:["Tokuma Avenue at sunset","Avenida Tokuma ao pôr do sol"],
    hawassa:["Aerial view of Lake Hawassa","Vista aérea do lago Hawassa"],
    arba:["The lakes from the Arba Minch area","Os lagos vistos da região de Arba Minch"],
    harar:["Duke’s Gate, Harar Jugol","Portão do Duque, Harar Jugol"],
    dire:["Historic Dire Dawa railway station","Estação ferroviária histórica de Dire Dawa"],
    bahir:["Lake Tana in Bahir Dar","Lago Tana em Bahir Dar"],
    gondar:["Fasil Ghebbi royal enclosure","Recinto real de Fasil Ghebbi"],
    lalibela:["Biete Ghiorgis from above","Biete Ghiorgis vista de cima"],
    aksum:["The northern stelae field, Aksum","Campo setentrional das estelas, Axum"]
  };
  const selected = new Map();
  let lastShown="";
  const enc = s => String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[x]);
  const reduce = () => Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const CSS = [
    ".ul-arrival{border:1px solid var(--line,#d9ded2);border-radius:18px;overflow:hidden;background:var(--card,#fff);margin:12px 0 8px;color:var(--ink,#1b2621)}",
    ".ul-arrival-head,.ul-arrival-foot{padding:10px 12px}.ul-arrival-head{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}",
    ".ul-arrival-kicker{font-size:10px;text-transform:uppercase;letter-spacing:.105em;color:var(--gd,#245d47);font-weight:900}.ul-arrival-title{font-size:clamp(15px,2vw,21px);margin:2px 0!important;line-height:1.12}",
    ".ul-arrival-picks{padding:0 12px 9px;display:flex;gap:6px;flex-wrap:wrap}.ul-arrival button[aria-pressed=true]{background:var(--g,#176349);color:white}",
    ".ul-arrival-montage{display:grid;grid-template-columns:1.55fr 1fr;align-items:stretch;min-width:0;background:var(--arr-panel,#3b5151);gap:3px;isolation:isolate}",
    ".ul-arrival-art,.ul-arrival-photo{position:relative;min-width:0;margin:0;overflow:hidden;height:clamp(112px,18vw,190px)}.ul-arrival-art svg,.ul-arrival-photo img{display:block;width:100%;height:100%}.ul-arrival-art svg{object-fit:cover}.ul-arrival-photo img{object-fit:contain;background:var(--arr-panel,#3b5151)}",
    ".ul-arrival-tag{position:absolute;top:5px;left:5px;z-index:1;font-size:9px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;background:#142820dd;color:#fff;padding:3px 5px;border-radius:5px}",
    ".ul-arrival-foot{font-size:12px;line-height:1.4}.ul-arrival-foot p{margin:0 0 4px}.ul-arrival-credit{font-size:10px;color:var(--mut,#546857);overflow-wrap:anywhere}.ul-arrival-credit a{color:inherit;text-decoration:underline}",
    ".ul-arrival [data-arrival-replay]{min-height:36px}.ul-arrival-marker{pointer-events:none}.ul-arrival-art g,.ul-arrival-art path,.ul-arrival-art circle{transform-box:fill-box;transform-origin:center}",
    "@media(max-width:460px){.ul-arrival-art,.ul-arrival-photo{height:clamp(105px,27vw,145px)}.ul-arrival-montage{grid-template-columns:1.28fr 1fr}}",
    ".ul-arrival.run .ul-arrival-photo img{animation:ulArrivalPhoto 850ms ease-out both}.ul-arrival.run .arr-light{animation:ulArrivalLight 1450ms ease-out both}.ul-arrival.run .arr-lamps{animation:ulArrivalLamps 1300ms ease-out both}",
    ".ul-arrival.run .arr-ripple{animation:ulArrivalRipple 1700ms ease-out both}.ul-arrival.run .arr-road{animation:ulArrivalRoad 1480ms cubic-bezier(.21,.55,.29,1) both}",
    ".ul-arrival.run .arr-fish{animation:ulArrivalFish 1320ms ease-in-out both}.ul-arrival.run .arr-splash{animation:ulArrivalSplash 1500ms ease-out both}",
    ".ul-arrival.run .arr-ridge{animation:ulArrivalRidge 1200ms ease-out both}.ul-arrival.run .arr-birds{animation:ulArrivalBirds 1960ms ease-out both}",
    ".ul-arrival .arr-gate-l{transform:scaleX(.35);transform-origin:left center}.ul-arrival .arr-gate-r{transform:scaleX(.35);transform-origin:right center}.ul-arrival.run .arr-gate-l{animation:ulArrivalGateLeft 1300ms ease both}.ul-arrival.run .arr-gate-r{animation:ulArrivalGateRight 1300ms ease both}",
    ".ul-arrival.run .arr-train{animation:ulArrivalTrain 1700ms cubic-bezier(.2,.7,.15,1) both}.ul-arrival.run .arr-steam{animation:ulArrivalSteam 1600ms 200ms ease-out both}",
    ".ul-arrival.run .arr-boat{animation:ulArrivalBoat 1700ms ease-out both}.ul-arrival.run .arr-oar{animation:ulArrivalOar 1100ms ease-in-out both}.ul-arrival.run .arr-wake{animation:ulArrivalWake 1500ms ease-out both}",
    ".ul-arrival.run .arr-sunrise{animation:ulArrivalSun 1500ms ease-out both}.ul-arrival.run .arr-castle-shadow{animation:ulArrivalCastle 1500ms ease-out both}",
    ".ul-arrival.run .arr-stone-light{animation:ulArrivalStone 1700ms ease-out both}.ul-arrival.run .arr-stela-shadow{animation:ulArrivalStela 1450ms ease-out both}.ul-arrival.run .arr-stars{animation:ulArrivalStars 1300ms ease-out both}",
    "@keyframes ulArrivalPhoto{from{transform:translateX(8%);opacity:0}to{transform:translateX(0);opacity:1}}",
    "@keyframes ulArrivalLight{0%{opacity:0;transform:rotate(-18deg)}100%{opacity:.25;transform:rotate(0)}}@keyframes ulArrivalLamps{0%,25%{opacity:.08}70%{opacity:.7}100%{opacity:1}}",
    "@keyframes ulArrivalRipple{0%{opacity:.1;transform:scale(.3)}100%{opacity:.8;transform:scale(1)}}",
    "@keyframes ulArrivalRoad{0%{transform:translate(130px,-32px) scale(.52)}100%{transform:translate(0) scale(1)}}",
    "@keyframes ulArrivalFish{0%{transform:translateY(50px) rotate(-15deg);opacity:0}48%{transform:translateY(-36px) rotate(-14deg);opacity:1}100%{transform:translateY(0) rotate(0);opacity:1}}",
    "@keyframes ulArrivalSplash{0%,56%{transform:scale(.6);opacity:0}76%{transform:scale(1.2);opacity:1}100%{transform:scale(1);opacity:.75}}",
    "@keyframes ulArrivalRidge{from{transform:translateY(16px);opacity:.65}to{transform:translateY(0);opacity:1}}@keyframes ulArrivalBirds{from{transform:translate(-135px,30px);opacity:.4}to{transform:translate(0);opacity:1}}",
    "@keyframes ulArrivalGateLeft{from{transform:scaleX(1)}to{transform:scaleX(.35)}}@keyframes ulArrivalGateRight{from{transform:scaleX(1)}to{transform:scaleX(.35)}}",
    "@keyframes ulArrivalTrain{from{transform:translateX(-310px)}to{transform:translateX(0)}}@keyframes ulArrivalSteam{from{transform:translate(-12px,9px) scale(.45);opacity:0}to{transform:translate(0) scale(1);opacity:.82}}",
    "@keyframes ulArrivalBoat{from{transform:translate(-115px,10px) rotate(4deg)}to{transform:translate(0) rotate(0)}}@keyframes ulArrivalOar{0%,100%{transform:rotate(0)}50%{transform:rotate(-24deg)}}@keyframes ulArrivalWake{from{opacity:.15;transform:translateX(-80px)}to{opacity:.9;transform:translate(0)}}",
    "@keyframes ulArrivalSun{from{transform:translateY(70px);opacity:.24}to{transform:translateY(0);opacity:1}}@keyframes ulArrivalCastle{from{transform:scaleX(.6);opacity:.38}to{transform:scaleX(1);opacity:.64}}",
    "@keyframes ulArrivalStone{from{transform:translate(-100px,-16px);opacity:.05}to{transform:translate(0);opacity:.5}}",
    "@keyframes ulArrivalStela{from{transform:scaleX(.3);opacity:.2}to{transform:scaleX(1);opacity:1}}@keyframes ulArrivalStars{from{opacity:.15}to{opacity:1}}",
    "@media(prefers-reduced-motion:reduce){.ul-arrival.run *{animation:none!important}}"
  ].join("\n");
  function inject(){
    if(document.getElementById("ul-arrival-css"))return;
    const style=document.createElement("style");style.id="ul-arrival-css";style.textContent=CSS;document.head.append(style);
  }
  function artwork(key){
    const s=S[key], fid="ul-arrival-sky-"+key;
    return '<svg viewBox="0 0 640 240" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><defs><linearGradient id="'+fid+'" x2="0" y2="1"><stop stop-color="'+s.sky+'"/><stop offset="100%" stop-color="'+s.low+'"/></linearGradient></defs><path d="M0 0h640v240H0Z" fill="url(#'+fid+')"/>'+s.svg+'</svg>';
  }
  function inner(keys,key,pt){
    const s=S[key], pic=PHOTOS[key], lbl=PHOTO_LABELS[key][pt?1:0];
    const name=pt?s.pt:s.city;
    return '<header class="ul-arrival-head"><div><div class="ul-arrival-kicker">'+(pt?"Chegada à cidade":"City arrival")+' · '+enc(name)+'</div><h4 class="ul-arrival-title">'+enc(pt?s.titlePt:s.title)+'</h4></div>'+
      '<button type="button" class="ib" data-arrival-replay aria-label="'+(pt?"Repetir animação":"Replay animation")+'">↻ '+(pt?"Repetir":"Replay")+'</button></header>'+
      (keys.length>1?'<div class="ul-arrival-picks" role="group" aria-label="'+(pt?"Escolher cidade":"Choose city scene")+'">'+keys.map(k=>'<button type="button" class="ib" data-arrival-pick="'+k+'" aria-pressed="'+(k===key)+'">'+enc(pt?S[k].pt:S[k].city)+'</button>').join("")+'</div>':"")+
      '<div class="ul-arrival-montage" style="--arr-panel:'+s.land+'"><figure class="ul-arrival-art" aria-label="'+enc(pt?s.titlePt:s.title)+'"><span class="ul-arrival-tag">'+(pt?"Ilustração":"Cartoon")+'</span>'+artwork(key)+'</figure>'+
      '<figure class="ul-arrival-photo"><span class="ul-arrival-tag">'+(pt?"Foto real":"Real photo")+'</span><img src="'+enc(pic.src)+'" alt="'+enc(lbl)+'" decoding="async" loading="eager"></figure></div>'+
      '<footer class="ul-arrival-foot"><p>'+enc(pt?s.featurePt:s.feature)+'</p><p class="ul-arrival-credit">'+enc(lbl)+' · '+enc(pic.author)+' · <a target="_blank" rel="noopener noreferrer" href="'+enc(pic.licenseUrl)+'">'+enc(pic.license)+'</a> · <a target="_blank" rel="noopener noreferrer" href="'+enc(pic.source)+'">'+(pt?"Fonte da foto":"Photo source")+'</a> · '+(pt?"Imagem redimensionada":"Image resized")+'</p></footer>';
  }
  function render(id,lang){
    const keys=GROUPS[id];
    if(!keys)return "";
    const key=selected.get(id)||keys[0], pt=lang==="pt";
    return '<section class="ul-arrival" data-arrival-stop="'+id+'" data-arrival-key="'+key+'" data-arrival-lang="'+(pt?"pt":"en")+'">'+inner(keys,key,pt)+'</section>';
  }
  function init(scope,{arriving=false}={}){
    const el=scope.querySelector("[data-arrival-stop]");
    if(!el)return;
    inject();
    const id=Number(el.dataset.arrivalStop),keys=GROUPS[id],pt=el.dataset.arrivalLang==="pt";
    function play(){
      if(reduce())return;
      el.classList.remove("run");void el.offsetWidth;el.classList.add("run");
    }
    function updateControl(){
      const b=el.querySelector("[data-arrival-replay]");
      if(b)b.hidden=reduce();
    }
    updateControl();
    if(!document.documentElement.classList.contains("ul-auth-locked")&&lastShown!==el.dataset.arrivalKey){
      lastShown=el.dataset.arrivalKey;
      if(arriving)setTimeout(()=>{if(el.isConnected&&lastShown===el.dataset.arrivalKey)play();},630);
      else play();
    }
    el.addEventListener("click",e=>{
      const btn=e.target.closest("button");
      if(!btn)return;
      if(btn.hasAttribute("data-arrival-replay")){play();return;}
      const key=btn.dataset.arrivalPick;
      if(!keys.includes(key)||key===el.dataset.arrivalKey)return;
      selected.set(id,key);lastShown=key;el.dataset.arrivalKey=key;
      el.innerHTML=inner(keys,key,pt);updateControl();play();
      el.querySelector('[data-arrival-pick="'+key+'"]')?.focus({preventScroll:true});
    });
  }
  function marker(id,x,y,state){
    const key=GROUPS[id]?.[0];
    if(!key)return "";
    const s=S[key],fill=state==="locked"?"#667e76":s.land,accent=s.ink;
    let badge="";
    if(state==="done")badge='<g transform="translate(11 9)"><circle r="6" fill="#f2b705" stroke="#fff" stroke-width="1.2"/><path d="m-2 0 1.4 1.5L2-2" stroke="#3d3217" fill="none" stroke-width="1.25" stroke-linecap="round"/></g>';
    if(state==="locked")badge='<g transform="translate(11 9)"><circle r="6" fill="#eef0e6" stroke="#fff" stroke-width="1.2"/><path d="M-2 0v3h4V0zM-1.4 0v-1.4a1.4 1.4 0 1 1 2.8 0V0" stroke="#3d514b" fill="none" stroke-width=".9"/></g>';
    return '<g class="ul-arrival-marker" data-arrival-marker="'+key+'" aria-hidden="true" transform="translate('+x+' '+y+')"><rect x="-13" y="-13" width="26" height="26" rx="8" fill="'+fill+'" stroke="white" stroke-width="1.5"/><g transform="translate(-8.2 -8.2) scale(.68)" stroke="'+accent+'" color="'+accent+'" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+s.icon+'</g>'+badge+'</g>';
  }
  window.UniLingoArrivals=Object.freeze({render,init,marker,groups:GROUPS,artwork});
})();