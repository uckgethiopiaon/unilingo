/* UniLingo Wave 3 — Authorized Team Access Gate (SHA-256 + ?team= magic link + local bypass) */
(function () {
  'use strict';

  const STORAGE_KEY = 'unilingo-auth-v1';
  // SHA-256("UniEthiopia2026")
  const EXPECTED_HASH = '27d3031358ae0d170e325e78f28de1c7cb7bf0e69b7c861db2bbf2eef1e44e8b';

  function isLocalHost() {
    if (typeof location === 'undefined') return true;
    const proto = location.protocol;
    const h = location.hostname || '';
    if (proto === 'file:') return true;
    if (h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]') return true;
    if (/^192\.168\./.test(h) || /^10\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h)) return true;
    return false;
  }

  // Pure-JS SHA-256 fallback (used when crypto.subtle is unavailable)
  function sha256PureJs(str) {
    const utf8 = typeof TextEncoder !== 'undefined'
      ? new TextEncoder().encode(str)
      : (() => {
          const arr = [];
          for (let i = 0; i < str.length; i++) {
            const c = str.charCodeAt(i);
            if (c < 0x80) arr.push(c);
            else if (c < 0x800) arr.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
            else arr.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
          }
          return new Uint8Array(arr);
        })();

    const K = new Uint32Array([
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ]);
    const H = new Uint32Array([
      0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,
      0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19
    ]);

    const len = utf8.length;
    const bitLen = len * 8;
    const paddedLen = Math.ceil((len + 9) / 64) * 64;
    const buf = new Uint8Array(paddedLen);
    buf.set(utf8);
    buf[len] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));

    for (let i = 0; i < paddedLen; i += 64) {
      for (let t = 0; t < 16; t++) w[t] = view.getUint32(i + t * 4, false);
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return Array.from(H).map((x) => x.toString(16).padStart(8, '0')).join('');
  }

  async function sha256Hex(str) {
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.digest === 'function') {
      try {
        const buf = new TextEncoder().encode(str);
        const digest = await crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch (_) {
        return sha256PureJs(str);
      }
    }
    return sha256PureJs(str);
  }

  async function verifyPasscode(raw) {
    const normalized = String(raw || '').trim();
    if (!normalized) return false;
    const hash = await sha256Hex(normalized);
    return hash === EXPECTED_HASH;
  }

  function isStoredUnlocked() {
    if (typeof localStorage === 'undefined') return false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return parsed && parsed.hash === EXPECTED_HASH;
    } catch (_) {
      return false;
    }
  }

  function saveUnlock() {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ hash: EXPECTED_HASH, ts: Date.now() }));
    } catch (_) {}
  }

  function clearUnlock() {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function getLang() {
    if (typeof window !== 'undefined' && window.UniLingo && typeof window.UniLingo.lang === 'function') {
      return window.UniLingo.lang();
    }
    try {
      const s = JSON.parse(localStorage.getItem('unilingo-v1') || localStorage.getItem('unilingo') || '{}');
      if (s.lang === 'en' || s.lang === 'pt') return s.lang;
    } catch (_) {}
    return 'pt';
  }

  const COPY = {
    pt: {
      badge: 'Acesso Restrito da Equipe',
      title: 'UniLingo — Equipe Etiópia',
      sub: 'Digite o código de acesso autorizado da equipe missionária para continuar.',
      label: 'Código de Acesso',
      placeholder: 'Digite o código...',
      btn: 'Entrar no UniLingo',
      err: 'Código inválido. Verifique com o coordenador da equipe.',
      hint: 'Dica: você também pode usar o link de convite mágico (?team=...).',
      lockTitle: 'Sessão da Equipe (Web)',
      lockDesc: 'Este navegador está autorizado para acessar o UniLingo.',
      lockBtn: 'Bloquear / Sair'
    },
    en: {
      badge: 'Authorized Team Access',
      title: 'UniLingo — Ethiopia Team',
      sub: 'Enter the authorized missionary team passcode to unlock the course.',
      label: 'Team Passcode',
      placeholder: 'Enter passcode...',
      btn: 'Unlock UniLingo',
      err: 'Invalid passcode. Please check with your team coordinator.',
      hint: 'Tip: you can also use the 1-click magic invite link (?team=...).',
      lockTitle: 'Team Session (Web)',
      lockDesc: 'This browser is currently authorized to access UniLingo.',
      lockBtn: 'Lock / Log Out'
    }
  };

  function injectGateStyles() {
    if (typeof document === 'undefined' || document.getElementById('ul-auth-style')) return;
    const style = document.createElement('style');
    style.id = 'ul-auth-style';
    style.textContent = `
      html.ul-auth-locked body > *:not(#ul-auth-gate){display:none !important}
      #ul-auth-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:18px;background:linear-gradient(145deg,#07472d 0%,#0b6b45 55%,#0f8254 100%);font-family:Lexend,system-ui,sans-serif;color:#14211a;overflow-y:auto}
      .ul-auth-card{width:100%;max-width:420px;background:#ffffff;border-radius:24px;border:3px solid #f2b705;box-shadow:0 24px 60px rgba(0,0,0,.35);padding:26px 24px;text-align:center}
      .ul-auth-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
      .ul-auth-badge{display:inline-flex;align-items:center;gap:6px;background:#e7f3ec;color:#0b6b45;font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px}
      .ul-auth-lang{display:inline-flex;border:2px solid #dbe6df;border-radius:10px;overflow:hidden}
      .ul-auth-lang button{border:0;background:#fff;padding:4px 9px;font-size:12px;font-weight:700;cursor:pointer;color:#55665c}
      .ul-auth-lang button[aria-pressed=true]{background:#0b6b45;color:#fff}
      .ul-auth-av{width:84px;height:84px;border-radius:22px;background:#fff;border:3px solid #f2b705;padding:4px;margin:4px auto 12px;display:block;object-fit:contain;box-shadow:0 8px 20px rgba(0,0,0,.12)}
      .ul-auth-card h1{margin:0 0 6px;font-size:22px;line-height:1.15;color:#14211a}
      .ul-auth-card p{margin:0 0 16px;font-size:14px;color:#55665c}
      .ul-auth-form{display:flex;flex-direction:column;gap:10px;text-align:left}
      .ul-auth-form label{font-size:13px;font-weight:700;color:#14211a}
      .ul-auth-inwrap{display:flex;gap:6px}
      .ul-auth-inwrap input{flex:1;min-height:46px;padding:10px 14px;border-radius:12px;border:2px solid #dbe6df;font-size:16px;font-weight:700;letter-spacing:.06em;outline:none}
      .ul-auth-inwrap input:focus{border-color:#0b6b45}
      .ul-auth-eye{min-width:46px;min-height:46px;border-radius:12px;border:2px solid #dbe6df;background:#f4f8f5;cursor:pointer;font-size:16px}
      .ul-auth-submit{min-height:48px;border-radius:14px;border:0;background:#0b6b45;color:#fff;font-size:16px;font-weight:800;cursor:pointer;box-shadow:0 4px 0 #064a2f;margin-top:4px}
      .ul-auth-submit:active{transform:translateY(2px);box-shadow:0 2px 0 #064a2f}
      .ul-auth-err{min-height:20px;font-size:13px;font-weight:700;color:#d7263d;text-align:center}
      .ul-auth-hint{font-size:12px;color:#55665c;margin-top:10px;text-align:center}
    `;
    document.head.appendChild(style);
  }

  let gateLang = getLang();

  function renderGate() {
    if (typeof document === 'undefined' || !document.body) return;
    injectGateStyles();
    let gate = document.getElementById('ul-auth-gate');
    if (!gate) {
      gate = document.createElement('div');
      gate.id = 'ul-auth-gate';
      gate.setAttribute('role', 'dialog');
      gate.setAttribute('aria-modal', 'true');
      document.body.appendChild(gate);
    }

    const c = COPY[gateLang] || COPY.pt;
    gate.innerHTML = `
      <div class="ul-auth-card">
        <div class="ul-auth-top">
          <span class="ul-auth-badge">🦁 ${c.badge}</span>
          <div class="ul-auth-lang">
            <button type="button" data-gl="pt" aria-pressed="${gateLang === 'pt'}">PT</button>
            <button type="button" data-gl="en" aria-pressed="${gateLang === 'en'}">EN</button>
          </div>
        </div>
        <img class="ul-auth-av" src="mascot-anbessa.jpg" alt="Anbessa Cub">
        <h1>${c.title}</h1>
        <p>${c.sub}</p>
        <form class="ul-auth-form" id="ul-auth-form">
          <label for="ul-auth-input">${c.label}</label>
          <div class="ul-auth-inwrap">
            <input id="ul-auth-input" type="password" autocomplete="current-password" placeholder="${c.placeholder}" required>
            <button type="button" class="ul-auth-eye" id="ul-auth-eye" aria-label="Show/Hide">👁</button>
          </div>
          <button type="submit" class="ul-auth-submit">${c.btn}</button>
          <div class="ul-auth-err" id="ul-auth-err" aria-live="polite"></div>
        </form>
        <div class="ul-auth-hint">${c.hint}</div>
      </div>
    `;

    gate.querySelectorAll('[data-gl]').forEach((b) => {
      b.onclick = () => {
        gateLang = b.dataset.gl;
        renderGate();
      };
    });

    const inp = document.getElementById('ul-auth-input');
    const eye = document.getElementById('ul-auth-eye');
    const err = document.getElementById('ul-auth-err');
    eye.onclick = () => {
      inp.type = inp.type === 'password' ? 'text' : 'password';
      inp.focus();
    };

    document.getElementById('ul-auth-form').onsubmit = async (e) => {
      e.preventDefault();
      err.textContent = '';
      const ok = await verifyPasscode(inp.value);
      if (ok) {
        saveUnlock();
        unlockDom();
      } else {
        err.textContent = c.err;
        inp.select();
      }
    };

    setTimeout(() => { if (inp) inp.focus(); }, 40);
  }

  function unlockDom() {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.remove('ul-auth-locked');
    const gate = document.getElementById('ul-auth-gate');
    if (gate) gate.remove();
  }

  function lockApp() {
    clearUnlock();
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('ul-auth-locked');
      renderGate();
    }
  }

  function maybeInjectSettingsLock() {
    if (typeof document === 'undefined' || typeof location === 'undefined') return;
    if (isLocalHost() || location.hash !== '#revisar') return;
    const app = document.getElementById('app');
    if (!app || document.getElementById('ul-auth-settings-box')) return;
    const c = COPY[getLang()] || COPY.pt;
    const box = document.createElement('div');
    box.id = 'ul-auth-settings-box';
    box.className = 'box';
    box.style.marginTop = '14px';
    box.innerHTML = `
      <b>🔒 ${c.lockTitle}</b>
      <p class="small mut" style="margin:6px 0 10px">${c.lockDesc}</p>
      <button type="button" class="btn o" id="ul-auth-lock-btn">${c.lockBtn}</button>
    `;
    app.appendChild(box);
    document.getElementById('ul-auth-lock-btn').onclick = lockApp;
  }

  async function initGate() {
    if (isLocalHost() || isStoredUnlocked()) {
      unlockDom();
      return;
    }

    // Check 1-click magic invite ?team=...
    if (typeof location !== 'undefined' && location.search) {
      const params = new URLSearchParams(location.search);
      const teamParam = params.get('team');
      if (teamParam) {
        const ok = await verifyPasscode(teamParam);
        if (ok) {
          saveUnlock();
          params.delete('team');
          const rest = params.toString();
          const cleanUrl = location.pathname + (rest ? '?' + rest : '') + (location.hash || '');
          if (typeof history !== 'undefined' && history.replaceState) {
            history.replaceState(null, '', cleanUrl);
          }
          unlockDom();
          return;
        }
      }
    }

    // Lock DOM immediately to avoid flash of content
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('ul-auth-locked');
      injectGateStyles();
      if (document.body) {
        renderGate();
      } else {
        document.addEventListener('DOMContentLoaded', renderGate, { once: true });
      }
    }
  }

  if (typeof window !== 'undefined') {
    initGate();
    window.addEventListener('hashchange', () => setTimeout(maybeInjectSettingsLock, 80));
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(maybeInjectSettingsLock, 80));
      } else {
        setTimeout(maybeInjectSettingsLock, 80);
      }
    }
    window.UniLingoAuth = {
      isLocalHost,
      isUnlocked: () => isLocalHost() || isStoredUnlocked(),
      verifyPasscode,
      lock: lockApp,
      unlockWithCode: async (code) => {
        const ok = await verifyPasscode(code);
        if (ok) { saveUnlock(); unlockDom(); }
        return ok;
      }
    };
  } else if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sha256PureJs, verifyPasscode, EXPECTED_HASH };
  }
})();
