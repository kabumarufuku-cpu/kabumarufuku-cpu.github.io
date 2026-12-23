const items=Array.from(document.querySelectorAll('.piece')),box=document.querySelector('dialog'),photo=box.querySelector('img'),prev=box.querySelector('#prev'),next=box.querySelector('#next');
let current=0,startX;
function show(i){
 if(i<0||i>=items.length)return;
 current=i;
 const image=items[i].querySelector('img');
 photo.src=image.src;photo.alt=image.alt;
 box.querySelector('strong').textContent=image.alt;
 box.querySelector('small').textContent=(i+1)+' / '+items.length;
 prev.disabled=!i;next.disabled=i===items.length-1;
 if(!box.open)box.showModal();
}
items.forEach((item,i)=>item.onclick=()=>show(i));
prev.onclick=()=>show(current-1);next.onclick=()=>show(current+1);
box.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
photo.ontouchstart=e=>{startX=e.touches.length===1?e.touches[0].clientX:null};
photo.ontouchend=e=>{if(startX==null||e.touches.length)return;const delta=e.changedTouches[0].clientX-startX;if(Math.abs(delta)>65)show(current+(delta<0?1:-1));startX=null};
