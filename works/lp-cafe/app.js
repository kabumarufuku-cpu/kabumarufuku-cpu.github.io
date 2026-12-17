const views=['窓の席　四席。中庭に向かう一人席です。文庫本を片手で開いて、たまに遠くを眺めたい日に。','本棚の奥　二席。小さなランプの下、視線の先には詩集の棚が並びます。','大きな机　六席。カウンターの奥で珈琲を淹れるところも見えます。']
const seats=document.querySelectorAll('.map button')
function chooseSeat(i){
 seats.forEach((s,k)=>s.setAttribute('aria-pressed',k===i))
 const windowView=document.querySelector('#scene')
 windowView.src=(i+1)+'.webp'
 windowView.alt=seats[i].textContent+'の眺め'
 document.querySelector('#caption').textContent=views[i]
}
seats.forEach((s,i)=>s.onclick=()=>chooseSeat(i))
chooseSeat(0)
