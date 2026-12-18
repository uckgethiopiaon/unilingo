/* UniLingo PWA Service Worker — offline-first caching for app shell, Wave 2–7 modules (33 lessons + 502-item vault + rewards/avatars + interactive mechanics), mascot, 24 portraits & 1,004 neural audio MP3s */
const CACHE_NAME = 'unilingo-v13';

const CORE_ASSETS = [
  './',
  './index.html',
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

const STARTUP_ASSETS = ['./','./index.html','./manifest.json','./wave3-auth-gate.js','./wave4-course33.js','./wave8-culture-cards.js','./wave5-ethiopia-map.js'];
let optionalWarm;
async function warmAssets(assets, parallel, onlyMissing=false) {
  const cache=await caches.open(CACHE_NAME);
  let cursor=0;
  async function worker(){
    while(cursor<assets.length){
      const asset=assets[cursor++];
      if(onlyMissing&&await cache.match(asset))continue;
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),6000);
      try{
        const res=await fetch(asset,{cache:'no-cache',signal:controller.signal});
        if(res.ok)await cache.put(asset,res);
      }catch(_){}finally{clearTimeout(timer);}
    }
  }
  await Promise.all(Array.from({length:parallel},worker));
}
self.addEventListener('install',event=>{
  event.waitUntil(warmAssets(STARTUP_ASSETS,4).then(async()=>{const c=await caches.open(CACHE_NAME);if(!(await c.match('./index.html'))||!(await c.match('./wave3-auth-gate.js')))throw new Error('Startup assets unavailable');await self.skipWaiting();}));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Audio & images: cache-first, lazily populate cache on first play/load
  if (url.pathname.includes('/audio/') || /\.(mp3|jpg|jpeg|png|svg|ico|webp)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Serve a cached shell on a slow connection while fetching a fresh copy.
  const network=fetch(req);
  const networkCached=network.then(async res=>{
    if(res.ok&&res.status===200){
      const cache=await caches.open(CACHE_NAME);
      try{await cache.put(req,res.clone());}catch(_){}
    }
    return res;
  });
  event.waitUntil(networkCached.then(()=>{},()=>{}));
  event.respondWith((async()=>{
    const fallback=await caches.match(req) ||
      (req.mode==='navigate' && (await caches.match('./index.html')));
    if(fallback){
      let deadline;
      try{return await Promise.race([networkCached.catch(()=>fallback),new Promise(resolve=>{deadline=setTimeout(()=>resolve(fallback),1200);})]);}
      finally{clearTimeout(deadline);}
    }
    return network.catch(()=>new Response('Offline resource unavailable',{
      status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}
    }));
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if(data.type==='WARM_OFFLINE_APP'){
    if(!optionalWarm)optionalWarm=warmAssets(CORE_ASSETS.filter(a=>!STARTUP_ASSETS.includes(a)),2,true);
    event.waitUntil(optionalWarm);
    return;
  }
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'CACHE_ALL_AUDIO' && Array.isArray(data.urls)) {
    const urls = data.urls;
    const total = urls.length;
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      let done = 0;
      const concurrency = 6;
      let idx = 0;

      const notify = async () => {
        const clients = await self.clients.matchAll({ includeUncontrolled: true });
        for (const client of clients) {
          client.postMessage({ type: 'AUDIO_CACHE_PROGRESS', done, total });
        }
      };

      const worker = async () => {
        while (idx < total) {
          const current = urls[idx++];
          try {
            const existing = await cache.match(current);
            if (!existing) {
              const res = await fetch(current);
              if (res && res.ok) {
                await cache.put(current, res);
              }
            }
          } catch (_) {
            // Continue caching remaining audio files
          }
          done++;
          if (done % 10 === 0 || done === total) {
            await notify();
          }
        }
      };

      await Promise.all(Array.from({ length: concurrency }, worker));
    })());
  }
});
