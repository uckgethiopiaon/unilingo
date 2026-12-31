/* UniLingo PWA: versioned app shell; preserve previously downloaded media. */
const CACHE_NAME = 'unilingo-v32';
const PRONUNCIATION_CACHE = 'unilingo-audio-r21-colab';
const PRONUNCIATION_RELEASE = 'r21-colab';
const PHRASEBOOK_CACHE = 'unilingo-phrasebook-audio-v1';
const VOCABULARY_CACHE = 'unilingo-vocabulary-audio-v1';
const isFullAudio = r => r?.status === 200 && /^(audio\/|application\/octet-stream)/i.test(r.headers.get('content-type') || '');
const APP_SCOPE = self.registration.scope;
const INDEX_URL = new URL('index.html', APP_SCOPE).href;

const CORE_ASSETS = [
  "./journey.js","./journey.css","./phone.css","./local-scenes-r19.js",
  './index.html',
  './legal-credits.html','./fidel-fusion.js',
  './uni-fidel.woff2',
  './fidel-trail.js',
  './phone-music.js',
  './picture-match.js',
  './word-grid.js',
  './scroll-lock.js',
  './anbessa-reaction.js',
  './anbessa-chime.mp3',
  './cultural-picture-cues.js',
  './puzzle-flow.js',
  './everyday-context.js',
  './practice-basics.js',
  './repair-toolkit.js',
  './spatial-practice.js',
  './academy-context.js',
  './r22-private-proverbs.js',
  './r22-scaffold.js',
  './learning-purpose.js',
  './culture-pictures/adwa.svg',
  './culture-pictures/bajaj.svg',
  './culture-pictures/bole.svg',
  './culture-pictures/coffee.svg',
  './culture-pictures/dam.svg',
  './culture-pictures/flag.svg',
  './culture-pictures/highlands.svg',

  './manifest.json',
  './mascot-anbessa.jpg',
  './icon-192.png',
  './icon-512.png',
  './wave6-rewards-avatars.js',
  './wave2-pulpit-8020.js',
  './pastor-tools.js',
  './meeting-notes.js',
  './vocabulary-data.js',
  './vocabulary.js',
  './wave2-tradecraft.js',
  './wave2-fidel-draw.js',
  './wave2-team-league.js',
  './wave2-install-qr.js',
  './wave3-nlp-gamma.js',
  './wave3-commute-stories.js',
  './wave9-local-mic.js',
  './wave3-visuals-mnemonics.js',
  './wave3-auth-gate.js',
  './wave8-curriculum-context.js',
  './wave4-course33.js',
  './wave4-who-is-this.js',
  './wave5-vocab500.js',
  './wave8-culture-cards.js',
  './wave10-city-arrivals.js',
  './arrival-photos/addis.jpg',
  './arrival-photos/bishoftu.jpg',
  './arrival-photos/adama.jpg',
  './arrival-photos/hawassa.jpg',
  './arrival-photos/arba.jpg',
  './arrival-photos/harar.jpg',
  './arrival-photos/dire.jpg',
  './arrival-photos/bahir.jpg',
  './arrival-photos/gondar.jpg',
  './arrival-photos/lalibela.jpg',
  './arrival-photos/aksum.jpg',
  './wave5-ethiopia-map.js',
  './wave7-mechanics.js',
  './wave9-mistake-clinic.js',
  './wave9-city-missions.js',
  './wave9-phrasebook.js',
  './wave11-pastor-level3.js',
  './wave12-flashquest.js',
  './icons/h01.jpg','./icons/h02.jpg','./icons/h03.jpg','./icons/h04.jpg',
  './icons/h05.jpg','./icons/h06.jpg','./icons/h07.jpg','./icons/h08.jpg',
  './icons/h09.jpg','./icons/h10.jpg','./icons/h11.jpg','./icons/h12.jpg',
  './icons/c01.jpg','./icons/c02.jpg','./icons/c03.jpg','./icons/c04.jpg',
  './icons/c05.jpg','./icons/c06.jpg','./icons/c07.jpg','./icons/c08.jpg',
  './icons/c09.jpg','./icons/c10.jpg','./icons/c11.jpg','./icons/c12.jpg'
, './r22-audio-ids.js', './r22-guided.js', './r22-pilot.js'];

