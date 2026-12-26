const c=document.querySelector('canvas'),g=c.getContext('2d'),{sin,cos,PI}=Math;
const ink='#583e2d',skin='#efb27c',ivory='#fff0c9',red='#aa462c',blue='#275b59';
function oval(x,y,a,b,col,r=0){g.beginPath();g.ellipse(x,y,a,b,r,0,PI*2);g.fillStyle=col;g.fill()}
function line(col,w,...pts){g.beginPath();g.moveTo(...pts[0]);for(let p of pts.slice(1))p.length==4?g.quadraticCurveTo(...p):g.lineTo(...p);g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.stroke()}
function shape(col,d){g.fillStyle=col;g.fill(new Path2D(d))}
const kids=[
 [659,735,[[650,679,0,'M645 678L658 675L656 668Q635 668 650 657Q642 636 676 628L691 638Q712 637 691 650L694 662L690 665L689 676L683 676L681 681L696 688L705 710L700 717L680 732L636 727L632 718L642 705L633 709L627 696Z'],
 [633,698,1,'M634 693L621 701L610 721L604 726L606 735L616 729L631 709L639 701Z'],[697,711,-1,'M686 715L700 708L710 727L724 741L721 753L711 753L706 741Z'],
 [641,744,-1,'M635 727L653 732L649 780Q646 796 617 792L605 813Q588 815 602 789L609 777L629 776Z'],
 [662,742,1,'M647 731L678 731L669 779L645 824L642 840Q648 863 629 854L625 832L648 779Z']]],
 [938,714,[[927,670,0,'M914 666Q889 658 913 645Q907 632 927 619Q946 606 960 623L968 617L964 636L958 638L963 648L959 658L950 661L949 664L960 665L969 680L954 689L947 682L949 699Q962 723 984 740Q991 765 947 769Q908 773 881 755Q859 735 888 728L918 701L920 687L910 687L906 676Z'],
 [914,678,1,'M915 672Q876 682 873 685L856 680L853 689L865 695L913 685Z'],[957,676,-1,'M953 683L963 676L984 701L1001 705L999 716L987 712L972 700Z'],
 [926,747,1,'M919 749L938 750L916 794L914 811L904 813L901 806L913 779Z'],[948,749,-1,'M935 748L956 747L942 796L939 818L931 825L927 816L937 777Z']]],
 [1081,726,[[1074,677,0,'M1058 668L1047 670L1040 658L1044 650Q1016 630 1061 626Q1097 637 1076 661L1074 667Q1107 671 1111 696L1096 700L1102 711L1062 730L1056 700L1039 698L1046 676Z'],
 [1049,697,1,'M1047 695L1057 700L1042 720L1031 737L1020 737L1018 729L1030 722Z'],[1104,693,-1,'M1098 696L1110 689L1122 724L1119 734L1112 733Z'],
 [1074,726,-1,'M1061 715L1084 709L1080 766L1100 814L1094 829L1078 830L1085 814L1067 777L1057 758Z'],
 [1091,723,1,'M1079 710L1103 706L1107 757L1128 784L1124 802L1115 800L1107 781L1086 772Z']]]
];
for(const kid of kids)for(const part of kid[2])part[3]=new Path2D(part[3]);
function paint(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1672,941);
 const im=sheet('plaza');if(!im.naturalWidth){im.onload=()=>paint(time);return}
 const scale=Math.max(.53,Math.min(1,innerWidth/innerHeight*1.50));
 g.translate(836,747);g.scale(scale,scale);g.translate(-860,-747);
 for(let j=0;j<3;j++){
 const [x,y,parts]=kids[j],q=t*(4+j*.3)+j*2.2,step=sin(q),skip=Math.max(0,Math.sin(q*.5)),jump=skip*skip*(j===1?15:9);
 let dx=sin(t*1.12+j)*[17,23,15][j],dy=3*cos(q)-jump;
 g.save();g.translate(x+dx,[850,815,826][j]);g.scale(1,.14);oval(-17,0,55-jump*.6,38,'#59361747');g.restore();
 g.save();g.translate(x+dx,y+dy);g.rotate(.032*sin(q*.5));g.translate(-x,-y);
 for(let n of [4,3,1,2,0]){
 const [px,py,dir,path]=parts[n];g.save();g.translate(px,py);g.rotate(dir*step*(n>2?.12:.18));g.translate(-px,-py);
 g.clip(path);g.drawImage(im,0,0);g.restore()
 }
 g.restore()
 }
 let f=(t*.88)%1,h=4*f*(1-f)*47,x=824+63*sin(t*1.33);
 oval(x-6,790,24-h*.15,5,'#55332560');
 g.save();g.translate(x,769-h);g.rotate(sin(t*1.33)*3);g.beginPath();g.arc(0,0,20.5,0,2*PI);g.clip();g.drawImage(im,-831,-769);g.restore();
 summerSky(t);
}
const pause=document.querySelector('.pause'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let stopped=motion.matches,time=0,last=0,raf;
function frame(now){if(last)time+=Math.min(.05,(now-last)/1000);last=now;paint(time);raf=requestAnimationFrame(frame)}
function sync(){cancelAnimationFrame(raf);last=0;pause.textContent=stopped?'動きを再生':'動きを止める';paint(time);if(!stopped&&document.body.dataset.page==='world'&&!document.hidden)raf=requestAnimationFrame(frame)}
pause.onclick=()=>{stopped=!stopped;sync()};document.addEventListener('visibilitychange',sync);sync()

const $=s=>document.querySelector(s),body=document.body,player=$('audio'),sound=$('.sound'),walk=$('.walk'),pan=$('.pan'),back=$('.back'),art=$('.art');
let music=true,previous='',timer;
player.volume=.23;
function play(){
 if(!music||document.hidden||body.dataset.page==='top'){player.pause();return}
 player.play().catch(()=>{if(player.paused&&music&&body.dataset.page!=='top')sound.textContent='♫ 音楽を再生'})
}
sound.onclick=()=>{
 music=player.paused&&body.dataset.page!=='top'?true:!music;
 sound.textContent=music?'♫ 音楽 ON':'♫ 音楽 OFF';
 play()
}
$('.enter').onclick=()=>{if(music){player.volume=.14;player.play().catch(()=>{})}}
document.addEventListener('visibilitychange',play)
const xs={company:.178,contact:.503,service:.844,world:.5};
function point(p,behavior='instant'){
 walk.scrollTo({left:pan.offsetWidth*xs[p]-innerWidth/2,top:(pan.offsetHeight-innerHeight)*.83,behavior})
}
function directions(){
 const x=(walk.scrollLeft+innerWidth/2)/pan.offsetWidth;
 for(let [s,p] of [['.left',x<.35?'contact':'company'],['.right',x>.66?'contact':'service']]){
 const b=$(s);b.dataset.target=p;b.textContent=(s==='.left'?'‹ ':'')+({company:'会社案内',contact:'イベント相談',service:'企画運営'})[p]+(s==='.right'?' ›':'')
 }
}
for(let b of document.querySelectorAll('.direction button'))b.onclick=()=>point(b.dataset.target,motion.matches?'instant':'smooth')
walk.onscroll=directions;
function route(){
 let page=location.hash.slice(1);if(!Object.hasOwn(xs,page))page='top'
 const room=page!=='top'&&page!=='world',from=previous;
 clearTimeout(cueTimer);if(page!=="world"||from!=="top")hush();clearTimeout(timer);pan.getAnimations().forEach(a=>a.cancel());
 const animate=from&&!motion.matches&&!stopped;
 body.dataset.page=page;
 body.classList.toggle('inside',page!=='top');
 body.classList.toggle('room',room);
 body.classList.toggle('walking',!!animate);
 $('.book').inert=page!=='top';walk.inert=page!=='world';
 back.href=room?'#world':'#top';back.textContent=room?'← 広場へ':'← 入口へ';
 document.querySelectorAll('.letter').forEach(a=>a.hidden=true);
 if(page!=='top'){
 const target=room?page:from in xs?from:'world';
 point(target);directions();
 pan.style.transformOrigin=xs[target]*100+'% 43%';
 if(animate){
 let frames=Array.from({length:13},(_,i)=>{
 let t=i/12,k=room?t:1-t;
 return {transform:'translate('+Math.sin(i*Math.PI/2)*.32+'vw,'+(i%2)*.8+'vh) scale('+(1+k*(room||from!=='top'?1.1:-.34))+')'}
 });
 pan.animate(frames,{duration:1500,easing:'ease-in-out',fill:'forwards'})
 }
 }
 let letter=$('[data-place="'+page+'"]');
 document.title=(letter?letter.querySelector('h1').textContent:page==='world'?'お祭りの広場':'イベント企画・運営')+'｜Palais Lumière';
 timer=setTimeout(()=>{
 body.classList.remove('walking');walk.inert=page!=='world';
 if(letter){activeInfo=letter;body.classList.add('reading');letter.hidden=false;letter.scrollTop=0;letter.focus({preventScroll:true});player.volume=.12}
 
 },animate?room?2050:1650:0)
 closeInfo();previous=page;sync();
 if(room)choose(page);else{cancelAnimationFrame(actorFrame);track('Parade.mp3');player.volume=.24;play()}
}
pause.addEventListener('click',()=>body.classList.toggle('still',stopped))
window.onresize=()=>{if(previous==='world'){point('world');directions()}}
const categories=['contact','company','service'],sheets=['stage','games','food'],labels=['サーカス','空中曲芸','オーケストラ','金魚すくい','射的','祭りくじ','串焼き','たこ焼き','フルーツタルト'];
const actor=$('#live').getContext('2d');
let cueTimer;let current=0,actorFrame,activeInfo;
function track(file){
 if(player.getAttribute('src')!==file){player.src=file;player.load()}
}
function choose(page){
 const cat=categories.indexOf(page),pick=Math.floor(Math.random()*3);
 current=cat*3+pick;
 const focus=[20,20,15,26,14,45,31,25,28][current];
 art.style.backgroundImage='url('+sheets[cat]+'.webp)';
 art.style.backgroundPosition=focus+'% '+pick*50+'%';
 art.style.setProperty('--fx',focus+'%');art.style.setProperty('--fy',pick*50+'%');
 art.setAttribute('role','img');art.setAttribute('aria-label',labels[current]);
  
 clearTimeout(cueTimer);hush();cueTimer=setTimeout(()=>callOut('call'+current),body.classList.contains('walking')?1800:50);track('tune'+current+'.mp3');player.volume=.22;play();runActor()
}

for(let a of document.querySelectorAll('.pan a'))a.addEventListener('click',()=>{if(music)player.play().catch(()=>{})})
function closeInfo(){
 if(activeInfo)activeInfo.hidden=true;activeInfo=null;body.classList.remove('reading');player.volume=.22
}
for(let a of document.querySelectorAll('[data-info]'))a.onclick=e=>{
 e.preventDefault();if(a.dataset.info!==previous){location.hash=a.dataset.info;return}const target=$('[data-place="'+a.dataset.info+'"]'),same=target===activeInfo;
 closeInfo();if(same)return;
 activeInfo=target;target.hidden=false;target.scrollTop=0;target.focus({preventScroll:true});body.classList.add('reading');player.volume=.11
}
for(let panel of document.querySelectorAll('.letter')){
 const close=document.createElement('button');close.textContent='× 閉じる';close.className='dismiss';close.onclick=closeInfo;panel.prepend(close)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(activeInfo)closeInfo();else if(body.classList.contains('room'))location.hash='world'}})
