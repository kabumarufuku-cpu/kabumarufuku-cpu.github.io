const $=s=>document.querySelector(s),pages=[
['hall','大広間','Grand Hall',''],
['company','会社案内','About us','絵画の回廊'],
['services','イベント企画','Events','光の温室'],
['contact','ご相談','Contact','宮殿の書斎'],['index','正面玄関','Entrance','玄関前']]
const route=()=>location.pathname.endsWith("/")?4:Math.max(0,pages.findIndex(p=>location.pathname.split('/').filter(Boolean).pop()?.split('.')[0]===p[0]))
let current=route(),moving=false,finish
const crest=$('#crest')
crest.innerHTML='<path d="M0 33h40m40 0h40M38 36h44M47 39h26M46 33a14 14 0 0 1 28 0M49 33a11 11 0 0 1 22 0"/>'+Array.from({length:25},(_,i)=>'<path transform="rotate('+i*7.5+' 60 33)" d="M76 33h'+(i%2?7:i%4?12:16)+'"/>').join('')
const link=i=>'<a data-i="'+i+'" href="'+pages[i][0]+'.html" '+(current===i?'aria-current="page"':'')+' style="--x:'+([0,50,25,75][i])+'%;--y:'+([0,33,49,65][i])+'%">'+pages[i][1]+'<small>'+pages[i][2]+'</small><i></i></a>'
function room(i){let el=document.createElement('div');el.className='room';el.style.backgroundImage='url('+(i===4?5:i)+'.webp)';$('#scene').append(el);return el}
let active=room(current)
const spin=document.createElement('button')
spin.id='spin';spin.type='button'
document.querySelector('main').append(spin)
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,phase=0,viewFrame,previous=0,angle=0,drag=null,canDraw=false,focusDepth=0
function updateSpin(){
 spin.innerHTML=paused?'<b>▷</b> 見渡す':'<b>Ⅱ</b> 見渡しを止める'
 spin.setAttribute('aria-pressed',String(!paused))
}
function wideView(){return current===0||current===4}
function paintView(){
 if(moving)return
 if(wideView()){
  const range=current===4?5.6:4.1
  active.style.transform='translate3d('+(-range*angle)+'%,0,0) scale('+(1+(range*2+1.8)*focusDepth/100)+')'
  return
 }
 if(canDraw){drawFrame(current,angle,focusDepth);canvas.classList.add('active')}
 else active.style.transform='scale('+(1+.23*Math.abs(angle))+') translateX('+(-8*angle)+'%)'
}
function lookAround(now){
 if(moving)return
 if(!paused&&!document.querySelector('dialog').open&&!document.hidden&&!drag){
 let elapsed=previous?Math.min(65,now-previous):0
  focusDepth=Math.min(1,focusDepth+elapsed/(wideView()?6000:4800));phase+=elapsed*(wideView()?2*Math.PI/48000:.00019)
 angle=Math.sin(phase)*focusDepth
 paintView()
 }
 previous=now
 viewFrame=requestAnimationFrame(lookAround)
}
function resetView(){
 cancelAnimationFrame(viewFrame);phase=previous=angle=focusDepth=0;drag=null
 updateSpin()
 viewFrame=requestAnimationFrame(lookAround)
}
ready.then(ok=>{canDraw=ok})
spin.onclick=()=>{paused=!paused;updateSpin()}
window.addEventListener('resize',paintView)
const stage=$('main')
stage.addEventListener('pointerdown',e=>{
 if(moving||e.target.closest('a,button,footer,header')||e.button!==0)return
 drag={x:e.clientX,angle};stage.setPointerCapture(e.pointerId)
})
stage.addEventListener('pointermove',e=>{
 if(!drag||Math.abs(drag.x-e.clientX)<4)return
 paused=true;focusDepth=1;updateSpin()
 angle=Math.max(-1,Math.min(1,drag.angle+(drag.x-e.clientX)*2/innerWidth))
 phase=Math.PI-Math.asin(angle);paintView()
})
stage.onlostpointercapture=()=>drag=null
function render(){
resetView()
document.body.dataset.page=current;let p=pages[current];document.title=p[1]+'｜美術館風デザイン｜アップメンテナンス制作見本'
$('nav').innerHTML=current?'':[2,1,3].map(link).join('')
if(current===4){
$('footer').innerHTML='<a class="enter" data-i="0" href="hall.html">宮殿に入る<small>Enter the Palace</small></a><p>イベントの企画から、当日の運営まで。</p>'
return
}
$('footer').innerHTML=current?'<h1>'+p[3]+'</h1><a class="back" data-i="0" href="hall.html">大広間に戻る</a> <button class="solid" id="read">'+['','会社案内を読む','企画例を見る','イベントを相談する'][current]+'</button>':'<h1>大広間</h1><p>イベントの企画から、当日の運営まで。</p>'
if(current)$('#read').onclick=details
}
render()
const modal=$('dialog')
function show(title,en,html){$('article').innerHTML='<h2>'+title+'</h2><small>'+en+'</small>'+html;modal.showModal()}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&& !modal.matches(':hover'))modal.close()}
$('#map').onclick=()=>show('館内図','Palais Lumière','<div class="plan">'+[1,2,0,3].map(n=>link(n).replace(pages[n][2],pages[n][3]||'中央')).join('')+'</div>'+link(4)+'<a href="/#sample-hp">HPの見本一覧に戻る</a>')
const ideas=[
['親子のクラフト広場','商業施設の一角で、親子が紙の花を作るワークショップ。みんなの花を大きな木に飾り、会場を一日かけて満開にします。'],
['まちを巡る宝探し','地元のお店に隠されたヒントを集め、最後に一枚の絵が完成するスタンプラリー。初めてのお店を訪ねるきっかけを作ります。'],
['会社の記念祭','社員とご家族を招き、思い出の写真やエピソードをたどるクイズ大会を開催。最後に、未来の仲間に宛てた手紙を残します。']]
let memo='',timing='',choice=''
function details(){
if(current===1)show('会社案内','About us','<p>パレ・リュミエールは、イベントの企画と運営を専門にしています。</p><p>「週末に親子で立ち寄れる場所を作りたい」「商店街の奥まで歩いてほしい」。そんなご希望から、当日のプログラムや会場の使い方を一緒に考えます。</p><p>企画書や写真がなくても大丈夫です。まずは、誰に来てほしいかをお聞かせください。</p><a data-i="2" href="services.html">イベントの企画例を見る</a><a class="cta" data-i="3" href="contact.html">イベントを相談する</a>')
if(current===2){
show('イベント企画例','Event ideas',ideas.map(([name,desc],n)=>'<details '+(n?'':'open')+'><summary>'+name+'</summary><p>'+desc+'</p><a class="cta" data-idea="'+n+'" data-i="3" href="contact.html">この企画を相談する</a></details>').join('')+'<a data-i="3" href="contact.html">ほかのイベントを相談する</a>')
document.querySelectorAll('[data-idea]').forEach(a=>a.onclick=()=>choice=ideas[a.dataset.idea][0])
}
if(current===3){
show('イベント相談','Contact','<p>会場や予算が未定でも、写真や資料がなくても大丈夫です。決まっていることだけご記入ください。</p><label>気になる企画<select><option value="">まだ決めていない・その他</option>'+ideas.map(([n])=>'<option>'+n+'</option>').join('')+'</select></label><label>開催時期<input placeholder="例　春休みの週末"></label><label>ご相談内容<textarea placeholder="例　親子で楽しめる催しで、商店街をにぎやかにしたいです。"></textarea></label><button id="copy" class="solid cta">相談文をコピー</button><div id="status" role="status">制作見本のため、送信はできません。</div>')
let t=$('textarea'),d=$('input'),s=$('select');t.value=memo;d.value=timing;s.value=choice
t.oninput=()=>memo=t.value;d.oninput=()=>timing=d.value;s.onchange=()=>choice=s.value
$('#copy').onclick=async()=>{let msg=['イベントについてのご相談','企画　'+(choice||'未定・その他'),'開催時期　'+(timing||'未定'),memo].join('\n');try{await navigator.clipboard.writeText(msg);$('#status').textContent='相談文をコピーしました。送信はされていません。'}catch{let out=document.createElement('textarea');out.value=msg;$('#status').replaceChildren(out);out.select()}}
}
}
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}}
if(!document.fullscreenEnabled)$('#full').hidden=true
document.onfullscreenchange=()=>$('#full span').textContent=document.fullscreenElement?'解除':'全画面'
function visit(i,push=true){
 modal.close()
 if(moving)finish(false)
 if(i===current)return
 const from=current,openForm=i===3&&from!==0
 cancelAnimationFrame(viewFrame)
 drag=null;moving=true
 document.body.classList.add('changing')
 $('main').inert=true
 let animations=[],timer,sequence=0
 const stops=from&&i?[0,i]:[i]
 function clear(){
  clearTimeout(timer)
  for(const animation of animations)animation.cancel()
  animations=[]
  canvas.classList.remove('active')
  $('#scene').style.visibility=''
 }
 finish=(commit=true)=>{
  if(!moving)return
  clear()
  $('#scene').replaceChildren()
  active=room(i);current=i;ambience(i)
  if(commit&&push&&location.protocol!=='file:')history.pushState({},'',pages[i][0]+'.html')
  moving=false;render();document.body.classList.remove('changing')
  $('main').inert=false;$('#skip').hidden=true
  if(commit&&openForm)details()
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish()
 $('#skip').hidden=false;$('#skip').onclick=()=>finish()
 function transition(){
  const origin=sequence?0:from,to=stops[sequence]
  const outgoing=canvas.classList.contains('active')?canvas:active
  const next=room(to)
  next.style.opacity='0'
  if(outgoing===canvas){active.style.visibility='hidden';$('#scene').style.visibility='visible'}
  const x=origin===0?([50,50,25,75,50][to]):50
  const y=origin===4?70:62
  outgoing.style.transformOrigin=x+'% '+y+'%'
  const initial=getComputedStyle(outgoing).transform
  const duration=4400
  const zoom=origin===4?3.2:origin===0?2.65:1.55
  const shift=origin===0?(50-x)*.72:0
  const exit=outgoing.animate([
   {transform:initial==='none'?'scale(1)':initial},
   {transform:'translateX('+shift+'%) scale('+zoom+')'}
  ],{duration,fill:'both',easing:'cubic-bezier(.4,0,.28,1)'})
  const enter=next.animate([{opacity:0,offset:0},{opacity:0,offset:.32},{opacity:1,offset:.83},{opacity:1,offset:1}],{duration,fill:'both',easing:'ease-in-out'})
  animations=[exit,enter]
  timer=setTimeout(()=>ambience(to),duration*.34)
  enter.onfinish=()=>{
   if(!moving||!animations.includes(enter))return
   if(++sequence===stops.length)return finish()
   clear();active.remove();active=next;active.style.opacity='1'
   timer=setTimeout(transition,450)
  }
 }
 transition()
}
document.addEventListener('click',e=>{let a=e.target.closest('a[data-i]');if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();visit(+a.dataset.i)}})
window.onpopstate=()=>visit(route(),false)
document.addEventListener('keydown',e=>{if(moving&&e.key==='Escape')finish()})
pages.forEach((p,i)=>{let img=new Image();img.src=(i===4?5:i)+'.webp'})