// All first-party app code moves together. Do not precache the audio library
// or city photos on install; these are independently reusable across releases.
const SHELL_ASSETS = CORE_ASSETS.filter(asset =>
  /\.(?:html|json|js|css|woff2)$/.test(asset) ||
  asset.startsWith('./culture-pictures/') || /arrival-photos\/(?:lalibela|harar|dire|bahir)\.jpg$/.test(asset) || asset === './mascot-anbessa.jpg' || asset === './icon-192.png' || asset === './icon-512.png'
);
// Recovery must never repopulate an evicted cache with a different release.
const SHELL_INTEGRITY = {
  "./vocabulary-data.js": "sha256-FU06XRZAdQiXSjFg5tKyMLHrMvJvSHKBQTjJThOuBco=",
  "./vocabulary.js": "sha256-GYYK1edZDa/rCScZ1NHhQfIw19TuD3PgdkFIyWFXMF4=",
  "./journey.js": "sha256-riWVFwj5spFrp1yRoEgmuGVkNoex6Z7s9r6cYirMBMw=",
  "./journey.css": "sha256-73xj1gujl7igG4s9Y85MvZ1X9JkQwH9J1Szp1g6sRlI=",
  "./phone.css": "sha256-MA9ibBPHluXmudnalwIVgvHTGdjzVra6oikJecfXLOs=",
  "./local-scenes-r19.js": "sha256-DWXOr7Am1UTl6ZRmrv+CxHC/FcZByBK2tgDXNUMjllo=",
  "./index.html": "sha256-bfFdZ+0QP/AecyotuSBEDhcqqNK3F3Z2xTGMaLF5Xjc=",
  "./legal-credits.html": "sha256-PXRGgBm8A2GeX9qDsLuEALvO5sLdWzcsejnTuNu1nCk=",
  "./fidel-fusion.js": "sha256-vHhuBDA2Bgfo1q0Rui5TMCozd4EKbiGH67ix+QOsDk8=",
  "./uni-fidel.woff2": "sha256-iaG5QVJBxk/BS3qdgFUAct8r6d4ko1no95RayF5aRbc=",
  "./fidel-trail.js": "sha256-fmraV+gVbTa/WhO8a9AYrHyGvabqP9jezKXQ7nw1s1g=",
  "./phone-music.js": "sha256-VvjbBPphYemDCsUVAsKrPumD02bD6F1Lwvmu9VSDfFw=",
  "./picture-match.js": "sha256-X7N3jkmpd0ZMqqwbO/nOAXtqWSnApxYXEc8mRXhiuZI=",
  "./word-grid.js": "sha256-mtNnTzaEChRxTQCcAhTvML81qaLceAuoJMQt6bK7oYo=",
  "./scroll-lock.js": "sha256-bwCbwpdgI9r+qIwz4O/8oEhMX0SwT6Wgf9kMTrxZIko=",
  "./anbessa-reaction.js": "sha256-PyT7Ve5TVkccZ7comAKwOqTBLdEycu1/+3GiUNbiCOI=",
  "./cultural-picture-cues.js": "sha256-F84WrA6jVTDm1pfe4sB0jCe4BfMX6c30B+U5NZTyarM=",
  "./puzzle-flow.js": "sha256-aw7MTzfKkq6aJOfSSTH7tzFRPbcoXxlJX83Pqzi8JDQ=",
  "./everyday-context.js": "sha256-BQ2FjkfuFgFJ7sm42Xh51Yq1Nfq+tY4R+L3Aoczz2Ik=",
  "./practice-basics.js": "sha256-8XEXMwjUCv7+zAIOi55iPf0qeeDZw5lvloN8KycFymE=",
  "./repair-toolkit.js": "sha256-tvOKTIcFGT2CT9Dp3snpSod7iB6yXkWGStJ0eZPJ7bM=",
  "./spatial-practice.js": "sha256-3PivJ0JX3Ao5+XqJEvGk47cJM0agc+FAtUoo4yVgN6s=",
  "./academy-context.js": "sha256-/mQeggO7z0phMMad4Qo23CzDjYdtz33mE8rIw9gEv/0=",
  "./r22-private-proverbs.js": "sha256-1PNVHIg0Qe4fRf2G2FkEH/Lw2AXFSTO+FcfqRywkjRU=",
  "./r22-scaffold.js": "sha256-IUBu4uLVPkN6a2eiCVrKBvz8ULG0WSR5/vqAPmTXrBI=",
  "./learning-purpose.js": "sha256-vm11ECgaHFHLAEd/fHvk0LeHILiU4pa5vyPsUUAT+3w=",
  "./culture-pictures/adwa.svg": "sha256-M1lx4wrdI3Wi9GtNlvhRyenD5AbJxJ9Oz/zKgFa1p8A=",
  "./culture-pictures/bajaj.svg": "sha256-gDEW+o3EM2bdAPu28A1LjqAYv9mJC1cCHhijX8raW7E=",
  "./culture-pictures/bole.svg": "sha256-bubyWmroCSsIJJ2pVrPlhZRRIfqRlhzKgORCop8Er88=",
  "./culture-pictures/coffee.svg": "sha256-ujZ4NPaTUKX0IPGgPfSzIwc4G+4ejMOoRiSlNUxCIFI=",
  "./culture-pictures/dam.svg": "sha256-CvFLw/+mAUfDIuxXrFGa70uaweEfwO4zqAy/f5oed2M=",
  "./culture-pictures/flag.svg": "sha256-TbFHvyH5lqxr7TY1TnJbkMZFyb9rb5nN1uBvKSKcoDc=",
  "./culture-pictures/highlands.svg": "sha256-auq5mV5YlQ2DN5IKk/YfJ+wlXDam1HwaBJ20IYx1giU=",
  "./manifest.json": "sha256-dlmheLsZEndMv/Dc84PHHJEd2BWfro7b4ni59WEE1SM=",
  "./mascot-anbessa.jpg": "sha256-Zt7wvw6SGRy2q5DccJ7MH5IxMuMKt8+chGRQHAIYPW4=",
  "./icon-192.png": "sha256-MYf811ED/4+9ikkocSxX9+VyypkY5p9FKg97y1+fZg4=",
  "./icon-512.png": "sha256-N9lNF56vI5A7L7Zo7LHktBKJFebb5rHI9bdMi2vsBbQ=",
  "./wave6-rewards-avatars.js": "sha256-9jQWD4aGQsh3y/Nwp8+QMyybSzEODuGitCsVFImMADQ=",
  "./wave2-pulpit-8020.js": "sha256-qc2Su0xuXOn4JVbdCml+Bln/QzxrZzzXfnwB5tU6x/k=",
  "./pastor-tools.js": "sha256-m1xqbn8jMgoSFVNa0MQ9A+plwvOdspBwoEoBWqCIk84=",
  "./meeting-notes.js": "sha256-k8hDV0nlZ0GgaZHE5yujr6oShcizWwt1vGq2ECcyTLY=",
  "./wave2-tradecraft.js": "sha256-g5rSLa6H1X8IVtSkvHXd6Cq5yOBoIDsRro6d3nL5pu4=",
  "./wave2-fidel-draw.js": "sha256-BBuKXZijG9WX9TOjA129Su0gdOKKYU5xPSsionHLOX8=",
  "./wave2-team-league.js": "sha256-oHjQZY7jdv2P+iK7O6jSag/YyiCHDMhgLfK21keLNME=",
  "./wave2-install-qr.js": "sha256-tJj3QVG2c1QHTv9d4OSGEOhsVDXvkvGpgYmWWJj/j0I=",
  "./wave3-nlp-gamma.js": "sha256-EEKZHIOf4jxtBoNMNHrVZMG+wiMBhbj0iZ4tnFuaqmA=",
  "./wave3-commute-stories.js": "sha256-oEAJhYKAGqh0b817VsZPXBqNB9vtBhF39LzAQB47Jv0=",
  "./wave9-local-mic.js": "sha256-YqXl57ymFHR/9l440Hcedrhd0kLleRL5ZMb4u1jn0Bo=",
  "./wave3-visuals-mnemonics.js": "sha256-OMQeFhtgFE4T8+HuOpc+aug/5QWqtWRw3oV6xzxBTYE=",
  "./wave3-auth-gate.js": "sha256-NhHivtZLoCOWRY3RGSjTgO4od7BKz9kSXxu8cue/crE=",
  "./wave8-curriculum-context.js": "sha256-CzZEN5h1w6z6nDgGOpIjMnCsbAult47LEpXF4fKGJjo=",
  "./wave4-course33.js": "sha256-P3Up5cmu+LDgNpH0D+DnPTiPZAC19t0qRe1fWcicI4E=",
  "./wave4-who-is-this.js": "sha256-R4MotemX/WHHO2eV0/k0NY037DpUX5gd/ETJryhYbs4=",
  "./wave5-vocab500.js": "sha256-RgNyhrhw7BkonJoFCqYXfASC6R5WQ+DiYR26cvIeup8=",
  "./wave8-culture-cards.js": "sha256-pn1jF/7HlGx3ih7FW720OzADkH/DC777zGhV14Hd6WM=",
  "./wave10-city-arrivals.js": "sha256-rF4cbJX0pua7sxVVgbZ7cj/Y4GHJabXVchMQqAl5w4Y=",
  "./arrival-photos/harar.jpg": "sha256-ToDrqm9xCfB3JKBNtB25Nl0XLL6+F5yAirt0apFTvrk=",
  "./arrival-photos/dire.jpg": "sha256-+eiYIWy7HqtQalAwfmVMOqZYBV+GgV+FhrtYHU4XUN8=",
  "./arrival-photos/bahir.jpg": "sha256-bhnmyqPZF/iybZ6w55wCsexUKA/DWxBbTmnlLp9vW0Q=",
  "./arrival-photos/lalibela.jpg": "sha256-rD5QIL9NyudWhRIWNU116zRiqFFVvp2cdu/lt82de50=",
  "./wave5-ethiopia-map.js": "sha256-S1i07bhY/70EfrygRCxb3K1jTAojZAREhXIlkXlmy2M=",
  "./wave7-mechanics.js": "sha256-puNFRa7SMg/8sMfZlic4vTO6N4usplCiyKFryG9ZbkY=",
  "./wave9-mistake-clinic.js": "sha256-0SFTfoSQlBmexIaCWyhDSG1KvXAX7sfu+IPsGqe4j38=",
  "./wave9-city-missions.js": "sha256-6Ki8YbG2gNzN5P8/eB9uBazCT9MK1aqgMeb7tmPC5v4=",
  "./wave9-phrasebook.js": "sha256-0qLtDwbktPWEnT5QsyjFRrkxUmw/ZeuGR/kWCg+hjN8=",
  "./wave11-pastor-level3.js": "sha256-Jo1RTl0k7DaNAnkO2lAN4gWikBw/8pTnqgUw8PjCRp0=",
  "./wave12-flashquest.js": "sha256-FMBjRrW+A7GbguZPvCdWxTyAtg5gY3Mlo4FgJf76F+A=",
  "./r22-audio-ids.js": "sha256-UoddQpBG4rt4L+XsmSt78eFc1STb/l/qivt7GwuYLKY=",
  "./r22-guided.js": "sha256-XuBb/FotEZ2ugC0P5FcOdrX++kQB5DYxcgnlbXUJAm0=",
  "./r22-pilot.js": "sha256-wn80ekCiWmat9X/qBmrjKSgjdTeDOpjId3aYnYOEGNc="
};
const SHELL_PATHS = new Map(SHELL_ASSETS.map(asset => {
  const url = new URL(asset, APP_SCOPE);
  return [url.pathname, url.href];
}));
const OPTIONAL_ASSETS = CORE_ASSETS.filter(asset => !SHELL_ASSETS.includes(asset));
const MEDIA_PATTERN = /\.(?:mp3|jpg|jpeg|png|svg|ico|webp)$/i;
const AUDIO_PATTERN = /\/audio\/[^/]+\.mp3$/i;
const VOCABULARY_PATTERN = /\/audio\/vocabulary\/[^/]+\.mp3$/i;
let optionalWarm;
let legacyCacheNames;