let elapsed=0,stamp=0;
function runActor(){
 cancelAnimationFrame(actorFrame);stamp=0;
 if(!body.classList.contains('room'))return;
 function tick(now){
 if(stamp)elapsed+=Math.min(.05,(now-stamp)/1000);stamp=now;drawCast(elapsed,current);
 if(!stopped&&!document.hidden)actorFrame=requestAnimationFrame(tick)
 }
 tick(performance.now())
}
pause.addEventListener('click',runActor);document.addEventListener('visibilitychange',runActor);
let greetingStart=-20;const welcome=$('.enter');
const shout=document.createElement('div');
shout.className='greeting';shout.hidden=true;document.body.append(shout);
let hideShout;
const calls=['さあ、サーカスだよ！','上を見て！','拍手をどうぞ！','金魚すくい、やってみる？','やってくかい？','くじを引いてみて！','いらっしゃい！','いらっしゃい！ たこ焼きだよ！','いらっしゃい！ タルトはいかが？'];
function hush(){shout.hidden=true;greetingStart=-20;player.volume=.23}
function callOut(name){
 hush();clearTimeout(hideShout);
 shout.textContent=name==='intro'?'ようこそ！':calls[current];
 shout.hidden=false;hideShout=setTimeout(()=>shout.hidden=true,name==='intro'?1450:3100);
 greetingStart=elapsed;
}
welcome.addEventListener('click',()=>callOut('intro'))

