/* UniLingo Scroll Codex. No network, storage, or progression side effects. */
(function (g) {
  'use strict';
  const instances = new WeakMap();
  const styleId = 'uni-scroll-lock-styles';
  const fidel = /^\p{Script=Ethiopic}$/u;
  const letter = /^\p{Letter}$/u;
  const letters = Array.from({ length: 0x1360 - 0x1200 }, (_, n) => String.fromCodePoint(0x1200 + n))
    .filter(x => fidel.test(x) && letter.test(x));
  const words = {
    en: {
      title:'Scroll Codex', guide:'Tap the Fidel above or below, or swipe the scroll, to spell the word.',
      dial:n=>'Dial '+n, before:'Previous character', after:'Next character', submit:'Check word',
      success:'The scroll is unlocked!', first:'Not quite. Reread the clue and try again.',
      next:n=>'Check dial '+n+'. Start from the first character and listen to the word in your head.',
      hint:(n,c)=>'Hint: dial '+n+' should show '+c+'.',
    },
    pt: {
      title:'Códice dos Pergaminhos', guide:'Toque no fidel acima ou abaixo, ou deslize o pergaminho, para formar a palavra.',
      dial:n=>'Disco '+n, before:'Caractere anterior', after:'Próximo caractere', submit:'Conferir palavra',
      success:'Você abriu o pergaminho!', first:'Ainda não. Releia a pista e tente de novo.',
      next:n=>'Confira o disco '+n+'. Comece pelo primeiro caractere e imagine como a palavra soa.',
      hint:(n,c)=>'Pista: o disco '+n+' deve mostrar '+c+'.',
    }
  };
  const showcase = Object.freeze({
    word:'አስተርጓሚ',
    clue:Object.freeze({en:'Interpreter',pt:'Intérprete'})
  });
  const css = `
.uni-scroll-lock{--codex-ink:#372318;--codex-light:#f7e8c0;position:relative;isolation:isolate;box-sizing:border-box;display:grid;gap:.85rem;padding:clamp(.85rem,4vw,1.9rem);width:100%;color:var(--codex-ink);background:repeating-linear-gradient(0deg,transparent 0 25px,#6d391719 25px 26px),radial-gradient(ellipse at 20% 11%,#fff2cb 0%,#ebcd94 49%,#c29255 100%);border:1px solid #845731;border-radius:1rem .45rem 1rem .45rem;box-shadow:inset 0 0 1.25rem #6b3b2580,0 .55rem 1.25rem #3e260d42;overflow:hidden}
.uni-scroll-lock::before{content:"";position:absolute;z-index:-1;pointer-events:none;inset:6px;border:3px double #873d2d9c;border-radius:.65rem .23rem;box-shadow:inset 0 0 0 3px #f9dfb562}
.uni-scroll-lock__title{margin:0!important;color:var(--codex-ink);font:700 clamp(1.48rem,6vw,2.3rem)/1.15 Georgia,serif!important;letter-spacing:.015em;text-align:center}
.uni-scroll-lock__title::first-letter{color:#813820}
.uni-scroll-lock__ornament{text-align:center;color:#89412d;line-height:1;font-size:.86rem;font-weight:700;letter-spacing:.25em}
.uni-scroll-lock__guide,.uni-scroll-lock__clue,.uni-scroll-lock__status{margin:0!important;line-height:1.5!important;overflow-wrap:anywhere}
.uni-scroll-lock__clue{padding:.56rem .8rem;background:#fff4d5be;border-block:1px solid #9c55417a;text-align:center;font-weight:760;font-size:1.02rem!important}
.uni-scroll-lock__guide{text-align:center}
.uni-scroll-lock__hardware{position:relative;display:grid;justify-items:center;gap:.65rem;padding:.75rem clamp(.28rem,2.8vw,1.25rem) .65rem;background:radial-gradient(circle at 6px 7px,#d7ba78 0 1.4px,#332719 2.3px,transparent 3.3px) left top/100% 100%,radial-gradient(circle at calc(100% - 6px) 7px,#d7ba78 0 1.4px,#332719 2.3px,transparent 3.3px),linear-gradient(94deg,#514631,#6c7354 8%,#332c23 14% 85%,#6c7354 93%,#514631);border:2px solid #51422e;border-radius:.53rem;box-shadow:0 .28rem .3rem #46290a60,inset 0 0 .35rem #c6a371;color:var(--codex-light)}
.uni-scroll-lock__hardware::before,.uni-scroll-lock__hardware::after{content:"";position:absolute;pointer-events:none;top:4.5rem;z-index:1;width:clamp(15px,4vw,22px);height:3.7rem;border:2px solid #343c3c;border-radius:46%;background:radial-gradient(ellipse at 49% 49%,#ced2cd 0 8%,#525c5b 10% 20%,transparent 22%),repeating-conic-gradient(from 7deg at 50% 50%,#99a39e 0 12deg,#454e4e 13deg 31deg,#242d30 32deg 41deg,#6f7776 42deg 45deg);box-shadow:inset 0 0 0 2px #a8afaa,inset 0 0 0 4px #485251,inset 0 -5px 7px #172626c2,0 2px 3px #231b13a8}
.uni-scroll-lock__hardware::before{left:0;transform:translateX(-58%) rotate(-4deg)}
.uni-scroll-lock__hardware::after{right:0;transform:translateX(58%) rotate(4deg)}
.uni-scroll-lock__wheels{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;align-items:flex-start;min-width:0;width:100%}
.uni-scroll-lock__wheel{display:grid;grid-template-columns:1fr;justify-items:center;min-width:44px;text-align:center;flex:0 1 clamp(44px,calc((100% - var(--codex-reel-gaps, 0px)) / var(--codex-reel-count, 1)),58px);border-radius:.52rem;background:linear-gradient(90deg,#31271e,#7b6749 13%,#b49762 50%,#4e3f2c 91%,#272019);box-shadow:inset 0 0 0 1px #a78954,0 2px 3px #21170ed9}
.uni-scroll-lock__button{font:inherit;color:#ffefc9;background:linear-gradient(#716c48,#3b362b);border:1px solid #a98651;border-radius:.44rem;min-height:44px;min-width:44px;padding:.2rem .38rem;cursor:pointer;box-shadow:inset 0 1px 1px #d7c19091,0 2px 2px #18110c70}
.uni-scroll-lock__wheel>.uni-scroll-lock__button{width:100%;box-sizing:border-box;padding:0;line-height:1;border-inline:1px solid #9b804e;box-shadow:none;font-family:inherit}
.uni-scroll-lock__previous,.uni-scroll-lock__next{font-size:1.12rem;color:#ead4a5;border-block:0;text-shadow:0 1px 2px #271c10}
.uni-scroll-lock__previous{border-radius:.5rem .5rem 0 0;background:linear-gradient(#322920,#806b49)}
.uni-scroll-lock__next{border-radius:0 0 .5rem .5rem;background:linear-gradient(#806b49,#322920)}
.uni-scroll-lock__previous:hover,.uni-scroll-lock__next:hover{color:#fff4c9;background:#765e3c}
.uni-scroll-lock__character{min-height:48px;font-size:1.39rem;font-weight:750;touch-action:none;color:#372318;border:2px solid #a09465;border-radius:0;background:linear-gradient(#d7b984,#fff2c9 22% 70%,#d7b984);box-shadow:inset 0 3px 3px #69432369,inset 0 -3px 3px #69432369}
.uni-scroll-lock__wheel>.uni-scroll-lock__character{box-shadow:inset 0 3px 3px #69432369,inset 0 -3px 3px #69432369}
.uni-scroll-lock__wheel>.uni-scroll-lock__button:focus-visible{z-index:1}
.uni-scroll-lock__button:focus-visible{outline:3px solid #ffdc7e;outline-offset:1px}
.uni-scroll-lock__button:disabled{cursor:default;opacity:1}
.uni-scroll-lock__label{font-size:.7rem;color:#efdfb6;padding:.15rem 0}
.uni-scroll-lock__latch{padding:.2rem .78rem;display:inline-grid;grid-auto-flow:column;align-items:center;gap:.5rem;color:#fff0c9;border:2px solid #af8a56;background:linear-gradient(170deg,#8e8259,#3c382a 54%,#554932);box-shadow:inset 0 0 0 2px #44351da5,0 2px 4px #19140de0}
.uni-scroll-lock__bolt{position:relative;display:inline-block;width:1.45rem;height:.75rem;background:linear-gradient(#c7ae76,#756541);border:1px solid #584228;border-radius:4px;box-shadow:0 2px 1px #302519}
.uni-scroll-lock__bolt::after{position:absolute;content:"";width:.38rem;height:.38rem;left:2px;top:2px;background:#483b28;border:1px solid #c4a874;border-radius:50%}
.uni-scroll-lock__status{min-height:1.55em;text-align:center}
.uni-scroll-lock__announce{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
.uni-scroll-lock[data-state="solved"] .uni-scroll-lock__character{color:#f7f1d1;border-color:#a6a26d;background:linear-gradient(#32392e,#626e4b,#32392e)}
.uni-scroll-lock[data-state="solved"] .uni-scroll-lock__bolt{transform:translateX(.22rem) rotate(-20deg);background:linear-gradient(#daca80,#776541)}
@media(max-width:420px){.uni-scroll-lock{padding:.7rem}.uni-scroll-lock__hardware{padding-inline:.3rem}}
@media(prefers-reduced-motion:no-preference){.uni-scroll-lock__bolt,.uni-scroll-lock__button{transition:background-color .15s ease,border-color .15s ease,transform .23s ease}}
  `;
  function reducesStimulus() {
    return !!g.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }
  function soundPermission(options) {
    try {
      const manual=typeof options.sound === 'function' ? options.sound() : options.sound;
      const muted=typeof g.UniLingoRewards?.isMuted === "function" ? g.UniLingoRewards.isMuted() : g.UniLingo?.state?.rewards?.sfxMuted;
      if (muted === true || manual === false) return false;
      return manual === true || (!reducesStimulus() && muted === false);
    } catch (_) { return false; }
  }
  function makeSound(options) {
    let ctx=null, last=-Infinity, closed=false;
    function strike(unlock) {
      if (closed || !soundPermission(options)) return;
      const Context=g.AudioContext || g.webkitAudioContext;
      if (!Context) return;
      try {
        if (!ctx || ctx.state === 'closed') ctx=new Context();
        const active=ctx;
        const ring=() => {
          if (closed || active !== ctx || active.state !== 'running' || !soundPermission(options)) return;
          const start=active.currentTime;
          if (!unlock && start-last<0.04) return;
          last=start;
          const notes=unlock?[[0,340,.13,.041],[.022,128,.135,.078],[.06,570,.1,.047]]:[[0,860,.12,.029],[.003,220,.095,.044]];
          for (const [offset,frequency,volume,length] of notes) {
            const at=start+offset, osc=active.createOscillator(), gain=active.createGain();
            osc.type='triangle';
            osc.frequency.setValueAtTime(frequency,at);
            osc.frequency.exponentialRampToValueAtTime(frequency*.67,at+length);
            gain.gain.setValueAtTime(volume,at);
            gain.gain.exponentialRampToValueAtTime(.001,at+length);
            osc.connect(gain);gain.connect(active.destination);
            osc.onended=() => { osc.disconnect();gain.disconnect(); };
            osc.start(at);osc.stop(at+length+.003);
          }
        };
        if (active.state === 'running') ring();
        else if (active.state === 'suspended' || active.state === 'interrupted') {
          Promise.resolve(active.resume()).then(ring,()=>{});
        }
      } catch (_) { /* a sound is an optional cue */ }
    }
    return {strike,dispose(){
      closed=true; const previous=ctx;ctx=null;
      if(previous && previous.state!=='closed') {
        try { Promise.resolve(previous.close()).catch(()=>{}); } catch (_) {}
      }
    }};
  }
  function choices(c, slot) {
    const base = c.codePointAt(0) & ~7;
    const nearby = letters.filter(x => (x.codePointAt(0) & ~7) === base);
    const pool = [...new Set([c, ...nearby, ...letters
      .slice((slot * 13 + base) % 100, (slot * 13 + base) % 100 + 6)])].slice(0, 7)
      .sort((a,b) => a.codePointAt(0) - b.codePointAt(0));
    const pick = slot % pool.length;
    return { pool, index: pool[pick] === c ? (pick + 1) % pool.length : pick };
  }
  function mount(root, options) {
    if (!root || !root.ownerDocument || typeof root.append !== 'function') throw new TypeError('ScrollLock: mount element required');
    options = options || {};
    const lang = /^pt(?:-|$)/i.test(options.lang || '') ? 'pt' : 'en';
    const copy = words[lang];
    const chars = Array.from(String(options.word || '').normalize('NFC').trim());
    if (!chars.length || chars.length > 64 || chars.some(c => !fidel.test(c) || !letter.test(c))) {
      throw new TypeError('ScrollLock: word must contain 1–64 single Fidel letters');
    }
    const cue = typeof options.clue === 'string' ? options.clue : options.clue && options.clue[lang];
    if (typeof cue !== 'string' || !cue.trim()) throw new TypeError('ScrollLock: localized clue required');
    const prior = instances.get(root);
    if (prior) prior.destroy();
    const doc = root.ownerDocument;
    if (!doc.getElementById(styleId)) {
      const row = doc.createElement('style');
      row.id = styleId;
      row.textContent = css;
      (doc.head || doc.documentElement).append(row);
    }
    function el(tag, cls, value) {
      const node = doc.createElement(tag);
      if (cls) node.className = 'uni-scroll-lock' + cls;
      if (value !== undefined) node.textContent = value;
      return node;
    }
    function button(cls, title, accessibleName) {
      const node = el('button', '__button uni-scroll-lock' + cls, title);
      node.type = 'button';
      if (accessibleName) node.setAttribute('aria-label',accessibleName);
      return node;
    }
    const panel = el('section','');
    panel.lang = lang;
    panel.setAttribute('aria-label',copy.title);
    const makeAudio = makeSound(options);
    const ornament = el("div","__ornament","◆ ─ ◇ ─ ◆");
    ornament.setAttribute("aria-hidden","true");
    const title = el('h3','__title',copy.title);
    const clue = el('p','__clue',cue);
    const guide = el('p','__guide',copy.guide);
    const row = el('div','__wheels');
    row.style.setProperty('--codex-reel-count',String(chars.length));
    row.style.setProperty('--codex-reel-gaps',3*(chars.length-1)+'px');
    const announce = el('p','__announce','');
    announce.setAttribute('role','status');
    announce.setAttribute('aria-atomic','true');
    const hardware = el('div','__hardware');
    const submit = button('__latch',undefined,copy.submit);
    const bolt = el('span','__bolt');
    bolt.setAttribute('aria-hidden','true');
    submit.append(bolt,el('span','__latch-label',copy.submit));
    const status = el('p','__status','');
    status.setAttribute('role','status');
    status.setAttribute('aria-atomic','true');
    let solved = false;
    let destroyed = false;
    let attempts = 0;
    const controls = [submit];
    const models = chars.map((c, slot) => {
      const model = choices(c, slot);
      const index = slot + 1;
      const wheel = el('div','__wheel');
      const dial = copy.dial(index);
      wheel.setAttribute('role','group');
      wheel.setAttribute('aria-label',dial);
      const before = button('__previous','');
      const after = button('__next','');
      const face = button('__character','');
      const label = el('span','__label',String(index));
      label.setAttribute('aria-hidden','true');
      let touched = null;
      let suppress = false;
      const show = () => {
        const get = offset => model.pool[(model.index + offset + model.pool.length) % model.pool.length];
        before.textContent = get(-1);
        face.textContent = get(0);
        after.textContent = get(1);
        before.setAttribute('aria-label',dial+': '+copy.before+' ('+before.textContent+')');
        face.setAttribute('aria-label',dial+': '+face.textContent+'. '+copy.after);
        after.setAttribute('aria-label',dial+': '+copy.after+' ('+after.textContent+')');
      };
      let reelMotion = null;
      const move = (delta,haptic,speak=false) => {
        if (solved || destroyed) return;
        model.index = (model.index + delta + model.pool.length) % model.pool.length;
        show();
        if (speak) announce.textContent = dial + ': ' + face.textContent;
        if (!reducesStimulus() && typeof face.animate === 'function') {
          reelMotion?.cancel();
          reelMotion = face.animate([{ transform:'translateY('+(delta>0?3:-3)+'px)', opacity:.76 }, { transform:'translateY(0)', opacity:1 }], {duration:110,easing:'ease-out'});
        }
        makeAudio.strike(false);
        if (haptic && (options.haptics === true || options.haptics!==false && !reducesStimulus()) && g.navigator && typeof g.navigator.vibrate === 'function') {
          try { g.navigator.vibrate(8); } catch (_) { /* optional */ }
        }
      };
      before.onclick = e => move(-1,true,e?.detail===0);
      after.onclick = e => move(1,true,e?.detail===0);
      face.onclick = e => {
        if (suppress) return;
        move(1,true,e?.detail===0);
      };
      wheel.addEventListener('keydown',e => {
        const delta = ({ ArrowUp:-1, ArrowLeft:-1, ArrowDown:1, ArrowRight:1 })[e.key];
        if (delta) { e.preventDefault(); move(delta,false,true); }
      });
      face.addEventListener('pointerdown',e => {
        if (e.pointerType === 'mouse' || solved || !e.isPrimary) return;
        suppress = false;
        touched = {id:e.pointerId,y:e.clientY,x:e.clientX};
        if (face.setPointerCapture) face.setPointerCapture(e.pointerId);
      });
      face.addEventListener('pointercancel',() => { touched=null; });
      face.addEventListener('pointerup',e => {
        if (!touched || touched.id !== e.pointerId) return;
        const distance = e.clientY - touched.y;
        const horizontal = Math.abs(e.clientX - touched.x);
        touched = null;
        if (Math.abs(distance) < 20 || Math.abs(distance) <= horizontal) return;
        suppress = true;
        move(distance > 0 ? -1 : 1,true);
        g.setTimeout(() => { suppress=false; }, 400);
      });
      wheel.append(before,face,after,label);
      row.append(wheel);
      controls.push(before,after,face);
      show();
      return model;
    });
    const feedback=(outcome) => {
      if (typeof options.onFeedback === "function") options.onFeedback(outcome,{attempts});
    };
    submit.onclick = () => {
      if (solved || destroyed) return;
      attempts++;
      const picked = models.map(m => m.pool[m.index]);
      const wrong = chars.findIndex((c,i) => c !== picked[i]);
      if (wrong !== -1) {
        status.textContent = attempts === 1 ? copy.first : attempts === 2 ? copy.next(wrong+1)
          : copy.hint(wrong+1,chars[wrong]);
        feedback("miss");
        return;
      }
      solved = true;
      panel.dataset.state = 'solved';
      status.textContent = copy.success;
      controls.forEach(control => { control.disabled = true; });
      makeAudio.strike(true);
      status.tabIndex = -1;
      status.focus({preventScroll:true});
      try { feedback('success'); } finally {
        if (typeof options.onComplete === 'function') options.onComplete({word:chars.join(''),attempts});
      }
    };
    hardware.append(row,submit);
    panel.append(ornament,title,clue,guide,hardware,status,announce);
    root.append(panel);
    const handle = { element:panel, destroy() {
      if (destroyed) return;
      destroyed = true;
      makeAudio.dispose();
      panel.remove();
      if (instances.get(root) === handle) instances.delete(root);
    } };
    instances.set(root,handle);
    return handle;
  }
  const api = Object.freeze({mount,showcase});
  g.UniLingoScrollLock = api;
})(window);
