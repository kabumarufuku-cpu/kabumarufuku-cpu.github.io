{
const R=document.documentElement,$=s=>document.querySelector(s);
/* 公式LINEのURL(https://lin.ee/... など)をここに入れる。空のときはLINEの案内を出さない */
const LINE_URL='https://line.me/R/ti/p/@201iginr';
if(!/^https:\/\//.test(LINE_URL))R.dataset.noline='';else document.querySelectorAll('[data-line]').forEach(a=>a.href=LINE_URL);
const PH={morning:'朝',day:'昼',dusk:'夕暮れ',night:'夜'};
const SE={newyear:'お正月',spring:'春',summer:'夏',autumn:'秋',winter:'冬',xmas:'クリスマス',halloween:'ハロウィン'};
let oP=null,oS=null;
const phaseOf=h=>h>=5&&h<10?'morning':h>=10&&h<16?'day':h>=16&&h<19?'dusk':'night';
const seasonOf=m=>m===1?'newyear':m===12?'xmas':m===10?'halloween':m===2?'winter':m<=4?'spring':m<=8?'summer':m<=11?'autumn':'winter';
function apply(){
  const d=new Date(),p=oP||phaseOf(d.getHours()),s=oS||seasonOf(d.getMonth()+1);
  R.dataset.phase=p;R.dataset.season=s;
  const street=$('#street')
  const winter={morning:'winter-am',day:'winter-noon',dusk:'winter-pm',night:'3'}
  const seasonal={spring:'0',newyear:'newyear',summer:'summer',autumn:'autumn',halloween:'halloween'}
  const view=(s==='winter'||s==='xmas')?winter[p]:seasonal[s]
  const src=view+'.webp'
  street.alt=SE[s]+'の街角、'+PH[p]+'の店先'
  if(street.getAttribute('src')!==src) street.src=src
  const t=d.toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'});
  $('#stat').textContent=(oP||oS?'お試し表示中 ・ ':'ただいま '+t+' ・ ')+PH[p]+'のアップメンテナンス'+(s==='xmas'?' ・ クリスマス仕様':s==='halloween'?' ・ ハロウィン仕様':s==='newyear'?' ・ お正月仕様':s==='spring'?' ・ 入学・新生活の春':' ・ '+SE[s]);
  document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));
  document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));
  setFx(s);
}
/* particles */
const cv=$('#fx'),cx=cv.getContext('2d');let parts=[],kind='';
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;cx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
size();addEventListener('resize',size);
function setFx(s){if(s===kind)return;kind=s;const n=innerWidth<600?28:55;parts=Array.from({length:n},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:2+Math.random()*4,v:.3+Math.random()*.8,a:Math.random()*6.28,s:.01+Math.random()*.02}))}
function draw(){cx.clearRect(0,0,innerWidth,innerHeight);
  for(const p of parts){p.y+=kind==='summer'||kind==='halloween'?-p.v*.4:p.v;p.a+=p.s;p.x+=Math.sin(p.a)*.6;
    if(p.y>innerHeight+10){p.y=-10;p.x=Math.random()*innerWidth}if(p.y<-10){p.y=innerHeight+10}
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);
    if(kind==='spring'){cx.fillStyle='#ffc1d6';cx.beginPath();cx.ellipse(0,0,p.r*1.4,p.r*.8,0,0,6.28);cx.fill()}
    else if(kind==='autumn'){cx.fillStyle=p.r>4?'#e0632a':'#f0a53a';cx.beginPath();cx.ellipse(0,0,p.r*1.6,p.r*.9,0,0,6.28);cx.fill()}
    else if(kind==='newyear'){cx.globalAlpha=.5+Math.sin(p.a*3)*.4;cx.fillStyle=p.r>4?'#ffd86b':'#fff1c0';cx.beginPath();cx.moveTo(0,-p.r);cx.lineTo(p.r*.3,0);cx.lineTo(0,p.r);cx.lineTo(-p.r*.3,0);cx.fill()}
    else if(kind==='halloween'){if(p.r>4){cx.fillStyle='#1c1030';cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(-6,-6-Math.sin(p.a*6)*3,-12,0);cx.quadraticCurveTo(-6,-2,0,3);cx.quadraticCurveTo(6,-2,12,0);cx.quadraticCurveTo(6,-6-Math.sin(p.a*6)*3,0,0);cx.fill()}else{cx.globalAlpha=.7;cx.fillStyle='#ff9a3a';cx.beginPath();cx.arc(0,0,p.r*.5,0,6.28);cx.fill()}}
    else if(kind==='summer'){cx.globalAlpha=.5+Math.sin(p.a*3)*.4;cx.fillStyle='#fff6b0';cx.beginPath();cx.arc(0,0,p.r*.6,0,6.28);cx.fill()}
    else{cx.globalAlpha=.85;cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,p.r*.7,0,6.28);cx.fill()}
    cx.restore()}
  if(!rm)requestAnimationFrame(draw)}
