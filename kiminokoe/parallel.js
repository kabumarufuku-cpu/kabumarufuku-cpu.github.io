// Only the studio document and its own dedicated inference worker need isolation.
const root=new URL(self.registration.scope)
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==root.origin)return
 const path=u.pathname.slice(root.pathname.length)
 const page=r.mode==='navigate'&&(path===''||path==='index.html')
 if(!page&&!(r.destination==='worker'&&path==='voice-quick.js'))return
 e.respondWith((async()=>{
  const res=await fetch(r)
  if(res.status!==200||res.redirected)return res
  const headers=new Headers(res.headers)
  if(page)headers.set('Cross-Origin-Opener-Policy','same-origin')
  headers.set('Cross-Origin-Embedder-Policy','credentialless')
  return new Response(res.body,{status:res.status,statusText:res.statusText,headers})
 })())
})
