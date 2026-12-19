/* UniLingo PWA: versioned app shell; preserve previously downloaded media. */
const CACHE_NAME = 'unilingo-v25';
const PRONUNCIATION_CACHE = 'unilingo-audio-r21-colab';
const PRONUNCIATION_RELEASE = 'r21-colab';
const APP_SCOPE = self.registration.scope;
const INDEX_URL = new URL('index.html', APP_SCOPE).href;

const CORE_ASSETS = [
  "./journey.js","./journey.css",
  './index.html',
  './legal-credits.html',
  './fidel-trail.js',
  './phone-music.js',
  './picture-match.js',
  './word-grid.js',
  './scroll-lock.js',
  './anbessa-reaction.js',
  './cultural-picture-cues.js',
  './puzzle-flow.js',
  './everyday-context.js',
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
];

// All first-party app code moves together. Do not precache the audio library
// or city photos on install; these are independently reusable across releases.
const SHELL_ASSETS = CORE_ASSETS.filter(asset =>
  /\.(?:html|json|js|css)$/.test(asset) ||
  asset.startsWith('./culture-pictures/') || /arrival-photos\/(?:lalibela|harar|dire|bahir)\.jpg$/.test(asset) || asset === './mascot-anbessa.jpg' || asset === './icon-192.png' || asset === './icon-512.png'
);
// Recovery must never repopulate an evicted cache with a different release.
const SHELL_INTEGRITY = {
  "./index.html": "sha256-pDzCWEhUd7/RSte7fHZzNW9Rg3mMTtdrOcqA0uiRVA8=",
  "./legal-credits.html": "sha256-PyOqHJMdLVAQbJwKIKDShcbTmtEeAhPahG5q6bFNlb0=",
  "./picture-match.js": "sha256-7T4seXLjd1kbLHi0AD0XgAr1y5ywaJ0lwDlrozboNag=",
  "./word-grid.js": "sha256-TQK7ciKqYbHVuPOJcfe/Y/Oc+faYjlOeVfvM6c3tPLI=",
  "./scroll-lock.js": "sha256-ty51e9zpsq6hJyDusTE8jbMjD5ZhCII66eDa3udHKi4=",
  "./anbessa-reaction.js": "sha256-wETj9TUCE6Y6d8RP4g107wrB/GomApF0Caiw0jpLyNM=",
  "./cultural-picture-cues.js": "sha256-uXLhVw1fCd2gZKNqqJZDUxo8/XltrNkTnxWpzmN1qwk=",
  "./puzzle-flow.js": "sha256-7wQ4teCYxz1Uxmyf4mnXhv3Hpy8PIfk7WuUX839+7IE=",
  "./everyday-context.js": "sha256-qOvejU3siu9M3ez9hdOudHf2S9JuWa57pDCSWlK16/0=",
  "./learning-purpose.js": "sha256-N8GjmJb1cynEXZe1Hpmqo2d9v/kaKIpGI+ov54xYcmQ=",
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
  "./wave6-rewards-avatars.js": "sha256-CEx8cpOxGAzWoADOwREnu/WFbGsJF2H0mbZUDU57aIQ=",
  "./wave2-pulpit-8020.js": "sha256-FfYZYltB4w9ROu/DlJFxRPLN7Yh/VbE2FPGm53wt8Xc=",
  "./wave2-tradecraft.js": "sha256-KUzB/sLmarnNztbMjVsYlGW99eFFi8c3mGEOLbRy8i0=",
  "./wave2-fidel-draw.js": "sha256-F+BYsvSzOWOIR8tt3oSwq9q1ZQAAIdoS/1a+1IX1gbY=",
  "./wave2-team-league.js": "sha256-Amqhk3FvuDfwjh5ma9SmRKyuFHHYLPfPyd9CvGPDws0=",
  "./wave2-install-qr.js": "sha256-IJ9iKrKXOsxB6x9EAEdVu1ITtLOc2EkNwS3k85zTwdU=",
  "./wave3-nlp-gamma.js": "sha256-+XsAmOloI+Yq4HGx7JO6f1iVEMvhvBOrHxOTB8SNqBw=",
  "./wave3-commute-stories.js": "sha256-4jbuIhYef6a79go8pxo8ch9Pk+aginTxmOvMwYbRMZI=",
  "./wave9-local-mic.js": "sha256-QKqc5dd6lO+hWCoWbTNSpkFpBVZbs4exKIszpbCh5yQ=",
  "./wave3-visuals-mnemonics.js": "sha256-yvlUsAu2fwFCDpf9fcwbTl3sNBuIBaoroUHCO3u56eE=",
  "./wave3-auth-gate.js": "sha256-O5YnyGdJjJ7AkUaO65yAX+b1o9bXVDzjVTd4h77ylz4=",
  "./wave8-curriculum-context.js": "sha256-ZaukY7k8ATBHTSjps95dstH9eTJNxZ/+mzM/XTHA/Fc=",
  "./wave4-course33.js": "sha256-g+nWjyS/6zyZbgakSwvQFNR0X+jTWGIk4LZEU3J3c/M=",
  "./wave4-who-is-this.js": "sha256-MUy8scGEo2vZjCnk9Ai1U3Q9A5N8r771FA49jG0uwzk=",
  "./wave5-vocab500.js": "sha256-VVSohf3QakoI48HhEeZoBso5wVdXEkgG1+jpH/IXseA=",
  "./wave8-culture-cards.js": "sha256-y+oxxQaLf+ZxpprDA07TMUnkkEgL9gYJLfXRM1HinXI=",
  "./wave10-city-arrivals.js": "sha256-ezE+jPtZimWKBhH/tJfEXO0Plnjjxfv92l7Hm7kYcjA=",
  "./arrival-photos/harar.jpg": "sha256-ToDrqm9xCfB3JKBNtB25Nl0XLL6+F5yAirt0apFTvrk=",
  "./arrival-photos/dire.jpg": "sha256-+eiYIWy7HqtQalAwfmVMOqZYBV+GgV+FhrtYHU4XUN8=",
  "./arrival-photos/bahir.jpg": "sha256-bhnmyqPZF/iybZ6w55wCsexUKA/DWxBbTmnlLp9vW0Q=",
  "./arrival-photos/lalibela.jpg": "sha256-rD5QIL9NyudWhRIWNU116zRiqFFVvp2cdu/lt82de50=",
  "./wave5-ethiopia-map.js": "sha256-DPl6yOcQALEghH5L7Sl1RiNTI65/T/Z0VrXtVC8e4+M=",
  "./wave7-mechanics.js": "sha256-+IEMgP6dp2/DVU/ReN2KEgKbHIkdi/xlwUwSfvHmffU=",
  "./wave9-mistake-clinic.js": "sha256-HcX9IuffODsDQHacTC8dp7Vph8kpuznmyqV9ij/4XmA=",
  "./wave9-city-missions.js": "sha256-8DPCskgMPSNA8BGTn4hjHPcPqSNNvxEic6rj9s4ivAg=",
  "./wave9-phrasebook.js": "sha256-onsMqAcUURARuAAy3Q2/0Rc5WQiJfz+y1bSmYtl8nLs=",
  "./wave11-pastor-level3.js": "sha256-G9jXdsqZywfgrys2chKFS0kE9dmnUxOmoXnJpJC3wdY=",
  "./wave12-flashquest.js": "sha256-Y0HGlOJdBDKZS8R+I6Qcy5APKINtu1toFtENIGiBRsc=",
  "./phone-music.js": "sha256-oZdgPYeUPUTCFMg939Fwz7gBTyrsw+aMSvWiWA3IEUY=",
  "./fidel-trail.js": "sha256-n8y8jc+W5UXF8/jl142rvNxV0QtQucsqvqAXWthHW4I=",
  "./journey.js": "sha256-XlETrcKXwgd3iqv19AvruzLxWSBMJT3EzqzQAcXnHNQ=",
  "./journey.css": "sha256-gZrgnwO2Of5mPN2qQKWIjkPJeg3zKRIpqBa09hgLKSY="
};
const SHELL_PATHS = new Map(SHELL_ASSETS.map(asset => {
  const url = new URL(asset, APP_SCOPE);
  return [url.pathname, url.href];
}));
const OPTIONAL_ASSETS = CORE_ASSETS.filter(asset => !SHELL_ASSETS.includes(asset));
const MEDIA_PATTERN = /\.(?:mp3|jpg|jpeg|png|svg|ico|webp)$/i;
const AUDIO_PATTERN = /\/audio\/[^/]+\.mp3$/i;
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

self.addEventListener('activate', event => {
  // A just-installed first worker can control the page; a waiting update has
  // no remaining clients of the older worker when it activates normally.
  event.waitUntil(self.clients.claim());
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
  const cache = await caches.open(PRONUNCIATION_CACHE);
  const cached = await cache.match(key.href);
  if (cached) return {response:await cachedPronunciation(req,cached)};
  const network = new URL(key);
  network.searchParams.set('voice', PRONUNCIATION_RELEASE);
  let response;
  try {
    response = await fetch(network.href, {cache:'reload',headers:req.headers});
    if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
      return {response,stored:response.status===200?cache.put(key.href,response.clone()).catch(()=>{}):undefined};
    }
  } catch (_) {}
  if (!freshOnly) {
    const fallback = await matchMedia(await caches.open(CACHE_NAME), key.href);
    if (fallback) return {response:await cachedPronunciation(req,fallback)};
  }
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
  const work = AUDIO_PATTERN.test(url.pathname) ? pronunciation(req,url) : (async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await matchMedia(cache,req);
    if (cached) return {response:cached};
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
