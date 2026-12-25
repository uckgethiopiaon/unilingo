(function(){"use strict";const y="w2-pulpit-8020-css";function k(){if(document.getElementById(y))return;const e=document.createElement("style");e.id=y,e.textContent=`.w2p-wrap{display:flex;flex-direction:column;gap:14px}.w2p-ref-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px}.w2p-ref-am{font-family:var(--am);font-size:14px;font-weight:700;color:var(--gd)}.w2p-theme-title{font-size:17px;font-weight:800;line-height:1.25;margin:2px 0 6px;color:var(--ink)}.w2p-verse{font-size:clamp(22px,3.2vw,28px)!important;line-height:1.45!important;margin:4px 0}.w2p-nkjv{font-size:15px;font-weight:600;color:var(--ink);margin:6px 0 4px;padding:8px 11px;border-radius:12px;background:var(--bg);border:1.5px solid var(--line)}.w2p-note{font-size:13.5px;color:var(--mut);line-height:1.48;margin:6px 0 2px}.w2p-root-box{background:var(--soft);border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;margin-top:8px}.w2p-root-hd{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--gd);margin-bottom:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.w2p-root-chips{display:flex;flex-wrap:wrap;gap:6px}.w2p-rchip{display:inline-flex;align-items:baseline;gap:5px;background:var(--bg);border:1.5px solid var(--line);border-radius:10px;padding:4px 9px;font-size:13px;line-height:1.35}.w2p-rchip .am{font-size:16px!important;color:var(--ink)}.w2p-rchip b{color:var(--gd);font-weight:700}.w2p-cue{background:var(--bg);border-left:4px solid var(--gd);border-radius:10px;padding:9px 11px;font-size:13.5px;margin-top:8px;line-height:1.45}.w2p-cue b{color:var(--gd)}.w2p-cr{background:var(--warm);border:2px solid var(--warm-line);border-radius:16px;padding:12px 13px;margin-top:10px}.w2p-cr-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px}.w2p-cr-hd{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--gold-ink)}.w2p-cr-toggle{border:1.5px solid var(--warm-line);background:var(--bg);color:var(--ink);border-radius:99px;padding:4px 10px;font-size:12px;font-weight:700;min-height:30px}.w2p-cr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px}.w2p-cr-side{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:9px 10px}.w2p-cr-side.people{border-color:var(--gd);background:var(--soft)}.w2p-cr-lbl{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--mut);margin-bottom:2px}.w2p-cr-side.people .w2p-cr-lbl{color:var(--gd)}.w2p-cr-side .am{font-size:clamp(18px,2.4vw,22px)!important;line-height:1.35!important}.w2p-cr-side .tr{font-size:13px;font-weight:700;color:var(--gd);margin-top:2px}.w2p-cr-trans{font-size:13px;color:var(--mut);margin-top:6px;line-height:1.4}.w2p-hidden-resp{filter:blur(6px);-webkit-user-select:none;user-select:none;transition:filter .2s}.w2p-hidden-resp.rev{filter:none}.w2p-pat-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px}.w2p-rank{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:30px;padding:0 10px;border-radius:99px;background:var(--g);color:#fff;font-size:13px;font-weight:800}.w2p-cov-wrap{display:flex;align-items:center;gap:8px;flex:1;min-width:140px;max-width:260px}.w2p-cov-bar{flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden}.w2p-cov-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--g),var(--gold))}.w2p-cov-pct{font-size:13px;font-weight:800;color:var(--gd);white-space:nowrap}.w2p-slots{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 4px}.w2p-slot{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:6px 10px;display:flex;flex-direction:column;gap:2px;flex:1 1 130px}.w2p-slot-role{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--gold-ink)}.w2p-slot .am{font-size:18px!important;line-height:1.3!important}.w2p-slot small{font-size:12.5px;color:var(--mut)}.w2p-try-wrap{margin-top:10px;border-top:1.5px dashed var(--line);padding-top:10px}.w2p-try-btn{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 13px;border-radius:12px;border:2px solid var(--gd);background:var(--soft);color:var(--gd);font-weight:800;font-size:13px}.w2p-try-btn[aria-expanded=true]{background:var(--g);color:#fff;border-color:var(--g)}.w2p-mini-q{margin-top:10px;background:var(--bg);border:1.5px solid var(--line);border-radius:14px;padding:12px}.w2p-mini-q p{margin:0 0 8px;font-size:14px;font-weight:700}.w2p-mini-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}.w2p-mini-opt{min-height:44px;padding:8px 10px;border-radius:12px;border:2px solid var(--line);border-bottom-width:3px;background:var(--card);text-align:left;font-size:13.5px;font-weight:600}.w2p-mini-opt .am{font-size:18px!important;display:block}.w2p-mini-opt.ok{border-color:var(--g);background:var(--soft)}.w2p-mini-opt.no{border-color:var(--red);background:light-dark(#ffe9ec,#3a1218)}.w2p-mini-fb{margin-top:8px;font-size:13px;font-weight:700;line-height:1.4}.w2p-root-card{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:8px}.w2p-root-banner{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.w2p-root-badge{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#085738,var(--g));color:#fff;padding:7px 14px;border-radius:14px;font-family:var(--am);font-size:clamp(22px,3vw,26px);font-weight:700;letter-spacing:.06em;border-bottom:3px solid var(--gold)}.w2p-root-meaning{font-size:16px;font-weight:800;color:var(--ink)}.w2p-word-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px}.w2p-wcell{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:2px}.w2p-wcell .am{font-size:21px!important;color:var(--ink)}.w2p-wcell .tr{font-size:13px;font-weight:700;color:var(--gd)}.w2p-wcell small{font-size:12.5px;color:var(--mut)}@media(max-width:640px){.w2p-cr-grid,.w2p-word-grid,.w2p-mini-opts{grid-template-columns:minmax(0,1fr)}}@media(min-width:900px){.w2p-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}@media(max-width:899px){.w2p-grid-2{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}}`,document.head.appendChild(e)}const b=[{key:"all",pt:"Todos",en:"All",ids:null},{key:"inherit",pt:"Trocando Heranças",en:"Exchanging Inheritances",ids:["p01","p02","p03","p04","p05","p06"]},{key:"gudifecha",pt:"Gudifecha: Filho Pleno",en:"Gudifecha: Fully a Son",ids:["p07","p08","p09","p10","p11"]},{key:"will",pt:"Troque Sua Vontade",en:"Exchange Your Will",ids:["p12"]},{key:"bridge",pt:"Púlpito e Ponte Ortodoxa",en:"Pulpit & Orthodox Bridge",ids:["p13","p14"]}];function q(e){for(let a=1;a<b.length;a++)if(b[a].ids.includes(e))return b[a];return b[1]}const $={k01:{q_pt:"Na ordem SOV do amárico, onde fica o verbo em “Deus ama o mundo”?",q_en:"In Amharic SOV order, where does the verb go in 'God loves the world'?",opts:[{pt:"No final: እግዚአብሔር ዓለምን ይወዳል",en:"At the end: እግዚአብሔር ዓለምን ይወዳል",ok:!0},{pt:"No meio: እግዚአብሔር ይወዳል ዓለምን",en:"In the middle: እግዚአብሔር ይወዳል ዓለምን",ok:!1},{pt:"No começo: ይወዳል እግዚአብሔር ዓለምን",en:"At the start: ይወዳል እግዚአብሔር ዓለምን",ok:!1}],exp_pt:"Certo! Sujeito (እግዚአብሔር) + Objeto (ዓለምን) + Verbo no final (ይወዳል).",exp_en:"Spot on! Subject (Igziabher) + Object (alemin) + Verb at the end (yiwedal)."},k02:{q_pt:"Qual frase diz “Há esperança” (existir) em vez de “é”?",q_en:"Which phrase says 'There is hope' (exists) instead of 'is'?",opts:[{am:"ተስፋ አለ።",pt:"tesfa alle",en:"tesfa alle",ok:!0},{am:"ተስፋ ነው።",pt:"tesfa new",en:"tesfa new",ok:!1},{am:"ተስፋ የለም።",pt:"tesfa yelem",en:"tesfa yelem",ok:!1}],exp_pt:"Exato! አለ (alle) indica existência/presença; የለም é o negativo ('não há').",exp_en:"Exactly! Alle means exists/there is; yelem is its negative ('there is not')."},k03:{q_pt:"Qual forma significa “hoje eu vou / irei” (Presente/Futuro)?",q_en:"Which form means 'today I go / will go' (Present/Future)?",opts:[{am:"ዛሬ እሄዳለሁ",pt:"zare ihedalehu",en:"zare ihedalehu",ok:!0},{am:"ትናንት ሄድኩ",pt:"tinant hedku",en:"tinant hedku",ok:!1},{am:"ትናንት ሄዱ",pt:"tinant hedu",en:"tinant hedu",ok:!1}],exp_pt:"Muito bem! Prefixo እ- + final -አለሁ marca 'eu faço / farei'.",exp_en:"Well done! Prefix i- + ending -alehu marks 'I go / will go'."},k04:{q_pt:"Como se diz “Não tenham medo!” no púlpito usando o comando negativo?",q_en:"How do you say 'Do not be afraid!' from the pulpit using the negative command?",opts:[{am:"አትፍሩ!",pt:"a-ti-fi-ru!",en:"a-ti-fi-ru!",ok:!0},{am:"ፍሩ!",pt:"fi-ru!",en:"fi-ru!",ok:!1},{am:"አልሄድኩም",pt:"al-hed-kum",en:"al-hed-kum",ok:!1}],exp_pt:"Isso! Comandos negativos levam አት- na frente (አትፍሩ = não temam!).",exp_en:"Yes! Negative commands take at- in front (atifiru = do not fear!)."},k05:{q_pt:"O que significa በቤታችን (be-be-ta-chin)?",q_en:"What does በቤታችን (be-be-ta-chin) mean?",opts:[{pt:"Em nossa casa (በ- em + ቤት casa + -አችን nossa)",en:"In our house (be- in + bet house + -achin our)",ok:!0},{pt:"Da minha casa",en:"From my house",ok:!1},{pt:"Para a casa dele",en:"For his house",ok:!1}],exp_pt:"Perfeito! Preposição colada na frente (በ-) e possessivo no final (-አችን).",exp_en:"Perfect! Preposition glued in front (be-) and possessive on the end (-achin)."},k06:{q_pt:"Qual palavra de pergunta você usa para perguntar “Por quê?” no púlpito?",q_en:"Which question word do you use to ask 'Why?' from the pulpit?",opts:[{am:"ለምን",pt:"le-min",en:"le-min",ok:!0},{am:"የት",pt:"yet",en:"yet",ok:!1},{am:"መቼ",pt:"me-che",en:"me-che",ok:!1}],exp_pt:"Acertou! ለምን (lemin) = por quê? (የት = onde, መቼ = quando).",exp_en:"Right! Lemin = why? (yet = where, meche = when)."},k07:{q_pt:"No relógio etíope, se o culto é às 9h da manhã (horário ocidental), como se diz?",q_en:"On the Ethiopian clock, if church is at 9:00 a.m. Western time, how is it said?",opts:[{am:"ሦስት ሰዓት",pt:"sost se'at (3 horas)",en:"sost se'at (3 o'clock)",ok:!0},{am:"ዘጠኝ ሰዓት",pt:"zet'eny se'at (9 horas)",en:"zet'eny se'at (9 o'clock)",ok:!1},{am:"ስድስት ሰዓት",pt:"sidist se'at (6 horas)",en:"sidist se'at (6 o'clock)",ok:!1}],exp_pt:"Boa! O dia etíope começa às 6h da manhã, então 9h = ሦስት ሰዓት (3h).",exp_en:"Great! The Ethiopian day starts at 6 a.m., so 9 a.m. = sost se'at (3 o'clock)."},k08:{q_pt:"Para pedir à igreja inteira “Levantem-se!”, qual comando plural (-ኡ) usar?",q_en:"To ask the whole congregation 'Stand up!', which plural (-u) command do you use?",opts:[{am:"ተነሱ",pt:"te-ne-su",en:"te-ne-su",ok:!0},{am:"ተቀመጡ",pt:"te-q'e-me-t'u",en:"te-q'e-me-t'u",ok:!1},{am:"ክፈቱ",pt:"ki-fe-tu",en:"ki-fe-tu",ok:!1}],exp_pt:"Excelente! ተነሱ (levantem-se), ተቀመጡ (sentem-se), ክፈቱ (abram).",exp_en:"Excellent! Tenesu (stand up), teq'emet'u (sit down), kifetu (open)."},k09:{q_pt:"Ao cumprimentar um grupo ou família na igreja, qual forma plural usar?",q_en:"When greeting a group or family at church, which plural form should you use?",opts:[{am:"ደህና ናችሁ?",pt:"dehna nachihu? (plural)",en:"dehna nachihu? (plural)",ok:!0},{am:"ደህና ነህ?",pt:"dehna neh? (para homem)",en:"dehna neh? (to a man)",ok:!1},{am:"ደህና ነሽ?",pt:"dehna nesh? (para mulher)",en:"dehna nesh? (to a woman)",ok:!1}],exp_pt:"Perfeito! ነህ (homem), ነሽ (mulher) e ናችሁ (plural) — as formas de diálogo do dia a dia.",exp_en:"Spot on! Neh (to a man), nesh (to a woman), and nachihu (plural) — the core everyday forms."}},l={bibliaTab:"study",bibliaTheme:"all",paretoTab:"all",openTry:{},solvedTry:{}};function z(){k();const e=window.UniLingo,t=e.lang()==="pt",s=e.WAVE2&&e.WAVE2.pulpit_bible||[],r=t?"Púlpito & Princípios Bíblicos":"Pulpit & Bible Principles",p=t?"14 versículos e declarações de púlpito em amárico, raízes semíticas, pontes culturais etíopes e coro com a igreja.":"14 pulpit verses & declarations in Amharic, Semitic root links, Ethiopian cultural bridges, and congregation call-and-response.";return`<div class="w2p-wrap">
<section class="lhero">
<div class="lhero-in">
<div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div>
<div style="flex:1">
<div class="lhero-meta">
<a class="back-lnk" href="#inicio">${t?"← Início":"← Home"}</a>
<span class="done-pill">${s.length} ${t?"versículos · 56 áudios":"verses · 56 clips"}</span>
</div>
<h1>${e.esc(r)}</h1>
<p>${e.esc(p)}</p>
</div>
</div>
</section>
${e.coach(t?"Anbessa diz: pratique primeiro a pronúncia lenta, depois faça o <b>Coro com a Igreja</b> em voz alta — a congregação responde com alegria!":"Anbessa says: practice the slow audio first, then rehearse the <b>Call-and-Response</b> aloud — the congregation loves answering together!","p03_cr")}
<div class="ltabs" role="tablist">
<button class="ltab" type="button" data-btab="study" aria-pressed="${l.bibliaTab==="study"}">📖 ${t?"Estudar Versículos":"Study Verses"} (${s.length})</button>
<button class="ltab" type="button" data-btab="quiz" aria-pressed="${l.bibliaTab==="quiz"}">🎯 ${t?"Quiz Bíblico (+5 XP)":"Bible Principles Quiz (+5 XP)"}</button>
</div>
<div id="w2-biblia-body"></div>
</div>`}function T(e,a){const t=e.lang()==="pt",s=q(a.id),r=t?s.pt:s.en,p=t?a.theme_pt:a.theme_en,o=t?a.ppt:a.pen,n=t?a.nkjv_pt:a.nkjv_en,d=((t?a.amharic_1954_note_pt:a.amharic_1954_note_en)||"").replace(/^(?:Bíblia Amárica de 1954(?: \(E\.C\.\))?|1954 Amharic Bible)(?:\s*[:—]\s*|\.\s*)/i,""),c=t?a.cultural_bridge_pt:a.cultural_bridge_en,g=t?a.pulpit_cue_pt:a.pulpit_cue_en,u=a.root_link,m=a.call_response,h=u?`<div class="w2p-root-box">
<div class="w2p-root-hd">🌱 ${t?"Raiz Semítica":"Root Word Link"}: <span class="am" style="font-size:15px">${e.esc(u.root)}</span></div>
<div class="w2p-root-chips">
${(u.words||[]).map(v=>`<span class="w2p-rchip"><span class="am">${e.esc(v.am)}</span> <b>${e.esc(v.tr)}</b> <span>· ${e.esc(t?v.pt:v.en)}</span></span>`).join("")}
</div>
</div>`:"",f=m?`<div class="w2p-cr" data-crbox="${e.esc(m.id)}">
<div class="w2p-cr-top">
<span class="w2p-cr-hd">🙌 ${t?"Coro com a Igreja (Call & Response)":"Congregation Call-and-Response"}</span>
<button class="w2p-cr-toggle" type="button" data-crhide="${e.esc(m.id)}">${t?"Ocultar resposta":"Hide response"}</button>
</div>
<div class="w2p-cr-grid">
<div class="w2p-cr-side">
<div class="w2p-cr-lbl">${t?"Púlpito / Líder":"Pulpit / Leader"}</div>
<div class="am">${e.esc(m.leader_am)}</div>
<div class="tr">${e.esc(m.leader_tr)}</div>
</div>
<div class="w2p-cr-side people" data-crresp="${e.esc(m.id)}">
<div class="w2p-cr-lbl">${t?"Igreja responde":"Congregation"}</div>
<div class="am">${e.esc(m.people_am)}</div>
<div class="tr">${e.esc(m.people_tr)}</div>
</div>
</div>
<div class="w2p-cr-trans">${e.esc(t?m.pt:m.en)}</div>
${e.ctl({id:m.id,am:m.leader_am+" "+m.people_am,tts:m.leader_am+" "+m.people_am},!0)}
</div>`:"";return`<article class="it">
<div class="w2p-ref-row">
<div class="badges" style="margin:0">
<span class="tag">${e.esc(a.ref)}</span>
<span class="tag cat">${e.esc(r)}</span>
</div>
<span class="w2p-ref-am">${e.esc(a.ref_am||"")}</span>
</div>
<div class="w2p-theme-title">${e.esc(p)}</div>
<div class="am w2p-verse">${e.esc(a.am)}</div>
<div class="tr">${e.esc(a.tr)}</div>
<div class="pr">${t?"Pronúncia":"Say it"}: <b>${e.esc(o)}</b></div>
<div class="w2p-nkjv">“${e.esc(n)}”</div>
<div class="w2p-note">${e.esc(d)}</div>
${e.ctl({id:a.id,am:a.am,tts:a.am},!1)}
${h}
<div class="ice-tip"><b>🌍 ${t?"Ponte Cultural":"Cultural Bridge"}:</b> ${e.esc(c)}</div>
<div class="w2p-cue"><b>🎤 ${t?"Entrega no Púlpito":"Pulpit Delivery Cue"}:</b> ${e.esc(g)}</div>
${f}
</article>`}function P(e,a){const t=e.lang()==="pt";return e.sh(a).slice(0,Math.min(8,a.length)).map((r,p)=>{const o=p%3,n=e.sh(a.filter(d=>d.id!==r.id)).slice(0,3);if(o===0&&r.call_response){const d=r.call_response,c=e.sh([r,...n]).map(g=>({h:`<span class="am">${e.esc(g.call_response.people_am)}</span><div class="small mut">${e.esc(g.call_response.people_tr)}</div>`,ok:g.id===r.id}));return{id:d.id,audio:d.id,p:`${t?"O pastor declara no púlpito — qual é a resposta da igreja?":"The pastor calls out — what is the congregation's response?"}<div class="am">${e.esc(d.leader_am)}</div><div class="small mut">${e.esc(d.leader_tr)}</div>`,o:c}}if(o===1){const d=e.sh([r,...n]).map(c=>({h:`<b>${e.esc(c.ref)}</b><div class="small">${e.esc(t?c.nkjv_pt:c.nkjv_en)}</div>`,ok:c.id===r.id}));return{id:r.id,audio:r.id,p:t?"Ouça o versículo em amárico e escolha o significado certo:":"Listen to the Amharic verse and choose the matching meaning:",o:d}}const i=e.sh([r,...n]).map(d=>({h:`<b>${e.esc(t?d.theme_pt:d.theme_en)}</b><div class="small mut">${e.esc(d.ref)}</div>`,ok:d.id===r.id}));return{id:r.id,p:`${t?"Qual princípio bíblico corresponde a este versículo em amárico?":"Which Bible principle matches this Amharic verse?"}<div class="am" style="font-size:clamp(22px,3.6vw,30px)">${e.esc(r.am)}</div>`,o:i}})}function _(e,a,t){const s=e.lang()==="pt",r=P(e,t);let p=0,o=0;const n=()=>{if(p>=r.length){const c=o>=Math.ceil(r.length*.75);c&&(e.gain(5),e.toast(s?"+5 XP · Bônus do Quiz Bíblico!":"+5 XP · Bible Quiz Bonus!")),window.UniLingoRewards&&window.UniLingoRewards.onComplete&&window.UniLingoRewards.onComplete({score:o,total:r.length}),a.innerHTML=`${e.coach(`<b>${s?"Você acertou":"You scored"} ${o}/${r.length}</b> — ${c?s?"አንበሳ! Pronto para pregar com confiança no púlpito!":"አንበሳ! Ready to deliver these principles from the pulpit!":s?"Revise os cartões de estudo e tente novamente!":"Review the study cards and try again!"}`,r[0]&&r[0].audio?r[0].audio:"p01_cr")}<div class="lnav"><button class="btn y" type="button" id="w2-bq-retry">${s?"Fazer outro quiz":"Try another quiz"}</button><button class="btn o" type="button" id="w2-bq-back">${s?"Voltar aos Versículos":"Back to Verses"}</button></div>`;const g=a.querySelector("#w2-bq-retry"),u=a.querySelector("#w2-bq-back");g&&(g.onclick=()=>_(e,a,t)),u&&(u.onclick=()=>{l.bibliaTab="study",w()});return}const i=r[p];let d=!1;a.innerHTML=`<div class="q">
<div class="qn">${p+1} ${s?"de":"of"} ${r.length} · +5 XP ${s?"por acerto":"each"}</div>
<div class="qp">${i.p}</div>
${i.audio?e.ctl({id:i.audio,am:e.BY[i.audio]&&e.BY[i.audio].am||""},!0):""}
<div class="opts">${i.o.map((c,g)=>`<button class="opt" type="button" data-k="${g}">${c.h}</button>`).join("")}</div>
<div class="fb" aria-live="polite"></div>
</div>`,a.querySelectorAll(".opt").forEach(c=>{c.onclick=()=>{if(d)return;d=!0;const g=Number(c.dataset.k),u=i.o[g].ok;if(c.classList.add(u?"ok":"no"),u)o++,e.gain(5),e.hit&&e.hit(i.id),e.feedback&&e.feedback(!0,{id:i.id,xp:5,el:c});else{const f=i.o.findIndex(L=>L.ok),v=a.querySelectorAll(".opt");v[f]&&v[f].classList.add("ok"),e.miss&&e.miss(i.id),e.feedback&&e.feedback(!1,{id:i.id,el:c})}const m=a.querySelector(".fb");m.innerHTML=`<span style="color:${u?"var(--gd)":"var(--red)"}">${u?s?"Certo! +5 XP · አንበሳ!":"Correct! +5 XP · አንበሳ!":s?"Quase! Veja a resposta correta em verde.":"Almost! The correct answer is highlighted in green."}</span> <button class="btn qnext" type="button">${s?"Próxima":"Next"}</button>`;const h=m.querySelector(".qnext");h.onclick=()=>{p++,n()},h.focus()}})};n()}function w(){const e=window.UniLingo,a=e.lang()==="pt",t=e.WAVE2&&e.WAVE2.pulpit_bible||[],s=document.getElementById("w2-biblia-body");if(!s)return;if(document.querySelectorAll("[data-btab]").forEach(o=>{o.setAttribute("aria-pressed",String(l.bibliaTab===o.dataset.btab)),o.onclick=()=>{l.bibliaTab=o.dataset.btab,w()}}),l.bibliaTab==="quiz"){_(e,s,t);return}const r=b.find(o=>o.key===l.bibliaTheme)||b[0],p=r.ids?t.filter(o=>r.ids.includes(o.id)):t;s.innerHTML=`
<div class="ftags" role="group" aria-label="${a?"Filtrar por tema":"Filter by theme"}">
${b.map(o=>{const n=o.ids?t.filter(i=>o.ids.includes(i.id)).length:t.length;return`<button class="ftag" type="button" data-btheme="${o.key}" aria-pressed="${l.bibliaTheme===o.key}">${e.esc(a?o.pt:o.en)} (${n})</button>`}).join("")}
</div>
<div class="w2p-grid-2">
${p.map(o=>T(e,o)).join("")}
</div>`,s.querySelectorAll("[data-btheme]").forEach(o=>{o.onclick=()=>{l.bibliaTheme=o.dataset.btheme,w()}}),s.querySelectorAll("[data-crhide]").forEach(o=>{o.onclick=()=>{const n=o.dataset.crhide,i=s.querySelector(`[data-crresp="${n}"]`);if(!i)return;const d=i.classList.toggle("w2p-hidden-resp");i.classList.remove("rev"),o.textContent=d?a?"Mostrar resposta":"Reveal response":a?"Ocultar resposta":"Hide response"}}),s.querySelectorAll("[data-crresp]").forEach(o=>{o.onclick=()=>{o.classList.contains("w2p-hidden-resp")&&o.classList.toggle("rev")}})}function S(){k();const e=window.UniLingo,a=e.lang()==="pt",t=e.WAVE2&&e.WAVE2.pareto_80_20||{patterns:[],root_families:[]},s=(t.patterns||[]).length,r=(t.root_families||[]).length,p=a?"Gramática Essencial & Raízes Semíticas":"Core Grammar & Root Families",o=a?"Os 9 padrões gramaticais que destravam a conversa e o púlpito em amárico + 5 famílias de raízes de 3 consoantes.":"The 9 essential grammar patterns that unlock real Amharic speech & preaching + 5 core 3-consonant Semitic root families.";return`<div class="w2p-wrap">
<section class="lhero">
<div class="lhero-in">
<div class="mascot-badge"><img src="mascot-anbessa.jpg" alt="Anbessa"></div>
<div style="flex:1">
<div class="lhero-meta">
<a class="back-lnk" href="#inicio">${a?"← Início":"← Home"}</a>
<span class="done-pill">${s} ${a?"padrões":"patterns"} · ${r} ${a?"raízes":"roots"}</span>
</div>
<h1>${e.esc(p)}</h1>
<p>${e.esc(o)}</p>
</div>
</div>
</section>
${e.coach(a?"Anbessa diz: não tente decorar toda a gramática de uma vez! Comece pelo padrão <b>#1 (90%)</b>, teste no botão <b>Testar Agora</b> e domine as 5 raízes.":"Anbessa says: don't memorise every rule at once! Start with pattern <b>#1 (90%)</b>, tap <b>Try It Now</b>, and unlock words in 4s with Semitic roots.","k01")}
<div class="ltabs" role="tablist">
<button class="ltab" type="button" data-ptab="all" aria-pressed="${l.paretoTab==="all"}">✨ ${a?"Ver Tudo":"All"} (${s+r})</button>
<button class="ltab" type="button" data-ptab="patterns" aria-pressed="${l.paretoTab==="patterns"}">📊 ${a?"9 Padrões Essenciais":"9 Grammar Patterns"}</button>
<button class="ltab" type="button" data-ptab="roots" aria-pressed="${l.paretoTab==="roots"}">🌳 ${a?"5 Raízes Semíticas":"5 Semitic Roots"}</button>
</div>
<div id="w2-8020-body"></div>
</div>`}function A(e,a){const t=e.lang()==="pt",s=!!l.openTry[a.id],r=!!l.solvedTry[a.id],p=$[a.id],o=(a.slots||[]).map(i=>`<div class="w2p-slot">
<span class="w2p-slot-role">${e.esc(i.role)}</span>
<span class="am">${e.esc(i.am)}</span>
<small>${e.esc(t?i.pt:i.en)}</small>
</div>`).join(""),n=p&&s?`<div class="w2p-mini-q" data-mq="${e.esc(a.id)}">
<p>${e.esc(t?p.q_pt:p.q_en)}</p>
<div class="w2p-mini-opts">
${p.opts.map((i,d)=>`<button class="w2p-mini-opt" type="button" data-mopt="${e.esc(a.id)}" data-idx="${d}">
${i.am?`<span class="am">${e.esc(i.am)}</span>`:""}
<span>${e.esc(t?i.pt:i.en)}</span>
</button>`).join("")}
</div>
<div class="w2p-mini-fb" data-mfb="${e.esc(a.id)}" aria-live="polite"></div>
</div>`:"";return`<article class="it">
<div class="w2p-pat-head">
<span class="w2p-rank">#${a.rank}</span>
<div class="w2p-cov-wrap" aria-label="${t?"Cobertura":"Coverage"} ${a.coverage_pct}%">
<div class="w2p-cov-bar"><i style="width:${a.coverage_pct}%"></i></div>
<span class="w2p-cov-pct">${a.coverage_pct}% ${t?"uso":"use"}</span>
</div>
${r?`<span class="tag">${t?"✓ Dominado":"✓ Practiced"}</span>`:""}
</div>
<div class="w2p-theme-title">${e.esc(t?a.title_pt:a.title_en)}</div>
<div class="w2p-note" style="color:var(--ink)">${e.esc(t?a.rule_pt:a.rule_en)}</div>
<div class="am w2p-verse">${e.esc(a.am)}</div>
<div class="tr">${e.esc(a.tr)}</div>
<div class="pr">${t?"Pronúncia":"Say it"}: <b>${e.esc(t?a.ppt:a.pen)}</b></div>
<div class="mn">${e.esc(t?a.pt:a.en)}</div>
<div class="w2p-slots">${o}</div>
${e.ctl({id:a.id,am:a.am,tts:a.am},!1)}
${p?`<div class="w2p-try-wrap">
<button class="w2p-try-btn" type="button" data-try="${e.esc(a.id)}" aria-expanded="${s}">
⚡ ${s?t?"Fechar Teste":"Hide Quiz":t?"Testar Agora (+5 XP)":"Try It Now (+5 XP)"}
</button>
${n}
</div>`:""}
</article>`}function E(e,a){const t=e.lang()==="pt";return`<article class="w2p-root-card">
<div class="w2p-root-banner">
<span class="w2p-root-badge">${e.esc(a.root)}</span>
<span class="w2p-root-meaning">${e.esc(t?a.meaning_pt:a.meaning_en)}</span>
</div>
<div class="tip" style="margin:2px 0;padding:10px 12px;font-size:13.5px">${e.esc(t?a.pattern_tip_pt:a.pattern_tip_en)}</div>
<div class="w2p-word-grid">
${(a.words||[]).map(s=>`<div class="w2p-wcell">
<span class="am">${e.esc(s.am)}</span>
<span class="tr">${e.esc(s.tr)}</span>
<small>${e.esc(t?s.pt:s.en)}</small>
</div>`).join("")}
</div>
${e.ctl({id:a.id,am:a.tts,tts:a.tts},!1)}
</article>`}function x(){const e=window.UniLingo,a=e.lang()==="pt",t=e.WAVE2&&e.WAVE2.pareto_80_20||{patterns:[],root_families:[]},s=t.patterns||[],r=t.root_families||[],p=document.getElementById("w2-8020-body");if(!p)return;document.querySelectorAll("[data-ptab]").forEach(n=>{n.setAttribute("aria-pressed",String(l.paretoTab===n.dataset.ptab)),n.onclick=()=>{l.paretoTab=n.dataset.ptab,x()}});let o="";(l.paretoTab==="all"||l.paretoTab==="patterns")&&(o+=`<section>
<h2 style="margin-top:6px">${a?"Os 9 Padrões de Maior Impacto (90% → 40%)":"9 High-Leverage Grammar Patterns (90% → 40%)"}</h2>
<div class="w2p-grid-2">
${s.map(n=>A(e,n)).join("")}
</div>
</section>`),(l.paretoTab==="all"||l.paretoTab==="roots")&&(o+=`<section>
<h2>${a?"5 Famílias de Raízes Semíticas (1 Raiz = 4 Palavras)":"5 Semitic Root Families (1 Root = 4 Words)"}</h2>
<div class="tip">${a?"Assim como o hebraico, o amárico constrói famílias inteiras de palavras sobre <b>3 consoantes</b>. Reconheça a raiz e você entende dezenas de versículos na hora.":"Just like Hebrew, Amharic builds whole word families on <b>3 consonants</b>. Spot the root and you immediately unlock dozens of verses."}</div>
<div class="w2p-grid-2">
${r.map(n=>E(e,n)).join("")}
</div>
</section>`),p.innerHTML=o,p.querySelectorAll("[data-try]").forEach(n=>{n.onclick=()=>{const i=n.dataset.try;l.openTry[i]=!l.openTry[i],x()}}),p.querySelectorAll("[data-mopt]").forEach(n=>{n.onclick=()=>{const i=n.dataset.mopt,d=Number(n.dataset.idx),c=$[i];if(!c)return;const g=p.querySelector(`[data-mq="${i}"]`),u=p.querySelector(`[data-mfb="${i}"]`);if(!g||!u)return;g.querySelectorAll("[data-mopt]").forEach(h=>{h.classList.remove("ok","no")});const m=c.opts[d];if(m&&m.ok)n.classList.add("ok"),u.style.color="var(--gd)",u.textContent=a?c.exp_pt:c.exp_en,!l.solvedTry[i]&&(l.solvedTry[i]=!0,e.gain(5),e.toast(a?"+5 XP · Padrão praticado!":"+5 XP · Grammar pattern practiced!"),e.feedback&&e.feedback(!0,{id:i,xp:5,el:n})),g.querySelectorAll("[data-mopt]").forEach(f=>{f.disabled=!0}),e.play&&e.play(i,!1,1);else{if(l.solvedTry[i])return;n.classList.add("no"),u.style.color="var(--red)",u.textContent=a?"Quase! Releia o padrão acima e tente outra opção.":"Almost! Check the rule above and try another option.",e.feedback&&e.feedback(!1,{id:i,el:n})}}})}window.UniLingoViews=window.UniLingoViews||{},window.UniLingoViews.biblia={render:z,init:w},window.UniLingoViews[8020]={render:S,init:x}})();
