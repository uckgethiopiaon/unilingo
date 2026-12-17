/* UniLingo Wave 3 · NLP Memory Anchors (VAK) + Generative Brain Learning Music
 * Zero external dependencies, bilingual PT + EN, 3 focus presets, auto-ducking on every Amharic audio clip.
 */
(function () {
  "use strict";

  const NLP_KEY = "unilingo-nlp-v1";
  const GAMMA_KEY = "unilingo-gamma-v1";
  const VALID_MODES = ["deep", "memory", "calm"];

  function loadBool(key, def) {
    try {
      const v = localStorage.getItem(key);
      if (v === null) return def;
      return v === "true" || v === "1";
    } catch (e) {
      return def;
    }
  }

  function loadGammaPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(GAMMA_KEY) || "{}");
      let vol = typeof raw.volume === "number" ? raw.volume : 0.35;
      if (vol === 0.08 || vol === 0.22) vol = 0.35;
      const mode = VALID_MODES.includes(raw.mode) ? raw.mode : "deep";
      return {
        volume: Math.max(0.05, Math.min(0.7, vol)),
        mode
      };
    } catch (e) {
      return { volume: 0.35, mode: "deep" };
    }
  }

  function saveGammaPrefs(p) {
    try {
      localStorage.setItem(GAMMA_KEY, JSON.stringify(p));
    } catch (e) {}
  }

  let nlpEnabled = loadBool(NLP_KEY, true);
  let gammaPrefs = loadGammaPrefs();

  function getLang() {
    if (window.UniLingo && typeof window.UniLingo.lang === "function") {
      return window.UniLingo.lang();
    }
    return document.documentElement.lang && document.documentElement.lang.startsWith("en") ? "en" : "pt";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  /* ==================== CSS INJECTION ==================== */
  function injectCSS() {
    if (document.getElementById("w3-nlp-gamma-css")) return;
    const st = document.createElement("style");
    st.id = "w3-nlp-gamma-css";
    st.textContent = `
.w3-gamma-btn{display:inline-flex;align-items:center;gap:5px;min-height:38px;padding:6px 10px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:12.5px;font-weight:800;white-space:nowrap;transition:background .2s,border-color .2s,color .2s}
.w3-gamma-btn[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g);box-shadow:0 0 0 2px rgba(242,183,5,.35)}
.w3-gamma-btn.ducked{opacity:.72;border-color:var(--gold)}
.w3-gamma-dot{width:8px;height:8px;border-radius:50%;background:var(--mut);flex:none}
.w3-gamma-btn[aria-pressed=true] .w3-gamma-dot{background:var(--gold);box-shadow:0 0 6px var(--gold)}
.w3-nlp{margin-top:8px;border:1.5px dashed var(--line);border-radius:12px;background:var(--bg);padding:6px 10px;text-align:left;font-size:13px;line-height:1.45}
.w3-nlp[open]{border-style:solid;border-color:var(--gd);background:var(--soft)}
.w3-nlp summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:6px;font-weight:800;font-size:12.5px;color:var(--gd);min-height:28px;user-select:none}
.w3-nlp summary::-webkit-details-marker{display:none}
.w3-nlp-badge{display:inline-flex;align-items:center;gap:5px}
.w3-nlp-chev{font-size:11px;opacity:.75;transition:transform .2s}
.w3-nlp[open] .w3-nlp-chev{transform:rotate(180deg)}
.w3-nlp-body{margin-top:8px;display:flex;flex-direction:column;gap:6px}
.w3-vak-row{display:flex;gap:7px;align-items:flex-start;background:var(--bg);border-radius:9px;padding:6px 8px;border:1px solid var(--line)}
.w3-vak-tag{flex:none;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:7px;font-size:11.5px;font-weight:800;color:#fff}
.w3-vak-tag.v{background:#0b6b45}
.w3-vak-tag.a{background:#b38700}
.w3-vak-tag.k{background:#d7263d}
.w3-nlp-loop{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:6px 8px;border-radius:9px;background:var(--warm);border:1px solid var(--warm-line);font-size:12px;font-weight:700;color:var(--gold-ink)}
.w3-settings-box{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px 18px;margin:12px 0;display:flex;flex-direction:column;gap:12px}
.w3-set-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.w3-vol-wrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.w3-vol-wrap input[type=range]{accent-color:var(--g);min-width:130px;max-width:220px;flex:1}
.w3-mode-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
.w3-mode-btn{flex:1 1 135px;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:38px;padding:7px 11px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font-size:12.5px;font-weight:700;cursor:pointer;transition:border-color .18s,background .18s,color .18s}
.w3-mode-btn:hover{border-color:var(--gd)}
.w3-mode-btn[aria-pressed=true]{background:var(--g);border-color:var(--g);color:#fff;box-shadow:0 3px 10px rgba(11,107,69,.2)}
@media(max-width:520px){
  .w3-gamma-btn{padding:5px 8px;font-size:12px}
  .w3-gamma-btn .w3-g-sub{display:none}
}
`;
    document.head.appendChild(st);
  }

  /* ==================== 1. FOCUS.FM-STYLE GENERATIVE LEARNING MUSIC ENGINE ==================== */
  const MODE_META = {
    deep: {
      pt: "Foco Profundo",
      en: "Deep Focus",
      lfoHz: 16,
      lfoBase: 0.91,
      lfoDepth: 0.09,
      noiseCut: 420,
      noiseGain: 0.045,
      stepMs: 400,
      chords: [
        [174.61, 220.0, 261.63, 329.63, 392.0],
        [146.83, 220.0, 261.63, 329.63, 349.23],
        [116.54, 174.61, 220.0, 261.63, 293.66],
        [130.81, 196.0, 220.0, 293.66, 329.63]
      ],
      pulseSteps: [0, 2, 3, 6, 8, 10, 12, 14]
    },
    memory: {
      pt: "Fluxo de Memória",
      en: "Memory Flow",
      lfoHz: 40,
      lfoBase: 0.92,
      lfoDepth: 0.08,
      noiseCut: 500,
      noiseGain: 0.035,
      stepMs: 460,
      chords: [
        [130.81, 196.0, 246.94, 293.66, 329.63],
        [164.81, 196.0, 246.94, 293.66, 392.0],
        [110.0, 164.81, 196.0, 246.94, 261.63],
        [174.61, 220.0, 261.63, 329.63, 493.88]
      ],
      pulseSteps: [0, 3, 6, 10, 13]
    },
    calm: {
      pt: "Chuva & Piano",
      en: "Soft Rain & Piano",
      lfoHz: 8,
      lfoBase: 0.94,
      lfoDepth: 0.06,
      noiseCut: 920,
      noiseGain: 0.09,
      stepMs: 520,
      chords: [
        [155.56, 196.0, 233.08, 293.66, 349.23],
        [130.81, 196.0, 233.08, 293.66, 311.13],
        [103.83, 155.56, 196.0, 246.94, 261.63],
        [116.54, 174.61, 196.0, 261.63, 293.66]
      ],
      pulseSteps: [0, 4, 8, 11]
    }
  };

  let ctx = null;
  let musicBus = null;
  let padBus = null;
  let fxSend = null;
  let neuralModGain = null;
  let neuralLfoDepth = null;
  let neuralLfo = null;
  let noiseFilter = null;
  let noiseGain = null;
  let noiseLfo = null;
  let volumeGain = null;
  let duckGain = null;

  let isRunning = false;
  let isDucked = false;
  let stepTimer = null;
  let suspendTimer = null;
  let stepIndex = 0;
  let chordIndex = 0;
  const activeDuckSources = new Set();
  let unduckTimer = null;
  let duckWatchdog = null;

  function modeLabel(m, pt) {
    const cfg = MODE_META[m] || MODE_META.deep;
    return pt ? cfg.pt : cfg.en;
  }

  function makePinkNoiseBuffer(audioCtx) {
    const len = audioCtx.sampleRate * 4;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const out = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
      b6 = white * 0.115926;
    }
    return buf;
  }

  function createPanner(audioCtx, pan) {
    if (typeof audioCtx.createStereoPanner === "function") {
      const p = audioCtx.createStereoPanner();
      p.pan.value = pan;
      return p;
    }
    return audioCtx.createGain();
  }

  function applyModeParams(cfg) {
    if (!ctx || !neuralLfo || !neuralModGain || !neuralLfoDepth || !noiseFilter || !noiseGain) return;
    const now = ctx.currentTime;
    try {
      neuralLfo.frequency.setTargetAtTime(cfg.lfoHz, now, 0.12);
      neuralModGain.gain.setTargetAtTime(cfg.lfoBase, now, 0.12);
      neuralLfoDepth.gain.setTargetAtTime(cfg.lfoDepth, now, 0.12);
      noiseFilter.frequency.setTargetAtTime(cfg.noiseCut, now, 0.25);
      noiseGain.gain.setTargetAtTime(cfg.noiseGain, now, 0.25);
    } catch (e) {}
  }

  function ensureGraph() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();

    const cfg = MODE_META[gammaPrefs.mode] || MODE_META.deep;

    musicBus = ctx.createGain();
    musicBus.gain.value = 1.0;

    const masterLP = ctx.createBiquadFilter();
    masterLP.type = "lowpass";
    masterLP.frequency.value = 3200;
    masterLP.Q.value = 0.6;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 24;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.015;
    compressor.release.value = 0.25;

    // Auto-ducking gain (ramps to 0.0001 in 50ms when Amharic plays)
    duckGain = ctx.createGain();
    duckGain.gain.value = 1.0;

    // Master user volume (default 0.35)
    volumeGain = ctx.createGain();
    volumeGain.gain.value = 0.0001;

    musicBus.connect(masterLP);
    masterLP.connect(compressor);
    compressor.connect(duckGain);
    duckGain.connect(volumeGain);
    volumeGain.connect(ctx.destination);

    // Stereo feedback ambient delay (zero external files)
    fxSend = ctx.createGain();
    fxSend.gain.value = 0.85;

    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.375;
    delayR.delayTime.value = 0.5625;

    const fbFilter = ctx.createBiquadFilter();
    fbFilter.type = "lowpass";
    fbFilter.frequency.value = 1500;

    const fbGainL = ctx.createGain();
    const fbGainR = ctx.createGain();
    fbGainL.gain.value = 0.32;
    fbGainR.gain.value = 0.32;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.3;

    const panL = createPanner(ctx, -0.45);
    const panR = createPanner(ctx, 0.45);

    fxSend.connect(delayL);
    fxSend.connect(delayR);
    delayL.connect(fbFilter);
    fbFilter.connect(fbGainL);
    fbGainL.connect(delayR);
    delayR.connect(fbGainR);
    fbGainR.connect(delayL);

    delayL.connect(panL);
    delayR.connect(panR);
    panL.connect(wetGain);
    panR.connect(wetGain);
    wetGain.connect(musicBus);

    // Neural modulation bus (padBus -> neuralModGain -> musicBus)
    padBus = ctx.createGain();
    padBus.gain.value = 1.0;

    neuralModGain = ctx.createGain();
    neuralModGain.gain.value = cfg.lfoBase;

    neuralLfoDepth = ctx.createGain();
    neuralLfoDepth.gain.value = cfg.lfoDepth;

    neuralLfo = ctx.createOscillator();
    neuralLfo.type = "sine";
    neuralLfo.frequency.value = cfg.lfoHz;
    neuralLfo.connect(neuralLfoDepth);
    neuralLfoDepth.connect(neuralModGain.gain);
    neuralLfo.start();

    padBus.connect(neuralModGain);
    neuralModGain.connect(musicBus);

    // Layer C: Filtered pink-noise ambient air / soft rain
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = makePinkNoiseBuffer(ctx);
    noiseSrc.loop = true;

    noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = cfg.noiseCut;
    noiseFilter.Q.value = 0.5;

    noiseLfo = ctx.createOscillator();
    noiseLfo.type = "sine";
    noiseLfo.frequency.value = 0.08;
    const noiseLfoGain = ctx.createGain();
    noiseLfoGain.gain.value = 90;
    noiseLfo.connect(noiseLfoGain);
    noiseLfoGain.connect(noiseFilter.frequency);
    noiseLfo.start();

    noiseGain = ctx.createGain();
    noiseGain.gain.value = cfg.noiseGain;

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(musicBus);
    noiseSrc.start();

    return true;
  }

  function playPadChord(notes, durSec) {
    if (!ctx || !padBus || !isRunning) return;
    const now = ctx.currentTime;
    const chordFilter = ctx.createBiquadFilter();
    chordFilter.type = "lowpass";
    chordFilter.Q.value = 0.7;
    chordFilter.frequency.setValueAtTime(380, now);
    chordFilter.frequency.linearRampToValueAtTime(850, now + durSec * 0.45);
    chordFilter.frequency.linearRampToValueAtTime(400, now + durSec);

    const chordGain = ctx.createGain();
    const peak = 0.14 / Math.max(1, Math.sqrt(notes.length));
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(peak, now + Math.min(2.2, durSec * 0.32));
    chordGain.gain.setValueAtTime(peak, now + Math.max(2.2, durSec * 0.62));
    chordGain.gain.linearRampToValueAtTime(0.0001, now + durSec + 2.4);

    chordFilter.connect(chordGain);
    chordGain.connect(padBus);
    if (fxSend) chordGain.connect(fxSend);

    const stopAt = now + durSec + 2.55;
    notes.forEach((freq, idx) => {
      const oscA = ctx.createOscillator();
      oscA.type = "sine";
      oscA.frequency.value = freq;
      oscA.detune.value = idx % 2 === 0 ? -4 : 4;

      const oscB = ctx.createOscillator();
      oscB.type = "triangle";
      oscB.frequency.value = freq;
      oscB.detune.value = idx % 2 === 0 ? 3 : -3;

      const mixB = ctx.createGain();
      mixB.gain.value = 0.22;

      oscA.connect(chordFilter);
      oscB.connect(mixB);
      mixB.connect(chordFilter);

      oscA.onended = () => {
        try { oscA.disconnect(); } catch (e) {}
      };
      oscB.onended = () => {
        try {
          oscB.disconnect();
          mixB.disconnect();
          if (idx === notes.length - 1) {
            chordFilter.disconnect();
            chordGain.disconnect();
          }
        } catch (e) {}
      };

      oscA.start(now);
      oscB.start(now);
      oscA.stop(stopAt);
      oscB.stop(stopAt);
    });
  }

  function playSubRoot(freq, durSec) {
    if (!ctx || !musicBus || !isRunning) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = Math.max(55, freq * 0.5);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durSec);

    osc.connect(g);
    g.connect(musicBus);
    osc.onended = () => {
      try {
        osc.disconnect();
        g.disconnect();
      } catch (e) {}
    };
    osc.start(now);
    osc.stop(now + durSec + 0.05);
  }

  function playPluckNote(freq, mode, step) {
    if (!ctx || !musicBus || !isRunning) return;
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc2Gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();
    const pan = createPanner(ctx, step % 2 === 0 ? -0.28 : 0.28);

    const isMemory = mode === "memory";
    const isCalm = mode === "calm";
    const attack = isCalm ? 0.032 : 0.018;
    const decay = isMemory ? 1.85 : isCalm ? 2.1 : 1.35;
    const vel = step % 4 === 0 ? 0.14 : 0.09;

    osc1.type = isCalm ? "triangle" : "sine";
    osc1.frequency.value = isMemory ? freq * 2 : freq;

    osc2.type = "sine";
    osc2.frequency.value = (isMemory ? freq * 2 : freq) * 2;
    osc2Gain.gain.value = isMemory ? 0.18 : 0.12;

    filter.type = "lowpass";
    filter.frequency.value = isMemory ? 1600 : isCalm ? 1200 : 1400;
    filter.Q.value = 0.6;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vel, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(pan);
    pan.connect(musicBus);
    if (fxSend) pan.connect(fxSend);

    const stopAt = now + decay + 0.08;
    osc1.onended = () => {
      try { osc1.disconnect(); } catch (e) {}
    };
    osc2.onended = () => {
      try {
        osc2.disconnect();
        osc2Gain.disconnect();
        filter.disconnect();
        env.disconnect();
        pan.disconnect();
      } catch (e) {}
    };

    osc1.start(now);
    osc2.start(now);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  function runMusicTick() {
    if (!isRunning || !ctx) return;
    const mode = gammaPrefs.mode;
    const cfg = MODE_META[mode] || MODE_META.deep;
    const chord = cfg.chords[chordIndex % cfg.chords.length];
    const barStep = stepIndex % 16;

    if (barStep === 0) {
      playPadChord(chord, (cfg.stepMs * 16) / 1000);
      playSubRoot(chord[0], (cfg.stepMs * 7.5) / 1000);
    } else if (mode === "deep" && barStep === 8) {
      playSubRoot(chord[0], (cfg.stepMs * 7.5) / 1000);
    }

    if (cfg.pulseSteps.includes(barStep)) {
      const noteIdx = (barStep + chordIndex) % chord.length;
      playPluckNote(chord[noteIdx], mode, barStep);
    }

    stepIndex++;
    if (stepIndex % 16 === 0) {
      chordIndex = (chordIndex + 1) % cfg.chords.length;
    }
  }

  function clearScheduler() {
    if (stepTimer) {
      clearInterval(stepTimer);
      stepTimer = null;
    }
  }

  function startScheduler() {
    clearScheduler();
    const cfg = MODE_META[gammaPrefs.mode] || MODE_META.deep;
    runMusicTick();
    stepTimer = setInterval(runMusicTick, cfg.stepMs);
  }

  function updateGammaUI() {
    const pt = getLang() === "pt";
    const mName = modeLabel(gammaPrefs.mode, pt);
    const btn = document.getElementById("w3-gamma-hdr");
    if (btn) {
      btn.setAttribute("aria-pressed", String(isRunning));
      btn.classList.toggle("ducked", isRunning && isDucked);
      const lbl = btn.querySelector(".w3-g-lbl");
      if (lbl) lbl.textContent = pt ? "Música" : "Learning Music";
      btn.setAttribute("aria-label", pt ? "Música de Estudo" : "Learning Music");
      btn.title = isRunning
        ? pt
          ? `Música de Estudo LIGADA · ${mName} (abaixa automaticamente no amárico)`
          : `Learning Music ON · ${mName} (auto-ducks for Amharic)`
        : pt
        ? `Ligar Música de Estudo (${mName})`
        : `Enable Learning Music (${mName})`;
    }
    const setBtn = document.getElementById("w3-gamma-set-btn");
    if (setBtn) {
      setBtn.setAttribute("aria-pressed", String(isRunning));
      setBtn.textContent = isRunning
        ? pt
          ? "🔊 Música de Estudo: LIGADA"
          : "🔊 Learning Music: ON"
        : pt
        ? "🔇 Música de Estudo: DESLIGADA"
        : "🔇 Learning Music: OFF";
    }
    document.querySelectorAll("[data-gmode]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.gmode === gammaPrefs.mode));
    });
    const statusEl = document.getElementById("w3-gamma-status");
    if (statusEl) {
      statusEl.textContent = !isRunning
        ? pt
          ? `Desligada · Modo selecionado: ${mName}`
          : `Off · Selected preset: ${mName}`
        : isDucked
        ? pt
          ? "Abaixada suavemente para voz em amárico…"
          : "Smoothly ducked for Amharic pronunciation…"
        : pt
        ? `Ativa · ${mName}`
        : `Active · ${mName}`;
    }
  }

  function applyStartRamps() {
    if (!ctx || !volumeGain || !duckGain) return;
    const now = ctx.currentTime;
    volumeGain.gain.cancelScheduledValues(now);
    volumeGain.gain.setValueAtTime(Math.max(0.0001, volumeGain.gain.value), now);
    volumeGain.gain.linearRampToValueAtTime(gammaPrefs.volume, now + 0.35);

    const shouldDuck = activeDuckSources.size > 0;
    isDucked = shouldDuck;
    duckGain.gain.cancelScheduledValues(now);
    duckGain.gain.setValueAtTime(shouldDuck ? 0.0001 : 1.0, now);
    updateGammaUI();
  }

  function startGamma() {
    if (suspendTimer) {
      clearTimeout(suspendTimer);
      suspendTimer = null;
    }
    if (!ensureGraph()) return false;
    isRunning = true;
    applyModeParams(MODE_META[gammaPrefs.mode] || MODE_META.deep);
    stepIndex = 0;
    if (ctx.state === "suspended") {
      try {
        ctx.resume().then(() => {
          if (isRunning) {
            applyStartRamps();
            startScheduler();
          }
        }).catch(() => {});
      } catch (e) {}
    } else {
      applyStartRamps();
      startScheduler();
    }
    updateGammaUI();
    return true;
  }

  function stopGamma() {
    isRunning = false;
    clearScheduler();
    if (ctx && volumeGain) {
      const now = ctx.currentTime;
      volumeGain.gain.cancelScheduledValues(now);
      volumeGain.gain.setValueAtTime(Math.max(0.0001, volumeGain.gain.value), now);
      volumeGain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
      if (suspendTimer) clearTimeout(suspendTimer);
      suspendTimer = setTimeout(() => {
        suspendTimer = null;
        if (!isRunning && ctx && ctx.state === "running") {
          try { ctx.suspend().catch(() => {}); } catch (e) {}
        }
      }, 220);
    }
    updateGammaUI();
    return false;
  }

  function setMode(mode) {
    const next = VALID_MODES.includes(mode) ? mode : "deep";
    gammaPrefs.mode = next;
    saveGammaPrefs(gammaPrefs);
    applyModeParams(MODE_META[next]);
    if (isRunning) {
      stepIndex = 0;
      chordIndex = 0;
      startScheduler();
    }
    updateGammaUI();
    return next;
  }

  function toggleGamma() {
    const pt = getLang() === "pt";
    if (isRunning) {
      stopGamma();
      if (window.UniLingo && window.UniLingo.toast) {
        window.UniLingo.toast(pt ? "Música de estudo desligada." : "Learning Music off.");
      }
      return false;
    }
    const ok = startGamma();
    const mName = modeLabel(gammaPrefs.mode, pt);
    if (ok && window.UniLingo && window.UniLingo.toast) {
      window.UniLingo.toast(
        pt
          ? `Música de estudo ligada · ${mName} (abaixa ao ouvir amárico).`
          : `Learning Music on · ${mName} (auto-ducks for Amharic).`
      );
    }
    return ok;
  }

  function setVolume(v) {
    const num = Math.max(0.05, Math.min(0.7, Number(v) || 0.35));
    gammaPrefs.volume = num;
    saveGammaPrefs(gammaPrefs);
    if (isRunning && ctx && volumeGain) {
      const now = ctx.currentTime;
      volumeGain.gain.cancelScheduledValues(now);
      volumeGain.gain.setValueAtTime(Math.max(0.0001, volumeGain.gain.value), now);
      volumeGain.gain.linearRampToValueAtTime(num, now + 0.08);
    }
  }

  function duck(src) {
    activeDuckSources.add(src || "default");
    if (unduckTimer) {
      clearTimeout(unduckTimer);
      unduckTimer = null;
    }
    if (duckWatchdog) clearTimeout(duckWatchdog);
    duckWatchdog = setTimeout(() => {
      activeDuckSources.clear();
      unduck("watchdog");
    }, 12000);
    isDucked = true;
    if (ctx && duckGain) {
      const now = ctx.currentTime;
      duckGain.gain.cancelScheduledValues(now);
      duckGain.gain.setValueAtTime(Math.max(0.0001, duckGain.gain.value), now);
      duckGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    }
    updateGammaUI();
  }

  function unduck(src) {
    if (src) activeDuckSources.delete(src);
    else activeDuckSources.clear();
    if (activeDuckSources.size > 0) return;
    if (duckWatchdog) {
      clearTimeout(duckWatchdog);
      duckWatchdog = null;
    }
    if (unduckTimer) clearTimeout(unduckTimer);
    unduckTimer = setTimeout(() => {
      unduckTimer = null;
      if (activeDuckSources.size > 0) return;
      try {
        if (window.speechSynthesis && window.speechSynthesis.speaking) {
          unduckTimer = setTimeout(() => unduck("speech"), 250);
          return;
        }
      } catch (e) {}
      isDucked = false;
      if (ctx && duckGain) {
        const now = ctx.currentTime;
        duckGain.gain.cancelScheduledValues(now);
        duckGain.gain.setValueAtTime(Math.max(0.0001, duckGain.gain.value), now);
        duckGain.gain.linearRampToValueAtTime(1.0, now + 0.3);
      }
      updateGammaUI();
    }, 350);
  }

  window.UniLingoGamma = {
    toggle: toggleGamma,
    start: startGamma,
    stop: stopGamma,
    setVolume,
    getVolume: () => gammaPrefs.volume,
    setMode,
    getMode: () => gammaPrefs.mode,
    modes: VALID_MODES.slice(),
    isPlaying: () => isRunning,
    duck,
    unduck
  };

  /* Hook all audio sources for bulletproof auto-ducking */
  function installAudioDuckingHooks() {
    // 1. Host custom event (emitted by index.html play() and playSeq())
    window.addEventListener("unilingo:audio", (e) => {
      const playing = !!(e && e.detail && e.detail.playing);
      if (playing) duck("host");
      else unduck("host");
    });

    // 2. Wrap window.UniLingo.play if available
    if (window.UniLingo && typeof window.UniLingo.play === "function" && !window.UniLingo.play.__w3Wrapped) {
      const origPlay = window.UniLingo.play;
      const wrappedPlay = async function () {
        duck("play");
        try {
          return await origPlay.apply(this, arguments);
        } finally {
          unduck("play");
        }
      };
      wrappedPlay.__w3Wrapped = true;
      window.UniLingo.play = wrappedPlay;
    }

    // 3. Capture any DOM <audio> play/pause/ended events
    document.addEventListener(
      "play",
      (e) => {
        if (e.target && e.target.tagName === "AUDIO") duck("audio");
      },
      true
    );
    document.addEventListener(
      "ended",
      (e) => {
        if (e.target && e.target.tagName === "AUDIO") unduck("audio");
      },
      true
    );
    document.addEventListener(
      "pause",
      (e) => {
        if (e.target && e.target.tagName === "AUDIO") unduck("audio");
      },
      true
    );

    // 4. Gently wrap speechSynthesis.speak so spoken Amharic/prompts duck too
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.speak === "function" && !window.speechSynthesis.speak.__w3Wrapped) {
        const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
        const wrappedSpeak = function (utter) {
          if (utter && typeof utter === "object") {
            const prevStart = utter.onstart;
            const prevEnd = utter.onend;
            const prevErr = utter.onerror;
            let duckedHere = false;
            utter.onstart = function (ev) {
              if (!duckedHere) {
                duckedHere = true;
                duck("speech");
              }
              if (typeof prevStart === "function") prevStart.call(this, ev);
            };
            const release = function () {
              if (duckedHere) {
                duckedHere = false;
                unduck("speech");
              }
            };
            utter.onend = function (ev) {
              release();
              if (typeof prevEnd === "function") prevEnd.call(this, ev);
            };
            utter.onerror = function (ev) {
              release();
              if (typeof prevErr === "function") prevErr.call(this, ev);
            };
          }
          return origSpeak(utter);
        };
        wrappedSpeak.__w3Wrapped = true;
        window.speechSynthesis.speak = wrappedSpeak;
      }
    } catch (e) {}
  }

  function injectHeaderButton() {
    const bar = document.querySelector("header .bar");
    if (!bar || document.getElementById("w3-gamma-hdr")) return;
    const btn = document.createElement("button");
    btn.id = "w3-gamma-hdr";
    btn.type = "button";
    btn.className = "w3-gamma-btn";
    btn.setAttribute("aria-pressed", String(isRunning));
    const pt = getLang() === "pt";
    btn.setAttribute("aria-label", pt ? "Música de Estudo" : "Learning Music");
    btn.innerHTML = `<span class="w3-gamma-dot"></span><span>♪</span><span class="w3-g-lbl">${pt ? "Música" : "Learning Music"}</span>`;
    btn.onclick = () => toggleGamma();
    const seg = bar.querySelector(".seg");
    if (seg) bar.insertBefore(btn, seg);
    else bar.appendChild(btn);
    updateGammaUI();
  }

  /* ==================== 2. NLP MEMORY ANCHORS (VAK) ==================== */
  const EJECTIVE_RE = /[ጠጡጢጣጤጥጦቀቁቂቃቄቅቆጸጹጺጻጼጽጾፀፁፂፃፄፅፆጨጩጪጫጬጭጮጰጱጲጳጴጵጶ]/;

  function buildVAK(item, cardEl, pt) {
    const am = (item && item.am) || (cardEl.querySelector(".am") && cardEl.querySelector(".am").textContent.trim()) || "";
    const tr = (item && item.tr) || (cardEl.querySelector(".tr") && cardEl.querySelector(".tr").textContent.trim()) || "";
    const pron = item ? (pt ? item.ppt || item.tr : item.pen || item.tr) : tr;
    const meaning =
      (item && (item[pt ? "pt" : "en"] || item[pt ? "theme_pt" : "theme_en"] || item[pt ? "nkjv_pt" : "nkjv_en"])) ||
      (cardEl.querySelector(".mn") && cardEl.querySelector(".mn").textContent.trim()) ||
      "";
    const id = (item && item.id) || "";
    const cat = (item && item.category) || "";
    const tag = (item && item.tag) || "";

    // Auditory chunking with bullets
    let auditory = "";
    if (item && item.syl) {
      auditory = item.syl.replace(/\s*·\s*/g, " • ");
    } else if (pron) {
      auditory = pron.replace(/-/g, " • ");
    } else {
      auditory = am;
    }

    // Visual anchor tailored by category / content
    let visual = "";
    if (/^p\d+/.test(id) || cardEl.querySelector(".w2p-verse") || cat === "faith" || /እግዚአብሔር|ኢየሱስ|ጸሎት|ጌታ|መንፈስ/.test(am)) {
      visual = pt
        ? "Imagine uma Bíblia aberta iluminada no púlpito em Adis Abeba enquanto a igreja responde em uníssono."
        : "Picture an open Bible glowing on the pulpit in Addis Ababa as the congregation responds in unison.";
    } else if (cat === "hospitality" || /ቡና|እንብላ|እንኳን|መጣችሁ|ሰላም/.test(am)) {
      visual = pt
        ? "Visualize o vapor quente saindo de uma jebena de barro sendo servida com um sorriso caloroso na porta."
        : "Picture warm steam rising from a clay jebena coffee pot poured with a bright smile at the doorway.";
    } else if (cat === "proverb" || cat === "encouragement" || /አይዞ|አንበሳ|ቀስ/.test(am)) {
      visual = pt
        ? "Veja o filhote Anbessa firme nas montanhas verdes da Etiópia — calma, coragem e passo constante."
        : "Picture Anbessa standing steady on Ethiopia's green highlands — calm, courage, and steady steps.";
    } else if (/^[hc]\d+/.test(id) || cardEl.classList.contains("icon-card")) {
      visual = pt
        ? "Visualize o rosto e a história deste ícone etíope em um mural dourado de Adis Abeba enquanto você puxa assunto."
        : "Picture this Ethiopian icon on a sunlit Addis Ababa mural as you smoothly spark a conversation.";
    } else if (/^[lms]\d$/.test(id) || am.length <= 2) {
      visual = pt
        ? `Amplie o traço da letra "${am}" em tinta verde-esmeralda sobre pergaminho claro e note o pequeno sinal da vogal.`
        : `Zoom in on the Fidel shape "${am}" drawn in emerald ink on bright parchment and spotlight its vowel mark.`;
    } else {
      visual = pt
        ? `Imagine uma cena real em Adis Abeba usando "${meaning || am}" cara a cara com um amigo etíope.`
        : `Picture a vivid Addis Ababa street or church moment using "${meaning || am}" face-to-face with a local friend.`;
    }

    // Kinesthetic gesture anchor
    let kinesthetic = "";
    if (EJECTIVE_RE.test(am)) {
      kinesthetic = pt
        ? "Estale o polegar e o indicador juntos a cada consoante ejetiva (ጠ/ቀ/ጸ/ጨ) — estalo seco, sem sopro de ar."
        : "Snap thumb and index finger together on every ejective consonant (t'/q'/ts'/ch') — crisp pop, zero air puff.";
    } else if (tag === "pl" || /ናችሁ|መጣችሁ|ጠጡ|ግቡ/.test(am)) {
      kinesthetic = pt
        ? "Abra o braço em arco abrangendo todo o grupo ao falar a forma plural (-ችሁ / -ኡ)."
        : "Sweep one open hand across the group to anchor the plural form (-chihu / -u).";
    } else if (tag === "f" || tag === "m") {
      kinesthetic = pt
        ? "Olhe direto para a pessoa e toque levemente o peito no som final (-ሽ para mulher / -ህ para homem)."
        : "Make warm eye contact and tap your chest lightly on the ending (-sh to a woman / -h to a man).";
    } else if (/^p\d+/.test(id) || cat === "faith") {
      kinesthetic = pt
        ? "Abra as duas palmas para o alto ao pronunciar a palavra-chave e sustente o ritmo até o verbo final."
        : "Open both palms upward on the key word and hold your posture steady all the way to the final verb.";
    } else {
      kinesthetic = pt
        ? "Bata suavemente dois dedos no pulso a cada sílaba (•) enquanto fala em voz alta 3 vezes seguidas."
        : "Tap two fingers gently on your wrist on each syllable beat (•) while saying it aloud 3 times.";
    }

    return { visual, auditory, kinesthetic };
  }

  function findItemForCard(cardEl) {
    const U = window.UniLingo;
    if (!U) return null;
    const playBtn = cardEl.querySelector('[data-a="play"][data-id]');
    if (!playBtn) return null;
    const id = playBtn.dataset.id;
    if (U.WAVE2 && Array.isArray(U.WAVE2.pulpit_bible)) {
      const pb = U.WAVE2.pulpit_bible.find((p) => p.id === id);
      if (pb) return pb;
    }
    if (U.BY && U.BY[id]) return U.BY[id];
    return null;
  }

  function attachNLPToCard(cardEl) {
    if (!nlpEnabled) return;
    if (cardEl.querySelector(":scope > .w3-nlp")) return;
    // Skip nested .it inside .flash so we don't duplicate on flipped flashcards
    if (cardEl.classList.contains("it") && cardEl.closest(".flash")) return;
    // Skip front-only unflipped flashcards (keep front clean for recall!)
    if (cardEl.classList.contains("flash") && cardEl.classList.contains("front")) return;
    // Require Amharic text to anchor
    if (!cardEl.querySelector(".am")) return;

    const pt = getLang() === "pt";
    const item = findItemForCard(cardEl);
    const vak = buildVAK(item, cardEl, pt);

    const det = document.createElement("details");
    det.className = "w3-nlp";
    det.innerHTML = `
<summary>
  <span class="w3-nlp-badge">🧠 ${pt ? "Âncora NLP · VAK" : "NLP Memory Anchor · VAK"}</span>
  <span class="w3-nlp-chev">▾</span>
</summary>
<div class="w3-nlp-body">
  <div class="w3-vak-row"><span class="w3-vak-tag v">V</span><div><b>${pt ? "Visual:" : "Visual:"}</b> ${esc(vak.visual)}</div></div>
  <div class="w3-vak-row"><span class="w3-vak-tag a">A</span><div><b>${pt ? "Ritmo:" : "Auditory:"}</b> <span class="am" style="font-size:15px">${esc(vak.auditory)}</span></div></div>
  <div class="w3-vak-row"><span class="w3-vak-tag k">K</span><div><b>${pt ? "Gesto:" : "Kinesthetic:"}</b> ${esc(vak.kinesthetic)}</div></div>
  <div class="w3-nlp-loop">⚡ ${pt ? "1. Visualize → 2. Sinta o momento → 3. Fale 3× com gesto" : "1. Picture it → 2. Feel the moment → 3. Say it 3× with gesture"}</div>
</div>`;

    // Prevent clicking inside NLP drawer from flipping a parent flashcard
    det.addEventListener("click", (e) => e.stopPropagation());
    det.addEventListener("keydown", (e) => e.stopPropagation());

    cardEl.appendChild(det);
  }

  function injectSettingsControls(app) {
    if (location.hash !== "#revisar") return;
    if (document.getElementById("w3-settings-box")) return;
    const vsel = app.querySelector("#vsel");
    if (!vsel) return;
    const hostBox = vsel.closest(".box");
    if (!hostBox) return;

    const pt = getLang() === "pt";
    const box = document.createElement("div");
    box.id = "w3-settings-box";
    box.className = "w3-settings-box";
    box.innerHTML = `
<div class="w3-set-row">
  <div>
    <b>🧠 ${pt ? "Âncoras de Memória NLP (VAK)" : "NLP Memory Anchors (VAK)"}</b>
    <div class="small mut">${pt ? "Adiciona imagem mental, ritmo e gesto físico nos cartões e versículos." : "Adds visual scene, syllable rhythm, and gesture anchors to cards and verses."}</div>
  </div>
  <button class="ib ${nlpEnabled ? "p" : ""}" type="button" id="w3-nlp-set-btn" aria-pressed="${nlpEnabled}">
    ${nlpEnabled ? (pt ? "Ativado" : "ON") : (pt ? "Desativado" : "OFF")}
  </button>
</div>
<hr style="border:0;border-top:1px solid var(--line);margin:0">
<div class="w3-set-row">
  <div>
    <b>🎵 ${pt ? "Música de Estudo" : "Learning Music"}</b>
    <div class="small mut" id="w3-gamma-status"></div>
  </div>
  <button class="ib ${isRunning ? "p" : ""}" type="button" id="w3-gamma-set-btn" aria-pressed="${isRunning}"></button>
</div>
<div class="w3-mode-row" role="group" aria-label="${pt ? "Estilo da música" : "Music preset"}">
  <button class="w3-mode-btn" type="button" data-gmode="deep" aria-pressed="${gammaPrefs.mode === "deep"}">${pt ? "Foco Profundo" : "Deep Focus"}</button>
  <button class="w3-mode-btn" type="button" data-gmode="memory" aria-pressed="${gammaPrefs.mode === "memory"}">${pt ? "Fluxo de Memória" : "Memory Flow"}</button>
  <button class="w3-mode-btn" type="button" data-gmode="calm" aria-pressed="${gammaPrefs.mode === "calm"}">${pt ? "Chuva & Piano" : "Soft Rain & Piano"}</button>
</div>
<div class="w3-vol-wrap">
  <label for="w3-gamma-vol" class="small"><b>${pt ? "Volume ambiente:" : "Ambient volume:"}</b></label>
  <input id="w3-gamma-vol" type="range" min="0.05" max="0.7" step="0.01" value="${gammaPrefs.volume}">
  <span class="small mut" id="w3-gamma-vol-lbl">${Math.round((gammaPrefs.volume / 0.7) * 100)}%</span>
</div>`;

    hostBox.parentNode.insertBefore(box, hostBox.nextSibling);

    const nlpBtn = box.querySelector("#w3-nlp-set-btn");
    nlpBtn.onclick = () => {
      window.UniLingoNLP.toggle();
      nlpBtn.setAttribute("aria-pressed", String(nlpEnabled));
      nlpBtn.classList.toggle("p", nlpEnabled);
      nlpBtn.textContent = nlpEnabled ? (pt ? "Ativado" : "ON") : (pt ? "Desativado" : "OFF");
    };

    const gBtn = box.querySelector("#w3-gamma-set-btn");
    gBtn.onclick = () => toggleGamma();

    box.querySelectorAll("[data-gmode]").forEach((mb) => {
      mb.onclick = () => {
        setMode(mb.dataset.gmode);
        if (!isRunning) startGamma();
      };
    });

    const volEl = box.querySelector("#w3-gamma-vol");
    const volLbl = box.querySelector("#w3-gamma-vol-lbl");
    volEl.oninput = () => {
      const v = parseFloat(volEl.value);
      setVolume(v);
      volLbl.textContent = Math.round((v / 0.7) * 100) + "%";
    };

    updateGammaUI();
  }

  let scanPending = false;
  function scanApp() {
    const app = document.getElementById("app");
    if (!app) return;
    if (nlpEnabled) {
      app.querySelectorAll(".it, .flash").forEach(attachNLPToCard);
    } else {
      app.querySelectorAll(".w3-nlp").forEach((el) => el.remove());
    }
    injectSettingsControls(app);
  }

  function scheduleScan() {
    if (scanPending) return;
    scanPending = true;
    requestAnimationFrame(() => {
      scanPending = false;
      scanApp();
    });
  }

  window.UniLingoNLP = {
    isEnabled: () => nlpEnabled,
    setEnabled(val) {
      nlpEnabled = !!val;
      try {
        localStorage.setItem(NLP_KEY, String(nlpEnabled));
      } catch (e) {}
      scanApp();
    },
    toggle() {
      this.setEnabled(!nlpEnabled);
      const pt = getLang() === "pt";
      if (window.UniLingo && window.UniLingo.toast) {
        window.UniLingo.toast(
          nlpEnabled
            ? pt
              ? "Âncoras NLP (VAK) ativadas!"
              : "NLP Memory Anchors (VAK) enabled!"
            : pt
            ? "Âncoras NLP ocultadas."
            : "NLP Memory Anchors hidden."
        );
      }
      return nlpEnabled;
    },
    refresh: scanApp
  };

  function reloadAccountPrefs() {
    nlpEnabled = loadBool(NLP_KEY, true);
    gammaPrefs = loadGammaPrefs();
    if (isRunning && ctx) {
      applyModeParams(MODE_META[gammaPrefs.mode] || MODE_META.deep);
      if (volumeGain) {
        const now = ctx.currentTime;
        volumeGain.gain.cancelScheduledValues(now);
        volumeGain.gain.setValueAtTime(Math.max(0.0001, volumeGain.gain.value), now);
        volumeGain.gain.linearRampToValueAtTime(gammaPrefs.volume, now + 0.08);
      }
    }
    const oldBox = document.getElementById("w3-settings-box");
    if (oldBox) oldBox.remove();
    updateGammaUI();
    scheduleScan();
  }

  function boot() {
    injectCSS();
    injectHeaderButton();
    installAudioDuckingHooks();
    scanApp();

    window.addEventListener("unilingo:render", () => scheduleScan());
    window.addEventListener("unilingo:account-changed", reloadAccountPrefs);
    window.addEventListener("hashchange", () => scheduleScan());
    const langBtns = document.querySelectorAll("#lpt, #len");
    langBtns.forEach((b) => b.addEventListener("click", () => setTimeout(() => { updateGammaUI(); scheduleScan(); }, 15)));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
