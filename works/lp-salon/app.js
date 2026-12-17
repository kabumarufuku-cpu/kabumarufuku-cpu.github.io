const rail=document.querySelector('.rail'),meter=document.querySelector('output')
function position(){return Math.round(rail.scrollLeft/(rail.scrollWidth-rail.clientWidth)*2)}
function slide(dir){
 const frame=rail.children[Math.min(2,Math.max(0,position()+dir))]
 rail.scrollTo({left:frame.offsetLeft-rail.firstElementChild.offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
rail.onscroll=()=>meter.value=(position()+1)+' / 3'
document.querySelector('#right').onclick=()=>slide(1)
document.querySelector('#left').onclick=()=>slide(-1)
document.querySelector('.act').onclick=()=>document.querySelector('dialog').showModal()
