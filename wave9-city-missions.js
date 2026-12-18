/* Nine optional listening, speaking and culture missions. Badge progress is per learner. */
(function () {
  "use strict";
  const U=window.UniLingo;
  if(!U)return;
  const missions=[
    [1,"Make a first introduction","Faça uma primeira apresentação","l04_2",
      ["Hello! My name is Samuel.","I come from Brazil.","I am learning Amharic."],
      ["Olá! Meu nome é Samuel.","Eu vim do Brasil.","Estou aprendendo amárico."],
      "culture-01-01",["Always start with a handshake.","Go straight to asking for a favor."],["Sempre comece com um aperto de mão.","Comece pedindo um favor."]],
    [2,"Arrange a trip together","Combine uma viagem em grupo","l07_3",
      ["We will go together.","I will go tomorrow.","I went to church."],
      ["Nós vamos juntos.","Eu vou amanhã.","Eu fui à igreja."],
      "culture-02-01",["Assume every Addis–Adama ride stops there.","Wait until Adama to ask where Bishoftu is."],["Presuma que todo transporte Adis–Adama para lá.","Espere chegar a Adama para perguntar onde fica Bishoftu."]],
    [3,"Find a meeting place","Encontre um ponto de encontro","l11_2",
      ["Where is the church?","When does the service start?","What is your name?"],
      ["Onde fica a igreja?","Quando começa o culto?","Qual é o seu nome?"],
      "culture-03-02",["It is a private railway platform.","It is a shop that sells tickets."],["É uma plataforma ferroviária particular.","É uma loja que vende ingressos."]],
    [4,"Check a price before paying","Confira o preço antes de pagar","l13_4",
      ["How many birr is this?","It is two hundred and fifty birr.","Where is the market?"],
      ["Quantos birrs custa isto?","São duzentos e cinquenta birrs.","Onde fica o mercado?"],
      "culture-04-01",["Assume there is only one lake nearby.","Tell the driver any stop by the water is fine."],["Presuma que só há um lago por perto.","Diga que qualquer parada junto à água serve."]],
    [5,"Accept an invitation with care","Aceite um convite com atenção","l17_2",
      ["Let's drink coffee!","Do you have fasting food?","Here is injera and shiro."],
      ["Vamos tomar café!","Tem comida de jejum?","Aqui estão a injera e o shiro."],
      "culture-05-07",["Accept without mentioning a dietary restriction.","Assume everyone follows the same diet."],["Aceite sem mencionar a restrição alimentar.","Presuma que todos seguem a mesma dieta."]],
    [6,"Check a ride before boarding","Confira o destino antes de embarcar","l19_3",
      ["Does it go to Bole?","How much is it?","I'm getting off here."],
      ["Vai para Bole?","Quanto custa?","Desço aqui."],
      "culture-06-02",["Treat the name of the lake as an exact address.","Wait until you arrive to ask where to meet."],["Trate o nome do lago como um endereço exato.","Espere chegar para perguntar onde se encontrar."]],
    [7,"Offer encouragement","Ofereça encorajamento","l24_3",
      ["Do not be afraid; there is hope.","God is faithful.","How can I help you?"],
      ["Não tenham medo; há esperança.","Deus é fiel.","Como posso ajudar você?"],
      "culture-07-02",["Assume any entrance will be close enough.","Tell everyone to meet wherever they arrive."],["Presuma que qualquer entrada fica perto.","Diga que cada pessoa pode esperar onde chegar."]],
    [8,"Follow a reading cue","Acompanhe uma instrução de leitura","l26_1",
      ["Open your Bibles; Matthew chapter 6, verse 33.","Let us pray.","May the Lord bless you."],
      ["Abram suas Bíblias; Mateus capítulo 6, versículo 33.","Vamos orar.","Que o Senhor abençoe vocês."],
      "culture-08-02",["Walk straight in and stand near the speaker.","Assume historic churches are no longer used for worship."],["Entre direto e fique perto de quem está falando.","Presuma que igrejas históricas não são mais usadas para culto."]],
    [9,"Ask whether you said it correctly","Pergunte se você falou corretamente","l30_3",
      ["What is this called in Amharic? Did I say it correctly?","May I say it in English?","Today we will speak without a translator."],
      ["Como se diz isto em amárico? Eu falei corretamente?","Posso falar em inglês?","Hoje vamos falar sem intérprete."],
      "culture-09-10",["Assume every guest has the same role in the game.","Join immediately without asking when or how."],["Presuma que todos os convidados têm o mesmo papel no jogo.","Participe logo, sem perguntar quando ou como."]]
  ];
  let cityId=1, cleanup=()=>{};
  const esc=U.esc, chosen=id=>missions.find(m=>m[0]===Number(id));
  const lt=(en,pt)=>U.lang()==="pt"?pt:en;
  const data=()=>U.state.cityMissions;
  function get(id){const v=data()?.[id];return v&&typeof v==="object"?v:{};}
  function progress(id){const s=get(id);return ["listen","speak","culture"].filter(k=>s[k]===true).length;}
  function completed(id){return !!chosen(id)&&progress(id)===3;}
  function saveStep(id,key){
    if(!chosen(id)||!["listen","speak","culture"].includes(key)||get(id)[key]===true)return false;
    const current=data();
    U.state.cityMissions={...(current&&typeof current==="object"?current:{}),[id]:{...get(id),[key]:true}};
    U.save();
    return true;
  }
  const count=()=>missions.filter(m=>completed(m[0])).length;
  function openCity(id) {
    if(chosen(id))cityId=Number(id);
    if(location.hash==="#missoes")U.route();else location.hash="#missoes";
  }
  function cityName(id){const c=window.UniLingoMap?.CITIES?.find(x=>x.id===id);return c?(U.lang()==="pt"?c.name_pt:c.name_en):String(id);}
  function culture(id){return (window.UniLingoCultureCards||[]).find(x=>x.id===id);}
  function choices(opts,correct,group){
    const order=[0,1,2]; const shift=(cityId+(group==="culture"?1:0))%3;
    return order.map((_,i)=>{const ix=(i+shift)%3;
      return '<button class="ib" type="button" data-mission-answer="'+group+'" data-mission-correct="'+(ix===correct?1:0)+'">'+esc(opts[ix])+'</button>';
    }).join(" ");
  }
  function render(){
    const m=chosen(cityId), audio=U.BY[m[3]], card=culture(m[6]), pt=U.lang()==="pt", s=get(cityId);
    const showHeading=(flag,en,br)=>esc(lt(en,br))+(flag?' <span aria-label="'+esc(lt("complete","concluído"))+'">✓</span>':"");
    const source=card&&typeof card.url==="string"&&/^https:\/\//i.test(card.url)?'<p><a href="'+esc(card.url)+'" target="_blank" rel="noopener noreferrer">'+esc(lt("Read the source","Leia a fonte"))+'</a></p>':"";
    return '<div id="city-mission"><header class="box"><h2>'+esc(lt("City missions","Missões por cidade"))+'</h2><p>'+
      esc(lt("Practice three skills to earn a city badge. Badges are separate from XP and do not lock lessons.","Pratique três habilidades e ganhe um selo da cidade. Os selos não somam XP nem bloqueiam lições."))+
      '</p><p><strong data-mission-total>'+count()+'/9 '+esc(lt("badges","selos"))+'</strong></p><label>'+
      esc(lt("Choose a city","Escolha uma cidade"))+' <select data-mission-city>'+missions.map(x=>'<option value="'+x[0]+'" '+(cityId===x[0]?"selected":"")+'>'+esc(cityName(x[0]))+'</option>').join("")+
      '</select></label></header><section class="box"><h3>'+esc(m[pt?2:1])+'</h3><p data-mission-progress aria-live="polite">'+progress(cityId)+'/3 '+esc(lt("steps","etapas"))+'</p></section>'+
      '<section class="box"><h3>'+showHeading(s.listen,"1. Listen and choose","1. Ouça e escolha")+'</h3>'+
      (audio?'<button class="ib" type="button" data-mission-do="listen">'+esc(lt("Play the phrase","Ouvir a frase"))+'</button> '+
      '<button class="ib" type="button" data-mission-do="reveal" aria-expanded="false" aria-controls="city-mission-listen-text">'+esc(lt("Show text instead","Ver o texto"))+
      '</button><p id="city-mission-listen-text" lang="am" class="am" hidden>'+esc(audio.am)+'</p><p>'+choices(m[pt?5:4],0,"listen")+'</p>':'<p>'+esc(lt("The model phrase is unavailable.","A frase-modelo não está disponível."))+'</p>')+
      '<p data-mission-feedback="listen" aria-live="polite"></p></section>'+
      '<section class="box"><h3>'+showHeading(s.speak,"2. Say it aloud","2. Fale em voz alta")+'</h3>'+
      (audio?'<p lang="am" class="am">'+esc(audio.am)+'</p><p>'+esc(lt("Say the same phrase. Compare your recording with the model, try a private phrase-match check where supported, or practice aloud without a mic.","Fale a mesma frase. Compare sua gravação com o modelo, tente a conferência privada da frase onde houver suporte ou pratique sem microfone."))+
      '</p><p><button class="ib" type="button" data-mission-do="model">'+esc(lt("Play model","Ouvir modelo"))+'</button> '+
      '<button class="ib" type="button" data-mission-do="record">'+esc(lt("Record to compare","Gravar para comparar"))+'</button> '+
      '<button class="ib" type="button" data-mission-do="score">'+esc(lt("Check phrase","Conferir frase"))+'</button> '+
      '<button class="ib" type="button" data-mission-do="self">'+esc(lt("I practiced aloud","Pratiquei em voz alta"))+'</button></p><span data-mission-preview></span>':"")+
      '<p data-mission-feedback="speak" aria-live="polite"></p></section>'+
      '<section class="box"><h3>'+showHeading(s.culture,"3. Make the practical choice","3. Escolha o que fazer")+'</h3>'+
      (card?'<p>'+esc(pt?card.qPt:card.qEn)+'</p><p>'+choices([pt?card.aPt:card.aEn,...m[pt?8:7]],0,"culture")+'</p>'+source:'<p>'+esc(lt("This reading is unavailable.","Esta leitura não está disponível."))+'</p>')+
      '<p data-mission-feedback="culture" aria-live="polite"></p></section><p><a class="ib" href="#inicio">'+esc(lt("Back to map","Voltar ao mapa"))+'</a></p></div>';
  }
  function init(root) {
    cleanup();
    root=(root||document).querySelector("#city-mission");
    if(!root)return;
    const id=cityId, audio=U.BY[chosen(id)[3]], personState=U.state;
    let live=true, listened=false, pending=null, recorder=null, stream=null, timer=null, url=null, preparing=false, modelPlaying=false;
    async function playModel(){
      if(!audio||preparing||recorder||pending||modelPlaying)return;
      modelPlaying=true;
      try{await U.play(audio.id,false,1);}finally{modelPlaying=false;}
    }
    function micReady(){
      if(modelPlaying){show("speak",lt("Wait for the model to finish to avoid recording its audio.","Aguarde o fim do modelo para não gravar o áudio dele."));return false;}
      root.querySelector("[data-mission-preview] audio")?.pause();
      return true;
    }
    const show=(k,s)=>{const el=root.querySelector('[data-mission-feedback="'+k+'"]');if(el)el.textContent=s;};
    function refresh(){
      root.querySelector("[data-mission-progress]").textContent=progress(id)+"/3 "+lt("steps","etapas");
      root.querySelector("[data-mission-total]").textContent=count()+"/9 "+lt("badges","selos");
    }
    function finish(key) {
      if(!live||U.state!==personState)return;
      const before=completed(id);
      saveStep(id,key);refresh();
      if(!before&&completed(id))U.toast(lt("City badge earned!","Você ganhou o selo da cidade!"));
    }
    const release=()=>{
      clearTimeout(timer);
      if(stream)stream.getTracks().forEach(t=>t.stop());
      stream=null; recorder=null;
    };
    const clean=()=>{
      live=false;
      if(pending)pending.cancel();
      if(recorder?.state==="recording")try{recorder.stop();}catch(_){}
      release();
      if(url)URL.revokeObjectURL(url);
    };
    cleanup=clean;
    async function record(){
      if(recorder?.state==="recording"){recorder.stop();return;}
      if(preparing||pending||!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder!=="function"){
        show("speak",lt("Recording is unavailable now. You can practice aloud and mark it yourself.","A gravação não está disponível agora. Você pode praticar em voz alta e marcar a etapa."));return;
      }
      preparing=true;
      try{
        const got=await navigator.mediaDevices.getUserMedia({audio:true});
        if(!live||!root.isConnected||U.state!==personState){got.getTracks().forEach(t=>t.stop());return;}
        stream=got; recorder=new MediaRecorder(stream);
        const parts=[];
        recorder.ondataavailable=e=>{if(e.data?.size)parts.push(e.data);};
        recorder.onerror=()=>{release();show("speak",lt("Recording failed. Try again or practice aloud.","A gravação falhou. Tente novamente ou pratique em voz alta."));};
        recorder.onstop=()=>{
          const type=recorder?.mimeType||parts[0]?.type||"";
          release();
          if(!live||!root.isConnected||!parts.length)return;
          if(url)URL.revokeObjectURL(url);
          url=URL.createObjectURL(new Blob(parts,{type}));
          const player=document.createElement("button");player.type="button";player.className="ib";
          player.textContent=lt("Play your recording","Ouvir sua gravação");
          player.onclick=()=>{if(live&&url)U.playClip?.(url);};
          root.querySelector("[data-mission-preview]").replaceChildren(player);
          show("speak",lt("Play your recording and compare with the model. Then mark that you practiced.","Ouça sua gravação e compare com o modelo. Depois, marque que praticou."));
        };
        recorder.start();
        timer=setTimeout(()=>{if(recorder?.state==="recording")recorder.stop();},7500);
        show("speak",lt("Recording on this device. Press Record again to stop.","Gravando neste dispositivo. Toque outra vez em Gravar para parar."));
      }catch(_){release();show("speak",lt("The mic is unavailable. You can still practice aloud.","O microfone não está disponível. Você ainda pode praticar em voz alta."));}
      finally{preparing=false;}
    }
    async function score(){
      if(preparing||recorder||pending)return;
      if(!audio||!window.UniLingoMic){show("speak",lt("Phrase check is unavailable. Record and compare, or practice aloud.","A conferência não está disponível. Grave e compare, ou pratique em voz alta."));return;}
      show("speak",lt("Checking local Amharic support…","Verificando suporte local ao amárico…"));
      pending=window.UniLingoMic.start(audio.am);
      const result=await pending.result;
      pending=null;
      if(!live||U.state!==personState)return;
      if(result.status==="scored"){
        show("speak",lt("Phrase match: ","Correspondência da frase: ")+result.score+"/100. "+lt("Not a pronunciation or accent grade.","Não é uma nota de pronúncia ou sotaque.")+" "+
          lt("Heard: ","Reconhecido: ")+result.transcript);
        finish("speak");
      }else show("speak",lt("No score. You can retry, record and compare, or practice aloud.","Sem pontuação. Tente novamente, grave e compare, ou pratique em voz alta."));
    }
    root.querySelector("[data-mission-city]").addEventListener("change",e=>openCity(e.target.value));
    root.addEventListener("click",e=>{
      const btn=e.target.closest("button"); if(!btn||!live||U.state!==personState)return;
      const action=btn.dataset.missionDo, group=btn.dataset.missionAnswer;
      if(action==="listen"&&audio){if(preparing||recorder||pending)return;listened=true;playModel();}
      if(action==="model")playModel();
      if(action==="reveal"){listened=true; const x=root.querySelector("#city-mission-listen-text");x.hidden=!x.hidden;btn.setAttribute("aria-expanded",String(!x.hidden));}
      if(action==="record"&&micReady())record();
      if(action==="score"&&micReady())score();
      if(action==="self"){show("speak",lt("Marked as practiced. No automatic grade.","Marcada como praticada. Sem nota automática."));finish("speak");}
      if(group){
        if(group==="listen"&&!listened){show(group,lt("Play the phrase or reveal the text first.","Ouça a frase ou mostre o texto primeiro."));return;}
        if(btn.dataset.missionCorrect==="1"){show(group,lt("Correct.","Correto."));finish(group);}
        else show(group,lt("Not quite. Try another choice.","Ainda não. Tente outra opção."));
      }
    });
  }
  window.addEventListener("hashchange",()=>{if(location.hash!=="#missoes")cleanup();});
  window.addEventListener("pagehide",()=>cleanup());
  (window.UniLingoViews ||= {}).missoes={render,init};
  window.UniLingoMissions=Object.freeze({openCity,count,completed,progress});
})();
