const menu=document.querySelector('.roll')
const forward=document.getElementById('next'),back=document.getElementById('prev')
function syncMenu(){
 back.disabled=Math.abs(menu.scrollLeft)<1
 forward.disabled=Math.abs(menu.scrollLeft)+menu.clientWidth>=menu.scrollWidth-1
}
function turn(direction){
 const stride=menu.firstElementChild.offsetWidth
 menu.scrollBy({left:direction*stride*Math.max(1,Math.floor(menu.clientWidth/stride)),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
forward.onclick=()=>turn(-1)
back.onclick=()=>turn(1)
menu.addEventListener('scroll',syncMenu)
window.addEventListener('resize',syncMenu)
syncMenu()
document.getElementById('reserve').onclick=()=>document.querySelector('dialog').showModal()
