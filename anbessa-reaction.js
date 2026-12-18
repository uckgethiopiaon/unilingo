/* UniLingo's existing Anbessa illustration; reversible local UI feedback only. */
(function (W) {
  'use strict';
  const styleId='unilingo-anbessa-reaction-css';
  const css=`
.ul-areact{display:flex;align-items:center;gap:.7rem;min-height:58px;color:var(--ink,#28362c);padding:.35rem .15rem}
.ul-areact__face{width:52px;height:52px;position:relative;flex:none;border-radius:50%;border:2px solid #c98259;background:#e8d9b9;box-shadow:0 0 0 2px #fff6df}
.ul-areact__face{width:82px;height:88px;background:none;border:none;border-radius:0;box-shadow:none}
.ul-lion{width:100%;height:100%;overflow:visible;display:block}
.ul-lion__arm--left{transform-origin:42px 64px}.ul-lion__arm--right{transform-origin:78px 64px}
.ul-lion__leg--left{transform-origin:48px 96px}.ul-lion__leg--right{transform-origin:72px 96px}
.ul-lion__head{transform-origin:60px 61px}.ul-lion__tail{transform-origin:82px 88px}.ul-lion__frown{display:none}
.ul-areact[data-mood=success] .ul-lion__arm--left{animation:ul-left-arm .96s both}
.ul-areact[data-mood=success] .ul-lion__arm--right{animation:ul-right-arm .96s both}
.ul-areact[data-mood=success] .ul-lion__leg--left{animation:ul-left-foot .96s both}
.ul-areact[data-mood=success] .ul-lion__leg--right{animation:ul-right-foot .96s both}
.ul-areact[data-mood=success] .ul-lion__tail{animation:ul-tail .3s 3 alternate ease-in-out}
.ul-areact[data-mood=bummed] .ul-lion__head{transform:rotate(-10deg) translateY(3px)}
.ul-areact[data-mood=bummed] .ul-lion__smile{display:none}.ul-areact[data-mood=bummed] .ul-lion__frown{display:inline}
@keyframes ul-left-arm{0%,100%{transform:none}24%{transform:rotate(120deg)}46%{transform:rotate(40deg)}71%{transform:rotate(100deg)}}
@keyframes ul-right-arm{0%,100%{transform:none}24%{transform:rotate(-65deg)}46%{transform:rotate(-45deg)}71%{transform:rotate(-120deg)}}
@keyframes ul-left-foot{0%,45%,70%,100%{transform:none}25%{transform:translate(-2px,-4px) rotate(24deg)}}
@keyframes ul-right-foot{0%,24%,46%,100%{transform:none}70%{transform:translate(2px,-5px) rotate(-24deg)}}
@keyframes ul-tail{to{transform:rotate(17deg)}}
@media(prefers-reduced-motion:reduce){.ul-areact .ul-lion *{animation:none!important}}
.ul-areact__face i{position:absolute;display:none;pointer-events:none}
.ul-areact__text{margin:0;font-size:.92rem;line-height:1.35;font-weight:650;overflow-wrap:anywhere}
.ul-areact[data-mood="success"] .ul-areact__face{border-color:#b47d24;animation:ul-a-pop .88s ease-in-out both}
.ul-areact[data-mood="success"] .ul-areact__spark{display:block;top:-7px;right:-7px;color:#a86500;font:700 20px/1 sans-serif;text-shadow:0 0 2px #fff5bf;animation:ul-a-spark .52s ease-out both}
.ul-areact[data-mood="success"] .ul-areact__spark.b{top:18px;right:-9px;font-size:12px;animation-delay:70ms}
.ul-areact[data-mood="bummed"] .ul-areact__face{transform:translateY(2px) rotate(-6deg);border-color:#7f91a1;animation:ul-a-droop .28s ease-out}
.ul-areact[data-mood="bummed"] .ul-areact__tear{display:block;width:5px;height:7px;right:3px;bottom:5px;border-radius:80% 10% 70% 65%;transform:rotate(-22deg);background:#5e98ba;border:1px solid #effaff;box-shadow:0 1px 2px #2c597066}
.ul-areact__live{clip:rect(0,0,0,0);clip-path:inset(50%);height:1px;width:1px;overflow:hidden;position:absolute;white-space:nowrap}
@keyframes ul-a-pop{0%,100%{transform:none}23%{transform:translate(-3px,-8px) rotate(-10deg) scale(1.08)}45%{transform:translateY(1px) scale(.96)}67%{transform:translate(3px,-9px) rotate(11deg) scale(1.1)}84%{transform:translateY(-2px) scale(1.02)}}
@keyframes ul-a-spark{0%{opacity:.1;transform:scale(.25) rotate(16deg)}60%,100%{opacity:1;transform:scale(1) rotate(0deg)}}
@keyframes ul-a-droop{from{transform:none}to{transform:translateY(2px) rotate(-6deg)}}
@media(prefers-reduced-motion:reduce){.ul-areact .ul-areact__face,.ul-areact .ul-areact__spark{animation:none!important}.ul-areact[data-mood="bummed"] .ul-areact__face{transform:none}}
`;
  const lionArt=`<svg class="ul-lion" viewBox="0 0 120 128" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="60" cy="117" rx="37" ry="5" fill="#765636" opacity=".18"/>
  <g class="ul-lion__tail"><path d="M81 88Q110 96 111 76" fill="none" stroke="#945222" stroke-width="6" stroke-linecap="round"/><path d="M109 78Q103 70 114 65Q118 74 109 78" fill="#523618"/></g>
  <g class="ul-lion__leg ul-lion__leg--left" fill="#d99a49" stroke="#663b20" stroke-width="2" stroke-linejoin="round"><path d="M43 91H56V110L53 116H34Q29 109 43 105Z"/><path d="M35 111H48" fill="none"/></g>
  <g class="ul-lion__leg ul-lion__leg--right" fill="#d99a49" stroke="#663b20" stroke-width="2" stroke-linejoin="round"><path d="M64 91H77V105Q91 109 86 116H67L64 110Z"/><path d="M73 111H86" fill="none"/></g>
  <g class="ul-lion__trunk" stroke="#663b20" stroke-width="2" stroke-linejoin="round">
    <g class="ul-lion__arm ul-lion__arm--left"><path d="M45 62Q36 64 32 78L21 79V90Q39 94 46 78" fill="#fff0ce"/><path d="M28 78Q23 69 18 73L17 76Q10 71 9 77Q6 80 11 86Q16 93 26 89Z" fill="#e9ab59"/><path d="M24 80L25 88" stroke="#517a48"/></g>
    <g class="ul-lion__arm ul-lion__arm--right"><path d="M75 62Q84 64 88 78L99 79V90Q81 94 74 78" fill="#fff0ce"/><path d="M92 78Q97 69 102 73L103 76Q110 71 111 77Q114 80 109 86Q104 93 94 89Z" fill="#e9ab59"/><path d="M96 80L95 88" stroke="#517a48"/></g>
    <path d="M42 60H78L83 100Q60 110 37 100Z" fill="#fff4d8"/>
    <path d="M40 92Q60 101 80 92L82 98Q60 107 38 98Z" fill="#63904d"/>
    <path d="M41 95Q60 103 79 95" stroke="#dfb447" stroke-width="3"/><path d="M42 97Q60 105 78 97" stroke="#ad5748" stroke-width="1.8"/>
    <path d="M51 63L60 75L69 63M55 68L60 84L65 68" fill="none" stroke="#55884b" stroke-width="3"/>
  </g>
  <g class="ul-lion__head" stroke="#63391d" stroke-width="2" stroke-linejoin="round">
    <circle cx="33" cy="27" r="10" fill="#e5a256"/><circle cx="87" cy="27" r="10" fill="#e5a256"/><circle cx="34" cy="27" r="5" fill="#c07850" stroke="none"/><circle cx="86" cy="27" r="5" fill="#c07850" stroke="none"/>
    <path d="M29 37Q22 38 24 49L28 51Q24 59 32 65L39 65Q38 74 48 75L52 71Q57 80 64 76L69 72Q79 77 83 68L88 66Q96 66 95 57L92 53Q100 47 94 39L91 36Q92 27 81 23L78 20Q75 11 65 16Q59 7 53 15Q43 11 40 20Q29 20 29 37Z" fill="#b86e33"/>
    <path d="M35 40Q34 29 47 28L53 30Q56 22 60 24L64 30L75 27Q86 29 87 41V49Q86 64 60 67Q36 64 34 49Z" fill="#efb364"/>
    <path d="M43 37Q48 33 53 37M67 37Q72 33 77 37" fill="none" stroke-linecap="round"/>
    <ellipse cx="48" cy="43" rx="3.5" ry="5" fill="#3d291e" stroke="none"/><ellipse cx="72" cy="43" rx="3.5" ry="5" fill="#3d291e" stroke="none"/>
    <path d="M50 49Q60 45 70 49Q77 53 71 59Q60 64 49 59Q43 53 50 49Z" fill="#ffe6b2" stroke="none"/>
    <path d="M55 49Q60 46 65 49L60 53Z" fill="#643722"/><path class="ul-lion__smile" d="M54 55Q60 61 66 55" fill="none" stroke-linecap="round"/><path class="ul-lion__frown" d="M55 59Q60 54 65 59" fill="none" stroke-linecap="round"/>
  </g>
  </svg>`;
  const defaults='./mascot-anbessa.jpg';
  const liveMounts=new WeakMap();
  function mount(root,{lang,src=defaults}={}) {
    if(!root?.ownerDocument)throw new TypeError('A mount element is required');
    liveMounts.get(root)?.destroy();
    const doc=root.ownerDocument, pt=/^pt(?:-|$)/i.test(lang||'');
    let image=defaults;
    try{const base=new URL(doc.baseURI),candidate=new URL(src,base);
      if(candidate.origin===base.origin&&!candidate.username&&!candidate.password&&/\.(?:jpe?g|png|webp|avif|svg)$/i.test(candidate.pathname)&&/^(?:https?|file):$/.test(candidate.protocol))image=candidate.href;
    }catch{}
    if(!doc.getElementById(styleId)){const style=doc.createElement('style');style.id=styleId;style.textContent=css;doc.head.append(style);}
    const make=(tag,cls,container)=>{const el=doc.createElement(tag);el.className=cls;container.append(el);return el;};
    const node=make('div','ul-areact',root), face=make('span','ul-areact__face',node);
    face.setAttribute('aria-hidden','true');
    face.insertAdjacentHTML("beforeend",lionArt);
    make('i','ul-areact__spark',face).textContent='✦';
    make('i','ul-areact__spark b',face).textContent='✦';
    make('i','ul-areact__tear',face);
    const visible=make('p','ul-areact__text',node);visible.setAttribute('aria-hidden','true');
    const live=make('span','ul-areact__live',node);live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');
    const words=pt?{neutral:'Anbessa está com você.',bummed:'Quase! Tente mais uma vez.',success:'Isso! Muito bem!'}:{neutral:'Anbessa is with you.',bummed:'So close! Try once more.',success:'You got it! Nicely done!'};
    let reset=0,announce=0,disposed=false;
    function clear(){W.clearTimeout(reset);W.clearTimeout(announce);reset=announce=0;}
    function react(kind='neutral'){
      if(disposed)return;
      if(['win','correct','good'].includes(kind))kind='success';
      if(['wrong','miss','retry','error','sad','fail'].includes(kind))kind='bummed';
      if(!Object.prototype.hasOwnProperty.call(words,kind))kind='neutral';
      clear();
      node.dataset.mood=kind;visible.textContent=words[kind];live.textContent='';
      if(kind!=='neutral'){
        announce=W.setTimeout(()=>{if(!disposed&&node.isConnected)live.textContent=words[kind];},35);
        reset=W.setTimeout(()=>{if(!disposed)react();},kind==='success'?2400:2100);
      }
    }
    const api={react,destroy(){if(disposed)return;disposed=true;clear();node.remove();liveMounts.delete(root);}};
    liveMounts.set(root,api);react();
    return api;
  }
  W.UniLingoAnbessaReaction=Object.freeze({mount});
})(typeof window==='undefined'?globalThis:window);
