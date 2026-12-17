const tabs=document.querySelectorAll('nav button')
function showRide(step){
 document.querySelectorAll('figure').forEach((f,i)=>{f.hidden=i!==step;tabs[i].setAttribute('aria-pressed',String(i===step))})
}
tabs.forEach((button,i)=>button.onclick=()=>showRide(i))
showRide(0)
document.querySelector('.act').addEventListener('click',()=>document.querySelector('dialog').showModal())
