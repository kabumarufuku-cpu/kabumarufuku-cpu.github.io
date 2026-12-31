import {prepare, load, say} from './reader.js'
let prepared=false,current
self.onmessage=async({data:{warm,id,file,pieces,speed,tone,gap}})=>{
 const status=message=>postMessage({message})
 try{
 if(!prepared){
 await prepare(({loaded,path})=>{if(path==='model.onnx')postMessage({pct:Math.floor(loaded/240576205*100)})})
 prepared=true
 }
 if(warm){postMessage({ready:true});return}
 if(current!==id){status('声を準備中…');current=null;await load(file);current=id}
 const audios=[]
 for(let i=0;i<pieces.length;i++){
 status('読み上げ中 '+(i+1)+' / '+pieces.length)
 const w=await say(pieces[i],speed,tone,gap)
 if(w.length<48)throw Error('Empty')
 audios.push(w)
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
 }catch{postMessage({failed:true})}
}
