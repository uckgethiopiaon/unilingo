(()=>{
 const mobile=matchMedia('(pointer:coarse), (max-width:760px)').matches;
 const panel=document.createElement('details');
 panel.style.cssText='margin:6px auto;max-width:550px;padding:6px 16px;text-align:center';
 panel.innerHTML='<summary style="cursor:pointer;font-weight:800;padding:7px">♫ Learning Music · 30 min</summary><audio style="width:100%;display:block" controls playsinline loop preload="none"></audio><small role="status"></small>';
 const track=panel.querySelector('audio'),status=panel.querySelector('small'),summary=panel.querySelector('summary');
 const paths={deep:'learning-music.mp3',memory:'memory.mp3',calm:'calm.mp3'};
 const pt=()=>document.documentElement.lang.startsWith('pt');
 let mode='deep',resume=false,request=0,ducked=false;
 const useFile=()=>mobile||mode!=='deep';
 function setTrack(key){
  mode=Object.hasOwn(paths,key)?key:'deep';resume=false;ducked=false;request++;
  track.pause();track.src='./'+paths[mode];status.textContent='';
  if(mobile&&!panel.isConnected)document.querySelector('header').after(panel);
  label();
 }
 function label(){
  const names=pt()?{deep:'Foco Profundo',memory:'Fluxo de Memória',calm:'Chuva e Piano'}:{deep:'Deep Focus',memory:'Memory Flow',calm:'Soft Rain & Piano'};
  summary.textContent=(track.paused?'♫ ':'▶ ')+names[mode]+' · 30 min';
 }
 function retry(){if(mobile)panel.open=true;status.textContent=pt()?'Toque em Reproduzir para retomar.':'Tap Play to resume.'}
 function start(){
  const seq=++request;
  function fail(error){
   if(seq!==request||error?.name==='AbortError')return;
   retry();track.dispatchEvent(new Event('playbackblocked'));
  }
  try{Promise.resolve(track.play()).catch(fail)}catch(error){fail(error)}
 }
 track.onplay=()=>{status.textContent='';label()};
 track.onpause=label;
 track.onerror=()=>{status.innerHTML='<a href="./'+paths[mode]+'">Open MP3 · Abrir MP3</a>'};
 window.addEventListener('unilingo:render',label);
 
 window.studyMusic={track,setTrack,useFile,start,pause(){request++;resume=false;track.pause()},duck(){if(ducked)return;ducked=true;if(!track.paused){request++;resume=true;track.pause()}},unduck(){if(!ducked)return;ducked=false;if(resume){resume=false;start()}}};
})();
