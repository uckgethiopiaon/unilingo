/* UniLingo Wave 3 — Two-Step Team Gate, Account Onboarding & Per-Account Isolation */
(function () {
  'use strict';

  const STORAGE_KEY = 'unilingo-auth-v1';
  const ACCOUNTS_KEY = 'unilingo-accounts-v1';
  const SYNC_URL_KEY = 'unilingo-sync-url-v1';
  const MANUAL_LOCK_KEY = 'unilingo-auth-manual-lock';
  const EXPECTED_HASH = '27d3031358ae0d170e325e78f28de1c7cb7bf0e69b7c861db2bbf2eef1e44e8b';

  const ACCOUNT_DATA_KEYS = [
    'unilingo-v1',
    'unilingo-avatar-v1',
    'unilingo-team-v1',
    'unilingo-srs-v1',
    'unilingo-activity-v1',
    'unilingo-freeze-v1',
    'unilingo-loc-v1',
    'unilingo-tc-v1',
    'unilingo-debrief-v1',
    'unilingo-fidel-practiced-v1',
    'unilingo-fidel-draw-prefs-v1',
    'unilingo-nlp-v1',
    'unilingo-gamma-v1',
    'unilingo-stories-v1',
    'unilingo-mechanics-v1',
    'unilingo-dyk-v1',
    'unilingo-vehicle-v1'
  ];

  const DEFAULT_UNLOCKED_AVATAR = ['basic_shemma', 'none', 'hair_natural'];
  let manualLock = false;

  function isLocalHost() {
    if (typeof location === 'undefined') return true;
    const proto = location.protocol;
    const h = location.hostname || '';
    if (proto === 'file:') return true;
    if (h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]') return true;
    if (/^192\.168\./.test(h) || /^10\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h)) return true;
    return false;
  }

  function hasForceGate() {
    if (typeof location === 'undefined' || !location.search) return false;
    try {
      return new URLSearchParams(location.search).get('gate') === '1';
    } catch (_) {
      return false;
    }
  }

  function isManuallyLocked() {
    if (manualLock) return true;
    try {
      return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(MANUAL_LOCK_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function setManualLocked(flag) {
    manualLock = !!flag;
    try {
      if (typeof sessionStorage !== 'undefined') {
        if (flag) sessionStorage.setItem(MANUAL_LOCK_KEY, '1');
        else sessionStorage.removeItem(MANUAL_LOCK_KEY);
      }
    } catch (_) {}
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

  function storedIn(where) {
    try {return JSON.parse(window[where].getItem(STORAGE_KEY)||'null')?.hash===EXPECTED_HASH}
    catch(_){return false}
  }
  function isStoredUnlocked(){return storedIn('localStorage')||storedIn('sessionStorage')}
  function isUnlocked() {
    if (isManuallyLocked()) return false;
    if (hasForceGate()) return isStoredUnlocked();
    if (isLocalHost()) return true;
    return isStoredUnlocked();
  }

  function saveUnlock(remember=true) {
    setManualLocked(false);
    const val=JSON.stringify({hash:EXPECTED_HASH,ts:Date.now()});
    if(remember) {
      try {window.localStorage.setItem(STORAGE_KEY,val)}catch(_){}
      if(storedIn('localStorage')){
        try {window.sessionStorage.removeItem(STORAGE_KEY)}catch(_){}
        return true;
      }
    }
    try {window.sessionStorage.setItem(STORAGE_KEY,val)}catch(_){}
    if(!remember)try {window.localStorage.removeItem(STORAGE_KEY)}catch(_){}
    return !remember && !storedIn('localStorage') && storedIn('sessionStorage');
  }
  function clearUnlock() {
    for(const k of ['localStorage','sessionStorage'])try{window[k].removeItem(STORAGE_KEY)}catch(_){}
  }
  function storageNotice(lang){
    window.alert(lang==='pt'?'Não foi possível salvar a preferência. Verifique o armazenamento e use o mesmo app instalado.':'Could not save your sign-in preference. Check device storage and reopen the same installed app.');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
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

  function isValidEmail(email) {
    const e = String(email || '').trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function readJsonLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function writeJsonLS(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (_) { return false; }
  }

  function cloneVal(v) {
    if (v === undefined) return undefined;
    try {
      return JSON.parse(JSON.stringify(v));
    } catch (_) {
      return v;
    }
  }

  /* ---------- Per-Account Storage (`unilingo-accounts-v1`) ---------- */
  function loadAccountsStore() {
    const raw = readJsonLS(ACCOUNTS_KEY, null);
    if (!raw || typeof raw !== 'object' || typeof raw.accounts !== 'object' || raw.accounts === null) {
      return { version: 1, activeId: null, accounts: {} };
    }
    return {
      version: 1,
      activeId: typeof raw.activeId === 'string' && raw.accounts[raw.activeId] ? raw.activeId : null,
      accounts: raw.accounts
    };
  }

  function saveAccountsStore(store) {
    return writeJsonLS(ACCOUNTS_KEY, {
      version: 1,
      activeId: store.activeId || null,
      accounts: store.accounts || {}
    });
  }

  function captureLocalData() {
    const out = {};

    for (let i = 0; i < ACCOUNT_DATA_KEYS.length; i++) {
      const key = ACCOUNT_DATA_KEYS[i];
      try {
        const raw = localStorage.getItem(key);
        if (raw === null) continue;
        if (key === 'unilingo-nlp-v1') {
          out[key] = raw;
        } else {
          try {
            out[key] = JSON.parse(raw);
          } catch (_) {
            out[key] = raw;
          }
        }
      } catch (_) {}
    }
    return out;
  }

  function applyAccountData(data) {
    let ok=true;
    const src = data && typeof data === 'object' ? data : {};
    for (let i = 0; i < ACCOUNT_DATA_KEYS.length; i++) {
      const key = ACCOUNT_DATA_KEYS[i];
      try {
        if (Object.prototype.hasOwnProperty.call(src, key) && src[key] !== undefined && src[key] !== null) {
          if (key === 'unilingo-nlp-v1') {
            localStorage.setItem(key, typeof src[key] === 'string' ? src[key] : String(src[key]));
          } else {
            localStorage.setItem(key, typeof src[key] === 'string' ? src[key] : JSON.stringify(src[key]));
          }
        } else {
          localStorage.removeItem(key);
        }
      } catch (_) {ok=false}
    }
    return ok;
  }

  function activateProfile(store,data){
    const previous=loadAccountsStore(),snapshot=captureLocalData();
    if(!saveAccountsStore(store)){storageNotice(getLang());return false}
    if(applyAccountData(data))return true;
    // A partial profile switch must never leave the previous learner in the new profile.
    saveAccountsStore(previous);
    applyAccountData(snapshot);
    storageNotice(getLang());
    return false;
  }

  function summarizeStats(dataObj) {
    const s = dataObj && dataObj['unilingo-v1'] && typeof dataObj['unilingo-v1'] === 'object'
      ? dataObj['unilingo-v1']
      : {};
    const done = s.done && typeof s.done === 'object' ? s.done : {};
    let doneCount = 0;
    for (let n = 1; n <= 33; n++) {
      if (done[n]) doneCount++;
    }
    return {
      xp: Math.max(0, Number(s.xp || 0)),
      streak: Math.max(0, Number(s.streak || 0)),
      doneCount
    };
  }

  function publicAccount(acc, isActive) {
    if (!acc) return null;
    const live = isActive ? captureLocalData() : (acc.data || {});
    const stats = summarizeStats(Object.keys(live).length ? live : (acc.data || {}));
    return {
      id: acc.id,
      name: acc.name || '',
      email: acc.email || '',
      role: acc.role || '',
      gender: acc.gender === 'male' ? 'male' : 'female',
      createdAt: acc.createdAt || 0,
      updatedAt: acc.updatedAt || 0,
      xp: stats.xp,
      streak: stats.streak,
      doneCount: stats.doneCount,
      isActive: !!isActive
    };
  }

  function validSavedAvatar(av) {
    return av && typeof av === 'object' && (av.gender === 'female' || av.gender === 'male') &&
      Number.isInteger(av.skin) && Array.isArray(av.unlocked) && av.equipped && typeof av.equipped === 'object';
  }

  function offerExistingLocalProfile(email, errorEl) {
    const exists = Object.values(loadAccountsStore().accounts).some(a => normalizeEmail(a.email) === email);
    if (!exists) return false;
    errorEl.textContent = gateLang === 'pt' ? 'Já existe um perfil com este e-mail neste aparelho. Escolha o perfil salvo.' : 'A profile with this email already exists on this device. Choose your saved profile.';
    const b=document.createElement('button');b.type='button';b.className='ul-auth-submit';
    b.textContent=gateLang==='pt'?'Escolher perfil':'Choose saved profile';
    b.onclick=openSwitcherModal;
    errorEl.appendChild(b);
    return true;
  }

  function restoreMissingAvatar(account) {
    if (!account || typeof localStorage === 'undefined') return;
    const key='unilingo-avatar-v1', saved=account.data?.[key];
    if(!validSavedAvatar(saved))return;
    try{
      let live=null;try{live=JSON.parse(localStorage.getItem(key)||'null');}catch(_){}
      if(!validSavedAvatar(live))localStorage.setItem(key,JSON.stringify(saved));
    }catch(_){}
  }

  function syncActiveAvatar(avatar) {
    if(!validSavedAvatar(avatar))return;
    const store=loadAccountsStore();
    const acc=store.accounts[store.activeId];
    if(!acc)return;
    acc.data=acc.data&&typeof acc.data==='object'?acc.data:{};
    acc.data['unilingo-avatar-v1']=avatar;
    acc.gender=avatar.gender;
    acc.updatedAt=Date.now();
    saveAccountsStore(store);
  }

  function syncActiveSnapshot() {
    const store = loadAccountsStore();
    if (!store.activeId || !store.accounts[store.activeId]) return null;
    const acc = store.accounts[store.activeId];
    restoreMissingAvatar(acc);
    const captured = captureLocalData();
    acc.data = captured;
    const av = captured['unilingo-avatar-v1'];
    if (av && (av.gender === 'male' || av.gender === 'female')) {
      acc.gender = av.gender;
    }
    acc.updatedAt = Date.now();
    store.accounts[store.activeId] = acc;
    if(!saveAccountsStore(store))return null;
    return publicAccount(acc, true);
  }

  function getActive() {
    const store = loadAccountsStore();
    if (!store.activeId || !store.accounts[store.activeId]) return null;
    return publicAccount(store.accounts[store.activeId], true);
  }

  function list() {
    const store = loadAccountsStore();
    const ids = Object.keys(store.accounts || {});
    return ids
      .map((id) => publicAccount(store.accounts[id], id === store.activeId))
      .filter(Boolean)
      .sort((a, b) => {
        if (a.isActive !== b.isActive) return a.isActive ? -1 : 1;
        return (b.updatedAt || 0) - (a.updatedAt || 0);
      });
  }

  function existingLocalXp() {
    const s = readJsonLS('unilingo-v1', null);
    return s && typeof s === 'object' ? Math.max(0, Number(s.xp || 0)) : 0;
  }

  function buildFreshMainState(lang, theme, easyRead) {
    return {
      lang: lang === 'en' ? 'en' : 'pt',
      theme: theme === 'light' || theme === 'dark' ? theme : '',
      easyRead: !!easyRead,
      xp: 0,
      streak: 0,
      last: '',
      done: {},
      seen: {},
      fav: [],
      miss: {},
      voice: 'file',
      sec: 0,
      daily: {},
      l2tab: 'study',
      l2cat: 'all',
      l3tab: 'cards',
      l4tab: 'cards',
      pDeck: 'all',
      act: {},

      rewards: {
        _init: true,
        coins: 0,
        combo: 0,
        bestCombo: 0,
        correctCount: 0,
        wrongCount: 0,
        sfxMuted: false
      }
    };
  }

  function buildFreshAvatarState(gender) {
    return {
      gender: gender === 'male' ? 'male' : 'female',
      skin: 1,
      unlocked: DEFAULT_UNLOCKED_AVATAR.slice(),
      equipped: {
        garment: 'basic_shemma',
        shawl: 'none',
        headwear: 'hair_natural',
        accessory: 'none'
      }
    };
  }

  function createAccount(info) {
    const inp = info && typeof info === 'object' ? info : {};
    const name = String(inp.name || '').trim().slice(0, 40);
    const email = normalizeEmail(inp.email);
    const role = String(inp.role || '').trim().slice(0, 40);
    const gender = inp.gender === 'male' ? 'male' : 'female';

    if (!name) throw new Error('Account name is required.');
    if (!isValidEmail(email)) throw new Error('A valid email address is required.');

    let store = loadAccountsStore();
    const existingCount = Object.keys(store.accounts || {}).length;

    // Pre-swap flush before modifying localStorage
    if (store.activeId && store.accounts[store.activeId]) {
      if(!syncActiveSnapshot()){storageNotice(getLang());return null}
      store = loadAccountsStore();
    }

    const curS = readJsonLS('unilingo-v1', {}) || {};
    const preservedLang = inp.lang === 'en' || inp.lang === 'pt'
      ? inp.lang
      : (curS.lang === 'en' || curS.lang === 'pt' ? curS.lang : gateLang);
    const preservedTheme = curS.theme === 'light' || curS.theme === 'dark' ? curS.theme : '';
    const preservedEasyRead = !!curS.easyRead;

    const shouldImport = existingCount === 0 && !!inp.importExisting && Number(curS.xp || 0) > 0;

    let data;
    if (shouldImport) {
      data = captureLocalData();
      const mainState = (data['unilingo-v1'] && typeof data['unilingo-v1'] === 'object')
        ? data['unilingo-v1']
        : buildFreshMainState(preservedLang, preservedTheme, preservedEasyRead);
      mainState.lang = preservedLang;
      mainState.theme = preservedTheme;
      data['unilingo-v1'] = mainState;

      const av = (data['unilingo-avatar-v1'] && typeof data['unilingo-avatar-v1'] === 'object')
        ? data['unilingo-avatar-v1']
        : buildFreshAvatarState(gender);
      av.gender = gender;
      data['unilingo-avatar-v1'] = av;

      const tm = (data['unilingo-team-v1'] && typeof data['unilingo-team-v1'] === 'object')
        ? data['unilingo-team-v1']
        : { me: { name, email, role }, members: [], demoSeeded: false };
      tm.me = { name, email, role };
      tm.demoSeeded = false;
      if (!Array.isArray(tm.members)) tm.members = [];
      data['unilingo-team-v1'] = tm;
    } else {
      data = {
        'unilingo-v1': buildFreshMainState(preservedLang, preservedTheme, preservedEasyRead),
        'unilingo-avatar-v1': buildFreshAvatarState(gender),
        'unilingo-team-v1': {
          me: { name, email, role },
          members: [],
          demoSeeded: false
        },
        'unilingo-srs-v1': {
          cards: {},
          reviewedToday: { date: '', count: 0 }
        },
        'unilingo-mechanics-v1': {}
      };
    }

    const id = 'acc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const now = Date.now();
    const record = {
      id,
      name,
      email,
      role,
      gender,
      createdAt: now,
      updatedAt: now,
      data: cloneVal(data)
    };

    store.accounts[id] = record;
    store.activeId = id;
    if(!activateProfile(store,record.data))return null;

    if (typeof window !== 'undefined') {
      if (window.UniLingo && typeof window.UniLingo.reloadState === 'function') {
        try { window.UniLingo.reloadState(); } catch (_) {}
      }
      try {
        window.dispatchEvent(new CustomEvent('unilingo:account-changed', {
          detail: { account: publicAccount(record, true) }
        }));
      } catch (_) {}
      try {
        const syncUrl =
          (window.UniLingoSync && typeof window.UniLingoSync.getUrl === 'function' ? window.UniLingoSync.getUrl() : '') ||
          (typeof localStorage !== 'undefined' ? localStorage.getItem(SYNC_URL_KEY) : '');
        if (syncUrl && window.UniLingoSync && typeof window.UniLingoSync.syncNow === 'function') {
          Promise.resolve(window.UniLingoSync.syncNow()).catch(() => {});
        }
      } catch (_) {}
      setTimeout(maybeInjectSettingsLock, 20);
    }

    return publicAccount(record, true);
  }

  function switchAccount(id) {
    let store = loadAccountsStore();
    if (!id || !store.accounts || !store.accounts[id]) return null;

    if (store.activeId && store.accounts[store.activeId]) {
      if(!syncActiveSnapshot()){storageNotice(getLang());return null}
      store = loadAccountsStore();
    }

    const target = store.accounts[id];
    if (!target) return null;

    const targetData = cloneVal(target.data && typeof target.data === 'object' ? target.data : {});
    if (!targetData['unilingo-v1'] || typeof targetData['unilingo-v1'] !== 'object') {
      const curS = readJsonLS('unilingo-v1', {}) || {};
      targetData['unilingo-v1'] = buildFreshMainState(curS.lang || gateLang, curS.theme || '', !!curS.easyRead);
    }
    if (!targetData['unilingo-avatar-v1'] || typeof targetData['unilingo-avatar-v1'] !== 'object') {
      targetData['unilingo-avatar-v1'] = buildFreshAvatarState(target.gender);
    }
    if (!targetData['unilingo-team-v1'] || typeof targetData['unilingo-team-v1'] !== 'object') {
      targetData['unilingo-team-v1'] = {
        me: { name: target.name, email: target.email, role: target.role },
        members: [],
        demoSeeded: false
      };
    } else {
      targetData['unilingo-team-v1'].me = {
        name: target.name,
        email: target.email,
        role: target.role
      };
    }

    target.data = targetData;
    target.updatedAt = Date.now();
    store.activeId = id;
    if(!activateProfile(store,targetData))return null;

    const out = publicAccount(target, true);
    if (typeof location !== 'undefined' && typeof location.reload === 'function') {
      location.reload();
    }
    return out;
  }

  function updateActive(patch) {
    if (!patch || typeof patch !== 'object') return getActive();
    let store = loadAccountsStore();
    if (!store.activeId || !store.accounts[store.activeId]) return null;

    if(!syncActiveSnapshot())return null;
    store = loadAccountsStore();
    const acc = store.accounts[store.activeId];
    if (!acc) return null;

    if (patch.name !== undefined) {
      const nm = String(patch.name).trim().slice(0, 40);
      if (nm) acc.name = nm;
    }
    if (patch.email !== undefined) {
      const em = normalizeEmail(patch.email);
      if (!isValidEmail(em) || Object.values(store.accounts).some(a=>a.id!==acc.id && normalizeEmail(a.email)===em))return null;
      acc.email = em;
    }
    if (patch.role !== undefined) {
      acc.role = String(patch.role).trim().slice(0, 40);
    }
    if (patch.gender === 'male' || patch.gender === 'female') {
      acc.gender = patch.gender;
      const av = readJsonLS('unilingo-avatar-v1', buildFreshAvatarState(acc.gender)) || buildFreshAvatarState(acc.gender);
      av.gender = acc.gender;
      acc.data['unilingo-avatar-v1'] = av;
    }

    const tm = readJsonLS('unilingo-team-v1', { me: {}, members: [], demoSeeded: false }) || { me: {}, members: [], demoSeeded: false };
    tm.me = { name: acc.name, email: acc.email, role: acc.role };
    acc.data['unilingo-team-v1'] = tm;

    acc.updatedAt = Date.now();
    store.accounts[acc.id] = acc;
    if(!activateProfile(store,acc.data))return null;

    const out = publicAccount(acc, true);
    if (typeof window !== 'undefined') {
      try {
        window.dispatchEvent(new CustomEvent('unilingo:account-changed', {
          detail: { account: out }
        }));
      } catch (_) {}
      setTimeout(maybeInjectSettingsLock, 20);
    }
    return out;
  }

  /* ---------- Bilingual UI Copy ---------- */
  const COPY = {
    pt: {
      badge: 'Acesso Restrito da Equipe',
      title: 'UniLingo — Equipe Etiópia',
      sub: 'Digite o código de acesso autorizado da equipe missionária para continuar.',
      label: 'Código de Acesso',
      placeholder: 'Digite o código...',
      btn: 'Entrar no UniLingo',
      err: 'Código inválido. Verifique com o coordenador da equipe.',
      hint: 'Dica: você também pode usar o link de convite mágico da equipe.',
      step2Badge: 'Passo 2 · Seu Perfil',
      step2Title: 'Crie Sua Conta Pessoal',
      step2Sub: 'Seu progresso, XP, sequência e avatar ficam salvos separadamente neste aparelho e prontos para o ranking da equipe.',
      fName: 'Seu Nome',
      fNamePh: 'Ex.: Maria Silva',
      fEmail: 'Seu E-mail',
      fEmailPh: 'nome@exemplo.com',
      fCity: 'Cidade / Base (opcional)',
      fCityPh: 'Ex.: Addis · Bole',
      fAvatar: 'Estilo do Avatar',
      female: 'Feminino',
      male: 'Masculino',
      importLbl: 'Importar progresso atual deste dispositivo',
      createBtn: 'Começar no UniLingo',
      createModalTitle: 'Criar Nova Conta',
      createModalSub: 'Cada conta começa com 0 XP e mantém progresso, revisão e avatar independentes.',
      createModalSubmit: 'Criar Conta (0 XP)',
      errName: 'Informe seu nome (até 40 caracteres).',
      errEmail: 'Informe um e-mail válido.',
      swTitle: 'Contas Neste Dispositivo',
      swSub: 'Troque de aluno ou crie um novo perfil sem misturar o progresso.',
      swBtn: 'Trocar',
      swActive: 'Ativa',
      swNew: '+ Criar Nova Conta',
      backSw: '← Voltar às Contas',
      cancel: 'Cancelar',
      xpWord: 'XP',
      lessonsWord: 'lições',
      accBoxTitle: 'Conta & Sessão',
      accNoCity: 'Sem cidade informada',
      accSwitchBtn: 'Trocar / Criar Conta',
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
      hint: 'Tip: you can also use your team’s 1-click magic invite link.',
      step2Badge: 'Step 2 · Your Profile',
      step2Title: 'Create Your Own Account',
      step2Sub: 'Your XP, streak, lessons, and avatar are saved separately on this device and ready for the team leaderboard.',
      fName: 'Your Name',
      fNamePh: 'e.g. Maria Silva',
      fEmail: 'Your Email',
      fEmailPh: 'name@example.com',
      fCity: 'City / Base (optional)',
      fCityPh: 'e.g. Addis · Bole',
      fAvatar: 'Avatar Style',
      female: 'Female',
      male: 'Male',
      importLbl: 'Import existing progress on this device',
      createBtn: 'Start Learning',
      createModalTitle: 'Create New Account',
      createModalSub: 'Every new account starts cleanly at 0 XP with its own isolated progress and avatar.',
      createModalSubmit: 'Create Account (0 XP)',
      errName: 'Please enter your name (up to 40 characters).',
      errEmail: 'Please enter a valid email address.',
      swTitle: 'Accounts on This Device',
      swSub: 'Switch learner or create a new profile without mixing progress.',
      swBtn: 'Switch',
      swActive: 'Active',
      swNew: '+ Create New Account',
      backSw: '← Back to Accounts',
      cancel: 'Cancel',
      xpWord: 'XP',
      lessonsWord: 'lessons',
      accBoxTitle: 'Account & Session',
      accNoCity: 'No city set',
      accSwitchBtn: 'Switch / Create Account',
      lockBtn: 'Lock / Log Out'
    }
  };

  /* ---------- Lightweight Inline SVG Avatar Preview (Zero External Deps, Geometric Tibeb Only) ---------- */
  function renderPreviewSvg(gender, size) {
    const isMale = gender === 'male';
    const s = size || 68;
    const hairBack = isMale
      ? '<path d="M23,44 C22,22 30,14 40,14 C50,14 58,22 57,44 Z" fill="#1f1916"/>'
      : '<ellipse cx="40" cy="20" rx="15" ry="12" fill="#1b1512"/><path d="M20,46 C19,24 28,16 40,16 C52,16 61,24 60,46 C59,56 55,63 52,65 L28,65 C25,63 21,56 20,46 Z" fill="#1f1916"/>';
    const torso = isMale
      ? '<path d="M10,88 L12,68 C14,61 23,57 32,55 L48,55 C57,57 66,61 68,68 L70,88 Z" fill="#faf6ed" stroke="#dfd5be" stroke-width="1"/>'
      : '<path d="M14,88 L16,69 C18,62 25,58 33,56 L47,56 C55,58 62,62 64,69 L66,88 Z" fill="#faf6ed" stroke="#dfd5be" stroke-width="1"/>';
    // Strictly geometric diamond & stripe tibeb trim (zero cross motifs)
    const tibeb = isMale
      ? '<path d="M32,55 L40,60 L48,55 L48,60 L40,65 L32,60 Z" fill="#0b6b45"/><rect x="37" y="63" width="6" height="20" rx="2" fill="#0b6b45"/><polygon points="40,66 42.5,69 40,72 37.5,69" fill="#f2b705"/><polygon points="40,74 42.5,77 40,80 37.5,77" fill="#d7263d"/><rect x="13" y="81" width="54" height="5" fill="#0b6b45"/><line x1="13" y1="82.5" x2="67" y2="82.5" stroke="#f2b705" stroke-width="1.2"/>'
      : '<path d="M31,56 Q40,64 49,56 L51,61 Q40,70 29,61 Z" fill="#0b6b45"/><path d="M35,66 L45,66 L43,81 L37,81 Z" fill="#0b6b45"/><polygon points="40,69 43,72.5 40,76 37,72.5" fill="#f2b705"/><rect x="16" y="81" width="48" height="5" fill="#0b6b45"/><line x1="16" y1="82.5" x2="64" y2="82.5" stroke="#f2b705" stroke-width="1.2"/>';
    const hairFront = isMale
      ? '<path d="M24,36 C25,21 31,17 40,17 C49,17 55,21 56,36 C52,27 46,24 40,24 C34,24 28,27 24,36 Z" fill="#1f1916"/><path d="M28,47 C29,54 34,58 40,58 C46,58 51,54 52,47 C50,52 46,55 40,55 C34,55 30,52 28,47 Z" fill="#1f1916" opacity="0.45"/>'
      : '<path d="M24,36 C25,22 31,17 40,17 C49,17 55,22 56,36 C52,28 46,25 40,25 C34,25 28,28 24,36 Z" fill="#1f1916"/><path d="M30,20 L32,25 M36,18 L37,24 M44,18 L43,24 M50,20 L48,25" stroke="#362b26" stroke-width="1.2" stroke-linecap="round"/><circle cx="25" cy="43" r="1.5" fill="#f2b705"/><circle cx="55" cy="43" r="1.5" fill="#f2b705"/>';

    return `<svg width="${s}" height="${s}" viewBox="0 0 80 88" aria-hidden="true" style="display:block;flex:none">
      <rect width="80" height="88" rx="16" fill="#f3eee1"/>
      ${hairBack}
      ${torso}
      ${tibeb}
      <rect x="35" y="49" width="10" height="10" rx="4" fill="#7d4a29"/>
      <path d="M25,36 C25,24 31,19 40,19 C49,19 55,24 55,36 C55,48 49,57 40,58 C31,57 25,48 25,36 Z" fill="#9e643d"/>
      <ellipse cx="33.5" cy="38" rx="2.4" ry="1.8" fill="#fffdf9"/><circle cx="33.7" cy="38" r="1.3" fill="#231610"/>
      <ellipse cx="46.5" cy="38" rx="2.4" ry="1.8" fill="#fffdf9"/><circle cx="46.7" cy="38" r="1.3" fill="#231610"/>
      <path d="M35.5,48 Q40,51.5 44.5,48" fill="none" stroke="#6e382b" stroke-width="1.8" stroke-linecap="round"/>
      ${hairFront}
    </svg>`;
  }

  /* ---------- Styles ---------- */
  function injectGateStyles() {
    if (typeof document === 'undefined' || document.getElementById('ul-auth-style')) return;
    const style = document.createElement('style');
    style.id = 'ul-auth-style';
    style.textContent = `
      html.ul-auth-locked body > *:not(#ul-auth-gate){display:none !important}
      #ul-auth-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:14px;background:linear-gradient(145deg,#07472d 0%,#0b6b45 55%,#0f8254 100%);font-family:Lexend,system-ui,sans-serif;color:#14211a;overflow-y:auto}
      .ul-auth-card{width:100%;max-width:440px;background:#ffffff;border-radius:24px;border:3px solid #f2b705;box-shadow:0 24px 60px rgba(0,0,0,.35);padding:22px 20px;text-align:center;box-sizing:border-box}
      .ul-auth-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}
      .ul-auth-badge{display:inline-flex;align-items:center;gap:6px;background:#e7f3ec;color:#0b6b45;font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px}
      .ul-auth-lang{display:inline-flex;border:2px solid #dbe6df;border-radius:10px;overflow:hidden;flex:none}
      .ul-auth-lang button{border:0;background:#fff;padding:4px 9px;font-size:12px;font-weight:700;cursor:pointer;color:#55665c}
      .ul-auth-lang button[aria-pressed=true]{background:#0b6b45;color:#fff}
      .ul-auth-av{width:80px;height:80px;border-radius:22px;background:#fff;border:3px solid #f2b705;padding:4px;margin:4px auto 12px;display:block;object-fit:contain;box-shadow:0 8px 20px rgba(0,0,0,.12)}
      .ul-auth-card h1{margin:0 0 6px;font-size:21px;line-height:1.18;color:#14211a}
      .ul-auth-card p{margin:0 0 14px;font-size:13.8px;color:#55665c;line-height:1.45}
      .ul-auth-form{display:flex;flex-direction:column;gap:9px;text-align:left}
      .ul-auth-form label{font-size:13px;font-weight:700;color:#14211a}
      .ul-auth-in,.ul-auth-inwrap input{width:100%;box-sizing:border-box;min-height:44px;padding:9px 12px;border-radius:12px;border:2px solid #dbe6df;font-size:15px;font-weight:600;outline:none;background:#fff;color:#14211a}
      .ul-auth-in:focus,.ul-auth-inwrap input:focus{border-color:#0b6b45}
      .ul-auth-inwrap{display:flex;gap:6px}
      .ul-auth-inwrap input{flex:1;letter-spacing:.04em;font-weight:700}
      .ul-auth-eye{min-width:44px;min-height:44px;border-radius:12px;border:2px solid #dbe6df;background:#f4f8f5;cursor:pointer;font-size:16px}
      .ul-auth-submit{min-height:48px;border-radius:14px;border:0;background:#0b6b45;color:#fff;font-size:15.5px;font-weight:800;cursor:pointer;box-shadow:0 4px 0 #064a2f;margin-top:4px;padding:10px 16px}
      .ul-auth-submit:active{transform:translateY(2px);box-shadow:0 2px 0 #064a2f}
      .ul-auth-err{min-height:18px;font-size:13px;font-weight:700;color:#d7263d;text-align:center}
      .ul-auth-hint{font-size:12px;color:#55665c;margin-top:8px;text-align:center}
      .ul-gpick{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:2px}
      .ul-gopt{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px;border-radius:14px;border:2px solid #dbe6df;background:#f7fbf8;cursor:pointer;font-weight:800;font-size:13.5px;color:#14211a}
      .ul-gopt[aria-pressed=true]{border-color:#0b6b45;background:#e7f3ec;box-shadow:0 0 0 2px #f2b705}
      .ul-gopt svg{border-radius:12px;border:2px solid #f2b705}
      .ul-imp-chk{display:flex;align-items:center;gap:9px;padding:9px 11px;border-radius:12px;background:#fff9e6;border:1.5px solid #f0d788;font-size:13px;font-weight:700;color:#6d4f00;cursor:pointer}
      .ul-imp-chk input{width:20px;height:20px;accent-color:#0b6b45;flex:none}
      #ul-acc-modal{position:fixed;inset:0;z-index:99998;display:grid;place-items:center;padding:14px;background:rgba(7,25,16,.65);backdrop-filter:blur(3px);overflow-y:auto;font-family:Lexend,system-ui,sans-serif}
      .ul-acc-dialog{width:100%;max-width:460px;background:var(--bg,#ffffff);color:var(--ink,#14211a);border-radius:22px;border:3px solid var(--gold,#f2b705);box-shadow:0 24px 60px rgba(0,0,0,.35);padding:20px;box-sizing:border-box}
      .ul-acc-hdr{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:10px}
      .ul-acc-hdr h2{margin:0;font-size:20px;line-height:1.2}
      .ul-acc-x{min-width:36px;min-height:36px;border-radius:10px;border:2px solid var(--line,#dbe6df);background:var(--card,#f4f8f5);color:var(--ink,#14211a);font-weight:800;cursor:pointer}
      .ul-acc-list{display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow-y:auto;margin:12px 0}
      .ul-acc-row{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;border:2px solid var(--line,#dbe6df);background:var(--card,#f4f8f5)}
      .ul-acc-row.active{border-color:#0b6b45;background:var(--soft,#e7f3ec)}
      .ul-acc-meta{flex:1;min-width:0;text-align:left}
      .ul-acc-meta b{display:block;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ul-acc-meta small{display:block;font-size:12px;color:var(--mut,#55665c);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ul-acc-pill{font-size:11.5px;font-weight:800;padding:4px 9px;border-radius:99px;background:#0b6b45;color:#fff;white-space:nowrap}
      .ul-acc-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-top:12px}
      .ul-acc-box-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:8px 0 12px}
      .ul-acc-box-info{flex:1;min-width:170px}
      .ul-acc-box-info b{display:block;font-size:16px}
      .ul-acc-box-info span{display:block;font-size:13px;color:var(--mut,#55665c);word-break:break-word}
    `;
    document.head.appendChild(style);
  }

  let gateLang = getLang();

  /* ---------- Step 1 & Step 2 Gate Rendering ---------- */
  function renderStep1Gate() {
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
          <label style="display:flex;align-items:center;gap:8px"><input style="width:22px;height:22px" type="checkbox" id="stay-in" checked> ${gateLang==="pt"?"Manter a sessão neste dispositivo":"Keep me signed in on this device"}</label>
          <button type="submit" class="ul-auth-submit">${c.btn}</button>
          <div class="ul-auth-err" id="ul-auth-err" aria-live="polite"></div>
        </form>
        <div class="ul-auth-hint">${c.hint}</div>
        <div class="ul-auth-hint">© 2026 UniLingo™</div>
      </div>
    `;

    gate.querySelectorAll('[data-gl]').forEach((b) => {
      b.onclick = () => {
        gateLang = b.dataset.gl;
        renderStep1Gate();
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
        const remember=document.getElementById("stay-in").checked;
        if(!saveUnlock(remember)){storageNotice(gateLang);if(!isStoredUnlocked())return}
        if(remember)try{navigator.storage?.persist?.().catch(()=>{})}catch(_){}
        if (getActive()) {
          unlockDom();
        } else {
          renderStep2Onboarding();
        }
      } else {
        err.textContent = c.err;
        inp.select();
      }
    };

    setTimeout(() => { if (inp) inp.focus(); }, 40);
  }

  function renderStep2Onboarding(draft) {
    if (typeof document === 'undefined' || !document.body) return;
    injectGateStyles();
    document.documentElement.classList.add('ul-auth-locked');

    let gate = document.getElementById('ul-auth-gate');
    if (!gate) {
      gate = document.createElement('div');
      gate.id = 'ul-auth-gate';
      gate.setAttribute('role', 'dialog');
      gate.setAttribute('aria-modal', 'true');
      document.body.appendChild(gate);
    }

    const c = COPY[gateLang] || COPY.pt;
    const st = draft || { name: '', email: '', role: '', gender: 'female', importExisting: true };
    const existingCount = list().length;
    const localXp = existingLocalXp();
    const showImport = existingCount === 0 && localXp > 0;

    gate.innerHTML = `
      <div class="ul-auth-card" data-step="2">
        <div class="ul-auth-top">
          <span class="ul-auth-badge">👤 ${c.step2Badge}</span>
          <div class="ul-auth-lang">
            <button type="button" data-gl="pt" aria-pressed="${gateLang === 'pt'}">PT</button>
            <button type="button" data-gl="en" aria-pressed="${gateLang === 'en'}">EN</button>
          </div>
        </div>
        <h1>${c.step2Title}</h1>
        <p>${c.step2Sub}</p>
        <form class="ul-auth-form" id="ul-acc-onboard-form" novalidate>
          <label for="ul-acc-name">${c.fName} *</label>
          <input class="ul-auth-in" id="ul-acc-name" type="text" maxlength="40" placeholder="${esc(c.fNamePh)}" value="${esc(st.name)}" required>

          <label for="ul-acc-email">${c.fEmail} *</label>
          <input class="ul-auth-in" id="ul-acc-email" type="email" autocomplete="email" placeholder="${esc(c.fEmailPh)}" value="${esc(st.email)}" required>

          <label for="ul-acc-role">${c.fCity}</label>
          <input class="ul-auth-in" id="ul-acc-role" type="text" maxlength="40" placeholder="${esc(c.fCityPh)}" value="${esc(st.role)}">

          <label>${c.fAvatar}</label>
          <div class="ul-gpick">
            <button type="button" class="ul-gopt" data-gender="female" aria-pressed="${st.gender !== 'male'}">
              ${renderPreviewSvg('female', 64)}
              <span>${c.female}</span>
            </button>
            <button type="button" class="ul-gopt" data-gender="male" aria-pressed="${st.gender === 'male'}">
              ${renderPreviewSvg('male', 64)}
              <span>${c.male}</span>
            </button>
          </div>

          ${showImport ? `
            <label class="ul-imp-chk">
              <input type="checkbox" id="ul-acc-import" ${st.importExisting !== false ? 'checked' : ''}>
              <span>${c.importLbl} (${localXp} ${c.xpWord})</span>
            </label>
          ` : ''}

          <button type="submit" class="ul-auth-submit">${c.createBtn}</button>
          <div class="ul-auth-err" id="ul-acc-err" aria-live="polite"></div>
        </form>
        <div class="ul-auth-hint">© 2026 UniLingo™</div>
      </div>
    `;

    let selectedGender = st.gender === 'male' ? 'male' : 'female';
    const readDraft = () => ({
      name: (document.getElementById('ul-acc-name') || {}).value || '',
      email: (document.getElementById('ul-acc-email') || {}).value || '',
      role: (document.getElementById('ul-acc-role') || {}).value || '',
      gender: selectedGender,
      importExisting: document.getElementById('ul-acc-import') ? document.getElementById('ul-acc-import').checked : false
    });

    gate.querySelectorAll('[data-gl]').forEach((b) => {
      b.onclick = () => {
        const curDraft = readDraft();
        gateLang = b.dataset.gl;
        renderStep2Onboarding(curDraft);
      };
    });

    gate.querySelectorAll('[data-gender]').forEach((b) => {
      b.onclick = () => {
        selectedGender = b.dataset.gender === 'male' ? 'male' : 'female';
        gate.querySelectorAll('[data-gender]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.dataset.gender === selectedGender));
        });
      };
    });

    const form = document.getElementById('ul-acc-onboard-form');
    const errEl = document.getElementById('ul-acc-err');
    form.onsubmit = (e) => {
      e.preventDefault();
      errEl.textContent = '';
      const d = readDraft();
      const name = String(d.name || '').trim().slice(0, 40);
      const email = normalizeEmail(d.email);
      if (!name) {
        errEl.textContent = c.errName;
        const el = document.getElementById('ul-acc-name');
        if (el) el.focus();
        return;
      }
      if (!isValidEmail(email)) {
        errEl.textContent = c.errEmail;
        const el = document.getElementById('ul-acc-email');
        if (el) el.focus();
        return;
      }
      if(offerExistingLocalProfile(email,errEl))return;
      if(!createAccount({
        name,
        email,
        role: String(d.role || '').trim().slice(0, 40),
        gender: selectedGender,
        lang: gateLang,
        importExisting: showImport && !!d.importExisting
      }))return;
      unlockDom();
    };

    const nameIn = document.getElementById('ul-acc-name');
    setTimeout(() => { if (nameIn && !nameIn.value) nameIn.focus(); }, 40);
  }

  function unlockDom() {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.remove('ul-auth-locked');
    const gate = document.getElementById('ul-auth-gate');
    if (gate) gate.remove();
    setTimeout(maybeInjectSettingsLock, 20);
  }

  function lockApp() {
    closeAccountModal();
    setManualLocked(true);
    clearUnlock();
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('ul-auth-locked');
      renderStep1Gate();
    }
  }

  /* ---------- Switcher & Create-Account Modals ---------- */
  function closeAccountModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('ul-acc-modal');
    if (modal) modal.remove();
  }

  function ensureAccountModal() {
    injectGateStyles();
    let modal = document.getElementById('ul-acc-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'ul-acc-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.onclick = (e) => {
        if (e.target === modal) closeAccountModal();
      };
      document.body.appendChild(modal);
    }
    return modal;
  }

  function openSwitcherModal() {
    if (typeof document === 'undefined' || !document.body) return;
    const lang = getLang();
    const c = COPY[lang] || COPY.pt;
    const accounts = list();
    const modal = ensureAccountModal();

    modal.innerHTML = `
      <div class="ul-acc-dialog">
        <div class="ul-acc-hdr">
          <div>
            <h2>${c.swTitle}</h2>
            <p class="small mut" style="margin:4px 0 0">${c.swSub}</p>
          </div>
          <button type="button" class="ul-acc-x" id="ul-acc-close" aria-label="${c.cancel}">✕</button>
        </div>
        <div class="ul-acc-list">
          ${accounts.map((a) => `
            <div class="ul-acc-row ${a.isActive ? 'active' : ''}">
              ${renderPreviewSvg(a.gender, 44)}
              <div class="ul-acc-meta">
                <b>${esc(a.name)}</b>
                <small>${esc(a.email)}${a.role ? ' · ' + esc(a.role) : ''}</small>
                <small>${a.xp} ${c.xpWord} · ${a.doneCount}/33 ${c.lessonsWord}</small>
              </div>
              ${a.isActive
                ? `<span class="ul-acc-pill">${c.swActive}</span>`
                : `<button type="button" class="btn o" style="min-height:38px;padding:6px 12px" data-sw-id="${esc(a.id)}">${c.swBtn}</button>`}
            </div>
          `).join('')}
        </div>
        <div class="ul-acc-actions">
          <button type="button" class="btn o" id="ul-acc-cancel">${c.cancel}</button>
          <button type="button" class="btn y" id="ul-acc-new">${c.swNew}</button>
        </div>
      </div>
    `;

    document.getElementById('ul-acc-close').onclick = closeAccountModal;
    document.getElementById('ul-acc-cancel').onclick = closeAccountModal;
    document.getElementById('ul-acc-new').onclick = () => openCreateModal({ canGoBack: true });
    modal.querySelectorAll('[data-sw-id]').forEach((btn) => {
      btn.onclick = () => {
        switchAccount(btn.dataset.swId);
      };
    });
  }

  function openCreateModal(opts) {
    if (typeof document === 'undefined' || !document.body) return;
    const lang = getLang();
    const c = COPY[lang] || COPY.pt;
    const modal = ensureAccountModal();
    const hasAccounts = list().length > 0;
    const canGoBack = hasAccounts && (!opts || opts.canGoBack !== false);
    let selectedGender = 'female';

    modal.innerHTML = `
      <div class="ul-acc-dialog">
        <div class="ul-acc-hdr">
          <div>
            <h2>${c.createModalTitle}</h2>
            <p class="small mut" style="margin:4px 0 0">${c.createModalSub}</p>
          </div>
          <button type="button" class="ul-acc-x" id="ul-acc-close" aria-label="${c.cancel}">✕</button>
        </div>
        <form class="ul-auth-form" id="ul-acc-create-form" novalidate>
          <label for="ul-mc-name">${c.fName} *</label>
          <input class="ul-auth-in" id="ul-mc-name" type="text" maxlength="40" placeholder="${esc(c.fNamePh)}" required>

          <label for="ul-mc-email">${c.fEmail} *</label>
          <input class="ul-auth-in" id="ul-mc-email" type="email" autocomplete="email" placeholder="${esc(c.fEmailPh)}" required>

          <label for="ul-mc-role">${c.fCity}</label>
          <input class="ul-auth-in" id="ul-mc-role" type="text" maxlength="40" placeholder="${esc(c.fCityPh)}">

          <label>${c.fAvatar}</label>
          <div class="ul-gpick">
            <button type="button" class="ul-gopt" data-mc-gender="female" aria-pressed="true">
              ${renderPreviewSvg('female', 58)}
              <span>${c.female}</span>
            </button>
            <button type="button" class="ul-gopt" data-mc-gender="male" aria-pressed="false">
              ${renderPreviewSvg('male', 58)}
              <span>${c.male}</span>
            </button>
          </div>

          <div class="ul-auth-err" id="ul-mc-err" aria-live="polite"></div>
          <div class="ul-acc-actions">
            ${canGoBack
              ? `<button type="button" class="btn o" id="ul-mc-back">${c.backSw}</button>`
              : `<button type="button" class="btn o" id="ul-mc-cancel">${c.cancel}</button>`}
            <button type="submit" class="btn">${c.createModalSubmit}</button>
          </div>
        </form>
        <div class="ul-auth-hint">© 2026 UniLingo™</div>
      </div>
    `;

    document.getElementById('ul-acc-close').onclick = closeAccountModal;
    const backBtn = document.getElementById('ul-mc-back');
    if (backBtn) backBtn.onclick = openSwitcherModal;
    const cancelBtn = document.getElementById('ul-mc-cancel');
    if (cancelBtn) cancelBtn.onclick = closeAccountModal;

    modal.querySelectorAll('[data-mc-gender]').forEach((b) => {
      b.onclick = () => {
        selectedGender = b.dataset.mcGender === 'male' ? 'male' : 'female';
        modal.querySelectorAll('[data-mc-gender]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.dataset.mcGender === selectedGender));
        });
      };
    });

    document.getElementById('ul-acc-create-form').onsubmit = (e) => {
      e.preventDefault();
      const errEl = document.getElementById('ul-mc-err');
      errEl.textContent = '';
      const name = String(document.getElementById('ul-mc-name').value || '').trim().slice(0, 40);
      const email = normalizeEmail(document.getElementById('ul-mc-email').value);
      const role = String(document.getElementById('ul-mc-role').value || '').trim().slice(0, 40);

      if (!name) {
        errEl.textContent = c.errName;
        document.getElementById('ul-mc-name').focus();
        return;
      }
      if (!isValidEmail(email)) {
        errEl.textContent = c.errEmail;
        document.getElementById('ul-mc-email').focus();
        return;
      }
      if(offerExistingLocalProfile(email,errEl))return;
      if(!createAccount({ name, email, role, gender: selectedGender, importExisting: false }))return;
      closeAccountModal();
    };

    setTimeout(() => {
      const inp = document.getElementById('ul-mc-name');
      if (inp) inp.focus();
    }, 30);
  }

  /* ---------- `#revisar` Account & Session Box (Always Rendered, Including Localhost) ---------- */
  function maybeInjectSettingsLock() {
    if (typeof document === 'undefined' || typeof location === 'undefined') return;
    if (location.hash !== '#revisar') return;
    const app = document.getElementById('app');
    if (!app) return;

    const existing = document.getElementById('ul-auth-settings-box');
    if (existing) existing.remove();

    const lang = getLang();
    const c = COPY[lang] || COPY.pt;
    const active = getActive();

    const box = document.createElement('div');
    box.id = 'ul-auth-settings-box';
    box.className = 'box';
    box.style.marginTop = '14px';
    box.innerHTML = `
      <b>👤 ${c.accBoxTitle}</b>
      <p>${storedIn("localStorage")&&active?(lang==="pt"?"Sessão salva neste dispositivo":"Sign-in saved on this device"):(lang==="pt"?"Sessão temporária":"Temporary session")}</p>
      ${active ? `
        <div class="ul-acc-box-row">
          ${renderPreviewSvg(active.gender, 52)}
          <div class="ul-acc-box-info">
            <b>${esc(active.name)}</b>
            <span>${esc(active.email)}</span>
            <span>${esc(active.role || c.accNoCity)}</span>
          </div>
        </div>
      ` : ''}
      <div class="ctl">
        <button type="button" class="btn y" id="ul-acc-switch-btn">${c.accSwitchBtn}</button>
        <button type="button" class="btn o" id="ul-auth-lock-btn">🔒 ${c.lockBtn}</button>
      </div>
    `;
    app.appendChild(box);
    document.getElementById('ul-acc-switch-btn').onclick = () => {
      if (list().length > 0) openSwitcherModal();
      else openCreateModal({ canGoBack: false });
    };
    document.getElementById('ul-auth-lock-btn').onclick = lockApp;
  }

  /* ---------- Gate Initialization ---------- */
  async function initGate() {
    // Check 1-click magic invite ?team= or ?teamHash=
    if (typeof location !== 'undefined' && location.search) {
      const params = new URLSearchParams(location.search);
      const teamParam = params.get('team');
      const teamHashParam = params.get('teamHash');
      let magicValid = false;

      if (teamParam) {
        magicValid = await verifyPasscode(teamParam);
      } else if (teamHashParam) {
        magicValid = String(teamHashParam).trim().toLowerCase() === EXPECTED_HASH;
      }

      if (magicValid) {
        saveUnlock();
        params.delete('team');
        params.delete('teamHash');
        const rest = params.toString();
        const cleanUrl = location.pathname + (rest ? '?' + rest : '') + (location.hash || '');
        if (typeof history !== 'undefined' && history.replaceState) {
          history.replaceState(null, '', cleanUrl);
        }
      }
    }

    if (!isUnlocked()) {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.add('ul-auth-locked');
        injectGateStyles();
        if (document.body) renderStep1Gate();
        else document.addEventListener('DOMContentLoaded', renderStep1Gate, { once: true });
      }
      return;
    }

    // Returning User Rule: valid activeId unlocks straight into the app
    const active = getActive();
    if (active) {
      // Ensure localStorage has active account's main state if wiped externally
      if (!readJsonLS('unilingo-v1',null)) {
        const store = loadAccountsStore();
        const rec = store.accounts[active.id];
        if (rec && rec.data) applyAccountData(rec.data);
      }
      restoreMissingAvatar(loadAccountsStore().accounts[active.id]);
      unlockDom();
      return;
    }

    // Unlocked (or localhost) with 0 accounts or no active account -> Step 2 Onboarding
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('ul-auth-locked');
      injectGateStyles();
      if (document.body) renderStep2Onboarding();
      else document.addEventListener('DOMContentLoaded', () => renderStep2Onboarding(), { once: true });
    }
  }

  if (typeof window !== 'undefined') {
    initGate();
    window.addEventListener('hashchange', () => setTimeout(maybeInjectSettingsLock, 40));
    window.addEventListener('unilingo:render', maybeInjectSettingsLock);
    window.addEventListener('unilingo:account-changed', () => setTimeout(maybeInjectSettingsLock, 20));
    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.getElementById('ul-acc-modal')) {
          closeAccountModal();
        }
      });
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(maybeInjectSettingsLock, 40));
      } else {
        setTimeout(maybeInjectSettingsLock, 40);
      }
    }

    window.UniLingoAuth = {
      isLocalHost,
      isUnlocked,
      verifyPasscode,
      lock: lockApp,
      unlockWithCode: async (code) => {
        const ok = await verifyPasscode(code);
        if (ok) {
          saveUnlock();
          if (getActive()) unlockDom();
          else renderStep2Onboarding();
        }
        return ok;
      },
      TEAM_HASH: EXPECTED_HASH
    };

    window.UniLingoAccounts = {
      getActive,
      list,
      createAccount,
      switchAccount,
      updateActive,
      syncActiveSnapshot,
      syncActiveAvatar,
      openCreateModal,
      openSwitcherModal
    };
  } else if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sha256PureJs, verifyPasscode, EXPECTED_HASH };
  }
})();
