const get=s=>document.querySelector(s),song=get('audio'),music=get('#music');
song.volume=.17;
music.onclick=async()=>{if(song.paused){try{await song.play()}catch{music.textContent='再生できません';return}}else song.pause();music.textContent=song.paused?'♫ 音楽を聴く':'Ⅱ 音楽を止める';music.setAttribute('aria-pressed',String(!song.paused))};
get('#copy').onclick=async()=>{let field=get('textarea'),ok=true;try{await navigator.clipboard.writeText(field.value)}catch{field.select();ok=document.execCommand('copy')}get('output').textContent=ok?'コピーしました。まだ送信されていません。':'相談文を選択してコピーしてください。'};
const body=document.body,book=get('main'),pages=[null,...book.children],urls=['index','contents','about','events','contact'].map(x=>x+'.html'),labels=['表紙','広場','会社案内','企画運営','イベント相談']
let current=+body.dataset.start,anim,finish=()=>{}
const hand=document.createElement('div')
hand.id='little-hand';hand.setAttribute('aria-hidden','true')
hand.innerHTML=`<svg viewBox="0 0 120 760" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="skin" x2=".85" y2="1"><stop stop-color="#ffedcf"/><stop offset="1" stop-color="#efb387"/></linearGradient>
<linearGradient id="coat"><stop stop-color="#bb7421"/><stop offset=".3" stop-color="#e4a337"/><stop offset="1" stop-color="#f3bd53"/></linearGradient>
<filter id="chalk"><feTurbulence type="fractalNoise" baseFrequency=".49" numOctaves="3" result="grain"/><feComposite in="grain" in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="soft-light"/></filter>
</defs>
<g stroke="#885531" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" filter="url(#chalk)">
<path fill="url(#skin)" d="M47 99Q47 84 36 77Q27 71 18 62Q9 50 16 47Q21 44 30 54L24 30Q21 19 28 18Q34 17 37 35L36 18Q35 7 42 7Q49 6 49 28L50 21Q52 13 58 17Q62 19 61 38Q65 24 71 30Q75 34 71 56Q71 66 63 79L71 93Z"/>
<path fill="none" stroke="#bd8053" d="M37 35l2 10M49 28l1 14M61 38l-1 8M30 54q8 0 12 10"/>
<path d="M37 85Q32 77 42 79Q44 73 50 76Q53 70 59 73Q66 66 69 75L74 87L43 99Z" fill="#fff4d7"/>
<path fill="url(#coat)" d="M38 88Q57 83 72 74L79 92Q94 132 95 175L114 337L118 760H32L38 337Q35 228 42 174Q36 126 42 102Z"/>
<path fill="none" d="M42 102Q62 99 79 92M48 107l4 18M73 100l6 13"/>
<circle cx="67" cy="86" r="3" fill="#fff1cc"/>
</g></svg>`
function turnHand(leaf,full,forward,duration){
 hand.remove();document.body.append(hand);hand.style.opacity="0"
 const sign=forward?1:-1
 let raf
 function move(){
 const p=anim.effect.getComputedTiming().progress??0
 const r=book.getBoundingClientRect(),a=p*Math.PI,w=r.width*(full?.5:1)
 const depth=Math.max(1900,innerWidth*1.6),scale=depth/(depth-book.offsetWidth*(full?.5:1)*Math.sin(a))
 const x=full?r.left+w+w*Math.cos(a)*scale:r.left+w*.5+(w*Math.cos(a)-w*.5)*scale
 const y=r.top+r.height*(.5+.30*scale)-18*Math.sin(a)
 hand.style.left=Math.min(innerWidth-40,Math.max(40,x))+'px'
 hand.style.top=y+'px'
 hand.style.transform='translate(-37%,-6.7%) scaleX('+sign+') rotate('+(-9+14*Math.cos(a)*sign)+'deg)'
 raf=requestAnimationFrame(move)
 }
 move()
 const slide=hand.animate([{opacity:0,offset:0},{opacity:0,offset:.16},{opacity:1,offset:.25},{opacity:1,offset:.68},{opacity:0,offset:.79},{opacity:0}],{duration,fill:"both"})
 const sleeve=hand.firstChild.animate([{transform:'translateY(70%)',opacity:0,offset:.16},{transform:'none',opacity:1,offset:.265},{transform:'none',opacity:1,offset:.685},{transform:'translateY(70%)',opacity:0,offset:.79}],{duration,easing:'linear',fill:'both'})
 return ()=>{cancelAnimationFrame(raf);slide.cancel();sleeve.cancel();hand.remove()}
}
function appear(page,delay){
 const items=page.querySelectorAll('.copy>div> :is(small,h1,p,textarea,.actions,.btn),nav a,dt,dd')
 items.forEach((el,j)=>{
 el.getAnimations().forEach(a=>a.cancel())
 el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:800,delay:delay+Math.min(5,j)*78,easing:'cubic-bezier(.18,.62,.27,1)',fill:'backwards'})
 })
}

