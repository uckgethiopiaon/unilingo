(function(){"use strict";const ee="unilingo-mechanics-v1",te="unilingo-srs-v1",ae="w7-style",Y=[10,20,30],k=50,A=15,G=1440*60*1e3,ke=["tiles","repair","sprint","tricky","deck","roleplay","fidel","echo"],se=["l1","l2","l3","l4","l5","l6","l7","s1","m1","m6"],Se=["g01","g10","g11","g19","g22","v153","l03_1","l03_2","l03_3","l03_4"],V={l1:{pt:"1ª ordem (base) · som “â”",en:"1st order (base shape) · “uh” sound"},l2:{pt:"2ª ordem (tracinho no meio à direita) · som “u”",en:"2nd order (middle-right tick) · “oo” sound"},l3:{pt:"3ª ordem (tracinho embaixo à direita) · som “i”",en:"3rd order (bottom-right tick) · “ee” sound"},l4:{pt:"4ª ordem (perna direita longa) · som “a”",en:"4th order (longer right leg) · “ah” sound"},l5:{pt:"5ª ordem (anel embaixo à direita) · som “ê”",en:"5th order (small bottom-right ring) · “ay” sound"},l6:{pt:"6ª ordem (forma quebrada) · quase sem vogal",en:"6th order (broken top/side) · almost no vowel"},l7:{pt:"7ª ordem (tracinho em cima à direita) · som “ô”",en:"7th order (top-right tick) · “oh” sound"},s1:{pt:"Letra ሰ (S) · 1ª ordem (base “â”)",en:"Letter ሰ (S) · 1st order (base “uh”)"},m1:{pt:"Letra መ (M) · 1ª ordem (base “â”)",en:"Letter መ (M) · 1st order (base “uh”)"},m6:{pt:"Letra ም (M) · 6ª ordem (som seco “m”)",en:"Letter ም (M) · 6th order (clipped “m”)"}},ne=[{id:"church",pt:"Na Porta da Igreja",en:"Church Welcome",turns:[{p:"g01",choices:["g01","g11","g22"],ans:"g01"},{p:"g04",choices:["g07","g14","g11"],ans:"g07"},{p:"g16",choices:["g14","g19","g22"],ans:"g14"},{p:"g18",choices:["g09","g11","g15"],ans:"g09"},{p:"g24",choices:["g08","g10","g22"],ans:"g08"}]},{id:"coffee",pt:"Cerimônia do Café",en:"Coffee Ceremony",turns:[{p:"s04",choices:["g09","g11","g20"],ans:"g09"},{p:"s05",choices:["g10","g19","g22"],ans:"g10"},{p:"v144",choices:["v157","g11","l03_1"],ans:"v157"},{p:"g23",choices:["g08","g15","g11"],ans:"g08"},{p:"s12",choices:["s06","g11","v063"],ans:"s06"}]},{id:"market",pt:"Mercado em Adis",en:"Addis Market",turns:[{p:"g01",choices:["g02","g11","g22"],ans:"g02"},{p:"l13_4",choices:["l13_5","g08","g14"],ans:"l13_5"},{p:"l13_6",choices:["v153","g11","g20"],ans:"v153"},{p:"g09",choices:["v156","g15","g11"],ans:"v156"},{p:"s13",choices:["g21","g19","g11"],ans:"g21"}]}],Me=["l03_1","l03_2","l03_3","l03_4","g02","s02"],Le=["g01","g03","g07","g08","g09"];let _=0,W=[],H=null;function w(){return window.UniLingo||null}function ie(){const e=w();return e&&typeof e.lang=="function"?e.lang():"pt"}function S(){return ie()==="pt"}function m(e){const t=w();return t&&typeof t.esc=="function"?t.esc(e):String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function L(e){const t=w();if(t&&typeof t.sh=="function")return t.sh(e);const a=(e||[]).slice();for(let s=a.length-1;s>0;s--){const i=Math.floor(Math.random()*(s+1));[a[s],a[i]]=[a[i],a[s]]}return a}function F(){const e=w();if(e&&typeof e.today=="function")return e.today();const t=new Date;return t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0")}function B(){const e=w();return Math.max(0,Number(e&&e.state&&e.state.xp||0))}function C(e){return e?S()?e.ppt||e.tr||"":e.pen||e.tr||"":""}function E(e){return e&&(e[ie()]||e.en||e.pt||e.am)||""}function T(e,t,a,s){const i=w();return i&&typeof i.play=="function"&&window.UniLingoAudio?.playable(e,!!t)?i.play(e,!!t,a||1,s):Promise.resolve(!1)}function P(e,t){const a=w();if(!a||!Array.isArray(e)||!e.length)return;const s=Array.from(new Set(e.filter(Boolean)));typeof a.preloadBatch=="function"?a.preloadBatch(s,!!t):typeof a.preloadAudio=="function"&&s.slice(0,12).forEach(i=>{a.preloadAudio(i,!1),t&&a.preloadAudio(i,!0)})}function oe(){try{window.UniLingoAccounts&&typeof window.UniLingoAccounts.syncActiveSnapshot=="function"&&window.UniLingoAccounts.syncActiveSnapshot()}catch{}}function J(){const e=B(),t=F(),a=w(),s=a&&a.state&&a.state.act&&a.state.act[t]?Math.max(0,Number(a.state.act[t].xp||0)):0;return{dailyGoal:20,dailyDate:t,dailyStartXp:Math.max(0,e-s),claimedChests:[],sprintBestMs:null,readingAid:a?.state?.readingAid||"full",peekEnabled:!1}}function Ee(e){const t=J(),a=e&&typeof e=="object"?e:{},s=Y.includes(Number(a.dailyGoal))?Number(a.dailyGoal):20,q=a.readingAid||t.readingAid,i=q==="syllables"||q==="pure"?q:"full",d=F(),f=B(),o=w(),g=o&&o.state&&o.state.act&&o.state.act[d]?Math.max(0,Number(o.state.act[d].xp||0)):0;let u=typeof a.dailyDate=="string"&&a.dailyDate?a.dailyDate:d,r=typeof a.dailyStartXp=="number"&&!Number.isNaN(a.dailyStartXp)?Math.max(0,a.dailyStartXp):t.dailyStartXp;u!==d?(u=d,r=Math.max(0,f-g)):f<r&&(r=f);let n=Array.isArray(a.claimedChests)?Array.from(new Set(a.claimedChests.map(b=>Math.floor(Number(b))).filter(b=>b>=k&&b%k===0))).sort((b,h)=>b-h):[];if(f<k&&n.length&&g===0){const b=n[n.length-1];f<b&&(n=[])}const c=typeof a.sprintBestMs=="number"&&a.sprintBestMs>0?Math.round(a.sprintBestMs):null;return{dailyGoal:s,dailyDate:u,dailyStartXp:r,claimedChests:n,sprintBestMs:c,readingAid:i,peekEnabled:!!a.peekEnabled}}let y=J();function X(){try{const e=JSON.parse(localStorage.getItem(ee)||"null");y=Ee(e)}catch{y=J()}return re(),y}function D(e){try{localStorage.setItem(ee,JSON.stringify(y))}catch{}e||oe()}function Ae(){const e=F();y.dailyDate!==e&&X();const t=w(),a=B(),s=t&&t.state&&t.state.act&&t.state.act[e]?Math.max(0,Number(t.state.act[e].xp||0)):0;return Math.max(0,a-y.dailyStartXp,s)}function re(){if(typeof document>"u"||!document.documentElement)return;const e=y.readingAid||"full";e==="full"?document.documentElement.removeAttribute("data-reading-aid"):document.documentElement.setAttribute("data-reading-aid",e)}function le(){return y.dailyGoal||20}function de(e){const t=Number(e),a=Y.includes(t)?t:20;return y.dailyGoal=a,D(),U(),a}function K(){return y.readingAid||"full"}function ce(e){const t=e==="syllables"||e==="pure"?e:"full";return y.readingAid=t,re(),D(),document.querySelectorAll(".ra-revealed").forEach(a=>a.classList.remove("ra-revealed")),ue(),t}function z(){const e=B(),t=Math.floor(e/k)*k,a=[];for(let s=k;s<=t;s+=k)y.claimedChests.includes(s)||a.push(s);return a}function Q(){const e=B(),t=z();return t.length?t[0]:Math.max(k,(Math.floor(e/k)+1)*k)}function Ce(e){const t=Math.max(0,Math.floor(Number(e)||0));if(!t)return 0;let a=t;try{if(window.UniLingoRewards&&typeof window.UniLingoRewards.getState=="function"){const i=window.UniLingoRewards.getState();i.coins=Math.max(0,Number(i.coins||0))+t,a=i.coins,w()&&typeof w().save=="function"&&w().save(),typeof window.UniLingoRewards.syncHeader=="function"&&window.UniLingoRewards.syncHeader(),typeof window.UniLingoRewards.playSfx=="function"&&window.UniLingoRewards.playSfx("unlock")}else w()&&w().state&&(w().state.rewards=w().state.rewards||{_init:!0,coins:0},w().state.rewards.coins=Math.max(0,Number(w().state.rewards.coins||0))+t,a=w().state.rewards.coins,typeof w().save=="function"&&w().save());const s=localStorage.getItem("unilingo-avatar-v1");if(s){const i=JSON.parse(s);i&&typeof i=="object"&&(i.lastCoinRewardAt=Date.now(),localStorage.setItem("unilingo-avatar-v1",JSON.stringify(i)))}}catch{}return a}function Te(){const e=z();if(!e.length)return null;const t=e[0];y.claimedChests.push(t),y.claimedChests.sort((s,i)=>s-i),Ce(A),D();const a=S();return w()&&typeof w().toast=="function"&&w().toast(a?`Baú de ${t} XP aberto! +${A} Moedas para seu Avatar!`:`${t} XP Progress Chest opened! +${A} Coins for your Avatar!`),U(),t}function I(){if(typeof document>"u"||document.getElementById(ae))return;const e=document.createElement("style");e.id=ae,e.textContent=`.w7-goal-strip{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--card);border:2px solid var(--line);border-radius:20px;padding:12px 16px;margin:14px 0;max-width:100%;box-sizing:border-box}.w7-goal-left{display:flex;align-items:center;gap:12px;min-width:0;flex:1 1 240px}.w7-ring-wrap{position:relative;width:58px;height:58px;flex:none;display:grid;place-items:center}.w7-ring-wrap svg{width:58px;height:58px;transform:rotate(-90deg)}.w7-ring-txt{position:absolute;font-size:12px;font-weight:800;color:var(--gd);text-align:center;line-height:1.1}.w7-goal-info{min-width:0;flex:1}.w7-goal-info strong{display:block;font-size:15px;line-height:1.25}.w7-goal-info small{display:block;color:var(--mut);font-size:13px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.w7-goal-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.w7-goal-pills{display:inline-flex;border:2px solid var(--line);border-radius:12px;overflow:hidden;background:var(--bg)}.w7-goal-pills button{border:0;background:none;padding:6px 10px;min-height:36px;font-size:13px;font-weight:700;color:var(--ink)}.w7-goal-pills button[aria-pressed=true]{background:var(--g);color:#fff}.w7-chest-btn{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 12px;border-radius:12px;border:2px solid var(--gold);background:var(--warm);color:var(--gold-ink);font-weight:800;font-size:13px;white-space:nowrap}.w7-chest-btn.ready{background:var(--gold);color:#1d1600;box-shadow:0 3px #b38700;animation:pop 1.8s infinite}.w7-chest-btn[disabled]{opacity:.78;cursor:default}.w7-toolbar{grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:12px;align-items:stretch;margin:8px 0 4px;width:100%}.w7-tool-card{flex:1 1 280px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0;max-width:100%}.w7-tool-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.w7-tool-hd b{font-size:14.5px}.w7-ra-pills{display:flex;flex-wrap:wrap;gap:6px}.w7-ra-btn{min-height:38px;padding:6px 11px;border-radius:10px;border:2px solid var(--line);background:var(--bg);font-size:13px;font-weight:700}.w7-ra-btn[aria-pressed=true]{background:var(--g);border-color:var(--g);color:#fff}.w7-peek-btn{min-height:40px;padding:7px 13px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-weight:700;font-size:13.5px;display:inline-flex;align-items:center;gap:6px}.w7-peek-btn[aria-pressed=true]{background:var(--soft);border-color:var(--gd);color:var(--gd)}html[data-reading-aid=syllables] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr):not(.ra-revealed),html[data-reading-aid=pure] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr,.sy):not(.ra-revealed){filter:blur(5px);opacity:.44;cursor:pointer;-webkit-user-select:none;user-select:none;border-radius:6px;transition:filter .15s ease,opacity .15s ease}html[data-reading-aid=syllables] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr).ra-revealed,html[data-reading-aid=pure] #app :is(.it,.flash,.msg,.c33-sess-box,.saying,.icon-card,.w7-card) :is(.tr,.pr,.sy).ra-revealed{filter:none;opacity:1}.w7-ra-note{font-size:12.5px;color:var(--mut);line-height:1.4}.w7-panel{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:18px;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}.w7-panel-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}.w7-panel-hd h3{margin:0;font-size:18px}.w7-pill-info{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;background:var(--bg);border:1.5px solid var(--line);font-size:12.5px;font-weight:700;color:var(--gd)}.w7-fidel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}.w7-fidel-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:112px;padding:12px 8px;border-radius:18px;border:2px solid var(--line);border-bottom-width:4px;background:var(--bg);text-align:center}.w7-fidel-tile .am{font-size:clamp(34px,7vw,48px);line-height:1.15;color:var(--ink)}.w7-fidel-tile small{font-size:12px;color:var(--mut);line-height:1.3}.w7-fidel-tile.ok{border-color:var(--g);background:var(--soft)}.w7-fidel-tile.no{border-color:var(--red);background:light-dark(#ffe9ec,#3a1218)}.w7-syl-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;justify-content:center}.w7-syl-pill{display:inline-flex;align-items:center;padding:6px 12px;border-radius:12px;background:var(--soft);border:1.5px solid var(--gd);font-family:var(--am);font-size:22px;font-weight:700;color:var(--ink)}.w7-cue-box{background:var(--warm);border:1.5px solid var(--warm-line);border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.45;margin-top:8px}.w7-echo-stage{text-align:center;padding:18px 12px;background:var(--bg);border:2px solid var(--line);border-radius:18px;margin:10px 0}.w7-echo-stage .am{font-size:clamp(30px,5vw,44px);margin-bottom:6px}.w7-echo-beats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0}.w7-beat{padding:10px 6px;border-radius:14px;border:2px solid var(--line);background:var(--bg);text-align:center;font-size:12.5px;font-weight:700;color:var(--mut)}.w7-beat.active{border-color:var(--g);background:var(--soft);color:var(--gd);box-shadow:0 0 0 3px #0b6b4526}.w7-beat.turn{border-color:var(--gold);background:var(--warm);color:var(--gold-ink)}.w7-conf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}@media(min-width:640px){.w7-conf-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}.w7-conf-btn{min-height:48px;padding:8px 10px;border-radius:12px;border:2px solid var(--line);border-bottom-width:4px;background:var(--bg);font-weight:700;font-size:13.5px}.w7-conf-btn.again{border-color:var(--red);color:var(--red)}.w7-conf-btn.hard{border-color:#d99b00;color:var(--gold-ink)}.w7-conf-btn.good{border-color:var(--gd);color:var(--gd)}.w7-conf-btn.easy{border-color:var(--g);background:var(--soft);color:var(--gd)}.w7-peek-card{background:var(--bg);border:2px solid var(--line);border-radius:18px;padding:18px;text-align:center}.w7-peek-card .am{font-size:clamp(34px,6vw,50px)}.w7-peek-steps{display:flex;justify-content:center;gap:6px;margin-bottom:10px}.w7-peek-dot{width:28px;height:6px;border-radius:99px;background:var(--line)}.w7-peek-dot.on{background:var(--g)}.w7-modal-bg{position:fixed;inset:0;background:#0000008c;z-index:80;display:grid;place-items:center;padding:16px}.w7-modal{background:var(--bg);border:2px solid var(--line);border-radius:22px;padding:20px;width:100%;max-width:460px;max-height:88vh;overflow-y:auto;box-sizing:border-box}.w7-chest-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:8px;margin-top:12px}.w7-chest-card{border:2px solid var(--line);border-radius:14px;padding:10px;text-align:center;background:var(--card)}.w7-chest-card.open{border-color:var(--gold);background:var(--warm)}.w7-chest-card.done{border-color:var(--g);background:var(--soft)}html[data-easy="1"] .w7-fidel-tile{min-height:128px}html[data-easy="1"] .w7-conf-btn,html[data-easy="1"] .w7-ra-btn,html[data-easy="1"] .w7-peek-btn{min-height:50px;font-size:15px}@media(max-width:520px){.w7-panel{padding:14px 12px}.w7-goal-strip{padding:11px 12px}.w7-echo-beats{grid-template-columns:minmax(0,1fr)}}`,document.head.appendChild(e)}function O(){const e=S(),t=le(),a=Ae(),s=Math.min(100,Math.round(a/Math.max(1,t)*100)),i=24,d=+(2*Math.PI*i).toFixed(2),f=+(d*(1-s/100)).toFixed(2),o=z(),g=Q(),u=B(),r=a>=t?e?"Meta de hoje concluída! አንበሳ (Leão)!":"Today's goal reached! አንበሳ (Lion)!":a>0?e?`Faltam ${t-a} XP — um passo tranquilo de cada vez.`:`${t-a} XP to go — steady, gentle progress.`:e?"Comece com 1 cartão ou 1 áudio hoje.":"Start with just 1 card or 1 audio clip today.",n=o.length?e?`🎁 Abrir Baú (+${A})`:`🎁 Claim Chest (+${A})`:e?`🎁 Baú ${u}/${g} XP`:`🎁 Chest ${u}/${g} XP`;return`<div class="w7-goal-strip" id="w7-goal-strip" data-w7-goal>
<div class="w7-goal-left">
<div class="w7-ring-wrap" aria-hidden="true">
<svg viewBox="0 0 58 58">
<circle cx="29" cy="29" r="${i}" fill="none" stroke="var(--line)" stroke-width="6"/>
<circle cx="29" cy="29" r="${i}" fill="none" stroke="${a>=t?"var(--gold)":"var(--g)"}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${d}" stroke-dashoffset="${f}"/>
</svg>
<span class="w7-ring-txt">${Math.min(a,999)}<br><span style="font-size:10px;color:var(--mut)">/${t}</span></span>
</div>
<div class="w7-goal-info">
<strong>${e?"Meta Diária":"Daily Goal"} · ${a}/${t} XP</strong>
<small>${m(r)}</small>
</div>
</div>
<div class="w7-goal-right">
<div class="w7-goal-pills" role="group" aria-label="${e?"Escolher meta diária":"Select daily goal"}">
${Y.map(c=>`<button type="button" data-w7-goal-set="${c}" aria-pressed="${t===c}">${c} XP</button>`).join("")}
</div>
<button type="button" class="w7-chest-btn ${o.length?"ready":""}" data-w7-chest-open>
${n}
</button>
</div>
</div>`}function pe(){const e=document.getElementById("w7-chest-modal");e&&e.remove();const t=S(),a=B(),s=z(),i=Math.max(200,Math.ceil((a+k)/k)*k),d=[];for(let u=k;u<=i&&d.length<8;u+=k)d.push(u);const f=document.createElement("div");f.className="w7-modal-bg",f.id="w7-chest-modal",f.innerHTML=`<div class="w7-modal" role="dialog" aria-modal="true" aria-label="${t?"Baús de Progresso":"Progress Chests"}">
<div class="w7-panel-hd">
<h3>🎁 ${t?"Baús de Progresso":"Progress Chests"}</h3>
<button type="button" class="ib" id="w7-chest-close" aria-label="${t?"Fechar":"Close"}">✕</button>
</div>
<p class="small mut" style="margin:0 0 8px">${t?`A cada ${k} XP você libera um Baú com +${A} Moedas para vestir seu Avatar.`:`Every ${k} XP unlocks a Progress Chest with +${A} Coins for your Avatar.`}</p>
<div class="w7-pill-info">${t?"Seu XP atual":"Your XP"}: ${a} XP</div>
<div class="w7-chest-list">
${d.map(u=>{const r=y.claimedChests.includes(u),n=!r&&a>=u,c=r?"done":n?"open":"",b=r?t?"Aberto ✓":"Claimed ✓":n?t?`+${A} Moedas!`:`+${A} Coins!`:`${Math.max(0,u-a)} XP`;return`<div class="w7-chest-card ${c}">
<div style="font-size:24px">${r?"🪙":n?"🎁":"🔒"}</div>
<b style="display:block;font-size:14px">${u} XP</b>
<small class="mut">${b}</small>
</div>`}).join("")}
</div>
<div class="lnav" style="margin-top:16px">
${s.length?`<button type="button" class="btn y" id="w7-chest-claim-btn">🎁 ${t?`Abrir Baú (${s[0]} XP) · +${A} Moedas`:`Open Chest (${s[0]} XP) · +${A} Coins`}</button>`:`<span class="small mut">${t?`Próximo baú aos ${Q()} XP`:`Next chest unlocks at ${Q()} XP`}</span>`}
<button type="button" class="btn o" id="w7-chest-ok">${t?"Fechar":"Done"}</button>
</div>
</div>`,document.body.appendChild(f);const o=()=>f.remove();f.onclick=u=>{u.target===f&&o()},f.querySelector("#w7-chest-close").onclick=o,f.querySelector("#w7-chest-ok").onclick=o;const g=f.querySelector("#w7-chest-claim-btn");g&&(g.onclick=()=>{Te(),pe()})}function U(){document.querySelectorAll("[data-w7-goal-mount], #w7-goal-strip").forEach(e=>{if(e.id==="w7-goal-strip"){const t=document.createElement("div");t.innerHTML=O(),e.replaceWith(t.firstElementChild)}else e.innerHTML=O()})}function Pe(e){I(),X();const t=typeof e=="string"?document.querySelector(e):e||document.getElementById("app");if(!t)return"";const a=t.querySelector("#w7-goal-strip");if(a){const f=document.createElement("div");return f.innerHTML=O(),a.replaceWith(f.firstElementChild),""}const s=document.createElement("div");s.innerHTML=O();const i=s.firstElementChild,d=t.querySelector("section, .emap-grid, .path-hdr");return d&&d.nextSibling?t.insertBefore(i,d.nextSibling):t.appendChild(i),""}function Z(){const e=S(),t=K(),a=[{id:"full",pt:"Apoio Total",en:"Full Support"},{id:"syllables",pt:"Só Sílabas",en:"Syllables Only"},{id:"pure",pt:"Desafio Fidel Puro",en:"Pure Fidel"}],s=t==="full"?e?"Mostra Fidel, sílabas e pronúncia juntos.":"Shows Fidel script, syllables, and pronunciation together.":t==="syllables"?e?"Mostra Fidel + sílabas; toque na pronúncia para espiar.":"Shows Fidel + syllables; tap veiled pronunciation to reveal.":e?"Apenas Fidel visível; toque nas sílabas ou pronúncia para revelar.":"Fidel only visible; tap veiled syllables or hints to reveal.";return`<div class="w7-ra-box" data-w7-ra-box>
<div class="w7-tool-hd">
<b>${e?"Apoio de Leitura (Fidel)":"Reading Aid Mode"}</b>
<span class="w7-pill-info">${m(a.find(i=>i.id===t)[e?"pt":"en"])}</span>
</div>
<div class="w7-ra-pills" role="group" aria-label="${e?"Apoio de Leitura":"Reading Aid Mode"}">
${a.map(i=>`<button type="button" class="w7-ra-btn" data-w7-ra="${i.id}" aria-pressed="${t===i.id}">${m(e?i.pt:i.en)}</button>`).join("")}
</div>
<div class="w7-ra-note">${m(s)}</div>
</div>`}function ue(){document.querySelectorAll("[data-w7-ra-box]").forEach(e=>{const t=document.createElement("div");t.innerHTML=Z(),e.replaceWith(t.firstElementChild)})}function fe(e){I();const t=Z();if(e&&typeof e=="object"&&e.nodeType===1){let a=e.querySelector("[data-w7-ra-mount]");a||(a=document.createElement("div"),a.setAttribute("data-w7-ra-mount","1"),a.className="box",a.style.marginTop="14px",e.appendChild(a)),a.innerHTML=t}return t}function Be(e){I();const t=S(),a=w(),s=e||a&&a.state&&a.state.mode||"cards",d=[{id:"tiles",am:"ቃላት",pt:"Montar Frase",en:"Sentence Tiles",d_pt:"Ordene palavras em amárico",d_en:"Tap word tiles in order"},{id:"repair",am:"ፈውስ",pt:"Consertar Erros",en:"Mistake Repair",d_pt:"Rodada calma de 5 itens",d_en:"Calm 5-item mistake fix"},{id:"sprint",am:"ፍጥነት",pt:"Desafio Relâmpago",en:"Quick Sprint",d_pt:"8 pares sem pressão",d_en:"8 pairs, personal best"},{id:"tricky",am:"ጽናት",pt:"Palavras Persistentes",en:"Tricky Word Helper",d_pt:"Áudio lento + sílabas + dica",d_en:"Slow audio + syllables + cue"},{id:"deck",am:"ባለቤት",pt:"Meu Baralho",en:"My Saved Deck",d_pt:"Favoritos e revisão guiada",d_en:"Starred + scheduled cards"},{id:"roleplay",am:"ውይይት",pt:"Diálogo Guiado",en:"Role-Play Bubbles",d_pt:"Igreja, café e mercado",d_en:"Church, coffee & market"},{id:"fidel",am:"ፊደል",pt:"Som → Fidel",en:"Sound-to-Fidel",d_pt:"Ouça e toque na letra certa",d_en:"Hear sound, tap Fidel tile"},{id:"echo",am:"ድምፅ",pt:"Eco Lento → Normal",en:"Slow Echo",d_pt:"0.75× → sua vez → 1.0×",d_en:"0.75× → your turn → 1.0×"}].map(o=>`<button class="mode" type="button" data-mode="${o.id}" aria-pressed="${s===o.id}">
<span class="am">${o.am}</span>
<b>${m(t?o.pt:o.en)}</b>
<span class="small mut">${m(t?o.d_pt:o.d_en)}</span>
</button>`).join(""),f=`<div class="w7-toolbar" data-w7-toolbar>
<div class="w7-tool-card">
<div class="w7-tool-hd">
<b>${t?"Espiar Dica (Passo a Passo)":"Step-by-Step Peek"}</b>
<button type="button" class="w7-peek-btn" data-w7-peek-toggle aria-pressed="${!!y.peekEnabled}">
${y.peekEnabled?t?"✓ Ativado (3 passos)":"✓ On (3 steps)":t?"Ativar Espiar Dica":"Enable Peek"}
</button>
</div>
<div class="w7-ra-note">${t?"Revela 1 coisa por vez nos cartões (Fidel + Áudio → Sílabas → Significado) sem sobrecarregar.":"Reveals 1 layer at a time on cards (Fidel + Audio → Syllables → Meaning) without overwhelm."}</div>
</div>
<div class="w7-tool-card">${Z()}</div>
</div>`;return d+f}function j(){const e=w();if(!e)return[];const t=e.BY||{};return Object.values(t).filter(s=>s&&s.id&&s.am&&(s.pt||s.en))}function Re(e,t,a,s){const i=w(),d=i&&typeof i.poolForItem=="function"&&i.poolForItem(e)||j(),f=L([...t||[],...d]),o=a(e),g=new Set([o]),u=[];for(const r of f){if(u.length>=(s||3))break;if(!r||!r.id||r.id===e.id)continue;const n=a(r);!n||g.has(n)||(g.add(n),u.push(r))}return L([e,...u])}function ge(e){if(!y.peekEnabled||!e)return;const t=e.querySelector("#fc");if(!t||t.dataset.w7PeekBound==="1")return;const a=w();if(!a||!a.state||(a.state.mode||"cards")!=="cards")return;const s=t.querySelector(".am");if(!s||!!t.querySelector(".mn"))return;const d=s.textContent.trim(),f=a.BY||{},o=Object.values(f).find(n=>n&&n.am===d);if(!o)return;t.dataset.w7PeekBound="1";let g=1;const u=S(),r=()=>{const n=e.querySelector("#fc");if(!n)return;n.innerHTML=`<div class="w7-peek-card" style="width:100%;border:0;background:none;padding:4px">
<div class="w7-peek-steps" aria-hidden="true">
<span class="w7-peek-dot ${g>=1?"on":""}"></span>
<span class="w7-peek-dot ${g>=2?"on":""}"></span>
<span class="w7-peek-dot ${g>=3?"on":""}"></span>
</div>
<div class="small mut" style="margin-bottom:6px">${g===1?u?"Passo 1 de 3 · Fidel e Áudio":"Step 1 of 3 · Script & Audio":g===2?u?"Passo 2 de 3 · Sílabas e Som":"Step 2 of 3 · Syllables & Sound":u?"Passo 3 de 3 · Significado Completo":"Step 3 of 3 · Full Meaning"}</div>
<div class="am">${o.am}</div>
${g>=2?`<div class="tr" style="margin-top:8px;font-weight:700;color:var(--gd)">${m(o.tr||"")}</div>
${C(o)?`<div class="pr">${a.t("pron")}: <b>${m(C(o))}</b></div>`:""}
${o.syl?`<div class="sy">${a.t("syl")}: <span>${o.syl}</span></div>`:""}`:""}
${g>=3?`<div class="mn" style="font-size:19px;font-weight:700;margin-top:10px">${m(E(o))}</div>`:""}
<div class="ctl" style="justify-content:center;margin-top:12px">
<button class="ib p" type="button" data-a="play" data-id="${m(o.id)}">${u?"▶ Ouvir":"▶ Play"}</button>
<button class="ib" type="button" data-a="slow" data-id="${m(o.id)}">${u?"🐢 Devagar":"🐢 Slow"}</button>
${g<3?`<button class="btn y" type="button" id="w7-peek-next">${u?"Próxima Dica →":"Reveal Next Step →"}</button>`:""}
</div>
</div>`;const c=n.querySelector("#w7-peek-next");c&&(c.onclick=b=>{b.stopPropagation(),g=Math.min(3,g+1),r(),g===2&&T(o.id,!0,1)})};r()}function me(e,t){const a=w(),s=S(),i=[...t&&t.cards?t.cards:[],...a.COURSE33_ITEMS||[],...j()],d=new Set,f=[];for(const n of i){if(!n||!n.id||d.has(n.id)||!n.am)continue;const b=n.am.replace(/[—/]/g," ").trim().split(/\s+/).filter(Boolean);b.length>=2&&b.length<=7&&!n.am.includes("—")&&(d.add(n.id),f.push({item:n,words:b}))}const o=L(f).slice(0,8);if(!o.length){e.innerHTML=`<div class="w7-panel"><p class="mut">${s?"Nenhuma frase disponível.":"No phrases available."}</p></div>`;return}P(o.map(n=>n.item.id),!1);let g=0,u=0;const r=()=>{if(g>=o.length){window.UniLingoRewards&&typeof window.UniLingoRewards.onComplete=="function"&&window.UniLingoRewards.onComplete({score:u,total:o.length}),e.innerHTML=`<div class="w7-panel" style="text-align:center">
<div class="am" style="font-size:38px;color:var(--gd)">አንበሳ!</div>
<h3>${s?"Frases Montadas!":"Sentences Built!"}</h3>
<p>${s?`Você completou ${u} de ${o.length} frases.`:`You completed ${u} of ${o.length} phrases.`}</p>
<button type="button" class="btn y" id="w7-tiles-again">${a.t("again")}</button>
</div>`,e.querySelector("#w7-tiles-again").onclick=()=>me(e,t);return}const{item:n,words:c}=o[g];let b=[],h=!1;const $=L(c.map((p,v)=>({w:p,i:v}))),l=()=>{e.innerHTML=`<div class="w7-panel">
<div class="w7-panel-hd">
<h3>🧩 ${s?"Montar Frase":"Sentence Tiles"}</h3>
<span class="w7-pill-info">${g+1} / ${o.length}</span>
</div>
<p style="margin:0 0 8px"><b>${s?"Traduza para o amárico:":"Build in Amharic:"}</b> “${m(E(n))}”</p>
<div class="ctl" style="margin:0 0 8px">
<button type="button" class="ib p" data-a="play" data-id="${m(n.id)}">${s?"▶ Ouvir":"▶ Listen"}</button>
<button type="button" class="ib" data-a="slow" data-id="${m(n.id)}">${s?"🐢 Devagar":"🐢 Slow"}</button>
<button type="button" class="ib" id="w7-tile-hint">${s?"💡 Dica gentil":"💡 Gentle hint"}</button>
</div>
<div class="tiles" aria-label="${s?"Sua resposta":"Your answer"}">
${b.length?b.map((p,v)=>`<button class="tile" type="button" data-placed="${v}">${m(p.w)}</button>`).join(""):`<span class="small mut" style="align-self:center">${s?"Toque nas palavras abaixo na ordem certa…":"Tap the words below in order…"}</span>`}
</div>
<div class="tiles" style="border-style:solid" aria-label="${s?"Banco de palavras":"Word bank"}">
${$.map((p,v)=>b.includes(p)?"":`<button class="tile" type="button" data-bank="${v}">${m(p.w)}</button>`).join("")}
</div>
<div class="fb" aria-live="polite">
<button type="button" class="btn" id="w7-tile-chk" ${h||!b.length?"disabled":""}>${a.t("check")}</button>
<button type="button" class="btn o" id="w7-tile-clr" ${h||!b.length?"disabled":""}>${a.t("clear")}</button>
<span id="w7-tile-fb"></span>
</div>
</div>`,e.querySelectorAll("[data-bank]").forEach(p=>{p.onclick=()=>{h||(b.push($[+p.dataset.bank]),l())}}),e.querySelectorAll("[data-placed]").forEach(p=>{p.onclick=()=>{h||(b.splice(+p.dataset.placed,1),l())}}),e.querySelector("#w7-tile-clr").onclick=()=>{h||(b=[],l())},e.querySelector("#w7-tile-hint").onclick=()=>{if(h)return;const p=b.length;if(p>=c.length)return;const v=c[p],x=$.find(M=>M.w===v&&!b.includes(M));x&&(b.push(x),l())},e.querySelector("#w7-tile-chk").onclick=()=>{if(h)return;const p=b.map(M=>M.w).join(" "),v=c.join(" "),x=e.querySelector("#w7-tile-fb");p===v?(h=!0,u++,a.hit(n.id),a.gain(3),a.feedback&&a.feedback(!0,{id:n.id,xp:3,el:x}),T(n.id,!1,1),x.innerHTML=`<span style="color:var(--gd)">${a.t("right")}</span> <button type="button" class="btn y" id="w7-tile-next">${a.t("next")} →</button>`,x.querySelector("#w7-tile-next").onclick=()=>{g++,r()}):(a.feedback&&a.feedback(!1,{id:n.id,el:x,label:s?"Quase! Ajuste a ordem sem pressa.":"Almost! Adjust the order calmly."}),x.innerHTML=`<span style="color:var(--red)">${s?"Quase lá! Toque em uma palavra para ajustar.":"Almost! Tap any tile to adjust."}</span>`)}};l()};r()}function be(e){const t=w(),a=S(),s=t.BY||{},i=Object.keys(t.state&&t.state.miss||{}).filter(n=>s[n]),d=i.length>0,o=(d?L(i):Le.filter(n=>s[n])).slice(0,5).map(n=>s[n]).filter(Boolean);if(!o.length){e.innerHTML=`<div class="w7-panel"><p class="mut">${a?"Nenhum item para revisar.":"No items to review."}</p></div>`;return}P(o.map(n=>n.id),!0);let g=0,u=0;const r=()=>{if(g>=o.length){t.gain(5),window.UniLingoRewards&&typeof window.UniLingoRewards.onComplete=="function"&&window.UniLingoRewards.onComplete({score:u,total:o.length}),e.innerHTML=`<div class="w7-panel" style="text-align:center">
<div class="am" style="font-size:38px;color:var(--gd)">ተስተካክሏል!</div>
<h3>${a?"Rodada Consertada (+5 XP Bônus)!":"Repair Complete (+5 Bonus XP)!"}</h3>
<p>${a?`Você revisou ${u} de ${o.length} palavras com calma.`:`You repaired ${u} of ${o.length} words calmly.`}</p>
<button type="button" class="btn y" id="w7-rep-again">${t.t("again")}</button>
</div>`,e.querySelector("#w7-rep-again").onclick=()=>be(e);return}const n=o[g],c=Re(n,null,h=>E(h),3);let b=!1;e.innerHTML=`<div class="w7-panel w7-card">
<div class="w7-panel-hd">
<h3>🩹 ${a?"Consertar Erros":"Mistake Repair"}</h3>
<span class="w7-pill-info">${g+1} / ${o.length}</span>
</div>
<p class="small mut" style="margin:0 0 10px">${d?a?"Sem pressa: ouça devagar e escolha o significado certo.":"No rush: listen slowly and pick the right meaning.":a?"Você está sem erros pendentes! Vamos reforçar 5 palavras essenciais.":"Zero mistakes pending! Let's polish 5 core essentials."}</p>
<div class="am" style="font-size:clamp(30px,5vw,42px)">${n.am}</div>
${n.syl?`<div class="sy" style="margin-top:4px">${t.t("syl")}: <span>${n.syl}</span></div>`:""}
<div class="tr" style="margin-top:4px;font-weight:700;color:var(--gd)">${m(n.tr||"")}</div>
<div class="pr">${t.t("pron")}: <b>${m(C(n))}</b></div>
<div class="ctl">
<button type="button" class="ib p" data-a="slow" data-id="${m(n.id)}">${a?"🐢 Ouvir Devagar":"🐢 Slow Audio"}</button>
<button type="button" class="ib" data-a="play" data-id="${m(n.id)}">▶ Normal</button>
</div>
<div class="opts">
${c.map((h,$)=>`<button type="button" class="opt" data-ropt="${$}">${m(E(h))}</button>`).join("")}
</div>
<div class="fb" aria-live="polite"></div>
</div>`,g>0&&T(n.id,!0,1),e.querySelectorAll("[data-ropt]").forEach(h=>{h.onclick=()=>{if(b)return;const l=c[+h.dataset.ropt].id===n.id,p=e.querySelector(".fb");l?(b=!0,u++,h.classList.add("ok"),t.hit(n.id),t.gain(2),t.feedback&&t.feedback(!0,{id:n.id,xp:2,el:h}),p.innerHTML=`<span style="color:var(--gd)">${a?"Consertado! +2 XP":"Repaired! +2 XP"}</span> <button type="button" class="btn y" id="w7-rep-next">${t.t("next")} →</button>`,p.querySelector("#w7-rep-next").onclick=()=>{g++,r()}):(h.classList.add("no"),h.disabled=!0,t.feedback&&t.feedback(!1,{id:n.id,el:h,label:a?"Ouça devagar mais uma vez e tente outra.":"Listen slowly once more and try another."}),p.innerHTML=`<span style="color:var(--red)">${a?"Tente outra opção — sem penalidade!":"Try another option — no penalty!"}</span>`)}})};r()}function N(){H&&(clearInterval(H),H=null)}function R(e){const t=Math.max(0,Math.floor(e/1e3)),a=Math.floor(t/60),s=t%60;return`${String(a).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function ve(e,t){N();const a=w(),s=S(),i=new Set,d=new Set,f=new Set,o=[];for(const l of L([...t&&t.quiz?t.quiz:[],...j()])){if(!l||!l.id||!l.am||!(l.pt||l.en))continue;const p=String(E(l)||"").trim();if(p&&!(i.has(l.id)||d.has(l.am)||f.has(p))&&(i.add(l.id),d.add(l.am),f.add(p),o.push(l),o.length>=8))break}if(o.length<4){e.innerHTML=`<div class="w7-panel"><p class="mut">${s?"Poucos itens no baralho.":"Not enough items in deck."}</p></div>`;return}P(o.map(l=>l.id),!1);const g=L(o),u=L(o);let r=null,n=o.length,c=null;const b=y.sprintBestMs?`${s?"Melhor tempo":"Best"}: ${R(y.sprintBestMs)}`:s?"Sem recorde ainda":"No personal best yet";e.innerHTML=`<div class="w7-panel">
<div class="w7-panel-hd">
<h3>⚡ ${s?"Desafio Relâmpago (8 Pares)":"Quick Match Sprint (8 Pairs)"}</h3>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<span class="w7-pill-info" id="w7-sprint-clk">⏱ 00:00</span>
<span class="w7-pill-info">${m(b)}</span>
</div>
</div>
<p class="small mut" style="margin:0 0 10px">${s?"Combine os 8 pares no seu ritmo — o relógio só mede seu recorde pessoal (nunca reprova!).":"Match all 8 pairs at your own pace — the timer gently tracks your personal best (never fails you!)."}</p>
<div class="match">
<div>${g.map(l=>`<button class="opt" type="button" data-s="a" data-id="${m(l.id)}"><span class="am">${l.am}</span></button>`).join("")}</div>
<div>${u.map(l=>`<button class="opt" type="button" data-s="b" data-id="${m(l.id)}">${m(E(l))}</button>`).join("")}</div>
</div>
<div class="fb" aria-live="polite"></div>
</div>`;const h=e.querySelector("#w7-sprint-clk"),$=()=>{c===null&&(c=Date.now(),H=setInterval(()=>{if(!e.isConnected){N();return}h&&(h.textContent="⏱ "+R(Date.now()-c))},250))};e.querySelectorAll(".opt").forEach(l=>{l.onclick=()=>{if(!l.disabled){if($(),l.dataset.s==="a"&&T(l.dataset.id,!1,1),!r||r.dataset.s===l.dataset.s){r&&r.classList.remove("sel"),r=l,l.classList.add("sel");return}if(r.dataset.id===l.dataset.id){if([r,l].forEach(p=>{p.classList.remove("sel"),p.classList.add("ok"),p.disabled=!0}),a.hit(l.dataset.id),a.gain(1),a.feedback&&a.feedback(!0,{id:l.dataset.id,xp:1,coins:1,el:l}),n--,r=null,n<=0){N();const p=Math.max(1e3,Date.now()-c),v=!y.sprintBestMs||p<y.sprintBestMs;v&&(y.sprintBestMs=p,D()),a.gain(5),window.UniLingoRewards&&typeof window.UniLingoRewards.onComplete=="function"&&window.UniLingoRewards.onComplete({score:o.length,total:o.length}),e.querySelector(".fb").innerHTML=`<span style="color:var(--gd)">${v?s?`🏆 Novo recorde pessoal: ${R(p)} (+5 XP)!`:`🏆 New personal best: ${R(p)} (+5 XP)!`:s?`Concluído em ${R(p)} (+5 XP)!`:`Finished in ${R(p)} (+5 XP)!`}</span> <button type="button" class="btn y" id="w7-sp-again">${a.t("again")}</button>`,e.querySelector("#w7-sp-again").onclick=()=>ve(e,t)}}else{const p=r;p.classList.add("no"),l.classList.add("no"),a.feedback&&a.feedback(!1,{id:l.dataset.id,el:l}),setTimeout(()=>{p.classList.remove("no","sel"),l.classList.remove("no")},500),r=null}}}})}function qe(e){const t=w(),a=S(),s=t.BY||{},i=t.state&&t.state.miss||{},d=Object.entries(i).filter(([r,n])=>n>=2&&s[r]).sort((r,n)=>n[1]-r[1]).map(([r])=>({item:s[r],count:i[r]})),f=d.length?d:Object.entries(i).filter(([r])=>s[r]).sort((r,n)=>n[1]-r[1]).map(([r,n])=>({item:s[r],count:n})),o=f.length===0,g=o?Me.map(r=>s[r]).filter(Boolean).map(r=>({item:r,count:0})):f.slice(0,8);P(g.map(r=>r.item.id),!0),e.innerHTML=`<div class="w7-panel">
<div class="w7-panel-hd">
<h3>🔎 ${a?"Palavras Persistentes":"Tricky Word Helper"}</h3>
<span class="w7-pill-info">${g.length} ${a?"itens":"items"}</span>
</div>
<p class="small mut" style="margin:0 0 12px">${o?a?"Você não tem palavras difíceis acumuladas ainda! Aqui estão 6 palavras etíopes clássicas com sons ejetivos.":"No repeated misses yet! Here are 6 classic tricky Ethiopian words with ejective sounds.":a?"Palavras que apareceram 2+ vezes nos seus erros — ouça devagar, veja sílaba por sílaba e fixe com a dica.":"Words missed repeatedly — hear slow audio, see every syllable pill, and lock in the memory cue."}</p>
<div class="grid wide">
${g.map(({item:r,count:n})=>{const c=(r.syl||r.am).split(/[·\s]+/).map(h=>h.trim()).filter(Boolean),b=(a?r.note_pt:r.note_en)||(C(r)?`${a?"Leia devagar:":"Say slowly:"} ${C(r)}`:E(r));return`<div class="it w7-card">
<div class="badges">
${n>=2?`<span class="tag red">${a?`Errou ${n}×`:`Missed ${n}×`}</span>`:n===1?`<span class="tag">${a?"Revisar":"Review"}</span>`:`<span class="tag cat">${a?"Destaque":"Spotlight"}</span>`}
</div>
<div class="am">${r.am}</div>
<div class="w7-syl-row">${c.map(h=>`<span class="w7-syl-pill">${m(h)}</span>`).join("")}</div>
<div class="tr">${m(r.tr||"")}</div>
<div class="pr">${t.t("pron")}: <b>${m(C(r))}</b></div>
<div class="mn">${m(E(r))}</div>
<div class="w7-cue-box"><b>${a?"Dica de Memória:":"Memory Cue:"}</b> ${m(b)}</div>
<div class="ctl">
<button type="button" class="ib p" data-a="slow" data-id="${m(r.id)}">${a?"🐢 Lento":"🐢 Slow"}</button>
<button type="button" class="ib" data-a="play" data-id="${m(r.id)}">▶ Normal</button>
<button type="button" class="ib" data-w7-tricky-ok="${m(r.id)}">✓ ${a?"Dominei (+2 XP)":"Got it (+2 XP)"}</button>
</div>
</div>`}).join("")}
</div>
</div>`,e.querySelectorAll("[data-w7-tricky-ok]").forEach(r=>{r.onclick=()=>{const n=r.dataset.w7TrickyOk;t.hit(n),t.gain(2),t.feedback&&t.feedback(!0,{id:n,xp:2,el:r}),r.disabled=!0,r.textContent=a?"✓ Praticada":"✓ Practiced"}})}function we(){const e=F();try{const t=JSON.parse(localStorage.getItem(te)||"null");if(t&&typeof t=="object")return t.cards||(t.cards={}),(!t.reviewedToday||t.reviewedToday.date!==e)&&(t.reviewedToday={date:e,count:0}),t}catch{}return{cards:{},reviewedToday:{date:e,count:0}}}function _e(e){try{localStorage.setItem(te,JSON.stringify(e))}catch{}oe()}function De(e,t){const a=w(),s=we(),i=Date.now(),d=s.cards[e]||{reps:0,interval:0,ease:2.5,due:i};let f;if(t==="again")f={reps:0,interval:0,ease:Math.max(1.3,(d.ease||2.5)-.2),due:i+300*1e3,last:i},a.miss(e),a.feedback&&a.feedback(!1,{id:e,silentVisual:!0});else if(t==="hard"){const o=Math.max(1,d.reps===0?1:Math.round((d.interval||1)*1.2));f={reps:d.reps+1,interval:o,ease:Math.max(1.3,(d.ease||2.5)-.1),due:i+o*G,last:i},a.hit(e),a.gain(1),a.feedback&&a.feedback(!0,{id:e,xp:1,silentVisual:!0})}else if(t==="good"){const o=d.reps===0?1:d.reps===1?3:Math.max(2,Math.round((d.interval||1)*(d.ease||2.5)));f={reps:d.reps+1,interval:o,ease:d.ease||2.5,due:i+o*G,last:i},a.hit(e),a.gain(2),a.feedback&&a.feedback(!0,{id:e,xp:2,silentVisual:!0})}else{const o=d.reps===0?4:Math.max(4,Math.round((d.interval||2)*(d.ease||2.5)*1.3));f={reps:d.reps+1,interval:o,ease:Math.min(3,(d.ease||2.5)+.15),due:i+o*G,last:i},a.hit(e),a.gain(3),a.feedback&&a.feedback(!0,{id:e,xp:3,silentVisual:!0})}s.cards[e]=f,s.reviewedToday.count=(s.reviewedToday.count||0)+1,_e(s)}function he(e){const t=w(),a=S(),s=t.BY||{},i=(t.state&&Array.isArray(t.state.fav)?t.state.fav:[]).filter(l=>s[l]),d=we(),f=Date.now(),o=Object.keys(d.cards||{}).filter(l=>s[l]&&(d.cards[l].due||0)<=f),g=Object.keys(t.state&&t.state.miss||{}).filter(l=>s[l]),u=new Set,r=[],n=(l,p)=>{l.forEach(v=>{!u.has(v)&&s[v]&&(u.add(v),r.push({item:s[v],src:p}))})};n(i,a?"Favorito ★":"Starred ★"),n(o,a?"Revisão de Hoje":"Scheduled"),n(g,a?"Para Reforçar":"Needs Polish"),r.length||n(["g01","g03","g04","g06","g07","g08","g09","s01","s02","s03"],a?"Essencial":"Essential"),P(r.map(l=>l.item.id),!0);let c=0,b=(y.peekEnabled,1),h=!1;const $=()=>{if(c>=r.length){window.UniLingoRewards&&typeof window.UniLingoRewards.onComplete=="function"&&window.UniLingoRewards.onComplete({score:r.length,total:r.length}),e.innerHTML=`<div class="w7-panel" style="text-align:center">
<div class="am" style="font-size:38px;color:var(--gd)">ጎበዝ!</div>
<h3>${a?"Baralho Concluído!":"Saved Deck Complete!"}</h3>
<p>${a?`Você revisou todos os ${r.length} cartões do seu baralho.`:`You reviewed all ${r.length} cards in your saved deck.`}</p>
<button type="button" class="btn y" id="w7-dk-again">${t.t("again")}</button>
</div>`,e.querySelector("#w7-dk-again").onclick=()=>he(e);return}const{item:l,src:p}=r[c],v=h||y.peekEnabled&&b>=2,x=h||y.peekEnabled&&b>=3;e.innerHTML=`<div class="w7-panel w7-card">
<div class="w7-panel-hd">
<h3>🗂️ ${a?"Meu Baralho":"My Saved Deck"}</h3>
<div style="display:flex;gap:6px;flex-wrap:wrap">
<span class="w7-pill-info">${m(p)}</span>
<span class="w7-pill-info">${c+1} / ${r.length}</span>
</div>
</div>
<div class="w7-peek-card">
<div class="am">${l.am}</div>
<div class="ctl" style="justify-content:center;margin-top:8px">
<button type="button" class="ib p" data-a="play" data-id="${m(l.id)}">${a?"▶ Ouvir":"▶ Play"}</button>
<button type="button" class="ib" data-a="slow" data-id="${m(l.id)}">${a?"🐢 Devagar":"🐢 Slow"}</button>
</div>
${v?`<div class="tr" style="margin-top:10px;font-weight:700;color:var(--gd)">${m(l.tr||"")}</div>
${C(l)?`<div class="pr">${t.t("pron")}: <b>${m(C(l))}</b></div>`:""}
${l.syl?`<div class="sy">${t.t("syl")}: <span>${l.syl}</span></div>`:""}`:""}
${x?`<div class="mn" style="font-size:20px;font-weight:700;margin-top:10px">${m(E(l))}</div>`:`<div style="margin-top:12px"><button type="button" class="btn y" id="w7-dk-rev">${y.peekEnabled&&b===1?a?"Espiar Sílabas →":"Peek Syllables →":a?"Mostrar Significado":"Show Meaning"}</button></div>`}
</div>
${x?`<p class="small mut" style="margin:12px 0 6px;text-align:center">${a?"Como foi lembrar desta palavra?":"How did remembering this feel?"}</p>
<div class="w7-conf-grid">
<button type="button" class="w7-conf-btn again" data-w7-rate="again">${a?"Repetir logo":"See again"}</button>
<button type="button" class="w7-conf-btn hard" data-w7-rate="hard">${a?"Com esforço":"Took effort"}</button>
<button type="button" class="w7-conf-btn good" data-w7-rate="good">${a?"Lembrei":"Remembered"}</button>
<button type="button" class="w7-conf-btn easy" data-w7-rate="easy">${a?"Muito fácil":"Effortless"}</button>
</div>`:""}
</div>`;const M=e.querySelector("#w7-dk-rev");M&&(M.onclick=()=>{y.peekEnabled&&b<3?(b++,b===3&&(h=!0)):h=!0,$(),h&&T(l.id,!1,1)}),e.querySelectorAll("[data-w7-rate]").forEach(xe=>{xe.onclick=()=>{const $e=xe.dataset.w7Rate;De(l.id,$e),$e==="again"&&r.push({item:l,src:p}),c++,b=1,h=!1,$()}})};$()}function Ie(e){const t=w(),a=S(),s=t.BY||{};let i=0;const d=f=>{i=f;const o=ne[i],g=o.turns.flatMap(c=>[c.p,...c.choices]);P(g,!1);let u=0;const r=[],n=()=>{const c=`<div class="ftags" style="margin-top:0">${ne.map((v,x)=>`<button type="button" class="ftag" data-w7-scen="${x}" aria-pressed="${x===i}">${m(a?v.pt:v.en)}</button>`).join("")}</div>`;if(u>=o.turns.length){t.gain(5),window.UniLingoRewards&&typeof window.UniLingoRewards.onComplete=="function"&&window.UniLingoRewards.onComplete({score:o.turns.length,total:o.turns.length}),e.innerHTML=`<div class="w7-panel">
<div class="w7-panel-hd"><h3>💬 ${a?"Diálogo Guiado":"Role-Play Bubbles"}</h3><span class="w7-pill-info">✓ +5 XP</span></div>
${c}
<div class="chat">${r.join("")}</div>
<div class="tip" style="margin-top:14px">
<b>${t.t("talkDone")}</b>
<div class="ctl" style="margin-top:8px">
<button type="button" class="btn y" id="w7-rp-again">${t.t("restart")}</button>
</div>
</div>
</div>`,e.querySelectorAll("[data-w7-scen]").forEach(v=>v.onclick=()=>d(+v.dataset.w7Scen)),e.querySelector("#w7-rp-again").onclick=()=>d(i);return}const b=o.turns[u],h=s[b.p];if(!h){u++,n();return}const $=L(b.choices.map(v=>s[v]).filter(Boolean)),l=(v,x)=>`<div class="msg ${x}">
<div class="who">${x==="A"?a?"Anfitrião Etíope":"Ethiopian Host":t.t("you")}</div>
<div class="am">${v.am}</div>
<div class="tr small">${m(v.tr||"")}</div>
<div class="pr small">${m(C(v))}</div>
<div class="mn small">${m(E(v))}</div>
${t.ctl(v,1)}
</div>`;e.innerHTML=`<div class="w7-panel">
<div class="w7-panel-hd">
<h3>💬 ${a?"Diálogo Guiado":"Role-Play Bubbles"}</h3>
<span class="w7-pill-info">${u+1} / ${o.turns.length}</span>
</div>
${c}
<div class="chat">${r.join("")}${l(h,"A")}</div>
<p style="margin:12px 0 6px"><b>${t.t("youSay")}</b></p>
<div class="opts">
${$.map(v=>`<button type="button" class="opt" data-w7-reply="${m(v.id)}">
<span class="am">${v.am}</span>
<div class="small mut">${m(E(v))}</div>
</button>`).join("")}
</div>
<div class="fb" aria-live="polite"></div>
</div>`,e.querySelectorAll("[data-w7-scen]").forEach(v=>v.onclick=()=>d(+v.dataset.w7Scen));let p=!1;u>0&&T(h.id,!1,1),e.querySelectorAll("[data-w7-reply]").forEach(v=>{v.onclick=()=>{if(p)return;const x=v.dataset.w7Reply;if(x===b.ans){p=!0,v.classList.add("ok");const M=s[x];r.push(l(h,"A"),l(M,"B")),t.hit(x),t.gain(2),t.feedback&&t.feedback(!0,{id:x,xp:2,el:v}),T(x,!1,1).then(()=>{e.isConnected&&(u++,n())})}else v.classList.add("no"),v.disabled=!0,t.feedback&&t.feedback(!1,{id:b.ans,el:v}),e.querySelector(".fb").innerHTML=`<span style="color:var(--red)">${a?"Essa resposta não combina — tente outra!":"That reply doesn't fit — try another!"}</span>`}})};n()};d(0)}function ye(e){const t=w(),a=S(),s=t.BY||{},i=se.map(c=>s[c]).filter(Boolean),d=Se.map(c=>s[c]).filter(Boolean),f=[...i,...d];if(i.length<4){e.innerHTML=`<div class="w7-panel"><p class="mut">${a?"Letras Fidel indisponíveis.":"Fidel items unavailable."}</p></div>`;return}P(f.map(c=>c.id),!0);const o=L(f).slice(0,8);let g=0,u=0;const r=c=>V[c.id]?a?V[c.id].pt:V[c.id].en:c.syl?`${a?"Sílabas:":"Syllables:"} ${c.syl}`:C(c),n=()=>{if(g>=o.length){window.UniLingoRewards&&typeof window.UniLingoRewards.onComplete=="function"&&window.UniLingoRewards.onComplete({score:u,total:o.length}),e.innerHTML=`<div class="w7-panel" style="text-align:center">
<div class="am" style="font-size:40px;color:var(--gd)">ፊደል!</div>
<h3>${a?"Treino Som → Fidel Concluído!":"Sound-to-Fidel Complete!"}</h3>
<p>${a?`Você acertou ${u} de ${o.length} sons.`:`You matched ${u} of ${o.length} sounds.`}</p>
<button type="button" class="btn y" id="w7-sf-again">${t.t("again")}</button>
</div>`,e.querySelector("#w7-sf-again").onclick=()=>ye(e);return}const c=o[g],h=se.includes(c.id)?i:d,$=L([c,...L(h.filter(p=>p.id!==c.id)).slice(0,3)]);let l=!1;e.innerHTML=`<div class="w7-panel">
<div class="w7-panel-hd">
<h3>👂 ${a?"Som → Fidel":"Sound-to-Fidel"}</h3>
<span class="w7-pill-info">${g+1} / ${o.length}</span>
</div>
<p style="margin:0 0 8px"><b>${window.UniLingoAudio?.playable(c.id)?a?"Ouça o som e toque no Fidel correspondente:":"Listen and tap the matching Fidel tile:":a?"Use a pista e toque no Fidel correspondente:":"Use the hint to tap the matching Fidel tile:"}</b></p>
<div class="ctl" style="margin-bottom:8px">
<button type="button" class="ib p" data-a="play" data-id="${m(c.id)}">${a?"▶ Ouvir Som":"▶ Play Sound"}</button>
<button type="button" class="ib" data-a="slow" data-id="${m(c.id)}">${a?"🐢 Devagar":"🐢 Slow"}</button>
</div>
<div class="w7-cue-box"><b>${a?"Pista visual:":"Vowel-mark hint:"}</b> ${m(r(c))}</div>
<div class="w7-fidel-grid">
${$.map(p=>`<button type="button" class="w7-fidel-tile" data-w7-ftile="${m(p.id)}">
<span class="am">${p.am}</span>
<small class="w7-ftile-tr" style="visibility:hidden">${m(p.tr||"")}</small>
</button>`).join("")}
</div>
<div class="fb" aria-live="polite"></div>
</div>`,g>0&&T(c.id,!1,1),e.querySelectorAll("[data-w7-ftile]").forEach(p=>{p.onclick=()=>{if(l)return;l=!0;const v=p.dataset.w7Ftile===c.id,x=e.querySelector(".fb");if(v)u++,p.classList.add("ok"),t.hit(c.id),t.gain(2),t.feedback&&t.feedback(!0,{id:c.id,xp:2,el:p});else{p.classList.add("no");const M=e.querySelector(`[data-w7-ftile="${c.id}"]`);M&&M.classList.add("ok"),t.miss(c.id),t.feedback&&t.feedback(!1,{id:c.id,el:p})}e.querySelectorAll(".w7-ftile-tr").forEach(M=>{M.style.visibility="visible"}),x.innerHTML=`<span style="color:${v?"var(--gd)":"var(--red)"}">${v?t.t("right"):`${t.t("wrong")} (${c.am})`}</span> <button type="button" class="btn y" id="w7-sf-next">${t.t("next")} →</button>`,c.am.length===1&&window.UniLingoFidelFusion.mount(x,c.am,{lang:a?"pt":"en"}),x.querySelector("#w7-sf-next").onclick=()=>{g++,n()}}})};n()}function q(){_++,W.forEach(e=>clearTimeout(e)),W=[]}function je(e,t){q();const a=w(),s=S(),i=L([...t&&t.cards?t.cards:[],...j()]).filter(g=>g&&g.id&&g.am&&g.syl&&window.UniLingoAudio?.playable(g.id)&&window.UniLingoAudio.playable(g.id,!0)).slice(0,10),d=i.length?i:j().slice(0,8);if(!d.length){e.innerHTML=`<div class="w7-panel"><p class="mut">${s?"Nenhum item disponível.":"No items available."}</p></div>`;return}P(d.map(g=>g.id),!0);let f=0;const o=g=>{if(q(),!e.isConnected)return;const u=d[f%d.length],r=(u.syl||u.am).split(/[·\s]+/).map(l=>l.trim()).filter(Boolean);e.innerHTML=`<div class="w7-panel w7-card">
<div class="w7-panel-hd">
<h3>🔊 ${s?"Eco Lento → Normal":"Slow-Motion Echo"}</h3>
<span class="w7-pill-info">${f%d.length+1} / ${d.length}</span>
</div>
<p class="small mut" style="margin:0 0 8px">${s?"Ciclo em 3 batidas: 1) Áudio lento 0.75× → 2) Pausa de 2s para você repetir → 3) Áudio normal 1.0×.":"3-beat echo loop: 1) Slow 0.75× MP3 → 2) 2s “Your turn!” beat → 3) Normal 1.0× MP3."}</p>
<div class="w7-echo-stage">
<div class="am">${u.am}</div>
<div class="w7-syl-row">${r.map(l=>`<span class="w7-syl-pill">${m(l)}</span>`).join("")}</div>
<div class="tr">${m(u.tr||"")}</div>
<div class="pr">${a.t("pron")}: <b>${m(C(u))}</b></div>
<div class="mn" style="margin-top:6px;font-weight:700">${m(E(u))}</div>
</div>
<div class="w7-echo-beats">
<div class="w7-beat" id="w7-b1">1. ${s?"🐢 Lento (0.75×)":"🐢 Slow (0.75×)"}</div>
<div class="w7-beat" id="w7-b2">2. ${s?"🗣️ Sua vez! (2s)":"🗣️ Your turn! (2s)"}</div>
<div class="w7-beat" id="w7-b3">3. ▶ Normal (1.0×)</div>
</div>
<div class="lnav" style="margin-top:10px">
<button type="button" class="btn o" id="w7-echo-prev">← ${a.t("prev")}</button>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button type="button" class="btn y" id="w7-echo-go">▶ ${s?"Iniciar Ciclo 3 Batidas":"Start 3-Beat Echo"}</button>
<button type="button" class="btn o" id="w7-echo-stop">■ ${s?"Parar":"Stop"}</button>
</div>
<button type="button" class="btn o" id="w7-echo-next">${a.t("next")} →</button>
</div>
</div>`;const n=e.querySelector("#w7-b1"),c=e.querySelector("#w7-b2"),b=e.querySelector("#w7-b3"),h=l=>{[n,c,b].forEach(p=>p&&p.classList.remove("active","turn")),l===1&&n&&n.classList.add("active"),l===2&&c&&c.classList.add("turn"),l===3&&b&&b.classList.add("active")},$=async()=>{q();const l=_;h(1);const ok=await T(u.id,!0,1);if(!ok){l===_&&h(0);return}!(l!==_||!e.isConnected)&&(h(2),await new Promise(p=>{const v=setTimeout(p,2e3);W.push(v)}),!(l!==_||!e.isConnected)&&(h(3),await T(u.id,!1,1)?!(l!==_||!e.isConnected)&&(h(0),a.gain(1)):l===_&&h(0)))};e.querySelector("#w7-echo-go").onclick=$,e.querySelector("#w7-echo-stop").onclick=()=>{q(),a.stopRouteAudio?.(),h(0)},e.querySelector("#w7-echo-prev").onclick=()=>{q(),a.stopRouteAudio?.(),f=(f-1+d.length)%d.length,o(!1)},e.querySelector("#w7-echo-next").onclick=()=>{q(),a.stopRouteAudio?.(),f=(f+1)%d.length,o(!1)},g&&$()};o(!1)}function Ne(e,t,a){I(),q(),N();let s=e,i=t,d=a;return e&&typeof e=="object"&&e.nodeType===1&&(i=e,s=typeof t=="string"?t:w()&&w().state&&w().state.mode||"cards"),i||(i=document.getElementById("pm")||document.getElementById("app")),!s&&w()&&w().state&&(s=w().state.mode),s==="cards"?(ge(i),!1):ke.includes(s)?(s==="tiles"?me(i,d):s==="repair"?be(i):s==="sprint"?ve(i,d):s==="tricky"?qe(i):s==="deck"?he(i):s==="roleplay"?Ie(i):s==="fidel"?ye(i):s==="echo"&&je(i,d),!0):!1}function He(){typeof document>"u"||window._w7Bound||(window._w7Bound=!0,document.addEventListener("click",e=>{const t=e.target;if(!t||!t.closest)return;const a=t.closest("[data-w7-goal-set]");if(a){de(+a.dataset.w7GoalSet);return}if(t.closest("[data-w7-chest-open]")){pe();return}const i=t.closest("[data-w7-ra]");if(i){ce(i.dataset.w7Ra);return}if(t.closest("[data-w7-peek-toggle]")){y.peekEnabled=!y.peekEnabled,D(),document.querySelectorAll("[data-w7-peek-toggle]").forEach(o=>{o.setAttribute("aria-pressed",String(y.peekEnabled)),o.textContent=y.peekEnabled?S()?"✓ Ativado (3 passos)":"✓ On (3 steps)":S()?"Ativar Espiar Dica":"Enable Peek"}),document.getElementById("pm")&&w()&&w().state&&w().state.mode==="cards"&&w().route();return}}),document.addEventListener("click",e=>{const t=e.target;if(!t||!t.closest)return;const a=K();if(a==="full")return;const s=t.closest("#app .tr, #app .pr, #app .sy");if(s&&!s.closest("button, a")){if(!s.closest(".it, .flash, .msg, .c33-sess-box, .saying, .icon-card, .w7-card")||a==="syllables"&&s.classList.contains("sy"))return;s.classList.toggle("ra-revealed"),e.stopPropagation()}},!0),window.addEventListener("hashchange",()=>{q(),N()}),window.addEventListener("unilingo:account-changed",()=>{X(),U(),ue()}),window.addEventListener("unilingo:activity",()=>{U()}),window.addEventListener("unilingo:render",()=>{X();const e=(location.hash||"").slice(1);if(e==="praticar"&&w()&&w().state&&(w().state.mode||"cards")==="cards"){const t=document.getElementById("pm");t&&ge(t)}if(e==="revisar"){const t=document.getElementById("app");t&&!t.querySelector("[data-w7-ra-box]")&&fe(t)}}))}I(),X(),He(),window.UniLingoMechanics={renderPracticeModes:Be,initPracticeMode:Ne,renderGoalBadge:Pe,renderReadingAidSetting:fe,getDailyGoal:le,setDailyGoal:de,getReadingAid:K,setReadingAid:ce}})();
