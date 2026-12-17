const stages=Array.from(document.querySelectorAll('article section'))
const focusPhoto=document.querySelector('figure img')
document.querySelector('article').className='scroll'
function extract(){
 const line=innerHeight*(innerWidth<800?.71:.5)
 const current=stages.filter(stage=>stage.getBoundingClientRect().top<=line).pop()||stages[0]
 const photo=current.querySelector('img')
 if(focusPhoto.src!==photo.src){focusPhoto.src=photo.src;focusPhoto.alt=photo.alt}
}
window.addEventListener('scroll',extract,{passive:true})
window.addEventListener('resize',extract)
extract()
document.querySelector('.beans button').onclick=()=>document.querySelector('dialog').showModal()
