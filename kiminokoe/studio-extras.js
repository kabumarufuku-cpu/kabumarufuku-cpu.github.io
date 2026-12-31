(()=>{'use strict';
const hero=document.getElementById('koe-hero');
let titleRun=false,lastTitle=0;
function titleIn(){if(!hero||matchMedia('(prefers-reduced-motion: reduce)').matches||Date.now()-lastTitle<900)return;titleRun=true;lastTitle=Date.now();hero.classList.remove('koe-title-in');void hero.offsetWidth;hero.classList.add('koe-title-in');}
document.addEventListener('koe-guide-arrived',titleIn);
setTimeout(()=>{if(!titleRun&&!document.getElementById('panda-intro')?.matches(':not([hidden])'))titleIn()},2900);
const box=document.getElementById('koe-bgm');if(!box)return;
const tracks={window:{title:'やわらかな光の森',src:'bgm/soft-forest.mp3'},forest:{title:'星降る小径',src:'bgm/starlit-path.mp3'}};
const audio=new Audio();audio.preload='none';audio.loop=true;
const buttons=[...box.querySelectorAll('[data-track]')],stop=box.querySelector('#koe-bgm-stop'),vol=box.querySelector('#koe-bgm-level'),status=box.querySelector('#koe-bgm-status');
let selected='',seq=0;
function sync(){const playing=!audio.paused;for(const b of buttons)b.setAttribute('aria-pressed',String(playing&&selected===b.dataset.track));stop.disabled=!playing&&!selected;}
function pause(message){seq++;audio.pause();sync();if(message)status.textContent=message;}
function volume(){audio.volume=Math.max(0,Math.min(1,Number(vol.value)/100));}
volume();vol.addEventListener('input',e=>{e.stopPropagation();volume()});
audio.addEventListener('play',()=>{if(window.koeSpeechPlaying?.()){pause('音声の再生中はBGMを停止しています。');return;}sync()});
audio.addEventListener('pause',sync);audio.addEventListener('error',()=>{sync();status.textContent='BGMを再生できませんでした。通信環境を確認してください。'});
document.addEventListener('koe-voice-play',()=>{if(!audio.paused||selected){pause('読み上げ・試聴のためBGMを停止しました。')}})
for(const b of buttons)b.addEventListener('click',async()=>{const id=b.dataset.track,track=tracks[id];if(!track)return;if(window.koeSpeechPlaying?.()){status.textContent='読み上げ・試聴が終わってからBGMを再生してね。';return;}if(selected===id&&!audio.paused){pause('BGMを一時停止しました。');return;}const token=++seq;if(selected!==id){audio.pause();selected=id;audio.src=track.src;}try{await audio.play();if(token===seq){sync();status.textContent=track.title+' を再生中（読み上げ・WAVには含まれません）';}}catch{if(token===seq){sync();status.textContent='再生できませんでした。もう一度お試しください。';}}});
stop.addEventListener('click',()=>{pause('BGMを停止しました。');try{audio.currentTime=0}catch{}selected='';sync()});
})();
