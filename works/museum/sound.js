const ambience=(()=>{
 const btn=document.createElement('button')
 btn.className='control';btn.id='sound'
 document.querySelector('header').append(btn)
 let enabled=false,here=current,ctx,blocked=false
 const tracks=['gallery','fountain','library'].map(name=>({url:name+'.mp3'}))
 function label(){
 const on=enabled&&!blocked
 btn.innerHTML='<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 10h5l6-5v16l-6-5H3z"/><path d="'+(on?'M17 9q4 4 0 8M20 5q8 8 0 16':'M17 10l6 6m0-6-6 6')+'"/></svg><span>音 '+(on?'ON':'OFF')+'</span>'
 btn.setAttribute('aria-label',blocked?'音を再試行':on?'音を消す':'音を出す')
 btn.setAttribute('aria-pressed',String(on))
 }
 function mix(seconds=1.5){
 const roomTrack=[0,0,1,2,0][here]
 tracks.forEach((a,i)=>{
 let volume=enabled&&!document.hidden&&roomTrack===i?[.31,.55,.85,.46,.22][here]:0
 if(a.gain){
 let g=a.gain.gain,now=ctx.currentTime
 g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(volume,now+seconds)
 }else if(a.audio){
 clearInterval(a.timer)
 let start=a.audio.volume,at=performance.now()
 a.timer=setInterval(()=>{let p=Math.min(1,(performance.now()-at)/(1000*seconds));a.audio.volume=Math.max(0,Math.min(1,start+(volume-start)*p));if(p===1)clearInterval(a.timer)},40)
 }
 })
 }
 function fail(){blocked=true;enabled=false;mix(.1);label()}
 function start(){
 if(location.protocol==='file:'||!window.AudioContext){
 for(let a of tracks){if(!a.audio){a.audio=new Audio(a.url);a.audio.loop=true;a.audio.volume=0}a.audio.play().catch(fail)}
 }else{
 ctx??=new AudioContext()
 ctx.resume().catch(fail)
 for(let a of tracks){
 if(a.gain||a.loading)continue
 a.loading=true
 fetch(a.url).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(data=>{
 const src=ctx.createBufferSource();src.buffer=data;src.loop=true;a.gain=ctx.createGain();a.gain.gain.value=0;src.connect(a.gain).connect(ctx.destination);src.start();mix(.7)
 }).catch(fail).finally(()=>a.loading=false)
 }
 }
 }
 btn.onclick=()=>{enabled=!enabled;blocked=false;label();if(enabled)start();mix(.45)}
 document.addEventListener('visibilitychange',()=>mix(.25))
 label()
 return n=>{if(here!==n){here=n;mix(2.2)}}
})()