document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()})

window.onhashchange=route;route();
const sun=document.createElement('div');
sun.className='sunrise';sun.setAttribute('aria-hidden','true');body.append(sun);
welcome.addEventListener('click',e=>{
 if(stopped||motion.matches||e.metaKey||e.ctrlKey||e.shiftKey)return;
 sun.classList.add('bloom');
});
sun.onanimationend=()=>sun.classList.remove('bloom');
window.addEventListener('hashchange',()=>{if(location.hash!=='#world')sun.classList.remove('bloom')});
function summerSky(t){
 g.save();g.setTransform(1,0,0,1,0,0);
 // Separate launches, each followed by a slow shower of embers.
 const shows=[[0,578,190,87,'#de713d'],[1.62,1069,151,72,'#9a4740'],[6.8,898,163,103,'#cc7045'],[11.9,725,178,78,'#a74742'],[13.3,1150,203,66,'#b47628']];
 for(const [offset,x,y,r,col] of shows){
 const age=(t+18-offset)%18;
 if(age>3.28)continue;
 g.save();g.translate(x,y);
 if(age<.88){
 for(let j=0;j<15;j++){
 const a=Math.max(0,age/.88-j*.024);
 g.globalAlpha=(1-j/15)*.97;
 oval(6*sin(a*PI),165*(1-a)**1.4,2-j*.09,3.4,j===0?'#fff9d5':'#edac42')
 }
 }else{
 const u=(age-.88)/2.4;
 g.globalAlpha=.17*(1-u);
 let glow=g.createRadialGradient(0,0,0,0,0,r*1.18);
 glow.addColorStop(0,'#fff2aa');glow.addColorStop(1,'#ffdc6100');
 g.fillStyle=glow;g.fillRect(-r*1.2,-r*1.2,r*2.4,r*2.4);
 for(let j=0;j<48;j++){
 const theta=j*2.39996+x,rad=r*(.64+.34*sin(j*13.73)),a=cos(theta)*rad,b=sin(theta)*rad;
 const pt=v=>[a*(1-Math.exp(-5*v))+v*8,b*(1-Math.exp(-5*v))+v*v*57];
 const end=pt(u),start=pt(Math.max(0,u-.09)),mid=pt(Math.max(0,u-.045));
 g.globalAlpha=Math.max(0,1-u**1.6)*(.86+.14*sin(j+t*14));
 line(j%3?col:'#d78f1d',2.65,start,mid,end);line('#fff2ad',1.25,mid,end);
 oval(...end,1.9,1.9,'#fffde2');
 if(u>.36){g.globalAlpha*=.68;oval(...start,1.25,1.25,'#fff9b9')}
 }
 }
 g.restore()
 }
 // Flight paths dip near the flower stalls, below the painted signs.
 const paths=[[433,586,277,104,.31,0,'#d96b29'],[1228,616,302,121,.26,1.6,'#edaf37'],[832,604,209,76,.38,3.9,'#489a9e'],[861,229,263,53,.23,1.4,'#bf5031']];
 paths.forEach(([cx,cy,rx,ry,s,p,color],i)=>{
 const a=t*s+p,x=cx+rx*sin(a)+18*sin(5*a),y=cy+ry*sin(2*a+.3)+13*cos(t*2.6+p)+6*sin(t*4+i);
 const flap=.16+.84*Math.abs(sin(t*(9+i*.83)+p));
 g.save();g.translate(x,y);g.rotate(.83*cos(a)+.27*sin(t*2+p));
 const size=i===3?.61:i===2?.86:1;
 g.scale(size,size);g.shadowColor='#583d2266';g.shadowBlur=2;g.shadowOffsetY=2;
 for(let d of [-1,1]){
 g.save();g.scale(d*flap,1);
 const wing=new Path2D('M0 0Q6 -18 20 -17Q25 -5 12 1C24 9 9 20 1 6Z');
 g.fillStyle=color;g.fill(wing);g.strokeStyle='#4e3226';g.lineWidth=1.65;g.stroke(wing);g.shadowBlur=0;g.shadowOffsetY=0;
 line('#744421',.9,[1,1],[12,-8],[18,-14]);line('#734527',.8,[1,1],[12,1]);
 oval(16,-11,2.4,2,'#fff3bd');oval(10,7,2.8,2.8,'#622c22');oval(10,7,1.4,1.4,'#ffe69d');g.restore()
 }
 oval(0,0,1.8,8,'#462b20');line('#472c20',1,[-4,-11],[0,-6],[4,-11]);g.restore()
 });
 g.restore()
}