function scopedURL(value) {
  try {
    const url = new URL(value, APP_SCOPE);
    return url.href.startsWith(APP_SCOPE) ? url : null;
  } catch (_) { return null; }
}

async function matchMedia(cache, key) {
  const current = await cache.match(key);
  if (current) return current;
  // The existing offline installer can create or populate v13 after this worker starts.
  const installedAudio = await caches.match(key,{cacheName:"unilingo-v13"});
  if (installedAudio) return installedAudio;
  legacyCacheNames ??= caches.keys().then(names => names
    .filter(name => name !== CACHE_NAME && name !== "unilingo-v13" && /^unilingo-v\d+$/.test(name))
    .sort((a,b) => Number(b.slice(10)) - Number(a.slice(10))));
  for (const name of await legacyCacheNames) {
    const cached = await caches.match(key, {cacheName:name});
    if (cached) return cached;
  }
}

async function warmAssets(assets) {
  const cache = await caches.open(CACHE_NAME);
  let cursor=0;
  async function worker() {
    while (cursor < assets.length) {
      const key = new URL(assets[cursor++], APP_SCOPE).href;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      try {
        if (await matchMedia(cache,key)) continue;
        const response = await fetch(key,{cache:'no-cache',signal:controller.signal});
        if (response.ok && response.status === 200) await cache.put(key,response);
      } catch (_) {} finally { clearTimeout(timer); }
    }
  }
  await Promise.all([worker(),worker()]);
}

