(() => {
  "use strict";
  const CACHE = "unilingo-phrasebook-audio-v1";
  const GROUPS = [
    ["welcome", "Greetings", "Cumprimentos", ["g01","g02","g03","g04","g06","g07","g09","g17","g18","g19","g20","g21","l04_2","l04_3","l21_1"]],
    ["conversation", "Conversation", "Conversa", ["g10","g11","g12","g13","g15","g16","l04_5","l10_4","l10_5","l16_1","l16_6","l21_2","l21_3","l21_4"]],
    ["transport", "Transport & directions", "Transporte e direções", ["l19_3","l19_4","l19_5","l19_6","l11_6"]],
    ["shopping", "Shopping & payments", "Compras e pagamentos", ["l13_4","l13_5","l13_6","l19_1","l19_2"]],
    ["food", "Food & hospitality", "Comida e hospitalidade", ["l17_1","l17_2","l17_4","l17_5","l17_6"]],
    ["needs", "Health & everyday needs", "Saúde e necessidades", ["l20_2","l20_3","l20_4","l20_5","l20_6","l24_1"]]
  ];
  const normalize = s => String(s ?? "").normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().trim();
  const getU = () => window.UniLingo;
  function translate() {
    const pt = getU().lang() === "pt";
    return (en, por) => pt ? por : en;
  }
  function entries(by) {
    const seen = new Set();
    return GROUPS.flatMap(([group,, ,ids]) => ids.flatMap(id => {
      const item = by[id];
      if (!item || !item.am || !(item.en || item.pt) || seen.has(id)) return [];
      seen.add(id);
      return [{id, group, item}];
    }));
  }
  function pinned(state) {
    return [...new Set((Array.isArray(state.phrasebookPins) ? state.phrasebookPins : []).filter(x => typeof x === "string"))];
  }
  function offlineCapable() {
    return typeof caches !== "undefined" && !!navigator.serviceWorker?.controller;
  }
  const asset = (id, slow) => {
    const key=id+(slow?"_s":"");
    return new URL("./audio/" + encodeURIComponent(getU()?.audioFile?.(key)||key+".mp3"), document.baseURI);
  };
  async function isSaved(id, slow = false) {
    if (!offlineCapable()) return false;
    try {
      const hit = await caches.match(asset(id, slow).href);
      return !!hit?.ok && !/html/i.test(hit.headers.get("content-type") || "");
    } catch (_) { return false; }
  }
  async function prepare(id) {
    if (!offlineCapable()) return false;
    const cache = await caches.open(CACHE);
    await Promise.all([false, true].map(async slow => {
      if (await isSaved(id, slow)) return;
      const url = asset(id, slow);
      const response = await fetch(url.href, {credentials:"same-origin", cache:"no-store"});
      if (!response.ok || !/^(audio\/|application\/octet-stream)/i.test(response.headers.get("content-type") || "")) {
        if (!slow) throw new Error("missing phrase audio");
        return;
      }
      await cache.put(url.href, response);
    }));
    return isSaved(id);
  }
  function render() {
    const U = getU(), t = translate(), esc = U.esc;
    return '<section id="ul-phrasebook" class="box" style="max-width:880px;margin-inline:auto">' +
      '<h2>' + t("Offline phrasebook","Guia offline de frases") + '</h2>' +
      '<p class="mut">' + t("Find a phrase, pin it, or save its audio for later. Pinned phrases are not downloaded automatically. The app must already be available offline.","Encontre uma frase, fixe-a ou salve o áudio para ouvir depois. Fixar uma frase não baixa o áudio automaticamente. O app já deve estar disponível offline.") + '</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end;margin-block:14px">' +
        '<label style="flex:1;min-width:min(100%,200px)">' + t("Search","Buscar") + '<br><input type="search" data-pb-search style="width:100%;min-height:42px;font:inherit" placeholder="' + t("Amharic, English, Portuguese…","Amárico, inglês, português…") + '"></label>' +
        '<label>' + t("Category","Categoria") + '<br><select data-pb-group style="min-height:42px;font:inherit"><option value="all">' + t("All phrases","Todas as frases") + '</option><option value="pins">' + t("Pinned only","Só as fixadas") + '</option>' +
        GROUPS.map(([id,en,pt]) => '<option value="' + esc(id) + '">' + esc(t(en,pt)) + '</option>').join("") + '</select></label>' +
      '</div><p data-pb-status class="mut small" role="status"></p><div data-pb-list></div></section>';
  }
  function init(root) {
    const host = (root || document).querySelector("#ul-phrasebook");
    if (!host) return;
    const U = getU(), t = translate(), esc = U.esc;
    const list = host.querySelector("[data-pb-list]"), status = host.querySelector("[data-pb-status]");
    const search = host.querySelector("[data-pb-search]"), group = host.querySelector("[data-pb-group]");
    const catalog = entries(U.BY), byId = new Map(catalog.map(x => [x.id,x]));
    const message = (en,pt) => { if (host.isConnected) status.textContent = t(en,pt); };
    let generation = 0;
    const action = (a,id,label,more="") => '<button type="button" class="ib" data-pb-action="' + a + '" data-pb-id="' + esc(id) + '" ' + more + '>' + label + '</button>';
    function draw(focus) {
      const marker = ++generation, ids = new Set(pinned(U.state)), terms = normalize(search.value).split(/\s+/).filter(Boolean);
      const visible = catalog.filter(({id,group: kind,item}) => {
        if (group.value === "pins" ? !ids.has(id) : group.value !== "all" && group.value !== kind) return false;
        const hay = normalize([item.am,item.en,item.pt,item.tr,item.ppt,item.pen].filter(Boolean).join(" "));
        return terms.every(term => hay.includes(term));
      });
      list.innerHTML = visible.length ? visible.map(({id,item}) => {
        const on = ids.has(id), pt = U.lang()==="pt";
        return '<article class="box" style="margin-block:8px;padding:12px"><div class="am" lang="am" style="font-size:1.45em">' +
          esc(item.am) + '</div><div>' + esc(item[pt ? "pt" : "en"] || item[pt ? "en" : "pt"]) +
          '</div><div class="mut small">' + esc((pt ? item.ppt : item.pen) || item.tr || "") +
          '</div><div class="ctl" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px">' +
          action("play",id,t("Hear","Ouvir")) + action("slow",id,t("Slow","Devagar")) +
          action("pin",id,on?t("Unpin","Desafixar"):t("Pin","Fixar"),'aria-pressed="' + on + '"') +
          (offlineCapable() ? action("save",id,t("Save audio offline","Salvar áudio offline")) : "") +
          '<span data-pb-audio="' + esc(id) + '" class="mut small"></span></div></article>';
      }).join("") : '<p>' + t("No matching phrases.","Nenhuma frase encontrada.") + '</p>';
      if (focus) {
        [...list.querySelectorAll('[data-pb-action="pin"]')].find(b=>b.dataset.pbId===focus)?.focus({preventScroll:true});
        if (group.value==="pins" && !ids.has(focus)) group.focus({preventScroll:true});
      }
      if (offlineCapable()) {
        list.querySelectorAll("[data-pb-audio]").forEach(async elem => {
          const id=elem.dataset.pbAudio;
          const [normal,slow] = await Promise.all([isSaved(id),isSaved(id,true)]);
          if (!host.isConnected || marker!==generation || !normal) return;
          elem.textContent = slow ? t("Audio saved offline","Áudio salvo offline") : t("Normal audio saved offline","Áudio normal salvo offline");
        });
      }
    }
    if (!offlineCapable()) message("Offline audio downloads aren’t ready in this browser. Open the installed app or refresh once while online.","Os áudios offline ainda não podem ser salvos neste navegador. Abra o app instalado ou atualize uma vez com internet.");
    search.oninput=()=>draw();
    group.onchange=()=>draw();
    list.onclick=async ev => {
      const btn=ev.target.closest?.("[data-pb-action]");
      if (!btn || !list.contains(btn) || btn.disabled || !byId.has(btn.dataset.pbId)) return;
      const id=btn.dataset.pbId, task=btn.dataset.pbAction;
      if (task==="pin") {
        const ids=new Set(pinned(U.state));
        if (ids.has(id)) ids.delete(id); else ids.add(id);
        U.state.phrasebookPins=[...ids]; U.save();
        draw(id);
      } else if (task==="save") {
        btn.disabled=true;
        try {
          const cached=await prepare(id);
          if (cached) message("Audio saved on this device.","Áudio salvo neste dispositivo.");
          else message("Audio couldn’t be saved. Connect and try again.","Não foi possível salvar o áudio. Conecte-se e tente novamente.");
        } catch (_) { message("Audio couldn’t be saved. Check your connection and storage.","Não foi possível salvar o áudio. Verifique sua conexão e o armazenamento."); }
        finally {
          if (btn.isConnected) {
            btn.disabled=false;
            const indicator=[...list.querySelectorAll("[data-pb-audio]")].find(e=>e.dataset.pbAudio===id);
            const [normal,slow]=await Promise.all([isSaved(id),isSaved(id,true)]);
            if (indicator?.isConnected && normal) indicator.textContent=slow?t("Audio saved offline","Áudio salvo offline"):t("Normal audio saved offline","Áudio normal salvo offline");
          }
        }
      } else if (task==="play" || task==="slow") {
        if (typeof U.play!=="function") return;
        if (navigator.onLine===false) {
          if (!(await isSaved(id,task==="slow")) && !(task==="slow" && await isSaved(id))) {
            message("This audio isn’t saved. Download it when you’re online.","Este áudio não foi salvo. Baixe-o quando tiver internet.");
            return;
          }
          if (!host.isConnected) return;
        }
        U.play(id,task==="slow",1,btn);
      }
    };
    draw();
  }
  if (typeof window !== "undefined") {
    window.UniLingoViews = window.UniLingoViews || {};
    window.UniLingoViews.phrasebook = {render,init};
  }
  if (typeof module !== "undefined" && module.exports) module.exports={entries,pinned,normalize};
})();