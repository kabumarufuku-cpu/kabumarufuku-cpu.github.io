let leaf=0,startX
const pages=[...document.querySelectorAll('figure')],turn=document.getElementById('turn'),spread=document.getElementById('spread')
pages[1].hidden=true
function flip(){
 pages[leaf].hidden=true
 leaf=1-leaf
 pages[leaf].hidden=false
 pages[leaf].className='flip'
 turn.textContent=leaf?'←　前の頁へ戻る':'次の頁をめくる　→'
}
turn.onclick=flip
spread.ontouchstart=e=>startX=e.touches[0].clientX
spread.ontouchend=e=>{if(Math.abs(e.changedTouches[0].clientX-startX)>55)flip()}
document.querySelector('.act').onclick=()=>document.querySelector('dialog').showModal()