let shellRecovery;
function fillShell() {
  return caches.open(CACHE_NAME).then(cache => cache.addAll(
    SHELL_ASSETS.map(asset => new Request(new URL(asset,APP_SCOPE),
      {cache:'reload',integrity:SHELL_INTEGRITY[asset]}))
  ));
}
self.addEventListener('install', event => {
  // An unavailable or mismatched file must not replace an older shell.
  // Wait for existing app windows to close naturally.
  event.waitUntil(fillShell());
});
async function matchShell(key) {
  const query={cacheName:CACHE_NAME};
  const found=await caches.match(key,query);
  if (found) return found;
  try {
    shellRecovery ??= fillShell().finally(()=>{shellRecovery=undefined;});
    await shellRecovery;
    return await caches.match(key,query);
  } catch (_) { return null; }
}

// Older learner releases left their whole program behind. This worker reads older caches only for media outside its own
// shell (matchMedia), so their pages, scripts and shell pictures are dead weight. Recordings and other pictures stay.
// It runs on activation, when no window of an older release is open any more.
async function dropOldShells() {
  const release = Number(/^unilingo-v(\d+)$/.exec(CACHE_NAME)?.[1]);
  for (const name of await caches.keys()) {
    if (!(Number(/^unilingo-v(\d+)$/.exec(name)?.[1]) < release)) continue;
    const cache = await caches.open(name), entries = await cache.keys();
    const dead = entries.filter(r => scopedURL(r.url) && (SHELL_PATHS.has(new URL(r.url).pathname) || !MEDIA_PATTERN.test(new URL(r.url).pathname)));
    await Promise.all(dead.map(r => cache.delete(r)));
    if (dead.length === entries.length) await caches.delete(name);
  }
}

