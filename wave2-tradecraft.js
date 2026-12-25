(function(){"use strict";window.UniLingoViews=window.UniLingoViews||{};const V="unilingo-tc-v1",W="unilingo-debrief-v1";let M="methods",_=null,q=null;function O(){const a=new Date;return a.getFullYear()+"-"+String(a.getMonth()+1).padStart(2,"0")+"-"+String(a.getDate()).padStart(2,"0")}function F(){try{const a=window.UniLingoAccounts&&typeof window.UniLingoAccounts.getActive=="function"?window.UniLingoAccounts.getActive():null;return a&&a.name?String(a.name).trim():""}catch{return""}}function j(){const a=F(),e={methodsByDay:{},amharicDays:{},immersionMin:{},legend:{name:a,country:"Brasil",months:3},opsDone:{},earBest:0,xpAwarded:{}};try{const t=JSON.parse(window.UniLingoAccounts.get(V)||"{}"),r=Object.assign({},e.legend,t.legend||{});return!r.name&&a&&(r.name=a),Object.assign(e,t,{legend:r})}catch{return e}}function E(a){try{window.UniLingoAccounts.set(V,JSON.stringify(a))}catch{}}function D(){try{const a=JSON.parse(window.UniLingoAccounts.get(W)||"[]");return Array.isArray(a)?a:[]}catch{return[]}}function X(a){try{window.UniLingoAccounts.set(W,JSON.stringify(a))}catch{}}function C(){_&&(clearInterval(_),_=null),q&&(clearInterval(q),q=null)}function se(){if(document.getElementById("tc-css"))return;const a=document.createElement("style");a.id="tc-css",a.textContent=`.tc-hero{background:linear-gradient(135deg,#073b27,#0b6b45 58%,#135a44)}.tc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;margin-top:12px}.tc-grid-2{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px;margin-top:12px}.tc-card{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:8px;position:relative}.tc-card.done{border-color:var(--gd);background:var(--soft)}.tc-num{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;background:var(--g);color:#fff;font-family:var(--am);font-size:20px;font-weight:700;flex:none}.tc-card.done .tc-num{background:var(--gold);color:#1d1600}.tc-head{display:flex;align-items:flex-start;gap:10px;justify-content:space-between}.tc-title{margin:0;font-size:17px;line-height:1.25}.tc-drill{background:var(--warm);border-left:4px solid var(--gold);border-radius:10px;padding:8px 10px;font-size:13.5px;line-height:1.45}.tc-chk-row{display:flex;align-items:center;gap:10px;margin-top:auto;padding-top:6px;border-top:1px solid var(--line);cursor:pointer;font-weight:700;font-size:14px}.tc-chk-row input{width:22px;height:22px;accent-color:var(--g);flex:none}.tc-ulpan{background:linear-gradient(135deg,var(--soft),var(--warm));border:2px solid var(--warm-line);border-radius:20px;padding:18px;margin:12px 0 16px}.tc-toggle{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:14px;border:2px solid var(--line);background:var(--bg);font-weight:800;font-size:14px;min-height:46px}.tc-toggle[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g)}.tc-stat-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}.tc-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px;margin:12px 0}.tc-field{display:flex;flex-direction:column;gap:4px}.tc-field label{font-size:13px;font-weight:700;color:var(--mut)}.tc-field input,.tc-field select,.tc-field textarea{padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;min-height:44px;width:100%}.tc-field textarea{min-height:80px;resize:vertical}.tc-field input:focus,.tc-field select:focus,.tc-field textarea:focus{border-color:var(--gd);outline:none}.tc-legend-line{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:10px;transition:border-color .2s}.tc-legend-line.speaking{border-color:var(--gold);box-shadow:0 0 0 3px #f2b70540}.tc-legend-line .am{font-size:clamp(22px,3.2vw,28px)}.tc-blur{filter:blur(7px);-webkit-user-select:none;user-select:none;transition:filter .2s}.tc-blur.revealed{filter:none;-webkit-user-select:auto;user-select:auto}.tc-timer-box{display:flex;flex-wrap:wrap;align-items:center;gap:14px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px;margin:12px 0}.tc-clock{font-size:clamp(30px,5vw,42px);font-weight:800;font-variant-numeric:tabular-nums;color:var(--gd);min-width:110px}.tc-chain{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.tc-chain-step{padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-weight:700;font-size:15px;min-height:44px}.tc-chain-step.active{background:var(--g);color:#fff;border-color:var(--g)}.tc-pair-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0}.tc-pair-side{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:10px}.tc-pair-side.ej{border-color:var(--gold);background:var(--warm)}.tc-pair-side .am{font-size:24px}.tc-op-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 14px}.tc-debrief-item{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:10px}.tc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}@media(max-width:640px){.tc-grid,.tc-grid-2,.tc-pair-row{grid-template-columns:minmax(0,1fr)}}`,document.head.appendChild(a)}const re={brasil:"ብራዚል",brazil:"ብራዚል",portugal:"ፖርቱጋል",eua:"አሜሪካ",usa:"አሜሪካ","united states":"አሜሪካ","estados unidos":"አሜሪካ",angola:"አንጎላ",mocambique:"ሞዛምቢክ",moçambique:"ሞዛምቢክ",mozambique:"ሞዛምቢክ",uk:"እንግሊዝ",england:"እንግሊዝ",canada:"ካናዳ",canadá:"ካናዳ","south africa":"ደቡብ አፍሪካ","áfrica do sul":"ደቡብ አፍሪካ",kenya:"ኬንያ",quenia:"ኬንያ"},ne={samuel:"ሳሙኤል",david:"ዳዊት",davi:"ዳዊት",maria:"ማርያም",mary:"ማርያም",daniel:"ዳንኤል",gabriel:"ገብርኤል",michael:"ሚካኤል",miguel:"ሚካኤል",joseph:"ዮሴፍ",jose:"ዮሴፍ",josé:"ዮሴፍ",paul:"ጳውሎስ",paulo:"ጳውሎስ",peter:"ጴጥሮስ",pedro:"ጴጥሮስ",john:"ዮሐንስ",joao:"ዮሐንስ",joão:"ዮሐንስ",sarah:"ሳራ",sara:"ሳራ",ruth:"ሩት",rute:"ሩት",esther:"አስቴር",ester:"አስቴር",lucas:"ሉቃስ",luke:"ሉቃስ",marcos:"ማርቆስ",mark:"ማርቆስ",mateus:"ማቴዎስ",matthew:"ማቴዎስ"},B={1:{am:"አንድ",tr:"and"},2:{am:"ሁለት",tr:"hu-let"},3:{am:"ሦስት",tr:"sost"},4:{am:"አራት",tr:"a-rat"},5:{am:"አምስት",tr:"a-mist"},6:{am:"ስድስት",tr:"si-dist"},7:{am:"ሰባት",tr:"se-bat"},8:{am:"ስምንት",tr:"si-mint"},9:{am:"ዘጠኝ",tr:"ze-t'eny"},10:{am:"አሥር",tr:"a-sir"},11:{am:"አሥራ አንድ",tr:"as-ra and"},12:{am:"አሥራ ሁለት",tr:"as-ra hu-let"}};let legRun=0;function oe(a){const e=String(a||"").trim();return e?/[\u1200-\u137F]/.test(e)?e:ne[e.toLowerCase()]||e:"…"}function le(a){const e=String(a||"").trim();return e?/[\u1200-\u137F]/.test(e)?e:re[e.toLowerCase()]||e:"ብራዚል"}function ce(a){const e=Math.max(1,Math.min(120,parseInt(a,10)||3));return B[e]?{am:B[e].am,tr:B[e].tr,num:e}:{am:String(e),tr:String(e),num:e}}function G(a,e){const g=!1&&e.amVoice();if(g){e.playSpeech(a,{voice:g,lang:g.lang,rate:.88});return}e.recordingPending()}function spk(id,am,e){const v=!window.UniLingoAudio?.playable(id)&&!1&&e.amVoice();return`<button class="ib p" type="button" ${v?`data-spk="${e.esc(am)}"`:`data-a="play" data-id="${id}"`}>🔊 ${e.lang()==="pt"?"Ouvir":"Speak"}</button>`}function de(){return{op01:{scene_pt:"Porta da Igreja · Piassa & Museu da Vitória de Adwa (Adis Abeba)",scene_en:"Church Door · Piassa & Adwa Victory Memorial Museum (Addis Ababa)",landmark_pt:"📍 Adis Abeba · Piassa & Museu de Adwa: o coração histórico da capital, onde famílias se reúnem aos domingos após cruzar a cidade.",landmark_en:"📍 Addis Ababa · Piassa & Adwa Museum: the historic heart of the capital where families gather on Sunday mornings.",turns:[{partner_id:"",partner_am:"ሰላም! ዛሬ ለመጀመሪያ ጊዜ መጣሁ።",partner_tr:"selam! zare le-mejemeriya gize met'ahu.",partner_pt:"Olá! Vim pela primeira vez hoje.",partner_en:"Hello! I came for the first time today.",q_pt:"Como você acolhe o visitante com calor etíope?",q_en:"How do you welcome the visitor warmly?",opts:[{am:"እንኳን ደህና መጣህ! ስምህ ማን ነው?",tr:"inkwan dehna met'ah! simih man new?",pt:"Seja muito bem-vindo! Qual é o seu nome?",en:"Welcome! What is your name?",ok:!0},{am:"ደህና ሁን!",tr:"dehna hun!",pt:"Tchau, fique bem!",en:"Goodbye, stay well!",ok:!1},{am:"አልገባኝም።",tr:"al-ge-ba-nyim.",pt:"Não entendi.",en:"I don't understand.",ok:!1}]},{partner_id:"d6",partner_am:"ስሜ ዳዊት ነው።",partner_tr:"sime Dawit new.",partner_pt:"Meu nome é Dawit.",partner_en:"My name is Dawit.",q_pt:"Qual a resposta natural após ouvir o nome?",q_en:"What is the natural response after hearing their name?",opts:[{am:"ደስ ብሎኛል ዳዊት! እንዴት ነህ?",tr:"des bilognal Dawit! indet neh?",pt:"Prazer, Dawit! Como você está?",en:"Nice to meet you, Dawit! How are you?",ok:!0},{am:"ቀስ ብላችሁ ተናገሩ።",tr:"q'es bilachihu tenageru.",pt:"Falem devagar.",en:"Speak slowly (plural).",ok:!1},{am:"ደረሰኝ እፈልጋለሁ።",tr:"dereseny ifelligallehu.",pt:"Preciso de recibo.",en:"I need a receipt.",ok:!1}]},{partner_id:"",partner_am:"ደህና ነኝ፣ እግዚአብሔር ይመስገን።",partner_tr:"dehna negn, igziabher yimesgen.",partner_pt:"Estou bem, graças a Deus.",partner_en:"I'm fine, thank God.",q_pt:"Escolha a frase de convite e despedida (Exit Line):",q_en:"Pick the invitation & blessing exit line:",opts:[{am:"በሚቀጥለው እሑድ እንደገና ና። ጌታ ይባርክህ!",tr:"be-miq'et'lew ihud indegena na. Geta yibarkih!",pt:"Venha de novo no próximo domingo. Que o Senhor te abençoe!",en:"Come again next Sunday. The Lord bless you!",ok:!0},{am:"አይ፣ አመሰግናለሁ።",tr:"ay, amesegnalehu.",pt:"Não, obrigado.",en:"No, thank you.",ok:!1},{am:"በእንግሊዝኛ ልናገር?",tr:"be-inglizinya linnager?",pt:"Posso falar em inglês?",en:"May I speak in English?",ok:!1}]}]},op02:{scene_pt:"Sala Pastoral · Bishoftu (Lagos de Cratera) & Adama",scene_en:"Pastoral Room · Bishoftu Crater Lakes & Adama",landmark_pt:"📍 Bishoftu & Adama: a 45–90 km de Adis pelo Vale do Rift — famílias viajam entre os lagos de Bishoftu e o comércio de Adama.",landmark_en:"📍 Bishoftu & Adama: 45–90 km southeast along the Rift Valley — families move between Bishoftu's crater lakes and Adama's busy hub.",turns:[{partner_id:"",partner_am:"ጤና ይስጥልኝ ፓስተር፣ እንዴት ነህ?",partner_tr:"t'ena yist'ilign pastor, indet neh?",partner_pt:"Olá pastor, como você está?",partner_en:"Hello pastor, how are you?",q_pt:"Responda com fé e pergunte pela família:",q_en:"Respond with faith and ask about their family:",opts:[{am:"እግዚአብሔር ይመስገን! ቤተሰብ እንዴት ነው? ምን ልርዳህ?",tr:"igziabher yimesgen! beteseb indet new? min lirdah?",pt:"Graças a Deus! Como está a família? Como posso ajudar?",en:"Thank God! How is the family? How can I help?",ok:!0},{am:"ስምህ ማን ነው?",tr:"simih man new?",pt:"Qual é o seu nome?",en:"What is your name?",ok:!1},{am:"ቻው!",tr:"chaw!",pt:"Tchau!",en:"Bye!",ok:!1}]},{partner_id:"",partner_am:"ትንሽ ጭንቀት አለብኝ፣ ስለ ሥራዬ እጸልያለሁ።",partner_tr:"tinish ch'inq'et alebiny, sile siraye its'eliyalehu.",partner_pt:"Estou um pouco angustiado, estou orando pelo meu trabalho.",partner_en:"I'm a bit distressed, I'm praying about my job.",q_pt:"Qual palavra etíope traz conforto pastoral imediato?",q_en:"Which Amharic line gives immediate pastoral comfort?",opts:[{am:"አይዞህ! ሁሉም ያልፋል። እግዚአብሔር አይተውህም።",tr:"ayizoh! hulum yalfal. igziabher aytewihim.",pt:"Coragem! Tudo passa. Deus não vai te abandonar.",en:"Take heart! Everything passes. God will not leave you.",ok:!0},{am:"መልካም ቀን!",tr:"melkam q'en!",pt:"Tenha um bom dia!",en:"Have a good day!",ok:!1},{am:"ቡና ጠጡ!",tr:"buna t'et'u!",pt:"Venha tomar café!",en:"Come drink coffee!",ok:!1}]},{partner_id:"",partner_am:"አሜን ፓስተር፣ አመሰግናለሁ።",partner_tr:"amen pastor, amesegnalehu.",partner_pt:"Amém pastor, obrigado.",partner_en:"Amen pastor, thank you.",q_pt:"Feche a conversa convidando para orar agora:",q_en:"Close the turn by inviting them to pray right now:",opts:[{am:"አብረን እንጸልይ።",tr:"abren in-ts'e-liy.",pt:"Vamos orar juntos.",en:"Let us pray together.",ok:!0},{am:"ውሳኔውን የሚወስነው ማን ነው?",tr:"wisanewin yemiwesinew man new?",pt:"Quem toma a decisão?",en:"Who makes the decision?",ok:!1},{am:"አነባበቤ ትክክል ነው?",tr:"anebabebe tikkikil new?",pt:"Minha pronúncia está certa?",en:"Is my pronunciation right?",ok:!1}]}]},op03:{scene_pt:"Lotação (Minibus) · Aeroporto de Bole → Hawassa (Lago Hawassa)",scene_en:"Minibus Ride · Bole Airport → Hawassa (Lake Hawassa)",landmark_pt:"📍 Bole → Hawassa: do movimentado bairro de Bole até a orla tranquila do Lago Hawassa, a conversa na lotação abre portas de amizade.",landmark_en:"📍 Bole → Hawassa: from bustling Bole down to Lake Hawassa's lakeside promenade, a friendly minibus chat opens doors to friendship.",turns:[{partner_id:"",partner_am:"ጤና ይስጥልኝ! ከየት አገር ነህ?",partner_tr:"t'ena yist'ilign! ke-yet ager neh?",partner_pt:"Olá! De qual país você é?",partner_en:"Hello! Which country are you from?",q_pt:"Use sua Lenda com simpatia na lotação:",q_en:"Deliver your Legend warmly in the minibus:",opts:[{am:"ከብራዚል ነው የመጣሁት። ኢትዮጵያን በጣም እወዳለሁ!",tr:"ke-Brazil new yemet'ahut. Ityop'iyan bet'am iwedalehu!",pt:"Vim do Brasil. Amo muito a Etiópia!",en:"I came from Brazil. I love Ethiopia very much!",ok:!0},{am:"አይ፣ አላውቅም።",tr:"ay, alawq'im.",pt:"Não, não sei.",en:"No, I don't know.",ok:!1},{am:"ደረሰኝ እፈልጋለሁ።",tr:"dereseny ifelligallehu.",pt:"Preciso de recibo.",en:"I need a receipt.",ok:!1}]},{partner_id:"",partner_am:"ዛሬ የጾም ቀን ነው። ቡና ጠጡ!",partner_tr:"zare ye-ts'om q'en new. buna t'et'u!",partner_pt:"Hoje é dia de jejum. Venham tomar um café! (plural)",partner_en:"Today is a fasting day. Come drink coffee! (plural)",q_pt:"Honre a fé do vizinho sem debater:",q_en:"Honor your neighbour's fast without debating:",opts:[{am:"መልካም ጾም! ኢትዮጵያ የቆየ የክርስትና ታሪክ ያላት አገር ናት።",tr:"melkam ts'om! Ityop'iya yeq'oye yekristina tarik yalat ager nat.",pt:"Bom jejum! A Etiópia tem uma antiga história cristã.",en:"Have a blessed fast! Ethiopia has an ancient Christian history.",ok:!0},{am:"ችግርህ ምንድን ነው?",tr:"chigirih mindin new?",pt:"Qual é o seu problema?",en:"What is your problem?",ok:!1},{am:"አልገባኝም።",tr:"algebanyim.",pt:"Não entendi.",en:"I don't understand.",ok:!1}]},{partner_id:"",partner_am:"አመሰግናለሁ! ቤተ ክርስቲያናችሁ የት ነው?",partner_tr:"amesegnalehu! bete kristiyanachihu yet new?",partner_pt:"Obrigado! Onde fica a igreja de vocês?",partner_en:"Thank you! Where is your church?",q_pt:"Feche com o convite simples de João 1:46:",q_en:"Close with the gentle John 1:46 invitation:",opts:[{am:"ለቤተሰብህ እጸልያለሁ፤ መጥተህ እየው!",tr:"le-betesebih its'eliyalehu; met'teh iyew!",pt:"Vou orar pela sua família; venha e veja!",en:"I will pray for your family; come and see!",ok:!0},{am:"በቃ!",tr:"beq'a!",pt:"Pronto / chega!",en:"Enough!",ok:!1},{am:"እንዴት ናችሁ?",tr:"indet nachihu?",pt:"Como vão vocês?",en:"How are you all?",ok:!1}]}]},op04:{scene_pt:"Mercado & Aluguel · Arba Minch (40 Fontes) & Mercato",scene_en:"Market & Hall Rental · Arba Minch (Forty Springs) & Mercato",landmark_pt:"📍 Arba Minch (አርባ ምንጭ, '40 Fontes') & Mercato: entre os tecelões Dorze no sul e o grande Mercato em Adis, negociar com calma gera confiança.",landmark_en:"📍 Arba Minch (አርባ ምንጭ, 'Forty Springs') & Mercato: from southern Dorze highland weavers to Addis's Mercato, calm Amharic builds trust.",turns:[{partner_id:"",partner_am:"ሰላም! ምን ልርዳችሁ?",partner_tr:"selam! min lirdachihu?",partner_pt:"Olá! Em que posso ajudar vocês?",partner_en:"Hello! How may I help you all?",q_pt:"Comece sempre com cordialidade antes do negócio:",q_en:"Always open with warm rapport before business:",opts:[{am:"ደህና ናችሁ? ቀስ ብለን እንነጋገር።",tr:"dehna nachihu? q'es bilen innegager.",pt:"Vocês estão bem? Vamos conversar com calma.",en:"Are you all well? Let us talk calmly.",ok:!0},{am:"ስምህ ማን ነው?",tr:"simih man new?",pt:"Qual é o seu nome? (para homem)",en:"What is your name? (to a man)",ok:!1},{am:"ቻው!",tr:"chaw!",pt:"Tchau!",en:"Bye!",ok:!1}]},{partner_id:"",partner_am:"እሺ፣ ስለ ኪራይ እንነጋገር።",partner_tr:"ishi, sile kiray innegager.",partner_pt:"Certo, vamos falar sobre o aluguel.",partner_en:"Okay, let's talk about the rent.",q_pt:"Identifique quem decide e peça recibo:",q_en:"Identify the decision-maker and ask for a receipt:",opts:[{am:"ውሳኔውን የሚወስነው ማን ነው? ደረሰኝ እፈልጋለሁ።",tr:"wisanewin yemiwesinew man new? dereseny ifelligallehu.",pt:"Quem toma a decisão? Eu preciso de recibo.",en:"Who makes the decision? I need a receipt.",ok:!0},{am:"አብረን እንብላ!",tr:"abren inibla!",pt:"Vamos comer juntos!",en:"Let's eat together!",ok:!1},{am:"አይዞሽ!",tr:"ayizosh!",pt:"Coragem (f)!",en:"Take heart (f)!",ok:!1}]},{partner_id:"",partner_am:"እሺ ፓስተር፣ ደረሰኝ እሰጣችኋለሁ።",partner_tr:"ishi pastor, dereseny iset'achihwalehu.",partner_pt:"Certo pastor, vou dar o recibo a vocês.",partner_en:"Okay pastor, I will give you all a receipt.",q_pt:"Encerre com um agradecimento caloroso:",q_en:"Close with a warm Ethiopian thank-you:",opts:[{am:"እግዚአብሔር ይስጥልኝ! መልካም ቀን!",tr:"igziabher yist'ilign! melkam q'en!",pt:"Deus retribua! Tenha um bom dia!",en:"May God repay you! Have a good day!",ok:!0},{am:"አይ!",tr:"ay!",pt:"Não!",en:"No!",ok:!1},{am:"ለምን?",tr:"lemin?",pt:"Por quê?",en:"Why?",ok:!1}]}]}}}function pe(){se();const a=window.UniLingo,e=a.lang()==="pt",t=j(),r=O(),g=Object.keys(t.methodsByDay[r]||{}).filter(h=>t.methodsByDay[r][h]).length,o=[["methods",e?"1 · 8 Métodos":"1 · 8 Methods"],["legend",e?"2 · Lenda 60s":"2 · 60s Legend"],["ops",e?"3 · Operações":"3 · Field Ops"],["shadow",e?"4 · Shadow & Ejetivos":"4 · Shadow & Ejectives"],["debrief",e?"5 · Debriefing":"5 · Debrief Log"]];return`
<section class="lhero tc-hero">
<div class="lhero-in">
<div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa" width="68" height="68"></div>
<div style="flex:1">
<div class="lhero-meta">
<a class="back-lnk" href="#inicio">${e?"← Início":"← Home"}</a>
<span class="done-pill">⚡ ${g}/8 ${e?"hoje":"today"}</span>
${t.amharicDays[r]?`<span class="done-pill" style="background:#fff;color:#0b6b45">🇪🇹 ${e?"Dia 100% Amárico ATIVO":"Amharic-Only Day ON"}</span>`:""}
</div>
<h1>Tradecraft</h1>
<p>${e?"Protocolos reais de imersão, lenda de 60 segundos, ensaio de campo, shadowing, ouvido para ejetivos e diário de debriefing.":"Real immersion protocols, 60-second personal legend, field-op roleplay, shadowing, ejective ear trainer, and after-action debrief log."}</p>
</div>
</div>
</section>
<div class="ltabs" role="tablist" id="tc-tabs">
${o.map(([h,c])=>`<button class="ltab" type="button" data-tctab="${h}" aria-pressed="${M===h}">${a.esc(c)}</button>`).join("")}
</div>
<div id="tc-body"></div>`}function T(a,e){const t=e.lang()==="pt",r=e.WAVE2&&e.WAVE2.intel_tradecraft||{},g=r.eight_methods||[],o=r.ulpan_challenge||{},h=j(),c=O(),d=h.methodsByDay[c]||{},x=g.filter((s,f)=>d[f]).length,i=!!h.amharicDays[c],m=Object.values(h.amharicDays).filter(Boolean).length,v=h.immersionMin[c]||0,$=Math.min(100,Math.round(v/30*100)),n=o.safety_phrase||{id:"sh03",am:"በእንግሊዝኛ ልናገር?",tr:"be-in-gli-zi-nya lin-na-ger?",pt:"Posso falar em inglês?",en:"May I say it in English?"},w=t?o.rules_pt||[]:o.rules_en||[];a.innerHTML=`
${e.coach(t?"<b>Anbessa diz:</b> Fluência não nasce só de ler gramática — nasce de disciplina diária de campo. Marque os métodos que você praticar hoje!":"<b>Anbessa says:</b> Fluency isn't built from grammar books alone — it's built by daily field habits. Tick off every method you practice today!","sh03")}
<div class="tc-ulpan">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
<div>
<h3 style="margin:0 0 4px">${e.esc(t?o.title_pt||"Desafio · Dia 100% Amárico":o.title_en||"Amharic-Only Challenge")}</h3>
<p class="small mut" style="margin:0">${t?"Ative o modo imersão hoje e registre seus minutos de amárico vivo.":"Toggle immersion mode today and log your live Amharic minutes."}</p>
</div>
<button class="tc-toggle" type="button" id="tc-amday" aria-pressed="${i}">
<span>${i?"✅":"🎯"}</span>
<span>${i?t?"Dia 100% Amárico: ATIVO":"Amharic-Only Day: ON":t?"Ativar Dia 100% Amárico":"Start Amharic-Only Day"}</span>
</button>
</div>
<div class="tc-stat-row">
<span class="pill">🗓 ${t?"Dias de imersão completos:":"Immersion days logged:"} <b>${m}</b></span>
<span class="pill">⏱ ${t?"Imersão hoje:":"Today's immersion:"} <b>${v} / 30 min</b></span>
<button class="ib" type="button" data-addmin="5">+5 min</button>
<button class="ib" type="button" data-addmin="15">+15 min</button>
<button class="ib" type="button" data-addmin="30">+30 min</button>
${v>0?`<button class="ib" type="button" id="tc-min-reset">${t?"Zerar":"Reset"}</button>`:""}
</div>
<div class="prog" style="margin-top:10px"><i style="width:${Math.max($,v?6:0)}%"></i></div>
<div class="box" style="margin:12px 0 8px;background:var(--bg)">
<div class="small mut" style="font-weight:800;text-transform:uppercase">${t?"Frase de segurança (regra dos 10 segundos)":"Safety phrase (10-second rule)"}</div>
<div class="am" style="font-size:26px;margin:4px 0">${n.am}</div>
<div class="small"><b>${e.esc(n.tr)}</b> · ${e.esc(t?n.pt:n.en)}</div>
${e.ctl({id:n.id,am:n.am},!0)}
</div>
<ul class="small" style="margin:8px 0 0;padding-left:20px">${w.map(s=>`<li>${e.esc(s)}</li>`).join("")}</ul>
</div>
<div class="sechead" style="justify-content:space-between">
<h2 style="margin:12px 0 4px">${t?"Os 8 Métodos de Treinamento":"The 8 Training Methods"}</h2>
<span class="pill">${x} / ${g.length} ${t?"concluídos hoje":"done today"}</span>
</div>
<div class="prog" style="margin-bottom:10px"><i style="width:${g.length?Math.round(x/g.length*100):0}%"></i></div>
<div class="tc-grid">
${g.map((s,f)=>{const b=!!d[f];return`
<div class="tc-card ${b?"done":""}">
<div class="tc-head">
<div style="display:flex;gap:10px;align-items:center">
<span class="tc-num">${s.num}</span>
<div>
<span class="tag cat" style="margin-bottom:4px">${e.esc(s.origin)}</span>
<h3 class="tc-title">${e.esc(t?s.title_pt:s.title_en)}</h3>
</div>
</div>
</div>
<p class="small" style="margin:0">${e.esc(t?s.desc_pt:s.desc_en)}</p>
<div class="tc-drill"><b>${t?"Treino:":"Drill:"}</b> ${e.esc(t?s.drill_pt:s.drill_en)}</div>
<label class="tc-chk-row">
<input type="checkbox" data-mchk="${f}" ${b?"checked":""}>
<span>${b?t?"Praticado hoje!":"Practiced today!":t?"Marcar como praticado hoje (+3 XP)":"Mark practiced today (+3 XP)"}</span>
</label>
</div>`}).join("")}
</div>`;const l=a.querySelector("#tc-amday");l&&(l.onclick=()=>{const s=j(),f=!s.amharicDays[c];s.amharicDays[c]=f,f&&!s.xpAwarded["amday_"+c]&&(s.xpAwarded["amday_"+c]=!0,e.gain(10),e.toast(t?"🇪🇹 Dia 100% Amárico ativado! +10 XP":"🇪🇹 Amharic-Only Day ON! +10 XP")),E(s),T(a,e)}),a.querySelectorAll("[data-addmin]").forEach(s=>{s.onclick=()=>{const f=parseInt(s.dataset.addmin,10)||5,b=j(),A=b.immersionMin[c]||0;b.immersionMin[c]=A+f,A<30&&b.immersionMin[c]>=30&&!b.xpAwarded["imm30_"+c]&&(b.xpAwarded["imm30_"+c]=!0,e.gain(10),e.toast(t?"Meta de 30 min de imersão atingida! +10 XP":"30-min immersion goal reached! +10 XP")),E(b),T(a,e)}});const u=a.querySelector("#tc-min-reset");u&&(u.onclick=()=>{const s=j();s.immersionMin[c]=0,E(s),T(a,e)}),a.querySelectorAll("[data-mchk]").forEach(s=>{s.onchange=()=>{const f=s.dataset.mchk,b=j();b.methodsByDay[c]=b.methodsByDay[c]||{},b.methodsByDay[c][f]=s.checked,s.checked&&!b.xpAwarded["m_"+c+"_"+f]&&(b.xpAwarded["m_"+c+"_"+f]=!0,e.gain(3),e.toast(t?"Método praticado! +3 XP":"Method practiced! +3 XP")),E(b),T(a,e)}})}function me(a,e){C();const t=e.lang()==="pt",r=e.WAVE2&&e.WAVE2.intel_tradecraft&&e.WAVE2.intel_tradecraft.legend_builder||{},g=r.lines||[];let o=j(),h=!1,c=60,d=!1;const x=l=>{const u=(o.legend.name||F()||"").trim(),s=u||(t?"Seu Nome":"Your Name"),f=(o.legend.country||(t?"Brasil":"Brazil")).trim()||(t?"Brasil":"Brazil"),b=ce(o.legend.months);let A=l.template_am,k=l.tr,S=t?l.pt:l.en;return l.slot==="NAME"?(A=A.replace("[___]",u?oe(u):"…"),k=k.replace("[___]",s),S=S.replace("[___]",s)):l.slot==="COUNTRY"?(A=A.replace("[___]",le(f)),k=k.replace("[___]",f),S=S.replace("[___]",f)):l.slot==="MONTHS"&&(A=A.replace("[___]",b.am),k=k.replace("[___]",b.tr),S=S.replace("[___]",String(b.num))),{am:A,tr:k,trText:S}},i=()=>{const l=a.querySelector("#tc-leg-lines");l&&(l.innerHTML=g.map((u,s)=>{const f=x(u);return`
<div class="tc-legend-line" data-lg="${u.id}">
<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
<span class="tag cat">${s+1}/8${u.slot?" · "+u.slot:""}</span>
${h?`<button class="ib" type="button" data-peek="${s}" style="min-height:34px;padding:4px 10px">${t?"Espiar":"Peek"}</button>`:""}
</div>
<div class="${h?"tc-blur":""}" data-blur="${s}">
<div class="am">${e.esc(f.am)}</div>
<div class="tr" style="font-weight:700;color:var(--gd)">${e.esc(f.tr)}</div>
</div>
<div class="small" style="margin-top:4px"><b>${e.esc(f.trText)}</b></div>
${e.ctl({id:u.id,am:f.am},!0)}
</div>`}).join(""),l.querySelectorAll("[data-peek]").forEach(u=>{u.onclick=()=>{const s=l.querySelector(`[data-blur="${u.dataset.peek}"]`);s&&s.classList.toggle("revealed")}}))};a.innerHTML=`
${e.coach(t?"<b>Anbessa diz:</b> Personalize sua história de 60 segundos abaixo. Ouça cada linha, depois ative o modo <b>Memorizado!</b> para recitar sem ler!":"<b>Anbessa says:</b> Personalize your 60-second personal story below. Shadow every line, then switch on <b>Memorised!</b> mode to recite cold!","lg01")}
<div class="tc-form">
<div class="tc-field">
<label for="tc-name">${t?"Seu Nome":"Your Name"}</label>
<input id="tc-name" type="text" value="${e.esc(o.legend.name)}" placeholder="${t?"Seu Nome":"Your Name"}">
</div>
<div class="tc-field">
<label for="tc-country">${t?"País de Origem":"Home Country"}</label>
<input id="tc-country" type="text" value="${e.esc(o.legend.country)}" placeholder="${t?"Brasil":"Brazil"}">
</div>
<div class="tc-field">
<label for="tc-months">${t?"Meses na Etiópia":"Months in Ethiopia"}</label>
<input id="tc-months" type="number" min="1" max="120" value="${e.esc(o.legend.months)}">
</div>
</div>
<div class="tc-timer-box">
<div class="tc-clock" id="tc-leg-clock">01:00</div>
<div style="display:flex;flex-wrap:wrap;gap:8px;flex:1">
<button class="btn" type="button" id="tc-leg-start">${t?"▶ Cronômetro 60s":"▶ 60s Timer"}</button>
<button class="btn o" type="button" id="tc-leg-reset">${t?"↺ Reiniciar":"↺ Reset"}</button>
<button class="btn y" type="button" id="tc-leg-playall">${t?"🔊 Ouvir Todas (8)":"🔊 Play All (8)"}</button>
<button class="tc-toggle" type="button" id="tc-leg-mem" aria-pressed="false">🧠 ${t?"Modo Memorizado!":"Memorised! Test"}</button>
</div>
</div>
<p class="small mut">${e.esc(t?r.tip_pt:r.tip_en)}</p>
<div id="tc-leg-lines"></div>
<div class="box" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between">
<span class="small"><b>${t?"Recitou as 8 frases em menos de 60 segundos?":"Recited all 8 lines under 60 seconds?"}</b></span>
<button class="btn y" type="button" id="tc-leg-done">🏆 ${t?"Recitei de cor! (+15 XP)":"Recited from memory! (+15 XP)"}</button>
</div>`,i();const m=()=>{o.legend.name=a.querySelector("#tc-name").value,o.legend.country=a.querySelector("#tc-country").value,o.legend.months=parseInt(a.querySelector("#tc-months").value,10)||1,E(o),i()};a.querySelector("#tc-name").oninput=m,a.querySelector("#tc-country").oninput=m,a.querySelector("#tc-months").oninput=m;const v=a.querySelector("#tc-leg-mem");v.onclick=()=>{h=!h,v.setAttribute("aria-pressed",String(h)),i()};const $=a.querySelector("#tc-leg-clock"),n=a.querySelector("#tc-leg-start"),w=l=>String(Math.floor(l/60)).padStart(2,"0")+":"+String(l%60).padStart(2,"0");n.onclick=()=>{if(d){clearInterval(q),q=null,d=!1,n.textContent=t?"▶ Continuar":"▶ Resume";return}c<=0&&(c=60),d=!0,n.textContent=t?"⏸ Pausar":"⏸ Pause",q=setInterval(()=>{if(!document.body.contains($)){C();return}c--,$.textContent=w(Math.max(0,c)),c<=0&&(clearInterval(q),q=null,d=!1,n.textContent=t?"▶ Cronômetro 60s":"▶ 60s Timer",e.toast(t?"Tempo esgotado! 60 segundos completos.":"Time's up! 60 seconds complete."))},1e3)},a.querySelector("#tc-leg-reset").onclick=()=>{clearInterval(q),q=null,d=!1,c=60,$.textContent="01:00",n.textContent=t?"▶ Cronômetro 60s":"▶ 60s Timer"},a.querySelector("#tc-leg-playall").onclick=async()=>{const z=legRun=(legRun||0)+1;for(const l of g){const u=a.querySelector(`[data-lg="${l.id}"]`);if(!u||!document.body.contains(u))break;a.querySelectorAll(".tc-legend-line.speaking").forEach(s=>s.classList.remove("speaking")),u.classList.add("speaking"),u.scrollIntoView({block:"nearest",behavior:"smooth"});if(!await e.play(l.id,!1,1))break}z===legRun&&a.querySelectorAll(".tc-legend-line.speaking").forEach(l=>l.classList.remove("speaking"))},a.querySelector("#tc-leg-done").onclick=()=>{e.gain(15),e.toast(t?"አንበሳ! Lenda de 60s dominada! +15 XP":"አንበሳ! 60s Legend mastered! +15 XP")}}function ue(a,e){const t=e.lang()==="pt",r=e.WAVE2&&e.WAVE2.intel_tradecraft&&e.WAVE2.intel_tradecraft.field_ops||[],g=de();let o=r[0]?r[0].id:"op01";const h=()=>{const c=j(),d=r.find(n=>n.id===o)||r[0];if(!d)return;const x=g[d.id];let i=0,m=0;a.innerHTML=`
${e.coach(t?"<b>Anbessa diz:</b> Ensaie a operação antes de ir para a rua ou para a igreja! Ouça o áudio completo e depois treine turno por turno.":"<b>Anbessa says:</b> Rehearse the op before stepping into the street or church! Listen to the briefing, then run the stepped roleplay.",d.id)}
<div class="tc-op-tabs">
${r.map((n,w)=>`<button class="ftag" type="button" data-op="${n.id}" aria-pressed="${n.id===o}">${c.opsDone[n.id]?"✅ ":""}${w+1}. ${e.esc(t?n.title_pt.replace(/^Op \d+\s*·\s*/,""):n.title_en.replace(/^Op \d+\s*·\s*/,""))}</button>`).join("")}
</div>
<div class="tc-card" style="margin-bottom:14px">
<div class="badges">
<span class="tag">${e.esc(t?d.title_pt:d.title_en)}</span>
${c.opsDone[d.id]?`<span class="tag cat">✓ ${t?"Ensaiado":"Rehearsed"}</span>`:""}
</div>
<p class="small" style="margin:2px 0"><b>${t?"Objetivo:":"Goal:"}</b> ${e.esc(t?d.goal_pt:d.goal_en)}</p>
<div class="am" style="font-size:clamp(22px,3.2vw,28px)">${d.am}</div>
<div class="tr" style="font-weight:700;color:var(--gd)">${e.esc(d.tr)}</div>
<div class="small" style="margin-top:2px">${e.esc(t?d.pt:d.en)}</div>
<div class="tc-drill"><b>${e.esc(t?d.exit_line_pt:d.exit_line_en)}</b></div>
${e.ctl({id:d.id,am:d.am},!1)}
</div>
<div class="box" id="tc-op-sim"></div>`,a.querySelectorAll("[data-op]").forEach(n=>{n.onclick=()=>{o=n.dataset.op,h()}});const v=a.querySelector("#tc-op-sim"),$=()=>{if(!x||!x.turns)return;if(i>=x.turns.length){const s=j();s.opsDone[d.id]=!0,E(s),e.gain(5),v.innerHTML=`
<div class="tip" style="margin:0">
<h3 style="margin:0 0 6px">🏆 ${t?"Operação Ensaiada com Sucesso! (+5 XP)":"Field Op Rehearsed! (+5 XP)"}</h3>
<p class="small" style="margin:0 0 10px">${t?`Você acertou ${m} de ${x.turns.length} turnos no primeiro toque.`:`You nailed ${m} of ${x.turns.length} turns on the first try.`}</p>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button class="btn" type="button" id="tc-op-retry">${t?"Ensaiar Novamente":"Rehearse Again"}</button>
<button class="btn y" type="button" id="tc-op-next">${t?"Próxima Operação →":"Next Field Op →"}</button>
</div>
</div>`,v.querySelector("#tc-op-retry").onclick=()=>{i=0,m=0,$()},v.querySelector("#tc-op-next").onclick=()=>{const f=r.findIndex(b=>b.id===o);o=r[(f+1)%r.length].id,h()};return}const n=x.turns[i],w=e.sh(n.opts);let l=!0,u=!1;v.innerHTML=`
<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
<span class="tag cat">${e.esc(t?x.scene_pt:x.scene_en)}</span>
<span class="small mut"><b>${t?"Turno":"Turn"} ${i+1} / ${x.turns.length}</b></span>
</div>
${x.landmark_pt?`<div class="small mut" style="background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:8px 11px;margin-bottom:10px">${e.esc(t?x.landmark_pt:x.landmark_en)}</div>`:""}
<div class="chat" style="margin-bottom:12px">
<div class="msg A">
<div class="who">${t?"Pessoa local diz:":"Local says:"}</div>
<div class="am">${n.partner_am}</div>
<div class="small"><b>${e.esc(n.partner_tr)}</b></div>
<div class="small mut">${e.esc(t?n.partner_pt:n.partner_en)}</div>
${n.partner_id?e.ctl({id:n.partner_id,am:n.partner_am},!0):`<p class="mut small">${t?"Gravação pendente.":"Recording pending."}</p>`}
</div>
</div>
<p style="margin:6px 0"><b>${e.esc(t?n.q_pt:n.q_en)}</b></p>
<div class="opts">
${w.map((s,f)=>`
<button class="opt" type="button" data-oi="${f}">
<div class="am">${s.am}</div>
<div class="small" style="color:var(--gd)">${e.esc(s.tr)}</div>
<div class="small mut">${e.esc(t?s.pt:s.en)}</div>
</button>`).join("")}
</div>
<div class="fb" id="tc-op-fb" aria-live="polite"></div>`,v.querySelectorAll("[data-oi]").forEach(s=>{s.onclick=()=>{if(u)return;const f=w[+s.dataset.oi],b=v.querySelector("#tc-op-fb");f.ok?(u=!0,s.classList.add("ok"),l&&m++,e.feedback&&e.feedback(!0,{el:s}),b.innerHTML=`<span style="color:var(--gd)">✓ ${t?"Perfeito! Resposta natural e acolhedora.":"Spot on! Natural and warm response."}</span> <button class="btn" type="button" id="tc-turn-next">${t?"Próximo Turno →":"Next Turn →"}</button>`,b.querySelector("#tc-turn-next").onclick=()=>{i++,$()}):(l=!1,s.classList.add("no"),e.feedback&&e.feedback(!1,{el:s}),b.innerHTML=`<span style="color:var(--red)">${t?"Essa não encaixa na situação. Tente outra resposta!":"That doesn't fit this moment. Try another reply!"}</span>`)}})};$()};h()}function ge(a,e){C();const t=e.lang()==="pt",r=e.WAVE2&&e.WAVE2.intel_tradecraft||{},g=r.shadowing_backchaining||{},o=g.shadowing_protocol||{},h=g.back_chaining||{},c=g.discourse_fillers&&g.discourse_fillers.items||[],d=r.ejective_minimal_pairs||[],x=o.check_phrase||{id:"sh01",am:"አነባበቤ ትክክል ነው?",tr:"a-ne-ba-be-be ti-ki-kil new?",pt:"A minha pronúncia está correta?",en:"Is my pronunciation right?"},i=h.example||{id:"sh02",am:"እንነጋገራለን",tr:"in-ne-ga-ge-ra-len",pt:"Nós conversaremos",en:"We will talk",chain:[]},m=t?o.steps_pt||[]:o.steps_en||[];let v=600,$=600,n=!1,w=0,l=0,u=e.sh(d),s="quiz";const f=p=>String(Math.floor(p/60)).padStart(2,"0")+":"+String(p%60).padStart(2,"0");a.innerHTML=`
${e.coach(t?"<b>Anbessa diz:</b> Faça 10 minutos de shadowing copiando o ritmo, monte verbos de trás para frente e afie o ouvido para os ejetivos!":"<b>Anbessa says:</b> Run 10 minutes of rhythm shadowing, back-chain long verbs, and train your ear to spot crisp Ethiopian ejectives!","sh01")}
<h2 style="margin-top:8px">🎧 ${t?"Protocolo de Shadowing (10 min)":"10-Minute Shadowing Protocol"}</h2>
<div class="tc-timer-box">
<div class="tc-clock" id="tc-sh-clock">10:00</div>
<div style="display:flex;flex-wrap:wrap;gap:8px;flex:1">
<button class="btn" type="button" id="tc-sh-start">${t?"▶ Iniciar 10 min":"▶ Start 10 min"}</button>
<button class="btn o" type="button" id="tc-sh-2m">${t?"⚡ Sprint 2 min":"⚡ 2-min Sprint"}</button>
<button class="btn o" type="button" id="tc-sh-reset">${t?"↺ Reiniciar":"↺ Reset"}</button>
</div>
</div>
<div class="prog" style="margin-bottom:12px"><i id="tc-sh-bar" style="width:0%"></i></div>
<div class="tc-grid-2">
<div class="tc-card">
<h3 style="margin:0">${t?"5 Passos do Shadowing":"5 Shadowing Steps"}</h3>
<ol class="small" style="margin:4px 0;padding-left:20px;line-height:1.55">
${m.map(p=>`<li>${e.esc(p.replace(/^\d+\.\s*/,""))}</li>`).join("")}
</ol>
<div class="ice-box" style="margin-top:auto">
<div class="ice-hd">${t?"Pergunta ao nativo ":"Ask a native speaker "}</div>
<div class="am">${x.am}</div>
<div class="tr">${e.esc(x.tr)}</div>
<div class="small">${e.esc(t?x.pt:x.en)}</div>
${e.ctl({id:x.id,am:x.am},!0)}
</div>
</div>
<div class="tc-card">
<h3 style="margin:0">${e.esc(t?h.title_pt:h.title_en)}</h3>
<p class="small mut" style="margin:0">${e.esc(t?h.desc_pt:h.desc_en)}</p>
<div style="margin:6px 0">
<div class="am" style="font-size:32px">${i.am}</div>
<div class="tr" style="font-weight:700;color:var(--gd)">${e.esc(i.tr)}</div>
<div class="small">${e.esc(t?i.pt:i.en)}</div>
${e.ctl({id:i.id,am:i.am},!0)}
</div>
<div class="small mut" style="font-weight:700">${t?"Toque em cada bloco de trás para frente:":"Tap each syllable step backward to forward:"}</div>
<div class="tc-chain" id="tc-chain">
${(i.chain||[]).map((p,I)=>`<button class="tc-chain-step ${I===0?"active":""}" type="button" data-ch="${I}">${e.esc(p)}</button>`).join("")}
</div>
</div>
</div>
<h2>💬 ${e.esc(t?g.discourse_fillers&&g.discourse_fillers.title_pt||"6 Conectores Nativos":g.discourse_fillers&&g.discourse_fillers.title_en||"6 Amharic Discourse Fillers")}</h2>
<div class="tc-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
${c.map((p,k)=>`
<div class="tc-card" style="padding:12px 14px">
<div class="am" style="font-size:28px">${p.am}</div>
<div class="tr" style="font-weight:700;color:var(--gd)">${e.esc(p.tr)}</div>
<div class="small">${e.esc(t?p.pt:p.en)}</div>
<div class="ctl" style="margin-top:6px">
${spk("tc-filler-"+(k+1),p.am,e)}
<a class="ib" href="https://translate.google.com/?sl=am&tl=${e.lang()}&text=${encodeURIComponent(p.am)}&op=translate" target="_blank" rel="noopener">↗ GT</a>
</div>
</div>`).join("")}
</div>
<div class="sechead" style="justify-content:space-between;margin-top:20px">
<h2>🎯 ${t?"Treinador de Ouvido · Ejetivos":"Ejective Ear Trainer"}</h2>
<div class="ftags" style="margin:0">
<button class="ftag" type="button" id="tc-ear-q" aria-pressed="true">${t?"Quiz de Ouvido":"Ear Quiz"}</button>
<button class="ftag" type="button" id="tc-ear-s" aria-pressed="false">${t?"Estudar os 6 Pares":"Study All 6 Pairs"}</button>
</div>
</div>
<div id="tc-ear-box"></div>`;const b=a.querySelector("#tc-sh-clock"),A=a.querySelector("#tc-sh-bar"),k=a.querySelector("#tc-sh-start"),S=()=>{b.textContent=f(Math.max(0,$));const p=v>0?Math.round((v-$)/v*100):0;A.style.width=p+"%"},K=()=>{if(n){clearInterval(_),_=null,n=!1,k.textContent=t?"▶ Continuar":"▶ Resume";return}$<=0&&($=v),n=!0,k.textContent=t?"⏸ Pausar":"⏸ Pause",_=setInterval(()=>{if(!document.body.contains(b)){C();return}$--,S(),$<=0&&(clearInterval(_),_=null,n=!1,k.textContent=t?"▶ Iniciar 10 min":"▶ Start 10 min",e.gain(10),e.toast(t?"Sessão de Shadowing concluída! +10 XP":"Shadowing session complete! +10 XP"))},1e3)};k.onclick=K,a.querySelector("#tc-sh-2m").onclick=()=>{clearInterval(_),_=null,n=!1,v=120,$=120,S(),K()},a.querySelector("#tc-sh-reset").onclick=()=>{clearInterval(_),_=null,n=!1,v=600,$=600,S(),k.textContent=t?"▶ Iniciar 10 min":"▶ Start 10 min"},a.querySelectorAll("[data-ch]").forEach(p=>{p.onclick=()=>{a.querySelectorAll("[data-ch]").forEach(I=>I.classList.remove("active")),p.classList.add("active"),+p.dataset.ch===(i.chain||[]).length-1&&e.play(i.id,!1,1)}}),a.querySelectorAll("[data-spk]").forEach(p=>{p.onclick=()=>G(p.dataset.spk,e)});const P=a.querySelector("#tc-ear-box"),Z=a.querySelector("#tc-ear-q"),U=a.querySelector("#tc-ear-s"),L=()=>{if(Z.setAttribute("aria-pressed",String(s==="quiz")),U.setAttribute("aria-pressed",String(s==="study")),s==="study"){P.innerHTML=`<div class="tc-grid-2">${d.map(y=>`
<div class="tc-card">
<div class="badges"><span class="tag">${e.esc(y.contrast)}</span></div>
<div class="tc-pair-row">
<div class="tc-pair-side">
<div class="small mut">${t?"Simples":"Plain"}</div>
<div class="am">${y.plain_am}</div>
<div class="small"><b>${e.esc(y.plain_tr)}</b> · ${e.esc(t?y.plain_pt:y.plain_en)}</div>
</div>
<div class="tc-pair-side ej">
<div class="small mut" style="color:var(--gold-ink)">${t?"Ejetivo / Contraste":"Ejective / Contrast"}</div>
<div class="am">${y.ejective_am}</div>
<div class="small"><b>${e.esc(y.ejective_tr)}</b> · ${e.esc(t?y.ejective_pt:y.ejective_en)}</div>
</div>
</div>
<div class="tc-drill">${e.esc(t?y.cue_pt:y.cue_en)}</div>
${e.ctl({id:y.id,am:y.tts},!0)}
</div>`).join("")}</div>`;return}if(w>=u.length){const y=j();l>y.earBest&&(y.earBest=l,E(y)),window.UniLingoRewards&&window.UniLingoRewards.onComplete&&window.UniLingoRewards.onComplete({score:l,total:u.length}),P.innerHTML=`
<div class="tip">
<h3 style="margin:0 0 6px">🎯 ${t?`Treino Concluído: ${l} / ${u.length}`:`Ear Training Complete: ${l} / ${u.length}`}</h3>
<p class="small" style="margin:0 0 10px">${t?"Recorde pessoal:":"Personal best:"} <b>${y.earBest}/${d.length}</b></p>
<button class="btn" type="button" id="tc-ear-again">${t?"Jogar de Novo":"Play Again"}</button>
</div>`,P.querySelector("#tc-ear-again").onclick=()=>{u=e.sh(d),w=0,l=0,L()};return}const p=u[w],I=e.sh(d.filter(y=>y.id!==p.id)).slice(0,3),R=e.sh([p,...I]);let ee=!1;P.innerHTML=`
<div class="q">
<div class="qn">${t?"Par mínimo":"Minimal pair"} ${w+1} / ${u.length} · ${t?"Placar":"Score"}: ${l}</div>
<div class="qp">${t?"Ouça o áudio e escolha qual contraste de sons você ouviu:":"Listen to the audio and pick which sound contrast you heard:"}</div>
${e.ctl({id:p.id,am:p.tts},!0)}
<div class="opts">
${R.map((y,te)=>`
<button class="opt" type="button" data-ec="${te}">
<div style="font-weight:800">${e.esc(y.contrast)}</div>
<div class="small mut"><span class="am" style="font-size:18px">${y.plain_am}</span> · <span class="am" style="font-size:18px">${y.ejective_am}</span></div>
</button>`).join("")}
</div>
<div class="fb" id="tc-ear-fb" aria-live="polite"></div>
</div>`,P.querySelectorAll("[data-ec]").forEach(y=>{y.onclick=()=>{if(ee)return;ee=!0;const z=R[+y.dataset.ec].id===p.id;if(y.classList.add(z?"ok":"no"),z)l++,e.gain(3),e.feedback&&e.feedback(!0,{id:p.id,xp:3,el:y});else{const ve=R.findIndex(fe=>fe.id===p.id),ie=P.querySelector(`[data-ec="${ve}"]`);ie&&ie.classList.add("ok"),e.feedback&&e.feedback(!1,{id:p.id,el:y})}const ae=P.querySelector("#tc-ear-fb");ae.innerHTML=`
<div style="width:100%">
<div style="color:${z?"var(--gd)":"var(--red)"};margin-bottom:6px">${z?t?"✓ Ouvido afiado! +3 XP":"✓ Sharp ear! +3 XP":t?"Quase! Veja o par certo em verde.":"Close! Correct contrast highlighted in green."}</div>
<div class="tc-drill" style="margin-bottom:10px"><b>${e.esc(p.contrast)}:</b> ${e.esc(t?p.cue_pt:p.cue_en)}</div>
<button class="btn" type="button" id="tc-ear-next">${t?"Próximo →":"Next →"}</button>
</div>`,ae.querySelector("#tc-ear-next").onclick=()=>{w++,L()}}})};Z.onclick=()=>{s="quiz",L()},U.onclick=()=>{s="study",L()},L()}function Q(a,e){return e?["Sou missionário/pastor aprendendo amárico (nível iniciante-intermediário).",`Contexto de hoje (${a.date} · ${a.context}):`,`- O que tentei dizer e travei: ${a.tried||"(não informado)"}`,`- Palavras que ouvi e não entendi: ${a.missed||"(não informado)"}`,a.slips&&a.slips.length?`- Pontos de atenção: ${a.slips.join(", ")}`:"",`- 3 lacunas para treinar hoje à noite: ${a.drills||"(gerar 3 frases)"}`,"Por favor, me dê as frases naturais em amárico (Fidel + transliteração + pronúncia para brasileiro + formas pessoal, masculino, feminino e plural) e 3 mini-diálogos curtos para eu praticar em voz alta."].filter(Boolean).join(`
`):["I am a missionary/pastor learning Amharic (beginner-intermediate).",`Today's contact debrief (${a.date} · ${a.context}):`,`- What I tried to say & got stuck on: ${a.tried||"(none)"}`,`- Words I heard from natives & missed: ${a.missed||"(none)"}`,a.slips&&a.slips.length?`- Slip areas: ${a.slips.join(", ")}`:"",`- 3 gaps to drill aloud tonight: ${a.drills||"(suggest 3 lines)"}`,"Please give me natural Addis Ababa Amharic lines (Fidel + transliteration + pronunciation + personal, male, female, and plural forms) and 3 short roleplay drills to practice aloud."].filter(Boolean).join(`
`)}function Y(a,e,t){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(a).then(()=>e.toast(t)).catch(()=>J(a,e,t)):J(a,e,t)}function J(a,e,t){const r=document.createElement("textarea");r.value=a,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();try{document.execCommand("copy"),e.toast(t)}catch{e.toast("Copy failed")}document.body.removeChild(r)}function H(a,e){const t=e.lang()==="pt",r=e.WAVE2&&e.WAVE2.intel_tradecraft&&e.WAVE2.intel_tradecraft.debrief_prompts||{},g=r.prompts||[],o=r.recovery_engine||[],h=D(),c=t?["Igreja (Piassa / Adwa)","Bole / Aeroporto","Bishoftu & Adama","Hawassa (Lago)","Arba Minch (40 Fontes)","Mercato / Mercado","Outro"]:["Church (Piassa / Adwa)","Bole / Airport","Bishoftu & Adama","Hawassa (Lakeside)","Arba Minch (40 Springs)","Mercato / Market","Other"],d=t?["Gênero (m/f)","Plural (እናንተ)","Verbo no final (SOV)","Ejetivos (ጠ/ቀ/ጸ/ጨ)"]:["Gender (m/f)","Plural (inante)","Verb-final (SOV)","Ejectives (t'/q'/ts'/ch')"];a.innerHTML=`
${e.coach(t?"<b>Anbessa diz:</b> Todo agente de campo faz debriefing no mesmo dia. Registre onde você travou hoje e copie o prompt pronto para treinar essas lacunas exatas!":"<b>Anbessa says:</b> Every field officer debriefs the same day. Log where you got stuck today and copy a ready practice prompt for those exact gaps!","k04")}

<div class="box">
  <h2 style="margin:0 0 8px">📋 ${e.esc(t?r.title_pt||"Diário de Debriefing":r.title_en||"After-Action Debrief Log")}</h2>
  <details style="margin-bottom:10px">
    <summary class="small mut" style="cursor:pointer;font-weight:700">${t?"Ver as 5 perguntas do AAR (After-Action Review)":"View the 5 AAR guiding questions"}</summary>
    <ul class="small" style="margin:6px 0 0;padding-left:20px">${g.map(i=>`<li>${e.esc(t?i.pt:i.en)}</li>`).join("")}</ul>
  </details>

  <div class="tc-form" style="margin:8px 0;padding:12px;border:1.5px solid var(--line)">
    <div class="tc-field">
      <label for="tc-db-ctx">${t?"1. Onde foi o contato real?":"1. Where was today's contact?"}</label>
      <select id="tc-db-ctx">${c.map(i=>`<option value="${e.esc(i)}">${e.esc(i)}</option>`).join("")}</select>
    </div>
    <div class="tc-field">
      <label for="tc-db-tried">${t?"2. O que tentei dizer e travei?":"2. What did I try to say & get stuck on?"}</label>
      <textarea id="tc-db-tried" placeholder="${t?"Ex.: Queria perguntar há quanto tempo ela mora em Bole...":"E.g. Wanted to ask how long they have lived in Bole..."}"></textarea>
    </div>
    <div class="tc-field">
      <label for="tc-db-missed">${t?"3. Palavras que ouvi e não entendi":"3. Words I heard & didn't recognize"}</label>
      <textarea id="tc-db-missed" placeholder="${t?"Ex.: Ouvi 'yelem' e 'beqa' no mercado...":"E.g. Heard 'yelem' and 'beqa' at the market..."}"></textarea>
    </div>
    <div class="tc-field">
      <label for="tc-db-drills">${t?"4. 3 lacunas para treinar hoje à noite":"4. 3 gaps to drill aloud tonight"}</label>
      <input id="tc-db-drills" type="text" placeholder="${t?"Ex.: pedir recibo, orar pela família, perguntar o bairro":"E.g. ask for receipt, pray for family, ask neighbourhood"}">
    </div>
  </div>

  <div class="tc-chips" style="margin:8px 0 12px">
    ${d.map((i,m)=>`<label class="ftag" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" data-slip="${e.esc(i)}" id="tc-sl-${m}"><span>${e.esc(i)}</span></label>`).join("")}
  </div>

  <div style="display:flex;flex-wrap:wrap;gap:10px">
    <button class="btn" type="button" id="tc-db-save">💾 ${t?"Salvar Debrief (+5 XP)":"Save Debrief (+5 XP)"}</button>
    <button class="btn y" type="button" id="tc-db-copy-cur">📋 ${t?"Copiar Prompt de Treino":"Copy Practice Prompt"}</button>
  </div>
</div>

<h2>🗂 ${t?`Registros Salvos (${h.length})`:`Saved Debriefs (${h.length})`}</h2>
${h.length?h.map((i,m)=>`
<div class="tc-debrief-item">
<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
<div><span class="tag cat">${e.esc(i.date)}</span> <span class="tag era">${e.esc(i.context)}</span></div>
<div style="display:flex;gap:6px">
<button class="ib p" type="button" data-dbcopy="${m}">📋 ${t?"Copiar Prompt":"Copy Prompt"}</button>
<button class="ib" type="button" data-dbdel="${m}" aria-label="${t?"Apagar":"Delete"}">🗑</button>
</div>
</div>
${i.tried?`<p class="small" style="margin:8px 0 4px"><b>${t?"Tentei dizer:":"Tried to say:"}</b> ${e.esc(i.tried)}</p>`:""}
${i.missed?`<p class="small" style="margin:4px 0"><b>${t?"Palavras perdidas:":"Missed words:"}</b> ${e.esc(i.missed)}</p>`:""}
${i.drills?`<p class="small" style="margin:4px 0"><b>${t?"Treinar hoje:":"Drill tonight:"}</b> ${e.esc(i.drills)}</p>`:""}
${i.slips&&i.slips.length?`<div class="tc-chips">${i.slips.map(v=>`<span class="pill">${e.esc(v)}</span>`).join("")}</div>`:""}
</div>`).join(""):`<p class="mut small">${t?"Nenhum debriefing salvo ainda. Registre seu primeiro contato real acima!":"No debriefs logged yet. Record your first real Amharic contact above!"}</p>`}

<h2>🛡 ${t?"6 Frases de Recuperação (Nunca Trave em Campo)":"6 Recovery Phrases (Never Freeze in the Field)"}</h2>
<div class="tc-grid">
  ${o.map((i,m)=>{const v=m===0?"k04":m===1?"k09":null;return`
<div class="tc-card" style="padding:14px">
<div class="am" style="font-size:24px">${i.am}</div>
<div class="tr" style="font-weight:700;color:var(--gd)">${e.esc(i.tr)}</div>
<div class="small"><b>${e.esc(t?i.pt:i.en)}</b></div>
${v&&e.BY&&e.BY[v]?e.ctl({id:v,am:i.am},!0):`<div class="ctl">${spk("tc-recovery-"+(m+1),i.am,e)}<a class="ib" href="https://translate.google.com/?sl=am&tl=${e.lang()}&text=${encodeURIComponent(i.am)}&op=translate" target="_blank" rel="noopener">↗ GT</a></div>`}
</div>`}).join("")}
</div>`;const x=()=>{const i=Array.from(a.querySelectorAll("[data-slip]:checked")).map(m=>m.dataset.slip);return{id:Date.now(),date:O(),context:a.querySelector("#tc-db-ctx").value,tried:a.querySelector("#tc-db-tried").value.trim(),missed:a.querySelector("#tc-db-missed").value.trim(),drills:a.querySelector("#tc-db-drills").value.trim(),slips:i}};a.querySelector("#tc-db-save").onclick=()=>{const i=x();if(!i.tried&&!i.missed&&!i.drills){e.toast(t?"Escreva pelo menos uma frase ou palavra que você quer treinar!":"Write at least one line or word you want to drill!");return}const m=D();m.unshift(i),X(m),e.gain(5),e.toast(t?"Debrief salvo! +5 XP":"Debrief saved! +5 XP"),H(a,e)},a.querySelector("#tc-db-copy-cur").onclick=()=>{const i=x(),m=Q(i,t);Y(m,e,t?"Prompt de treino copiado!":"Practice prompt copied!")},a.querySelectorAll("[data-dbcopy]").forEach(i=>{i.onclick=()=>{const v=D()[+i.dataset.dbcopy];v&&Y(Q(v,t),e,t?"Prompt copiado para a área de transferência!":"Practice prompt copied to clipboard!")}}),a.querySelectorAll("[data-dbdel]").forEach(i=>{i.onclick=()=>{const m=D();m.splice(+i.dataset.dbdel,1),X(m),H(a,e)}}),a.querySelectorAll("[data-spk]").forEach(i=>{i.onclick=()=>G(i.dataset.spk,e)})}function N(a){const e=document.getElementById("tc-body");e&&(C(),M==="methods"?T(e,a):M==="legend"?me(e,a):M==="ops"?ue(e,a):M==="shadow"?ge(e,a):M==="debrief"?H(e,a):T(e,a))}function he(){const a=window.UniLingo;if(!a)return;const e=document.getElementById("tc-tabs");e&&e.querySelectorAll("[data-tctab]").forEach(t=>{t.onclick=()=>{M=t.dataset.tctab,e.querySelectorAll("[data-tctab]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.tctab===M))}),N(a)}}),N(a)}window.addEventListener("unilingo:account-changed",()=>{const a=window.UniLingo;a&&location.hash==="#tradecraft"&&document.getElementById("tc-body")&&N(a)}),window.UniLingoViews.tradecraft={render:pe,init:he}})();
