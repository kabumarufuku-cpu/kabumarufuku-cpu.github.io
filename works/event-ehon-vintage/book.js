(()=>{
const main=q('main'),body=document.body,book=document.createElement('div'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width: 740px)');
book.className='binding';main.before(book);
const pages=[],original=[],names=[],controls=q('.controls'),index=q('#index');
let at=0,reading=false,turning=null;
const pic=(name,cls='plate')=>'<img class="'+cls+'" src="img/'+name+'.webp" alt="">';
function page(id,left,right,title){
 const sheet=document.createElement('section');
 sheet.className='spread chapter-'+id;sheet.dataset.key=id;sheet.tabIndex=-1;
 title=title||q('#'+id+' h2').textContent;
 sheet.setAttribute('aria-label',title);names.push(title);
 for(const group of [left,right]){
  const leaf=document.createElement('div');leaf.className='leaf';sheet.append(leaf);
  for(let item of group){
   if(typeof item==='string'&&item.startsWith('<'))leaf.insertAdjacentHTML('beforeend',item);
   else {let node=typeof item==='string'?q(item):item;const marker=document.createComment('place');node.before(marker);original.push({node,marker,leaf});leaf.append(node)}
  }
 }
 pages.push(sheet);book.append(sheet);
}
const scene='<div class="stage" role="img" aria-label="花の咲く広場に、風船と旗、赤いテントが立ち上がります">'+['sky','canvas','pennant','balloons','meadow'].map(c=>'<div class="layer '+c+'">'+pic('fair','')+'</div>').join('')+'</div>';
const peek=(n,img)=>'<button class="peek" data-to="'+n+'" aria-label="切り抜き窓から次のページへ">'+pic(img,'')+'<span>めくる →</span></button>';
const lines=main.querySelectorAll('.line');
page('top',['.copy','.cta','<button class="giftTab" data-to="9">✧　LINEの贈りもの</button>'],[scene,peek(1,'shop')],'はじまり');
page('next',['.ticket>div:first-child','<div class="booth">'+pic('decor','garland')+pic('shop','stall')+'</div>'],['.ticket>div:last-child','.paths']);
page('vendor',['#vendor .en','#vendor h2','#vendor>p','.columns>div:first-child'],['.columns>div:last-child','#vendor>.btn',peek(3,'case')]);
page('about',['#about>div'],['#about>img']);
page('service',['#service .en','#service h2','#service>p',pic('plan')],[...main.querySelectorAll('article'),'#service>.more']);
page('events',['#events .en','#events h2',pic('fair')],['#events .three']);
page('flow',['#flow .en','#flow h2',pic('case')],['#flow ol']);
page('faq',['#faq .en','#faq h2','#faq>p',pic('decor')],[...main.querySelectorAll('#faq details')]);
page('posts',['#posts .en','#posts h2','#posts>p',pic('shop')],['.feed','#posts>.more']);
page('bonus',['<div class="en">A little gift</div><h2>公式LINE 友だち追加特典</h2>',pic('decor'),'<button class="unseal" aria-expanded="false">封をひらく　✉</button>'],[lines[0]],'LINE特典');
page('contact',['#contact .en','#contact h2','#contact>p',lines[1],'.social'],['form']);
const gift=pages[9],unwrap=gift.querySelector('.unseal');
gift.classList.add('sealed');
unwrap.onclick=()=>{let open=!gift.classList.toggle('sealed');unwrap.setAttribute('aria-expanded',open);unwrap.textContent=open?'封をとじる':'封をひらく　✉'};
for(let i=0;i<pages.length;i++){
 const a=document.createElement('button');a.textContent=String(i+1).padStart(2,'0')+'　'+names[i];a.dataset.to=i;index.append(a)
}
function contents(show){index.hidden=!show;q('#toc').setAttribute('aria-expanded',show);if(show)index.children[at].focus()}
function refresh(){
 pages.forEach((s,i)=>{s.hidden=i!==at;index.children[i].setAttribute('aria-current',i===at?'page':'false')});
 q('#count').textContent=(at+1)+' ／ '+pages.length+' ページ';q('#prev').disabled=!at;q('#forward').disabled=at===pages.length-1;
}
function mode(on){
 if(reading===on)return;
 if(on&&scrollY>100){let near=[...main.querySelectorAll('section[id]')].filter(n=>n.getBoundingClientRect().top<innerHeight*.45).pop();at=near?pages.findIndex(s=>s.dataset.key===near.id):0}
 reading=on;contents(false);body.classList.toggle('reading',on);
 original.forEach(({node,marker,leaf})=>on?leaf.append(node):marker.after(node));
 if(on)original.forEach(({node,marker,leaf})=>{if(node._slot)node._slot.after(node)});
 main.hidden=on;book.hidden=controls.hidden=!on;
 q('#read').setAttribute('aria-pressed',on);q('#plain').setAttribute('aria-pressed',!on);
 refresh();if(on||!at)window.scrollTo({top:0,behavior:'instant'});else (pages[at]===gift?lines[0]:q('#'+pages[at].dataset.key)).scrollIntoView({behavior:'instant'})
}
original.forEach(({node})=>{node._slot=document.createComment('leaf');node.before(node._slot)});
function go(n){
 if(!reading||n<0||n>=pages.length)return;
 contents(false);toggle(false);
 if(turning){turning.remove();turning=null}
 const old=pages[at],incoming=pages[n],back=n<at;
 const y=book.getBoundingClientRect().top;if(y<0)window.scrollTo({top:0,behavior:'instant'});
 if(n!==at&&!reduce.matches){
  let fx=document.createElement('div');fx.className='fx'+(back?' reverse':'');fx.inert=true;fx.setAttribute('aria-hidden','true');
  const clone=(el,cls)=>{let c=el.cloneNode(true);c.hidden=false;c.removeAttribute('id');c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));c.classList.add(cls);return c};
  const flap=document.createElement('div');flap.className='flap';
  const front=clone(old,'recto'),rear=clone(incoming,'verso');
  if(!mobile.matches)fx.append(clone(old,'still'));
  flap.append(front,rear);fx.append(flap);book.append(fx);turning=fx;
  setTimeout(()=>{fx.remove();if(turning===fx)turning=null},920)
 }
 incoming.classList.toggle("opening",!!turning);at=n;refresh();incoming.focus({preventScroll:true});
 if(reduce.matches)incoming.animate([{opacity:.4},{opacity:1}],{duration:140})
}
document.addEventListener('click',e=>{
 if(!reading)return;
 let b=e.target.closest('[data-to]'),a=e.target.closest('a[href^="#"]');
 if(b){go(+b.dataset.to);return}
 if(a&&a.hash){let i=pages.findIndex(s=>s.dataset.key===a.hash.slice(1));if(i>=0){e.preventDefault();go(i)}return}
 if(!book.contains(e.target)||e.target.closest('a,button,input,summary,textarea,label,select'))return;
 let r=book.getBoundingClientRect(),edge=mobile.matches?24:38;
 if(e.clientX<r.left+edge)go(at-1);else if(e.clientX>r.right-edge)go(at+1)
});
q('#prev').onclick=()=>go(at-1);q('#forward').onclick=()=>go(at+1);q('#toc').onclick=()=>contents(index.hidden);
q('#read').onclick=()=>mode(true);q('#plain').onclick=()=>mode(false);
document.addEventListener('keydown',e=>{
 if(!reading||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('input,select,textarea'))return;
 if(e.key==='Escape'){contents(false);q('#toc').focus()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(at+(e.key==='ArrowLeft'?-1:1))}
});
let start;
book.addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('input,textarea,select')?e.touches[0]:null},{passive:true});
book.addEventListener('touchend',e=>{if(!start)return;let t=e.changedTouches[0],dx=t.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-start.clientY)*1.6)go(at+(dx<0?1:-1));start=null},{passive:true});
mode(true);
})();