self.addEventListener('activate', event => {
  // A just-installed first worker can control the page; a waiting update has
  // no remaining clients of the older worker when it activates normally.
  // Superseded review shells are never read again, so free their storage.
  event.waitUntil(Promise.all([self.clients.claim(), dropOldShells().catch(() => {})]));
});

function offline() {
  return new Response('Offline resource unavailable',{
    status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}
  });
}

// Keep old downloads available offline, but never mark them as Colab audio.
async function cachedPronunciation(req, cached) {
  const range = req.headers.get('range');
  if (!range || cached.status !== 200) return cached;
  const ir = req.headers.get('if-range');
  if (ir && (ir.startsWith('W/') || (ir !== cached.headers.get('etag') && ir !== cached.headers.get('last-modified')))) return cached;
  const m = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  const body = await cached.blob(), size = BigInt(body.size), h = new Headers(cached.headers);
  h.set('Accept-Ranges', 'bytes'); h.delete('Content-Encoding'); h.delete('Transfer-Encoding');
  let start, end;
  if (m && size > 0n) {
    if (m[1]) { start = BigInt(m[1]); end = m[2] ? BigInt(m[2]) : size - 1n; if (end >= size) end = size - 1n; }
    else if (m[2] && BigInt(m[2]) > 0n) { const suffix = BigInt(m[2]); start = suffix >= size ? 0n : size - suffix; end = size - 1n; }
  }
  if (start === undefined || start >= size || start > end) { h.set('Content-Range', 'bytes */' + size); h.set('Content-Length', '0'); return new Response(null, {status:416, headers:h}); }
  const chunk = body.slice(Number(start), Number(end + 1n), body.type);
  h.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size); h.set('Content-Length', String(chunk.size));
  return new Response(chunk, {status:206, headers:h});
}

