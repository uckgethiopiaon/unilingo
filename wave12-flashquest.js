/* UniLingo Flashcard Quest: optional recall practice with a daily XP bonus. */
(function () {
  "use strict";
  const COUNT=6, BONUS=12;
  const IDS=["g01","g03","g06","g07","g09","g10","g11","g12","g14","g17","g18","g19","g20","g22"];
  const COPY={
    en:{title:"Flashcard Quest",intro:"Match six Amharic flashcards to their meanings. Clear all six for 12 bonus XP once a day.",listen:"Listen",choose:"Choose the meaning",correct:"Correct",wrong:"Not quite. This card will come back.",next:"Next card",finish:"Finish quest",done:"Quest complete",earned:"You earned 12 bonus XP.",claimed:"Today’s bonus is already earned. You can still practice.",again:"Practice again",back:"Back to review",empty:"Flashcards aren’t available right now.",restart:"A new day or profile started. This is a fresh round."},
    pt:{title:"Missão de Flashcards",intro:"Associe seis cartões em amárico aos seus significados. Acerte os seis para ganhar 12 XP extras uma vez por dia.",listen:"Ouvir",choose:"Escolha o significado",correct:"Correto",wrong:"Ainda não. Este cartão vai aparecer de novo.",next:"Próximo cartão",finish:"Concluir missão",done:"Missão concluída",earned:"Você ganhou 12 XP extras.",claimed:"Você já ganhou o bônus de hoje. Ainda pode praticar.",again:"Praticar novamente",back:"Voltar à revisão",empty:"Os cartões não estão disponíveis no momento.",restart:"Novo dia ou perfil. Uma nova rodada começou."}
  };
  const language=U=>U.lang()==="pt"?"pt":"en";
  const account=()=>window.UniLingoAccounts?.getActive?.()?.id || null;
  const pool=(U,lang)=>IDS.map(id=>U.BY?.[id]).filter(x=>x?.am && x[lang]);
  const meaning=(x,lang)=>x[lang];
  function deck(items,day) {
    const offset=Array.from(day).reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0) % (items.length||1);
    return items.slice(offset).concat(items.slice(0,offset)).slice(0,COUNT);
  }
  function options(U,items,item,lang){
    const seen=new Set([meaning(item,lang)]);
    const choices=[item];
    for(const x of U.sh(items)){
      if(seen.has(meaning(x,lang))) continue;
      seen.add(meaning(x,lang));
      choices.push(x);
      if(choices.length===3) break;
    }
    return U.sh(choices);
  }
  function render(){
    const U=window.UniLingo, t=COPY[language(U)];
    return '<section class="box" style="max-width:680px;margin:0 auto"><h1>'+U.esc(t.title)+'</h1><p class="mut">'+U.esc(t.intro)+'</p><div data-flashquest></div></section>';
  }
  function init(root){
    const el=root.querySelector("[data-flashquest]");
    if(!el) return;
    const U=window.UniLingo,e=U.esc,lang=language(U),t=COPY[lang];
    let items, queue, choices, card, answered, cleared, owner, state, day, earned, locked;
    const btn=(action,txt,cls="ib")=>'<button type="button" class="'+cls+'" data-fq="'+action+'">'+e(txt)+'</button>';
    const back='<a class="ib" href="#revisar">'+e(t.back)+'</a>';
    const validProfile=()=>owner===account() && state===U.state && day===U.today();
    function draw(msg,body,focus){
      el.innerHTML='<h2 data-fq-title tabindex="-1">'+e(msg)+'</h2>'+body;
      if(focus) el.querySelector("[data-fq-title]")?.focus({preventScroll:true});
    }
    function begin(focus,restarted=false){
      owner=account(); state=U.state; day=U.today(); earned=false; locked=false;
      items=pool(U,lang); queue=deck(items,day); cleared=0;
      if(queue.length!==COUNT){draw(t.empty,back,focus);return;}
      step(focus,restarted);
    }
    function step(focus,restarted){
      card=queue[0]; choices=options(U,items,card,lang); answered=false;
      draw(t.choose,
        (restarted?'<p role="status">'+e(t.restart)+'</p>':'')+
        '<p class="small mut">'+cleared+' / '+COUNT+'</p>'+
        '<p class="am" lang="am" style="font-size:clamp(28px,7vw,44px);overflow-wrap:anywhere">'+e(card.am)+'</p>'+
        '<p>'+btn("audio",t.listen)+'</p><div class="opts">'+choices.map((x,i)=>btn("choice:"+i,meaning(x,lang),"opt")).join("")+'</div>',focus);
    }
    function displayResult(correct){
      draw(correct?t.correct:t.wrong,
        '<p class="small mut">'+cleared+' / '+COUNT+'</p><p><strong class="am" lang="am">'+e(card.am)+'</strong> · '+e(meaning(card,lang))+'</p>'+
        '<p>'+btn("audio",t.listen)+' '+btn("next",queue.length?t.next:t.finish,"btn y")+'</p>',true);
    }
    function claim(){
      if(!el.isConnected || !validProfile() || state.flashquest?.[day]) return false;
      // Also catch a reward claimed in another tab since this view was opened.
      try{
        const stored=JSON.parse(localStorage.getItem("unilingo-v1")||"{}");
        if(stored.flashquest?.[day]) return false;
      }catch(_){}
      if(!state.flashquest || typeof state.flashquest!=="object") state.flashquest={};
      state.flashquest[day]=true;
      U.gain(BONUS);
      return true;
    }
    async function finish(){
      locked=true;
      try{
        const locks=window.navigator?.locks;
        earned=locks ? await locks.request("unilingo-flashquest",claim) : claim();
      }catch(_){earned=claim();}
      if(!el.isConnected) return;
      if(!validProfile()){begin(true,true);return;}
      draw(t.done,'<p role="status">'+e(earned?t.earned:t.claimed)+'</p>'+btn("again",t.again,"btn y")+' '+back,true);
      locked=false;
    }
    el.addEventListener("click",ev=>{
      const b=ev.target.closest?.("[data-fq]");
      if(!b || !el.contains(b) || locked) return;
      if(!validProfile()){begin(true,true);return;}
      const action=b.dataset.fq;
      if(action==="again"){begin(true);return;}
      if(!card) return;
      if(action==="audio"){U.play(card.id,false,1,b);return;}
      if(action==="next" && answered){if(queue.length) step(true);else void finish();return;}
      if(!answered && action.startsWith("choice:")){
        const picked=choices[Number(action.slice(7))];
        if(!picked) return;
        answered=true;
        const correct=picked.id===card.id;
        if(correct){queue.shift();cleared++;}
        else queue.push(queue.shift());
        displayResult(correct);
      }
    });
    begin(false);
  }
  (window.UniLingoViews ||= {}).flashquest={render,init};
})();
