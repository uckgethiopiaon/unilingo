(function(W){
"use strict";
const pt=()=>U().lang()==="pt", U=()=>W.UniLingo, t=(en,br)=>pt()?br:en;
const applies=n=>{const u=U(),i=u.displayLevel(n);return i>0&&i<=u.courseOrder.length&&!u.state.done[n];};
const peek=n=>U().state.puzzles?.[n], entry=n=>((U().state.puzzles||={})[n]||={});
const openingNeeded=n=>applies(n)&&!peek(n)?.opening;
const midNeeded=n=>applies(n)&&!peek(n)?.mid;
const pending=n=>applies(n)&&peek(n)?.quiz;
const translate=(rows,max=Infinity)=>(rows||[]).map(r=>Array.isArray(r)?{word:r[0],en:r[1],pt:r[2]}:{word:r?.word||r?.am,en:r?.en,pt:r?.pt}).filter(r=>typeof r.word==="string"&&/^[\u1200-\u135f]{2,10}$/u.test(r.word)&&r.word.length<=max).filter((r,i,a)=>a.findIndex(x=>x.word===r.word)===i);
function scope(root){
 const state=U().state,hash=location.hash,active=W.UniLingoAccounts?.getActive?.(), profile=active?.id??active?.key??null;
 return ()=>{const a=W.UniLingoAccounts?.getActive?.();return state===U().state&&hash===location.hash&&profile===(a?.id??a?.key??null)&&root.isConnected;};
}
function status(root,text){const e=document.createElement("p");e.className="tip";e.setAttribute("role","status");e.textContent=text;root.append(e);return e;}
function setup(root,label){
 root.classList.add("uni-level-gate");
 root.replaceChildren();
 const title=document.createElement("h2");title.textContent=label;title.tabIndex=-1;root.append(title);title.focus({preventScroll:true});
 const m=document.createElement("div"), body=document.createElement("div");m.className="uni-gate-mascot";body.className="uni-gate-board";root.append(m,body);
 const mascot=W.UniLingoAnbessaReaction?.mount(m,{lang:U().lang(),src:U().MASCOT_SRC});
 return {body,feedback:k=>mascot?.react(k==="miss"?"bummed":"success")};
}
function teach(body,rows,start){
 const live=scope(body);let i=0;
 function draw(){
  if(!live())return;
  const r=rows[i];body.replaceChildren();
  status(body,t("Discover","Descubra")+" · "+(i+1)+"/"+rows.length);
  if(r.image){const img=document.createElement("img");img.className="uni-gate-reveal";img.src=r.image;img.alt=pt()?r.altPt:r.altEn;body.append(img)}
  const title=document.createElement("h2");title.textContent=r.am||r.word;body.append(title);
  status(body,(pt()?r.pt:r.en)||Array.from(r.word).join("  →  "));
  if(r.credit)status(body,r.credit);
  const b=document.createElement("button");b.className="btn y";b.textContent=i+1<rows.length?t("Next →","Próximo →"):t("Play →","Jogar →");
  b.onclick=()=>{if(!live()||!b.isConnected)return;if(++i<rows.length)draw();else{body.replaceChildren();start()}};body.append(b);
 }draw();
}
function opening(root,n,onComplete){
 if(!openingNeeded(n))return false;
 const alive=scope(root),{body,feedback}=setup(root,t("Open the level","Abra o nível"));
 const pairs=W.UniLingoCulturalPictureCues?.get(U().displayLevel(n))||[];
 if(!W.UniLingoPictureMatch||pairs.length!==3){status(body,t("The match couldn’t load. Reopen this level to retry.","O jogo de pares não carregou. Reabra o nível."));return true;}
 const reveal=()=>{
   const picture=pairs[1],img=document.createElement("img");img.src=picture.image;img.alt=pt()?picture.altPt:picture.altEn;img.className="uni-gate-reveal";
   const title=document.createElement("h3");title.textContent=pt()?picture.pt:picture.en;
   body.replaceChildren(title,img);
   if(picture.credit)status(body,picture.credit);
   const next=document.createElement("button");next.type="button";next.className="btn y";next.textContent=t("Begin the level →","Começar o nível →");body.append(next);next.focus();
   next.onclick=()=>{if(!alive()||!openingNeeded(n))return;entry(n).opening=true;U().save();onComplete?.();};
 };
 teach(body,pairs,()=>W.UniLingoPictureMatch.mount(body,{pairs,lang:U().lang(),mascot:U().MASCOT_SRC,onFeedback:feedback,onComplete:()=>{if(alive()&&openingNeeded(n))reveal();}}));
 return true;
}
function midpoint(root,n,onComplete,rows){
 if(openingNeeded(n)||!midNeeded(n))return false;
 const alive=scope(root),{body,feedback}=setup(root,t("Halfway checkpoint","Ponto de controle"));
 const lesson=translate(rows,6), words=lesson.map(r=>r.word);
 const e=entry(n);if(!e.seed){e.seed=(W.crypto?.getRandomValues(new Uint32Array(1))[0]||1);U().save();}
 if(!W.UniLingoWordGrid||words.length<3){status(body,t("This word hunt couldn’t load. Reopen the level to retry.","O caça-palavras não carregou. Reabra o nível."));return true;}
 teach(body,lesson,()=>W.UniLingoWordGrid.mount(body,{words,seed:e.seed,lang:U().lang(),onFeedback:feedback,onComplete:()=>{
   if(!alive()||!midNeeded(n))return;
   entry(n).mid=true;U().save();
   const next=document.createElement("button");next.className="btn y";next.type="button";next.textContent=t("Continue the level →","Continuar o nível →");root.append(next);next.focus();
   next.onclick=()=>{if(alive())onComplete?.();};
 }}));
 return true;
}
function record(n,score,total,xp,rows){
 if(!applies(n)||openingNeeded(n)||midNeeded(n)||!Number.isInteger(total)||total<1||!Number.isInteger(score)||score<0||score>total)return false;
 const e=entry(n);
 const list=translate(rows).filter(x=>x.en&&x.pt).sort((a,b)=>Math.min(b.word.length,7)-Math.min(a.word.length,7));
 if(!list.length){console.error("Missing taught final word",n);return false;}
 if(!e.quiz||score/total>e.quiz.score/e.quiz.total){e.quiz={score,total,xp,word:list[0]};U().save();}
 return true;
}
function finish(root,n,onComplete){
 const q=pending(n);
 if(!q||midNeeded(n)||openingNeeded(n))return false;
 const alive=scope(root),{body,feedback}=setup(root,t("Final checkpoint","Desafio final"));
 if(!W.UniLingoScrollLock||!q.word?.word){status(body,t("Your quiz result is saved. Reopen the level to retry.","Sua nota foi salva. Reabra o nível."));return true;}
 teach(body,[q.word],()=>W.UniLingoScrollLock.mount(body,{word:q.word.word,clue:{en:q.word.en,pt:q.word.pt},lang:U().lang(),onFeedback:feedback,onComplete:()=>{
   const saved=pending(n);if(!alive()||!saved||midNeeded(n)||openingNeeded(n))return;
   const u=U();u.state.done[n]={date:u.today(),score:saved.score,total:saved.total};entry(n).lock=true;delete entry(n).quiz;
   if(saved.xp>0)u.gain(saved.xp);else u.save();
   status(root,t("Level complete!","Nível concluído!"));
   const next=u.nextLessonId(n),a=document.createElement("a");a.className="btn y";a.href=next?u.lessonHref(next):"#curso";
   a.textContent=next?t("Open Level "+u.displayLevel(next)+" →","Abrir nível "+u.displayLevel(next)+" →"):t("Back to course","Voltar ao curso");root.append(a);a.focus();onComplete?.();
 }}));
 return true;
}
W.UniLingoPuzzleFlow=Object.freeze({applies,openingNeeded,opening,midNeeded,midpoint,pending,record,finish});
})(window);
