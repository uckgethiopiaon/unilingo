/* UniLingo local-only read-aloud activity. Scores transcript agreement, not pronunciation or accent. */
(function (root) {
  "use strict";
  const LANG = "am-ET", MAX_TOKENS = 64, LIMIT_MS = 10500;
  const ethiopic = /(?=\p{L})\p{Script=Ethiopic}/u;
  function words(s) {
    if (typeof s !== "string" || s.length > 1500) return [];
    const result = s.normalize("NFKC").replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,"")
      .match(/[\p{L}\p{M}\p{N}]+/gu) || [];
    return result.length > MAX_TOKENS ? [] : result;
  }
  function compare(expected, heard) {
    const target=words(expected), actual=words(heard);
    if (!target.length || !actual.length || !target.some(t=>ethiopic.test(t)) || !actual.some(t=>ethiopic.test(t))) return null;
    const grid=[Array.from({length:actual.length+1},(_,i)=>i)];
    for(let i=0;i<target.length;i++){
      const row=[i+1], prev=grid[i];
      for(let j=0;j<actual.length;j++)row.push(Math.min(prev[j+1]+1,row[j]+1,prev[j]+Number(target[i]!==actual[j])));
      grid.push(row);
    }
    const missing=[], extra=[];
    let i=target.length,j=actual.length;
    const number=Math.round(100*(1-grid[i][j]/Math.max(i,j)));
    while(i||j){
      const cost=grid[i][j];
      if(i&&j&&target[i-1]===actual[j-1]&&cost===grid[i-1][j-1]){i--;j--;continue;}
      if(i&&j&&cost===grid[i-1][j-1]+1){missing.push(target[--i]);extra.push(actual[--j]);}
      else if(i&&cost===grid[i-1][j]+1)missing.push(target[--i]);
      else if(j)extra.push(actual[--j]);
      else break;
    }
    return {score:number,missing:missing.reverse(),extra:extra.reverse()};
  }
  function score(expected, heard) {return compare(expected,heard)?.score ?? null;}
  function constructorOf(host) { return host.SpeechRecognition || host.webkitSpeechRecognition; }
  async function availability(host = root) {
    const C = constructorOf(host);
    if (!host.isSecureContext || typeof C !== "function" || typeof C.available !== "function") return "unsupported";
    try {
      const state = await C.available({langs:[LANG],processLocally:true});
      return state==="available" ? "available" : state==="downloadable" || state==="downloading" ? "missing-pack" : "unsupported";
    } catch (_) { return "unsupported"; }
  }
  let active = null;
  function start(expected, {host=root}={}) {
    const noop=()=>{};
    const immediate = status => ({result:Promise.resolve({status,score:null}),cancel:noop});
    if (active) return immediate("busy");
    if (!words(expected).some(w=>ethiopic.test(w))) return immediate("invalid-target");
    let resolve, finished=false, worker, timer;
    const result=new Promise(r=>{resolve=r;});
    const finish=(status,n=null,heard) => {
      if(finished)return;
      finished=true; active=null;
      if(timer)host.clearTimeout(timer);
      host.removeEventListener?.("pagehide",cancel);
      if(worker){
        worker.onresult=worker.onerror=worker.onend=null;
        try{worker.abort();}catch(_){}
      }
      resolve(status==="scored" ? {status,score:n,transcript:heard} : {status,score:null});
    };
    const cancel=()=>finish("cancelled");
    active={cancel};
    host.addEventListener?.("pagehide",cancel,{once:true});
    timer=host.setTimeout(()=>finish("timeout"),LIMIT_MS);
    (async()=>{
      const ready=await availability(host);
      if(finished)return;
      if(ready!=="available"){finish(ready);return;}
      try{
        const C=constructorOf(host);
        worker=new C();
        if(!("processLocally" in worker)){finish("unsupported");return;}
        worker.processLocally=true;
        if(worker.processLocally!==true){finish("unsupported");return;}
        worker.lang=LANG; worker.interimResults=false; worker.continuous=false; worker.maxAlternatives=1;
        worker.onresult=e=>{
          const first=e.results?.[e.resultIndex||0];
          if(!first || first.isFinal!==true)return;
          const transcript=first[0]?.transcript;
          const confidence=first[0]?.confidence;
          if(typeof confidence==="number" && confidence>0 && confidence<.35){finish("unclear");return;}
          const n=score(expected,transcript);
          if(n===null){finish("no-speech");return;}
          finish("scored",n,transcript.trim());
        };
        worker.onerror=e=>{
          const kind=e?.error;
          if(kind==="not-allowed" || kind==="service-not-allowed")finish("permission");
          else if(kind==="audio-capture")finish("mic-unavailable");
          else if(kind==="no-speech")finish("no-speech");
          else if(kind==="language-not-supported" || kind==="network")finish("unsupported");
          else finish("error");
        };
        worker.onend=()=>finish("no-speech");
        worker.start();
      }catch(e){finish(e?.name==="NotAllowedError" ? "permission" : "error");}
    })();
    return {result,cancel};
  }

  function paceProfile(samples, samplingRate) {
    if (!samples?.length || !Number.isFinite(samplingRate) || samplingRate < 6000) return null;
    const frames=[], step=Math.round(samplingRate*.020);
    for(let i=0;i+step<=samples.length;i+=step){
      let energy=0, mean=0;
      for(let j=i;j<i+step;j++){const x=samples[j];energy+=x*x;mean+=x;}
      frames.push(Math.sqrt(Math.max(0,energy/step-(mean/step)**2)));
    }
    if(frames.length<12)return null;
    const ordered=frames.slice().sort((a,b)=>a-b);
    const q=p=>ordered[Math.floor((ordered.length-1)*p)];
    const quiet=q(.15), peak=q(.90);
    if(peak<.004||peak<Math.max(.0015,quiet)*1.75)return null;
    const floor=Math.max(.002,quiet*2.1,peak*.12);
    const voiced=frames.map(x=>x>=floor);
    let begin=voiced.findIndex((x,i)=>x&&voiced[i+1]);
    let end=voiced.findLastIndex((x,i)=>x&&voiced[i-1]);
    if(begin<0||end-begin<9)return null;
    const size=end-begin+1, gaps=[];
    if(voiced.slice(begin,end+1).filter(Boolean).length<8)return null;
    for(let i=begin;i<=end;i++){
      if(voiced[i])continue;
      const start=i;
      while(i<=end&&!voiced[i])i++;
      if(i-start>=6)gaps.push((start+(i-start)/2-begin)/size);
    }
    return {seconds:size*.02,gaps};
  }
  function comparePace(model,attempt) {
    if(!model||!attempt)return null;
    const ratio=attempt.seconds/model.seconds;
    const pace=Math.exp(-Math.abs(Math.log(ratio)));
    const taken=new Set();
    let pause=0;
    for(const target of model.gaps){
      let best=-1,distance=.2;
      attempt.gaps.forEach((other,i)=>{const d=Math.abs(other-target);if(!taken.has(i)&&d<distance){distance=d;best=i;}});
      if(best>=0){taken.add(best);pause+=1-distance/.2;}
    }
    const pauses=Math.max(model.gaps.length,attempt.gaps.length);
    const score=Math.round(100*(pauses ? .78*pace+.22*pause/pauses : pace));
    return {score,change:ratio>1.22?"slower":ratio<.82?"faster":"close",modelPauses:model.gaps.length,attemptPauses:attempt.gaps.length};
  }
  async function checkRhythm(modelId,clip) {
    const C=root.AudioContext||root.webkitAudioContext;
    if(!C||!/^[-_a-z0-9]+$/i.test(modelId)||typeof clip!=="string"||!clip.startsWith("blob:"))return null;
    let context;
    try{
      context=new C();
      const modelURL=new URL("audio/"+(root.UniLingo?.audioFile?.(modelId)||modelId+".mp3"),root.location.href);
      if(modelURL.origin!==root.location.origin)return null;
      const decode=async url=>{
        const r=await root.fetch(url);
        if(!r.ok)throw Error("Audio unavailable");
        const b=await context.decodeAudioData(await r.arrayBuffer());
        return paceProfile(b.getChannelData(0),b.sampleRate);
      };
      const [model,attempt]=await Promise.all([decode(modelURL.href),decode(clip)]);
      return comparePace(model,attempt);
    }catch(_){return null;}finally{if(context)await context.close().catch(()=>{});}
  }

  root.UniLingoMic=Object.freeze({score,compare,paceProfile,comparePace,checkRhythm,availability,start,cancel:()=>active?.cancel()});
})(globalThis);
