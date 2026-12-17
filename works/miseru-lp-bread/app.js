const prompts=[['今日の気分は？','素朴な味','甘いもの','塩気がほしい'],['どんな食感？','もちっと','ふんわり','さくっと'],['いつ食べたい？','昼ごはん','三時のおやつ','朝のひと口']]
const names=['田舎パン','双子のミルクパン','クロワッサン']
const bag=document.querySelector('#quiz'),back=document.querySelector('#back'),answers=[]
function ask(){
 const i=answers.length
 back.hidden=!i
 bag.replaceChildren()
 if(i===3){
 const index=answers.find(v=>answers.filter(k=>v===k).length>1)??answers[1]
 bag.innerHTML='<figure><img width="1672" height="941" loading="lazy" alt="焼き上がりのパン" src="'+(index+1)+'.webp"><figcaption>本日のお渡し　'+names[index]+'</figcaption></figure><button>もう一度選ぶ</button>'
 bag.querySelector('button').onclick=()=>{answers.length=0;ask()}
 return
 }
 bag.innerHTML='<h3>'+(i+1)+' / 3　'+prompts[i][0]+'</h3>'
 prompts[i].slice(1).forEach((v,k)=>{const option=document.createElement('button');option.textContent=v;option.onclick=()=>{answers.push(k);ask()};bag.append(option)})
}
back.onclick=()=>{answers.pop();ask()}
ask()
document.querySelector('.act').onclick=()=>document.querySelector('dialog').showModal()
