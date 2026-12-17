/* UniLingo Mistake Clinic. Read saved learning state; reuse existing audio and hit(). */
(function () {
  "use strict";
  const slug = "mistake-clinic";
  const list = (v) => Array.isArray(v) ? v : [];
  const text = (v) => String(v || "").trim();
  const norm = (v) => text(v).normalize("NFC").replace(/[\p{P}\p{Z}\s]+/gu, " ").trim().toLocaleLowerCase();
  const t = {
    en: {title:"Mistake Clinic", intro:"Review up to five items. Study a real example, then try to recall it without looking.", study:"1. Study the example", recall:"2. Recall it", meaning:"Meaning", sound:"Pronunciation guide", listen:"Listen", slow:"Listen slowly", next:"Try recall", choose:"Say the Amharic form to yourself, then choose it.", empty:"Nothing to review yet. Try a lesson or save a word, then come back.", back:"Back to review", no:"Not quite. Study the example again. This item stays in your review queue.", correct:"That’s right.", done:"Round complete", hit:"recalled on the first try", onward:"Next item", retry:"Study again", advance:"Skip this item", finish:"See summary", again:"Start another round", missed:"From your missed items", saved:"From your saved items", noChoice:"Say the form to yourself before checking the example.", reveal:"Check the example", current:"Your source lesson", ready:"Check your memory", step:"Item"},
    pt: {title:"Clínica de Erros", intro:"Revise até cinco itens. Estude um exemplo real e depois tente lembrar sem olhar.", study:"1. Estude o exemplo", recall:"2. Tente lembrar", meaning:"Significado", sound:"Guia de pronúncia", listen:"Ouvir", slow:"Ouvir devagar", next:"Tentar lembrar", choose:"Diga mentalmente a forma em amárico e depois escolha.", empty:"Ainda não há itens para revisar. Faça uma lição ou salve uma palavra e volte aqui.", back:"Voltar à revisão", no:"Ainda não. Estude o exemplo novamente. O item fica na sua fila de revisão.", correct:"Isso mesmo.", done:"Rodada concluída", hit:"lembrados na primeira tentativa", onward:"Próximo item", retry:"Estudar novamente", advance:"Pular este item", finish:"Ver resumo", again:"Começar outra rodada", missed:"Dos seus erros recentes", saved:"Dos seus itens salvos", noChoice:"Diga mentalmente a forma antes de conferir o exemplo.", reveal:"Conferir o exemplo", current:"Lição de origem", ready:"Confira sua memória", step:"Item"}
  };
  function meaning(item, lang) { return text(item[lang]); }
  function valid(item, lang) {
    return item && text(item.id) && /\p{Script=Ethiopic}/u.test(text(item.am)) && !!meaning(item, lang) && norm(item.am) !== norm(meaning(item, lang));
  }
  function getDeck(U, lang) {
    const by = U.BY || {};
    const misses = Object.entries(U.state?.miss || {})
      .filter(([id, n]) => Number(n) > 0 && Object.hasOwn(by,id) && valid(by[id], lang))
      .sort((a, b) => Number(b[1]) - Number(a[1]) || a[0].localeCompare(b[0]))
      .map(([id]) => id);
    const saved = list(U.state?.fav).filter(id => Object.hasOwn(by,id) && valid(by[id], lang));
    return [...new Set([...misses, ...saved])].slice(0, 5).map(id => ({ item: by[id], missed: misses.includes(id) }));
  }
  function getChoices(U, entry, lang) {
    const reference = entry.item;
    const pool = list(U.poolForItem?.(reference));
    const fallback = Object.values(U.BY || {});
    const usedAnswers = new Set([norm(reference.am)]);
    const usedMeaning = new Set([norm(meaning(reference,lang))]);
    const result = [reference];
    for (const candidate of [...pool, ...fallback]) {
      if (!valid(candidate,lang)) continue;
      const a = norm(candidate.am), b = norm(meaning(candidate,lang));
      if (usedAnswers.has(a) || usedMeaning.has(b)) continue;
      usedAnswers.add(a);
      usedMeaning.add(b);
      result.push(candidate);
      if (result.length === 4) break;
    }
    for (let i=result.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  function render() {
    const U = window.UniLingo;
    const lang = U.lang() === "pt" ? "pt" : "en";
    const c = t[lang];
    return '<div class="box"><h1>'+U.esc(c.title)+'</h1><p class="mut">'+U.esc(c.intro)+'</p><div data-mc-root></div></div>';
  }
  function init(root) {
    const el = root.querySelector("[data-mc-root]");
    if (!el) return;
    const U = window.UniLingo;
    const lang = U.lang() === "pt" ? "pt" : "en";
    const c = t[lang];
    const es = U.esc;
    let deck, index, hits, stage, answer, choices, currentReviewAtStart, countFirst;
    function btn(action, label, cls="ib") {
      return '<button type="button" class="'+cls+'" data-mc="'+action+'">'+es(label)+'</button>';
    }
    function shell(title, body, focus=false) {
      el.innerHTML = '<section class="w7-panel" style="margin:0;background:var(--bg);padding:16px;border-radius:14px"><h2 data-mc-title tabindex="-1">'+es(title)+'</h2>'+body+'</section>';
      if (focus) el.querySelector("[data-mc-title]")?.focus({preventScroll:true});
    }
    function audio() {
      return '<div class="ctl">'+btn("listen",c.listen)+btn("slow",c.slow)+'</div>';
    }
    function sourceLine(x) {
      const n = Number(x.lessonNum || /^l(\d{2})_/.exec(x.id)?.[1]);
      const title = n >= 1 && n <= 33 ? U.courseTitle?.(n) : "";
      return title ? '<p class="small mut">'+es(c.current)+': '+es(title)+'</p>' : '';
    }
    function example(x) {
      const p = x[lang === "pt" ? "ppt" : "pen"] || x.tr;
      return '<p class="am" lang="am" style="font-size:clamp(28px,5vw,40px);overflow-wrap:anywhere">'+es(x.am)+'</p>'
        + '<p><strong>'+es(c.meaning)+':</strong> '+es(meaning(x,lang))+'</p>'
        + (p ? '<p><strong>'+es(c.sound)+':</strong> '+es(p)+'</p>' : '')
        + sourceLine(x) + audio();
    }
    function progress(entry) {
      return '<p class="small mut">'+es(c.step)+' '+(index+1)+' / '+deck.length+' · '+es(entry.missed ? c.missed : c.saved)+'</p>';
    }
    function draw(focus) {
      if (!deck.length) {
        shell(c.title,'<p>'+es(c.empty)+'</p><a class="ib" href="#revisar">'+es(c.back)+'</a>',focus);
        return;
      }
      if (index >= deck.length) {
        shell(c.done,'<p>'+hits+' / '+deck.length+' '+es(c.hit)+'</p>'+btn("again",c.again,"btn y")+' <a class="ib" href="#revisar">'+es(c.back)+'</a>',focus);
        return;
      }
      const entry=deck[index], x=entry.item, pg=progress(entry);
      if (stage === "study") {
        shell(c.study,pg+example(x)+btn("recall",c.next,"btn y")+' '+btn("advance",c.advance),focus);
      } else if (stage === "recall") {
        const question = '<p><strong>'+es(c.meaning)+':</strong> '+es(meaning(x,lang))+'</p>';
        const offers = choices.length > 1
          ? '<p>'+es(c.choose)+'</p><div class="opts">'+choices.map((v,i)=>'<button type="button" class="opt am" lang="am" data-mc="choice" data-mc-choice="'+i+'">'+es(v.am)+'</button>').join("")+'</div>'
          : '<p>'+es(c.noChoice)+'</p>'+btn("reveal",c.reveal,"btn y");
        shell(c.recall,pg+question+offers+' '+btn("advance",c.advance),focus);
      } else {
        const label = answer === "correct" ? c.correct : answer === "wrong" ? c.no : c.ready;
        const actions = btn("advance",index === deck.length-1 ? c.finish : c.onward,"btn y");
        shell(label,pg+example(x)+actions+(answer === "wrong" ? ' '+btn("retry",c.retry) : ''),focus);
      }
    }
    function accountId() { return window.UniLingoAccounts?.getActive?.()?.id || null; }
    function begin(focus) {
      currentReviewAtStart = accountId();
      deck = getDeck(U,lang);
      index=0;hits=0;stage="study";countFirst=true;answer=null;
      draw(focus);
    }
    el.addEventListener("click",(ev) => {
      const b=ev.target.closest?.("[data-mc]");
      if (!b || b.disabled || !el.contains(b)) return;
      if (currentReviewAtStart !== accountId()) { begin(true); return; }
      const action=b.dataset.mc, entry=deck[index];
      if (action === "again") { begin(true); return; }
      if (!entry) return;
      if ((action === "listen" || action === "slow") && stage !== "recall") {
        U.play(entry.item.id, action === "slow", 1, b); return;
      }
      if (action === "advance") {
        index++;stage="study";countFirst=true;answer=null;draw(true);return;
      }
      if (action === "retry" && stage === "result" && answer === "wrong") {
        stage="study";draw(true);return;
      }
      if (action === "recall" && stage === "study") {
        choices=getChoices(U,entry,lang);stage="recall";draw(true);return;
      }
      if (action === "reveal" && stage === "recall" && choices.length < 2) {
        answer="reveal";stage="result";draw(true);return;
      }
      if (action === "choice" && stage === "recall") {
        const picked=choices[Number(b.dataset.mcChoice)];
        if (!picked) return;
        const ok = picked.id === entry.item.id;
        if (ok && countFirst) {
          hits++;
          if (entry.missed) U.hit(entry.item.id);
        }
        countFirst=false;answer=ok?"correct":"wrong";stage="result";draw(true);
      }
    });
    begin(false);
  }
  window.UniLingoViews=window.UniLingoViews||{};
  window.UniLingoViews[slug]={render,init};
  window.UniLingoMistakeClinic=Object.freeze({getDeck,getChoices});
})();
