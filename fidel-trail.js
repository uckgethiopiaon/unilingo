(() => {
'use strict';
const rows = [
['Two legs','Duas pernas',`ለ|l|🪜|Ladder leaning to the left
ሰ|s|🏛️|Stone arch with a spike on top
በ|b|🌉|Bridge with a smooth arch
ከ|k|🪑|Kitchen stool with a curled seat
ሸ|sh|🚿|Shower over the arch of ሰ
አ||🧭|A compass with its legs open
ዘ|z|🦓|Zebra crossing with a single stripe between rails
ዠ|zh|🧥|Jacket with curled shoulders • zh as in vision
ጰ|p’|🎀|Pinch a bow into a loop above two legs
ኸ|kh|🪑|Kitchen stool with a clip above • often h`],
['One stem','Uma haste',`ተ|t|⛺|Tent with a flat roof and a pole
ነ|n|🧲|North pole of a bent magnet
ኘ|ny|🪢|Knot on ነ • ny as in canyon
ገ|g|🥅|Goal with a curved top
ፐ|p|☂️|Parasol with a wide top
ረ|r|🪝|Round hook with a little foot
ቀ|q|🔑|Key with a ring around its shaft
ቸ|ch|🧀|Cheese on a skewer with a top clip
የ|y|🧶|Yarn loop trailing down
ኀ|h|🦯|Handle on a crooked cane`],
['Loops & surprises','Curvas e surpresas',`ሀ|h|🧲|Horseshoe open at the top
ሐ|h|🏠|House with a high chimney
መ|m|🐫|Mirror the humps of a camel
ሠ|s|🌊|Sea waves with two dips
ወ|w|🥚|Whole egg with a line inside
ዐ||⭕|A round hoop
ደ|d|🚪|Door frame with one side missing
ጀ|j|🕹️|Joystick with a grip on top
ፈ|f|🎣|Fishing hook with a flat foot
ጠ|ṭ|🍄|Twin caps on three stems
ጨ|ch’|🪑|Chair with curled feet
ጸ|ts’|⛄|Stack two snowballs
ፀ|ts’|💊|Capsule with a seam`],
];

const cards=rows.flatMap((r,g)=>r[2].split('\n').map(line=>{
 const [base,c,pic,hint]=line.split('|');
 return {base,c,pic,hint,g,forms:Array.from({length:7},(_,i)=>String.fromCodePoint(base.codePointAt(0)+i))};
}));
const groups=rows.map((_,i)=>cards.filter(c=>c.g===i).map(c=>c.base));
const family=new Map(cards.flatMap(c=>c.forms.map(f=>[f,c])));
const ST=()=>(window.UniLingo&&window.UniLingo.state)||{lang:'pt'};
const t=(en,pt)=>ST().lang==='pt'?pt:en;
const sounds={'ለ':'l1','ሉ':'l2','ሊ':'l3','ላ':'l4','ሌ':'l5','ል':'l6','ሎ':'l7','ሰ':'s1','መ':'m1','ም':'m6'};
const phon=(a,i)=>a.c+((!i&&'ሀሐኀአዐ'.includes(a.base))?'a':['ä','u','i','a','e','ɨ','o'][i]);
const shuffle=x=>{let v=x.slice();for(let i=v.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}return v};
let mascot;
function close(){mascot?.destroy();mascot=null}
const style=document.createElement('style');
style.textContent=`
.ftlink{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px auto 14px;background:#fff0c7;color:#513417!important;font-weight:800;border:1px solid #ba9856;border-radius:16px;padding:10px;text-decoration:none;max-width:620px}
.ft{max-width:620px;margin:auto;text-align:center;color:#392615;box-shadow:inset 0 0 0 4px #fff0c4,inset 0 0 0 5px #b58b4c,0 8px 15px #46341422;background:repeating-linear-gradient(145deg,transparent 0 7px,#9e712509 7px 8px),linear-gradient(150deg,#fff6d8,#ebd19a);border:1px solid #99743b;border-radius:22px;padding:16px}
.ft h2,.ft h3{color:#392615;margin:8px 0;font-family:Georgia,serif}.ft p{margin:8px 0;color:#513417}.ft button,.ft a{font:inherit;font-weight:bold;min-height:46px;padding:8px;border:1px solid #a7854d;border-bottom:3px solid #93602b;background:#fff6db;border-radius:13px;color:#392615;cursor:pointer;text-decoration:none;overflow-wrap:anywhere}
.ft button:active{transform:translateY(2px)}.ft .go,.ft .won{background:#14563f;color:white;border-color:#093f2b}.ft .go{display:block;width:100%;margin:12px auto 4px}.ft .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px auto}.ft .tiles button{font:700 32px var(--am);min-height:57px}.ft .heroic{display:flex;justify-content:center;align-items:center;gap:18px;font:700 76px var(--am);margin:12px auto;background:#fff5d6;border:1px solid #ba9856;border-radius:16px;min-height:115px}.ft small{display:block;font:600 14px system-ui}.ft progress{width:100%;accent-color:#13624b;height:12px}.ft .rail{display:flex;justify-content:space-between;font-size:13px;align-items:center}.ft .rail a{display:grid;place-items:center}.ft .stamp{background:#5a381e;color:#ffeabd;border-radius:12px;padding:12px}.ft [role=status]{font-weight:700;margin:8px auto}.ft .faded{opacity:.65}.ft .tiles .chosen{background:#ffe08a}.ft details{margin:12px auto}.ft summary{cursor:pointer;padding:6px}
@media(prefers-reduced-motion:no-preference){.ft .won,.ft .heroic{animation:arrive .32s ease-out}@keyframes arrive{from{transform:scale(.91);opacity:.4}}}
`;
document.head.append(style);
function link(){return '<a class="ftlink" href="#fidel-trail">🧭 '+t('Fidel Trail · Side quest','Trilha Fidel · Missão extra')+' · +XP →</a>'}
function open(app,main){
 const owner=ST(), d=owner.fidelTrail??={};
 const valid=(arr,test)=>[...new Set(Array.isArray(arr)?arr.filter(test):[])];
 d.known=valid(d.known,f=>family.get(f)?.base===f&&family.has(f));
 d.orders=valid(d.orders,f=>family.has(f));
 d.weak=valid(d.weak,k=>typeof k==='string'&&family.has(k.at(-1)));
 const known=new Set(d.known),orders=new Set(d.orders);
 const has=a=>known.has(a.base),full=a=>a.forms.every(f=>orders.has(f));
 const completed=()=>known.size===cards.length&&orders.size===family.size;
 d.complete=completed();
 const next=()=>cards.find(a=>!has(a))||cards.find(a=>!full(a));
 let chain=0;
 app.innerHTML='<section class="ft"><div class="rail"><a href="#inicio">‹ '+t('Map','Mapa')+'</a><b>ፊደል · '+(main?t('Level 1','Nível 1'):t('Side quest','Missão extra'))+'</b><button id="trailMap">🧭 '+t('Trail','Trilha')+'</button></div><div id="guide"></div><div id="stage"></div></section>';
 const stage=app.querySelector('#stage');
 mascot=window.UniLingoAnbessaReaction.mount(app.querySelector('#guide'),{lang:ST().lang,src:window.UniLingo.MASCOT_SRC});
 const btn=(txt,fn,cls='')=>{const b=document.createElement('button');b.type='button';b.className=cls;b.innerHTML=txt;b.onclick=e=>{if(ST()===owner&&stage.isConnected)fn(e)};return b};
 const add=(...args)=>stage.append(btn(...args));
 const show=html=>{stage.innerHTML=html;window.scrollTo(0,0)};
 const tiles=()=>{let x=document.createElement('div');x.className='tiles';stage.append(x);return x};
 const bar=()=>'<small>'+t('Shapes','Formas')+' '+d.known.length+'/33 · '+t('Orders','Ordens')+' '+d.orders.length+'/231</small><progress value="'+(d.known.length+d.orders.length)+'" max="264"></progress>';
 const name=g=>rows[g][ST().lang==='pt'?1:0];
 function map(){
  stopActiveAudio(); const a=next();
  show('<h2>'+t('The Fidel Trail','A trilha Fidel')+'</h2>'+bar());
  if(a)add((has(a)?t('Open the seven seals','Abra os sete selos'):name(a.g))+' · '+a.pic+' →',()=>study(a,has(a)),'go');
  else add(t('Continue Level 1 →','Continuar nível 1 →'),()=>{if(main)route();else location.hash='aula-1'},'go');
  if(d.known.length>=3)add(t('Quick hunt · 5 turns','Caça rápida · 5 rodadas'),()=>sprint(5));
  if(['ሰ','ላ','ም'].every(f=>orders.has(f)))add('📜 Scroll Codex · +10 XP',codex);
  groups.forEach((g,i)=>{
   const n=g.filter(x=>known.has(x)).length;
   stage.insertAdjacentHTML('beforeend','<h3>'+(n===g.length?'🏅':i+1+' · ')+name(i)+' · '+n+'/'+g.length+'</h3>');
   if(n||a?.g===i){let grid=tiles();cards.filter(c=>c.g===i&&(has(c)||c===a)).forEach(c=>grid.append(btn(c.pic+'<small>'+c.base+' '+(full(c)?'★':has(c)?'✓':'')+'</small>',()=>study(c,d.known.length===33),full(c)?'won':'')))}
  });
  const status=d.complete?t('Fidel mastered!','Fidel concluído!'):known.size<cards.length?t('Collect every shape to reveal the seven orders.','Colete todas as formas para revelar as sete ordens.'):t('Complete all seven orders to earn a star for each family.','Conclua as sete ordens para ganhar uma estrela por família.');
  stage.insertAdjacentHTML('beforeend','<div class="stamp">'+status+'</div>');
 }
 function sound(a,i){
  const f=a.forms[i],id=sounds[f],v=amVoice();
  add('▶ '+t('Hear','Ouvir')+' · '+phon(a,i),async e=>{
   const b=e.currentTarget;
   if(id)return play(id,false,1,b);
   const voice=amVoice();
   if(voice){
    const playing=playSpeech(f,{voice}),token=tok;
    if(await playing||token!==tok||!b.isConnected||ST()!==owner)return;
   }
   toast(t('Amharic voice unavailable. Use the sound guide.','Voz amárica indisponível. Use o guia.'));
  });
  stage.insertAdjacentHTML('beforeend','<small>'+(id?t('Recording','Gravação'):v?t('Device voice','Voz do aparelho'):t('Text guide · Amharic voice unavailable','Guia escrito · sem voz amárica'))+'</small>');
 }
 function study(a,order,i=order?Math.max(0,a.forms.findIndex(f=>!d.orders.includes(f))):0){
  show('<h3>'+name(a.g)+(order?' · '+(i+1)+'/7':'')+'</h3><div class="heroic"><span>'+a.pic+'</span><span lang="am">'+a.forms[i]+'</span></div><b>'+a.hint+'</b><p>'+phon(a,i)+' · '+(['ä ≈ uh','u ≈ oo','i ≈ ee','a ≈ ah','e ≈ ay','ɨ • short central vowel, sometimes silent','o ≈ oh'][!i&&phon(a,i).endsWith('a')?3:i])+'</p>');
  sound(a,i);
  if(['ṭ','ch’','ts’','p’','q'].includes(a.c))stage.insertAdjacentHTML('beforeend','<small>Sharp ejective • '+(a.c==='q'?'k’':a.c)+'</small>');
  if(!order&&d.known.length<3){const grid=tiles();cards.slice(0,3).forEach(c=>grid.append(btn(c.pic+' '+c.base+'<small>'+phon(c,0)+'</small>',()=>study(c,false),c===a?'chosen':'')))}
  if(order){let grid=tiles();a.forms.forEach((f,k)=>grid.append(btn(f+'<small>'+ (k+1)+' · '+phon(a,k)+'</small>',()=>study(a,true,k),k===i?'chosen':orders.has(f)?'won':'')))}
  add(order?t('Hunt this sound →','Caçar este som →'):t('Match the picture →','Associar a figura →'),()=>hunt(a,order?i:-1),'go');
 }
 function sprint(n){
  if(!n){show('<h2>🏅 '+t('Hunt complete!','Caça concluída!')+'</h2>'+bar());add('🧭 '+t('Return','Voltar'),map,'go');return}
  const pool=[...d.known.map(f=>'_'+f),...d.orders],weak=pool.filter(k=>d.weak.includes(k));
  const picks=weak.length&&n!==1?weak:pool,k=picks[Math.floor(Math.random()*picks.length)],a=family.get(k.at(-1));
  hunt(a,k.startsWith('_')?-1:a.forms.indexOf(k),n);
 }
 function hunt(a,i,n=0){
  const base=i<0, target=base?a.base:a.forms[i],key=base?'_'+target:target;
  const options=base?[...new Set([...d.known,target,...groups[0].slice(0,3)])]:a.forms;
  show('<h3>'+(n?'★ '+(6-n)+'/5 · ':'')+(base?t('Picture Match','Pares'):t('Fidel Hunt','Caça Fidel'))+'</h3>'+(base?'<div class="heroic">'+a.pic+'</div><b>'+a.hint+'</b>':'<p>'+a.pic+' · '+a.base+' · '+t('Order','Ordem')+' '+(i+1)+'</p>'));
  sound(a,Math.max(i,0));const grid=tiles(),msg=document.createElement('div');msg.setAttribute('role','status');stage.append(msg);
  let missed=false,done=false;
  shuffle([target,...shuffle(options.filter(f=>f!==target)).slice(0,base?2:5)]).forEach(f=>grid.append(btn(f,e=>{
   if(done||!grid.isConnected)return;
   const b=e.currentTarget;
   if(f!==target){b.disabled=true;b.className='faded';chain=0;missed=true;if(!d.weak.includes(key))d.weak.push(key);save();mascot.react('bummed');msg.textContent=t('Look again for ','Procure de novo ')+target;return}
   done=true;b.className='won';mascot.react('success');
   const learned=base?known:orders,fresh=!learned.has(f);
   if(!missed){chain++;d.weak=d.weak.filter(k=>k!==key);if(fresh){learned.add(f);(base?d.known:d.orders).push(f)}}
   d.complete=completed();
   const xp=missed?0:fresh?5:2;
   if(xp)gain(xp);else save();
   msg.innerHTML=missed?t('Found it! Try once from memory.','Achou! Tente de memória.'):'★ +'+xp+' XP · '+chain+' 🔥 '+(fresh&&(base?groups[a.g].every(x=>known.has(x)):full(a))?'🏅':'');
   stage.insertAdjacentHTML('beforeend',bar());
   const c=next();
   add(missed?t('Try again','Tentar de novo'):t('Continue →','Continuar →'),()=>{
    if(missed)return n?hunt(a,i,n):study(a,!base,Math.max(0,i));
    if(n)return sprint(n-1);
    if(!fresh||!c)return map();
    if(!base)return full(a)?map():study(a,true);
    return c.g!==a.g||has(c)?map():study(c,false);
   },'go');
  })));
 }
 function codex(){
  show('<h3>ሰ · ላ · ም</h3><p>'+t('Hello','Olá')+' · sä + la + m</p>');
  add('▶ ሰላም',e=>play('g01',false,1,e.currentTarget));
  add(t('Open the scroll →','Abrir o pergaminho →'),()=>{
   show('');const host=document.createElement('div');stage.append(host);
   let solved=false;
   const active=()=>!solved&&ST()===owner&&host.isConnected;
   window.UniLingoScrollLock.mount(host,{word:'ሰላም',clue:{en:'Hello • sä + la + m',pt:'Olá • sä + la + m'},lang:ST().lang,
    onFeedback:k=>{if(active())mascot.react(k==='miss'?'bummed':'success')},
    onComplete:()=>{if(!active())return;solved=true;gain(10);show('<h2>ሰላም · +10 XP</h2>');add('🧭 '+t('Trail','Trilha'),map,'go')}});
  },'go');
 }
 app.querySelector('#trailMap').onclick=map;map();
}
window.FidelTrail={open,link,close};
})();
