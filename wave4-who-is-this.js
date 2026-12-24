(()=>{"use strict";const p=()=>window.UniLingo,q='<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="24" fill="#fff9e6"/><circle cx="60" cy="46" r="22" fill="#0b6b45"/><path d="M26 102c0-19 15-32 34-32s34 13 34 32z" fill="#d99b00"/><circle cx="60" cy="46" r="14" fill="#f2b705"/></svg>';function f(){if(document.getElementById("wave4-who-is-this-css"))return;const e=document.createElement("style");e.id="wave4-who-is-this-css",e.textContent=`.w4-portrait{width:76px;height:76px;border-radius:18px;overflow:hidden;border:2.5px solid var(--gold);background:var(--warm);flex:none;box-shadow:0 4px 12px #00000014;margin-bottom:6px;display:grid;place-items:center}.w4-portrait img{width:100%;height:100%;object-fit:cover;display:block}.w4-portrait.is-fallback{display:none}.w4q-wrap{display:flex;flex-direction:column;gap:14px;margin-top:8px}.w4q-head{padding:18px 22px;border-radius:20px;background:linear-gradient(135deg,#085738 0%,var(--g) 65%,#0e7e52 100%);color:#fff;border-bottom:4px solid var(--gold)}.w4q-head h2{margin:0 0 4px;color:#fff;font-size:clamp(21px,3vw,28px)}.w4q-head p{margin:0;opacity:.92;font-size:14.5px;max-width:50em}.w4q-card{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:20px;max-width:760px;margin:0 auto;width:100%;display:flex;flex-direction:column;gap:14px}.w4q-stage{display:grid;grid-template-columns:220px minmax(0,1fr);gap:18px;align-items:center}.w4q-frame{width:220px;height:220px;border-radius:22px;overflow:hidden;border:3px solid var(--gold);background:var(--warm);box-shadow:0 10px 26px #0000001a;display:grid;place-items:center;position:relative;margin:auto}.w4q-frame img{width:100%;height:100%;object-fit:cover;display:block}.w4q-frame svg{width:70%;height:70%}.w4q-reveal{background:var(--soft);border:2px solid var(--line);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:6px}.w4q-reveal .am{font-size:28px;color:var(--gd)}.w4q-ice{background:var(--warm);border-left:4px solid var(--gold);border-radius:12px;padding:11px 13px;margin-top:6px}@media(max-width:680px){.w4q-stage{grid-template-columns:minmax(0,1fr)}.w4q-frame{width:180px;height:180px}}`,document.head.appendChild(e)}function m(){const e=document.getElementById("app");if(!e)return;e.querySelectorAll(".it:not([data-w4p-done])").forEach(i=>{i.setAttribute("data-w4p-done","1");const l=i.querySelector("[data-a='play'][data-id]"),s=l&&l.getAttribute("data-id")||"";if(!/^(h|c)(0[1-9]|1[0-2])$/.test(s)||i.querySelector(".w4-portrait"))return;const o=document.createElement("div");o.className="w4-portrait";const d=document.createElement("img");d.src=`icons/${s}.jpg`,d.alt=s,d.loading="lazy",d.onload=()=>{const a=i.querySelector(".vis-emblem");a&&(a.style.display="none")},d.onerror=()=>{o.classList.add("is-fallback");const a=i.querySelector(".vis-emblem");a&&(a.style.display="")},o.appendChild(d);const n=i.querySelector(".vis-emblem");n?i.insertBefore(o,n.nextSibling):i.insertBefore(o,i.firstChild)})}const t={filter:"all",deck:[],idx:0,score:0,answered:!1,pickedId:null};function g(){const e=p();return!e||!e.DATA?[]:t.filter==="hist"?e.DATA.icons_hist||[]:t.filter==="now"?e.DATA.icons_now||[]:[...e.DATA.icons_hist||[],...e.DATA.icons_now||[]]}function u(){const e=p(),r=g();t.deck=e&&e.sh?e.sh(r).slice(0,8):r.slice(0,8),t.idx=0,t.score=0,t.answered=!1,t.pickedId=null,t.opts=null}function k(e,r){const i=p(),l=(i&&i.sh?i.sh(r.filter(o=>o.id!==e.id)):r.filter(o=>o.id!==e.id)).slice(0,3),s=[e,...l];return i&&i.sh?i.sh(s):s}function w(e,r){const i=e[r]||e.tr||"";return String(i).split("—")[0].trim()}function b(){f();const e=p(),r=e?e.lang():"pt",i=r==="pt",l=g();t.deck.length||u();const s=t.idx>=t.deck.length,o=s?null:t.deck[t.idx],d=o?t.opts?.id===o.id?t.opts.list:(t.opts={id:o.id,list:k(o,l)}).list:[];return`
<div class="w4q-wrap">
<div class="w4q-head">
<h2>${i?"Quem é este ícone etíope?":"Who Is This Ethiopian Icon?"}</h2>
<p>${i?"Veja o retrato em desenho animado, adivinhe quem é sem ver o nome, descubra sua história e ouça o quebra-gelo em amárico (+10 XP por acerto).":"Look at the cartoon portrait with no name shown, pick the right Ethiopian icon, and unlock their bio + Amharic icebreaker (+10 XP per match)."}</p>
</div>
<div class="ftags">
<button type="button" class="ftag" data-qf="all" aria-pressed="${t.filter==="all"}">${i?"Todos (24)":"All (24)"}</button>
<button type="button" class="ftag" data-qf="hist" aria-pressed="${t.filter==="hist"}">${i?"Históricos (12)":"Historical (12)"}</button>
<button type="button" class="ftag" data-qf="now" aria-pressed="${t.filter==="now"}">${i?"Atuais (12)":"Modern (12)"}</button>
</div>
${s?`
<div class="w4q-card" style="text-align:center">
<div style="font-size:44px">🏆</div>
<h3 style="margin:0">${i?"Rodada concluída!":"Round complete!"}</h3>
<p class="mut">${i?`Você acertou ${t.score} de ${t.deck.length} retratos.`:`You matched ${t.score} of ${t.deck.length} portraits.`}</p>
<div><button type="button" class="btn y" id="w4q-restart">${i?"Jogar novamente":"Play again"}</button></div>
</div>
`:`
<div class="w4q-card">
<div class="qn">${t.idx+1} / ${t.deck.length} · ${i?"Acertos":"Score"}: ${t.score}</div>
<div class="w4q-stage">
<div class="w4q-frame" id="w4q-frame">
<img id="w4q-img" src="icons/${o.id}.jpg" alt="${i?"Retrato misterioso":"Mystery portrait"}">
</div>
<div>
<div class="qp" style="margin-top:0">${i?"Quem aparece neste retrato?":"Who is shown in this portrait?"}</div>
<div class="opts" id="w4q-opts">
${d.map(n=>{let a="opt";return t.answered&&(n.id===o.id?a+=" ok":n.id===t.pickedId&&(a+=" no")),`<button type="button" class="${a}" data-qid="${n.id}" ${t.answered?"disabled":""}>${e?e.esc(w(n,r)):w(n,r)}<div class="small mut">${e?e.esc(i?n.role_pt:n.role_en):""}</div></button>`}).join("")}
</div>
</div>
</div>
${t.answered?`
<div class="w4q-reveal">
<div class="badges">
<span class="tag cat">${e?e.esc(i?o.role_pt:o.role_en):""}</span>
${o.era?`<span class="tag era">${e?e.esc(o.era):o.era}</span>`:""}
</div>
<div class="am">${o.am}</div>
<div><b>${e?e.esc(o[r]||o.tr):o.tr}</b></div>
<p class="bio" style="margin:4px 0">${e?e.esc(i?o.bio_pt:o.bio_en):""}</p>
${o.icebreaker?`
<div class="w4q-ice">
<div class="small" style="font-weight:800;color:var(--gold-ink)">${i?"QUEBRA-GELO EM AMÁRICO":"AMHARIC ICEBREAKER"}</div>
<div class="am" style="font-size:22px">${o.icebreaker.am}</div>
<div class="small"><b>${e?e.esc(o.icebreaker.tr):""}</b> · ${e?e.esc(o.icebreaker[r]||""):""}</div>
${e&&e.ctl?e.ctl(o.icebreaker,1):""}
</div>
`:""}
<div class="lnav" style="margin-top:8px">
<span></span>
<button type="button" class="btn" id="w4q-next">${t.idx+1<t.deck.length?i?"Próximo retrato →":"Next portrait →":i?"Ver resultado":"See results"}</button>
</div>
</div>
`:""}
</div>
`}
</div>
`}function h(e){const r=p(),i=e||document.getElementById("app")||document,s=(r?r.lang():"pt")==="pt",o=()=>{if(r&&typeof r.route=="function")r.route();else{const c=document.getElementById("app");c&&(c.innerHTML=b(),h(c))}},d=i.querySelector("#w4q-img"),n=i.querySelector("#w4q-frame");d&&n&&(d.onerror=()=>{n.innerHTML=q}),i.querySelectorAll("[data-qf]").forEach(c=>{c.onclick=()=>{t.filter=c.dataset.qf,u(),o()}});const a=t.deck[t.idx];i.querySelectorAll("[data-qid]").forEach(c=>{c.onclick=()=>{if(t.answered||!a)return;t.answered=!0,t.pickedId=c.dataset.qid,t.pickedId===a.id?(t.score++,r&&r.gain(10),r&&r.toast(s?"+10 XP! Acertou!":"+10 XP! Correct!"),r&&r.feedback&&r.feedback(!0,{id:a.id,xp:10})):r&&r.feedback&&r.feedback(!1,{id:a.id}),o(),a.icebreaker&&a.icebreaker.id&&r&&r.play&&r.play(a.icebreaker.id,!1,1)}});const x=i.querySelector("#w4q-next");x&&(x.onclick=()=>{t.idx++,t.answered=!1,t.pickedId=null,t.idx>=t.deck.length&&window.UniLingoRewards&&window.UniLingoRewards.onComplete&&window.UniLingoRewards.onComplete({score:t.score,total:t.deck.length}),o()});const y=i.querySelector("#w4q-restart");y&&(y.onclick=()=>{u(),o()})}function v(){f(),m(),window.addEventListener("unilingo:render",m)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v(),window.UniLingoViews=window.UniLingoViews||{},window.UniLingoViews.quem={render:b,init:h}})();
