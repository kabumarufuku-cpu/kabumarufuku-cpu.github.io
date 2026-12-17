const calendar=['綿花と白い穂','ミモザとユーカリ','ヘリクリサムと霞草','ルリタマアザミと燕麦','白いスターチスとラグラス','ラベンダー','紫陽花とシダ','小麦と麦わら菊','パンパスとケイトウ','ほおずきと小枝','深紅のバラと銀葉','針葉樹と赤い実']
const months=document.querySelectorAll('nav button'),bundle=document.querySelector('#sample')
function setMonth(m){
 months.forEach((button,index)=>button.setAttribute('aria-pressed',m===index))
 bundle.src=m+'.webp'
 bundle.alt=calendar[m]
 document.querySelector('figcaption').textContent=(m+1)+'月　'+calendar[m]
}
months.forEach((button,m)=>button.onclick=()=>setMonth(m))
setMonth(new Date().getMonth())
document.querySelector('.act').onclick=()=>document.querySelector('dialog').showModal()
