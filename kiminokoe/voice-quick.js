import {prepare,load,say} from './reader-quick.js'
let current,chain=Promise.resolve()
const recent=new Map()
async function sentence(text,speed,tone,gap){
 const key=JSON.stringify([current,text,speed,tone,gap])
 if(recent.has(key))return recent.get(key)
 const w=await say(text,speed,tone,gap)
 if(w.length<48)throw Error("Empty")
 if(recent.size>=24)recent.delete(recent.keys().next().value)
 recent.set(key,w)
 return w
}
async function run({op,id,file,pieces,speed,tone,gap}){
 if(op==='clear'){recent.clear();return}
 if(op==='warm'){
  await prepare(({loaded,path})=>{if(path==='model.onnx')postMessage({pct:Math.min(100,Math.floor(loaded/240576205*100))})})
  postMessage({common:true})
  return
 }
 if(op==='load'){
  recent.clear()
  current=null
  await load(file)
  current=id
  postMessage({loaded:id})
  return
 }
 if(current!==id)throw Error('voice')
 if(op==='prime'){
  await sentence(pieces[0],speed,tone,gap)
  postMessage({primed:true})
  return
 }
 const audios=[]
 for(let i=0;i<pieces.length;i++){
  postMessage({message:'読み上げ中 '+(i+1)+' / '+pieces.length})
  audios.push(await sentence(pieces[i],speed,tone,gap))
 }
 const b=await new Blob([audios[0],...audios.slice(1).map(w=>w.slice(44))]).arrayBuffer()
 const v=new DataView(b);v.setUint32(4,b.byteLength-8,true);v.setUint32(40,b.byteLength-44,true)
 const pcm=new Int16Array(b,44)
 let peak=0
 for(const v of pcm)peak=Math.max(peak,Math.abs(v))
 if(peak<64)throw Error('Silent')
 const gain=Math.min(48,23500/peak)
 for(let i=0;i<pcm.length;i++)pcm[i]=Math.round(pcm[i]*gain)
 postMessage({wav:b},[b])
}
self.onmessage=({data})=>{
 chain=chain.then(()=>run(data)).catch(()=>postMessage(data.op==='prime'?{primed:false}:{failed:true}))
}
