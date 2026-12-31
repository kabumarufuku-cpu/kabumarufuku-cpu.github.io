/* Site-only, rule-based, local guide. No requests except same-origin visual assets. */
(()=>{
 'use strict';
 const host=document.createElement('div');host.id='panda-guide';
 host.innerHTML=`
 <div id="panda-intro" role="dialog" aria-modal="true" aria-label="きみの声へようこそ" hidden>
   <button type="button" class="pg-skip">すぐに使う ›</button>
   <div class="pg-scene" aria-hidden="true">
     <p class="pg-welcome"><small>WELCOME TO YOUR VOICE</small>きみの声へ、ようこそ。</p>
     <div class="pg-floor"></div><div class="pg-doorframe"><div class="pg-light"></div><div class="pg-leaf pg-left"></div><div class="pg-leaf pg-right"></div></div>
     <span class="pg-leaves"></span><span class="pg-leaves pg-other"></span><p class="pg-caption">小さな案内係が、音の森へご案内します。</p>
   </div>
 </div>
 <img id="panda-actor" alt="" aria-hidden="true" decoding="async" hidden>
 <div id="panda-dock" hidden><button class="pg-launch" type="button" aria-label="案内係のレッサーパンダに質問する" aria-controls="panda-chat" aria-expanded="false"><span class="pg-launch-label">お手伝いするよ</span></button><span class="pg-bubble" aria-hidden="true"></span></div>
 <aside id="panda-chat" aria-labelledby="pg-title" hidden>
   <div class="pg-header"><div><h2 id="pg-title">音の森の案内係</h2><span class="pg-sub">レッサーパンダの使い方ガイド</span></div><button type="button" class="pg-close" aria-label="案内を閉じる">×</button></div>
   <div class="pg-log" role="log" aria-live="polite" aria-label="案内係との会話"></div>
   <div class="pg-quick" aria-label="よくある質問"></div>
   <form class="pg-form"><input type="text" aria-label="質問" placeholder="使い方を質問してね" maxlength="160" autocomplete="off"><button class="pg-send" type="submit">送る</button></form>
   <div class="pg-footer"><span>定型案内・入力は端末内のみ</span><button type="button" class="pg-replay">扉の演出をもう一度</button></div>
 </aside>`;
 document.body.append(host);
 const find=s=>host.querySelector(s),intro=find('#panda-intro'),actor=find('#panda-actor'),dock=find('#panda-dock'),chat=find('#panda-chat'),launch=find('.pg-launch'),skip=find('.pg-skip'),bubble=find('.pg-bubble'),log=find('.pg-log'),input=find('.pg-form input');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');let state='idle',serial=0,anim=null,frameTimer=null,bubbleTimer=null,lastFocus=null,lastNudge=0,available=false,sceneReady=false;
 const assets=new URL('panda-guide-assets/',document.baseURI);
 const file=(key,i)=>new URL(i?key+String(i).padStart(2,'0')+'.webp':key+'.webp',assets).href;
 const groups={walk:[],turn:[],threat:[]};let idleImage='';
 function preload(url){return new Promise(resolve=>{const img=new Image();let done=false;const finish=value=>{if(done)return;done=true;clearTimeout(timer);resolve(value)};const timer=setTimeout(()=>finish(null),2000);img.onload=()=>finish(url);img.onerror=()=>finish(null);img.src=url;})}
 const sessionKey='koe-panda-intro-v1';
 function previouslySeen(){try{return sessionStorage.getItem(sessionKey)==='1'}catch{return true}}
 function markSeen(){try{sessionStorage.setItem(sessionKey,'1')}catch{}}
 function setPose(src){if(src&&actor.src!==src)actor.src=src}
 function stopFrames(){clearInterval(frameTimer);frameTimer=null}
 function playFrames(key,loop=false,ms=125){
   stopFrames();const frames=groups[key];if(!frames.length){setPose(idleImage);return}
   let i=0;setPose(frames[i++]);
   frameTimer=setInterval(()=>{if(i>=frames.length){if(loop)i=0;else{stopFrames();setPose(idleImage);return}}setPose(frames[i++]);},ms)
 }
 function dockTarget(){
   const r=dock.getBoundingClientRect(),size=r.width*1.20;
   return{x:r.left+r.width/2-size/2,y:r.top-8,w:size,h:size};
 }
 function pos(){const r=actor.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}}
 function put(p){actor.style.transform=`translate3d(${p.x}px,${p.y}px,0)`;actor.style.width=p.w+'px';actor.style.height=p.h+'px'}
 function go(from,to,ms){
   anim?.cancel();put(from);if(motion.matches||!actor.animate||ms===0){put(to);return Promise.resolve()}
   const frame=p=>({transform:`translate3d(${p.x}px,${p.y}px,0)`,width:p.w+'px',height:p.h+'px'});
   anim=actor.animate([frame(from),frame(to)],{duration:ms,easing:'cubic-bezier(.3,.08,.36,1)',fill:'forwards'});
   const a=anim;return a.finished.then(()=>{if(anim===a){put(to);a.cancel();anim=null}}).catch(()=>{})
 }
 function wait(ms){return new Promise(r=>setTimeout(r,ms))}
 function hideIntro(){intro.hidden=true;intro.classList.remove('pg-opening','pg-fading');}
 function hideChat(){chat.hidden=true;launch.setAttribute('aria-expanded','false')}
 function showDock(){dock.hidden=false;host.classList.toggle('pg-no-art',!available);host.classList.remove('pg-arriving');actor.hidden=!available;if(available){put(dockTarget());setPose(idleImage)}}
 function finishIntro({restoreFocus=false}={}){
   dock.style.visibility='visible';serial++;anim?.cancel();anim=null;stopFrames();hideIntro();state='dock';markSeen();showDock();document.dispatchEvent(new Event('koe-guide-arrived'));
   if(restoreFocus){const f=lastFocus;if(f&&f!==document.body&&f.isConnected)f.focus({preventScroll:true});else launch.focus({preventScroll:true})}
 }
 async function enter(replay=false){
   if(!available||!sceneReady||groups.walk.length!==8||motion.matches||document.hidden||(!replay&&(previouslySeen()||location.hash))){finishIntro();return}
   const id=++serial;lastFocus=document.activeElement;hideChat();host.classList.add('pg-arriving');state='intro';markSeen();dock.hidden=false;dock.style.visibility='hidden';intro.hidden=false;actor.hidden=false;intro.classList.remove('pg-opening','pg-fading');skip.focus({preventScroll:true});
   const r=intro.querySelector('.pg-doorframe').getBoundingClientRect(),size=Math.min(176,Math.max(100,r.height*.46));
   const from={x:Math.max(4,r.left-size*.85),y:r.bottom-size*.86,w:size,h:size};
   const doorstep={x:r.left+r.width/2-size*.48,y:r.bottom-size*.90,w:size,h:size};
   const beyond={x:r.left+r.width/2-size*.36,y:r.bottom-size*.8,w:size*.76,h:size*.76};
   put(from);setPose(idleImage);await wait(250);if(id!==serial)return;
   playFrames('walk',true,150);await go(from,doorstep,2000);if(id!==serial)return;
   stopFrames();playFrames('turn',false,170);intro.classList.add('pg-opening');await wait(650);if(id!==serial)return;
   playFrames('walk',true,150);await go(doorstep,beyond,720);if(id!==serial)return;
   intro.classList.add('pg-fading');dock.style.visibility='visible';
   const end=dockTarget();await go(beyond,end,Math.max(900,Math.min(1600,Math.hypot(end.x-beyond.x,end.y-beyond.y)*2.0)));if(id!==serial)return;
   finishIntro({restoreFocus:true});nudge('こんにちは！',1100);
 }
 function nudge(text,ms=1550){bubble.textContent=text;bubble.classList.add('pg-show');clearTimeout(bubbleTimer);bubbleTimer=setTimeout(()=>bubble.classList.remove('pg-show'),ms)}
 function greetPose(){
   if(motion.matches||state!=='dock'||Date.now()-lastNudge<12000)return;
   lastNudge=Date.now();playFrames('threat',false,130);nudge('がおっ。…なんてね！',1700);
 }
 function add(text,isQuestion=false,action=null){
   const el=document.createElement('div');el.className=isQuestion?'pg-question':'pg-answer';el.textContent=text;
   if(action){const btn=document.createElement('button');btn.type='button';btn.className='pg-action';btn.textContent=action[0];btn.onclick=()=>jump(action[1]);el.append(btn)}
   log.append(el);while(log.children.length>28)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;
 }
 function jump(id){
   if(id==='save'&&!document.getElementById('save')?.getAttribute('href'))id='make';
   const target=document.getElementById(id);if(!target)return;
   hideChat();
   if(target.tagName==='DETAILS')target.open=true;
   const parent=target.closest('details');if(parent)parent.open=true;
   target.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'center'});
   if(target.matches('button,input,textarea,a'))target.focus({preventScroll:true});else if(target.matches('details'))target.querySelector('summary')?.focus({preventScroll:true});
 }
 const topics=[
 {name:'商用利用',match:/商用|収益|著作権|ライセンス|規約|無料|利用料|YouTube/i,answer:'収益化する動画にも、選んだ音声モデルの利用条件を守れば追加利用料なく使えます。なりすまし、虚偽広告などは禁止です。配信先の規約も確認してください。',action:['詳しい利用条件を見る','voice-terms']},
 {name:'音声を選ぶ',match:/音声.*選|声.*選|声種|声優|キャラ|試聴|コハク|マイ|声.*変|16人|声の種類/i,answer:'「試聴・変更」からお好きな声を選んでね。音声の初回準備には通信や待ち時間が必要なことがあります。',action:['声を選ぶところへ','listen16']},
 {name:'読み上げ',match:/生成|作成|読み上げ|使い方|どうや|原稿|スタート|音を出/i,answer:'原稿を入力して、声と速さを選び「AIで読み上げる」を押してね。できたら再生して聞けるよ。',action:['原稿を書くところへ','script']},
 {name:'WAV保存',match:/WAV|MP3|保存|ダウンロード|書き出|ファイル|動画/i,answer:'音声を作成したら「WAVを保存」から音声ファイルを保存できます。動画編集ソフトに読み込んでね。このサイトで直接MP3には変換しません。',action:['WAV保存のところへ','save']},
 {name:'読み方',match:/読み方|読み違|漢字|辞書|発音|アクセント|イントネーション|かく|描く/i,answer:'「読み方を指定」で、漢字=ひらがなの形式で指定できます（例：上通=かみとおり）。音声を作り直して確認してね。',action:['読み方の指定へ','dict']},
 {name:'速さ・間',match:/速|遅|間|スピード|抑揚|音程|イントネーション|高さ/i,answer:'速さ・抑揚・文末の間を調整できます。「AIで読み上げる」で作り直して確認してね。全ての単語の音程を個別調整できる機能ではありません。',action:['調整欄へ','reset']},
 {name:'音が出ない',match:/失敗|エラー|出ない|聞こえ|できない|止ま|固ま|重い|起動|動か|音がない/i,answer:'まず端末の音量、通信、生成状況を確認してね。初回は辞書と音声モデルの準備に時間がかかります。別の声や短い原稿で試し、原稿を控えてからページを再読み込みしてください。',action:['原稿の入力へ','script']}
 ];
 function respond(text){
   const t=text.trim();if(!t)return;
   add(t,true);
   const topic=topics.find(x=>x.name===t)||['音が出ない','読み方','商用利用','WAV保存','音声を選ぶ','速さ・間','読み上げ'].map(name=>topics.find(x=>x.name===name)).find(x=>x.match.test(t));
   if(topic)add(topic.answer,false,topic.action);else add('ごめんね、今はこのサイトの使い方についての定型案内だけできます。下の質問ボタンから選んでみてね。');
 }
 for(const topic of topics){const b=document.createElement('button');b.type='button';b.className='pg-chip';b.textContent=topic.name;b.onclick=()=>respond(topic.name);find('.pg-quick').append(b)}
 add('こんにちは！音声づくりのお手伝いをするよ。操作や商用利用など、気になることを選んでね。');
 find('.pg-form').addEventListener('input',e=>e.stopPropagation());
 find('.pg-form').addEventListener('submit',e=>{e.preventDefault();respond(input.value);input.value='';input.focus()});
 launch.onclick=()=>{if(!chat.hidden){hideChat();launch.focus();return}chat.hidden=false;launch.setAttribute('aria-expanded','true');greetPose();(matchMedia('(pointer: coarse)').matches?find('.pg-close'):input).focus({preventScroll:true});log.scrollTop=log.scrollHeight};
 find('.pg-close').onclick=()=>{hideChat();launch.focus({preventScroll:true})};
 find('.pg-replay').onclick=()=>{if(motion.matches){add('動きを減らす設定のため、扉の演出を省略しています。');return}if(!available||!sceneReady||groups.walk.length!==8){add('扉の演出用の画像を読み込めませんでした。音声づくりはそのまま使えるよ。');return}enter(true)};
 skip.onclick=()=>{dock.style.visibility='visible';finishIntro({restoreFocus:true})};
 intro.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();skip.click()}else if(e.key==='Tab'){e.preventDefault();skip.focus()}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden){hideChat();launch.focus({preventScroll:true})}});
 addEventListener('resize',()=>{if(state==='intro'){dock.style.visibility='visible';finishIntro()}else if(available)put(dockTarget())},{passive:true});
 motion.addEventListener?.('change',()=>{if(motion.matches&&state==='intro'){dock.style.visibility='visible';finishIntro()}if(motion.matches){stopFrames();setPose(idleImage)}});
 // Keep keyboard users out of the short opening overlay's background without changing editor state.
 let touched=false;const noteTouch=()=>touched=true;
 for(const type of ['pointerdown','keydown','input','touchstart'])document.addEventListener(type,noteTouch,{once:true,capture:true,passive:true});
 const initial=performance.now();
 const sceneLoad=Promise.all(['entrance-forest.webp','entrance-door-left.webp','entrance-door-right.webp'].map(name=>preload(new URL(name,assets).href))).then(urls=>{sceneReady=urls.every(Boolean)});
 preload(file('idle')).then(url=>{
   if(!url){available=false;finishIntro();return}
   idleImage=url;available=true;
   const wantsIntro=!previouslySeen()&&!location.hash&&!motion.matches&&!document.hidden;
   if(!wantsIntro){showDock();dock.style.visibility='visible'}
   // Opening requires the idle and walk art; don't delay the speech editor waiting for assets.
   const loadGroup=(key,count)=>Promise.all(Array.from({length:count},(_,i)=>preload(file(key,i+1)))).then(urls=>{groups[key]=urls.filter(Boolean)});
   loadGroup('turn',4);loadGroup('threat',8);
   Promise.all([loadGroup('walk',8),sceneLoad]).then(()=>{
     if(!touched&&performance.now()-initial<2200&&sceneReady&&groups.walk.length===8&&!previouslySeen()&&!document.hidden&&!location.hash&&!motion.matches)enter();
     else{markSeen();finishIntro()}
   });
 });
})();