draw();
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{oP=b.dataset.p;apply();scrollTo({top:0})});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{oS=b.dataset.s;apply();scrollTo({top:0})});
$('#reset').onclick=()=>{oP=oS=null;apply()};
apply();setInterval(apply,60000);
/* maid chat */
/* birdsong */
let ac2=null,chT=null;
function chirpOnce(){if(!ac2)return;const t=ac2.currentTime,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const o=ac2.createOscillator(),g=ac2.createGain(),s=t+i*.11;o.type='sine';o.frequency.setValueAtTime(2600+Math.random()*900,s);o.frequency.exponentialRampToValueAtTime(4200+Math.random()*1200,s+.06);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.06,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+.09);o.connect(g).connect(ac2.destination);o.start(s);o.stop(s+.1)}chT=setTimeout(chirpOnce,700+Math.random()*2200)}
$('#chirp').onclick=e=>{const b=e.currentTarget;try{if(chT){clearTimeout(chT);chT=null;b.setAttribute('aria-pressed','false');b.textContent='小鳥のさえずりを聞く';return}ac2=ac2||new (window.AudioContext||window.webkitAudioContext)();ac2.resume();chirpOnce();b.setAttribute('aria-pressed','true');b.textContent='さえずりを止める'}catch(_){}};
/* visits, stamps, news (sample news below) */
const NEWS=[{id:'n4',d:'12/02',t:'案内係のあかりが新しい姿になりました。来店スタンプも数えています。'},{id:'n3',d:'12/02',t:'12月はページ全体がクリスマス仕様です。夜は天の川と流れ星をどうぞ。'},{id:'n2',d:'12/02',t:'「生きてるHP」をココナラで受付中です(50,000円)。'},{id:'n1',d:'12/01',t:'全国のお店向けに、見本ページの無料作成をしています。'}];
const ST={get(){try{return JSON.parse(localStorage.getItem('ikiteru-v')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('ikiteru-v',JSON.stringify(v))}catch(e){}}};
const V=ST.get(),NOW=Date.now();let newStamp=false;
if(!V.last||NOW-V.last>30*60*1000){V.count=(V.count||0)+1;V.prev=V.last||0;newStamp=true}
V.last=NOW;V.seen=V.seen||[];ST.set(V);const CNT=V.count||1;
const unseen=NEWS.filter(n=>!V.seen.includes(n.id));
function stamps(){
 const count=(CNT-1)%10+1
 const target=$('#stamps')
 target.innerHTML='<div>来店スタンプ <b></b></div><div class="stamp-row"></div><small>星印は5回目・10回目の特典</small>'
 target.querySelector('b').textContent=CNT>=5?'常連さん ・ '+CNT+'回目':CNT+'回目'
 const row=target.querySelector('.stamp-row')
 for(let i=1;i<=10;i++){
  const badge=document.createElement('i')
  const reward=i===5||i===10
  badge.classList.toggle('on',i<=count)
  badge.classList.toggle('gift',reward)
  badge.setAttribute('role','img')
  badge.setAttribute('aria-label',i+'個目'+(reward?' 特典':'')+(i<=count?' 獲得済み':' 未獲得'))
  row.append(badge)
 }
}
stamps();
const chat=$('#chat'),log=$('#log'),bubble=$('#bubble');let hist=[],busy=false,sample=null,ac=null;
const greet=()=>{const p=R.dataset.phase,x=R.dataset.season==='xmas',hr=new Date().getHours(),late=hr>=22||hr<4,gap=V.prev?(NOW-V.prev)/864e5:0;
  if(CNT>=5)return `${CNT}回目のご来店、もうすっかり常連さんですね！`+(late?'今日はずいぶん遅いですね、おつかれさまです。':gap>14?'ひさしぶりに会えてうれしいな。':'今日もゆっくりしていってね。')+(CNT%10===0?'スタンプ10個、本当にありがとう！':CNT===5?'スタンプが5個たまって、常連さんの仲間入りです。':'')+'なんでも気軽に聞いてね。';
  if(CNT>=2)return `いつもご来店いただきありがとうございます。${CNT}回目ですね。`+(late?'今日は遅いですね、おつかれさまです。':gap>14?'おひさしぶりです、また来てくださってうれしいです。':'')+'あかりがご案内しますね。';
  return({morning:'おはようございます！さわやかな朝ですね。',day:'こんにちは！カフェタイムにようこそ。',dusk:'こんばんは。夕焼けがきれいな時間ですね。',night:'こんばんは。夜遅くまでおつかれさまです。'})[p]+(x?'もうすぐクリスマスですね。':'')+'わたし、案内係のあかりです。気になることがあったら気軽に話しかけてくださいね。'};
function add(t,who){const m=document.createElement('div');m.className='msg '+who;m.textContent=t;log.appendChild(m);log.scrollTop=log.scrollHeight;return m}
function open(){react();chat.classList.add('on');bubble.classList.remove('on');if(!log.children.length){const g=greet();add(g,'a');hist.push(['あかり',g])}setTimeout(()=>$('#q').focus(),300)}
$('#maid').onclick=()=>chat.classList.contains('on')?chat.classList.remove('on'):open();
$('#talk').onclick=open;$('#talk2').onclick=open;$('#close').onclick=()=>chat.classList.remove('on');
const AK=$('#akari'),AW=$('#akwrap');
const baseP=()=>({xmas:'a3',halloween:'a4'})[R.dataset.season]||'a1';let poseT=0;
function setPose(){AK.src='akari/'+baseP()+'.webp'}
function react(){clearTimeout(poseT);AW.classList.remove('hop','sway');void AW.offsetWidth;
  if(baseP()==='a1'){AK.src='akari/a2.webp';AW.classList.add('sway');poseT=setTimeout(()=>{AK.src='akari/a1.webp';AW.classList.remove('sway')},2800)}
  else{AW.classList.add('hop');poseT=setTimeout(()=>AW.classList.remove('hop'),800)}}
new MutationObserver(setPose).observe(R,{attributes:true,attributeFilter:['data-season']});setPose();
const pop=(t,ms)=>{if(chat.classList.contains('on'))return;bubble.textContent=t;bubble.classList.add('on');react();setTimeout(()=>bubble.classList.remove('on'),ms)};
setTimeout(()=>pop(CNT>=2?greet().split('。')[0]+'。':greet().split('わたし')[0]+'何かお手伝いしましょうか？',7000),2200);
if(unseen.length)setTimeout(()=>{pop('新着情報です。'+unseen[0].t+(unseen.length>1?'(ほか'+(unseen.length-1)+'件)':'')+' あかりを押すとくわしく話しますね。',11000);V.seen=NEWS.map(n=>n.id);ST.set(V)},10500);
const SAY={about:['ここが生きてるHPのひみつです。時間・季節・会話の3つで、ページの表情が変わるんです。','ここが生きてるHPのひみつだよ。時間と季節と会話で変わるんだ。'],
 faces:['ボタンを押すと、朝や夜の姿を試せますよ。季節でわたしの帽子も変わります。','押してみて！朝も夜も試せるし、わたしの帽子も変わるよ。'],
 service:['どれもお店に合わせてお作りします。気になるものがあれば聞いてくださいね。','気になるのあった？なんでも聞いてね。'],
 flow:['まずは無料の見本づくりから。気軽にどうぞ。','いつもの流れだけど、まずは無料の見本からだよ。'],
 contact:['最後まで見てくださってありがとうございます！公式LINEからもお気軽にどうぞ。','最後まで見てくれてありがとう！LINEでもお話ししようね。']};
const said=new Set();let lastSay=0;
const io=new IntersectionObserver(es=>es.forEach(e=>{const id=e.target.id;if(!e.isIntersecting||said.has(id)||!SAY[id])return;if(Date.now()-lastSay<2500)return;said.add(id);lastSay=Date.now();pop(SAY[id][CNT>=5?1:0],6500)}),{threshold:.45});
['about','faces','service','flow','contact'].forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)});
const lineAsk=()=>{if(!LINE_URL||V.lineAsked===NOW)return;pop(CNT>=5?'いつもありがとう！LINEでお友だちになってくれたら、新着をすぐ届けるね。':'よかったら公式LINEでお友だちになりませんか？新着情報や季節のお知らせをお届けします。',9000);V.lineAsked=NOW;ST.set(V)};
setTimeout(lineAsk,CNT>=2?16000:45000);
const newsText=()=>'新着情報です。\n'+NEWS.map(n=>n.d+' '+n.t).join('\n');
const FB=[[/生きて|特徴|なに|何/,'時間帯で空の色が変わったり、季節でデザインが変わったりする、見るたびに表情が違うホームページのことです。わたしみたいな案内係を置くこともできますよ。'],
[/料金|値段|いくら|費用|価格/,'内容によって変わるので、まずは無料のご相談で、お店に合わせたお見積もりをお出ししています。InstagramのDM(@up_maintenance_hp)から気軽にどうぞ。'],
[/期間|どのくらい|いつ|完成|納期/,'ページの量によりますが、見本づくりからスタートして、ご希望の時期に合わせて進めます。目安はご相談のときにお伝えしますね。'],
[/更新|自分で|変更/,'メニューや営業時間の変更はお任せいただけますし、ご自分で更新したい場合はその形でお作りすることもできます。'],
[/相談|問い合わせ|依頼|お願い/,'ありがとうございます！InstagramのDM(@up_maintenance_hp)に、お店の名前と困っていることを送ってください。見本ページを無料でお作りします。']];
const FBN=[/新着|お知らせ|ニュース/,0];
const fb0=q=>(FB.find(([r])=>r.test(q))||[0,'ありがとうございます。くわしいことは担当の福冨がお答えしますので、InstagramのDM(@up_maintenance_hp)から聞いてみてくださいね。'])[1];
const fb=q=>/LINE|ライン/i.test(q)&&LINE_URL?'公式LINEでお友だちになると、そのままトークで相談できます。下の「LINEで友だち追加」ボタンからどうぞ。':/新着|お知らせ|ニュース/.test(q)?newsText():fb0(q);
const SYS=()=>`あなたは「アップメンテナンス」(小さなお店・教室・サロン向けのホームページ、LP、アプリ制作、更新・保守)のWebサイトにいる案内係のAIメイド「あかり」です。
話し方: 気さくで丁寧、あたたかい。1回の返事は2〜3文、絵文字は使わない。
知っていること: キャッチフレーズは「生きてる。ともに。」。このサイトは「生きてるHP」。時間帯(朝5-10時/昼10-16時/夕暮れ16-19時/夜)で背景が変わり、季節でデザインが変わり(1月お正月、2月快晴と雪、3〜4月は桜と入学式、10月ハロウィン、12月クリスマス)、AIの案内係を置ける。見本ページは無料で作る。相談はInstagram @up_maintenance_hp のDMへ。
決まり: 具体的な料金や納期の数字は言わず「内容によるので無料相談で」と案内する。知らないことは作らず、担当の福冨に聞けると伝える。制作と関係ない話にも短く感じよく答える。
いまの表示: ${PH[R.dataset.phase]}、${SE[R.dataset.season]}。いまは${new Date().getHours()}時台。\n訪問者: ${CNT}回目の来店。${CNT>=5?'常連さんなので、親しみをこめて少しくだけた話し方(〜だよ、〜ね)で。':CNT>=2?'リピーターなので「いつもありがとうございます」の気持ちで。':'はじめての方なので丁寧に。'}22時以降なら遅い時間をねぎらう。\n新着情報: ${NEWS.map(n=>n.d+' '+n.t).join(' / ')}${LINE_URL?'\n公式LINEがある。相談したい人や、また来てくれた人には、ページ内の「LINEで友だち追加」ボタンを自然にすすめる(しつこくしない)。':''}`;
async function ask(q){if(busy||!q.trim())return;busy=true;add(q,'u');hist.push(['訪問者',q]);
  const m=add('','a');m.classList.add('dots');let ans='';
  try{if(!sample)throw 0;ac=new AbortController();
    const input=SYS()+'\n\n会話:\n'+hist.slice(-12).map(([w,t])=>w+': '+t).join('\n')+'\n\nあかりとして、次の返事だけを書いてください。';
    const r=await sample(input,{cache:false,signal:ac.signal,modelTier:'quick',onText:({text})=>{m.classList.remove('dots');m.textContent=text;log.scrollTop=log.scrollHeight}});
    ans=(r.text||'').trim()||fb(q)}catch(e){ans=fb(q);if(e&&e.code==='not_granted')sample=null}
  m.classList.remove('dots');m.textContent=ans;react();if(LINE_URL&&/LINE|ライン/i.test(q+ans)){const a=document.createElement('a');a.className='btn line';a.href=LINE_URL;a.target='_blank';a.rel='noopener';a.textContent='LINEで友だち追加';a.style.alignSelf='flex-start';log.appendChild(a);log.scrollTop=log.scrollHeight}hist.push(['あかり',ans]);log.scrollTop=log.scrollHeight;busy=false}
$('#form').onsubmit=e=>{e.preventDefault();const q=$('#q').value;$('#q').value='';ask(q)};
$('#chips').onclick=e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)};
}