function draw(i,initial=false){
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 finish()
 const old=current,from=pages[old],to=pages[i||1],forward=i>old
 current=i
 const motion=!initial&&!matchMedia('(prefers-reduced-motion:reduce)').matches
 body.classList.toggle('entered',!!i);body.classList.toggle('opening',!!(motion&&!old&&i))
 get('#cover').inert=!!i; book.inert=get('footer').inert=!i
 document.title=(i?labels[i]:'イベント企画・運営')+'｜Palais Lumière'
 const n=i===4?1:i+1,p=Math.max(i-1,0)
 get('#prev').href=urls[p];get('#prev').textContent='← '+labels[p]
 get('#next').href=urls[n];get('#next').textContent=labels[n]+' →'
 get('footer span').textContent='0'+i+' / 04'
 pages.slice(1).forEach(a=>a.hidden=a!==to)
 to.scrollTop=to.lastElementChild.scrollTop=0

 if(!initial)(i?book:get('.entry')).focus({preventScroll:true})
 if(!motion||!old||!i||i===old)return
 from.hidden=false;from.inert=true
 const wide=innerWidth>760
 const left=forward?from:to,right=forward?to:from
 const leaf=document.createElement('div')
 leaf.className='leaf';leaf.inert=true
 const front=left.cloneNode(true)
 const back=right.cloneNode(true)
 front.hidden=false
 const recto=document.createElement('div'),verso=document.createElement('div')
 recto.append(front);verso.append(back);leaf.append(recto,verso)
 for(const [dst,src] of [[front,left],[back,right]]){const cv=dst.querySelector("canvas");if(cv)cv.getContext("2d").drawImage(src.querySelector("canvas"),0,0)}
 leaf.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 body.classList.add('turning')
 book.append(leaf)
 for(const [dst,src] of [[front,left],[back,right]]){
 const original=src.querySelector('.pet').getAnimations({subtree:true})
 dst.querySelector('.pet').getAnimations({subtree:true}).forEach((a,n)=>{a.currentTime=original[n]?.currentTime||0})
 }
 if(wide){
 left.style.clipPath='inset(0 50% 0 0)';right.style.clipPath='inset(0 0 0 50%)'
 front.classList.add('front-half');back.classList.add('back-half')
 }else{
 left.style.visibility='hidden'
 back.replaceChildren()
 back.className='endpaper'
 back.removeAttribute('data-page')
 back.innerHTML='<span>✧</span><em>Palais Lumière</em><span>✧</span>'
 front.scrollTop=left.scrollTop
 }
 const zoom=wide?Math.min(.78,1.65*innerHeight/innerWidth):.445
 const far='translateX('+(wide?0:zoom*50)+'%) scale('+zoom+')'
 const camera=book.animate([{transform:'none',easing:'cubic-bezier(.36,0,.25,1)'},{transform:far,offset:.255},{transform:far,offset:.695,easing:'cubic-bezier(.47,0,.19,1)'},{transform:'none'}],{duration:2000,fill:'both'})
 anim=leaf.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],{duration:840,delay:530,endDelay:630,fill:"both",direction:forward?'normal':'reverse',easing:'cubic-bezier(.44,.03,.22,1)'})
 const clearHand=turnHand(leaf,wide,forward,2000)
 finish=()=>{clearHand();camera.cancel();body.classList.remove('turning');anim.onfinish=null;anim.cancel();leaf.remove();from.hidden=true;from.inert=false;from.removeAttribute('style');to.removeAttribute('style');finish=()=>{}}
 anim.onfinish=finish
}
function go(i){
 if(i<0||i>4||i===current)return
 try{history.pushState(null,'',urls[i])}catch{location.hash=urls[i];return}
 draw(i)
}
function locate(){const i=urls.indexOf(location.hash.slice(1)||location.pathname.split('/').pop());if(current!==Math.max(0,i))draw(Math.max(0,i))}
onpopstate=onhashchange=locate
document.onclick=e=>{let a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let i=urls.indexOf(a.getAttribute('href'));if(i>=0){e.preventDefault();go(i)}}
onkeydown=e=>{if(get("dialog[open]"))return;if(e.target.tagName==='TEXTAREA')return;if(e.key==='ArrowRight')go(current+1);if(e.key==='ArrowLeft')go(current-1);if(e.key==='Escape')go(current>1?1:0)}
let touch
book.ontouchstart=e=>touch=e.target.closest('dialog')?null:e.touches[0]
book.ontouchend=e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>Math.max(55,Math.abs(dy)*2))go(current+(dx<0?1:-1))}

pages.slice(1).forEach((page,k)=>{
 const panel=page.querySelector('.copy'),art=page.querySelector('.art')
 if(!k){
 panel.querySelector('h1').remove();panel.querySelector('small').remove()
 panel.querySelectorAll('nav a').forEach((a,i)=>a.textContent=labels[i+2])
 panel.className='maplinks'
 art.onclick=e=>{const r=art.querySelector(".print").getBoundingClientRect(),x=(e.clientX-r.left)/r.width;go(x<.31?2:x>.69?4:3)}
 return
 }
 const btn=document.createElement('button'),dialog=document.createElement('dialog'),close=document.createElement('button')
 btn.className='reveal';btn.textContent=labels[k+1]+'　＋'
 close.className='dismiss';close.textContent='閉じる　×'
 dialog.setAttribute('aria-label',labels[k+1])
 dialog.append(close,panel);page.append(btn,dialog)
 btn.onclick=art.onclick=()=>{if(body.classList.contains('turning'))return;dialog.showModal();dialog.scrollTop=0;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)appear(dialog,70)}
 close.onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
})
draw(current,true);locate()
