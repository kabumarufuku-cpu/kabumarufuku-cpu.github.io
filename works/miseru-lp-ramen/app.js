const crank=document.getElementById('spin'),prize=document.querySelector('output')
const options=['焦がしねぎ　150円','柚子こしょう　50円','煮たまご　150円','炙り焼豚　300円']
const dateKey=()=>new Date().toLocaleDateString('ja-JP')
let memory
function result(){
 let record=memory
 try{record=JSON.parse(localStorage.getItem('kururi-day'))||memory}catch{}
 if(record?.day===dateKey()){
 crank.disabled=true;crank.textContent='次は明日！';prize.textContent='今夜は '+options[record.id];return true
 }
 return false
}
crank.onclick=()=>{
 if(result())return
 memory={day:dateKey(),id:Math.floor(Math.random()*options.length)}
 try{localStorage.setItem('kururi-day',JSON.stringify(memory))}catch{}
 result()
}
result()
