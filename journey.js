(()=>{
 const U=window.UniLingo;
 // Photo, city, lesson numbers, goal and contrast, prompt, repair and follow-up.
 const scenes=[
 ["addis","Addis Ababa",[1,2,32,3,4],"l04_2","l04_3",
 "A new neighbor greets you. Introduce yourself by name.","Um novo vizinho cumprimenta você. Apresente-se pelo nome.",
 "That gives your country. Listen for the name Samuel.","Isso indica o país. Escute o nome Samuel.",
 "Your neighbor repeats your name. Now replace Samuel with your own name.","O vizinho repete seu nome. Agora troque Samuel pelo seu nome."],
 ["bishoftu","Bishoftu · Adama",[5,6,7,8],"l07_3","l07_2",
 "A friend asks whether to wait at the bus stop. Say you’ll go together.","Um amigo pergunta se deve esperar no ponto. Diga que irão juntos.",
 "That says when you will go. Include your friend in the verb.","Isso indica quando você vai. Inclua o amigo no verbo.",
 "Your friend stays. Repeat the verb for ‘we’ as you board together.","Seu amigo espera. Repita o verbo na forma ‘nós’ ao embarcarem."],
 ["hawassa","Hawassa",[9,10,11,31,12],"l11_2","l11_3",
 "You know the service time. Ask a passerby for the church location.","Você já sabe o horário do culto. Pergunte a alguém onde fica a igreja.",
 "That asks when. Listen for የት, ‘where’.","Isso pergunta quando. Escute የት, ‘onde’.",
 "They point down the street. Ask again from memory, stressing ‘where’.","A pessoa aponta para a rua. Repita de memória, enfatizando ‘onde’."],
 ["arba","Arba Minch",[13,14,15],"l13_4","l13_5",
 "A fruit seller holds up a bunch of bananas. Ask the price in birr.","Um vendedor mostra um cacho de bananas. Pergunte o preço em birr.",
 "That quotes a price. You’re the customer, so ask how much.","Isso informa o preço. Como cliente, pergunte quanto custa.",
 "Switch roles. Give a sample price in birr, then ask about another item.","Troque de papel. Diga um preço em birr e pergunte sobre outro produto."],
 ["harar","Harar · Dire Dawa",[16,17,18],"l17_2","l17_5",
 "Friends have finished lunch. Invite them to share coffee.","Seus amigos terminaram o almoço. Convide-os para tomar café.",
 "That asks about fasting food. Listen for ቡና, coffee.","Isso pergunta sobre comida de jejum. Escute ቡና, café.",
 "They accept. Repeat the invitation as a host and pause for a reply.","Eles aceitam. Repita o convite como anfitrião e espere a resposta."],
 ["bahir","Bahir Dar",[19,20,33,21,22],"l19_4","l19_1",
 "Your minibus is approaching your stop. Tell the conductor you want to get off.","O micro-ônibus se aproxima do seu destino. Avise ao cobrador que quer descer.",
 "That asks the fare. Tell the conductor about your stop.","Isso pergunta a tarifa. Avise ao cobrador que quer descer.",
 "The conductor signals the driver. Try again over imaginary traffic noise.","O cobrador sinaliza ao motorista. Repita imaginando o barulho do trânsito."],
 ["gondar","Gondar",[23,24,25],"l24_3","l24_2",
 "A group of visitors has told you what worries them. Offer hope without asking another question.","Um grupo de visitantes contou o que os preocupa. Ofereça esperança sem fazer outra pergunta.",
 "They have already told you what worries them. Listen for ተስፋ, hope.","Eles já contaram o que os preocupa. Escute ተስፋ, esperança.",
 "The group pauses. Repeat gently, then give them space to speak.","O grupo faz uma pausa. Repita com calma e dê espaço para eles falarem."],
 ["lalibela","Lalibela",[26,27,28,29],"l26_1","l26_3",
 "At a Bible study, direct the group to Matthew 6, verse 33.","Em um estudo bíblico, oriente o grupo a abrir em Mateus 6, versículo 33.",
 "Those words are about prayer. Listen for the chapter and verse.","Essas palavras tratam de oração. Escute o capítulo e o versículo.",
 "People turn the pages. Pause after the chapter before saying the verse.","As pessoas viram as páginas. Pause após o capítulo antes de dizer o versículo."],
 ["aksum","Axum",[30],"l30_3","l30_4",
 "A guide shows you an unfamiliar object. Ask its Amharic name and check how you said it.","Um guia mostra um objeto desconhecido. Pergunte o nome em amárico e confira sua pronúncia.",
 "That asks to switch languages. Stay in Amharic and ask about the object.","Isso pede para mudar de idioma. Continue em amárico e pergunte sobre o objeto.",
 "The guide models the word. Echo it and ask for feedback again.","O guia pronuncia a palavra. Repita e peça outra avaliação."]
 ];
 function pack(i){
  const nums=scenes[i][2],items=nums.flatMap(n=>U.COURSE33_BY_NUM[n]?.items||[]);
  if(nums.includes(1))items.push(...U.DATA.letters,...U.DATA.vocab,...U.DATA.dialogue);
  if(nums.includes(31))items.push(...U.DATA.sayings);
  if(nums.includes(33))items.push(...U.DATA.icons_hist,...U.DATA.icons_now);
  return items.map(x=>x.id);
 }
 function due(){
  const {recall={},miss={}}=U.state;
  return [...new Set([...Object.keys(miss),...Object.keys(recall)])]
   .filter(id=>U.BY[id]?.am&&(recall[id]?.due||0)<=Date.now())
   .sort((a,b)=>(miss[b]||0)-(miss[a]||0)||(recall[a]?.due||0)-(recall[b]?.due||0));
 }
 function init(root){
  const lang=U.lang(),pt=lang==="pt",t=(en,br)=>pt?br:en,e=U.esc;
  let i=Math.max(0,scenes.findIndex(s=>s[2].includes(U.currentLesson())));
  const box=root.querySelector("#town");
  const get=q=>box.querySelector(q);
  const btn=(name,label,cls="ib")=>`<button type="button" class="${cls}" data-do="${name}">${label}</button>`;
  function show(){
   const s=scenes[i],queue=due();
   box.innerHTML=`<a href="#inicio">← ${t("Journey","Jornada")}</a>
   <div class="jlinks"><select aria-label="${t("City","Cidade")}">${scenes.map((x,j)=>`<option value="${j}" ${i===j?"selected":""}>${x[1]}</option>`).join("")}</select>
   ${btn("review",t("Review due","Revisar agora")+" · "+queue.length)}</div>
   <div class="town" style="--city:url('arrival-photos/${s[0]}.jpg')"><div>${i+1} / 9<h2>${s[1]}</h2>${s[5+Number(pt)]}</div></div>
   <section class="box" id="task" aria-live="polite"></section>
   <div class="jlinks">${btn("pack",t("Save city practice audio","Salvar áudios da cidade"))}<span role="status"></span></div>`;
   get("select").onchange=ev=>{i=Number(ev.target.value);show()};
   const review=get('[data-do="review"]');
   review.disabled=!queue.length;
   review.onclick=()=>{const batch=queue.slice(0,5);get(".town").hidden=true;review.disabled=true;
    const next=()=>batch.length?exercise(batch.shift(),null,next):show();next()};
   const download=get('[data-do="pack"]'),status=get('[role="status"]');
   download.onclick=async()=>{
    const ids=pack(i);download.disabled=true;status.textContent=t("Preparing…","Preparando…");
    try{
     if(!await window.UniLingoBoot.install())throw Error();
     const r=await window.UniLingoCacheAllAudio(({done,total})=>status.textContent=done+" / "+total,ids);
     if(r.unsupported||!r.total)throw Error();
     status.textContent=r.cached+" / "+r.total+" "+(r.cached===r.total?t("saved","salvos"):t("saved. Retry for missing clips.","salvos. Tente de novo."));
    }catch{status.textContent=t("Storage unavailable. Check connection and retry.","Sem armazenamento. Confira a conexão e tente de novo.")}
    finally{download.disabled=false}
   };
   exercise(s[3],s,()=>{i=(i+1)%scenes.length;show()});
  }
  function exercise(id,s,next){
   const task=get("#task"),x=U.BY[id],other=s?s[4]:scenes.find(c=>c[3]!==id&&U.BY[c[3]].am!==x.am)[3];
   const sound=btn("hear","▶ "+t("Listen","Ouvir"))+btn("slow",t("Slow","Devagar"));
   const hint=e((pt?x.ppt:x.pen)||x.tr||x.am);
   let helped=false;
   function draw(content,actions){
    task.innerHTML=content;
    task.querySelectorAll("button").forEach(b=>b.onclick=()=>{
     const k=b.dataset.do;
     if(k==="hear"||k==="slow")U.play(id,k==="slow",1,b);
     else actions[k]?.(b);
    });
   }
   const finish=()=>{
    if(!helped)U.hit(id);
    draw(`<h3 lang="am">${e(x.am)}</h3><p>${e(x[lang])}</p><p class="answer">${s?s[9+Number(pt)]:t("Say it once more without looking.","Repita sem olhar.")}</p>
    <div class="jlinks">${sound}${btn("next",s?t("Next city","Próxima cidade"):t("Continue","Continuar"),"btn y")}</div>`,{next});
   };
   function recall(){
    const words=x.am.trim().split(/\s+/);
    if(words.length===1)words.splice(0,1,...Array.from(x.am.trim()));
    if(words.length<2){finish();return}
    const choices=U.sh(words.map((w,j)=>btn("w"+j,e(w),"tile"))),actions={};
    let pos=0;
    words.forEach((w,j)=>actions["w"+j]=b=>{
     if(w!==words[pos]){helped=true;U.miss(id);get(".answer").textContent=t("Try next","Próxima palavra")+" · "+words[pos];return}
     b.disabled=true;pos++;get(".answer").textContent=words.slice(0,pos).join(" ");
     if(pos===words.length)finish();
    });
    draw(`<p>${t("Rebuild from memory","Reconstrua de memória")} · ${e(x[lang])}</p><div class="answer" lang="am">…</div><div class="jlinks" lang="am">${choices.join("")}</div><div class="jlinks">${sound}</div>`,actions);
   }
   function repeat(){
    draw(`<h3 lang="am">${e(x.am)}</h3>${e(x[lang])}<p>${t("Listen, then repeat aloud.","Ouça e repita em voz alta.")}</p>
    <details ${s&&!U.state.recall?.[id]?.step?"open":""}><summary>${t("Pronunciation","Pronúncia")}</summary>${hint}</details>
    <div class="jlinks">${sound}${btn("ready",t("Try from memory","Tentar de memória"),"btn y")}</div>`,{ready:recall});
   }
   const opts=U.sh([id,other]).map(k=>btn(k,`<span lang="am">${e(U.BY[k].am)}</span>`,"ib choice"));
   draw(`<h3>${s?t("What would you say?","O que você diria?"):t("Which phrase matches?","Qual frase corresponde?")}</h3>
    ${s?"":`<p>${e(x[lang])}</p>`}<div class="jlinks">${sound}</div>${opts.join("")}<div role="status" class="answer"></div>`,
    {[id]:repeat,[other]:b=>{b.disabled=true;helped=true;U.miss(id);get(".answer").textContent=s?s[7+Number(pt)]:U.BY[other][lang]+" · "+t("Listen again.","Ouça de novo.")}});
  }
  show();
 }
 window.UniLingoViews.journey={render:()=>'<div id="town"></div>',init};
})();