async function pronunciation(req, url) {
  const key = new URL(url);
  key.search = '';
  const freshOnly = url.searchParams.get('voice') === PRONUNCIATION_RELEASE;
  // The offline download checks and saves every file itself: give it the server's file and do not store it twice.
  const download = url.searchParams.has('download');
  const cache = await caches.open(PRONUNCIATION_CACHE);
  const cached = await cache.match(key.href);
  const saved = isFullAudio(cached) ? cached : await caches.match(key.href, {cacheName:PHRASEBOOK_CACHE});
  if (url.searchParams.get('offline-probe') === '1') {
    return {response:new Response(null, {status:isFullAudio(saved) ? 204 : 404})};
  }
  if (!download && isFullAudio(saved)) return {response:await cachedPronunciation(req,saved)};
  const network = new URL(key);
  network.searchParams.set('voice', PRONUNCIATION_RELEASE);
  let response;
  try {
    response = await fetch(network.href, {cache:'reload',headers:req.headers});
    if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
      return {response,stored:response.status===200&&!download?cache.put(key.href,response.clone()).catch(()=>{}):undefined};
    }
  } catch (_) {}
  if (!freshOnly) {
    const fallback = await matchMedia(await caches.open(CACHE_NAME), key.href);
    if (fallback) return {response:await cachedPronunciation(req,fallback)};
  }
  return {response:offline()};
}

// The 1,200 vocabulary recordings have a cache of their own, so a learner can save or remove them without touching lesson audio.
async function vocabulary(req, url) {
  const key = new URL(url);
  key.search = '';
  const cache = await caches.open(VOCABULARY_CACHE);
  const saved = await cache.match(key.href);
  if (url.searchParams.get('offline-probe') === '1') return {response:new Response(null, {status:isFullAudio(saved) ? 204 : 404})};
  if (isFullAudio(saved)) return {response:await cachedPronunciation(req,saved)};
  try {
    const response = await fetch(key.href, {headers:req.headers});
    if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
      return {response, stored:isFullAudio(response) ? cache.put(key.href,response.clone()).catch(() => {}) : undefined};
    }
  } catch (_) {}
  return {response:offline()};
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = scopedURL(req.url);
  if (!url) return;
  const navigation = req.mode === 'navigate' &&
    (url.pathname === new URL(APP_SCOPE).pathname || url.pathname === new URL(INDEX_URL).pathname);
  const shellKey = navigation ? INDEX_URL : SHELL_PATHS.get(url.pathname);
  if (shellKey) {
    event.respondWith(matchShell(shellKey).then(res => res || offline()));
    return;
  }
  if (/\/(learning-music|memory|calm)\.mp3$/.test(url.pathname)) return; // Preserve native byte-range streaming.
  if (!MEDIA_PATTERN.test(url.pathname)) return;
  const work = VOCABULARY_PATTERN.test(url.pathname) ? vocabulary(req,url) : AUDIO_PATTERN.test(url.pathname) ? pronunciation(req,url) : (async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await matchMedia(cache,req);
    if (cached) return {response:await cachedPronunciation(req,cached)};
    const response = await fetch(req);
    if (response.ok && response.status === 200 && !response.headers.get("content-type")?.includes("text/html")) {
      return {response, stored:cache.put(req,response.clone()).catch(()=>{})};
    }
    return {response};
  })();
  event.respondWith(work.then(({response}) => response, () => offline()));
  event.waitUntil(work.then(({stored}) => stored, () => {}));
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if(data.type==='WARM_OFFLINE_APP'){
    if(!optionalWarm)optionalWarm=warmAssets(OPTIONAL_ASSETS).finally(()=>{optionalWarm=undefined;});
    event.waitUntil(optionalWarm);
    return;
  }

});
