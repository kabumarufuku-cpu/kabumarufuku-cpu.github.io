(()=>{
const $=s=>document.querySelector(s),grid=$('.grid'),cards=[...grid.children],box=$('dialog'),feed=$('#feed'),input=$('input[type=search]'),watch=$('#watch'),filters=[...document.querySelectorAll('[data-filter]')];
const traits=[
'餃子 黒豚 薩摩 白 赤 和風 極太 縦書 写真','餃子 黒鶏 薩摩 黒 赤 和風 極太 縦書 写真','餃子 黒豚 黒鶏 薩摩 白 黒 赤 対決 和風 極太 写真','岩塩 薩摩 黒 赤 白 和風 極太 縦書 山 写真','岩塩 薩摩 黒 赤 白 和風 極太 縦書 山 写真',
'苺 スイーツ 氷 赤 白 淡色 グラス 接写 写真','スイーツ シュー 黒 金 洋風 英字 接写 写真','スイーツ 苺 アイス 黒 金 洋風 英字 接写 写真',
'薩摩 藍 和風 和柄 縦書 極太 図案','薩摩 赤 和風 人物 図案 レトロ 縦書','薩摩 藍 赤 山 和風 図案 レトロ 縦書','薩摩 黒豚 黄 黒 動物 和風 図案 レトロ 縦書','薩摩 黒鶏 黄 黒 動物 和風 図案 レトロ 縦書','薩摩 赤 黒 極太 縦書 図案',
'ドリンク 氷 グラス ピンク 黄 写真 縦書',
...['青','チェリー 赤','パイン 淡色','パイン 黄','白 淡色'].map(c=>'ドリンク 氷 グラス 海 夏 ソーダ 写真 明るい '+c),
'軽食 ポテト 揚げ物 黄 屋外 写真 明るい','屋台 軽食 黒 赤 英字 写真 接写 洋風','屋台 軽食 揚げ物 黒 赤 黄 筆文字 写真 接写','屋台 軽食 揚げ物 パン 黄 茶 筆文字 写真 接写',
'唐揚げ 揚げ物 黒 皿 写真 茶','唐揚げ 揚げ物 黒 接写 茶 写真','唐揚げ 揚げ物 黒 接写 茶 赤 筆文字 写真','唐揚げ 揚げ物 黒 接写 茶 赤 筆文字 縦書 写真',
...['黒豚 黒鶏 対決','黒豚','黒鶏'].map(c=>'餃子 薩摩 黒 金 赤 筆文字 和風 写真 '+c),
'薩摩 黒豚 オレンジ 動物 図案 レトロ 極太','薩摩 黒豚 黒 赤 極太 和風 図案','苺 スイーツ アイス 青 カラフル 洋風 英字 写真',
'弁当 唐揚げ 揚げ物 写真 俯瞰','弁当 野菜 白 写真 俯瞰','餃子 黒豚 黒鶏 対決 動物 図案 黄 黒 極太','弁当 唐揚げ 揚げ物 白 写真 俯瞰','軽食 ポテト 揚げ物 黄 オレンジ 赤 屋外 写真','軽食 ナゲット 揚げ物 黄 屋外 写真 明るい','ドリンク 氷 グラス 夏 ソーダ 写真 カラフル メニュー','弁当 豚ナス 赤 黒 和風 筆文字 山 写真','ドリンク 氷 グラス 海 夏 ソーダ 青 レモン 写真 明るい',
...['黒豚 黒鶏 メニュー 対決','黒豚 英字','黒豚 黒鶏 縦書'].map(c=>'餃子 薩摩 黒 赤 白 極太 写真 '+c),
'餃子 黒豚 黒鶏 黒 金 和風 筆文字 接写 写真','弁当 野菜 白 赤 写真 俯瞰','弁当 豚ナス 黒 金 和風 縦書 メニュー 写真'
];
const key='vibe:pop:clicks:1',norm=s=>s.normalize('NFKC').toLowerCase().replace(/[,#、]/g,'').trim();
let historyIds=[],mode='all',results=[],queue=[],pos=0,original=false;
try{historyIds=JSON.parse(localStorage.getItem(key)||'[]').filter(n=>Number.isInteger(n)&&traits[n]).slice(0,32)}catch{}
const bar=document.createElement('div');
bar.className='taste';bar.innerHTML='<span>開いた作品に近い順</span><button id="order">元の順に戻す</button><button id="forget">好みをリセット</button>';
$('.status').after(bar);
const ids=cards.map((card,index)=>{
 const btn=card.querySelector('.piece'),i=+btn.dataset.id,img=btn.querySelector('img'),by=card.querySelector('.by');
 btn.onclick=()=>openItem(i,true);
 return {card,btn,img,by,i,index,mode:btn.dataset.tag==='POP'?'pop':'price',text:norm([btn.textContent,btn.dataset.key,traits[i]].join(' '))};
});
const features=traits.map(s=>new Set(s.split(' ')));
for(const x of ids){features[x.i].add(x.mode);features[x.i].add(+x.img.getAttribute('width')>+x.img.getAttribute('height')?'横長':'縦長')}
function affinity(a,b){
 const A=features[a],B=features[b];let same=0;
 for(const v of A)if(B.has(v))same++;
 return same/Math.sqrt(A.size*B.size)
}
function rank(list){
 if(!historyIds.length||original)return list.slice();
 const score=x=>historyIds.reduce((sum,id,j)=>sum+Math.pow(.72,j)*affinity(x.i,id),0)-(historyIds.slice(0,9).includes(x.i)?4:0);
 return list.map(x=>[x,score(x)]).sort((a,b)=>b[1]-a[1]||a[0].index-b[0].index).map(([x])=>x)
}
function learn(i){
 historyIds=[i,...historyIds].slice(0,32);
 try{localStorage.setItem(key,JSON.stringify(historyIds))}catch{}
}
function refresh(update=true){
 const terms=norm(input.value).split(/\s+/);
 for(const b of filters)b.setAttribute('aria-pressed',String(b.dataset.filter===mode));
 results=rank(ids.filter(x=>(mode==='all'||x.mode===mode)&&terms.every(t=>x.text.includes(t))));
 for(const x of ids)x.card.hidden=!results.includes(x);
 for(const x of results)grid.append(x.card);
 $('.status span').textContent=results.length+'作品';
 $('#empty').hidden=!!results.length;watch.hidden=!results.length;
 bar.hidden=!historyIds.length;bar.firstChild.textContent=original?'掲載順':'開いた作品に近い順';
 $('#order').textContent=original?'おすすめ順にする':'掲載順にする';
 if(update){const u=new URL(location.href);u.hash='';for(const [k,v] of [['tag',mode==='all'?'':mode],['q',input.value]])v?u.searchParams.set(k,v):u.searchParams.delete(k);history.replaceState(null,'',u)}
}
function topResults(){if($('.tools').getBoundingClientRect().top<=1)window.scrollTo(0,window.scrollY+document.querySelector('section').getBoundingClientRect().bottom)}
filters.forEach(b=>b.onclick=()=>{mode=b.dataset.filter;refresh();topResults()});
input.oninput=()=>{refresh();topResults()};
$('#reset').onclick=()=>{input.value='';mode='all';refresh()};
$('#forget').onclick=()=>{historyIds=[];original=false;try{localStorage.removeItem(key)}catch{}refresh();topResults()};
$('#order').onclick=()=>{original=!original;refresh();topResults()};
const params=new URLSearchParams(location.search);
if(['pop','price'].includes(params.get('tag')))mode=params.get('tag');
input.value=params.get('q')||'';refresh(false);
function label(){
 const x=queue[pos];if(!x)return;
 more.disabled=queue.length<2;$('#counter').textContent=(pos+1)+' / '+queue.length;
 $('.ctrl strong').textContent=x.img.alt;
 $('#author').href=x.by.href;$('#author').textContent=x.by.textContent+'　#'+x.btn.dataset.tag;
 $('#prev').disabled=pos===0;$('#next').disabled=pos===queue.length-1;
}
function frame(x){
 const div=document.createElement('div'),im=x.img.cloneNode();im.loading='lazy';div.append(im);return div
}
const more=document.createElement('button');
more.className='similar';more.textContent='似た作品を見る';
$('.head span:nth-child(2)').replaceWith(more);
more.onclick=()=>{
 const item=queue[pos];if(!item)return;
 original=false;learn(item.i);
 const rest=rank(results.filter(x=>x!==item));
 queue=[item,...rest];pos=0;
 feed.replaceChildren(...queue.map(frame));feed.scrollTop=0;label();move(1)
};
let selected=null;
function openItem(id,clicked){
 selected=results.find(x=>x.i===id);if(!selected)return;
 if(clicked&&!original)learn(id);
 queue=clicked&&!original?[selected,...rank(results.filter(x=>x!==selected))]:results.slice();
 pos=queue.indexOf(selected);
 feed.replaceChildren(...queue.map(frame));box.showModal();feed.scrollTop=pos*feed.clientHeight;feed.focus({preventScroll:true});label()
}
watch.onclick=()=>openItem(results[0].i,false);
feed.onscroll=()=>{if(!box.open||!feed.clientHeight)return;const i=Math.round(feed.scrollTop/feed.clientHeight);if(queue[i]&&pos!==i){pos=i;label()}};
function move(d){if(queue[pos+d])feed.scrollTo({top:(pos+d)*feed.clientHeight,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
box.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)}};
let x0,y0;
feed.ontouchstart=e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY};
feed.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y0))move(dx<0?1:-1)};
window.addEventListener('resize',()=>{if(box.open)feed.scrollTop=pos*feed.clientHeight});
box.onclose=()=>{feed.replaceChildren();refresh(false);if(historyIds.length&&!original){window.scrollTo(0,window.scrollY+document.querySelector('section').getBoundingClientRect().bottom);results[0]?.btn.focus({preventScroll:true})}};
})();
