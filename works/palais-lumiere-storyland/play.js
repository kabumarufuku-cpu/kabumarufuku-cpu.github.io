const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),art=document.querySelector('#figures');
const {sin,cos,PI}=Math, shapes=new Map()
function piece(d,x=0,y=0,angle=0,dx=0,dy=0){
 if(!shapes.has(d)) shapes.set(d,new Path2D(d))
 ctx.save();ctx.translate(x+dx,y+dy);ctx.rotate(angle);ctx.translate(-x,-y);ctx.clip(shapes.get(d));ctx.drawImage(art,0,0,1672,941);ctx.restore()
}
function pen(x,y,u,v,w,color){ctx.strokeStyle=color;ctx.lineCap='round';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
function balloon(t,x,y,ax,ay,dir){
 const drift=dir*(19*sin(t*1.36)+7*sin(t*2.13)),lift=6*sin(t*1.9)
 ctx.save();ctx.strokeStyle='#674625';ctx.lineWidth=1.85;ctx.beginPath();ctx.moveTo(ax,ay);
 ctx.bezierCurveTo(ax+dir*(5+sin(t)*11),ay-67,x+drift+dir*13,y+lift+46,x+drift,y+lift-2);ctx.stroke();ctx.restore()
 piece(dir===1?'M249 333C185 312 181 224 249 222C320 224 311 311 252 333L259 346L241 346Z':'M1274 388C1214 363 1213 287 1274 286C1336 285 1334 364 1278 388L1286 398L1266 399Z',x,y,drift*.004,drift,lift)
}
let startPop=-10
function fold(x,y,delay){
 const f=Math.min(1,Math.max(0,(t-startPop-delay)/.72)),a=1-f
 ctx.save()
 ctx.translate(x,y)
 ctx.transform(1,0,.16*a*a,1-2.94*a*a*a+1.94*a*a,0,0)
 ctx.translate(-x,-y)
 ctx.globalAlpha=Math.min(1,f*5)
}
function players(t){
 ctx.clearRect(0,0,1672,941);
 if(!art.naturalWidth)return;
 ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,(t-startPop-1.65)*2)); for(let [x,y,w] of [[188,663,47],[354,662,115],[841,666,229],[1334,676,58]]){
 ctx.fillStyle='#88693633';ctx.beginPath();ctx.ellipse(x,y,w,7,0,0,PI*2);ctx.fill()
 }
 ctx.restore();fold(288,666,1.75)
 // Two conversations, the balloons tied to the children's hands.
 balloon(t,249,341,218,507,1)
 piece('M172 469L201 467L208 484L232 485L247 503L222 528L243 585Q224 594 203 595L205 647L221 656L217 665L165 666L166 633L172 595L129 584L171 479ZM180 596L188 596L185 635L179 631Z')
 piece('M174 469L174 465Q137 475 120 449Q124 395 159 390Q196 379 218 397L214 401L224 421L232 422L228 429L229 437Q224 457 201 459L199 473Z',185,467,.066*sin(t*1.85))
 piece('M226 490L241 483L256 467L255 474L270 473L268 483L248 493L242 501Z',233,494,.19*sin(2.4*t))
 piece('M338 451L369 448Q417 452 442 508Q465 504 454 527L476 559L466 562L452 542Q467 590 442 619L465 665L264 664L288 646L254 632Q251 545 302 535L301 525L326 520L337 481L350 476Z')
 piece('M311 505L313 465L287 451L291 443L322 454L326 504Z')
 piece('M350 469L327 453Q292 461 286 435L278 426L291 415Q263 397 299 377Q292 349 360 360L372 355L369 365Q410 387 387 412Q429 421 397 448L370 451L364 462Z',354,455,.047*sin(t*1.85-1.4))
 ctx.restore()
 // Brass, drum and accordion. Feet and upper bodies follow different beats.
 const q=t*PI*112/30
 for(let [i,x,leg1,leg2,body] of [
 [0,690,'M665 586L686 608L660 645L674 656L671 665L633 652Z','M683 587L711 572L737 638L755 629L762 637L736 662Z','M631 591L649 553Q611 511 654 486L646 477Q627 485 628 458L621 435L651 417Q645 397 614 407Q630 367 657 380L677 415L691 429L684 442L700 454L723 456Q682 380 713 376Q756 366 775 427L748 444L733 466Q785 519 720 557L738 584L716 595L687 576L670 602ZM699 473L699 499L720 498L713 477Z'],
 [1,829,'M799 594L825 606L783 648L800 659L797 667L767 652Z','M818 603L841 584L875 645L891 636L897 644L865 668Z','M776 616L802 558Q760 548 783 515L800 497Q778 493 781 471L791 429L779 424L790 413L802 428L840 442L848 468L854 470L846 489L871 492L873 504L856 511L879 534Q920 528 914 550L912 595L862 603L868 621L838 639L817 617L799 635Z'],
 [2,982,'M948 610L972 617L956 654L968 669L930 664Z','M985 617L1015 606L1045 642L1061 629L1067 637L1037 663Z','M912 614L965 538Q921 551 935 504L968 484L948 466L933 467L942 445L932 419L947 411L922 408Q945 369 974 420Q1010 421 1017 448L1020 462L1002 477L1014 489L1059 500L1053 544L1041 565L1014 553L1050 619Q986 659 912 614Z']]){
 fold(x,666,1.48+i*.104)
 const p=q+i*.62,b=sin(p),lift=2.6*(1-cos(2*p));
 piece(leg1,x,601,.114*b);piece(leg2,x,601,-.114*b);
 piece(body,x,601,.032*b,0,-lift);
 if(i===1){
 for(let [u,v,phase] of [[837,545,p],[875,501,p+PI]]){
 const tipX=u+31+11*cos(phase),tipY=v-43-12*sin(phase)-lift;
 pen(u,v-lift,tipX,tipY,3.6,'#54371f');ctx.fillStyle='#e0ab53';ctx.beginPath();ctx.arc(tipX,tipY,6,0,PI*2);ctx.fill()
 }}
 ctx.restore()
 }
 fold(1334,680,1.9);balloon(t+2,1275,394,1276,568,-1)
 // The hand and the letter pivot together around the child's shoulder.
 piece('M1276 597L1302 551L1282 573L1274 576L1269 564L1280 554L1315 502L1340 490L1367 491L1379 603L1346 609L1338 661L1355 675L1342 683L1318 674L1325 609L1312 656L1305 678L1283 666L1303 605Z')
 piece('M1315 506L1321 499Q1264 502 1277 458Q1295 415 1346 431L1344 435L1358 452L1367 455L1360 461L1366 469Q1360 489 1341 491L1337 506Z',1323,497,.055*sin(2*t+.9))
 piece('M1325 505L1375 468L1398 455L1413 439L1447 439L1432 466L1404 463L1391 477L1399 482L1354 525L1332 532Z',1333,517,.052*sin(2*t))
 ctx.restore();
 const elapsed=t-startPop;
 if(elapsed>1.55&&elapsed<4.4){
 for(let j=0;j<42;j++){
 const f=(elapsed-1.55-(j%7)*.073)/2.35;
 if(f<0||f>1)continue;
 const x=835+(j%2?1:-1)*(85+(j*131%640))*f+18*sin(j+f*11);
 const y=520-(320+j*71%340)*4*f*(1-f)+270*f;
 ctx.save();ctx.translate(x,y);ctx.rotate(j+f*9);
 ctx.globalAlpha=Math.min(1,f*9,(1-f)*4)*.92;
 ctx.fillStyle=['#c84222','#f7b22d','#487566','#ffe9b4','#b77347'][j%5];
 ctx.fillRect(-5,-8,10*cos(f*15+j),15);ctx.restore()
 }}
 if(elapsed<2.16)return;
 for(let n=0;n<3;n++){
 ctx.save();let f=(t*.33+n/3)%1;ctx.globalAlpha=.82*sin(PI*f);
 ctx.translate(856+56*n+17*sin(6*f),436-f*120);ctx.rotate(.21*sin(t+n));ctx.fillStyle='#604326';ctx.font='31px Georgia';ctx.fillText(n===1?'♫':'♪',0,0);ctx.restore()
 }
}
const get=s=>document.querySelector(s),view=get('#view'),land=get('#land'),song=get('audio'),music=get('#music'),pause=get('#pause'),body=document.body;
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),names=['about','events','contact'],centers=[.17,.5,.83],titles=['会社案内','企画運営','イベント相談'];
let t=0,last=0,frame,freeze=reduced.matches,page='',timer,previous=1;
function tick(now){
 if(last)t+=Math.min(.07,(now-last)/1000);
 last=now;players(t);
 if(!freeze&&page!=='cover'&&!document.hidden)frame=requestAnimationFrame(tick)
}
function refresh(){cancelAnimationFrame(frame);last=0;pause.textContent=freeze?'動きを再生':'動きを止める';tick(performance.now())}
art.onload=refresh;pause.onclick=()=>{freeze=!freeze;startPop=-10;body.classList.remove('opening');refresh()};document.onvisibilitychange=refresh;
function point(i,smooth=false){
 const extra=land.offsetHeight-view.clientHeight;
 view.scrollTo({left:centers[i]*land.offsetWidth-view.clientWidth/2,top:Math.max(0,Math.min(extra,land.offsetHeight*.55-innerHeight*.5)),behavior:smooth&&!reduced.matches?'smooth':'instant'})
}
function sides(){
 let pos=(view.scrollLeft+innerWidth/2)/land.offsetWidth;
 for(let [b,n] of [[get('#left'),pos<.32?1:0],[get('#right'),pos>.68?1:2]]){
 b.textContent=b.id==='left'?'‹ '+titles[n]:titles[n]+' ›';b.onclick=()=>point(n,true)
 }
}
view.onscroll=sides;
function focusScene(i){
 const mobile=matchMedia('(orientation:portrait)').matches||innerWidth<=850;
 const z=mobile?1:1.23,w=land.offsetWidth,h=land.offsetHeight;
 const fit=(v,max)=>Math.max(0,Math.min(v,max));
 const x=fit(centers[i]*w*z-innerWidth*(mobile?.5:i===2?.735:.265),w*z-innerWidth);
 const y=mobile&&innerHeight>innerWidth?h*.205:fit(h*z*.536-innerHeight*.5,h*z-innerHeight);
 land.style.transformOrigin='0 0';
 land.style.transform='translate('+(view.scrollLeft-x)+'px,'+(view.scrollTop-y)+'px) scale('+z+')';
 view.style.overflow='hidden'
}
function route(e){
 clearTimeout(timer);const old=page;page=location.hash.slice(1);
 let i=names.indexOf(page);if(i<0&&page!=='world')page='cover';
 let reading=i>=0,anim=e&&!reduced.matches&&!freeze;
 body.classList.toggle('entered',page!=='cover');body.classList.toggle('reading',reading);
 body.classList.toggle('opening',!!(anim&&page==='world'&&old==='cover'));
 startPop=body.classList.contains('opening')?t:-10;
 get('#cover').inert=page!=='cover';view.inert=page!=='world';
 get('#home').href=reading?'#world':'#cover';get('#home').textContent=reading?'← 広場へ':'← 表紙へ';
 document.querySelectorAll('section').forEach(s=>s.hidden=true);
 land.style.transition=anim?'transform 1s cubic-bezier(.33,.05,.19,1)':'none';
 if(reading){
 previous=i;focusScene(i);
 timer=setTimeout(()=>{let s=get('#'+page);s.hidden=false;s.scrollTop=0;s.querySelector('.close').focus({preventScroll:true})},anim?660:0)
 }else{
 view.style.overflow='auto';land.style.transform='none';
 if(!old||old==='cover'||page==='cover')point(1);else if(names.includes(old))point(previous);
 sides()
 }
 document.title=(reading?titles[i]:page==='world'?'お祭りの広場':'イベント企画・運営')+'｜Palais Lumière';refresh()
}
window.onhashchange=route;route();
window.onresize=()=>{if(names.includes(page))focusScene(previous);else point(1);sides()};
window.onkeydown=e=>{if(e.target.tagName==='TEXTAREA')return;if(e.key==='Escape')location.hash=page==='world'?'cover':'world';if(page==='world'&&e.key==='ArrowLeft')get('#left').click();if(page==='world'&&e.key==='ArrowRight')get('#right').click()}
song.volume=.17;
music.onclick=async()=>{if(song.paused){try{await song.play()}catch{music.textContent='再生できません';return}}else song.pause();music.textContent=song.paused?'♫ 音楽を聴く':'Ⅱ 音楽を止める';music.setAttribute('aria-pressed',String(!song.paused))};
get('#copy').onclick=async()=>{let field=get('textarea'),ok=true;try{await navigator.clipboard.writeText(field.value)}catch{field.select();ok=document.execCommand('copy')}get('output').textContent=ok?'コピーしました。まだ送信されていません。':'相談文を選択してコピーしてください。'};
